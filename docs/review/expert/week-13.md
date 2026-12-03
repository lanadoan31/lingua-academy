# Week 13 — expert review (2026-12-03)
Summary: 8 changes (2 critical, 2 major, 4 minor); 12 items checked and left unchanged on purpose.

Scope: content/fr/source/w13d01.js … w13d06.js, every step (vocabulary, rules, IPA, dialogues, texts, answer keys, models and hints, Vietnamese). QA after editing: `node scripts/qa-content.js -w13-` → 6 days, 0 errors, 0 warnings; all six files load.

The core teaching of the week (avoir + participle, -é / -i / -u patterns, irregular participles, ne… pas / jamais / pas encore around avoir, de after the negative, short adverbs between avoir and the participle, [ʒə] / [ʒe]) is accurate and well pitched for A2.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w13d03-v-e1 | mcq “A romance novel in French is…” | Correct option *une histoire d’amour* | Correct option *un roman d’amour*; explanation: un roman = any novel; a romance novel = un roman d’amour (a love story = une histoire d’amour) | *une histoire d’amour* is “a love story”, not the book genre; the item taught a wrong equivalence for “romance novel”. | major |
| 2 | w13d03 v-roman | vocabulary note | False friend: a “romance” is une histoire d’amour. | False friend: a roman is any novel. A romance novel is un roman d’amour; a love story is une histoire d’amour. | Aligns the note with item 1 and states the real false-friend point. | minor |
| 3 | w13d02-v-e1 | mcq “Lyon … deux buts.” | Distractor *a raté* | Distractor *a perdu* | *Lyon a raté deux buts* can be read as “missed two (open) goals” in football talk, so the item had two defensible answers; *a perdu deux buts* is clearly wrong. | major |
| 4 | w13d01-g-e9 | order “We didn’t work last week.” | Only *Nous n’avons pas travaillé la semaine dernière* | Also accepts *La semaine dernière nous n’avons pas travaillé* | Same tiles, equally correct; the course itself teaches time expressions at the start or the end (day 4). A correct answer was marked wrong. | critical |
| 5 | w13d04-g-e5 | order “We ate a lot on Saturday.” | Only *Samedi nous avons beaucoup mangé* | Also accepts *Nous avons beaucoup mangé samedi* | Same reason as 4. | critical |
| 6 | w13d03 v-voir | vocabulary note | voir un film = to see a film (at the cinema) | voir un film = to see a film (often at the cinema, but also at home) | Over-absolute: *j’ai vu un film à la télé* is normal; the course itself accepts *j’ai vu un film* in w13d01-g-e8. | minor |
| 7 | w13d02 v-but | vocabulary note | final t … never in the plural [by] | … but normally not in the plural [by] | “never” is too absolute ([byt] in the plural is heard); kept simple. | minor |
| 8 | w13d06-w1 | writing prompt | a diary entry … about yesterday | … about one day this week | The model is a same-day diary (« Jeudi 14 janvier. Ce matin… »), like Mei’s; “yesterday” contradicted it. EN + VI changed. | minor |

## Considered but not changed

- w13d03 r-t2 « la soupe à l’oignon a été délicieuse » — *était* would be more usual, but the passé composé of être for an overall judgement of a finished meal is correct in a review, and the imparfait is not taught until week 15.
- w13d06-g-e5 distractor *Nous avons travaillé beaucoup cette semaine* — grammatical but marked; teachers correct it to *beaucoup travaillé*. Acceptable as a distractor.
- w13d05-g-e1 « Tu as … goûté la raclette ? (ever) » — informal *T’as jamais goûté… ?* can mean “ever”, but the hint “(ever)” and the lesson point clearly to *déjà*; standard teaching.
- w13d02 l-d2 Bastien is asked about his weekend on a Thursday — slightly late in the week but plausible for a weekly exchange.
- w13d01 l-d1 Minh wore the crown « toute la soirée » while Linh (d4) says the galette was in the afternoon — compatible (afternoon into evening).
- w13d03 r-t3 « Les passagers ont fait des photos » — *pris des photos* is more standard, *faire des photos* is common and correct.
- w13d02 tip “-é … as in the English *café*” — English has a diphthong, but the tip adds “keep your lips still”, which corrects for it.
- w13d03-g-e3 distractor *vus* — a real form (agreement), acceptable.
- w13d06-g-e2 distractor *prit* — a real form (passé simple), acceptable.
- IPA checked: avant-hier [a.vɑ̃.t‿jɛʁ], il y a [il ja], [ʒe paʁ.le], [i.l‿a], [nu.z‿a.vɔ̃], [il.z‿ɔ̃], but [by(t)], génial [ʒe.njal], C’était comment [se.tɛ kɔ.mɑ̃] — all correct.
- Dates: Monday 11, Thursday 14, Saturday 16 January 2027 — correct weekdays.

## Coin culture (outside the files this review may edit — noted only)

The culture steps come from `content/fr/source/culture/` and were not edited. Facts checked: Jules Verne born in Nantes 1828; *Le Tour du monde en quatre-vingts jours* serialised in 1872 (book 1873) — correct as worded, but the sentence could be read as dating *Vingt mille lieues* (1869–70) to 1872 too; Piaf wrote the words of *La Vie en rose* (1945) and recorded *Non, je ne regrette rien* in 1960; *Le Petit Prince* 1943; GR marks white over red; Paris Plages since 2002; Astérix 1959, Goscinny and Uderzo. No error; the Verne sentence could be made unambiguous by whoever owns the culture files.
