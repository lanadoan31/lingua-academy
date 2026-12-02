"""Shared helpers for the browser tests: read the current player step and answer it from its own key."""
import json
CUR = """() => { const A = window.__LA, P = A.P; if (!P || P.finished) return null; const d = P.steps[P.si];
  const ref = d.id && A.STEP[d.id]; return { t: d.t, id: d.id || null, kind: ref ? ref.step.kind : null, ex: ref && ref.step.ex ? ref.step.ex : null,
  model: ref && ref.step.model || null, ans: P.ans[A.dkey(d)] || null }; }"""
STATE = "JSON.parse(localStorage.getItem('lingua-academy-fr-v1'))"


def answer(pg, ex, right):
    if ex['type'] == 'mcq':
        i = ex['answer'] if right else (ex['answer'] + 1) % len(ex['options'])
        pg.click(f'[data-act="mcq"][data-i="{i}"]')
    elif ex['type'] == 'text':
        pg.locator('input[type=text]').first.fill(ex['accepted'][0] if right else 'zzz'); pg.click('[data-act="checkText"]')
    elif ex['type'] == 'order':
        seq = ex['answer'] if right else list(reversed(ex['answer']))
        if not right and seq == ex['answer']: seq = ex['answer']  # a one-token order item cannot be wrong
        used = set()
        for tok in seq:
            ti = next(i for i, x in enumerate(ex['tokens']) if x == tok and i not in used); used.add(ti)
            pg.click(f'[data-act="pick"][data-ti="{ti}"]')
        pg.click('[data-act="checkOrder"]')
    elif ex['type'] == 'match':
        for i in range(len(ex['pairs'])):
            pg.click(f'[data-act="mL"][data-i="{i}"]'); pg.click(f'[data-act="mR"][data-i="{i}"]')


def play(pg, right):
    for _ in range(600):
        if pg.locator('[data-act="closePlayer"]').count(): return
        c = pg.evaluate(CUR); ex = c['ex'] if c else None
        if c and c['t'] == 'flash':
            pg.click('[data-act="flip"]'); pg.click('[data-act="rate"][data-g="3"]'); continue
        if ex and not (c['ans'] or {}).get('final'):
            answer(pg, ex, right(c['id']) if callable(right) else right)
            for _ in range(4):  # after a wrong first answer, finish the item the way a learner would
                a = pg.evaluate(CUR)['ans'] or {}
                if a.get('final') or not pg.locator('[data-act="nextStep"]').is_disabled(): break
                answer(pg, ex, True)
        elif c and c['kind'] == 'write':
            pg.fill('textarea[data-bind]', c['model']); pg.click('[data-act="hints"]'); pg.click('[data-act="saveWriting"]')
        elif c and c['kind'] == 'speak':
            pg.click('[data-act="selfRate"][data-r="clear"]')
        nxt = pg.locator('[data-act="nextStep"]')
        assert not nxt.is_disabled(), 'stuck at ' + json.dumps(c)[:300]
        nxt.click()
    raise AssertionError('test did not finish')


