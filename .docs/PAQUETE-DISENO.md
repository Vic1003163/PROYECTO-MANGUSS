# Paquete de diseño: web MANGUSS (Fase 5, 2026-12-03)

Documento único de la skill `/10k-websites`. Todo el texto entre comillas se usa **tal cual** en la web. Los números de rangos son puntos de partida: se ajustan con la prueba de scroll real.

- Fuentes: `.docs/negocio/manguss-olaclick.md`, `manguss-instagram.md`, `investigacion-clientes.md`, `PLAN-WEB-MANGUSS.md`.
- Referencia de estructura y movimiento: "Margem" (estudio de marcas), adaptada a MANGUSS.
- Desviaciones de la skill, dichas en voz alta:
  1. **Vite** en vez de HTML puro (lo pidió el usuario: todo global en `config/`, GSAP y Lenis como Margem). El resultado sigue siendo una carpeta estática (`dist/`).
  2. **APIMart** en vez de Higgsfield (lo pidió el usuario).
  3. Nivel 2 (recorrido encadenado) con **cuadros clave**: `magi-2` recibe primer y último cuadro, así cada unión usa la misma imagen exacta.

---

## 1. La idea de marca

**"Bocas aguadas en 3, 2, 1."** Es el lema real del local (pintado en el carrito y en la biografía de Instagram). Toda la página enseña y vende esa idea: un Manguss se arma en tres pasos y en tres segundos se te hace agua la boca. El video cuenta 3, 2, 1; la tira de pasos lo repite; el ácidómetro te deja elegir hasta dónde llegas; el pie pregunta si ya se te hizo agua la boca.

## 2. Paleta (tokens CSS; se afinan con el video aprobado)

```css
:root{
  --lienzo:#F7F6EA;        /* crema con toque de lima, nunca blanco puro */
  --panel:#EEF0D2;         /* superficies y tarjetas */
  --lima:#C6DC2E;          /* verde lima de la marca: ácidómetro y detalles (muestrear del logo) */
  --texto:#1E3A17;         /* verde oscuro del logo */
  --texto-2:#4F5D43;       /* secundario */
  --acento:#D2361E;        /* rojo chamoy: SOLO "Pedir" y el foco */
  --acento-hover:#B42A15;
  --acento-suave:rgba(210,54,30,.16);
  --mango:#F0A21B;         /* naranja mango: un detalle por sección */
}
```
Contraste a comprobar al construir: `--texto` sobre `--lienzo` (≥ 4,5:1), texto crema sobre `--acento` (≥ 4,5:1).

Nota sobre la regla de "looks de IA": crema + acento rojizo se parece a un look prohibido. Aquí se justifica porque es el mundo real de la marca (vasos verde lima, chamoy rojo); se diferencia con el verde lima como color de marca y sin serif.

## 3. Letras

| Uso | Fuente | Pesos |
|---|---|---|
| Títulos (redondeada y gruesa como el logo) | Bricolage Grotesque | 700, 800 |
| Texto | Figtree | 400, 600 |
| Precios y etiquetas | JetBrains Mono | 500 |

## 4. Storyboard del video (3 tomas encadenadas)

**Cámara fija** en las tres tomas: vista alta a 45°, mirando un vaso **verde lima liso, sin logo ni letras**, en el **tercio derecho** del cuadro, sobre una superficie crema-lima continua de borde a borde (el texto vive a la izquierda). Luz de día suave desde arriba a la izquierda. El movimiento siempre **cae de arriba hacia abajo** (va con el scroll).

| Cuadro clave | Qué muestra | Cómo se hace |
|---|---|---|
| K0 | El vaso vacío | Imagen nueva (referencias: foto real del vaso de OlaClick) |
| K1 | El vaso lleno de cubos de mango biche | Edición de K0 ("Edit reference image 1. Keep… Only ADD…") |
| K2 | Igual + jugo de limón brillando y cristales de sal encima | Edición de K1 |
| K3 | Igual + chamoy rojo chorreando y Tajín espolvoreado. **Final en reposo** | Edición de K2 |

| Toma | De → a | Movimiento | Unión con la siguiente |
|---|---|---|---|
| V1 "3" | K0 → K1 | Cubos de mango caen desde arriba y llenan el vaso; rebotan un poco | K1 exacto (mismo archivo) |
| V2 "2" | K1 → K2 | Lluvia de gotas de limón y sal cayendo desde arriba | K2 exacto |
| V3 "1" | K2 → K3 | Un hilo grueso de chamoy cae en espiral y una nube de Tajín baja como polvo; todo se asienta | Final quieto |

Detalles reales que **no** se inventan: color y forma del mango biche y del vaso se toman de las fotos de OlaClick e Instagram antes de escribir cada prompt; si algo no sale en una foto, se pregunta.

### Borradores de prompts (se ajustan con las fotos de referencia antes de generar)

**K0 (seedream-5-5, 2K, 16:9, 1 referencia):**
"High three-quarter view at 45 degrees looking down into a plain lime-green paper cup with no print, standing in the right third of the frame on a continuous pale cream-lime tabletop that fills the frame edge to edge, the left two thirds are the same calm tabletop in soft shadow. Soft daylight from the upper left, fresh and bright. Photorealistic food photography, 50mm lens, f/4. The cup is empty, composed as the first moment of a motion where fruit will fall into it from above. No text, no logos, no lettering anywhere."

**V1 (magi-2, 1080p, 6 s, primer cuadro K0, último cuadro K1, sin audio):**
"One continuous shot, no cuts, locked camera. Cubes of pale green-yellow unripe mango fall from above the frame straight down into the lime-green cup and pile up until it is full, bouncing slightly as they land. The scene stays alive: soft light shimmer on the wet fruit. The shot ends at rest on the full cup. No text or lettering anywhere."

**V2:** "...Fine drops of lime juice and white salt crystals rain down from above onto the mango cubes; the fruit glistens. Ends at rest..."
**V3:** "...A thick glossy ribbon of red chamoy sauce pours down from above in a slow spiral over the mango, then a soft cloud of red chili-lime powder drifts down and settles. Ends at rest on the finished cup, composed with generous margin above it..."

## 5. Mapa de bandas del inicio (≈ 1000vh de scroll)

| Banda | Rango (inicio) | Qué pasa en el video | Texto (tal cual) | Entrada |
|---|---|---|---|---|
| 1 | 0,00–0,14 | Vaso vacío | "Bocas aguadas en" · "Ácido, picante y hecho en Popayán." | Aparece armada al cargar |
| 2 | 0,18–0,36 | Cae el mango | **"3"** · "Mango biche." | Las letras caen (drift-down), como el mango |
| 3 | 0,42–0,60 | Llueve limón y sal | **"2"** · "Limón y sal." | Las letras se esparcen y se juntan, como la sal |
| 4 | 0,66–0,84 | Cae el chamoy | **"1"** · "Chamoy y Tajín." | La palabra golpea y rebota, como el chamoy |
| 5 | 0,88–1,00 | Vaso listo, quieto | "¿Ya se te hizo agua la boca?" · "Granizados, especiales, micheladas y pepinos lokos. A domicilio en Popayán o en nuestro local de Ciudad Jardín." · Botón **"Pedir por WhatsApp"** · enlace "Ver la carta" | Palabras suben en orden, luego el texto, luego el botón |

## 6. Inicio fijo (celulares y "reducir movimiento")

Fondo: K3 (el vaso terminado). Texto:
- "Bocas aguadas en 3, 2, 1."
- "Mango biche, granizados y micheladas con chamoy y Tajín. A domicilio en Popayán."
- Botón "Pedir por WhatsApp"

## 7. Secciones después del inicio (todas llevan a "Pedir por WhatsApp")

Navegación fija (como Margem): logo a la izquierda; píldoras "La carta", "Ácidómetro", "El local" y la píldora roja "Pedir". Se esconde al bajar y vuelve al subir.

### 2. Somos MANGUSS (manifiesto con notas al margen)
- Texto grande: "Somos MANGUSS. Hacemos mango biche, granizados y bocas aguadas para los que aman lo ácido, lo súper ácido y lo hiper ácido." Las palabras "mango" y "chamoy" llevan una mini foto dentro de la línea (recortes de K1 y K3).
- Notas al margen, unidas al texto por hilos que se dibujan con el scroll: "4,7 en Google" · "32,7 mil en Instagram" · "Ciudad Jardín, Popayán".
- Historia y año de inicio: **[PENDIENTE]**.

### 3. Así se arma un Manguss (tira de película, sección fija)
- Título: "Así se arma un Manguss"
- Cuadros K1, K2 y K3 en fila; el scroll los pasa por el centro. Regla abajo: "3 Mango biche" · "2 Limón y sal" · "1 Chamoy y Tajín".
- Frases: "Mango biche, ácido como debe ser." / "Limón y sal, lo justo para que pique la lengua." / "Chamoy y Tajín. Aquí ya no hay vuelta atrás."
- Remate: "¿Quieres más? Tenemos 20 adiciones." (enlace a la carta, pestaña Adiciones)

### 4. Ácidómetro (el momento interactivo)
- Título: "¿Qué tan ácido eres?"
- Se mantiene presionado el botón "Subir el ácido": la barra verde lima se llena por 4 niveles con las palabras de los clientes. Al soltar antes, baja suave. Cada nivel enciende sus productos recomendados y un botón "Ver en la carta".

| Nivel | Productos | Fuente |
|---|---|---|
| Suave | Granizado Manguss, Lulada Manguss, Personal S | **[CONFIRMAR con el cliente]** |
| Ácido | Manguss Candy | Reseña de Google ("ácido moderado") |
| Súper ácido | Manguss Explosión Ácida | Reseña de Google |
| Hiper ácido | Manguss Hot, Pepinos Lokos, Michelada Hot | Reseña de Google ("con un poco de picante") + **[CONFIRMAR]** |

- Con "reducir movimiento": la barra aparece llena y los 4 niveles visibles.

### 5. La carta (índice tipográfico, como el índice de Margem)
- Título: "La carta" y filtros: "Todo", "Sencillos", "Granizados", "Especiales", "Micheladas", "Pepinos lokos", "Dulces mexicanos", "Adiciones", "Bebidas". Contador: "N productos".
- Filas: nombre grande · descripción corta · etiquetas (🌶 nivel, "Nuevo", "Importado 🇲🇽") · precio en mono · botón "+" (al carrito).
- Al pasar el mouse: la fila se pinta de verde lima de borde a borde y la foto del producto sigue al cursor. En celular: miniatura cuadrada a la derecha.
- Todos los datos salen de `web/config/menu.js` (de la extracción de OlaClick).
- Las micheladas duplicadas ($18.000 y $16.000): **[PENDIENTE]** saber la diferencia.

### 6. Lo que dicen (reseña central con fotos flotando)
- Frase central: "Si eres amante de lo ácido, súper ácido o hiper ácido, este es el lugar." · autor: **[PENDIENTE permiso del autor]**
- Alrededor, fotos de productos flotando en profundidad (cerca nítidas, lejos borrosas), moviéndose con el scroll.
- Debajo: "4,7 en Google · 96 opiniones" con enlace a las reseñas.

### 7. El local, preguntas y pie
- "Ven a Ciudad Jardín" · dirección "Cra. 7 #18AN-09, Ciudad Jardín, Popayán" · "Autoservicio" · "Mascotas bienvenidas" **[CONFIRMAR]** · "Parqueo en la calle" · horario **[CONFIRMAR: OlaClick vs Google]** · botón "Cómo llegar".
- Preguntas:
  1. "¿Qué tan ácido es?" → "Tú decides. Prueba el ácidómetro: desde suave hasta hiper ácido con picante."
  2. "¿El granizado llega bien a domicilio?" → **[PENDIENTE: cómo lo empacan]** (una reseña dice que sí llega bien)
  3. "¿Hasta dónde llevan?" → "Ciudad Jardín y alrededores. Si estás más lejos, escríbenos y lo cuadramos." **[CONFIRMAR costo]**
  4. "¿Cómo pago?" → **[PENDIENTE]**
  5. "¿Cómo pido?" → "Arma tu pedido en la carta y envíalo por WhatsApp. Te confirmamos al toque."
- Pie: "¿Ya se te hizo agua la boca?" · botón grande "Pedir por WhatsApp" · Instagram, TikTok, Rappi · "MANGUSS" de borde a borde subiendo con el scroll · aviso de privacidad **[PENDIENTE]**.
- Sin formulario: el pedido sale como un mensaje de WhatsApp armado por el carrito (`web/lib/whatsapp.js`).

## 8. Capa de dibujos y ambiente
- Dibujos SVG hechos a mano (mango, limón, sandía, como en la pared del carrito) que se dibujan solos con el scroll, uno por sección.
- Fondo fijo de toda la página: puntitos de Tajín flotando muy despacio (ciclo de 60 s o más).
- Todo respeta "reducir movimiento" (dibujos completos, nada se mueve).

## 9. Ingeniería (no negociable)
Video como Blob con anillo de carga · suavizado independiente de la pantalla · un solo salto de video a la vez · escribir en la página solo cuando algo cambia · bandas medidas en distancia de scroll + prueba de "flick" · sistema de legibilidad de 4 capas + auditoría del peor cuadro (≥ 3,5:1) · las 5 condiciones del inicio fijo iguales en CSS y JS y vivas · la página completa aunque el video no cargue · Lenis conectado a GSAP; crear las secciones fijas antes de Lenis · todo dato y color desde `web/config/` · revisión de textos (cero rayas largas, cero palabras de agencia).

## 10. Costo estimado (precios medidos en QUEKES; los reales se confirman al terminar cada pieza)

| Pieza | Modelo | Precio | Cantidad | Subtotal |
|---|---|---|---|---|
| K0 (con 1 referencia) | seedream-5-5 2K | 0,0344 USD | 1 | 0,034 |
| K1–K3 (edición, 1 referencia) | seedream-5-5 2K | 0,0344 USD | 3 | 0,103 |
| V1–V3 (6 s cada uno) | magi-2 1080p | 0,08 USD/s | 18 s | 1,440 |
| **Total sin repeticiones** | | | | **≈ 1,58 USD** |

Cada repetición: imagen ≈ 0,034 USD, toma de video ≈ 0,48 USD. Se genera de a una pieza, se revisa en tabla ✓/✗ y se muestra antes de seguir.
Las imágenes de la tira de pasos y de "Somos MANGUSS" salen de K1–K3: **no cuestan más**.

## 11. Puerta de textos
Todo texto de este paquete va tal cual. Antes de mostrar la web: cero rayas largas (—), cero palabras de agencia (leverage, seamless, robust, solución, potenciar…) y repaso de frases de IA. Los recursos de marca a propósito ("3, 2, 1", "Aquí ya no hay vuelta atrás") se quedan.
