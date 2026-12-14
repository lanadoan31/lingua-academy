"""Accessibility: axe-core (WCAG 2.0–2.2 A/AA and best-practice rules) on every page, the onboarding and the
lesson player, in light and dark themes; then a keyboard-only pass through Day 1 (Tab and Enter/Space only).
axe-core is a test-only tool, fetched once with `npm pack` into tests/.cache (not an app dependency)."""
import sys, os, json, pathlib, subprocess
from playwright.sync_api import sync_playwright
from helpers import CUR, answer
ROOT = pathlib.Path(__file__).resolve().parents[2]
URL = (ROOT / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
AXE_VERSION = '4.10.2'
CACHE = ROOT / 'tests' / '.cache'; AXE = CACHE / 'package' / 'axe.min.js'
if os.environ.get('AXE_PATH'): AXE = pathlib.Path(os.environ['AXE_PATH'])
elif not AXE.exists():
    CACHE.mkdir(parents=True, exist_ok=True)
    tgz = subprocess.run(['npm', 'pack', f'axe-core@{AXE_VERSION}', '--silent'], cwd=CACHE, capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1]
    subprocess.run(['tar', 'xzf', tgz], cwd=CACHE, check=True)
TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
errors, violations = [], []

def scan(pg, where):
    pg.add_script_tag(path=str(AXE))
    r = pg.evaluate("t => axe.run(document, { runOnly: { type: 'tag', values: t } })", TAGS)
    for v in r['violations']:
        violations.append(f"{where}: {v['id']} [{v['impact']}] {v['help']} — " + ', '.join(n['target'][0] for n in v['nodes'][:3]))

def settle(pg):
    # After each step the app moves focus to the main area one animation frame later; a person never presses
    # the next key within that frame, so the test waits for it too.
    pg.wait_for_function("document.activeElement && document.activeElement.id === 'main'")

def tab_to(pg, sel, limit=80):
    for _ in range(limit):
        if pg.evaluate("s => !!document.activeElement && document.activeElement.matches(s)", sel): return
        pg.keyboard.press('Tab')
    st = pg.evaluate("(() => { const A = window.__LA, P = A.P; return { si: P && P.si, step: P && P.steps[P.si], ans: P && P.ans[A.dkey(P.steps[P.si])], active: document.activeElement.outerHTML.slice(0, 80), acts: [...document.querySelectorAll('[data-act]')].map(e => e.dataset.act) }; })()")
    raise AssertionError('could not reach ' + sel + ' with Tab; state: ' + json.dumps(st, ensure_ascii=False))

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    for scheme in ['light', 'dark']:
        pg = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme=scheme)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(URL); scan(pg, scheme + ' landing')
        for i in range(8): pg.click('[data-act="onbNext"]'); scan(pg, f'{scheme} onboarding {i + 1}')
        pg.click('[data-act="onbFinish"]')
        pg.evaluate("""() => { const A = window.__LA;
          A.S.assessments.push({ id: 'r1', week: 4, dayId: 'fr-a1-w04-d06', at: Date.now(), c: 10, a: 20, total: 20, pct: 0.5, coverage: 1, complete: true, passed: false, skills: { grammar: { c: 5, a: 10, pct: 0.5 } }, weak: [{ topic: 'grammar', n: 3 }] });
          A.S.mocks.push({ id: 'm1', mock: 'mock1', at: Date.now(), listening: { c: 6, a: 8, total: 8, score: 18.5 }, reading: { c: 7, a: 8, total: 8, score: 22 }, writing: null, speaking: null });
          A.S.placements.push({ id: 'p1', at: Date.now(), bands: [{ level: 'a1', c: 8, a: 8, total: 8, passed: true }], level: 'a1' });
          A.S.extensions.push({ id: 'x1', from: 'r1', week: 4, at: Date.now(), sessions: [{ focus: { topic: 'grammar' }, ids: ['w04d01-g-e7', 'w04d01-g-e8', 'w03d01-g-e1'], done: null }] });
          A.save(); }""")
        pg.reload()
        for r in ['today', 'journey', 'study', 'practice', 'grammar', 'vocabulary', 'pronunciation', 'reading', 'listening', 'writing', 'speaking', 'mistakes', 'assess', 'delf', 'progress', 'carnet', 'preferences']:
            pg.goto(URL + '#' + r); pg.wait_for_timeout(60); scan(pg, f'{scheme} #{r}')
        pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w01-d01'))")
        pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps'); scan(pg, scheme + ' player')
        seen = set()
        for _ in range(60):
            c = pg.evaluate(CUR)
            if not c: break
            if c['t'] == 'flash':
                pg.click('[data-act="flip"]')
                if 'flash' not in seen: scan(pg, scheme + ' flashcard back'); seen.add('flash')
                pg.click('[data-act="nextStep"]'); continue
            ex = c['ex']
            if ex and not (c['ans'] or {}).get('final'):
                answer(pg, ex, False)
                kind = 'feedback-' + ex['type']
                if kind not in seen: scan(pg, f'{scheme} {kind}'); seen.add(kind)
                if pg.locator('[data-act="nextStep"]').is_disabled(): answer(pg, ex, True)
            elif c['kind'] == 'write': pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="saveWriting"]')
            elif c['kind'] == 'speak': pg.click('[data-act="selfRate"][data-r="clear"]')
            if len(seen) >= 4: break
            pg.click('[data-act="nextStep"]')
        pg.close()

    # Keyboard only: skip link first, then the first 20 steps of Day 1 with Tab and Enter/Space.
    pg = b.new_page(viewport={'width': 1280, 'height': 900})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(URL)
    # After each step the app moves focus to the main area one frame later; wait for it, as with lesson steps
    # (on a slow machine the next Enter could otherwise land in between and be lost).
    for i in range(8): tab_to(pg, '[data-act="onbNext"]'); pg.keyboard.press('Enter'); settle(pg)
    tab_to(pg, '[data-act="onbFinish"]'); pg.keyboard.press('Enter'); settle(pg)
    pg.reload(); pg.wait_for_selector('main')
    pg.keyboard.press('Tab'); assert pg.evaluate("document.activeElement.classList.contains('sr') && document.activeElement.getAttribute('href') === '#main'"), 'skip link is not the first stop'
    box = pg.evaluate("(() => { const r = document.activeElement.getBoundingClientRect(); return [r.width, r.height]; })()")
    assert box[0] > 40 and box[1] > 20, f'skip link invisible when focused: {box}'
    assert pg.evaluate("getComputedStyle(document.activeElement).outlineStyle") != 'none', 'no visible focus'
    pg.keyboard.press('Enter'); assert pg.evaluate("document.activeElement.id") == 'main', 'skip link does not reach main'
    pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w01-d01'))")
    pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    settle(pg)  # startPlayer moves focus to main one frame later; on a slow runner that came after the first key presses (2026-12-14)
    for k in range(20):
        c = pg.evaluate("""() => { const A = window.__LA, P = A.P, d = P.steps[P.si], ref = d.id && A.STEP[d.id];
          return { t: d.t, ex: ref && ref.step.ex ? ref.step.ex : null, final: !!(P.ans[A.dkey(d)] || {}).final }; }""")
        if c['t'] == 'flash':
            tab_to(pg, '[data-act="flip"]'); pg.keyboard.press('Enter')
            pg.wait_for_function("document.activeElement && document.activeElement.dataset.act === 'nextStep'")  # the app moves focus to « Continue »
            pg.keyboard.press('Space'); settle(pg); continue
        if c['ex'] and not c['final']:
            ex = c['ex']
            if ex['type'] == 'mcq': tab_to(pg, f'[data-act="mcq"][data-i="{ex["answer"]}"]'); pg.keyboard.press('Enter')
            elif ex['type'] == 'text': tab_to(pg, 'input[type=text]'); pg.keyboard.type(ex['accepted'][0]); tab_to(pg, '[data-act="checkText"]'); pg.keyboard.press('Enter')
            else: break
            pg.wait_for_function("document.activeElement && document.activeElement.classList.contains('fb')", timeout=5000)  # feedback takes focus
            res = pg.evaluate("() => { const A = window.__LA, P = A.P; return P.ans[A.dkey(P.steps[P.si])].res; }"); assert res == 'correct', res
        tab_to(pg, '[data-act="nextStep"]'); pg.keyboard.press('Enter'); settle(pg)
    assert pg.evaluate("window.__LA.P.si") >= 5, 'keyboard pass did not move through the lesson'
    b.close()
print('violations:', json.dumps(violations, indent=1, ensure_ascii=False)); print('errors:', errors)
sys.exit(1 if (errors or violations) else 0)
