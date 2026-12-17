// GitHub Pages y otros hostings estáticos sirven 404.html en rutas profundas.
import { copyFileSync } from 'node:fs';
const dir = 'dist/genesis-portfolio/browser/';
copyFileSync(dir + 'index.html', dir + '404.html');
