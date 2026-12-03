"""End-to-end: an update reaches visitors who already have the app saved for offline use.
1. Serve the previously published build (its service worker answered from the cache first), install it, study a bit.
2. Deploy the current build at the same address: the visitor's open page reloads by itself into the new version
   (the new worker reloads the app's open pages when it replaces an old cache), progress intact.
3. Deploy again: a normal reload now shows the newest version at once (network first), and offline still works.
The old build is taken from git: LA_OLD_REF, default 9fd5b8f (the last published build with the cache-first
worker). The test server sends GitHub Pages' cache header (max-age=600)."""
import sys, os, json, shutil, pathlib, tempfile, subprocess, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
OLD_REF = os.environ.get('LA_OLD_REF', '9fd5b8f')  # Carnet de Paris as first published, with the cache-first worker
errors = []

work = pathlib.Path(tempfile.mkdtemp(prefix='la-update-'))
old, new, newer, site = work / 'old', work / 'new', work / 'newer', work / 'site'
old.mkdir()
subprocess.run(f'git -C "{ROOT}" archive {OLD_REF} dist | tar -x -C "{old}"', shell=True, check=True)
old = old / 'dist'
shutil.copytree(ROOT / 'dist', new)
assert 'Network first' in (new / 'sw.js').read_text() and 'Network first' not in (old / 'sw.js').read_text(), 'old/new workers not as expected'
shutil.copytree(new, newer)
for d, mark in [(old, 'LA-BUILD-OLD'), (new, 'LA-BUILD-NEW'), (newer, 'LA-BUILD-NEWER')]:
    p = d / 'index.html'; p.write_text(p.read_text().replace('<head>', f'<head><!--{mark}-->', 1))
(newer / 'sw.js').write_text((newer / 'sw.js').read_text().replace("const VERSION = '", "const VERSION = 'x", 1))
# A real deploy changes the files' dates; here all copies were written in the same second, so date them apart.
import time
for d, dt in [(new, 60), (newer, 120)]:
    for f in ('index.html', 'sw.js'): os.utime(d / f, (time.time() + dt, time.time() + dt))

def deploy(d):
    if site.exists(): shutil.rmtree(site)
    shutil.copytree(d, site)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'max-age=600'); super().end_headers()  # like GitHub Pages
deploy(old)
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(site)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/'
BUILD = "(() => { const h = document.head.innerHTML; return h.includes('LA-BUILD-NEWER') ? 'newer' : h.includes('LA-BUILD-NEW') ? 'new' : h.includes('LA-BUILD-OLD') ? 'old' : '?'; })()"

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    ctx = b.new_context(viewport={'width': 390, 'height': 844})
    pg = ctx.new_page(); pg.set_default_timeout(20000)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(URL)
    for _ in range(9): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    pg.wait_for_function('window.__LA.pwa.ready', timeout=60000)
    pg.reload(); pg.wait_for_function('navigator.serviceWorker.controller !== null', timeout=30000)
    pg.evaluate("() => { const A = window.__LA; A.S.completedDays['fr-a1-w01-d01'] = Date.now(); A.save(); }")
    assert pg.evaluate(BUILD) == 'old'

    # 2. New version deployed: the old worker still answers from its cache, then the new worker takes over and
    #    reloads the page by itself.
    deploy(new)
    # The new worker may reload the page while this reload is still loading: only wait for the navigation to start.
    pg.reload(wait_until='commit')
    pg.wait_for_function(f"{BUILD} === 'new'", timeout=60000, polling=500)
    pg.wait_for_selector('main')
    s = pg.evaluate("JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))")
    assert 'fr-a1-w01-d01' in s['completedDays'] and s['prefs'], 'progress lost in the update'
    assert 'Bonjour' in pg.inner_text('main'), pg.inner_text('body')[:300]
    print('stuck visitor moved to the new version by itself')

    # 3. Next deploy: a plain reload shows it at once; offline still opens the app.
    deploy(newer)
    pg.reload(); pg.wait_for_selector('main')
    assert pg.evaluate(BUILD) == 'newer', 'network-first worker served an old page'
    pg.wait_for_function(f"{BUILD} === 'newer' && navigator.serviceWorker.controller !== null", timeout=60000)
    pg.wait_for_timeout(1500)
    ctx.set_offline(True)
    pg.reload(); pg.wait_for_selector('main')
    assert 'Bonjour' in pg.inner_text('main'), 'app did not open offline after the update'
    ctx.set_offline(False)
    b.close()
srv.shutdown(); shutil.rmtree(work, ignore_errors=True)
print('errors:', errors)
sys.exit(1 if errors else 0)
