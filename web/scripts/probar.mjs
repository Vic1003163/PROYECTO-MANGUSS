// Pruebas pequeñas de la lógica con dinero y horario: npm test
import assert from 'node:assert/strict';
import { resumen } from '../src/pedido.js';
import { abiertoAhora } from '../config/negocio.js';
import { precio } from '../src/plantilla.js';

assert.equal(precio(13000), '$ 13.000');

const r = resumen([{ id: 'maracumanguss', cant: 2 }, { id: 'tajin', cant: 1 }, { id: 'no-existe', cant: 3 }, { id: 'agua', cant: 0 }]);
assert.equal(r.total, 27000, 'total: 2 × 13.000 + 1.000');
assert.equal(r.unidades, 3, 'ignora productos borrados y cantidades en 0');
assert.match(r.texto, /2 × Maracumanguss \(\$ 26\.000\)/);
assert.match(r.texto, /Total: \$ 27\.000/);
assert.ok(r.enlace.startsWith('https://wa.me/573145069148?text='));
assert.equal(resumen([]).total, 0);

// Hora de Colombia (UTC-5). Lunes 2026-12-07.
assert.equal(abiertoAhora(new Date('2026-12-07T18:30:00Z')), true, 'lunes 1:30 p. m.');
assert.equal(abiertoAhora(new Date('2026-12-07T17:59:00Z')), false, 'lunes 12:59 p. m.');
assert.equal(abiertoAhora(new Date('2026-12-08T00:31:00Z')), false, 'lunes 7:31 p. m.');
assert.equal(abiertoAhora(new Date('2026-12-06T00:59:00Z')), true, 'sábado 7:59 p. m.');

console.log('ok: carrito, precios y horario');
