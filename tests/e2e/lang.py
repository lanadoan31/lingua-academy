"""End-to-end: one language setting (owner decision, 2026-12-03).
- Setup has a single language choice (no separate explanation step); Preferences has one « Language » select.
- In Vietnamese, everything follows: Today's plan and lesson titles, the lesson header, instructions, feedback,
  flashcard meanings (Vietnamese only) and reading-text word notes (Vietnamese only). In English, the same in English.
- Learners saved with two different settings are merged: Vietnamese if either was Vietnamese; progress untouched."""
import sys, os, json, pathlib
from playwright.sync_api import sync_playwright
from helpers import CUR, answer
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
STATE = "JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))"
errors = []

def onboard(pg, lang):
    pg.goto(URL)
    for i in range(8):
        if i == 1:
            assert pg.locator('[data-act="onbSet-ui"]').count() == 2, 'step 1 is not the language choice'
            if lang == 'vi': pg.click('[data-act="onbSet-ui"][data-v="vi"]')
        assert not pg.locator('[data-act="onbSet-expl"]').count(), 'a separate explanation-language step is still there'
        pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')

def lesson_texts(pg, day):
    """Header title, first instruction, first feedback, first flashcard back, first reading note."""
    pg.evaluate(f"window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('{day}'))")
    pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    out = {'title': pg.inner_text('.p-title')}
    for _ in range(60):
        c = pg.evaluate(CUR)
        if not c: break
        if c['t'] == 'flash':
            pg.click('[data-act="flip"]')
            if 'flash' not in out: out['flash'] = pg.inner_text('.flash')
            pg.click('[data-act="rate"][data-g="3"]'); continue
        if c['kind'] == 'reading' and 'note' not in out:
            ann = pg.locator('.ann').first
            if ann.count(): ann.click(); out['note'] = pg.inner_text('.ann-panel')
        ex = c['ex']
        if ex and not (c['ans'] or {}).get('final'):
            if 'prompt' not in out: out['prompt'] = pg.inner_text('.prompt')
            answer(pg, ex, True)
            if 'feedback' not in out: out['feedback'] = pg.inner_text('.fb')
        elif c['kind'] == 'write': pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="saveWriting"]')
        elif c['kind'] == 'speak': pg.click('[data-act="selfRate"][data-r="clear"]')
        if all(k in out for k in ('flash', 'prompt', 'feedback', 'note')): break
        pg.click('[data-act="nextStep"]')
    pg.evaluate('() => { const A = window.__LA; A.P = null; A.S.active = null; A.save(); A.render(); }')
    return out

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    expect = {
        'vi': {'today': 'Kế hoạch hôm nay', 'title': 'Từ mới: lời chào', 'prompt': 'Nối mỗi cách diễn đạt', 'flash': 'xin chào', 'not': 'hello; good morning'},
        'en': {'today': 'Today’s plan', 'title': 'New words: greetings', 'prompt': 'Match each French expression', 'flash': 'hello; good morning', 'not': 'xin chào'},
    }
    for lang in ['vi', 'en']:
        pg = b.new_page(viewport={'width': 390, 'height': 844})
        pg.on('pageerror', lambda e: errors.append(str(e)))
        onboard(pg, lang)
        s = pg.evaluate(STATE); assert s['prefs']['ui'] == lang and s['prefs']['expl'] == lang, s['prefs']
        e = expect[lang]; today = pg.inner_text('main')
        assert e['today'] in today and e['title'] in today, f'{lang}: Today not in the chosen language: {today[:300]}'
        d1 = lesson_texts(pg, 'fr-a1-w01-d01')
        assert e['title'] in d1['title'], (lang, d1['title'])
        assert e['prompt'] in d1['prompt'], (lang, d1.get('prompt'))
        assert e['flash'] in d1['flash'] and e['not'] not in d1['flash'], f'{lang}: flashcard meaning: {d1["flash"]}'
        fb_other = 'Xem lại' if lang == 'en' else 'Review any'
        assert fb_other not in d1['feedback'], (lang, d1['feedback'])
        d3 = lesson_texts(pg, 'fr-a1-w01-d03')
        if 'note' in d3:
            other = d3['note']
            # a word note shows one meaning line, in the chosen language only
            assert ('·' not in other.split('\n')[0]), f'{lang}: reading note still bilingual: {other[:120]}'
        else:
            errors.append(f'{lang}: no reading note found in Week 1 Day 3')
        pg.goto(URL + '#preferences'); body = pg.inner_text('main')
        assert pg.locator('#pf-ui').count() == 1 and pg.locator('#pf-expl').count() == 0, 'Preferences still has two language settings'
        assert ('Language' if lang == 'en' else 'Ngôn ngữ') in body
        pg.close()

    # Switching in Preferences changes lessons too.
    pg = b.new_page(viewport={'width': 390, 'height': 844}); onboard(pg, 'en')
    pg.goto(URL + '#preferences'); pg.select_option('#pf-ui', 'vi')
    s = pg.evaluate(STATE); assert s['prefs']['ui'] == 'vi' and s['prefs']['expl'] == 'vi', s['prefs']
    assert 'Từ mới: lời chào' in lesson_texts(pg, 'fr-a1-w01-d01')['title']
    pg.close()

    # Old saves with two different settings are merged on load; progress is untouched.
    for ui, expl, want in [('en', 'vi', 'vi'), ('vi', 'en', 'vi'), ('en', 'en', 'en')]:
        pg = b.new_page(viewport={'width': 390, 'height': 844}); onboard(pg, 'en')
        pg.evaluate(f"""() => {{ const s = JSON.parse(localStorage.getItem('lingua-academy-fr-v1')); s.prefs.ui = '{ui}'; s.prefs.expl = '{expl}';
          s.completedDays['fr-a1-w01-d01'] = 1; localStorage.setItem('lingua-academy-fr-v1', JSON.stringify(s)); }}""")
        pg.reload(); pg.wait_for_selector('main')
        assert pg.evaluate('window.__LA.uiLang()') == want and pg.evaluate('window.__LA.exLang()') == want, (ui, expl)
        s = pg.evaluate(STATE)
        assert s['prefs']['ui'] == want and 'fr-a1-w01-d01' in s['completedDays'], (ui, expl, s['prefs'])
        pg.close()
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
