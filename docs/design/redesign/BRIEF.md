# Redesign brief — Lingua Academy, French Edition

*Paste this whole document into Claude or ChatGPT, and attach the screenshots in `screenshots/` and the file `current-styles.css`.*

---

## 1. Your role and task

You are a senior product and brand designer with a strong eye for French graphic heritage. Redesign the **visual layer** of an existing web app so it feels **premium, elegant and French, with a retro Parisian bistro-and-café character**. You are not changing what the app does, its screens or its navigation: this is a **re-skin** of a working product.

Study the attached screenshots and the current stylesheet first, then produce the four deliverables in section 7.

## 2. The product

- **Lingua Academy — French Edition**: a free, ad-free web course in French, from absolute beginner (Pre-A1) to DELF B2 exam readiness. 52 weeks × 6 study sessions of 45 or 60 minutes.
- **Learners:** adults who speak English or Vietnamese. The interface is in English or Vietnamese; the lessons are in French. Long reading and study sessions, often on a phone.
- **Tone:** a calm, serious, trustworthy study tool — like a good teacher in a beautiful Paris café. No games: no mascots, coins, hearts, streak pressure or leaderboards.
- **How it works:** no account; progress is saved on the device; works offline; can be installed on a phone.
- **Live app:** https://lanadoan31.github.io/lingua-academy/ — it opens on a short setup (9 quick steps), so rely on the screenshots for the inner screens.

## 3. The current design (what you are replacing)

**Palette (CSS custom properties, light theme → dark theme):**

| Token | Role | Light | Dark |
|---|---|---|---|
| `--bg` | page background (ivory) | `#F8F7F3` | `#101915` |
| `--surface` | cards, inputs | `#FFFFFF` | `#17231E` |
| `--sage` | soft fills: tags, active nav, progress track | `#E3EBDF` | `#1F2E27` |
| `--primary` | primary buttons, focus ring, bars (forest green) | `#183A32` | `#A9CDB9` |
| `--on-primary` | text on primary | `#F8F7F3` | `#0F1A15` |
| `--ink` | body text | `#25332D` | `#E6ECE7` |
| `--muted` | secondary text | `#56675F` | `#A5B4AB` |
| `--gold` | champagne accent (active-nav rule, highlights) | `#B69A6B` | `#C9AE7E` |
| `--gold-ink` | gold-coloured small text (labels) | `#75602F` | `#D9C190` |
| `--line` | borders, dividers | `#DCE2D8` | `#2B3B34` |
| `--ok` / `--ok-bg` | correct / completed | `#2B6440` / `#E4EFE6` | `#93D2A8` / `#18301F` |
| `--err` / `--err-bg` | incorrect / errors | `#962D2A` / `#F7E7E4` | `#F2A79E` / `#3A1E1B` |
| `--warn-bg` | notices, revision | `#F4EEDD` | `#30291A` |

**Type:** headings in **Lora** (serif, 500/600, italic for the date), body in **Inter** (400/500/600), 16 px base, line-height 1.55. A reading-size preference scales French texts (90–130 %).

**Shapes:** cards with 1 px border and 14 px radius, buttons 10 px radius and 44 px minimum height, pill-shaped tags, 8 px progress bars, almost no shadows.

**Layout:** desktop — left sidebar (Learn / Practise / Review / Exam / Account groups) and a content column (max 1120 px). Phone — single column with a fixed bottom tab bar (Today, Journey, Practice, Progress, Profile), 16 px side gutters. The lesson player is full-screen: a top bar (step count, lesson title, *Save and exit*, progress bar), the step in the middle, *Back* / *Continue* at the bottom, and a small disclaimer footer.

**Main screens (see screenshots):** landing page, 9-step onboarding, Today (greeting, today's plan, cards for vocabulary reviews, study time, 7-day bars, sessions, exam readiness, areas to revise, next assessment), Journey (52 weeks by stage, weeks and days with status), Practice hub and seven modules (Grammar, Vocabulary, Pronunciation, Reading library, Listening, Writing, Speaking), Mistake Notebook, Assessments (scored tests and results), DELF preparation (exam structure, readiness ladder, practice mock exams, self-scoring forms), Progress (calendar, charts, what each kind of progress means), Preferences, and the lesson player (flashcards with 4 rating buttons, multiple choice, typed answers, word order, matching, dialogues, reading texts with tappable words, writing with hints, speaking with recording, feedback panels).

**CSS class names in use** (your CSS must target these; the HTML stays the same): `.shell .side .brand .nav .nav-group .main .tabbar .hero .hero-date .card .grid .g2 .g3 .row .spread .section .label .kpi .small .muted .tag .notice .btn .btn.primary .btn.small .btn.ghost .choice .choices .plan .n .done .bar .week-bars .ladder .weeks .wk .week-body .player .p-top .p-title .p-body .p-nav .disclaimer .kicker .prompt .opt .right .wrong .fb .flash .rate .tokens .match .reading .ann .ann-panel .conj .ipa .gender .fr .fr-cell .objective .tip .frame .accents .rec .badge-rec .rep-item .daypick .steps .onb .landing .tagline .empty .scroll-x .sr`. Status tags use `.tag` plus `.ok`, `.warn`, `.gold`, `.off`.

## 4. The new direction

**Parisian bistro & café, retro but premium.** Think: enamel street signs (*plaques émaillées*), striped café awnings, chalk and gilt menu boards, zinc bars, brass rails, mosaic floors, old *Michelin* and *SNCF* lettering, the cover of a good French notebook. Warm, cosy, classic — *chaleureux, élégant, rétro, soigné.*

**Colours — the owner's choice: poster red + mustard/saffron yellow + navy, on cream.**
- **Cream / warm paper** for backgrounds; **navy** as the ink and depth colour (text, headings, sidebar, dark theme base).
- **Poster red** (a warm vermilion or bistro red, not pink, not brick) for the primary action and key highlights — used with restraint.
- **Mustard / saffron yellow** as the accent: rules, active states, stars, awning stripes, highlights behind text — **never as text on light backgrounds**.
- **Brass / old gold** hairlines and small ornaments for the premium touch.
- The dark theme should feel like the café at night: deep navy, warm cream text, red and yellow glowing gently — not neon.

**Typography:** a characterful serif or display face for headings with a hint of 1930s–1950s French signage or menu lettering, paired with a highly readable text face. Small capitals or letter-spaced labels can echo enamel signs. French typography matters: « guillemets » with spaces, œ, accented capitals.

**Motifs (sparingly):** a thin awning-stripe band, an enamel-plaque style for section labels or status tags, a double hairline rule, a small ornamental divider, a subtle paper texture only if it stays light and does not hurt contrast. One recognisable motif used consistently beats many.

**Avoid:** Eiffel Tower clip art, berets, baguette doodles, the tricolour everywhere, kitsch grunge textures, heavy drop shadows, glossy gradients, anything that looks like a game or a children's app.

## 5. Hard constraints

1. **Re-skin only.** Same screens, content, navigation and behaviour. The app is plain HTML/CSS/JavaScript (no framework), styled by **one stylesheet driven by CSS custom properties**. Your design must be expressible as **new token values + CSS rules for the existing class names** (section 3). You may add tokens and decorative CSS (borders, pseudo-elements, backgrounds), not new HTML.
2. **Light and dark themes**, both complete. Dark is selected by `prefers-color-scheme` or by the user (`:root[data-theme="dark"]`).
3. **Accessibility — WCAG 2.2 AA**, checked automatically (axe-core) on every screen in both themes: text contrast ≥ 4.5:1 (≥ 3:1 for large text and for UI parts such as borders of inputs, focus rings, chart bars); visible focus ring on every control; never yellow text on cream; meaning never by colour alone (status tags keep their words; correct/incorrect also have text).
4. **Status meanings must stay distinct** at a glance: completed / in progress / revision recommended / not yet available; correct / incorrect; and the app deliberately separates *lesson completed*, *demonstrated skill*, *self-assessed*, *independently assessed* and *official certification* — no styling may make a self-assessment or a practice score look like an official result or a certificate.
5. **Fonts:** free (Google Fonts or system fonts), with **complete Vietnamese diacritics** (ắ, ề, ỗ, ự…) and French characters, comfortable for long texts at 16 px on phones; give system-font fallbacks (the app works offline).
6. **Phone first** (390 px wide): no sideways scrolling, touch targets ≥ 44 px, bottom tab bar kept. Desktop keeps the sidebar.
7. **Respect reduced motion**; animations, if any, are short and optional.
8. **Icons:** keep simple line icons (24 px, 1.75–2 px stroke); you may restyle their colour and weight.
9. No paid fonts, images or libraries; no external images required (decorations in CSS or small inline SVG).

## 6. Quality bar

Premium and calm, readable during 45–60-minute study sessions, French without cliché. Check every text/background pair you specify in both themes and give the contrast ratio. Explain each major choice in one or two sentences.

## 7. What to hand back

**(a) Design system document**
- Principles (3–5) and the mood in a short paragraph.
- Palette: every colour with name, hex, role, and contrast ratios against its backgrounds — light and dark.
- Typography: font families (with the Google Fonts link), scale (h1–h3, body, small, labels), weights, line heights, letter-spacing, French text rules.
- Spacing, radius, border and shadow tokens.
- Components, each with states (default, hover, focus, active, disabled, done/correct/wrong where relevant): buttons (primary, default, small, ghost), cards, tags/status chips, sidebar nav, bottom tab bar, today's plan list, progress bars and week bars, the readiness ladder, the lesson player header, multiple-choice options and feedback panels, flashcards and rating buttons, notices, tables, inputs/selects, the landing page hero.
- Motifs and ornaments: what, where, and where never.
- Do / don't examples.

**(b) CSS tokens, ready to paste**
- Using the **current variable names**: `--bg`, `--surface`, `--sage`, `--primary`, `--on-primary`, `--ink`, `--muted`, `--gold`, `--gold-ink`, `--line`, `--ok`, `--ok-bg`, `--err`, `--err-bg`, `--warn-bg`, `--serif`, `--sans` — plus any new ones you need (for example `--accent`, `--accent-2`, `--radius`, `--radius-sm`, `--shadow`, `--rule`).
- Three blocks: `:root { … }` (light), `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }`, and `:root[data-theme="dark"] { … }`.
- The exact Google Fonts `<link>` (with the Vietnamese subset).

**(c) Mockups**
One self-contained HTML file (inline CSS, no external images) showing, at phone width (390 px), in **light and dark**: the landing page, Today, a lesson step with a correct and an incorrect answer, Journey, and Progress — using the class names above so the CSS can be reused.

**(d) CSS changes beyond tokens**
A list of `selector → change` for rules that need more than new colours (for example `.card` border and radius, `.tag` enamel style, `.nav a[aria-current="page"]`, `.btn.primary`, `.tabbar`, `.hero`, `.p-top`, `.opt.right` / `.opt.wrong`, `.fb`, `.flash`), as CSS.

---

*Attachments: `screenshots/` (phone light 01–13, phone dark 20–22, desktop 30–33) and `current-styles.css` (the full current stylesheet, about 220 lines). In full-length phone screenshots the bottom tab bar appears in the middle of the image: on a phone it stays fixed at the bottom of the screen. The « No French voice is installed » notice in the lesson screenshots appears only on devices without a French voice.*
