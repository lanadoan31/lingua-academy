(function () {
  'use strict';
  const C = window.LINGUA_CONTENT, E = window.LinguaEngine, T = window.LINGUA_I18N;
  const KEY = 'lingua-academy-fr-v1';
  const M = C.manifest, DAYS = C.days;
  const STEP = {}, ACT = {}, VOCAB = {};

  // ---------------- Content loading ----------------
  // DAYS starts with an outline of every authored day (titles, activities, minutes). Full steps and vocabulary
  // arrive one week at a time: inline in the single-file build, or from content/week-NN.js loaded by a <script> tag.
  const LOADED = new Set(), PENDING = {};
  const WEEKS = new Set(C.weeks || []);
  Object.values(DAYS).forEach(d => d.activities.forEach(a => { ACT[a.id] = { act: a, day: d }; }));
  function registerWeek(n) {
    n = +n; const days = C.weekData[n];
    if (!days || LOADED.has(n)) return;
    Object.values(days).forEach(d => {
      DAYS[d.id] = d;
      d.vocabulary.forEach(v => { VOCAB[v.id] = Object.assign({ dayId: d.id }, v); });
      d.activities.forEach(a => { ACT[a.id] = { act: a, day: d }; a.steps.forEach(s => { STEP[s.id] = { step: s, dayId: d.id, actId: a.id }; }); });
    });
    LOADED.add(n);
  }
  Object.keys(C.weekData || {}).forEach(registerWeek);
  // Placement items travel in the page bundle (no week file needed); registering a week later replaces them with the same steps.
  const PLACEMENT = C.placement || { passMark: 6, bands: [] };
  PLACEMENT.bands.forEach(b => b.items.forEach(x => { if (!STEP[x.step.id]) STEP[x.step.id] = x; }));
  C.onWeek = registerWeek;
  function loadWeek(n) {
    if (LOADED.has(n) || !WEEKS.has(n)) return Promise.resolve();
    if (!PENDING[n]) PENDING[n] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'content/week-' + String(n).padStart(2, '0') + '.js';
      s.onload = () => { registerWeek(n); LOADED.has(n) ? resolve() : reject(new Error('week ' + n)); };
      s.onerror = () => { delete PENDING[n]; s.remove(); reject(new Error('week ' + n)); };
      document.head.appendChild(s);
    });
    return PENDING[n];
  }
  const ensureWeeks = list => Promise.all([...new Set(list.filter(Boolean).map(Number))].map(loadWeek));
  const weekOfDay = id => (DAYS[id] && DAYS[id].week) || +(/-w(\d+)-/.exec(id || '') || [])[1] || null;
  const weekOfStep = id => +(/^w(\d+)d/.exec(id || '') || [])[1] || null;
  const weekOfCard = k => C.vocabWeek && C.vocabWeek[k] || null;
  function weeksForItems(queue) {
    return queue.flatMap(it => it.kind === 'lesson' ? [weekOfDay(it.dayId)]
      : it.kind === 'mistakes' ? openMistakes().map(m => weekOfStep(m.id))
      : it.kind === 'ext' ? extSession(it).ids.map(weekOfStep)
      : it.kind === 'review' || it.kind === 'difficult' ? Object.keys(S.cards).map(weekOfCard) : []);
  }
  const TOTAL_SESSIONS = M.weeks.length * 6;
  const LEVELS = ['pre-a1', 'a1', 'a2', 'b1', 'b2'];
  const LEVEL_LABEL = { 'pre-a1': 'Pre-A1', a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2' };

  // ---------------- State & persistence ----------------
  let storageOK = true;
  function blank() { return { schema: 1, prefs: null, progress: {}, cards: {}, stats: {}, mistakes: {}, plans: {}, log: {}, completedDays: {}, writing: [], speaking: [], external: [], reports: [], events: [], assessments: [], mocks: [], placements: [], extensions: [], backup: { lastAt: null, snoozedUntil: null, tipSeen: false }, rewards: { stamps: {}, culture: {}, seen: {}, queue: [], baseline: false, cultureBaseline: false }, active: null }; }
  // Older saves had separate interface and explanation languages; E.unifyLanguage merges them (no other change).
  let langMerged = false;
  const withOneLanguage = st => { if (st.prefs && st.prefs.ui !== st.prefs.expl) langMerged = true; if (st.prefs) st.prefs = E.unifyLanguage(st.prefs); return st; };
  function load() { try { const r = localStorage.getItem(KEY); if (r) return withOneLanguage(Object.assign(blank(), JSON.parse(r))); } catch (e) { storageOK = false; } return blank(); }
  let S = load();
  if (langMerged) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage off */ } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; } }
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  function logEvent(type, data) { S.events.push(Object.assign({ id: uid(), type, at: Date.now() }, data)); if (S.events.length > 1500) S.events = S.events.slice(-1500); }

  // ---------------- i18n helpers ----------------
  let onb = null, route = 'today', P = null, ui$ = {};
  const uiLang = () => (S.prefs ? S.prefs.ui : (onb && onb.ui)) || 'en';
  // One language for the whole app: lessons, explanations and meanings follow the chosen language.
  const exLang = () => uiLang();
  function t(k, v) { let s = (T[uiLang()] && T[uiLang()][k]) || T.en[k] || k; if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; }
  const tu = o => o ? (o[uiLang()] || o.en) : '';
  const tx = o => o ? (o[exLang()] || o.en) : '';
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const frt = s => h(String(s).replace(/ ([!?;:»])/g, '\u202F$1').replace(/« /g, '«\u202F'));
  const now = () => Date.now();
  const today = () => E.localDateKey(now(), S.prefs && S.prefs.tz);
  const fmtMin = ms => { const m = Math.round(ms / 60000); return m < 60 ? t('fmt.min', { n: m }) : t('fmt.hmin', { h: Math.floor(m / 60), m: m % 60 }); };
  const fmtDate = (ms, opts) => new Intl.DateTimeFormat(uiLang() === 'vi' ? 'vi-VN' : 'en-GB', Object.assign({ day: 'numeric', month: 'short', timeZone: (S.prefs && S.prefs.tz) || undefined }, opts || {})).format(new Date(ms));
  const fmtDue = ms => { const d = ms / 864e5; if (ms < 3600e3) return t('fmt.lt1h'); if (d < 1) return t('fmt.hours', { n: Math.round(ms / 3600e3) }); if (d < 31) return t('fmt.days', { n: Math.round(d) }); return t('fmt.months', { n: Math.round(d / 30) }); };

  // ---------------- Icons ----------------
  const ICON = {
    today: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z', assess: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 14l2 2 4-4', journey: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zm0 0v14m6-12v14',
    study: 'M8 5v14l11-7z', practice: 'M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z', grammar: 'M4 5h16M4 10h16M4 15h10M4 20h7',
    vocabulary: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zm0 13a3 3 0 0 1 3-3h11', pronunciation: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
    reading: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zm20 0h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z', listening: 'M3 14v-2a9 9 0 0 1 18 0v2M3 14h3v6H3zm15 0h3v6h-3z',
    writing: 'M4 20h4L19 9l-4-4L4 16zm9-13 4 4', speaking: 'M4 5h16v11H9l-5 4z', mistakes: 'M12 3 2 20h20zM12 10v4m0 3v.01',
    delf: 'M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7zm-3 9 2 2 4-4', progress: 'M4 20V10m6 10V4m6 16v-7m4 7H2', preferences: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM3 12h2m14 0h2M12 3v2m0 14v2',
    profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0', play: 'M8 5v14l11-7z', next: 'M9 6l6 6-6 6', check: 'M5 12.5 10 17.5 19 7', calendar: 'M4 6h16v14H4zM4 10h16M8 3v5m8-5v5', carnet: 'M9 3h6v6l3 3v3H6v-3l3-3zM4 18h16v3H4z', slow: 'M8 5v14l11-7zM4 5v14', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0',
  };
  const icon = (n, label) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${h(label)}"` : 'aria-hidden="true"'}><path d="${ICON[n]}"/></svg>`;

  // ---------------- Audio (Web Speech API) ----------------
  const AU = { ok: 'speechSynthesis' in window, voices: [], voice: null, checked: false };
  function pickVoice() {
    if (!AU.ok) return;
    AU.voices = speechSynthesis.getVoices().filter(v => /^fr([-_]|$)/i.test(v.lang));
    const pref = S.prefs && S.prefs.voice;
    AU.voice = AU.voices.find(v => v.name === pref) || AU.voices.find(v => /^fr[-_]FR/i.test(v.lang)) || AU.voices[0] || null;
  }
  if (AU.ok) {
    pickVoice();
    speechSynthesis.onvoiceschanged = () => { const had = !!AU.voice; pickVoice(); if (!had && AU.voice) render(); };
    setTimeout(() => { AU.checked = true; pickVoice(); render(); }, 1800);
  } else AU.checked = true;
  function utter(text, slow) { const u = new SpeechSynthesisUtterance(String(text).replace(/^—\s*/, '')); u.voice = AU.voice; u.lang = AU.voice.lang; u.rate = slow ? 0.6 : 0.92; return u; }
  function speak(list, slow) { if (!AU.voice) return; speechSynthesis.cancel(); [].concat(list).forEach(x => speechSynthesis.speak(utter(x, slow))); }
  const audioRef = new Map(); let audioSeq = 0;
  function audioBtns(text, opts) {
    opts = opts || {};
    if (!AU.voice) return `<span class="small muted">${AU.ok && !AU.checked ? '…' : t('audio.off')}</span>`;
    const id = 'a' + (++audioSeq); audioRef.set(id, text);
    const lbl = opts.label || t('audio.play');
    return `<span class="row"><button class="btn small" data-act="say" data-a="${id}">${icon('play')}<span>${h(lbl)}</span></button>` +
      (opts.noSlow ? '' : `<button class="btn small ghost" data-act="say" data-a="${id}" data-slow="1">${t('audio.slow')}</button>`) + `</span>`;
  }

  // Small « listen » button next to a French word or example in grammar tables (owner request 2026-12-10).
  function sayMini(text) {
    if (!AU.voice || !text) return '';
    const id = 'a' + (++audioSeq); audioRef.set(id, text);
    return `<button class="btn small say-mini" data-act="say" data-a="${id}" aria-label="${h(t('audio.listenTo', { w: text }))}" title="${h(t('audio.listen'))}">${icon('play')}</button>`;
  }

  // ---------------- Recording (MediaRecorder) ----------------
  const REC = { ok: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), active: null, rec: null, urls: {}, error: null };
  async function recStart(key) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream); const chunks = [];
      r.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      r.onstop = () => { stream.getTracks().forEach(x => x.stop()); if (REC.urls[key]) URL.revokeObjectURL(REC.urls[key]); REC.urls[key] = URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })); REC.active = null; render(); };
      r.start(); REC.rec = r; REC.active = key; REC.error = null; render();
    } catch (err) { REC.error = (err && err.name) || 'Error'; REC.active = null; render(); }
  }
  function recStop() { if (REC.rec && REC.rec.state !== 'inactive') REC.rec.stop(); }
  function recUI(key) {
    if (!REC.ok) return `<p class="small muted">${t('rec.unsupported')}</p>`;
    let out = '<div class="rec">';
    if (REC.active === key) out += `<button class="btn small primary" data-act="recStop">${t('rec.stop')}</button><span class="badge-rec" role="status">${t('rec.recording')}</span>`;
    else out += `<button class="btn small" data-act="recStart" data-k="${h(key)}" ${REC.active ? 'disabled' : ''}>${icon('mic')}<span>${REC.urls[key] ? t('rec.again') : t('rec.record')}</span></button>`;
    if (REC.urls[key]) out += `<audio controls src="${REC.urls[key]}" aria-label="${h(t('rec.mine'))}"></audio>`;
    out += '</div>';
    if (REC.error) out += `<p class="small muted">${REC.error === 'NotAllowedError' ? t('rec.denied') : t('rec.error')}</p>`;
    return out;
  }

  // ---------------- Study-time tracking ----------------
  let lastTick = now(), lastInput = now();
  ['click', 'keydown', 'touchstart', 'input'].forEach(ev => addEventListener(ev, () => { lastInput = now(); }, { passive: true }));
  setInterval(() => {
    const n = now();
    if (P && !P.finished && document.visibilityState === 'visible' && n - lastInput < 180000) {
      const dt = Math.min(n - lastTick, 30000); const k = today();
      S.log[k] = (S.log[k] || 0) + dt; save();
    }
    lastTick = n;
  }, 15000);

  // ---------------- Planning ----------------
  const startWeek = () => E.LEVEL_START_WEEK[S.prefs.startLevel] || 1;
  const cardsDue = () => Object.entries(S.cards).filter(([, c]) => (c.reps || c.data) && c.due <= now()).sort((a, b) => a[1].due - b[1].due);
  const openMistakes = () => Object.values(S.mistakes).filter(m => !m.resolved).sort((a, b) => b.count - a.count || b.last - a.last);
  function freshPlan() {
    return E.buildPlan({ budget: S.prefs.minutes, manifest: M, contentDays: DAYS, progress: S.progress, startWeek: startWeek(),
      dueCount: cardsDue().length, openMistakes: openMistakes().length, date: today() });
  }
  function getPlan(rebuild) {
    const d = today();
    if (!S.plans[d] || rebuild) { S.plans[d] = E.mergePlan(S.plans[d], freshPlan()); save(); }
    return S.plans[d];
  }
  const position = () => E.currentPosition(M, DAYS, S.progress, startWeek());
  function taskTitle(tk) {
    if (tk.kind === 'review') return t('task.review');
    if (tk.kind === 'mistakes') return t('task.mistakes');
    if (tk.kind === 'ext') { const f = extSession(tk).focus; return t('ext.session', { n: tk.n + 1, focus: f.topic ? t('topic.' + f.topic) : t('comp.' + f.comp) }); }
    if (tk.kind === 'placement') return t('place.band', { level: LEVEL_LABEL[PLACEMENT.bands[tk.band].level] });
    if (tk.kind === 'lesson') return tu(ACT[tk.actId].act.title);
    return t('task.unavailable');
  }

  // ---------------- Player ----------------
  const dkey = d => d.t + ':' + (d.id || d.card || '') + (d.n ? ':' + d.n : '');
  function buildSteps(item) {
    if (item.kind === 'review') return cardsDue().slice(0, 20).map(([k]) => ({ t: 'flash', card: k }));
    if (item.kind === 'difficult') return Object.entries(S.cards).filter(([, c]) => c.reps && (c.lapses > 0 || c.d >= 7)).slice(0, 20).map(([k]) => ({ t: 'flash', card: k }));
    if (item.kind === 'mistakes') return openMistakes().filter(m => STEP[m.id]).slice(0, 8).map(m => ({ t: 'redo', id: m.id }));
    if (item.kind === 'ext') return extSession(item).ids.filter(id => STEP[id]).map(id => ({ t: S.mistakes[id] && !S.mistakes[id].resolved ? 'redo' : 'step', id }));
    if (item.kind === 'placement') return PLACEMENT.bands[item.band].items.map(x => ({ t: 'step', id: x.step.id }));
    const a = ACT[item.actId].act; let st = [];
    // A scored test shows the day's own steps only: no flashcards, no mistake redos, no summary.
    if (P && (P.assess || P.mock)) return a.steps.map(s => ({ t: 'step', id: s.id }));
    if (a.words) st = a.words.map(w => ({ t: 'flash', card: w, learn: true }));
    if (a.type === 'consolidation') st = st.concat(openMistakes().filter(m => STEP[m.id] && STEP[m.id].dayId === item.dayId).slice(0, 6).map(m => ({ t: 'redo', id: m.id })));
    st = st.concat(a.steps.map(s => ({ t: 'step', id: s.id })));
    if (a.type === 'consolidation') st.push({ t: 'summary', dayId: item.dayId });
    return st;
  }
  let loading = false, loadError = false;
  function startPlayer(mode, queue, extra) {
    queue = queue.filter(Boolean);
    if (!queue.length) return;
    const need = weeksForItems(queue).filter(n => n && WEEKS.has(n) && !LOADED.has(n));
    if (need.length) {
      loading = true; loadError = false; render();
      ensureWeeks(need).then(() => { loading = false; startPlayer(mode, queue, extra); }, () => { loading = false; loadError = true; render(); });
      return;
    }
    loadError = false;
    P = { mode, queue, qi: 0, si: 0, steps: null, ans: {}, startedAt: now(), date: today(), finished: false };
    if (extra && extra.assess) P.assess = { week: extra.assess.week, dayId: extra.assess.dayId, answers: {}, resultId: null };
    if (extra && extra.mock) P.mock = { id: extra.mock.id, answers: {}, resultId: null };
    if (extra && extra.placement) P.placement = { answers: {}, resultId: null };
    P.steps = buildSteps(P.queue[0]);
    while (!P.steps.length && P.qi < P.queue.length - 1) { P.qi++; P.steps = buildSteps(P.queue[P.qi]); }
    if (!P.steps.length) { P = null; return; }
    persistP(); render(); focusMain();
  }
  function persistP() { S.active = P && !P.finished ? P : null; save(); }
  function curItem() { return P.queue[P.qi]; }
  function completeItem(item) {
    if (item.kind === 'lesson') {
      const pr = S.progress[item.dayId] || (S.progress[item.dayId] = { done: {}, started: now() });
      pr.done[item.actId] = now();
      if (E.dayComplete(DAYS[item.dayId], S.progress) && !S.completedDays[item.dayId]) { S.completedDays[item.dayId] = now(); logEvent('day_completed', { dayId: item.dayId }); }
    }
    if (item.kind === 'ext') extSession(item).done = now();
    const plan = S.plans[P.date];
    if (plan && item.taskKey) { const tk = plan.tasks.find(x => x.key === item.taskKey); if (tk) tk.done = true; }
    logEvent('activity_completed', { kind: item.kind, actId: item.actId || null });
  }
  function nextStep() {
    if (P.si < P.steps.length - 1) { P.si++; }
    else {
      completeItem(curItem());
      // Placement stops at the first level not passed.
      const stop = P.placement && curItem().kind === 'placement' && !E.placementBand(PLACEMENT.bands[curItem().band], PLACEMENT.passMark, P.placement.answers).passed;
      if (P.qi < P.queue.length - 1 && !stop) {
        P.qi++; P.si = 0; P.steps = buildSteps(curItem());
        if (!P.steps.length) return nextStep();
      } else { P.finished = true; if (P.assess) saveAssessment(); if (P.mock) saveMock(); if (P.placement) savePlacement(); }
    }
    checkRewards();
    persistP(); render(); focusMain();
  }
  // Scores a finished test from its first answers and stores the result. The missed items are already in the
  // Mistake Notebook (recordAttempt), so the daily plan's mistake review picks them up.
  function saveAssessment() {
    const r = E.scoreAssessment(E.gradedItems(DAYS[P.assess.dayId]), P.assess.answers);
    const res = Object.assign({ id: uid(), week: P.assess.week, dayId: P.assess.dayId, at: now() }, r);
    S.assessments.push(res); P.assess.resultId = res.id;
    logEvent('assessment_completed', { week: res.week, pct: res.pct, passed: res.passed });
  }
  // Personal review weeks (E.buildExtension): built on request from a scored test that missed its target.
  const extSession = it => { const x = S.extensions.find(e => e.id === it.ext); return (x && x.sessions[it.n]) || { ids: [], focus: {} }; };
  function makeExtension(resultId) {
    const r = S.assessments.find(x => x.id === resultId);
    const a = r && E.assessmentWeeks(M).find(w => w.week === r.week);
    if (!a) return Promise.resolve(null);
    const scope = E.assessmentScope(r.week, a.tag);
    return ensureWeeks(scope).then(() => {
      const items = [];
      Object.values(DAYS).forEach(d => { if (scope.indexOf(d.week) === -1 || d.outline) return;
        d.activities.forEach(ac => ac.steps.forEach(s => { if (s.kind === 'ex' && E.GRADED.indexOf(s.ex.type) !== -1) items.push({ id: s.id, topic: s.ex.topic, comp: s.ex.competency, week: d.week }); })); });
      const sessions = E.buildExtension(r, items, openMistakes().map(m => m.id));
      if (!sessions.length) return null;
      const rec = { id: uid(), from: r.id, week: r.week, at: now(), sessions };
      S.extensions.push(rec); save();
      logEvent('extension_created', { week: r.week, sessions: sessions.length });
      return rec;
    });
  }
  function savePlacement() {
    const rec = Object.assign({ id: uid(), at: now() }, E.placementResult(PLACEMENT, P.placement.answers));
    S.placements.push(rec); P.placement.resultId = rec.id;
    logEvent('placement_completed', { level: rec.level });
  }
  // A practice mock exam: listening and reading scored from first answers; writing and speaking stay
  // empty until the learner self-scores them (actions.saveMockSelf).
  const gradedIn = actId => ACT[actId].act.steps.filter(s => s.kind === 'ex' && E.GRADED.indexOf(s.ex.type) !== -1).map(s => s.id);
  function saveMock() {
    const m = E.MOCKS.find(x => x.id === P.mock.id);
    const rec = { id: uid(), mock: m.id, at: now(), writing: null, speaking: null };
    ['listening', 'reading'].forEach(k => { rec[k] = E.mockPart(gradedIn(m.parts[k]), P.mock.answers); });
    S.mocks.push(rec); P.mock.resultId = rec.id;
    logEvent('mock_completed', { mock: m.id, listening: rec.listening.score, reading: rec.reading.score });
  }
  function focusMain() { requestAnimationFrame(() => { const m = document.getElementById('main'); if (m) { m.focus({ preventScroll: true }); window.scrollTo(0, 0); } }); }

  function recordAttempt(step, ok, givenText, isRedo) {
    const ex = step.ex, comp = ex.competency;
    const st = S.stats[comp] || (S.stats[comp] = { a: 0, c: 0, sessions: [] });
    st.a++; if (ok) st.c++;
    const d = today(); if (st.sessions.indexOf(d) === -1) st.sessions.push(d);
    logEvent('attempt', { step: step.id, ok, given: givenText });
    const m = S.mistakes[step.id];
    if (!ok) S.mistakes[step.id] = { id: step.id, count: (m ? m.count : 0) + 1, last: now(), given: givenText, resolved: null, topic: ex.topic, comp };
    else if (m && !m.resolved && isRedo) m.resolved = now();
  }
  function correctText(ex) {
    if (ex.type === 'mcq') return optText(ex, ex.answer);
    if (ex.type === 'text') return ex.accepted[0];
    if (ex.type === 'order') return ex.answer.join(' ');
    return '';
  }
  const optText = (ex, i) => (exLang() === 'vi' && ex.optionsVi ? ex.optionsVi[i] : ex.options[i]);
  function submit(desc, given) {
    const k = dkey(desc), step = STEP[desc.id].step, ex = step.ex;
    if (P.ans[k] && P.ans[k].final) return;
    let res, shown;
    if (ex.type === 'mcq') { res = given === ex.answer ? 'correct' : 'incorrect'; shown = ex.options[given]; }
    else if (ex.type === 'text') { res = E.gradeText(given, ex.accepted); shown = given; }
    else if (ex.type === 'order') { res = E.gradeOrder(given, ex.answer, ex.alts); shown = given.join(' '); }
    if (res === 'empty') return;
    P.ans[k] = Object.assign(P.ans[k] || {}, { given, res, final: true });
    // Placement answers are not lesson practice: they do not count as competency evidence or fill the Mistake Notebook.
    if (!P.placement) recordAttempt(step, res === 'correct', shown, desc.t === 'redo');
    else if (!(desc.id in P.placement.answers)) P.placement.answers[desc.id] = res === 'correct';
    if (P.assess && STEP[desc.id].dayId === P.assess.dayId && !(desc.id in P.assess.answers)) P.assess.answers[desc.id] = res === 'correct';
    if (P.mock && !(desc.id in P.mock.answers)) P.mock.answers[desc.id] = res === 'correct';
    persistP(); render();
    requestAnimationFrame(() => { const f = document.querySelector('.fb'); if (f) f.focus(); });
  }

  // Weeks the saved state needs at startup: the current lesson, flashcards, mistakes and any unfinished session.
  function startupWeeks() {
    const w = [];
    if (S.prefs) { const p = position(); if (p) w.push(p.week); }
    Object.keys(S.cards).forEach(k => w.push(weekOfCard(k)));
    Object.keys(S.mistakes).forEach(k => w.push(weekOfStep(k)));
    if (S.active && S.active.queue) w.push(...weeksForItems(S.active.queue));
    return w;
  }
  const safeBaseline = () => { try { rewardsBaseline(); } catch (e) { /* motivation layer must never block learning */ } };
  const ready = ensureWeeks(startupWeeks()).catch(() => { loadError = true; }).then(safeBaseline);
  // Replaces all saved progress (restore from file), then loads the weeks the new state needs.
  // ---------------- « Le Carnet de France » stamp frame (design handoff 2026-12-04) ----------------
  // One frame for every stamp: double ring, inner guide ring, -8° tilt, « LINGUA · ACADEMY · FRANÇAIS · PARIS · »
  // on a radius-35 path, the motif from LINGUA_STAMP_ART in the middle. Each call gets its own path id, so the same
  // stamp can appear twice on a page. The level ribbon takes only allowlisted labels. Decorative: the card text names it.
  const ART = window.LINGUA_STAMP_ART || {};
  const STAMP_LABELS = ['A1', 'A2', 'B1', 'B2', 'DELF'];
  let stampSeq = 0;
  function stampFrame(key, opts) {
    opts = opts || {};
    const locked = !!opts.locked, a = ART[locked ? 'locked' : key] || ART.locked;
    if (!a) return '';
    const id = 'ld-' + (++stampSeq), dash = locked ? ' stroke-dasharray="2 3"' : '';
    const label = STAMP_LABELS.indexOf(opts.label) !== -1 ? opts.label : '';
    let sym = a.sym.replace('{{LABEL}}', label);
    if (label === 'DELF') sym = sym.replace('font-size="7" font-weight="700">DELF', 'font-size="5.6" font-weight="700" letter-spacing=".2">DELF');
    return `<svg class="stamp-art${locked ? ' is-locked' : ''}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><path id="${id}" d="M50 85a35 35 0 1 1 0-70a35 35 0 1 1 0 70z"/></defs>
      <g transform="rotate(-8 50 50)"${locked ? ' opacity="0.55"' : ''}><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="50" cy="50" r="47" stroke-width="2.2"${dash}/><circle cx="50" cy="50" r="43.5" stroke-width="1.5"${dash}/><circle cx="50" cy="50" r="32" stroke-width="1.5"${dash}/>
      <g stroke-width="${a.sw || 1.75}">${sym}</g></g>
      <text fill="currentColor" font-size="7" font-weight="600" class="s-ring"><textPath href="#${id}" startOffset="0.8%" textLength="215" lengthAdjust="spacing">LINGUA · ACADEMY · FRANÇAIS · PARIS ·</textPath></text></g></svg>`;
  }

  // ---------------- Motivation without pressure (owner decision 2026-12-04) ----------------
  // Stamps, weekly goal and daily quests are all derived from recorded work (E.studyDays, E.earnedStamps…).
  // Celebrations are shown once (rewards.seen) and never block anything; nothing is ever taken away.
  const PARTS = { w1: [1, 1], a1: [1, 12], a2: [13, 24], b1: [25, 40], b2: [41, 48], delf: [49, 52] };
  const partIds = {}; Object.keys(PARTS).forEach(k => { const [a, b] = PARTS[k]; partIds[k] = Object.values(DAYS).filter(d => d.week >= a && d.week <= b).map(d => d.id); });
  const rewardsOf = () => { const r = S.rewards || (S.rewards = {}); r.stamps = r.stamps || {}; r.culture = r.culture || {}; r.seen = r.seen || {}; r.queue = r.queue || []; return r; };
  const CULTURE = (C.stamps && C.stamps.list) || [];
  const studyDaySet = () => E.studyDays(S, S.prefs && S.prefs.tz);
  const weekGoal = () => E.weekGoalOf(S.prefs);
  // « Your path to B2 » (E.levelPath): built from day outlines only, so no week file needs to be loaded.
  const PATH_DAYS = Object.values(DAYS).map(d => ({ id: d.id, week: d.week }));
  const PATH_GRAMMAR = Object.values(DAYS).flatMap(d => d.activities.filter(a => a.grammarTopic).map(a => ({ dayId: d.id, actId: a.id, week: d.week })));
  function levelPathNow() {
    return E.levelPath({ weeks: M.weeks, days: PATH_DAYS, grammarActs: PATH_GRAMMAR, vocabWeek: C.vocabWeek || {}, progress: S.progress, completedDays: S.completedDays,
      cards: S.cards, assessSummary: E.assessmentSummary(S.assessments), startWeek: startWeek(), weekGoal: weekGoal(), now: now() });
  }
  function rewardsCtx(days) { return { parts: partIds, total: TOTAL_SESSIONS, studyDays: days.size, weeksAtGoal: E.weeksAtGoal(days, weekGoal()) }; }
  /** Records new stamps and queues celebrations. quiet: record without celebrating (first run for existing learners). */
  function checkRewards(quiet) {
    if (!S.prefs) return [];
    const r = rewardsOf(), days = studyDaySet(), fresh = [];
    E.earnedStamps(S, rewardsCtx(days)).forEach(id => { if (!r.stamps[id]) { r.stamps[id] = now(); fresh.push(id); } });
    // Cultural stamps: kept apart from achievements (own record and count); the first date is never overwritten.
    const freshCulture = [];
    E.earnedCulture(S, CULTURE).forEach(id => { if (!r.culture[id]) { r.culture[id] = now(); freshCulture.push(id); } });
    if (!quiet && P && freshCulture.length) P.cultureStamps = (P.cultureStamps || []).concat(freshCulture);
    const events = [];
    const wk = E.weekStatus(days, weekGoal(), today());
    if (wk.met) events.push({ key: 'goal:' + wk.keys[0], kind: 'goal', n: wk.done });
    const q = E.dailyQuests(getPlan(), S, today(), S.prefs.tz);
    if (q.all) events.push({ key: 'quests:' + today(), kind: 'quests' });
    M.weeks.forEach(w => { const ids = Object.values(DAYS).filter(d => d.week === w.week).map(d => d.id); if (ids.length && ids.every(id => S.completedDays[id])) events.push({ key: 'week:' + w.week, kind: 'week', w: w.week }); });
    events.forEach(ev => { if (r.seen[ev.key] || r.queue.some(x => x.key === ev.key)) return; if (quiet) r.seen[ev.key] = now(); else r.queue.push(ev); });
    if (r.queue.length > 6) r.queue = r.queue.slice(-6);
    if (!quiet && P && fresh.length) P.stamps = (P.stamps || []).concat(fresh);
    return fresh;
  }
  function rewardsBaseline() {
    if (!S.prefs) return;
    const r = rewardsOf();
    if (r.baseline && r.cultureBaseline) return;
    if (!r.baseline) {
      const had = checkRewards(true); r.baseline = true; r.cultureBaseline = true;
      if (had.length) r.queue.push({ key: 'baseline', kind: 'baseline', n: had.length });
    } else {
      // Learners from before « Le Carnet de France »: lessons they already completed give their cultural stamps, quietly.
      const before = Object.keys(r.culture).length; checkRewards(true); r.cultureBaseline = true;
      const n = Object.keys(r.culture).length - before;
      if (n) r.queue.push({ key: 'culture-baseline', kind: 'cultureBaseline', n });
    }
    save();
  }
  function dismissCelebration(key) { const r = rewardsOf(); r.seen[key] = now(); r.queue = r.queue.filter(x => x.key !== key); save(); }

  function replaceState(state) {
    S = withOneLanguage(Object.assign(blank(), state)); P = null; onb = null; save();
    return ensureWeeks(startupWeeks()).catch(() => { loadError = true; }).then(safeBaseline);
  }

  // ---------------- Keeping progress on this device ----------------
  // No account: progress lives in this browser. Ask it to exempt the site from automatic clean-up
  // (granted silently by most browsers for engaged or installed sites). Safari on iPhone/iPad may still clear
  // a website's data after about a week without a visit unless it is added to the Home Screen.
  const storage = { persisted: null,
    iosBrowser: (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
      && !(window.matchMedia && matchMedia('(display-mode: standalone)').matches) && navigator.standalone !== true };
  function askPersist() {
    try {
      if (!navigator.storage || !navigator.storage.persist) return;
      navigator.storage.persisted().then(p => p || navigator.storage.persist())
        .then(v => { storage.persisted = !!v; if (route === 'preferences' && !P) render(); }).catch(() => {});
    } catch (e) { /* not supported */ }
  }
  if (S.prefs) askPersist();

  // ---------------- Offline / installable app ----------------
  // Only the split build served over http(s) registers the service worker (dist/sw.js). Opened from disk, or as the
  // single-file build, the app works as before: from file:// a manifest link or a service worker would only fail.
  const pwa = { supported: 'serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !C.single, ready: false };
  if (pwa.supported) {
    [['manifest', 'manifest.webmanifest'], ['apple-touch-icon', 'icon-180.png']].forEach(([rel, href]) => {
      const l = document.createElement('link'); l.rel = rel; l.href = href; document.head.appendChild(l);
    });
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready)
      .then(() => { pwa.ready = true; if (route === 'preferences' && !P) render(); }).catch(() => {});
  }

  // ---------------- Exports for the view module ----------------
  window.__LA = {
    get loading() { return loading; }, get loadError() { return loadError; }, set loadError(v) { loadError = v; }, ready, ensureWeeks, LOADED, WEEKS, replaceState, pwa, storage, askPersist,
    get S() { return S; }, set S(v) { S = v; }, get P() { return P; }, set P(v) { P = v; }, get onb() { return onb; }, set onb(v) { onb = v; },
    get route() { return route; }, set route(v) { route = v; }, ui$, C, E, M, DAYS, STEP, ACT, VOCAB, LEVELS, LEVEL_LABEL, TOTAL_SESSIONS, AU, REC,
    get storageOK() { return storageOK; }, save, blank, uid, logEvent, t, tu, tx, h, frt, now, today, fmtMin, fmtDate, fmtDue, icon, audioBtns, audioRef, speak, pickVoice,
    recStart, recStop, recUI, sayMini, startWeek, stampFrame, ART, checkRewards, rewardsBaseline, dismissCelebration, studyDaySet, weekGoal, levelPathNow, rewardsCtx, rewardsOf, cardsDue, openMistakes, getPlan, position, taskTitle, dkey, buildSteps, startPlayer, persistP, curItem, makeExtension, extSession,
    nextStep, focusMain, recordAttempt, correctText, optText, submit, exLang, uiLang,
  };
  function render() { if (window.__LA.render) window.__LA.render(); }
})();
