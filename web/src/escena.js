// Escena del Maracumanguss: el video avanza con el scroll (estándar de la skill 10k-websites, scrub-pipeline.md)
// y los textos entran por hito. Motor heredado del inicio 3·2·1 de la sesión 2, sin la tarjeta que crecía.

// bytes = tamaño real: respaldo si el servidor no manda Content-Length
const VIDEOS = {
  computador: { url: '/video/maracumanguss.mp4', bytes: 8138638 },
  celular: { url: '/video/maracumanguss-movil.mp4', bytes: 2855447 }, // 960×540 completo (nada recortado)
};
const CELULAR = '(max-width: 900px), (pointer: coarse)';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

export function iniciarEscena() {
  const s = document.querySelector('.escena');
  if (!s) return;
  const fija = s.querySelector('.escena-fija');
  const video = s.querySelector('.escena-video');
  const carga = s.querySelector('.escena-carga');
  const barra = s.querySelector('.escena-progreso');
  const bandas = [...s.querySelectorAll('.banda')].map((el, n, todas) => ({ el, a: +el.dataset.a, b: +el.dataset.b, ultima: n === todas.length - 1, op: -1 }));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fija.classList.add('quieta'); return; }

  let top = 0, recorrido = 1;
  const medir = () => { top = s.offsetTop; recorrido = Math.max(1, s.offsetHeight - innerHeight); };
  const progreso = () => clamp((scrollY - top) / recorrido, 0, 1);

  // saltos de video de a uno: pedir otro mientras el anterior no termina traba el navegador
  let ocupado = false, pendiente = null;
  const saltar = (t) => {
    if (!video.duration) return;
    if (ocupado) { pendiente = t; return; }
    ocupado = true; video.currentTime = t;
  };
  video.addEventListener('seeked', () => { ocupado = false; if (pendiente !== null) { const t = pendiente; pendiente = null; saltar(t); } });
  video.addEventListener('error', () => fija.classList.add('fallo'));

  // textos por hito: entran completos con una clase (nunca a medias pegados al scroll)
  const pintar = (q) => bandas.forEach((b) => {
    const on = q >= b.a && (b.ultima || q < b.b) ? 1 : 0;
    if (on !== b.op) { b.op = on; b.el.classList.toggle('activa', !!on); }
  });

  let meta = 0, visto = 0, raf = null, ultimo = 0, enPantalla = false;
  function tick(ahora) {
    const dt = Math.min(100, ahora - (ultimo || ahora)); ultimo = ahora;
    visto += (meta - visto) * (1 - Math.pow(1 - 0.2, dt / 16.667));
    const quieto = Math.abs(meta - visto) < 0.0005;
    if (quieto) visto = meta;
    if (video.duration) saltar(visto * (video.duration - 0.05));
    pintar(visto);
    barra.style.transform = `scaleX(${visto.toFixed(3)})`;
    carga.classList.toggle('oculta', visto > 0.05);
    fija.style.setProperty('--fin', suave(visto, 0.9, 1).toFixed(3));
    if (quieto) { raf = null; ultimo = 0; } else raf = requestAnimationFrame(tick);
  }
  const alScroll = () => { if (!enPantalla) return; meta = progreso(); if (raf === null) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', alScroll, { passive: true });
  addEventListener('resize', () => { medir(); alScroll(); });

  // los 8 MB del video nunca compiten con la apertura ni con las fotos del inicio
  const esperarCarga = () => (document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true })));
  let iniciado = false;
  new IntersectionObserver(([e]) => {
    enPantalla = e.isIntersecting;
    if (!enPantalla) return;
    if (!iniciado) { iniciado = true; esperarCarga().then(bajar).catch(() => fija.classList.add('fallo')); }
    medir(); alScroll();
  }, { rootMargin: '50% 0px' }).observe(s); // empieza a bajar media pantalla antes de llegar

  // el video se baja entero (Blob) con un anillo honesto: así cada salto es instantáneo
  async function bajar() {
    const elegido = matchMedia(CELULAR).matches ? VIDEOS.celular : VIDEOS.computador;
    const ctrl = new AbortController();
    let guardia = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(elegido.url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(res.status);
    const total = Number(res.headers.get('Content-Length')) || elegido.bytes;
    const lector = res.body.getReader();
    const trozos = [];
    let llevo = 0;
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      clearTimeout(guardia); guardia = setTimeout(() => ctrl.abort(), 20000);
      trozos.push(value); llevo += value.length;
      carga.style.setProperty('--ld', Math.round(126 * (1 - Math.min(1, llevo / total))));
    }
    clearTimeout(guardia);
    video.src = URL.createObjectURL(new Blob(trozos, { type: 'video/mp4' }));
    video.load();
    video.addEventListener('canplay', () => { fija.classList.add('lista'); medir(); alScroll(); }, { once: true });
  }
  medir();
}
