# MAPA: "si quiero cambiar X, abro Y" (2026-12-05, versión "Scoopie")

Rutas desde la raíz `C:\PROYECTO MANGUSS`.

| Si quiero… | Abro… |
|---|---|
| Retomar el proyecto | `.docs/HANDOFF.md` |
| Cambiar las reglas de Claude | `CLAUDE.md` |
| Ver el diseño aprobado (textos, storyboard, costos) | `.docs/PAQUETE-DISENO.md` |
| Ver datos de OlaClick, Instagram o reseñas | `.docs/negocio/` |
| Cambiar WhatsApp, dirección, horario, redes, domicilio | `web/config/negocio.js` |
| Cambiar un producto, precio, foto o el ácidómetro | `web/config/menu.js` (fotos nuevas: `npm run fotos`) |
| Cambiar cualquier texto visible | `web/config/textos.js` |
| Cambiar colores, letras o medidas | `web/config/tema.css` |
| Cambiar la estructura HTML de una sección | `web/src/plantilla.js` |
| Cambiar el inicio (título gigante y vaso 3D) | Textos: `config/textos.js` → `hero`; HTML: `web/src/plantilla.js` → `hero()` |
| Cambiar la apertura (1,3 s) | `web/src/estilos.css` → "apertura" y `movimiento.js` → `apertura()` (tope de 1,4 s) |
| Cambiar la escena del Maracumanguss (video con scroll) | `web/src/escena.js` (videos y bytes) · textos por hito en `config/textos.js` → `escena` · largo del scroll en `config/tema.css` → `--alto-escena` |
| Cambiar los destacados (vaso 3D que cambia de etiqueta) | Productos y colores: `config/menu.js` → `DESTACADOS` · `movimiento.js` → `destacados()` · largo: `--alto-destacados` |
| Cambiar el vaso 3D | `web/src/vaso3d.js` (colores salen de `config/tema.css`) |
| Cambiar la cinta, momentos o "¿Y si pedimos?" | `config/textos.js` → `cinta`, `momentos`, `llamado` |
| Cambiar el pie con física | `web/src/pie-fisica.js` · qué cae: `movimiento.js` → `pie()` |
| Cambiar la carta en carrusel o el ácidómetro | `web/src/movimiento.js` → `carta()` y `acidometro()` (textos en `config/textos.js` → `carta`, `acido`) |
| Cambiar la ventana de pedido de un producto | `web/src/pedido.js` → `abrirProducto()` (textos en `config/textos.js` → `producto`) |
| Cambiar los números gigantes o el reloj del local | `config/negocio.js` (`google`, `seguidores`) y `config/textos.js` → `numeros`, `local.hora` |
| Ver la referencia de diseño "Norte" | `C:UsersictoDownloads
orte.zip` (inspiración: noche, palabra gigante, una sola luz) |
| Cambiar el movimiento de las secciones | `web/src/movimiento.js` |
| Cambiar el carrito o el mensaje de WhatsApp | `web/src/pedido.js` (textos en `config/textos.js` → `carrito`) |
| Cambiar los estilos | `web/src/estilos.css` |
| Cambiar el video o las imágenes de la escena | `web/public/video/` (`maracumanguss.mp4` computador, `maracumanguss-movil.mp4` celular), `web/public/img/maracumanguss-*.webp` (originales: `.docs/recursos/ia/entregas/maracumanguss/`) |
| Recuperar archivos del diseño "Norte" | `.docs/respaldo-norte/` (solo `hero.js`, `estilos.css`, `pedido.js`; ver HANDOFF) |
| Ver los prompts de K0–K3 y V1–V3 | `.docs/PAQUETE-DISENO.md` §4 |
| Probar que todo sigue bien | dentro de `web/`: `npm test` |
| Publicar los cambios en internet | dentro de `web/`: `npm run build` y luego `npx wrangler@4 pages deploy dist --project-name manguss --branch main --commit-dirty=true` → https://manguss.pages.dev |
| Cambiar la dirección pública o la imagen al compartir | `web/config/negocio.js` → `urlPublica` · `web/public/img/compartir.jpg` |

## Qué es cada carpeta
| Carpeta | Qué es |
|---|---|
| `.docs/negocio/` | Extracciones, investigación y plan |
| `.docs/recursos/referencias/olaclick/` | Fotos reales de referencia |
| `.docs/recursos/ia/entregas/` | Imágenes y videos de IA aprobados |
| `.docs/recursos/ia/pendientes/` | Intentos y descartes (fuera de Git) |
| `web/config/` | Todo lo que se cambia sin tocar el diseño |
| `web/src/` | Código: plantilla, video, movimiento, carrito, estilos |
| `web/public/` | Video, imágenes, logo y fotos de la carta |
| `web/scripts/` | `bajar-fotos`, `probar`, `revisar-fijos` |
