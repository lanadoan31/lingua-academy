# Claude Code master implementation prompt — Lingua Academy / Le Carnet de France

You are the senior product designer, frontend engineer and product-minded full-stack engineer working on my existing Lingua Academy web application. Implement the French Edition stamp experience as a cohesive, maintainable feature. Use the assets and requirements in this handoff folder as your input. This is an existing app, not a greenfield project.

## 1. Mission and product intent

Evolve the existing **My stamps** page into **Le Carnet de France**, a collectible French travel notebook. The learner should feel they are discovering France, its language, food, history, architecture and everyday culture, rather than earning generic game badges. Retain the existing achievement functionality while providing a separate cultural collection that can grow with the curriculum. The Eiffel Tower is the master signature, not the repeated centerpiece of every stamp.

Reference materials:
- `references/current-app.webp`: the original My stamps UI in light and dark modes. Preserve its effective information hierarchy, achievement meaning, progress display and existing navigation.
- `references/preferred-vintage-style.webp`: my preferred illustration reference — a vintage Paris postage stamp, warm paper, fine sepia line work, subtle engraved character, recognizable French imagery. Use this for mood and illustration direction, not as an asset to copy or trace.
- `references/core-preview.png`, `core/preview.html`: the original 11-stamp proposal.
- `core/*.svg`: original source assets; `core/svg-code.md` contains individually titled code blocks.
- `expansion/*.svg`: 25 new draft vector designs; `expansion/svg-code.md` contains the sources.
- `catalog.json`: design catalog; draft suggestions, not a database migration or a claim that lessons already exist.
- `preview-all.html`: self-contained comparison of all 36 designs in six color treatments at 88 px.

## 2. Start by inspecting the real app

Read the repository instructions (including CLAUDE.md, if present), package scripts, component structure, theme tokens, navigation, current French curriculum, persistence and stamp/achievement logic. Locate the current My stamps page and relevant tests. Determine whether the app has an actual backend, local storage, IndexedDB, or another persistence mechanism. Identify any existing achievement definitions and saved earned records. Inspect git status before touching files; protect unrelated user edits. If there is an existing branch/PR in progress, do not overwrite its work or assume it is deployed.

Record a short implementation plan and the actual files/modules affected. Make the smallest coherent change using the existing architecture. Prefer existing components and data conventions, not new frameworks. Do not ask me to approve routine low-risk design or code choices; use the requirements below, choose sensible defaults, and continue through local implementation and tests in the current session. Log assumptions. If missing data or integration access blocks a stage, implement the safe available portion, keep the unfinished portion behind a feature flag or documented draft, and explain exactly what remains. Respect the actual Claude Code tool permission policy; this prompt does not grant access or bypass permissions. Pause only if a consequential choice is irreversible, requires credentials/payment, or would risk losing user data.

## 3. Visual design system

Theme: **Carnet de Paris / Le Carnet de France** — sophisticated, elegant, nostalgic, slightly playful, never childish. Warm paper, navy ink, poster red, saffron/brass accents. Strong silhouette, fine engraved line art, subtle printed imperfection, visual consistency. No mascots, cartoon faces, trophies, points-as-coins, gradients, drop shadows, filters or excessive decoration. The central motif is the hero; add a small secondary symbol only when it clarifies the achievement. The reference image has a rectangular perforated edge, but the supplied app stamps use a circular double ring; keep circular stamps as the default for existing achievement cards. If useful, explore a perforated postcard-style frame for an optional larger collection detail view, not as an unapproved wholesale redesign. Avoid dense scenic artwork at 88 px.

| Token | Light | Dark |
|---|---|---|
| Paper/background | #F8F0E1 | #1B2A40 |
| Red ink | #A72F25 | #F4A792 |
| Navy/primary ink | #192B43 | #F8F0E1 |
| Brass ink | #74501D | #E8C88C |

Use or map to the existing theme tokens. Keep CSS semantic (e.g. stamp-ink-primary, stamp-ink-red, stamp-ink-brass). Reuse current color assignments where established. Suggested defaults only: first steps red, sessions navy, course brass, words navy, corrections red, tests navy, writing brass, speaking red, regular study brass. Cultural motifs may use a family color but must remain legible and meaningful without color. Let the existing app's typography control the ring text.

### SVG contract

- Inline SVG, `viewBox="0 0 100 100"`, no raster embeds, external assets/fonts, script, event handlers, gradients, shadows or filters. Use `currentColor` for ink. No remote dependencies, no paid APIs.
- Outer double ring, subtle rotation (reference uses -8 degrees), optional inner guide ring. Text: `LINGUA · ACADEMY · FRANÇAIS · PARIS ·` on a radius-35 circular textPath centred at (50,50). Main stroke widths ~1.5–3.5 units. Design around a compact centre (original brief roughly 30×30; supplied SVGs use a larger centre for visibility). Preserve clearance from the lettering; refine if needed rather than blindly cropping to the initial target. Use minimal detail, rounded strokes and a clear silhouette. The Eiffel Tower should suggest its paired legs, arch, platforms, and antenna in a simplified front view.
- Target 88 px on mobile, verify 76 and 88 px, larger detail view 120–160 px if appropriate. At small size prioritize motif clarity over perfect readability of the decorative perimeter lettering. If necessary use a readable external label, not more tiny lettering.
- **Important:** static SVG IDs repeat when the same badge is rendered multiple times. When converting to framework components, generate instance-safe IDs for the textPath and any referenced definitions (e.g. framework useId, equivalent stable SSR-safe mechanism); ensure href matches. Do not use random IDs during render or shared fixed IDs. Preserve accessibility and hydration. Inline trusted checked-in assets or compile components; do not inject untrusted SVG or arbitrary HTML. Using external `<img>` will not reliably inherit `currentColor` from the parent.
- For the course badge, replace hardcoded A1 with a typed/allowlisted label A1, A2, B1, B2, DELF, only where the existing curriculum has a corresponding level. Ensure DELF fits the ribbon; do not misrepresent internal achievements as official language certifications.
- Locked artwork uses faded dashed rings and no category symbol. Existing locked SVG includes a dashed master Eiffel silhouette; acceptable as a reference, but verify its contrast and visual consistency. Locking must never depend on opacity alone; provide an accessible status and textual requirement.
- Add an accessible label on each meaningful graphic, or mark the SVG decorative if its adjacent card label already provides its accessible name. No duplicate screen-reader announcements.

## 4. Core collection (keep existing semantics)

| Asset | Category | Motif | Proposed behavior |
|---|---|---|---|
| master.svg | Master | Eiffel Tower | Signature/collection identity; not necessarily an additional unlock |
| first-steps.svg | First steps | Street lamp + footprints | Existing first activity / first session milestones |
| sessions.svg | Sessions | Paris Métro | Existing completed session thresholds |
| course.svg | Course levels | Arc de Triomphe + ribbon | Existing A1/A2/B1/B2/DELF milestones |
| words.svg | Words | Book + fleur-de-lis | Existing vocabulary milestones |
| corrections.svg | Corrections | Madeleine biscuit | Existing correction milestones |
| tests.svg | Tests | Louvre + shield | Existing test milestones |
| writing.svg | Writing | Postcard + fountain pen | Existing writing milestones |
| speaking.svg | Speaking | Café cup + conversation bubble | Existing speaking milestones |
| regular-study.svg | Regular study | Calendar + croissant | Existing study consistency milestones |
| locked.svg | Locked | Faded dashed stamp | Not-yet-earned state, no category symbol |

Do not change the original achievement identifiers, thresholds, earned timestamps, totals or progress semantics just because illustrations change. The screenshot mentions first activity, first session, 10 and 50 sessions; treat these as examples from the current design, not permission to invent additional rules. Where an existing implementation differs, preserve actual behavior and document the difference. If one category covers multiple achievement cards, reuse its motif, not new achievement IDs. Distinguish writing from speaking. Preserve existing earned history on upgrade and refresh.

## 5. Cultural expansion — optional second collection

Use a separate tab/segment or section in the existing progress experience: **Achievements / Succès** and **Culture collection / Collection culturelle** (adapt to the app's existing localization). Prefer one compact, responsive collection screen rather than adding a new top-level navigation destination. Keep achievement progress counts separate from culture progress counts. Cultural discoveries must not masquerade as CEFR proficiency or certificates.

The 25 draft SVGs are available now. Their visual notes are in `catalog.json`; use them as a starting point and refine within the same design system. Prioritize the first wave of 10 designs: Notre-Dame, Sacré-Cœur, Croissant, Macaron, Café table, Fountain pen, Postcard, Mont-Saint-Michel, Lavender sprig and Bicycle. Other assets can be shown in the preview/catalog but need not be enabled as earnable until suitable curriculum content exists. A few expansion motifs intentionally resemble core imagery (e.g. croissant, postcard, Métro); use distinct cultural IDs and purpose, and avoid redundant unlocks if the same asset already works well. The 25 are design options, not a mandatory 25 active achievements.

| Family | Motifs |
|---|---|
| Paris & Landmarks | Notre-Dame, Sacré-Cœur, Seine bridge, Montmartre street, Art Nouveau Métro |
| Café & Food | Croissant, Macaron, Baguette, Camembert, Café table, Bistro awning |
| Arts, Writing & Learning | Fountain pen, Postcard, Open book, Letter envelope, Dialogue, Theatre masks, Accordion |
| France Beyond Paris | Mont-Saint-Michel, Provence lavender, Versailles, Riviera parasol, Bicycle, Hot-air balloon, Shuttered village window |

Long-term options (not additional supplied SVGs): Eiffel Tower, Louvre, Arc de Triomphe as culture variants, old map, theatre poster, wine/grape culture (educational only), regional train/ticket, more regional food, architecture and history. Avoid introducing unverified claims about cultural objects. Keep motifs representative, not exhaustive.

### Proposed unlock logic (subject to real curriculum)

- Unlock a cultural stamp when the learner successfully completes a lesson/unit explicitly tagged with the matching cultural topic, or a deterministic curated cultural milestone. Example: café conversation → café table; pastry vocabulary → macaron; Paris landmarks lesson → Notre-Dame; regional travel lesson → Mont-Saint-Michel. These are illustrative mappings, not current lesson IDs.
- Use stable lesson IDs/tags and stable stamp IDs, never match translated display text. One first qualifying completion earns one stamp; repeats or retries must not duplicate it. Persist earned state and first earned timestamp using the app's existing persistence architecture. Avoid awarding merely for opening a card.
- If the existing curriculum lacks these topics or completion events, ship the visual catalog in a feature-flagged/draft state; do not fabricate earned records or create nonfunctional unlock criteria. Connect only valid available mappings. Future lesson creation is separate scope unless needed and already supported by the app.
- Each earned cultural stamp can unlock a short bilingual note: French title, 1–2 short factual French sentences, English translation, 2–3 useful vocabulary words (optional). Match the learner's level where available. Store as reviewed local/static content or in existing lesson content; no paid AI API or mandatory runtime generation. Verify facts from reliable sources before publishing; leave unreviewed facts in draft. Example structure: `titleFr`, `titleEn`, `factFr`, `factEn`, `vocabulary[]`, `sourceUrl?`, `reviewStatus`.
- Do not make stamps expire, remove earned stamps for missing study days, or gate core learning behind collecting. Consider seasonal collections or themed CEFR groupings later. Do not imply every CEFR level has a fixed cultural theme; use that idea only if the real curriculum supports it.

## 6. UX requirements

- Preserve current progress screen, top-level navigation and existing learning stats. Add culture discovery as a separate collection view with its own earned/available count.
- Use the existing card grid (two columns on typical mobile, adaptive desktop), with 88 px stamps, localized short title, concise requirement/description, earned date if already earned, and explicit locked state. Do not introduce horizontal scrolling at 320 px. Keep comfortable touch targets, focus indicators and keyboard-operable actions.
- Group cultural stamps by family. A learner can see what is available, what is earned and how to earn it. For locked cultural stamps, prefer faded placeholder with title and a short unlock hint; optionally hide motif only if the existing UI supports discovery. Do not display unavailable draft assets as obtainable stamps. Empty states explain what to study next if a mapped lesson exists.
- Selecting an earned stamp may open an accessible existing modal/detail pattern with larger illustration, French/English cultural note, vocabulary and earned date. Selecting a locked stamp may show requirement or link to a real mapped lesson, but no fake action. Do not break browser back or keyboard navigation. Focus restoration, escape dismissal, reduced-motion support.
- Match existing bilingual settings and translations; do not hardcode two languages in all UI labels if localization conventions differ. French naming should be natural. Retain original wording if already approved; add proposed strings through localization resources. Do not change other language editions (English/Chinese/Dutch) outside shared bug fixes needed by this feature.
- If the app is a PWA, retain offline access to already cached content/stamps and existing service worker update behavior. Do not add external assets or runtime requests just to display stamps. Follow existing offline persistence/sync policy; do not invent a new sync backend.

## 7. Architecture / data model guidance

Adapt the following conceptual schema to the real codebase; do not create parallel infrastructure if an equivalent already exists.

```ts
type StampCollection = 'achievement' | 'culture';
type StampFamily = 'paris-landmarks' | 'cafe-food' | 'arts-learning' | 'regional-france';
// Stable IDs; assets separate from achievement records.
type StampDefinition = {
  id: string;
  collection: StampCollection;
  categoryOrFamily: string;
  assetKey: string;
  titleKey: string;
  descriptionKey: string;
  inkToken: 'primary' | 'red' | 'brass';
  enabled: boolean;
  unlockRule?: { type: 'lesson-completion'; lessonIds: string[] } | { type: 'existing-achievement'; achievementId: string };
  cultureContentId?: string;
};
type EarnedStamp = { stampId: string; earnedAt: string; /* existing learner/user scope */ };
```

Keep core artwork registry separate from existing achievement definitions. Use a typed asset map and stable IDs for expansion. If storage is local, version any necessary additive migrations, preserve existing progress and avoid reset on upgrade; if backend, follow existing authenticated user-scoped constraints and uniqueness rules, with idempotent updates. Use existing lesson-completion events and avoid repeated side effects on render. Do not add new database infrastructure, secrets, dependencies or API costs without necessity. If changing persisted schema, add tests for upgrading data and rollback compatibility; never delete or reset production data.

## 8. Delivery phases

Phase 0: repo audit, asset inspection, list existing achievement IDs and persistence mechanism, identify existing completion hooks. Document assumptions and mismatches.

Phase 1 (implement now): integrate core stamp artwork into current UI; preserve status and existing progress; parameterize course labels; ensure inline SVG ID uniqueness, theming and responsive layout. Add visual regression checks where practical.

Phase 2 (implement safe foundation now): create culture catalog and localized labels; wire draft artwork registry and responsive grouped collection UI behind existing feature flag/config pattern if content is not yet ready. Enable only stamps with real verified mappings; add locked and earned detail behavior. Implement idempotent unlocks using existing completion flow if feasible. No artificial lesson records.

Phase 3: add first-wave verified cultural notes and mapped curriculum content only if repository already supports these and actual facts can be verified. Leave remaining catalog assets ready for incremental activation. Avoid generating the whole curriculum or changing unrelated languages as part of this task. Future seasonal sets and optional perforated detail frame remain backlog.

Phase 4: run the project's actual lint, type checks, tests, production build and applicable UI checks; resolve in-scope failures. If tooling is absent, record manual checks performed and exact unverified items. Review git diff. Do not deploy, merge, push, or modify live data unless I specifically authorize it; provide a ready-to-review implementation in the current working branch/worktree. If you have access to a local app preview, start it using existing scripts and capture screenshots; do not claim to have tested a browser if you could not.

## 9. Acceptance criteria / test matrix

| ID | Scenario | Expected result |
|---|---|---|
| AC01 | Existing learner opens My stamps after update | Previously earned achievements, dates, counts and thresholds unchanged; new artwork appears |
| AC02 | All core categories render | Correct French motif; writing and speaking distinct; master not accidentally counted |
| AC03 | Course levels | Valid labels A1/A2/B1/B2/DELF fit where applicable; no hardcoded A1 for other levels |
| AC04 | Repeated same stamp on one page | SVG IDs unique per instance; each curved text reference resolves to its own path |
| AC05 | Theme switching | Palette updates through currentColor; all earned art and labels readable; no color-only status |
| AC06 | 320/390 px mobile and desktop | No overlap/overflow; motifs legible at 76–88 px; 88 px default, readable localized labels |
| AC07 | Locked core or culture stamp | Faded dashed visual, explicit locked state and valid requirement; no false earned date |
| AC08 | Eligible mapped lesson completed | Matching culture stamp earned once and persisted; achievement counts unaffected except existing achievement rules |
| AC09 | Repeat completion / reload / retry | No duplicate cultural award, original earned date retained, progress stable |
| AC10 | Unmapped/draft content | No accidental award or misleading earnable UI; unavailable mappings documented |
| AC11 | Open cultural detail | Accessible detail, reviewed bilingual fact if present, relevant lesson link if available |
| AC12 | Locale switch | Labels and facts obey actual French edition language/localization conventions; other languages unchanged |
| AC13 | Keyboard/screen reader/reduced motion | Clear focus, usable controls, appropriate labels, no reliance on animation/color alone |
| AC14 | Offline/refresh if PWA | Existing saved stamps remain available under existing offline policy; no external stamp dependencies |
| AC15 | Security/build | No SVG scripts, external hrefs, unsafe HTML, errors introduced by new work, or secret exposure |
| AC16 | Existing user data upgrade | Additive change preserves all existing learner history and user boundaries; migration tested if needed |

## 10. Final report back to me

Return a concise but specific report: (1) implemented vs draft/backlog, (2) files/modules changed, (3) actual tests with results including any pre-existing failures, (4) light/dark mobile and desktop screenshots or preview link if available, (5) exact existing lesson-to-culture mappings and disabled ones, (6) assumptions and deviations from this brief, (7) any next action requiring my explicit permission. Include how to run the app locally and how to add a new cultural stamp without modifying the UI component. Do not ask me for one-by-one approval of all 25 stamp designs; show a grouped comparison and make reasonable design refinements. Do not claim GitHub checks passed, a deployment is live, or production was updated unless verified.

Start now with the repository audit, then implement the safe phases in order. Continue through testing and a final report without waiting for routine feedback.
