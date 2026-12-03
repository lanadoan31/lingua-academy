# Week 11 — expert review (2026-12-03)
Summary: 11 changes (6 critical, 1 major, 4 minor); 9 items checked and left unchanged on purpose.

Severity follows the brief: a correct learner answer that the app marks wrong counts as critical.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w11d01 v-prochain | vocabulary note | « After the noun for time: la semaine prochaine. » | After the noun for the next week / month / year / day counted from now (*la semaine prochaine, lundi prochain*); before the noun = next in a series (*la prochaine fois*) (EN + VI) | *La prochaine fois* is also « time », so the rule as written was false for a very common phrase. | minor |
| 2 | w11d01 v-nouvelan | vocabulary note | « The evening of 31 December = le réveillon. » | *le réveillon du Nouvel An*; on 24 December *le réveillon de Noël* (EN + VI) | *Réveillon* alone is ambiguous: Christmas Eve dinner is also a réveillon. | minor |
| 3 | w11d01-g-e7 | text « What are you going to do tomorrow? » | 4 answers | adds *Demain, tu vas faire quoi ?* | Same structure as the already accepted *Tu vas faire quoi demain ?*, with the time fronted. | critical |
| 4 | w11d02-g-i2 | weather table | « il fait + adjective » with *il fait 5 degrés* in the examples | « il fait + adjective (or a temperature) » (EN + VI) | *5 degrés* is not an adjective. | minor |
| 5 | w11d02-g-e7 | order « Tomorrow the weather is going to be nice » | One order | Also accepts *Il va faire beau demain.* | Same tiles, correct. | critical |
| 6 | w11d03 v-attention | example sentence | *Attention, la porte est fragile !* | *Attention, le bus arrive !* (EN + VI) | A « fragile door » is not something a French speaker says; the new example uses known words and a real situation. | major |
| 7 | w11d04-g-e7 | order « Unfortunately, I’m not free on Friday » | One order | Also accepts *Je ne suis pas libre vendredi, malheureusement.* | Same tiles; adverb at the end is natural and correct. | critical |
| 8 | w11d05-g-e3 | text « Sorry, I’m late! » | *Désolé(e), je suis en retard !* | adds *Pardon, / Excuse-moi, / Excusez-moi, je suis en retard !* | All three are standard ways to say « sorry » here; *pardon* and *excusez-moi* are taught from Week 1 and Week 9. | critical |
| 9 | w11d05-g-e6 | order « Shall we meet in front of the station at 8? » | One order | Also accepts *On se retrouve à 20 h devant la gare ?* | Same tiles, equally natural. | critical |
| 10 | w11d06-l-d1 glossary | Vietnamese for *au premier étage* | « ở tầng một (trên tầng trệt, le rez-de-chaussée, một tầng) » | « ở tầng một — tức một tầng phía trên tầng trệt (le rez-de-chaussée); ở miền Bắc Việt Nam thường gọi là tầng 2 » | The old wording was garbled, and in northern Vietnamese counting *tầng một* is the ground floor. | minor |
| 11 | w11d06-g-e5 | order « It’s going to snow tomorrow » | One order | Also accepts *Demain(,) il va neiger.* | Same tiles, correct. | critical |

QA after the changes: `node scripts/qa-content.js -w11-` → 0 errors, 0 warnings.

## Considered but not changed

- w11d01-g-e6: *Je vais au cinéma* can also refer to the near future with a time word, but out of context the explanation (present) is right.
- w11d01 dates: Monday 4 January 2027 and Thursday 31 December 2026 are the right weekdays; Kenji’s concert on Friday 18 December 2026 too.
- w11d02 « un [œ̃] → [ɛ̃] for most speakers in France »: correct as a description of current northern usage.
- w11d03 imperative rule (-er verbs and *aller* lose the -s): the *vas-y / manges-en* exception is for later weeks.
- w11d03 sign texts (*Ne pas toucher, Interdit aux chiens, Merci de ne pas parler au conducteur*): authentic.
- w11d04 *Je viens de Hanoï* (not *d’Hanoï*): both are used; *de Hanoï* is the more common choice with this foreign name.
- w11d05-c1 match: *Tu arrives quand ? — À 19 h* is also possible, but then *À quelle heure ? — Dans dix minutes* is not a good answer, so only one complete matching works.
- w11d06-w1 model: a picnic in the Parc de la Tête d’Or in midwinter with sunglasses is odd for the story’s season but the task is « an event » in general; left.
- w09d06 dialogue Vietnamese « Ở tầng hai » for *au deuxième étage*: a literal dialogue translation, now explained in the w09d03 annotation; left.
