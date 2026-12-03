# Week 14 — expert review (2026-12-03)
Summary: 12 changes (7 critical, 3 major, 2 minor); 12 items checked and left unchanged on purpose.

Scope: content/fr/source/w14d01.js … w14d06.js, every step. QA after editing: `node scripts/qa-content.js -w14-` → 6 days, 0 errors, 0 warnings; all six files load.

The être-verb teaching (pairs, agreement like an adjective, mixed group → masculine plural, no agreement with avoir, l’avion est parti / a décollé, la veille / le lendemain, no article after devenir) is accurate. The “critical” rows are all correct learner answers that the key would have marked wrong (other word orders, other standard question forms); no wrong French was being taught.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w14d01-g-e7 | order “We stayed in Lyon during the holidays.” | One order | Also *Pendant les vacances nous sommes restés à Lyon* | Same tiles, correct French. | critical |
| 2 | w14d04-g-e6 | order “The next day, we went up to Fourvière.” | One order | Also *Nous sommes montés à Fourvière le lendemain* | Same tiles, correct French. | critical |
| 3 | w14d05-g-e4 | order “Where did you go, sir?” | One order | Also *Monsieur, où êtes-vous allé* | Vocative first is equally correct and polite. | critical |
| 4 | w14d06-g-e6 | order “The next day, she left again.” | One order | Also *Elle est repartie le lendemain* | Same tiles, correct French. | critical |
| 5 | w14d05-g-e2 | text “Ask Léa: How long did you stay?” | 3 answers | + *Combien de temps tu es restée ?*, *Tu es restée pendant combien de temps ?*, *Pendant combien de temps es-tu restée ?*, *Pendant combien de temps est-ce que tu es restée ?* | Question word first without inversion is standard spoken French (accepted elsewhere, e.g. *Où tu vas ?* week 9); *pendant combien de temps* is correct and the lesson itself says pendant is possible. | critical |
| 6 | w14d06-c10 | text “Ask (to a man): How long did you stay?” | 3 answers | same four additions (masculine) | Same reason as 5. | critical |
| 7 | w14d05-c2 | text “Where did you go?” (to a male friend) | 3 answers | + *Où tu es allé ?* | Same reason as 5. | critical |
| 8 | w14d03-g-e1 | mcq « Ma grand-mère … née en 1950. » | Distractor *était* | Distractor *es* | *Ma grand-mère était née en 1950* is a grammatical pluperfect, so the item had two possible answers (the AI pass had already removed *j’étais né* elsewhere for the same reason). | major |
| 9 | w14d06-c6 | mcq « Antoine de Saint-Exupéry … né à Lyon. » | Distractor *était* | Distractor *es* | Same reason as 8. | major |
| 10 | w14d06-l-d1 | Mme Petit’s holiday (Monday) | « Nous sommes partis samedi et nous sommes restés six jours… Nous sommes rentrés hier soir. » | « Nous sommes partis mardi… » (EN Tuesday, VI thứ ba) | Leaving on a Saturday and coming back “yesterday” (Sunday) is either 1 or 8 days, not six; Tuesday → Sunday gives the six days the question tests. Answers unchanged; `docs/CHARACTERS.md` (“six days”) still true. | major |
| 11 | w14d02-g-i1, w14d02-p-i1 | liaison rule | « est, sont and suis link… », « …is pronounced and joins the next word » | « usually link… », « …is usually pronounced… These liaisons are optional, but very common, especially after est. » (EN + VI) | Liaison after être forms is facultative (often absent after *suis* in everyday speech); stated as absolute before. | minor |
| 12 | w14d03 v-pilote | vocabulary entry | gender m, “pilot” | gender mf, “pilot (le pilote, la pilote)” (EN + VI) | One form for both genders (the example is *Elle est pilote*), per the brief’s mf rule. | minor |

## Considered but not changed

- w14d02 l-d1 Sofia lands at 21 h and is home at midnight (Rhônexpress + metro) — slow but possible on a late evening; the story says she got home late.
- w14d05-s1 / s4 prompt audio « Vous êtes parti… », « Tu es déjà parti… » — masculine spelling, but parti / partie sound the same in audio; speaking tasks are not graded.
- w14d01 être verbs: transitive uses with avoir (*j’ai monté la valise*) are not mentioned — appropriate to leave for later at A2.
- w14d01 « About fifteen verbs, mostly verbs of movement » — fair (pronominal verbs come in week 17).
- w14d03 « En 1870, la famille est venue à Lyon » — *s’est installée* would be more idiomatic but reflexives are not yet taught; correct as it stands.
- w14d03 « Il a adoré les avions » — passé composé for a lasting liking is slightly marked; imparfait comes next week. Acceptable.
- w14d04 « Ils sont arrivés le samedi à 11 h 15 et je suis allé chercher mes parents à la gare » — order of clauses slightly loose but natural in speech.
- w14d05 « Je suis resté pour une semaine » as an error — right for a past stay (pour is for an intended duration: *je pars pour une semaine*).
- w14d05 l-d1 Chloé « nous sommes montés à Montmartre » — masculine plural for a mixed group, correct.
- Facts checked: Lumière brothers (Besançon 1862/1864, Lyon 1870, cinématographe 1895, 28 December 1895 public screening, deaths 1948/1954); Saint-Exupéry (Lyon 1900, Le Petit Prince 1943, lost July 1944, airport renamed 2000); Rhônexpress airport–Part-Dieu; Fourvière funicular; Bastille cable car in Grenoble; 18 January 2027 a Monday; 25 December 2026 a Friday.
- IPA checked: [i.lɛ], [il sɔ̃], [ʒə sɥi.z‿a.le], [ɛ.lɛ.t‿a.ʁi.ve], [ɑ̃.n‿a.vɑ̃s], [lɑ̃d.mɛ̃], [vɛj], [pe.i.zaʒ], [suv.niʁ], [a le.tʁɑ̃.ʒe] — correct.

## Coin culture (outside the files this review may edit — noted only)

Napoléon (Ajaccio 1769, Emperor 1804, Code civil 1804); Joséphine Baker (Panthéon 2021, cenotaph, buried in Monaco); Saint-Exupéry statue on a column at place Bellecour; Chenonceau over the Cher, « château des Dames »; Corsica « île de Beauté », maquis, GR 20; Panthéon inscription and names. No errors found.
