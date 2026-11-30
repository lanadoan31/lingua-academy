# Content review log

Every batch of lessons goes through three checks before it is published:

1. **Structural validation** (`scripts/build-content.js`): IDs, translations, answers, minutes within the 45/60 budgets.
2. **Automated QA** (`scripts/qa-content.js`, report in `docs/QA_REPORT.md`): Hunspell spelling in French, British English and Vietnamese; French typography (space before ? ! : ;, typographic apostrophes); every accepted answer is graded correct by the app’s own grader; dictation audio matches its answers; noun article ↔ gender; model answers pass their own writing hints; labels exist for every topic; answer positions are balanced.
3. **AI expert review pass**: Claude re-reads each lesson acting as a demanding French teacher — grammar, spelling and accents, natural usage and register, level fit, explanations, Vietnamese translations, and continuity of characters across days. Corrections are listed below.

Status labels: `published-unreviewed-ai` → `published-ai-reviewed` (after steps 1–3) → teacher-reviewed (only when a qualified human signs off in `provenance.humanReview`). An AI reviewing its own writing shares its blind spots; this log does not replace a human teacher.

## Week 1 — First contact with French (2026-11-29)

Days 2–6 authored in this batch; Day 1 existed and was reviewed alongside them.

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Greetings and introductions | 34 | No linguistic errors found. Rebalanced two multiple-choice answer positions. |
| 2 The alphabet | 30 | Circumflex appears on a, e, i, o, u (not “any vowel”). Capital letters: “L majuscule”. Added warning that French u [y] is not Vietnamese “ư”. Rephrased a Vietnamese request written as an unpunctuated question. |
| 3 First dialogues | 25 | The un/une tip wrongly tied the article to the person’s sex; it follows the noun’s grammatical gender. Clarified “voici”. Rebalanced answers (59% in one slot). |
| 4 Être and a short introduction | 25 | Continuity: Linh is from Hanoi (was Ho Chi Minh City here, Hanoi elsewhere). |
| 5 Meeting people | 20 | Register: in a professional first meeting, “Moi de même” replaces “Moi aussi”. French spellings Hué / Hanoï in answer options. |
| 6 Review and check | 29 | Continuity: Linh is a student, not a nurse. “Da Nang” spelling, with Danang / Đà Nẵng accepted in dictation. Rebalanced answers (74% in one slot). |

Known limits for this batch: pronunciation and intonation exercises rely on the device’s text-to-speech voice; speaking and writing are self-assessed against models and checklists.

## Week 2 — Personal identity (2026-11-29)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Avoir, numbers 0–20, age | 26 | IPA of un changed from conservative [œ̃] to the usual [ɛ̃] (with a note), matching what learners hear. Age hint now accepts digits. |
| 2 Nationalities and countries | 22 | Country names made proper nouns: flashcards would have shown a “les —” plural. Removed a past-tense example (taught in week 13). A review item used 22 before numbers above 20 are taught. |
| 3 Jobs | 19 | Made the note on feminine job titles historically precise (government guidance 1998, Académie française 2019). |
| 4 Numbers to 69 and a profile | 23 | Form exercises were filed under writing, which is never scored; now vocabulary. Continuity: Tuan’s form moved from Lyon to Nantes. |
| 5 Getting to know someone | 17 | Cultural realism: asking a new colleague’s nationality, job and number in a row is abrupt in France, so the task is now framed as filling in a welcome form. Continuity: the tandem partner was “Thomas”, already an office worker in week 1; renamed Bastien. |
| 6 Review and check | 27 | Checked against the new character list (docs/CHARACTERS.md); no corrections. |

New this batch: docs/CHARACTERS.md, a list of recurring characters and their established facts, checked in every review pass.

## Week 3 — Objects and surroundings (2026-11-29)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Gender and articles | 21 | Mme Dubois said “s’il te plaît” to an adult student; she uses vous with her class (week 1). Empty table header and a mislabelled vocabulary ID fixed. |
| 2 Plurals (listening) | 21 | Empty table header fixed. Liaison transcriptions and gens / personnes checked. |
| 3 A home (reading) | 17 | Automated QA caught missing French spaces before colons in the gender-endings table. Garbled spelling note on appartement rewritten. Flat-share advert listed three bedrooms for three flatmates plus a free room; now four. “la toilette” replaced by “la fourchette” as an -ette example (avoids confusion with les toilettes). Answer positions rebalanced (79% → 43%). |
| 4 Irregular plurals and writing | 15 | Realism: the model email had Linh writing to her Vietnamese mother in French; she now writes to her friend Chloé, ending with “Bisous” and a register note. Answer positions rebalanced (86% → 43%). |
| 5 At the flea market (speaking) | 15 | No corrections needed. |
| 6 Review and check | 25 | Checked against the character list; no corrections. |

Process note: answers had drifted towards the second option; positions are now varied while writing, and the QA check remains the backstop.
