"""End-to-end: download progress, restore it on a "new device" (fresh browser) from the first screen,
reject damaged and newer files without changing anything, cancel, and restore over existing progress in Preferences."""
import sys, os, json, tempfile, pathlib
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parents[2] / 'dist' / os.environ.get('LA_HTML', 'index.html')).as_uri()
LAUNCH = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
KEY = 'lingua-academy-fr-v1'
errors = []
tmp = pathlib.Path(tempfile.mkdtemp())
state = lambda pg: pg.evaluate(f"JSON.parse(localStorage.getItem('{KEY}'))")

def page(b, w=1280, h=860):
    ctx = b.new_context(viewport={'width': w, 'height': h}, accept_downloads=True)
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errors.append(str(e)))
    return pg

with sync_playwright() as p:
    b = p.chromium.launch(**LAUNCH)
    # Device A: onboard, learn a few flashcards, save and exit, download progress.
    a = page(b); a.goto(URL)
    for _ in range(9): a.click('[data-act="onbNext"]')
    a.click('[data-act="onbFinish"]'); a.click('[data-act="startPlan"]')
    a.wait_for_function('() => window.__LA.P && window.__LA.P.steps')
    for _ in range(3): a.click('[data-act="flip"]'); a.click('[data-act="rate"][data-g="3"]')
    a.click('[data-act="exitPlayer"]')
    a.goto(URL + '#preferences')
    with a.expect_download() as dl: a.click('[data-act="exportProgress"]')
    d = dl.value; assert d.suggested_filename.startswith('lingua-academy-progress-') and d.suggested_filename.endswith('.json'), d.suggested_filename
    f = tmp / 'progress.json'; d.save_as(f)
    data = json.loads(f.read_text())
    assert data['format'] == 'lingua-academy-fr-progress' and data['schema'] == 1, data.keys()
    assert data['data']['prefs']['minutes'] in (45, 60) and len(data['data']['cards']) >= 3, len(data['data']['cards'])
    assert 'active' not in data['data']
    saved = state(a)

    # Device B (fresh browser): restore from the first screen, in a phone-sized window.
    bb = page(b, 390, 844); bb.goto(URL)
    assert 'Restore your progress' in bb.inner_text('main') and 'Khôi phục tiến độ' in bb.inner_text('main')
    bb.click('details summary')
    junk = tmp / 'junk.json'; junk.write_text('{"hello": 1}')
    bb.set_input_files('input[data-import]', str(junk))
    bb.wait_for_selector('[role="alert"]:has-text("not a Lingua Academy progress file")')
    assert state(bb) is None or not state(bb).get('prefs'), 'a rejected file must not change anything'
    bb.set_input_files('input[data-import]', str(f))
    bb.wait_for_selector('[data-act="doImport"]'); txt = bb.inner_text('main')
    assert f"{len([c for c in data['data']['cards'].values() if c.get('reps') or c.get('data')])} words" in txt, txt
    bb.click('[data-act="doImport"]')
    bb.wait_for_selector('h1:has-text("Bonjour.")')
    bb.wait_for_function("location.hash === '#today'")
    got = state(bb)
    for k in ['prefs', 'progress', 'cards', 'completedDays', 'mistakes', 'reports']: assert got[k] == saved[k], k
    assert got['active'] is None

    # Device B: a file from a newer app version is refused; cancel leaves progress alone.
    newer = tmp / 'newer.json'; newer.write_text(json.dumps(dict(data, schema=2)))
    bb.goto(URL + '#preferences'); bb.set_input_files('input[data-import]', str(newer))
    bb.wait_for_selector('[role="alert"]:has-text("newer version")')
    bb.set_input_files('input[data-import]', str(f)); bb.click('[data-act="cancelImport"]')
    assert not bb.locator('[data-act="doImport"]').count()

    # Device B: change a setting, then restore the file over it from Preferences.
    other = 60 if saved['prefs']['minutes'] == 45 else 45
    bb.select_option('select[data-pref="minutes"]', str(other)); assert state(bb)['prefs']['minutes'] == other
    bb.set_input_files('input[data-import]', str(f)); bb.click('[data-act="doImport"]')
    bb.wait_for_selector('[role="status"]:has-text("restored")')
    assert state(bb)['prefs']['minutes'] == saved['prefs']['minutes']
    b.close()
print('errors:', errors)
print('export/import tests passed' if not errors else 'export/import tests FAILED')
sys.exit(1 if errors else 0)
