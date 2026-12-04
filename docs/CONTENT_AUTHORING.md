# Content authoring guide

How lessons for Weeks 1–3 were written, checked and reviewed. Follow the same process for every new week so quality stays consistent. Look at `content/fr/source/w02d01.js` (a “new material” day) and `w02d06.js` (a review day) as templates, and at `docs/content/week-02.md` for the readable result.

## 1. Before writing a week

1. Read the week’s line in `docs/FRENCH_CURRICULUM.md` and the previous week’s `docs/content/week-NN.md`.
2. Check `docs/content/GRAMMAR_INDEX.md` and `VOCABULARY_INDEX.md`: what learners already know. Don’t re-teach a word with a different meaning; do recycle known words. Vocabulary IDs must be unique across the whole course: Weeks 1–3 define words with short helpers (`n('v-…', …)`), so search for `'v-word'`, not only `id: 'v-word'`; the build stops on a duplicate ID.
3. Check `docs/CHARACTERS.md` for the recurring people and their facts.
4. Plan six days following the weekly cycle:

| Day | Focus | Typical activities (45 / 60 min) |
|---|---|---|
| 1 | New grammar and vocabulary | vocab 6/8 · grammar 12–15/15–19 · pronunciation or numbers 8–11/10–14 · listening 5/7 · production 4–6/6–8 · consolidation 4–5/6–8 |
| 2 | Listening and pronunciation | vocab · short grammar · long listening block (several dialogues, discrimination items, dictations) · speaking/writing · consolidation |
| 3 | Reading | vocab · grammar · reading strategy + 2–3 original texts with annotations and questions · writing · consolidation |
| 4 | Grammar and writing | vocab · grammar · model text to read · planned writing task (with a plan table) · consolidation |
| 5 | Speaking | vocab · grammar for interaction · pronunciation/intonation · listening model · 3–4 speaking role-plays · consolidation |
| 6 | Review and weekly check | no new words · grammar summary + mixed review · listening check · reading check · writing + speaking check · 8–10 item self-check (consolidation) |

Checkpoint weeks (4, 8, 16, 20, 28, 32, 36, 44) review the previous four weeks on day 6; milestone weeks (12, 24, 40, 48) review the whole level.

Targets per session: 8–12 new words (0 on day 6), 15–30 graded exercises, totals ≤ 45 and ≤ 60 minutes (the build fails otherwise).

## 2. Writing a session

Create `content/fr/source/wNNdNN.js`:

```js
const { L, mcq, text, order, match, info, dictation, meta } = require('./_lib');
const vocabulary = [ /* … */ ];
const day = {
  ...meta(4, 1, 'a1', L('English title', 'Vietnamese title')),
  prerequisites: ['fr-a1-w03-d06'],
  outcomes: [{ id: 'o-…', ...L('…', '…') }],
  vocabulary,
  activities: [ /* … */ ],
};
module.exports = day;
```

Helpers (`_lib.js`): `L(en, vi)`; `mcq(id, competency, topic, prompt, options, answerIndex, explanation, extra)`; `text(id, competency, topic, prompt, accepted[], explanation, extra)`; `order(id, competency, topic, prompt, answerTokens[], explanation, shuffledTokens)`; `match(id, competency, topic, prompt, pairs, explanation)`; `info(id, heading, blocks)`; `dictation(id, sentence, explanation, moreAccepted)`; `meta(week, day, level, title)`.

Rules:

- **IDs:** day `fr-a1-wNN-dNN` (from `meta`), steps and activities start with `wNNdNN-`, vocabulary `v-…` unique across the whole course. Never rename a published ID.
- **Bilingual:** every learner-facing string is `L(en, vi)`. French stays French in both. Vietnamese should be natural, using the right register (anh/chị/em, ông/bà) for the situation.
- **Competencies:** `vocabulary`, `grammar`, `listening`, `reading`, `pronunciation` (these are scored). Writing and speaking are self-assessed steps, not exercises.
- **Topics:** every exercise has a `topic`; new topics need a label in `content/fr/source/_labels.js` (QA fails otherwise).
- **Nouns:** `gender`, `article` (`le`, `la`, `l’` before a vowel or mute h, `les` for plural-only words) and `plural`. Proper nouns (countries) use `pos: 'proper noun'` and no plural.
- **Typography in French strings:** space before ? ! : ; and inside « », typographic apostrophe ’, no straight quotes. QA enforces this.
- **Answers:** list every correct variant in `accepted` (e.g. both `vingt et un` and `vingt-et-un`; with and without optional words). Vary the correct option’s position; QA warns above 55% in one position.
- **Level:** exercises use only grammar taught so far. Later structures may appear in examples only if glossed.
- **French culture first (owner’s request, from Week 35):** each session carries real French cultural content — history, regions and landmarks, heritage, food, fashion and beauty, lifestyle and the art de vivre, traditions, savoir-vivre, the French way of thinking and talking — inside the texts and exercises themselves. Facts must be well established and verified; when unsure, leave them out. Record each week’s cultural anchors in its REVIEW_LOG section.
- **Realism:** natural French, realistic situations, correct register (adults use vous with strangers, staff and teachers use vous with adult learners), plausible numbers and places.
- **Audio:** the app reads French with the device’s text-to-speech; write audio prompts that TTS reads well (e.g. `la lettre J` rather than `J`). Don’t build exercises that depend on intonation the TTS may not produce.
- **Writing tasks:** the model answer must pass every hint regex (QA checks); include a learner checklist.
- **Hint regexes:** `\b` only knows ASCII letters, so never put it next to à, é, â… (`\bà`, `\b(âgé)`): it silently never matches. Use `(?<![a-zà-ÿœ])` before and `(?![a-zà-ÿœ])` after instead. QA flags this.
- **Nouns used without an article** (months): `pos: 'noun (month)'` with `gender` but no `article`/`plural`; the card shows “noun” and no article. Countries use `pos: 'proper noun'`.
- **Distractors** are real French words or forms, never invented spellings (learners remember what they see). Intentional errors belong only in `mistakes` tables, which label them as wrong.
- **Times** are written the French way: 9 h, 14 h 30 — not 14:30.
- **Speaking tasks:** a prompt, a spoken question and a model answer; mark one `optional45: true` per session when time is tight.
- **Names:** add new proper names to `content/fr/qa-allow.txt` so the spell-checker accepts them.

## 3. Checking

```bash
node scripts/build-content.js                 # structure, translations, budgets
node scripts/qa-content.js fr-a1-w04-d01      # QA for one day
npm run build                                 # everything, must end with 0 errors
python3 tests/e2e/week.py                     # plays every day with its answer key
```

Investigate every QA warning. Unknown words are usually names (add to `qa-allow.txt`) but can be real typos.

## 4. The AI review pass

Re-read each day as a strict French teacher would, checking: grammar and agreement; spelling and accents; whether every rule stated is true (and its exceptions); register and cultural realism; level fit; IPA; Vietnamese translations; whether all correct answers are accepted and distractors are clearly wrong; answer explanations; continuity with `docs/CHARACTERS.md` and earlier weeks. Past findings in `docs/REVIEW_LOG.md` show the kinds of errors that slip through: wrong generalisations (circumflex on “any vowel”), register slips (tu to an adult learner), story contradictions (characters’ cities and jobs), unrealistic situations (writing to a Vietnamese parent in French), forms taught too early.

Then, at the end of each day’s file:

```js
// AI expert review pass (see docs/REVIEW_LOG.md). Not a qualified human review.
day.reviewStatus = 'published-ai-reviewed';
day.provenance.aiReview = { date: 'YYYY-MM-DD', by: 'Claude (AI acting as French teacher) + automated QA', notes: 'What changed, or “no corrections needed”.' };
```

Add a section to `docs/REVIEW_LOG.md` (one row per day), update `docs/CHARACTERS.md`, rebuild, run the browser tests, and log the batch in `PROGRESS.md`.

## 5. Teacher review

Only a qualified human may set `provenance.humanReview` (`{ name, qualification, date, scope, notes }`). Give the reviewer the generated `docs/content/week-NN.md`, apply their corrections in the source files, and log them in `docs/REVIEW_LOG.md`.

## « Coin culture » (Weeks 1–34)

Weeks 1–34 were written before the culture-first rule, so each of their days has an additive culture corner (owner-approved 2026-12-01). The notes live in `content/fr/source/culture/wNN.js` (one entry per day: a heading, a short EN/VI paragraph quoting French in « », and one or two questions). Each day file calls `require('./_culture')(day)` just before `module.exports`; the helper `content/fr/source/_culture.js`:

- appends the note (`wNNdNN-cc-i1`) and its questions (`wNNdNN-cc-q1`, `-q2`) to the day's **consolidation** activity — not to a new activity, because a day is complete only when every activity is done, and a new activity would send learners who finished it back in the curriculum;
- moves 2 minutes (45 and 60) from the day's longest activity to the consolidation activity, so the day still totals 45 / 60;
- puts each new question's correct answer in the day's least-used position;
- appends a line to the day's `provenance.aiReview.notes`.

To change a corner, edit its entry in `culture/wNN.js`; never renumber its step IDs. Facts must be well established, as everywhere else.

## Cultural stamps (« Le Carnet de France »)

To add a cultural stamp, no UI change is needed:
1. **Art:** the motif must exist in `src/stamp-art.js` (25 designs are already there; a new one is symbol markup only, `currentColor`, viewBox 0 0 100 100, no scripts, links, images, filters or gradients — the unit tests check this).
2. **Entry:** add or enable it in `content/fr/source/_stamps.js` with `status: 'enabled'`, a family, an ink (red, navy, brass), the title in fr/en/vi, a one- or two-sentence note of well-established facts in fr/en/vi, and 2–3 words.
3. **Days:** list real day IDs where the motif is a genuine topic of the lesson. `npm run build` fails on an unknown day or art key. Then update `docs/design/carnet-de-france/CATALOG.md`.

## Placement test items

`content/fr/source/_placement.js` lists the step IDs of the placement test (8 multiple-choice items per level; pass mark 6). The build copies those steps into the page bundle. If you edit or reword one of these steps in a lesson, re-check it as a stand-alone question: with no lesson around it, only one option may be correct. Never change the list's IDs without logging it in `docs/REVIEW_LOG.md`; `tests/engine.test.js` checks that each ID exists, is multiple choice and belongs to its level's weeks.

## Helper scripts

`scripts/authoring/` has the small tools used for this workflow: a plain-text dump of a week for the review pass, reading word counts, a duplicate-vocabulary check, the review stamp, and a one-command definition-of-done check. See `scripts/authoring/README.md`.
