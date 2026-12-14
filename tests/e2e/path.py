"""End-to-end: « Your path to B2 » (owner request, 2026-12-14).
- A fresh learner: Today shows the path card working towards A1, 0 of 72 sessions, an estimate at the planned pace
  (said so), and a link to Progress; Progress shows four stages, the honesty note, no raw keys.
- A learner mid-A2 with recent history (all of A1 + the Week 12 milestone passed, sessions in the last 3 weeks):
  A1 done, A2 now, an estimate at the learner's own pace; figures match the engine; the milestone row shows « At target ».
- A learner who started at A2 level: the A1 stage is « Skipped » and not counted.
- Both languages, no sideways scrolling at 320/390/1280 px, no page errors."""
import sys, os, json, pathlib, re
from playwright.sync_api import sync_playwright
from helpers import STATE
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []
RAW = re.compile(r'\bpath\.[a-zA-Z]')

def onboard(pg):
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]'); pg.wait_for_selector('.path-card')

def go(pg, route, sel):
    pg.evaluate(f"location.hash = '#{route}'"); pg.wait_for_selector(sel)

def no_scroll(pg, where):
    w = pg.evaluate('[document.documentElement.scrollWidth, document.documentElement.clientWidth]')
    assert w[0] <= w[1] + 1, f'sideways scrolling on {where}: {w}'

SEED_MID_A2 = """() => { const A = window.__LA, S = A.S, D = 864e5, now = Date.now();
  const ids = Object.values(A.DAYS).sort((a, b) => a.week - b.week || a.day - b.day);
  ids.filter(d => d.week <= 12).forEach((d, i) => { S.completedDays[d.id] = now - (120 - i) * D; });
  ids.filter(d => d.week >= 13 && d.week <= 14).forEach((d, i) => { S.completedDays[d.id] = now - (21 - i * 1.5) * D; });
  S.assessments.push({ week: 12, at: now - 30 * D, pct: 0.86, passed: true, complete: true, c: 30, a: 35, skills: {}, weak: [] });
  A.save(); }"""

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844})
    pg.on('pageerror', lambda e: errors.append(str(e)))

    # 1. Fresh learner.
    onboard(pg)
    card = pg.inner_text('.path-card')
    assert 'Your path to B2' in card and 'Working towards the end of A1' in card, card
    assert 'Sessions: 0 of 72' in card and 'planned' in card and 'See your full path' in card, card
    assert pg.locator('.path-strip li[aria-current="step"]').first.inner_text().strip().startswith('A1')
    go(pg, 'progress', '.path-stage')
    assert pg.locator('.path-stage').count() == 4, pg.locator('.path-stage').count()
    main = pg.inner_text('main')
    assert 'estimates, not promises' in main and 'only an official exam such as the DELF' in main, main[:800]
    assert not RAW.search(main), RAW.search(main)

    # 2. Mid-A2 with recent history.
    pg.evaluate(SEED_MID_A2); pg.reload(); go(pg, 'today', '.path-card')
    r = pg.evaluate('window.__LA.levelPathNow()')
    a1, a2 = r['stages'][0], r['stages'][1]
    assert a1['complete'] and r['current']['level'] == 'a2' and r['pace']['basis'] == 'recent', (a1['complete'], r['current']['level'], r['pace'])
    card = pg.inner_text('.path-card')
    assert 'Working towards the end of A2' in card and f"Sessions: {a2['sessions']['done']} of {a2['sessions']['total']}" in card, card
    assert 'Estimated at your pace' in card and 'End of the course (B2)' in card, card
    assert f"{a2['sessions']['total'] - a2['sessions']['done']} sessions" in card, card
    assert 'done' in pg.locator('.path-strip li').nth(0).get_attribute('class')
    pg.click('.path-card a[href="#progress"]'); pg.wait_for_selector('.path-stage')
    first = pg.inner_text('.path-stage >> nth=0')
    assert 'Done' in first and 'At target' in first, first
    assert 'Now' in pg.inner_text('.path-stage.now'), pg.inner_text('.path-stage.now')
    for w in (320, 390, 1280):
        pg.set_viewport_size({'width': w, 'height': 900})
        for route, sel in (('today', '.path-card'), ('progress', '.path-stage')):
            go(pg, route, sel); no_scroll(pg, f'#{route} at {w}px')

    # 3. Vietnamese.
    pg.evaluate("() => { const S = window.__LA.S; S.prefs.ui = 'vi'; S.prefs.expl = 'vi'; window.__LA.save(); }")
    pg.reload(); go(pg, 'today', '.path-card')
    card = pg.inner_text('.path-card')
    assert 'Lộ trình đến B2 của bạn' in card and 'Đang hướng tới hoàn thành A2' in card and 'Ước tính theo nhịp học' in card, card
    go(pg, 'progress', '.path-stage')
    main = pg.inner_text('main')
    assert 'Đã xong' in main and 'Đang học' in main and 'chỉ kỳ thi chính thức như DELF' in main, main[:800]
    assert not RAW.search(main)
    for w in (320, 1280):
        pg.set_viewport_size({'width': w, 'height': 900}); no_scroll(pg, f'#progress (vi) at {w}px')

    # 4. Started at A2 level (Week 13): A1 skipped, not counted.
    pg2 = b.new_page(viewport={'width': 390, 'height': 844})
    pg2.on('pageerror', lambda e: errors.append(str(e)))
    onboard(pg2)
    pg2.evaluate("() => { const S = window.__LA.S; S.prefs.startLevel = 'a1'; window.__LA.save(); }")
    pg2.reload(); go(pg2, 'progress', '.path-stage')
    r2 = pg2.evaluate('window.__LA.levelPathNow()')
    assert r2['stages'][0]['skipped'] and r2['current']['level'] == 'a2', r2['stages'][0]
    assert 'Skipped' in pg2.inner_text('.path-stage >> nth=0') and 'Working towards the end of A2' in (go(pg2, 'today', '.path-card') or pg2.inner_text('.path-card'))
    b.close()

assert not errors, errors
print('path.py: Today card and Progress section OK (fresh, mid-A2 with recent pace, Vietnamese, A2 start), no page errors')
