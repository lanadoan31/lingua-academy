# Week 33 — expert review (2026-12-03)
Summary: 9 changes (3 critical, 3 major, 3 minor); 9 items checked and left unchanged on purpose.

Scope: all six days (`w33d01`–`w33d06`), every step, vocabulary entry, dialogue line, answer key and the « Coin culture » notes. QA after editing: `node scripts/qa-content.js -w33-` → 0 errors, 0 warnings; every day file loads.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w33d01-g-e6 | order exercise | only « Voilà le voyage dont Linh rêve » accepted | also accepts « Voilà le voyage dont rêve Linh » (`alts`) | Subject–verb inversion after a relative pronoun is standard, very common French; the same tiles make a correct sentence. | critical |
| 2 | w33d06-g-e6 | order exercise | only « Le calme est ce dont nous avons tous besoin » | also accepts « Ce dont nous avons tous besoin est le calme » (`alts`) | Same tiles, correct French (the ce dont clause as subject). | critical |
| 3 | w33d02-l-dict1 | dictation | only « Le 21 juin… » | also « Le vingt et un juin… » / « Le vingt-et-un juin… » | Writing the date in words is a correct transcription of what is heard (both spellings are allowed since 1990). | critical |
| 4 | w33d02 | grammar « The key and the arrow », EN + VI | « donc almost always sounds its [k] » | « donc meaning « so » at the start of a clause sounds its [k] (in set phrases like « dis donc », often not) » | The [k] of donc depends on position and meaning (dictionaries: [dɔ̃k] at the head of a clause or before a vowel, often [dɔ̃] elsewhere: *dis donc, allez donc*). « Almost always » overstated it. | major |
| 5 | w33d03 v-connaissance | vocabulary example + meaning + note | « Une langue, c’est une connaissance dont on a besoin toute la vie. »; meaning « knowledge » | « Une langue, ce sont des connaissances dont on a besoin toute la vie. »; meaning « knowledge (often plural: des connaissances) »; note: singular *une connaissance* also = an acquaintance | In the countable singular, *une connaissance* normally means « an acquaintance (a person) »; « knowledge » is *des connaissances* (or *la connaissance de…*). The old example read oddly to a French ear. | major |
| 6 | w33d04 v-sens | vocabulary example | « Un mot, deux sens : le son du piano, le son/sa/ses de la famille. » | « Le mot « son » a deux sens : le son du piano, et son livre (le livre de Linh). » | « le son/sa/ses de la famille » is not French and was confusing (son/sa/ses is not a meaning of *le son*). The new sentence makes the same point correctly. EN/VI updated. | major |
| 7 | w33d01 v-eleve | vocabulary entry | `gender: 'm'`, meaning without articles | `gender: 'mf'`, meaning « … (un élève, une élève) » in EN and VI | Same form for both genders (brief rule 6, as for *collègue*); the note already said so. | minor |
| 8 | w33d02 | dialogue « La table du mardi soir » | Yuki’s line contained the answer « — Oui, Yuki. Mais répète après moi… » | split: Yuki asks; Mei answers (« Oui, Yuki… ») | The learner saw Yuki answering herself by name, and TTS read both voices as Yuki. Mei was chosen because the VI already used *chị* (an older woman) and she spoke just before. | minor |
| 9 | w33d05 | dialogue « Le jeu des définitions » | Linh’s line contained Bastien’s turn (« — D’accord : c’est une personne… ») | split into Linh (« Bastien, à toi. ») and Bastien | Same attribution problem; the speaker is named in the line itself. | minor |

## Considered but not changed

- w33d01 dialogue, Mme Dubois: « tous les verbes avec de prennent dont » — over-general (not *de* + infinitive: *décider de partir*), but it is a teacher’s spoken simplification, and the grammar box right before gives the precise test (« de quoi ? de qui ? »). Left as is.
- w33d06 summary table: « dont | everything with de » — same simplification; at B1 the exceptions (*à côté duquel…*) are not taught yet.
- « la fiche dont je suis la plus fière » (w33d06 reading and Yuki) and « le plat dont je suis le plus fière » (w36d06-c3): normative grammar prefers the invariable *le plus* when comparing degrees of one person’s feeling, but *la plus* is very common and accepted; neither is tested, so both left.
- w33d03-c3 explanation « after si, never the conditional »: true for the hypothetical si taught in week 28 (indirect-question *si* is a different word, not taught here).
- w33d01-g-e8 « une matière que j’apprends »: correct — que does not elide before the consonant *j’*.
- w33d05 « Merde ! » before an exam: a real French custom, already glossed as informal / friends only.
- w33d04 « dont = de + un mot » (Bastien’s card): a learner’s card, deliberately simplified.
- Coin culture notes checked: Collège de France (1530, François Ier, *Docet omnia*, free and open lectures), Sorbonne (Robert de Sorbon, c. 1257, Latin Quarter), Alliance française (Paris, 1883), Encyclopédie (1751–1772, Diderot and d’Alembert), verlan (*meuf, relou, chelou*), Bernard Pivot’s spelling championships (from 1985) — all well established; nothing to report for `_culture.js`.
- IPA checked throughout (dont [dɔ̃], donc [dɔ̃k], dont on [dɔ̃.tɔ̃], dit-on [di.tɔ̃], s’inscrire [sɛ̃s.kʁiʁ], c’est-à-dire [sɛ.ta.diʁ], Qu’est-ce que ça veut dire [kɛs.kə.sa.vø.diʁ]): correct.
