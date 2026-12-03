// Todos los textos visibles de la web. Fuente: .docs/PAQUETE-DISENO.md (van tal cual).
// Reglas: sin rayas largas, sin palabras de agencia. [PENDIENTE] = falta el dato del cliente.

export const TEXTOS = {
  seo: {
    titulo: 'MANGUSS · Mango biche, granizados y micheladas en Popayán',
    descripcion: 'Bocas aguadas en 3, 2, 1. Mango biche con limón, sal, chamoy y Tajín, granizados, micheladas y pepinos lokos. A domicilio en Popayán o en Ciudad Jardín.',
  },

  nav: { carta: 'La carta', acido: 'Ácidómetro', local: 'El local', pedir: 'Pedir' },

  // Inicio con video (bandas en progreso de scroll 0 a 1; puntos de partida)
  hero: {
    bandas: [
      { rango: [0.0, 0.16], titulo: 'Bocas aguadas en', sub: 'Ácido, picante y hecho en Popayán.', entrada: 'carga' },
      { rango: [0.2, 0.38], numero: '3', sub: 'Mango biche.', entrada: 'cae' },
      { rango: [0.44, 0.62], numero: '2', sub: 'Limón y sal.', entrada: 'sal' },
      { rango: [0.68, 0.84], numero: '1', sub: 'Chamoy y Tajín.', entrada: 'golpe' },
      { rango: [0.88, 1.0], titulo: '¿Ya se te hizo agua la boca?', sub: 'Granizados, especiales, micheladas y pepinos lokos. A domicilio en Popayán o en nuestro local de Ciudad Jardín.', entrada: 'final' },
    ],
    pista: 'Baja para armarlo',
    cargando: 'Cargando el video',
  },

  // Inicio fijo (celular y "reducir movimiento")
  heroFijo: {
    titulo: 'Bocas aguadas en 3, 2, 1.',
    sub: 'Mango biche, granizados y micheladas con chamoy y Tajín. A domicilio en Popayán.',
  },

  botones: { pedir: 'Pedir por WhatsApp', verCarta: 'Ver la carta', comoLlegar: 'Cómo llegar', agregar: 'Agregar', verEnCarta: 'Ver en la carta' },

  somos: {
    etiqueta: 'Somos MANGUSS',
    // {mango} y {chamoy} se reemplazan por una mini foto dentro de la línea
    texto: 'Hacemos {mango} biche, granizados y bocas aguadas con {chamoy} para los que aman lo ácido, lo súper ácido y lo hiper ácido.',
    notas: ['4,7 en Google', '32,7 mil en Instagram', 'Ciudad Jardín, Popayán'],
  },

  arma: {
    titulo: 'Así se arma un Manguss',
    pasos: [
      { num: '3', nombre: 'Mango biche', frase: 'Mango biche, ácido como debe ser.', img: 'k1' },
      { num: '2', nombre: 'Limón y sal', frase: 'Limón y sal, lo justo para que pique la lengua.', img: 'k2' },
      { num: '1', nombre: 'Chamoy y Tajín', frase: 'Chamoy y Tajín. Aquí ya no hay vuelta atrás.', img: 'k3' },
    ],
    remate: '¿Quieres más? Tenemos 20 adiciones.',
  },

  acido: {
    titulo: '¿Qué tan ácido eres?',
    instruccion: 'Mantén presionado para subir el ácido.',
    boton: 'Subir el ácido',
    listo: 'Hasta el fondo. Estos son los tuyos:',
  },

  carta: { titulo: 'La carta', todo: 'Todo', contador: (n) => `${n} productos`, nuevo: 'Nuevo', importado: 'Importado 🇲🇽' },

  resena: {
    frase: 'Si eres amante de lo ácido, súper ácido o hiper ácido, este es el lugar.',
    autor: 'Reseña en Google', // [PENDIENTE] nombre del autor, con su permiso
    resumen: (n, o) => `${n} en Google · ${o} opiniones`,
  },

  local: {
    titulo: 'Ven a Ciudad Jardín',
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
