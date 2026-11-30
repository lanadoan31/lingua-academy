# Architecture

## Overview

A single-page app in plain JavaScript with no framework, no dependencies and no server. A build step inlines everything into one file, `dist/index.html`, which runs from disk or any static host. Learning content is authored separately, validated, and bundled as data.

```
content/fr/source/wNNdNN.js ──build-content──▶ content/fr/<level>/week-NN/day-NN.json ──▶ src/content.bundle.js ─┐
scripts/build-manifest.js ───────────────────▶ content/fr/curriculum.json ───────────────────────────────────┤
src/i18n.js, engine.js, app.js, player.js, views.js, actions.js, styles.css, index.template.html ──build-app──┴▶ dist/index.html
```

## Application modules (`src/`)

Scripts load in this order (see `src/index.template.html`):

| Order | File | Role |
|---|---|---|
| 1 | `i18n.js` | `window.LINGUA_I18N = { en: {...}, vi: {...} }` interface strings. |
| 2 | `content.bundle.js` | Generated. `window.LINGUA_CONTENT = { manifest, days }`, then merges content labels (topics, parts of speech) into the strings. |
| 3 | `engine.js` | `window.LinguaEngine` (or `module.exports` in Node). Pure functions, no DOM. |
| 4 | `app.js` | Builds lookup maps (`DAYS`, `ACT`, `STEP`, `VOCAB`), state and persistence, string helpers, icons, audio, recording, study-time tracking, planning helpers, player core (`startPlayer`, `nextStep`, `submit`, `recordAttempt`). Exposes `window.__LA`. |
| 5 | `player.js` | `__LA.renderPlayer()` — every lesson step type. |
| 6 | `views.js` | Every other screen, onboarding, `__LA.render()`. |
| 7 | `actions.js` | One delegated click/input/keydown handler; `data-act="name"` attributes map to handlers; hash routing; first render. |

Rendering is string templates: each state change calls `render()`, which rebuilds `#app` and restores focus and input values. Routes are plain hashes: `#today`, `#journey`, `#study`, `#practice`, `#grammar`, `#vocabulary`, `#pronunciation`, `#reading`, `#listening`, `#writing`, `#speaking`, `#mistakes`, `#progress`, `#delf`, `#preferences`, `#profile`.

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
| `events` | Last 1,500 events (attempts, reviews, completions) for analytics. |
| `active` | The unfinished lesson, for resume. |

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
| `build-app.js` | Inlines everything into `dist/index.html`. |

## Tests

- `tests/engine.test.js` (Node test runner): 15 tests of grading, FSRS, time zones, planner budget and deferral, position, replanning, competency evidence, DELF readiness, content sanity.
- `tests/e2e/flow.py` (Playwright): onboarding → full Day 1 → reload and resume → completion → mistakes, journey, language switch, every module page; at 1280×860 and 390×844.
- `tests/e2e/week.py` (Playwright): plays every authored day using the content’s own answer keys; fails on any wrongly graded keyed answer, unfinishable day, page error or untranslated label.

## Published version

The same `dist/index.html` was published as a claude.ai artifact. Published artifacts allow scripts only from a few CDNs and Google Fonts; this app needs none except the fonts, which fall back to system fonts.
