// Vaso 3D de MANGUSS: plástico transparente, granizado, cubos de mango y etiqueta.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const FOV = 28;
const ALTO = 1.6 * 2 * 1.08;           // alto = 1.6 x diámetro de arriba
const R_ABAJO = 0.8, R_ARRIBA = 1.08;  // relación ~1.35 entre radios
const NIVEL = 0.8;                     // fracción del vaso llena de granizado
const TURNO_MS = 900;
const ANCHO_MIN = 2.4;                 // ancho mínimo visible, el vaso no se corta a los lados

const estilo = () => getComputedStyle(document.documentElement);
// Lee una variable CSS; si falta, usa la de respaldo (así nunca hay color negro por error)
const leerVar = (nombre, respaldo = '--acento') =>
  estilo().getPropertyValue(nombre).trim() || estilo().getPropertyValue(respaldo).trim();
const leerColor = (nombre, respaldo) => new THREE.Color(leerVar(nombre, respaldo));

// Radio del cono a una altura y (-ALTO/2 abajo, ALTO/2 arriba)
const radioEn = (y) => R_ABAJO + (R_ARRIBA - R_ABAJO) * ((y + ALTO / 2) / ALTO);

// Aleatorio con semilla: los cubos quedan igual en cada carga
function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Textura de ruido para que el granizado no se vea liso (bump, no geometría)
function texturaRuido() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(128, 128);
  const r = azar(3);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 96 + r() * 159;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// Sombra blanda: degradado radial en alfa, sin filtros CSS
function texturaSombra(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(128, 128);
  const hex = color.getHex();
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const d = Math.hypot((x - 64) / 64, (y - 64) / 64);
      const a = Math.max(0, 1 - d);
      const i = (y * 128 + x) * 4;
      img.data[i] = (hex >> 16) & 255;
      img.data[i + 1] = (hex >> 8) & 255;
      img.data[i + 2] = hex & 255;
      img.data[i + 3] = a * a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Etiqueta redonda: círculo lima, nombre en la fuente del título, "MANGUSS" arriba
function dibujarEtiqueta(nombre, fam, lima, verde) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  ctx.beginPath();
  ctx.arc(256, 256, 240, 0, Math.PI * 2);
  ctx.fillStyle = lima;
  ctx.fill();
  ctx.fillStyle = verde;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 62px ${fam}`;
  ctx.letterSpacing = '6px';
  ctx.fillText('MANGUSS', 256, 160);
  ctx.letterSpacing = '0px';
  let px = 120;
  ctx.font = `700 ${px}px ${fam}`;
  while (ctx.measureText(nombre).width > 430 && px > 40) {
    px -= 4;
    ctx.font = `700 ${px}px ${fam}`;
  }
  ctx.fillText(nombre, 256, 290);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function crearVaso(contenedor, { etiquetas = [], inicial = 0, seguirPuntero = false } = {}) {
  const noop = { cambiar() {}, girar() {}, inclinar() {}, destruir() {} };

  const lienzo = document.createElement('canvas');
  Object.assign(lienzo.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  lienzo.setAttribute('aria-hidden', 'true');
  contenedor.appendChild(lienzo);

  let renderer;
  try {
    // alpha:true deja ver el color de la página detrás del vaso
    renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true });
  } catch {
    lienzo.remove();
    contenedor.classList.add('sin-3d');
    return noop;
  }
  renderer.setClearColor(0x000000, 0);

  const reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const usaPuntero = seguirPuntero && !reducirMovimiento && matchMedia('(pointer: fine)').matches;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  const luzAmbiente = new THREE.HemisphereLight(leerColor('--crema'), leerColor('--crema'), 1.9); // luz clara por arriba y por abajo: el granizado conserva su color
  const luzSol = new THREE.DirectionalLight(leerColor('--crema'), 1.8);
  luzSol.position.set(2, 3, 4);
  escena.add(luzAmbiente, luzSol);

  const grupo = new THREE.Group();
  escena.add(grupo);

  const recursos = [];   // texturas de etiqueta y auxiliares, para liberarlas en destruir()
  const ruido = texturaRuido();
  recursos.push(ruido);

  // Vaso: cáscara transparente barata (opacidad, no transmisión)
  const plastico = new THREE.MeshStandardMaterial({
    transparent: true, opacity: 0.18, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide,
  });
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(R_ARRIBA, R_ABAJO, ALTO, 48, 1, true), plastico);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(R_ARRIBA, 0.025, 10, 48), plastico);
  borde.rotation.x = Math.PI / 2;
  borde.position.y = ALTO / 2;
  const fondo = new THREE.Mesh(new THREE.CircleGeometry(R_ABAJO, 40), plastico);
  fondo.rotation.x = -Math.PI / 2;
  fondo.position.y = -ALTO / 2;
  grupo.add(cuerpo, borde, fondo);

  // Granizado: sólido opaco, ligeramente más chico que la cáscara
  const yBase = -ALTO / 2 + 0.06, yNivel = -ALTO / 2 + ALTO * NIVEL;
  const granizado = new THREE.MeshStandardMaterial({ roughness: 0.55, bumpMap: ruido, bumpScale: 0.35 });
  const liquido = new THREE.Mesh(
    new THREE.CylinderGeometry(radioEn(yNivel) - 0.05, radioEn(yBase) - 0.05, yNivel - yBase, 40),
    granizado,
  );
  liquido.position.y = (yBase + yNivel) / 2;
  grupo.add(liquido);

  // Cubos de mango con puntos de Tajín; posiciones con semilla fija
  const rnd = azar(7);
  const geoCubo = new RoundedBoxGeometry(0.2, 0.2, 0.2, 3, 0.05);
  const matCubo = new THREE.MeshStandardMaterial({ roughness: 0.5, color: leerColor('--mango-claro', '--mango') });
  const geoPunto = new THREE.SphereGeometry(0.022, 8, 6);
  const matPunto = new THREE.MeshStandardMaterial({ roughness: 0.4, color: leerColor('--chamoy') });
  const cantidad = 6 + Math.floor(rnd() * 4);
  const puestos = [];
  for (let intentos = 0; puestos.length < cantidad && intentos < 200; intentos++) {
    const ang = rnd() * Math.PI * 2;
    const dist = Math.sqrt(rnd()) * 0.55;
    const x = Math.cos(ang) * dist, z = Math.sin(ang) * dist;
    if (puestos.some((p) => Math.hypot(p.x - x, p.z - z) < 0.28)) continue;
    puestos.push({ x, z });
    const cubo = new THREE.Mesh(geoCubo, matCubo);
    cubo.position.set(x, yNivel + 0.07, z);
    cubo.rotation.y = rnd() * Math.PI / 2;
    for (let p = 0; p < 2; p++) {
      const punto = new THREE.Mesh(geoPunto, matPunto);
      punto.position.set((rnd() - 0.5) * 0.12, 0.12, (rnd() - 0.5) * 0.12);
      cubo.add(punto);
    }
    grupo.add(cubo);
  }

  // Etiqueta: segmento de cono que sigue la pendiente del vaso (sin huecos en los bordes)
  const ETIQ_H = 1.0, yEtiq = -0.18;
  const rArriba = radioEn(yEtiq + ETIQ_H / 2) + 0.012;
  const rAbajo = radioEn(yEtiq - ETIQ_H / 2) + 0.012;
  const arco = ETIQ_H / ((rArriba + rAbajo) / 2); // arco de largo igual a la altura: la imagen no se estira
  const matEtiq = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.45 });
  const etiqueta = new THREE.Mesh(
    new THREE.CylinderGeometry(rArriba, rAbajo, ETIQ_H, 48, 1, true, -arco / 2, arco),
    matEtiq,
  );
  etiqueta.position.y = yEtiq;
  etiqueta.renderOrder = 2;
  etiqueta.visible = false; // se muestra cuando las fuentes estén listas
  grupo.add(etiqueta);

  // Sombra falsa bajo el vaso
  const sombra = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({ map: texturaSombra(leerColor('--verde-noche')), transparent: true, opacity: 0.25, depthWrite: false }),
  );
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = -ALTO / 2 - 0.02;
  sombra.renderOrder = -1;
  escena.add(sombra);

  // Colores y textos se leen una vez; las etiquetas se dibujan cuando la fuente cargó
  const colores = etiquetas.map((e) => leerColor(e.color));
  const texturas = [];
  let listo = false;
  let idx = inicial;
  let pendiente = null;   // último cambio pedido (si llegan varios, gana el último)
  let giroAcum = 0;       // vueltas pedidas por scroll, aún no animadas
  let anim = null;
  let giroY = 0, inclina = 0, inclinaObj = 0;
  let objY = 0, objX = 0;
  const sx = { x: 0, v: 0 }, sy = { x: 0, v: 0 };
  let enVista = true, destruido = false, raf = 0, ultimo = null;

  function aplicar(i) {
    if (!etiquetas[i]) return;
    idx = i;
    granizado.color.copy(colores[i]);
    if (listo) {
      matEtiq.map = texturas[i];
      matEtiq.needsUpdate = true;
    }
  }

  document.fonts.ready.then(() => {
    if (destruido) return;
    const fam = leerVar('--letra-titulo', '--texto');
    const lima = leerVar('--lima-claro'), verde = leerVar('--verde-logo');
    etiquetas.forEach((e, i) => {
      const t = dibujarEtiqueta(e.nombre, fam, lima, verde);
      texturas[i] = t;
      recursos.push(t);
    });
    listo = true;
    etiqueta.visible = true;
    aplicar(idx);
    pedir();
  });

  const activo = () => enVista && !document.hidden;

  function pedir() {
    if (raf || destruido || !activo()) return;
    ultimo = null;
    raf = requestAnimationFrame(frame);
  }

  // Muelle con sobreimpulso; devuelve true mientras no ha asentado
  const resorte = (s, objetivo, dt) => {
    s.v += (170 * (objetivo - s.x) - 14 * s.v) * dt;
    s.x += s.v * dt;
    return Math.abs(objetivo - s.x) > 1e-3 || Math.abs(s.v) > 1e-3;
  };
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  function frame(t) {
    raf = 0;
    if (destruido) return;
    const dt = ultimo === null ? 0 : Math.min((t - ultimo) / 1000, 1 / 30);
    ultimo = t;

    if (!anim) {
      if (giroAcum !== 0) {
        anim = { tipo: 'giro', desde: giroY, hasta: giroY + giroAcum * 2 * Math.PI, t0: t, dur: Math.max(600, Math.abs(giroAcum) * 700) };
        giroAcum = 0;
      } else if (pendiente !== null) {
        anim = { tipo: 'cambio', i: pendiente, desde: giroY, hasta: giroY + 2 * Math.PI, t0: t, dur: TURNO_MS, hecho: false };
        pendiente = null;
      }
    }
    if (anim) {
      const p = Math.min((t - anim.t0) / anim.dur, 1);
      giroY = anim.desde + (anim.hasta - anim.desde) * easeInOut(p);
      // A medio giro la espalda da a la cámara: ahí cambia la etiqueta y el color
      if (anim.tipo === 'cambio' && !anim.hecho && p >= 0.5) {
        aplicar(anim.i);
        anim.hecho = true;
      }
      if (p >= 1) { giroY = anim.hasta; anim = null; }
    }

    let movido = false;
    if (usaPuntero) {
      const mx = resorte(sx, objY, dt);
      const my = resorte(sy, objX, dt);
      movido = mx || my;
    }
    inclina += (inclinaObj - inclina) * (1 - Math.exp(-dt * 8));
    const inclinando = Math.abs(inclinaObj - inclina) > 1e-3;

    // Flotación suave; se apaga con reducir movimiento
    const flota = !reducirMovimiento;
    grupo.position.y = flota ? Math.sin((t * 2 * Math.PI) / 3000) * 0.02 * ALTO : 0;
    grupo.rotation.set(sy.x, giroY + sx.x, inclina);
    renderer.render(escena, camara);

    const vivo = Boolean(anim) || pendiente !== null || giroAcum !== 0 || movido || inclinando;
    if ((vivo || flota) && activo()) raf = requestAnimationFrame(frame);
    else ultimo = null;
  }

  function ajustar() {
    const w = contenedor.clientWidth || 1, h = contenedor.clientHeight || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 900 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const dAlto = ALTO / 0.8 / (2 * tan);                  // vaso ocupa ~80 % de la altura
    const dAncho = ANCHO_MIN / (2 * tan * camara.aspect);  // y cabe a lo ancho
    const d = Math.max(dAlto, dAncho);
    const ang = THREE.MathUtils.degToRad(12);              // vista de 3/4 desde arriba
    camara.position.set(0, d * Math.sin(ang), d * Math.cos(ang));
    camara.lookAt(0, 0, 0);
    camara.updateProjectionMatrix();
    pedir();
  }

  function cambiar(i) {
    if (!etiquetas[i]) return;
    if (reducirMovimiento) { aplicar(i); pedir(); return; }
    pendiente = i;
    pedir();
  }

  function girar(vueltas = 1) {
    if (reducirMovimiento) return;
    giroAcum += vueltas;
    pedir();
  }

  function inclinar(grados) {
    inclinaObj = THREE.MathUtils.degToRad(grados);
    pedir();
  }

  // Observadores y escuchas: el bucle solo corre con el vaso visible
  const io = new IntersectionObserver(([e]) => { enVista = e.isIntersecting; pedir(); });
  io.observe(contenedor);
  const ro = new ResizeObserver(ajustar);
  ro.observe(contenedor);
  const alVisibilidad = () => pedir();
  document.addEventListener('visibilitychange', alVisibilidad);
  const alMover = (e) => {
    const r = contenedor.getBoundingClientRect();
    const nx = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1);
    const ny = THREE.MathUtils.clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1);
    objY = nx * 0.35;
    objX = ny * 0.2;
    pedir();
  };
  const alSalir = (e) => {
    if (e.relatedTarget) return;
    objY = 0; objX = 0;
    pedir();
  };
  if (usaPuntero) {
    window.addEventListener('pointermove', alMover);
    window.addEventListener('pointerout', alSalir);
  }

  aplicar(inicial);
  ajustar();

  function destruir() {
    if (destruido) return;
    destruido = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', alVisibilidad);
    if (usaPuntero) {
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('pointerout', alSalir);
    }
    escena.traverse((o) => {
      o.geometry?.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => { if (m) { m.map?.dispose(); m.bumpMap?.dispose(); m.dispose(); } });
    });
    recursos.forEach((t) => t.dispose());
    geoCubo.dispose(); geoPunto.dispose();
    renderer.dispose();
    lienzo.remove();
  }

  return { cambiar, girar, inclinar, destruir };
}
