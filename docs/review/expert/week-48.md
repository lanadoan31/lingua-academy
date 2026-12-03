# Week 48 — expert review (2026-12-03)
Summary: 4 changes (0 critical, 3 major, 1 minor); 6 items checked and left unchanged on purpose.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w48d01-w1 | hint regex « si + plus-que-parfait » | (si \|s’ils? )[^.;]*(avai\|étai) | …(avais\|avait\|avions\|aviez\|avaient\|étais\|était\|étions\|étiez\|étaient) | « Si nous avions… », « si vous aviez… », « si nous étions… » were not recognised (the stem avai/étai misses avions/aviez/étions/étiez). Exactly the risk flagged in the week's review log. | major |
| 2 | w48d01-w1, w48d06-w1 | hint regex « subjunctive trigger » | ne pense pas qu \| ne crois pas qu \| doute qu | ne pens…pas qu \| ne cro…pas qu \| dout… qu | « Nous ne pensons pas que », « je ne croyais pas que », « nous doutons que » were not recognised. | major |
| 3 | w48d02 (g-entendre-b2) | rule text (en + vi) | « il avait été » [a.vɛ] and « il aurait été » [o.ʁɛ] differ by their first syllable — listen for [a] or [o]. | …sound different from the very start — listen for [a.vɛ] or [o.ʁɛ]. | False as stated: they differ in both syllables ([v] vs [ʁ] is in the second one). | major |
| 4 | w48d04-r-q3 | question stem (en + vi) | « Ce dernier avait unifié les mouvements… » | « Ce dernier avait réuni les mouvements… » | The quoted sentence did not match the text the learner just read (« avait réuni », after the review's own correction). | minor |

## Considered but not changed

- w48d01-g-e2: « Si les patrons … le tarif » — the tarif was refused by the fabricants (silk merchants); « les patrons » (the employers who paid the canuts) is loose but not false in everyday French; left.
- w48d01 vocab example « Les ouvriers demandaient un salaire minimum »: generic sentence about workers, not about the canuts; left.
- w48d05: Bastien paraphrases the Dijon question (« le progrès des sciences et des arts a-t-il rendu les hommes meilleurs ? ») rather than quoting it (« Si le rétablissement des sciences et des arts a contribué à épurer les mœurs »); presented as a paraphrase, acceptable.
- w48d06-g-e4: distractor « avons eu beau » with « trouvions » (tense mismatch) is a fair wrong option.
- w48d02 Vietnamese « vợ anh là Madelon và bạn anh là Gnafron » (anh = Guignol) is slightly ambiguous next to « em » for Linh; understandable, left.
- Facts checked: canut revolt 21 Nov 1831 and its motto, Jacquard looms and ~4 m ceilings, Mourguet (former canut, c. 1808), Gnafron/Madelon, Eugénie Brazier (1921; three stars in two restaurants, 1933), Bocuse her apprentice, Jean Moulin at Caluire 21 June 1943, CHRD 1992, Lumière Cinématographe in Lyon, les Halles h aspiré, Cour des Voraces.
