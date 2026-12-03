// Video que avanza con el scroll (estándar de la skill 10k-websites, scrub-pipeline.md).
const VIDEO_URL = '/video/hero-scrub.mp4';
const VIDEO_BYTES = 8284391; // tamaño real: respaldo si el servidor no manda Content-Length
const POSTER_URL = '/img/hero-poster.webp';

// Las 5 condiciones de inicio fijo. Deben ser IGUALES a las de estilos.css.
export const GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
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
  const bandas = [...hero.querySelectorAll('.banda')].map((el, n, todas) => ({
    el, a: +el.dataset.a, b: +el.dataset.b, primera: n === 0, ultima: n === todas.length - 1, op: -1, k: -1,
  }));
  bandas.forEach((b, n) => b.el.querySelectorAll('[data-partir]').forEach((t) => partir(t, 7 + n * 13)));

  // ---- medidas (una vez y al cambiar el tamaño; nunca por cuadro) ----
  let top = 0, recorrido = 1;
  const medir = () => { top = hero.offsetTop; recorrido = Math.max(1, hero.offsetHeight - innerHeight); };
  const progreso = () => clamp((scrollY - top) / recorrido, 0, 1);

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
  const inicioCarga = performance.now();
  let ultimaBarra = -1;
  function pintar(p, ahora) {
    const cargaK = smooth((ahora - inicioCarga) / 1100, 0, 1);
    for (const b of bandas) {
      const f = Math.min(0.02, (b.b - b.a) / 3);
      const entra = b.primera ? 1 : smooth(p, b.a, b.a + f);
      const sale = b.ultima ? 0 : smooth(p, b.b - f, b.b);
      const op = +(entra * (1 - sale)).toFixed(3);
      let k = clamp((p - b.a) / Math.min(0.025, (b.b - b.a) * 0.35), 0, 1);
      if (b.primera) k = Math.max(k, cargaK);
      k = +k.toFixed(3);
      if (op !== b.op) { b.op = op; b.el.style.opacity = op; b.el.style.visibility = op > 0 ? 'visible' : 'hidden'; }
      if (Math.abs(k - b.k) > 0.008 || (k !== b.k && (k === 0 || k === 1))) { b.k = k; b.el.style.setProperty('--k', k); }
    }
    const barra = Math.round(p * 1000);
    if (barra !== ultimaBarra) {
      ultimaBarra = barra;
      progresoEl.style.transform = `scaleX(${barra / 1000})`;
      carga.classList.toggle('oculta', p > 0.85); // la pista "baja para armarlo" sobra al final
    }
    return cargaK < 1;
  }

  // ---- bucle suave que descansa cuando llega ----
  let meta = 0, visto = 0, raf = null, ultimo = 0, enPantalla = true;
  function tick(ahora) {
    const dt = Math.min(100, ahora - (ultimo || ahora));
    ultimo = ahora;
    visto += (meta - visto) * (1 - Math.pow(1 - 0.16, dt / 16.667));
    const quieto = Math.abs(meta - visto) < 0.0005;
    if (quieto) visto = meta;
    if (video.duration) pedirSalto(visto * (video.duration - 0.05));
    const sigueCargando = pintar(visto, ahora);
    if (quieto && !sigueCargando) { raf = null; ultimo = 0; } else raf = requestAnimationFrame(tick);
  }
  const arrancar = () => { if (raf === null && enPantalla) raf = requestAnimationFrame(tick); };
  const alScroll = () => { meta = progreso(); arrancar(); };
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; if (enPantalla) alScroll(); }).observe(hero);

  // ---- carga del video como Blob con anillo honesto ----
  let iniciado = false;
  function iniciarUnaVez() {
    if (iniciado) return;
    iniciado = true;
    poster.style.backgroundImage = `url('${POSTER_URL}')`;
    let empezo = false;
    const empezar = () => { if (!empezo) { empezo = true; bajarVideo().catch(fallo); } };
    const img = new Image();
    img.onload = empezar; img.onerror = empezar; img.src = POSTER_URL;
    setTimeout(empezar, 4000);
  }
  async function bajarVideo() {
    const ctrl = new AbortController();
    let guardia = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(VIDEO_URL, { priority: 'low', signal: ctrl.signal });
    if (!res.ok) throw new Error(res.status);
    const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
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

  // ---- interruptor vivo entre video y versión fija ----
  let activo = false;
  function activar() {
    if (activo) return; activo = true;
    medir(); iniciarUnaVez();
    addEventListener('scroll', alScroll, { passive: true });
    bandas.forEach((b) => { b.op = -1; b.k = -1; });
    alScroll();
  }
  function desactivar() {
    if (!activo) return; activo = false;
    removeEventListener('scroll', alScroll);
    if (raf !== null) { cancelAnimationFrame(raf); raf = null; }
  }
  const MQLS = GATES.map((q) => matchMedia(q));
  const decidir = () => (MQLS.some((m) => m.matches) ? desactivar() : activar());
  MQLS.forEach((m) => m.addEventListener('change', decidir));
  addEventListener('resize', () => { medir(); if (activo) alScroll(); });
  document.fonts?.ready.then(() => { medir(); if (activo) alScroll(); });
  decidir();
}
