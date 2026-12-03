import { defineConfig } from 'vite';
import { pagina, cabeza } from './src/plantilla.js';

// La página se arma desde config/ al servir y al compilar: el HTML final llega completo.
export default defineConfig({
  plugins: [{
    name: 'manguss-plantilla',
    transformIndexHtml: (html) => html.replace('<!--cabeza-->', cabeza()).replace('<!--pagina-->', pagina()),
  }],
  server: { host: true },
});
