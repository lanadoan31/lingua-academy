(function () {
  'use strict';
  const A = window.__LA;
  const { t, tu, tx, h, frt, icon, E, M, DAYS, ACT, STEP, VOCAB, LEVELS, LEVEL_LABEL, TOTAL_SESSIONS } = A;
  const ROUTES = ['today', 'journey', 'study', 'practice', 'grammar', 'vocabulary', 'pronunciation', 'reading', 'listening', 'writing', 'speaking', 'mistakes', 'assess', 'delf', 'progress', 'carnet', 'preferences', 'profile'];
  const NAV = [['learn', ['today', 'journey', 'study']], ['practice', ['grammar', 'vocabulary', 'pronunciation', 'reading', 'listening', 'writing', 'speaking']], ['review', ['mistakes', 'assess', 'progress', 'carnet']], ['exam', ['delf']], ['account', ['preferences']]];
  const TABS = ['today', 'journey', 'practice', 'progress', 'profile'];
  const TAB_OF = { study: 'today', grammar: 'practice', vocabulary: 'practice', pronunciation: 'practice', reading: 'practice', listening: 'practice', writing: 'practice', speaking: 'practice', mistakes: 'practice', assess: 'progress', carnet: 'progress', delf: 'profile', preferences: 'profile' };
  const DOW = [1, 2, 3, 4, 5, 6, 0];
  const S = () => A.S;
  const tz = () => (S().prefs && S().prefs.tz) || undefined;

  // ---------------- Shell ----------------
  function shell(content) {
    const r = A.route, tab = TAB_OF[r] || r;
    const side = `<aside class="side" aria-label="${h(t('nav.label'))}"><div class="brand">Lingua Academy<small>${t('brand.edition')}</small></div>
      <nav class="nav">${NAV.map(([g, items]) => `<div class="nav-group"><span>${t('navg.' + g)}</span>${items.map(i => `<a href="#${i}" ${r === i ? 'aria-current="page"' : ''}>${icon(i)}<span>${t('nav.' + i)}</span></a>`).join('')}</div>`).join('')}</nav></aside>`;
    const tabs = `<nav class="tabbar" aria-label="${h(t('nav.label'))}">${TABS.map(i => `<a href="#${i}" ${tab === i ? 'aria-current="page"' : ''}>${icon(i)}<span>${t('tab.' + i)}</span></a>`).join('')}</nav>`;
    const warn = A.storageOK ? '' : `<p class="notice" role="alert">${t('storage.off')}</p>`;
    return `<a class="sr" href="#main">${t('nav.skip')}</a><div class="shell">${side}<main id="main" class="main" tabindex="-1">${warn}${content}</main></div>${tabs}`;
  }
  const pageHead = (title, intro) => `<h1>${h(title)}</h1>${intro ? `<p class="muted" style="max-width:66ch">${intro}</p>` : ''}`;

  // ---------------- Helpers ----------------
  const levelOf = () => S().prefs.startLevel;
  function availableDays() { return Object.keys(DAYS).length; }
  function completedDays() { return Object.keys(S().completedDays).length; }
  function dayStatus(id) {
    const c = DAYS[id];
    if (!c) return 'unavailable';
    const pr = S().progress[id];
    const open = A.openMistakes().filter(m => STEP[m.id] && STEP[m.id].dayId === id).length;
    if (E.dayComplete(c, S().progress)) return open >= 3 ? 'revision' : 'completed';
    if (pr && Object.keys(pr.done || {}).length) return 'inprogress';
    return 'notstarted';
  }
  const statusTag = st => `<span class="tag ${st === 'completed' || st === 'available' ? 'ok' : st === 'unavailable' ? 'off' : st === 'revision' ? 'warn' : st === 'inprogress' ? 'gold' : ''}">${t('status.' + st)}</span>`;
  function weekTitle(w) { return tu(w.title); }
  function lessonQueue(dayId) {
    const d = DAYS[dayId], done = (S().progress[dayId] || {}).done || {};
    const rest = d.activities.filter(a => !done[a.id]);
    return (rest.length ? rest : d.activities).map(a => ({ kind: 'lesson', dayId, actId: a.id }));
  }
  function minutesOn(dateKey) { return (S().log[dateKey] || 0); }
  function lastDays(n) {
    const out = []; const base = Date.now();
    for (let i = n - 1; i >= 0; i--) { const ms = base - i * 864e5; out.push({ key: E.localDateKey(ms, tz()), ms }); }
    return out;
  }
  const totalMs = () => Object.values(S().log).reduce((a, b) => a + b, 0);
  function readiness() { return E.delfReadiness({ level: levelOf(), b2MilestonePassed: !!(assessSum()[48] || {}).passed, mocks: S().mocks.map(E.mockTotals).filter(m => m.complete), external: S().external.map(e => ({ skill: e.skill, date: e.date })), now: Date.now() }); }

  // ---------------- Today ----------------
  function viewToday() {
    const plan = A.getPlan(), pos = plan.position;
    const fd = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz() }).format(new Date());
    const p = S().prefs;
    let out = `<section class="hero"><p class="hero-date" lang="fr">${h(fd)}</p><h1 lang="fr">Bonjour${p.name ? ', ' + h(p.name) : ''}.</h1>
      <p class="muted">${t('today.sub', { level: LEVEL_LABEL[p.startLevel], target: LEVEL_LABEL[p.target], week: pos ? pos.week : '—' })}</p></section>`;
    out += celebrationBanner();
    const bk = S().backup || {};
    if (!S().active && E.backupDue({ completed: Object.values(S().completedDays), lastAt: bk.lastAt, snoozedUntil: bk.snoozedUntil, now: Date.now() }))
      out += `<div class="card" style="margin-top:1.4rem"><div class="label">${t('backup.label')}</div><h3 style="margin:.2rem 0">${t('backup.title')}</h3><p class="small muted">${t('backup.body')}</p>
        <div class="row"><button class="btn primary" data-act="exportProgress">${t('pref.export')}</button><button class="btn" data-act="backupLater">${t('backup.later')}</button></div></div>`;
    if (A.storage.iosBrowser && !bk.tipSeen) out += `<div class="notice" style="margin-top:1.4rem">${t('storage.ios')} <button class="btn small" data-act="iosTipDone">${t('backup.gotIt')}</button></div>`;
    if (p.placementRequested && !S().placements.length && !S().active) out += `<div class="card" style="margin-top:1.4rem;border-color:var(--gold)"><div class="label">${t('place.label')}</div><h3 style="margin:.2rem 0">${t('place.title')}</h3><p class="small muted">${t('place.body')}</p><button class="btn primary" data-act="startPlacement">${t('place.start')}</button></div>`;
    if (S().active) {
      const act = S().active, item = act.queue[act.qi];
      out += `<div class="card" style="margin-top:1.4rem;border-color:var(--gold)"><div class="spread"><div><div class="label">${t('today.resumeLabel')}</div><h3 style="margin:.2rem 0 0">${h(A.taskTitle(item))}</h3><div class="small muted">${t('player.step', { a: act.si + 1, b: act.steps.length })}</div></div>
        <button class="btn primary" data-act="resume">${t('today.resume')}</button></div></div>`;
    }
    out += pathCard();
    out += `<div class="grid g2 section"><div class="card">${planCard(plan, true)}</div><div class="grid" style="align-content:start">
      ${questsCard(plan)}
      ${goalCard()}
      ${statCard(t('today.due'), A.cardsDue().length, A.cardsDue().length ? `<button class="btn small" data-act="startReview">${t('vocab.reviewNow')}</button>` : `<span class="small muted">${Object.keys(S().cards).length ? t('today.noDue') : t('today.noCards')}</span>`)}
      ${statCard(t('today.time'), A.fmtMin(totalMs()), `<span class="small muted">${t('today.todayTime', { m: A.fmtMin(minutesOn(A.today())) })}</span>`)}
    </div></div>`;
    out += `<div class="grid g3 section">
      <div class="card"><div class="label">${t('today.journey')}</div><div class="kpi">${completedDays()} <span class="small muted">/ ${TOTAL_SESSIONS}</span></div>
        <div class="bar" style="margin:.6rem 0"><i style="width:${(completedDays() / TOTAL_SESSIONS * 100).toFixed(1)}%"></i></div><p class="small muted">${t('today.available', { n: availableDays() })}</p></div>
      <div class="card"><div class="label">${t('today.exam')}</div><h3 style="margin:.3rem 0">${t('ready.' + readiness())}</h3><p class="small muted">${t('today.examNote')}</p><a href="#delf" class="small">${t('today.openDelf')}</a></div>
      <div class="card"><div class="label">${t('today.revise')}</div>${reviseList()}</div>
      ${nextAssessCard()}
      ${p.examDate ? `<div class="card"><div class="label">${t('today.countdown')}</div><div class="kpi">${Math.max(0, Math.ceil((new Date(p.examDate) - Date.now()) / 864e5))}</div><p class="small muted">${t('today.daysLeft', { d: A.fmtDate(new Date(p.examDate).getTime(), { year: 'numeric' }) })}</p></div>` : ''}
    </div>`;
    return out;
  }
  // ---------------- Scored assessments ----------------
  const assessSum = () => E.assessmentSummary(S().assessments);
  const ASSESS = () => E.assessmentWeeks(M);
  // A week's test opens once its days 1–5 are complete (or its day 6 already is).
  const assessOpen = a => a.prepDays.every(id => S().completedDays[id]) || !!S().completedDays[a.dayId];
  const pct = x => Math.round(x * 100) + '%';
  function assessTitle(a) { return t('assess.weekTitle', { n: a.week, tag: t('tag.' + a.tag) }); }
  function nextAssessCard() {
    const sum = assessSum(), pos = A.position();
    const next = ASSESS().find(a => !(sum[a.week] || {}).passed && (!pos || a.week >= pos.week || assessOpen(a)));
    let body;
    if (!next) body = `<h3 style="margin:.3rem 0">${t('assess.allPassed')}</h3>`;
    else body = `<h3 style="margin:.3rem 0">${h(assessTitle(next))}</h3><p class="small muted">${assessOpen(next) ? t('assess.open') : t('assess.lockedShort', { n: next.week })}</p>`;
    return `<div class="card"><div class="label">${t('today.assessment')}</div>${body}<a href="#assess" class="small">${t('assess.openPage')}</a></div>`;
  }
  function resultCard(r) {
    const skills = Object.entries(r.skills);
    return `<div class="card"><div class="spread"><h3 style="margin:0">${h(t('assess.weekTitle', { n: r.week, tag: t('tag.' + (ASSESS().find(a => a.week === r.week) || {}).tag) }))}</h3>
      <span class="tag ${r.passed ? 'ok' : r.complete ? 'warn' : 'off'}">${r.passed ? t('assess.passed') : r.complete ? t('assess.notYet') : t('assess.incomplete')}</span></div>
      <div class="kpi" style="margin:.6rem 0">${pct(r.pct)} <span class="small muted">${t('assess.items', { c: r.c, a: r.a })}</span></div>
      <div class="scroll-x"><table><thead><tr><th>${t('prog.skill')}</th><th>${t('assess.score')}</th></tr></thead><tbody>${skills.map(([k, v]) => `<tr><td>${t('comp.' + k)}</td><td>${v.c}/${v.a} · ${pct(v.pct)}</td></tr>`).join('')}</tbody></table></div>
      ${r.weak.length ? `<p style="margin:.8rem 0 .3rem">${t('assess.weak')}</p><ul style="margin:0 0 .6rem;padding-left:1.1rem">${r.weak.slice(0, 5).map(w => `<li>${h(t('topic.' + w.topic))} <span class="small muted">(${w.n})</span></li>`).join('')}</ul>
        <p class="small muted">${t('assess.remedy')}</p><button class="btn small" data-act="startMistakes" ${A.openMistakes().length ? '' : 'disabled'}>${t('assess.reviewNow')}</button>` : ''}
      ${!r.passed ? (S().extensions.some(x => x.from === r.id) ? `<p class="small" style="margin-top:.8rem"><a href="#journey">${t('ext.open')}</a></p>` : `<p style="margin-top:.8rem"><button class="btn small" data-act="buildExt" data-r="${r.id}">${t('ext.build')}</button> <span class="small" role="status" id="ext-msg-${r.id}"></span></p>`) : ''}
      <p class="small muted" style="margin-top:.8rem">${A.fmtDate(r.at, { year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p></div>`;
  }
  function viewAssess() {
    const sum = assessSum();
    let out = pageHead(t('nav.assess'), t('assess.intro', { o: pct(E.ASSESS_PASS.overall), s: pct(E.ASSESS_PASS.perSkill) }));
    out += `<h2 class="section">${t('assess.list')}</h2><div class="scroll-x"><table><thead><tr><th>${t('assess.test')}</th><th>${t('prog.status')}</th><th>${t('assess.best')}</th><th><span class="sr">${t('a11y.action')}</span></th></tr></thead><tbody>`;
    ASSESS().forEach(a => {
      const sm = sum[a.week], open = assessOpen(a), authored = !!DAYS[a.dayId];
      const st = !authored ? statusTag('unavailable') : sm && sm.passed ? `<span class="tag ok">${t('assess.passed')}</span>` : sm ? `<span class="tag warn">${t('assess.notYet')}</span>` : open ? `<span class="tag gold">${t('assess.open')}</span>` : `<span class="tag">${t('assess.locked')}</span>`;
      const btn = authored && open ? `<button class="btn small ${sm ? '' : 'primary'}" data-act="takeAssess" data-w="${a.week}">${sm ? t('assess.retake') : t('assess.take')}</button>` : authored ? `<span class="small muted">${t('assess.lockedShort', { n: a.week })}</span>` : '';
      out += `<tr><td>${h(assessTitle(a))}<br><span class="small muted">${h(tu(DAYS[a.dayId] ? DAYS[a.dayId].title : ''))}</span></td><td>${st}</td><td>${sm ? pct(sm.best.pct) + ' · ' + t('assess.tries', { n: sm.tries }) : '—'}</td><td>${btn}</td></tr>`;
    });
    out += `</tbody></table></div>`;
    if (S().assessments.length) out += `<h2 class="section">${t('assess.history')}</h2>` + S().assessments.slice().reverse().slice(0, 12).map(resultCard).join('');
    out += `<p class="notice plain small section">${t('assess.honesty')}</p>`;
    return out;
  }
  function statCard(label, kpi, foot) { return `<div class="card"><div class="label">${h(label)}</div><div class="kpi">${h(kpi)}</div><div style="margin-top:.5rem">${foot}</div></div>`; }
  function reviseList() {
    const m = A.openMistakes();
    if (!m.length) return `<p class="small muted" style="margin-top:.4rem">${t('today.reviseEmpty')}</p>`;
    const topics = {}; m.forEach(x => { topics[x.topic] = (topics[x.topic] || 0) + x.count; });
    return `<ul style="margin:.4rem 0 .6rem;padding-left:1.1rem">${Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `<li>${h(t('topic.' + k))} <span class="small muted">(${n})</span></li>`).join('')}</ul><a href="#mistakes" class="small">${t('today.openMistakes')}</a>`;
  }
  function weekBars() {
    const days = lastDays(7), max = Math.max(60 * 60000, ...days.map(d => minutesOn(d.key)));
    const fmt = new Intl.DateTimeFormat(A.uiLang() === 'vi' ? 'vi-VN' : 'en-GB', { weekday: 'narrow', timeZone: tz() });
    return `<div class="week-bars" role="img" aria-label="${h(t('today.weekAria', { list: days.map(d => fmt.format(new Date(d.ms)) + ' ' + Math.round(minutesOn(d.key) / 60000)).join(', ') }))}">${days.map(d => `<div><b style="height:${Math.round(minutesOn(d.key) / max * 80)}px"></b><span>${fmt.format(new Date(d.ms))}</span></div>`).join('')}</div>`;
  }
  function planCard(plan, compact) {
    const tasks = plan.tasks;
    const unavailable = tasks.find(x => x.kind === 'unavailable');
    const startable = tasks.filter(x => !x.done && !x.deferred && x.kind !== 'unavailable');
    let out = `<div class="spread"><h2 style="margin:0">${t('plan.title')}</h2><span class="tag">${t('plan.budget', { n: plan.budget })}</span></div>`;
    if (plan.position) out += `<p class="small muted" style="margin:.3rem 0 .6rem">${t('plan.position', { w: plan.position.week, d: plan.position.day })}${plan.position.available ? ' · ' + h(tu(DAYS[plan.position.id].title)) : ''}</p>`;
    if (unavailable) {
      const p = unavailable.position;
      out += `<div class="notice" style="margin:.6rem 0">${p ? t('plan.unavailable', { w: p.week, d: p.day }) : t('plan.allDone')}</div>`;
    }
    // Every task is its own button (owner request 2026-12-09): learners choose what to do today, in any order.
    // « Start from the plan » below still runs the remaining tasks in order.
    const shown = tasks.filter(x => x.kind !== 'unavailable');
    if (shown.length > 1) out += `<p class="small muted" style="margin:0 0 .2rem">${t('plan.pick')}</p>`;
    out += `<ol class="plan">${shown.map((x, i) => `<li class="${x.done ? 'done' : ''}"><button class="plan-row" data-act="runTask" data-k="${h(x.key)}"><span class="n" aria-hidden="true">${x.done ? '✓' : i + 1}</span>
      <span class="plan-txt"><span class="plan-title">${h(A.taskTitle(x))}</span><span class="small muted">${x.done ? t('plan.doneAgain') : x.deferred ? t('plan.deferred') : x.optional ? t('plan.optional') : t('plan.required')}</span></span>
      <span class="small muted">${x.minutes ? t('fmt.min', { n: x.minutes }) : ''}</span><span class="plan-go" aria-hidden="true">${A.icon('next')}</span></button></li>`).join('')}</ol>`;
    out += `<p class="small muted">${t('plan.total', { n: plan.requiredMinutes, b: plan.budget })}</p>`;
    if (startable.length) out += `<button class="btn primary" data-act="startPlan">${S().active ? t('plan.restart') : t('plan.start')}</button>`;
    else if (!unavailable) out += `<p class="fb ok">${t('plan.complete')}</p>`;
    else out += `<div class="row">${Object.keys(DAYS).map(id => `<button class="btn" data-act="openDay" data-id="${id}">${t('plan.revisit', { title: tu(DAYS[id].title) })}</button>`).join('')}</div>`;
    return out;
  }

  // ---------------- Daily study ----------------
  function viewStudy() {
    const plan = A.getPlan();
    return pageHead(t('nav.study'), t('study.intro')) + `<div class="card" style="max-width:760px">${planCard(plan, false)}</div>
      <div class="row section"><button class="btn" data-act="replan">${t('study.replan')}</button></div>
      <p class="small muted" style="max-width:66ch;margin-top:1rem">${t('study.note')}</p>`;
  }

  // ---------------- Journey ----------------
  function viewJourney() {
    const pos = A.position();
    let out = pageHead(t('nav.journey'), t('journey.intro', { avail: availableDays(), total: TOTAL_SESSIONS }));
    M.stages.forEach(st => {
      const weeks = M.weeks.filter(w => w.stage === st.id);
      const ids = weeks.flatMap(w => w.days.map(d => d.id));
      const av = ids.filter(id => DAYS[id]).length, done = ids.filter(id => S().completedDays[id]).length;
      const openStage = pos ? (pos.week >= st.from && pos.week <= st.to) : st.id === 'a1';
      out += `<details class="stage" ${openStage ? 'open' : ''}><summary><h2>${h(tu(st))}</h2><span class="small muted">${t('journey.weeks', { a: st.from, b: st.to })} · ${t('journey.counts', { av, done, total: ids.length })}</span></summary><div class="weeks">`;
      weeks.forEach(w => {
        const sts = w.days.map(d => dayStatus(d.id));
        const wst = sts.every(s => s === 'unavailable') ? 'unavailable' : sts.every(s => s === 'completed') ? 'completed' : sts.some(s => s === 'inprogress' || s === 'completed') ? 'inprogress' : 'notstarted';
        out += `<details class="week" ${pos && pos.week === w.week ? 'open' : ''}><summary><span class="wk" aria-label="${h(t('journey.week', { n: w.week }))}">${w.week}</span>
          <span><span style="font-weight:600">${h(weekTitle(w))}</span><br><span class="small muted">${h(tu(w.focus))}</span></span>${statusTag(wst)}</summary>
          <div class="week-body">${w.tag ? `<span class="tag gold">${t('tag.' + w.tag)}</span>` : ''}<div class="days">${w.days.map(d => {
            const st2 = dayStatus(d.id);
            return `<div><span>${t('journey.day', { n: d.day })} · ${d.title ? h(tu(d.title)) : t('focus.' + d.focus)}</span><span class="row">${statusTag(st2)}${DAYS[d.id] ? `<button class="btn small" data-act="openDay" data-id="${d.id}">${st2 === 'completed' || st2 === 'revision' ? t('journey.revisit') : t('journey.open')}</button>` : ''}</span></div>`;
          }).join('')}</div></div></details>`;
      });
      out += `</div></details>`;
    });
    const exts = S().extensions;
    out += `<details class="stage" id="extensions" ${exts.length ? 'open' : ''}><summary><h2>${t('journey.extension')}</h2><span class="small muted">${exts.length ? t('journey.extCount', { n: exts.length }) : t('journey.extNone')}</span></summary><p class="muted" style="margin-top:.8rem;max-width:66ch">${t('journey.extBody')}</p>
      ${exts.slice().reverse().map(x => `<div class="card" style="margin-top:.8rem"><h3 style="margin-top:0">${t('ext.title', { w: x.week })}</h3><p class="small muted">${A.fmtDate(x.at, { year: 'numeric' })} · ${t('ext.progress', { d: x.sessions.filter(s => s.done).length, n: x.sessions.length })}</p>
        <ol class="plan">${x.sessions.map((s, n) => `<li class="${s.done ? 'done' : ''}"><span class="n" aria-hidden="true">${s.done ? '✓' : n + 1}</span><div><div>${h(A.taskTitle({ kind: 'ext', ext: x.id, n }))}</div><div class="small muted">${t('ext.items', { n: s.ids.length })}${s.done ? ' · ' + t('ext.done') : ''}</div></div>
          <button class="btn small ${s.done ? '' : 'primary'}" data-act="startExt" data-x="${x.id}" data-n="${n}">${s.done ? t('ext.again') : t('ext.start')}</button></li>`).join('')}</ol></div>`).join('')}</details>`;
    return out;
  }

  // ---------------- Practice hub & modules ----------------
  function actsOf(type) { return Object.values(ACT).filter(x => x.act.type === type); }
  function viewPractice() {
    const mods = ['grammar', 'vocabulary', 'pronunciation', 'reading', 'listening', 'writing', 'speaking', 'mistakes'];
    return pageHead(t('nav.practice'), t('practice.intro')) + `<h2 class="hub-sec">${t('practice.skills')}</h2>${hubList(mods.slice(0, 7))}<h2 class="hub-sec">${t('navg.review')}</h2>${hubList(mods.slice(7))}`;
  }
  // Compact module list (Practice and Profile): small icon tile, name and description, chevron; the whole row is the link.
  function hubList(mods) {
    return `<ul class="hub">${mods.map(m => `<li><a class="hub-card${m === 'mistakes' ? ' alert' : ''}" href="#${m}"><span class="hub-ico">${icon(m)}</span><span class="hub-txt"><h3>${t('nav.' + m)}</h3><p>${t('mod.' + m)}</p></span><span class="hub-go">${icon('next')}</span></a></li>`).join('')}</ul>`;
  }
  function actList(type, extraBtn) {
    const list = actsOf(type);
    if (!list.length) return `<div class="empty">${t('mod.noneYet')}</div>`;
    return list.map(({ act, day }) => {
      const done = ((S().progress[day.id] || {}).done || {})[act.id];
      return `<div class="card"><div class="spread"><div><div class="small muted">${t('journey.week', { n: day.week })} · ${t('journey.day', { n: day.day })}</div><h3 style="margin:.2rem 0">${h(tu(act.title))}</h3>
        <span class="small muted">${t('fmt.min', { n: act.minutes[S().prefs.minutes] })}</span> ${done ? statusTag('completed') : ''}</div>
        <button class="btn" data-act="openAct" data-id="${act.id}">${done ? t('journey.revisit') : t('journey.open')}</button></div></div>`;
    }).join('') + (extraBtn || '');
  }
  // Reading Library: the text of the day (a course text from the weeks already reached) and every text by level.
  const READ_LEVELS = ['pre-a1', 'a1', 'a2', 'b1', 'b2'];
  function readingLibrary() {
    const all = actsOf('reading').sort((x, y) => x.day.week - y.day.week || x.day.day - y.day.day);
    const pos = A.position(), reach = pos ? Math.max(pos.week, 1) : 99;
    const pick = E.textOfDay(all.filter(x => x.day.week <= reach).map(x => ({ actId: x.act.id, week: x.day.week })), A.today());
    let out = '';
    if (pick) {
      const x = ACT[pick.actId], done = ((S().progress[x.day.id] || {}).done || {})[x.act.id];
      out += `<div class="card" style="border-color:var(--gold)"><div class="label">${t('read.today')}</div><h3 style="margin:.3rem 0">${h(tu(x.act.title))}</h3>
        <p class="small muted">${t('journey.week', { n: x.day.week })} · ${t('journey.day', { n: x.day.day })} · ${LEVEL_LABEL[x.day.level] || ''} · ${t('fmt.min', { n: x.act.minutes[S().prefs.minutes] })}${done ? ' · ' + t('status.completed') : ''}</p>
        <button class="btn primary" data-act="openAct" data-id="${x.act.id}">${done ? t('journey.revisit') : t('read.readNow')}</button><p class="small muted" style="margin-top:.6rem">${t('read.todayNote')}</p></div>`;
    }
    out += `<h2 class="section">${t('read.library')}</h2>`;
    READ_LEVELS.forEach(lv => {
      const list = all.filter(x => x.day.level === lv); if (!list.length) return;
      const done = list.filter(x => ((S().progress[x.day.id] || {}).done || {})[x.act.id]).length;
      out += `<details class="stage"><summary><h3 style="margin:0">${LEVEL_LABEL[lv]}</h3><span class="small muted">${t('read.count', { d: done, n: list.length })}</span></summary>
        <ul class="plain" style="margin:.6rem 0 0;padding:0;list-style:none">${list.map(x => `<li class="spread" style="padding:.5rem 0;border-bottom:1px solid var(--line)"><span><span class="small muted">${t('journey.week', { n: x.day.week })} · ${t('journey.day', { n: x.day.day })}</span><br>${h(tu(x.act.title))}</span>
        <button class="btn small" data-act="openAct" data-id="${x.act.id}">${((S().progress[x.day.id] || {}).done || {})[x.act.id] ? t('journey.revisit') : t('journey.open')}</button></li>`).join('')}</ul></details>`;
    });
    return out;
  }
  function plannedList(items) {
    return `<h2 class="section">${t('mod.planned')}</h2><div class="scroll-x"><table><thead><tr><th>${t('mod.topic')}</th><th>${t('mod.availability')}</th></tr></thead><tbody>${items.map(([name, st]) => `<tr><td>${h(name)}</td><td>${statusTag(st)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function viewGrammar() {
    const q = (A.ui$.gq || '').toLowerCase(), lv = A.ui$.gl || 'all';
    const avail = actsOf('grammar');
    const weeks = M.weeks.filter(w => (lv === 'all' || w.level === lv) && (!q || (w.focus.en + ' ' + w.focus.vi + ' ' + w.title.en + ' ' + w.title.vi).toLowerCase().indexOf(q) !== -1));
    let out = pageHead(t('nav.grammar'), t('grammar.intro'));
    out += `<div class="row" style="margin-bottom:1rem"><label class="sr" for="gq">${t('grammar.search')}</label><input type="search" id="gq" data-keep data-q="gq" placeholder="${h(t('grammar.search'))}" value="${h(A.ui$.gq || '')}" style="max-width:340px">
      <span class="row" role="group" aria-label="${h(t('grammar.level'))}">${['all', 'a1', 'a2', 'b1', 'b2'].map(l => `<button class="btn small ${lv === l ? 'primary' : ''}" data-act="gl" data-l="${l}" aria-pressed="${lv === l}">${l === 'all' ? t('grammar.all') : LEVEL_LABEL[l]}</button>`).join('')}</span></div>`;
    out += `<h2>${t('grammar.ready')}</h2>` + actList('grammar');
    out += `<h2 class="section">${t('grammar.library')}</h2><div class="scroll-x"><table><thead><tr><th>${t('grammar.week')}</th><th>${t('mod.topic')}</th><th>${t('grammar.lvl')}</th><th>${t('mod.availability')}</th></tr></thead><tbody>
      ${weeks.map(w => { const has = avail.some(x => x.day.week === w.week); return `<tr><td>${w.week}</td><td>${h(tu(w.focus))}</td><td>${LEVEL_LABEL[w.level]}</td><td>${statusTag(has ? 'partial' : 'unavailable')}</td></tr>`; }).join('') || `<tr><td colspan="4" class="muted">${t('grammar.noMatch')}</td></tr>`}</tbody></table></div>`;
    return out;
  }
  function viewVocabulary() {
    const n = Date.now(), cards = Object.entries(S().cards).filter(([, c]) => c.reps || c.data);
    const counts = { new: 0, due: 0, learning: 0, review: 0, mastered: 0 };
    cards.forEach(([, c]) => { const st = E.cardState(c, n); counts[st === 'new' ? 'due' : st]++; });
    const difficult = cards.filter(([, c]) => c.lapses > 0 || c.d >= 7).length;
    const q = (A.ui$.vq || '').toLowerCase();
    let out = pageHead(t('nav.vocabulary'), t('vocab.intro'));
    out += `<div class="grid g3">${['due', 'learning', 'review', 'mastered'].map(k => `<div class="card"><div class="label">${t('vstate.' + k)}</div><div class="kpi">${counts[k]}</div></div>`).join('')}</div>
      <div class="row section"><button class="btn primary" data-act="startReview" ${counts.due ? '' : 'disabled'}>${t('vocab.reviewN', { n: counts.due })}</button>
      <button class="btn" data-act="startDifficult" ${difficult ? '' : 'disabled'}>${t('vocab.difficult', { n: difficult })}</button></div>
      <p class="small muted">${t('vocab.fsrs')}</p>`;
    if (!cards.length) return out + `<div class="empty section">${t('vocab.empty')}</div>`;
    const rows = cards.map(([k, c]) => { const v = VOCAB[k] || c.data || {}; return { k, c, v }; })
      .filter(r => !q || (r.v.fr + ' ' + r.v.en + ' ' + r.v.vi).toLowerCase().indexOf(q) !== -1);
    out += `<h2 class="section">${t('vocab.notebook')}</h2><label class="sr" for="vq">${t('vocab.search')}</label><input type="search" id="vq" data-keep data-q="vq" placeholder="${h(t('vocab.search'))}" value="${h(A.ui$.vq || '')}" style="max-width:340px;margin-bottom:.8rem">
      <div class="scroll-x"><table><thead><tr><th>${t('vocab.word')}</th><th>${t('vocab.meaning')}</th><th>${t('vocab.state')}</th><th>${t('vocab.next')}</th><th>${t('vocab.source')}</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td lang="fr" class="fr-cell">${r.v.article ? (r.v.article === 'l’' ? 'l’' : r.v.article + ' ') : ''}${frt(r.v.fr)}${r.v.gender ? ` <span class="small muted">(${r.v.gender === 'mf' ? 'm/f' : r.v.gender})</span>` : ''}</td><td>${h(A.exLang() === 'vi' ? r.v.vi : r.v.en)}</td>
        <td>${t('vstate.' + E.cardState(r.c, n))}</td><td>${r.c.due <= n ? t('vocab.now') : A.fmtDate(r.c.due)}</td><td class="small muted">${r.k.startsWith('ann:') ? t('vocab.fromReading') : t('vocab.fromLesson')}</td></tr>`).join('')}</tbody></table></div>`;
    return out;
  }
  // Checked against the course's pronunciation activities (2026-12-02): « partial » where the sound is practised only
  // inside other topics, with no activity of its own (the French R; /y/ and /u/).
  const PRON_TOPICS = [['pron.alphabet', 'available'], ['pron.oral', 'available'], ['pron.nasal', 'available'], ['pron.r', 'partial'], ['pron.yu', 'partial'], ['pron.openclosed', 'available'],
    ['pron.silent', 'available'], ['pron.liaison', 'available'], ['pron.elision', 'available'], ['pron.enchainement', 'available'], ['pron.rhythm', 'available'], ['pron.intonation', 'available'], ['pron.connected', 'available']];
  function viewModule(kind) {
    let out = pageHead(t('nav.' + kind), t('modintro.' + kind));
    if (kind === 'pronunciation') {
      out += audioStatus() + actList('pronunciation') + plannedList(PRON_TOPICS.map(([k, s]) => [t(k), s]));
    } else if (kind === 'reading') {
      out += readingLibrary();
      const hist = Object.entries(S().progress).flatMap(([id, p]) => Object.entries(p.done || {}).filter(([a]) => ACT[a] && ACT[a].act.type === 'reading').map(([a, at]) => ({ a, at })));
      out += `<h2 class="section">${t('read.history')}</h2>` + (hist.length ? `<ul>${hist.map(x => `<li>${h(tu(ACT[x.a].act.title))} — ${A.fmtDate(x.at)}</li>`).join('')}</ul>` : `<div class="empty">${t('read.noHistory')}</div>`);
      out += plannedList([[t('levelplan.reading.a1'), 'available'], [t('levelplan.reading.a2'), 'available'], [t('levelplan.reading.b1'), 'available']]);
    } else if (kind === 'listening') {
      out += audioStatus() + actList('listening') + plannedList([[t('levelplan.listen.1'), 'available'], [t('levelplan.listen.2'), 'available'], [t('levelplan.listen.3'), 'available'], [t('levelplan.listen.4'), 'available']]);
    } else if (kind === 'writing') {
      out += actList('production');
      out += `<h2 class="section">${t('write.history')}</h2>` + (S().writing.length ? S().writing.slice().reverse().map(w => `<div class="card"><div class="small muted">${A.fmtDate(w.at, { hour: '2-digit', minute: '2-digit' })} · ${t('assess.self')}</div><p class="fr" lang="fr" style="margin:.4rem 0 0">${frt(w.text)}</p></div>`).join('') : `<div class="empty">${t('write.noHistory')}</div>`);
      out += plannedList([[t('levelplan.write.a1'), 'available'], [t('levelplan.write.a2'), 'available'], [t('levelplan.write.b1'), 'available'], [t('levelplan.write.b2'), 'available']]);
    } else if (kind === 'speaking') {
      out += audioStatus() + actList('production');
      out += `<h2 class="section">${t('speak.history')}</h2>` + (S().speaking.length ? `<ul>${S().speaking.slice().reverse().map(s => `<li>${A.fmtDate(s.at, { hour: '2-digit', minute: '2-digit' })} — ${t('speak.' + s.rating)} <span class="small muted">(${t('assess.self')})</span></li>`).join('')}</ul>` : `<div class="empty">${t('speak.noHistory')}</div>`);
      out += plannedList([[t('levelplan.speak.a1'), 'available'], [t('levelplan.speak.a2'), 'available'], [t('levelplan.speak.b1'), 'available'], [t('levelplan.speak.b2'), 'available']]);
    }
    return out;
  }
  function audioStatus() {
    const v = A.AU;
    const voice = !v.ok ? t('audio.unsupported') : v.voice ? t('audio.using', { name: v.voice.name, lang: v.voice.lang }) : (v.checked ? t('audio.noFrench') : t('audio.loading'));
    return `<div class="notice plain" style="margin-bottom:1rem"><b>${t('audio.status')}</b><br>${h(voice)}<br>${A.REC.ok ? t('rec.available') : t('rec.unsupported')}<br><span class="small">${t('rec.privacy')}</span></div>`;
  }

  // ---------------- Mistakes ----------------
  function viewMistakes() {
    const all = A.ui$.mAll, list = Object.values(S().mistakes).filter(m => all || !m.resolved).sort((a, b) => b.count - a.count || b.last - a.last);
    let out = pageHead(t('nav.mistakes'), t('mist.intro'));
    out += `<div class="row" style="margin-bottom:1rem"><button class="btn primary" data-act="startMistakes" ${A.openMistakes().length ? '' : 'disabled'}>${t('mist.review', { n: Math.min(8, A.openMistakes().length) })}</button>
      <button class="btn small" data-act="mAll" aria-pressed="${!!all}">${all ? t('mist.openOnly') : t('mist.showAll')}</button></div>`;
    if (!list.length) return out + `<div class="empty">${t('mist.empty')}</div>`;
    return out + list.map(m => {
      const ref = STEP[m.id]; if (!ref) return '';
      const ex = ref.step.ex;
      return `<div class="card"><div class="spread"><span class="tag">${h(t('topic.' + m.topic))}</span><span class="small muted">${t('mist.count', { n: m.count })} · ${A.fmtDate(m.last)} ${m.resolved ? '· ' + t('mist.resolved') : ''}</span></div>
        <p style="margin:.6rem 0 .3rem">${h(tx(ex.prompt))}</p>
        <p style="margin:0"><span class="small muted">${t('mist.yours')}:</span> <span class="wrong" lang="fr">${frt(m.given)}</span></p>
        <p style="margin:0"><span class="small muted">${t('mist.correct')}:</span> <span class="right fr-cell" lang="fr">${frt(A.correctText(ex))}</span></p>
        <p class="small" style="margin:.4rem 0 0">${h(tx(ex.explanation))}</p></div>`;
    }).join('');
  }


  // ---------------- Your path to B2 (E.levelPath) ----------------
  // Where the learner stands, what is left before the next stage and estimated dates. Estimates only, basis always stated.
  const num = x => new Intl.NumberFormat(A.uiLang() === 'vi' ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 1 }).format(x);
  const ymd = ms => A.fmtDate(ms, { year: 'numeric' });
  const pctW = (a, b) => (b ? Math.min(100, a / b * 100) : 0).toFixed(1);
  const pathTag = (st, cur) => st.skipped ? `<span class="tag off">${t('path.tagSkipped')}</span>` : st.complete ? `<span class="tag ok">${t('path.tagDone')}</span>`
    : st === cur ? `<span class="tag gold">${t('path.tagNow')}</span>` : `<span class="tag off">${t('path.tagNext')}</span>`;
  function pathStrip(r) {
    return `<ol class="path-strip" aria-label="${h(t('path.title'))}">${r.stages.map(st => {
      const cls = st.skipped ? 'skip' : st.complete ? 'done' : st === r.current ? 'now' : '';
      const state = st.skipped ? t('path.tagSkipped') : st.complete ? t('path.tagDone') : st === r.current ? t('path.tagNow') : t('path.tagNext');
      return `<li class="${cls}"${st === r.current ? ' aria-current="step"' : ''}>${st.complete ? `<span aria-hidden="true">${A.icon('check')}</span>` : ''}<b>${LEVEL_LABEL[st.level]}</b><span class="sr"> · ${h(state)}</span></li>`; }).join('')}</ol>`;
  }
  function pathBasis(r) { return r.pace.basis === 'recent' ? t('path.basisRecent', { n: num(r.pace.perWeek) }) : t('path.basisPlan', { n: r.pace.perWeek }); }
  function pathLeft(st) {
    const L = LEVEL_LABEL[st.level], s = st.sessions.total - st.sessions.done;
    if (!s) return `<p class="small" style="margin:.5rem 0 0">${t('path.onlyTest', { w: st.milestoneWeek, level: L })}</p>`;
    const w = st.words.total - st.words.met, g = st.grammar.total - st.grammar.done;
    const items = [s === 1 ? t('path.leftSessions1') : t('path.leftSessions', { n: s })];
    if (w) items.push(w === 1 ? t('path.leftWords1') : t('path.leftWords', { n: w }));
    if (g) items.push(g === 1 ? t('path.leftGrammar1') : t('path.leftGrammar', { n: g }));
    if (st.milestoneNeeded && !st.milestonePassed) items.push(t('path.leftTest', { w: st.milestoneWeek }));
    return `<p class="small" style="margin:.6rem 0 .2rem">${t('path.toGo', { level: L })}</p><ul class="path-left">${items.map(x => `<li>${h(x)}</li>`).join('')}</ul>`;
  }
  function pathEta(r) {
    const cur = r.current, f = r.forecast, L = LEVEL_LABEL[cur.level];
    let out = '';
    if (f.next.weeks) out += `<p class="path-eta">${f.next.weeks === 1 ? t('path.etaNext1', { level: L, date: ymd(f.next.date) }) : t('path.etaNext', { n: f.next.weeks, level: L, date: ymd(f.next.date) })}</p>`;
    if (f.b2.weeks && f.b2.weeks !== f.next.weeks) out += `<p class="path-eta">${t('path.etaB2', { n: f.b2.weeks, date: ymd(f.b2.date) })}</p>`;
    return out + `<p class="small muted" style="margin:.3rem 0 0">${pathBasis(r)}</p>`;
  }
  function pathCard() {
    const r = A.levelPathNow();
    if (!r.current) return `<div class="card path-card section"><div class="label">${t('path.title')}</div>${pathStrip(r)}<p style="margin:.6rem 0 .3rem">${t('path.allDone')}</p><a href="#delf" class="small">${t('today.openDelf')}</a></div>`;
    const st = r.current;
    return `<div class="card path-card section"><div class="spread"><div class="label">${t('path.title')}</div>${pathStrip(r)}</div>
      <h3 style="margin:.5rem 0 .2rem">${t('path.working', { level: LEVEL_LABEL[st.level] })}</h3>
      <div class="bar" role="img" aria-label="${h(t('path.sessions', { d: st.sessions.done, n: st.sessions.total }))}" style="margin:.4rem 0 .2rem"><i style="width:${pctW(st.sessions.done, st.sessions.total)}%"></i></div>
      <p class="small muted" style="margin:0">${t('path.sessions', { d: st.sessions.done, n: st.sessions.total })}</p>
      ${pathLeft(st)}${pathEta(r)}
      <a href="#progress" class="small">${t('path.more')}</a></div>`;
  }
  function pathSection() {
    const r = A.levelPathNow();
    const rows = r.stages.map(st => {
      const L = LEVEL_LABEL[st.level];
      const head = `<div class="spread"><h3 style="margin:0">${t('path.stage', { level: L, a: st.fromWeek, b: st.toWeek })}</h3>${pathTag(st, r.current)}</div>`;
      if (st.skipped) return `<div class="card path-stage skip">${head}<p class="small muted" style="margin:.4rem 0 0">${t('path.skippedNote')}</p></div>`;
      const bar = (label, a, b) => `<div class="path-meter"><span class="small">${h(label)}</span><div class="bar" role="img" aria-label="${h(label)}"><i style="width:${pctW(a, b)}%"></i></div></div>`;
      const test = st.milestoneNeeded ? `<p class="small" style="margin:.4rem 0 0">${t('path.test', { w: st.milestoneWeek })}: <span class="tag ${st.milestonePassed ? 'ok' : 'off'}">${st.milestonePassed ? t('path.testPassed') : t('path.testNotYet')}</span> <a href="#assess">${t('assess.openPage')}</a></p>` : '';
      return `<div class="card path-stage${st === r.current ? ' now' : ''}">${head}
        ${bar(t('path.sessions', { d: st.sessions.done, n: st.sessions.total }), st.sessions.done, st.sessions.total)}
        ${bar(t('path.grammar', { d: st.grammar.done, n: st.grammar.total }), st.grammar.done, st.grammar.total)}
        ${bar(t('path.words', { met: st.words.met, rem: st.words.remembered, total: st.words.total }), st.words.met, st.words.total)}
        ${test}${st.eta ? `<p class="small" style="margin:.4rem 0 0"><b>${t('path.eta', { date: ymd(st.eta.date) })}</b></p>` : ''}</div>`;
    }).join('');
    const f = r.forecast;
    return `<h2 class="section">${t('path.title')}</h2>${pathStrip(r)}
      ${r.current ? `${pathEta(r)}${f.whatIf ? `<p class="path-whatif">${t('path.whatIf', { n: f.whatIf.perWeek, w: f.whatIf.weeksSooner, date: ymd(f.whatIf.date) })}</p>` : ''}` : `<p>${t('path.allDone')}</p>`}
      <div class="grid g2" style="margin-top:1rem">${rows}</div>
      <p class="small muted" style="margin-top:.8rem;max-width:66ch">${t('path.wordsNote')}</p>
      <p class="notice small" style="max-width:66ch">${t('path.honest')}</p>`;
  }
  // ---------------- Progress ----------------
  function viewProgress() {
    const comps = ['vocabulary', 'grammar', 'listening', 'reading', 'pronunciation'];
    const studied = A.studyDaySet().size;
    let out = pageHead(t('nav.progress'), t('prog.intro'));
    out += `<div class="grid g3"><div class="card"><div class="label">${t('prog.time')}</div><div class="kpi">${A.fmtMin(totalMs())}</div></div>
      <div class="card"><div class="label">${t('prog.days')}</div><div class="kpi">${studied}</div></div>
      <div class="card"><div class="label">${t('prog.sessions')}</div><div class="kpi">${completedDays()} <span class="small muted">/ ${TOTAL_SESSIONS}</span></div><p class="small muted" style="margin:.3rem 0 0">${t('today.available', { n: availableDays() })}</p></div></div>`;
    out += pathSection();
    out += `<div class="grid g2 section"><div class="card"><h3>${t('prog.calendar')}</h3>${monthCalendar()}</div><div class="card"><h3>${t('today.week')}</h3>${weekBars()}<p class="small muted" style="margin-top:.6rem">${t('prog.schedule', { days: S().prefs.days.map(d => dayName(d)).join(', '), time: S().prefs.time || '—' })}</p></div></div>`;
    out += stampsSummary();
    out += `<h2 class="section">${t('prog.layers')}</h2><div class="grid g2">
      <div class="card"><h3>${t('prog.completion')}</h3><p>${t('prog.completionBody', { n: Object.values(S().progress).reduce((a, p) => a + Object.keys(p.done || {}).length, 0) })}</p></div>
      <div class="card"><h3>${t('prog.selfAssessed')}</h3><p>${t('prog.selfBody', { w: S().writing.length, s: S().speaking.length })}</p></div>
      <div class="card"><h3>${t('prog.assessed')}</h3><p>${S().assessments.length ? t('prog.assessedBody', { n: S().assessments.length, p: Object.values(assessSum()).filter(x => x.passed).length }) : t('prog.assessedNone')}</p><a href="#assess" class="small">${t('assess.openPage')}</a></div>
      <div class="card"><h3>${t('prog.independent')}</h3><p>${S().external.length ? t('prog.indepBody', { n: S().external.length }) : t('prog.indepNone')}</p></div>
      <div class="card"><h3>${t('prog.official')}</h3><p>${t('prog.officialNone')}</p></div></div>`;
    out += `<h2 class="section">${t('prog.competency')}</h2><p class="small muted" style="max-width:66ch">${t('prog.compNote', { items: E.THRESHOLDS.minItems, sessions: E.THRESHOLDS.minSessions })}</p>
      <div class="scroll-x"><table><thead><tr><th>${t('prog.skill')}</th><th>${t('prog.accuracy')}</th><th>${t('prog.evidence')}</th><th>${t('prog.status')}</th></tr></thead><tbody>
      ${comps.map(c => { const st = S().stats[c], sm = E.competencySummary(st); return `<tr><td>${t('comp.' + c)}</td><td>${sm.pct == null ? '—' : Math.round(sm.pct * 100) + '%'}</td><td>${st ? t('prog.evidenceVal', { a: st.a, s: st.sessions.length }) : '—'}</td><td>${t('cstat.' + sm.status)}</td></tr>`; }).join('')}
      <tr><td>${t('comp.writing')}</td><td>—</td><td>${t('prog.evidenceSelf', { n: S().writing.length })}</td><td>${t('cstat.selfOnly')}</td></tr>
      <tr><td>${t('comp.speaking')}</td><td>—</td><td>${t('prog.evidenceSelf', { n: S().speaking.length })}</td><td>${t('cstat.selfOnly')}</td></tr></tbody></table></div>
      <p class="small muted" style="margin-top:1rem">${t('prog.remaining')}</p>`;
    return out;
  }
  function dayName(d) { const base = new Date(Date.UTC(2026, 10, 1 + ((d + 7) % 7))); return new Intl.DateTimeFormat(A.uiLang() === 'vi' ? 'vi-VN' : 'en-GB', { weekday: 'short', timeZone: 'UTC' }).format(base); }
  // ---------------- DELF ----------------
  const DELF_LINKS = [['https://www.france-education-international.fr/en/diplome/delf-tout-public/niveau-b2', 'delf.link1'], ['https://www.france-education-international.fr/', 'delf.link2'], ['https://www.coe.int/en/web/common-european-framework-reference-languages', 'delf.link3']];
  function viewDelf() {
    const r = readiness();
    let out = pageHead(t('nav.delf'), t('delf.intro'));
    out += `<div class="grid g2"><div class="card"><h3>${t('delf.structure')}</h3><div class="scroll-x"><table><thead><tr><th>${t('delf.part')}</th><th>${t('delf.points')}</th></tr></thead><tbody>
      ${['listening', 'reading', 'writing', 'speaking'].map(k => `<tr><td>${t('comp.' + k)}</td><td>25</td></tr>`).join('')}<tr><td><b>${t('delf.total')}</b></td><td><b>100</b></td></tr></tbody></table></div>
      <p class="small" style="margin-top:.8rem">${t('delf.rules')}</p><p class="notice small">${t('delf.unverified')}</p></div>
      <div class="card"><h3>${t('delf.readiness')}</h3><ol class="ladder">${[1, 2, 3, 4, 5, 6, 7].map(i => `<li class="${i === r ? 'on' : ''}" ${i === r ? 'aria-current="step"' : ''}>${t('ready.' + i)}</li>`).join('')}</ol>
      <p class="small muted" style="margin-top:.8rem">${t('delf.targets', E.DELF_TARGET)}</p></div></div>`;
    out += `<h2 class="section">${t('delf.mocks')}</h2><p class="muted" style="max-width:66ch">${t('mock.intro')}</p>`;
    out += `<div class="grid g2">${E.MOCKS.map(mockCard).join('')}</div>`;
    const pending = S().mocks.filter(r => !r.writing || !r.speaking);
    pending.slice(-2).forEach(r => { out += `<div class="section">${mockResultCard(r)}</div>`; });
    if (S().mocks.length) out += `<h3 class="section">${t('mock.history')}</h3>${mockHistory()}`;
    out += `<p class="notice plain small section">${t('mock.honesty')}</p>`;
    out += `<div class="grid g2 section">
      <div class="card"><h3>${t('delf.official')}</h3><ul>${DELF_LINKS.map(([u, k]) => `<li><a href="${u}" target="_blank" rel="noopener">${t(k)}</a></li>`).join('')}</ul><p class="small muted">${t('delf.linksNote')}</p></div></div>`;
    out += `<div class="card section"><h3>${t('delf.external')}</h3><p class="small muted">${t('delf.externalNote')}</p>
      <div class="grid g3"><label class="field"><span>${t('delf.skill')}</span><select id="ex-skill">${['writing', 'speaking', 'reading', 'listening'].map(k => `<option value="${k}">${t('comp.' + k)}</option>`).join('')}</select></label>
      <label class="field"><span>${t('delf.score')}</span><input type="number" id="ex-score" min="0" max="25" step="0.5" inputmode="decimal"></label>
      <label class="field"><span>${t('delf.date')}</span><input type="date" id="ex-date"></label></div>
      <label class="field"><span>${t('delf.source')}</span><input type="text" id="ex-src" placeholder="${h(t('delf.sourcePh'))}"></label>
      <button class="btn primary" data-act="addExternal">${t('delf.add')}</button><p id="ex-msg" class="small" role="status"></p>
      ${S().external.length ? `<div class="scroll-x"><table><thead><tr><th>${t('delf.date')}</th><th>${t('delf.skill')}</th><th>${t('delf.score')}</th><th>${t('delf.source')}</th></tr></thead><tbody>${S().external.map(e => `<tr><td>${A.fmtDate(e.date, { year: 'numeric' })}</td><td>${t('comp.' + e.skill)}</td><td>${e.score}/25</td><td>${h(e.source)}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
    return out;
  }

  // ---------------- Placement ----------------
  function placementLine() {
    const last = S().placements[S().placements.length - 1];
    return last ? t('place.last', { level: last.level === 'pre-a1' ? t('onb.lvl.beginner') : LEVEL_LABEL[last.level], w: E.LEVEL_START_WEEK[last.level], date: A.fmtDate(last.at, { year: 'numeric' }) }) : t('place.none');
  }
  function placementResultView(r) {
    const cur = S().prefs.startLevel, lv = l => l === 'pre-a1' ? t('onb.lvl.beginner') : LEVEL_LABEL[l];
    return `<div class="card"><div class="scroll-x"><table><thead><tr><th>${t('place.level')}</th><th>${t('assess.score')}</th><th>${t('prog.status')}</th></tr></thead><tbody>
      ${r.bands.map(b => `<tr><td>${LEVEL_LABEL[b.level]}</td><td>${b.c} / ${b.total}</td><td><span class="tag ${b.passed ? 'ok' : 'warn'}">${b.passed ? t('place.passed') : t('place.notPassed')}</span></td></tr>`).join('')}</tbody></table></div>
      <p style="margin-top:1rem">${t('place.suggest', { level: lv(r.level), w: E.LEVEL_START_WEEK[r.level] })}</p>
      ${r.level === cur ? `<p class="small muted">${t('place.same')}</p>` : `<div class="row"><button class="btn primary" data-act="applyPlacement" data-l="${r.level}">${t('place.apply', { w: E.LEVEL_START_WEEK[r.level] })}</button><button class="btn" data-act="closePlayer" data-to="today">${t('place.keep', { w: E.LEVEL_START_WEEK[cur] })}</button></div>`}</div>`;
  }

  // ---------------- DELF practice mock exams ----------------
  const mockOpen = m => { const pos = A.position(); return !pos || pos.week >= m.week; };
  const mockName = id => t('mock.name', { n: id.slice(4), w: E.MOCKS.find(m => m.id === id).week });
  const sc = x => x === null || x === undefined ? '—' : String(x).replace('.', A.S.prefs && A.S.prefs.ui === 'vi' ? ',' : '.');
  function mockCard(m) {
    const tries = S().mocks.filter(r => r.mock === m.id), open = mockOpen(m);
    return `<div class="card"><h3 style="margin-top:0">${h(mockName(m.id))}</h3>
      <ul class="small" style="padding-left:1.1rem">${['listening', 'reading', 'writing', 'speaking'].map(k => `<li>${h(tu(A.DAYS[dayOfAct(m.parts[k])].activities.find(a => a.id === m.parts[k]).title))}</li>`).join('')}</ul>
      <p class="small muted">${tries.length ? t('assess.tries', { n: tries.length }) : ''}</p>
      ${open ? `<button class="btn small ${tries.length ? '' : 'primary'}" data-act="takeMock" data-m="${m.id}">${tries.length ? t('assess.retake') : t('mock.start')}</button>` : `<p class="small muted">${t('mock.locked', { w: m.week })}</p>`}</div>`;
  }
  function dayOfAct(actId) { return Object.keys(A.DAYS).find(id => A.DAYS[id].activities.some(a => a.id === actId)); }
  function selfForm(r, skill) {
    const opts = [''].concat(Array.from({ length: 11 }, (_, i) => i / 2));
    return `<fieldset class="field" style="border:0;padding:0;margin:.6rem 0;min-width:0"><legend style="font-weight:500">${t('mock.selfTitle', { s: t('comp.' + skill) })}</legend>
      <p class="small muted" style="margin:.2rem 0 .5rem">${t('mock.selfHelp.' + skill)}</p>
      <div class="grid g2">${E.MOCK_CRITERIA[skill].map(c => `<label class="field"><span>${t('mock.crit.' + skill + '.' + c)}</span><select data-mock-crit="${c}" data-skill="${skill}" data-rec="${r.id}">${opts.map(v => `<option value="${v}">${v === '' ? '—' : sc(v) + ' / 5'}</option>`).join('')}</select></label>`).join('')}</div>
      <button class="btn small" data-act="saveMockSelf" data-rec="${r.id}" data-skill="${skill}">${t('mock.saveSelf')}</button> <span class="small" role="status" id="ms-${r.id}-${skill}"></span></fieldset>`;
  }
  function mockResultCard(r) {
    const tot = E.mockTotals(r);
    const row = k => `<tr><td>${t('comp.' + k)}</td><td>${r[k] ? sc(r[k].score) + ' / 25' : '—'}</td><td class="small muted">${k === 'listening' || k === 'reading' ? (r[k] ? t('assess.items', { c: r[k].c, a: r[k].total }) : '') : r[k] ? t('assess.self') : t('mock.selfPending')}</td></tr>`;
    return `<div class="card"><div class="spread"><h3 style="margin:0">${h(mockName(r.mock))}</h3><span class="small muted">${A.fmtDate(r.at, { year: 'numeric' })}</span></div>
      <div class="scroll-x"><table><thead><tr><th>${t('delf.part')}</th><th>${t('delf.score')}</th><th><span class="sr">${t('a11y.notes')}</span></th></tr></thead><tbody>${['listening', 'reading', 'writing', 'speaking'].map(row).join('')}
      <tr><td><b>${t('delf.total')}</b></td><td><b>${tot.complete ? sc(tot.total) + ' / 100' : '—'}</b></td><td class="small">${tot.complete ? (tot.ruleMet ? t('mock.ruleMet') : t('mock.ruleNotMet')) + (tot.target ? ' · ' + t('mock.target') : '') : t('mock.incomplete')}</td></tr></tbody></table></div>
      ${['writing', 'speaking'].filter(k => !r[k]).map(k => selfForm(r, k)).join('')}</div>`;
  }
  function mockHistory() {
    return `<div class="scroll-x"><table><thead><tr><th>${t('delf.date')}</th><th>${t('mock.test')}</th>${['listening', 'reading', 'writing', 'speaking'].map(k => `<th>${t('comp.' + k)}</th>`).join('')}<th>${t('delf.total')}</th></tr></thead><tbody>
      ${S().mocks.slice().reverse().map(r => { const x = E.mockTotals(r); return `<tr><td>${A.fmtDate(r.at, { year: 'numeric' })}</td><td>${h(r.mock.slice(4))}</td>${['listening', 'reading', 'writing', 'speaking'].map(k => `<td>${sc(x[k])}</td>`).join('')}<td>${x.complete ? sc(x.total) : '—'}</td></tr>`; }).join('')}</tbody></table></div>`;
  }

  // ---------------- Preferences & profile ----------------
  function sel(name, val, opts) { return `<select data-pref="${name}" id="pf-${name}">${opts.map(([v, l]) => `<option value="${h(v)}" ${String(val) === String(v) ? 'selected' : ''}>${h(l)}</option>`).join('')}</select>`; }
  function tzOptions(cur) {
    let list = []; try { list = Intl.supportedValuesOf('timeZone'); } catch (e) { list = [cur]; }
    if (list.indexOf(cur) === -1) list.unshift(cur);
    return list.map(z => [z, z]);
  }
  function viewPreferences() {
    const p = S().prefs;
    let out = pageHead(t('nav.preferences'), t('pref.intro'));
    out += `<div class="grid g2"><div class="card">
      <label class="field"><span>${t('pref.name')}</span><input type="text" id="pf-name" data-pref="name" maxlength="40" autocomplete="given-name" value="${h(p.name || '')}"></label>
      <label class="field"><span>${t('pref.ui')}</span>${sel('ui', p.ui, [['en', 'English'], ['vi', 'Tiếng Việt']])}<span class="small muted">${t('pref.uiNote')}</span></label>
      <label class="field"><span>${t('pref.theme')}</span>${sel('theme', p.theme, [['system', t('pref.system')], ['light', t('pref.light')], ['dark', t('pref.dark')]])}</label>
      <label class="field"><span>${t('pref.voice')}</span>${A.AU.voices.length ? sel('voice', A.AU.voice ? A.AU.voice.name : '', A.AU.voices.map(v => [v.name, v.name + ' (' + v.lang + ')'])) : `<span class="small muted">${A.AU.ok ? t('audio.noFrench') : t('audio.unsupported')}</span>`}</label>
      <label class="field"><span>${t('pref.font')}</span>${sel('font', p.font || 1, [[0.9, '90%'], [1, '100%'], [1.15, '115%'], [1.3, '130%']])}</label>
      </div><div class="card">
      <label class="field"><span>${t('pref.start')}</span>${sel('startLevel', p.startLevel, LEVELS.map(l => [l, l === 'pre-a1' ? t('onb.lvl.beginner') : LEVEL_LABEL[l]]))}<span class="small muted">${t('pref.startNote')}</span></label>
      <p class="small" style="margin:-.4rem 0 1rem">${placementLine()} <button class="btn small" data-act="startPlacement">${S().placements.length ? t('place.again') : t('place.start')}</button></p>
      <label class="field"><span>${t('pref.target')}</span>${sel('target', p.target, ['a1', 'a2', 'b1', 'b2'].map(l => [l, LEVEL_LABEL[l]]))}</label>
      <label class="field"><span>${t('pref.minutes')}</span>${sel('minutes', p.minutes, [[45, t('fmt.min', { n: 45 })], [60, t('fmt.min', { n: 60 })]])}</label>
      <fieldset class="field" style="border:0;padding:0;margin:0 0 1rem"><legend style="font-weight:500;margin-bottom:.35rem">${t('pref.days')}</legend><div class="daypick">${DOW.map(d => `<button class="choice" data-act="prefDay" data-d="${d}" aria-pressed="${p.days.indexOf(d) !== -1}">${h(dayName(d))}</button>`).join('')}</div></fieldset>
      <label class="field"><span>${t('goal.pref')}</span>${sel('weekGoal', A.weekGoal(), [1, 2, 3, 4, 5, 6, 7].map(n => [n, t('goal.perWeek', { n })]))}<span class="small muted">${t('goal.prefNote')}</span></label>
      <label class="field"><span>${t('pref.time')}</span><input type="time" data-pref="time" value="${h(p.time || '')}"></label>
      <label class="field"><span>${t('pref.tz')}</span>${sel('tz', p.tz, tzOptions(p.tz))}</label>
      <label class="field"><span>${t('pref.exam')}</span><input type="date" data-pref="examDate" value="${h(p.examDate || '')}"></label>
      </div></div>`;
    out += `<div class="card section"><h3>${t('pref.reminders')}</h3><p class="muted">${t('pref.remindersBody', { days: p.days.map(dayName).join(', ') || '—', time: p.time, m: p.minutes })}</p>
      <button class="btn" data-act="downloadIcs" ${p.days.length ? '' : 'disabled'}>${t('pref.icsDownload')}</button><p class="small muted">${t('pref.icsNote')}</p></div>`;
    out += `<div class="card section"><h3>${t('pwa.title')}</h3><p class="muted">${A.pwa.ready ? t('pwa.ready') : A.pwa.supported ? t('pwa.pending') : t('pwa.file')}</p></div>`;
    out += `<div class="card section"><h3>${t('pref.data')}</h3><p class="muted">${A.storageOK ? t('pref.dataBody') : t('storage.off')}</p>
      <p class="small">${A.storage.persisted ? t('storage.persisted') : A.storage.iosBrowser ? t('storage.ios') : t('storage.notPersisted')}</p>
      <p class="small muted">${(S().backup || {}).lastAt ? t('backup.last', { date: A.fmtDate(S().backup.lastAt, { year: 'numeric' }) }) : t('backup.never')}</p>
      <p class="small muted">${t('pref.reports', { n: S().reports.length })}</p>
      <button class="btn" data-act="exportProgress">${t('pref.export')}</button><p class="small muted">${t('pref.exportBody')}</p>
      ${importBlock(t)}<hr style="border:0;border-top:1px solid var(--line);margin:1rem 0">
      ${A.ui$.confirmReset ? `<p role="alert">${t('pref.resetConfirmText')}</p><div class="row"><button class="btn primary" data-act="doReset">${t('pref.resetConfirm')}</button><button class="btn" data-act="cancelReset">${t('common.cancel')}</button></div>` : `<button class="btn" data-act="askReset">${t('pref.reset')}</button>`}</div>`;
    out += `<div class="card section"><h3>${t('pref.about')}</h3><p class="small muted">${t('pref.aboutBody')}</p></div>`;
    return out;
  }
  // Restore from a progress file. tt is t (one language) or tb (English and Vietnamese, for the landing page).
  function importBlock(tt) {
    const r = A.ui$.importing, msg = A.ui$.importMsg;
    if (r) {
      const n = r.summary, date = n.exportedAt ? A.fmtDate(n.exportedAt, { year: 'numeric' }) : '—';
      return `<div class="notice" role="alert" style="margin-top:.6rem"><p style="margin:0 0 .6rem">${tt('pref.importConfirmText', { sessions: n.sessions, words: n.words, mistakes: n.mistakes, date })}</p>
        <div class="row"><button class="btn primary" data-act="doImport">${tt('pref.importConfirm')}</button><button class="btn" data-act="cancelImport">${tt('common.cancel')}</button></div></div>`;
    }
    return (msg ? `<p class="small" role="${msg === 'pref.importDone' ? 'status' : 'alert'}">${tt(msg)}</p>` : '') +
      `<label class="field" style="margin-top:.6rem"><span>${tt('pref.import')}</span><input type="file" accept=".json,application/json" data-import></label>`;
  }
  const tl = (lang, k, v) => { const T = window.LINGUA_I18N; let s = (T[lang] && T[lang][k]) || T.en[k] || k; if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; };
  const tb = (k, v) => `${tl('en', k, v)}<br><span lang="vi">${tl('vi', k, v)}</span>`;
  function viewProfile() {
    return pageHead(t('nav.profile'), '') + hubList(['delf', 'carnet', 'mistakes', 'preferences', 'study']);
  }


  // ---------------- Motivation without pressure: weekly goal, daily steps, stamps (2026-12-04) ----------------
  // Derived from recorded work only (engine: studyDays, weekStatus, dailyQuests, earnedStamps). Missed days show
  // nothing negative; stamps reward work done, not level (said on the stamps page).
  const narrowDay = d => new Intl.DateTimeFormat(A.uiLang() === 'vi' ? 'vi-VN' : 'en-GB', { weekday: 'narrow', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 10, 1 + ((d + 7) % 7))));
  function ring(done, goal) {
    const r = 26, c = 2 * Math.PI * r, f = Math.min(1, done / goal);
    return `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="ring-track"/><circle cx="32" cy="32" r="${r}" class="ring-fill${f >= 1 ? ' met' : ''}" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle">${done}/${goal}</text></svg>`;
  }
  function goalCard() {
    const w = E.weekStatus(A.studyDaySet(), A.weekGoal(), A.today());
    return `<div class="card goal"><div class="label">${t('goal.label')}</div>
      <div class="goal-row">${ring(w.done, w.goal)}<div><p class="goal-count">${t('goal.count', { n: w.done, g: w.goal })}</p>
      <p class="small ${w.met ? 'ok-ink' : 'muted'}" style="margin:.15rem 0 0">${w.met ? t('goal.met') : t('goal.left', { n: w.goal - w.done })}</p></div></div>
      <ol class="week-dots" aria-label="${h(t('goal.label'))}">${w.keys.map((k, i) => `<li class="${w.studied[i] ? 'on' : ''}${i === w.today ? ' today' : ''}"><span aria-hidden="true">${h(narrowDay(DOW[i]))}</span><span class="sr">${h(dayName(DOW[i]))}: ${w.studied[i] ? t('goal.studied') : t('goal.notYet')}</span></li>`).join('')}</ol>
      <p class="small muted" style="margin:.6rem 0 0">${t('goal.note')} <a href="#preferences">${t('goal.change')}</a></p></div>`;
  }
  function questsCard(plan) {
    const q = E.dailyQuests(plan, S(), A.today(), tz());
    const label = x => x.id === 'words' && x.nothingDue ? t('quest.wordsNone') : x.id === 'review10' ? t('quest.review10', { n: x.count || 0 }) : t('quest.' + x.id);
    return `<div class="card quests${q.all ? ' all' : ''}"><div class="label">${t('quest.title')}</div>
      <ul>${q.list.map(x => `<li class="${x.done ? 'done' : ''}"><span class="tick" aria-hidden="true">${x.done ? A.icon('check') : ''}</span><span>${h(label(x))}</span><span class="sr">${x.done ? t('quest.doneSr') : t('quest.todoSr')}</span></li>`).join('')}</ul>
      ${q.all ? `<p class="quests-all" lang="fr">${t('quest.all')}</p>` : ''}</div>`;
  }
  function celebrationBanner() {
    const r = S().rewards; const ev = r && r.queue && r.queue[0];
    if (!ev) return '';
    const msg = ev.kind === 'goal' ? t('cel.goal', { n: ev.n }) : ev.kind === 'quests' ? t('cel.quests') : ev.kind === 'week' ? t('cel.week', { w: ev.w }) : ev.kind === 'cultureBaseline' ? t('cel.cultureBaseline', { n: ev.n }) : t('cel.baseline', { n: ev.n });
    return `<div class="celebrate" role="status"><span class="celebrate-mark" aria-hidden="true">${A.icon('carnet')}</span><p>${msg}</p>
      <div class="row"><a class="btn small" href="#carnet">${t('cel.open')}</a><button class="btn small" data-act="dismissCel" data-k="${h(ev.key)}">${t('cel.dismiss')}</button></div></div>`;
  }
  function monthCalendar() {
    const now = A.today(), y = +now.slice(0, 4), m = +now.slice(5, 7), days = A.studyDaySet();
    const grid = E.monthGrid(days, y, m);
    const title = new Intl.DateTimeFormat(A.uiLang() === 'vi' ? 'vi-VN' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 1)));
    const n = grid.flat().filter(c => c.inMonth && c.studied).length;
    return `<p class="small muted" style="margin:-.3rem 0 .6rem">${h(title)} · ${t('cal.count', { n })}</p>
      <table class="cal"><thead><tr>${DOW.map(d => `<th scope="col"><span aria-hidden="true">${h(narrowDay(d))}</span><span class="sr">${h(dayName(d))}</span></th>`).join('')}</tr></thead>
      <tbody>${grid.map(wk => `<tr>${wk.map(c => `<td class="${c.inMonth ? '' : 'out'}${c.inMonth && c.studied ? ' on' : ''}${c.key === now ? ' today' : ''}">${c.inMonth ? `<span class="d">${c.day}</span>${c.studied ? `<span class="sr"> ${t('goal.studied')}</span>` : ''}` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="small muted" style="margin-top:.5rem">${t('goal.note')}</p>`;
  }
  // « Le Carnet de France » artwork for the existing achievements: same IDs, rules and dates, new motifs (A.stampFrame).
  const GROUP_ART = { start: ['first-steps', 'red'], journey: ['sessions', 'navy'], levels: ['course', 'brass'], words: ['words', 'navy'],
    mistakes: ['corrections', 'red'], exam: ['tests', 'navy'], habit: ['regular-study', 'brass'] };
  const LEVEL_LABEL_OF = { 'part-a1': 'A1', 'part-a2': 'A2', 'part-b1': 'B1', 'part-b2': 'B2', 'part-delf': 'DELF' };
  function achArt(st) {
    if (st.id === 'first-writing') return { art: 'writing', ink: 'brass' };
    if (st.id === 'first-speaking') return { art: 'speaking', ink: 'red' };
    const g = GROUP_ART[st.group] || ['master', 'navy'];
    return { art: g[0], ink: g[1], label: LEVEL_LABEL_OF[st.id] };
  }
  function stampTile(st, at, fresh) {
    const a = achArt(st);
    return `<li class="stamp ink-${a.ink}${at ? '' : ' locked'}${fresh ? ' fresh' : ''}">${A.stampFrame(a.art, { label: a.label, locked: !at })}
      <span class="stamp-name" lang="fr">${h(t('stamp.' + st.id))}</span>
      <span class="small muted">${h(t('stamp.' + st.id + '.d'))}</span>
      <span class="small ${at ? 'gold-ink' : 'muted'}">${at ? t('carnet.earned', { date: A.fmtDate(at) }) : t('carnet.locked')}</span></li>`;
  }
  function stampsSummary() {
    const got = (S().rewards && S().rewards.stamps) || {};
    const ids = Object.keys(got).sort((a, b) => got[b] - got[a]).slice(0, 3);
    const byId = Object.fromEntries(E.STAMPS.map(s => [s.id, s]));
    return `<div class="card section stamps-sum"><div class="spread"><h3 style="margin:0">${t('nav.carnet')}</h3><span class="tag gold">${t('carnet.count', { n: Object.keys(got).length, total: E.STAMPS.length })}</span></div>
      ${ids.length ? `<ul class="stamps mini">${ids.map(id => stampTile(byId[id], got[id])).join('')}</ul>` : `<p class="small muted">${t('carnet.none')}</p>`}
      <a href="#carnet" class="small">${t('carnet.open')}</a></div>`;
  }
  // « Le Carnet de France »: two collections on one page — achievements (work done) and culture (lessons about France).
  const CULTURE = () => (A.C.stamps && A.C.stamps.list) || [];
  const dayRef = id => { const d = DAYS[id]; return d ? t('carnet.lesson', { w: d.week, d: d.day, title: tu(d.title) }) : id; };
  function cultureTile(c, at, fresh) {
    const name = `<span class="stamp-name" lang="fr">${h(c.title.fr)}</span>` + (tx(c.title) !== c.title.fr ? `<span class="small muted">${h(tx(c.title))}</span>` : '');
    if (!at) return `<li class="stamp ink-${c.ink} locked">${A.stampFrame(c.art, { locked: true })}${name}
      <span class="small muted">${t('carnet.howTo')}</span><ul class="stamp-req">${c.days.map(id => `<li class="small"><a href="#journey">${h(dayRef(id))}</a></li>`).join('')}</ul>
      <span class="small muted">${t('carnet.locked')}</span></li>`;
    return `<li class="stamp ink-${c.ink}${fresh ? ' fresh' : ''}">${A.stampFrame(c.art)}${name}
      <span class="small gold-ink">${t('carnet.earned', { date: A.fmtDate(at) })}</span>
      <details class="stamp-note"><summary>${t('carnet.readNote')}</summary>
        <div class="stamp-note-body">${A.stampFrame(c.art, {}).replace('class="stamp-art"', 'class="stamp-art big"')}
        <p lang="fr" class="fr">${frt(c.note.fr)}</p><p class="small muted">${h(tx(c.note))}</p>
        <p class="label" style="margin:.6rem 0 .2rem">${t('carnet.vocab')}</p><ul class="stamp-vocab">${c.vocab.map(v => `<li><span lang="fr">${frt(v.fr)}</span> — <span class="small muted">${h(tx(v))}</span></li>`).join('')}</ul>
        <p class="small muted" style="margin-top:.6rem">${t('carnet.noteHonest')}</p></div></details></li>`;
  }
  function viewCarnet() {
    const r = S().rewards || {}, got = r.stamps || {}, cult = r.culture || {};
    const tab = A.ui$.carnetTab === 'culture' ? 'culture' : 'ach';
    const list = CULTURE(), nCult = list.filter(c => cult[c.id]).length;
    const tabs = `<div class="seg" role="group" aria-label="${h(t('nav.carnet'))}">
      <button class="seg-btn" data-act="carnetTab" data-t="ach" aria-pressed="${tab === 'ach'}">${t('carnet.tabAch')} <span class="small">${Object.keys(got).length}/${E.STAMPS.length}</span></button>
      <button class="seg-btn" data-act="carnetTab" data-t="culture" aria-pressed="${tab === 'culture'}">${t('carnet.tabCulture')} <span class="small">${nCult}/${list.length}</span></button></div>`;
    const head = pageHead(t('nav.carnet'), t('carnet.intro')) + `<div class="carnet-emblem ink-red">${A.stampFrame('master')}<p lang="fr">Le Carnet de France</p></div>` + tabs;
    if (tab === 'culture') {
      return head + `<p class="notice plain small">${t('carnet.cultureHonest')}</p><p><span class="tag gold">${t('carnet.cultureCount', { n: nCult, total: list.length })}</span></p>` +
        A.C.stamps.families.map(f => { const fl = list.filter(c => c.family === f); return fl.length ? `<h2 class="hub-sec">${t('carnet.fam.' + f)}</h2><ul class="stamps">${fl.map(c => cultureTile(c, cult[c.id])).join('')}</ul>` : ''; }).join('');
    }
    const groups = []; E.STAMPS.forEach(s => { let g = groups.find(x => x.g === s.group); if (!g) groups.push(g = { g: s.group, list: [] }); g.list.push(s); });
    return head + `<p class="notice plain small">${t('carnet.honest')}</p>
      <p><span class="tag gold">${t('carnet.count', { n: Object.keys(got).length, total: E.STAMPS.length })}</span></p>` +
      groups.map(g => `<h2 class="hub-sec">${t('carnet.g.' + g.g)}</h2><ul class="stamps">${g.list.map(s => stampTile(s, got[s.id])).join('')}</ul>`).join('');
  }
  function newStampsBlock(ids, cultureIds) {
    const byId = Object.fromEntries(E.STAMPS.map(s => [s.id, s])), cById = Object.fromEntries(CULTURE().map(c => [c.id, c]));
    const a = [...new Set(ids || [])].filter(id => byId[id]), c = [...new Set(cultureIds || [])].filter(id => cById[id]);
    if (!a.length && !c.length) return '';
    const r = S().rewards || {};
    return `<section class="new-stamps" aria-labelledby="ns-h"><h2 id="ns-h" lang="fr">${t('fin.stampsTitle')}</h2><p class="small muted">${t('fin.stampsNote')}</p>
      <ul class="stamps">${a.map(id => stampTile(byId[id], (r.stamps || {})[id], true)).join('')}${c.map(id => cultureTile(cById[id], (r.culture || {})[id], true)).join('')}</ul></section>`;
  }


  // ---------------- Onboarding ----------------
  function newOnb() {
    let zone = 'UTC'; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { /* default */ }
    return { step: 0, ui: 'en', expl: 'en', name: '', startLevel: 'pre-a1', notSure: false, goals: ['everyday', 'delf'], target: 'b2', minutes: 60, days: [1, 2, 3, 4, 5, 6], time: '19:00', tz: zone, examDate: '' };
  }
  const choice = (act, val, on, label, sub) => `<button class="choice" data-act="${act}" data-v="${h(val)}" aria-pressed="${on}"><span><span style="font-weight:600">${h(label)}</span>${sub ? `<br><span class="small muted">${h(sub)}</span>` : ''}</span></button>`;
  function onboardingView() {
    const o = A.onb || (A.onb = newOnb());
    if (o.step === 0) {
      return `<main id="main" class="onb landing" tabindex="-1"><p class="hero-date">Lingua Academy</p><h1 lang="fr">Bonjour.</h1>
        <p class="tagline">From your first bonjour to confident French.<br><span lang="vi">Từ tiếng bonjour đầu tiên đến tiếng Pháp tự tin.</span></p>
        <p style="max-width:58ch">A structured French course from absolute beginner towards DELF B2, with explicit grammar, vocabulary with spaced repetition, pronunciation, reading, listening, writing and speaking. Free, no account needed — your progress stays on this device.</p>
        <p class="notice small" style="max-width:58ch">Preview: the full 52-week roadmap is planned; ${availableDays()} of ${TOTAL_SESSIONS} study sessions are available now. Lesson content is AI-authored and not yet reviewed by a qualified teacher.</p>
        <button class="btn primary" data-act="onbNext" style="margin-top:1rem">Begin · Bắt đầu</button>
        <details class="small" style="margin-top:1.6rem;max-width:58ch" ${A.ui$.importing || A.ui$.importMsg ? 'open' : ''}><summary>${tb('onb.restore')}</summary>${importBlock(tb)}</details></main>`;
    }
    const total = 8;
    let body = '';
    switch (o.step) {
      case 1: body = `<h1>${t('onb.ui')}</h1><p class="muted">${t('onb.uiNote')}</p><div class="choices">${choice('onbSet-ui', 'en', o.ui === 'en', 'English')}${choice('onbSet-ui', 'vi', o.ui === 'vi', 'Tiếng Việt')}</div>`; break;
      case 2: body = `<h1>${t('onb.name')}</h1><p class="muted">${t('onb.nameNote')}</p><label class="field"><span>${t('pref.name')}</span><input type="text" id="onb-name" data-onb="name" maxlength="40" autocomplete="given-name" value="${h(o.name || '')}"></label>`; break;
      case 3: body = `<h1>${t('onb.level')}</h1><div class="choices">${['pre-a1', 'a1', 'a2', 'b1', 'b2'].map(l => choice('onbLevel', l, !o.notSure && o.startLevel === l, l === 'pre-a1' ? t('onb.lvl.beginner') : LEVEL_LABEL[l], t('onb.lvlsub.' + l))).join('')}${choice('onbLevel', 'unsure', o.notSure, t('onb.lvl.unsure'), t('onb.lvlsub.unsure'))}</div>
        ${o.notSure ? `<p class="notice" style="margin-top:1rem">${t('onb.placementNote')}</p>` : ''}${o.startLevel !== 'pre-a1' && !o.notSure ? `<p class="notice" style="margin-top:1rem">${t('onb.levelNote')}</p>` : ''}`; break;
      case 4: body = `<h1>${t('onb.goals')}</h1><p class="muted">${t('onb.multi')}</p><div class="choices">${['everyday', 'travel', 'abroad', 'work', 'academic', 'delf'].map(g => choice('onbGoal', g, o.goals.indexOf(g) !== -1, t('goal.' + g))).join('')}</div>`; break;
      case 5: body = `<h1>${t('onb.target')}</h1><div class="choices cols">${['a1', 'a2', 'b1', 'b2'].map(l => choice('onbSet-target', l, o.target === l, LEVEL_LABEL[l], l === 'b2' ? t('onb.targetB2') : '')).join('')}</div>
        ${LEVELS.indexOf(o.target) < LEVELS.indexOf(o.startLevel) ? `<p class="notice" style="margin-top:1rem">${t('onb.targetBelow')}</p>` : ''}`; break;
      case 6: body = `<h1>${t('onb.schedule')}</h1><h3>${t('pref.minutes')}</h3><div class="choices cols">${[60, 45].map(m => choice('onbSet-minutes', m, o.minutes === m, t('fmt.min', { n: m }), m === 60 ? t('onb.recommended') : '')).join('')}</div>
        <h3 style="margin-top:1.4rem">${t('pref.days')}</h3><div class="daypick">${DOW.map(d => `<button class="choice" data-act="onbDay" data-d="${d}" aria-pressed="${o.days.indexOf(d) !== -1}">${h(dayName(d))}</button>`).join('')}</div>
        <p class="small muted">${t('onb.daysNote')}</p>
        <div class="grid g2" style="margin-top:1rem"><label class="field"><span>${t('pref.time')}</span><input type="time" data-onb="time" value="${h(o.time)}"></label>
        <label class="field"><span>${t('pref.tz')}</span><select data-onb="tz">${tzOptions(o.tz).map(([v]) => `<option ${v === o.tz ? 'selected' : ''}>${h(v)}</option>`).join('')}</select></label></div>
        <p class="notice small">${t('onb.remindersNote')}</p>`; break;
      case 7: body = `<h1>${t('onb.exam')}</h1><p class="muted">${t('onb.examNote')}</p><label class="field"><span>${t('pref.exam')}</span><input type="date" data-onb="examDate" value="${h(o.examDate)}"></label>`; break;
      case 8: {
        const hours = Math.round(52 * o.days.length * o.minutes / 60);
        const sw = E.LEVEL_START_WEEK[o.startLevel];
        body = `<h1>${t('onb.roadmap')}</h1><p>${t('onb.roadmapStart', { w: sw, level: o.startLevel === 'pre-a1' ? 'Pre-A1' : LEVEL_LABEL[o.startLevel] })}</p>
          <ol class="ladder">${M.stages.map(s => `<li class="${sw >= s.from && sw <= s.to ? 'on' : ''}">${h(tu(s))} <span class="small muted">· ${t('journey.weeks', { a: s.from, b: s.to })}</span></li>`).join('')}</ol>
          <p style="margin-top:1rem">${t('onb.hours', { n: hours, d: o.days.length, m: o.minutes })}</p>
          <p class="notice">${t('onb.honest', { avail: availableDays(), total: TOTAL_SESSIONS })}</p>`;
      }
    }
    const last = o.step === total;
    const canNext = o.step !== 6 || o.days.length > 0;
    return `<main id="main" class="onb" tabindex="-1"><div class="steps" role="progressbar" aria-label="${h(t('onb.progress'))}" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${o.step}">${Array.from({ length: total }, (_, i) => `<i class="${i < o.step ? 'on' : ''}"></i>`).join('')}</div>
      <p class="small muted">${t('onb.stepOf', { a: o.step, b: total })}</p>${body}
      <div class="row" style="margin-top:2rem;justify-content:space-between"><button class="btn" data-act="onbBack">${t('player.prev')}</button>
      <button class="btn primary" data-act="${last ? 'onbFinish' : 'onbNext'}" ${canNext ? '' : 'disabled'}>${last ? t('onb.finish') : (o.step === 7 && !o.examDate) || (o.step === 2 && !(o.name || '').trim()) ? t('onb.skip') : t('player.next')}</button></div></main>`;
  }

  // ---------------- Render ----------------
  function applyTheme() {
    const th = S().prefs && S().prefs.theme;
    if (th === 'light' || th === 'dark') document.documentElement.setAttribute('data-theme', th); else document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.setProperty('--read-scale', (S().prefs && S().prefs.font) || 1);
    document.documentElement.lang = A.uiLang() === 'vi' ? 'vi' : 'en';
  }
  function viewFor(r) {
    switch (r) {
      case 'journey': return viewJourney(); case 'study': return viewStudy(); case 'practice': return viewPractice();
      case 'grammar': return viewGrammar(); case 'vocabulary': return viewVocabulary(); case 'mistakes': return viewMistakes();
      case 'progress': return viewProgress(); case 'carnet': return viewCarnet(); case 'assess': return viewAssess(); case 'delf': return viewDelf(); case 'preferences': return viewPreferences(); case 'profile': return viewProfile();
      case 'pronunciation': case 'reading': case 'listening': case 'writing': case 'speaking': return viewModule(r);
      default: return viewToday();
    }
  }
  function render() {
    const app = document.getElementById('app');
    const keep = {}; let fid = null, ss = null, se = null;
    document.querySelectorAll('[data-keep]').forEach(el => { if (el.id) keep[el.id] = el.value; });
    const ae = document.activeElement;
    if (ae && ae.id && ae.hasAttribute('data-keep')) { fid = ae.id; try { ss = ae.selectionStart; se = ae.selectionEnd; } catch (e) { /* not text */ } }
    const fk = !fid && ae && ae !== document.body && app.contains(ae) ? focusKey(ae) : null;
    applyTheme();
    A.audioRef.clear();
    let html;
    if (!S().prefs) html = onboardingView();
    else if (A.P) html = A.renderPlayer();
    else html = shell((A.loading ? `<div class="notice plain" role="status" style="margin-bottom:1rem">${t('load.lesson')}</div>` : '') +
      (A.loadError ? `<div class="notice" role="alert" style="margin-bottom:1rem">${t('load.failed')} <button class="btn small" data-act="dismissLoadError">${t('load.dismiss')}</button></div>` : '') + viewFor(A.route));
    app.innerHTML = html;
    for (const id in keep) { const el = document.getElementById(id); if (el && !el.readOnly && el.tagName !== 'TEXTAREA' && el.type !== 'search') el.value = keep[id]; }
    if (fid) { const el = document.getElementById(fid); if (el) { el.focus(); try { if (ss != null) el.setSelectionRange(ss, se); } catch (e) { /* ignore */ } } }
    else if (fk) { let el = null; try { el = document.querySelector(fk); } catch (e) { /* no match */ } if (el) el.focus({ preventScroll: true }); }
    document.title = 'Lingua Academy — ' + (A.P ? t('player.lesson') : !S().prefs ? 'French Edition' : t('nav.' + A.route));
    a11yPass(app);
  }
  // A re-render (e.g. when a lesson file finishes loading) replaces the DOM; keyboard focus returns to the same link or
  // button when it still exists, instead of falling back to the page (found by the a11y keyboard test, 2026-12-03).
  function focusKey(el) {
    const q = v => '"' + String(v).replace(/["\\]/g, '\\$&') + '"';
    if (el.id) return '#' + (window.CSS && CSS.escape ? CSS.escape(el.id) : el.id);
    const zone = el.closest('.tabbar') ? '.tabbar ' : el.closest('.side') ? '.side ' : el.closest('main') ? 'main ' : '';
    if (el.matches('a[href]')) return `${zone}a[href=${q(el.getAttribute('href'))}]`;
    if (el.dataset && el.dataset.act) return zone + Object.keys(el.dataset).map(k => `[data-${k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}=${q(el.dataset[k])}]`).join('');
    return null;
  }
  // Accessibility touches after each render (accessibility audit 2026-12-02, axe-core):
  //  - a table box that scrolls sideways becomes a labelled, focusable region, so keyboard users can scroll it (WCAG 2.1.1);
  //  - heading levels never jump (h1 → h3): the visual tag stays, aria-level gives the outline level.
  function a11yPass(root) {
    root.querySelectorAll('.scroll-x').forEach(el => {
      if (el.scrollWidth > el.clientWidth) {
        const card = el.closest('.card'), hd = (card && card.querySelector('h2, h3')) || null;
        let prev = el.previousElementSibling; while (prev && !/^H[1-6]$/.test(prev.tagName)) prev = prev.previousElementSibling;
        el.tabIndex = 0; el.setAttribute('role', 'region'); el.setAttribute('aria-label', ((hd || prev) ? (hd || prev).textContent.trim() + ' — ' : '') + t('a11y.table'));
      } else { el.removeAttribute('tabindex'); el.removeAttribute('role'); el.removeAttribute('aria-label'); }
    });
    let last = 0;
    root.querySelectorAll('h1, h2, h3, h4').forEach(hd => {
      if (hd.closest('[hidden]')) return;
      const tag = +hd.tagName[1], lv = last ? Math.min(tag, last + 1) : tag;
      if (lv !== tag) hd.setAttribute('aria-level', lv); else hd.removeAttribute('aria-level');
      last = lv;
    });
  }
  let rsz = null;
  addEventListener('resize', () => { clearTimeout(rsz); rsz = setTimeout(() => { const app = document.getElementById('app'); if (app) a11yPass(app); }, 150); });
  A.render = render;
  A.views = { ROUTES, newStampsBlock, lessonQueue, newOnb, dayName, DOW, resultCard, assessOpen, mockResultCard, dayOfAct, mockOpen, placementResultView };
})();
