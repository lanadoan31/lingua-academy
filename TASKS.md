# TASKS — remaining backlog

Work top to bottom unless the owner says otherwise. Each content batch follows `docs/CONTENT_AUTHORING.md`; each task follows the definition of done in `CLAUDE.md`. Tick items here and log them in `PROGRESS.md`.

Legend: **[ ]** not started · **[~]** partly done · **[x]** done · *(owner)* needs the owner’s approval first.

## 1. Next up

- [ ] **Week 41 onwards** — B2 begins (section 2): Week 41 complex opinions and debate (advanced argumentation, logical connectors, nuance), then 42 subjonctif vs indicatif, 43 conditionnel passé, 44 complex sentences + checkpoint, 45 formal French, 46 critical reading, 47 persuasion, B2 milestone 48. Apply the French-culture-first rule (CLAUDE.md). In-story: Week 41 = Monday 2 – Saturday 7 August 2027; Thu arrives in Hanoi Monday 2 August (there until 20 August); Linh's last week in Hanoi — she writes the friends' album's last page in French and flies back to Lyon on 6 August; the grandmothers' Sunday call on 1 August (third); Thursday video 5 August (13 h Lyon / 18 h Hanoi) if Linh still has time; « Lettre de Hanoï » n° 6 (if any) would be her last; Sofia leaves for Madrid during August; the médiathèque talks start Tuesday 10 August (Yuki; Kenji may play Piaf afterwards, sound check 15 h 30).

## 2. Content batches (Weeks 5–52)

Author in order, one week per batch, with the review pass. Focus per week is in `docs/FRENCH_CURRICULUM.md` and `content/fr/curriculum.json`.

- [x] Weeks 5–7: family and adjective agreement; numbers 70–1000, dates and time; questions and negation (ne…pas, est-ce que, question words). Week 6 completes numbers (70–99 were deferred from Week 2).
- [x] Week 8: food and partitive articles — **checkpoint**.
- [x] Week 9: places and directions (aller, au / à la / aux, prepositions of place, il y a vs c’est, transport).
- [x] Week 10: shopping and preferences (clothes, ce/cet/cette/ces, colours, préférer, vouloir/pouvoir, in a shop).
- [x] Week 11: plans and instructions (futur proche, faire and the weather, imperative, venir and invitations, arrangements).
- [x] Week 12: **A1 milestone** (four-skill review and 24-item self-check of all of A1; scored assessments remain a separate feature).
- [x] Weeks 13–24 (A2) — complete: past tenses with the week-16 checkpoint; reflexives; comparisons; travel; health and obligation with the week-20 checkpoint; object pronouns; futur simple; relative pronouns and linking words; integration and the **A2 milestone (24)** (24-item self-check; scored assessments remain a separate feature).
- [x] Weeks 25–40 (B1) — complete: opinions; past narratives; conditionnel; si clauses + checkpoint 28; y/en; indirect speech; subjonctif intro; media + checkpoint 32; dont; register and professional correspondence; cause/consequence/purpose/concession; the passive + checkpoint 36; culture and travel (gérondif, contrast, description); problems and solutions; independent expression (celui, summaries, talks); integration and the **B1 milestone (40)** (24-item self-check, two per B1 strand; scored assessments remain a separate feature).
- [ ] Weeks 41–48 (B2): complex argument, subjonctif vs indicatif, conditionnel passé, complex sentences (checkpoint 44), formal French, critical reading, persuasion, **B2 milestone (48)**.
- [ ] Weeks 49–52: DELF B2 preparation (reading, listening, writing and speaking exam practice, full mock exam). Verify every DELF fact on france-education-international.fr first.

From about Week 20 on, reading and listening texts get longer; keep each session within the 45/60-minute budgets. The single-file build grows with the whole course; check its size near the end of B1 (published pages are limited to 16 MB) and drop it if needed, since the split build has no such limit.

- [ ] **Culture corners for Weeks 1–34** *(owner-approved 2026-12-01; do AFTER Week 52)*. Add, don't rewrite: append to every existing day a short « Coin culture » step (a French culture note at that week's level — history, landmarks, regions, food, fashion and beauty, lifestyle, savoir-vivre, the French mindset — plus 1–2 graded questions) with NEW step IDs; delete or reword nothing, so learner progress, flashcards and mistakes stay intact. Keep 45/60-minute budgets by trimming minutes from the longest activity. Re-run the AI review on each touched day (note it in `provenance.aiReview.notes`) and log it in `docs/REVIEW_LOG.md`. Facts must be well established.

## 3. Features not built yet

- [ ] **Placement test** for learners who choose “I’m not sure” or a level above Pre-A1. Today “not sure” starts at Week 1, and choosing A1 places the learner at Week 13 (`LEVEL_START_WEEK` in `src/engine.js`), i.e. it means “I have completed A1”. The onboarding labels should make that meaning clear, or a short test should decide.
- [ ] **Scored assessments and an Assessment Center.** Weekly day-6 checks are currently ordinary lesson exercises. Checkpoint and milestone weeks need scored tests (per-skill scores, pass thresholds from `E.THRESHOLDS`), a results history, and remediation that feeds the planner. The Today card “Next assessment” is a placeholder.
- [ ] **Extension weeks**: generate review weeks per learner from assessment gaps, without changing the core roadmap (Journey already shows an “Beyond B2 / extension” section with nothing in it).
- [ ] **DELF mock exams** (weeks 49–52 content plus scoring UI; the DELF page already lists mock exams as “not available yet” and records independent scores).
- [ ] **Reading Library daily article** at B1–B2 level (the Reading module lists it as planned).
- [ ] **Offline / PWA**: web app manifest and a service worker so the app installs and works offline (only where served over HTTP; keep the file:// build working).
- [ ] **Reminders** without a server: e.g. download an `.ics` calendar file of the study schedule from Preferences. Push reminders would need a server *(owner)*.
- [~] **Problem reports**: saved locally (`S.reports`) and included in the progress file since 2026-11-30. There is still no way to send them to the owner (that would need a server or an e-mail link; ask the owner).
- [ ] **Accessibility audit** with axe-core (WCAG 2.2 AA target) and fixes; keyboard-only and screen-reader pass of the lesson player.
- [ ] **Real-device test** of speech synthesis voices and microphone recording on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.

## 4. Quality and review

- [ ] **Human teacher review** of Weeks 1–15 (and each later batch). Give the reviewer `docs/content/week-NN.md`; record sign-off in each day’s `provenance.humanReview` (name, date, scope) — only from a real reviewer. Add a “Teacher-reviewed” column to the coverage report (it already exists, at 0).
- [ ] **Recover the original specification** (three parts) from the owner and save it in `docs/spec/`; reconcile `docs/PRODUCT_REQUIREMENTS.md` and acceptance criteria AC-01…AC-23 with it.
- [ ] Verify DELF B2 figures (sections, timings, pass marks) against the official site and record the source URL and date in the app’s DELF strings.
- [ ] Topic label `topic.names` in `src/i18n.js` reads “Comprehension” — rename the content topic or the label so they match.
- [ ] `scripts/check-i18n.js` only scans Week 1 Day 1 for topic labels; content QA covers all days. Consider merging the two checks.
- [ ] Decide on replanning after a finished day: “Rebuild today’s plan” then offers the next day’s lessons against a fresh budget, because `mergePlan` does not count minutes already done today. Either cap it (strict budget rule) or label the extra lessons as optional extra study.
- [ ] Consider a cross-day continuity check (character facts) in QA; today it is manual against `docs/CHARACTERS.md`.
- [ ] QA ideas from the A2 review passes: flag multiple-choice options on verb forms that are not in a conjugation table (invented distractors keep appearing: prendu, choisé, attendé, mangeions…), and gap-fills in past-tense weeks where the present would also be correct without a past context.

## 5. Larger options *(owner)*

- [ ] Port to the original target stack: Next.js App Router + React + strict TypeScript + Tailwind + shadcn/ui + Zod + next-intl; Dexie/IndexedDB; Vitest, Testing Library, Playwright, axe; Vercel Hobby. Must keep the same UI and behaviour, all content IDs and progress data. Port `src/engine.js` and its tests first; content stays as JSON validated by Zod schemas.
- [ ] Optional accounts and sync (Supabase with row-level security), with guest mode still working without credentials.

## Done (for reference)

- [x] 52-week curriculum roadmap (outline for all 312 sessions).
- [x] App MVP: onboarding, Today, Daily Study, Journey, all practice modules, Mistake Notebook, Progress, DELF page, Preferences, lesson player, EN/VI, light/dark.
- [x] Learning engine: grading, FSRS scheduling, planner with deferral, progression, competency evidence, DELF readiness.
- [x] Content Weeks 1–15 (90 sessions, 1834 graded exercises; all of A1 and Weeks 13–15 of A2), AI-reviewed; Week 4 includes the four-week checkpoint (as a self-check; scored assessments are still a separate feature).
- [x] Content pipeline: validation, automated QA, readable exports, review log, character list.
- [x] Browser tests covering every authored day.
- [x] Progress export and import (Preferences and first screen), with file checks and confirmation.
- [x] Public site on GitHub Pages (https://lanadoan31.github.io/lingua-academy/), updated automatically from the committed `dist/` by `.github/workflows/pages.yml`.
- [x] Per-week content loading: outline in the page, one lesson file per week loaded on demand (works from disk), single-file build kept as `dist/lingua-academy-single.html`.
