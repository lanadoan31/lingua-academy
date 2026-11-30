// Builds the app. Two outputs from the same sources:
//  - dist/index.html + dist/content/week-NN.js: the shell carries the course outline; each week's lessons load on demand.
//  - dist/lingua-academy-single.html: one self-contained file with every week inlined.
// Both run from disk (file://) or any static host.
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const r = f => fs.readFileSync(path.join(root, f), 'utf8');
const esc = s => s.replace(/<\/script/gi, '<\\/script');
const weekDir = path.join(root, 'src/content-weeks');
const weekFiles = fs.existsSync(weekDir) ? fs.readdirSync(weekDir).filter(f => /^week-\d{2}\.js$/.test(f)).sort() : [];
const parts = { STYLES: 'src/styles.css', I18N: 'src/i18n.js', CONTENT: 'src/content.bundle.js', ENGINE: 'src/engine.js', APP: 'src/app.js', PLAYER: 'src/player.js', VIEWS: 'src/views.js', ACTIONS: 'src/actions.js' };

function page(inlineWeeks) {
  let html = r('src/index.template.html');
  for (const [k, f] of Object.entries(parts)) {
    let src = r(f);
    if (k === 'CONTENT' && inlineWeeks) src += '\n' + weekFiles.map(w => r('src/content-weeks/' + w)).join('');
    html = html.replace(`/*${k}*/`, () => esc(src));
  }
  return html;
}

const dist = process.argv[2] ? path.dirname(process.argv[2]) : path.join(root, 'dist');
const main = process.argv[2] || path.join(dist, 'index.html');
fs.mkdirSync(dist, { recursive: true });
const outDir = path.join(dist, 'content');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
let weekBytes = 0;
for (const w of weekFiles) { const s = r('src/content-weeks/' + w); weekBytes += s.length; fs.writeFileSync(path.join(outDir, w), s); }
const shell = page(false), single = page(true);
fs.writeFileSync(main, shell);
fs.writeFileSync(path.join(dist, 'lingua-academy-single.html'), single);
const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log(`built ${main} ${kb(shell.length)} + ${weekFiles.length} week files in content/ (${kb(weekBytes)}); single file lingua-academy-single.html ${kb(single.length)}`);
