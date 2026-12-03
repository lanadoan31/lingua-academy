"""End-to-end: offline app. Serves dist/ over HTTP, checks the manifest and the service worker, then goes
offline: the app still loads and a Week 30 lesson (never opened online) still starts. From file:// nothing is
registered and no manifest link is added."""
import sys, os, json, pathlib, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
DIST = pathlib.Path(__file__).resolve().parents[2] / 'dist'
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(DIST)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/'

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    ctx = b.new_context(viewport={'width': 390, 'height': 844})
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    assert pg.evaluate("document.querySelector('link[rel=manifest]').getAttribute('href')") == 'manifest.webmanifest'
    man = pg.evaluate("fetch('manifest.webmanifest').then(r => r.json())")
    assert man['start_url'] == './' and man['display'] == 'standalone' and any(i['sizes'] == '512x512' for i in man['icons'])
    pg.wait_for_function("navigator.serviceWorker.ready.then(() => true)", timeout=60000)
    pg.wait_for_function("window.__LA.pwa.ready", timeout=60000)
    n = pg.evaluate("caches.keys().then(ks => caches.open(ks.find(k => k.startsWith('lingua-fr-') && k !== 'lingua-fr-fonts'))).then(c => c.keys()).then(r => r.length)")
    assert n >= 52 + 6 + 33, f'only {n} files precached (52 weeks, shell and icons, 33 font files expected)'
    pg.goto(URL + '#preferences'); assert 'The whole course is saved on this device' in pg.inner_text('main')

    ctx.set_offline(True)
    pg.reload(); pg.wait_for_selector('main')
    assert 'Bonjour.' in pg.inner_text('main') or 'Preferences' in pg.inner_text('main'), pg.inner_text('body')[:300]
    # The self-hosted fonts come from the cache: Vietnamese and French text still render in Be Vietnam Pro / Noto Serif.
    ok = pg.evaluate("""Promise.all(['600 16px \"Be Vietnam Pro\"', '400 16px \"Be Vietnam Pro\"', '600 24px \"Noto Serif\"', 'italic 400 16px \"Noto Serif\"']
      .map(f => document.fonts.load(f, 'Ặ ự « ç »').then(r => r.length > 0)))""")
    assert all(ok), f'fonts not available offline: {ok}'
    pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-b1-w30-d01'))")
    pg.wait_for_function("window.__LA.P && window.__LA.P.steps && window.__LA.P.steps.length > 0", timeout=20000)
    assert pg.evaluate("window.__LA.LOADED.has(30)"), 'Week 30 did not load offline'
    ctx.set_offline(False)

    # From disk: no manifest link, no service worker.
    pg2 = b.new_page(); pg2.on('pageerror', lambda e: errors.append(str(e)))
    pg2.goto((DIST / 'index.html').as_uri())
    assert pg2.evaluate("!document.querySelector('link[rel=manifest]') && !window.__LA.pwa.supported")
    pg3 = b.new_page(); pg3.goto(URL + 'lingua-academy-single.html')
    assert pg3.evaluate("!document.querySelector('link[rel=manifest]') && !window.__LA.pwa.supported"), 'single-file build registered the worker'
    b.close()
srv.shutdown()
print('errors:', errors)
sys.exit(1 if errors else 0)
