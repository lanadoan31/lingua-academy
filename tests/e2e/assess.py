"""End-to-end: scored assessments. The Week 4 test is locked until days 1–5 are complete; taken with the
answer key it reaches the target; taken again with wrong first answers it does not, and the misses go to
the Mistake Notebook. Also checks the Today and Progress cards and that no raw i18n keys show."""
import sys, os, pathlib
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []
from helpers import CUR, STATE, play


with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(9): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')

    pg.goto(URL + '#assess'); t = pg.inner_text('main')
    assert 'Week 4' in t and 'Week 48' in t and 'not official pass marks' in t, t[:800]
    assert not pg.locator('[data-act="takeAssess"]').count(), 'a test is open before its week is studied'
    assert 'Opens when days 1–5 of Week 4 are complete.' in t
    pg.goto(URL + '#today'); assert 'Week 4' in pg.inner_text('main')

    # Mark Week 4 days 1–5 complete (as if studied), then the Week 4 test opens.
    pg.evaluate("""() => { const A = window.__LA; for (let d = 1; d <= 5; d++) A.S.completedDays['fr-a1-w04-d0' + d] = Date.now(); A.save(); }""")
    pg.goto(URL + '#assess'); pg.reload()
    btn = pg.locator('[data-act="takeAssess"][data-w="4"]'); assert btn.count() == 1
    btn.click(); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps && window.__LA.P.assess')
    play(pg, True)
    t = pg.inner_text('main'); s = pg.evaluate(STATE)
    assert len(s['assessments']) == 1, s['assessments']
    r = s['assessments'][0]
    assert r['week'] == 4 and r['dayId'] == 'fr-a1-w04-d06' and r['passed'] and r['pct'] == 1 and r['coverage'] == 1, r
    assert 'Target reached' in t and 'not an official result' in t, t[:600]
    assert 'fr-a1-w04-d06' in s['completedDays'], 'the test day was not completed'
    pg.click('[data-act="closePlayer"][data-to="assess"]')
    assert 'Take again' in pg.inner_text('main')

    # Second attempt with wrong first answers: not at target, misses go to the notebook.
    open_before = pg.evaluate("window.__LA.openMistakes().length")
    pg.click('[data-act="takeAssess"][data-w="4"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.assess')
    play(pg, False)
    s = pg.evaluate(STATE); r2 = s['assessments'][-1]
    assert len(s['assessments']) == 2 and not r2['passed'] and r2['pct'] < 0.75 and r2['weak'], r2
    assert 'Not yet' in pg.inner_text('main')
    assert pg.evaluate("window.__LA.openMistakes().length") > open_before, 'misses did not reach the Mistake Notebook'
    # Build a review week from the failed attempt, then do its first session with the answer key.
    pg.click(f'[data-act="buildExt"][data-r="{r2["id"]}"]')
    pg.wait_for_function("() => location.hash === '#journey' && window.__LA.S.extensions.length === 1")
    x = pg.evaluate(STATE)['extensions'][0]
    assert x['week'] == 4 and x['from'] == r2['id'] and 1 <= len(x['sessions']) <= 6 and all(3 <= len(s['ids']) <= 12 for s in x['sessions']), x
    assert all(int(i[1:3]) in (1, 2, 3, 4) for s in x['sessions'] for i in s['ids']), 'items outside Weeks 1-4'
    t = pg.inner_text('main'); assert 'Review week after the Week 4 test' in t and '0 of' in t, t[-800:]
    open_before = pg.evaluate("window.__LA.openMistakes().length")
    pg.click(f'[data-act="startExt"][data-x="{x["id"]}"][data-n="0"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    play(pg, True)
    pg.click('[data-act="closePlayer"][data-to="today"]')
    s = pg.evaluate(STATE); assert s['extensions'][0]['sessions'][0]['done'], 'session not marked done'
    assert s['completedDays'].keys() >= {'fr-a1-w04-d06'} and pg.evaluate("window.__LA.openMistakes().length") < open_before, 'redone mistakes were not resolved'
    pg.goto(URL + '#journey'); assert '1 of' in pg.inner_text('main')
    pg.goto(URL + '#assess'); assert 'Open your review week in the Journey' in pg.inner_text('main')
    summary = pg.evaluate("window.__LA.E.assessmentSummary(window.__LA.S.assessments)[4]")
    assert summary['tries'] == 2 and summary['passed'] and summary['best']['pct'] == 1, summary

    pg.goto(URL + '#progress'); assert '2 test attempt(s); 1 test(s) at target.' in pg.inner_text('main')
    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang)
        for r in ['assess', 'today', 'progress', 'journey']:
            pg.goto(URL + '#' + r); body = pg.inner_text('main')
            raw = [w for w in body.split() if w.startswith(('assess.', 'prog.', 'topic.', 'comp.', 'tag.', 'ext.', 'journey.'))]
            assert not raw, f'untranslated keys on {r} ({lang}): {raw[:5]}'
    pg.screenshot(path='/tmp/assess.png', full_page=True)
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
