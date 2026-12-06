import '../config/tema.css';
import './estilos.css';
import { iniciarEscena } from './escena.js';
import { iniciarCarrito } from './pedido.js';
import { iniciarMovimiento } from './movimiento.js';

history.scrollRestoration = 'manual'; // al recargar se empieza desde arriba
iniciarEscena();
iniciarCarrito();
iniciarMovimiento();
document.documentElement.classList.add('listo');
