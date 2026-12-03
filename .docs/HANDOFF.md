# HANDOFF: web MANGUSS (actualizado 2026-12-03, fin de la sesión 1)

Puerta de entrada para retomar el proyecto en otra sesión. Léelo completo antes de hacer cualquier cosa.
- Reglas del proyecto: `CLAUDE.md` (raíz) · Mapa "si quiero X, abro Y": `.docs/MAPA.md` · Diseño aprobado: `.docs/PAQUETE-DISENO.md`.
- Carpeta: `C:\PROYECTO MANGUSS`. **En vivo: https://manguss.pages.dev**

---

## 1. Estado en una línea
La web está construida, probada en computador y en celular simulado, y **publicada** en Cloudflare Pages. Falta: llenar los datos `[PENDIENTE]` del cliente, probar en celulares reales y hacer el **primer commit** (Git todavía no tiene ninguno).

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
| Ponytail | Nivel `full` (lo elige el usuario) |

## 5. Imágenes y video (APIMart) · gasto total 1,372 USD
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

## 6. La web (`web/`)
| Sección | Qué hace |
|---|---|
| Inicio | Video que avanza con el scroll (1000vh). Bandas: "Bocas aguadas en" → **3** Mango biche → **2** Limón y sal → **1** Chamoy y Tajín → "¿Ya se te hizo agua la boca?" + Pedir por WhatsApp. En celular y con "reducir movimiento": imagen fija K3 (no baja el video) |
| Somos | Manifiesto grande con mini fotos dentro del texto y 3 notas al margen unidas por hilos que se dibujan con el scroll |
| Así se arma | Tira K1-K2-K3 fija mientras se desliza, con regla 3·2·1 |
| Ácidómetro | Mantener presionado "Subir el ácido": 4 niveles (Suave, Ácido, Súper ácido, Hiper ácido) que encienden productos recomendados |
| La carta | Índice tipográfico con filtros, 🌶, "Nuevo", "Importado", precio y botón "+"; la foto real sigue al cursor (solo con mouse) |
| Reseña | Frase de cliente con fotos flotando en profundidad |
| Local y preguntas | Dirección, "Abierto/Cerrado ahora" automático (hora de Colombia), horario, mascotas, parqueo, Cómo llegar, 5 preguntas |
| Pie y carrito | "MANGUSS" de borde a borde; carrito en el navegador (`manguss-carrito`, solo `{id, cant}`) que arma un mensaje de WhatsApp con total. Barra fija abajo en celular |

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

## 9. Errores míos de esta sesión (para no repetir)
- **Git:** hice `git init` en la raíz sin revisar que el usuario ya tenía un clon de GitHub en `PROYECTO-MANGUSS/`. Arreglado con la opción A: se borró mi `.git` (0 commits), se movió el `.git` del clon a la raíz y se borró la carpeta vacía. **Regla:** antes de `git init`, buscar repositorios existentes.

## 10. Notas del entorno (trampas conocidas)
- **Verificación de seguridad (GateGuard):** pide datos antes de crear cada archivo nuevo y antes de borrar. A veces bloquea dos veces seguidas el mismo borrado: no insistir, avisar.
- **Vista previa de la app:** `preview_start` solo lee `.claude/launch.json` de la raíz (no se crea, para mantener la raíz limpia). El servidor se arranca con `npx vite --port 5173` en segundo plano y se abre en el navegador. El panel es angosto, así que muestra la versión fija del inicio.
- **Playwright** guarda capturas en `C:\PROYECTO MANGUSS\.playwright-mcp\` (está en `.gitignore`; borrarla al terminar). Con Lenis, `scrollTo` se deshace: probar con `WheelEvent` o `scrollIntoView`.
- **`.impeccable/`** en la raíz la crea sola el plugin de diseño al editar CSS (en `.gitignore`).
- Windows muestra la bandera 🇲🇽 como "MX"; el navegador de pruebas muestra 🌶 en negro. En celulares reales salen bien.

## 11. Sin probar
- Página con el video faltante y "reducir movimiento" activado en vivo.
- Auditoría de contraste del peor cuadro del video (≥ 3,5:1) y prueba de scroll con mouse y trackpad reales.
- iPhone y Android reales con datos móviles. Lighthouse.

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
1. **Primer commit** en Git local (aún no hay ninguno). Push a GitHub solo si el usuario lo pide.
2. El usuario revisa https://manguss.pages.dev en su computador y su celular y dice qué cambiar.
3. Llenar los `[PENDIENTE]` con el cliente y volver a publicar.
4. Opcional: dominio propio, ficha de Google (corregir la categoría "Buffet libre" a "Tienda de postres"), fotos reales en lugar de las de IA, panel del dueño.
5. Agregar al glosario (`~/.claude/mi-sistema/glosario.md`) los términos nuevos: scraping, lazy loading, og:image, cuadro clave, Blob, hardcodeado, tokens de diseño, Pages clásico.
