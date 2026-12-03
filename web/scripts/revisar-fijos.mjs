// Busca datos escritos a mano fuera de config/ (teléfonos, colores, precios). npm run revisar-fijos
import { readFileSync, readdirSync } from 'node:fs';

const REGLAS = [
  [/57\d{10}|314\s?506/, 'teléfono'],
  [/#[0-9a-f]{3,8}\b|rgba?\(\s*\d/i, 'color'],
  [/\$\s?\d{1,3}\.\d{3}/, 'precio'],
];
const archivos = readdirSync('src').map((f) => `src/${f}`).concat('index.html');
let malos = 0;
for (const f of archivos) {
  readFileSync(f, 'utf8').split('\n').forEach((linea, i) => {
    for (const [re, que] of REGLAS) if (re.test(linea)) { malos++; console.log(`${f}:${i + 1} ${que}: ${linea.trim().slice(0, 90)}`); }
  });
}
console.log(malos ? `${malos} dato(s) fijo(s): muévelos a config/` : 'ok: nada fijo fuera de config/');
process.exit(malos ? 1 : 0);
