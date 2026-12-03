# Week 09 — expert review (2026-12-03)
Summary: 9 changes (5 critical, 1 major, 3 minor); 9 items checked and left unchanged on purpose.

Severity follows the brief: a correct learner answer that the app marks wrong counts as critical, even when it is a less common word order.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w09d01-g-e9 | order « Where are you going? » | Only *Tu vas où ?* accepted | Also accepts *Où tu vas ?* (`alts`); explanation mentions it | Same tiles, correct informal spoken French (question word first, no inversion), like *D’où tu es ?* accepted in Week 1. | critical |
| 2 | w09d01-g-i2 | rule « à + town » | « With a town, just à » | « With a town, normally just à » (EN + VI) | Towns with an article take au / à la (*au Havre, au Mans, à La Rochelle*); « normally » keeps the rule true without loading the learner. | minor |
| 3 | w09d02-l-i1 | French r description | [ʁ] made « where you say [ɡ] », then « a little further back » | « a little behind where you say [ɡ] » (EN + VI) | [ʁ] is uvular, [ɡ] velar; the first clause contradicted the second. | minor |
| 4 | w09d02-g-i2 | ordinal rule | « add -ième to the number … drop the -e » (presented as the whole rule) | Adds « Two small changes to learn later: cinq → cinquième, neuf → neuvième » (EN + VI) | The rule as stated produces *cinqième, neufième*. | minor |
| 5 | w09d03-g-e7 | order « between the bank and the pharmacy » | Only one order of the two places | Also accepts *… entre la pharmacie et la banque* | Same tiles, same meaning, correct French. | critical |
| 6 | w09d03-r-t2 a-etage | Vietnamese note on *au deuxième étage* | « ở tầng hai » | « tầng thứ hai phía trên tầng trệt (le rez-de-chaussée); ở miền Bắc Việt Nam thường gọi là tầng 3 » | In northern Vietnamese counting the ground floor is tầng 1, so « tầng hai » = French *premier étage*; the old note taught the wrong floor. | major |
| 7 | w09d04-g-e7 | order « There is no cinema in my neighbourhood » | One order | Also accepts *Dans mon quartier(,) il n’y a pas de cinéma.* | Same tiles; fronting the place is natural and correct (commas are ignored by the grader). | critical |
| 8 | w09d05-g-e5 | text « Is it far? » | *C’est loin ? / Est-ce que c’est loin ?* | adds *Est-ce loin ?* | Inversion is correct (formal) French and was taught in Week 7. | critical |
| 9 | w09d06-g-e5 | order « I go to work by metro » | One order | Also accepts *Je vais en métro au travail.* | Same tiles; correct and natural. | critical |

QA after the changes: `node scripts/qa-content.js -w09-` → 0 errors, 0 warnings.

## Considered but not changed

- w09d01 « Never write à le / à les » — true for articles; the pronoun case (*à le faire*) is outside A1 and the heading says « à + the article ».
- w09d01 dialogue *la bibliothèque du Conservatoire* uses *du* before Day 3: exposure in a dialogue, allowed.
- w09d02-c2 also accepts *Tournez à droite.* although the prompt says « present »: harmless, it is correct French for « Turn right ».
- w09d02 Lyon route: rue de la République does run from the Hôtel de Ville area to Place Bellecour; Louis XIV statue in the middle — correct. « dix minutes » is a little short (about 15 min on foot) but plausible as a rough answer.
- w09d03 Lyon facts (Rhône = fleuve, Saône = rivière; Presqu’île; Vieux-Lyon across the Saône; Fourvière + funicular; metro lines A–D) — correct as of 2026.
- w09d03-w1 model « près de la maison » after « mon immeuble »: *la maison* = home is acceptable; left.
- w09d04 « Entre les immeubles, il y a des traboules » — traboules run through buildings and courtyards; the annotation says so; the sentence is a simplification, not an error.
- w09d04-c1 match: *C’est → un marché* and *Il y a → des magasins* are also grammatical, but *Ce sont* can only take *des magasins*, so only one complete matching exists. Left.
- w09d05-g-e6 order: *Où est l’arrêt de bus, excusez-moi ?* is possible but unusual; not added.
