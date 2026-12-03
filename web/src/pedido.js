// Carrito: se guarda en el navegador solo {id, cant}; nombre y precio se leen siempre de config/menu.js,
// así un cambio de precio nunca deja un carrito viejo con el precio anterior.
import { porId } from '../config/menu.js';
import { NEGOCIO } from '../config/negocio.js';
import { TEXTOS } from '../config/textos.js';
import { precio } from './plantilla.js';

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
  try { items = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { items = []; }
  items = items.filter((i) => porId(i.id) && i.cant > 0); // quita lo que ya no existe en la carta

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* modo privado: el carrito vive solo en esta visita */ }
    pintar();
  }

  function pintar() {
    const r = resumen(items);
    lista.replaceChildren(...r.lineas.map((l) => {
      const li = document.createElement('li');
      li.innerHTML = `<img src="/productos/${l.p.id}.webp" alt="" width="48" height="48"><span class="carrito-nombre"></span>
        <span class="carrito-cant"><button type="button" data-menos aria-label="Uno menos">−</button><b>${l.cant}</b><button type="button" data-mas aria-label="Uno más">+</button></span>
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

  document.addEventListener('click', (e) => {
    const mas = e.target.closest('[data-agregar]');
    if (mas) cambiar(mas.dataset.agregar, 1);
    if (e.target.closest('[data-abrir-carrito]')) dialogo.showModal();
    if (e.target.closest('[data-cerrar-carrito]') || e.target === dialogo) dialogo.close();
  });
  pintar();
}
