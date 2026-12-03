"""End-to-end: the calendar file. Preferences → « Download calendar file » gives a valid .ics with the learner's
study days, time and budget; after changing the days, the new file follows; with no study day the button is off."""
import sys, os, pathlib, re
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
errors = []

def download(pg):
    with pg.expect_download() as d: pg.click('[data-act="downloadIcs"]')
    dl = d.value; assert dl.suggested_filename == 'lingua-academy-study-times.ics'
    return pathlib.Path(dl.path()).read_bytes().decode('utf-8')

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    pg = b.new_page(viewport={'width': 390, 'height': 844}, accept_downloads=True)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    pg.goto(URL)
    for _ in range(8): pg.click('[data-act="onbNext"]')
    pg.click('[data-act="onbFinish"]')
    pg.goto(URL + '#preferences')
    t = pg.inner_text('main'); assert 'at 19:00, 60 minutes' in t and 'No account and no server' in t, t[:2000]
    ics = download(pg)
    assert ics.startswith('BEGIN:VCALENDAR\r\n') and ics.endswith('END:VCALENDAR\r\n')
    assert 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA\r\n' in ics and re.search(r'DTSTART:\d{8}T190000\r\n', ics) and 'DURATION:PT60M' in ics, ics
    assert 'SUMMARY:French — Lingua Academy (60 min)' in ics and 'TRIGGER:-PT10M' in ics
    # Change the days: Monday off (the day buttons toggle), then the file follows.
    pg.click('[data-act="prefDay"][data-d="1"]')
    ics = download(pg); assert 'BYDAY=TU,WE,TH,FR,SA\r\n' in ics, ics
    pg.select_option('#pf-ui', 'vi'); ics = download(pg); assert 'SUMMARY:Tiếng Pháp — Lingua Academy (60 phút)' in ics
    raw = [w for w in pg.inner_text('main').split() if w.startswith(('pref.', 'ics.', 'pwa.'))]; assert not raw, raw
    pg.evaluate("() => { window.__LA.S.prefs.days = []; window.__LA.save(); window.__LA.render(); }")
    assert pg.locator('[data-act="downloadIcs"]').is_disabled()
    b.close()
print('errors:', errors)
sys.exit(1 if errors else 0)
