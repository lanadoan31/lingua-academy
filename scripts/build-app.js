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
const parts = { STYLES: 'src/styles.css', I18N: 'src/i18n.js', CONTENT: 'src/content.bundle.js', ENGINE: 'src/engine.js', STAMPART: 'src/stamp-art.js', APP: 'src/app.js', PLAYER: 'src/player.js', VIEWS: 'src/views.js', ACTIONS: 'src/actions.js' };

function page(inlineWeeks) {
  let html = r('src/index.template.html');
  for (const [k, f] of Object.entries(parts)) {
    let src = r(f);
    // Self-hosted fonts (src/fonts) for the split build; the single file has no fonts/ folder and uses the fallbacks.
    if (k === 'STYLES' && !inlineWeeks) src = r('src/fonts/fonts.css') + '\n' + src;
    if (k === 'CONTENT' && inlineWeeks) src += '\n' + weekFiles.map(w => r('src/content-weeks/' + w)).join('') + '\nwindow.LINGUA_CONTENT.single = true;';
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
// Offline / installable app (split build over http(s) only; see src/pwa/sw.template.js).
const pwaFiles = ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
pwaFiles.forEach(f => fs.copyFileSync(path.join(root, 'src/pwa', f), path.join(dist, f)));
const fontFiles = fs.readdirSync(path.join(root, 'src/fonts')).filter(f => f.endsWith('.woff2')).sort();
fs.rmSync(path.join(dist, 'fonts'), { recursive: true, force: true }); fs.mkdirSync(path.join(dist, 'fonts'), { recursive: true });
fontFiles.forEach(f => fs.copyFileSync(path.join(root, 'src/fonts', f), path.join(dist, 'fonts', f)));
const precache = ['./', 'index.html'].concat(pwaFiles, fontFiles.map(f => 'fonts/' + f), weekFiles.map(w => 'content/' + w));
const hash = require('crypto').createHash('sha256');
hash.update(shell); weekFiles.forEach(w => hash.update(r('src/content-weeks/' + w))); pwaFiles.forEach(f => hash.update(fs.readFileSync(path.join(root, 'src/pwa', f)))); fontFiles.forEach(f => hash.update(fs.readFileSync(path.join(root, 'src/fonts', f))));
// (Until 2026-12-03 the first « __VERSION__ » replaced was in a comment, so every build shared one cache name.)
const swOut = path.join(dist, 'sw.js');
fs.writeFileSync(swOut, r('src/pwa/sw.template.js').replace("const VERSION = '__VERSION__';", `const VERSION = '${hash.digest('hex').slice(0, 12)}';`).replace('const PRECACHE = __PRECACHE__;', `const PRECACHE = ${JSON.stringify(precache)};`));
if (/__VERSION__|__PRECACHE__/.test(fs.readFileSync(swOut, 'utf8'))) throw new Error('sw.js: placeholder left unreplaced');
const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log(`built ${main} ${kb(shell.length)} + ${weekFiles.length} week files in content/ (${kb(weekBytes)}); single file lingua-academy-single.html ${kb(single.length)}`);
