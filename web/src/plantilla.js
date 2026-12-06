// Arma el HTML de toda la página a partir de config/. Se ejecuta al compilar (vite.config.js),
// así la página llega completa (buena para Google) y ningún texto vive fuera de config/.
import { NEGOCIO, horaBonita } from '../config/negocio.js';
import { CATEGORIAS, PRODUCTOS, NIVELES_ACIDO, DESTACADOS, porId } from '../config/menu.js';
import { TEXTOS as T } from '../config/textos.js';

export const precio = (n) => '$ ' + new Intl.NumberFormat('es-CO').format(n);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (texto) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
const foto = (id) => `/productos/${id}.webp`;

// Dibujos a mano (como la pared del carrito): se dibujan solos con el scroll
const DIBUJOS = {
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

// letras sueltas para las entradas que saltan (el texto completo queda para Google y lectores)
const letras = (texto) => `<span class="solo-lector">${esc(texto)}</span><span aria-hidden="true">${[...texto].map((c, i) => (c === ' ' ? ' ' : `<span class="letra" style="--i:${i}">${esc(c)}</span>`)).join('')}</span>`;

// Apertura de 1,3 s: MANGUSS salta letra por letra y suben franjas en arco con los colores de los productos
function apertura() {
  const franjas = ['--maracuya', '--mango', '--chamoy', '--lima-claro', '--verde-logo'];
  return `<div class="apertura" aria-hidden="true">
  <p class="apertura-logo">${[...NEGOCIO.nombre].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</p>
  ${franjas.map((c, i) => `<span class="franja" style="--c:var(${c});--i:${i}"></span>`).join('')}
</div>`;
}

function hero() {
  const desde = T.hero.desde(precio(Math.min(...PRODUCTOS.filter((p) => p.cat === 'sencillos').map((p) => p.precio))));
  return `<section class="hero" id="inicio" aria-labelledby="hero-t">
  <p class="hero-arriba">${esc(T.hero.arriba)}</p>
  <h1 class="hero-titulo" id="hero-t">${T.hero.titulo.map((l) => `<span class="hero-linea">${letras(l)}</span>`).join(' ')}</h1>
  <div class="vaso hero-vaso" data-vaso="hero"><img class="vaso-respaldo" src="/productos/maracumanguss.webp" alt="" width="800" height="800"></div>
  <div class="hero-pie">
    <p class="hero-desde">${esc(desde)}</p>
    <div class="hero-botones">${botonPedir()}<a class="btn btn-sec" href="#carta">${T.botones.verCarta}</a></div>
  </div>
</section>`;
}

// Escena del Maracumanguss: el video avanza con el scroll (escena.js); los textos entran por hito
function escena() {
  const p = porId('maracumanguss');
  const bandas = T.escena.bandas.map((b) => `<div class="banda" data-a="${b.rango[0]}" data-b="${b.rango[1]}">
    <h2 class="banda-titulo">${esc(b.titulo)}</h2><p class="banda-sub">${esc(b.sub)}</p></div>`).join('');
  return `<section class="escena" id="maracumanguss" aria-labelledby="escena-t">
  <div class="escena-fija">
    <img class="escena-poster" src="/img/maracumanguss-poster.webp" alt="" width="1920" height="1080">
    <video class="escena-video" preload="none" muted playsinline aria-hidden="true" tabindex="-1"></video>
    <img class="escena-foto" src="/img/maracumanguss-final.webp" alt="${esc(p.nombre)}" width="1920" height="1080" loading="lazy">
    <p class="etiqueta escena-etiqueta">${T.escena.etiqueta}</p>
    ${bandas}
    <div class="banda banda-final" data-a="0.72" data-b="1">
      <h2 class="banda-nombre" id="escena-t">${esc(p.nombre)}</h2>
      <p class="banda-sub">${esc(p.desc)} <span class="mono">${precio(p.precio)}</span></p>
      <div class="banda-botones"><button class="btn btn-pedir" type="button" data-ver-producto="${p.id}">${T.botones.pedirEste}</button></div>
    </div>
    <div class="escena-carga" aria-hidden="true">
      <svg class="anillo" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="126" style="stroke-dashoffset:var(--ld,126)"/></svg>
      <span>${T.escena.pista}</span>
    </div>
    <div class="escena-progreso" aria-hidden="true"></div>
  </div>
</section>`;
}

function cinta() {
  const fila = T.cinta.map((t) => `<span>${esc(t)}</span><img src="/img/logo.webp" alt="" width="52" height="52">`).join('');
  return `<div class="cinta" aria-hidden="true"><p class="cinta-fila">${fila.repeat(3)}</p><p class="cinta-fila cinta-vuelta">${fila.repeat(3)}</p></div>`;
}

// Destacados: sección fija con el vaso 3D; cada hito cambia producto, color y nombre gigante
function destacados() {
  const lista = DESTACADOS.map((d) => ({ ...d, p: porId(d.id) }));
  const primero = lista[0];
  return `<section class="destacados" id="destacados" aria-labelledby="dest-t" style="--n:${lista.length}">
  <div class="dest-fijo" style="--color:var(${primero.color})">
    <div class="dest-circulo" aria-hidden="true"></div>
    <h2 class="solo-lector" id="dest-t">${T.destacados.titulo}</h2>
    <p class="dest-palabra" aria-hidden="true"><span>${T.destacados.de}</span><span data-dest-nombre>${esc(primero.p.nombre)}</span></p>
    <div class="vaso dest-vaso" data-vaso="destacados"><img class="vaso-respaldo" data-dest-foto src="/productos/${primero.id}.webp" alt="" width="800" height="800"></div>
    <div class="dest-texto" aria-live="polite">
      <p class="etiqueta">${T.destacados.titulo}</p>
      <h3 class="dest-nombre" data-dest-titulo>${esc(primero.p.nombre)}</h3>
      <p class="dest-desc" data-dest-desc>${esc(primero.p.desc)}</p>
      <p class="mono dest-precio" data-dest-precio>${precio(primero.p.precio)}</p>
      <button class="btn btn-pedir" type="button" data-dest-pedir data-ver-producto="${primero.id}">${T.destacados.pedir}</button>
    </div>
    <ul class="dest-selector">${lista.map((d, i) => `<li><button type="button" data-dest="${i}" aria-label="${esc(T.destacados.elegir(d.p.nombre))}"${i ? '' : ' aria-current="true"'}><img src="/productos/${d.id}.webp" alt="" width="64" height="64" loading="lazy"></button></li>`).join('')}</ul>
  </div>
</section>`;
}

function momentos() {
  return `<section class="momentos" aria-labelledby="mom-t">
  <h2 class="titulo" id="mom-t">${esc(T.momentos.titulo)}</h2>
  ${T.momentos.lineas.map((l, i) => `<p class="momento" data-lado="${i % 2 ? 1 : -1}" aria-hidden="true">${esc(l.antes)} <img src="/productos/${l.foto}.webp" alt="" width="800" height="800" loading="lazy"> ${esc(l.despues)}</p>`).join('')}
  <p class="solo-lector">${T.momentos.lineas.map((l) => `${l.antes} ${l.despues}`).join('. ')}.</p>
</section>`;
}

function llamado() {
  return `<section class="llamado" aria-labelledby="llamado-t">
  <img class="llamado-foto" src="/img/maracumanguss-final.webp" alt="" width="1920" height="1080" loading="lazy">
  <div class="llamado-tarjeta oscuro">
    <h2 class="llamado-titulo" id="llamado-t">${T.llamado.titulo.map(esc).join('<br>')}</h2>
    <p>${esc(T.llamado.texto)}</p>
    <div class="llamado-botones">${botonPedir()}<a class="btn btn-sec" href="${NEGOCIO.mapa}" target="_blank" rel="noopener">${T.botones.comoLlegar}</a></div>
  </div>
</section>`;
}

function acido() {
  return `<section class="acido oscuro" id="acido" aria-labelledby="acido-t">
  <h2 class="titulo" id="acido-t">${T.acido.titulo}</h2>
  <p class="acido-instr">${T.acido.instruccion}</p>
  <div class="acido-medidor" role="meter" aria-valuemin="0" aria-valuemax="${NIVELES_ACIDO.length}" aria-valuenow="0" aria-label="Nivel de ácido">
    <div class="acido-lleno"></div>
    <ol>${NIVELES_ACIDO.map((n) => `<li>${esc(n.nombre)}</li>`).join('')}</ol>
  </div>
  <div class="acido-controles">
    <p class="acido-pista" aria-hidden="true"><span class="acido-dedo"></span>${T.acido.pista}</p>
    <button class="btn-acido" type="button" data-sostener><span class="btn-acido-lleno" aria-hidden="true"></span><span data-acido-texto>${T.acido.boton}</span></button>
    <button class="enlace acido-reiniciar" type="button" data-acido-reiniciar hidden>${T.acido.reiniciar}</button>
  </div>
  <p class="acido-estado" data-acido-estado aria-live="polite"></p>
  <div class="acido-niveles">${NIVELES_ACIDO.map((n, i) => `<div class="nivel" data-nivel="${i + 1}">
    <h3>${esc(n.nombre)}</h3><p>${esc(n.frase)}</p>
    <ul>${n.productos.map((id) => { const p = porId(id); return `<li><button type="button" data-ver-producto="${id}"><img src="${foto(id)}" alt="" loading="lazy" width="56" height="56">${esc(p.nombre)}<span class="mono">${precio(p.precio)}</span></button></li>`; }).join('')}</ul>
  </div>`).join('')}</div>
  ${dibujo('limon', 'dibujo-acido')}
</section>`;
}

export const etiquetas = (p) => [
  ...(p.picante ? [`<span class="tag tag-pica" title="Picante">${'🌶'.repeat(p.picante)}</span>`] : []),
  ...(p.etiquetas || []).map((e) => `<span class="tag">${T.carta[e]}</span>`),
].join('');

// Carta: carrusel 3D por categoría (referencia "circular testimonials"). Todos los productos van en el HTML
// (Google los lee); movimiento.js muestra solo los de la categoría elegida. Tocar la foto abre la ventana de pedido.
function carta() {
  const primero = PRODUCTOS.find((p) => p.cat === CATEGORIAS[0].id);
  const fotos = PRODUCTOS.map((p) => `<li class="producto" data-id="${p.id}" data-cat="${p.cat}">
    <button class="producto-foto" type="button" data-ver-producto="${p.id}" aria-label="${esc(p.nombre)}, ${precio(p.precio)}"><img src="${foto(p.id)}" alt="" loading="lazy" width="800" height="800"></button>
    <p class="solo-lector">${esc(p.desc)}</p>
  </li>`).join('');
  return `<section class="carta" id="carta" aria-labelledby="carta-t">
  <div class="carta-cabeza">
    <h2 class="titulo" id="carta-t">${T.carta.titulo}</h2>
    <div class="filtros" role="group" aria-label="Categorías de la carta">
      ${CATEGORIAS.map((c, i) => `<button class="pildora${i ? '' : ' activa'}" type="button" data-filtro="${c.id}" aria-pressed="${!i}">${esc(c.nombre)}</button>`).join('')}
    </div>
  </div>
  <div class="carrusel" data-carrusel role="region" aria-roledescription="carrusel" aria-label="${T.carta.titulo}" tabindex="0">
    <ul class="carrusel-fotos">${fotos}</ul>
    <div class="carrusel-info">
      <div class="carrusel-texto" data-info aria-live="polite">
        <p class="etiqueta" data-info-cat>${esc(CATEGORIAS[0].nombre)}</p>
        <h3 class="carrusel-nombre" data-info-nombre>${esc(primero.nombre)}</h3>
        <p class="carrusel-precio mono" data-info-precio>${precio(primero.precio)}</p>
        <p class="carrusel-desc" data-info-desc>${esc(primero.desc)}</p>
        <div class="carrusel-tags" data-info-tags>${etiquetas(primero)}</div>
      </div>
      <div class="carrusel-acciones">
        <button class="btn btn-pedir" type="button" data-info-pedir data-ver-producto="${primero.id}">${T.botones.agregar}</button>
        <button class="btn-flecha" type="button" data-anterior aria-label="${T.carta.anterior}"><span aria-hidden="true">←</span></button>
        <button class="btn-flecha" type="button" data-siguiente aria-label="${T.carta.siguiente}"><span aria-hidden="true">→</span></button>
        <span class="mono carrusel-pos" data-info-pos></span>
      </div>
      <p class="etiqueta carrusel-pista">${T.carta.toca}</p>
    </div>
  </div>
</section>`;
}

// Números gigantes que entran desenfocados (referencia "Norte")
function numeros() {
  const fila = (n, leyenda, der) => `<div class="cifra${der ? ' cifra-der' : ''}"><p class="cifra-n" data-desenfoque>${n}</p><p class="cifra-leyenda">${leyenda.map(esc).join('<br>')}</p></div>`;
  return `<section class="numeros" aria-label="${T.numeros.titulo(NEGOCIO.nombre)}">
  ${fila(`${NEGOCIO.google.nota} ★`, T.numeros.google(NEGOCIO.google.opiniones))}
  ${fila(NEGOCIO.seguidores, T.numeros.instagram, true)}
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
    <p class="reloj" aria-hidden="true"><span data-reloj-h>--</span><span class="reloj-dos">:</span><span data-reloj-m>--</span></p>
    <p class="reloj-leyenda">${T.local.hora}</p>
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
  return `<footer class="pie oscuro">
  <div class="pie-cta"><h2 class="titulo">${T.pie.titulo}</h2>${botonPedir('btn-grande')}</div>
  <div class="pie-fisica" data-fisica><p class="etiqueta pie-juega">${T.pie.juega}</p></div>
  <ul class="pie-redes">
    <li><a href="${NEGOCIO.instagram}" target="_blank" rel="noopener">${T.pie.redes.instagram}</a></li>
    <li><a href="${NEGOCIO.tiktok}" target="_blank" rel="noopener">${T.pie.redes.tiktok}</a></li>
    <li><a href="${NEGOCIO.rappi}" target="_blank" rel="noopener">${T.pie.redes.rappi}</a></li>
  </ul>
  <p class="pie-legal">${esc(NEGOCIO.direccion)} · ${T.pie.privacidad}<br>${esc(T.pie.nota)}</p>
  <p class="pie-letras" aria-hidden="true">${NEGOCIO.nombre}</p>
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
</dialog>
<dialog class="producto-dialogo" aria-labelledby="pd-nombre">
  <button type="button" class="carrito-cerrar pd-cerrar" data-cerrar-producto aria-label="${T.producto.cerrar}">×</button>
  <img class="pd-foto" data-pd-foto alt="" width="800" height="800">
  <div class="pd-cuerpo">
    <p class="etiqueta" data-pd-cat></p>
    <h2 class="pd-nombre" id="pd-nombre" data-pd-nombre></h2>
    <p class="pd-desc" data-pd-desc></p>
    <div class="carrusel-tags" data-pd-tags></div>
    <div class="pd-fila">
      <span class="pd-precio mono" data-pd-precio></span>
      <div class="carrito-cant" role="group" aria-label="${T.producto.cantidad}">
        <button type="button" data-pd-menos aria-label="${T.producto.menos}">−</button><b data-pd-cant aria-live="polite">1</b><button type="button" data-pd-mas aria-label="${T.producto.mas}">+</button>
      </div>
    </div>
    <button class="btn btn-pedir" type="button" data-pd-agregar>${T.producto.agregar}</button>
    <a class="btn btn-sec" data-pd-ya target="_blank" rel="noopener" href="${wa(T.carrito.mensajeSimple)}">${T.producto.pedirYa}</a>
  </div>
</dialog>`;
}

export function pagina() {
  return `${apertura()}${nav()}<main id="main" tabindex="-1">${hero()}${escena()}${cinta()}${destacados()}${acido()}${carta()}${momentos()}${numeros()}${resena()}${llamado()}${local()}</main>${pie()}${carrito()}`;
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
