# Week 37 — expert review (2026-12-03)
Summary: 10 changes (3 critical, 1 major, 6 minor); 9 items checked and left unchanged on purpose. All six days read step by step (French, rules, IPA, answer keys, Vietnamese, facts, continuity). QA: `node scripts/qa-content.js -w37-` → 0 errors, 0 warnings; all six files load.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w37d01-g-e6 | order | only « Elle écoute de la musique en marchant » | alt « En marchant, elle écoute de la musique » accepted, explanation mentions it | Same tiles make another correct sentence | critical |
| 2 | w37d01-l-dict1 | explanation | « en attendant: two nasal [ɑ̃] » | « en attendant [ɑ̃.n‿a.tɑ̃.dɑ̃]: liaison en‿attendant, then three nasal [ɑ̃] » | en-at-ten-dant has three [ɑ̃] and a compulsory liaison | major |
| 3 | w37d01-c3 | prompt | « Le mot de passe … lundi. » (a changé counted wrong) | « … lundi par Thomas. » + note that « a changé » alone is correct | Intransitive « Le mot de passe a changé » is correct French; par Thomas forces the passive | critical |
| 4 | w37d02-p-i1 | heading | « Two nasals, one liaison » | « Nasals and liaison » | The text (and p-e3) say en‿attendant has three [ɑ̃]; heading contradicted it | minor |
| 5 | w37d03 v-juillettiste | vocabulary | gender m | gender mf, meaning names le/la juillettiste | One form for both genders (brief rule, as v-collegue) | minor |
| 6 | w37d03 v-cycliste | vocabulary | gender m | gender mf, meaning names le/la cycliste | Same | minor |
| 7 | w37d03-r-text3 | Thu’s e-mail | « la mer est à plus de cent cinquante kilomètres » | « … à plus de cent kilomètres » | The nearest coast (Le Tréport/Dieppe) is about 150 km from Paris as the crow flies, so « more than 150 » is not safely true; « more than 100 » is | minor |
| 8 | w37d04 v-savon | example (vi) | « Xà phòng Marseille được làm từ dầu ô liu. » | « Theo truyền thống, xà phòng Marseille… » | Vietnamese dropped « traditionnellement » and stated it as an absolute fact | minor |
| 9 | w37d06-g-e6 | order | only « Elle a appris le français en cuisinant » | alt « En cuisinant, elle a appris le français » accepted | Same tiles make another correct sentence | critical |
| 10 | w37d06-g-i1 | summary table | en revanche « starts a new sentence » | « usually at the start of a new sentence » | Over-absolute: « Lyon, en revanche, est calme » is normal | minor |

## Considered but not changed
- w37d01-g-e7 « En partant tôt, tu ne rates pas l’avion » — present for a general consequence is normal spoken French; kept.
- w37d01 mistakes row « En arrivant à Hanoï, le soleil était déjà chaud » — literary French occasionally tolerates a different subject, but the same-subject rule is the correct school norm at B1; kept.
- w37d01 facts — Lyon-Saint-Exupéry (renamed 2000), Saint-Exupéry born in Lyon 1900, Le Petit Prince 1943, Rhônexpress ~30 min: all correct.
- w37d02 Lyon/Hanoi 13 h / 18 h in July (5 h difference) and the code de la route horn rule (danger only in towns): correct.
- w37d03 tandis que [tɑ̃.di.kə] / [tɑ̃.dis.kə] — both pronunciations are current; note is fair.
- w37d03 Tour de France « arrivée traditionnellement sur les Champs-Élysées » — 2024 ended in Nice, but « traditionnellement » already hedges; Paris Plages since 2002 correct.
- w37d04 mistakes row « une ancienne maison » = former house — a simplification (it can also mean « an old house » in some contexts) but the standard teaching contrast; kept.
- w37d04 dialogue « ma propre grand-mère » — slightly marked, but works as « my very own grandmother » in context; kept.
- w37d05 point commun [kɔ.mœ̃] — traditional standard; many Parisians say [kɔ.mɛ̃]; acceptable for broad IPA.
