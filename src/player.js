(function () {
  'use strict';
  const A = window.__LA;
  const { t, tu, tx, h, frt, icon, audioBtns, recUI, dkey, STEP, ACT, VOCAB, E } = A;

  function renderPlayer() {
    const P = A.P;
    if (P.finished) return finishedView();
    const item = A.curItem(), desc = P.steps[P.si];
    const title = item.kind === 'lesson' ? tu(ACT[item.actId].act.title) : A.taskTitle(item);
    const totalSteps = P.queue.length > 1 ? `${t('player.part', { a: P.qi + 1, b: P.queue.length })} · ` : '';
    const pct = Math.round(((P.si) / P.steps.length) * 100);
    const can = canAdvance(desc);
    const skippable = isSkippable(desc);
    const last = P.si === P.steps.length - 1 && P.qi === P.queue.length - 1;
    return `<div class="player">
      <header class="p-top"><div class="spread">
        <div><div class="small muted">${h(totalSteps)}${t('player.step', { a: P.si + 1, b: P.steps.length })}</div><h1 class="fr p-title">${h(title)}</h1></div>
        <button class="btn small" data-act="exitPlayer">${t('player.saveExit')}</button></div>
        <div class="bar" role="progressbar" aria-label="${h(t('player.progress'))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      </header>
      <main id="main" class="p-body" tabindex="-1">${audioNotice()}${P.si === 0 && item.kind === 'lesson' ? objectives(item) : ''}${stepView(desc)}</main>
      <nav class="p-nav" aria-label="${h(t('player.nav'))}"><div class="inner">
        <button class="btn" data-act="prevStep"${P.si === 0 && P.qi === 0 ? ` aria-label="${h(t('player.prevExit'))}"` : ''}>${t('player.prev')}</button>
        <span class="row">${skippable && !can ? `<button class="btn ghost" data-act="skipStep">${t('player.skip')}</button>` : ''}
        <button class="btn primary" data-act="nextStep" ${can ? '' : 'disabled'}>${last ? t('player.finish') : t('player.next')}</button></span>
      </div></nav>
      <footer class="disclaimer">${t('player.disclaimer')} ${reportUI(desc)}</footer>
    </div>`;
  }
  function audioNotice() {
    if (A.AU.voice || (A.AU.ok && !A.AU.checked)) return '';
    return `<p class="notice small" role="note">${A.AU.ok ? t('audio.noFrench') : t('audio.unsupported')}</p>`;
  }
  function objectives(item) {
    const a = ACT[item.actId].act, d = ACT[item.actId].day;
    const outs = d.outcomes.filter(o => (a.outcomes || []).indexOf(o.id) !== -1);
    if (!outs.length) return '';
    return `<div class="objective">${t('player.objective')}: ${outs.map(o => h(tx(o))).join(' ')}</div>`;
  }
  function reportUI(desc) {
    const k = 'report:' + dkey(desc), open = A.ui$[k];
    if (!open) return `<button class="btn small ghost" data-act="reportOpen" data-k="${h(k)}">${t('report.open')}</button>`;
    return `<div class="card" style="margin-top:.5rem"><label class="field"><span>${t('report.label')}</span><textarea id="${h(k)}" data-keep rows="3"></textarea></label>
      <div class="row"><button class="btn small primary" data-act="reportSave" data-k="${h(k)}" data-ref="${h(desc.id || desc.card || '')}">${t('report.save')}</button><button class="btn small ghost" data-act="reportCancel" data-k="${h(k)}">${t('common.cancel')}</button></div></div>`;
  }
  function canAdvance(desc) {
    const a = A.P.ans[dkey(desc)] || {};
    if (desc.t === 'flash') return !!a.rated;
    if (desc.t === 'summary') return true;
    const s = STEP[desc.id].step;
    if (s.kind === 'ex') return !!a.final;
    if (s.kind === 'write' || s.kind === 'speak') return !!a.final;
    return true;
  }
  function isSkippable(desc) {
    if (desc.t !== 'step') return false;
    const s = STEP[desc.id].step;
    return s.kind === 'speak' || (s.kind === 'write' && A.S.prefs.minutes === 45 && s.optional45);
  }

  function stepView(desc) {
    if (desc.t === 'flash') return flashView(desc);
    if (desc.t === 'summary') return summaryView(desc);
    const s = STEP[desc.id].step;
    const pre = desc.t === 'redo' ? `<p class="kicker">${t('player.fromNotebook')}</p>` : '';
    switch (s.kind) {
      case 'info': return pre + infoView(s);
      case 'ex': return pre + exView(desc, s);
      case 'dialogue': return dialogueView(desc, s);
      case 'reading': return readingView(desc, s);
      case 'repeat': return repeatView(desc, s);
      case 'write': return writeView(desc, s);
      case 'speak': return speakView(desc, s);
    }
    return '';
  }

  // ---------- Info blocks ----------
  function infoView(s) {
    return `<h1 style="font-size:1.8rem">${h(tx(s.heading))}</h1>` + s.blocks.map(block).join('');
  }
  const cellFr = x => typeof x === 'string' ? `<span class="fr-cell" lang="fr">${frt(x)}</span>` : h(tx(x));
  function block(b) {
    switch (b.t) {
      case 'objective': return `<p class="objective">${h(tx(b.text))}</p>`;
      case 'p': return `<p>${h(tx(b.text))}</p>`;
      case 'tip': return `<div class="tip"><b>${t('info.tip')}</b>${h(tx(b.text))}</div>`;
      case 'compare': return `<div class="compare"><b>${t('info.compare')}</b>${h(tx(b.text))}</div>`;
      case 'list': return `<ul>${b.items.map(i => `<li>${h(tx(i))}</li>`).join('')}</ul>`;
      case 'table': return `<div class="scroll-x"><table><thead><tr>${b.head.map(x => `<th>${h(tx(x))}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(cellFr).join('')}</tr>`).join('')}</tbody></table></div><br>`;
      case 'conj': return `<h3 lang="fr" class="fr">${h(b.verb)}</h3><div class="scroll-x"><table class="conj"><thead><tr><th>${t('info.form')}</th><th>${t('info.ipa')}</th><th>${t('info.meaning')}</th><th><span class="sr">${t('audio.play')}</span></th></tr></thead><tbody>${b.rows.map(r => `<tr><td lang="fr">${frt(r[0])}</td><td class="ipa">[${h(r[1])}]</td><td>${h(tx(r[2]))}</td><td>${audioBtns(r[0], { noSlow: true, label: t('audio.listen') })}</td></tr>`).join('')}</tbody></table></div>${b.rows.some(r => / \/ /.test(r[0]) && !/·/.test(r[1])) ? `<p class="small muted">${t('info.ipaFirst')}</p>` : '<br>'}`;
      case 'patterns': return `<div class="scroll-x"><table><thead><tr><th>${t('info.pattern')}</th><th>${t('info.register')}</th><th>${t('info.meaning')}</th></tr></thead><tbody>${b.rows.map(r => `<tr><td lang="fr" class="fr-cell">${frt(r[0])}<br>${audioBtns(r[0], { noSlow: true, label: t('audio.listen') })}</td><td>${h(tx(r[1]))}</td><td>${h(tx(r[2]))}</td></tr>`).join('')}</tbody></table></div><br>`;
      case 'examples': return `<div class="scroll-x"><table><tbody>${b.rows.map(r => `<tr><td lang="fr" class="fr-cell">${frt(r[0])}</td><td>${h(tx(r[1]))}</td><td>${audioBtns(r[0], { noSlow: true, label: t('audio.listen') })}</td></tr>`).join('')}</tbody></table></div><br>`;
      case 'mistakes': return `<div class="scroll-x"><table><thead><tr><th>${t('info.wrong')}</th><th>${t('info.right')}</th><th>${t('info.why')}</th></tr></thead><tbody>${b.rows.map(r => `<tr><td lang="fr"><span class="wrong">${frt(r[0])}</span></td><td lang="fr" class="right fr-cell">${frt(r[1])}</td><td>${h(tx(r[2]))}</td></tr>`).join('')}</tbody></table></div><br>`;
      case 'say': return `<div>${b.items.map(i => `<div class="rep-item"><div><span class="fr" lang="fr">${frt(i[0])}</span> <span class="ipa">[${h(i[1])}]</span></div>${audioBtns(i[0])}</div>`).join('')}</div><br>`;
      case 'reveal': return b.rows.map(r => `<details class="card"><summary>${h(tx(r[0]))}</summary><p class="fr" lang="fr" style="margin:.6rem 0 0;font-size:1.2rem">${frt(r[1])}</p>${audioBtns(r[1])}</details>`).join('');
    }
    return '';
  }

  // ---------- Flashcards (learn & FSRS review) ----------
  function cardData(key) {
    if (VOCAB[key]) return VOCAB[key];
    const c = A.S.cards[key]; return c && c.data ? c.data : null;
  }
  function flashView(desc) {
    const k = dkey(desc), a = A.P.ans[k] || {}, v = cardData(desc.card);
    if (!v) return `<p>${t('flash.missing')}</p>`;
    const card = A.S.cards[desc.card];
    const head = desc.learn && !(card && card.reps) ? t('flash.new') : t('flash.review');
    const art = v.article ? (v.article === 'l’' ? 'l’' : v.article + ' ') : '';
    let out = `<p class="kicker">${head}</p><div class="card flash"><div class="word" lang="fr"><span class="art">${h(art)}</span>${frt(v.fr)}</div>`;
    if (v.ipa) out += `<div class="ipa">[${h(v.ipa)}]</div>`;
    const meta = [v.gender ? (v.gender === 'm' ? t('flash.masc') : v.gender === 'mf' ? t('flash.mf') : t('flash.fem')) : '', v.pos ? t('pos.' + v.pos.split(' ')[0]) : ''].filter(Boolean).join(' · ');
    if (meta) out += `<div class="gender muted">${h(meta)}</div>`;
    out += `<div style="margin-top:1rem">${audioBtns(art + v.fr.replace('…', ''))}</div>`;
    if (!a.flipped) return out + `<div style="margin-top:1.4rem"><button class="btn primary" data-act="flip">${t('flash.show')}</button></div></div>`;
    out += `<hr style="border:0;border-top:1px solid var(--line);margin:1.3rem 0">
      <div style="font-size:1.2rem" lang="${A.exLang()}"><b>${h(A.exLang() === 'vi' ? v.vi : v.en)}</b></div>`;
    if (v.plural) out += `<p class="small muted" style="margin-top:.6rem">${t('flash.plural')}: <span lang="fr">${frt((v.article ? 'les ' : '') + v.plural)}</span></p>`;
    if (v.ex) out += `<p style="margin-top:1rem"><span class="fr" lang="fr" style="font-size:1.15rem">${frt(v.ex.fr)}</span><br><span class="muted">${h(v.ex[A.exLang()] || v.ex.en)}</span></p>${audioBtns(v.ex.fr, { label: t('audio.example') })}`;
    if (v.conj) out += `<p class="small muted" style="margin-top:.6rem">${h(tx(v.conj))}</p>`;
    if (v.note) out += `<p class="small" style="margin-top:.6rem">${h(tx(v.note))}</p>`;
    out += `</div>`;
    if (a.rated) return out + `<p class="muted" style="margin-top:1rem" role="status">${t('flash.rated')}</p>`;
    // Two plain answers (owner decision 2026-12-09): « Not yet » = FSRS Again (comes back soon), « I knew it » = Good.
    out += `<p style="margin-top:1.2rem;margin-bottom:.3rem">${t('flash.how')}</p><div class="rate">` +
      `<button class="btn" data-act="rate" data-g="1">${t('rate.1')}</button><button class="btn primary" data-act="rate" data-g="3">${t('rate.3')}</button></div>` +
      `<p class="small muted" style="margin-top:.5rem">${t('flash.rateNote')}</p>`;
    return out;
  }

  // ---------- Exercises ----------
  function feedback(ex, a) {
    if (!a.final) return '';
    const ok = a.res === 'correct';
    const title = ok ? t('fb.correct') : a.res === 'accent' ? t('fb.accent') : t('fb.incorrect');
    return `<div class="fb ${ok ? 'ok' : 'bad'}" tabindex="-1" role="status"><strong>${title}</strong>
      ${ok ? '' : `<div>${t('fb.answer')}: <span class="fr" lang="fr">${frt(A.correctText(ex))}</span></div>`}
      <div>${h(tx(ex.explanation))}</div></div>`;
  }
  function exView(desc, s) {
    const ex = s.ex, k = dkey(desc), a = A.P.ans[k] || {};
    let out = `<p class="kicker">${t('comp.' + ex.competency)}</p><p class="prompt">${h(tx(ex.prompt))}</p>`;
    if (ex.audio) out += `<div style="margin-bottom:1rem">${audioBtns(ex.audio, { label: t('audio.listen') })}</div>`;
    if (ex.type === 'mcq') {
      out += `<div class="choices" role="group" aria-label="${h(t('ex.options'))}">` + ex.options.map((o, i) => {
        let cls = 'choice opt';
        if (a.final && i === ex.answer) cls += ' correct';
        if (a.final && i === a.given && a.res !== 'correct') cls += ' chosen-wrong';
        const isFr = !(A.exLang() === 'vi' && ex.optionsVi);
        return `<button class="${cls}" data-act="mcq" data-i="${i}" ${a.final ? 'aria-disabled="true"' : ''} aria-pressed="${a.given === i}"><span ${isFr ? 'lang="fr" class="fr"' : ''} style="font-size:1.08rem">${frt(A.optText(ex, i))}</span></button>`;
      }).join('') + `</div>`;
    } else if (ex.type === 'text') {
      if (ex.frame) out += `<p class="frame" lang="fr">${frt(ex.frame)}</p>`;
      const id = 'inp-' + k.replace(/[^a-z0-9-]/gi, '_');
      out += `<label class="sr" for="${id}">${t('ex.yourAnswer')}</label><input type="text" id="${id}" data-keep data-enter="checkText" lang="fr" autocomplete="off" autocapitalize="off" spellcheck="false" ${a.final ? `readonly value="${h(a.given)}"` : ''}>`;
      if (!a.final) out += `<div class="accents" aria-label="${h(t('ex.accents'))}">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'ë', 'œ', '’'].map(c => `<button data-act="ins" data-c="${c}" data-for="${id}" aria-label="${h(t('ex.insert', { c }))}">${c}</button>`).join('')}</div>
        <button class="btn primary" data-act="checkText" data-for="${id}">${t('ex.check')}</button>`;
    } else if (ex.type === 'order') {
      const pick = a.pick || [];
      const line = pick.map((ti, j) => `<button data-act="unpick" data-j="${j}" lang="fr" ${a.final ? 'disabled' : ''}>${frt(ex.tokens[ti])}</button>`).join('');
      const bank = ex.tokens.map((tok, ti) => pick.indexOf(ti) === -1 ? `<button data-act="pick" data-ti="${ti}" lang="fr" ${a.final ? 'disabled' : ''}>${frt(tok)}</button>` : '').join('');
      out += `<p class="small muted">${t('ex.orderHelp')}</p><div class="tokens" aria-label="${h(t('ex.yourSentence'))}">${line || `<span class="muted small">${t('ex.tapWords')}</span>`}</div><div class="tokens" style="border-style:solid">${bank || ''}</div>`;
      if (!a.final) out += `<button class="btn primary" data-act="checkOrder" ${pick.length === ex.tokens.length ? '' : 'disabled'}>${t('ex.check')}</button>`;
    } else if (ex.type === 'match') {
      return out + matchView(k, ex, a);
    }
    return out + feedback(ex, a);
  }
  function matchView(k, ex, a) {
    const n = ex.pairs.length, gcd = (a, b) => b ? gcd(b, a % b) : a;
    const m = [5, 3, 7, 11, 13].find(x => gcd(x, n) === 1) || 1; // multiplier coprime with n, so the shuffle is a true permutation
    const order = ex.pairs.map((_, i) => (i * m + 2) % n); // fixed shuffle for the right column
    const done = a.done || [];
    let out = `<div class="match">`;
    for (let r = 0; r < n; r++) {
      const li = r, ri = order[r];
      out += `<button class="choice ${done.indexOf(li) !== -1 ? 'done' : ''}" data-act="mL" data-i="${li}" aria-pressed="${a.sel === li}" ${done.indexOf(li) !== -1 ? 'disabled' : ''}><span class="fr" lang="fr">${frt(ex.pairs[li][0])}</span></button>`;
      out += `<button class="choice ${done.indexOf(ri) !== -1 ? 'done' : ''}" data-act="mR" data-i="${ri}" ${done.indexOf(ri) !== -1 || a.sel == null ? 'disabled' : ''}>${h(tx(ex.pairs[ri][1]))}</button>`;
    }
    out += `</div><p class="small muted" role="status" style="margin-top:.7rem">${a.final ? '' : a.lastWrong ? t('match.wrong') : t('match.help')}</p>`;
    if (a.final) out += `<div class="fb ${a.res === 'correct' ? 'ok' : 'bad'}" tabindex="-1" role="status"><strong>${a.res === 'correct' ? t('fb.correct') : t('match.done', { n: (a.wrong || []).length })}</strong>${h(tx(ex.explanation))}</div>`;
    return out;
  }

  // ---------- Listening ----------
  function dialogueView(desc, s) {
    const a = A.P.ans[dkey(desc)] || {};
    const all = s.lines.map(l => l.fr);
    let out = `<p class="kicker">${t('comp.listening')}</p><h1 style="font-size:1.7rem">${h(tx(s.heading))}</h1><p class="muted">${h(tx(s.context))}</p>
      <div class="row" style="margin:1rem 0">${audioBtns(all, { label: t('audio.playAll') })}</div>
      <div class="row"><button class="btn small" data-act="toggle" data-f="tr" aria-pressed="${!!a.tr}">${a.tr ? t('listen.hideTranscript') : t('listen.showTranscript')}</button>
      ${a.tr ? `<button class="btn small" data-act="toggle" data-f="trans" aria-pressed="${!!a.trans}">${a.trans ? t('listen.hideTrans') : t('listen.showTrans')}</button>` : ''}</div>
      <p class="small muted" style="margin-top:.6rem">${t('listen.tip')}</p><div>`;
    s.lines.forEach((l, i) => {
      out += `<div class="line">${audioBtns(l.fr, { noSlow: true, label: t('listen.line', { n: i + 1 }) })}<span class="sp">${h(l.sp)}</span>
        <span class="txt" lang="fr">${a.tr ? frt(l.fr) : '<span class="muted" style="font-family:var(--sans);font-size:.9rem">' + t('listen.hidden') + '</span>'}</span>
        ${a.tr && a.trans ? `<span class="muted small" style="grid-column:2">${h(l[A.exLang()] || l.en)}</span>` : ''}</div>`;
    });
    out += `</div><p class="small muted" style="margin-top:1rem">${t('audio.synthetic')}</p>`;
    if (s.glossary) out += `<div class="tip"><b>${t('listen.glossary')}</b>${s.glossary.map(g => `<span lang="fr" class="fr">${frt(g[0])}</span> — ${h(tx(g[1]))}`).join('<br>')}</div>`;
    return out;
  }

  // ---------- Reading ----------
  function readingView(desc, s) {
    const a = A.P.ans[dkey(desc)] || {}, sel = a.ann;
    const mins = Math.max(1, Math.round(s.words / 60));
    let out = `<p class="kicker">${t('comp.reading')}</p><h1 lang="fr" style="font-size:1.9rem">${h(tx(s.heading))}</h1>
      <div class="row small muted" style="margin-bottom:1rem"><span>${t('read.meta', { w: s.words, m: mins })}</span><span class="tag">Pre-A1</span><span class="tag gold">${t('read.original')}</span></div>
      <div class="row" style="margin-bottom:1rem">${audioBtns(s.paras.map(p => p.replace(/\{\{([^|]+)\|[^}]+\}\}/g, '$1')), { label: t('read.listen') })}
      <span class="row" role="group" aria-label="${h(t('read.size'))}"><button class="btn small" data-act="font" data-d="-1" aria-label="${h(t('read.smaller'))}">A−</button><button class="btn small" data-act="font" data-d="1" aria-label="${h(t('read.bigger'))}">A+</button></span></div>
      <p class="small muted">${t('read.tapHelp')}</p><div class="reading" lang="fr">`;
    s.paras.forEach(p => {
      const html = frt(p).replace(/\{\{([^|]+)\|([^}]+)\}\}/g, (_, w, id) => `<button class="ann" data-act="ann" data-id="${id}" aria-expanded="${sel === id}">${w}</button>`);
      out += `<p>${html}</p>`;
    });
    out += `</div>`;
    if (sel && s.annotations[sel]) {
      const n = s.annotations[sel], key = 'ann:' + sel, saved = !!A.S.cards[key];
      out += `<div class="card ann-panel" role="region" aria-label="${h(t('read.annotation'))}"><div class="fr" lang="fr" style="font-size:1.25rem">${frt(n.fr)}</div>
        <div lang="${A.exLang()}"><b>${h(A.exLang() === 'vi' ? n.vi : n.en)}</b></div>${n.note ? `<p class="small muted" style="margin-top:.4rem">${h(tx(n.note))}</p>` : ''}
        <div class="row" style="margin-top:.6rem">${audioBtns(n.fr, { noSlow: true })}<button class="btn small" data-act="saveWord" data-id="${h(sel)}" data-step="${h(desc.id)}" ${saved ? 'disabled' : ''}>${saved ? t('read.saved') : t('read.save')}</button></div></div>`;
    }
    return out;
  }

  // ---------- Pronunciation: listen & repeat ----------
  function repeatView(desc, s) {
    let out = `<p class="kicker">${t('comp.pronunciation')}</p><h1 style="font-size:1.7rem">${h(tx(s.heading))}</h1><p>${t('rep.help')}</p>`;
    s.items.forEach((it, i) => {
      out += `<div class="rep-item"><div><div class="fr" lang="fr">${frt(it.fr)}</div><div class="ipa">[${h(it.ipa)}]</div></div><div>${audioBtns(it.fr)}</div>
        <div style="grid-column:1/-1">${recUI(desc.id + ':' + i)}</div></div>`;
    });
    return out + `<p class="small muted" style="margin-top:1rem">${t('rep.noScore')}</p>`;
  }

  // ---------- Writing ----------
  function writeView(desc, s) {
    const k = dkey(desc), a = A.P.ans[k] || {}, id = 'w-' + k.replace(/[^a-z0-9-]/gi, '_');
    const text = a.text || '';
    const words = (text.trim().match(/\S+/g) || []).length;
    let out = `<p class="kicker">${t('comp.writing')}</p><p class="prompt">${h(tx(s.prompt))}</p>
      <label class="field"><span>${t('write.yourText')}</span><textarea id="${id}" data-keep data-bind="${h(k)}" lang="fr" spellcheck="false" ${a.final ? 'readonly' : ''}>${h(text)}</textarea></label>
      <p class="small muted" id="${id}-count">${t('write.words', { n: words })}</p>
      <div class="row"><button class="btn" data-act="hints" ${a.final ? 'disabled' : ''}>${t('write.check')}</button><button class="btn ghost" data-act="toggle" data-f="model">${a.model ? t('write.hideModel') : t('write.showModel')}</button></div>`;
    if (a.hints) out += `<div class="card" style="margin-top:1rem"><p class="small muted">${t('write.hintsNote')}</p><ul>${s.hints.map((hn, i) => `<li>${a.hints[i] ? '✓ ' + h(tx(hn.label)) : h(tx(hn.miss))}</li>`).join('')}</ul></div>`;
    if (a.model) out += `<div class="tip"><b>${t('write.model')}</b><span class="fr" lang="fr" style="font-size:1.15rem">${frt(s.model)}</span></div>`;
    out += `<fieldset class="card" style="margin-top:1rem"><legend>${t('write.checklist')}</legend>` + s.checklist.map((c, i) =>
      `<label class="row" style="margin:.35rem 0"><input type="checkbox" data-act="check" data-i="${i}" ${(a.checks || [])[i] ? 'checked' : ''} ${a.final ? 'disabled' : ''}> <span>${h(tx(c))}</span></label>`).join('') + `</fieldset>`;
    if (a.final) out += `<p class="fb ok" role="status">${t('write.saved')}</p>`;
    else out += `<div style="margin-top:1rem"><button class="btn primary" data-act="saveWriting" ${words >= 3 ? '' : 'disabled'} id="${id}-save">${t('write.save')}</button> <span class="small muted">${t('write.min')}</span></div>`;
    return out;
  }

  // ---------- Speaking ----------
  function speakView(desc, s) {
    const k = dkey(desc), a = A.P.ans[k] || {};
    let out = `<p class="kicker">${t('comp.speaking')}</p><p class="prompt">${h(tx(s.prompt))}</p>
      <div class="card"><p class="fr" lang="fr" style="font-size:1.35rem">${frt(s.question)}</p>${audioBtns(s.question)}</div>
      <h3 style="margin-top:1.4rem">${t('speak.yourAnswer')}</h3>${recUI(desc.id)}
      <details class="card" style="margin-top:1rem"><summary>${t('speak.reference')}</summary><p class="fr" lang="fr" style="font-size:1.2rem;margin:.6rem 0">${frt(s.reference)}</p>${audioBtns(s.reference)}</details>
      <h3 style="margin-top:1.4rem">${t('speak.self')}</h3><p class="small muted">${t('speak.selfNote')}</p>
      <div class="choices cols">${['clear', 'practice'].map(r => `<button class="choice" data-act="selfRate" data-r="${r}" aria-pressed="${a.rating === r}" ${a.final ? 'aria-disabled="true"' : ''}>${t('speak.' + r)}</button>`).join('')}</div>`;
    return out;
  }

  // ---------- Summary ----------
  function summaryView(desc) {
    const d = A.DAYS[desc.dayId], P = A.P;
    const answers = Object.values(P.ans).filter(x => x.final && x.res);
    const ok = answers.filter(x => x.res === 'correct').length;
    const learned = Object.values(A.S.cards).filter(c => c.history && c.history[0] && A.E.localDateKey(c.history[0].at, A.S.prefs.tz) === A.today()).length;
    const mist = A.openMistakes().filter(m => STEP[m.id] && STEP[m.id].dayId === d.id).length;
    return `<p class="kicker">${t('sum.kicker')}</p><h1 style="font-size:1.9rem">${t('sum.title')}</h1>
      <div class="grid g3" style="margin:1.2rem 0"><div class="card"><div class="kpi">${ok}/${answers.length}</div><div class="label">${t('sum.correct')}</div></div>
      <div class="card"><div class="kpi">${learned}</div><div class="label">${t('sum.words')}</div></div>
      <div class="card"><div class="kpi">${mist}</div><div class="label">${t('sum.mistakes')}</div></div></div>
      <h3>${t('sum.outcomes')}</h3><ul>${d.outcomes.map(o => `<li>${h(tx(o))}</li>`).join('')}</ul>
      <p class="notice plain">${t('sum.note')}</p>`;
  }
  function finishedView() {
    const mins = A.fmtMin(A.S.log[A.today()] || 0);
    const stamps = A.views.newStampsBlock(A.P && A.P.stamps, A.P && A.P.cultureStamps);
    const pl = A.P && A.P.placement && A.S.placements.find(r => r.id === A.P.placement.resultId);
    if (pl) return `<div class="player"><main id="main" class="p-body" tabindex="-1" style="padding-top:2.5rem">
      <p class="hero-date">${t('assess.resultKicker')}</p><h1>${t('place.resultTitle')}</h1>${A.views.placementResultView(pl)}
      <p class="notice plain small">${t('place.honesty')}</p>
      ${stamps}<div class="row" style="margin-top:1.2rem"><button class="btn" data-act="closePlayer" data-to="today">${t('fin.today')}</button></div>
    </main></div>`;
    const mk = A.P && A.P.mock && A.S.mocks.find(r => r.id === A.P.mock.resultId);
    if (mk) return `<div class="player"><main id="main" class="p-body" tabindex="-1" style="padding-top:2.5rem">
      <p class="hero-date">${t('assess.resultKicker')}</p><h1>${t('assess.resultTitle')}</h1>${A.views.mockResultCard(mk)}
      <p class="notice plain small">${t('mock.honestyShort')}</p>
      ${stamps}<div class="row" style="margin-top:1.2rem"><button class="btn primary" data-act="closePlayer" data-to="delf">${t('mock.openPage')}</button><button class="btn" data-act="closePlayer" data-to="today">${t('fin.today')}</button></div>
    </main></div>`;
    const res = A.P && A.P.assess && A.S.assessments.find(r => r.id === A.P.assess.resultId);
    if (res) return `<div class="player"><main id="main" class="p-body" tabindex="-1" style="padding-top:2.5rem">
      <p class="hero-date">${t('assess.resultKicker')}</p><h1>${t('assess.resultTitle')}</h1>${A.views.resultCard(res)}
      <p class="notice plain small">${t('assess.honestyShort')}</p>
      ${stamps}<div class="row" style="margin-top:1.2rem"><button class="btn primary" data-act="closePlayer" data-to="assess">${t('assess.openPage')}</button><button class="btn" data-act="closePlayer" data-to="today">${t('fin.today')}</button></div>
    </main></div>`;
    return `<div class="player"><main id="main" class="p-body" tabindex="-1" style="text-align:center;padding-top:4rem">
      <p class="hero-date">${t('fin.kicker')}</p><h1>${t('fin.title')}</h1><p class="muted">${t('fin.body', { m: mins })}</p>${stamps}
      <div class="row" style="justify-content:center;margin-top:1.5rem"><button class="btn primary" data-act="closePlayer" data-to="progress">${t('fin.progress')}</button><button class="btn" data-act="closePlayer" data-to="today">${t('fin.today')}</button></div>
    </main></div>`;
  }

  A.renderPlayer = renderPlayer;
})();
