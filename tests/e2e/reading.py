"""End-to-end: Reading Library and module coverage. A beginner's text of the day comes from Week 1; after
reaching Week 30 it comes from Weeks 1–30; it opens in the player; the library lists every level; the practice
modules no longer mark authored levels as « Not yet available »."""
import sys, os, pathlib, re
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []

def pick_week(pg):
    t = pg.inner_text('main'); m = re.search(r'Text of the day\n+.*\n+Week (\d+)', t)
    assert m, t[:600]; return int(m.group(1))

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    pg.goto(URL + '#reading')
    assert pick_week(pg) == 1
    t = pg.inner_text('main')
    for lv in ['Pre-A1', 'A1', 'A2', 'B1', 'B2']: assert f'\n{lv}\n' in t, lv
    assert 'Reading Library' in t and 'What the course covers' in t
    pg.evaluate("""() => { const A = window.__LA; Object.values(A.DAYS).forEach(d => { if (d.week < 30) {
      A.S.progress[d.id] = { done: Object.fromEntries(d.activities.map(a => [a.id, 1])), started: 1 }; } }); A.save(); }""")
    pg.reload(); pg.goto(URL + '#reading')
    w = pick_week(pg); assert 1 <= w <= 30, w
    pg.reload(); assert pick_week(pg) == w, 'text of the day changed on reload'
    pg.locator('.card [data-act="openAct"]').first.click()
    pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps && window.__LA.P.steps.length')
    pg.evaluate('() => { const A = window.__LA; A.P = null; A.S.active = null; A.save(); }')
    for m in ['reading', 'listening', 'writing', 'speaking', 'pronunciation']:
        pg.goto(URL + '#' + m); t = pg.inner_text('main')
        assert 'Not yet available' not in t, f'#{m} still says Not yet available'
        assert pg.evaluate('document.documentElement.scrollWidth') <= 390, m
    pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', 'vi'); pg.goto(URL + '#reading')
    raw = [x for x in pg.inner_text('main').split() if x.startswith(('read.', 'status.', 'levelplan.', 'mod.'))]; assert not raw, raw
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
