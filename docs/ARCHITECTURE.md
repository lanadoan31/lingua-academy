# Architecture

## Overview

A single-page app in plain JavaScript with no framework, no dependencies and no server. A build step writes `dist/index.html` (the app plus an outline of the course) and one lesson file per week in `dist/content/`, loaded on demand; it also writes `dist/lingua-academy-single.html`, the same app with every week inlined. Both run from disk or any static host. Learning content is authored separately, validated, and bundled as data.

```
content/fr/source/wNNdNN.js ──build-content──▶ content/fr/<level>/week-NN/day-NN.json ──▶ src/content.bundle.js (outline) ─┐
                                                                                   └──▶ src/content-weeks/week-NN.js (lessons) ─┤
scripts/build-manifest.js ───────────────────▶ content/fr/curriculum.json ───────────────────────────────────┤
src/i18n.js, engine.js, app.js, player.js, views.js, actions.js, styles.css, index.template.html ──build-app──┴▶ dist/index.html + dist/content/week-NN.js; dist/lingua-academy-single.html
```

## Application modules (`src/`)

Scripts load in this order (see `src/index.template.html`):

| Order | File | Role |
|---|---|---|
| 1 | `i18n.js` | `window.LINGUA_I18N = { en: {...}, vi: {...} }` interface strings. |
| 2 | `content.bundle.js` | Generated. `window.LINGUA_CONTENT = { manifest, days, weeks, vocabWeek, weekData }` where `days` holds an outline of each authored day (title, activities with type, minutes and titles; no steps or vocabulary). Defines `window.LINGUA_WEEK(n, days)`, which week files call. Merges content labels (topics, parts of speech) into the strings. In the single-file build the week files are appended here. |
| 3 | `engine.js` | `window.LinguaEngine` (or `module.exports` in Node). Pure functions, no DOM. |
| 4 | `app.js` | Builds lookup maps (`DAYS`, `ACT`, `STEP`, `VOCAB`), state and persistence, string helpers, icons, audio, recording, study-time tracking, planning helpers, player core (`startPlayer`, `nextStep`, `submit`, `recordAttempt`). Exposes `window.__LA`. |
| 5 | `player.js` | `__LA.renderPlayer()` — every lesson step type. |
| 6 | `views.js` | Every other screen, onboarding, `__LA.render()`. |
| 7 | `actions.js` | One delegated click/input/keydown handler; `data-act="name"` attributes map to handlers; hash routing; first render. |

Rendering is string templates: each state change calls `render()`, which rebuilds `#app` and restores focus and input values. Routes are plain hashes: `#today`, `#journey`, `#study`, `#practice`, `#grammar`, `#vocabulary`, `#pronunciation`, `#reading`, `#listening`, `#writing`, `#speaking`, `#mistakes`, `#progress`, `#delf`, `#preferences`, `#profile`.

## Content loading

`app.js` starts with the outline of every authored day in `DAYS` and `ACT`; the planner, Journey, module lists, Progress and the engine need nothing more. Full lessons (steps and vocabulary) are registered per week by `registerWeek(n)`, which fills `DAYS`, `ACT`, `STEP` and `VOCAB` in place (the other modules hold references to these same objects).

- At startup, `ensureWeeks()` loads the weeks the saved state needs: the learner’s current position, the weeks of their flashcards (`vocabWeek`), of their mistakes (from the step ID prefix `wNN`) and of an unfinished lesson. The first render waits for this (a short “Loading your course…” message).
- `startPlayer()` loads any other week it needs before starting, showing “Loading the lesson…”; if a file is missing it shows an error notice and does not start.
- Week files are plain scripts (`content/week-NN.js` calling `LINGUA_WEEK`) added with a `<script>` tag, so loading works from `file://`. In the single-file build all weeks are registered before the app starts and nothing is requested.

## Visual design and fonts

`src/styles.css` is the « Carnet de Paris V3.1 » stylesheet (owner-approved 2026-12-03; spec, mock-ups and SVG originals in `docs/design/carnet-de-paris-v3.1/`): theme tokens, base layout and components, the Carnet de Paris layer, the notebook artwork (SVG data URIs, light and dark) and V3.1 typography. Fonts are self-hosted in `src/fonts/` (Noto Serif normal 400–700 and italic 400–600, Be Vietnam Pro 400–700; latin, latin-ext and vietnamese subsets; SIL OFL, from Fontsource): `scripts/build-app.js` inlines `src/fonts/fonts.css` into the split build, copies the woff2 files to `dist/fonts/` and adds them to the service-worker precache. The single-file build has no fonts folder and uses the fallbacks in the font stacks. No third-party requests remain. `tests/e2e/visual.py` checks the fonts actually rendered, Vietnamese line heights, overflow at 320–1280 px, touch targets, forced colours and reduced motion.

## Offline and installable app (PWA)

`scripts/build-app.js` copies `src/pwa/manifest.webmanifest` and the icons (`src/pwa/icon-*.png`, drawn by `src/pwa/make-icons.py`) into `dist/`, and writes `dist/sw.js` from `src/pwa/sw.template.js` with a version hash of everything it precaches (the shell, the manifest, the icons and all week files). Each build therefore installs a fresh cache and deletes the old one. Same-origin requests go **network first** (revalidated with `cache: 'no-cache'`, so neither the worker cache nor the browser's HTTP cache can hand back an old version); the precache is fetched with `cache: 'reload'`, and answers only when the network fails. When a new version replaces an older cache, the worker reloads the app's open pages once (after activation, to avoid a deadlock), so every visitor sees an update at once; progress is safe in localStorage. `tests/e2e/update.py` installs the previously published (cache-first) build, deploys the current one at the same address with GitHub Pages' cache header, and checks that the open page switches by itself, that later deploys show on a plain reload and that offline still works. Fixed 2026-12-03: the build replaced the first « __VERSION__ » in a comment, so every build had shared one cache name.

`src/app.js` registers the worker and adds the manifest link only for the split build served over http(s) (`A.pwa`). Opened from disk, or as `lingua-academy-single.html` (`LINGUA_CONTENT.single`), nothing is registered, so the file:// builds work exactly as before. The favicon is an inline SVG in the template. `tests/e2e/pwa.py` serves `dist/`, checks the manifest and the precache, then goes offline and opens a Week 30 lesson.

## Saved state

`localStorage['lingua-academy-fr-v1']`, JSON, `schema: 1`:

| Field | Content |
|---|---|
| `prefs` | `ui`, `expl` (en/vi), `startLevel`, `placementRequested`, `goals[]`, `target`, `minutes` (45/60), `days[]` (0–6, Sunday = 0), `time`, `tz`, `examDate`, `theme`, `voice`, `font`. `null` until onboarding is finished. |
| `progress` | `{ [dayId]: { started, done: { [activityId]: timestamp } } }` |
| `completedDays` | `{ [dayId]: timestamp }` |
| `cards` | FSRS cards keyed by vocabulary ID (or `ann:<annotationId>` for words saved while reading): `s`, `d`, `reps`, `lapses`, `due`, `last`, `history[]`, optional `data` for saved words. |
| `stats` | Per competency: `{ a: attempts, c: correct, sessions: [dateKeys] }` |
| `mistakes` | Keyed by step ID: `count`, `last`, `given`, `resolved`, `topic`, `comp`. |
| `plans` | Daily plans keyed by local date. |
| `log` | Study milliseconds per local date. |
| `writing`, `speaking` | Saved texts and self-ratings. |
| `external` | Outside scores: skill, score /25, date, source. |
| `reports` | Problem reports: step reference, note, time. |
| `assessments` | Scored test results (added 2026-12-02; default `[]`, so older saves load unchanged): `id`, `week`, `dayId`, `at`, `c`/`a`/`total`, `pct`, `coverage`, per-skill `skills`, `complete`, `passed`, `weak` topics. Written by `saveAssessment()` in `src/app.js` from `E.scoreAssessment`. |
| `mocks` | DELF practice mock results (added 2026-12-02; default `[]`): `id`, `mock` (`mock1`/`mock2`, see `E.MOCKS`), `at`, `listening`/`reading` `{c, a, total, score}` (/25 from first answers), `writing`/`speaking` `null` until self-scored, then `{score, criteria, self: true, at}`. Totals from `E.mockTotals`; complete mocks feed `E.delfReadiness`. |
| `placements` | Placement test results (added 2026-12-02; default `[]`): `id`, `at`, `bands` (`{level, c, a, total, passed}` per level taken), `level` (suggested start, a `LEVEL_START_WEEK` key). Placement answers are not recorded in `stats` or `mistakes`. The items come from `LINGUA_CONTENT.placement`, built from `content/fr/source/_placement.js`. |
| `extensions` | Personal review weeks (added 2026-12-02; default `[]`): `id`, `from` (assessment result id), `week`, `at`, `sessions` (`{focus: {topic}|{comp}, ids, done}`), built by `makeExtension()` with `E.buildExtension` from the graded steps of `E.assessmentScope(week, tag)`. Optional study: not in the planner or the roadmap. |
| `rewards` | `{ stamps: { id: earnedAt }, culture: { id: earnedAt } (2026-12-04), seen: { key: at }, queue: [events], baseline, cultureBaseline }` (added 2026-12-04; default in `blank()`, exported and restored with the rest). `checkRewards()` runs after each player step; `rewardsBaseline()` once per learner records already-earned stamps quietly. `prefs.weekGoal` (1–7, optional; default `prefs.days.length`). |
| `backup` | `{ lastAt, snoozedUntil, tipSeen }` (added 2026-12-03; default in `blank()`): last progress-file download, « Not now » snooze (14 days), iPhone Home Screen tip seen. `E.backupDue` decides the Today reminder. |
| `prefs.name` | Optional name from onboarding step 3 or Preferences (≤ 40 characters), used only in the Today greeting. |
| `events` | Last 1,500 events (attempts, reviews, completions) for analytics. |
| `active` | The unfinished lesson, for resume. Not included in progress files. |

Progress files (Preferences → Download my progress) are `{ format: 'lingua-academy-fr-progress', schema: 1, exportedAt, data: <the state above> }`. `engine.readProgressFile` also accepts a raw saved state. A future schema change must update `readProgressFile` to migrate older files the same way `load()` does.

**IDs are permanent.** Day, activity, step and vocabulary IDs are keys in saved progress; never rename them once published. Changing the state shape requires a migration in `load()` in `src/app.js`.

## Content model

One package per session (`content/fr/source/wNNdNN.js`, built to JSON):

```
day: { id: 'fr-a1-wNN-dNN', language, level, week, day, version, reviewStatus, provenance{author, created, aiReview, humanReview, license},
       title{en,vi}, prerequisites[dayId], outcomes[{id,en,vi}], vocabulary[...], activities[...] }
vocabulary item: { id: 'v-…', fr, pos, gender?, article?, plural?, ipa, en, vi, ex{fr,en,vi}, note?{en,vi}, conj?{en,vi} }
activity: { id, type: vocab|grammar|pronunciation|listening|reading|production|consolidation, skill, minutes{45,60}, outcomes[], title{en,vi},
            words?[vocabId] (flashcards first), grammarTopic?{id, level, title}, steps[...] }
step kinds:
  info      { heading, blocks[] }   block t: objective | p | tip | compare | list | table | conj | patterns | examples | mistakes | say | reveal
  ex        { ex: { type: mcq|text|order|match, competency, topic, prompt, explanation, … } }
            mcq: options[], answer (index), optionsVi?[]; text: accepted[], frame?, audio?, dictation?;
            order: tokens[], answer[]; match: pairs[[fr, {en,vi}]]
  dialogue  { heading, context, lines[{sp, fr, en, vi}], glossary? }
  reading   { heading, words, origin, paras[] with {{word|annotationId}}, annotations{} }
  repeat    { heading, items[{fr, ipa}] }
  write     { prompt, model, hints[{re, label, miss}], checklist[] }
  speak     { prompt, question, reference, optional45? }
```

Consolidation activities automatically include up to 6 of the learner’s open mistakes from that day, plus a summary step. Topic and part-of-speech labels live in `content/fr/source/_labels.js` (or `src/i18n.js`).

## Build and quality pipeline (`scripts/`)

| Script | Role |
|---|---|
| `build-manifest.js` | Writes `content/fr/curriculum.json` (52 weeks, stages, day focus) — the roadmap source. |
| `build-content.js` | Loads every `content/fr/source/wNNdNN.js`, validates structure, translations, answers, IDs and time budgets, writes JSON packages, `docs/CURRICULUM_CONTENT_STATUS.md` and `src/content.bundle.js`. |
| `build-docs.js` | Writes `docs/FRENCH_CURRICULUM.md`. |
| `export-content-docs.js` | Writes `docs/content/week-NN.md`, `VOCABULARY_INDEX.md`, `GRAMMAR_INDEX.md`. |
| `qa-content.js` | Automated content QA (see `CLAUDE.md`), writes `docs/QA_REPORT.md`. |
| `check-i18n.js` | Every interface key used in code exists in both languages. |
| `build-app.js` | Writes `dist/index.html` (everything inlined except week lessons), copies `src/content-weeks/` to `dist/content/`, and writes `dist/lingua-academy-single.html` with all weeks inlined. |

## Tests

- `tests/engine.test.js` (Node test runner): 18 tests of grading, FSRS, time zones, planner budget and deferral, position, replanning, competency evidence, DELF readiness, content sanity, and progress files (round trip, rejection of foreign, damaged and newer files).
- `tests/content-split.test.js`: the outline and week files agree (same days, activities, minutes); step IDs start with their week; every word maps to its week.
- `tests/e2e/data.py` (Playwright): download progress; restore it in a fresh browser from the first screen; damaged and newer files are refused without changes; cancel; restore over existing progress from Preferences.
- `tests/e2e/loading.py` (Playwright): only needed weeks load; other weeks load on demand; saved mistakes preload their week after a reload; a missing week file shows a message instead of breaking; the single-file build requests no files.
- `tests/e2e/flow.py` (Playwright): onboarding → full Day 1 → reload and resume → completion → mistakes, journey, language switch, every module page; at 1280×860 and 390×844. Run on the split build and, with `LA_HTML=lingua-academy-single.html`, on the single-file build.
- `tests/e2e/week.py` (Playwright): plays every authored day using the content’s own answer keys; fails on any wrongly graded keyed answer, unfinishable day, page error or untranslated label.

## Published version

The site https://lanadoan31.github.io/lingua-academy/ is the `gh-pages` branch, written by `.github/workflows/pages.yml` (since 2026-12-03): on every push to `main` that changes `content/`, `src/`, `scripts/`, `tests/` or `package.json`, and on demand, GitHub Actions installs Node 20, Python 3.12, the Hunspell dictionaries and Playwright's Chromium, runs `npm run build`, `npm test` and `npm run test:e2e`, and only if all pass copies the freshly built `dist/` to `gh-pages`. Failed runs keep their screenshots as an artefact. Work branches never publish. The committed `dist/` is kept for the single-file download and for working from disk.
