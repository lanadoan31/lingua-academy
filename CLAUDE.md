# CLAUDE.md — Lingua Academy, French Edition

Persistent instructions for every Claude Code session. Read this file, then `PROGRESS.md` (current state) and `TASKS.md` (what to do next). Everything needed to continue is in this repository; do not ask the owner to re-explain the project.

## What this is

A free, ad-free, local-first web course in French from absolute beginner (Pre-A1) to DELF B2 readiness, for English- and Vietnamese-speaking adults. 52 core weeks × 6 sessions = 312 sessions of 45 or 60 minutes. The owner is an absolute beginner in French: they cannot check French themselves, so **you are responsible for linguistic accuracy**, and you must never overstate how well content has been checked.

Current state: MVP Alpha. The app is complete and working, built from `src/` into `dist/index.html` (which loads each week’s lessons on demand from `dist/content/`) and a single-file version `dist/lingua-academy-single.html`. Content exists for all 52 weeks (312 sessions, AI-reviewed, not yet teacher-reviewed), and Weeks 1–34 have additive « Coin culture » steps. The planned features are built (scored assessments, DELF mock exams, placement test, review weeks, offline app, calendar reminders, Reading Library, accessibility audit); what remains in `TASKS.md` mostly needs the owner or a qualified person.

## Ground rules

1. **Do not redesign the app.** Keep the existing UI, screens, navigation and behaviour, and the visual design « Carnet de Paris V3.1 » (owner-approved 2026-12-03: warm paper, navy, poster red, saffron and brass, navy enamel sidebar, notebook artwork; Noto Serif + Be Vietnam Pro, self-hosted; light and dark; spec in `docs/design/carnet-de-paris-v3.1/`). Fix bugs and add planned features in the same style; run `tests/e2e/visual.py` and `a11y.py` after any style change. Porting to another stack is a planned option in `TASKS.md` that needs the owner’s explicit go-ahead.
2. **Never discard or rewrite completed lessons** except to fix a verified error. Log every content correction in `docs/REVIEW_LOG.md`. Keep all IDs stable: learner progress, flashcards and mistakes are keyed by them.
3. **Keep application logic and learning content separate.** `src/` holds no lesson content; `content/` holds no application code. The bridge is generated: `src/content.bundle.js` (roadmap and day outlines) and `src/content-weeks/week-NN.js` (full lessons).
4. **Honesty rules (non-negotiable, from the product spec):**
   - Never present unfinished content as available. Unauthored days show “Not yet available”.
   - Never fabricate progress, pronunciation scores, writing evaluations or readiness. Lesson completion ≠ demonstrated competency ≠ self-assessment ≠ independent assessment ≠ official certification; keep them separate in the UI.
   - Curriculum position advances only when activities are completed, never with the calendar.
   - Daily required minutes never exceed the learner’s budget (45 or 60). Overflow is deferred, not dropped.
   - AI-authored content is labelled. Review status goes `published-unreviewed-ai` → `published-ai-reviewed` (after the AI review pass) → teacher-reviewed only when a qualified human signs off in `provenance.humanReview`. **Never set `humanReview` yourself.**
   - DELF facts must be checked against france-education-international.fr before being changed or extended; say they are unverified otherwise.
5. **French only** in this product. No other course languages, no placeholder language switchers.
6. **No mascots, virtual currency, hearts or lives, streak pressure or leaderboards.** Allowed (owner-approved 2026-12-04): a weekly study goal, three daily steps, a stamp notebook and one-time celebrations — they reward real work and nothing can be lost (`docs/BUSINESS_RULES.md` §8).
7. **No mandatory paid services or API keys.** The app must work offline-capable, accountless and free.

## Commands

| Command | What it does |
|---|---|
| `npm run build` | Regenerates the roadmap, validates content, writes JSON packages and readable docs, runs content QA, checks interface strings, builds `dist/index.html` + `dist/content/` and `dist/lingua-academy-single.html`. Must finish with 0 errors. |
| `npm run qa` | Content QA only (spelling in fr/en/vi via Hunspell, French typography, answer keys graded by the app’s own grader, noun gender, hint/model consistency, labels, answer-position balance). Writes `docs/QA_REPORT.md`. Pass a day ID prefix to check one day: `node scripts/qa-content.js fr-a1-w04-d01`. |
| `npm test` | Engine unit tests and content-split consistency tests. |
| `npm run test:e2e` | Playwright: the full Day 1 flow (both viewports, split and single-file builds), every authored day played with its own answer key, and per-week loading (on demand, preload, missing file). 0 wrong answers and 0 page errors required. Needs the Python `playwright` package; set `CHROMIUM_PATH` to use an existing Chromium. |
| `npm run serve` | Serves `dist/` on port 8080. |

**Publishing:** the public site https://lanadoan31.github.io/lingua-academy/ is built, tested and published by GitHub Actions (`.github/workflows/pages.yml`) from **`main` only**, on every push that changes `content/`, `src/`, `scripts/`, `tests/` or `package.json` (and on demand: Actions → Publish site → Run workflow). The workflow runs `npm run build`, `npm test` and `npm run test:e2e`; if anything fails, nothing is published. Sessions work on their own branch (e.g. `claude/…`), which never publishes, and publish by merging into `main` once the tests pass — or the owner merges a pull request. Still commit a fresh `dist/` (the downloadable single file and working from disk rely on it), but the site itself is always built fresh by Actions.

### Owner, step by step (changing the app later)

- **Using the app** needs no account of any kind: learners open the link. The site is free GitHub Pages hosting in the owner's GitHub account; it keeps running without Claude.
- **With Claude Code:** claude.ai/code → new session on `lanadoan31/lingua-academy` → describe the change. For visible or large changes say « work on a review branch and show me screenshots before publishing ». Claude publishes by merging into `main`.
- **With a developer or another tool:** clone the repository; edit `content/fr/source/` (lessons), `src/i18n.js` (interface text), `src/styles.css` (design); run `npm run build`, `npm test`, `npm run test:e2e`; push to `main` (or open a pull request into `main`).
- **A small fix on github.com:** open the file on github.com, click the pencil, edit, « Commit changes » to `main`. GitHub Actions builds, checks and publishes it in about 30–60 minutes; a red cross in the Actions tab means a check failed and the site was not changed.
- **Undoing a change:** on github.com open the commit → « Revert » (or ask Claude « go back to the previous version »); merging the revert into `main` republishes the earlier version.

## Definition of done

For any change: `npm run build` (0 errors, 0 warnings left unexplained), `npm test` and `npm run test:e2e` all pass; `PROGRESS.md` updated with what changed and **which tests were actually run**; `TASKS.md` updated. Never claim a test passed that you did not run.

## Content work (the main ongoing task)

Follow `docs/CONTENT_AUTHORING.md` exactly. In short:

- Author one week (6 sessions) at a time, in order, following `docs/FRENCH_CURRICULUM.md` and the weekly cycle: day 1 new grammar and vocabulary, day 2 listening/pronunciation, day 3 reading, day 4 grammar and writing, day 5 speaking, day 6 review and weekly check. Checkpoint weeks (4, 8, 16, 20, 28, 32, 36, 44) and milestone weeks (12, 24, 40, 48) need a fuller day-6 assessment.
- One file per session in `content/fr/source/wNNdNN.js`, using the helpers in `_lib.js`. Every learner-facing string in English **and** Vietnamese.
- Respect what has been taught: don’t use grammar from later weeks in exercises (exposure in glossed examples is fine). Check `docs/content/GRAMMAR_INDEX.md` and `VOCABULARY_INDEX.md`.
- **French culture first (owner’s request, 2026-12-01).** From Week 35 on, every week must teach France as well as French: build texts, dialogues, exercises, checks and examples around French history, regions and landmarks, heritage (*les joyaux de la France*), food and regional cuisine, fashion and beauty (haute couture, French style, la beauté à la française), lifestyle (cafés, markets, holidays, the art de vivre), traditions and festivals, savoir-vivre, and how French people think, argue and talk (idioms, humour, café debate, râler). Aim for at least one real cultural anchor per session, ideally several, woven into the week’s grammar rather than bolted on. Every cultural fact must be well established and correct (dates, places, names); if unsure, leave it out. Earlier weeks are not rewritten; after Week 52 they get additive « Coin culture » steps (owner-approved, see `TASKS.md`).
- Reuse recurring characters consistently: check and update `docs/CHARACTERS.md`.
- After writing a week: run QA, then do the review pass (below), fix, stamp each day `published-ai-reviewed` with notes, add a section to `docs/REVIEW_LOG.md`, rebuild and run the browser tests.

### The AI review pass

Re-read every day as a demanding French teacher: grammar, spelling and accents, gender and agreement, natural usage and register (tu/vous, formal/informal), cultural realism, level fit, the accuracy of every rule stated, IPA, Vietnamese translations, answer keys (are all correct answers accepted?), distractors, and character continuity. Typical past findings are in `docs/REVIEW_LOG.md` — learn from them. Record what you changed, or that nothing needed changing.

## Architecture constraints

- Vanilla JavaScript, no framework, no npm dependencies, no bundler. `scripts/build-app.js` inlines CSS, strings, the content outline and scripts into `dist/index.html` and copies one lesson file per week to `dist/content/`; it also writes `dist/lingua-academy-single.html` with every week inlined. Keep both working when opened from disk (week files load through plain `<script>` tags, not fetch).
- Script load order: i18n → content bundle → engine → app → player → views → actions. Modules share state through `window.__LA` (see `docs/ARCHITECTURE.md`).
- `src/engine.js` must stay pure (no DOM) and unit-tested.
- Saved state: `localStorage['lingua-academy-fr-v1']`, `schema: 1`. Any change to its shape needs a migration in `load()` that keeps existing progress.
- New interface text goes in `src/i18n.js` in both languages; `npm run check` enforces it. Topic and part-of-speech labels for content go in `content/fr/source/_labels.js`.
- **Content loading:** views, the planner and the engine work from day outlines only. Code that needs steps or vocabulary (player, flashcards, mistake notebook) must only run after `ensureWeeks()` has loaded the right week; `startPlayer` does this itself. Step IDs must start with `wNNdNN` (the loader finds a mistake’s week from it), and `tests/content-split.test.js` checks this.
- **Size:** lessons add about 20–50 KB per session to their week file. The split page stays small (244 KB at 24 sessions); the single-file build grows with the course and may need to be dropped near the 16 MB page limit.

## When to stop and ask the owner

Only for: porting to a new stack, adding accounts or any server, anything that costs money, changing the curriculum sequence, or changing a non-negotiable rule. Otherwise, proceed.

## Original specification

The original three-part master specification was not saved into this repository during the claude.ai phase. `docs/PRODUCT_REQUIREMENTS.md` and `docs/BUSINESS_RULES.md` are reconstructed from the code, the earlier condensed summary and the project history. If the owner provides the original parts, save them in `docs/spec/` and treat them as authoritative where they differ.
