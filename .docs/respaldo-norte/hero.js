// Inicio: una tarjeta crece a pantalla completa mientras el título se abre en dos (referencia
// "scroll-expansion-hero", rehecha sin bloquear el scroll) y luego el video avanza con el scroll
// (estándar de la skill 10k-websites, scrub-pipeline.md).
import { TEXTOS } from '../config/textos.js';

// bytes = tamaño real: respaldo si el servidor no manda Content-Length
const VIDEOS = {
  computador: { url: '/video/hero-scrub.mp4', bytes: 8284391, poster: '/img/hero-poster.webp' },
  // recorte vertical 540×960 centrado en el vaso (ffmpeg crop=608:1080:1059:0, crf 24, -g 8)
  celular: { url: '/video/hero-scrub-movil.mp4', bytes: 1993546, poster: '/img/hero-poster-movil.webp' },
};

// Las 4 condiciones del diseño de celular (video vertical liviano y textos abajo). IGUALES a las de estilos.css.
export const GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

// Parte los titulares en palabras y letras (una vez), con desplazamientos fijos por semilla
function partir(el, semilla) {
  const r = rng(semilla);
  const lector = el.querySelector('.solo-lector');
  const texto = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
  const total = texto.replace(/\s/g, '').length;
  let i = 0;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  texto.split(' ').forEach((pal, w, todas) => {
    const sw = document.createElement('span');
    sw.className = 'w';
    sw.style.setProperty('--th', (w / Math.max(1, todas.length)) * 0.5);
    [...pal].forEach((ch) => {
      const c = document.createElement('span');
      c.className = 'c';
      c.textContent = ch;
      c.style.setProperty('--th', ((i++ / total) * 0.45 + r() * 0.08).toFixed(3));
      c.style.setProperty('--jx', `${((r() - 0.5) * 80).toFixed(1)}px`);
      c.style.setProperty('--jy', `${((r() - 0.5) * 70).toFixed(1)}px`);
      c.style.setProperty('--jr', `${((r() - 0.5) * 40).toFixed(1)}deg`);
      sw.append(c);
    });
    visual.append(sw, w < todas.length - 1 ? ' ' : '');
  });
  const accesible = document.createElement('span');
  accesible.className = 'solo-lector';
  accesible.textContent = texto + (lector ? lector.textContent : '');
  el.replaceChildren(accesible, visual);
}

export function iniciarHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const escena = hero.querySelector('.hero-escena');
  const video = hero.querySelector('.hero-video');
  const poster = hero.querySelector('.hero-poster');
  const carga = hero.querySelector('.hero-carga');
  const progresoEl = hero.querySelector('.hero-progreso');
  const fijo = hero.querySelector('.hero-fijo');
  const bandas = [...hero.querySelectorAll('.banda')].map((el, n, todas) => ({
    el, a: +el.dataset.a, b: +el.dataset.b, ultima: n === todas.length - 1, op: -1, k: -1,
  }));
  bandas.forEach((b, n) => b.el.querySelectorAll('[data-partir]').forEach((t) => partir(t, 7 + n * 13)));

  // modo: 'video' (computador y celular) o 'quieto' (reducir movimiento: tarjeta fija + texto debajo)
  let modo = 'quieto';
  const E = TEXTOS.hero.expansion;

  // ---- medidas (una vez y al cambiar el tamaño; nunca por cuadro) ----
  let top = 0, recorrido = 1;
  const medir = () => { top = hero.offsetTop; recorrido = Math.max(1, hero.offsetHeight - innerHeight); };
  const progreso = () => clamp((scrollY - top) / recorrido, 0, 1);

  // la barra fija "Pedir" del celular se esconde mientras los botones del inicio están a la vista (si no, los tapa)
  const barraMovil = document.querySelector('.barra-movil');
  const esconderBarra = (si) => barraMovil?.classList.toggle('oculta', si);
  new IntersectionObserver(([e]) => { if (modo === 'quieto') esconderBarra(e.isIntersecting); })
    .observe(fijo.querySelector('.banda-botones'));

  // ---- saltos de video de a uno ----
  let ocupado = false, pendiente = null;
  const pedirSalto = (t) => {
    if (!video.duration) return;
    if (ocupado) { pendiente = t; return; }
    ocupado = true;
    video.currentTime = t;
  };
  video.addEventListener('seeked', () => {
    ocupado = false;
    if (pendiente !== null) { const t = pendiente; pendiente = null; pedirSalto(t); }
  });
  video.addEventListener('error', () => { ocupado = false; pendiente = null; fallo(); });

  // ---- bandas de texto (solo se escribe en la página si algo cambió) ----
  // q = avance del VIDEO (0 a 1), después de la expansión
  function pintar(q) {
    for (const b of bandas) {
      const f = Math.min(0.02, (b.b - b.a) / 3);
      const entra = smooth(q, b.a, b.a + f);
      const sale = b.ultima ? 0 : smooth(q, b.b - f, b.b);
      const op = +(entra * (1 - sale)).toFixed(3);
      const k = +clamp((q - b.a) / Math.min(0.025, (b.b - b.a) * 0.35), 0, 1).toFixed(3);
      if (op !== b.op) {
        if (b.ultima && (op > 0) !== (b.op > 0)) esconderBarra(op > 0);
        b.op = op; b.el.style.opacity = op; b.el.style.visibility = op > 0 ? 'visible' : 'hidden';
      }
      if (Math.abs(k - b.k) > 0.008 || (k !== b.k && (k === 0 || k === 1))) { b.k = k; b.el.style.setProperty('--k', k); }
    }
  }

  // ---- bucle suave que descansa cuando llega ----
  let meta = 0, visto = 0, raf = null, ultimo = 0, enPantalla = true, ultimaX = -1, ultimaBarra = -1;
  function tick(ahora) {
    const dt = Math.min(100, ahora - (ultimo || ahora));
    ultimo = ahora;
    visto += (meta - visto) * (1 - Math.pow(1 - 0.16, dt / 16.667));
    const quieto = Math.abs(meta - visto) < 0.0005;
    if (quieto) visto = meta;
    // x = cuánto creció la tarjeta (0 tarjeta, 1 pantalla completa); lo usa el CSS como --x
    const x = +clamp(visto / E, 0, 1).toFixed(4);
    if (x !== ultimaX) { ultimaX = x; escena.style.setProperty('--x', x); escena.classList.toggle('abierta', x > 0.4); }
    const q = clamp((visto - E) / (1 - E), 0, 1);
    if (video.duration) pedirSalto(q * (video.duration - 0.05));
    pintar(q);
    const barra = Math.round(visto * 1000);
    if (barra !== ultimaBarra) {
      ultimaBarra = barra;
      progresoEl.style.transform = `scaleX(${barra / 1000})`;
      carga.classList.toggle('oculta', q > 0.85); // la pista "baja para armarlo" sobra al final
    }
    if (quieto) { raf = null; ultimo = 0; } else raf = requestAnimationFrame(tick);
  }
  const arrancar = () => { if (raf === null && enPantalla) raf = requestAnimationFrame(tick); };
  const alScroll = () => { meta = progreso(); arrancar(); };
  new IntersectionObserver(([e]) => {
    enPantalla = e.isIntersecting;
    if (modo === 'quieto') return;
    if (enPantalla) alScroll();
    // fuera del inicio la barra "Pedir" (el carrito en celular) vuelve; la banda final se repinta al regresar
    else { esconderBarra(false); bandas[bandas.length - 1].op = -1; }
  }).observe(hero);

  // ---- carga del video como Blob con anillo honesto ----
  let iniciado = false, elegido = VIDEOS.computador;
  function iniciarUnaVez() {
    if (iniciado) return;
    iniciado = true;
    // shortcut: el video se elige una sola vez al cargar; si después giran o agrandan la pantalla se queda el mismo
    elegido = MQLS.some((m) => m.matches) ? VIDEOS.celular : VIDEOS.computador;
    poster.style.backgroundImage = `url('${elegido.poster}')`;
    let empezo = false;
    const empezar = () => { if (!empezo) { empezo = true; bajarVideo().catch(fallo); } };
    const img = new Image();
    img.onload = empezar; img.onerror = empezar; img.src = elegido.poster;
    setTimeout(empezar, 4000);
  }
  async function bajarVideo() {
    const ctrl = new AbortController();
    let guardia = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(elegido.url, { priority: 'low', signal: ctrl.signal });
    if (!res.ok) throw new Error(res.status);
    const total = Number(res.headers.get('Content-Length')) || elegido.bytes;
    const lector = res.body.getReader();
    const trozos = [];
    let llevo = 0, ultimoAnillo = 0;
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      clearTimeout(guardia); guardia = setTimeout(() => ctrl.abort(), 20000);
      trozos.push(value); llevo += value.length;
      const ahora = performance.now();
      if (ahora - ultimoAnillo > 100) { ultimoAnillo = ahora; carga.style.setProperty('--ld', Math.round(126 * (1 - Math.min(1, llevo / total)))); }
    }
    clearTimeout(guardia);
    carga.style.setProperty('--ld', 0);
    video.src = URL.createObjectURL(new Blob(trozos, { type: 'video/mp4' }));
    video.load();
    video.addEventListener('canplay', () => {
      escena.classList.add('video-listo');
      alScroll();
    }, { once: true });
  }
  function fallo() { escena.classList.add('video-fallo'); }

  // ---- interruptor vivo entre video y versión quieta (reducir movimiento) ----
  function cambiarModo(nuevo) {
    if (nuevo === modo) return;
    modo = nuevo;
    if (nuevo === 'quieto') {
      removeEventListener('scroll', alScroll);
      if (raf !== null) { cancelAnimationFrame(raf); raf = null; }
      escena.style.setProperty('--x', 0); ultimaX = 0;
      return;
    }
    addEventListener('scroll', alScroll, { passive: true });
    medir();
    iniciarUnaVez();
    bandas.forEach((b) => { b.op = -1; b.k = -1; });
    ultimaX = -1; ultimaBarra = -1;
    alScroll();
  }
  const MQLS = GATES.map((q) => matchMedia(q));
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)');
  const decidir = () => cambiarModo(REDUCE.matches ? 'quieto' : 'video');
  REDUCE.addEventListener('change', decidir);
  // "MANGUSS" gigante ajustada al ancho de la pantalla (borde de 0,7 %), como máximo el 36 % del alto
  const palabra = hero.querySelector('[data-ajustar]');
  const rango = document.createRange();
  rango.selectNodeContents(palabra); // mide el texto, no la caja (que ocupa todo el ancho)
  const ajustar = () => {
    palabra.style.fontSize = '100px';
    const porAncho = (innerWidth * 0.986 / rango.getBoundingClientRect().width) * 100;
    palabra.style.fontSize = `${Math.min(porAncho, innerHeight * 0.36 / 0.74)}px`;
  };
  ajustar();
  addEventListener('resize', () => { ajustar(); medir(); if (modo !== 'quieto') alScroll(); });
  document.fonts?.ready.then(() => { ajustar(); medir(); if (modo !== 'quieto') alScroll(); });
  decidir();
}
