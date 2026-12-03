# Week 15 — expert review (2026-12-03)
Summary: 10 changes (6 critical, 4 major, 0 minor); 12 items checked and left unchanged on purpose.

Scope: content/fr/source/w15d01.js … w15d06.js, every step. QA after editing: `node scripts/qa-content.js -w15-` → 6 days, 0 errors, 0 warnings; all six files load.

The imparfait teaching (nous stem minus -ons, être → ét-, -ger / -cer spelling, nous riions, habit vs single event, c’était / il y avait / il faisait / ça sentait / j’avais … ans, ne… plus + de, toujours / encore = still, seasons with en / au) is accurate. The critical rows are correct learner answers the key would have refused; no wrong French was being taught.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w15d01-g-e9 | order “When I was little, I lived in a village.” | One order | Also *J’habitais dans un village quand j’étais petit* | Same tiles, correct French (subordinate clause after the main clause). | critical |
| 2 | w15d02-c3 | order “We used to play marbles in the playground.” | One order | Also *Dans la cour nous jouions aux billes* | Same tiles, correct French. | critical |
| 3 | w15d04-g-e6 | order “Every summer, we went to the seaside.” | One order | Also *Nous allions à la mer chaque été* | Same tiles, correct French. | critical |
| 4 | w15d06-g-e6 | order “When I was ten, I lived in Hue.” | One order | Also *J’habitais à Hué quand j’avais dix ans* | Same tiles, correct French. | critical |
| 5 | w15d04-g-e3 | text “Ask (tu): Where did you live when you were little?” | 6 answers | + *Où habitais-tu quand tu étais petit(e) ?*, *Quand tu étais petit(e), où habitais-tu ?*, *Où tu habitais quand tu étais petit(e) ?*, *Quand tu étais petit(e), où tu habitais ?*, *Quand tu étais petit(e), où est-ce que tu habitais ?* (both genders) | Inversion, est-ce que and question-word-first forms are all standard (week 7); only some combinations were accepted. | critical |
| 6 | w15d05-g-e4 | text “When I was little, I wanted to be a doctor.” | 2 answers | + *Je voulais devenir médecin quand j’étais petite.*, *Je voulais être médecin quand j’étais petite.* | Clause order is free; both are correct. | critical |
| 7 | w15d01-g-i1 | tip on the sound of the endings | « Five of the six forms sound the same [ɛ]: je parlais, tu parlais, il parlait, ils parlaient. » | « Four of the six forms… » (EN + VI) | Six persons, four identical in sound (je, tu, il, ils); “five” was simply wrong and contradicted its own list. | major |
| 8 | w15d01-c3 | mcq « Linh … partie à 9 h 15. » | Distractor *était* | Distractor *es* | *Linh était partie à 9 h 15* is a correct pluperfect, so the item had two possible answers once the imparfait of être is known. | major |
| 9 | w15d02-g-e3 | mcq « Vous … à quelle école ? (aller) » | No time context | « Quand vous étiez petit, vous … à quelle école ? (aller, imparfait) » (EN + VI) | Without context *Vous allez à quelle école ?* (present) and *Vous êtes allé à quelle école ?* are both correct; the item now says what it tests. | major |
| 10 | w15d03-g-e4 | mcq « C’… une petite maison, au-dessus du restaurant. » | No time context | « Describing your childhood home: C’… une petite maison… » (EN + VI) | Without context the present *C’est une petite maison* is equally correct. | major |

## Considered but not changed

- w15d03-g-e1 « Autrefois, … un cinéma dans notre rue » with distractor *il y a eu* — *il y a eu un cinéma ici* is possible French for a closed period, but in a description introduced by *autrefois* teachers expect *il y avait*; the lesson frames it as description. Left; could be revisited if learners complain.
- w15d05-c3 distractor *a voulu* (« Quand elle était petite, elle a voulu devenir vétérinaire ») — grammatical but not the natural way to state a childhood dream; acceptable distractor.
- w15d03 v-quai IPA [kɛ] — dictionaries give [ke] or [kɛ]; both are heard. Left.
- w15d03 Linh’s Hanoi text: she plays with baby Nam and reads comics (she is 4 years older than Nam) — no age is stated; plausible for a 6–7-year-old reading BD.
- w15d06 « Je faisais des petits films » — *de petits films* is the written norm; *des petits* is normal in speech and this is dialogue.
- w15d05 « Tu manges toujours vietnamien ? » — colloquial but natural; glossed by the translation.
- w15d02 M. Garnier: no school on Wednesdays in the 1970s — correct from 1972 (earlier Thursday); the dialogue says “in the 70s”.
- w15d02 tip “Many speakers say the final [ɛ] of parlais and the [e] of parlé almost the same” — accurate and useful.
- w15d02 « Vous étiez sage ? [vu.z‿e.tje saʒ] », « Ils riaient [il ʁi.jɛ] », « nous jouions [ʒu.jɔ̃] », Hanoï [a.nɔj] — IPA correct.
- w15d04 rule “ç before a keeps the [s]”, “g + e before a keeps [ʒ]” — correct and well limited (nous mangions, vous commenciez).
- w15d04 « Carmen avait six ans de plus que moi » — comparison from week 18, but annotated: exposure only.
- 25 January 2027 is a Monday — correct.

## Coin culture (outside the files this review may edit — noted only)

School compulsory from age 3 since 2019; Jules Ferry laws 1881–1882; Trente Glorieuses ≈ 1945–1975; Minitel 1980s–30 June 2012; Citroën 2 CV 1948–1990; Le Petit Nicolas by Goscinny and Sempé from 1959 — all correct. One caution: the Petit Nicolas note introduces « Quand on était à l’école, Alceste mangeait tout le temps » with “for example”, which may read as a quotation from the books; it is not a verified quotation and could be labelled as an example sentence by whoever owns the culture files.
