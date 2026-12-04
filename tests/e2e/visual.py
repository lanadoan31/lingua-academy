"""Visual and typography checks for the Carnet de Paris design (2026-12-03).
- Fonts actually used for rendering (Chrome's CSS.getPlatformFontsForNode, not CSS family names): interface text in
  Be Vietnam Pro, headings and French text in Noto Serif, italics in Noto Serif Italic, for the three regression strings
  (Vietnamese sentence, stacked capitals, French with « » and ç), with no glyph falling back to another font.
- Stacked Vietnamese diacritics fit inside the line box of every text style used on the main screens.
- No sideways scrolling at 320, 360, 390 and 1280 px on every page, onboarding and the lesson player, in English and
  Vietnamese, light and dark; reading text at 90 % and 130 %.
- Line icons never larger than 48 px (the Practice and Profile icons once stretched to the full card width).
- Touch targets >= 44 px (buttons, choices, navigation), forced colours (artwork hidden, no overflow), reduced motion.
"""
import sys, os, pathlib, json
from playwright.sync_api import sync_playwright
from helpers import CUR, answer
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
ROUTES = ['today', 'journey', 'study', 'practice', 'grammar', 'vocabulary', 'pronunciation', 'reading', 'listening', 'writing', 'speaking', 'mistakes', 'assess', 'delf', 'progress', 'carnet', 'preferences', 'profile']
VI = 'Từ tiếng bonjour đầu tiên đến tiếng Pháp tự tin.'
CAPS = 'Ắ Ằ Ẳ Ẵ Ặ — Ấ Ầ Ẩ Ẫ Ậ — Ế Ề Ể Ễ Ệ — Ố Ồ Ổ Ỗ Ộ — Ớ Ờ Ở Ỡ Ợ — Ứ Ừ Ử Ữ Ự'
FR = '« Bonjour ! Ça va ? J’aime apprendre le français. »'
errors, problems = [], []

def watch(pg):
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)

def onboard(pg, ui='en'):
    pg.goto(URL)
    for i in range(8):
        if i == 1 and ui == 'vi': pg.click('[data-act="onbSet-ui"][data-v="vi"]')
        pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')

def overflow(pg, where):
    w = pg.evaluate('document.documentElement.scrollWidth'); vw = pg.evaluate('innerWidth')
    if w > vw: problems.append(f'{where}: page {w}px wide at {vw}px')
    big = pg.evaluate("[...document.querySelectorAll('svg.ico')].map(s => s.getBoundingClientRect()).filter(r => r.width > 48 || r.height > 48).length")
    if big: problems.append(f'{where}: {big} icon(s) larger than 48 px')

def fonts_used(pg, cdp, selector):
    doc = cdp.send('DOM.getDocument', {'depth': -1})
    node = cdp.send('DOM.querySelector', {'nodeId': doc['root']['nodeId'], 'selector': selector})
    return {f['familyName']: f['glyphCount'] for f in cdp.send('CSS.getPlatformFontsForNode', {'nodeId': node['nodeId']})['fonts']}

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)

    # 1. Fonts really used for the regression strings.
    pg = b.new_page(viewport={'width': 390, 'height': 844}); watch(pg)
    onboard(pg)
    pg.evaluate("""([vi, caps, fr]) => { const d = document.createElement('div'); d.id = 'typo'; d.innerHTML =
      `<p id="t-sans" lang="vi">${vi} ${caps}</p><h2 id="t-serif" lang="vi">${vi} ${caps}</h2>
       <p id="t-italic" class="hero-date" lang="vi">${vi} ${caps}</p><p id="t-fr" class="fr" lang="fr">${fr}</p>
       <p id="t-fr-sans" lang="fr">${fr}</p><p id="t-bold" style="font-weight:700" lang="vi">${caps}</p>
       <p id="t-ipa" class="ipa">[lœ̃di] [ʒə vɛ] [ʁɑ̃dəvu] [ɔ̃] [ɥit]</p>`;
      document.querySelector('main').prepend(d); }""", [VI, CAPS, FR])
    pg.evaluate('document.fonts.ready.then(() => true)'); pg.wait_for_timeout(300)
    cdp = pg.context.new_cdp_session(pg); cdp.send('DOM.enable'); cdp.send('CSS.enable')
    expect = {'#t-ipa': 'Noto Serif', '#t-sans': 'Be Vietnam Pro', '#t-serif': 'Noto Serif', '#t-italic': 'Noto Serif', '#t-fr': 'Noto Serif', '#t-fr-sans': 'Be Vietnam Pro', '#t-bold': 'Be Vietnam Pro'}
    for sel, fam in expect.items():
        used = fonts_used(pg, cdp, sel)
        others = {k: v for k, v in used.items() if fam not in k}
        if fam not in ' '.join(used) or others: problems.append(f'font {sel}: expected only {fam}, rendered with {used}')
    italic = pg.evaluate("getComputedStyle(document.querySelector('#t-italic')).fontStyle")
    if italic != 'italic': problems.append('hero-date is not italic')
    loaded = pg.evaluate("[...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/\"/g, '') + ' ' + f.weight + ' ' + f.style)")
    for need in ['Be Vietnam Pro 400 normal', 'Noto Serif 600 normal', 'Noto Serif 400 italic']:
        if need not in loaded: problems.append(f'font face not loaded: {need} (loaded: {sorted(set(loaded))[:12]})')

    pg.close()

    # 2. Stacked diacritics fit inside the line box for every text style on the main screens (Vietnamese interface).
    pg = b.new_page(viewport={'width': 390, 'height': 844}); watch(pg); onboard(pg, 'vi')
    styles = {}
    for r in ['today', 'journey', 'progress', 'carnet', 'reading', 'delf', 'preferences']:
        pg.goto(URL + '#' + r); pg.wait_for_timeout(60)
        # Only visible text that really shows Vietnamese letters with stacked marks (ặ, ổ, ự…); numbers and French are not at risk,
        # and screen-reader-only text (.sr) is never drawn.
        for s in pg.evaluate("""() => [...document.querySelectorAll('main *')].filter(e => !e.closest('.sr') && [...e.childNodes].some(n => n.nodeType === 3 && /[\u1EA0-\u1EF9]/.test(n.textContent)))
          .map(e => { const c = getComputedStyle(e); return [c.fontStyle, c.fontWeight, c.fontSize, c.fontFamily, c.lineHeight, c.textTransform]; })"""):
            styles[json.dumps(s)] = s
    # Each font style is loaded before measuring: an unloaded weight would be measured in a fallback font
    # (this happened on the GitHub Actions runner, 2026-12-03).
    bad = pg.evaluate("""async ([styles, caps]) => { const cv = document.createElement('canvas').getContext('2d'); const out = [];
      for (const [st, wt, size, fam, lh, tt] of styles) { if (lh === 'normal') continue;
        const f = `${st} ${wt} ${size} ${fam}`; await document.fonts.load(f, caps); cv.font = f;
        const m = cv.measureText(tt === 'lowercase' ? caps.toLowerCase() : caps);
        const ink = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; const line = parseFloat(lh);
        if (ink > line + 1) out.push(`${wt} ${size} ${fam.split(',')[0]} line-height ${lh}: ink ${ink.toFixed(1)}px`); }
      return out; }""", [list(styles.values()), CAPS])
    if not styles: problems.append('diacritics check found no Vietnamese text to measure')
    for x in bad: problems.append('diacritics overlap the next line: ' + x)
    pg.close()

    # 3. Overflow everywhere: widths × themes × languages; reading scales.
    for ui in ['en', 'vi']:
        for scheme in ['light', 'dark']:
            for w in ([320, 360, 390, 1280] if (ui, scheme) == ('en', 'light') else [320, 390]):
                pg = b.new_page(viewport={'width': w, 'height': 800}, color_scheme=scheme); watch(pg)
                pg.goto(URL); overflow(pg, f'{ui}/{scheme}/{w} landing')
                for i in range(8):
                    if i == 1 and ui == 'vi': pg.click('[data-act="onbSet-ui"][data-v="vi"]')
                    pg.click('[data-act="onbNext"]'); overflow(pg, f'{ui}/{scheme}/{w} onboarding {i + 1}')
                pg.click('[data-act="onbFinish"]')
                for r in ROUTES:
                    pg.goto(URL + '#' + r); pg.wait_for_timeout(40)
                    if r == 'journey': pg.evaluate("document.querySelectorAll('details').forEach((d, i) => { if (i < 4) d.open = true; })")
                    overflow(pg, f'{ui}/{scheme}/{w} #{r}')
                pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w03-d03'))")
                pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
                for k in range(30):
                    overflow(pg, f'{ui}/{scheme}/{w} player step {k}')
                    c = pg.evaluate(CUR)
                    if not c: break
                    if c['t'] == 'flash': pg.click('[data-act="flip"]'); overflow(pg, f'{ui}/{scheme}/{w} flashcard back'); pg.click('[data-act="rate"][data-g="3"]'); continue
                    if c['ex'] and not (c['ans'] or {}).get('final'):
                        answer(pg, c['ex'], False); overflow(pg, f'{ui}/{scheme}/{w} feedback {k}')
                        if pg.locator('[data-act="nextStep"]').is_disabled(): answer(pg, c['ex'], True)
                    elif c['kind'] == 'write': pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="saveWriting"]')
                    elif c['kind'] == 'speak': pg.click('[data-act="selfRate"][data-r="clear"]')
                    pg.click('[data-act="nextStep"]')
                pg.close()
    for scale in [0.9, 1.3]:
        pg = b.new_page(viewport={'width': 320, 'height': 800}); watch(pg); onboard(pg)
        pg.evaluate(f"() => {{ window.__LA.S.prefs.font = {scale}; window.__LA.save(); window.__LA.render(); }}")
        pg.evaluate("window.__LA.startPlayer('practice', window.__LA.views.lessonQueue('fr-a1-w03-d03'))")
        pg.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
        for k in range(40):
            if pg.locator('.reading').count(): overflow(pg, f'reading text at {int(scale * 100)} %'); break
            c = pg.evaluate(CUR)
            if not c: break
            if c['t'] == 'flash': pg.click('[data-act="flip"]'); pg.click('[data-act="rate"][data-g="3"]'); continue
            if c['ex'] and not (c['ans'] or {}).get('final'): answer(pg, c['ex'], True)
            pg.click('[data-act="nextStep"]')
        else: problems.append(f'no reading step found at scale {scale}')
        pg.close()

    # 4. Touch targets, forced colours, reduced motion.
    pg = b.new_page(viewport={'width': 390, 'height': 844}, reduced_motion='reduce'); watch(pg); onboard(pg)
    for r in ROUTES:
        pg.goto(URL + '#' + r); pg.wait_for_timeout(40)
        small = pg.evaluate("""() => [...document.querySelectorAll('button, .btn, .choice, .tabbar a, select, input[type=text], input[type=date], input[type=time]')]
          .filter(e => e.offsetParent !== null && !e.classList.contains('ann') && !e.closest('.sr'))
          .map(e => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.height < 43.5 || r.width < 43.5)
          .map(([e, r]) => (e.dataset.act || e.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))""")
        # Exception: the seven study-day buttons share one phone-width row (43 x 46 px; WCAG 2.2 AA asks for 24 px).
        for s in small:
            if s.startswith('prefDay ') and int(s.split(' ')[1].split('x')[0]) >= 40: continue
            problems.append(f'#{r}: touch target under 44 px: {s}')
    if pg.evaluate("document.getAnimations().length"): problems.append('animations running with reduced motion')
    pg.close()
    pg = b.new_page(viewport={'width': 390, 'height': 844}); watch(pg)
    pg.emulate_media(forced_colors='active'); onboard(pg)
    for r in ['today', 'journey', 'progress']:
        pg.goto(URL + '#' + r); overflow(pg, f'forced colours #{r}')
        art = pg.evaluate("['.hero', '.main > h1'].map(s => document.querySelector(s)).filter(Boolean).map(e => getComputedStyle(e, '::after').display)")
        if any(a != 'none' for a in art): problems.append(f'forced colours #{r}: artwork still shown {art}')
    pg.close()
    b.close()

print('problems:', json.dumps(problems, indent=1, ensure_ascii=False)); print('errors:', errors)
sys.exit(1 if (problems or errors) else 0)
