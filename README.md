# Lingua Academy — French Edition

> From your first bonjour to confident French.

A free, local-first web course that takes an adult learner from absolute beginner (Pre-A1) towards DELF B2, in 52 weeks of 45- or 60-minute sessions, with the interface and explanations in English or Vietnamese.

**Status: MVP Alpha.** The app is fully working; **18 of 312 planned sessions (Weeks 1–3)** have lesson content. The full 52-week roadmap is planned. All lessons are AI-written and AI-reviewed and **have not yet been reviewed by a qualified French teacher**. See `PROGRESS.md`.

## Quick start

Requirements: Node.js 18+ (tested on 22). The content spell-checks and browser tests also need Python 3, Hunspell dictionaries and Playwright (see below).

```bash
npm run build          # rebuild content, run QA, check strings, write dist/
open dist/index.html   # or: npm run serve, then visit http://localhost:8080
npm test               # engine unit tests (15)
npm run test:e2e       # browser tests: full Day 1 flow + every authored day with its answer key
```

The app needs no server and no account. `dist/index.html` is the page; it loads each week’s lessons from `dist/content/week-NN.js` when needed, so keep the `content` folder next to it. `dist/lingua-academy-single.html` is the same app as one self-contained file with every week inlined, for sharing or publishing as a single page. Progress is saved in the browser’s `localStorage` under the key `lingua-academy-fr-v1`.

### Optional tooling

| Tool | Used by | Install |
|---|---|---|
| Hunspell with fr_FR, en_GB, en_US, vi_VN dictionaries | `npm run qa` spelling checks (skipped with a warning if missing) | Debian/Ubuntu: `apt-get install hunspell hunspell-fr hunspell-en-gb hunspell-en-us hunspell-vi`. macOS: `brew install hunspell`, then add the dictionaries. |
| Python 3 + Playwright | `npm run test:e2e` | `pip install playwright && python -m playwright install chromium`. Set `CHROMIUM_PATH` to use another Chromium. |

There are no npm dependencies.

## Project layout

```
src/                   Application code (no learning content)
  engine.js            Pure learning logic: grading, FSRS scheduling, daily planner, progression, DELF readiness
  app.js               State, persistence, audio, recording, planning, player core
  views.js             Every screen except the lesson player
  player.js            Lesson player: all step types
  actions.js           Event handling and routing
  i18n.js              Interface strings, English and Vietnamese
  styles.css           Design system (light and dark)
  index.template.html  Page shell the build inlines everything into
  content.bundle.js    GENERATED from content/ by the build — do not edit (roadmap + outline of each authored day)
  content-weeks/       GENERATED full lessons, one file per week — do not edit
content/fr/            Learning content (no application code)
  curriculum.json      GENERATED 52-week roadmap (source: scripts/build-manifest.js)
  source/              Lesson sources, one file per session (w01d01.js …), plus helpers and labels
  a1/week-NN/day-NN.json  GENERATED, validated lesson packages
  qa-allow.txt         Names and fragments the spell-checker should accept
scripts/               Build and quality tooling
tests/                 Engine unit tests and Playwright browser tests
docs/                  Requirements, rules, architecture, curriculum, readable content, review logs
dist/                  GENERATED app: index.html + content/week-NN.js, and lingua-academy-single.html
```

## Key documents

| File | What it is |
|---|---|
| `CLAUDE.md` | Persistent instructions for Claude Code. Read first. |
| `PROGRESS.md` | Current status and history of every batch. |
| `TASKS.md` | Remaining backlog, in priority order. |
| `docs/PRODUCT_REQUIREMENTS.md` | Product requirements (reconstructed; see the note there). |
| `docs/BUSINESS_RULES.md` | Every rule the app enforces, and where it lives in the code. |
| `docs/FEATURES.md` | Completed, partial and planned features. |
| `docs/ARCHITECTURE.md` | Modules, data model, saved state, build pipeline. |
| `docs/CONTENT_AUTHORING.md` | How to write, check and review a lesson. |
| `docs/FRENCH_CURRICULUM.md` | The 52-week roadmap. |
| `docs/content/` | Every authored lesson in readable form with answer keys; vocabulary and grammar indexes. |
| `docs/CHARACTERS.md` | Recurring characters and their established facts. |
| `docs/REVIEW_LOG.md`, `docs/QA_REPORT.md`, `docs/CURRICULUM_CONTENT_STATUS.md` | Review history, latest automated QA, content coverage. |

## Migrated from Claude Artifacts

**Public site:** https://lanadoan31.github.io/lingua-academy/ (GitHub Pages). The workflow `.github/workflows/pages.yml` copies the committed `dist/` folder to the `gh-pages` branch whenever a push to `main` or to the content branch `claude/stoic-sagan-ffbqb6` changes `dist/`, and GitHub Pages serves that branch. GitHub switched Pages on automatically when the `gh-pages` branch was first pushed (2026-11-30); if it is ever switched off, the setting is Settings → Pages → Build and deployment → Source “Deploy from a branch”, branch `gh-pages`, folder `/ (root)`. Progress is stored per site, so a learner moving between the published site, an older claude.ai artifact and a local copy should use Preferences → Download my progress, then Restore from file.

This project was built in claude.ai and published as an artifact. This folder is the complete source; `dist/index.html` is the same build as the last published page. Learner progress saved while using the published artifact lives in that browser’s storage for the artifact’s site and does **not** carry over automatically to a locally opened file: once the published page is updated to a build from 2026-11-30 or later, use Preferences → Download my progress there, then Restore from file (also on the first screen) in the local copy. The page published on 2026-11-29 has no download button.

## Continuing with Claude Code

Open this folder in Claude Code and say: “Read CLAUDE.md, PROGRESS.md and TASKS.md, then continue with the next task.”
