"""End-to-end: placement test. Chosen « Not sure » in onboarding → Today offers the test. All correct →
every level passed, B2 suggested and applied (Week 49). All wrong → stops after the 8 A1 questions.
A1 right and A2 wrong → A1 suggested (Week 13). Placement answers never reach stats or the Mistake Notebook."""
import sys, os, pathlib
from playwright.sync_api import sync_playwright
from helpers import STATE, play
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(9):
        if pg.locator('[data-act="onbLevel"][data-v="unsure"]').count():
            pg.click('[data-act="onbLevel"][data-v="unsure"]')
            assert 'short placement test' in pg.inner_text('main')
        pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    s = pg.evaluate(STATE); assert s['prefs']['placementRequested'] and s['prefs']['startLevel'] == 'pre-a1'
    assert 'Find your starting point' in pg.inner_text('main')

    # 1. Everything right: four levels, B2 suggested, applied.
    pg.click('[data-act="startPlacement"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.placement')
    play(pg, True)
    # The items travel in the page bundle: no week file of a later level was loaded to run the test.
    assert pg.evaluate("document.querySelectorAll('script[src*=\"week-4\"]').length") == 0 or 'single' in URL, 'placement loaded week files'
    s = pg.evaluate(STATE); r = s['placements'][-1]
    assert r['level'] == 'b2' and [x['c'] for x in r['bands']] == [8, 8, 8, 8], r
    assert s['stats'] == {} and s['mistakes'] == {}, 'placement answers reached stats or mistakes'
    t = pg.inner_text('main'); assert 'Suggested start: B2 completed, so Week 49.' in t and 'not a certified level' in t, t[:800]
    pg.click('[data-act="applyPlacement"][data-l="b2"]')
    s = pg.evaluate(STATE); assert s['prefs']['startLevel'] == 'b2' and not s['prefs']['placementRequested']
    assert 'Curriculum week 49' in pg.inner_text('main') or 'week 49' in pg.inner_text('main').lower()
    assert 'Find your starting point' not in pg.inner_text('main')

    # 2. Everything wrong: stops after the 8 A1 questions; suggestion is the beginning.
    pg.goto(URL + '#preferences'); assert 'Last placement test' in pg.inner_text('main')
    pg.click('[data-act="startPlacement"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.placement')
    play(pg, False)
    s = pg.evaluate(STATE); r = s['placements'][-1]
    assert r['level'] == 'pre-a1' and len(r['bands']) == 1 and r['bands'][0]['c'] == 0, r
    assert s['mistakes'] == {}, 'placement answers reached the Mistake Notebook'
    assert 'Week 1.' in pg.inner_text('main')
    pg.click('[data-act="closePlayer"][data-to="today"]')  # keep the current start
    assert pg.evaluate(STATE)['prefs']['startLevel'] == 'b2'

    # 3. A1 right, A2 wrong: A1 suggested (Week 13); stops after A2.
    a1 = set(pg.evaluate("window.__LA.C.placement.bands[0].items.map(x => x.step.id)"))
    pg.goto(URL + '#preferences'); pg.click('[data-act="startPlacement"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.placement')
    play(pg, lambda sid: sid in a1)
    r = pg.evaluate(STATE)['placements'][-1]
    assert r['level'] == 'a1' and len(r['bands']) == 2, r
    pg.click('[data-act="applyPlacement"][data-l="a1"]')
    assert pg.evaluate(STATE)['prefs']['startLevel'] == 'a1'

    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang); body = pg.inner_text('main')
        raw = [w for w in body.split() if w.startswith(('place.', 'onb.', 'pref.'))]
        assert not raw, f'untranslated keys ({lang}): {raw[:5]}'
    assert pg.evaluate('document.documentElement.scrollWidth') <= 390
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
