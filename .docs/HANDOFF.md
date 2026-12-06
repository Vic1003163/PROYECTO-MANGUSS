# HANDOFF: web MANGUSS (actualizado 2026-12-04, sesión 2, parte 2: planeando la versión "Scoopie")

Puerta de entrada para retomar el proyecto en otra sesión. Léelo completo antes de hacer cualquier cosa.
- Reglas del proyecto: `CLAUDE.md` (raíz) · Mapa "si quiero X, abro Y": `.docs/MAPA.md` · Diseño aprobado: `.docs/PAQUETE-DISENO.md`.
- Carpeta: `C:\PROYECTO MANGUSS`. **En vivo: https://manguss.pages.dev**

---

## 1. Estado en una línea
Hay un rediseño estilo "Norte" (noche) **en local, sin commit y sin publicar**; en vivo sigue la versión de la sesión 1. Ahora se **planea otra versión con la referencia "Scoopie"** (`Downloads/scoopie`): el producto estrella es el **Maracumanguss** y la sección "Así se arma" se reemplaza por un **video con IA** (maracuyá real → granizado → vaso que gira de arriba al frente). **Los 4 cuadros clave están aprobados; los 3 videos todavía no se generan.** No se ha escrito código de la versión Scoopie.

## 2. Qué es MANGUSS
Negocio de mango biche, granizados, micheladas y "bocas aguadas" en Ciudad Jardín, Popayán (Cra. 7 #18AN-09). WhatsApp 314 506 9148, Instagram @mangusspopayan (32,7 mil), Google 4,7 ★ (96 opiniones), también en Rappi y TikTok (@manguss_). Lema real: **"Bocas aguadas en 3, 2, 1"**. Antes vendía solo con la plantilla de OlaClick (manguss.ola.click). La web nueva la reemplaza: más pedidos por WhatsApp desde el celular.

## 3. Lo que se hizo, en orden
| # | Paso | Resultado |
|---|---|---|
| 1 | Revisión de herramientas instaladas para analizar páginas | Recomendado: navegador integrado → Firecrawl → Chrome DevTools (Lighthouse) → Playwright; skills `/revisar-web-existente`, `/ecc:seo` |
| 2 | Extracción de OlaClick con Firecrawl (3 páginas, 3 créditos) | `negocio/manguss-olaclick.md`: carta completa (50 productos), horario, datos y SEO |
| 3 | Plan con QUEKES (`C:\PROYECTO R. QUEKES`) como ejemplo | `negocio/PLAN-WEB-MANGUSS.md` (§2b mejoras, §2c carpetas, §2d todo global) |
| 4 | Instagram con el navegador integrado (sin sesión) | `negocio/manguss-instagram.md`: colores, logo, lema, local con autoservicio y carrito/stand |
| 5 | Investigación de clientes (reseñas de Google) | `negocio/investigacion-clientes.md`: la duda n.º 1 es "¿qué tan ácido es?" → nace el **ácidómetro** |
| 6 | Paquete de diseño (skill `/10k-websites`, fase 5) | `PAQUETE-DISENO.md`: textos tal cual, storyboard, paleta, costos |
| 7 | Imágenes y video con APIMart | 4 cuadros clave + 3 tomas → `web/public/video/hero-scrub.mp4` (ver §5) |
| 8 | Construcción en `web/` (Vite + GSAP + Lenis) | 7 secciones, todo desde `web/config/` |
| 9 | Pruebas con Playwright (1440×900 y 390×844) | 6 fallos encontrados y corregidos (ver §8) |
| 10 | Arreglo de Git (error mío, ver §9) | La raíz es el repositorio de GitHub `Vic1003163/PROYECTO-MANGUSS` |
| 11 | Publicación en Cloudflare Pages | https://manguss.pages.dev, medida en vivo |
| 12 | (sesión 2) Commits ya hechos y subidos | `b4baed5`, `48b0527` en GitHub |
| 13 | Inicio con referencia "scroll-expansion-hero" (React) rehecha con GSAP | Tarjeta que crece a pantalla completa; el código pegado bloqueaba el scroll, no se copió |
| 14 | Video vertical liviano para celular con ffmpeg (sin costo) | `hero-scrub-movil.mp4` 540×960, 2,0 MB (antes el celular no tenía video) |
| 15 | Animaciones en celular | "Así se arma" y niveles del ácidómetro deslizables (scroll-snap); títulos que suben por máscara |
| 16 | Rediseño con la referencia "Norte" (`Downloads/norte.zip`) | Noche verde, MANGUSS gigante en bajo contraste, mango como única luz, números desenfocados, reloj en vivo, pie con la marca cortada |
| 17 | Carta en carrusel 3D (referencia "circular testimonials") + ventana de pedido | Por categoría; tocar la foto abre cantidad, "Agregar al pedido" y "Pedir solo esto" |
| 18 | Ácidómetro nuevo | Se queda donde sueltas, botón "Empezar de nuevo", late para invitar, vibra por nivel, productos abren la ventana de pedido |
| 19 | Producto estrella (revisando manguss.ola.click) | OlaClick no publica ventas; su bloque "Destacados" pone 1.º **Maracumanguss** ($ 13.000), 2.º Explosión Ácida, 3.º Personal S |
| 20 | Referencia unitedcarriers.com | **Descartada**: logística B2B, ~31 pantallas, Webflow. Solo se rescata la idea del objeto que se arma con el scroll. El MCP "ProfitizeBuild" no está instalado |
| 21 | Referencia **Scoopie** (`Downloads/scoopie`) | **Elegida**: heladería con pote 3D, mismo stack (Vite + GSAP + Lenis + Bricolage). Agrega Three.js y matter-js (sin instalar aún). No trae carta ni carrito: se integran los de MANGUSS |
| 22 | Escena del Maracumanguss: video con IA vs vaso 3D | **Video con IA** (el 3D se ve plástico en líquidos y fruta) |
| 23 | 4 cuadros clave del video (ver §5) | Aprobados; copiados a `.docs/recursos/ia/entregas/maracumanguss/` |

## 4. Decisiones del usuario (no volver a preguntar)
| Tema | Decisión |
|---|---|
| Skill para construir | `/10k-websites` con la estructura y el movimiento de "Margem" como referencia, adaptados a MANGUSS |
| Generador de imágenes y video | **APIMart**, nunca Higgsfield |
| Tecnología | **Vite** (HTML/CSS/JS) + GSAP + Lenis, como Margem (no HTML puro, no Next.js) |
| Pieza "wow" del inicio | **Video con IA que avanza con el scroll**, idea **C: "3·2·1" en tres tomas encadenadas** |
| Fotos de la carta | Las **reales de OlaClick** (800 px). La IA solo para el video y las fotos de las secciones |
| Aviso de IA | Las fotos de IA se cambiarán por fotos reales; el pie lo dice en letra pequeña |
| Sensación | Ácida, fresca y antojadiza |
| Marca | Fondo crema con toque de lima, verde oscuro para leer, **rojo chamoy solo para "Pedir"**, naranja mango para detalles. Letras: Bricolage Grotesque (títulos), Figtree (texto), JetBrains Mono (precios) |
| Carpetas | En la raíz solo `CLAUDE.md`, `.docs/` y `web/` (el `CLAUDE.md` va en la raíz para que Claude lo cargue solo) |
| Datos | **Todo global, nada hardcodeado**: todo en `web/config/` |
| Git | Git local conectado a GitHub. Push solo con permiso |
| Hosting | **Cloudflare Pages** (gratis), proyecto `manguss` |
| Ponytail | Nivel `lite` desde la sesión 2 (lo elige el usuario) |
| Tecnología de referencias React | Se **recrean con GSAP/JS**, nunca se instala React, Next, Tailwind ni framer-motion |
| Estilo (sesión 2) | Inspiración "Norte": noche verde, palabra gigante, una sola luz (naranja mango); rojo chamoy sigue solo para Pedir. Se descartó el fondo verde degradado y desenfocado |
| Frase del inicio | "Ácido, picante / y sin vuelta atrás." + "Mango biche desde $ 7.000, a domicilio" (sale del menú) |
| Entrada del inicio | El doble de rápida (expansión 7 % del scroll, textos 0,45 s) |
| Celular | Video vertical liviano; "Así se arma" y niveles del ácidómetro se deslizan de lado |
| Carta | Carrusel por categoría (sin "Todo"); clic en la foto = ventana de pedido |
| Ácidómetro | Funciona sin llegar al final y se puede reiniciar |
| Producto estrella | **Maracumanguss** (señal: "Destacados" de OlaClick; sin dato de ventas) |
| Referencia de diseño (parte 2) | **Scoopie**, con ui-ux-pro-max para el sistema de diseño (se guarda en `.docs/design-system/`, no en la raíz) |
| "Así se arma" | Se reemplaza por la escena del Maracumanguss hecha con **video con IA** que avanza con el scroll |
| Final de esa escena | Se funde con el **C4 corregido** (logo intacto), no con la foto de OlaClick (trae un medio vaso y es cuadrada) |

**Preguntas todavía sin responder (versión Scoopie):**
1. ¿El video 3·2·1 del mango biche sale de la portada? (Recomendado: sí, para dejar un solo video.)
2. ¿Colores de Scoopie (fondo fuerte por producto, papel, collage) o el estilo noche?
3. Fotos reales para el mural y "momentos" (local, carrito, clientes, Instagram con permiso).
4. Permiso para instalar Three.js y matter-js.
5. ¿Se quitan la apertura de ~2,5 s y el pie con física?
6. Logo de MANGUSS en buena calidad.

## 5. Imágenes y video (APIMart) · gasto total ≈ 3,66 USD (1,372 sesión 1 + 0,219 sesión 2 + 2,069 sesión 3)

### Sesión 2: escena del Maracumanguss (cuadros clave aprobados, videos pendientes)
Referencias reales en `.docs/recursos/referencias/maracumanguss/` (`vaso-real.webp` 800 px de OlaClick, `maracuya-real.webp` del usuario). Aprobados en `.docs/recursos/ia/entregas/maracumanguss/`; originales e intentos en `.docs/recursos/ia/pendientes/maracumanguss/`.

| Cuadro | Qué es | Archivo original | Cómo | Costo |
|---|---|---|---|---|
| C1 | Desde arriba: vaso vacío + maracuyás reales con manchas | `c1-vaso-vacio-maracuya-v1-aprobado.png` | edición de C2 + ref. maracuyá | 0,0408 |
| C2 | Desde arriba: granizado liso con semillas | `c2-granizado-liso-v2-aprobado.png` (`c2-granizado-v1-descartado-cubos-hielo.png`) | edición de C3, "NO cubes" | 0,0344 + 0,0344 |
| C3 | Desde arriba: mango con Tajín + maracuyá | `c3-mango-tajin-v1-aprobado.png` | C4 + ref. maracuyá | 0,0408 |
| C4 | De frente con el logo y las gotas | v1 `…-descartado-medio-vaso`, v2 `…-reemplazado-mesa-negra`, **v3 `c4-frente-logo-v3-aprobado-fondo-verde.png`** (sesión 3) | ampliar la foto real a 16:9, quitar el medio vaso; v3 sin fruta de atrás y fondo verde | 0,0344 × 3 |

**Nombres de archivo (desde la sesión 3):** `pieza-qué-es-vN-estado` (p. ej. `c4-frente-logo-v3-aprobado-fondo-verde.png`, `t3-cenital-a-frente-v2.mp4`). En `entregas/` va el aprobado con nombre corto; en `pendientes/` todos los intentos con versión y estado. Los de la sesión 2 ya se renombraron así.

**Sesión 3 (0,8344 USD):**
| Pieza | Archivo en `pendientes/maracumanguss/` | Resultado | Costo |
|---|---|---|---|
| T3 v1 | `t3-cenital-a-frente-v1-descartado-fruta-y-mesa-negra.mp4` | Descartado por el usuario: el maracuyá entero de atrás aparecía de la nada y la mesa negra se veía mal. La causa estaba en C4, no en el video | 0,40 |
| C4 v3 | `c4-frente-logo-v3-aprobado-fondo-verde.png` (copiado a `entregas/c4-frente-logo.png`; el anterior quedó como `entregas/c4-frente-logo-reemplazado-mesa-negra.png`) | ✓ Edición de C4 v2: sin maracuyá de atrás, fondo verde continuo | 0,0344 |
| T3 v2 | `t3-cenital-a-frente-v2.mp4` (1920×1080, 25 fps, 5 s) | ✓ Limpio, falta el visto bueno final del usuario. Prompt: "…camera arcs down… to an eye-level front view… one seamless lime-green studio sweep the whole time, no table edge, no dark surface, no other objects appear…" | 0,40 |

| T1 v1 | `t1-pulpa-y-hielo-v1-descartado-pulpa-y-fruta-fantasma.mp4` | Descartado por el usuario: caía pulpa con semillas (el real lleva **jugo**) y las 2 mitades de arriba de C1 desaparecían como fantasma | 0,40 |
| C1 v2 | `c1-vaso-vacio-v2-aprobado-una-mitad.png` → `entregas/c1-vaso-vacio.png` (el anterior quedó como `entregas/c1-vaso-vacio-maracuya-reemplazado-tres-mitades.png`) | ✓ Solo el vaso y la mitad de abajo, igual que C2 y C3 | 0,0344 |
| T1 v2 | `t1-jugo-y-hielo-v2.mp4` (C1 v2→C2) | Chorro de jugo dorado y luego el hielo; flotan semillas porque C2 las tiene (el usuario las dejó). Tenía un **corte duro en 2,56 s** (salto del jugo al hielo) → arreglado gratis con fundido de 0,24 s: `t1-jugo-y-hielo-v2-con-fundido.mp4` ✓ aprobado | 0,40 |

**Escena completa v2 ✓:** `entregas/maracumanguss/maracumanguss-escena-completa-v2.mp4` = T1 con fundido (cuadros 0–116) + T2 (cuadros 2–122) + T3 v2 (desde el cuadro 2), **fundidos de 0,32 s** (offsets 4,36 y 8,88), 1920×1080, 25 fps, `-g 8`, crf 20, 13,8 s, 14,3 MB (pesado: para la web bajar a crf 23–26 o 720p).
- La v1 (`…-v1-reemplazado-destello-uniones.mp4`, fundidos de 0,2 s sin recorte) tenía un destello en cada unión, señalado por el usuario. Causa medida: magi-2 **oscurece el final** de cada toma (brillo 146–148 contra 150–151 al inicio de la siguiente) y en el **cuadro 2 de cada toma salta** del cuadro clave exacto a su propio render. Aclarar el final con `eq` en rampa no sirvió (movió el salto). Lo que sí sirvió: quitar 2 cuadros a cada lado de la unión y alargar el fundido a 0,32 s (saltos entre cuadros ≤ 1,4, igual que dentro de las tomas).
- **Regla para próximas uniones de magi-2:** recortar 2 cuadros al inicio y al final de cada toma y usar fundidos de ~0,32 s. **Falta:** versión de celular recortada siguiendo el vaso (en el cenital el vaso está a ~39 % del ancho; de frente, a ~45 %), y que el usuario la vea completa.
| T2 v1 | `t2-mango-y-tajin-v1.mp4` (C2→C3) | ✓ 1.er intento, limpio. Falta el visto bueno del usuario | 0,40 |

Gasto de la sesión 3: 2,0688 USD. Script reutilizable (temporal): subir primer y último cuadro de `entregas/` + magi-2 + renombrar al terminar.

**Lección:** en primer y último cuadro, todo lo que esté en uno y no en el otro el video lo hace aparecer o desaparecer. Revisar que C3 y C4 tengan los mismos objetos y el mismo fondo antes de generar.

**Videos pendientes** (magi-2, 1080p, 5 s, sin audio, ≈ 0,40 USD c/u): T1 C1→C2 (la pulpa y el hielo caen; las mitades de arriba salen de cuadro), T2 C2→C3 (cae el mango, se esparce el Tajín), ~~T3~~ (hecho, ver arriba). Revisar antes que C1, C2 y C3 compartan objetos y fondo. Formato de la API: subir cada cuadro con `POST /v1/uploads/images?retention_days=3` (campo `file`, devuelve `url` en la raíz) y mandar `image_urls: [primero, último]` con `generate_audio: false`. Celular: el vaso desde arriba no está centrado (~39 % del ancho); recortar con ffmpeg siguiendo el vaso, no generar versiones 9:16.

### Sesión 1: inicio 3·2·1 (mango biche)
Originales aprobados en `.docs/recursos/ia/entregas/`; intentos en `.docs/recursos/ia/pendientes/` (fuera de Git). Referencias reales en `.docs/recursos/referencias/olaclick/`.

| Pieza | Modelo | Resultado | Costo |
|---|---|---|---|
| K0 vaso vacío | seedream-5-5, 2K, 16:9, ref. `personal-s.png` | 1.er intento ✓ (vaso liso a propósito: el real trae mascota impresa) | 0,0344 |
| K1 + mango biche | edición de K0 (única ref.) | 1.er intento ✓ (solo cambió el interior del vaso) | 0,0344 |
| K2 + limón y sal | edición de K1 | 1.er intento ✓ | 0,0344 |
| K3 + chamoy y Tajín | edición de K2 | **2.º intento** ✓: el 1.º reacomodó el mango; se repitió con "Do NOT move, redraw…" | 0,0688 |
| V1 K0→K1, V2 K1→K2, V3 K2→K3 | magi-2, 1080p, 5 s, sin audio, primer y último cuadro | 1.er intento ✓ las tres (uniones con ~3/255 de diferencia) | 1,20 |

- Video final: V1 + V2 + V3 (recortado a 122 cuadros por el salto del último) con fundidos de 0,2 s, codificado para scroll (`-g 8`, crf 20) → 14,5 s, 8 MB.
- Imágenes web: `web/public/img/k0–k3.webp`, `hero-poster.webp`, `compartir.jpg` (1200×630 para WhatsApp), `logo.webp` (475 px, de OlaClick).
- Prompts: borradores en `PAQUETE-DISENO.md` §4; los usados de verdad tienen los ajustes de este cuadro (vaso "squat lime-green paper tub… no mascot, no print"; mango "pale cream-yellow… thin pale green skin edges").

## 6. La web (`web/`), versión sesión 2
| Sección | Qué hace |
|---|---|
| Inicio | Noche verde. "MANGUSS" gigante en bajo contraste (ajustada al ancho con JS), la tarjeta del vaso sube por su pie, frase a la izquierda y precio "desde" a la derecha, botones "Ver la carta" + flecha. Al bajar (7 % del scroll) la tarjeta crece a pantalla completa y sigue el video 3·2·1 (1070vh en total). Celular: texto arriba, palabra, tarjeta abajo y **video vertical de 2 MB**. "Reducir movimiento": tarjeta quieta con K3 y texto debajo |
| Somos | Manifiesto con mini fotos, notas al margen con hilos (computador) o deslizándose (celular) |
| Así se arma | Computador: tira fija que se desliza. Celular: fotos de lado con scroll-snap y regla 3·2·1 que sigue a la foto |
| Ácidómetro | Mantener presionado sube el ácido; al soltar se queda; "Empezar de nuevo"; el botón late; vibra por nivel; los productos abren la ventana de pedido. Celular: niveles en fila deslizable que avanza sola |
| La carta | Carrusel 3D por categoría (centro, izquierda y derecha inclinadas), flechas, teclado, deslizar con el dedo; foto del centro = ventana de pedido; todos los productos van en el HTML para Google |
| Números | "4,7 ★" y "32,7 mil" gigantes que entran desenfocados (datos de `config/negocio.js`) |
| Reseña | Frase de cliente con fotos flotando |
| Local y preguntas | **Reloj en vivo de Popayán**, Abierto/Cerrado con punto que respira, horario, extras, 5 preguntas |
| Pie | "¿Ya se te hizo agua la boca?" + Pedir, redes, y "MANGUSS" gigante cortada por el borde |
| Carrito y ventana de producto | Carrito `{id, cant}` con mensaje de WhatsApp; ventana de producto con cantidad, "Agregar al pedido · total" y "Pedir solo esto". La barra roja del celular se esconde solo mientras los botones del final del inicio están a la vista |

Comandos (dentro de `web/`): `npm run dev` (http://localhost:5173) · `npm test` (carrito, precios, horario y "nada fijo fuera de config/") · `npm run build` · `npm run fotos` (baja fotos de la carta desde OlaClick).

## 7. Publicación (Cloudflare Pages)
- Proyecto `manguss` en **Pages clásico** (igual que QUEKES), creado con `--force` **una sola vez**: Wrangler 4.171 intentaba mandarlo a Workers y fallaba.
- Volver a publicar: `npm test` → `npm run build` → `npx wrangler@4 pages deploy dist --project-name manguss --branch main --commit-dirty=true` (sin `--force`).
- La sesión de Wrangler ya está abierta en este computador (la misma de QUEKES).
- Medido en vivo: carga en 1,2 s · 193 KB sin video · video 8,3 MB en 0,9–2 s · 0 errores. Justo después del primer despliegue el video dio 522 unos segundos (normal).
- `og:url`, `og:image` y `canonical` salen de `config/negocio.js` → `urlPublica`. Si se conecta un dominio propio, cambiar ahí y volver a publicar.

## 8. Fallos encontrados en las pruebas y cómo se arreglaron
1. El navegador recordaba la posición al recargar → `history.scrollRestoration = 'manual'` en `src/main.js`.
2. "Bocas aguadas en" partía "en" a otra línea → título más pequeño (`clamp(40px, 5.1vw, 92px)`).
3. La píldora "Baja para armarlo" seguía al final del video → se oculta pasado el 85 %.
4. Hilos de "Somos" mal ubicados → el SVG va a nivel de sección y cada hilo sale del final de su línea.
5. La foto de la carta se quedaba pegada al salir con la rueda → se oculta al salir de la lista o al hacer scroll.
6. El carrito dejaba una franja en celular → `max-width: 100vw` en el `<dialog>`.
Además: colores `rgba()` sueltos en el CSS pasados a variables (`--lienzo-rgb`, `--texto-rgb`) y `theme-color` movido a `config/negocio.js`.

## 9. Errores míos (para no repetir)
- **Sesión 2, barra "Pedir":** en celular se escondía al final del inicio y no volvía. Arreglado en `hero.js` (vuelve cuando el inicio sale de la pantalla).
- **Sesión 2, comillas invertidas en la shell:** al escribir el HANDOFF con `node -e "…"`, la shell ejecutó lo que iba entre comillas invertidas (intentó `npm run …` dentro de `.docs/`, sin efecto). **Regla:** textos con comillas invertidas se escriben con el editor, nunca dentro de comillas dobles en la shell.
- **Git:** hice `git init` en la raíz sin revisar que el usuario ya tenía un clon de GitHub en `PROYECTO-MANGUSS/`. Arreglado con la opción A: se borró mi `.git` (0 commits), se movió el `.git` del clon a la raíz y se borró la carpeta vacía. **Regla:** antes de `git init`, buscar repositorios existentes.

## 10. Notas del entorno (trampas conocidas)
- **Verificación de seguridad (GateGuard):** pide datos antes de crear cada archivo nuevo y antes de borrar. A veces bloquea dos veces seguidas el mismo borrado: no insistir, avisar.
- **Vista previa de la app:** `preview_start` solo lee `.claude/launch.json` de la raíz (no se crea, para mantener la raíz limpia). El servidor se arranca con `npx vite --port 5173` en segundo plano y se abre en el navegador. El panel es angosto, así que muestra la versión fija del inicio.
- **Playwright** guarda capturas en `C:\PROYECTO MANGUSS\.playwright-mcp\` (está en `.gitignore`; borrarla al terminar). Con Lenis, `scrollTo` se deshace: probar con `WheelEvent` o `scrollIntoView`.
- **`.impeccable/`** en la raíz la crea sola el plugin de diseño al editar CSS (en `.gitignore`).
- Windows muestra la bandera 🇲🇽 como "MX"; el navegador de pruebas muestra 🌶 en negro. En celulares reales salen bien.
- **APIMart con varias imágenes:** llamar el script con `& "$env:USERPROFILE\.claude\skills\apimart\apimart.ps1" … -Images @("a","b")` en la misma sesión de PowerShell (con `Set-ExecutionPolicy -Scope Process Bypass`). Con `powershell -File` la lista se vuelve un solo texto y falla. Con dos referencias, seedream-5-5 cobra 0,0408 en vez de 0,0344.
- **Escribir documentos:** nunca con `node -e "…"` si el texto lleva comillas invertidas (la shell las ejecuta). Usar el editor.

## 11. Sin probar
- **iPhone y Android reales** (sobre todo que el video 3·2·1 avance con el dedo en iPhone; si falla, se queda la foto sin error). Lighthouse.
- Mouse y trackpad reales; vibración del ácidómetro (solo Android).
- Auditoría de contraste del peor cuadro del video y de los textos grises sobre la noche.

## 12. Datos que faltan del cliente (`[PENDIENTE]` / `[CONFIRMAR]` en `web/config/`)
1. Horario: OlaClick dice L-V 1:00–7:30 p. m. y S-D 1:30–8:00 p. m.; Google dice que cierran a las 8:30 p. m.
2. Formas de pago.
3. Costo del domicilio y barrios (hoy: "Ciudad Jardín y alrededores").
4. Cómo empacan el granizado para domicilio.
5. Diferencia entre las micheladas de $18.000 (🍻) y $16.000.
6. Autor de la reseña destacada, con permiso.
7. Productos del nivel "Suave" del ácidómetro y si admiten mascotas.
8. Historia del negocio, aviso de privacidad (Ley 1581), logo en alta calidad y fotos reales del local.

## 13. Siguientes pasos
1. **Antes de reescribir con Scoopie: commit del estado "Norte"** como punto de regreso (con permiso del usuario; incluye `hero-scrub-movil.mp4` y `hero-poster-movil.webp`).
2. ~~Videos del Maracumanguss~~ y ~~unirlos~~ (sesión 3): hecho, ver §5.
3. Versión liviana para la web y versión de celular recortada siguiendo el vaso (ffmpeg, gratis).
4. Sistema de diseño con ui-ux-pro-max en `.docs/design-system/` → vista previa → aprobación.
5. Estructura nueva sección por sección (Scoopie + carta, ácidómetro y local de MANGUSS) → aprobación → código.
6. Probar en celulares reales, publicar con permiso y llenar los `[PENDIENTE]`.
7. Opcional: dominio propio, ficha de Google ("Buffet libre" → "Tienda de postres"), fotos reales en lugar de las de IA, panel del dueño.
