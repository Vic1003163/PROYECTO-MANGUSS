# MAPA: "si quiero cambiar X, abro Y" (2026-12-03)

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
| Cambiar el video con scroll (bandas, carga, celular) | `web/src/hero.js` (rangos de las bandas en `config/textos.js` → `hero.bandas`) |
| Cambiar el movimiento de las secciones | `web/src/movimiento.js` |
| Cambiar el carrito o el mensaje de WhatsApp | `web/src/pedido.js` (textos en `config/textos.js` → `carrito`) |
| Cambiar los estilos | `web/src/estilos.css` |
| Cambiar el video o las imágenes del inicio | `web/public/video/`, `web/public/img/` (originales: `.docs/recursos/ia/entregas/`) |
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
