# « Carnet de Paris V3.1 » — implementation report

Date: 3 December 2026. Branch: **`claude/carnet-de-paris`** (review branch, not published). The live site is unchanged until the owner approves and the branch is merged into `claude/stoic-sagan-ffbqb6`.

## Summary

The approved design is implemented across the whole app (landing, onboarding, all 16 pages, the lesson player and every exercise type, result screens), in light and dark, phone and desktop. Functionality, content, saved progress, navigation and offline use are unchanged; the HTML and class names are the same (one small behaviour fix for keyboard focus, below).

- **Stylesheet:** the package's complete `styles.css` replaces `src/styles.css`. It was built on the current stylesheet, so every functional rule (skip link, phone column fix, player title…) is kept. As the handoff asks, superseded layers were removed instead of patched over (the café awning and its saffron underline replaced by the notebook rule, duplicate `.hero`, `.hero h1`, `.landing h1`, `.p-top`, `body` font, base reduced-motion and V3.1 font-token blocks). A computed-style comparison of **every element on 372 screen states** (all pages, onboarding, ~60 player steps; light/dark; 390/1280 px) before and after the tidy showed **no visual difference** (only hover colour where the mouse rested and the asynchronous audio notice).
- **Fonts, self-hosted (no Google Fonts any more):** Noto Serif normal 400–700 and italic 400–600, Be Vietnam Pro 400–700, latin + latin-ext + vietnamese subsets (33 woff2 files, 852 KB, SIL OFL, from Fontsource 5.3.0) plus one 13 KB Noto Serif file for IPA. Inlined `@font-face` in the page, files in `dist/fonts/`, precached by the service worker, so they work offline. The app now makes **no third-party requests**.
- **Artwork:** the five notebook illustrations (light and dark) from the package — landing, Today, page titles (Journey has its own), sidebar, flashcards; hidden in forced-colours mode.
- **Icons:** favicon, app icons and the browser theme colour recoloured to the new palette (navy, cream « L », saffron rule). The design package did not specify an icon; this follows its palette.

## Problems found and fixed during implementation

| Problem | Fix |
|---|---|
| After answering, the other options took the grey « disabled » look; the approved mock-up keeps them on paper. | `.opt[aria-disabled="true"]` keeps the surface colour. |
| Journey day rows: status tags wrapped onto two lines and stacked over the « Open » button; at 320 px the page scrolled sideways. | Tags stay on one line beside the button; on narrow screens the pair moves under the day title. |
| Stacked Vietnamese capitals (Ặ, Ỗ, Ự) could touch the line above in headings (line-height 1.23) and labels (1.4). | Vietnamese interface only: headings 1.32, tags 1.55 (English look unchanged). |
| Grammar level filter buttons were 42–43 px wide. | Buttons have a 44 px minimum width. |
| IPA (e.g. « [lœ̃di] ») rendered with a misplaced tilde: the font files split « œ » and the combining tilde into different files, so the mark could not attach. Before, IPA also fell back to a font without IPA letters. | A single 13 KB Noto Serif file with every IPA character the course uses (`Lingua IPA` face). |
| A keyboard user who pressed Tab while a lesson file was loading lost focus when the page re-rendered (found by the keyboard test under load). | Re-renders now return focus to the same link or button. |
| Week 29 Day 5: the English activity title wrote « [jã] » (plain a, not NFC); the course writes « y en » as [jɑ̃]. | Corrected; logged in `docs/REVIEW_LOG.md`. All lesson and interface text is now NFC. |
| Onboarding note and theme colour still referred to the old green design. | Updated. |

## Before and after

`compare.html` (open in a browser) shows the 24 screen pairs side by side: `before/` (current live design) and `after/`. Phone 390 px light (01–13), phone dark (20–22), desktop 1280 px (30–33).

## Tests actually run (final build, 3 December 2026)

| Test | Result |
|---|---|
| `npm run build` | 0 errors; content QA 312 days, 0 errors, 1 explained warning (« poste », two senses); interface strings OK in English and Vietnamese |
| `npm test` | 35 passed, 0 failed |
| `npm run test:e2e` (16 browser scripts, exit code 0) | Day 1 flow on both builds and two viewports; **all 312 sessions** played with their answer keys (0 wrong grades, 0 page errors); per-week loading; progress files; scored tests and review weeks; DELF mocks; placement; offline app (now also: 33 + 1 font files precached and rendering offline); calendar file; Reading Library; **axe-core WCAG 2.2 AA + best practice on every page, onboarding and the player in light and dark: 0 violations**; keyboard-only pass; device saving; **new `visual.py`** |
| `tests/e2e/visual.py` (new) | Fonts actually rendered (Chrome `CSS.getPlatformFontsForNode`): interface in Be Vietnam Pro, headings and French in Noto Serif, italics in Noto Serif Italic, IPA in one Noto Serif face — for « Từ tiếng bonjour đầu tiên đến tiếng Pháp tự tin. », « Ắ Ằ Ẳ Ẵ Ặ — … — Ứ Ừ Ử Ữ Ự » and « Bonjour ! Ça va ? J’aime apprendre le français. », no glyph from another font. Stacked diacritics fit their line box. No sideways overflow at 320, 360, 390 and 1280 px on every page, onboarding step and lesson step, English and Vietnamese, light and dark; reading text at 90 % and 130 %. Touch targets ≥ 44 px (one documented exception). Forced colours: artwork hidden, no overflow. Reduced motion: no animations. **0 problems.** |
| Computed-style comparison of the stylesheet tidy | 372 screen states, no visual difference |

## Remaining issues and limits

- **Not deployed.** Merge into `claude/stoic-sagan-ffbqb6` after approval (that publishes the site).
- **Single-file build** (`lingua-academy-single.html`) has no fonts folder: it uses the font stacks' fallbacks (Noto Serif / Noto Sans if installed, otherwise Georgia / the system sans). Inlining the fonts would add about 1.2 MB if wanted.
- **Study-day buttons** in Preferences are 43 × 46 px on a 390 px phone (seven in a row); WCAG 2.2 AA asks for 24 px, the design's 44 px goal is missed by 1 px.
- **Real devices:** tested in Chromium only (desktop and phone emulation, including iPhone emulation). Safari/Firefox rendering, iOS and Android, and screen readers still need a check on real devices.
- **Mock-up fidelity:** the mock-ups show the main screens; the other pages follow the same stylesheet. The flashcard, lesson and Journey screens were compared with the mock-ups by eye; small differences remain where the app has content the mock-ups do not (for example the « No French voice » notice and longer real titles).
- **IPA font:** if new IPA characters are added to lessons, regenerate `src/fonts/noto-serif-ipa-400-normal.woff2` (instructions in `src/fonts/fonts.css`); `tests/e2e/visual.py` checks a sample.
