# Progress

## Current status (2026-12-01)

- **Phase:** MVP Alpha, developed in Claude Code (cloud). In a fresh container run `bash scripts/setup-cloud.sh` first (Hunspell dictionaries and Python Playwright).
- **Public site:** https://lanadoan31.github.io/lingua-academy/ (GitHub Pages from the `gh-pages` branch, refreshed automatically on every push that changes `dist/`).
- **App:** complete and working; see `docs/FEATURES.md`. `dist/index.html` (663 KB) loads each week’s lessons on demand from `dist/content/`; `dist/lingua-academy-single.html` (6164 KB) is the self-contained version. Learners can download and restore their progress as a file.
- **Content:** Weeks 1–52 authored and AI-reviewed — the whole course, 312 of 312 sessions (A1, A2, B1, B2 and the DELF B2 preparation); Weeks 1–34 also have additive « Coin culture » steps. Teacher-reviewed: 0. **From Week 35 the owner’s French-culture-first rule applies** (CLAUDE.md); Weeks 1–34 get additive « Coin culture » steps after Week 52 (TASKS.md).
- **Tests (last run 2026-12-03, after device saving and the name step):** see the latest entry below.
- **Continuing in a new session:** the automatic session chain hit its depth limit; the owner can start a new session with the message in `docs/CONTINUE.md`.
- **Next:** all planned features that need no decision from the owner are done (2026-12-02): scored assessments, DELF mock exams, placement test, review (extension) weeks, offline/installable app, calendar reminders, Reading Library, accessibility audit, small quality items. What remains needs the owner or a person — see `TASKS.md`: teacher review, real-device and screen-reader tests, the replanning decision, sending problem reports, push reminders/accounts/servers, the stack port, the original specification.

## History (newest first)

## 2026-12-14 — « Your path to B2 »: clear level progress and estimates

Owner asked for clearer progress: where the learner stands, how many words and grammar topics are left before the next level, and how long the next level and B2 will take at their pace. Owner's choices: Today card + Progress section; real pace with the plan as fallback; words « met » and « remembered »; one « what if » line.
- **Engine** (pure): `levelPath` and `PATH` constants: the four stages from the manifest (A1 W1–12, A2 W13–24, B1 W25–40, B2 W41–52), sessions / grammar topics / words met / words remembered per stage, milestone test status, a stage complete only with its milestone at target, skipped stages before the start week, pace from the last 4 weeks (≥ 14 days of history and ≥ 3 sessions) or else the weekly study goal, cumulative estimated end dates, one what-if (≥ 2 weeks sooner). No saved-state change.
- **Screens**: Today: « Your path to B2 » card (stage strip, sessions bar, what is left, estimated dates, pace basis, link to Progress). Progress: the full section, the what-if line, « met / remembered » explained, honesty note (estimates, not certification). en + vi strings (`path.*`), styles in the Carnet de Paris tokens (light/dark, Vietnamese line-heights, forced colours).
- **Tests**: 6 new unit tests; new `tests/e2e/path.py` (fresh learner, mid-A2 with recent pace, Vietnamese, A2 start, 320/390/1280 px) added to `test:e2e`.

Tests actually run (local): `npm run build` (0 errors; QA 0 errors, 1 known warning; i18n 811 keys), `npm test` (51 passed), `tests/e2e/path.py` alone (passed). Full `npm run test:e2e` with `CHROMIUM_PATH` (all 18 scripts incl. path.py) — exit code 0 (week.py 0 wrong answers, a11y.py 0 violations, visual.py 0 problems, 0 page errors). Owner approved the screenshots; merged to `main`. First GitHub run (f36d607) failed only on a11y.py: on the slow runner the test pressed keys before the player's first focus move had run (it also failed 1 in 7 local runs). The test now waits for that focus move (`settle` after `startPlayer`), as it already did after every step; a11y.py then passed 8 of 8 local runs. Published: GitHub Actions run on main @ a952dd8 passed (build, unit tests, full e2e) and published the site (gh-pages « Publish site from main @ a952dd8 »; the published index.html contains the new card).

## 2026-12-10 — Flashcard « Continue » always available; grammar tables fixed, with listen buttons

- Flashcards: « Continue » works before « Show the meaning »; continuing without looking records FSRS Again (comes back soon), after looking Good.
- Bug fix: `table` blocks (333 in the course) rendered their cells without `<td>`, so every table collapsed into one line of text. Each cell is now a proper cell.
- Listen buttons (owner request): every French cell in grammar tables and every « Say this » form in « Common mistakes » has a small listen button (device voice), like the examples, patterns and conjugation tables already had. Inline French words inside English sentences are not yet marked in the content, so they have no button (see TASKS).

Tests actually run (local, final build): `npm run build` (0 errors), `npm test` (45 passed), full `npm run test:e2e` with `CHROMIUM_PATH` — exit code 0 (flow.py checks Continue before the flip records Again; week.py 0 wrong answers, a11y.py 0 violations, visual.py 0 problems). Published: GitHub Actions run on main @ 8c3bd73 passed and published the site.

## 2026-12-10 — « Back » always works; flashcards without self-rating

- « Back » is never disabled: one step back; from the first step of an activity, the last step of the previous activity in the session; from the very first step, out of the lesson like « Save and exit » (saved, « Resume » on Today).
- Flashcards: the owner found even two answers inconvenient. Now only « Show the meaning », then « Back » / « Continue »; continuing records the card as FSRS Good (`actions.flashDone`). Focus after the flip goes to « Continue ». Strings `flash.how`, `flash.rateNote`, `rate.*` and the `.rate` styles removed.
- Tests updated: every script now continues after the flip; flow.py checks no rating buttons and that continuing records the card; rewards.py checks « Back » on the first step and across activities.

Tests actually run (local, final build): `npm run build` (0 errors), `npm test` (45 passed), full `npm run test:e2e` with `CHROMIUM_PATH` — exit code 0 (week.py 0 wrong answers, a11y.py 0 violations, visual.py 0 problems). Published: GitHub Actions run on main @ 00c1336 passed and published the site.

## 2026-12-09 — Simpler flashcards; choose today's tasks in any order

- Flashcards: the four ratings with intervals (Again/Hard/Good/Easy, « < 1 h · 4 d… ») are replaced by two answers, « Not yet » (FSRS Again: the card comes back in the session) and « I knew it » (FSRS Good). No engine or data change. `check-i18n` expects `rate.1`/`rate.3` only.
- Today's plan: every task is a button (`runTask`, any order; a finished task can be redone); « Start from the plan » still runs the remaining tasks in order. `runTask` now passes the whole task (review, mistakes and review-week tasks work too).
- Tests: flow.py checks the two flashcard labels and that « Not yet » re-queues the card; rewards.py checks that tapping the third task starts exactly that activity.

Tests actually run (local, final build): `npm run build` (0 errors), `npm test` (45 passed), full `npm run test:e2e` with `CHROMIUM_PATH` — exit code 0 (week.py 0 wrong answers, a11y.py 0 violations, visual.py 0 problems). First GitHub run (8b415b4) failed on a11y.py: on the slow runner the step-change focusMain() could take focus back after the flashcard flip; the flip now moves focus one animation frame later (a11y.py run 3× locally, plus device, visual, update, lang, rewards, flow — all exit 0). Published: GitHub Actions run on main @ a4e48ab passed and published the site.

## 2026-12-04 — « Le Carnet de France »: new stamp artwork and a cultural collection

From the owner's design handoff (received: `preview-all.html` with all 36 designs and the brief `CLAUDE_CODE_PROMPT.md`, both kept in `docs/design/carnet-de-france/`; the brief's README, catalog.json, VALIDATION.md and reference images were not uploaded — `CATALOG.md` replaces catalog.json).
- `src/stamp-art.js`: 36 motifs (symbol markup only, `currentColor`); `stampFrame()` in app.js draws the shared frame with a per-instance textPath id and an allowlisted level ribbon (A1/A2/B1/B2/DELF).
- Achievements: same 28 IDs, rules and earned dates; new motifs and inks (see CATALOG.md); the Eiffel Tower is the collection emblem.
- Cultural collection: `content/fr/source/_stamps.js`, validated by the build, bundled as `C.stamps`; 16 stamps mapped to real lesson days, 9 drafts hidden. `E.earnedCulture`; `rewards.culture` with a quiet baseline (`cultureBaseline`) and one banner for existing learners. « My stamps » has two tabs with separate counts; earned cultural stamps open a note (fr + translation + words, labelled AI-written).

Tests actually run (local, final build): `npm run build` (0 errors; QA 0 errors, 1 warning; i18n 781 keys), `npm test` (45 passed, incl. earnedCulture, artwork safety and catalogue checks), full `npm run test:e2e` with `CHROMIUM_PATH` — exit code 0 (week.py 0 wrong answers, a11y.py 0 violations, visual.py 0 problems, rewards.py with the new Carnet checks). Published: GitHub Actions run on main @ d60aeba passed and published the site.

## 2026-12-04 — Motivation without pressure (weekly goal, daily steps, stamps, celebrations)

Owner asked for gamification to bring learners back daily; chose « motivation, no pressure » (all product rules kept) with all four elements. Research basis in `docs/MOTIVATION.md`, rules in BUSINESS_RULES §8.
- **Engine** (pure): `studyDays` (≥1 finished activity, ≥5 min active study or ≥10 reviews), `weekKeysOf`, `weekGoalOf`, `weekStatus`, `monthGrid`, `weeksAtGoal` (counted, never chained), `dailyQuests` (from today's plan), `STAMPS` (28) and `earnedStamps`; `rewards` exported/restored.
- **App**: `S.rewards` (default in `blank()`), `checkRewards()` after each player step, quiet `rewardsBaseline()` for existing learners (one banner), `dismissCelebration`.
- **Screens**: Today — « Today's three steps », weekly goal ring with the week's days, one celebration banner at a time; session-finished screen — « Nouveau tampon ! »; new `#carnet` (« My stamps », in Review nav, Profile) with an honesty note; Progress — month study calendar and stamps summary; Preferences — weekly goal (1–7). Stamp press animation off with reduced motion.
- **Tests**: 9 new unit tests; new `tests/e2e/rewards.py` (fresh learner, Week 1 Day 1 with the answer key, reload, weekly goal, dismiss, both languages, 320/390/1280 px, reduced motion, existing learner baseline); `#carnet` added to visual.py and a11y.py; visual.py's icon check now targets line icons (`svg.ico`).

Tests actually run (local): `npm run build` (0 errors; QA 0 errors, 1 warning; i18n 771 keys), `npm test` (43 passed), full `npm run test:e2e` — every script passed up to visual.py, which failed once on Vietnamese section headings of the new stamps page (diacritics); fixed (`.hub-sec` line-height in Vietnamese), then visual.py, a11y.py (0 violations), update.py, lang.py and rewards.py re-run on the final build — all exit 0. First GitHub run (dc6926b) failed only on visual.py measuring hidden screen-reader text (.sr) in the new calendar; the check now skips .sr text.

## 2026-12-03 — Practice/Profile icons; external review of Week 1; expert review of the whole course

- **Practice and Profile screens:** the module icons had no size and stretched to the full card width (324 px on a phone). Both screens now use compact rows (small icon tile, name, description, chevron), Practice grouped into Skills and Review; every line icon defaults to 1.25em; `visual.py` fails on any icon over 48 px and now covers #profile.
- **Week 1 external review (ChatGPT, 30 rows):** checked one by one; 23 accepted (some reworded), 7 rejected with reasons (REVIEW_LOG). New: order exercises accept other correct orders (`alts`, tiles compared without case; QA checks the tiles); nouns can be `gender: 'mf'`; conjugation rows with several pronouns note whose IPA is shown. The QA order check was also fixed (it compared a string as a boolean).
- **Expert review of all 52 weeks + Coin culture:** 429 changes (122 critical — mostly correct answers that were marked wrong —, 132 major, 175 minor); reports in `docs/review/expert/`, summary in REVIEW_LOG. Continuity fixes in CHARACTERS.md (Kenji, not Minh, meets Mei in W2 D2). ChatGPT review pack regenerated.
- **CI:** the GitHub run on 5e51c4d failed only on visual.py's diacritics check (the runner draws stacked Vietnamese marks ~2 px taller): Vietnamese `.small` and `.tag` line-heights raised. Nothing was published by the failed runs. Published: GitHub Actions run on main @ 14fb1b2 passed (build, unit tests, full e2e) and published the site (gh-pages « Publish site from main @ 14fb1b2 »).

Tests actually run (local, on the final build): `npm run build` (0 errors; QA 312 days, 0 errors, 1 warning), `npm test` (36 passed), `npm run test:e2e` with `CHROMIUM_PATH` (all scripts incl. week.py 312 days with 0 wrong grades, a11y.py 0 violations, visual.py 0 problems with the new icon-size check, update.py, lang.py) — exit code 0.

## 2026-12-03 — One language setting

The owner noticed that choosing Vietnamese as the « explanation language » made almost no visible difference. Review (plan approved by the owner first): the explanation setting did work inside lesson steps, but lesson titles, Today, Journey, the libraries, the lesson header and section labels followed the interface language, and flashcards and reading notes always showed both languages; also, setup defaulted explanations to English even after choosing a Vietnamese interface. Owner's decisions: **merge into one setting**, and show meanings **only in the chosen language**.
- One « Language » choice (setup step 1 and Preferences) drives everything; the separate explanation step is gone (setup is 8 steps again). `exLang()` follows the language; `prefs.expl` is kept equal to `prefs.ui` for compatibility.
- Old saves and restored progress files with two different values: Vietnamese if either was Vietnamese (`E.unifyLanguage`), saved at once; progress untouched.
- Flashcards and reading-text word notes show the meaning in the chosen language only.
- Tests: 1 new unit test; new `tests/e2e/lang.py` (both languages through Today, lesson header, instructions, feedback, flashcards, reading notes; switching in Preferences; merging old mixed settings); all setup loops updated (update.py keeps 9 steps: it installs the previously published build).

Tests actually run (local, before pushing to main): `npm run build` (0 errors), `npm test` (36 passed), `npm run test:e2e` with `CHROMIUM_PATH` (all 18 scripts incl. week.py 312 days with 0 wrong grades, a11y.py 0 violations, visual.py 0 problems with the corrected diacritics check, update.py, the new lang.py) — exit code 0. Second Actions run (0c71e84) had failed only on visual.py's diacritics check (fallback font measured on the runner); fixed in 21b232d. The GitHub run on this push decides publishing.

## 2026-12-03 — `main` is the live branch; GitHub builds, tests and publishes

The owner asked how to keep using and changing the app without depending on Claude, and chose: `main` as the live branch, and an automatic build on GitHub.
- `main` brought up to date (it was 62 commits behind; its only own commit was an empty pull-request merge).
- `.github/workflows/pages.yml` rewritten: on pushes to `main` (app or content changes) and on demand, GitHub Actions installs the tools, runs `npm run build`, `npm test` and the full `npm run test:e2e`, and publishes the freshly built `dist/` only if everything passes. `claude/stoic-sagan-ffbqb6` no longer publishes.
- CLAUDE.md: new publishing rules and « Owner, step by step » (using the app, changing it with Claude, with a developer, on github.com, undoing a change). ARCHITECTURE and TASKS updated.

First Actions run (47127137079, dc59c93): build, content QA, unit tests and every browser script up to a11y.py passed on GitHub (week.py: 312 days, 0 wrong grades); **a11y.py failed** — its keyboard pass lost one onboarding « Next » on the slower runner (a key pressed in the frame before the app moved focus to the main area). Nothing was published; the site stayed as it was. Fixed in the test (wait for the focus to settle after each onboarding step, as for lesson steps); a11y.py then passed 3 runs out of 3 locally. Second run: see below.

## 2026-12-03 — Updates reach every visitor (service worker fix)

The owner noticed that returning visitors still saw the old design after publishing. Causes found and fixed in `src/pwa/sw.template.js` and `scripts/build-app.js`:
- The worker answered from its cache first, so an open page stayed on the cached old version until a later visit. Now network first, with the cache only as the offline fallback.
- The build replaced the first « __VERSION__ » — which was in a comment — so every build since the offline feature shared one cache name; a new version could not tell it was replacing an old one. Now the code's value is replaced, and the build fails if a placeholder is left.
- GitHub Pages lets browsers reuse files for 10 minutes, so even network-first could get the old page from the HTTP cache, and a new precache could store old files. Requests now revalidate (`cache: 'no-cache'`) and the precache uses `cache: 'reload'`.
- When a new version replaces an older cache, the worker reloads the app's open pages once (after activation; doing it inside activation deadlocked every navigation in testing). Visitors who still have the old published worker get the new one on their next visit and are switched to the new design automatically.
- New `tests/e2e/update.py` reproduces it end to end with the previously published build (9fd5b8f) and Pages' cache header: the stuck page moves to the new version by itself with progress kept, the next deploy shows on a plain reload, offline still works.

Tests actually run: `npm run build` (0 errors), `npm test` (35 passed), `npm run test:e2e` with `CHROMIUM_PATH` (all 17 scripts incl. week.py 312 days with 0 wrong grades, a11y.py 0 violations, visual.py 0 problems, pwa.py, the new update.py) — exit code 0, checked before committing.

## 2026-12-03 — « Carnet de Paris V3.1 » design implemented, approved and published

Built and tested on the review branch `claude/carnet-de-paris`; the owner approved it on 2026-12-03 and it was merged into `claude/stoic-sagan-ffbqb6` (published) with no further app change. Full report, problems fixed and remaining limits: `docs/design/carnet-de-paris/REPORT.md`; before/after: `docs/design/carnet-de-paris/compare.html`.
- New `src/styles.css` from the approved package (tidied: superseded layers removed, verified by a computed-style comparison of 372 screen states); self-hosted fonts in `src/fonts/` (Noto Serif, Be Vietnam Pro, an IPA subset) inlined and precached; Google Fonts removed; icons and theme colour recoloured.
- Fixes found while testing: answered options keep the paper look; Journey day rows; Vietnamese line heights for stacked marks; 44 px button minimum width; IPA tilde placement; keyboard focus kept across re-renders; Week 29 Day 5 IPA title [jɑ̃]; NFC everywhere.
- New `tests/e2e/visual.py`; `pwa.py` checks fonts offline.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning), `npm test` (35 passed), `npm run test:e2e` with `CHROMIUM_PATH` (all 16 scripts incl. week.py 312 days with 0 wrong grades, a11y.py 0 axe violations, the new visual.py 0 problems) — exit code 0, checked before committing.

## 2026-12-03 — Redesign brief and screenshot pack

The owner wants a more beautiful, premium, retro French look (Parisian bistro & café; poster red + mustard yellow + navy on cream) and will ask Claude or ChatGPT for a design system.
- `docs/design/redesign/BRIEF.md`: the prompt to paste — product, the current design (all tokens, fonts, shapes, layout, screens, class names), the new direction, hard constraints (re-skin only, light + dark, WCAG 2.2 AA, distinct status meanings, Vietnamese-capable free fonts, phone first, no gamification), and the four hand-backs (design system document, CSS tokens using the current variable names, HTML mock-ups, CSS rule changes).
- `docs/design/redesign/README.md` (how to use it), `current-styles.css` (copy of `src/styles.css`), 24 screenshots (phone light and dark, desktop) made by the new `scripts/design-screenshots.py` with a sample learner, and `docs/design/redesign-pack.zip`.
- No app change. Tests run: the screenshot script only (24 images checked by eye on a sample); `npm run build` / `npm test` / `npm run test:e2e` not needed (no app code changed).

## 2026-12-03 — Progress kept on the device (no accounts yet) and an optional name

The owner asked for sign-up / sign-in, then decided to let people try for free first. Accounts are postponed (plan recorded in `TASKS.md` §5); device-only saving was made safer instead:
- The app asks the browser to protect its data from automatic clean-up (`navigator.storage.persist()`, after onboarding and on each start); Preferences → « Your data » says whether the browser agreed, and when the last copy file was downloaded.
- Today suggests « Keep a copy of your progress » after 6 completed sessions or a week since the last copy (`E.backupDue`), with *Download my progress* and *Not now* (14 days).
- iPhone/iPad Safari (not added to the Home Screen): a one-time tip on Today, and in Preferences, to add the app to the Home Screen, since Safari can clear site data after about a week without a visit.
- New optional onboarding step 3, « What should we call you? » (Skip/Next), name editable in Preferences; Today greets « Bonjour, <name>. ». Onboarding now has 9 steps; all browser tests updated.
- The onboarding note said reminders « will arrive with the installable app »; it now points to the calendar file in Preferences.
- New `docs/PRIVACY.md`. New saved field `backup` (default in `blank()`, no migration needed); `prefs.name`.
- Tests: 1 new unit test (`backupDue`); new `tests/e2e/device.py` (name, progress kept across a browser restart with a persistent profile, persistence request and status, reminder snooze and download, iPhone tip, en/vi, phone width).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 737 keys), `npm test` (35 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, pwa.py, ics.py, reading.py, a11y.py with 0 axe violations, the new device.py) — all passed, exit code 0 (checked before committing).

## 2026-12-02 — Small quality items

Done
- DELF wording: two interface strings said France Éducation international « issues » DELF diplomas; per FEI's manual they are awarded by the French Ministry of Education (FEI designs the exams). Corrected in en/vi; the DELF page's note now cites the 2 December 2026 check against FEI instead of « not re-verified ». Logged in `docs/REVIEW_LOG.md`.
- `topic.names` relabelled « Names in a text » (was « Comprehension »; the ID is unchanged).
- `scripts/check-i18n.js` checks the topic and part-of-speech labels of every day, not only Week 1 Day 1 (580 → 724 keys checked; all present).
- QA idea on invented verb distractors: confirmed already covered by spell-checking of French options (none allow-listed); TASKS updated.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 724 keys), `npm test` (34 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, pwa.py, ics.py, reading.py, a11y.py with 0 axe violations) — all passed, exit code 0 (checked before committing).

## 2026-12-02 — Fix the flaky keyboard test (a11y.py)

- The keyboard pass in `tests/e2e/a11y.py` failed in about half of the runs (it had passed alone before cc100bc was pushed). Cause, found by dumping the player state on failure: after each step the app moves focus to the main area one animation frame later; the test could Tab to « flip » inside that frame and its Enter then landed on the main area. A person cannot press keys that fast, so the test now waits for the app's focus to settle (`settle()`), and for the feedback and the ratings to take focus.
- App: the focus move to the ratings after a flip is now deferred until the keystroke has finished, so the same Enter can never also press « Again ».
- a11y.py then passed 6 runs out of 6 on its own.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 580 keys), `npm test` (34 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, pwa.py, ics.py, reading.py, a11y.py with 0 axe violations) — all passed, exit code 0 (checked before committing).

## 2026-12-02 — Accessibility audit and fixes

Done (details and the full findings table in `docs/ACCESSIBILITY.md`)
- `tests/e2e/a11y.py` (added to `npm run test:e2e`): axe-core 4.10.2 (test-only, fetched into the git-ignored `tests/.cache/`), WCAG 2.0–2.2 A/AA + best practice, on the landing page, onboarding, all 16 pages and the player, light and dark; keyboard-only pass of Day 1. 0 violations.
- Fixes: keyboard access to sideways-scrolling tables (2.1.1); visible skip link (2.4.7) that keeps the focus it moves (2.4.1); focus to the ratings after a flashcard flip (2.4.3); hidden header text for two action/notes columns; heading levels normalised with `aria-level`; the player title is an `h1` and its disclaimer a `footer` (no visual change).

Not done: screen-reader pass with real assistive technology and zoom checks (needs a person; in `TASKS.md`).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 580 keys), `npm test` (34 passed), `npm run test:e2e` with `CHROMIUM_PATH`: every script up to reading.py passed (week.py all 312 days, 0 wrong grades, 0 page errors), but **a11y.py failed in the full run** (keyboard pass: a flashcard rating button not reached with Tab; it had passed when run alone). This commit (cc100bc) was pushed before the failure was noticed; see the next entry for the fix.

## 2026-12-02 — Reading Library and corrected module coverage

Done
- `src/engine.js`: `textOfDay` (deterministic daily pick). 1 new unit test.
- Reading page: « Text of the day » card (from the weeks the learner has reached; labelled as extra reading from the course, not news) and the Reading Library: all 159 reading texts grouped by level (Pre-A1 to B2) with « n of N read ».
- Honesty fix: the coverage tables of five practice modules (« Coming in the curriculum ») still marked authored levels and topics « Not yet available ». Now « What the course covers », with « In the course », or « Introduced » for the French R and /y/–/u/ (checked against the pronunciation activity titles). New status `status.available`.
- `tests/e2e/reading.py` (added to `npm run test:e2e`).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 577 keys), `npm test` (34 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, pwa.py, ics.py, the new reading.py) — all passed, exit code 0.

## 2026-12-02 — Study reminders as a calendar file

Done
- `src/engine.js`: `icsCalendar` (RFC 5545: weekly event on the study days at the chosen time, duration = daily budget, 10-minute alarm, floating local time, CRLF and 75-octet folding, optional all-day exam date). 1 new unit test.
- Preferences: the « Reminders » card no longer says reminders need the next build step; it explains the calendar file and offers « Download calendar file (.ics) » (disabled with no study days). Event text in the interface language.
- `tests/e2e/ics.py` (added to `npm run test:e2e`): downloads the file, checks days/time/budget, follows a change of days and of language, button disabled with no study day.

Not done: notifications sent by the app itself (would need a server; owner decision).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 571 keys), `npm test` (33 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, pwa.py, the new ics.py) — all passed, exit code 0.

## 2026-12-02 — Offline and installable app

Done
- `src/pwa/`: web app manifest, icons (forest green, ivory « L », gold rule; drawn by `make-icons.py`), service worker template. `scripts/build-app.js` copies them and writes `dist/sw.js` with a content-hash version and the precache list (shell + 52 week files).
- `src/app.js`: registers the worker and adds the manifest link only for the split build over http(s); the single-file build is marked `LINGUA_CONTENT.single`. Preferences has an « Offline use » card.
- Inline SVG favicon in the template (the browser's `/favicon.ico` request was a 404 on the website).
- `tests/e2e/pwa.py` (added to `npm run test:e2e`): local HTTP server, manifest, precache count, offline reload, a Week 30 lesson started offline, nothing registered from file:// or in the single-file build.

Not done: install checks on real phones (with the device tests in `TASKS.md`).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 565 keys), `npm test` (32 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, placement.py, the new pwa.py) — all passed, exit code 0.

## 2026-12-02 — Personal review (extension) weeks

Done
- `src/engine.js`: `assessmentScope` (weeks a test covers), `buildExtension` (sessions per weak topic then weak skill, missed items first, no item twice, sessions under 3 items dropped); progress files accept `extensions`. 1 new unit test.
- `src/app.js`: `extensions: []` in the saved state; `makeExtension()` loads the covered weeks and builds the week; `ext` items in the player (open mistakes shown as notebook redos, so a right answer resolves them); sessions marked done.
- Journey: the « Personalised extension weeks » section lists review weeks with their sessions (it was always empty, and its text promised assessments « with the Week 1 review content »; corrected). Assessment results that missed the target offer « Build a review week from these gaps ».
- `tests/e2e/assess.py` now also builds a review week from the failed Week 4 attempt, checks its items come from Weeks 1–4, plays the first session and checks it is marked done and mistakes were resolved.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 561 keys), `npm test` (32 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py with the review-week flow, mock.py, placement.py) — all passed, exit code 0.

## 2026-12-02 — Placement test

Done
- `content/fr/source/_placement.js`: 32 curated items (8 per level, existing reviewed lesson steps); selection notes in `docs/REVIEW_LOG.md`. `scripts/build-content.js` copies them into the bundle (`LINGUA_CONTENT.placement`) and fails the build if an ID is missing or not multiple choice.
- `src/engine.js`: `placementBand`, `placementResult` (levels in order, stop at the first under the pass mark, suggest the last passed); progress files accept `placements`. 2 new unit tests.
- `src/app.js`: `placements: []` in the saved state; placement items registered from the bundle; placement mode in the player (answers kept out of stats and the Mistake Notebook; stops at the first level not passed); `savePlacement()`.
- Today card when the learner chose « Not sure »; Preferences shows the last result and a button; the result screen suggests the start week with « Start at Week N » / « Keep Week N ».
- Onboarding notes corrected: choosing a level means having completed it (with the start weeks), and « Not sure » now leads to the test (they said lessons and placement were not available).
- `tests/e2e/placement.py` (added to `npm run test:e2e`): three runs (all right → B2 applied; all wrong → stops after A1; A1 right, A2 wrong → A1), nothing in stats or mistakes, no week files loaded, en/vi strings, phone width.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 550 keys), `npm test` (31 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, mock.py, the new placement.py) — all passed, exit code 0.

## 2026-12-02 — DELF practice mock exams

Done
- `src/engine.js`: `MOCKS` (two mocks from the DELF-format tasks of Weeks 51 and 52), `MOCK_CRITERIA` (the five /5 criteria of each FEI grid, from `docs/DELF_B2_FACTS.md`), `DELF_RULE` (50/100, under 5/25 eliminatory — FEI B2 page), `mockPart`, `mockSelf`, `mockTotals`; progress files accept `mocks`. 2 new unit tests (scoring; every mock activity exists and has graded or production steps).
- `src/app.js`: `mocks: []` in the saved state; mock mode in the player (first answers recorded); `saveMock()` on finish.
- DELF page: mock cards (open from Week 51 / 52 of the curriculum), result card with self-score forms for writing and speaking, history table, honesty note. The finish screen of a mock shows the result and the self-score forms. DELF readiness now uses complete mocks.
- Strings in English and Vietnamese; the criterion names stay in French as FEI prints them, with a gloss.
- Layout fix: on phones the page column was `1fr`, so a wide table could widen the whole page (the Progress page was 15 px too wide). It is now `minmax(0, 1fr)`; `tests/e2e/mock.py` checks seven pages for sideways scrolling at 390 px.
- `tests/e2e/helpers.py` holds the answering code shared by `assess.py` and the new `mock.py` (added to `npm run test:e2e`).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 533 keys), `npm test` (29 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, assess.py, the new mock.py) — all passed, exit code 0.

## 2026-12-02 — Scored assessments and the Assessment Center

Done
- `src/engine.js`: `ASSESS_PASS`, `assessmentWeeks`, `gradedItems`, `scoreAssessment`, `assessmentSummary`; progress files accept and validate `assessments`. 5 new unit tests.
- `src/app.js`: `assessments: []` in the saved state (no migration needed; the default fills older saves); `startPlayer(mode, queue, extra)` runs a day in test mode (no redo or flashcard extras, first answers recorded); `saveAssessment()` scores it on finish.
- `src/views.js`: new **Assessments** page (route `assess`, under Review): the 12 tests with lock state, best score, attempts, take / take again, results history with per-skill table and weak topics, honesty note (course targets, not official pass marks; writing and speaking stay self-assessed). Today’s “Upcoming assessment” card is now real; Progress has a “Scored course tests” card; DELF readiness uses a Week-48 result at target.
- `src/player.js`: the finish screen of a test shows the result. `src/actions.js`: `takeAssess`; the hash router now uses the views’ route list (it had its own copy).
- `src/i18n.js`: all new strings in English and Vietnamese. Icon `assess`.
- `tests/e2e/assess.py` (added to `npm run test:e2e`): locked before study, opens after days 1–5, a run with the answer key reaches the target, a run with wrong first answers does not and adds to the Mistake Notebook, cards and summary update, no raw keys in en/vi.
- Found, not fixed: the Progress page is 15 px wider than a 390 px screen (already so in the previous build); logged in `TASKS.md`.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK, 517 keys), `npm test` (27 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py, the new assess.py) — all passed, exit code 0.

## 2026-12-02 — « Coin culture » for Weeks 1–34

Done
- 204 additive culture corners, one per day of Weeks 1–34, in `content/fr/source/culture/wNN.js`, attached by `content/fr/source/_culture.js` inside each day's consolidation activity (new step IDs `wNNdNN-cc-…`; nothing deleted or reworded; each day still totals 45 / 60 minutes; answer positions balanced). How it works: `docs/CONTENT_AUTHORING.md`.
- Reviewed by three independent AI readers with web checks; corrections in `docs/REVIEW_LOG.md`. Each touched day's `provenance.aiReview.notes` records the addition.
- `src/i18n.js`: added `topic.culture` in English and Vietnamese (Day 1 now has a culture question, and `npm run check` requires Day 1's topic keys in the interface strings).
- `tests/e2e/week.py` already accepts the end-of-curriculum message (fixed with Week 52).
- CLAUDE.md's « current state » line and `docs/CONTINUE.md` updated.

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning; i18n OK), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 312 days — including every culture question — with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed, exit code 0.

## 2026-12-02 — Week 52 complete: the course content is complete (312 of 312 sessions)

Done
- Six sessions, Monday 18 – Saturday 23 October 2027:
  - **Day 1:** the B2 traps to check before handing in; exam-day words; the Sainte-Chapelle.
  - **Day 2:** a mock listening test with the steps of the format heard twice; dates said quickly; Lascaux.
  - **Day 3:** a mock reading test; Notre-Dame rebuilt identically and the Millau viaduct.
  - **Day 4:** a mock written production (at least 250 words) with a checklist based on the manual's criteria; the Calanques.
  - **Day 5:** the last mock oral with a checklist; toning down a strong claim; the theft of the Mona Lisa.
  - **Day 6:** the end-of-course party, a 20-item final self-check and the learner's readiness self-report, with the five statuses kept apart; the tarte Tatin.
  - Totals: 22 new words, 117 exercises. No new topic labels.
- Honesty: the mock tests count correct answers or use checklists; nothing gives a mark, a level or a predicted DELF result.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md`. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (6 rows).

Tests actually run: `npm run build` (0 errors; QA 312 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH`: flow.py passed on both builds; week.py played all 312 days with 0 wrong grades and 0 page errors, **but its final check failed** — it expected a « next week » after the last authored week, and now that the course is complete the planner rightly says « You have finished all the planned curriculum ». loading.py and data.py did not run in that pass. This commit was pushed before I noticed the exit code; the test is now fixed (it accepts the end-of-curriculum message once all 312 days exist). **Re-run after the fix (same content): flow.py on both builds, week.py all 312 days with 0 wrong grades and 0 page errors, loading.py, data.py — all passed.**

## 2026-12-02 — Week 51 complete (DELF B2 preparation: writing and speaking)

Done
- Six sessions, Monday 11 – Saturday 16 October 2027:
  - **Day 1:** the written production as FEI describes it; the plan of a 250-word text; Roquefort, the first appellation d'origine.
  - **Day 2:** reacting in a debate; the accent d'insistance; the baguette (UNESCO 2022) and the 1993 decree.
  - **Day 3:** from a document to a problématique; the Climats of Burgundy and Champagne (UNESCO 2015); Dom Pérignon's legend.
  - **Day 4:** the argued formal letter; the Procope and the Café de Flore.
  - **Day 5:** a full mock oral; Escoffier and the kitchen brigade.
  - **Day 6:** review; assessing a forum contribution; the Beaujolais nouveau at the Croix-Rousse market; 10-item check.
  - Totals: 26 new words, 116 exercises. No new topic labels.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md`. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (8 rows).

Tests actually run: `npm run build` (0 errors; QA 306 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 306 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 50 complete (DELF B2 preparation: listening)

Done
- Six sessions, Monday 4 – Saturday 9 October 2027:
  - **Day 1:** the markers of spoken French; the FEI listening format; Chambord.
  - **Day 2:** an interview heard twice with the steps of the five-minute format; negation without « ne »; Carcassonne and Viollet-le-Duc.
  - **Day 3:** written and spoken versions of the same facts; Chartres; the Pont du Gard.
  - **Day 4:** note-taking symbols and the compte rendu; Strasbourg cathedral and its astronomical clock.
  - **Day 5:** following a discussion with several speakers; the friends choose Étretat (Monet, Arsène Lupin).
  - **Day 6:** review; Le Havre rebuilt by Auguste Perret; 10-item check with the listening format.
  - Totals: 24 new words, 116 exercises. No new topic labels.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md`. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (7 rows).

Tests actually run: `npm run build` (0 errors; QA 300 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 300 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 49 complete (DELF B2 preparation: reading)

Done
- New `docs/DELF_B2_FACTS.md`: the DELF B2 facts checked on france-education-international.fr and in the July 2026 Manuel du candidat (sections, timings, scoring, the two formats in circulation, the oral, the manual's advice quoted word for word, and what is not verified).
- Six sessions, Monday 27 September – Saturday 2 October 2027:
  - **Day 1:** reading the implicit; the reader's method from the manual; Worth (1858) and Poiret.
  - **Day 2:** degrees of certainty when listening; homophones; Paris Fashion Week, les petites mains, Hermès.
  - **Day 3:** a timed reading in both FEI formats; Grasse (UNESCO 2018), Chanel N°5, Schiaparelli.
  - **Day 4:** argument structure and the summary; Rose Bertin, friperies and fast fashion.
  - **Day 5:** the oral test as the manual describes it; Linh's mock oral at Karim's café; the métiers d'art.
  - **Day 6:** review; the Croix-Rousse silk workshops today; 10-item check with the DELF format facts.
  - Totals: 22 new words, 118 exercises. No new topic labels.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md`. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (6 rows).

Tests actually run: `npm run build` (0 errors; QA 294 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 294 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 48 complete (B2 milestone)

Done
- Six sessions, Monday 20 – Saturday 25 September 2027:
  - **Day 1:** the B2 sentence in one table and its traps; the canuts' revolt of 1831.
  - **Day 2:** hearing B2 forms and registers; Guignol (Mourguet), the word « gone ».
  - **Day 3:** the five questions of a B2 reader; Eugénie Brazier, Paul Bocuse, the bouchons.
  - **Day 4:** the B2 writer's toolbox in a letter of support; Jean Moulin at Caluire (1943), the CHRD.
  - **Day 5:** the B2 debate toolbox and liaison; café philo « Le progrès rend-il heureux ? » (Rousseau 1750, the Cinématographe).
  - **Day 6:** B2 milestone: four-skill review of weeks 41–47, the traboules and the Cour des Voraces, Linh's letter to Hanoi, and the 24-item self-check (milestone honesty wording).
  - Totals: 19 new words, 129 exercises. No new topic labels.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md`. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (9 rows).

Tests actually run: `npm run build` (0 errors; QA 288 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 288 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 47 complete (Persuasion)

Done
- Six sessions, Monday 13 – Saturday 18 September 2027:
  - **Day 1:** concession and refutation (avoir beau, loin de, on pourrait objecter que… ; or…); Zola's « J'accuse… ! » (1898).
  - **Day 2:** rhetoric (anaphora, rhetorical question, rhythm in three, gradation); Badinter's speech of 17 September 1981; Hugo's Le Dernier Jour d'un condamné; rhythm groups.
  - **Day 3:** the language of advertising; Bibendum (1898), Cassandre's Dubonnet (1932), the loi Évin (1991), Karim's café poster.
  - **Day 4:** the argumentative essay; Hugo's « Guerre aux démolisseurs ! » (1832) and Mérimée (1834).
  - **Day 5:** answering objections; the neighbourhood council approves the fountain-and-benches proposal (sent to the district town hall); the Wallace fountains.
  - **Day 6:** weekly review; the class visits Lyon's hôtel de ville for the Journées du patrimoine (Hardouin-Mansart's façade); 10-item self-check.
  - Totals: 27 new words, 119 exercises. No new topic labels.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md` (Hugo's 1832 title dated 1825, a consultative council given decision power, « open two days a year », gradations that did not grow, a wrong [y] tip, an unverified DELF length claim). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (10 rows) and a new row for Mme Fabre; Karim's café now has a name on its poster, « Le Café de la Place ».

Tests actually run: `npm run build` (0 errors; QA 282 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 282 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 46 complete (Critical reading and synthesis)

Done
- Six sessions, Monday 6 – Saturday 11 September 2027:
  - **Day 1:** reporting verbs and stance; the class resumes; the « Protestation des artistes » against the Eiffel Tower (1887) and the Maupassant anecdote (told, not proven).
  - **Day 2:** fact, opinion or rumour; a radio debate on the Louvre pyramid (I. M. Pei, 1989; the false 666-panes rumour); hearing years and figures.
  - **Day 3:** the author's intention and irony; Eiffel's reply, two readers' letters on the Centre Pompidou, Hugo's ironic post on Lyon's « Crayon ».
  - **Day 4:** synthesis of two sources; the Halles de Paris (Zola 1873, Baltard, Rungis 1969, the pavilion at Nogent-sur-Marne).
  - **Day 5:** presenting a document and taking a position; Mei rehearses on Lyon's Fête des Lumières (8 December 1852); gn = [ɲ].
  - **Day 6:** weekly review; Bastien's walk on the rue de la République (Vaïsse, the rue Impériale); a synthesis on Haussmann's Paris; 10-item self-check.
  - Totals: 30 new words, 122 exercises. New topic label: critical-reading.
- AI review pass by an independent second reader (with web checks); corrections in `docs/REVIEW_LOG.md` (Eiffel's stance reversed, wrong Lyon geography, rule examples contradicting the day's texts, two-answer subjunctive items after a negated nier, invented distractors, implausible timing). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (7 rows).

Tests actually run: `npm run build` (0 errors; QA 276 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 276 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 45 complete (Formal French)

Done
- Six sessions, Monday 30 August – Saturday 4 September 2027:
  - **Day 1:** nominalisation for notes and minutes; Linh writes the minutes of Mme Petit's meeting; Camille's pot de départ; the Code civil (1804) and Stendhal, Courteline's ronds-de-cuir (1893).
  - **Day 2:** the three registers (familier / courant / soutenu); Bastien's gratin dauphinois talk; UNESCO's « repas gastronomique des Français » (2010), Brillat-Savarin (1825).
  - **Day 3:** administrative formulas; the school's letter (attestation, classes resume 6 September), the mairie's notice for the Journées du patrimoine, Villers-Cotterêts (1539) and the Cité internationale de la langue française (2023).
  - **Day 4:** the formal letter; Linh writes to the mairie for a visit of the hôtel de ville; Madame de Sévigné.
  - **Day 5:** formal speech in a debate; the second café philo « Peut-on être heureux sans les autres ? » (Rousseau, Montaigne and La Boétie, Sartre's Huis clos 1944).
  - **Day 6:** weekly review; the mairie's reply; la rentrée littéraire and the Goncourt; Lyon's hôtel de ville, the Bartholdi fountain, Lyon on UNESCO's list (1998); 10-item self-check.
  - Totals: 31 new words, 133 exercises. New topic label: nominalisation.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (a false liaison rule, a misused « en vue de », a letter date contradiction, an outdated landmark fact, two-answer nominalisation items, invented distractors, duplicate vocabulary). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (12 rows).

Tests actually run: `npm run build` (0 errors; QA 270 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 270 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 44 complete (Complex sentences; four-week checkpoint 41–44)

Done
- Six sessions, Monday 23 – Saturday 28 August 2027:
  - **Day 1:** preposition + lequel, auquel, duquel; qui for people. The boulangerie Garnier reopens: the 1998 « boulangerie » law, viennoiseries, pain au chocolat vs chocolatine.
  - **Day 2:** ce à quoi / ce sur quoi; Minh's Mont-Saint-Michel talk « présenté d'en bas » (Aubert 708, Frémiet 1897, the prison until 1863, the tides).
  - **Day 3:** participial structures vs the gérondif; the Petit Journal, La Mère Poulard's omelette and salted-butter caramel, Mme Dubois's last letter from Brittany.
  - **Day 4:** cohesion (reprise, ce dernier, summarising ce qui / ce que); Bastien's gratin paragraph rewritten with Linh (1788 Valence menu, Grenoble walnuts AOC 1938); an article for the Petit Journal.
  - **Day 5:** highlighting and reformulating; Bastien's rehearsal (Champollion, 1822).
  - **Day 6:** four-week checkpoint 41–44: toolbox table, Mme Dubois back in Lyon (Journées du patrimoine), Hugo's blog « Un mois de joyaux », writing and speaking checks, 12-item self-check.
  - Totals: 29 new words, 135 exercises. No new topic labels.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (invented distractor forms, a participle rule contradicted by the day's own texts, models that broke their own lesson, two-answer items, non-canon weather, a syllable count). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (11 rows) and a new row for Mme Garnier.

Tests actually run: `npm run build` (0 errors; QA 264 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 264 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-02 — Week 43 complete (Hypothetical reasoning: conditionnel passé and advanced si)

Done
- Six sessions, Monday 16 – Saturday 21 August 2027:
  - **Day 1:** the conditionnel passé and the irréel du passé; the three si patterns. Culture: Pascal's Cleopatra's nose, « Si j'avais su… » (La Guerre des boutons, 1962), the tarte Tatin legend.
  - **Day 2:** the conditionnel of unconfirmed information; avait / aurait by ear. Mei's Versailles talk: the Hameau de la Reine, Rose Bertin, the « brioche » sentence never proven, 6 October 1789.
  - **Day 3:** hypothesis without si (sans, avec, à ta place, au cas où; en cas de + futur). Mme Dubois at Cancale (oysters, the Mont across the bay), the Petit Journal, Thu's farewell to Hanoi.
  - **Day 4:** regrets and reproaches; Diderot's « esprit de l'escalier »; Chloé's fashion blog (Dior's New Look 1947, YSL's smoking 1966); a « Si c'était à refaire… » blog post.
  - **Day 5:** mixed si clauses and the uchronia game (Renouvier 1876, the Eiffel Tower saved by the TSF, Waterloo 1815).
  - **Day 6:** review, the Saturday market, Thu's email on Notre-Dame (2019 fire, December 2024 reopening), writing and speaking checks, 10-item self-check.
  - Totals: 33 new words, 139 exercises. New topic labels: hypothesis, regrets.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (a false rule about en cas de, supposons que + subjunctive, untaught backshifts, two-answer items, a Thu-departure timeline slip, Vietnamese đã for present results, models under length). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (15 rows).

Tests actually run: `npm run build` (0 errors; QA 258 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 258 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 42 complete (Advanced modality: subjonctif versus indicatif)

Done
- Six sessions, Monday 9 – Saturday 14 August 2027:
  - **Day 1:** certainty → indicative vs doubt and possibility → subjunctive; puisse, sache, pleuve; the same-subject infinitive (a style preference except with vouloir). Linh's first day back at work; culture: « Que sais-je ? » (1941), the fermeture annuelle, the Saint-Médard saying.
  - **Day 2:** il semble que + subjunctive vs il me semble que + indicative vs il paraît que; hearing audible subjunctives. Yuki's Giverny talk (Monet 1883–1926, the cataract operation of 1923, the Nymphéas offered after the 1918 armistice, deed 1922, the Orangerie 1927), Kenji's Piaf, and **Bastien reads Linh's album last page** (the planned scene).
  - **Day 3:** the past subjunctive and reading a writer's stance; Mme Dubois's « Des nouvelles de Bretagne n° 4 » (Brocéliande, Merlin, Barenton, Wace), the Petit Journal, Thu on the Hoàn Kiếm legend.
  - **Day 4:** judgement + subjunctive vs certainty + indicative; de + infinitive; the French spelling debate (the 1990 rectifications, the Académie française, the 2016 storm, Pivot's championships) and a reader's letter.
  - **Day 5:** reacting with doubt (ça m'étonnerait que, j'en doute, je n'y crois pas); superstitions on Friday 13 August at the flat-share (French, Japanese, Chinese, the Vietnamese xông đất).
  - **Day 6:** review, Marcel Roux and Hugo on the eve of 15 August (Bison Futé), Hugo's blog « Une semaine de doutes », writing and speaking checks, 10-item self-check.
  - Totals: 39 new words, 148 exercises. New topic label: certainty.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (a same-subject rule stated too strongly, Vietnamese « ngờ là » meaning the opposite of douter, invented compound distractors, an overstated Monet chronology and the 1922 deed, a bakery-closure contradiction, a backshift in the blog, IPA of « je n'y »). Each day is stamped `published-ai-reviewed`. Also fixed in Week 41: w41d01-l-q2 now quotes the corrected dialogue (« beaucoup d'élèves »).
- `docs/CHARACTERS.md` updated (16 rows).

Tests actually run: `npm run build` (0 errors; QA 252 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 252 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 41 complete (Complex opinions and debate — B2 begins)

Done
- Six sessions, Monday 2 – Saturday 7 August 2027, around the group's first café philo (« Faut-il toujours dire la vérité ? ») and Linh's last week in Hanoi:
  - **Day 1:** cependant, toutefois, néanmoins, or, d'ailleurs, il est vrai que… cependant; everyday vs careful register. Culture: Marc Sautet's café philo (1992), the bac philo, the Socrates syllogism.
  - **Day 2:** the ladder of agreement (tout à fait → pas du tout, en partie, dans une certaine mesure, pas forcément, il me semble que); franc / franche, certain / certaine. Culture: Molière's Le Misanthrope (1666), honne and tatemae.
  - **Day 3:** degrees of certainty (sans aucun doute, probablement, sans doute = probably, apparemment, il paraît que, prétendre). « Lettre de Hanoï n° 6 » (the Panthéon dinner debate, the grandmother's synthesis), the sentence Voltaire never wrote (E. B. Hall, 1906), the eighteenth-century salons.
  - **Day 4:** the five moves of a nuanced argument (par conséquent, en somme, il n'en reste pas moins que); Linh's last Thursday video with Bastien (the album's last page written, to be read in Lyon); Constant and Kant on lying (1797); a three-paragraph essay.
  - **Day 5:** debating at B2 (je te l'accorde, si je te suis bien, qu'est-ce qui te fait dire ça ?, revenons à nos moutons) and the dropped e in fast speech; the café philo at Karim's café. Culture: La Farce de maître Pathelin, the 1974 TV debate, the 2002 patients' rights law.
  - **Day 6:** review, Linh back in Lyon, Hugo's blog post, writing and speaking checks, 10-item self-check.
  - Totals: 43 new words, 147 exercises. New topic labels: nuance, debate.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (a false claim about the bac philo, a Thu-arrival timeline contradiction, false rules about d'autre part and en partie, a misquoted « Voltaire » sentence, Philinte misrepresented, Vietnamese certainty labels and a gloss that collided with a distractor, a duplicate vocabulary ID). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (14 rows).

Tests actually run: `npm run build` (0 errors; QA 246 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 246 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 40 complete (B1 integration and the B1 milestone)

Done
- Six sessions, Monday 26 – Saturday 31 July 2027, around Mme Dubois’s summer « défi du bilan »:
  - **Day 1:** the B1 verb system in one picture (three pasts, futur, si + présent / si + imparfait) and its traps, at Karim’s café. Culture: « Avec des si, on mettrait Paris en bouteille », Lugdunum and the Roman theatre of Fourvière, Astérix, la rentrée.
  - **Day 2:** hearing the B1 verb forms (with an honest note on regional [e]/[ɛ] merging) at the médiathèque’s sound check; French chanson — Piaf, Brel, Céline Dion, Stromae, Aznavour — and the francophone world.
  - **Day 3:** reading like a B1 (who to whom, main idea, fact or opinion, intention; en, y, celui, dont): Mme Dubois in Saint-Malo (Jacques Cartier, the marinière and its legend), Thu at the Panthéon, the Petit Journal.
  - **Day 4:** the B1 writer’s toolbox; Linh and Bastien on Montaigne’s Essais, the Hanoi Opera House and the Long Biên bridge myth; « Mon année de français » in four paragraphs.
  - **Day 5:** the B1 interaction toolbox and the verb mettre (finally taught); a savoir-vivre debate at the flat-share (quart d’heure de politesse, chrysanthemums, bread on the cloth, « bon appétit », trinquer, cheese before dessert); bon‿appétit.
  - **Day 6:** the B1 milestone — summary of weeks 25–39, listening and reading checks (« Lettre de Hanoï n° 5 : mon bilan »), a formal-email writing check, two speaking checks and the 24-item self-check (two per B1 strand, four listening items, the week-12/24 honesty wording).
  - Totals: 40 new words, 158 exercises. New topic label: b1-review.
- AI review pass by an independent second reader; corrections in `docs/REVIEW_LOG.md` (distractors that broke elision, an invented form, a model that contradicted its own reading, absolutes in the nuance lesson, Vietnamese stems that hid the tested word, a waiter giving away coffee, the pont du Gard not in Provence). Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (16 rows).

Tests actually run: `npm run build` (0 errors; QA 240 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 240 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 39 complete (Independent expression: summaries, connected texts, short presentations)

Done
- Six sessions, Monday 19 – Saturday 24 July 2027, around the médiathèque’s August talk series « Cinq minutes pour un joyau »:
  - **Day 1:** celui / celle / ceux / celles (+ de, qui, que, où, -ci / -là) and autrement dit, as the friends choose their jewels (Versailles, Giverny, the Mont-Saint-Michel, the gratin dauphinois). Culture: le patrimoine, Pascal’s « celle-ci plus longue ».
  - **Day 2:** the spoken plan of a talk and compulsory vs forbidden liaisons, with Mei’s Versailles rehearsal (1682, Le Nôtre, the Hall of Mirrors, the 1919 treaty) and the bac’s Grand oral.
  - **Day 3:** main idea vs examples and summarising: the Mont-Saint-Michel, Mme Dubois’s « Des nouvelles de Bretagne n° 2 » (Carnac, the fest-noz, the Couesnon) and Minh’s two drafts.
  - **Day 4:** connected writing (en ce qui concerne, quant à, non seulement… mais aussi, ainsi; la reprise): Linh helps Bastien rewrite « Le gratin dauphinois » (the Dauphiné and the Dauphin; no cheese). Culture: Boileau.
  - **Day 5:** handling questions after a talk, Monet / Manet: Yuki’s Giverny rehearsal at Karim’s café (the Japanese prints, the Nymphéas, « Impression, soleil levant » and the 1874 critic).
  - **Day 6:** the programme (Tuesdays at 16 h, 10–31 August), « Lettre de Hanoï n° 4 » written as a summary, and the 10-item check.
  - Totals: 41 new words, 132 exercises. New topic labels: presentations, summary, cohesion.
- AI review pass by an independent second reader. Corrections are in `docs/REVIEW_LOG.md`: a past reporting frame with a present clause; the grandmothers’ « first » talk contradicting week 37; five lines vs four lines across days; a rule about question marks contradicting the lesson’s own examples; a three-paragraph task with a one-paragraph model; invented forms (ce-ci, châteaus); a fest-noz agreement slip. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (14 rows).

Tests actually run: `npm run build` (0 errors; QA 234 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 234 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 38 complete (Problems and solutions: organising arguments, proposing and justifying solutions)

Done
- Six sessions, Monday 12 – Saturday 17 July 2027:
  - **Day 1:** the solution toolbox (il faudrait, on pourrait, il vaudrait mieux, pourquoi ne pas, je propose de / qu’on + subjonctif) as the friends rescue Karim’s empty terrace in a heatwave. Culture: Descartes’ method and the cogito, the free carafe d’eau.
  - **Day 2:** hearing obligation vs proposal and the signposts of an argument at the neighbourhood council (« À la Sainte-Catherine, tout bois prend racine »), [ɔ̃]/[ɑ̃], and the bal des pompiers.
  - **Day 3:** reading problem–solution texts on 14 July — 1789 and the cahiers de doléances, the Fédération, the fête nationale since 1880, the traboules, the Canal du Midi, Parmentier — and Thu’s Eiffel Tower fireworks.
  - **Day 4:** argument connectors (de plus, en outre, par ailleurs; en effet, car, la preuve; pour conclure) and the French dissertation plan. Minh and Hugo’s proposal letter; Linh and Bastien solve the grandmothers’ problem (Sunday video calls, 9 h Grenoble / 14 h Hanoi).
  - **Day 5:** negotiating a compromise (« Coupons la poire en deux »; Sartre and Beauvoir at the Flore) before the 18 h deadline.
  - **Day 6:** the Saturday market (forty proposals, the vote in September), « Lettre de Hanoï n° 3 » written as a dissertation, and the 10-item check.
  - Totals: 37 new words, 117 exercises. New topic labels: solutions, argument.
- AI review pass by an independent second reader. Corrections are in `docs/REVIEW_LOG.md`: avoir chaud used for a place; a spoken « en outre » breaking the lesson’s own register note; pour cela without a goal; invented plural distractors; an e-mail/letter inconsistency; a fountain promised « cet été » before a September vote; the grandmothers’ synthesis contradicting its own aim. Each day is stamped `published-ai-reviewed`.
- `docs/CHARACTERS.md` updated (12 rows, plus a new row for M. Lambert).

Tests actually run: `npm run build` (0 errors; QA 228 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 228 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 37 complete (Culture and travel: narration, cultural comparisons, extended descriptions)

Done
- Six sessions, Monday 5 – Saturday 10 July: the gérondif (formation, simultaneity and means, the same-subject rule) through Linh’s journey Lyon-Saint-Exupéry → Paris → Hanoi (the Rhônexpress, Saint-Exupéry and Le Petit Prince); hearing en‿arrivant vs ils arrivent on her first video call from Hanoi (reverse culture shock: heat, motorbikes, horns — and the French horn rule); contrast connectors in three readings (« Lettre de Hanoï n° 1 », « La France en vacances » — juillettistes, aoûtiens, the chassé-croisé, the Tour de France —, Thu’s Paris Plages email); adjectives that change meaning with position and rich description through Karim’s « Ma ville, Marseille » (le Panier, la Bonne Mère, the calanques, pétanque, bouillabaisse) and Provence lavender; comparing cultures without clichés at a five-country flat-share apéro (dinner times, Obon, the regional bise count); and the review day, where the homecoming phở’s « one more secret » (planted week 30) is paid off — Linh’s grandmother speaks French — with the 10-item check. 38 new words, 110 exercises. New topic labels (gerondif, contrast, description).
- AI review pass by an independent second reader, corrections in `docs/REVIEW_LOG.md` (a dialogue that broke the gérondif’s same-subject rule, invented distractor forms, canon on Karim’s parents’ restaurant, absolute claims softened in the nuance week, tandis que pronunciation); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (13 rows plus a new row for Linh’s grandmother).

Tests actually run: `npm run build` (0 errors; QA 222 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 222 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 36 complete (Technology and daily life: the passive voice and its alternatives; checkpoint 33–36)

Done
- Six sessions, Monday 28 June – Saturday 3 July: the passive introduced for the first time (être + participle, agreement, par) as Linh trains Camille at the office (TGV 1981, the Minitel switched off in 2012, « ordinateur » 1955, the bonjour rule); hearing est/a/a été and audible feminine participles on Hugo’s tour of the Institut Lumière (the cinématographe, rue du Premier-Film, the fête des Lumières is not about the brothers); passive tenses and par/de in three readings (« Inventé en France »: Pascal, Montgolfier, Jacquard and the canuts, Braille, the smart card; an IT notice in the future passive; the 2018 school phone ban); the alternatives — on + active, se + verb (ça ne se fait pas), no passive for verbs with à — through Linh’s handover guide and her last Thursday exchange with Bastien (video in July, five hours’ difference); results day (« Reçue ! » — the whole class passes, comments only, no invented grades; the phone at the table; the 2017 right to disconnect); and the goodbye picnic with the friends’ album, Mme Dubois’s post from Brittany and the 12-item checkpoint over weeks 33–36. 39 new words, 119 exercises. New topic labels (passive, technology, culture).
- AI review pass by an independent second reader, with corrections in `docs/REVIEW_LOG.md` (porter chance agreement, a false liaison note, invented distractor forms, time-zone and night-shift timeline slips, hint regexes missing -t participles, mettre caught again); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (14 rows).

Tests actually run: `npm run build` (0 errors; QA 216 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 216 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 35 complete (Environment and society: cause, consequence, purpose, introductory concession)

Done
- **Owner request recorded:** French culture first (history, landmarks, heritage, food, fashion and beauty, lifestyle, savoir-vivre, the French mindset) in every new session — CLAUDE.md and `docs/CONTENT_AUTHORING.md`; owner chose additive « Coin culture » steps for Weeks 1–34, after Week 52 (TASKS.md).
- Six sessions, Monday 21 – Saturday 26 June: cause and consequence (parce que / car / puisque / comme; donc / c’est pourquoi / si bien que) in the corridor before the orals, with the fête de la musique’s 1982 origin, Lyon’s two rivers and Vélo’v; the consequence ladder by register (du coup → si bien que) and parce que vs pour que by ear, through Mei’s recording of the 21 June reading (Marcel Roux’s first fête de la musique, the baguette’s 2022 UNESCO listing, deposit cups); cause + noun (grâce à, à cause de, en raison de) in three readings — Minh’s oral document on France against food waste (pain perdu, the 2016 law), the Petit Journal on the clean square, and Mme Dubois’s blog after the secret card is finally given (« cảm ơn các em »); purpose and concession (pour / pour que, afin de, même si, malgré, bien que) through Eiffel, the 1936 congés payés, the 35-hour week and Chanel, with Linh’s honest post « L’avion du 5 juillet » and the « Mon petit geste » writing task; disagreeing the French way (certes… mais, je comprends, mais…; râler; attack the idea, not the person) in Karim’s cup debate, plus a beauty-cliché debate; and the Grenoble day as the review (Bastien first on the platform, cornes de gazelle, the Bastille « bulles », the grand phở) with the 10-item check. 42 new words, 115 exercises. New topic labels (environment, cause-consequence, purpose-concession).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a negation slip, a passive, a past reporting frame, an untaught subjunctive form, servir/créer/attirer and other untaught words pulled in by culture facts, a cable-car contradiction, unverified statistics cut); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (11 characters, plus a new row for Bastien’s grandmother).

Tests actually run: `npm run build` (0 errors; QA 210 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 210 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 34 complete (Work and professional life: register and professional correspondence)

Done
- Six sessions on the two registers of French, set in exam week (Monday 14 – Saturday 19 June): the register system taught as « les deux costumes » (the tu/vous map, informal/formal word pairs, the golden rule that tu is the other person’s gift) in the last class before the written exam; hearing register in two seconds (salut/bonjour, t’as vs vous avez with the hear-it-don’t-write-it warning, the formal liaisons [vu.zɛt]) around the office interview that hires Camille Roche as Linh’s July cover; a reading day of two worlds — Camille’s five-floor application email against the class group chat the evening of the written exam, where the week-29 pact pays off (Bastien, the park, ice creams, 16 June, fine weather) with no invented results; building the formal email (Objet → Madame, → why/ask/thank → Cordialement → signature; the closing ladder up to the recognition-only « Je vous prie d’agréer ») with Linh’s leave request for 5 July – 6 August and Mme Petit’s warm formal yes; the speaking day on greetings (bise vs handshake, monsieur [mə.sjø], accepting « On se tutoie ? ») and Bastien’s mock orals in Karim’s apron; and the Saturday review with the 10-item check, as Lyon turns toward Monday’s orals and the fête de la musique. 23 new words, 104 exercises. New topic labels (register, work, correspondence).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a timeline hole closed — the leave was agreed verbally before the cover interview, the email formalises it; the Camille news moved from Yuki to Linh, the only character with office knowledge; sourire-as-verb caught twice; cordialement caught as week-7 vocabulary; le poste taught as a deliberate gender twin of la poste — the one explained QA warning); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (9 characters, plus a new row for Camille Roche).

Tests actually run: `npm run build` (0 errors; QA 204 days, 0 errors, 1 explained warning), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 204 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 33 complete (Education and learning: the relative pronoun dont)

Done
- Six sessions on dont and structured explanation, set in the week between the contest results and the written exam (Monday 7 – Saturday 12 June): dont for de-complements taught in-story as « une petite clé » — deliberately not a new door, so week 31’s « last grammar door » canon holds (parler/rêver/avoir besoin/avoir peur/se souvenir de, fier/content de, with the de-quoi test); hearing dont [dɔ̃] vs donc [dɔ̃k] (the key vs the arrow) and the dont-on liaison at Karim’s Tuesday revision game; a reading day on learning at every age (the médiathèque’s evening-classes flyer, and Mme Dubois’s blog post « La prof qui apprend aussi » paying off her verified week-22 promise — she has been learning Vietnamese since April); dont + article for “whose” and ce dont, plus the explainer’s toolbox (d’abord/ensuite/enfin, c’est-à-dire, par exemple) and Bastien’s three-step card method as card seventeen is written at the last Thursday exchange; the speaking day on describing a missing word (c’est une chose qui/qu’on/dont…, ça veut dire, autrement) through Karim’s Friday definitions game, where Yuki forgets a word and wins — the oral’s survival skill, with the real « Merde ! » tradition glossed for register; and the Saturday review in the médiathèque’s back room with the 10-item check. 31 new words, 106 exercises. New topic labels (education, explaining); the relatives label now includes dont.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a wrong accepted answer — qu’ before j- — removed; Karim made « le patron » twice by flattering dialogue, both fixed against his waiter file; the flyer’s three-winners-from-the-workshop claim cut to the one canon winner, Mei; guitare caught twice; patient glossed against the week-17 hospital noun; answers rebalanced from 56% and 70%); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters).

Tests actually run: `npm run build` (0 errors; QA 198 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 198 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 32 complete (Media and information; four-week checkpoint 29–32; the results)

Done
- Six sessions on reading, hearing and making the news, closing the contest arc planted in week 26: sources and headline style (selon/d’après, X déclare que, « on dit que » = the perfume of rumour; headlines as French on a diet — put the small words back) as the contest hits the Petit Journal’s front page; the radio bulletin’s fixed train (titles → reports → small news → weather) with numbers at radio speed anchored to the story’s own dates; the culture feature on the fête de la musique (real facts: created 1982 by the ministère de la Culture, 21 June = the longest day, free and open to all) plus an « En bref » briefs column; the résumé method in four moves (topic, who-what-when, fact + source, open door; own words, no opinions, a quarter the length) applied to the week-30 article; the press-review speaking game (thirty seconds, one news item, one quotation) on the eve of the results; and checkpoint Saturday 5 June — Operation 5 June runs exactly as planned in week 31, and the winners are Linh («La petite fille de l’aéroport»), Mei («Le piano de minuit») and a new one-off character, retired baker Marcel Roux («Soixante ans de pain»); Yuki loses and pays off her own week-31 line (« Il ne faut pas que tu gagnes. Il faut que tu sois fière »), Karim jokes and hosts the win-or-lose lunch, and the 21 June 21 h reading at the place du marché is announced. 12-item checkpoint over weeks 29–32 (y/en, reported speech, subjonctif, media). 22 new words, 115 exercises, 6 grammar topics.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (an untaught passive removed from a dialogue, an explanation and a dictation; exposé, colocataire, rang and ménage caught as untaught in examples and speaking references; « Moi ?! » fixed to « Moi ? Moi ? »; the results line simplified to the active voice; canon details of Operation 5 June all honoured; answers rebalanced from 75–100%); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (8 characters plus new rows for Marcel Roux and la bibliothécaire).

Tests actually run: `npm run build` (0 errors; QA 192 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` with `CHROMIUM_PATH` (flow.py on both builds, week.py all 192 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 31 complete (Relationships and emotions: the introductory subjonctif)

Done
- Six sessions opening the last grammar door of the B1 year, three in-story weeks before the exam: formation (ils-stem + -e endings) and il faut que with the five stars sois, aie, aille, fasse, vienne (il faut + infinitive = general, il faut que = personal); hearing the subjunctive on audible star pairs (vient/vienne, va/aille, est/soit, fait/fasse — with the honest -er note) around Karim’s « Opération samedi 5 juin » (café at 10:30, Mei’s computer, Minh reassures Yuki, lunch at noon whatever happens); emotion + que on the class blog (Yuki’s « Avant juin », Mme Dubois’s comment) with the heart-vs-head rule — emotions take the subjunctive, sûr/penser que take the indicative; vouloir que and the same-subject infinitive rule, with the secret thank-you card and the encouragement-note writing task; caring out loud (ne t’inquiète pas, n’aie pas peur, je veux que tu te reposes) as the group prepares Mothers’ Day — Chloé returns, and faraway mums get one flower, a photo and a call; the review day on the eve (Léa to Annecy with Max, the weekend no-contest rule) with the 10-item check. 22 new words, 112 exercises. New topic labels (subjonctif, emotions).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a past subjunctive simplified to the present; quoi qu’il arrive, a pronominal passive and stem fragments removed; a French line that cited a course week number rewritten; answers rebalanced from 83%); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (11 characters).

Tests actually run: `npm run build` (0 errors; QA 186 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 186 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 30 complete (Reporting information: indirect speech)

Done
- Six sessions on carrying words without breaking them, with present-tense reporting frames only (tense backshift deliberately deferred): dire que and demander si introduced through the class telephone game, where « Karim adore les fraises » becomes twelve brothers in thirty seconds (pronoun and possessive shifts; que or quotes, never both); taking phone messages at Mme Petit’s office (le répondeur, urgent, occupé, la réunion, le dossier) and relaying them — Linh earns « meilleure messagère du bureau »; reading reported speech in print (the fictional Petit Journal de la Croix-Rousse covers the contest, quotes vs frames) and in Thu’s four-voice family relay from Hanoi; reported commands (dire/demander de + infinitive, de ne pas…) and ce que, with the relay-email writing task that carries Bastien’s Grenoble invitation to Omar; the live messenger day (de la part de, ne quittez pas, c’est bien ça ?, le malentendu) in which Omar says yes and offers his mother’s cornes de gazelle; and the review day where the rumour dies by accurate reporting and the 10-item check. 21 new words, 112 exercises. New topic label (reported-speech).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a hint regex that rejected its own model, caught by QA; a canon fix — Thu’s email had aged Nam from fifteen to seventeen; a tense backshift rewritten; rappeler and article caught as duplicates; the first sanctioned pedagogical self-correction since the device’s retirement, logged); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters).

Tests actually run: `npm run build` (0 errors; QA 180 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 180 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 29 complete (Pronoun development: y and en)

Done
- Six sessions that finally unlock the two long-banned clitics, in class framed as « le petit mot des cafés »: en for du/de la/des, quantities and verb + de (j’en ai deux, j’en ai besoin — the number repeated after the verb, the negative, the passé-composé position); hearing en through its liaisons ([ʒɑ̃.nɛ], [vu.zɑ̃.na.ve], [i.li.jɑ̃.na]) at the Croix-Rousse market in strawberry season; y for places and verb + à (j’y vais, j’y pense) through Linh’s blog text « Mon été là-bas » (West Lake, the old quarter, « j’y suis chez moi, dans les deux ») and a generic going-abroad checklist (valable, visa, frontière); y and en with à/de verbs plus the people-vs-things rule (je pense à elle, never y) and the revision-pact writing task (Linh and Bastien’s pact: sixteen grammar cards, Thursday vocabulary, exam-question endings, ice creams on 16 June); the five frozen phrases (On y va ?, Vas-y !/Allez-y !, Ça y est !, J’en ai assez, il y en a) with their liaisons; and the deadline-day review — the contest closes at forty-two stories, four of them the group’s, with the evening results-talk ban until 5 June and the 10-item check. 28 new words, 112 exercises. New topic label (exams).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (mettre caught twice more — fifth time; a self-correction hidden inside an audio item that contradicted its own answer key; a doubled preposition J’en ai besoin DE in a plan table; à l’étranger and sud caught as duplicates by vocabcheck; an intonation-only TTS item replaced; savoir removed again); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (8 characters).

Tests actually run: `npm run build` (0 errors; QA 174 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 174 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 28 complete (Conditions and consequences: si clauses; four-week checkpoint)

Done
- Six sessions on the two « si machines »: si + présent → futur (real, revising week 22) and the new si + imparfait → conditionnel (imagined), launched in class by « Si vous gagniez le concours… ? » with the golden rule — after si, never the conditional; hearing real vs imagined si (gagnes/gagnais, fait/faisait) around Léa’s café game « Et si… ? » (Et si on + imparfait as a friendly suggestion; the evening’s champion is the French language); reading the Bonjour Matin personality quiz « Prudent ou aventurier ? » with si questions, conditional answers, scoring and three profiles; cause and consequence (grâce à vs à cause de, du/des contractions, donc/alors) with Bastien’s confirmation message — Grenoble is official for Saturday 26 June, grâce à his grandmother, one day only à cause des examens — and the plan-vs-dream writing task; negotiating with conditions (accept à une condition, the three-part polite refusal, changer d’avis) around the 8 May picnic plan with its week-22 plan-B echo; and the four-week checkpoint on the Victory-day picnic itself (8 May 1945 explained; Ascension verified as Thursday 6 May 2027), with a 12-item check, three per week 25–28. 34 new words, 114 exercises. New topic label (si-clauses). Still no y/en (week 29) and no subjunctive (week 31).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a passive slipped into a prompt — week 36 material — rewritten; the untaught verb pique-niquer caught behind its taught noun; découverte, spectateurs, voler, mettre, savoir removed; five days’ answer positions rebalanced; two Vietnamese dictionary gaps handled); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (11 characters).

Tests actually run: `npm run build` (0 errors; QA 168 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 168 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 27 complete (Advice and hypothetical situations: the conditionnel présent)

Done
- Six sessions on the conditionnel présent, from « je voudrais » outwards: formation (futur stem + imparfait endings) with politeness and dreams, taught through the class’s conditional dream round (Minh’s seaside café, Anna’s no-Mondays wish, Linh hoping to win the contest); hearing futur vs conditionnel on reliable il/ils contrasts (sera/serait, feront/feraient) with an honest note on the je merger, around the radio game « Trois questions pour rêver » (Léa would take Max and a knife to the island and open a house for old dogs; Karim would buy his café — « le patron, ce serait moi »); reading an advice column (le courrier des lecteurs of Bonjour Matin) with the tone ladder from order to à votre place; the five-tool advice toolbox (devrais, pourrais, il faudrait, je te conseille de, à ta place + conditionnel) and the writing task answering Omar — who met Minh at last on Thursday 29 April and asked whether to leave his job for a restaurant for rent; polite requests and suggestions (tu pourrais ?, est-ce que je pourrais ?, on pourrait) around Bastien’s Grenoble voicemail — the group counters his July idea with Saturday 26 June, before Linh’s 5 July flight to Hanoi; weekly review on Saturday 1 May with the muguet of the fête du Travail (it porte bonheur — results on 5 June) and the 10-item check. 35 new words, 112 exercises. New topic label (conditionnel). No si clauses (week 28), no y/en (week 29), no subjunctive (week 31).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (the clitic en caught again, this time inside « en avoir besoin »; poliment caught as a week-25 duplicate; pas-as-noun, servir, dès, offre removed as untaught; stem fragments replaced with whole forms; two days’ answer positions rebalanced); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters).

Tests actually run: `npm run build` (0 errors; QA 162 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 162 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 26 complete (Past narratives and the plus-que-parfait)

Done
- Six sessions built around the médiathèque’s true-stories contest (150 words, deadline 15 May, results 5 June, winners read at the fête de la musique on 21 June): the plus-que-parfait as “the past before the past” (imparfait helper + participle — all parts already owned); hearing the three pasts (a vs avait, est vs était) while Karim rehearses his week-16 wallet story and gets caught exaggerating (exagérer, mentir, avouer); reading Mei’s full 148-word entry «Le piano de minuit» (the cat, now named Mozart, on Kenji’s piano) plus the contest rules; shaping and writing the learner’s own 150-word entry with the five-step story shape (Linh’s model: her week-16 arrival with its backstory); telling it aloud at the story evening with repair skills (pardon, je recommence; describing a missing word with qui/que; stage-fright first aid); weekly review (the stories handed in) and 10-item check. 40 new words, 110 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a real French error — jouait de piano → du piano; couru caught a third time; the retired self-correction device blocked twice more; kitchen-noun vocabulary gap noted as systematic); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters; Mozart the cat).

Tests actually run: `npm run build` (0 errors; QA 156 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 156 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 25 complete (Opinions and preferences — B1 begins)

Done
- Six sessions opening B1, framed in-story as training for the June oral: opinion verbs (penser / trouver / croire que, à mon avis — subjunctive explicitly deferred to week 31) with the class’s Lyon-or-Paris debate; the agreement scale (absolument → pas du tout) and the radio phone-in « Pour ou contre » (Hugo wins the vote against city-centre cars; Sofia calls in for night workers); reading online reviews of the new fictional restaurant Le Petit Hanoï with the fact-vs-opinion reader’s skill; structuring an opinion (d’un côté / de l’autre, par contre, en plus, c’est pourquoi) with Minh’s class-or-solo model and the learner’s five-floor opinion piece; the sweet-vs-savoury breakfast debate (polite floor management: vous avez la parole, laisse-moi finir, chacun ses goûts); weekly review — the group takes Yuki to Le Petit Hanoï, which fixed its service after the day-3 review, and posts an honest facts-then-opinions review — plus the 10-item check. 40 new words, 111 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (avoir tort caught as a week-18 duplicate; a Sofia-has-no-car canon fix; three more y/en self-correction slips — the device is now retired until week 29); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (9 characters).

Tests actually run: `npm run build` (0 errors; QA 150 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 150 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-12-01 — Week 24 complete (A2 integration and the A2 milestone) — A2 DONE

Done
- Six integration sessions with no big new rule, everything working together: managing a conversation (reactions, returning the ball, tense choice) in Mme Dubois’s “conversation is a match” game, where the June exam is announced (a written test and a ten-minute conversation); the long Hanoi phone call (voicemails, phone French, all tenses — Nam is 1 m 80 now); reading correspondence side by side (Thu’s informal email — the cousins will overlap in Hanoi in August — vs the school’s formal letter fixing the written exam for Wednesday 16 June, orals the week of 21 June); writing the full personal letter with the five-question reread method (Linh’s posted letter to her grandmother); the language-café evening (tu/vous and the on peut se tutoyer ? bridge; Omar joins the cast); and the A2 milestone day: four-skill checks plus the 24-item self-check, two per week 13–24 with three listening items, honesty wording as in week 12. 40 new words, 125 exercises. New topic label (conversation).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a timeline fix — the passé composé began in January, not February; a canon guard — an exercise line that married Linh off made anonymous; couramment caught as a week-2 duplicate by the build; untaught words and two more B1-clitic idioms removed); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (8 characters + new row for Omar).

Tests actually run: `npm run build` (0 errors; QA 144 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 144 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 23 complete (Connecting ideas: qui, que, où and linking words)

Done
- Six sessions threaded by a very French week of 2027: Easter Monday (29 March, férié — riddles with chocolate eggs at Karim’s café) introduces qui vs que and connaître; the radio quiz « Qui suis-je ? » (Hugo wins with Saint-Exupéry — two tickets for the cinema where he works) trains qui / qu’il / qu’elle / qu’on by ear; the relative où (place and time) through Sofia’s « Le quartier où j’habite » and Hugo’s « Le cinéma où je travaille »; linking words (parce que / car, donc / alors, pourtant, finalement) through Linh’s poisson d’avril story (Thursday 1 April); describing and recommending on the Vieux-Lyon tour for Yuki (traboules, Saint-Jean — paying off Mei’s week-20 proposal); weekly review (the flat-share debrief, Linh’s email to Chloé) and 10-item check. 40 new words, 117 exercises. New topic labels (relatives, connectors).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a timeline fix — the paper fish dated before 1 April; untaught y inside a model; couru and réunion caught again; self-corrections cleaned; Easter and Saint-Exupéry facts verified); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters).

Tests actually run: `npm run build` (0 errors; QA 138 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 138 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 22 complete (Future plans: the futur simple)

Done
- Six sessions on the futur simple, threaded by Mme Dubois’s “dans dix ans ?” dream round (Monday 22 March) and the Sunday 28 March Tête d’Or picnic: regular formation (infinitive + the endings of avoir, -re drops the e) against the futur proche; the eight irregular stems (serai, aurai, irai, ferai, viendrai, verrai, pourrai, devrai, plus il y aura / il pleuvra / il faudra) through weather forecasts and the picnic plan; reading predictions and official plans (a three-sign horoscope and « Notre ville en 2030 »), then writing a funny horoscope; quand + futur and si + présent → futur with Minh’s model « Ma vie dans dix ans » and the learner’s own; promises out loud (promettre de / que, tenir sa promesse, on verra) in the summer-plans dialogue — Bastien promises the Grenoble phở trip once the June class exam is over — plus parlais / parlerai ear training; weekly review (the picnic-day call, Mme Dubois’s « Nos vies en 2037 » blog post) and 10-item check. 40 new words, 112 exercises. New topic label (future).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (an ungrammatical marked answer — visiter + en France — rewritten; Carmen corrected to Sofia’s sister and her dream aligned across days; untaught words and stem fragments replaced; invented distractors replaced with real forms); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (11 characters).

Tests actually run: `npm run build` (0 errors; QA 132 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 132 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 21 complete (Objects and recipients: object pronouns)

Done
- Six sessions built around Bastien’s surprise 23rd-birthday party (Saturday 20 March, at Karim’s café): direct object pronouns le / la / l’ / les and me / te / nous / vous, position with negation and infinitives, through the flat-share “where are my things?” scene; hearing article vs pronoun (je fais le gâteau / je le fais) and the je l’aime / je les aime liaison in the party-planning dialogue; lui and leur after à-verbs with Linh’s blog text about staying close to Hanoi (and manquer’s reversed logic); the le/la/les-vs-lui/leur choice and pronouns in the passé composé (agreement recognised, not produced), with the group birthday card as model and writing task; the party itself (Tiens, c’est pour toi !, je vous remercie, à ta santé, faire un vœu); weekly review (Bastien’s thank-you call and group message) and 10-item check. 41 new words, 118 exercises. New topic label (object-pronouns). Double pronouns stay out of scope — the dialogues even joke about it.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (three already-taught words, a hint regex that failed its own model, untaught plaire/espérer/gerund removed, boisson finally taught); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (9 characters; Mme Petit gains a daughter in Canada).

Tests actually run: `npm run build` (0 errors; QA 126 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 126 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 20 complete (Health and everyday problems; four-week checkpoint)

Done
- Six sessions on health and obligation: the body and avoir mal à (au / à la / à l’ / aux, article not possessive) with être malade and depuis; the doctor’s appointment (Dr Morel sees Minh’s mild flu) and devoir in full; reading advice (il faut / il ne faut pas) through a five-tips column, a fictional medicine label and nurse Sofia’s message to ill Anna; the modal toolbox (vouloir, pouvoir, devoir, il faut) and the polite excuse message (apology, problem, what you can’t do, solution); the pharmacy (doses, toutes les six heures, warnings, conseiller) and giving a friend advice in three registers; day 6 is the four-week checkpoint for weeks 17–20 (12-item self-check, three per week, three listening items), with Anna’s recovery and Yuki’s arrival threading the story. 43 new words, 117 exercises. New topic labels (body, health, obligation, problems).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (a timeline fix — the class meets Monday and Wednesday, so Tuesday-writing Minh only misses Wednesday; untaught structures removed from models; a scripted edit that briefly corrupted a question, caught by the build; gimmicky options replaced); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (6 characters).

Tests actually run: `npm run build` (0 errors; QA 120 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 120 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 19 complete (Travel and transport)

Done
- Six sessions around Linh’s weekend in Paris at her cousin Thu’s: itineraries (de … à, jusqu’à, en / à + transport, durer, direct vs correspondance) and booking on the app; station announcements (train + where + time + platform; supprimé, changement de voie) with a platform-change departure scene and number/letter listening; reading Thu’s metro directions (line 14 — post-2024 facts: terminus Aéroport d’Orly) and the departures board, with plus the tu-imperative direction toolkit and se trouver; planning the stay (dans / il y a / pour / rester, visiter vs rendre visite à) and a confirmation email; at the counter (je voudrais / je peux / j’ai besoin de, échanger, rembourser, le suivant) with Bastien missing his Grenoble train; weekly review (Linh’s trip told in past tenses) and 10-item check. 41 new words, 117 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md` (five station words already taught in week 12 caught and replaced; a real-world fact fix — Olympiades is no longer line 14’s terminus since the 2024 Orly extension; a hint regex that failed its own model; a model letter greeting Léa though she lives in Lyon); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (new row for cousin Thu).

Tests actually run: `npm run build` (0 errors; QA 114 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 114 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 18 complete (People and comparisons)

Done
- Six sessions on comparing: plus / moins / aussi + adjective + que and meilleur, with the class comparing siblings; the three sounds of plus ([ply] / [plyz] / [plys]) through the Lyon–Marseille café debate and a phone-shop scene, plus de plus / de moins with numbers; reading comparisons (Linh’s “Hanoï et Lyon” blog text, two housing ads compared by Mei’s friend Yuki — a new recurring character arriving 3 March) and plus de / moins de / autant de + noun; superlatives and meilleur vs mieux with Hugo’s “Lyon in three records” model (the Rhône a fleuve, the Saône a rivière) and the writing task “your three records”; opinions (à mon avis, tu as raison, être d’accord, moi aussi / moi non plus) in a sea-vs-mountains debate; weekly review and 10-item check. 42 new words, 112 exercises. New topic labels (comparisons, opinions).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (three already-taught words proposed as new, ambiguous degree items now carry (+)/(−)/(=) cues, the grand/haut item made unambiguous, untaught pronouns removed from models, the plus de pronunciation tip rebuilt around the [plys]/[ply] minimal pair); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (10 characters + new row for Yuki).

Tests actually run: `npm run build` (0 errors; QA 108 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 108 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 17 complete (Daily responsibilities: reflexive verbs)

Done
- Six sessions on reflexive verbs and the daily routine: the present (me / te / se, elision, negation, aller + infinitive) through the class’s mornings; hearing the pronouns (lève / lave minimal pair, questions, on se…) with Kenji’s musician routine and Léa’s Sunday call; reading a (fictional) survey of French mornings, Sofia’s upside-down night-shift day and Moka the cat’s routine; reflexives in the passé composé with être and agreement — explaining week 16’s chunk Qu’est-ce qui s’est passé ? — with Minh’s “difficult Tuesday” model and the writing task “a difficult (or perfect) morning”; reflexive imperatives (Lève-toi !, Dépêchez-vous !, avant de + infinitive) and routine conversations; weekly review and 10-item check. 41 new words, 114 exercises. New topic label (reflexives).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (three “new” words that earlier weeks already taught, untaught verbs in texts, à quatre pieds → à quatre pattes, a logic slip — trompée de jour vs d’heure); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (11 characters).

Tests actually run: `npm run build` (0 errors; QA 102 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 102 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 16 complete (Narrating events: passé composé vs imparfait; four-week checkpoint)

Done
- Six sessions on telling a story in the past: the core contrast (imparfait = the scene, passé composé = the events; quand and pendant que) with the class telling their weekends; la Chandeleur crêpe evening (2 February) and hearing the tense (auxiliary, était / a été, signal words), plus Karim’s wallet anecdote; reading a lost-cat story (Mei’s workshop text) and a fait divers (a dog alone on metro line D) with the fait-divers structure; states vs changes (j’avais peur / j’ai eu peur) and the writing task “une journée inoubliable” with Linh’s first-day-in-Lyon model; telling an anecdote aloud and reacting (Devine quoi !, C’est pas vrai !, Et alors ?, Qu’est-ce qui s’est passé ? as a chunk before reflexives); day 6 is the four-week checkpoint for weeks 13–16 (12-item self-check, three per week, two listening items). 43 new words, 121 exercises. New topic labels (pc-imparfait, narration, anecdotes).
- AI review pass with corrections in `docs/REVIEW_LOG.md` (ambiguous tense items disambiguated, a story error — Carmen already lives in Madrid, invented participle distractors, bonne nuit → bonne soirée); each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated (12 characters).

Tests actually run: `npm run build` (0 errors; QA 96 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 96 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 15 complete (Habits and childhood: the imparfait)

Done
- Six sessions: imparfait formation and past habits (the class talks about their childhoods); hearing je parle / je parlais / j’ai parlé (a baker’s school memories, Bastien’s grandmother); describing the past with c’était, il y avait, il faisait, ça sentait (Karim in Marseille, Linh in Hanoi); spelling (mangeais, commençais), seasons, then and now, writing “Mon enfance”; ne… plus, toujours / encore and childhood dreams (speaking); weekly review and check. 40 new words, 113 exercises. New topic labels (imparfait, childhood, then-now).
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 90 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 90 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 14 complete (Movement and personal events: passé composé with être)

Done
- Six sessions: the passé composé with être for verbs of movement and agreement with the subject (Linh’s day in Grenoble); hearing être vs avoir and the liaisons (Sofia’s delayed flight, Karim’s twin sisters); biographies with naître, mourir, devenir (the Lumière brothers, Saint-Exupéry, Mme Dubois); avoir and être in one story, agreement with nous / on, la veille / le lendemain, writing about a visit; asking and answering about trips (speaking); weekly review and check. 40 new words, 112 exercises. New topic labels (passe-compose-etre, movement, biography, travel, trip-questions). New helper `scripts/authoring/fixwords.py` (reading word counts).
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 84 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 84 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 13 complete (Past experiences: passé composé with avoir)

Done
- Six sessions: the passé composé with avoir for -er verbs, with hier, dernier, il y a (ago), pendant; hearing present vs past ([ʒə] / [ʒe], liaison in nous avons / ils ont) through a football result, a late tram and a voicemail; irregular participles (fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu, plu) with a blog, restaurant reviews and a news item; -ir / -re participles, adverb position and d’abord / ensuite / enfin with an email about the weekend; experiences with déjà, ne… jamais, pas encore and dire → dit (speaking); weekly review and check. 41 new words, 113 exercises. New topic labels (passe-compose, past-time, participles, experiences, sequencing, media).
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.
- Fix: the Week 12 update of `docs/CHARACTERS.md` had put new facts for Linh, Léa, Sofia, Mme Dubois and Mei inside the name cell (my script matched “ | W” in “| Woman”). Rows repaired; new helper `scripts/authoring/charfacts.py` appends facts to the right cell.

Tests actually run: `npm run build` (0 errors; QA 78 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 78 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Public site on GitHub Pages (set-up)

Done
- New workflow `.github/workflows/pages.yml`: on every push to `main` or `claude/stoic-sagan-ffbqb6` that changes `dist/` (or on demand), it checks the build is complete and force-pushes `dist/` (with `.nojekyll`) to the `gh-pages` branch. The `gh-pages` branch was created now from the Week 12 build.
- GitHub switched Pages on automatically when `gh-pages` was first pushed; no owner action was needed. The deployment record reports success at https://lanadoan31.github.io/lingua-academy/ (this container cannot open github.io itself, so the page was not loaded from here).
- Tooling fix found while preparing Week 13: `meta()` in `content/fr/source/_lib.js` always produced `fr-a1-…` day IDs; it now follows the roadmap stage (`fr-a2-w13-d01` from Week 13; Weeks 1–12 unchanged). `scripts/qa-content.js` parsed the week and day from the ID assuming `fr-a1-`; now parses any stage.
- README and CLAUDE.md explain the publishing path; TASKS has the open item.

Tests actually run: GitHub Actions “Publish site” and “pages build and deployment” both succeeded; after the ID fix, `node scripts/build-content.js` and `npm run qa` (72 days, 0 errors, 0 warnings) and `npm test` (22 passed).

## 2026-11-30 — Week 12 complete (A1 integration and milestone)

Done
- Six sessions bringing A1 together: the key irregular verbs in the present and depuis + present, with a library registration form; listening to station announcements and phone messages, plus a review of the A1 sound contrasts; reading everyday documents (an email about the galette des rois, small ads, a library programme) and writing a small ad; the noun group (articles, agreement, possessives, demonstratives, beau / bel / belle) with a postcard writing task; speaking in three task types (interview, questions from cue words, buying a train ticket); day 6 is the A1 milestone: grammar summary of weeks 1–12, listening, reading, writing and speaking checks, and a 24-item self-check (two per week), clearly labelled as practice, not a scored test, certificate or DELF result. 43 new words, 130 exercises. New topic labels (present-tense, depuis, announcements, sounds, documents, traditions, a1-review).
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 72 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 72 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 11 complete (Plans and simple instructions)

Done
- Six sessions on plans and instructions: the near future (aller + infinitive) with time expressions; faire, the weather and the nasal vowels; the imperative with signs and a concert flyer; venir, chez and invitations with the writing task “answer an invitation”; making arrangements (place, time, changes, being late); weekly review and check. faire and venir are conjugated for the first time. 112 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 66 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 66 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 10 complete (Shopping and preferences)

Done
- Six sessions on shopping: clothes and the demonstratives ce / cet / cette / ces; colours and their agreement with the sounds [ø] / [œ]; préférer, coûter and a reading on the French sales and an online price list; vouloir, pouvoir and the polite je voudrais with the writing task “a shopping plan”; speaking in a clothes shop (sizes, trying on, paying); weekly review and check. Build check added: vocabulary conj lines must be bilingual. 111 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 60 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 60 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 9 complete (Places and directions)

Done
- Six sessions on places and directions: aller and à + article (au, à la, à l’, aux) with places in town; directions (tout droit, à gauche, à droite, tourner, traverser), ordinal numbers and the French r; prepositions of place with de + article (du, des) and a reading on Lyon; il y a vs c’est with a model text and the writing task “Mon quartier”; asking the way and transport (en bus, à pied); weekly review and check. Story: Mei moves into the Croix-Rousse flat-share. 116 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 54 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 54 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 8 complete (food and restaurants, four-week checkpoint)

Done
- Authored Week 8: partitive articles du / de la / de l’ / des and boire; at the market and bakery (nasal-vowel rule, prices with cents); quantities with de, with a reading day (crêpe recipe, supermarket flyer); choosing le / un / du / de and acheter, with a written text about meals; ordering at a restaurant with prendre; day 6 is the four-week checkpoint for weeks 5–8 (12-item self-check, three per week). The negation writing hint now also accepts “il n’y a pas de…” (fixed in W7 D1, W7 D6, W8 D6). 124 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 48 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 48 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 7 complete (questions and negation)

Done
- Authored Week 7: ne… pas and pas de (except after être); yes/no questions with est-ce que, answering si, and recognising spoken negation without ne; question words with a reading day (teacher interview, language-café FAQ); three registers of question (intonation, est-ce que, inversion with vous) and a written formal enquiry; short negative answers and polite refusals in speaking; review and weekly check. 120 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 42 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 42 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 6 complete (numbers, time and schedules)

Done
- Authored Week 6: numbers 70–100 and the days of the week (phone numbers); telling the time and the 24-hour clock (Lyon–Hanoi call, cinema times); months, dates and years with a reading day (médiathèque programme, birthday invitation); numbers to 1000 and a written daily routine; frequency adverbs and making appointments (speaking); review and weekly check. QA gained a rule that catches writing hints using `\\b` next to accented letters (it never matches in JavaScript); this fixed real hint bugs in W1 D1, W5 D2, W5 D4 and W6. Authoring guide: hint boundaries, months as `noun (month)`, real-word distractors, French time notation. 122 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 36 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 36 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Week 5 complete (family and people)

Done
- Authored Week 5: family words and mon / ton / son; hearing adjective agreement; personality adjectives (-eux / -euse, -if / -ive) and position, with a reading day; notre / votre / leur and a written portrait; describing appearance (avoir les yeux / les cheveux, marron invariable) in speaking; review and weekly check. New: `scripts/setup-cloud.sh` for fresh cloud containers. App fix: vocabulary notebook and flashcards no longer show “l’ âge” with a space. QA vowel check now includes œ. 125 exercises.
- AI review pass with corrections in `docs/REVIEW_LOG.md`; each day stamped `published-ai-reviewed`. `docs/CHARACTERS.md` updated.

Tests actually run: `npm run build` (0 errors; QA 30 days, 0 errors, 0 warnings), `npm test` (22 passed), `npm run test:e2e` (flow.py on both builds, week.py all 30 days with 0 wrong grades and 0 page errors, loading.py, data.py) — all passed.

## 2026-11-30 — Progress export and import

Done
- Preferences → Your data: “Download my progress” saves `lingua-academy-progress-YYYY-MM-DD.json` (all saved data including writing, settings and problem reports; an unfinished lesson is left out). “Restore from file” checks the file first (`engine.readProgressFile`: format, schema version, field types; refuses files from a newer version), shows what it contains (completed sessions, words, open mistakes, date) and replaces progress only after “Replace my progress”. Nothing is uploaded.
- The same restore is offered on the first screen (bilingual), so a learner on a new device or a fresh local copy can restore without going through onboarding.
- After a restore the app loads the lesson weeks the restored progress needs.
- The “Your data” text no longer promises account sync (accounts need the owner’s approval); it now mentions restoring from a file. README explains how to move from the published page to a local copy (needs the page republished with this build).
- The browser’s file-picker button is styled like the app’s buttons. New interface strings in English and Vietnamese.
- No change to the saved-state shape (schema 1).

Tests actually run
- `npm run build`: 0 errors; QA 24 days, 0 errors, 0 warnings.
- `npm test`: 22 passed (3 new: round trip; rejection of foreign, damaged, newer and empty files; raw saved state accepted).
- `npm run test:e2e`: flow.py on both builds, week.py (24 days, 0 wrong grades, 0 page errors), loading.py, and new data.py (download; restore in a fresh browser from the first screen at phone size; damaged and newer files refused with nothing changed; cancel; restore over changed settings from Preferences) — all passed.
- Screenshots of the first screen (390 px) and the Your data card checked by eye.

## 2026-11-30 — Per-week content loading

Done
- The content bundle now holds only the roadmap and an outline of each authored day (titles, activities, minutes, review status). Full lessons are generated as one file per week (`src/content-weeks/week-NN.js`, copied to `dist/content/`).
- `src/app.js` registers weeks as they arrive and loads them with plain `<script>` tags, so it works from `file://`. At startup it loads only the weeks the saved state needs (current position, flashcards, mistakes, an unfinished lesson); `startPlayer` loads any other week before starting, with a “Loading the lesson…” notice and an error notice if a file is missing. Views, planner and engine work unchanged from the outlines.
- `npm run build` now writes `dist/index.html` (244 KB) + 4 week files (493 KB) and the single-file option `dist/lingua-academy-single.html` (737 KB).
- New strings `load.*` in English and Vietnamese. No change to saved state (schema 1), IDs or the UI design.
- Tests: new `tests/content-split.test.js` (outline and week files agree; step IDs start with their week; every word maps to its week) and `tests/e2e/loading.py`; `flow.py` and `week.py` can target either build (`LA_HTML`) and wait for the player when a lesson loads asynchronously.
- Docs: README, CLAUDE.md, ARCHITECTURE.md describe both builds and the loading rules.

Tests actually run
- `npm run build`: 0 errors; QA 24 days, 0 errors, 0 warnings.
- `npm test`: 19 passed.
- `npm run test:e2e`: flow.py passed on the split build and the single-file build at both viewports; week.py completed all 24 days with 0 wrong grades and 0 page errors; loading.py passed (after onboarding only Week 1 is loaded; opening a Week 3 day loads Week 3 alone; after a reload exactly Weeks 1 and 3 load because of a saved Week 3 mistake; a deleted week file shows the error notice and no page error; the single-file build requests no files).

## 2026-11-30 — Week 4 complete (four-week checkpoint)

Setup on the new machine (cloud container)
- Hunspell and the fr, en_GB, en_US and vi_VN dictionaries were missing, so spelling checks had been skipped; installed with `apt-get update && apt-get install -y hunspell hunspell-fr hunspell-en-gb hunspell-en-us hunspell-vi`. With spelling active, Weeks 1–3 still give 0 errors and 0 warnings.
- The browser tests need the Python Playwright package (`pip install playwright`). Here they ran against the pre-installed Chromium with `CHROMIUM_PATH=/opt/pw-browsers/chromium npm run test:e2e`.

Done
- Authored Week 4 (everyday activities): regular -er verbs and silent endings; hearing singular/plural through liaison (music, sport, cinema); likes and dislikes with aimer / adorer / détester + le / la / les or + infinitive, reading a tandem profile and a flat-share message; sentence structure, adverb and time-expression placement, writing “my week”; speaking about free time and suggestions with on; day 6 is the four-week checkpoint (grammar summary of weeks 1–4, listening, reading, writing and speaking checks, 12-item self-check with three items per week). 125 exercises, 43 new words, 6 grammar topics.
- AI review pass, corrections in `docs/REVIEW_LOG.md` (Vietnamese register in one dialogue, two over-absolute rules, Bastien continuity, a non-word distractor, word counts). Each day stamped `published-ai-reviewed`; creation date set to 2026-11-30.
- New topic labels (er-verbs, activities, places, hobbies, likes, word-order). Vocabulary ID `v-travailler-verbe` because `v-travailler` was already the W2 expression “je travaille…”.
- `docs/CHARACTERS.md` updated (routines and likes for Linh, Bastien, Chloé, Sofia and her flatmates; Minh met Mei).

Tests actually run
- `npm run build`: 0 errors; QA 24 days, 0 errors, 0 warnings.
- `npm test`: 15 passed.
- `npm run test:e2e`: flow.py passed at both viewports; week.py completed all 24 days, 0 wrongly graded keyed answers, 0 page errors.

Next
- Per-week content loading (bundle 695 KB at 24 sessions, about 20 KB per session this week), then progress export/import, then Week 5.

## 2026-11-29 — Migration package for Claude Code

Done
- Separated content from code: lesson sources moved from `scripts/authoring/` to `content/fr/source/`, spell-check allow list to `content/fr/qa-allow.txt`. `scripts/` now holds only tooling.
- New `scripts/export-content-docs.js` (part of `npm run content`): readable lessons with answer keys in `docs/content/week-NN.md`, plus `VOCABULARY_INDEX.md` and `GRAMMAR_INDEX.md`.
- Browser tests made portable (no sandbox paths; `CHROMIUM_PATH` optional). `npm run test:e2e` runs both browser tests; `npm run serve` added.
- New or rewritten docs: `README.md`, `CLAUDE.md`, `TASKS.md`, this file (moved from docs/), `docs/BUSINESS_RULES.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_AUTHORING.md`, `docs/PRODUCT_REQUIREMENTS.md` (reconstructed; original spec not available).
- No change to app behaviour, UI or lesson content.

Tests actually run: all of the above, after the restructure.

## 2026-11-29 — Week 3 complete (batch 3)

Done
- Authored Week 3 (objects and surroundings): gender and articles; plurals by ear; the home, c’est / ce sont and gender clues; irregular plurals and a written description; flea-market speaking; review and check. 114 exercises.
- AI review corrections in docs/REVIEW_LOG.md; character list updated.

Tests actually run
- QA: 18 days, 0 errors, 0 warnings. tests/e2e/week.py: 18 days, 0 wrongly graded answers, no errors. tests/e2e/flow.py passed.

Next
- Week 4 (-er verbs, checkpoint week). Bundle 574 KB; per-week loading still needed before about week 20.

## 2026-11-29 — Week 2 complete (batch 2)

Done
- Authored Week 2 (personal identity): avoir, numbers 0–20 and age; nationalities and countries (en / au / aux); jobs with feminine forms and il est vs c’est un; numbers 20–69, forms and a written profile; getting-to-know-you questions with quel; review and 10-question check. 134 exercises.
- AI expert review pass with corrections in docs/REVIEW_LOG.md. New docs/CHARACTERS.md tracks recurring characters; two continuity clashes fixed.
- Roadmap now shows each authored lesson’s real title (the build copies package titles into the bundled outline).
- New label: “proper noun” part of speech (country names have no plural).

Tests actually run
- QA: 12 days, 0 errors, 0 warnings.
- tests/e2e/week.py: all 12 days played with their answer keys; 0 wrongly graded answers, no page errors, no untranslated labels.
- tests/e2e/flow.py: passed at both viewport sizes.

Next
- Batch 3: Week 3 (gender, definite and indefinite articles, singular and plural), then Week 4 (-er verbs) and the Week 4 checkpoint.
- Bundle is 477 KB for 12 sessions; plan per-week content loading before about week 20.

## 2026-11-29 — Week 1 complete (batch 1 of the content plan)

Done
- Authored Week 1 Days 2–6 (alphabet and spelling; first dialogues; être and a written introduction; meeting people; week review and self-check). Week 1 is now 6/6 sessions, 163 graded exercises in total, all EN + VI.
- New automated QA (`scripts/qa-content.js`, run by `npm run build`): Hunspell spelling in French, British English and Vietnamese; French typography; every accepted answer graded correct by the app’s grader; dictation consistency; noun article ↔ gender; model answers pass their own hints; topic/part-of-speech labels exist; answer positions balanced. Report: docs/QA_REPORT.md.
- AI expert review pass on all six days, corrections logged in docs/REVIEW_LOG.md. New status `published-ai-reviewed`; teacher review stays a separate field (`provenance.humanReview`) and is still 0.
- Build loads every `scripts/authoring/wNNdNN.js` (now `content/fr/source/`) automatically; topic and part-of-speech labels live in `content/fr/source/_labels.js`; shared helpers in `content/fr/source/_lib.js`.
- Fixed an app bug: the matching exercise’s shuffle repeated one item when an exercise had 5 or 10 pairs, making it impossible to finish.

Tests actually run
- Engine unit tests: 15 passed.
- `tests/e2e/week.py` (new): plays all 6 days in Chromium at 390×844 using each lesson’s answer key; 0 keyed answers graded wrong, all days complete, no page errors, no untranslated labels in EN or VI.
- `tests/e2e/flow.py`: passed at 1280×860 and 390×844 (one assertion updated now that Day 2 exists).

Known limitations
- Bundle size grows about 50 KB per session; the full year would approach the 16 MB page limit. Before Week 20 or so, split content into per-week files loaded on demand.
- No human teacher review yet.

Next
- Batch 2: Week 2 (personal identity: subject pronouns, être, avoir, nationality, age, professions), then Weeks 3–4 and the Week 4 checkpoint.

## 2026-11-29 — MVP Alpha prototype (claude.ai session)
Built a working local-first prototype and the content pipeline.

Done
- 52-week curriculum manifest (content/fr/curriculum.json) and docs/FRENCH_CURRICULUM.md.
- Week 1 Day 1 complete: 17 words, 7 activities, 34 graded exercises, explicit grammar (tu/vous, s’appeler, être), pronunciation, two listening dialogues with dictation, annotated reading, writing and speaking tasks, consolidation. EN + VI throughout. Fits 45 and 60 minutes.
- Learning engine (src/engine.js): French answer normalisation, FSRS-4.5 scheduling, deterministic daily planner with deferral, plan merging, competency evidence, DELF readiness states.
- App: onboarding (8 steps), Today dashboard, Daily Study, My Journey (52 weeks, availability per day), Grammar library with search, Vocabulary notebook and reviews, Pronunciation/Reading/Listening/Writing/Speaking modules, Mistake Notebook with targeted review, Progress (separate evidence layers, 4-week calendar), DELF page (structure, readiness ladder, external assessment records), Preferences (languages, theme, voice, schedule, time zone, exam date, reset). Light/dark mode. English/Vietnamese interface and explanations. Resume after reload. Problem reporting.
- Content validation (scripts/build-content.js) and i18n coverage check.

Tests actually run
- Engine unit tests: 15 passed, 0 failed (node --test).
- End-to-end (Playwright, Chromium): onboarding → full Day 1 session → reload and resume → completion → mistakes, journey, language switch, all module pages. Passed at 1280×860 and 390×844, no console errors.
- Not run: automated accessibility audit (axe), real-device audio/microphone, offline, push.

Known limitations
- Single-device storage only (localStorage). No accounts, sync, offline service worker or push reminders.
- Audio depends on a French voice installed on the device. Recordings are not stored after leaving the page.
- Placement, weekly and milestone assessments not built. Reading texts have word notes but no full-text translation.
- All content is AI-authored and awaits review by a qualified French teacher. DELF figures not re-verified.

Next
1. Port to the target stack (see CLAUDE.md), keeping engine tests green; add ts-fsrs, Dexie, service worker, manifest.
2. Author Week 1 Days 2–6 and the Week 1 assessment, then Weeks 2–4 and the 4-week checkpoint.
3. Optional Supabase auth/sync with RLS and two-account isolation tests; Web Push reminders.
