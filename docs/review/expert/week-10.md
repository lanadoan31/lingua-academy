# Week 10 — expert review (2026-12-03)
Summary: 4 changes (2 critical, 1 major, 1 minor); 9 items checked and left unchanged on purpose.

Severity follows the brief: a correct learner answer that the app marks wrong counts as critical.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w10d01-g-e8 | order « This jacket, how much is it? » | Only *Cette veste, c’est combien ?* | Also accepts *C’est combien, cette veste ?* (`alts`); explanation mentions it | Same tiles; the right-dislocated order is just as natural (the course itself accepts it in w10d03-g-e5). | critical |
| 2 | w10d02 v-couleur | vocabulary note | « -eur nouns for people are masculine: le vendeur, le professeur » | « -eur nouns for people are masculine forms, with their own feminine: le vendeur / la vendeuse, le professeur / la professeure » (EN + VI) | The old note contradicted Week 2 (*la professeure*) and *la vendeuse* taught in this week. | minor |
| 3 | w10d02-g-e5 | MCQ « des vestes … » | distractor *orangées* | *orangés* | *orangé(e)* is a real adjective (orangey): *des vestes orangées* is correct French, so the question had two right answers. *orangés* is plainly wrong (agreement). | major |
| 4 | w10d03-g-e6 | order « Do you prefer the red or the black? » | One order | Also accepts *Tu préfères le noir ou le rouge ?* | Same tiles, same question, correct French. | critical |

QA after the changes: `node scripts/qa-content.js -w10-` → 0 errors, 0 warnings.

## Considered but not changed

- w10d01 v-veste note (UK vest = *débardeur*, US vest = *gilet*): acceptable simplification (*maillot de corps* also exists).
- w10d02 « orange and marron never change »: the traditional rule, still the norm; *oranges* is sometimes seen but not standard.
- w10d02 [ø]/[œ] rule (open syllable vs before a pronounced consonant, -euse exception): sound at A1; *jeûne*, *neutre* left for later.
- w10d03 French sales facts: twice a year, dates set by the State, four weeks since 2020 — correct.
- w10d03 online price list: all discounts compute correctly (40→28, 35→24,50, 80→40, 60→48).
- w10d04-g-e6 also accepts *le samedi* for « on Saturday »: harmless, correct French (habitual reading).
- w10d04 Linh’s presents and budget match `docs/CHARACTERS.md` (Nam, OL shirt, silk scarf, 100 €). « Lyon, city of silk for centuries » — well established.
- w10d05 *Oui, voici du 43.* — natural in a shoe shop.
- w10d05-c1 / w10d04-c1 matches: only one complete matching is correct.
