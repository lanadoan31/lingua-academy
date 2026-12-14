# TASKS — remaining backlog

Work top to bottom unless the owner says otherwise. Each content batch follows `docs/CONTENT_AUTHORING.md`; each task follows the definition of done in `CLAUDE.md`. Tick items here and log them in `PROGRESS.md`.

Legend: **[ ]** not started · **[~]** partly done · **[x]** done · *(owner)* needs the owner’s approval first.

## 1. Next up

- [x] **Features** — §3 done where no owner decision is needed (2026-12-02). All 52 content weeks and the Weeks 1–34 culture corners are done.
- [ ] **Owner / person needed:** teacher review (§4), real-device and screen-reader tests (§3), the replanning decision and problem-report sending (§3–4), push reminders, accounts and the stack port (§5), the original specification (§4).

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
- [x] Weeks 41–48 (B2) — complete: complex opinions and debate; subjonctif vs indicatif; conditionnel passé and advanced si; complex sentences + checkpoint 44; formal French; critical reading; persuasion; **B2 milestone (48)**.
- [x] Weeks 49–52: DELF B2 preparation — complete (reading, listening, writing and speaking, mock exam week and readiness self-report); facts in `docs/DELF_B2_FACTS.md`, checked on FEI on 2026-12-02.

From about Week 20 on, reading and listening texts get longer; keep each session within the 45/60-minute budgets. The single-file build grows with the whole course; check its size near the end of B1 (published pages are limited to 16 MB) and drop it if needed, since the split build has no such limit.

- [x] **Culture corners for Weeks 1–34** *(owner-approved 2026-12-01; done 2026-12-02 — see `docs/CONTENT_AUTHORING.md`)*. Add, don't rewrite: append to every existing day a short « Coin culture » step (a French culture note at that week's level — history, landmarks, regions, food, fashion and beauty, lifestyle, savoir-vivre, the French mindset — plus 1–2 graded questions) with NEW step IDs; delete or reword nothing, so learner progress, flashcards and mistakes stay intact. Keep 45/60-minute budgets by trimming minutes from the longest activity. Re-run the AI review on each touched day (note it in `provenance.aiReview.notes`) and log it in `docs/REVIEW_LOG.md`. Facts must be well established.

## 3. Features not built yet

- [x] **Placement test** (2026-12-02). Offered on Today after choosing « Not sure » in onboarding, and from Preferences at any time: 8 multiple-choice grammar items per level (curated in `content/fr/source/_placement.js`, bundled in the page), stops at the first level under 6/8, suggests the start week; the learner applies it or keeps their start. Answers do not count as evidence or mistakes. The onboarding notes now say what choosing a level means (A1 = completed A1 → Week 13) and no longer claim lessons or placement are missing. Grammar only — a listening section would make it fairer *(content work)*.
- [x] **Scored assessments and an Assessment Center** (2026-12-02). The day-6 session of each checkpoint and milestone week (4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48) can be taken as a scored test from the new Assessments page once days 1–5 are complete: first answers to auto-graded items only, per-skill scores, internal targets (`E.ASSESS_PASS`: 75 % overall, 60 % per skill with ≥ 3 items, 90 % coverage), results history, weak topics; missed items go to the Mistake Notebook, which the planner already schedules. Today’s “Upcoming assessment” card and a Progress card show it; DELF readiness counts a Week-48 test at target. Retakes allowed; best and latest kept.
- [x] **Extension weeks** (2026-12-02). From any scored test that missed its target, « Build a review week from these gaps » creates up to six sessions (one per weak topic, then per weak skill; ≤ 12 graded questions each from the weeks the test covered — a checkpoint its 4 weeks, a milestone its level; open mistakes first, and redoing them resolves them). Listed in the Journey's extension section; optional, outside the roadmap and the daily plan.
- [x] **DELF mock exams** (2026-12-02). Two practice mocks on the DELF page, built from the DELF-format tasks of Weeks 51 and 52 (`E.MOCKS`), open from that week of the curriculum: listening and reading scored from first answers and scaled to /25; writing and speaking self-scored on the five criteria of the FEI candidate manual’s grids; total, the FEI rule (50/100, none under 5/25) and the course target (70, 15 per part); history; complete mocks feed the DELF readiness ladder. Labelled as practice estimates. A third, unseen mock paper would make the estimate fairer *(content work)*.
- [x] **Reading Library** (2026-12-02). Reading page: « Text of the day » (a course text from the weeks already reached, same all day, `E.textOfDay`) and the library of all 159 reading texts grouped by level with read counts. The coverage tables of Reading, Listening, Writing, Speaking and Pronunciation said « Not yet available » for content that exists; corrected (« In the course », or « Introduced » for the French R and /y/–/u/, which have no activity of their own). Real news articles would need a licensed source and are not planned.
- [x] **Path to B2** (2026-12-14, owner request). Clear level progress and estimates on Today and Progress (`engine.levelPath`); see FEATURES and BUSINESS_RULES §2. Possible follow-up *(owner)*: show the what-if line on Today too, or let learners pick their own target date.
- [x] **Offline / PWA** (2026-12-02). Manifest, icons and a service worker that precaches the shell and all 52 week files (versioned by content hash); registered only for the split build over http(s), so the file:// builds are unchanged. Preferences shows « Offline use » status. Install prompts are the browser's own. Real-device install check (iOS Safari, Android Chrome) still to do with the other device tests.
- [x] **Reminders without a server** (2026-12-02): Preferences → « Download calendar file (.ics) »: a weekly event on the study days at the chosen time, lasting the daily budget, alarm 10 minutes before (floating local time), plus the exam date if set (`E.icsCalendar`, RFC 5545).
- [ ] Push reminders sent by the app would need a server *(owner)*.
- [~] **Problem reports**: saved locally (`S.reports`) and included in the progress file since 2026-11-30. There is still no way to send them to the owner (that would need a server or an e-mail link; ask the owner).
- [x] **Accessibility audit** (2026-12-02): axe-core WCAG 2.2 AA + best practice on every page, onboarding and the player in both themes, plus a keyboard-only pass of the player — now `tests/e2e/a11y.py`, 0 violations. Fixes and details in `docs/ACCESSIBILITY.md`.
- [ ] Screen-reader pass with real assistive technology (NVDA, VoiceOver, TalkBack) and 200–400 % zoom checks — needs a person *(with the real-device tests)*.
- [ ] **Real-device test** of speech synthesis voices and microphone recording on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari.

- [x] **Visual redesign « Carnet de Paris V3.1 »** — implemented 2026-12-03 on `claude/carnet-de-paris`, **approved by the owner and published on 2026-12-03**. Report: `docs/design/carnet-de-paris/REPORT.md`.

- [x] **Publishing from `main` with an automatic build** (owner, 2026-12-03): GitHub Actions builds, tests and publishes from `main`; edits made on github.com go live after the checks pass. Owner's step-by-step notes in CLAUDE.md (« Owner, step by step »).

## 4. Quality and review

- [ ] **Human teacher review** of Weeks 1–15 (and each later batch). Give the reviewer `docs/content/week-NN.md`; record sign-off in each day’s `provenance.humanReview` (name, date, scope) — only from a real reviewer. Add a “Teacher-reviewed” column to the coverage report (it already exists, at 0).
- [ ] **Listen buttons for French words inside English sentences** (grammar explanations, tips): needs the French words marked in the content (e.g. « {fr:tu} ») across all weeks; tables, examples, patterns, conjugations and « Say this » already have buttons (2026-12-10).
- [ ] **Le Carnet de France — later:** enable the 9 draft cultural stamps (macaron, camembert, bistrot, fountain pen, accordion, Seine bridge, Montmartre street, Côte d’Azur, flowered window) when lessons cover them; a teacher check of the 16 cultural notes; optional art pass (macaron, Métro at small sizes); optional perforated « postcard » detail frame (brief backlog). See `docs/design/carnet-de-france/CATALOG.md`.
- [ ] **Owner decisions from the expert review (2026-12-03):** one Vietnamese term for « indicative » (*thức trần thuật* vs *thức trình bày*); weekday names vs session numbers in « Review (Monday) » steps; see each `docs/review/expert/week-NN.md` « Considered but not changed ». A human teacher can start from those reports.
- [ ] **Recover the original specification** (three parts) from the owner and save it in `docs/spec/`; reconcile `docs/PRODUCT_REQUIREMENTS.md` and acceptance criteria AC-01…AC-23 with it.
- [x] DELF B2 figures verified against FEI (2026-12-02, `docs/DELF_B2_FACTS.md`); the DELF page now cites the check and its date instead of calling its figures unverified, and two strings that said FEI « issues » the diploma now say it is awarded by the French Ministry of Education (FEI designs the exams).
- [x] Topic label `topic.names` now reads « Names in a text » (the topic ID is unchanged, so saved mistakes keep their topic).
- [x] `scripts/check-i18n.js` now checks the topic and part-of-speech labels of every day (with the labels from `_labels.js`): 724 keys.
- [ ] Decide on replanning after a finished day: “Rebuild today’s plan” then offers the next day’s lessons against a fresh budget, because `mergePlan` does not count minutes already done today. Either cap it (strict budget rule) or label the extra lessons as optional extra study.
- [ ] Consider a cross-day continuity check (character facts) in QA; today it is manual against `docs/CHARACTERS.md`.
- [~] QA ideas from the A2 review passes: invented verb-form distractors (prendu, choisé…) are already caught, because French options are spell-checked and none is in `qa-allow.txt` (checked 2026-12-02; the allow-list's odd forms such as « bureauxs » belong to plural-mistake exercises). Still manual: gap-fills where the present would also be correct without a past context.

## 5. Larger options *(owner)*

- [ ] Port to the original target stack: Next.js App Router + React + strict TypeScript + Tailwind + shadcn/ui + Zod + next-intl; Dexie/IndexedDB; Vitest, Testing Library, Playwright, axe; Vercel Hobby. Must keep the same UI and behaviour, all content IDs and progress data. Port `src/engine.js` and its tests first; content stays as JSON validated by Zod schemas.
- [ ] Optional accounts and sync — **postponed by the owner on 2026-12-03** (try-for-free first; progress is kept on the device, with a backup reminder). Plan when needed: Supabase free tier via plain `fetch` (no SDK), email + password with reset, offered on the first screen but skippable, session remembered on the device, cloud copy = the existing progress file (`E.exportState` / `E.readProgressFile`), upload on save, and a choice screen when device and account both changed. Needs the owner to create the Supabase project.
- [x] Device saving made safer (2026-12-03): the browser is asked to keep the data (`navigator.storage.persist`), Preferences shows whether it agreed, Today suggests a copy file after 6 sessions or a week, iPhone Safari gets the Home Screen tip; optional name in onboarding.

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
