import '../config/tema.css';
import './estilos.css';
import { iniciarHero } from './hero.js';
import { iniciarCarrito } from './pedido.js';
import { iniciarMovimiento } from './movimiento.js';

history.scrollRestoration = 'manual'; // al recargar se empieza desde el inicio del video
iniciarHero();
iniciarCarrito();
iniciarMovimiento();
document.documentElement.classList.add('listo');
