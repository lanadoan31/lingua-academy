# Week 16 — expert review (2026-12-03)
Summary: 16 changes (4 critical, 10 major, 2 minor); 11 items checked and left unchanged on purpose.

Scope: content/fr/source/w16d01.js … w16d06.js, every step. QA after editing: `node scripts/qa-content.js -w16-` → 6 days, 0 errors, 0 warnings; all six files load.

The core contrast (imparfait = scene, state, habit, action in progress; passé composé = event, change, reaction; *j’avais peur / j’ai eu peur*; pendant que + imparfait; the fait-divers structure) is taught correctly. The recurring weakness was multiple-choice items that test “habit = imparfait” or “description = imparfait” **without any past context**, so the present (*nous allons*, *nous mangeons*) or another past tense was also correct French. Context has been added to the prompt; no answer or ID changed.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w16d02-p-i1 | hearing tip (auxiliary clue) | « (or [ɛ] of j’ai, [ɔ̃] of ont, [ɛst] of est) » | « (or [e] of j’ai, [ɔ̃] of ont, [ɛ] of est) » (EN + VI) | *est* (verb) is [ɛ]; [ɛst] is the noun *est* (east) — wrong pronunciation taught. *j’ai* is [ʒe] everywhere else in the course (week 13). | critical |
| 2 | w16d01-g-e9 | order “I was sleeping when the phone rang.” | One order | Also *Quand le téléphone a sonné je dormais* | Same tiles, correct French. | critical |
| 3 | w16d04-g-e7 | order “When I heard the noise, I got scared.” | One order | Also *J’ai eu peur quand j’ai entendu le bruit* | Same tiles, correct French. | critical |
| 4 | w16d06-g-e7 | order “It was raining when we left.” | One order | Also *Quand nous sommes partis il pleuvait* | Same tiles, correct French. | critical |
| 5 | w16d04 v-toutdesuite; w16d05-p-i1; w16d05-p-e1 | IPA of *tout de suite* | [tud.sɥit] | [tut.sɥit]; the rule now says the d “then sounds like [t]” (EN + VI) | When the e drops, d assimilates to the following voiceless [s]: [tutsɥit] (dictionary form). | major |
| 6 | w16d01-g-e8 | mcq « Tous les soirs, nous … au parc. » | No past context | « Quand nous étions enfants, tous les soirs, nous … au parc. » | *nous allons* (present habit) was also correct. | major |
| 7 | w16d01-c1 | mcq « Tous les dimanches, nous … chez ma grand-mère. » | No past context | « Quand j’étais petit, tous les dimanches, nous … » | *nous mangeons* was also correct. | major |
| 8 | w16d04-c3 | mcq « Tous les étés, nous … à la mer. » | No past context | « Quand j’étais petite, tous les étés, nous … » | *nous allons* was also correct. | major |
| 9 | w16d06-c8 | mcq « Il y … beaucoup de bruit dans notre rue. » | No context | « Quand j’étais petit, il y … » | *Il y a eu beaucoup de bruit* (e.g. last night) is correct French without a descriptive frame. | major |
| 10 | w16d03-g-e3 | mcq « Le chien … calme et il … la porte. » | No context | « The scene (description): Le chien … » (EN + VI) | *était / a regardé* is also correct as scene + event; the item tests the scene, as in the text. | major |
| 11 | w16d04-c1 | mcq « Pendant le film, j’… peur tout le temps. » | No hint | « … (a lasting state, in the background) » (EN + VI) | *J’ai eu peur pendant tout le film* is idiomatic (bounded period); the item now says it tests the background state, like w16d02-g-e2. | major |
| 12 | w16d03-c3 | mcq « Le chien … descendu trois stations après. » | Distractor *était* | Distractor *es* | *était descendu* is a correct pluperfect: two possible answers. | major |
| 13 | w16d06-c4 | mcq « Mei … restée à la maison dimanche. » | Distractor *était* | Distractor *es* | Same reason (pluperfect). | major |
| 14 | w16d01-l-d1, w16d01-l-q4 | Linh: grandmother phones from Hanoi | « Pendant que je préparais le dîner dimanche… » ; option “Making dinner” | « …le déjeuner… » ; option “Making lunch” (EN + VI, explanation too) | Hanoi is 6 hours ahead in winter (`docs/CHARACTERS.md`): dinner time in Lyon is 1–2 a.m. in Hanoi — not when an elderly grandmother phones. Lunch in Lyon = early evening in Hanoi. Answer position unchanged. **`docs/CHARACTERS.md` (Linh, W16 D1: “while she made dinner”) should be updated to “lunch” by whoever owns that file.** | major |
| 15 | w16d01-g-i1 | signal-words tip | « Signal words. … Passé composé: …, hier, … » | « Signal words (clues, not rules). … » (EN + VI) | *hier* goes with both tenses (*Hier, il faisait beau*); stated as a list it read as a rule. | minor |
| 16 | w16d04 v-surpris | IPA | [syʁ.pʁi] | [syʁ.pʁi, syʁ.pʁiz] | Both forms given, as for other two-form adjectives. | minor |

## Considered but not changed

- w16d01-g-e1 « J’… la radio quand Linh est arrivée » and w16d06-g-e4 « Il … ses devoirs quand Mei est arrivée » — the passé composé (*j’ai écouté…*) gives a sequence reading that is grammatical but strained; these are the standard textbook items for “action in progress” and the prompts are clear enough.
- w16d06-g-e8 « J’… très peur quand la lampe est tombée ! » — *j’avais* is possible only as “I was already scared”; the exclamation makes the reaction reading obvious.
- w16d04 mistakes row « Hier, il faisait beau toute la journée, et soudain il faisait froid » → « …il a fait froid » — fine as a contrast; *il a commencé à faire froid* would be more idiomatic but uses more grammar.
- w16d02 Karim « Il a laissé son portefeuille ! » (EN “He’d left”) — the plus-que-parfait is not taught; the passé composé is normal in speech.
- w16d03 « La porte du placard était ouverte l’après-midi » — slightly loose (avait été ouverte), acceptable at A2.
- w16d05 speaking model « Tout le monde a ri » — *ri* not formally taught, but rire was taught in week 15 and this is a speaking reference, not an exercise.
- w16d05 « C’est pas vrai ! » taught with dropped *ne* — a fixed expression, correctly labelled informal / tu-only with the written form *Ce n’est pas vrai* in the note.
- w16d05 quelqu’un [kɛl.kœ̃] — standard; many Parisians say [ɛ̃], both fine.
- w16d06-l-q4 « what Léa discovered (a scene) » — it is the child who found Max asleep; the gist (a scene, imparfait) is right.
- Facts checked: la Chandeleur 2 February and the coin tradition; Saxe-Gambetta on metro line D, line D driverless; 1 February 2027 a Monday; room 15 continuity.
- IPA checked: soudain [su.dɛ̃], tout à coup [tu.ta.ku], heureusement [ø.ʁøz.mɑ̃], poêle [pwal], client [kli.jɑ̃], inoubliable [i.nu.bli.jabl], Qu’est-ce qui s’est passé [kɛs.ki sɛ pa.se].

## Coin culture (outside the files this review may edit — noted only)

La Fontaine’s Fables from 1668 and the moral of *Le Corbeau et le Renard*; Breton galette complète and cider in a bolée; Perrault’s tales 1697; Blériot, 25 July 1909, near Calais to Dover, ≈37 minutes; poisson d’avril — all correct.
