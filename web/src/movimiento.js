// Movimiento de las secciones (como Margem): Lenis + GSAP ScrollTrigger.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { TEXTOS } from '../config/textos.js';
import { abiertoAhora, NEGOCIO } from '../config/negocio.js';
import { porId, CATEGORIAS, DESTACADOS } from '../config/menu.js';
import { precio, etiquetas } from './plantilla.js';
import { iniciarFisica } from './pie-fisica.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

export function iniciarMovimiento() {
  apertura();
  navegacion();
  vasoInicio();
  destacados(); // las secciones fijas se crean ANTES de Lenis (si no, la página se traba)
  cinta();
  momentos();
  acidometro();
  carta();
  numeros();
  resena();
  pie();
  dibujos();
  titulos();
  estadoLocal();
  pausarOculto();

  if (!reduce) {
    // scroll rápido: poca inercia y la rueda rinde un poco más que el scroll nativo
    lenis = new Lenis({ anchors: true, lerp: 0.18, wheelMultiplier: 1.15 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

const irA = (y) => (lenis ? lenis.scrollTo(y, { duration: 0.8 }) : scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }));

// Apertura: dura 1,3 s (CSS) y se quita sola; nunca bloquea el scroll ni los clics
function apertura() {
  const el = document.querySelector('.apertura');
  if (!el) return;
  if (reduce) { el.remove(); return; }
  setTimeout(() => el.remove(), 1400); // tope duro: la apertura nunca pasa de 1,5 s
}

// Three.js pesa ~150 KB comprimido: se baja aparte, sin frenar el primer pintado
const cargarVaso = () => import('./vaso3d.js').then((m) => m.crearVaso).catch(() => () => ({ cambiar() {}, inclinar() {}, girar() {} }));

// Vaso 3D del inicio: sigue al mouse
function vasoInicio() {
  const p = porId('maracumanguss');
  cargarVaso().then((crear) => crear(document.querySelector('[data-vaso="hero"]'), { etiquetas: [{ nombre: p.nombre, color: '--maracuya' }], seguirPuntero: true }).inclinar(-8));
}

// Destacados: fijo mientras la página baja; un hito por producto (color, nombre, vaso que gira y cambia etiqueta)
function destacados() {
  const s = document.querySelector('.destacados');
  const fija = s.querySelector('.dest-fijo');
  const lista = DESTACADOS.map((d) => ({ ...d, p: porId(d.id) }));
  const q = (k) => s.querySelector(`[data-dest-${k}]`);
  const botones = [...s.querySelectorAll('[data-dest]')];
  const circulo = s.querySelector('.dest-circulo');
  let vaso = { cambiar() {} }; // el 3D llega después (código aparte); mientras, los textos ya cambian
  cargarVaso().then((crear) => { vaso = crear(s.querySelector('[data-vaso="destacados"]'), { etiquetas: lista.map((d) => ({ nombre: d.p.nombre, color: d.color })), inicial: actual }); });
  let actual = 0, tFondo = null;
  const mostrar = (i) => {
    if (i === actual) return;
    const d = lista[i];
    // el color nuevo se abre en círculo desde el vaso y luego queda de fondo
    circulo.style.setProperty('--color', `var(${d.color})`);
    circulo.classList.remove('abre'); void circulo.offsetWidth; circulo.classList.add('abre');
    clearTimeout(tFondo);
    tFondo = setTimeout(() => fija.style.setProperty('--color', `var(${d.color})`), reduce ? 0 : 600);
    vaso.cambiar(i);
    q('nombre').textContent = d.p.nombre;
    q('titulo').textContent = d.p.nombre;
    q('desc').textContent = d.p.desc;
    q('precio').textContent = precio(d.p.precio);
    q('pedir').dataset.verProducto = d.id;
    q('foto').src = `/productos/${d.id}.webp`;
    botones.forEach((b, j) => (j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    fija.classList.remove('cambia'); void fija.offsetWidth; fija.classList.add('cambia');
    actual = i;
  };
  const n = lista.length;
  const st = ScrollTrigger.create({
    trigger: s, start: 'top top', end: 'bottom bottom', pin: fija, pinSpacing: false,
    onUpdate: (t) => { if (!reduce) mostrar(Math.min(n - 1, Math.floor(t.progress * n))); }, // reducir movimiento: sección quieta, solo cambia con el selector
  });
  // el selector lleva el scroll al hito de ese producto
  botones.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.dest;
    mostrar(i);
    irA(st.start + (st.end - st.start) * ((i + 0.5) / n));
  }));
}

// Cinta: dos filas que corren en sentidos opuestos, pegadas al scroll
function cinta() {
  if (reduce) return;
  document.querySelectorAll('.cinta-fila').forEach((f, i) => {
    gsap.fromTo(f, { xPercent: i ? -33.3 : 0 }, { xPercent: i ? 0 : -33.3, ease: 'none', scrollTrigger: { trigger: '.cinta', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// Momentos: cada línea gigante avanza de lado con el scroll (una hacia cada lado)
function momentos() {
  if (reduce) return;
  document.querySelectorAll('.momento').forEach((m) => {
    const lado = +m.dataset.lado;
    gsap.fromTo(m, { xPercent: 14 * lado }, { xPercent: -14 * lado, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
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

// Ácidómetro: se sube manteniendo presionado y se QUEDA donde sueltas (no hace falta llegar al final).
// "Empezar de nuevo" lo baja a cero para probar otro nivel. Los productos abren la ventana de pedido.
function acidometro() {
  const s = document.querySelector('.acido');
  const boton = s.querySelector('[data-sostener]');
  const texto = s.querySelector('[data-acido-texto]');
  const reiniciar = s.querySelector('[data-acido-reiniciar]');
  const estado = s.querySelector('[data-acido-estado]');
  const medidor = s.querySelector('.acido-medidor');
  const niveles = [...s.querySelectorAll('.nivel')];
  const nombres = [...medidor.querySelectorAll('li')].map((li) => li.textContent);
  const n = niveles.length;
  const fila = s.querySelector('.acido-niveles');
  let valor = 0, sosteniendo = false, raf = null, nivelAntes = 0, t0 = 0, base = 0;
  // el ácido sube con el TIEMPO presionado (no por cuadro): igual en un celular lento o con la pestaña frenada
  const medir = () => { if (sosteniendo) valor = Math.min(1, base + (performance.now() - t0) / 2400); };
  const pintar = () => {
    s.style.setProperty('--v', valor);
    // cualquier toque ya cuenta como el primer nivel: se puede parar en cualquiera de los 4
    const nivel = valor <= 0 ? 0 : Math.min(n, Math.ceil(valor * n - 0.001));
    medidor.setAttribute('aria-valuenow', nivel);
    niveles.forEach((el, i) => el.classList.toggle('encendido', i < nivel));
    s.classList.toggle('al-fondo', nivel === n);
    s.classList.toggle('invita', valor === 0 && !sosteniendo);
    if (nivel > nivelAntes) {
      navigator.vibrate?.(25); // un toquecito en el celular por cada nivel
      // celular: la fila de niveles se desliza sola hasta el nivel que se acaba de encender
      if (fila.scrollWidth > fila.clientWidth) fila.scrollTo({ left: niveles[nivel - 1].offsetLeft - niveles[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    }
    nivelAntes = nivel;
    return nivel;
  };
  const tick = () => {
    raf = null;
    if (!sosteniendo) return; // ya soltaron: este cuadro pendiente no suma ácido
    medir(); pintar();
    if (valor < 1) raf = requestAnimationFrame(tick); else soltar();
  };
  function empezar(e) {
    e.preventDefault();
    if (valor >= 1) return;
    sosteniendo = true; t0 = performance.now(); base = valor; texto.textContent = TEXTOS.acido.subiendo; s.classList.add('subiendo');
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function soltar() {
    if (!sosteniendo) return;
    medir(); sosteniendo = false; s.classList.remove('subiendo');
    valor = Math.max(valor, 0.001);
    const nivel = pintar();
    valor = nivel / n; // el medidor se acomoda al final del nivel donde soltaste
    pintar();
    texto.textContent = TEXTOS.acido.boton;
    estado.textContent = nivel === n ? TEXTOS.acido.listo : nivel ? TEXTOS.acido.nivel(nombres[nivel - 1]) : '';
    reiniciar.hidden = valor === 0;
  }
  boton.addEventListener('pointerdown', empezar);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => boton.addEventListener(ev, soltar));
  boton.addEventListener('contextmenu', (e) => e.preventDefault()); // el toque largo no abre el menú del celular
  boton.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) empezar(e); });
  boton.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') soltar(); });
  reiniciar.addEventListener('click', () => {
    valor = 0; nivelAntes = 0; pintar(); estado.textContent = ''; reiniciar.hidden = true;
    fila.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
    boton.focus();
  });
  pintar();
}

// Carta: carrusel 3D por categoría. La foto del centro abre la ventana de pedido; las de los lados avanzan.
function carta() {
  const s = document.querySelector('.carta');
  const carrusel = s.querySelector('[data-carrusel]');
  const fotos = s.querySelector('.carrusel-fotos');
  const items = [...fotos.children];
  const filtros = [...s.querySelectorAll('[data-filtro]')];
  const info = s.querySelector('[data-info]');
  const q = (k) => s.querySelector(`[data-info-${k}]`);
  let lista = [], i = 0;
  const pintar = () => {
    const n = lista.length;
    items.forEach((li) => { li.dataset.pos = 'fuera'; });
    lista.forEach((li, j) => {
      const d = (j - i + n) % n;
      li.dataset.pos = d === 0 ? 'centro' : d === 1 ? 'der' : d === n - 1 ? 'izq' : 'fuera';
    });
    items.forEach((li) => { li.querySelector('button').tabIndex = li.dataset.pos === 'centro' ? 0 : -1; });
    const p = porId(lista[i].dataset.id);
    q('nombre').textContent = p.nombre;
    q('precio').textContent = precio(p.precio);
    q('desc').textContent = p.desc;
    q('tags').innerHTML = etiquetas(p);
    q('pedir').dataset.verProducto = p.id;
    q('pos').textContent = TEXTOS.carta.posicion(i + 1, n);
    info.classList.remove('cambia'); void info.offsetWidth; info.classList.add('cambia');
  };
  const ir = (d) => { i = (i + d + lista.length) % lista.length; pintar(); };
  const filtrar = (cat) => {
    lista = items.filter((li) => li.dataset.cat === cat); i = 0;
    filtros.forEach((b) => { const on = b.dataset.filtro === cat; b.classList.toggle('activa', on); b.setAttribute('aria-pressed', on); });
    q('cat').textContent = CATEGORIAS.find((c) => c.id === cat)?.nombre ?? '';
    pintar();
  };
  filtros.forEach((b) => b.addEventListener('click', () => filtrar(b.dataset.filtro)));
  s.querySelector('[data-anterior]').addEventListener('click', () => ir(-1));
  s.querySelector('[data-siguiente]').addEventListener('click', () => ir(1));
  // flechas del teclado solo con el foco dentro del carrusel (no secuestran la página)
  carrusel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
  });
  // deslizar con el dedo o el mouse; tocar una foto de los lados la trae al centro
  let x0 = null, arrastro = false;
  fotos.addEventListener('pointerdown', (e) => { x0 = e.clientX; arrastro = false; });
  fotos.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { arrastro = true; ir(dx < 0 ? 1 : -1); }
  });
  fotos.addEventListener('click', (e) => {
    const li = e.target.closest('.producto');
    if (arrastro || (li && li.dataset.pos !== 'centro')) {
      e.stopPropagation(); // no abre la ventana de pedido
      if (!arrastro && li) ir(li.dataset.pos === 'der' ? 1 : -1);
      arrastro = false;
    }
  });
  filtrar(CATEGORIAS[0].id);
}

// Números gigantes: entran una vez, desenfocados de lado, como algo que llegó rápido
function numeros() {
  const obs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
  }), { threshold: 0.4 });
  document.querySelectorAll('.cifra').forEach((c) => obs.observe(c));
}

function resena() {
  if (reduce) return;
  document.querySelectorAll('.flotantes img').forEach((img) => {
    const p = +img.dataset.prof;
    gsap.fromTo(img, { y: 160 * p }, { y: -160 * p, ease: 'none', scrollTrigger: { trigger: '.resena', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function pie() {
  // vasos de los destacados y redes que caen con física; tocar un vaso abre su ventana de pedido
  const tam = innerWidth < 900 ? 74 : 112;
  iniciarFisica(document.querySelector('[data-fisica]'), [
    ...DESTACADOS.map((d) => ({ tipo: 'producto', id: d.id, img: `/productos/${d.id}.webp`, etiqueta: porId(d.id).nombre, tam })),
    ...['instagram', 'tiktok', 'rappi'].map((r) => ({ tipo: 'red', href: NEGOCIO[r], etiqueta: TEXTOS.pie.redes[r], tam: tam * 0.8 })),
  ]);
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

// títulos de las secciones: cada palabra sube desde abajo, recortada, al entrar en pantalla (también en celular)
function titulos() {
  if (reduce) return;
  document.querySelectorAll('main .titulo, .pie .titulo').forEach((t) => {
    [...t.childNodes].forEach((n) => {
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w.trim()) { frag.append(w); return; }
        const caja = document.createElement('span'); caja.className = 'sube';
        const s = document.createElement('span'); s.textContent = w;
        caja.append(s); frag.append(caja);
      });
      n.replaceWith(frag);
    });
    gsap.from(t.querySelectorAll('.sube > span'), { yPercent: 110, duration: 0.8, ease: 'power4.out', stagger: 0.06, scrollTrigger: { trigger: t, start: 'top 88%' } });
  });
}

function estadoLocal() {
  const el = document.querySelector('[data-estado]');
  const pintar = () => { const a = abiertoAhora(); el.textContent = a ? TEXTOS.local.abierto : TEXTOS.local.cerrado; el.classList.toggle('abierto', a); };
  pintar(); setInterval(pintar, 60000);
  // reloj de Popayán (hora de Colombia), como el de la referencia: los dos puntos parpadean con CSS
  const h = document.querySelector('[data-reloj-h]'), m = document.querySelector('[data-reloj-m]');
  const hora = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const reloj = () => { const [hh, mm] = hora.format(new Date()).split(':'); h.textContent = hh; m.textContent = mm; };
  reloj(); setInterval(reloj, 1000);
}

function pausarOculto() {
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('pausado', document.hidden));
}
