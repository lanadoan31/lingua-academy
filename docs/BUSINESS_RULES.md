# Business rules

Every rule the product follows, where it is enforced, and how it is tested. Sources: the original specification (as summarised in `docs/PRODUCT_REQUIREMENTS.md`), the project owner’s instructions during development, and the code itself. Numeric values are internal course targets, not official CEFR or DELF requirements.

## 1. Honesty and evidence

| Rule | Where | Test |
|---|---|---|
| Unauthored sessions are shown as “Not yet available” and can’t be started; the planner shows the learner’s place and offers review instead. | `engine.currentPosition`, `engine.buildPlan` (task kind `unavailable`), `views.dayStatus` | engine test “curriculum position … never skips unavailable content”; e2e flow |
| Progress is shown in separate layers: completed activities, self-assessed (writing, speaking), independently checked (external scores), official results (none). They are never merged into one score. | `views.viewProgress` | — |
| Pronunciation, writing and speaking are never scored automatically. Writing gets a key-word check that says it does not correct grammar; speaking and pronunciation are self-rated against a model. | `player.writeView`, `player.speakView`, `player.repeatView` | — |
| A skill’s status stays “provisional” until it has ≥ 20 answers over ≥ 3 different days; then “secure” at ≥ 80% accuracy, otherwise “developing”. | `engine.THRESHOLDS`, `engine.competencySummary` | engine test “competency evidence is provisional…” |
| A word is “well known” only after ≥ 3 successful reviews with stability ≥ 21 days and ≤ 2 lapses — never after one correct answer. | `engine.cardState` | engine test “vocabulary is not mastered after one correct answer” |
| DELF readiness is an internal estimate on a 7-step ladder and never claims readiness without recent independently checked writing and speaking. | `engine.delfReadiness`, `views.viewDelf` | engine test “DELF readiness never claims readiness…” |
| All lessons carry a review status. AI-written content is labelled in the lesson player. Teacher review is recorded only by a real reviewer. | `provenance` and `reviewStatus` in each package; `player.disclaimer` | `scripts/build-content.js` coverage report |
| Lesson content shown in the app is marked as AI-authored and not yet teacher-reviewed. | `i18n` `player.disclaimer`, onboarding, Preferences → About | — |

## 2. Curriculum and progression

- 52 core weeks × 6 sessions = 312 sessions; day 7 is free. Stages: A1 weeks 1–12, A2 13–24, B1 25–40, B2 41–48, DELF B2 preparation 49–52 (`content/fr/curriculum.json`).
- Weekly cycle: day 1 new material, day 2 listening/pronunciation, day 3 reading, day 4 grammar and writing, day 5 speaking, day 6 review and weekly check. Checkpoints in weeks 4, 8, 16, 20, 28, 32, 36, 44; level milestones in weeks 12, 24, 40, 48.
- **Position advances only when activities are completed**, never with the calendar, and never skips a session (`engine.currentPosition`).
- A session is complete when every one of its activities is done (`engine.dayComplete`).
- Starting level maps to a start week: Pre-A1 → 1, A1 → 13, A2 → 25, B1 → 41, B2 → 49 (`engine.LEVEL_START_WEEK`). A learner who picks “A1” is treated as having completed A1. “Not sure” starts at week 1 (no placement test yet).
- Progression targets (configurable, `engine.THRESHOLDS`): ≥ 90% of outcomes covered, ≥ 80% mastery, no assessed skill below 75%, ≥ 20 items and ≥ 3 sessions of evidence. Coverage and the 75% floor are defined but not yet used by an assessment (no scored assessments yet).
- B2 within a year is never promised; the onboarding states study hours honestly.
- **Path to B2** (`engine.levelPath`, 2026-12-14): the four stages are the manifest levels (A1 W1–12, A2 W13–24, B1 W25–40, B2 W41–52 including DELF preparation). A stage is complete only when all its sessions are done **and** its milestone test (W12, W24, W40, W48) is at target; this is shown as being on track in this course, never as a certified level. Stages before the start week are « skipped » and not counted as work left. Words: « met » = flashcard reviewed at least once; « remembered » = FSRS stability ≥ 7 days and the last answer not « Again » (`engine.PATH`). Dates are labelled estimates: pace = sessions finished in the last 28 days (per week) once the first finished session is ≥ 14 days old and ≥ 3 were finished in the window; otherwise the weekly study goal (one session per study day). The basis is always stated. One « what if » line (at most 7 sessions a week) appears only if it brings the end of B2 ≥ 2 weeks sooner. Nothing here moves the curriculum position or saves state.

## 3. Daily plan

- Budget is 45 or 60 minutes. **Required minutes never exceed the budget** (`engine.buildPlan`).
- Order: due flashcard reviews first (2–10 minutes, about 30 seconds per due card, max 8 in 45-minute mode), then the next session’s unfinished activities in order, then optional mistake review (2–5 minutes).
- Activities that don’t fit are **deferred, not dropped**: shown as “doesn’t fit today” and can be done anyway.
- Replanning on the same day keeps completed tasks (`engine.mergePlan`). (Edge case to decide: see `TASKS.md`.)
- Each session’s activities are authored to total ≤ 45 and ≤ 60 minutes in the two modes (enforced by `scripts/build-content.js`). In 45-minute mode some speaking/writing steps are marked optional and can be skipped.
- Study time counts only while a lesson is open, the tab is visible and the learner has interacted in the last 3 minutes (`app.js`, study-time tracking).

## 4. Answers and grading

- Text answers ignore case, extra spaces, Unicode form, typographic vs straight apostrophes and sentence punctuation. They **keep** accents, letters, hyphens and the presence of apostrophes (`engine.normalize`).
- An answer that is right except for accents is graded “nearly — check the accents”, not correct (`engine.gradeText` → `accent`).
- Word-order exercises must match exactly (`engine.gradeOrder`).
- Every wrong answer goes to the Mistake Notebook with the learner’s answer, the correct answer and the explanation. A mistake is resolved only by a correct retry from the notebook (`app.recordAttempt`).
- Every accepted answer in the content is verified to be graded correct by the same grader (`scripts/qa-content.js`), and every authored day is played end to end with its answer key (`tests/e2e/week.py`).

## 5. Spaced repetition

- FSRS-4.5 with default parameters and 90% target retention; failed cards relearn after 5 minutes (`engine.fsrsReview`). No self-rating (owner decision 2026-12-10): only « Back » and « Continue », always available; « Show the meaning » is optional. Continuing after seeing the meaning records the card as known (FSRS Good); continuing without looking records « Again », so the word comes back soon. Mistakes in exercises still go to the Mistake Notebook. Trade-off accepted by the owner: a word the learner did not know is not brought back sooner by the flashcard itself.
- New words enter the deck when their lesson’s vocabulary activity is studied; words saved from reading annotations join as well.

## 6. DELF B2 (internal targets; official facts unverified)

- Exam structure shown: four sections × 25 points; pass at 50/100 with at least 5/25 per section (summarised from France Éducation international and flagged as needing verification before release).
- Internal readiness targets (`engine.DELF_TARGET`): ≥ 70/100 on 2 full mock exams, ≥ 15/25 per section, and teacher-checked writing and speaking within the last 120 days.
- Learners can record outside scores (0–25, date, marker); these count as independent evidence.

## 7. Content standards

- Every learner-facing string exists in English and Vietnamese. Nouns carry gender, article and plural. Every exercise has an explanation. Text exercises list all accepted answers.
- French typography: space before ? ! : ; and inside « », typographic apostrophe ’ (the app converts the space to a narrow no-break space at render time).
- No grammar from later weeks in exercises; exposure in glossed examples is allowed.
- Recurring characters stay consistent (`docs/CHARACTERS.md`).
- Original texts only (no copied articles or songs).

## 8. Product constraints

- Free, no ads, no payments, no mandatory paid services or API keys; works without an account; data stays on the device.
- Learners can download all their data as a file and restore it elsewhere. A restore is checked first (format, schema version, field types; a file from a newer version is refused), shows what the file contains, and replaces existing progress only after an explicit confirmation (`engine.readProgressFile`, Preferences). Nothing is uploaded.
- French only. No mascots, virtual currency, hearts or lives, streak pressure or leaderboards.
- **Motivation without pressure** (owner decision, 2026-12-04; research basis in `docs/MOTIVATION.md`): a weekly study goal, three daily steps, a stamp notebook and one-time celebrations. Rules:
  - Everything is derived from recorded work (engine `studyDays`, `weekStatus`, `dailyQuests`, `earnedStamps`); nothing is bought, spent or lost. Missed days show nothing negative; weeks at goal are counted, never chained.
  - A **study day** is a day with at least one finished lesson activity, 5 minutes of active study, or 10 flashcard reviews.
  - The weekly goal defaults to the number of study days chosen at setup and can be changed in Preferences (1–7).
  - The daily steps come from today's plan, so they never ask for more than the daily budget.
  - Stamps reward work done, not level; the stamps page says so. They do not change the curriculum position.
  - Celebrations never block anything and show once; existing learners get their stamps quietly with a single banner.
- **« Le Carnet de France »** (owner's design handoff, 2026-12-04): new artwork for the same achievements (IDs, rules and dates unchanged), plus a separate **cultural collection** with its own count. A cultural stamp is earned once, when the learner completes a lesson day whose topic is that place, food or tradition (`content/fr/source/_stamps.js`; the build rejects unknown days). Designs without a lesson stay drafts and are not shown. Cultural notes are AI-written and say so. Cultural stamps are not a level or a certificate.
- Accessible: target WCAG 2.2 AA (not yet audited), keyboard focus visible, reduced motion respected, light and dark themes.
- Language: English or Vietnamese, **one setting** for everything — menus, lesson titles, instructions, explanations, feedback and meanings (owner decision, 2026-12-03; it used to be two settings, interface and explanations). Saved preferences with two different values become Vietnamese if either was Vietnamese (`E.unifyLanguage`). Flashcards and reading-text word notes show the meaning in the chosen language only. Lessons stay in French.
