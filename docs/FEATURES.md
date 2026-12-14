# Features: completed, partial, planned

State as of 2026-11-29 (MVP Alpha, Weeks 1–3 content). “Partial” means it works but something specified is missing. Planned work is detailed in `TASKS.md`.

## Completed

| Area | What works | Code |
|---|---|---|
| Onboarding | 8 steps: language (one setting for the whole app), name, starting level (or “not sure”), goals, target level, session length and study days, time and time zone, optional exam date; honest roadmap summary with study hours and content availability. | `views.onboardingView`, `actions` `onb*` |
| Today (dashboard) | Date in French, today’s plan, resume card for an unfinished lesson, words due, total and today’s study time, weekly goal ring with the week’s study days, « Today’s three steps », one-time celebration banner, sessions completed, DELF readiness step, topics to revise, exam countdown. | `views.viewToday` |
| Le Carnet de France (2026-12-04) | « My stamps » with the owner's vintage artwork: Eiffel Tower emblem, 10 core motifs for the 28 achievements (level ribbons A1–DELF), two tabs (Achievements / Culture collection) with separate counts; 16 cultural stamps earned by completing the lessons about them, each with a French note, translation and words (AI-written, labelled); 9 designs kept as drafts until a lesson exists. | `src/stamp-art.js`, `app.stampFrame`, `engine.earnedCulture`, `content/fr/source/_stamps.js`, `views.viewCarnet` |
| Motivation (2026-12-04) | Weekly study goal (Preferences, 1–7 days), three daily steps from the plan, « Mon carnet de tampons » (28 stamps for work done, `#carnet`), new stamps on the session-finished screen, one-time banners (goal reached, all three steps, course week complete), month study calendar on Progress. No points, currency, streak or leaderboard; nothing can be lost. | `engine` `studyDays`, `weekStatus`, `dailyQuests`, `earnedStamps`; `app.checkRewards`; `views.viewCarnet`, `goalCard`, `questsCard` |
| Path to B2 (2026-12-14) | « Your path to B2 »: a Today card (stage strip A1 · A2 · B1 · B2, the current stage's sessions bar, what is left to complete it: sessions, new words, grammar topics, the milestone test; estimated dates for the stage and for the end of the course) and a Progress section (one card per stage: sessions, grammar topics, words met / remembered, milestone test, estimated end; one « what if » line; honesty note). Estimates use the last 4 weeks of finished sessions, or the planned study days until there are 2 weeks of history; the basis is always shown. Owner's choices: Today + Progress, real pace with plan fallback, words met and remembered, one what-if line. | `engine.levelPath`, `app.levelPathNow`, `views.pathCard` / `pathSection`; tests: engine.test.js, `tests/e2e/path.py` |
| Daily Study | Plan within the time budget, deferred items with “do it anyway”, rebuild plan. | `views.viewStudy`, `engine.buildPlan` |
| My Journey | All 52 weeks by stage, week and day status (not started, in progress, completed, needs revision, not yet available), real lesson titles, open/revisit any authored day. | `views.viewJourney` |
| Lesson player | Step types: info blocks (tables, conjugations, patterns, examples, common mistakes, tips, comparisons, reveal), flashcards with FSRS rating, multiple choice, typed answer with accent keyboard, word order, matching, dialogue with hideable transcript and translation, annotated reading with save-to-notebook, listen-and-repeat with recording, writing with key-word hints, model and checklist, speaking with recording and self-rating, day summary. Progress bar, back, skip (optional steps), save and exit, resume after reload, problem report. | `src/player.js` |
| Grammar | Lessons available now, searchable roadmap of grammar topics by level. | `views.viewGrammar` |
| Vocabulary | Counts by state, FSRS review of due words, practise difficult words, searchable notebook with next review dates. | `views.viewVocabulary` |
| Pronunciation, Reading, Listening, Writing, Speaking | Activity lists by skill, history (reading, writing, speaking), audio and recording status, coverage tables (« What the course covers »). | `views.viewModule` |
| Mistake Notebook | Every wrong answer with the learner’s answer, correct answer and explanation; targeted retry of up to 8; resolved tracking. | `views.viewMistakes` |
| Progress | Study time, days studied, sessions; 28-day calendar; evidence layers (completed, self-assessed, independent, official); per-skill accuracy with provisional/developing/secure status. | `views.viewProgress` |
| DELF B2 | Exam structure and pass rules (marked unverified), 7-step readiness ladder, internal targets, official links, entry of outside scores. | `views.viewDelf` |
| Preferences | Language (one setting: menus, lessons, explanations, meanings), theme (system/light/dark), French voice, text size, starting and target level, session length, study days, time, time zone, exam date, data (download my progress as a JSON file, restore from file with a check and confirmation) and reset, about. Restoring is also offered on the first screen, before onboarding. | `views.viewPreferences`, `engine.exportState` / `readProgressFile` |
| Audio | Web Speech API with automatic French voice selection, normal and slow playback; clear messages when no French voice exists. | `app.js` audio section |
| Recording | MediaRecorder recording and playback in the browser; nothing uploaded; permission errors explained. | `app.js` recording section |
| Languages | Full English and Vietnamese interface (481 strings) and bilingual lesson content. | `src/i18n.js`, content |
| Persistence | Everything saved in `localStorage`; warning when storage is blocked. | `app.js` |
| Engine | Grading normaliser, FSRS-4.5, planner with deferral, replan merge, curriculum position, competency evidence, DELF readiness, time-zone-safe dates. 15 unit tests. | `src/engine.js`, `tests/engine.test.js` |
| Content loading | `dist/index.html` loads each week’s lessons on demand from `dist/content/` (works from disk); `dist/lingua-academy-single.html` is the self-contained version. | `app.ensureWeeks`, `scripts/build-app.js` |
| Content pipeline | Roadmap generation, validation, JSON packages, automated QA with spell-checking, readable lesson exports, coverage report, review log. | `scripts/` |
| Content | All 52 weeks: 312 sessions (Pre-A1 to DELF B2), AI-reviewed, not teacher-reviewed; « Coin culture » steps in Weeks 1–34. | `content/fr/` |
| Scored assessments | Day 6 of weeks 4, 8 … 48 as scored tests (first answers to auto-graded items, per-skill scores, course targets), Assessments page, results history, Today and Progress cards. | `engine.scoreAssessment`, `views.viewAssess` |
| Review (extension) weeks | Built from a test that missed its target: up to six sessions on weak topics/skills, listed in the Journey; optional, outside the roadmap. | `engine.buildExtension`, `app.makeExtension` |
| DELF practice mocks | Two mocks from Weeks 51–52 tasks: listening/reading scored /25, writing/speaking self-scored on the FEI criteria, FEI rule and course target, history, readiness ladder. | `engine.mockTotals`, `views.viewDelf` |
| Placement test | 8 grammar items per level, stops at the first level under 6/8, suggests the start week. | `engine.placementResult`, `content/fr/source/_placement.js` |
| Offline / install | Manifest, icons, service worker precaching the whole course (split build over http(s) only). | `src/pwa/`, `scripts/build-app.js` |
| Calendar reminders | `.ics` file of the study schedule (and exam date) from Preferences. | `engine.icsCalendar` |
| Reading Library | Text of the day and all reading texts by level. | `views.readingLibrary` |
| Saving on the device | No account: progress saved automatically in the browser; the browser is asked to keep the data; Preferences shows the storage status and last copy; Today suggests a copy file after 6 sessions or a week; iPhone Home Screen tip; optional name greeting. See `docs/PRIVACY.md`. | `app.askPersist`, `engine.backupDue` |
| Visual design | « Carnet de Paris V3.1 »: warm paper, navy, poster red, saffron, brass; notebook artwork; Noto Serif + Be Vietnam Pro self-hosted (Vietnamese-safe); light and dark. | `src/styles.css`, `src/fonts/` |
| Accessibility | axe-core WCAG 2.2 AA + best practice and a keyboard pass in the test suite, 0 violations; see `docs/ACCESSIBILITY.md`. | `tests/e2e/a11y.py` |

## Partial

| Area | Missing |
|---|---|
| Problem reports | Saved on the device and in the progress file; no way to send them to the owner (needs an e-mail address or a server — owner decision). |
| Reminders | Calendar file only; notifications sent by the app would need a server (owner decision). |
| Placement | Grammar only; a listening section would make it fairer (content work). |
| DELF mocks | Built from course tasks the learner may have seen; an unseen paper would be fairer (content work). |
| Accessibility | No screen-reader pass with real assistive technology and no zoom checks yet (needs a person). |
| Review | AI-reviewed only; no qualified teacher review yet. |

## Planned (needs the owner or a person)

Teacher review; real-device tests of speech and recording; screen-reader tests; decision on replanning after a finished day; sending problem reports; push reminders, accounts and sync; port to the target stack; the original specification. See `TASKS.md`.
