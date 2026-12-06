// Pie de página: objetos que caen con física (Matter.js) y se pueden lanzar.
// Cada objeto es un elemento DOM movido con transform (sin canvas, para que sea liviano).

const GROSOR = 200;        // paredes gruesas: un objeto rápido no atraviesa el suelo
const PASO = 1000 / 60;    // ms por cuadro de física
const ESPERA = 90;         // ms entre un objeto y el siguiente al caer
const PASOS_QUIETO = 400;  // simulación previa para quien pide poco movimiento
const UMBRAL = 8;          // px de movimiento horizontal antes de arrastrar

const acotar = (v, a, b) => Math.min(Math.max(v, a), b);

function mezclar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Centros X repartidos a lo ancho sin salirse. Función pura: se prueba en Node.
export function repartirX(n, ancho, tam) {
  if (n <= 0) return [];
  const r = tam / 2;
  if (ancho < tam) return Array.from({ length: n }, () => ancho / 2);
  if (n === 1) return [ancho / 2];
  return Array.from({ length: n }, (_, i) => r + ((ancho - tam) * i) / (n - 1));
}

function crearEl(o) {
  const red = o.tipo === 'red';
  const el = document.createElement(red ? 'a' : 'button');
  el.className = red ? 'fisica-obj fisica-red' : 'fisica-obj';
  if (red) {
    el.href = o.href;
    el.target = '_blank';
    el.rel = 'noopener';
    const texto = document.createElement('span');
    texto.textContent = o.etiqueta;
    el.append(texto);
  } else {
    el.type = 'button';
    el.dataset.verProducto = o.id;
    const img = document.createElement('img');
    img.src = o.img;
    img.alt = '';
    img.draggable = false;
    el.append(img);
  }
  el.setAttribute('aria-label', o.etiqueta);
  el.draggable = false; // un enlace nativo arrastrable robaría el puntero en escritorio
  Object.assign(el.style, {
    position: 'absolute', left: '0', top: '0',
    width: `${o.tam}px`, height: `${o.tam}px`,
    touchAction: 'pan-y', userSelect: 'none',
  });
  return el;
}

export function iniciarFisica(area, objetos) {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxTam = Math.max(0, ...objetos.map((o) => o.tam));
  const cuerpos = []; // { body, el, r }
  const timers = [];
  let M = null, engine = null, world = null, muros = [];
  let ancho = 0, alto = 0, raf = 0, arrastrando = null;
  let visible = false, cargando = false, activo = false, destruido = false;

  const medir = () => { ancho = area.clientWidth; alto = area.clientHeight; };

  // Suelo y paredes fuera del área; se rehacen si cambia el tamaño.
  function paredes() {
    if (muros.length) M.Composite.remove(world, muros);
    const h = alto * 6 + GROSOR; // paredes laterales altas: nada sale por arriba
    muros = [
      M.Bodies.rectangle(ancho / 2, alto + GROSOR / 2, ancho + 2 * GROSOR, GROSOR, { isStatic: true }),
      M.Bodies.rectangle(-GROSOR / 2, alto + GROSOR - h / 2, GROSOR, h, { isStatic: true }),
      M.Bodies.rectangle(ancho + GROSOR / 2, alto + GROSOR - h / 2, GROSOR, h, { isStatic: true }),
    ];
    M.Composite.add(world, muros);
  }

  function pintarUno({ body, el, r }) {
    const { x, y } = body.position;
    el.style.transform = `translate3d(${x - r}px, ${y - r}px, 0) rotate(${body.angle}rad)`;
  }
  const pintar = () => cuerpos.forEach(pintarUno);

  function crear(o, x) {
    const r = o.tam / 2;
    const body = M.Bodies.circle(acotar(x, r, Math.max(r, ancho - r)), -r - 20, r, {
      restitution: 0.35, friction: 0.3,
    });
    M.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.15);
    M.Composite.add(world, body);
    const el = crearEl(o);
    area.appendChild(el);
    const c = { body, el, r };
    cuerpos.push(c);
    enganchar(c);
    pintarUno(c);
  }

  function asentar() {
    for (let i = 0; i < PASOS_QUIETO; i++) M.Engine.update(engine, PASO);
    pintar();
  }

  // Bucle propio (no Runner): solo corre con el área visible y se para en reposo.
  function arrancar() {
    if (!activo || !visible || document.hidden || raf) return;
    raf = requestAnimationFrame(paso);
  }
  function pausar() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function paso() {
    M.Engine.update(engine, PASO);
    pintar();
    raf = 0;
    const reposo = !arrastrando && cuerpos.length === objetos.length
      && cuerpos.every((c) => c.body.isSleeping);
    if (!reposo) raf = requestAnimationFrame(paso);
  }

  // Al tocar, despierta TODOS: si no, un cuerpo dormido queda flotando al quitarle el apoyo.
  function despertar() {
    cuerpos.forEach(({ body }) => M.Sleeping.set(body, false));
    arrancar();
  }

  // Un arrastre no debe abrir el enlace ni el producto; el clic real vuelve en el siguiente toque.
  function anularClic() {
    const frenar = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
    addEventListener('click', frenar, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', frenar, true), 0);
  }

  function enganchar(c) {
    const { el } = c;
    let gesto = null; // { id, x0, y0, px, py, activo }
    el.addEventListener('pointerdown', (e) => {
      gesto = { id: e.pointerId, x0: e.clientX, y0: e.clientY, px: e.clientX, py: e.clientY, activo: false };
      despertar();
    });
    el.addEventListener('pointermove', (e) => {
      if (!gesto || e.pointerId !== gesto.id) return;
      const dx = e.clientX - gesto.x0, dy = e.clientY - gesto.y0;
      if (!gesto.activo) {
        // Horizontal y mayor a 8 px; lo vertical sigue siendo scroll de la página
        if (Math.abs(dx) <= UMBRAL || Math.abs(dx) <= Math.abs(dy)) return;
        gesto.activo = true;
        arrastrando = c;
        el.setPointerCapture(e.pointerId);
      }
      const caja = area.getBoundingClientRect();
      const x = acotar(e.clientX - caja.left, c.r, Math.max(c.r, ancho - c.r));
      const y = acotar(e.clientY - caja.top, c.r, Math.max(c.r, alto - c.r));
      // La velocidad del movimiento da el empuje al soltar; tope para no atravesar paredes
      const vx = acotar(e.clientX - gesto.px, -30, 30);
      const vy = acotar(e.clientY - gesto.py, -30, 30);
      gesto.px = e.clientX;
      gesto.py = e.clientY;
      M.Body.setPosition(c.body, { x, y });
      M.Body.setVelocity(c.body, { x: vx, y: vy });
    });
    const soltar = (e) => {
      if (!gesto || e.pointerId !== gesto.id) return;
      if (gesto.activo) {
        arrastrando = null;
        anularClic();
      }
      gesto = null;
      arrancar();
    };
    el.addEventListener('pointerup', soltar);
    el.addEventListener('pointercancel', soltar);
  }

  async function empezar() {
    if (cargando) return;
    cargando = true;
    const mod = await import('matter-js'); // dividido en su propio archivo
    if (destruido) return;
    M = mod.default ?? mod;
    medir();
    engine = M.Engine.create({ enableSleeping: true });
    world = engine.world;
    paredes();
    activo = true;
    const base = repartirX(objetos.length, ancho, maxTam);
    if (quieto) {
      objetos.forEach((o, i) => crear(o, base[i]));
      asentar();
      return;
    }
    const xs = mezclar(base);
    objetos.forEach((o, i) => timers.push(setTimeout(() => {
      crear(o, xs[i] + (Math.random() - 0.5) * o.tam);
      arrancar();
    }, i * ESPERA)));
  }

  function cambioTamano() {
    medir();
    if (!engine || !ancho || !alto) return;
    paredes();
    cuerpos.forEach(({ body, r }) => M.Body.setPosition(body, {
      x: acotar(body.position.x, r, Math.max(r, ancho - r)),
      y: Math.min(body.position.y, alto - r),
    }));
    if (quieto) asentar();
    else despertar();
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) empezar();
    else pausar();
  }, { rootMargin: '0px 0px -20% 0px' });
  const ro = new ResizeObserver(cambioTamano);
  const alVisibilidad = () => (document.hidden ? pausar() : arrancar());
  io.observe(area);
  ro.observe(area);
  document.addEventListener('visibilitychange', alVisibilidad);

  return function destruir() {
    destruido = true;
    pausar();
    timers.forEach(clearTimeout);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', alVisibilidad);
    if (engine) {
      M.Composite.clear(world, false);
      M.Engine.clear(engine);
    }
    cuerpos.forEach((c) => c.el.remove());
    cuerpos.length = 0;
  };
}
