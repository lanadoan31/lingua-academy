# Accessibility

Target: WCAG 2.2 level AA. Last audit: **2 December 2026** (automated + keyboard, by the AI developer). A screen-reader pass with real assistive technology (NVDA, VoiceOver, TalkBack) by a person has **not** been done yet; it belongs with the real-device tests in `TASKS.md`.

## How it is checked

`tests/e2e/a11y.py` (part of `npm run test:e2e`) runs **axe-core 4.10.2** with the WCAG 2.0/2.1/2.2 A and AA rules plus axe's best-practice rules on:

- the landing page and the eight onboarding steps;
- all 16 app pages (Today, Journey, Daily Study, Practice, the seven modules, Mistake Notebook, Assessments, DELF, Progress, Preferences), with a scored test, a pending mock exam, a placement result and a review week in the saved state;
- the lesson player: a step, a flashcard back, and the feedback of multiple-choice, typed and matching exercises;

in the **light and dark** themes at phone width (390 px). Any violation fails the test. axe-core is a test tool fetched with `npm pack` into `tests/.cache/` (git-ignored); the app itself still has no dependencies.

The same test does a **keyboard-only** pass: the skip link is the first Tab stop, is visible when focused and moves focus to the main content; onboarding is completed with Tab and Enter; then 20 steps of Week 1, Day 1 are done with Tab, Enter and Space only (flashcards, multiple choice, typed answers), checking that the feedback takes focus after each answer.

`tests/e2e/mock.py` checks seven pages for sideways scrolling at 390 px.

## Findings and fixes (2026-12-02)

| Finding | WCAG | Fix |
|---|---|---|
| Wide tables in sideways-scrolling boxes (Progress, DELF, Grammar) could not be scrolled from the keyboard. | 2.1.1 Keyboard | After each render, a box that overflows becomes a focusable, labelled region (`tabindex="0"`, `role="region"`, `aria-label` from its heading); re-checked on resize (`a11yPass` in `src/views.js`). |
| The skip link stayed clipped to 1 px when focused, so keyboard users could not see it. | 2.4.7 Focus Visible | `.sr[href]:focus` shows it in the top-left corner. |
| Activating the skip link re-rendered the page, which dropped the focus it had just moved. | 2.4.1 Bypass Blocks | The `#main` hash only moves focus; the route stays in the URL. |
| After flipping a flashcard, focus fell back to the page body, far from the rating buttons. | 2.4.3 Focus Order | Focus goes to the first rating button. |
| Two tables had an empty column header (the action and notes columns). | 1.3.1 (best practice) | Visually hidden header text. |
| Several pages went from the h1 straight to h3 card titles. | best practice | Heading levels are normalised with `aria-level` after each render; the visual design is unchanged. |
| The lesson player had no level-one heading, and its disclaimer sat outside any landmark. | best practice | The lesson title is the player's `h1` (same look); the disclaimer is a `footer`. |
| The Progress page was 15 px wider than a phone screen (sideways scrolling). | 1.4.10 Reflow | Fixed earlier on 2026-12-02 (`minmax(0, 1fr)` page column). |

Colour contrast: no violations in either theme. axe could not measure the last two header cells of the DELF results table at phone width (partly under the fixed tab bar); they use the same colours as every other table header, which pass.

## Not covered yet

- Screen-reader testing with real assistive technology (owner / a tester with NVDA, VoiceOver, TalkBack).
- Zoom to 200 % and 400 % on desktop browsers, and Windows high-contrast mode.
- Speech features (listening, recording) on real devices.
