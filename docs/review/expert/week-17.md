# Week 17 — expert review (2026-12-03)
Summary: 3 changes (0 critical, 2 major, 1 minor); 9 items checked and left unchanged on purpose.

All six days read step by step (vocabulary, rules, tables, dialogues, texts, answer keys, distractors, models, culture notes). The reflexive system (present, negative, futur proche, passé composé with agreement, imperative with toi, avant de + infinitive) is stated correctly throughout; conjugations, elisions and participle agreements are right. QA after editing: `node scripts/qa-content.js -w17-` → 0 errors, 0 warnings; all six source files load.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w17d01-g-e9 | order exercise « What time do you (vous) get up? » | Only *Vous vous levez à quelle heure ?* accepted | Also accepts *À quelle heure vous vous levez ?* (`alts`) | Same tiles make another correct, very common French question (question word first, intonation); a learner building it was marked wrong. | major |
| 2 | w17d05-s-model (Kenji’s last line) | dialogue « Le marché de 9 h » | *Ne te lève pas du pied gauche, Mei !* / « Don’t get up on the wrong side of the bed » | *Tu t’es levée du pied gauche, Mei ?* / « Did you get up on the wrong side of the bed, Mei? » (VI updated) | The idiom comments on someone’s mood after they have got up; a negative command to a person who is already up and grumpy is not what a French speaker says. The passé composé of reflexives (day 4) is already taught; agreement *levée* for Mei. | major |
| 3 | w17d02 pronunciation info | « Small sounds, big differences » | *je me is said [ʒəm]* | *In everyday speech, je me is often said [ʒəm]* (VI updated) | Over-absolute: in careful speech both schwas can be kept [ʒə.mə], and [ʒmə] is also heard. | minor |

## Considered but not changed

- w17d01 v-sebrosser note « French says les dents, not mes dents, after a reflexive verb » — slightly absolute but exactly what the learner must do here; kept.
- w17d01-l-q4/q5 « Does she wash the dog or herself? » — speaker gender is not audible in *je lave*, but the question is about the object, not the speaker; harmless.
- w17d03 survey (« trois Français sur dix… ») — clearly framed as a fictional magazine survey; no real statistics claimed.
- w17d03 Coin culture, Nuit Blanche: since 2002, now in early June (moved in 2023) — correct.
- w17d02 Coin culture, clock changes (last Sunday of March forward, last Sunday of October back) — correct.
- w17d04 model *Je me suis réveillée en retard* — slightly colloquial (*trop tard* is more careful), but widely used; kept.
- w17d06 *Le film a fini tard* — *s’est terminé* is more usual, but intransitive *finir* is correct; kept.
- w17d05 Coin culture, savon de Marseille (vegetable oils, often olive; stamped cubes) — well established, kept. w17d06 spa towns (Vichy, Évian; a cure of about three weeks, can be prescribed) — correct (the standard cure is 18 days of treatment).
- w17d04-g-e3 (*t’es couché*) — masculine participle in a gender-neutral prompt is the usual default in an MCQ; the other options are wrong regardless.
