# Week 32 — expert review (2026-12-03)
Summary: 8 changes (2 critical, 3 major, 3 minor); 8 items checked and left unchanged on purpose.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w32d01-c2 | Text answer key + explanation | « Venez nombreux le 21 juin ! », ___ la bibliothécaire. → only *déclare* | Also accepts *dit*, *annonce*, *demande*. The explanation mentions them (en + vi). | All three are correct, taught verbs in this quote frame (*dit* since A1, *annoncer que* week 19/30, *demander* week 30). The prompt did not restrict the verb. | critical |
| 2 | w32d06-l-d1 | Dialogue, Yuki | « Il ne faut pas que tu gagnes. Il faut que tu sois fière. » | « Tu n’as pas besoin de gagner. Il faut que tu sois fière. » | Same correction as Week 31 #1. *Il ne faut pas que* = « must not ». l-q2 and c7 still match. | critical |
| 3 | w32d01-g-i1 | Mistakes table, row 2 | First cell was a bilingual object, so the learner saw « [object Object] » in the « Not this » column | ‘Fête samedi.’ → ‘La fête a lieu samedi.’. The why-line: « when you retell the news in a sentence, put them back » (en + vi). | Rendering bug, visible to every learner. That cell must be a French string. | major |
| 4 | w32d04-g-i1 | Mistakes table, row 1 | « [object Object] » in both French cells | Copying the article’s sentence (*Créée en 1982 par le ministère de la Culture, la fête a choisi le 21 juin…*) → *La fête existe depuis 1982 ; elle a lieu le 21 juin.* | Same rendering bug. It now shows a real French example of copying vs retelling. | major |
| 5 | w32d04-g-i1 | Mistakes table, row 3 | « [object Object] » in both French cells | Keeping every detail (concerts, cars, cherries) → *Les concerts commenceront à 18 heures, place du marché.* | Same rendering bug. | major |
| 6 | w32d01 v-la-une | Vocabulary | fr « la une » with article « la », shown as « la la une »; plural « unes » | article removed (the headword already carries it); plural « les unes » | The vocabulary list and flashcard showed the article twice. | minor |
| 7 | w32d02-p-e1 | Explanation (en + vi) | dix-huit heures, with the [z] liaison | dix-huit heures [di.zɥi.tœʁ]: the x of dix sounds [z], and the t of huit links to heures | The [z] in *dix-huit* is part of the number’s fixed pronunciation, not a liaison. The link to *heures* is through the [t]. | minor |
| 8 | w32d05-l-d1 | Dialogue, Omar (fr + en + vi) | Je cite le patron : « Omar, tu es un professeur. » | « Omar, tu es un vrai professeur ! » | Bare *tu es un professeur* breaks the être + profession rule the course teaches. With *vrai* the sentence becomes the natural figurative compliment. | minor |

## Considered but not changed

- w32d04 r-text and the w1 model use the passive *seront lues*, which is untaught. It appears only in a reading text and a model (exposure), not in an exercise. Kept.
- The w32d04 model résumé copies « trois lecteurs et une libraire — lit chaque histoire deux fois » almost word for word, against the « own words » rule. These are short factual phrases, so this is not worth rewriting. Kept.
- w32d03 feature « des dizaines de pays la célèbrent ». The real figure is over a hundred countries, so this understates but is not false. Kept. « Le jour le plus long de l’année »: the summer solstice falls on 21 June in 2027. Correct.
- w32d01-s1 « C’était les infos ». Agreement with the singular is the usual spoken form. Kept.
- w32d03-c2 accepts *auront* or *ont*. *Vont avoir* is two words and would not fit a one-word blank naturally. Kept.
- w32d05 Léa « retient sa respiration ». *Retenir son souffle* is more common, but this is correct. Kept.
- Dates checked: 21 June 2027 is a Monday; 5 June 2027 is a Saturday.
- The coin-culture facts (La Gazette 1631 and the Renaudot prize 1926; « Ici Londres » and the Verlaine message; Centre Pompidou 1977, closed 2025, reopening around 2030; Montaigne 1580; colonnes Morris 1868; Camus, Nobel Prize 1957) are correct. They live in `_culture.js`, outside these files.
