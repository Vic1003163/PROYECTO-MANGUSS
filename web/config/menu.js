// La carta completa. Fuente: OlaClick (manguss.ola.click/products), 2026-12-03.
// Cambiar un precio o un texto aquí lo cambia en toda la web.
// foto: uuid de la imagen en OlaClick; `npm run fotos` la baja a public/productos/<id>.webp
// picante: 0 nada · 1 poco · 2 medio · 3 mucho (solo donde la descripción lo dice; el resto [CONFIRMAR])

export const CATEGORIAS = [
  { id: 'sencillos', nombre: 'Sencillos' },
  { id: 'granizados', nombre: 'Granizados' },
  { id: 'especiales', nombre: 'Especiales' },
  { id: 'micheladas', nombre: 'Micheladas' },
  { id: 'pepinos', nombre: 'Pepinos lokos' },
  { id: 'dulces', nombre: 'Dulces mexicanos' },
  { id: 'adiciones', nombre: 'Adiciones' },
  { id: 'bebidas', nombre: 'Bebidas' },
];

export const PRODUCTOS = [
  // Sencillos
  { id: 'personal-s', cat: 'sencillos', nombre: 'Personal S', desc: 'Sencillo personal: mango, limón y sal.', precio: 7000, foto: 'bf89ef0c-d705-4721-817b-986b1720e2c2', picante: 0 },
  { id: 'personal-m', cat: 'sencillos', nombre: 'Personal M', desc: 'Sencillo para 2: mango, limón y sal.', precio: 9000, foto: 'bf89ef0c-d705-4721-817b-986b1720e2c2', picante: 0 },
  { id: 'combo-l', cat: 'sencillos', nombre: 'Combo L', desc: '2 bowls grandes para compartir: mango, limón y sal.', precio: 15000, foto: '899fcc0f-31db-4703-bdae-89d517241344', picante: 0 },
  { id: 'pina-picosita', cat: 'sencillos', nombre: 'Piña Picosita', desc: 'Piña, limón, sal y mucha salsa chamoy con Tajín.', precio: 11000, foto: 'e2abe6cd-3651-4a42-9d7c-374f83795049', picante: 2, etiquetas: ['nuevo'] },
  { id: 'mix-frutal-pequeno', cat: 'sencillos', nombre: 'Mix Frutal pequeño', desc: 'Mango, manzana verde, piña, guayaba manzana, limón y sal.', precio: 10000, foto: 'd1947903-b96c-46e9-a9f5-181933194ed4', picante: 0 },
  { id: 'mix-frutal-grande', cat: 'sencillos', nombre: 'Mix Frutal grande', desc: 'Mango, manzana verde, piña, guayaba manzana, limón y sal.', precio: 12000, foto: 'd1947903-b96c-46e9-a9f5-181933194ed4', picante: 0 },
  { id: 'uvas-pequenas', cat: 'sencillos', nombre: 'Uvas pequeñas', desc: 'Mango, uvas verdes, limón, sal y Tajín.', precio: 14000, foto: '8b9870c4-5a38-40c5-b17d-dd00847a523d', picante: 1 },
  { id: 'uvas-grandes', cat: 'sencillos', nombre: 'Uvas grandes', desc: 'Mango, uvas verdes, limón, sal y Tajín.', precio: 19000, foto: 'ba4700b7-3439-4d71-8f9e-9713ae2e9b6b', picante: 1 },

  // Granizados
  { id: 'granizado-manguss', cat: 'granizados', nombre: 'Granizado Manguss', desc: 'Granizado de mango con trocitos de mango, lecherita y pimienta.', precio: 11000, foto: '7c17d01b-c4f5-4b21-b6b7-d06fc8f21e8e', picante: 0 },
  { id: 'maracumanguss', cat: 'granizados', nombre: 'Maracumanguss', desc: 'Granizado de maracuyá con trocitos de mango y Tajín.', precio: 13000, foto: 'be60e26f-09ea-4942-aee6-648783f8ac5e', picante: 1 },
  { id: 'mora-manguss', cat: 'granizados', nombre: 'Mora Manguss', desc: 'Granizado de mora con trocitos de mango y mucha lecherita.', precio: 13000, foto: 'aa807337-8e9e-498c-a7d2-73ab12ec7afd', picante: 0 },
  { id: 'limoni-manguss', cat: 'granizados', nombre: 'Limoni Manguss', desc: 'Granizado de limón con trocitos de mango y mucha lecherita.', precio: 13000, foto: 'b57bd1cd-4501-49f1-b145-5f8904f52da0', picante: 0 },
  { id: 'lulada-manguss', cat: 'granizados', nombre: 'Lulada Manguss', desc: 'Lulo en trocitos con hielo, trocitos de mango, limón, azúcar y mucha lecherita.', precio: 14000, foto: '53413250-0db8-48a3-952e-2a90ee3b8fee', picante: 0 },
  { id: 'coco-manguss', cat: 'granizados', nombre: 'Coco Manguss', desc: 'Granizado de coco con trocitos de coco rallado y mucha lecherita.', precio: 15000, foto: '55388c3c-1535-4e7b-a64b-b71463629029', picante: 0, etiquetas: ['nuevo'] },
  { id: 'manguss-hot', cat: 'granizados', nombre: 'Manguss Hot', desc: 'Granizado de mango o maracuyá, salsa chamoy, trocitos de mango, Tajín y dulce picosito.', precio: 20000, foto: 'f67d0d02-2cde-4360-b4eb-7e62822014a3', picante: 3, etiquetas: ['importado'] },

  // Especiales
  { id: 'manguss-candy', cat: 'especiales', nombre: 'Manguss Candy', desc: 'Mango, limón, sal, lecherita, chispitas de colores, gusanitos, tortuga, cinta de sandía, bombón Mangoo y Bubbaloo.', precio: 14000, foto: '147b04c0-4d44-4899-a843-8ab6c5746032', picante: 0 },
  { id: 'explosion-acida', cat: 'especiales', nombre: 'Manguss Explosión Ácida', desc: 'Mango, limón, sal, jeringa ácida, metro ácido, perlas explosivas, gusanitos, cinta de sandía y bombón Mangoo.', precio: 16000, foto: 'f7f4e8d9-ed16-44cd-8914-d1c17d136c72', picante: 0 },

  // Micheladas. [PENDIENTE] diferencia entre la de $18.000 (🍻) y la de $16.000: misma descripción en OlaClick.
  { id: 'michelulada', cat: 'micheladas', nombre: 'Michelulada', desc: 'Vaso michelado de sal, mango en trocitos, limón, pulpa de lulo, perlas explosivas, ositos, hielo y Sprite.', precio: 18000, foto: 'f32bcb95-d8ff-4ea7-a8be-d62665a9cb19', picante: 0 },
  { id: 'michemaracuya', cat: 'micheladas', nombre: 'Michemaracuyá', desc: 'Vaso michelado de sal, mango en trocitos, limón, pulpa de maracuyá, perlas explosivas, ositos, hielo y Sprite.', precio: 18000, foto: 'ff888588-bdd3-4f54-8c65-f22ccc4324bc', picante: 0 },
  { id: 'michelada-manguss-cerveza', cat: 'micheladas', nombre: 'Michelada Manguss 🍻', desc: 'Vaso michelado de sal, mango en trocitos, limón, pulpa de lulo o maracuyá, hielo y tu bebida favorita.', precio: 18000, foto: '27aca03f-b3f4-43e7-aa55-955e8084e604', picante: 0 },
  { id: 'michelada-manguss', cat: 'micheladas', nombre: 'Michelada Manguss', desc: 'Vaso michelado de sal, mango en trocitos, limón, pulpa de lulo o maracuyá, hielo y tu bebida favorita.', precio: 16000, foto: 'efb1dc36-ada0-4bb9-8a4d-49655424888d', picante: 0 },
  { id: 'michelada-hot-cerveza', cat: 'micheladas', nombre: 'Michelada Hot 🍻', desc: 'Vaso michelado con mucho chamoy y Tajín, mango en trocitos, limón, hielo y tu bebida favorita.', precio: 18000, foto: 'fd0b4e7c-52c6-48e9-a256-e7f1b1c3b28e', picante: 2 },
  { id: 'michelada-hot', cat: 'micheladas', nombre: 'Michelada Hot', desc: 'Vaso michelado con mucho chamoy y Tajín, mango en trocitos, limón, hielo y tu bebida favorita.', precio: 16000, foto: 'fd0b4e7c-52c6-48e9-a256-e7f1b1c3b28e', picante: 2 },

  // Pepinos lokos
  { id: 'pepinos-lokos', cat: 'pepinos', nombre: 'Pepinos Lokos (M)', desc: '2 pepinos michelados con chamoy y Tajín, rellenos de Takis, más chamoy y maní crocante, mango, piña, uvas verdes, sandía, limón, sal, gusanitos, tortugas y cinta de sandía.', precio: 25000, foto: '28e27507-afb5-4b58-9c1f-073517b1d51b', picante: 3, etiquetas: ['nuevo'] },

  // Dulces mexicanos
  { id: 'dulce-picosito', cat: 'dulces', nombre: 'Dulce Picosito', desc: 'Dulce picosito importado de México.', precio: 6000, foto: '72e184b1-4dac-4643-93b5-aaa37b560c1a', picante: 2, etiquetas: ['importado'] },
  { id: 'pulparindos', cat: 'dulces', nombre: 'Pulparindos', desc: 'Pulparindos importados de México.', precio: 5000, foto: '3f4cdefb-d79c-47fe-b4b8-ba3d7cd66713', picante: 1, etiquetas: ['importado'] },

  // Adiciones
  { id: 'salsa-chamoy', cat: 'adiciones', nombre: 'Salsa chamoy', desc: 'Salsa agridulce enchilada.', precio: 3000, foto: '127ad81b-521c-46f9-aee6-9087c3fade28' },
  { id: 'mango-trocitos', cat: 'adiciones', nombre: 'Mango en trocitos', desc: 'Para granizados.', precio: 3000, foto: '72670f28-7a7b-4435-90d0-4616634e5c34' },
  { id: 'jeringa-acida', cat: 'adiciones', nombre: 'Jeringa ácida', desc: 'Una jeringa ácida.', precio: 3000, foto: '9e286ef8-7124-459b-9577-a32ee758c2f1' },
  { id: 'perlas-explosivas', cat: 'adiciones', nombre: 'Perlas explosivas', desc: 'Perlas que revientan.', precio: 3000, foto: 'eee84f89-09e0-4567-950e-293085011373' },
  { id: 'metro-acido', cat: 'adiciones', nombre: 'Metro ácido', desc: '1 chicle Metro ácido.', precio: 2600, foto: '00ac90ad-84d5-49ee-b38b-9ae78b499b17' },
  { id: 'lecherita', cat: 'adiciones', nombre: 'Lecherita', desc: 'Leche condensada.', precio: 2600, foto: 'bc95cd0f-0a53-4379-ae19-00dccf18641a' },
  { id: 'pulpa-lulo', cat: 'adiciones', nombre: 'Pulpa de lulo', desc: 'En trocitos.', precio: 2600, foto: '3d773cc6-7391-47f5-a603-6c6363a4e33f' },
  { id: 'pulpa-maracuya', cat: 'adiciones', nombre: 'Pulpa de maracuyá', desc: 'En trocitos.', precio: 2600, foto: '0bc53532-9c01-45c3-8556-e59aad7baabc' },
  { id: 'super-acido', cat: 'adiciones', nombre: 'Súper Ácido líquido', desc: 'Para los que quieren más ácido.', precio: 2000, foto: '3f4cffb0-ed2f-47e0-b14c-a62a58d45195' },
  { id: 'zumo-limon', cat: 'adiciones', nombre: 'Zumo de limón', desc: 'Limón exprimido.', precio: 1500, foto: 'db3a0be5-183e-4293-b2e7-738505712e63' },
  { id: 'gomas-tortugas', cat: 'adiciones', nombre: 'Gomas de tortugas', desc: '2 gomitas.', precio: 1500, foto: '8758be03-aeeb-4be3-aa3f-6c97921649ae' },
  { id: 'gomas-gusanitos', cat: 'adiciones', nombre: 'Gomas de gusanitos', desc: '4 gomitas.', precio: 1500, foto: '01b12768-6fc0-47c5-893f-a38e1e98e31b' },
  { id: 'gomas-ositos', cat: 'adiciones', nombre: 'Gomas de ositos', desc: 'Un paquetico.', precio: 1500, foto: '8766115a-20b3-480c-8822-bb53844d3d0c' },
  { id: 'tajin', cat: 'adiciones', nombre: 'Tajín', desc: 'Chile, limón y sal de mar en polvo.', precio: 1000, foto: '1d76af4f-6c86-4760-b595-ca30df2fab8f', picante: 1 },
  { id: 'pimienta', cat: 'adiciones', nombre: 'Pimienta', desc: 'Un toque de pimienta.', precio: 1000, foto: 'b40311f0-d183-4b1a-97a9-921e0ba20dbe' },
  { id: 'salimon', cat: 'adiciones', nombre: 'Salimón', desc: 'Sal con limón.', precio: 1000, foto: '1121153a-a898-47b3-929a-ba407fb744cc' },
  { id: 'chispitas', cat: 'adiciones', nombre: 'Chispitas de colores', desc: 'Para decorar.', precio: 1000, foto: '2eb4491b-3359-424c-be21-a32812916b29' },
  { id: 'cinta-sandia', cat: 'adiciones', nombre: 'Goma cinta de sandía', desc: '1 unidad.', precio: 1000, foto: 'c2e4ece1-44f8-4263-a908-f6c28ec2da94' },
  { id: 'bombon-mangoo', cat: 'adiciones', nombre: 'Bombón Mangoo', desc: '1 unidad.', precio: 800, foto: '4623e574-e2e2-490f-8724-25763b037c5a' },
  { id: 'bubbaloo', cat: 'adiciones', nombre: 'Bubbaloo', desc: '1 unidad.', precio: 800, foto: 'b123c42b-2519-4108-acd9-6711ea09fc20' },

  // Bebidas
  { id: 'agua', cat: 'bebidas', nombre: 'Agua', desc: 'Agua.', precio: 3000, foto: '015d6b25-ddac-410e-aa5e-6ba4a6cf4b5b' },
  { id: 'bretana', cat: 'bebidas', nombre: 'Bretaña', desc: 'Soda.', precio: 5000, foto: '5279dff8-cadc-4b6e-bcc1-bfaa1f499742' },
  { id: 'coronita', cat: 'bebidas', nombre: 'Coronita', desc: 'Cerveza.', precio: 7000, foto: '64d47e85-93f2-401e-b8c6-b6a58a6cd25a' },
  { id: 'heineken', cat: 'bebidas', nombre: 'Heineken', desc: 'Cerveza.', precio: 7000, foto: '8bc4c735-c9ab-4774-ae6c-dc67b7402307' },
  { id: 'aguila-light', cat: 'bebidas', nombre: 'Águila Light', desc: 'Cerveza.', precio: 7000, foto: '5258f4ca-2ac7-45c4-aabe-7989b46b2f67' },
  { id: 'club-dorada', cat: 'bebidas', nombre: 'Club Dorada', desc: 'Cerveza.', precio: 7000, foto: '82c233f0-898d-4039-8feb-b87194df30a0' },
  { id: 'poker', cat: 'bebidas', nombre: 'Poker', desc: 'Cerveza.', precio: 7000, foto: '2df8c2cd-d740-4d3b-950d-376b25896c30' },
];

// Ácidómetro: niveles con las palabras de los clientes (reseñas de Google).
// [CONFIRMAR con el cliente] los productos de "Suave" y parte de "Hiper ácido".
export const NIVELES_ACIDO = [
  { id: 'suave', nombre: 'Suave', frase: 'Dulce, fresco y con un toque de limón.', productos: ['granizado-manguss', 'lulada-manguss', 'personal-s'] },
  { id: 'acido', nombre: 'Ácido', frase: 'Ácido moderado, para empezar a jugar.', productos: ['manguss-candy', 'maracumanguss'] },
  { id: 'super', nombre: 'Súper ácido', frase: 'Jeringa ácida, metro ácido y perlas que revientan.', productos: ['explosion-acida'] },
  { id: 'hiper', nombre: 'Hiper ácido', frase: 'Ácido con picante. Aquí ya no hay vuelta atrás.', productos: ['manguss-hot', 'pepinos-lokos', 'michelada-hot-cerveza'] },
];

// Destacados (sección fija con el vaso 3D): el 1.º es el más vendido según "Destacados" de OlaClick.
// color = variable de config/tema.css para el fondo y el granizado del vaso 3D.
export const DESTACADOS = [
  { id: 'maracumanguss', color: '--maracuya' },
  { id: 'explosion-acida', color: '--lima-claro' },
  { id: 'granizado-manguss', color: '--mango-claro' },
  { id: 'manguss-hot', color: '--mango' },
  { id: 'pepinos-lokos', color: '--pepino' },
];

export const porId = (id) => PRODUCTOS.find((p) => p.id === id);
