"""Screenshot pack for the redesign brief (docs/design/redesign/). Captures the current design of key screens
with realistic learner data: phone light, phone dark, desktop light. Run after `npm run build`:
    CHROMIUM_PATH=/opt/pw-browsers/chromium python3 scripts/design-screenshots.py"""
import os, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tests' / 'e2e'))
from playwright.sync_api import sync_playwright
from helpers import CUR, answer
ROOT = pathlib.Path(__file__).resolve().parents[1]
URL = (ROOT / 'dist' / 'index.html').as_uri()
OUT = pathlib.Path(os.environ['LA_SHOTS']) if os.environ.get('LA_SHOTS') else ROOT / 'docs' / 'design' / 'redesign' / 'screenshots'
OUT.mkdir(parents=True, exist_ok=True)
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}

SEED = """async () => {
  const A = window.__LA, now = Date.now(), D = 864e5;
  await A.ensureWeeks([1, 2, 3, 4, 5]);
  let k = 0;
  Object.values(A.DAYS).filter(d => d.week < 6).sort((a, b) => a.week - b.week || a.day - b.day).forEach(d => {
    const at = now - (30 - k++) * D;
    A.S.progress[d.id] = { done: Object.fromEntries(d.activities.map(a => [a.id, at])), started: at }; A.S.completedDays[d.id] = at;
    A.S.log[A.E.localDateKey(at)] = 52 * 60000;
  });
  Object.keys(A.VOCAB).slice(0, 40).forEach((v, i) => { A.S.cards[v] = A.E.fsrsReview(null, i % 4 === 0 ? 2 : 3, now - (i % 9) * D); });
  const steps = Object.values(A.STEP).filter(x => x.step.kind === 'ex' && x.step.ex.type === 'mcq').slice(30, 36);
  steps.forEach((x, i) => { A.S.mistakes[x.step.id] = { id: x.step.id, count: 1 + (i % 2), last: now - i * D, given: '—', resolved: null, topic: x.step.ex.topic, comp: x.step.ex.competency }; A.S.stats[x.step.ex.competency] = A.S.stats[x.step.ex.competency] || { a: 0, c: 0, sessions: [] }; });
  ['grammar', 'vocabulary', 'listening', 'reading'].forEach((c, i) => { A.S.stats[c] = { a: 80 + i * 15, c: 62 + i * 10, sessions: ['2026-11-20', '2026-11-24', '2026-11-28', '2026-12-01'] }; });
  A.S.assessments.push({ id: 'r1', week: 4, dayId: 'fr-a1-w04-d06', at: now - 9 * D, c: 21, a: 27, total: 28, pct: 0.78, coverage: 0.96, complete: true, passed: true,
    skills: { grammar: { c: 9, a: 11, pct: 0.82 }, vocabulary: { c: 7, a: 9, pct: 0.78 }, listening: { c: 5, a: 7, pct: 0.71 } }, weak: [{ topic: 'articles', n: 2 }] });
  A.S.writing.push({ at: now - 3 * D, text: 'Je m’appelle Lan. J’habite à Hanoï et j’apprends le français.', dayId: 'fr-a1-w05-d04' });
  A.S.backup = { lastAt: now - 2 * D, snoozedUntil: null, tipSeen: true };
  A.save();
}"""

def onboard(pg):
    pg.goto(URL)
    for _ in range(9):
        if pg.locator('#onb-name').count(): pg.fill('#onb-name', 'Lan')
        pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    pg.evaluate(SEED); pg.reload(); pg.wait_for_selector('main')
    pg.evaluate("() => { const A = window.__LA; A.getPlan(true); A.render(); }")

def shot(pg, name, full=True):
    pg.wait_for_timeout(250)
    pg.screenshot(path=str(OUT / f'{name}.png'), full_page=full)
    print('saved', name)

def go(pg, route):
    pg.goto(URL + '#' + route); pg.wait_for_timeout(200)

def lesson(pg, prefix):
    """Flashcard, then a correct and a wrong multiple-choice answer, in a Week 6 lesson."""
    pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w06-d01'))")
    pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps && window.__LA.P.steps.length')
    got = set()
    for _ in range(80):
        c = pg.evaluate(CUR)
        if not c: break
        if c['t'] == 'flash':
            if 'flash' not in got: shot(pg, prefix + 'lesson-flashcard', False); got.add('flash')
            pg.click('[data-act="flip"]'); pg.click('[data-act="rate"][data-g="3"]'); continue
        ex = c['ex']
        if ex and ex['type'] == 'mcq' and not (c['ans'] or {}).get('final'):
            right = 'right' not in got
            answer(pg, ex, right); shot(pg, prefix + ('lesson-correct' if right else 'lesson-wrong'), False); got.add('right' if right else 'wrong')
            if 'wrong' in got: break
        elif ex and not (c['ans'] or {}).get('final'): answer(pg, ex, True)
        elif c['kind'] == 'write': pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="saveWriting"]')
        elif c['kind'] == 'speak': pg.click('[data-act="selfRate"][data-r="clear"]')
        pg.click('[data-act="nextStep"]')
    pg.evaluate('() => { const A = window.__LA; A.P = null; A.S.active = null; A.save(); }')

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    # Phone, light
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2, color_scheme='light')
    pg.goto(URL); shot(pg, '01-phone-landing')
    for _ in range(4): pg.click('[data-act="onbNext"]')
    shot(pg, '02-phone-onboarding-level', False)
    onboard(pg); go(pg, 'today'); shot(pg, '03-phone-today')
    lesson(pg, '04-phone-')
    for n, r in [('07', 'journey'), ('08', 'practice'), ('09', 'reading'), ('10', 'progress'), ('11', 'assess'), ('12', 'delf'), ('13', 'preferences')]:
        go(pg, r)
        if r == 'journey': pg.evaluate("document.querySelectorAll('details.stage')[0] && (document.querySelectorAll('details.stage')[0].open = true)")
        shot(pg, f'{n}-phone-{r}')
    pg.close()
    # Phone, dark
    pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2, color_scheme='dark')
    onboard(pg); go(pg, 'today'); shot(pg, '20-phone-dark-today')
    lesson(pg, '21-phone-dark-'); go(pg, 'journey'); shot(pg, '22-phone-dark-journey')
    pg.close()
    # Desktop, light
    pg = b.new_page(viewport={'width': 1280, 'height': 800}, device_scale_factor=2, color_scheme='light')
    onboard(pg); go(pg, 'today'); shot(pg, '30-desktop-today', False)
    lesson(pg, '31-desktop-'); go(pg, 'journey'); shot(pg, '32-desktop-journey', False)
    go(pg, 'progress'); shot(pg, '33-desktop-progress', False)
    b.close()
