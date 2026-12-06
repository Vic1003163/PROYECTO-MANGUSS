// Datos del negocio. Todo lo que diga [PENDIENTE] o [CONFIRMAR] se le pregunta al cliente.
// Fuentes: OlaClick /info, Instagram @mangusspopayan y la ficha de Google (2026-12-03).

export const NEGOCIO = {
  nombre: 'MANGUSS',
  ciudad: 'Popayán',
  barrio: 'Ciudad Jardín',
  direccion: 'Cra. 7 #18AN-09, Ciudad Jardín, Popayán',
  mapa: 'https://www.google.com/maps/search/?api=1&query=2.45392063,-76.59671187',
  whatsapp: '573145069148',
  instagram: 'https://www.instagram.com/mangusspopayan',
  tiktok: 'https://www.tiktok.com/@manguss_',
  rappi: 'https://www.rappi.com.co/restaurantes/900434037-manguss',
  resenas: 'https://search.google.com/local/reviews?placeid=ChIJR4TUwsgFMI4RQL_LZgtSXCE',
  google: { nota: '4,7', opiniones: 96 },
  seguidores: '32,7 mil',
  urlPublica: 'https://manguss.pages.dev', // Cloudflare Pages; cambiar si se conecta un dominio propio
  colorNavegador: '#a1bf73', // barra del navegador en el celular (= --lima-fondo de tema.css)
  logoOrigen: 'https://assets.olaclick.app/companies/logos/8e1cbdb9-5019-487c-8053-f0a44c6f3c4e.webp',

  // [CONFIRMAR] OlaClick dice esto; Google dice que cierran a las 8:30 p. m.
  // dia: 0 domingo … 6 sábado; horas en formato 24 h
  horario: [
    { dias: [1, 2, 3, 4, 5], abre: '13:00', cierra: '19:30', texto: 'Lunes a viernes' },
    { dias: [6, 0], abre: '13:30', cierra: '20:00', texto: 'Sábado y domingo' },
  ],

  servicios: ['Autoservicio en el local', 'Domicilios'],
  coberturaDomicilio: 'Ciudad Jardín y alrededores', // [CONFIRMAR] barrios y costo
  mascotas: true, // [CONFIRMAR] lo dice una reseña de Google
  parqueo: 'En la calle, gratis', // lo dice una reseña de Google
};

// "1:00 p. m." a partir de "13:00"
export const horaBonita = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`;
};

// ¿Está abierto ahora? (hora de Colombia, UTC-5, sin horario de verano)
export function abiertoAhora(ahora = new Date()) {
  const col = new Date(ahora.getTime() + (ahora.getTimezoneOffset() - 300) * 60000);
  const min = col.getHours() * 60 + col.getMinutes();
  const t = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  return NEGOCIO.horario.some((f) => f.dias.includes(col.getDay()) && min >= t(f.abre) && min < t(f.cierra));
}
