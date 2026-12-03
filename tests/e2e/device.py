"""End-to-end: progress kept on the device without an account. The name step greets the learner; progress and
name survive closing and reopening the browser (persistent profile); the app asks the browser to keep its data
and says so in Preferences; after 6 completed sessions Today suggests a copy file (« Not now » snoozes it,
downloading hides it and records the date); iPhone Safari gets the Home Screen tip once; en/vi; phone width."""
import sys, os, pathlib, tempfile, time
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
STATE = "JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))"
# Deterministic storage API (file:// pages may not expose it): persisted() false, persist() grants.
STUB = "Object.defineProperty(navigator, 'storage', { value: { persisted: () => Promise.resolve(false), persist: () => { window.__persistAsked = true; return Promise.resolve(true); } } });"
errors = []

def watch(pg):
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)

with sync_playwright() as p:
    prof = tempfile.mkdtemp(prefix='la-profile-')
    ctx = p.chromium.launch_persistent_context(prof, viewport={'width': 390, 'height': 844}, accept_downloads=True, **LAUNCH)
    ctx.add_init_script(STUB)
    pg = ctx.pages[0] if ctx.pages else ctx.new_page(); watch(pg)
    pg.goto(URL)
    assert 'Free, no account needed' in pg.inner_text('main')
    for _ in range(9):
        if pg.locator('#onb-name').count():
            assert 'What should we call you?' in pg.inner_text('main') and 'Skip' in pg.inner_text('main')
            pg.fill('#onb-name', '  Lan  ')
            assert 'Skip' not in pg.locator('[data-act="onbNext"]').inner_text()
        pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    assert 'Bonjour, Lan.' in pg.inner_text('main'), pg.inner_text('main')[:300]
    s = pg.evaluate(STATE); assert s['prefs']['name'] == 'Lan' and s['backup']['lastAt'] is None
    pg.wait_for_function('window.__persistAsked === true')
    pg.goto(URL + '#preferences'); t = pg.inner_text('main')
    assert 'has agreed to keep this site’s data' in t and 'No copy downloaded yet.' in t, t[-1500:]
    assert pg.input_value('#pf-name') == 'Lan'

    # Progress (six finished sessions) survives closing the browser and opening it again.
    pg.evaluate("""() => { const A = window.__LA; ['fr-a1-w01-d01','fr-a1-w01-d02','fr-a1-w01-d03','fr-a1-w01-d04','fr-a1-w01-d05','fr-a1-w01-d06'].forEach(id => {
      const d = A.DAYS[id]; A.S.progress[id] = { done: Object.fromEntries(d.activities.map(a => [a.id, Date.now()])), started: Date.now() }; A.S.completedDays[id] = Date.now(); }); A.save(); }""")
    pg.wait_for_timeout(3000)  # Chromium writes localStorage to disk shortly after a change; a person does not close the browser that fast
    ctx.close()
    ctx = p.chromium.launch_persistent_context(prof, viewport={'width': 390, 'height': 844}, accept_downloads=True, **LAUNCH)
    ctx.add_init_script(STUB)
    pg = ctx.pages[0] if ctx.pages else ctx.new_page(); watch(pg)
    pg.goto(URL + '#today'); t = pg.inner_text('main')
    assert 'Bonjour, Lan.' in t, t[:400]
    assert pg.evaluate('window.__LA.position().week') == 2 and len(pg.evaluate(STATE)['completedDays']) == 6, 'progress lost on reopen'
    assert 'Keep a copy of your progress' in t, 'backup reminder missing after 6 sessions'
    pg.click('[data-act="backupLater"]')
    assert 'Keep a copy of your progress' not in pg.inner_text('main')
    assert pg.evaluate(STATE)['backup']['snoozedUntil'] > time.time() * 1000 + 13 * 864e5
    pg.evaluate("() => { const A = window.__LA; A.S.backup.snoozedUntil = null; A.save(); A.render(); }")
    with pg.expect_download() as d: pg.click('[data-act="exportProgress"]')
    assert d.value.suggested_filename.startswith('lingua-academy-progress-')
    s = pg.evaluate(STATE); assert s['backup']['lastAt'] and 'Keep a copy of your progress' not in pg.inner_text('main')
    pg.goto(URL + '#preferences'); assert 'Last copy downloaded:' in pg.inner_text('main')
    pg.fill('#pf-name', 'Linh'); pg.press('#pf-name', 'Tab')
    pg.goto(URL + '#today'); assert 'Bonjour, Linh.' in pg.inner_text('main')
    pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', 'vi')
    for r in ['today', 'preferences']:
        pg.goto(URL + '#' + r); raw = [w for w in pg.inner_text('main').split() if w.startswith(('backup.', 'storage.', 'pref.', 'onb.'))]
        assert not raw, raw
        assert pg.evaluate('document.documentElement.scrollWidth') <= 390, r
    ctx.close()

    # iPhone Safari (not added to the Home Screen): the tip shows once on Today, « OK » hides it.
    b = p.chromium.launch(**LAUNCH)
    ip = b.new_context(**p.devices['iPhone 13']); pg = ip.new_page(); watch(pg)
    pg.goto(URL)
    for _ in range(9): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    assert 'Add Lingua Academy to your Home Screen' in pg.inner_text('main')
    pg.click('[data-act="iosTipDone"]'); assert 'Add Lingua Academy to your Home Screen' not in pg.inner_text('main')
    pg.goto(URL + '#preferences'); assert 'Add Lingua Academy to your Home Screen' in pg.inner_text('main')  # still explained in Preferences
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
