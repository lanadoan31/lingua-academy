"""End-to-end: DELF practice mock exams. Locked before Week 51; taken with the answer key, listening and
reading score 25/25; writing and speaking need a complete self-score (an incomplete one is refused);
the total, the DELF rule and the history then show on the DELF page, in English and Vietnamese."""
import sys, os, pathlib
from playwright.sync_api import sync_playwright
from helpers import STATE, play
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []


def self_score(pg, skill, value, skip_last=False):
    sels = pg.locator(f'select[data-mock-crit][data-skill="{skill}"]')
    for i in range(sels.count() - (1 if skip_last else 0)): sels.nth(i).select_option(value)
    pg.click(f'[data-act="saveMockSelf"][data-skill="{skill}"]')


with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')

    pg.goto(URL + '#delf'); t = pg.inner_text('main')
    assert 'Mock exam 1 (Week 51 tasks)' in t and 'Opens when you reach Week 51.' in t and 'not DELF scores' in t, t[:1500]
    assert not pg.locator('[data-act="takeMock"]').count()

    # Complete every day before Week 51 (as if studied): Mock 1 opens, Mock 2 stays locked.
    pg.evaluate("""() => { const A = window.__LA; Object.values(A.DAYS).forEach(d => { if (d.week < 51) {
      A.S.progress[d.id] = { done: Object.fromEntries(d.activities.map(a => [a.id, Date.now()])), started: Date.now() }; A.S.completedDays[d.id] = Date.now(); } }); A.save(); }""")
    pg.reload(); pg.goto(URL + '#delf')
    assert pg.locator('[data-act="takeMock"][data-m="mock1"]').count() == 1
    assert pg.locator('[data-act="takeMock"][data-m="mock2"]').count() == 0 and 'Opens when you reach Week 52.' in pg.inner_text('main')

    pg.click('[data-act="takeMock"][data-m="mock1"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.mock')
    play(pg, True)
    r = pg.evaluate(STATE)['mocks'][0]
    assert r['mock'] == 'mock1' and r['listening']['score'] == 25 and r['reading']['score'] == 25 and r['writing'] is None, r
    t = pg.inner_text('main'); assert 'Waiting for your self-score' in t and 'Practice estimate, not a DELF score.' in t, t[:800]

    self_score(pg, 'writing', '4', skip_last=True)  # one criterion left empty: refused
    assert 'Give a mark from 0 to 5 for every criterion.' in pg.inner_text('main')
    assert pg.evaluate(STATE)['mocks'][0]['writing'] is None
    self_score(pg, 'writing', '4')
    self_score(pg, 'speaking', '3.5')
    r = pg.evaluate(STATE)['mocks'][0]
    assert r['writing']['score'] == 20 and r['speaking']['score'] == 17.5 and r['speaking']['self'], r
    assert 'Above the DELF rule' in pg.inner_text('main')
    pg.click('[data-act="closePlayer"][data-to="delf"]')
    t = pg.inner_text('main'); assert 'Mock results' in t and '87.5' in t, t[-1500:]
    tot = pg.evaluate("window.__LA.E.mockTotals(window.__LA.S.mocks[0])")
    assert tot['total'] == 87.5 and tot['ruleMet'] and tot['target'], tot

    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang)
        pg.goto(URL + '#delf'); body = pg.inner_text('main')
        raw = [w for w in body.split() if w.startswith(('mock.', 'delf.', 'comp.', 'assess.'))]
        assert not raw, f'untranslated keys on delf ({lang}): {raw[:5]}'
    assert '87,5' in body or '87.5' in body
    for r in ['today', 'journey', 'progress', 'assess', 'delf', 'mistakes', 'preferences']:  # no sideways scrolling on a phone
        pg.goto(URL + '#' + r); w = pg.evaluate('document.documentElement.scrollWidth')
        assert w <= 390, f'#{r} is {w}px wide on a 390px screen'
    pg.screenshot(path='/tmp/mock.png', full_page=True)
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
