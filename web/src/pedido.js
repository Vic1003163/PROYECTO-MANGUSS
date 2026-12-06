// Carrito: se guarda en el navegador solo {id, cant}; nombre y precio se leen siempre de config/menu.js,
// así un cambio de precio nunca deja un carrito viejo con el precio anterior.
import { porId, CATEGORIAS } from '../config/menu.js';
import { NEGOCIO } from '../config/negocio.js';
import { TEXTOS } from '../config/textos.js';
import { precio, etiquetas } from './plantilla.js';

const CLAVE = 'manguss-carrito';
const T = TEXTOS.carrito;

// Lógica pura (se prueba en scripts/probar.mjs)
export function resumen(items) {
  const lineas = items.map(({ id, cant }) => ({ p: porId(id), cant })).filter((l) => l.p && l.cant > 0);
  const total = lineas.reduce((s, l) => s + l.p.precio * l.cant, 0);
  const unidades = lineas.reduce((s, l) => s + l.cant, 0);
  const texto = lineas.length
    ? [T.mensajeInicio, ...lineas.map((l) => `• ${l.cant} × ${l.p.nombre} (${precio(l.p.precio * l.cant)})`), `${T.total}: ${precio(total)}`, T.mensajeFinal].join('\n')
    : T.mensajeSimple;
  return { lineas, total, unidades, enlace: `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`, texto };
}

export function iniciarCarrito() {
  const dialogo = document.querySelector('.carrito');
  const lista = dialogo.querySelector('[data-lista]');
  const vacio = dialogo.querySelector('[data-vacio]');
  const totalEl = dialogo.querySelector('[data-total]');
  const enviar = dialogo.querySelector('[data-enviar]');
  const contador = document.querySelector('[data-contador]');
  const barra = document.querySelector('[data-barra]');

  let items = [];
  // un carrito guardado con formato raro nunca tumba la página: se descarta
  try { const v = JSON.parse(localStorage.getItem(CLAVE)); items = Array.isArray(v) ? v.filter((i) => i && porId(i.id) && i.cant > 0) : []; } catch { items = []; }

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* modo privado: el carrito vive solo en esta visita */ }
    pintar();
  }

  function pintar() {
    const r = resumen(items);
    lista.replaceChildren(...r.lineas.map((l) => {
      const li = document.createElement('li');
      li.innerHTML = `<img src="/productos/${l.p.id}.webp" alt="" width="48" height="48"><span class="carrito-nombre"></span>
        <span class="carrito-cant"><button type="button" data-menos aria-label="${TEXTOS.producto.menos}">−</button><b>${l.cant}</b><button type="button" data-mas aria-label="${TEXTOS.producto.mas}">+</button></span>
        <span class="mono">${precio(l.p.precio * l.cant)}</span>`;
      li.querySelector('.carrito-nombre').textContent = l.p.nombre;
      li.querySelector('[data-menos]').onclick = () => cambiar(l.p.id, -1);
      li.querySelector('[data-mas]').onclick = () => cambiar(l.p.id, 1);
      return li;
    }));
    vacio.hidden = r.lineas.length > 0;
    totalEl.textContent = precio(r.total);
    enviar.href = r.enlace;
    contador.hidden = r.unidades === 0;
    contador.textContent = r.unidades;
    barra.textContent = r.unidades ? T.ver(r.unidades, precio(r.total)) : TEXTOS.botones.pedir;
    // los botones "Pedir por WhatsApp" de la página llevan el pedido armado
    document.querySelectorAll('[data-pedir]').forEach((a) => { a.href = r.enlace; });
  }

  function cambiar(id, d) {
    const it = items.find((i) => i.id === id);
    if (it) it.cant += d; else if (d > 0) items.push({ id, cant: d });
    items = items.filter((i) => i.cant > 0);
    guardar();
    if (d > 0) { contador.classList.remove('salto'); void contador.offsetWidth; contador.classList.add('salto'); }
  }

  // Ventana de un producto: foto, cantidad, "Agregar al pedido" o "Pedir solo esto" por WhatsApp
  const pd = document.querySelector('.producto-dialogo');
  const $ = (s) => pd.querySelector(s);
  let pdId = null, pdCant = 1;
  function pintarProducto() {
    const p = porId(pdId);
    $('[data-pd-cant]').textContent = pdCant;
    $('[data-pd-agregar]').textContent = `${TEXTOS.producto.agregar} · ${precio(p.precio * pdCant)}`;
    $('[data-pd-ya]').href = resumen([{ id: pdId, cant: pdCant }]).enlace;
  }
  function abrirProducto(id) {
    const p = porId(id);
    if (!p) return;
    pdId = id; pdCant = 1;
    $('[data-pd-foto]').src = `/productos/${id}.webp`;
    $('[data-pd-cat]').textContent = CATEGORIAS.find((c) => c.id === p.cat)?.nombre ?? '';
    $('[data-pd-nombre]').textContent = p.nombre;
    $('[data-pd-desc]').textContent = p.desc;
    $('[data-pd-precio]').textContent = precio(p.precio);
    $('[data-pd-tags]').innerHTML = etiquetas(p);
    pintarProducto();
    pd.showModal();
  }

  document.addEventListener('click', (e) => {
    const mas = e.target.closest('[data-agregar]');
    if (mas) cambiar(mas.dataset.agregar, 1);
    const ver = e.target.closest('[data-ver-producto]');
    if (ver) abrirProducto(ver.dataset.verProducto);
    if (e.target.closest('[data-pd-menos]')) { pdCant = Math.max(1, pdCant - 1); pintarProducto(); }
    if (e.target.closest('[data-pd-mas]')) { pdCant = Math.min(99, pdCant + 1); pintarProducto(); }
    if (e.target.closest('[data-pd-agregar]')) { cambiar(pdId, pdCant); pd.close(); }
    if (e.target.closest('[data-cerrar-producto]') || e.target === pd) pd.close();
    if (e.target.closest('[data-abrir-carrito]')) dialogo.showModal();
    if (e.target.closest('[data-cerrar-carrito]') || e.target === dialogo) dialogo.close();
  });
  pintar();
}
