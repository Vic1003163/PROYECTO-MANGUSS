// Movimiento de las secciones (como Margem): Lenis + GSAP ScrollTrigger.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { TEXTOS } from '../config/textos.js';
import { abiertoAhora } from '../config/negocio.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finoPuntero = matchMedia('(pointer: fine)').matches;

export function iniciarMovimiento() {
  navegacion();
  somos();
  arma();      // las secciones fijas se crean ANTES de Lenis (si no, la página se traba)
  acidometro();
  carta();
  resena();
  pie();
  dibujos();
  estadoLocal();
  pausarOculto();

  if (!reduce) {
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function navegacion() {
  const nav = document.querySelector('.nav');
  let antes = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    const oculta = y > innerHeight * 0.5 && y > antes;
    nav.classList.toggle('oculta', oculta);
    nav.classList.toggle('velo', !oculta && y > innerHeight * 0.5);
    antes = y;
  }, { passive: true });
}

function somos() {
  const p = document.querySelector('[data-palabras]');
  // envuelve cada palabra (sin tocar las mini fotos)
  [...p.childNodes].forEach((n) => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((t) => {
      if (!t.trim()) { frag.append(t); return; }
      const s = document.createElement('span'); s.className = 'palabra'; s.textContent = t; frag.append(s);
    });
    n.replaceWith(frag);
  });
  const palabras = p.querySelectorAll('.palabra, .mini');
  if (!reduce) {
    gsap.from(palabras, { yPercent: 60, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.022, scrollTrigger: { trigger: p, start: 'top 75%' } });
  }

  // hilos curvos de 1 px desde palabras del texto hasta cada nota del margen
  const svg = document.querySelector('.somos .hilos');
  const notas = [...document.querySelectorAll('.somos .nota')];
  const seccion = document.querySelector('.somos');
  const anclas = [0.12, 0.45, 0.8].map((f) => palabras[Math.floor(f * (palabras.length - 1))]);
  const dibujar = () => {
    if (!finoPuntero || innerWidth < 900) { svg.replaceChildren(); return; }
    const caja = seccion.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${caja.width} ${caja.height}`);
    svg.innerHTML = notas.map((n, i) => {
      // el hilo sale del final de la línea donde está la palabra ancla
      const y0 = anclas[i].getBoundingClientRect().top;
      const a = [...palabras].map((w) => w.getBoundingClientRect()).filter((r) => Math.abs(r.top - y0) < 12).reduce((m, r) => (r.right > m.right ? r : m));
      const d = n.querySelector('.punto').getBoundingClientRect();
      const x1 = a.right - caja.left + 6, y1 = a.top + a.height * 0.55 - caja.top;
      const x2 = d.left - caja.left + 4, y2 = d.top + d.height / 2 - caja.top;
      const mx = (x1 + x2) / 2;
      return `<path d="M${x1} ${y1} C ${mx} ${y1 + 40}, ${mx} ${y2 - 20}, ${x2} ${y2}" pathLength="1"/>`;
    }).join('');
    svg.querySelectorAll('path').forEach((path, i) => {
      if (reduce) return;
      gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: seccion, start: `top+=${i * 60} 70%`, end: `top+=${i * 60 + 220} 40%`, scrub: true } });
      gsap.fromTo(notas[i], { opacity: 0, x: 12 }, { opacity: 1, x: 0, scrollTrigger: { trigger: seccion, start: `top+=${i * 60 + 200} 45%`, toggleActions: 'play none none reverse' } });
    });
  };
  ScrollTrigger.addEventListener('refreshInit', () => svg.replaceChildren());
  ScrollTrigger.addEventListener('refresh', dibujar);
  dibujar();
}

function arma() {
  const s = document.querySelector('.arma');
  const tira = s.querySelector('.tira');
  const cuadros = [...tira.children];
  const pasos = [...s.querySelectorAll('.regla li')];
  const lleno = s.querySelector('.regla-lleno');
  const marcar = (i) => { cuadros.forEach((c, j) => c.classList.toggle('activo', j === i)); pasos.forEach((p, j) => p.classList.toggle('activo', j === i)); };
  marcar(0);
  if (reduce || innerWidth < 900) return;
  // la tira se desliza para que el cuadro activo pase por el centro, sin dejar vacío en las puntas
  const desplazar = () => -(tira.scrollWidth - tira.parentElement.clientWidth);
  gsap.timeline({
    scrollTrigger: {
      trigger: s, start: 'top top', end: () => `+=${innerHeight * 2.6}`, pin: s.querySelector('.arma-fijo'), scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => { lleno.style.transform = `scaleX(${st.progress})`; marcar(Math.min(cuadros.length - 1, Math.floor(st.progress * cuadros.length))); },
    },
  }).to(tira, { x: desplazar, ease: 'none' });
}

function acidometro() {
  const s = document.querySelector('.acido');
  const boton = s.querySelector('[data-sostener]');
  const medidor = s.querySelector('.acido-medidor');
  const niveles = [...s.querySelectorAll('.nivel')];
  const n = niveles.length;
  let valor = 0, sosteniendo = false, raf = null, ultimo = 0;
  const pintar = () => {
    medidor.style.setProperty('--v', valor);
    const nivel = Math.min(n, Math.floor(valor * n + 0.001));
    medidor.setAttribute('aria-valuenow', nivel);
    niveles.forEach((el, i) => el.classList.toggle('encendido', i < nivel));
    s.classList.toggle('al-fondo', nivel === n);
  };
  const tick = (t) => {
    const dt = Math.min(64, t - (ultimo || t)); ultimo = t;
    valor = sosteniendo ? Math.min(1, valor + dt / 2400) : Math.max(0, valor - dt / 1600);
    pintar();
    if ((sosteniendo && valor < 1) || (!sosteniendo && valor > 0 && valor < 1)) raf = requestAnimationFrame(tick);
    else { raf = null; ultimo = 0; }
  };
  const empezar = (e) => { e.preventDefault(); sosteniendo = true; if (!raf) raf = requestAnimationFrame(tick); };
  const soltar = () => { sosteniendo = false; if (!raf) raf = requestAnimationFrame(tick); };
  if (reduce) { valor = 1; pintar(); boton.hidden = true; return; }
  boton.addEventListener('pointerdown', empezar);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => boton.addEventListener(ev, soltar));
  boton.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) empezar(e); });
  boton.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') soltar(); });
  pintar();
}

function carta() {
  const s = document.querySelector('.carta');
  const filas = [...s.querySelectorAll('.fila')];
  const filtros = [...s.querySelectorAll('[data-filtro]')];
  const cuenta = s.querySelector('[data-cuenta]');
  const filtrar = (cat) => {
    let n = 0;
    filas.forEach((f) => { const ver = cat === 'todo' || f.dataset.cat === cat; f.hidden = !ver; n += ver; });
    filtros.forEach((b) => { const on = b.dataset.filtro === cat; b.classList.toggle('activa', on); b.setAttribute('aria-pressed', on); });
    cuenta.textContent = TEXTOS.carta.contador(n);
    ScrollTrigger.refresh();
  };
  filtros.forEach((b) => b.addEventListener('click', () => filtrar(b.dataset.filtro)));
  document.querySelectorAll('[data-filtro-ir]').forEach((a) => a.addEventListener('click', () => filtrar(a.dataset.filtroIr)));
  document.querySelectorAll('[data-ir-producto]').forEach((a) => a.addEventListener('click', () => filtrar('todo')));

  // la foto del producto sigue al cursor (solo con mouse)
  if (!finoPuntero) return;
  const img = s.querySelector('.foto-cursor');
  const qx = gsap.quickTo(img, 'x', { duration: 0.55, ease: 'power3' });
  const qy = gsap.quickTo(img, 'y', { duration: 0.55, ease: 'power3' });
  let actual = null;
  const mostrar = (fila) => {
    if (fila === actual) return; actual = fila;
    img.src = fila.dataset.foto;
    gsap.to(img, { scale: 1, opacity: 1, rotate: (Math.random() - 0.5) * 10, duration: 0.35, ease: 'power3.out' });
  };
  s.querySelector('.filas').addEventListener('pointermove', (e) => {
    const fila = e.target.closest('.fila');
    if (fila) mostrar(fila);
    qx(e.clientX + 140); qy(e.clientY - img.offsetHeight / 2);
  });
  const ocultar = () => { actual = null; gsap.to(img, { scale: 0.6, opacity: 0, duration: 0.3 }); };
  s.querySelector('.filas').addEventListener('pointerleave', ocultar);
  // si se sale de la lista con la rueda (sin mover el mouse) la foto no debe quedarse pegada
  ScrollTrigger.create({ trigger: s.querySelector('.filas'), start: 'top bottom', end: 'bottom top', onLeave: ocultar, onLeaveBack: ocultar });
  addEventListener('scroll', () => { if (actual && !actual.matches(':hover')) ocultar(); }, { passive: true });
  gsap.set(img, { opacity: 0, scale: 0.6, position: 'fixed', left: 0, top: 0 });
}

function resena() {
  if (reduce) return;
  document.querySelectorAll('.flotantes img').forEach((img) => {
    const p = +img.dataset.prof;
    gsap.fromTo(img, { y: 160 * p }, { y: -160 * p, ease: 'none', scrollTrigger: { trigger: '.resena', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function pie() {
  if (reduce) return;
  gsap.from('.pie-letras', { yPercent: 55, ease: 'none', scrollTrigger: { trigger: '.pie', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

function dibujos() {
  document.querySelectorAll('.dibujo').forEach((svg) => {
    svg.querySelectorAll('path, circle').forEach((el) => el.setAttribute('pathLength', 1));
    if (reduce) return;
    gsap.fromTo(svg.querySelectorAll('path, circle'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: svg, start: 'top 85%', end: 'top 35%', scrub: true } });
  });
}

function estadoLocal() {
  const el = document.querySelector('[data-estado]');
  const pintar = () => { const a = abiertoAhora(); el.textContent = a ? TEXTOS.local.abierto : TEXTOS.local.cerrado; el.classList.toggle('abierto', a); };
  pintar(); setInterval(pintar, 60000);
}

function pausarOculto() {
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('pausado', document.hidden));
}
