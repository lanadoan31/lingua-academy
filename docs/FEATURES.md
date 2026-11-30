# Features: completed, partial, planned

State as of 2026-11-29 (MVP Alpha, Weeks 1–3 content). “Partial” means it works but something specified is missing. Planned work is detailed in `TASKS.md`.

## Completed

| Area | What works | Code |
|---|---|---|
| Onboarding | 8 steps: interface language, explanation language, starting level (or “not sure”), goals, target level, session length and study days, time and time zone, optional exam date; honest roadmap summary with study hours and content availability. | `views.onboardingView`, `actions` `onb*` |
| Today (dashboard) | Date in French, today’s plan, resume card for an unfinished lesson, words due, total and today’s study time, 7-day bar chart, sessions completed, DELF readiness step, topics to revise, exam countdown. | `views.viewToday` |
| Daily Study | Plan within the time budget, deferred items with “do it anyway”, rebuild plan. | `views.viewStudy`, `engine.buildPlan` |
| My Journey | All 52 weeks by stage, week and day status (not started, in progress, completed, needs revision, not yet available), real lesson titles, open/revisit any authored day. | `views.viewJourney` |
| Lesson player | Step types: info blocks (tables, conjugations, patterns, examples, common mistakes, tips, comparisons, reveal), flashcards with FSRS rating, multiple choice, typed answer with accent keyboard, word order, matching, dialogue with hideable transcript and translation, annotated reading with save-to-notebook, listen-and-repeat with recording, writing with key-word hints, model and checklist, speaking with recording and self-rating, day summary. Progress bar, back, skip (optional steps), save and exit, resume after reload, problem report. | `src/player.js` |
| Grammar | Lessons available now, searchable roadmap of grammar topics by level. | `views.viewGrammar` |
| Vocabulary | Counts by state, FSRS review of due words, practise difficult words, searchable notebook with next review dates. | `views.viewVocabulary` |
| Pronunciation, Reading, Listening, Writing, Speaking | Activity lists by skill, history (reading, writing, speaking), audio and recording status, planned-topic tables marked available/partial/not yet available. | `views.viewModule` |
| Mistake Notebook | Every wrong answer with the learner’s answer, correct answer and explanation; targeted retry of up to 8; resolved tracking. | `views.viewMistakes` |
| Progress | Study time, days studied, sessions; 28-day calendar; evidence layers (completed, self-assessed, independent, official); per-skill accuracy with provisional/developing/secure status. | `views.viewProgress` |
| DELF B2 | Exam structure and pass rules (marked unverified), 7-step readiness ladder, internal targets, official links, entry of outside scores. | `views.viewDelf` |
| Preferences | Interface and explanation language, theme (system/light/dark), French voice, text size, starting and target level, session length, study days, time, time zone, exam date, data (download my progress as a JSON file, restore from file with a check and confirmation) and reset, about. Restoring is also offered on the first screen, before onboarding. | `views.viewPreferences`, `engine.exportState` / `readProgressFile` |
| Audio | Web Speech API with automatic French voice selection, normal and slow playback; clear messages when no French voice exists. | `app.js` audio section |
| Recording | MediaRecorder recording and playback in the browser; nothing uploaded; permission errors explained. | `app.js` recording section |
| Languages | Full English and Vietnamese interface (481 strings) and bilingual lesson content. | `src/i18n.js`, content |
| Persistence | Everything saved in `localStorage`; warning when storage is blocked. | `app.js` |
| Engine | Grading normaliser, FSRS-4.5, planner with deferral, replan merge, curriculum position, competency evidence, DELF readiness, time-zone-safe dates. 15 unit tests. | `src/engine.js`, `tests/engine.test.js` |
| Content loading | `dist/index.html` loads each week’s lessons on demand from `dist/content/` (works from disk); `dist/lingua-academy-single.html` is the self-contained version. | `app.ensureWeeks`, `scripts/build-app.js` |
| Content pipeline | Roadmap generation, validation, JSON packages, automated QA with spell-checking, readable lesson exports, coverage report, review log. | `scripts/` |
| Content | Weeks 1–3: 18 sessions, 411 graded exercises, 155 words, 18 grammar topics, all AI-reviewed. | `content/fr/` |

## Partial

| Area | Missing |
|---|---|
| Assessments | Weekly checks exist as day-6 lesson exercises; no scored checkpoint/milestone tests, no Assessment Center; the Today “Next assessment” card is a placeholder. |
| Placement | “Not sure” starts at week 1; no placement test. |
| Reminders | Only an explanation and the learner’s chosen study time; no notifications or calendar export. |
| Problem reports | Saved on the device; included in the progress file (Preferences → Download my progress), but there is no way to send them to the owner. |
| Progression thresholds | Coverage (90%) and minimum skill (75%) are defined but unused until scored assessments exist. |
| Accessibility | Built with focus styles, labels, reduced motion, contrast in both themes; no formal WCAG audit yet. |
| DELF facts | Summarised and flagged as unverified; not yet checked against the official site with a date. |
| Content | 18 of 312 sessions. |

## Planned (not started)

Placement test; scored assessments and Assessment Center; extension weeks; DELF mock exams; daily Reading Library article (B1–B2); offline/PWA; reminders via calendar file; accessibility audit; real-device audio tests; human teacher review workflow; optional port to the target stack and optional accounts (owner approval). See `TASKS.md`.
