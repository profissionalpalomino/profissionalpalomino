// Roda depois do build: grava "/" e "/apps" já com o texto no HTML (dist/index.html e dist/apps.html).
// O casca.html (sem conteúdo) atende os endereços que não existem, para o React mostrar o 404.
import fs from 'node:fs';
import { render } from '../.ssr/entry-server.js';

const VAZIO = '<div id="root"></div>';
const casca = fs.readFileSync('dist/index.html', 'utf8');
if (casca.split(VAZIO).length !== 2) throw new Error('dist/index.html sem o <div id="root"> vazio');
fs.writeFileSync('dist/casca.html', casca);

for (const [rota, arquivo] of [['/', 'index.html'], ['/apps', 'apps.html']]) {
  const corpo = render(rota);
  if (!corpo.includes('<h1')) throw new Error(`${rota} saiu sem título`);
  const html = casca
    .replace(VAZIO, () => `<div id="root">${corpo}</div>`)
    .replace('<link rel="canonical" href="https://palominotech.com.br/"', `<link rel="canonical" href="https://palominotech.com.br${rota}"`);
  fs.writeFileSync(`dist/${arquivo}`, html);
  console.log(`${arquivo}: ${Math.round(html.length / 1024)} KB`);
}
fs.rmSync('.ssr', { recursive: true, force: true });
