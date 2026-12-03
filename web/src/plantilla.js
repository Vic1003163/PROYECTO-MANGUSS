// Arma el HTML de toda la página a partir de config/. Se ejecuta al compilar (vite.config.js),
// así la página llega completa (buena para Google) y ningún texto vive fuera de config/.
import { NEGOCIO, horaBonita } from '../config/negocio.js';
import { CATEGORIAS, PRODUCTOS, NIVELES_ACIDO, porId } from '../config/menu.js';
import { TEXTOS as T } from '../config/textos.js';

export const precio = (n) => '$ ' + new Intl.NumberFormat('es-CO').format(n);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (texto) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
const foto = (id) => `/productos/${id}.webp`;

// Dibujos a mano (como la pared del carrito): se dibujan solos con el scroll
const DIBUJOS = {
  mango: '<path d="M30 70c-14-20 2-52 30-56 22-3 36 14 30 34-6 22-34 40-60 22z"/><path d="M58 15c4-6 10-9 16-9"/><path d="M61 13c-6-5-13-5-18-1 6 4 12 4 18 1z"/>',
  limon: '<circle cx="50" cy="50" r="34"/><path d="M50 16v68M16 50h68M26 26l48 48M74 26 26 74"/>',
  sandia: '<path d="M12 40a38 38 0 0 0 76 0z"/><path d="M20 40a30 30 0 0 0 60 0"/><path d="M38 52v4M50 56v4M62 52v4"/>',
};
const dibujo = (n, clase = '') => `<svg class="dibujo ${clase}" viewBox="0 0 100 100" aria-hidden="true">${DIBUJOS[n]}</svg>`;

const botonPedir = (clase = '') => `<a class="btn btn-pedir ${clase}" href="${wa(T.carrito.mensajeSimple)}" data-pedir target="_blank" rel="noopener">${T.botones.pedir}</a>`;

function nav() {
  return `<a class="saltar" href="#main">Saltar al contenido</a>
<nav class="nav" aria-label="Principal">
  <a class="nav-logo" href="#inicio"><img src="/img/logo.webp" alt="${NEGOCIO.nombre}" width="52" height="52"></a>
  <div class="nav-pildoras">
    <a class="pildora" href="#carta">${T.nav.carta}</a>
    <a class="pildora" href="#acido">${T.nav.acido}</a>
    <a class="pildora" href="#local">${T.nav.local}</a>
    <button class="pildora pildora-pedir" type="button" data-abrir-carrito>${T.nav.pedir}<span class="contador" data-contador hidden></span></button>
  </div>
</nav>`;
}

function hero() {
  const bandas = T.hero.bandas.map((b, i) => {
    const titulo = b.numero
      ? `<p class="numero" data-partir aria-hidden="true">${b.numero}</p>`
      : i === 0
        ? `<h1 class="banda-titulo" data-partir>${esc(b.titulo)}<span class="solo-lector"> 3, 2, 1</span></h1>`
        : `<h2 class="banda-titulo" data-partir>${esc(b.titulo)}</h2>`;
    const botones = b.entrada === 'final'
      ? `<div class="banda-botones">${botonPedir()}<a class="btn btn-sec" href="#carta">${T.botones.verCarta}</a></div>` : '';
    return `<div class="banda banda-${b.entrada}" data-a="${b.rango[0]}" data-b="${b.rango[1]}" data-entrada="${b.entrada}">
      ${titulo}<p class="banda-sub">${esc(b.sub)}</p>${botones}</div>`;
  }).join('');

  return `<section class="hero" id="inicio" aria-label="Inicio">
  <div class="hero-escena">
    <div class="hero-poster"></div>
    <video class="hero-video" preload="none" muted playsinline aria-hidden="true" tabindex="-1"></video>
    <div class="hero-velo" aria-hidden="true"></div>
    ${bandas}
    <div class="hero-carga" aria-hidden="true">
      <svg class="anillo" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="126" style="stroke-dashoffset:var(--ld,126)"/></svg>
      <span>${T.hero.pista}</span>
    </div>
    <div class="hero-progreso" aria-hidden="true"></div>
  </div>
  <div class="hero-fijo">
    <img src="/img/k3.webp" alt="" width="1920" height="1080" fetchpriority="high">
    <div class="hero-fijo-texto">
      <p class="hero-fijo-titulo">${esc(T.heroFijo.titulo)}</p>
      <p>${esc(T.heroFijo.sub)}</p>
      ${botonPedir()}
    </div>
  </div>
</section>`;
}

function somos() {
  const mini = (img) => `<span class="mini" aria-hidden="true"><img src="/img/${img}.webp" alt="" loading="lazy"></span>`;
  const texto = esc(T.somos.texto)
    .replace('{mango}', `mango ${mini('k1')}`)
    .replace('{chamoy}', `chamoy ${mini('k3')}`);
  return `<section class="somos" id="somos" aria-labelledby="somos-t">
  <div class="somos-texto">
    <p class="etiqueta" id="somos-t">${T.somos.etiqueta}</p>
    <p class="manifiesto" data-palabras>${texto}</p>
  </div>
  <svg class="hilos" aria-hidden="true"></svg>
  <aside class="somos-margen">
    <ul>${T.somos.notas.map((n) => `<li class="nota"><span class="punto"></span>${esc(n)}</li>`).join('')}</ul>
  </aside>
  ${dibujo('mango', 'dibujo-somos')}
</section>`;
}

function arma() {
  return `<section class="arma" id="arma" aria-labelledby="arma-t">
  <div class="arma-fijo">
    <h2 class="titulo" id="arma-t">${T.arma.titulo}</h2>
    <div class="tira">${T.arma.pasos.map((p) => `<figure class="cuadro"><img src="/img/${p.img}.webp" alt="${esc(p.nombre)}" loading="lazy" width="1920" height="1080"></figure>`).join('')}</div>
    <div class="regla"><div class="regla-linea"><span class="regla-lleno"></span></div>
      <ol>${T.arma.pasos.map((p) => `<li><b>${p.num}</b> ${esc(p.nombre)}<span class="regla-frase">${esc(p.frase)}</span></li>`).join('')}</ol>
    </div>
    <a class="enlace" href="#carta" data-filtro-ir="adiciones">${T.arma.remate}</a>
  </div>
</section>`;
}

function acido() {
  return `<section class="acido" id="acido" aria-labelledby="acido-t">
  <h2 class="titulo" id="acido-t">${T.acido.titulo}</h2>
  <p class="acido-instr">${T.acido.instruccion}</p>
  <div class="acido-medidor" role="meter" aria-valuemin="0" aria-valuemax="${NIVELES_ACIDO.length}" aria-valuenow="0" aria-label="Nivel de ácido">
    <div class="acido-lleno"></div>
    <ol>${NIVELES_ACIDO.map((n) => `<li>${esc(n.nombre)}</li>`).join('')}</ol>
  </div>
  <button class="btn btn-acido" type="button" data-sostener>${T.acido.boton}</button>
  <div class="acido-niveles">${NIVELES_ACIDO.map((n, i) => `<div class="nivel" data-nivel="${i + 1}">
    <h3>${esc(n.nombre)}</h3><p>${esc(n.frase)}</p>
    <ul>${n.productos.map((id) => { const p = porId(id); return `<li><a href="#p-${id}" data-ir-producto="${id}"><img src="${foto(id)}" alt="" loading="lazy" width="56" height="56">${esc(p.nombre)}<span class="mono">${precio(p.precio)}</span></a></li>`; }).join('')}</ul>
  </div>`).join('')}</div>
  ${dibujo('limon', 'dibujo-acido')}
</section>`;
}

function carta() {
  const etiquetas = (p) => [
    ...(p.picante ? [`<span class="tag tag-pica" title="Picante">${'🌶'.repeat(p.picante)}</span>`] : []),
    ...(p.etiquetas || []).map((e) => `<span class="tag">${T.carta[e]}</span>`),
  ].join('');
  const filas = PRODUCTOS.map((p) => `<li class="fila" id="p-${p.id}" data-cat="${p.cat}" data-foto="${foto(p.id)}" tabindex="0">
    <img class="fila-mini" src="${foto(p.id)}" alt="" loading="lazy" width="64" height="64">
    <div class="fila-nombre"><h3>${esc(p.nombre)}</h3><p>${esc(p.desc)}</p></div>
    <div class="fila-tags">${etiquetas(p)}</div>
    <span class="fila-precio mono">${precio(p.precio)}</span>
    <button class="fila-mas" type="button" data-agregar="${p.id}" aria-label="${T.botones.agregar} ${esc(p.nombre)}">+</button>
  </li>`).join('');
  return `<section class="carta" id="carta" aria-labelledby="carta-t">
  <div class="carta-cabeza">
    <h2 class="titulo" id="carta-t">${T.carta.titulo}</h2>
    <div class="filtros" role="group" aria-label="Filtrar la carta">
      <button class="pildora activa" type="button" data-filtro="todo" aria-pressed="true">${T.carta.todo}</button>
      ${CATEGORIAS.map((c) => `<button class="pildora" type="button" data-filtro="${c.id}" aria-pressed="false">${esc(c.nombre)}</button>`).join('')}
    </div>
  </div>
  <ul class="filas">${filas}</ul>
  <p class="carta-cuenta mono" data-cuenta aria-live="polite">${T.carta.contador(PRODUCTOS.length)}</p>
  <img class="foto-cursor" alt="" aria-hidden="true">
</section>`;
}

function resena() {
  const ids = ['explosion-acida', 'manguss-hot', 'pepinos-lokos', 'maracumanguss', 'manguss-candy', 'michelulada', 'lulada-manguss', 'pina-picosita', 'coco-manguss', 'uvas-grandes', 'michelada-hot', 'mora-manguss'];
  const prof = [0.9, 0.35, 0.7, 0.2, 1, 0.5, 0.3, 0.8, 0.45, 0.25, 0.6, 0.15];
  return `<section class="resena" aria-labelledby="resena-t">
  <div class="flotantes" aria-hidden="true">${ids.map((id, i) => `<img src="${foto(id)}" alt="" loading="lazy" data-prof="${prof[i]}">`).join('')}</div>
  <figure class="resena-centro">
    <blockquote id="resena-t">“${esc(T.resena.frase)}”</blockquote>
    <figcaption>${esc(T.resena.autor)} · <a href="${NEGOCIO.resenas}" target="_blank" rel="noopener">${T.resena.resumen(NEGOCIO.google.nota, NEGOCIO.google.opiniones)}</a></figcaption>
  </figure>
</section>`;
}

function local() {
  const extras = [NEGOCIO.servicios[0], NEGOCIO.mascotas && T.local.mascotas, T.local.parqueo].filter(Boolean);
  return `<section class="local" id="local" aria-labelledby="local-t">
  <div class="local-datos">
    <h2 class="titulo" id="local-t">${T.local.titulo}</h2>
    <p class="local-dir">${esc(NEGOCIO.direccion)}</p>
    <p class="estado" data-estado></p>
    <h3>${T.local.horarioTitulo}</h3>
    <ul class="horario">${NEGOCIO.horario.map((f) => `<li><span>${f.texto}</span><span class="mono">${horaBonita(f.abre)} a ${horaBonita(f.cierra)}</span></li>`).join('')}</ul>
    <ul class="extras">${extras.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
    <a class="btn btn-sec" href="${NEGOCIO.mapa}" target="_blank" rel="noopener">${T.botones.comoLlegar}</a>
  </div>
  <div class="preguntas">
    <h2 class="titulo">${T.preguntas.titulo}</h2>
    ${T.preguntas.lista.map((q) => `<details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join('')}
  </div>
  ${dibujo('sandia', 'dibujo-local')}
</section>`;
}

function pie() {
  return `<footer class="pie">
  <div class="pie-cta"><h2 class="titulo">${T.pie.titulo}</h2>${botonPedir('btn-grande')}</div>
  <ul class="pie-redes">
    <li><a href="${NEGOCIO.instagram}" target="_blank" rel="noopener">Instagram</a></li>
    <li><a href="${NEGOCIO.tiktok}" target="_blank" rel="noopener">TikTok</a></li>
    <li><a href="${NEGOCIO.rappi}" target="_blank" rel="noopener">Rappi</a></li>
  </ul>
  <p class="pie-letras" aria-hidden="true">${NEGOCIO.nombre}</p>
  <p class="pie-legal">${esc(NEGOCIO.direccion)} · ${T.pie.privacidad}<br>${esc(T.pie.nota)}</p>
</footer>`;
}

function carrito() {
  return `<div class="barra-movil"><button class="btn btn-pedir" type="button" data-abrir-carrito data-barra>${T.botones.pedir}</button></div>
<dialog class="carrito" aria-labelledby="carrito-t">
  <div class="carrito-cabeza"><h2 id="carrito-t">${T.carrito.titulo}</h2><button type="button" class="carrito-cerrar" data-cerrar-carrito aria-label="${T.carrito.cerrar}">×</button></div>
  <ul class="carrito-lista" data-lista></ul>
  <p class="carrito-vacio" data-vacio>${T.carrito.vacio}</p>
  <div class="carrito-pie"><span>${T.carrito.total}</span><span class="mono" data-total>${precio(0)}</span></div>
  <a class="btn btn-pedir" data-enviar target="_blank" rel="noopener" href="${wa(T.carrito.mensajeSimple)}">${T.carrito.enviar}</a>
</dialog>`;
}

export function pagina() {
  return `${nav()}<main id="main" tabindex="-1">${hero()}${somos()}${arma()}${acido()}${carta()}${resena()}${local()}</main>${pie()}${carrito()}`;
}

export function cabeza() {
  return `<title>${esc(T.seo.titulo)}</title>
<meta name="theme-color" content="${NEGOCIO.colorNavegador}">
<meta name="description" content="${esc(T.seo.descripcion)}">
<meta property="og:title" content="${esc(T.seo.titulo)}">
<meta property="og:description" content="${esc(T.seo.descripcion)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CO">
<meta property="og:url" content="${NEGOCIO.urlPublica}/">
<meta property="og:image" content="${NEGOCIO.urlPublica}/img/compartir.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<link rel="canonical" href="${NEGOCIO.urlPublica}/">`;
}
