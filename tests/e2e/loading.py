"""End-to-end: per-week content loading.
Checks that the split build loads only the weeks it needs, loads others on demand, preloads the weeks that
saved mistakes come from, shows a clear message (not a crash) when a week file is missing, and that the
single-file build has every week without loading anything."""
import sys, os, shutil, tempfile, pathlib
from playwright.sync_api import sync_playwright
DIST = pathlib.Path(__file__).resolve().parents[2] / 'dist'
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []
loaded = lambda pg: sorted(pg.evaluate('[...window.__LA.LOADED]'))

def onboard(pg):
    for _ in range(9): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    pg.wait_for_function('() => window.__LA.LOADED.has(1)')

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 1280, 'height': 860})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    url = (DIST / 'index.html').as_uri()
    pg.goto(url)
    assert loaded(pg) == [], loaded(pg)  # nothing needed before onboarding
    onboard(pg)
    assert loaded(pg) == [1], loaded(pg)

    # Open a Week 3 day from the roadmap: its file loads, then the player starts.
    day = 'fr-a1-w03-d06'
    pg.goto(url + '#journey'); pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
    pg.click(f'[data-act="openDay"][data-id="{day}"]')
    pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    assert 3 in loaded(pg) and 2 not in loaded(pg), loaded(pg)
    # Answer the first exercise wrongly so a Week 3 mistake is saved.
    for _ in range(10):
        if pg.locator('[data-act="mcq"]').count():
            right = pg.evaluate('() => { const A = window.__LA, d = A.P.steps[A.P.si]; return A.STEP[d.id].step.ex.answer; }')
            pg.click(f'[data-act="mcq"][data-i="{0 if right else 1}"]'); break
        pg.click('[data-act="nextStep"]')
    pg.click('[data-act="exitPlayer"]')
    assert pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('lingua-academy-fr-v1')).mistakes)"), 'no mistake saved'

    # Reload: the week of the saved mistake is preloaded, and the notebook shows the question.
    # The unfinished lesson is cleared first, so only the mistake can explain Week 3 being loaded.
    pg.evaluate("() => { const k = 'lingua-academy-fr-v1', st = JSON.parse(localStorage.getItem(k)); st.active = null; localStorage.setItem(k, JSON.stringify(st)); }")
    pg.goto(url + '#mistakes'); pg.reload(); pg.wait_for_selector('main')
    assert loaded(pg) == [1, 3], loaded(pg)
    assert 'Your answer' in pg.inner_text('main')

    # A missing week file gives a clear message and no page error.
    tmp = pathlib.Path(tempfile.mkdtemp())
    shutil.copytree(DIST, tmp / 'dist'); (tmp / 'dist/content/week-04.js').unlink()
    pg2 = b.new_page(viewport={'width': 390, 'height': 844}); pg2.on('pageerror', lambda e: errors.append(str(e)))
    u2 = (tmp / 'dist/index.html').as_uri()
    pg2.goto(u2); onboard(pg2)
    pg2.goto(u2 + '#journey'); pg2.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
    pg2.click('[data-act="openDay"][data-id="fr-a1-w04-d01"]')
    pg2.wait_for_selector('[role="alert"]')
    assert 'could not be loaded' in pg2.inner_text('main')
    assert not pg2.evaluate('!!window.__LA.P'), 'player should not start without its content'
    pg2.click('[data-act="dismissLoadError"]'); assert not pg2.locator('[role="alert"]').count()
    shutil.rmtree(tmp)

    # Single-file build: every week is present at startup, no week files requested.
    pg3 = b.new_page(); pg3.on('pageerror', lambda e: errors.append(str(e)))
    reqs = []; pg3.on('request', lambda r: reqs.append(r.url) if '/content/week-' in r.url else None)
    pg3.goto((DIST / 'lingua-academy-single.html').as_uri())
    assert loaded(pg3) == pg3.evaluate('[...window.__LA.WEEKS].sort((a, b) => a - b)'), loaded(pg3)
    assert not reqs, reqs
    b.close()
print('errors:', errors)
print('loading tests passed' if not errors else 'loading tests FAILED')
sys.exit(1 if errors else 0)
