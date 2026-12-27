// Roda depois do build: grava "/" e "/apps" já com o texto no HTML (dist/index.html e dist/apps.html).
// O casca.html (sem conteúdo) atende os endereços que não existem, para o React mostrar o 404.
import fs from 'node:fs';
import { render } from '../.ssr/entry-server.js';

const VAZIO = '<div id="root"></div>';
const casca = fs.readFileSync('dist/index.html', 'utf8');
if (casca.split(VAZIO).length !== 2) throw new Error('dist/index.html sem o <div id="root"> vazio');
fs.writeFileSync('dist/casca.html', casca);

const META_ROTAS = {
  '/': null,
  '/apps': {
    title: 'Apps — Palomino Tech',
    description: 'Conheça os aplicativos próprios da Palomino Tech em acesso antecipado, como o Site Finder e sistemas de gestão sob medida.',
    ogTitle: 'Apps — Palomino Tech',
  },
};

for (const [rota, arquivo] of [['/', 'index.html'], ['/apps', 'apps.html']]) {
  const corpo = render(rota);
  if (!corpo.includes('<h1')) throw new Error(`${rota} saiu sem título`);
  const urlCanonica = `https://palominotech.com.br${rota}`;
  let html = casca
    .replace(VAZIO, () => `<div id="root">${corpo}</div>`)
    .replace('<link rel="canonical" href="https://palominotech.com.br/"', `<link rel="canonical" href="${urlCanonica}"`)
    .replace('<meta property="og:url" content="https://palominotech.com.br/"', `<meta property="og:url" content="${urlCanonica}"`);

  const meta = META_ROTAS[rota];
  if (meta) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${meta.description}">`)
      .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${meta.ogTitle}">`)
      .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${meta.description}">`)
      .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${meta.ogTitle}">`)
      .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${meta.description}">`);
  }

  fs.writeFileSync(`dist/${arquivo}`, html);
  console.log(`${arquivo}: ${Math.round(html.length / 1024)} KB`);
}
fs.rmSync('.ssr', { recursive: true, force: true });
