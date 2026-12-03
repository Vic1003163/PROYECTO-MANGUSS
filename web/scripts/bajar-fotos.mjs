// Baja las fotos reales de la carta (OlaClick, 800 px) a public/productos/<id>.webp
// y el logo a public/img/logo.webp. Se corre una vez: npm run fotos
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { PRODUCTOS } from '../config/menu.js';
import { NEGOCIO } from '../config/negocio.js';

const BASE = 'https://assets.olaclick.app/companies/products/images/800/';
await mkdir('public/productos', { recursive: true });

async function bajar(url, destino) {
  if (existsSync(destino)) return 'ya estaba';
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  await writeFile(destino, Buffer.from(await r.arrayBuffer()));
  return 'ok';
}

let fallas = 0;
for (const p of PRODUCTOS) {
  try { console.log(p.id, await bajar(BASE + p.foto + '.webp', `public/productos/${p.id}.webp`)); }
  catch (e) { fallas++; console.error('FALLÓ', p.id, e.message); }
}
console.log('logo', await bajar(NEGOCIO.logoOrigen, 'public/img/logo.webp'));
if (fallas) process.exit(1);
