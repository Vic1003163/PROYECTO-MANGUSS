# Plan propuesto: web propia para MANGUSS (borrador para aprobar)

- Fecha: 2026-12-03
- Base de datos: `.docs/negocio/manguss-olaclick.md` (carta y datos de OlaClick)
- Ejemplo a seguir: el proyecto QUEKES (`C:\PROYECTO R. QUEKES`), un negocio parecido en Popayán que ya pasó de OlaClick a una web propia con carrito y pedido por WhatsApp.
- Estado: **PROPUESTA**. No se construye nada hasta que el usuario apruebe cada fase.

---

## 1. Objetivo

Una web propia para MANGUSS (mango biche, granizados, micheladas y snacks ácidos en Popayán) que reemplace a OlaClick y consiga **más pedidos por WhatsApp desde el celular**.

| Hoy (OlaClick) | Con la web propia |
|---|---|
| Plantilla igual a la de miles de negocios | Diseño con la identidad de MANGUSS: tropical, ácido y picante |
| Textos en mayúsculas y con faltas de ortografía | Textos corregidos, con la voz de la marca |
| Descripciones vacías ("AGUA. AGUA.") | Cada producto bien explicado, con su foto |
| Las micheladas aparecen duplicadas sin explicación | Carta ordenada (por ejemplo: "con cerveza / sin cerveza") |
| SEO genérico de OlaClick | SEO local: "mango biche Popayán", "granizados a domicilio Popayán" |
| Reseña en inglés repetida | Reseñas reales en español, usadas con permiso |
| El pedido lo procesa OlaClick | Carrito propio que manda un solo mensaje de WhatsApp con el total |

## 2. Qué se reutiliza de QUEKES (y por qué)

Analogía: es como abrir un segundo local con la misma "cocina" (estructura y código probados), pero con otra decoración y otra carta.

| Pieza de QUEKES | ¿Se reutiliza? | Por qué |
|---|---|---|
| Stack: Next.js + Tailwind v4 + shadcn/ui + motion | ✅ Sí | Ya está probado y alcanzó Lighthouse 97–100 |
| Carpeta `web/contenido/` (negocio, textos, menú) | ✅ Sí, con datos de MANGUSS | Así el cliente cambia precios y textos sin tocar el diseño |
| Carrito en el navegador + un solo mensaje de WhatsApp | ✅ Sí | Es lo que más ayuda a vender |
| Barra fija abajo en el celular "Ver pedido → WhatsApp" | ✅ Sí | La mayoría de pedidos llegan desde el celular |
| Pestañas de La carta + ficha del producto | ✅ Sí | Sirve para 10 categorías |
| Arreglos de accesibilidad, "reducir movimiento" y celular | ✅ Sí | Ya resuelven errores que costaron trabajo (ver HANDOFF de QUEKES §6) |
| Estructura de documentos `.docs/` (HANDOFF, MAPA, PRODUCT, MARCA, SEO, TEXTOS) | ✅ Sí | Permite retomar el proyecto en otra sesión |
| Colores, letras, mascota, tendedero de polaroids, tramo líquido | ❌ No | Son la identidad de QUEKES; MANGUSS necesita la suya |
| Sorpresas / desayunos agendados | ❌ No | MANGUSS no los vende |
| Panel del dueño con Supabase | ⏸ Después | Igual que en QUEKES, fase futura |

## 2b. Mejoras propias de MANGUSS (aprobadas como idea el 2026-12-03)

| Mejora | Por qué vende más | Ejemplo |
|---|---|---|
| Indicador de picante 🌶 0–3 por producto | La gente pregunta antes de pedir (lo dicen las reseñas) | Personal S = 0, Manguss Hot = 3 |
| Filtro con alcohol / sin alcohol | Las micheladas llevan cerveza | Interruptor en la pestaña Micheladas |
| Combos para compartir | Suben el valor del pedido | Combo L + 2 Coronitas |
| Adiciones dentro de la ficha ("personaliza tu vaso") | Hoy hay 20 adiciones sueltas al final | "+ chamoy $3.000" en el granizado |
| Abierto / Cerrado automático | Evita pedidos fuera de horario | Calculado desde `negocio.horario` |
| Domicilio por barrio | Hoy solo dice "Ciudad Jardín" | Selector de barrio antes de enviar el WhatsApp |
| Etiquetas "Nuevo" e "Importado 🇲🇽" | Hoy van metidas en el nombre | `etiquetas: ["nuevo"]` |
| Ficha de Google Business Profile | Es la principal fuente de clientes locales | Enlaza a la web |
| Textos corregidos | Hoy hay mayúsculas sostenidas y faltas | "LIMON" → "limón" |

## 2c. Organización de carpetas: en la raíz solo `.docs/` y `web/`

```
PROYECTO MANGUSS/
├── CLAUDE.md                  ← reglas del proyecto (única excepción en la raíz: así Claude las carga solo)
├── .docs/                     ← todo lo que NO se publica
│   ├── HANDOFF.md  MAPA.md  PRODUCT.md
│   ├── negocio/               ← extracción de OlaClick, este plan, análisis
│   ├── marca/  seo/  textos/
│   └── recursos/              ← material de trabajo
│       ├── referencias/olaclick/   ← fotos originales
│       └── ia/ entregas/ pendientes/
└── web/                       ← el proyecto (lo único que se publica)
    ├── config/                ← ⭐ todo lo global, en un solo lugar
    │   ├── negocio.ts         ← nombre, WhatsApp, dirección, horario, barrios, redes
    │   ├── menu.ts            ← productos, precios, categorías, picante, etiquetas
    │   ├── textos.ts          ← todos los textos visibles
    │   ├── seo.ts             ← títulos y descripciones para Google
    │   └── tema.css           ← colores, letras y espacios (variables)
    ├── app/                   ← páginas de Next.js
    ├── secciones/             ← 01-portada.tsx … 09-pie.tsx
    ├── componentes/           ← carrito/, carta/, ficha/, botones/
    ├── lib/                   ← funciones: mensaje de WhatsApp, abierto/cerrado
    └── public/                ← fotos/ y videos/ que se publican
```

Diferencias con QUEKES: no hay `recursos/` ni `archivo/` en la raíz (todo va dentro de `.docs/` o `web/`; solo `CLAUDE.md` queda afuera); `contenido/` y `estilos/` se juntan en `config/`.

> Nota: el `CLAUDE.md` va en la raíz (decidido el 2026-12-03) porque Claude Code solo lo carga automáticamente desde la carpeta donde se abre la sesión. Es la única excepción: en la raíz quedan `CLAUDE.md`, `.docs/` y `web/`.

## 2d. Regla de oro: todo global, nada hardcodeado

Hardcodear es escribir un dato fijo dentro del código (por ejemplo, el WhatsApp dentro de un botón). Si cambia, hay que buscarlo archivo por archivo.

| ❌ Hardcodeado | ✅ Global |
|---|---|
| `<a href="https://wa.me/573145069148">` | `<a href={negocio.whatsapp.enlace}>` |
| `color: #F5A623` en 15 lugares | `var(--color-mango)` definido una vez en `config/tema.css` |
| "Abierto 1:00 PM" escrito en el pie | Calculado desde `negocio.horario` |
| $13.000 copiado en "Más pedidos" | Leído de `menu.ts` por su id `maracumanguss` |

Reglas (irán en `CLAUDE.md`, en la raíz):
1. Ningún texto, precio, color, número ni enlace vive dentro de `secciones/` o `componentes/`: todo sale de `config/`.
2. Colores, letras, radios y espacios solo como variables CSS (tokens de diseño).
3. Cada producto tiene un `id` único; "Más pedidos", la carta y el carrito usan ese id y nunca copian sus datos.
4. Un chequeo automático (`npm run revisar-fijos`) busca teléfonos, precios y colores hexadecimales sueltos fuera de `config/` y avisa.
5. Bonus: con todo en `config/`, esta base sirve para el próximo cliente cambiando solo esa carpeta.

## 3. Estructura propuesta de la página (boceto)

| # | Sección | Qué muestra | Momento "wow" (máx. 1 por pantalla) |
|---|---|---|---|
| — | Barras | Arriba: logo, menú, Instagram, "Pedir". Abajo en celular: "Pedir por WhatsApp" / "Ver pedido (n) · $total" | — |
| 01 | Portada | Video del mango (chamoy y Tajín cayendo) + frase de marca + "Pedir" | ✅ Video que avanza con el scroll |
| 02 | ¿Qué es MANGUSS? | El mango biche "a lo mexicano": mango + limón + sal + chamoy + Tajín, por capas | Opcional |
| 03 | Los más pedidos | Maracumanguss, Explosión Ácida, Pepinos Lokos, Michelada Hot, Personal S | — |
| 04 | La carta | Pestañas: Sencillos, Granizados, Especiales, Micheladas, Pepinos Lokos, Dulces mexicanos, Adiciones, Bebidas | — |
| 05 | Arma tu nivel de picante (idea) | Escala de "suave" a "explosión ácida" que lleva a las adiciones | Por decidir |
| 06 | Ubicación y domicilio | Mapa, dirección, horario, cobertura (Ciudad Jardín + fuera de zona), "Cómo llegar" | — |
| 07 | Reseñas | 4,7 en Google + reseñas reales con permiso | — |
| 08 | Preguntas | ¿Cómo pido?, ¿hasta dónde llevan?, ¿cómo pago?, ¿qué tan picante es? | — |
| 09 | Pie | Logo, frase, WhatsApp, Instagram, horario, aviso de privacidad (Ley 1581) | — |

## 4. Fases (el usuario aprueba al terminar cada una)

| Fase | Qué se hace | Herramienta recomendada (de mi ranking) | Entregable |
|---|---|---|---|
| 0. Decisiones | Git (¿sin Git, local o GitHub?), partir de una copia de QUEKES o de cero, hosting | — | Respuestas del usuario |
| 1. Definir | Para quién es, qué la hace distinta, principios | `/ecc:product-lens` → `/impeccable` (crea PRODUCT.md) | `.docs/PRODUCT.md` |
| 2. Marca | Colores, logo, letras y tono, sacados del logo y del Instagram reales | `/ecc:brand-discovery` + `/ecc:brand-voice` | `.docs/marca/MARCA-MANGUSS.md` |
| 3. Contenido | Carta limpia, textos por sección, SEO local | `/ecc:seo` | `.docs/textos/`, `.docs/seo/`, `web/contenido/menu.ts` |
| 4. Recursos | Fotos de producto (las de OlaClick a 800 px + mejora con Real-ESRGAN) y video de portada con IA | `/cinematic-scene-director` → `/apimart` (siempre con costo y permiso antes) | Fotos y videos aprobados en tabla ✓/✗ |
| 5. Diseño | Boceto y dirección visual | `/impeccable` (o `/taste-skill`) | Boceto aprobado |
| 6. Construir | Copiar la lógica de QUEKES (carrito, pestañas, ficha) adaptándola a `config/` (§2c–2d), sección por sección | `/impeccable` + `/ecc:feature-dev` | `web/` funcionando en localhost |
| 7. Movimiento | Video con el scroll de la portada y entradas suaves | `/animate` → `/animacion-scroll-web` | Animaciones aprobadas |
| 8. Revisar | Lighthouse, celular 390 px, accesibilidad, prueba del carrito | `/revisar-web-existente` + Chrome DevTools + `/ecc:browser-qa` | Informe y correcciones |
| 9. Publicar | Subir a internet y crear la ficha de Google | Cloudflare Pages (como QUEKES) | URL pública (con permiso antes) |

## 5. Hosting (dónde se publica)

| Opción | Costo | Pros | Contras |
|---|---|---|---|
| **Cloudflare Pages** (recomendado) | Gratis | Ya lo usas en QUEKES, es muy rápido en Colombia y tiene HTTPS gratis | Requiere el paso de compilar (`npm run build`) |
| Vercel (alternativa) | Gratis (plan Hobby) | El hosting natural de Next.js | El plan gratis no permite uso comercial |
| Hostinger | ~$10.000–20.000 COP/mes | Incluye correo con el dominio | Pago mensual y es más lento para webs estáticas |

Dominio propio (opcional): `manguss.com.co` o `.co`, unos $50.000–120.000 COP al año. Hay que confirmar el precio al comprarlo.

## 6. Datos que faltan del cliente (no se inventan: se marcan `[PENDIENTE]`)

1. ¿Qué diferencia hay entre la michelada de $18.000 y la de $16.000?
2. Formas de pago (Nequi, Daviplata, efectivo, tarjeta).
3. Costo del domicilio y barrios a los que llegan, además de Ciudad Jardín.
4. ¿Atienden en el local o solo a domicilio? (OlaClick solo dice "A domicilio".)
5. Logo en alta calidad, colores de la marca y fotos reales del local y de los productos.
6. 3 o 4 reseñas reales en español, con permiso para publicarlas.
7. Historia del negocio y frase de marca (tagline).
8. Aviso de privacidad (Ley 1581 de protección de datos).
9. "Mangoviche" aparece en una reseña: ¿es un producto o un nombre informal?

## 7. Riesgos

| Riesgo | Cómo se evita |
|---|---|
| Que se parezca demasiado a QUEKES | Solo se reutiliza el código "invisible" (carrito, estructura). Lo visual se rehace desde la marca de MANGUSS |
| Fotos de OlaClick en baja calidad (150–800 px) | Bajar las de 800 px y mejorarlas con Real-ESRGAN (receta del HANDOFF de QUEKES §8), o tomar fotos reales |
| Gasto en IA sin control | Cada imagen o video lleva su costo exacto y se genera solo con el sí del usuario |
| Que los precios cambien en OlaClick | Comparar contra la carta de OlaClick antes de publicar |

## 8. Siguiente paso

Responder la **Fase 0**:
1. Git: ¿sin Git, Git local o Git + GitHub?
2. ¿Partimos de una copia de la base de QUEKES (recomendado, ahorra semanas) o de cero?
3. Hosting: ¿Cloudflare Pages?
4. ¿Apruebas la estructura de la §3 o cambiamos alguna sección?
