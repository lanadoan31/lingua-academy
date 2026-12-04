# Le Carnet de France — stamp catalogue (2026-12-04)

Source: the owner's design handoff (`preview-all.html`, all 36 designs × 6 ink treatments; `CLAUDE_CODE_PROMPT.md`, the brief).
The handoff also named `README.md`, `catalog.json`, `VALIDATION.md` and reference images; those files were not uploaded, so this catalogue replaces `catalog.json`.

Artwork lives in `src/stamp-art.js` (symbol markup only). Every stamp is drawn by `stampFrame()` (`src/app.js`): double ring, inner guide ring, −8° tilt, « LINGUA · ACADEMY · FRANÇAIS · PARIS · » on a radius-35 path with a per-instance id, symbol in the middle. Ink = `currentColor`, mapped to `--link` (red), `--ink` (navy) and `--gold-ink` (brass), each with its dark-mode value.

## Core collection — existing achievements, new art (IDs, rules and dates unchanged)

| Art | Achievements (engine `STAMPS`) | Ink |
|---|---|---|
| master — Tour Eiffel | collection emblem on « My stamps »; never counted | red |
| first-steps — street lamp + footprints | first-step, first-session | red |
| sessions — Métro | sessions-10/50/100/200/all | navy |
| course — Arc de Triomphe + ribbon | week-1 (no label), part-a1 « A1 », part-a2 « A2 », part-b1 « B1 », part-b2 « B2 », part-delf « DELF » (allowlist; anything else renders blank) | brass |
| words — book + fleur-de-lis | words-50/250/1000 | navy |
| corrections — madeleine | fixed-10/100 | red |
| tests — Louvre + shield | test-target, mock-done | navy |
| writing — postcard + pen | first-writing | brass |
| speaking — café cup + bubble | first-speaking | red |
| regular-study — calendar + croissant | days-7/30/100, goal-1/4/12 | brass |
| locked — dashed rings, dashed Eiffel | every not-yet-earned stamp (plus the text « Not yet » and the requirement) | muted |

## Cultural collection — `content/fr/source/_stamps.js`

Earned once, the first time any listed day is completed. Each day was checked: the motif is a real topic of that day (reading, dialogue, vocabulary or « Coin culture » note).

| Stamp | Family | Mapped days | Why |
|---|---|---|---|
| Notre-Dame de Paris | Paris | W43 D6, W52 D3 | Thu's e-mail about the 2019 fire and 2024 reopening; mock reading test « Notre-Dame and Millau » |
| Le Sacré-Cœur | Paris | W19 D4 | Coin culture « Montmartre » |
| Le Métropolitain | Paris | W9 D1 | Coin culture « the Paris métro » (Guimard entrances) |
| Le Croissant | Café & food | W8 D2, W44 D1 | market listening; the bakery's return |
| La Baguette | Café & food | W51 D2 | radio debate on the baguette |
| La Terrasse | Café & food | W38 D1, W51 D4 | Karim's café terrace; the formal letter about the terrace |
| La Carte postale | Arts & writing | W12 D4 | writing a postcard (+ Coin culture « a postcard from Nice ») |
| Le Livre ouvert | Arts & writing | W13 D3 | books, films and reviews |
| La Lettre | Arts & writing | W24 D4 | « Draft, reread, send: the whole letter » |
| La Conversation | Arts & writing | W41 D1 | connectors of a nuanced argument (débat) |
| Le Théâtre | Arts & writing | W23 D2, W41 D2 | Coin culture « the language of Molière »; Molière's *Le Misanthrope* |
| Le Mont-Saint-Michel | Beyond Paris | W39 D3, W43 D3 | reading on the Mont; hypotheses in a text about it |
| La Lavande | Beyond Paris | W37 D4 | « Marseille and Provence » vocabulary (lavande) |
| Le Château de Versailles | Beyond Paris | W39 D2, W43 D2 | presentation on Versailles; « Versailles and unconfirmed facts » |
| La Bicyclette | Beyond Paris | W4 D2, W9 D5 | Coin culture « le Tour de France »; « city bikes » |
| La Montgolfière | Beyond Paris | W36 D3 | « Made in France »: the Montgolfier brothers, 1783 |

**Drafts — designs kept, not shown in the app, not earnable (no lesson yet):** Un pont sur la Seine, Une rue de Montmartre (W19 D4 already gives the Sacré-Cœur), Le Macaron, Le Camembert, Le Bistrot, La Plume (fountain pen), L'Accordéon, La Côte d'Azur (W12 D4 already gives the postcard), La Fenêtre fleurie. Enable one by adding real day IDs and a note in `_stamps.js`.

Notes are AI-written (`reviewStatus: 'published-unreviewed-ai'`, said under each note) and keep to well-established facts; they wait for a teacher's check like the lessons.

## Design review

- All 36 checked at 88 px and 140 px, light and dark (screens in the session report).
- Fixed in integration: nested groups in *first-steps* and *writing* (the ring lettering was being stroked); « DELF » set at 5.6 px so it fits the ribbon.
- Notes for a later art pass (no change made): the macaron reads a little like a burger at 88 px (draft); the Métro motif is clearer at 140 px than at 76 px.
