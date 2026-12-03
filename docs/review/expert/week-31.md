# Week 31 — expert review (2026-12-03)
Summary: 7 changes (1 critical, 5 major, 1 minor); 8 items checked and left unchanged on purpose.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w31d03-r-text1, w31d03-r-q3 | Yuki’s blog + question explanation (en + vi) | « Il ne faut pas que tu gagnes. Il faut que tu sois fière. », keyed as « You don’t have to win » | « Tu n’as pas besoin de gagner. Il faut que tu sois fière. » The explanation now warns that *il ne faut pas que tu gagnes* = « you must NOT win ». | *Il ne faut pas que* expresses a prohibition, not absence of necessity. The text taught the wrong meaning of a very frequent structure. The same line is repeated in w32d06 (fixed there too). **`docs/CHARACTERS.md` (Yuki, W31 and W32) still quotes the old line: the coordinator should update it.** | critical |
| 2 | w31d01-l-d1 | Dialogue, Anna | Ah, il est un mercredi ? | Ah, c’est un mercredi ? | *Il est un mercredi* is the classic il/c’est error the course corrects from Week 1. Natural French uses *c’est un mercredi* (or *il tombe un mercredi*). | major |
| 3 | w31d02-l-d1 | Dialogue, Mei | Mei: « Il faut que j’apporte mon ordinateur… ? — Exactement. Et il faut que la connexion marche… Je m’en occupe ! » | Mei: question / Karim: « Exactement. Et il faut que la connexion marche… » / Mei: « Je m’en occupe ! » | One speaker was asking and answering herself. l-q2 (Mei’s mission) still holds. | major |
| 4 | w31d02-l-d1 | Dialogue, Linh | Linh: « Et moi ? — Toi, Linh, il faut que tu sois là… » | Linh: « Et moi ? » / Karim: « Toi, Linh, il faut que tu sois là… » | Same problem: Linh was talking to herself in the second person. | major |
| 5 | w31d05-l-d1 | Dialogue, florist | La fleuriste: « Et pour vous, mademoiselle ? — Moi, ma maman est à Hanoï… » | La fleuriste: « Et pour vous, mademoiselle ? » / Linh: « Moi, ma maman est à Hanoï… Un bouquet ne peut pas voyager si loin. » | The florist was speaking Linh’s reply. | major |
| 6 | w31d05-p-e2 | Ear item (prompt + explanation, en + vi) | « Listen. Which do you hear? » que tu aies / que tu es | « Listen. aies and es both sound [ɛ] — which form is it here? » The explanation says the ear cannot decide but the grammar can (il faut que + subjunctive; avoir confiance). | *tu aies* and *tu es* are homophones [ty.ɛ], so the item claimed an audible contrast that does not exist. | major |
| 7 | w31d03-g-i1 | Heart-vs-head rule (en + vi) | Certainty and opinion (je suis sûr que, je pense que, je crois que) … — indicative. | … — indicative (in affirmative sentences; after je ne pense pas que you will often meet the subjunctive later). | The old rule was over-absolute. w31d03-c3 already says « (affirmative) ». | minor |

## Considered but not changed

- w31d01 « stem = the ils-form without -ent ». This is true for the singular and ils forms. The nous/vous forms of *aller* and *venir* come from the nous stem, which the table shows with *que nous allions (like the imparfait)*. Acceptable simplification at this level.
- w31d03-r-q7, keyed « both answers are right ». An « all of the above » key, and both statements are true. Kept.
- w31d03-r-q8 distractor « A strict planning » uses gallicised English, but it is only a distractor. Kept.
- w31d05 v-gater [ɡɑ.te] — back [ɑ] is conservative (modern [ɡa.te]) but consistent with the course. Kept.
- w31d05 « la fête des Mères », gender « — ». It is a phrase entry with the article already in its headword. Not wrong; kept.
- w31d06 Léa « elle le gâte plus que moi » is ambiguous in French too (than me / than I do), and both readings work as a joke. Kept.
- Dates checked: exam Wednesday 16 June 2027; fête des Mères Sunday 30 May 2027 (last Sunday of May, not Pentecost); Hanoi time difference +5 in summer. All correct.
- The coin-culture facts (Pont des Arts locks, collapse in 2014 and removal in 2015; Brel 1959; Cyrano 1897; civil marriage before any religious ceremony; Restos du Cœur 1985; feux de la Saint-Jean) are correct. They live in `_culture.js`, outside these files.
