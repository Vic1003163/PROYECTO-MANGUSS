// Todos los textos visibles de la web. Fuente: .docs/PAQUETE-DISENO.md (van tal cual).
// Reglas: sin rayas largas, sin palabras de agencia. [PENDIENTE] = falta el dato del cliente.

export const TEXTOS = {
  seo: {
    titulo: 'MANGUSS · Mango biche, granizados y micheladas en Popayán',
    descripcion: 'Mango biche con limón, sal, chamoy y Tajín, granizados como el Maracumanguss, micheladas y pepinos lokos. A domicilio en Popayán o en Ciudad Jardín.',
  },

  nav: { carta: 'La carta', acido: 'Ácidómetro', local: 'El local', pedir: 'Pedir' },

  // Inicio: dos líneas como máximo (regla de la referencia)
  hero: {
    arriba: 'Mango biche, granizados y micheladas en Popayán',
    titulo: ['Ácido que', 'engancha.'],
    desde: (precio) => `Desde ${precio}, a domicilio`, // precio = el sencillo más barato de la carta
  },

  // Escena del Maracumanguss: el video avanza con el scroll. rango = avance del video (0 a 1).
  escena: {
    etiqueta: 'El más pedido',
    bandas: [
      { rango: [0.02, 0.17], titulo: 'Jugo de maracuyá.', sub: 'Primero, el jugo.' },
      { rango: [0.19, 0.32], titulo: 'Granizado.', sub: 'Hielo raspado hasta el borde.' },
      { rango: [0.35, 0.49], titulo: 'Mango biche.', sub: 'En trocitos, ácido como debe ser.' },
      { rango: [0.51, 0.64], titulo: 'Tajín.', sub: 'Chile, limón y sal encima.' },
    ],
    pista: 'Baja para armarlo',
  },

  // Cinta que corre con el scroll entre la escena y los destacados
  cinta: ['Ácido de verdad', 'Mango biche', 'Chamoy y Tajín', 'Hecho en Popayán'],

  destacados: { titulo: 'Los que más piden', de: 'De', pedir: 'Pedir este', elegir: (n) => `Ver ${n}` },

  botones: { pedir: 'Pedir por WhatsApp', verCarta: 'Ver la carta', comoLlegar: 'Cómo llegar', agregar: 'Agregar', pedirEste: 'Pedir este' },

  // Momentos: líneas gigantes que corren de lado; foto = id de producto (fotos reales de OlaClick)
  momentos: {
    titulo: 'Para cada momento del día.',
    lineas: [
      { antes: 'Para', foto: 'maracumanguss', despues: 'el calor' },
      { antes: 'Para', foto: 'combo-l', despues: 'compartir' },
      { antes: 'Para', foto: 'pepinos-lokos', despues: 'el antojo' },
    ],
  },

  llamado: {
    titulo: ['¿Y si', 'pedimos?'],
    texto: 'A domicilio en Popayán o en nuestro local de Ciudad Jardín. Arma tu pedido y envíalo por WhatsApp.',
  },

  acido: {
    titulo: '¿Qué tan ácido eres?',
    instruccion: 'El ácido sube mientras mantienes presionado el botón. Suéltalo en el nivel que quieras.',
    pista: 'Mantén presionado',
    boton: 'Mantén presionado',
    subiendo: 'Subiendo…',
    reiniciar: 'Empezar de nuevo',
    nivel: (n) => `Tu nivel: ${n}. Toca un producto para pedirlo.`,
    listo: 'Hasta el fondo. Estos son los tuyos:',
  },

  carta: {
    titulo: 'La carta', todo: 'Todo', contador: (n) => `${n} productos`, nuevo: 'Nuevo', importado: 'Importado 🇲🇽',
    anterior: 'Producto anterior', siguiente: 'Producto siguiente', toca: 'Toca la foto para pedir', posicion: (i, n) => `${i} de ${n}`,
  },

  // Ventana de pedido de un producto (se abre al tocar la foto en la carta o en el ácidómetro)
  producto: { cantidad: 'Cantidad', menos: 'Uno menos', mas: 'Uno más', agregar: 'Agregar al pedido', pedirYa: 'Pedir solo esto', cerrar: 'Cerrar', agregado: 'Agregado a tu pedido' },

  // Números gigantes que entran desenfocados (datos de NEGOCIO)
  numeros: {
    titulo: (nombre) => `${nombre} en números`,
    google: (o) => [`en Google, con ${o} opiniones.`, 'La gente vuelve por el ácido.'],
    instagram: ['personas nos siguen en Instagram.', 'Síguenos y antójate.'],
  },

  resena: {
    frase: 'Si eres amante de lo ácido, súper ácido o hiper ácido, este es el lugar.',
    autor: 'Reseña en Google', // [PENDIENTE] nombre del autor, con su permiso
    resumen: (n, o) => `${n} en Google · ${o} opiniones`,
  },

  local: {
    titulo: 'Ven a Ciudad Jardín',
    hora: 'es la hora en Popayán.',
    horarioTitulo: 'Horario',
    abierto: 'Abierto ahora',
    cerrado: 'Cerrado ahora',
    mascotas: 'Mascotas bienvenidas',
    parqueo: 'Parqueo en la calle',
  },

  preguntas: {
    titulo: 'Preguntas',
    lista: [
      { p: '¿Cómo pido?', r: 'Arma tu pedido en la carta y envíalo por WhatsApp. Te confirmamos al toque.' },
      { p: '¿Qué tan ácido es?', r: 'Tú decides. Prueba el ácidómetro: desde suave hasta hiper ácido con picante.' },
      { p: '¿Hasta dónde llevan?', r: 'Ciudad Jardín y alrededores. Si estás más lejos, escríbenos y lo cuadramos.' },
      { p: '¿El granizado llega bien a domicilio?', r: '[PENDIENTE] Cómo lo empacan para que llegue frío.' },
      { p: '¿Cómo pago?', r: '[PENDIENTE] Formas de pago.' },
    ],
  },

  pie: {
    titulo: '¿Ya se te hizo agua la boca?',
    juega: 'Agarra un vaso y lánzalo. Tócalo para pedirlo.',
    redes: { instagram: 'Instagram', tiktok: 'TikTok', rappi: 'Rappi' },
    privacidad: 'Aviso de privacidad [PENDIENTE]',
    nota: 'Fotos del video y de las secciones hechas con IA a partir de fotos reales; se cambiarán por fotos del local.',
  },

  carrito: {
    titulo: 'Tu pedido',
    vacio: 'Todavía no has agregado nada.',
    total: 'Total',
    enviar: 'Enviar pedido por WhatsApp',
    ver: (n, total) => `Ver pedido (${n}) · ${total}`,
    quitar: 'Quitar',
    cerrar: 'Cerrar',
    mensajeInicio: 'Hola MANGUSS, quiero pedir:',
    mensajeFinal: '¿Me confirman el pedido? Gracias.',
    mensajeSimple: 'Hola MANGUSS, quiero hacer un pedido.',
  },
};
