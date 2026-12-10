(function () {
  'use strict';
  const A = window.__LA;
  const { E, STEP, ACT, dkey } = A;
  const S = () => A.S;
  const render = () => A.render();
  const ans = desc => { const k = dkey(desc); return A.P.ans[k] || (A.P.ans[k] = {}); };
  const cur = () => A.P.steps[A.P.si];
  const curStep = () => STEP[cur().id].step;

  const act = {
    // ---------- Navigation & sessions ----------
    resume() { A.P = S().active; A.P.finished = false; render(); A.focusMain(); },
    dismissLoadError() { A.loadError = false; render(); },
    exportProgress() {
      const json = JSON.stringify(A.E.exportState(S(), Date.now()), null, 2);
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      const link = document.createElement('a'); link.href = url; link.download = 'lingua-academy-progress-' + A.today() + '.json';
      document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      S().backup = Object.assign({}, S().backup, { lastAt: Date.now(), snoozedUntil: null }); A.save(); render();
    },
    backupLater() { S().backup = Object.assign({}, S().backup, { snoozedUntil: Date.now() + 14 * 864e5 }); A.save(); render(); },
    iosTipDone() { S().backup = Object.assign({}, S().backup, { tipSeen: true }); A.save(); render(); },
    downloadIcs() {
      const p = S().prefs, web = /^https?:$/.test(location.protocol) ? location.href.split('#')[0] : '';
      const ics = A.E.icsCalendar({ days: p.days, time: p.time, minutes: p.minutes, startDate: A.today(), examDate: p.examDate, now: Date.now(),
        summary: A.t('ics.summary', { m: p.minutes }), description: A.t('ics.description') + (web ? '\n' + web : ''), alarm: A.t('ics.alarm'), examSummary: A.t('ics.exam') });
      if (!ics) return;
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      const link = document.createElement('a'); link.href = url; link.download = 'lingua-academy-study-times.ics';
      document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
      A.logEvent('ics_downloaded', { days: p.days.length });
    },
    cancelImport() { A.ui$.importing = null; A.ui$.importMsg = null; render(); },
    doImport() {
      const r = A.ui$.importing; if (!r) return;
      const fromLanding = !S().prefs;
      A.ui$.importing = null; A.ui$.importMsg = fromLanding ? null : 'pref.importDone';
      A.replaceState(r.state).then(() => {
        if (fromLanding) { A.route = 'today'; location.hash = 'today'; }
        render(); A.focusMain();
      });
    },
    startPlan() {
      const plan = A.getPlan();
      const q = plan.tasks.filter(x => !x.done && !x.deferred && x.kind !== 'unavailable').map(x => ({ kind: x.kind, dayId: x.dayId, actId: x.actId, taskKey: x.key }));
      A.startPlayer('plan', q);
    },
    // One task from today's plan, chosen by the learner (any order). The task keeps all its fields (review, mistakes, review weeks).
    runTask(el) { const tk = A.getPlan().tasks.find(x => x.key === el.dataset.k); if (tk && tk.kind !== 'unavailable') A.startPlayer('plan', [Object.assign({}, tk, { taskKey: tk.key })]); },
    replan() { A.getPlan(true); render(); },
    openDay(el) { A.startPlayer('practice', A.views.lessonQueue(el.dataset.id)); },
    openAct(el) { const x = ACT[el.dataset.id]; A.startPlayer('practice', [{ kind: 'lesson', dayId: x.day.id, actId: x.act.id }]); },
    startReview() { A.startPlayer('review', [{ kind: 'review', taskKey: 'review' }]); },
    startDifficult() { A.startPlayer('review', [{ kind: 'difficult' }]); },
    takeAssess(el) {
      const a = E.assessmentWeeks(A.M).find(x => x.week === +el.dataset.w);
      if (!a || !A.DAYS[a.dayId] || !A.views.assessOpen(a)) return;
      A.startPlayer('assessment', A.DAYS[a.dayId].activities.map(x => ({ kind: 'lesson', dayId: a.dayId, actId: x.id })), { assess: { week: a.week, dayId: a.dayId } });
    },
    buildExt(el) {
      const rid = el.dataset.r; el.disabled = true;
      A.makeExtension(rid).then(rec => {
        if (!rec) { el.disabled = false; const m = document.getElementById('ext-msg-' + rid); if (m) m.textContent = A.t('ext.none'); return; }
        A.P = null; S().active = null; A.save(); location.hash = 'journey'; A.route = 'journey'; render(); A.focusMain();
      }, () => { el.disabled = false; const m = document.getElementById('ext-msg-' + rid); if (m) m.textContent = A.t('load.failed'); });
    },
    startExt(el) { A.startPlayer('extension', [{ kind: 'ext', ext: el.dataset.x, n: +el.dataset.n }]); },
    startPlacement() {
      const P = A.C.placement; if (!P || !P.bands.length) return;
      A.startPlayer('placement', P.bands.map((b, i) => ({ kind: 'placement', band: i })), { placement: true });
    },
    applyPlacement(el) {
      const p = S().prefs, l = el.dataset.l; if (A.LEVELS.indexOf(l) === -1) return;
      p.startLevel = l; p.placementRequested = false;
      if (A.LEVELS.indexOf(p.target) < A.LEVELS.indexOf(l)) p.target = 'b2';
      A.logEvent('placement_applied', { level: l });
      A.getPlan(true); A.P = null; S().active = null; A.save(); location.hash = 'today'; A.route = 'today'; render(); A.focusMain();
    },
    takeMock(el) {
      const m = E.MOCKS.find(x => x.id === el.dataset.m);
      if (!m || !A.views.mockOpen(m)) return;
      const queue = ['listening', 'reading', 'writing', 'speaking'].map(k => ({ kind: 'lesson', dayId: A.views.dayOfAct(m.parts[k]), actId: m.parts[k] }));
      A.startPlayer('mock', queue, { mock: { id: m.id } });
    },
    saveMockSelf(el) {
      const rec = S().mocks.find(r => r.id === el.dataset.rec), skill = el.dataset.skill;
      const vals = {}; document.querySelectorAll(`[data-mock-crit][data-rec="${el.dataset.rec}"][data-skill="${skill}"]`).forEach(s => { vals[s.dataset.mockCrit] = s.value === '' ? NaN : Number(s.value); });
      const score = E.mockSelf(skill, vals);
      const msg = document.getElementById(`ms-${el.dataset.rec}-${skill}`);
      if (!rec || score === null) { if (msg) msg.textContent = A.t('mock.selfError'); return; }
      rec[skill] = { score, criteria: vals, self: true, at: Date.now() };
      A.logEvent('mock_self_scored', { mock: rec.mock, skill, score });
      A.save(); render();
    },
    startMistakes() { A.startPlayer('mistakes', [{ kind: 'mistakes', taskKey: 'mistakes' }]); },
    exitPlayer() { A.recStop(); if (window.speechSynthesis) speechSynthesis.cancel(); A.persistP(); A.P = null; render(); A.focusMain(); },
    closePlayer(el) { A.P = null; S().active = null; A.save(); location.hash = el.dataset.to; A.route = el.dataset.to; render(); A.focusMain(); },
    // « Back » always works (owner request 2026-12-10): one step back; from the first step of an activity, to the last
    // step of the previous activity in this session (answers kept, completion not undone); from the very first step,
    // out of the lesson like « Save and exit » (progress saved, « Resume » on Today).
    prevStep() {
      const P = A.P;
      if (P.si > 0) P.si--;
      else if (P.qi > 0) { let q = P.qi - 1, st = A.buildSteps(P.queue[q]); while (!st.length && q > 0) { q--; st = A.buildSteps(P.queue[q]); } if (!st.length) return this.exitPlayer(); P.qi = q; P.steps = st; P.si = st.length - 1; }
      else return this.exitPlayer();
      A.persistP(); render(); A.focusMain();
    },
    nextStep() { A.recStop(); if (window.speechSynthesis) speechSynthesis.cancel(); const d = cur(); if (d && d.t === 'flash') this.flashDone(d); A.nextStep(); },
    skipStep() { ans(cur()).skipped = true; A.nextStep(); },

    // ---------- Audio & recording ----------
    say(el) { const v = A.audioRef.get(el.dataset.a); if (v != null) A.speak(v, !!el.dataset.slow); },
    recStart(el) { A.recStart(el.dataset.k); },
    recStop() { A.recStop(); },

    // ---------- Flashcards ----------
    // After the flip, focus goes to « Continue » (it would otherwise fall back to the page, far from the card).
    // Deferred: moved during the Enter keystroke, the focus would let the same keystroke press « Continue ».
    // One animation frame later as well: a step change queues focusMain() for the next frame, and on a slow device it
    // could otherwise run after this and take the focus back (seen on the GitHub Actions runner, 2026-12-10).
    flip() { ans(cur()).flipped = true; A.persistP(); render(); requestAnimationFrame(() => setTimeout(() => { const r = document.querySelector('[data-act="nextStep"]'); if (r && !r.contains(document.activeElement)) r.focus(); }, 0)); },
    // A flashcard is recorded when the learner continues, no question asked (owner, 2026-12-10): meaning seen = FSRS
    // « Good »; continued without looking = « Again », so the word comes back soon instead of being marked known.
    flashDone(d) {
      const a = ans(d);
      if (a.rated) return;
      const g = a.flipped ? 3 : 1;
      const prev = S().cards[d.card];
      const next = E.fsrsReview(prev && prev.reps ? prev : null, g, Date.now());
      if (prev && prev.data) next.data = prev.data;
      S().cards[d.card] = next;
      a.rated = g;
      A.logEvent('review', { card: d.card, rating: g });
    },


    // ---------- Exercises ----------
    mcq(el) { const d = cur(); if (ans(d).final) return; A.submit(d, +el.dataset.i); },
    checkText(el) {
      const id = el.dataset.for || el.id, inp = document.getElementById(id);
      if (inp) A.submit(cur(), inp.value);
    },
    ins(el) {
      const inp = document.getElementById(el.dataset.for); if (!inp) return;
      const s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, e = inp.selectionEnd != null ? inp.selectionEnd : s;
      inp.value = inp.value.slice(0, s) + el.dataset.c + inp.value.slice(e);
      inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    },
    pick(el) { const a = ans(cur()); (a.pick || (a.pick = [])).push(+el.dataset.ti); render(); },
    unpick(el) { const a = ans(cur()); a.pick.splice(+el.dataset.j, 1); render(); },
    checkOrder() { const ex = curStep().ex, a = ans(cur()); A.submit(cur(), (a.pick || []).map(i => ex.tokens[i])); },
    mL(el) { const a = ans(cur()); if (a.final) return; a.sel = +el.dataset.i; a.lastWrong = false; render(); },
    mR(el) {
      const d = cur(), a = ans(d), ex = curStep().ex, r = +el.dataset.i;
      if (a.final || a.sel == null) return;
      a.done = a.done || []; a.wrong = a.wrong || [];
      if (r === a.sel) { a.done.push(r); a.lastWrong = false; } else { a.wrong.push([a.sel, r]); a.lastWrong = true; }
      a.sel = null;
      if (a.done.length === ex.pairs.length) {
        a.final = true; a.res = a.wrong.length ? 'incorrect' : 'correct';
        A.recordAttempt(curStep(), !a.wrong.length, a.wrong.map(([l, rr]) => ex.pairs[l][0] + ' → ' + A.tx(ex.pairs[rr][1])).join('; '), d.t === 'redo');
      }
      A.persistP(); render();
    },
    toggle(el) { const a = ans(cur()); a[el.dataset.f] = !a[el.dataset.f]; render(); },

    // ---------- Reading ----------
    font(el) {
      const steps = [0.9, 1, 1.15, 1.3], p = S().prefs, i = steps.indexOf(+p.font || 1);
      p.font = steps[Math.min(steps.length - 1, Math.max(0, (i === -1 ? 1 : i) + (+el.dataset.d)))]; A.save(); render();
    },
    ann(el) { const a = ans(cur()); a.ann = a.ann === el.dataset.id ? null : el.dataset.id; render(); },
    saveWord(el) {
      const s = STEP[el.dataset.step].step, n = s.annotations[el.dataset.id], key = 'ann:' + el.dataset.id;
      if (!S().cards[key]) { S().cards[key] = { reps: 0, lapses: 0, due: Date.now(), history: [], data: { fr: n.fr, en: n.en, vi: n.vi, note: n.note } }; A.logEvent('word_saved', { card: key }); A.save(); }
      render();
    },

    // ---------- Writing & speaking ----------
    hints() {
      const d = cur(), s = curStep(), a = ans(d), text = a.text || '';
      a.hints = s.hints.map(hn => new RegExp(hn.re, 'i').test(text));
      render();
    },
    check(el) { const a = ans(cur()); a.checks = a.checks || []; a.checks[+el.dataset.i] = el.checked; },
    saveWriting() {
      const d = cur(), a = ans(d), text = (a.text || '').trim();
      if ((text.match(/\S+/g) || []).length < 3) return;
      a.final = true;
      S().writing.push({ id: A.uid(), step: d.id, text, checks: a.checks || [], at: Date.now(), assessment: 'self' });
      A.logEvent('writing_submitted', { step: d.id });
      A.persistP(); render();
    },
    selfRate(el) {
      const d = cur(), a = ans(d); if (a.final) return;
      a.rating = el.dataset.r; a.final = true;
      S().speaking.push({ id: A.uid(), step: d.id, rating: a.rating, recorded: !!A.REC.urls[d.id], at: Date.now(), assessment: 'self' });
      A.persistP(); render();
    },

    // ---------- Reports ----------
    reportOpen(el) { A.ui$[el.dataset.k] = true; render(); },
    reportCancel(el) { A.ui$[el.dataset.k] = false; render(); },
    reportSave(el) {
      const ta = document.getElementById(el.dataset.k); const note = ta ? ta.value.trim() : '';
      if (note) { S().reports.push({ id: A.uid(), ref: el.dataset.ref, note, at: Date.now() }); A.save(); }
      A.ui$[el.dataset.k] = false; render();
    },

    // ---------- Pages ----------
    gl(el) { A.ui$.gl = el.dataset.l; render(); },
    mAll() { A.ui$.mAll = !A.ui$.mAll; render(); },
    addExternal() {
      const score = parseFloat(document.getElementById('ex-score').value), date = document.getElementById('ex-date').value, src = document.getElementById('ex-src').value.trim();
      const msg = document.getElementById('ex-msg');
      if (!(score >= 0 && score <= 25) || !date || !src) { msg.textContent = A.t('delf.addError'); return; }
      S().external.push({ id: A.uid(), skill: document.getElementById('ex-skill').value, score, date: new Date(date + 'T12:00:00').getTime(), source: src, recordedAt: Date.now() });
      A.save(); render();
    },
    prefDay(el) {
      const d = +el.dataset.d, days = S().prefs.days, i = days.indexOf(d);
      if (i === -1) days.push(d); else if (days.length > 1) days.splice(i, 1);
      A.save(); render();
    },
    askReset() { A.ui$.confirmReset = true; render(); },
    cancelReset() { A.ui$.confirmReset = false; render(); },
    doReset() { A.ui$.confirmReset = false; A.S = A.blank(); A.P = null; A.onb = null; A.save(); location.hash = ''; A.route = 'today'; render(); },

    // ---------- Onboarding ----------
    onbNext() { A.onb.step++; render(); A.focusMain(); },
    onbBack() { A.onb.step = Math.max(0, A.onb.step - 1); render(); A.focusMain(); },
    onbLevel(el) { const v = el.dataset.v; if (v === 'unsure') { A.onb.notSure = true; A.onb.startLevel = 'pre-a1'; } else { A.onb.notSure = false; A.onb.startLevel = v; } render(); },
    onbGoal(el) { const g = A.onb.goals, i = g.indexOf(el.dataset.v); if (i === -1) g.push(el.dataset.v); else g.splice(i, 1); render(); },
    onbDay(el) { const d = +el.dataset.d, days = A.onb.days, i = days.indexOf(d); if (i === -1) days.push(d); else days.splice(i, 1); render(); },
    carnetTab(el) { A.ui$.carnetTab = el.dataset.t; render(); },
    dismissCel(el) { A.dismissCelebration(el.dataset.k); render(); },
    onbFinish() {
      const o = A.onb;
      S().prefs = { ui: o.ui, expl: o.ui, startLevel: o.startLevel, placementRequested: o.notSure, goals: o.goals, target: o.target, minutes: o.minutes, days: o.days,
        time: o.time, tz: o.tz, examDate: o.examDate, name: (o.name || '').trim().slice(0, 40), theme: 'system', font: 1, voice: null, createdAt: Date.now() };
      A.logEvent('onboarded', { start: o.startLevel, target: o.target });
      try { A.rewardsBaseline(); } catch (e) { /* never blocks setup */ }
      A.save(); A.onb = null; A.route = 'today'; location.hash = 'today'; render(); A.focusMain(); A.askPersist();
      const pos = A.position(); if (pos) A.ensureWeeks([pos.week]).catch(() => {});
    },
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
    const name = el.dataset.act;
    if (name.indexOf('onbSet-') === 0) { const f = name.slice(7); A.onb[f] = f === 'minutes' ? +el.dataset.v : el.dataset.v; render(); return; }
    if (act[name]) { if (el.tagName === 'A') e.preventDefault(); act[name](el, e); }
  });
  function readImport(file) {
    const fr = new FileReader();
    fr.onload = () => {
      let obj = null; try { obj = JSON.parse(fr.result); } catch (err) { /* not JSON */ }
      const r = A.E.readProgressFile(obj);
      A.ui$.importing = r.ok ? r : null; A.ui$.importMsg = r.ok ? null : r.error === 'newer' ? 'pref.importNewer' : 'pref.importInvalid';
      render();
    };
    fr.onerror = () => { A.ui$.importing = null; A.ui$.importMsg = 'pref.importInvalid'; render(); };
    fr.readAsText(file);
  }
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.hasAttribute && el.hasAttribute('data-import')) { if (el.files && el.files[0]) readImport(el.files[0]); return; }
    if (el.dataset.pref) {
      const p = S().prefs, k = el.dataset.pref; let v = el.value;
      if (k === 'ui') p.expl = v; // one language setting
      if (k === 'minutes') v = +v; if (k === 'font') v = +v; if (k === 'weekGoal') v = E.weekGoalOf({ weekGoal: v }); if (k === 'name') v = v.trim().slice(0, 40);
      p[k] = v;
      if (k === 'voice') A.pickVoice();
      if (k === 'minutes' || k === 'startLevel' || k === 'tz') A.getPlan(true);
      if (k === 'weekGoal') A.checkRewards();
      A.save(); render();
    } else if (el.dataset.onb) { A.onb[el.dataset.onb] = el.value; }
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.onb && A.onb && el.type === 'text') {
      A.onb[el.dataset.onb] = el.value;
      const nx = document.querySelector('[data-act="onbNext"]'); // « Skip » becomes « Next » as soon as a name is typed
      if (nx && el.id === 'onb-name') nx.textContent = A.t(el.value.trim() ? 'player.next' : 'onb.skip');
    }
    if (el.dataset.bind && A.P) {
      const a = A.P.ans[el.dataset.bind] || (A.P.ans[el.dataset.bind] = {});
      a.text = el.value; A.persistP();
      const n = (el.value.trim().match(/\S+/g) || []).length;
      const c = document.getElementById(el.id + '-count'); if (c) c.textContent = A.t('write.words', { n });
      const b = document.getElementById(el.id + '-save'); if (b) b.disabled = n < 3;
    } else if (el.dataset.q) { A.ui$[el.dataset.q] = el.value; render(); }
  });
  document.addEventListener('keydown', e => {
    const el = e.target;
    if (e.key === 'Enter' && el.dataset && el.dataset.enter && act[el.dataset.enter]) { e.preventDefault(); act[el.dataset.enter](el); }
  });

  function fromHash() {
    const r = (location.hash || '').replace('#', '');
    if (r === 'main') return;
    A.route = A.views.ROUTES.indexOf(r) !== -1 ? r : 'today';
  }
  addEventListener('hashchange', () => {
    // The skip link (#main) only moves focus: no re-render (which would drop the focus), and the route stays in the URL.
    if (location.hash === '#main') { A.focusMain(); try { history.replaceState(null, '', '#' + A.route); } catch (e) { /* file:// */ } return; }
    const before = A.route; fromHash(); if (A.route !== before || !A.P) { render(); if (location.hash !== '#main') A.focusMain(); } });
  fromHash();
  document.getElementById('app').innerHTML = `<p class="muted" role="status" style="padding:2rem">${A.t('load.content')}</p>`;
  A.ready.then(render);
})();
