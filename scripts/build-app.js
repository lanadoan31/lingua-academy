// Inlines CSS, strings, content and scripts into one self-contained HTML file.
const fs = require('fs'); const path = require('path');
const r = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
let html = r('src/index.template.html');
const parts = { STYLES: 'src/styles.css', I18N: 'src/i18n.js', CONTENT: 'src/content.bundle.js', ENGINE: 'src/engine.js', APP: 'src/app.js', PLAYER: 'src/player.js', VIEWS: 'src/views.js', ACTIONS: 'src/actions.js' };
for (const [k, f] of Object.entries(parts)) html = html.replace(`/*${k}*/`, () => r(f).replace(/<\/script/gi, '<\\/script'));
const out = process.argv[2] || path.join(__dirname, '..', 'dist', 'index.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('built', out, (html.length / 1024).toFixed(0) + ' KB');
