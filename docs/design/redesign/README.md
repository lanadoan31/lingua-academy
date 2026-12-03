# Redesign pack (2026-12-03)

Everything a design assistant needs to propose a new look for Lingua Academy: retro Parisian bistro & café, poster red + mustard yellow + navy on cream, premium and elegant.

## How to use it

1. Open **Claude** (claude.ai) or **ChatGPT** in a new conversation — preferably a model that can read images and write long answers.
2. Paste the whole of **`BRIEF.md`** as your message.
3. Attach **`current-styles.css`** and the screenshots from **`screenshots/`**. If the assistant limits attachments, send at least: `01-phone-landing`, `03-phone-today`, `04-phone-lesson-correct`, `04-phone-lesson-wrong`, `07-phone-journey`, `10-phone-progress`, `20-phone-dark-today`, `30-desktop-today`.
4. It should return four things: a design system document, CSS tokens for light and dark, an HTML mock-up file, and a list of CSS rule changes. Ask it to fix anything missing, and to double-check colour contrast in both themes.
5. Bring the answer back to Claude Code (paste it, or save it as `docs/design/redesign/PROPOSAL.md`): it will be implemented on the existing screens, then checked with the automatic accessibility tests in both themes before publishing.

You can also open the mock-up HTML file it gives you in a browser to see the new look before deciding.

## What is in the pack

| File | What it is |
|---|---|
| `BRIEF.md` | The prompt: product, current design, new direction, constraints, what to hand back. |
| `current-styles.css` | The app's complete current stylesheet (copy of `src/styles.css`). |
| `screenshots/01–13` | Phone, light theme: landing, onboarding, Today, a lesson (flashcard, correct and wrong answer), Journey, Practice, Reading, Progress, Assessments, DELF, Preferences. |
| `screenshots/20–22` | Phone, dark theme: Today, lesson, Journey. |
| `screenshots/30–33` | Desktop, light theme: Today, lesson, Journey, Progress. |

The screenshots show a sample learner (« Lan », Week 6). They were made with `scripts/design-screenshots.py` (run `npm run build` first); re-run it after design changes to compare.

Notes on the pictures: in full-length phone captures the bottom tab bar appears in the middle of the image (on a phone it stays fixed at the bottom). The « No French voice is installed » notice appears only on devices without a French voice.
