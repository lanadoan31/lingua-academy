# Lingua Academy — French Edition
## Carnet de Paris · Approved visual design system
Version 3.1 · 3 December 2026

The V3 artwork and V3.1 typography sections supersede earlier motif guidance.

**Scope:** a CSS-only re-skin of the supplied app. No screen, learning flow, navigation, persistence or data changes. The name of the concept is internal, not a new product name. The supplied 24 screenshots and `current-styles.css` were reviewed.

## 1. Principles and mood
A quiet Parisian café in the morning, and a warmly lit reading room after dark. Cream paper, enamel navy, a single red action, a trace of brass and saffron create editorial sophistication.

1. French through typography and craft, not tourist symbols.
2. Premium through restraint: intentional spacing, no shadow stacks or loud ornaments.
3. Study first: readable 16 px body, generous line height, strong control contrast.
4. Two equivalent themes: dark mode is a deliberate navy palette, not an inversion.
5. Honest progress: status labels and evidence categories never imply certification.

## 2. Palette and semantics
The existing `--sage` name remains for compatibility; it no longer means green. Red is the action colour, not the error colour. Green remains reserved for success. `--line` is decorative; use `--control` for meaningful boundaries.

| Token | Name | Light | Dark | Role |
|---|---|---|---|---|
| `--bg` | Warm paper / night navy | #F8F0E1 | #111D30 | Canvas |
| `--surface` | Porcelain / blue slate | #FFFAF0 | #1B2A40 | Cards, controls, player header |
| `--sage` | Pale saffron / slate | #F4E4BA | #39425A | Soft selected fills; legacy name retained |
| `--primary` | Poster red / coral red | #A72F25 | #EB927D | Primary action, progress fill |
| `--on-primary` | White / espresso | #FFFFFF | #251815 | Primary button label |
| `--ink` | Enamel navy / cream | #192B43 | #F8F0E1 | Main text and headings |
| `--muted` | Slate ink / warm grey | #565C65 | #C6C4C2 | Supporting text |
| `--gold` | Old brass / brass light | #987747 | #D1AD70 | Rules, borders, highlights |
| `--gold-ink` | Brown ink / pale brass | #74501D | #E8C88C | Small labels, not yellow-on-cream |
| `--line` | Parchment / slate line | #D7C8AD | #45546A | Decorative dividers only |
| `--ok` | Bottle green / pale green | #245C44 | #A8D8B4 | Correct and complete |
| `--ok-bg` | Soft green / deep green | #E4EDE1 | #243F39 | Correct and complete fill |
| `--err` | Berry red / pale rose | #992C3A | #FFC0C7 | Incorrect only |
| `--err-bg` | Blush / wine slate | #F8E2E3 | #472C3C | Incorrect fill |
| `--warn-bg` | Custard / amber slate | #F9E8BA | #463D2D | Notices and revision |
| `--accent` | Saffron / glowing saffron | #E5B650 | #EFC36A | Decorative accents, never light-theme text |
| `--control` | Bronze-grey / slate grey | #8A765D | #8795A8 | Control boundaries and track outline |
| `--focus` | Vermilion / saffron | #A72F25 | #F1C66E | Keyboard focus |
| `--primary-hover` | Deep red / peach | #8F251D | #F4A792 | Primary hover |
| `--primary-active` | Pressed red / deep coral | #791F18 | #DD826D | Primary pressed |
| `--disabled-bg` | Putty / slate | #E7DDCB | #303B4D | Disabled controls |
| `--disabled-ink` | Stone / light grey | #5E5A53 | #C0BEBC | Disabled text |
| `--nav-bg` | Enamel navy / night navy | #192B43 | #111D30 | Sidebar |
| `--nav-ink` | Cream / cream | #F8F0E1 | #F8F0E1 | Sidebar main text |
| `--nav-muted` | Linen / linen | #D3CABC | #D3CABC | Sidebar labels |
| `--nav-active` | Blue enamel / blue enamel | #30445D | #30445D | Current or hovered nav item |
| `--nav-focus` | Saffron / saffron | #F2C76D | #F2C76D | Sidebar active rail and focus |
| `--rule` | Old brass / brass light | #987747 | #D1AD70 | Double-rule ornament |
| `--track` | Pale saffron / slate | #F4E4BA | #39425A | Progress track |
| `--link` | Poster red / peach | #A72F25 | #F4A792 | Inline links |
| `--progress-empty` | Pale saffron / slate | #F4E4BA | #39425A | Optional alias for empty chart cell |

### Contrast validation
WCAG relative luminance calculated in sRGB: (Lighter + 0.05)/(Darker + 0.05). All 61 explicitly tested foreground/background pairs pass in both themes (122 checks). The complete ratio matrix is in `contrast-audit.csv`. These are token-level calculations, not an axe result for the app. Decorative fills and dividers are intentionally exempt from a 3:1 requirement when they do not encode information.

| Foreground / background | Light | Dark | Minimum |
|---|---:|---:|---:|
| ink / bg | 12.63:1 | 14.93:1 | 4.5:1 |
| ink / surface | 13.75:1 | 12.77:1 | 4.5:1 |
| muted / bg | 5.95:1 | 9.72:1 | 4.5:1 |
| muted / surface | 6.48:1 | 8.32:1 | 4.5:1 |
| gold-ink / warn-bg | 5.94:1 | 6.65:1 | 4.5:1 |
| on-primary / primary | 6.83:1 | 7.33:1 | 4.5:1 |
| on-primary / primary-hover | 8.57:1 | 8.84:1 | 4.5:1 |
| on-primary / primary-active | 10.38:1 | 6.14:1 | 4.5:1 |
| ok / ok-bg | 6.51:1 | 7.13:1 | 4.5:1 |
| err / err-bg | 6.12:1 | 8.04:1 | 4.5:1 |
| link / sage | 5.41:1 | 5.14:1 | 4.5:1 |
| control / surface | 4.18:1 | 4.75:1 | 3:1 |
| focus / surface | 6.56:1 | 8.98:1 | 3:1 |
| primary / track | 5.41:1 | 4.26:1 | 3:1 |
| nav-ink / nav-active | 8.79:1 | 8.79:1 | 4.5:1 |
| nav-focus / nav-active | 6.24:1 | 6.24:1 | 3:1 |

## 3. Type system
Use two free families: **Noto Serif** for headlines, French reading content and dates (including genuine italic); **Be Vietnam Pro** for UI and explanatory text, with Noto Sans as the first sans fallback. All have Vietnamese support; check glyph rendering in the actual build. Fallbacks are Georgia/Times New Roman and system UI/Segoe UI/Arial. No external font is necessary for the offline mockup. The Google Fonts link is supplied in `google-fonts.html`; cache or self-host the actual font resources, including Latin, Latin Extended and Vietnamese ranges, before release. CSS2 chooses ranges by Unicode; the subset parameter expresses the requested ranges but does not guarantee that the browser downloads every range. Do not depend on a remote stylesheet for offline use.

| Style | Family | Size | Weight | Line height / tracking |
|---|---|---|---|---|
| Landing hero | Noto Serif | 51–74 px | 600 | 1.23 / −.018em |
| Today greeting | Noto Serif | 43–70 px | 600 | 1.23 / −.018em |
| H1 | Noto Serif | 32–44 px | 600 | 1.23 / −.018em |
| H2 | Noto Serif | 24 px | 600 | 1.23 / −.018em |
| H3 | Noto Serif | 19.2 px | 600 | 1.23 / −.018em |
| Body | Be Vietnam Pro | 16 px | 400 | 1.55 / normal |
| Small | Be Vietnam Pro | 14 px | 400 | 1.55 / normal |
| Labels | Be Vietnam Pro | 13.1 px | 600 | 1.55 / .075em |
| Player title | Noto Serif | 16.8 px | 600 | 1.35 / normal |
| Reading | Noto Serif | 18.4 px × reading scale | 400 | 1.75 / normal |
| Flashcard word | Noto Serif | 32–48 px | 500 | 1.15 / normal |

French text rules: preserve œ/Œ, accented capitals (É, À, Ç), curly apostrophe (l’école), narrow no-break spaces inside « guillemets » and before ; ! ?, non-breaking space before colon where appropriate, French number and date formats in French content only. Do not alter lesson strings via CSS; any existing typographic content errors remain a separate content issue. Do not letter-space reading passages or force uppercase French/Vietnamese body text. Keep `--read-scale` functional at 90–130%.

## 4. Geometry and layout
Spacing: 4, 8, 12, 16, 20, 24, 32, 48 px (tokens in `tokens.css`). Cards 8 px radius, controls 4 px, only existing circular indicators or genuinely pill-shaped elements where needed. 1 px decorative rules, 3 px double brass rules at identity surfaces, 3 px focus outline plus 3 px offset. No decorative shadows; inset lines indicate current state. Phone 390 px, 16 px gutters, fixed five-tab bar and safe-area padding; desktop 252 px sidebar and existing 1120 px content max. Existing lesson max 760 px. Keep the original mobile breakpoint at 860 px. Do not clip overflow to hide defects.

## 5. Components and state specification
All interactive elements inherit a visible focus ring. Default = normal, hover = pointer only, active = pressed/current as appropriate, disabled = explicit neutral contrast and native disabled behavior; CSS must not introduce or remove functionality.

| Component / selector | Default | Hover / focus / active | Disabled / semantic states |
|---|---|---|---|
| Primary `.btn.primary` | Vermilion, white label; coral/dark label at night | Deeper red or lighter coral hover; pressed variant; focus ring outside | Putty/slate + readable text |
| Default `.btn` | Paper surface, navy/cream ink, control border | Saffron tint/slate hover; inset active line | Disabled tokens |
| Small `.btn.small` | Default styling, 44 px minimum height | Same as default | Same; do not reduce target height |
| Ghost `.btn.ghost` | Transparent, ink | Soft fill hover; focus ring | Disabled tokens |
| Cards `.card` | Paper with fine decorative border; 8 px radius | No hover for passive cards; interactive child uses own states | No special done styling |
| Tags `.tag` | Small enamel plaque, 4 px corners | Static; do not make clickable unless already interactive | `.ok` solid green Completed; `.gold` brass In progress; `.warn` double brass Revision recommended; `.off` dashed Not yet available. Keep existing words. |
| Desktop `.side .nav` | Navy enamel, cream text; 24 px line icons | Blue enamel hover; current link has saffron rail, bold text and aria-current; saffron focus | Preserve actual access rules; no disabled nav invented |
| Mobile `.tabbar` | Paper, 5 existing tabs, 60 px high | Current link red/coral plus top rule and bold; inset focus | No new tabs; preserve fixed bottom behavior |
| Plan `.plan` | Editorial numbered squares, fine dividers, minutes aligned | Only existing interactive links receive focus | `.done .n` green plus original completion wording/mark |
| Progress `.bar`, `.week-bars` | Outlined track, red/coral fill, square bar ends | Only existing interactive chart controls receive focus | Numeric values and labels retained; never equate study time to proficiency |
| Readiness `.ladder` | Ordered list with neutral numerals | `.on` soft fill and brass rail; preserve existing stage wording | Not a prize ladder; no trophy, gold certificate or star |
| Journey `details.week`, `.wk` | Enamel number, paper card, original disclosures | Native disclosure focus; summary remains ≥44 px | Existing tag semantics as above |
| Player `.p-top`, `.p-nav` | Double rule header, title, count, progress, existing actions | Buttons use normal states | Back/Continue retain disabled logic; never remove disclaimer |
| MCQ `.choice.opt` | Outline, text, 48 px minimum | Soft hover; selected border and pressed state | `.correct`/`.right` green; `.chosen-wrong`/`.wrong` berry red. Original feedback text remains, no color-only meaning |
| Feedback `.fb.ok`, `.fb.bad` | Plain soft panel with semantic left rail | Passive; links focus normally | Keep Correct / Not quite, correct answer and explanation visible |
| Flashcards `.flash` | Double notebook rule, centered French word, quiet reading | Reveal button normal primary styling | Rating buttons preserve labels, 2×2 on narrow screens; no reward colors |
| Notices `.notice`, `.tip`, `.compare` | Saffron or soft slate, brass/control rail | No hover on static panels | Keep voice warning conditional and AI-authored caveat intact |
| Tables | Soft header, simple row rules | Existing links/controls focus normally | Preserve data and text; horizontal scrolling confined to `.scroll-x` where essential |
| Inputs/selects/textareas | Paper, control border, 44 px min | Standard outline and focus; native selection retained | Neutral disabled; errors use existing messages, no new validation logic |
| Landing `.landing` | Awning, large Bonjour, restrained CTA, same bilingual copy | Primary button and native restore disclosure | Existing preview warning and restoration behavior retained |
| Reading `.reading`, `.ann` | Noto Serif, generous rhythm, dotted brass annotations | Expanded annotation uses soft fill; focus visible | Preserve actual text and reading size preference; no decorative interference |

## 6. Motifs and examples
Use one awning strip on the landing and Today header only. The double brass line is an architectural detail at sidebar, top of tab bar and lesson header. Enamel-like status chips use shape, edge and text, not ornate frames. No textures, photographs, gradients except the flat repeating CSS awning stripes, or additional HTML. Saffron is a supporting rail/decoration, never yellow text on cream. Do not use awnings around exercises, notices, tables or every card.

**Do:** red primary action on cream; navy body text; green label “Completed”; berry red “Not quite”; a plain self-assessed result with an explanation. **Don't:** red everywhere; faded muted text; all-gold progress; trophy or certificate framing for practice results; changing the meaning of a readiness stage; decorative icons that replace labels.

## 7. Implementation and handoff
1. Replace `src/styles.css` with `styles.css` (complete original base stylesheet plus new tokens and overrides). Alternatively replace only the original three theme blocks with `tokens.css`, then append `component-overrides.css`. Do not do both. The existing `--read-scale`, safe-area rules and theme switching are retained.
2. Replace the old Google Fonts declaration with the link in `google-fonts.html`; production should serve/cache font resources locally through the existing offline strategy. Verify French and Vietnamese glyphs (É, Œ, ắ, ề, ỗ, ự).
3. Open `mockups.html` in a desktop browser. Each phone is an independent 390 × 844 scrollable preview; static reconstructed sample screens, not the actual application. The seven scenes include both lesson feedback outcomes and a bonus flashcard. Mockups use system fallbacks to be fully self-contained. Long Journey and Progress sections are representative, not complete content reproductions.
4. Review `contrast-audit.csv`. The palette meets all tested 4.5:1 text and 3:1 UI ratios. The existing app may include inline styles (especially calendar cells, chart marks or hard-coded colors) not present in the supplied stylesheet; inspect computed styles and adjust existing selectors where required. Decorative borders need not pass 3:1, but controls and meaningful chart boundaries must.
5. Run the project's normal build, screenshot script and axe-core checks on all routes in both themes, with explicit and system theme preferences. Test hover, keyboard focus (including not obscured by sticky bars), input states, reading scale 130%, 390 px and narrower widths, desktop, Vietnamese and French. Verify all interactive targets, especially inline `.ann` words (WCAG inline-text target exception may apply; do not distort reading text), native controls, daypick, and hidden or conditional states. If actual markup omits status words, accessible names, keyboard semantics or chart alternatives, CSS alone cannot solve that; report separately rather than changing HTML under this brief.
6. Preserve data, content, service worker and navigation; do not publish until the existing accessibility and regression suites pass.

### Validation status
Chromium rendered all 14 mockup frames at 390 px; document/body scrollWidth equaled 390 px in each, in both themes. Color checks are computed, not a whole-app certification. Real app HTML/JavaScript and axe suite were not in the supplied pack. No deployment or modification of the working app was performed. The current stylesheet lacks a dedicated calendar selector, so the preview uses an illustrative inline calendar; production calendar intensity, labels and contrast require source-level verification. Mockups contain no external images, fonts, scripts or live learning functionality.


---

# Carnet de Paris — V3

The selected direction is French artistic notebook (B), with balanced decoration. This replaces V2 postcard styling, not the existing app structure.

- Landing: original architectural Paris drawing with fine hatch lines, warm notebook paper, italic annotation and a pressed-flower-inspired sprig.
- Today: coffee sketch with marginal handwriting-style caption, double ruled plan edge.
- Journey: a little folded-map sketch. The route is decorative, never a progress indicator.
- Progress / other main headings: open journal and pen.
- Flashcards: botanical corners only. Lesson answers, notices, charts and exams remain visually calm.
- The text and controls use V1 colours, preserving status distinctions. Decorative SVGs are not meaningful content. The paper grain is confined to artwork; no background texture under functional text. All visible decorative captions are illustrative, not new product copy.

## Installation
Replace the deployed stylesheet with `styles.css`, or append `notebook-artwork.css` to the V1 stylesheet (remove V2 artwork overrides first). Do not apply both methods. No markup, remote artwork or script dependencies. Standalone source SVGs in `artwork/` are for editing; the runtime stylesheet embeds them. Keep the app's existing theme and font handling; `google-fonts.html` provides the V1 fonts.

## Validation scope
The V1 functional token palette and its contrast audit are unchanged. The HTML gallery contains seven reconstructed screens per theme and is not a working course. Production CSS still requires full regression, axe-core and real-device checks. The mockup uses offline font fallbacks; lettering in the artwork is italic serif, not a separate handwriting font.


# V3.1 — Vietnamese typography correction

Noto Serif (including real italic) replaces Playfair Display and Lora; Be Vietnam Pro replaces Source Sans 3. Noto Sans is the first sans fallback. Palette, layouts, artwork and functionality are unchanged. Replace the old Google Fonts declaration with google-fonts.html. Use styles.css as a full replacement, or append typography-fix.css to V3 (not both). Production PWA: self-host the licensed font subsets and precache all used weights/styles, including Vietnamese and Latin. Ensure UTF-8, NFC for static copy, correct lang tags, no letter spacing on Vietnamese running text, and test actual rendered font in DevTools.

Local font coverage checked for Vietnamese precomposed letters, combining marks and French characters in installed Noto Serif regular, italic, semibold and Noto Sans regular. Be Vietnam Pro coverage is documented by Google Fonts, but its remote rendering was not tested here. The mockups request Google Fonts when online and use system fallbacks otherwise. No font files are included. Production rendering and regression tests remain necessary. Existing colour audit is inherited from V3; no new full layout or axe audit was run.
