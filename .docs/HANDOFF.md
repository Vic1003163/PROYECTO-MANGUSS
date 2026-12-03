# HANDOFF: web MANGUSS (actualizado 2026-12-03)

Puerta de entrada para retomar. Reglas: `CLAUDE.md` (raíz). Mapa: `.docs/MAPA.md`. Diseño: `.docs/PAQUETE-DISENO.md`.

## 1. Qué se hizo
1. Extracción de OlaClick (`negocio/manguss-olaclick.md`), Instagram (`negocio/manguss-instagram.md`) y reseñas de Google (`negocio/investigacion-clientes.md`).
2. Plan (`negocio/PLAN-WEB-MANGUSS.md`) y paquete de diseño con la skill `/10k-websites` adaptada: Vite en vez de HTML puro y APIMart en vez de Higgsfield (pedido del usuario).
3. Video "Bocas aguadas en 3, 2, 1": 4 cuadros clave (K0 vacío, K1 mango, K2 limón y sal, K3 chamoy y Tajín) con `seedream-5-5` y 3 tomas `magi-2` de 5 s unidas con fundidos → `web/public/video/hero-scrub.mp4` (14,5 s, 8 MB). Originales en `.docs/recursos/ia/entregas/`.
4. Web construida en `web/` (Vite + GSAP + Lenis), todo desde `web/config/`. Secciones: inicio con video, Somos (notas al margen con hilos), Así se arma (tira fija), Ácidómetro (mantener presionado), La carta (índice con foto que sigue al cursor, filtros, carrito), Reseña con fotos flotando, Local + preguntas, Pie.
5. Gasto en IA: 5 imágenes 0,172 USD + 3 videos 1,20 USD = **1,372 USD**.

## 2. Cómo verla
- Dentro de `web/`: `npm run dev` → http://localhost:5173 (en el celular, mismo WiFi: la IP que muestra Vite).
- Pruebas: `npm test` (carrito, precios, horario y "nada fijo fuera de config/").
- Versión publicable: `npm run build` → `web/dist/`; verla con `npm run preview` → http://localhost:4173.
- El panel de vista previa de la app es angosto: muestra la versión fija del inicio (correcto). El video se prueba en un navegador normal a pantalla completa.

## 3. Probado (2026-12-03)
- Escritorio 1440×900: video carga como Blob, las 5 bandas aparecen en orden con la rueda, Somos, Así se arma, Ácidómetro, carta con foto que sigue al cursor, reseña, local ("Abierto ahora"), pie. Consola sin errores.
- Celular 390×844: no descarga el video, sin scroll lateral, inicio fijo, carta con miniaturas, carrito y mensaje de WhatsApp correcto.
- Revisión de textos: sin rayas largas ni palabras de agencia.

## 4. Sin probar / pendiente técnico
- Página sin video (archivo faltante) y "reducir movimiento" activado en vivo: no se probaron a mano.
- Auditoría del peor cuadro (contraste ≥ 3,5:1) y prueba de "flick" con un mouse real.
- iPhone y Android reales. Lighthouse.
- `og:image` y `og:url` deben llevar la URL pública al publicar (comentario `DEPLOY STEP` en `src/plantilla.js`).

## 5. Datos que faltan del cliente ([PENDIENTE]/[CONFIRMAR] en `web/config/`)
Horario exacto (OlaClick vs Google), formas de pago, costo y barrios del domicilio, cómo empacan el granizado, diferencia de las micheladas $18.000/$16.000, autor de la reseña con permiso, productos del nivel "Suave" del ácidómetro, mascotas, historia, aviso de privacidad (Ley 1581), logo en alta (el actual es de 475 px).

## 6. Siguientes pasos
1. Que el usuario vea la web en su navegador y diga qué cambiar.
2. Llenar los [PENDIENTE] con el cliente.
3. Publicar (recomendado Cloudflare Pages, gratis) con permiso del usuario.
4. Git: la raíz está conectada a GitHub (`Vic1003163/PROYECTO-MANGUSS`, rama `main`). Arreglado el 2026-12-03: se había creado por error un Git aparte en la raíz; se reemplazó por el `.git` del clon y se borró la carpeta `PROYECTO-MANGUSS/` vacía.
