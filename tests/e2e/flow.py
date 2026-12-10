"""End-to-end test: onboarding → full Day 1 session → persistence → language switch."""
import sys, json
from playwright.sync_api import sync_playwright
import os, pathlib
# LA_HTML picks the build to test (default: the split build dist/index.html; also dist/lingua-academy-single.html).
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
# Uses Playwright's bundled Chromium unless CHROMIUM_PATH points at another browser.
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []
def run(width, height, shots):
    with sync_playwright() as p:
        b = p.chromium.launch(**LAUNCH)
        pg = b.new_page(viewport={'width': width, 'height': height})
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
        pg.goto(URL)
        for _ in range(8):  # landing + steps 1-7
            pg.click('[data-act="onbNext"]')
        assert 'Your roadmap' in pg.inner_text('main')
        if shots: pg.screenshot(path=f'/tmp/shot-roadmap-{width}.png', full_page=True)
        pg.click('[data-act="onbFinish"]')
        assert 'Bonjour.' in pg.inner_text('main')
        if shots: pg.screenshot(path=f'/tmp/shot-today-{width}.png', full_page=True)
        pg.click('[data-act="startPlan"]')
        pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
        steps = 0; seen = set(); reloaded = False
        while steps < 200:
            steps += 1
            main = pg.locator('main')
            if pg.locator('[data-act="closePlayer"]').count():
                break
            if pg.locator('.flash').count() and 'skipflip' not in seen and pg.locator('[data-act="flip"]').count():
                # « Continue » works before the meaning is shown; the word is recorded as not yet known (Again).
                assert not pg.locator('[data-act="nextStep"]').is_disabled(), 'Continue disabled before the flip'
                card = pg.evaluate("window.__LA.P.steps[window.__LA.P.si].card")
                pg.click('[data-act="nextStep"]'); seen.add('skipflip')
                c = pg.evaluate(f"window.__LA.S.cards['{card}']")
                assert c and c['reps'] >= 1 and c['due'] - pg.evaluate('Date.now()') < 864e5, c
                continue
            if pg.locator('[data-act="flip"]').count(): pg.click('[data-act="flip"]'); seen.add('flash')
            if pg.locator('.flash').count() and 'rate' not in seen and pg.evaluate("(() => { const P = window.__LA.P, d = P.steps[P.si]; return d.t === 'flash' && !!(P.ans[window.__LA.dkey(d)] || {}).flipped; })()"):
                # No self-rating since 2026-12-10: only « Back » and « Continue »; continuing records the card.
                assert pg.locator('[data-act="rate"]').count() == 0, 'rating buttons still shown'
                assert not pg.locator('[data-act="nextStep"]').is_disabled(), 'Continue not enabled after the flip'
                card = pg.evaluate("window.__LA.P.steps[window.__LA.P.si].card")
                pg.click('[data-act="nextStep"]'); seen.add('rate')
                assert pg.evaluate(f"!!window.__LA.S.cards['{card}'] && window.__LA.S.cards['{card}'].reps >= 1"), 'card not recorded'
                continue
            if pg.locator('[data-act="mL"]').count() and not pg.locator('.fb').count():
                seen.add('match')
                n = pg.locator('[data-act="mL"]').count()
                for i in range(n):
                    if pg.locator(f'[data-act="mL"][data-i="{i}"]').is_disabled(): continue
                    pg.click(f'[data-act="mL"][data-i="{i}"]'); pg.click(f'[data-act="mR"][data-i="{i}"]')
            if pg.locator('[data-act="mcq"]').count() and not pg.locator('.fb').count():
                seen.add('mcq'); pg.click('[data-act="mcq"][data-i="0"]')
            if pg.locator('[data-act="checkText"]').count():
                seen.add('text'); inp = pg.locator('input[type=text]').first; inp.fill('m’appelle'); pg.click('[data-act="checkText"]')
            if pg.locator('[data-act="pick"]').count() and not pg.locator('.fb').count():
                seen.add('order')
                while pg.locator('[data-act="pick"]').count(): pg.locator('[data-act="pick"]').first.click()
                pg.click('[data-act="checkOrder"]')
            if pg.locator('[data-act="saveWriting"]').count():
                seen.add('write'); pg.fill('textarea[data-bind]', 'Bonjour madame ! Je m’appelle Linh. Enchantée ! Au revoir !')
                pg.click('[data-act="hints"]'); pg.click('[data-act="saveWriting"]')
            if pg.locator('[data-act="selfRate"]').count() and not pg.locator('[data-act="selfRate"][aria-pressed="true"]').count():
                seen.add('speak'); pg.click('[data-act="selfRate"][data-r="clear"]')
            if pg.locator('[data-act="ann"]').count():
                seen.add('reading'); pg.locator('[data-act="ann"]').first.click(); pg.click('[data-act="saveWord"]')
            if pg.locator('.line').count(): seen.add('dialogue')
            if pg.locator('.rep-item').count(): seen.add('repeat')
            if 'Summary' in main.inner_text() or 'What you did today' in main.inner_text(): seen.add('summary')
            if shots and 'grammar' not in seen and pg.locator('.conj').count():
                seen.add('grammar'); pg.screenshot(path=f'/tmp/shot-grammar-{width}.png', full_page=True)
            if not reloaded and steps == 40:
                pg.reload(); reloaded = True
                assert pg.locator('[data-act="resume"]').count(), 'resume card after reload'
                pg.click('[data-act="resume"]'); seen.add('resumed'); continue
            nxt = pg.locator('[data-act="nextStep"]')
            assert not nxt.is_disabled(), f'stuck at step {steps}: ' + main.inner_text()[:300]
            nxt.click()
        assert pg.locator('[data-act="closePlayer"]').count(), 'session did not finish'
        pg.click('[data-act="closePlayer"][data-to="progress"]')
        state = pg.evaluate("JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))")
        assert 'fr-a1-w01-d01' in state['completedDays'], 'day not completed'
        assert len(state['cards']) >= 17, 'cards saved'
        assert len(state['mistakes']) > 0, 'mistakes collected'
        if shots: pg.screenshot(path=f'/tmp/shot-progress-{width}.png', full_page=True)
        pg.goto(URL + '#today'); assert 'plan is complete' in pg.inner_text('main')
        pg.goto(URL + '#study'); pg.click('[data-act="replan"]'); t=pg.inner_text('main'); assert 'New words: spelling and asking for help' in t, t[:900]
        if shots: pg.screenshot(path=f'/tmp/shot-study-{width}.png', full_page=True)
        pg.goto(URL + '#mistakes'); txt = pg.inner_text('main'); assert 'Your answer' in txt
        if shots: pg.screenshot(path=f'/tmp/shot-mistakes-{width}.png', full_page=True)
        pg.goto(URL + '#journey'); assert 'Not yet available' in pg.inner_text('main')
        if shots: pg.screenshot(path=f'/tmp/shot-journey-{width}.png')
        # language switch keeps progress
        pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', 'vi')
        pg.goto(URL + '#vocabulary'); txt = pg.inner_text('main'); assert 'Sổ từ vựng' in txt
        state2 = pg.evaluate("JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))")
        assert state2['completedDays'] == state['completedDays']
        if shots: pg.screenshot(path=f'/tmp/shot-vocab-vi-{width}.png', full_page=True)
        for r in ['grammar','pronunciation','reading','listening','writing','speaking','delf','practice','profile','study']:
            pg.goto(URL + '#' + r); assert pg.locator('h1').count(), r
        if shots: pg.goto(URL + '#delf'); pg.screenshot(path=f'/tmp/shot-delf-{width}.png', full_page=True)
        print(width, 'seen:', sorted(seen))
        b.close()
run(1280, 860, True)
run(390, 844, True)
print('errors:', errors)
sys.exit(1 if errors else 0)
