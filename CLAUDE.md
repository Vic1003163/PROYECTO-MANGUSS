# MANGUSS: reglas del proyecto

Web de MANGUSS (mango biche, granizados y bocas aguadas en Popayán) que reemplaza a OlaClick: video que avanza con el scroll, carta con carrito y pedido por WhatsApp. Estado y siguientes pasos: `.docs/HANDOFF.md`. Mapa de archivos: `.docs/MAPA.md`. Diseño aprobado: `.docs/PAQUETE-DISENO.md`.

## Carpetas (decidido 2026-12-03)
- En la raíz solo: `CLAUDE.md`, `.docs/` (lo que no se publica) y `web/` (el proyecto). No crear nada más en la raíz. (`.impeccable/` la crea sola el plugin de diseño; está en `.gitignore`.)
- Git: la raíz es el repositorio conectado a GitHub `Vic1003163/PROYECTO-MANGUSS` (rama `main`). Subir (push) solo con permiso del usuario.

## Todo global, nada hardcodeado
1. Ningún texto, precio, color, teléfono ni enlace vive en `web/src/` o `index.html`: todo sale de `web/config/` (`negocio.js`, `menu.js`, `textos.js`, `tema.css`).
2. Colores, letras y medidas solo como variables de `config/tema.css`.
3. Cada producto tiene un `id`; ácidómetro, carta y carrito usan el `id` y nunca copian datos.
4. Antes de dar algo por terminado: `npm test` (dentro de `web/`) debe decir "ok" dos veces.

## Diseño (sesión 3, 2026-12-05)
- Dirección actual: inspiración "Scoopie" (`Downloads/scoopie`): fondos claros por sección desde el verde lima del video (`--lima-fondo`), palabras gigantes tono sobre tono, letras que saltan, secciones `.oscuro` (ácidómetro, pie), rojo chamoy solo para pedir. Reemplaza a "Norte" (sesión 2).
- Three.js (vaso 3D) y matter-js (pie) se cargan aparte con `import()`: nunca en el archivo principal.
- Apertura ≤ 1,5 s; scroll rápido (Lenis `lerp: 0.18`); ningún botón sin acción.
- Componentes de referencia en React/Next/Tailwind se **recrean con GSAP/JS**; nunca se instalan React, Next, Tailwind ni framer-motion.

## Lo que NO se inventa
- Datos del negocio sin confirmar (horario exacto, pagos, costo y barrios del domicilio, diferencia de las micheladas $18.000/$16.000, autor de la reseña, historia, aviso de privacidad) quedan como `[PENDIENTE]` o `[CONFIRMAR]` y se le preguntan al usuario.
- Imágenes con IA: solo lo que se ve en las fotos reales (`.docs/recursos/referencias/olaclick/`). El vaso real lleva mascota impresa; en la IA va liso a propósito.

## APIMart (imágenes y video)
- Siempre decir el costo antes y esperar el sí. Precios medidos: `seedream-5-5` 2K = 0,0344 USD; `magi-2` 1080p = 0,08 USD/s.
- Imagen derivada: única referencia = la imagen aprobada, el cambio se describe con palabras ("Edit reference image 1. Keep… Only ADD…"). Si mueve cosas, repetir con "Do NOT move, redraw…".
- `magi-2`: primer y último cuadro como URL pública (`POST /v1/uploads/images?retention_days=3`); oscurece el final de cada toma y salta en el cuadro 2: al unir, recortar 2 cuadros a cada lado y usar fundidos de ~0,32 s. Primer y último cuadro deben tener los mismos objetos y fondo (si no, aparecen o desaparecen); una acción por toma (dos acciones en 5 s dan un corte duro).
- Nombres de archivos de IA: `pieza-qué-es-vN-estado` (nunca la marca de tiempo del script).

## Cómo trabaja el usuario
- Respuestas en español, explicando cada término técnico. Plan y aprobación por fase.
- Ponytail: el nivel lo elige el usuario.
