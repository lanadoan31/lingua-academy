"""End-to-end: motivation without pressure (owner decision, 2026-12-04).
- A fresh learner: weekly goal 0 of N, the lesson step not done, no celebration, no stamps.
- Playing Week 1 Day 1 with its answer key: « Premier pas » and « Première séance » on the finish screen, recorded once;
  the weekly ring shows 1 study day; the daily lesson step is ticked; reloading shows no stamp again.
- An existing learner (an old save with 20 complete sessions and no rewards): stamps recorded quietly, one banner only,
  dismissable for good. Preferences: the weekly goal changes the ring. #carnet in both languages, no raw keys,
  no sideways scrolling at 320/390/1280 px, no running animation with reduced motion."""
import sys, os, json, pathlib
from playwright.sync_api import sync_playwright
from helpers import STATE, play
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []

def onboard(pg):
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]'); pg.wait_for_selector('.goal')

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
    pg.on('pageerror', lambda e: errors.append(str(e)))
    onboard(pg)
    s = pg.evaluate(STATE)
    assert s['rewards']['baseline'] and s['rewards']['stamps'] == {} and s['rewards']['queue'] == [], s['rewards']
    goal = len(s['prefs']['days'])
    assert f'0 of {goal} study days' in pg.inner_text('.goal'), pg.inner_text('.goal')
    assert not pg.locator('.celebrate').count() and pg.locator('.quests li').count() == 3
    assert 'done' not in pg.locator('.quests li').first.get_attribute('class')

    # Today's plan: every task is its own button, in any order (2026-12-09).
    rows = pg.locator('.plan [data-act="runTask"]'); assert rows.count() >= 3, rows.count()
    third = pg.evaluate("window.__LA.getPlan().tasks.filter(x => x.kind !== 'unavailable')[2]")
    rows.nth(2).click(); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    q = pg.evaluate('window.__LA.P.queue')
    assert len(q) == 1 and q[0]['actId'] == third['actId'] and q[0]['taskKey'] == third['key'], (q, third)
    # « Back » on the very first step leaves the lesson, saved (2026-12-10).
    assert not pg.locator('[data-act="prevStep"]').is_disabled(), 'Back is disabled on the first step'
    pg.click('[data-act="prevStep"]'); pg.wait_for_selector('.goal')
    assert pg.evaluate('window.__LA.S.active !== null') and pg.locator('[data-act="resume"]').count() == 1, 'not saved / no Resume'
    # From the first step of the 2nd activity, « Back » goes to the last step of the 1st.
    pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w01-d01'))"); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    pg.evaluate("() => { const A = window.__LA; A.P.qi = 1; A.P.si = 0; A.P.steps = A.buildSteps(A.P.queue[1]); A.render(); }")
    n0 = pg.evaluate('window.__LA.buildSteps(window.__LA.P.queue[0]).length')
    pg.click('[data-act="prevStep"]')
    assert pg.evaluate('[window.__LA.P.qi, window.__LA.P.si]') == [0, n0 - 1], pg.evaluate('[window.__LA.P.qi, window.__LA.P.si]')
    pg.click('[data-act="exitPlayer"]'); pg.wait_for_selector('.goal')
    pg.click('[data-act="startPlan"]'); pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    play(pg, True)
    fin = pg.inner_text('main')
    assert 'Nouveau tampon' in fin and 'Premier pas' in fin and 'Première séance' in fin, fin[:600]
    assert pg.evaluate("document.getAnimations().length") == 0, 'animation running with reduced motion'
    st = pg.evaluate(STATE)['rewards']['stamps']
    assert {'first-step', 'first-session'} <= set(st), st
    pg.click('[data-act="closePlayer"][data-to="today"]')
    assert f'1 of {goal} study days' in pg.inner_text('.goal'), pg.inner_text('.goal')
    assert 'done' in pg.locator('.quests li').first.get_attribute('class'), 'lesson step not ticked'
    pg.reload(); pg.wait_for_selector('.goal')
    assert pg.evaluate(STATE)['rewards']['stamps'] == st, 'stamps changed on reload'

    # Weekly goal in Preferences: 1 day a week is met by today's study.
    pg.goto(URL + '#preferences'); pg.select_option('#pf-weekGoal', '1')
    assert pg.evaluate(STATE)['prefs']['weekGoal'] == 1
    pg.goto(URL + '#today'); assert 'Weekly goal reached' in pg.inner_text('.goal')
    q = [x['kind'] for x in pg.evaluate(STATE)['rewards']['queue']]
    assert 'goal' in q and pg.locator('.celebrate').count() == 1, q  # one banner at a time, oldest first
    while pg.locator('[data-act="dismissCel"]').count(): pg.click('[data-act="dismissCel"]')
    pg.reload(); pg.wait_for_selector('.goal'); assert not pg.locator('.celebrate').count(), 'a dismissed celebration came back'

    for lang in ['vi', 'en']:
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', lang)
        for r in ['carnet', 'today', 'progress']:
            pg.goto(URL + '#' + r); body = pg.inner_text('main')
            raw = [w for w in body.split() if w.startswith(('stamp.', 'carnet.', 'goal.', 'quest.', 'cel.', 'cal.'))]
            assert not raw, f'untranslated keys on {r} ({lang}): {raw[:5]}'
    pg.goto(URL + '#carnet'); t = pg.inner_text('main')
    assert '2 of 28' in t.replace('\n', ' ') or 'of 28 stamps' in t, t[:400]
    assert pg.locator('.stamp:not(.locked)').count() >= 2 and 'not measure your level' in t
    for w in [320, 390, 1280]:
        pg.set_viewport_size({'width': w, 'height': 900})
        for r in ['today', 'carnet', 'progress']:
            pg.goto(URL + '#' + r); sw = pg.evaluate('document.documentElement.scrollWidth')
            assert sw <= w, f'#{r} is {sw}px wide at {w}px'
    pg.close()

    # Existing learner: 20 complete sessions saved before this feature (no rewards field).
    pg = b.new_page(viewport={'width': 390, 'height': 844}); pg.on('pageerror', lambda e: errors.append(str(e)))
    onboard(pg)
    pg.evaluate("""() => { const A = window.__LA; const s = JSON.parse(localStorage.getItem('lingua-academy-fr-v1')); delete s.rewards;
      const days = Object.values(A.DAYS).filter(d => d.week <= 4).slice(0, 20); const t = Date.now() - 40 * 864e5;
      days.forEach((d, i) => { s.progress[d.id] = { done: Object.fromEntries(d.activities.map(a => [a.id, t + i * 864e5])), started: t }; s.completedDays[d.id] = t + i * 864e5; });
      localStorage.setItem('lingua-academy-fr-v1', JSON.stringify(s)); }""")
    pg.reload(); pg.wait_for_selector('.goal')
    r = pg.evaluate(STATE)['rewards']
    assert r['baseline'] and {'first-step', 'first-session', 'sessions-10', 'week-1', 'days-7'} <= set(r['stamps']), r
    assert [x['kind'] for x in r['queue']] == ['baseline'], r['queue']
    assert pg.locator('.celebrate').count() == 1 and 'already have' in pg.inner_text('.celebrate')
    pg.click('[data-act="dismissCel"]'); pg.reload(); pg.wait_for_selector('.goal')
    assert not pg.locator('.celebrate').count()
    assert len(pg.evaluate(STATE)['rewards']['queue']) == 0
    pg.screenshot(path='/tmp/rewards.png', full_page=True)

    # « Le Carnet de France » (2026-12-04): a learner from before the cultural collection.
    pg = b.new_page(viewport={'width': 390, 'height': 844}); pg.on('pageerror', lambda e: errors.append(str(e)))
    onboard(pg)
    T0 = 1790000000000
    pg.evaluate("""(t0) => { const A = window.__LA; const s = JSON.parse(localStorage.getItem('lingua-academy-fr-v1'));
      s.rewards = { stamps: { 'first-step': t0 }, seen: {}, queue: [], baseline: true };
      const d = A.DAYS['fr-a1-w09-d01']; s.progress[d.id] = { done: Object.fromEntries(d.activities.map(a => [a.id, t0])), started: t0 }; s.completedDays[d.id] = t0;
      localStorage.setItem('lingua-academy-fr-v1', JSON.stringify(s)); }""", T0)
    pg.reload(); pg.wait_for_selector('.goal')
    r = pg.evaluate(STATE)['rewards']
    assert r['stamps']['first-step'] == T0, 'an earned achievement date changed'
    assert list(r['culture']) == ['c-metropolitain'] and r['cultureBaseline'], r
    assert [x['kind'] for x in r['queue']] == ['cultureBaseline'], r['queue']
    first = r['culture']['c-metropolitain']
    pg.evaluate("window.__LA.checkRewards(); window.__LA.save()"); pg.reload(); pg.wait_for_selector('.goal')
    r = pg.evaluate(STATE)['rewards']
    assert r['culture'] == {'c-metropolitain': first}, 'cultural stamp duplicated or re-dated'
    pg.goto(URL + '#carnet'); pg.wait_for_selector('.seg')
    ok = pg.evaluate("""() => { const ids = [...document.querySelectorAll('svg.stamp-art path[id]')].map(e => e.id);
      const refs = [...document.querySelectorAll('svg.stamp-art textPath')].map(t => t.getAttribute('href').slice(1));
      return ids.length > 20 && new Set(ids).size === ids.length && refs.length === ids.length && refs.every(h => document.getElementById(h)); }""")
    assert ok, 'stamp textPath ids are not unique or do not resolve'
    labels = pg.evaluate("""() => ['A1', 'A2', 'B1', 'B2', 'DELF', 'C2', '<b>'].map(l => { const d = document.createElement('div'); d.innerHTML = window.__LA.stampFrame('course', { label: l }); return d.querySelector('svg text').textContent; })""")
    assert labels == ['A1', 'A2', 'B1', 'B2', 'DELF', '', ''], labels
    pg.click('[data-act="carnetTab"][data-t="culture"]')
    n_enabled = pg.evaluate("window.__LA.C.stamps.list.length")
    t = pg.inner_text('main')
    assert pg.locator('.stamps .stamp').count() == n_enabled and 'Le Macaron' not in t and f'1 of {n_enabled} cultural stamps' in t, t[:500]
    assert pg.locator('.stamp.locked').count() == n_enabled - 1 and 'Earned by finishing' in t
    pg.locator('details.stamp-note summary').first.click()
    note = pg.inner_text('details.stamp-note[open]')
    assert 'Hector Guimard' in note and 'AI-written' in note, note
    pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', 'vi'); pg.goto(URL + '#carnet')
    pg.click('[data-act="carnetTab"][data-t="culture"]'); pg.locator('details.stamp-note summary').first.click()
    assert 'Tàu điện ngầm Paris khai trương' in pg.inner_text('details.stamp-note[open]')
    for w in [320, 1280]:
        pg.set_viewport_size({'width': w, 'height': 900}); sw = pg.evaluate('document.documentElement.scrollWidth')
        assert sw <= w, f'#carnet culture is {sw}px wide at {w}px'
    pg.close()
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
