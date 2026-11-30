# TASKS — remaining backlog

Work top to bottom unless the owner says otherwise. Each content batch follows `docs/CONTENT_AUTHORING.md`; each task follows the definition of done in `CLAUDE.md`. Tick items here and log them in `PROGRESS.md`.

Legend: **[ ]** not started · **[~]** partly done · **[x]** done · *(owner)* needs the owner’s approval first.

## 1. Next up

- [ ] **Week 4 — Everyday activities (checkpoint week).** Regular -er verbs in the present (parler, habiter, travailler, aimer, regarder, écouter, manger…), common actions, basic word order (subject–verb–object). Day 6 is the **four-week checkpoint**: a fuller assessment of Weeks 1–4 across all four skills (not only Week 4). Several -er forms (j’habite, je parle, je travaille, je cherche) were taught as fixed phrases in Weeks 1–3; Week 4 should name and systematise them.
- [ ] **Per-week content loading** (before about Week 15). The single bundle is 574 KB at 18 sessions and would pass the 16 MB limit of a published page near the end of the year. Keep `dist/index.html` working from disk: e.g. build the shell with the manifest only, plus one `dist/content/week-NN.js` per week loaded on demand by a `<script>` tag, with a combined single-file build kept as an option. Player, Journey, Vocabulary, Mistakes and the planner all read `DAYS`/`STEP`/`VOCAB` maps built at startup in `src/app.js`; they must handle weeks not yet loaded.
- [ ] **Progress export and import.** Progress lives only in `localStorage`. Add “Download my progress” (JSON file) and “Restore from file” in Preferences → Your data, with schema check and a confirmation before overwriting. Also lets learners move from the published artifact to a local copy.

## 2. Content batches (Weeks 5–52)

Author in order, one week per batch, with the review pass. Focus per week is in `docs/FRENCH_CURRICULUM.md` and `content/fr/curriculum.json`.

- [ ] Weeks 5–7: family and adjective agreement; numbers 70–1000, dates and time; questions and negation (ne…pas, est-ce que, question words). Week 6 completes numbers (70–99 were deferred from Week 2).
- [ ] Week 8: food and partitive articles — **checkpoint**.
- [ ] Weeks 9–11: places and il y a, aller; shopping, demonstratives, vouloir/pouvoir; futur proche, imperative, invitations.
- [ ] Week 12: **A1 milestone assessment** (four skills, all of A1).
- [ ] Weeks 13–24 (A2): passé composé with avoir and être, imparfait, passé composé vs imparfait (checkpoint 16), reflexives, comparisons, travel, health and obligation (checkpoint 20), object pronouns, futur simple, relative pronouns, **A2 milestone (24)**.
- [ ] Weeks 25–40 (B1): opinions, past narratives and plus-que-parfait, conditionnel, si clauses (checkpoint 28), y/en, indirect speech, subjonctif intro, media (checkpoint 32), dont, register, cause/consequence, passive (checkpoint 36), culture, argument, independent expression, **B1 milestone (40)**.
- [ ] Weeks 41–48 (B2): complex argument, subjonctif vs indicatif, conditionnel passé, complex sentences (checkpoint 44), formal French, critical reading, persuasion, **B2 milestone (48)**.
- [ ] Weeks 49–52: DELF B2 preparation (reading, listening, writing and speaking exam practice, full mock exam). Verify every DELF fact on france-education-international.fr first.

From about Week 20 on, reading and listening texts get longer; keep each session within the 45/60-minute budgets and the size budget.

## 3. Features not built yet

- [ ] **Placement test** for learners who choose “I’m not sure” or a level above Pre-A1. Today “not sure” starts at Week 1, and choosing A1 places the learner at Week 13 (`LEVEL_START_WEEK` in `src/engine.js`), i.e. it means “I have completed A1”. The onboarding labels should make that meaning clear, or a short test should decide.
- [ ] **Scored assessments and an Assessment Center.** Weekly day-6 checks are currently ordinary lesson exercises. Checkpoint and milestone weeks need scored tests (per-skill scores, pass thresholds from `E.THRESHOLDS`), a results history, and remediation that feeds the planner. The Today card “Next assessment” is a placeholder.
- [ ] **Extension weeks**: generate review weeks per learner from assessment gaps, without changing the core roadmap (Journey already shows an “Beyond B2 / extension” section with nothing in it).
- [ ] **DELF mock exams** (weeks 49–52 content plus scoring UI; the DELF page already lists mock exams as “not available yet” and records independent scores).
- [ ] **Reading Library daily article** at B1–B2 level (the Reading module lists it as planned).
- [ ] **Offline / PWA**: web app manifest and a service worker so the app installs and works offline (only where served over HTTP; keep the file:// build working).
- [ ] **Reminders** without a server: e.g. download an `.ics` calendar file of the study schedule from Preferences. Push reminders would need a server *(owner)*.
- [ ] **Problem reports**: currently saved locally only (`S.reports`). Add export (part of progress export) so the owner can collect them.
- [ ] **Accessibility audit** with axe-core (WCAG 2.2 AA target) and fixes; keyboard-only and screen-reader pass of the lesson player.
- [ ] **Real-device test** of speech synthesis voices and microphone recording on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.

## 4. Quality and review

- [ ] **Human teacher review** of Weeks 1–3 (and each later batch). Give the reviewer `docs/content/week-NN.md`; record sign-off in each day’s `provenance.humanReview` (name, date, scope) — only from a real reviewer. Add a “Teacher-reviewed” column to the coverage report (it already exists, at 0).
- [ ] **Recover the original specification** (three parts) from the owner and save it in `docs/spec/`; reconcile `docs/PRODUCT_REQUIREMENTS.md` and acceptance criteria AC-01…AC-23 with it.
- [ ] Verify DELF B2 figures (sections, timings, pass marks) against the official site and record the source URL and date in the app’s DELF strings.
- [ ] Topic label `topic.names` in `src/i18n.js` reads “Comprehension” — rename the content topic or the label so they match.
- [ ] `scripts/check-i18n.js` only scans Week 1 Day 1 for topic labels; content QA covers all days. Consider merging the two checks.
- [ ] Decide on replanning after a finished day: “Rebuild today’s plan” then offers the next day’s lessons against a fresh budget, because `mergePlan` does not count minutes already done today. Either cap it (strict budget rule) or label the extra lessons as optional extra study.
- [ ] Consider a cross-day continuity check (character facts) in QA; today it is manual against `docs/CHARACTERS.md`.

## 5. Larger options *(owner)*

- [ ] Port to the original target stack: Next.js App Router + React + strict TypeScript + Tailwind + shadcn/ui + Zod + next-intl; Dexie/IndexedDB; Vitest, Testing Library, Playwright, axe; Vercel Hobby. Must keep the same UI and behaviour, all content IDs and progress data. Port `src/engine.js` and its tests first; content stays as JSON validated by Zod schemas.
- [ ] Optional accounts and sync (Supabase with row-level security), with guest mode still working without credentials.

## Done (for reference)

- [x] 52-week curriculum roadmap (outline for all 312 sessions).
- [x] App MVP: onboarding, Today, Daily Study, Journey, all practice modules, Mistake Notebook, Progress, DELF page, Preferences, lesson player, EN/VI, light/dark.
- [x] Learning engine: grading, FSRS scheduling, planner with deferral, progression, competency evidence, DELF readiness.
- [x] Content Weeks 1–3 (18 sessions, 411 graded exercises), AI-reviewed.
- [x] Content pipeline: validation, automated QA, readable exports, review log, character list.
- [x] Browser tests covering every authored day.
