# Week 20 — expert review (2026-12-03)
Summary: 11 changes (1 critical, 6 major, 4 minor); 9 items checked and left unchanged on purpose.

All six days read step by step. avoir mal à + article (au / à la / à l’ / aux), être malade, depuis, devoir (forms, [dwa] / [dwav]), il faut / il ne faut pas, the modal toolbox, conseiller and the pharmacy language are taught correctly. QA after editing: `node scripts/qa-content.js -w20-` → 0 errors, 0 warnings; all six source files load.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w20d03-r-text1 | reading « Contre le rhume : cinq conseils », tip 5 | *La gorge ou les oreilles ont très mal depuis trois jours ?* | *Vous avez très mal à la gorge ou aux oreilles depuis trois jours ?* (word count 78 → 80) | Wrong French, and it contradicts the week’s main rule: a body part does not « have pain »; the person *a mal à* the body part. r-q3 still matches. | critical |
| 2 | w20d06-g-e4 | checkpoint MCQ | *Après la promenade, Max a mal … pattes… euh, … jambes !* | *Après la longue promenade, Max a mal … pattes !*; explanation says a dog has *pattes* (EN/VI) | Max is a dog: *pattes* is the right word (week 17 already corrected *à quatre pieds* to *à quatre pattes*). The self-correction taught the opposite. | major |
| 3 | w20d06-w1 | writing model | *Quand tu vas mieux, on visite le Vieux-Lyon ensemble ?* | *Si tu vas mieux samedi, on visite le Vieux-Lyon ensemble ?* | *quand* + future meaning needs the futur simple (*quand tu iras mieux*), not yet taught; *si* + present is correct and in level. The « on visite » hint still matches. | major |
| 4 | w20d04-g-e1 | MCQ prompt | *L’ascenseur est en panne : nous … monter à pied.* | same + « (obligation) » (VI « (bắt buộc) ») | *nous pouvons monter à pied* is also correct and natural; the item needs the meaning cue (as g-e2 already has « (impossible) »). | major |
| 5 | w20d04-c3 | MCQ prompt | *Review from day 3: … se laver les mains souvent.* | *Review from day 3 — a rule for everyone: …* (VI updated) | Distractor *Il doit se laver les mains souvent* (« he must wash his hands often ») is correct French; the prompt must say a general rule is wanted. | major |
| 6 | w20d01-g-e9 | order « My back has hurt since yesterday » | Only *J’ai mal au dos depuis hier* | Also accepts *Depuis hier j’ai mal au dos* (`alts`) | Fronting *depuis hier* is equally correct (the day-1 writing model itself starts *Depuis lundi, j’ai mal au dos*). | major |
| 7 | w20d06-g-e7 | order « You must not go out with a fever » | Only *Il ne faut pas sortir avec de la fièvre* | Also accepts *Avec de la fièvre il ne faut pas sortir* (`alts`) | Same tiles, correct and natural order (cf. the reading *Il ne faut pas faire de sport avec de la fièvre* / *Avec de la fièvre, il faut…*). | major |
| 8 | w20d04-r-model | Minh’s message | *À lundi, je vais mieux, c’est sûr !* | *À lundi : je vais aller mieux, c’est sûr !* (word count 66 → 67) | Present tense for a future change of state reads oddly; futur proche (week 11) is the natural form. | minor |
| 9 | w20d02 pronunciation info | « One sound for three forms » | *ils doivent is [dwav] — the only spoken difference in the singular family* | *only ils doivent sounds different: [dwav]* (VI updated) | The old wording was confusing (*doivent* is plural, not part of a « singular family »). | minor |
| 10 | w20d01 grammar info | « Pain speaks with à » | *depuis (week 11)* | *depuis (week 12)* (VI updated) | depuis is taught in W12 D1 (GRAMMAR_INDEX `g-present-depuis`, VOCABULARY_INDEX). | minor |
| 11 | w20d06-g-e4 | explanation | *à + les → aux.* | *à + les → aux: aux pattes (a dog has pattes, paws — week 17).* (VI updated) | Supports change 2; *patte* was glossed in week 17 only. | minor |

## Considered but not changed

- w20d04 vocabulary *Je m’excuse pour hier* — purists prefer *Excusez-moi* / *Je vous prie de m’excuser*, but *je m’excuse* is standard current usage; kept.
- w20d04 writing model *travailler de la maison* — widespread (*de chez moi* is more careful); kept.
- w20d03-g-e1 (*… boire beaucoup d’eau quand on est malade*: Il faut / Il doit / On faut) — *Il doit … quand on est malade* mixes il and on and is not a natural reading; the item works without a cue.
- w20d03 « devoir points at a person, il faut is general » — simplified (*il faut* can be personal in context) but right for A2 and consistent with the exercises.
- w20d05 dialogue *deux boîtes par jour, c’est dangereux* — a slightly odd reply to « both together? », but understandable as « don’t take more »; g-e5 depends on it.
- w20d01 « Not this: Je suis mal » — colloquially *je suis mal* exists (« I’m in a bad way »), but as a correction for pain it is the right advice.
- w20d06 Mei’s message uses *Elle dit que…* (indirect speech, later week) — exposure in a reading text, no exercise depends on it.
- w20d04-v-e1 *Mon vélo … en panne* — informal for a bike but common; kept.
- Coin culture facts checked: Pasteur (rabies vaccine 1885, Institut Pasteur 1887, institutes in Vietnam); médecin traitant and reduced reimbursement outside the parcours de soins; tisane (thym, tilleul, verveine); Sécurité sociale 1945, « la Sécu », mutuelle; pharmacists and mushroom identification (tradition, not every pharmacist today). All well established.
