# Content review log

Every batch of lessons goes through three checks before it is published:

1. **Structural validation** (`scripts/build-content.js`): IDs, translations, answers, minutes within the 45/60 budgets.
2. **Automated QA** (`scripts/qa-content.js`, report in `docs/QA_REPORT.md`): Hunspell spelling in French, British English and Vietnamese; French typography (space before ? ! : ;, typographic apostrophes); every accepted answer is graded correct by the app’s own grader; dictation audio matches its answers; noun article ↔ gender; model answers pass their own writing hints; labels exist for every topic; answer positions are balanced.
3. **AI expert review pass**: Claude re-reads each lesson acting as a demanding French teacher — grammar, spelling and accents, natural usage and register, level fit, explanations, Vietnamese translations, and continuity of characters across days. Corrections are listed below.

Status labels: `published-unreviewed-ai` → `published-ai-reviewed` (after steps 1–3) → teacher-reviewed (only when a qualified human signs off in `provenance.humanReview`). An AI reviewing its own writing shares its blind spots; this log does not replace a human teacher.

## Week 1 — First contact with French (2026-11-29)

Days 2–6 authored in this batch; Day 1 existed and was reviewed alongside them.

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Greetings and introductions | 34 | No linguistic errors found. Rebalanced two multiple-choice answer positions. |
| 2 The alphabet | 30 | Circumflex appears on a, e, i, o, u (not “any vowel”). Capital letters: “L majuscule”. Added warning that French u [y] is not Vietnamese “ư”. Rephrased a Vietnamese request written as an unpunctuated question. |
| 3 First dialogues | 25 | The un/une tip wrongly tied the article to the person’s sex; it follows the noun’s grammatical gender. Clarified “voici”. Rebalanced answers (59% in one slot). |
| 4 Être and a short introduction | 25 | Continuity: Linh is from Hanoi (was Ho Chi Minh City here, Hanoi elsewhere). |
| 5 Meeting people | 20 | Register: in a professional first meeting, “Moi de même” replaces “Moi aussi”. French spellings Hué / Hanoï in answer options. |
| 6 Review and check | 29 | Continuity: Linh is a student, not a nurse. “Da Nang” spelling, with Danang / Đà Nẵng accepted in dictation. Rebalanced answers (74% in one slot). |

Known limits for this batch: pronunciation and intonation exercises rely on the device’s text-to-speech voice; speaking and writing are self-assessed against models and checklists.

## Week 2 — Personal identity (2026-11-29)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Avoir, numbers 0–20, age | 26 | IPA of un changed from conservative [œ̃] to the usual [ɛ̃] (with a note), matching what learners hear. Age hint now accepts digits. |
| 2 Nationalities and countries | 22 | Country names made proper nouns: flashcards would have shown a “les —” plural. Removed a past-tense example (taught in week 13). A review item used 22 before numbers above 20 are taught. |
| 3 Jobs | 19 | Made the note on feminine job titles historically precise (government guidance 1998, Académie française 2019). |
| 4 Numbers to 69 and a profile | 23 | Form exercises were filed under writing, which is never scored; now vocabulary. Continuity: Tuan’s form moved from Lyon to Nantes. |
| 5 Getting to know someone | 17 | Cultural realism: asking a new colleague’s nationality, job and number in a row is abrupt in France, so the task is now framed as filling in a welcome form. Continuity: the tandem partner was “Thomas”, already an office worker in week 1; renamed Bastien. |
| 6 Review and check | 27 | Checked against the new character list (docs/CHARACTERS.md); no corrections. |

New this batch: docs/CHARACTERS.md, a list of recurring characters and their established facts, checked in every review pass.

## Week 3 — Objects and surroundings (2026-11-29)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Gender and articles | 21 | Mme Dubois said “s’il te plaît” to an adult student; she uses vous with her class (week 1). Empty table header and a mislabelled vocabulary ID fixed. |
| 2 Plurals (listening) | 21 | Empty table header fixed. Liaison transcriptions and gens / personnes checked. |
| 3 A home (reading) | 17 | Automated QA caught missing French spaces before colons in the gender-endings table. Garbled spelling note on appartement rewritten. Flat-share advert listed three bedrooms for three flatmates plus a free room; now four. “la toilette” replaced by “la fourchette” as an -ette example (avoids confusion with les toilettes). Answer positions rebalanced (79% → 43%). |
| 4 Irregular plurals and writing | 15 | Realism: the model email had Linh writing to her Vietnamese mother in French; she now writes to her friend Chloé, ending with “Bisous” and a register note. Answer positions rebalanced (86% → 43%). |
| 5 At the flea market (speaking) | 15 | No corrections needed. |
| 6 Review and check | 25 | Checked against the character list; no corrections. |

Process note: answers had drifted towards the second option; positions are now varied while writing, and the QA check remains the backstop.

## Week 4 — Everyday activities, four-week checkpoint (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Regular -er verbs | 23 | Register in the Vietnamese translation: Mme Petit addressed Linh as “cô” and herself as “tôi” while Linh used “cháu / bà”; now “cháu / bà” on both sides. “No article after parler” was too absolute (je parle le vietnamien is also correct): softened to “usually”, and the article form is accepted. A listening question relied on facts not in the dialogue; rewritten. A distractor used manger before it is taught; replaced. Vocabulary ID v-travailler already existed (W2 expression je travaille…); the verb uses v-travailler-verbe. la radio added to the vocabulary because exercises use it. |
| 2 Hearing -er verbs (liaison) | 19 | English words in the French column of a mistakes table removed. An invented misspelling (“chansones”) used as a distractor replaced by an article/plural choice, so learners don’t see a non-word. |
| 3 Likes and dislikes; reading | 20 | Note on adorer said “for people, use aimer” too absolutely; reworded. Continuity: Bastien has been Linh’s tandem partner since W2 D5, so his “looking for a partner” profile is now introduced as the profile through which Linh found him. Sofia signs “À bientôt !” instead of “Bisous” to someone she has met once. Reading word counts corrected. A full stop token removed from a word-order exercise (it produced “télévision .”). |
| 4 Sentence structure; writing | 18 | No language corrections. Reading word count corrected (78 → 66); answers rebalanced (56% in one slot). |
| 5 Speaking: free time, suggestions with on | 16 | No language corrections. Answers rebalanced (60% in one slot). Vietnamese “tùy” (modern tone placement, consistent with khóa / thủy elsewhere) added to the spell-check allow list. |
| 6 Four-week checkpoint | 29 | A glossary entry named a phrase not used in the dialogue; replaced. Reading word count corrected. Checked that the 12-item self-check covers weeks 1–4 evenly (three each) and is described as practice, not an official or scored test. |

Rules checked and found accurate: -e / -es / -ent are silent, -ons / -ez pronounced; liaison [z] after ils / elles only before a vowel sound (and [n] after on); -ger verbs keep e before -ons; aimer + le / la / les for general likes, + infinitive for activities; short adverbs after the conjugated verb; on + il form for suggestions. Negation is not exercised (week 7); “Désolé(e), je travaille” is offered as a polite refusal instead.

Known limits for this batch: the checkpoint is an ordinary lesson with a self-check — scored assessments are a separate planned feature (`TASKS.md`). Intonation of questions is explained and modelled but not graded, because it depends on the device’s text-to-speech voice.

## Week 5 — Family and people (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 My family: mon, ma, mes | 22 | No language corrections. Checked the son / sa rule with examples where the owner’s sex and the noun’s gender differ (Minh et sa sœur, Léa et son père), liaison with mon / mes, and the Vietnamese kinship terms for oncle / tante. |
| 2 Hearing he or she | 22 | No language corrections. Checked which feminine forms are audible and which are not, and that the “you can’t tell” item is genuinely ambiguous (mon ami / mon amie + jeune). |
| 3 Personality; reading | 20 | A non-word distractor (“heureuxs”) replaced by real forms. A convoluted speaking question simplified. Reading word counts corrected. |
| 4 notre / votre / leur; portrait | 18 | A Vietnamese place name with Vietnamese diacritics inside French (Đà Nẵng) changed to the course spelling Da Nang. Answers rebalanced (63% in one slot). Continuity: Karim’s parents have three children (Karim and his twin sisters), as the leurs enfants example says. |
| 5 Describing appearance | 18 | Non-word distractor (“œux”) replaced. A model answer that mixed English into the French (“Or: …”) fixed. The Vietnamese literal gloss of les yeux verts (“những đôi mắt”, several pairs) corrected. |
| 6 Review and check | 25 | A speaking question used the imperative with an object pronoun (Parle-moi de…, not taught until later); replaced by Tu as une grande famille ? Repeated thanks removed from the writing model. |

Rules checked and found accurate: possessives agree with the noun owned; mon / ton / son before a feminine noun starting with a vowel; notre / votre / leur do not mark gender; adjective feminines (-e, -eux → -euse, -if → -ive, -il → -ille) and which are audible; -s / -x adjectives unchanged in the masculine plural; short adjectives before the noun (petit, grand, jeune, joli); avoir les yeux / les cheveux; marron invariable; fils [fis].

App fixes found during this week: the vocabulary notebook and flashcards decided whether to write “l’” by testing the first letter against a short vowel list, so l’âge and l’œil appeared as “l’ âge” / “l’ œil” (with a space); both now use the article as authored (QA already guarantees it). QA’s own vowel check now includes œ and the other accented vowels.

## Week 6 — Numbers, time and schedules (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Numbers 70–100; days | 22 | Sofia answered “what’s your number?” with “Oui :”; now “C’est le zéro six…”. Answers rebalanced (67% in one slot). Checked: soixante et onze vs quatre-vingt-un, quatre-vingts / quatre-vingt-trois, septante / nonante (Belgium, Switzerland; huitante in parts of Switzerland), 1990 hyphen spelling accepted. |
| 2 Telling the time | 21 | Times written with a colon (3:15) changed to French notation (3 h 15), with a tip; QA had flagged the colon. English sentences keep 7:15 p.m. Checked: midi et demi (et demie accepted), liaison before heures, Lyon–Hanoi difference (6 h in winter, 5 h in the French summer). |
| 3 Months and dates; reading | 19 | Two words in the invitation (fêter, boisson) annotated. Word counts corrected. Every weekday + date in the texts checked against the real December 2026 calendar; Têt 2027 = 6 February. |
| 4 Numbers to 1000; my day | 18 | The writing hint started with `\b` before “à”, which never matches in JavaScript (ASCII-only word boundary): a learner writing only “à neuf heures” was told the time was missing. Fixed. |
| 5 Frequency; appointments | 17 | Vietnamese tip about jamais was ambiguous (“Không bao giờ (jamais) cần…” can read as “jamais never needs…”); reworded. |
| 6 Review and check | 25 | Continuity: day 1 says Sofia works at the hospital every Thursday, but here she was free on Thursday; her night shifts are now Tuesday, Thursday and Friday, free day Saturday. Non-word distractor (“trois centes”) replaced. Same `\bà` hint bug fixed. |

**Hint bug in earlier weeks (verified, fixed):** the new QA rule found the same `\b`-before-accent problem in Week 1 Day 1 (`\b(au revoir|bonne journée|à bientôt)\b`: a closing “Bonne journée” or “À bientôt” was not recognised) and in Week 5 Days 2 and 4 (adjectives âgé / âgée). All now use accent-aware boundaries `(?<![a-zà-ÿœ])…(?![a-zà-ÿœ])`. No lesson text or ID changed.

**Character continuity note:** the Paul in Week 1 Day 4 (a student from Lyon in “madame Dubois’s class”) and Paul the flatmate (31, waiter, from Week 2 Day 6) are treated as two different people; the student Paul is not reused. Recorded in `docs/CHARACTERS.md`.

## Week 7 — Questions and negation (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 ne… pas, pas de | 22 | No language corrections. Answers rebalanced (75% in one slot). Checked: un / une / des → de after negation except after être; le / la / les unchanged; Je n’ai pas le temps keeps le. |
| 2 est-ce que, oui / si, spoken negation | 21 | A prompt and its gap frame disagreed (C’___ / Ce ___); aligned. Listening items test words (pas, est-ce que, si), not intonation, because device voices vary. |
| 3 Question words; reading | 19 | Three expressions in the FAQ annotated (étrangères, du monde entier, il faut réserver). Word counts corrected. |
| 4 Three registers; formal email | 17 | English placeholder (“your name”) in a French column replaced; IPA of cordialement corrected; word count corrected. Inversion is taught mainly with vous; mixing est-ce que with inversion is flagged as a mistake. |
| 5 Short answers; polite refusals | 16 | No language corrections. |
| 6 Review and check | 25 | Two exercises used structures not yet taught (venir; avoir faim) and were replaced. Unannotated entretien and imperative écrivez annotated. Answers rebalanced (63%). Continuity with week 3 checked (rent 450 €, cats welcome). |

Rules checked and found accurate: si contradicts a negative question; spoken French often drops ne but written French keeps it; quoi at the end / qu’est-ce que at the start; où vs ou; quels for masculine plural nouns (tarifs, horaires); Belgium’s official languages (Dutch, French, German).

## Week 8 — Food and restaurants, four-week checkpoint (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Partitive articles; boire | 22 | A comma token in a word-order exercise produced “l’eau , s’il”; removed. An exercise used frigo (not taught). Answers rebalanced. |
| 2 At the market; nasal rule | 21 | A tip used italien / italienne (not taught); replaced with vietnamien / vietnamienne. Checked the nasal rule, prices with cents, and the cultural details (Croix-Rousse market, Martinique bananas). |
| 3 Quantities; recipe and flyer | 19 | Eggs and butter appeared before being taught; annotated. Word counts corrected. |
| 4 Choosing the article; acheter | 17 | No language corrections. |
| 5 Ordering; prendre | 16 | The vocabulary note on dessert said “one s” (wrong: two) and the Vietnamese note was garbled; rewritten. Answers rebalanced (75% in one slot). |
| 6 Four-week checkpoint (weeks 5–8) | 29 | Removed two later structures (je t’invite; an imperative with a pronoun). Answers rebalanced. |

**Hint bug in earlier weeks (verified, fixed):** the negation hint `\b(ne|n’)\s?[letters]+\s+pas\b` expects exactly one word between n’ and pas, so “il n’y a pas de…” was reported as missing a negative. Fixed in W7 D1, W7 D6 and W8 D6 by also accepting “n’y a pas”. No lesson text or ID changed.

Rules checked and found accurate: du = de + le; de l’ before a vowel; definite article for general likes; de after a negative and after a quantity; boire, prendre, acheter forms; nasal vs non-nasal spelling rule; un œuf [œf] / des œufs [ø]; entrée = starter in France; service compris.

## Week 9 — Places and directions (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 aller; au / à la / à l’ / aux; places | 22 | A writing hint used `\b` before au/aux/à and missed matches; fixed with letter look-arounds. The aller table’s English now covers “on” (one). |
| 2 Directions; ordinals; the French r | 21 | Two non-word spelling distractors (quatreième, quatième) replaced with real numbers; “second” removed as a distractor (la seconde rue is also correct). Dated “mademoiselle” removed. The language café renamed (Le Café des Langues) to avoid confusion with a Lyon bouchon. |
| 3 Prepositions of place; de + le = du; reading on Lyon | 20 | Word counts corrected. The bouchon note said “elsewhere” it means cork / traffic jam; it means that everywhere. |
| 4 Il y a or c’est; writing “Mon quartier” | 15 | French-column table labels made bilingual. “C’est loin” (an adverb) no longer illustrates “c’est + adjective”. |
| 5 Asking the way; en bus / à pied | 16 | “billet” removed as a wrong option for a metro ticket (un billet de métro is also heard); the note says so. The woman Minh asks is now described as older, matching the Vietnamese cháu / bà. |
| 6 Week 9 review and check | 22 | Annotation markup removed from a dialogue line (unsupported there). A check item that could also take “Il y a” rewritten. A route “to the city centre” from Hôtel de Ville (already central) now goes to Bellecour (metro C then A). Word count corrected. |

Facts checked: Place Bellecour (Louis XIV statue), Presqu’île between Rhône and Saône, Vieux-Lyon across the Saône below Fourvière, funicular, metro lines A–D (C serves Croix-Rousse, A and C meet at Hôtel de Ville), the Croix-Rousse boulevard market (Tuesday–Sunday mornings), traboules. The rue des Tisserands, Le Café des Langues and the flat’s address are fictional.

Rules checked and found accurate: aller forms; à / de + article contractions; no de after devant, derrière, entre; ordinals (premier / première, -ième, quatrième); droit [dʁwa] vs droite [dʁwat]; il y a vs c’est; en + vehicle, à pied / à vélo; prendre le métro; un arrêt de bus, une station de métro.

## Week 10 — Shopping and preferences (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Clothes; ce / cet / cette / ces | 20 | An item used connaître (not taught); rewritten. The veste false-friend note now covers UK and US “vest”. |
| 2 Colours and agreement; [ø] / [œ] | 20 | Non-word / doubtful distractors (blance, marronnes) replaced. An object pronoun in a dialogue (Vous l’avez en rouge ?) replaced by “Elle existe en rouge ?”. The couleur note wrongly implied most -eur nouns are masculine. Answers rebalanced. |
| 3 préférer, coûter; reading on the sales | 18 | The préférer conjugation line was a plain string, so the app would have shown “undefined”; made bilingual. A non-word distractor (préfére) replaced. “plus calme” annotated. Word counts corrected. |
| 4 vouloir, pouvoir, je voudrais; writing | 15 | Same conjugation-line bug for vouloir and pouvoir; fixed. venir (later) removed from the plan table. A confusing mistakes row replaced. |
| 5 In a clothes shop (speaking) | 15 | A confusing mistakes row simplified. Answers rebalanced (78% in one slot). |
| 6 Week 10 review and check | 23 | A si-clause removed from the writing model. A size hint matched any one-letter word; tightened. |

**Repeated words:** three vocabulary entries (prix, cadeau, sac) repeated words taught in Week 3, where entries use a different helper; the build’s duplicate-ID check caught them. Replaced by étiquette, en ligne and caisse; the Week 3 entries are unchanged.

**Build check added (verified bug class):** `scripts/build-content.js` now requires a vocabulary entry’s `conj` line to have English and Vietnamese, like notes. The two Week 10 days were the only affected entries; no earlier lesson used a plain-string `conj`.

Facts checked: French sales twice a year (winter in January, summer in June or July), dates set by the State, four weeks; Lyon as a silk city; Olympique Lyonnais (OL). The Boutique Lila and its 30-day exchange policy are fictional (a shop policy, not a legal right).

Rules checked and found accurate: ce / cet / cette / ces; colour agreement and invariable marron / orange; [ø] at the end of a syllable vs [œ] before a pronounced consonant, -euse [øz]; préférer é → è; coûte / coûtent; vouloir and pouvoir forms; je voudrais as the polite form; faire du + size; payer + direct object.

## Week 11 — Plans and simple instructions (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Near future (aller + infinitive); time expressions | 20 | Items using partir and venir (not yet taught) replaced. A distractor that was not a real phrase replaced. |
| 2 faire; the weather; nasal vowels | 20 | A non-word distractor (faisez) replaced. Table labels made bilingual. Note added that un is now usually [ɛ̃]. |
| 3 The imperative; signs and a concert flyer | 18 | Answers rebalanced (64% in one slot). Word counts corrected. The entrer note rewritten. |
| 4 venir; chez; invitations; writing a reply | 16 | A hint with `\b` next to é (désolé) fixed. “Je t’invite” explained on its own bilingual line. A distractor replaced. |
| 5 Making arrangements (speaking) | 16 | A reflexive verb (je me lève) removed from an example. |
| 6 Week 11 review and check | 22 | A distractor replaced. “premier étage” explained in both languages (UK, US and Vietnamese floor numbering differ). |

**Gap closed:** faire and venir had never been conjugated in Weeks 1–10 (only fixed phrases); they are now taught in W11 D2 and D4.

Facts checked: 18 December 2026 is a Friday, 31 December 2026 a Thursday, 4 January 2027 a Monday; Parc de la Tête d’Or is in Lyon; Debussy and Satie are French composers. The médiathèque, the radio forecast and Léa’s parents in Annecy are fictional.

Rules checked and found accurate: futur proche and its negative; faire forms (faisons [fə.zɔ̃], faites, font); weather with il fait / il pleut / il neige; avoir froid / chaud for people; nasal vowels [ɑ̃] [ɔ̃] [ɛ̃]; imperative formation including Va ! and the kept -s of Prends / Fais; venir forms; chez; dans + duration from now; en retard vs tard.

## Week 12 — A1 integration and milestone (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Key verbs in the present; depuis + present; a library form | 21 | A rule gave -er verbs as weeks 4–5 (week 4 only). “pour trois semaines” → the more natural “pendant trois semaines”. dire (not taught) removed from a mistakes row. A distractor that was not a plausible address replaced. |
| 2 Announcements and phone messages; the sounds of A1 | 22 | Over-absolute rule “words in -age are masculine” corrected (la page, la plage, l’image). partir and an object pronoun (Je vous rappelle) removed from items. “À tout à l’heure” (not taught) replaced. Answers rebalanced. |
| 3 Reading everyday documents; la galette des rois | 17 | Epiphany note made accurate (in France, the Sunday between 2 and 8 January). IPA of “en bon état” corrected to [ɑ̃ bɔ.n‿e.ta] (liaison denasalises bon). A model ad signed by Linh (who is not moving) re-signed. Word counts corrected. |
| 4 The noun group; beau / bel / belle; writing a postcard | 16 | Writing model gave Linh a sister she does not have and used untaught words; rewritten as Sofia writing from Madrid. A plural item no longer depends on des → de before an adjective (not taught). hôtel (not taught) replaced. |
| 5 Speaking at A1: interview, questions, ticket office | 15 | partir and Parlez-moi (pronoun with imperative) removed. Vietnamese options added to a price question. |
| 6 A1 milestone: four-skill review and 24-item self-check | 39 | An object pronoun (l’essayer) removed from a speaking reference. Word count corrected. |

**Milestone design:** day 6 reviews all of A1 (grammar summary with the week of each point), checks listening, reading, writing and speaking, and ends with a 24-item self-check (two items per week, weeks 1–12, aim 18). It states that it is a practice self-check, not a scored test, an official certificate or a DELF result. The speaking tasks use a generic three-part shape (interview, asking questions from cue words, a role-play); no DELF format facts are stated, since none were verified this week.

Facts checked: Epiphany in France (Sunday between 2 and 8 January) and the galette des rois customs (fève, paper crown, frangipane); la Chandeleur on 2 February with crêpes; 69004 is the Croix-Rousse postcode; French phone numbers read in pairs; Lyon Part-Dieu platforms are lettered; Annecy lake and mountains; 3 January 2027 a Sunday, 4 a Monday, 6 a Wednesday, 7–8 Thursday–Friday, 9 a Saturday, 11 a Monday, 13 a Wednesday, 16 a Saturday, 17 a Sunday, 2 February a Tuesday. The médiathèque programme, train times and prices, the doctor’s phone number and the door code are fictional.

Rules checked and found accurate: the je / nous / ils forms of être, avoir, aller, faire, venir, prendre, vouloir, pouvoir; depuis + present for something still true; avoir … minutes de retard; Merci de + infinitive; rappeler (ll before a silent ending); à + infinitive on notices (à vendre, à louer); beau / bel / belle / beaux / belles and position; mon before a feminine noun starting with a vowel; quelle voie; billet vs ticket; je voudrais as the polite request.

## Week 13 — Past experiences: the passé composé with avoir (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Passé composé with avoir (-er verbs); hier, dernier, il y a | 21 | No corrections needed. |
| 2 Hearing the past: je / j’ai; a match, a late tram, forgotten keys | 19 | Karim watched an evening match “until midnight” although he works daytime; moved to the afternoon. A Cyrillic letter inside an IPA transcription replaced. |
| 3 Irregular participles; a blog, reviews and a news item | 18 | A non-word distractor (prendu) replaced. Wrong forms listed in a checklist removed (they belong only in mistakes tables). An object pronoun (Je l’ai lu, week 21) replaced. Six words annotated. Word counts corrected. |
| 4 -ir / -re participles; adverb position; d’abord, ensuite, enfin; email | 15 | Two non-word distractors (choisé, choisu) replaced. The writing model gave Léa a sister; now Sofia. |
| 5 Experiences: déjà, ne… jamais, pas encore; dire → dit (speaking) | 15 | rire (ri) and an imperative with a pronoun (Raconte-moi) removed. |
| 6 Week 13 review and check | 25 | A non-word distractor (attendé) replaced. “Nous avons été douze” (unnatural; French uses the imparfait) changed to “Il y a eu douze participants”. A contradictory answer (“jamais, pas encore”) fixed. |

**Tooling found before writing:** the shared `meta()` helper produced `fr-a1-…` IDs for every week; from Week 13 the roadmap uses `fr-a2-…`. `meta()` now follows the stage (A1 IDs unchanged) and QA parses any stage.

**Recurring risk noted:** invented participles are tempting distractors in a past-tense week (prendu, choisé, attendé). The rule “distractors must be real words” caught four this week; check every participle option against a dictionary.

Facts checked: 11 January 2027 a Monday, 14 a Thursday, 16 a Saturday; Parc de la Tête d’Or; tram line at Part-Dieu. The Lyon–Marseille match, the cat on the tram, the restaurant reviews and the cinema job are fictional.

Rules checked and found accurate: passé composé with avoir (form, negative, questions); -er → -é, -ir → -i, -re → -u as patterns with exceptions; irregular participles fait, pris, eu, été, vu, lu, écrit, bu, pu, voulu, dit, plu, attendu, compris; short adverbs between avoir and the participle; de after pas and jamais; il y a + duration = ago; pendant vs depuis; être verbs flagged as next week.

## Week 14 — Movement and personal events: the passé composé with être (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Passé composé with être; agreement with the subject | 21 | A speaking reference answered “Oui” to a qu’est-ce que question; fixed. An English table cell made bilingual. Answers rebalanced. |
| 2 Hearing être / avoir; liaisons; plane and visit stories | 19 | A reflexive in the past (Ça s’est bien passé ?, week 17) replaced. |
| 3 Biographies: naître, mourir, devenir; the Lumière brothers, Saint-Exupéry | 17 | A non-word distractor (mourie) and an imparfait distractor replaced; an ambiguous item replaced; three untaught words annotated; a model sent Linh’s mother to Paris (unlikely new fact), now Hô Chi Minh-Ville. Word counts corrected. |
| 4 avoir or être in one story; nous / vous / on; la veille, le lendemain; writing | 15 | An object pronoun (je suis allé les chercher, week 21) removed from the model and the plan; an untaught verb simplified; answers rebalanced. |
| 5 Talking about trips (speaking) | 15 | One exercise added to reach 15. |
| 6 Week 14 review and check | 25 | Minh’s arrival in Lyon contradicted week 12; fixed. An untaught adjective removed; ça va mieux annotated. Answers rebalanced (71% in one slot). |

Facts checked: Auguste Lumière (born 1862) and Louis Lumière (born 1864) in Besançon; the family in Lyon from 1870; the cinématographe in 1895; La Sortie de l’usine Lumière à Lyon; the first public screening in Paris on 28 December 1895; Louis died in 1948, Auguste in 1954; the Institut Lumière in Lyon. Antoine de Saint-Exupéry born in Lyon in 1900, pilot and writer, Le Petit Prince published in 1943, lost on a mission flight in July 1944, Lyon airport named Lyon-Saint-Exupéry in 2000. Grenoble’s Bastille and its cable car; the Rhônexpress tram between Lyon airport and Part-Dieu; the Fourvière funicular; Montmartre; Chamonix near Mont Blanc. Dates: 17 January 2027 a Sunday, 18 a Monday; 25 December 2026 a Friday. The flight delay, the twins’ visit, Mme Petit’s holiday, Sofia’s illness and Linh’s cousin are fictional.

Rules checked and found accurate: the être verbs (movement or change of state) and their participles; agreement with the subject (mixed group masculine plural; on often agrees with the people meant); no agreement with avoir; ne… pas around être; liaisons [z] after suis and [t] after est / sont; décoller / atterrir with avoir; naître → né, mourir → mort (agreement audible), devenir → devenu with no article before a job; en + year; la veille / le lendemain in past narration; je suis resté une semaine (no pour).

## Week 15 — Habits and childhood: the imparfait (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Imparfait formation; past habits | 21 | A confusing mistakes row and an unclear note on -aient rewritten. A writing hint for imparfait endings also matched mais / jamais / français; excluded. |
| 2 Hearing the imparfait; school memories | 20 | Answers rebalanced (64% in one slot). |
| 3 Describing the past: c’était, il y avait, il faisait | 17 | A non-word distractor (est été) replaced; an object pronoun (je l’aidais) and chez eux replaced; seven words annotated; word counts corrected. |
| 4 Spelling (mangeais, commençais), seasons, then and now; writing | 15 | Two non-word distractors (commencait, commenceait) replaced. A generated plural (printempss) fixed. One exercise added. |
| 5 Then and now: ne… plus, still, childhood dreams (speaking) | 15 | fumer, Pose-moi and Qu’est-ce qui (all later) replaced; an overstated note on pareil reworded; one exercise added. |
| 6 Week 15 review and check | 25 | Two non-word distractors (fait été, mangeions) replaced. Two items where the present was also correct got a past context. Object pronouns removed from the model. |

**Recurring risk (again):** invented forms as distractors — six this week (est été, commencait, commenceait, fait été, mangeions, and one in week 13 style). A useful check before writing any multiple-choice item on verb forms: every option must be a form a French dictionary or conjugation table contains.

**New check worth adding to QA (not done yet):** an item whose blank could also take the present tense when there is no past context. Two slipped into day 6; noted in `TASKS.md`.

Facts checked: Wednesday became the school day off in France in 1972; the Vieux-Port fish market in Marseille; tube houses in Hanoi’s old quarter; Yokohama near Tokyo. M. Garnier’s school, the local radio programme, Hugo’s grandfather’s cinema and Bastien’s grandmother’s arrival in 1975 are fictional.

Rules checked and found accurate: imparfait from the nous stem with -ais, -ais, -ait, -ions, -iez, -aient; être → ét-; je mangeais / nous mangions; je commençais / vous commenciez; nous riions; imparfait for habits, descriptions and age; il y avait / il faisait / c’était; avant + imparfait vs maintenant + present; ne… plus (de); toujours / encore = still; en été, en automne, en hiver, au printemps.

## Week 16 — Narrating events: passé composé vs imparfait; four-week checkpoint (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Scene vs events; quand / pendant que | 21 | The pendant que item accepted two tenses (ma sœur téléphonait is also correct French); trois fois added to force the passé composé. Dates checked: Monday 1 February 2027, class now in room 15 (announced in week 12). |
| 2 La Chandeleur crêpe evening; hearing the tense | 22 | v-chance renamed v-chance-nom (Quelle chance ! already exists from week 13). Bonne nuit at a 7 p.m. send-off corrected to bonne soirée. An English-option MCQ was spell-checked as French; options given Vietnamese translations. Chandeleur facts (2 February, the coin tradition) and Sofia’s Tuesday night shift verified. |
| 3 Reading: a lost cat and a fait divers | 18 | Invented participle distractors (ouvri, ouvru) replaced with real forms (ouvrez, ouvrir). Missing plural on les devoirs added; a typography error (space before a comma) fixed; word counts corrected. Line D facts and Moka/Mei continuity verified. |
| 4 States vs changes; writing a memorable day | 16 | A reading question quoted le ciel était gris although the text says il faisait gris; aligned. The model called a studio a chambre; rewritten. The j’ai été surprise item also accepted j’étais, so it now tests the auxiliary (j’ai été, never je suis été). Answers rebalanced (73% in one slot). |
| 5 Telling an anecdote and reacting | 15 | An ambiguous vouloir item (j’ai voulu parler is also correct) replaced with a week-15 childhood-wish review. A confusing dictation note rewritten. Register notes checked: Devine quoi ! and C’est pas vrai ! marked as tu-only; neutral forms given for the teacher. |
| 6 Review; four-week checkpoint (weeks 13–16) | 29 | Story error: Carmen lives in Madrid, so « Sofia et Carmen sont allées à Madrid » made no sense; replaced with Linh and Léa’s Saturday market trip. A speaking reference modelled hesitation around an untaught object pronoun; cleaned. Facts verified against docs/CHARACTERS.md (Mme Dubois born in Bordeaux; Max the dog). |

**Recurring risks this week:** (1) multiple-choice tense items where both tenses are grammatically possible without more context — every passé composé vs imparfait item now carries a disambiguator (trois fois, tout le temps, a parenthesis) or an explanation of the intended reading; (2) story facts that sound right but contradict the character sheet (Carmen already lives in Madrid).

## Week 17 — Daily responsibilities: reflexive verbs (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Reflexives in the present; the morning routine | 20 | A listening item dragged in untaught health vocabulary (c’est bon pour la santé); replaced. A straight apostrophe in an accepted answer removed (the grader normalises apostrophes). |
| 2 Hearing the pronouns; weekday vs weekend | 19 | d’habitude proposed as new but taught in week 6; replaced with prêt / prête. ?! typography fixed; a drafting fragment removed from a prompt; shhh (unknown to the English dictionary) → quiet. |
| 3 Reading: a survey, Sofia’s night-shift day, Moka | 17 | je vis (vivre untaught) → je fais comme tout le monde. Word counts corrected. |
| 4 Reflexives in the passé composé; a difficult morning | 16 | rater and en avance proposed as new but taught in weeks 13–14; replaced with miroir and serviette. j’ai couru (untaught participle) removed; the model said je me suis trompée de jour although the mistake was the hour — corrected to d’heure. An English table cell was being spell-checked as French. |
| 5 Reflexive imperatives; talking about routines | 16 | Lave-toi les mains used untaught main; replaced with Brosse-toi les dents. Command-vs-statement listening relies on word order, never on intonation the TTS may not produce. |
| 6 Week 17 review and check | 26 | Un réveil à quatre pieds corrected to à quatre pattes (animals have pattes) with a gloss; Je sais (savoir untaught) annotated; answers rebalanced (60% in one slot); a reading question mislabelled as listening fixed; word count corrected. |

**Recurring risk:** proposing “new” vocabulary that an earlier week already taught under another guise (d’habitude W6, rater W13, en avance W14) — the duplicate-ID check catches identical IDs, but only a search of VOCABULARY_INDEX.md catches the word itself; three slipped through drafting this week before the check.

## Week 18 — People and comparisons: comparatives and superlatives (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 plus / moins / aussi … que; meilleur | 20 | agréable used before being taught; added as a word. An item where aussi was also a correct answer given the (+) cue. Family facts verified (Hoa, Nam, Carmen, Théo, Jules). |
| 2 The three sounds of plus; two debates | 18 | A question/options mismatch fixed (why → what prices). The ne… plus example reused fumer, removed in week 15; replaced. The January match score (Lyon 2–1) matches week 13. |
| 3 Reading: Hanoï–Lyon; two housing ads | 17 | moto and tranquille were already taught (weeks 15 and 9); replaced with vivant and monde. Untaught structures (elles me manquent, je vis) rewritten; huit millions annotated. The plus de tip rebuilt around the real [plys]/[ply] minimal pair. The ad made clearly distinct from Mei’s full flat-share. |
| 4 Superlatives; meilleur vs mieux | 16 | The grand/haut item was ambiguous (une grande tour is correct); now tests people. connaître, j’y vais, il n’y a personne, problème, terrasse removed from models (untaught). Lyon facts verified (two hills; the Rhône a fleuve, the Saône a rivière). Answers rebalanced. |
| 5 Opinions: agreeing and disagreeing | 15 | moi non plus already taught in week 7; replaced with nager. la mer de Đà Nẵng → la plage de Đà Nẵng. Register note: Devine-style informality kept between friends; polite forms offered. |
| 6 Week 18 review and check | 26 | Summary-table rules were spell-checked as French; made bilingual. hésiter removed from the model. Yuki’s room placed in another street so it cannot be read as Mei’s full flat-share. |

**Recurring risks:** (1) again, “new” words already taught (moto, tranquille, moi non plus) — now checked against VOCABULARY_INDEX.md before drafting each day; (2) comparison items where a second option is also grammatical — every degree item now carries a (+) / (−) / (=) cue or a numeric context.

## Week 19 — Travel and transport (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Itineraries: de…à, jusqu’à, en/à, durer | 21 | aller simple proposed as new but taught in week 12; replaced with contrôleur. ?! and spacing errors fixed; an English table fragment made bilingual. |
| 2 Station announcements | 20 | à destination de and en provenance de proposed as new but taught in week 12; replaced with supprimé and tableau. The SNCF announcement order (train + where + time + platform) verified; hủy replaced with bỏ for the Vietnamese dictionary. |
| 3 Reading: Thu’s directions; the board | 18 | **Fact fix:** since the 2024 extension, Olympiades is no longer the terminus of Paris line 14 (Aéroport d’Orly is) and gare de Lyon → Olympiades is four stops, not five. arrêt and perdu were taught in week 9; replaced with terminus and chemin. coucou, envie de te voir, conducteur removed or annotated. Answers rebalanced. |
| 4 Planning the stay; visiter vs rendre visite à | 16 | gratuit and parapluie taught in weeks 12 and 3; replaced with passeport and pluie. A hint regex failed its own model (j’arrive samedi matin à…); widened. The model greeted Léa although the task says another city and Léa lives in Lyon; renamed. |
| 5 At the counter: problems and solutions | 16 | Object pronouns kept out — the tip openly defers je peux l’échanger to week 21. Bastien’s missed train matches his established lateness and his Grenoble grandparents. Answers rebalanced; spacing fixed. |
| 6 Week 19 review and check | 26 | Linh’s story self-corrects j’ai couru (untaught) into je suis partie très vite. The refund FAQ keeps figures vague and the company fictional. Place names (Hội An, Vaulx-en-Velin, Tolbiac) added to the allow list. |

**Recurring risk (now structural):** week 12’s ticket-buying day already taught much of the station register (aller simple, à destination de, en provenance de, guichet, voie…). Five duplicates were caught this week by checking VOCABULARY_INDEX.md and vocabcheck.js — for later travel-adjacent weeks (20 health, 24 milestone), re-read week 12 and 19 word lists before drafting.

## Week 20 — Health and everyday problems; four-week checkpoint (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The body; avoir mal à; être malade | 20 | Answers rebalanced (67%). The article-not-possessive rule cross-checked with week 17 (se brosser les dents); character facts (Nam’s football, Linh’s Paris walking) verified. |
| 2 At the doctor’s; devoir | 19 | Fever written the French way (38,5); dosage and diagnosis kept realistic; Dr Morel is Minh’s established doctor (week 6); vous register throughout. |
| 3 Advice and il faut; a medicine label | 17 | A careless scripted edit briefly corrupted one question — the build caught it and it was repaired; the batch-edit script lesson: always assert the old string. Toussol (fictional) added to the allow list. |
| 4 Modal toolbox; the excuse message | 16 | **Timeline fix:** class meets Monday and Wednesday, so Minh (writing Tuesday) only misses Wednesday. dire que (week 30) removed; an emoji distractor and a joke option replaced; garage, réunion (untaught) removed; ambiguous modal items got meaning cues. |
| 5 At the pharmacy; giving advice | 16 | Pharmacy warnings consistent with the day-3 label (no syrup before driving); carte Vitale as cultural gloss only; ph = [f]. |
| 6 Four-week checkpoint (weeks 17–20) | 29 | Two options that gave away their answers replaced; t’asseoir (untaught s’asseoir) → te reposer. Anna’s recovery timeline, Yuki’s Wednesday 3 March arrival and the lui self-correction (object pronouns arrive in week 21) verified. |

**Recurring risks:** (1) story timelines — twice this month a message contradicted the Monday/Wednesday class schedule; now checked against docs/CHARACTERS.md before writing any absence or appointment; (2) scripted batch edits must assert the exact old string, or they can silently corrupt an exercise (one was caught by the build this week).

## Week 21 — Objects and recipients: object pronouns (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 le, la, l’, les; me, te, nous, vous | 20 | lunettes already taught (week 3); replaced with portable. Single-pronoun-per-sentence policy enforced everywhere (doubles are out of scope, and the dialogues joke about it). |
| 2 Hearing pronouns; the surprise plan | 22 | boisson was in use but never taught; added. ne la sait pas (odd with savoir) replaced; a confused elision explanation rewritten. All listening contrasts are segmental (the liaison z), never TTS intonation. |
| 3 lui and leur | 18 | lui taught as “to him AND to her”; manquer’s reversed logic given its own card. Mme Petit gains a daughter in Canada (new fact, no contradiction). Rebalanced twice. |
| 4 le/la/les vs lui/leur; the passé composé | 16 | dire already taught (week 13); replaced with bise. Preceding-direct-object agreement is recognition-only (examples, no production). A quoting error in a hint regex and a garbled checklist fixed. |
| 5 The party: giving, thanking, toasting | 16 | plaire and espérer (untaught) removed from prompts; two self-corrections cleaned from tips; ?! typography fixed. Bastien arrives on time for once — the pay-off of his lateness arc. |
| 6 Week 21 review and check | 26 | A hint regex failed its own model (missing space); en souriant (gerund) removed; answers rebalanced (70%). The grandmother’s fluent French matches her 1975 arrival. |

**Recurring risk:** hint regexes that fail their own model (two this month) — every write task is now spot-checked by QA’s model-passes-hints rule, but alternations need a trailing space or boundary on each branch.

## Week 22 — Future plans: the futur simple (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Regular futur simple; proche vs simple | 19 | **Answer-key grammar fix:** « mes parents visiteront en France » was ungrammatical (visiter is transitive) — the item now reads … la France, with three real forms. A joke distractor, a j’en suis self-correction (en is B1) and a mettre reference (untaught) removed; the -ons/-ont mistakes row rebuilt around ils parlerons. un jour kept although vocabcheck flags jour (week 6): the set phrase “someday” is a distinct lexical item. |
| 2 Irregular stems; the forecast | 18 | Stem fragments (ser-, aur-…) in explanations replaced with full forms (the EN/VI spellcheckers flag fragments); ferai transcribed [fə.ʁe]; a pouvoir gap-fill where the present also fit re-anchored with L’année prochaine; joke options replaced. |
| 3 Horoscope and city plans | 17 | recevrez and énergie annotated; service (untaught) rephrased away; answer positions rebalanced from 62%. Zodiac date ranges verified (Poissons 19/2–20/3, Bélier 21/3–19/4, Taureau 20/4–20/5). |
| 4 quand + futur; si + présent; « Ma vie dans dix ans » | 16 | A « ___ . » frame (typography) rewritten; a fer-… self-correction cleaned. Linh at 29 and Minh at 30 in 2037 both match their files; Hoa working in Minh’s café is her first future fact (no contradiction). |
| 5 Summer plans and promises | 16 | dehors, sérieusement, une semaine entière, s’inquiéter and a mettre comparison (all untaught) replaced; answers rebalanced from 64%. The parlais/parlerai ear-training relies on the extra syllable and the r, which TTS renders reliably. |
| 6 Week 22 review and check | 26 | **Continuity fix:** Carmen is Sofia’s sister, not her friend, and the day-1 dream was to visit Japan, not live there — the blog text now says « Sofia visitera le Japon avec sa sœur Carmen ». Invented distractors allera / voirai replaced with real forms. Sunday 28 March 2027 verified as a Sunday; the picnic matches day 2 in every detail (20°, evening storm, leave before 19 h, plan B chez Léa, Yuki with Mei). |

**Recurring risks:** (1) marked answers can be ungrammatical in ways the answer-key grader cannot see (visiter + en France this week) — reread every mcq answer in its full sentence; (2) morphology talk (stems, endings) must use whole words in EN/VI explanation text, or the spellcheckers flag the fragments — write “plantera, ferez, seront” rather than “-ra / -rez”.

## Week 23 — Connecting ideas: qui, que, où and the linking words (2026-11-30)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 qui and que; Easter Monday riddles | 19 | Karim’s férié/fériée self-correction simplified to the correct form. Easter 2027 verified (Sunday 28 March → Monday 29 March férié, no class — consistent with the Monday/Wednesday schedule). vocabcheck came back clean this week. |
| 2 qui, qu’il, qu’elle by ear; the radio quiz | 21 | Saint-Exupéry facts verified (born Lyon 1900; Le Petit Prince). herbes (untaught) removed from a riddle; a self-correction cleaned from a reference answer; họa (họa sĩ) added to the Vietnamese allow list. |
| 3 The relative où; two blog texts | 18 | **The model used y (B1, week 25+) inside a self-correction** — rewritten with penser à. saison (untaught) replaced with le moment. Sofia’s and Hugo’s texts are built from their established files (market, night shifts, Mei’s bakery; the vanished grandfather cinema, the actor anecdote) — all checked. |
| 4 Linking words; the April-fool story | 16 | **Timeline fix:** the paper fish on Minh’s back was dated lundi — three days before 1 April; now aujourd’hui. j’ai couru and réunion (both flagged in earlier weeks) caught again in the model; réfléchir, croire, promenade, se presser (untaught) replaced; space-before-comma typography fixed. |
| 5 The Vieux-Lyon tour; recommending | 17 | pétanque (untaught) removed from a gap-fill; two playful self-corrections cleaned; the Saint-Jean glossary corrected from “quarter” to “cathedral”. The tour pays off Mei’s week-20 proposal; traboules and the cathedral’s age are real Lyon facts. |
| 6 Week 23 review and check | 26 | Yuki’s le plus beau quartier que je connais kept indicative (subjunctive after superlatives is B1; the colloquial indicative suits a learner). que Léa a préparées stays recognition-only agreement, as in week 21. |

**Recurring risks:** (1) untaught words slip into models through natural idiom (couru and réunion have now each been caught twice) — every model sentence gets a word-by-word pass against VOCABULARY_INDEX before QA; (2) “playful self-corrections” keep creeping into dialogues and reference answers — they are now cleaned everywhere except where a character corrects to the right form for a pedagogical reason, and that exception was not used this week.

## Week 24 — A2 integration and the A2 milestone (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Managing a conversation | 18 | **Canon guard:** an exercise line married Linh off in June — made anonymous (character names in exercise prompts create facts). The June exam is announced only as “a written test and a conversation”, matching day 3’s school letter. |
| 2 The Hanoi phone call | 20 | Bisous, répondeur/bip, occupé, centimètre (untaught) replaced; an invented Nam-writes-French fact swapped for Linh’s established letter habit. Time-zone check: April = summer time, Hanoi +5, so 9 a.m. / 2 p.m. is right and squares with week 5’s “six hours in winter”. je t’enverrai left as comprehension-only exposure. |
| 3 Reading correspondence | 18 | Another j’en suis self-correction caught (en is B1); retrouvé simplified; e-mail spelling fixed. **New canon, verified before writing:** written exam Wednesday 16 June 2027 18 h 30 salle 15 (a real Wednesday and a class day), orals the week of 21 June; Thu in Hanoi 2–20 August, Linh 5 July–~8 August, so the cousins overlap. |
| 4 The full letter; the five-question reread | 15 | Mixed-language options made French-only. The model letter re-checked against canon (5 July ticket; the week-16 airport tears; the week-21 card box). |
| 5 The language café | 17 | couramment was already taught in week 2 — caught by the build’s duplicate-ID check, replaced with faire des progrès. Omar (one-scene, Rabat) added to the allow list and CHARACTERS.md. |
| 6 A2 milestone | 37 | **Timeline fix:** the passé composé began in January (week 13), not February. An admirer self-correction and lui-même (untaught) cleaned. The 24-item check covers two items per week 13–24 (three listening); the intro repeats the week-12 honesty wording (self-check, not a scored test, certificate or DELF result). Linh’s «Six mois» reuses her week-16 arrival story exactly. |

**Recurring risks:** (1) exercise prompts and vocab examples quietly mint canon when they borrow character names — new rule: established names appear only with established or deliberately-new facts, otherwise the line goes anonymous (two catches this week); (2) the B1 clitic y and en keep trying to enter through idioms (j’en suis sûre this week, j’y pense last week) — grep models for « j’en », « j’y », « on en » before QA.

## Week 25 — Opinions and preferences (B1 begins) (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 penser / trouver / croire que | 18 | avoir tort caught by vocabcheck as a week-18 duplicate → replaced with la vérité. The subjunctive after je ne pense pas que is signposted to week 31; all exercises keep opinions affirmative. droit (untaught) replaced. |
| 2 Agreeing and disagreeing; the radio | 17 | **Canon fix:** Sofia has no car (week 1) — her call now argues from the night bus; attaquer (untaught) and a pour-mais coinage rephrased; minutes budget trimmed to 45/60. |
| 3 Online reviews; fact vs opinion | 18 | cuit annotated; je sais de quoi je parle (savoir untaught) and **another y self-correction** rewritten. New canon: Le Petit Hanoï, 4,2/5, Romain’s 40-minute wait, the owner’s reply. |
| 4 Structuring an opinion | 15 | erreurs / sans le savoir / me va très bien replaced with taught language; **another y self-correction** removed; one stray pattern caused 16 typography errors, fixed in bulk. |
| 5 The class debate | 17 | énergie removed from a reference; bánh mì allowed; debate casting restricted to the four established class members. |
| 6 Review and check | 26 | **The clitic en slipped in as a self-correction (qu’est-ce que tu en…)** — removed; an English word in a French table cell fixed. Day 6 pays off day 3 to the digit: ten-minute wait, two waitresses, twelve-euro dish. |

**Recurring risk, now confirmed as the top B1 hazard:** y and en keep entering through natural idiom, always disguised as “playful self-corrections” (three catches this week, five in three weeks). New rule applied from week 26: grep every source file for « j’y », « j’en », « tu en », « n’y », « en… » self-corrections before the first QA run, and write no self-corrections at all — the device is retired until y/en are taught (week 29).

## Week 26 — Past narratives and the plus-que-parfait (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The plus-que-parfait; the contest | 18 | four, catastrophe (untaught) replaced before QA. Contest canon set: true stories, 150 words, fête de la musique. |
| 2 Hearing the three pasts; the rehearsal | 19 | pressée / dedans replaced. The wallet retelling matches week 16 to the detail; the exaggerations are withdrawn in-scene (teaching exagérer / avouer). |
| 3 Mei’s story; the rules | 17 | **Real French error caught: jouait de piano → jouait du piano** (annotated). cœur, musicien, avancer, colocataires handled. New canon: Mozart the cat; deadline 15 May, results 5 June, reading 21 June. |
| 4 Shaping the story; the entry | 14 | gants, sel, recette, reprendre replaced; venir de + infinitive avoided; rebalanced from 78%. Linh’s model is her week-16 arrival, fact-checked line by line. |
| 5 Telling it aloud; repairs | 16 | couru nearly returned (third catch) — removed; English parentheticals inside French table cells fixed; rebalanced from 83%. The repair skill (pardon, je recommence; describe with qui/que) is the day’s topic — distinct from the retired decorative device. |
| 6 Review and check | 26 | The retired self-correction device tried to return twice (dedans… pardon; la mienne…) — cleaned, la mienne being an untaught possessive; était déjà removed from a distractor set as defensibly correct. |

**Recurring risks:** (1) the retired “self-correction” habit keeps resurfacing under new disguises — the pre-QA grep now also covers « … pardon », « — enfin », « euh, » in models and references; (2) kitchen and household nouns (four, sel, recette, gants, feuille) are a systematic untaught-vocabulary gap — check VOCABULARY_INDEX for every concrete noun in a model, not just the rare-looking ones.

## Week 27 — Advice and hypothetical situations: the conditionnel présent (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The conditionnel: politeness and dreams | 18 | poliment proposed as new but taught in week 25 (build duplicate-ID check) → merveilleux / merveilleuse. Stem fragments (ser-, pourr-…) replaced with full forms everywhere, per the week-22 rule. A decorative self-correction removed from a prompt before QA. Minh’s café dream matches his week-22 file; the March futur round is cited correctly. |
| 2 Hearing futur vs conditionnel; the radio game | 21 | magnifique (untaught) replaced; couper/autour kept out of models. Ear items restricted to il/ils/elle/nous forms, where [a]/[ɔ̃] vs [ɛ]/[jɔ̃] is TTS-reliable; the je merger (parlerai/parlerais) stated honestly. Karim’s answers reuse his missing-the-sea canon; manqueraient keeps week 21’s reversed logic. |
| 3 The advice column | 17 | « un petit pas par jour » used pas as an untaught noun — rephrased. elle ne sait pas annotated honestly (savoir still untaught). Inversion with je avoided (« Qu’est-ce que je devrais faire ? »). merveilleuse annotation removed once the word moved to day 1. |
| 4 The advice toolbox; Omar’s message | 14 | offre (untaught) → ce travail in the model; answers rebalanced from 67%. le mien and à louer annotated. The Omar–Minh meeting pays off week 24’s promise; Omar’s file respected (restaurant job next to the Café des Langues, Rabat, the dream). |
| 5 Polite requests; the Grenoble plan; muguet | 16 | « Qu’est-ce que je vous sers ? » (servir untaught) → « Qu’est-ce qu’il vous faut ? ». Answers rebalanced from 64%; pronunciation heading rewritten with whole forms. Timeline checked: voicemail Friday 30 April, muguet « demain » = Saturday 1 May; Grenoble Saturday 26 June is real, after the orals and before Linh’s 5 July flight. |
| 6 Review and check; the 1 May muguet | 26 | **The clitic en slipped into Bastien’s line (« vous en aurez besoin ») — removed; en arrives in week 29.** dès (untaught) removed from the model. A check item had Vietnamese inside its English options — rebuilt with whole-word French options. 1 May 2027 verified as a Saturday; the muguet street-selling tolerance and the fête du Travail closures are real French facts; Sofia’s hospital exception matches her file. |

**Recurring risks:** (1) the y/en clitics still try to enter through fixed idioms — this week « en avoir besoin » (sixth catch in four weeks); the pre-QA grep now also covers « en aur », « en av », « en veu » after « vous/tu/on »; (2) adverbs in -ment are easy to propose twice (poliment, week 25) because a search for the adjective (« poli ») misses them — vocabcheck or a search for the full adverb is now part of drafting; (3) morphology fragments (ser-, -rions) keep being the natural way to explain conjugation and keep tripping the spellcheckers — write whole forms (« nous pourrons → nous pourrions ») from the first draft.

## Week 28 — Conditions and consequences: the si machines; four-week checkpoint (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 si + présent → futur; si + imparfait → conditionnel | 18 | voler (untaught) removed from a gap-fill; fier / fière glossed on first use; answers rebalanced from 67%. The golden rule (after si, never the conditional) stated and tested twice; s’il vs si elle covered. Minh’s and Anna’s dreams match weeks 22 and 27. |
| 2 Hearing real vs imagined si; the « Et si… ? » game | 21 | Ear items limited to audible contrasts (gagnes/gagnais, fait/faisait, part/partait, ira/irait) — no je forms, per the week-27 honesty note. Hoa’s visit kept hypothetical (no canon minted). cược (a real Vietnamese word missing from Hunspell) added to the allow list. |
| 3 The personality quiz | 17 | découverte and spectateurs (untaught) replaced; refuser kept for day 5, the quiz says je dirais non. Scoring verified complete (3 questions → 3–9 points, three profiles with no gap). The Linh callback matches her week-19 file. Rebalanced from 57%. |
| 4 grâce à, à cause de; the Grenoble confirmation | 14 | A bare « a » removed from an accepted answer (only à is right). grâce à + il → lui taught as a mistakes row. The 9 h 15 train echoes the January canon; one day à cause des examens. Rebalanced from 70%. |
| 5 Negotiating with conditions; the 8 May plan | 16 | Hủy replaced with Bỏ (same dictionary gap as week 19); mettre (untaught) rewritten out of a reference. The plan-B-chez-Léa echo matches week 22; the 8 May facts (Victoire 1945, closed shops) are real. Rebalanced from 67%. |
| 6 Checkpoint weeks 25–28 | 28 | **A passive slipped into a prompt (le pain était acheté — week 36 material) — rewritten active.** The verb pique-niquer (untaught) → faire un pique-nique; savoir removed from a reference. Ascension verified as Thursday 6 May 2027 (Easter 28 March + 39 days). 12-item check: three per week, honesty wording as in weeks 12/24. |

**Recurring risks:** (1) structures from LATER weeks now sneak in, not only vocabulary — a passive this week, the en clitic last week; the pre-QA grep now includes « était/été + participle-as-passive » spot checks in prompts and models; (2) a taught noun invites its untaught verb (pique-nique → je pique-nique) — check the exact part of speech, not the lemma family; (3) Vietnamese dictionary gaps repeat (hủy twice now, cược new) — check docs/QA_REPORT.md’s vi warnings against a human eye before adding to the allow list, since a flagged word can also be a real typo.

## Week 29 — Pronoun development: y and en (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 en: quantities and de | 18 | mettre caught twice (j’en ai mis → envoyé; en met partout → en demande) — fifth catch of this verb; an imperative with a double pronoun (achète-m’en) removed as too early; rebalanced from 64%. The parcel line pays off week 21’s canon. |
| 2 Hearing en; the market | 21 | **A self-correction hidden in an AUDIO item also contradicted its keyed answer** (une douzaine… non, deux paniers) — cut. Ear items rely on the nasal [ɑ̃] + liaison n, TTS-safe. Market facts (daily Croix-Rousse market, May strawberries) are real. |
| 3 y: places; the travel checklist | 17 | à l’étranger and sud were already taught (weeks 14, 22) — vocabcheck caught both; replaced with valable and frontière. A review item placing the group chez Léa in March contradicted canon (plan B never used) — rewritten. Visa facts kept generic. |
| 4 y / en with verb + à / de | 14 | The retired self-correction returned with an English word inside (chaque exchange… pardon) — cut; **the plan table doubled the preposition (J’en ai besoin DE…)** — a real French error, corrected; bien travailler order fixed. People-vs-things rule (à elle, not y) taught and tested. Rebalanced from 60%. |
| 5 The little phrases | 16 | An intonation-only item (On y va ? / !) replaced per the TTS rule; Ça y est IPA simplified; a review item with an unanchored en rebuilt. Canon: forty entries on deadline eve. |
| 6 Review and check | 26 | savoir in a reference (je sais que) — sixth catch; summary-table cells with English text and bare semicolons made bilingual (typography check). New canon: 42 entries, 4 from the group; jury reads three weeks; evening results-talk banned until 5 June. New topic label exams. |

**Recurring risks:** (1) mettre is now the most-caught untaught verb (five times) — it is on the pre-QA grep list with couru and réunion; (2) self-corrections have found two new hiding places this month: inside audio strings and with English words embedded — the grep now runs over audio: fields too; (3) duplicate checking must include PHRASES (à l’étranger, week 14), not only single words — vocabcheck catches ids, but the French-form check needs the whole expression searched.

## Week 30 — Reporting information: indirect speech (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 dire que, demander si; the telephone game | 18 | magnifique and catastrophe (repeat offenders) removed; **a hint regex whose lookahead rejected its own model (qu’elle) caught by QA’s model-passes-hints rule**. Pentecôte (real 2027 holiday) explains the moved class in-story. |
| 2 Taking phone messages | 21 | rappeler proposed as new but taught in week 12 — removed, recycled as known; Mme Royer allowed. Ear items contrast je vs the frame, never intonation. Office canon respected. |
| 3 Reported speech in print; the family relay | 17 | article was week-16 vocabulary — removed. **Canon fix: Thu’s email made Nam seventeen; he was fifteen in week 5 — rewritten age-neutral.** The paper recaps the contest canon to the digit. |
| 4 dire de + infinitive; ce que; the relay email | 14 | A Vietnamese fragment (-uire) rewritten with whole forms; a wrong hyphen (Réponds-vite) fixed; hủy caught a third time. The negative order (de ne pas + inf) tested. Omar’s invitation pays off week 28. |
| 5 The live messenger | 16 | **First sanctioned use of the self-correction device since its retirement:** the reference shows the messenger catching a relay error — the taught skill itself; logged as the week-23 pedagogical exception. email → e-mail; an invented fragment (ildiqu’) removed; rebalanced from 92%, the record. |
| 6 Review and check | 26 | **A tense backshift (a dit que tu avais…) rewritten into a present frame — concordance des temps stays untaught at this level**; a decorative self-correction and Tant pis (untaught) removed. Karim’s correction confirms his file: two sisters, no brothers. |

**Recurring risks:** (1) hint regexes with trailing lookaheads after an alternation that can end on an apostrophe — the lookahead then reads the next letter and rejects the model; pattern to prefer: qu(e |[’']); (2) tense backshift after past reporting frames will keep trying to enter from natural French — until it is taught, every reporting frame in content stays in the present; (3) one-scene callers and quiz authors need allow-list entries at drafting time (Royer), not at QA time.

## Week 31 — Relationships and emotions: the introductory subjonctif (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Formation; il faut que | 18 | Stem fragments in the formation table rewritten as whole forms (the week-22 rule, caught again); an unverified gloss attribution dropped; a French reference that named a course week number rewritten. il faut + infinitive vs il faut que + subjunctive contrasted explicitly. |
| 2 Hearing the stars; operation results day | 21 | Ear items restricted to audible star pairs (vient/vienne, va/aille, est/soit, fait/fasse); the -er honesty note repeated. New canon: the 5 June plan (café 10:30, Mei’s computer, lunch at noon whatever happens). |
| 3 Emotion + que; the blog | 17 | **A past subjunctive (que vous soyez devenus) simplified to the present — only the subjonctif présent is taught**; savoir annotated honestly in the card text. The heart-vs-head contrast (emotion → subjunctive; sûr/penser que → indicative) is the day’s tested core. |
| 4 vouloir que; the infinitive rule | 14 | quoi qu’il arrive and toucher removed from the model; je veux que je réussisse banned in a mistakes row; the subj abbreviation spelled out after both spellcheckers flagged it. The secret card plants a quiet post-exam arc. |
| 5 Caring out loud; Mothers’ Day | 16 | Chloé returns consistent with her file; the +5 Hanoi summer gap matches week 24; answers rebalanced from 83%. N’aie pas peur taught as a block (the imperative of avoir borrowing the subjunctive form). |
| 6 Review and check | 26 | A pronominal passive (s’apprend — week 36 material) rewritten; Léa’s Annecy-with-Max trip and Karim’s twenty-seven years of « mange plus » both match their files. Check covers formation, triggers, the indicative trap and the infinitive rule. |

**Recurring risks:** (1) advanced subjunctive forms (past subjunctive, quoi que) leak in as soon as the mood is unlocked — the pre-QA grep now covers « soyez devenu », « quoi qu », « bien que », « pour que » until each is taught; (2) learner-facing French must never cite course week numbers — those live in notes and explanations only; (3) pronominal passives (ça s’apprend, ça se dit) are week-36 material and keep arriving through natural idiom.

## Week 32 — The media week and the results: checkpoint 29–32 (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Sources; headline style | 18 | **An untaught passive (les trois histoires seront choisies) removed from the dialogue, an explanation and a dictation** — rewritten active (le jury choisira); hủy (correct Vietnamese, Hunspell gap) allow-listed; answer positions rebalanced from 75% |
| 2 The radio bulletin | 21 | Number ear-items checked TTS-safe (huit/dix-huit/vingt-huit are distinct words); la mairie glossed on first use; bulletin facts aligned with day 3's feature; rebalanced from 88% |
| 3 The culture feature | 17 | Fête de la musique facts verified (created 1982 by the ministère de la Culture, 21 June = longest day, free, open to all); des dizaines de annotated; lues par leurs auteurs kept only as glossed reading exposure; rebalanced from 100% |
| 4 The résumé method | 14 | Model checked against its own hint regexes and the three contract rules; summarised facts re-checked against the week-30 article; rebalanced from 80% |
| 5 The press review; the eve | 16 | exposé (untaught) replaced twice; mon colocataire (untaught; Minh has no flatmate in canon) → mon voisin; an untaught grand ménage reference rewritten from taught words; mixed-language table cells made bilingual (was a QA typography error); rebalanced from 100% |
| 6 Checkpoint and the results | 27 | « Moi ?! » → « Moi ? Moi ? » (typography, en/vi matched); the results line and its dictation simplified to the active voice; au premier rang (rang untaught) → tout près de vous; context line made to honour week-31 canon (Omar present, Minh reassuring Yuki); Yuki's payoff quotes her week-31 line verbatim; winners' titles verified against week 26; rebalanced from 100% |

**Recurring risks:** (1) the passive keeps leaking in through news register — journalism loves it (seront choisies, sont lues); until week 36, keep news sentences active (le jury choisira, leurs auteurs liront) and allow only glossed participial exposure in readings; (2) media-week vocabulary invites untaught register words (exposé, colocataire, rang, ménage) into examples and speaking references — check every reference sentence word by word, not just exercises; (3) French multi-sign punctuation (?!) fails the typography QA — double the word instead (« Moi ? Moi ? »); (4) table cells must be monolingual or L()-bilingual: an English aside inside a French cell trips both spellcheckers; (5) when a story scene pays off an earlier plan (Opération 5 juin), re-read the plan's week first — the details (10 h 30, Mei's laptop, Omar summoned, Minh's reassurance job, noon lunch win-or-lose) are all canon and all checkable.

## Week 33 — Education and learning: the relative pronoun dont (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 dont for de-complements | 19 | **A wrong accepted answer removed: qu’ before j’apprends** (que does not elide before a consonant sound); a vocab example that miscounted the canon grammar cards made generic; entier and bare-noun progrès rewritten in the model. Dont is taught in-story as « une petite clé » so week 31’s « last grammar door » canon stays true. |
| 2 Hearing dont vs donc; the liaison | 20 | **Canon fix: a line made Karim the café’s owner and gave him an invented coffee-contest win** — he is a waiter (week 1), both rewritten; the petit-ami liaison example (boyfriend connotation) dropped; approcher (untaught) → arrive; sommeil promoted to taught vocabulary; rebalanced from 56%. donc’s [k] stated honestly (« almost always »). |
| 3 Reading: learning at every age | 16 | **Canon fix: the flyer claimed three winners came from the médiathèque workshop — only Mei is canon (week 13)** → une gagnante; Mme Dubois’s Vietnamese pays off her verified week-22 promise (new canon: started April, 30 min/day); patient glossed as adjective against the week-17 hospital noun; patience, maximum, guitare, tour (round), échelle, publique, se servir rewritten from taught words. |
| 4 dont + article, ce dont; explaining in steps | 15 | guitare slipped back in → piano; redire → répéter; carnet → cahier; plein and remplacer rewritten; the « dont + sa » trap taught as a mistakes row; card seventeen written as a bonus so the week-29 sixteen-card pact stays exact; all five writing hints verified against the model. |
| 5 The definitions game | 13 | **The patron slip caught again in Omar’s flattery** (tu es le patron → tu travailles dans un café); se servir → avoir besoin; quand même, doux, mystère, gratuitement rewritten; « Merde ! » kept as the real pre-exam tradition with an explicit informal-register gloss; the oral-repair reference uses the sanctioned self-correction (it demonstrates the taught skill, week 26/30 exception); rebalanced from 70%. |
| 6 Review and check | 23 | Two explanation quotes updated after their dialogue lines changed; promenade (untaught noun) rewritten around se promener; en forme removed; Minh quotes the week-31 « soirées douces » verbatim. 10-item check over the three dont jobs, dont vs donc, c’est-à-dire and the education words, with the standard honesty wording. |

**Recurring risks:** (1) flattering dialogue promotes characters — Karim was made « le patron » twice in one week (he is a waiter); check every compliment against the person’s file, not just facts stated as facts; (2) a corrected untaught word (guitare) can re-enter through a different day drafted earlier — after replacing a word, grep the whole week for it, not the file it was found in; (3) accepted answers need their own grammar pass: qu’ was accepted where elision is impossible (que + j-), i.e. answer keys can be wrong in French even when the intended answer is right; (4) nouns of taught verbs keep arriving (promenade for se promener, explication was fine only because it was being taught) — the lemma-family check from week 28 applies in both directions.

## Week 34 — Work and professional life: register and professional correspondence (2026-12-01)

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The register system | 18 | diriger and the bare noun aide (untaught) rewritten; examinateur promoted to taught vocabulary; the dossier Garnier reused from week-30 canon. The golden rule (tu is the other person’s gift) and the class’s both-ways vous anchor the map; answers rebalanced from 69%. |
| 2 Hearing register; the interview | 21 | intérêt and amical rewritten from taught words. **Timeline kept honest: the cover interview runs Tuesday because the July leave was agreed verbally weeks ago — day 4’s email puts it in writing, the French order of things.** One-scene candidate Camille Roche allow-listed. The t’as/t’es reduction taught as hear-it-don’t-write-it. |
| 3 Two letters, two worlds | 15 | « Ça y est !!! » trimmed to one mark (the multi-sign rule); an annotation misdating confirmer (week 28, not 19) removed; **cordialement caught by the build as already taught in week 7** — used as known; answers rebalanced from 69%. The pact’s ice creams pay off exactly (Bastien, the park, 16 June, fine weather); the chat celebrates finishing, never results. |
| 4 Building the formal email | 14 | **le poste taught as the gender twin of week 9’s la poste** under a distinct ID after the build caught the duplicate — the one remaining QA warning is this deliberate twin, explained here; the grand « Je vous prie d’agréer » kept recognition-only; the leave dates match Linh’s canon (5 July – ~6 August); answers rebalanced from 91%, the week’s worst. |
| 5 The right hello; the mock oral | 13 | **sourire used as a verb twice — only the noun is taught — rewritten**; a day-1 gloss (costume) reused without a local gloss → tablier; bienvenue removed from an audio item; Yuki’s « Bonjour monsieur… euh, bonsoir monsieur ! » kept as a sanctioned self-correction (it is the drilled greeting-register skill); answers rebalanced from 70%. |
| 6 Review and check | 23 | **Canon logic fix: the Camille-hired news moved from Yuki to Linh — only Linh has the office connection**; jumeau, capitaine, doigt, profiter rewritten (chef, main, bon voyage); Karim’s fête-de-la-musique line restates the canon to the digit (Monday 21 June, 21 h, place du marché, three stories, two from their table); answers rebalanced from 60%. |

**Recurring risks:** (1) character knowledge boundaries — news tends to come out of whichever mouth is narratively convenient (Yuki announcing office business this week, Omar promoting Karim last week); before giving a character a fact, ask HOW they would know it; (2) nouns and verbs keep crossing their taught/untaught line in both directions (sourire noun ≠ sourire verb, promenade/se promener last week) — check the exact part of speech every time; (3) a story event agreed in dialogue (the verbal leave agreement) and its formal paperwork are different beats — sequence them deliberately or QA-proof readers will find the office hiring cover for a leave nobody asked for.

## Week 35 — Environment and society: cause, consequence, purpose, introductory concession (2026-12-01)

First week written under the owner’s new **French-culture-first** rule (CLAUDE.md, CONTENT_AUTHORING.md). Cultural anchors, each checked as well-established fact before use: the fête de la musique (1982, Jack Lang, 21 June = longest day); Lyon between Rhône and Saône, Vélo’v (2005), the saint-marcellin; the baguette craft on UNESCO’s intangible heritage list (2022); Eugène Poubelle (1883–1884); the deposit cup (consigne); pain perdu and the 2016 anti-food-waste law (large supermarkets donate unsold food); the « loi 1901 » association; Brittany; the Wallace fountains (1870s); the Eiffel Tower for the 1889 Exposition and the artists’ protest; the 1936 Front populaire paid holidays and today’s five weeks (1982); the 35-hour week; Coco Chanel and the little black dress (1926); Grasse and perfume; the « natural French look » as a cliché to debate; French table debate and râler; the 2016 single-use plastic-bag ban; Grenoble — three massifs, Bastille cable car (1934, « les bulles »), 1968 Winter Olympics, European Green Capital 2022, gratin dauphinois, walnuts, Stendhal (1783). Anything less certain (volunteering rates, the yellow bin everywhere, waste statistics) was hedged or cut.

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Why? Because… so… | 20 | créer (untaught) rewritten twice; servir removed from the model; bouchon kept out of learner models (« petits restaurants lyonnais »); straight-apostrophe variant removed from an answer key; answers rebalanced. Canon planted: orals Monday 21 (Linh, Mei, Anna) and Wednesday 23 June; topics on the city, the environment, society; **results by email Friday 2 July** (three days before Linh’s flight). |
| 2 The longest day, heard again | 20 | **Negation: « je n’ai jamais vu une fête » → « de fête »**; servir removed again (« sert cent fois »); a dictation note that cited a word not in its sentence fixed; Poubelle dated 1883–1884; « patrimoine immatériel » named precisely; the yellow bin hedged; answers rebalanced from 73%. |
| 3 The oral, the paper and the card | 18 | « puisque il » in a grammar table fixed; travaux, milliers, emballages (untaught) rewritten; **a passive (« le pique-nique est annulé ») caught and made active**; an unverifiable volunteering statistic removed. **Pay-off: the secret card (planted week 31) is given after the last oral, Wednesday 23 June**; Mme Dubois answers « cảm ơn các em », her week-33 Vietnamese. Answers rebalanced from 64%. |
| 4 So that… even if… | 18 | Only taught subjunctive forms (no puisse); bouger, créer, cadres, légale rewritten; English asides removed from French table cells; **Linh’s post no longer used a past reporting frame (« on m’a demandé pourquoi je prends » — backshift still deferred) and no longer invented a daily-cycling fact**; « depuis un an » corrected to « depuis des mois » (she has not been away a full year). |
| 5 Disagree like the French | 15 | A self-contradicting note on certes rewritten; the 2016 ban stated correctly (single-use bags, not « free » bags); se disputer, N’importe quoi, pénible, tissu (untaught) removed from references and distractors; **maquillage added as taught vocabulary because the owner-requested beauty content needed it in a speaking reference** (recurring risk: reference sentences again); answers rebalanced. |
| 6 Review: the Grenoble day | 24 | Canon paid exactly (9 h 15 train, Bastien first — his written May promise —, Omar’s mother’s cornes de gazelle, the grand phở in the evening). puisse replaced by soyez; servir, attirer, visiteurs, rond, pique-niquer, bouchon removed; a walk-up-vs-cable-car contradiction removed; Grenoble no longer « petite ». New row in CHARACTERS for Bastien’s grandmother. |

**Recurring risks:** (1) **culture invites untaught vocabulary** — a real fact pulls its own words (bouchon, attirer, visiteurs, créer, servir); write culture facts with taught words and annotate the rest in readings, never in models or speaking references; (2) culture invites **unverified numbers** — keep only dates and facts you are sure of, hedge (« souvent ») or cut the rest; (3) the subjunctive unlocked by pour que / bien que tempts irregular forms not taught yet (puisse) — only the week-31 stars and ils-stem forms; (4) a written-up exam story tends to slip into reported past (« on m’a demandé pourquoi… ») — backshift is still untaught.

## Week 36 — Technology and daily life: the passive voice and its alternatives; four-week checkpoint 33–36 (2026-12-01)

The passive, banned until now, is introduced in a controlled order: present and passé composé (day 1), by ear (day 2), other tenses in reading (day 3), then the alternatives French speakers actually prefer — on + active and se + verb — with the rule that verbs with à have no passive (day 4). The independent review pass was done by a second AI reader working from the files only. Cultural anchors (each checked as well established): TGV Paris–Lyon, the first TGV line (1981); the Minitel (1980s, switched off 30 June 2012); « ordinateur » coined in 1955 for IBM France; « logiciel » (c. 1970); the bonjour-to-everyone office rule and lunch away from the screen; the Institut Lumière (villa c. 1900 by Antoine Lumière, first film 1895 at the Monplaisir factory, rue du Premier-Film, the cinématographe as camera and projector); the fête des Lumières (8 December, since 1852, unrelated to the brothers); Pascal’s calculating machine (1642); the Montgolfier balloon (Annonay, 1783); the Jacquard loom and the canuts of the Croix-Rousse; Louis Braille; the smart card (Moreno, 1974); the 2018 phone ban in écoles and collèges; the 2017 droit à la déconnexion; « ça ne se fait pas » and the phone at the table; the French meal on UNESCO’s list (2010); the Parc de la Tête d’Or (1857); Fourvière; 14 July; Breton galette vs crêpe; the Mont-Saint-Michel in Normandy; Hanoi’s Temple of Literature (1070/1076); cà phê trứng. In-story: Camille’s training week; results by email on Friday 2 July — the whole class passes (six out of six), decided with comments only, no invented grades (Minh’s written part « juste »); the goodbye picnic and album before Linh’s Monday flight.

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The passive | 21 | ranger (day-4 word) removed from model and reference; hint regex missed masculine -t participles (est ouvert) — fixed in four days; the objective no longer says every earlier sentence put the doer first (se + verb and c’est fermé existed); canon: Camille hired « en juin », not on the interview date; Vietnamese register of the welcome improved. |
| 2 Hearing the passive | 21 | « le musée est fermé dans quinze minutes » (unnatural) made active; English-looking options given Vietnamese text; IPA projeter [pʁɔʃ.te]; answers rebalanced from 59 %. |
| 3 Made in France | 18 | **mettre caught again** (« on met sa carte »); rattraper, copains (never taught), porter bonheur removed; machines à calculer, programmes annotated; a distractor that was also grammatical (ont changé) replaced. |
| 4 On, se or the passive | 16 | nourrir, croquettes, balcon, plantes, frais, continuer removed from model/plan/dialogue; installer removed from a prompt; an exception (pardonner à) added to the « only direct objects » rule; **invented-form distractors (répondue, est change) replaced**; straight-apostrophe answer variant removed. |
| 5 Results day | 16 | **« m’a portée chance » → « porté »** (chance is the object; m’ is indirect); a dictation note claimed an avons‿été liaison that « tous » blocks; Vietnamese said Hanoi was behind, not ahead; **timeline**: the family video call moved to 17 h (22 h in Hanoi), Sofia writes before her 21 h night shift, Linh’s teacher mother no longer « au lycée » in July; « !!! » removed; mariage, au fait, patrimoine, claires removed; email Vietnamese uses chị, not bà. |
| 6 Review + checkpoint 33–36 | 27 | herbes, continuer removed; « album » kept out of exercises; invented distractors (« est ouvrait », « répondue », « téléphonée ») replaced by real forms; « cette erreur ne se fait pas » → « ne se pardonne pas » (ça ne se fait pas is about manners); a stilted agentless passive about Mme Dubois’s own work made active; new topic label culture. |

**Recurring risks:** (1) **a newly unlocked structure breeds invented forms** — « which sentence is wrong » items about the passive tempted participles that do not exist (répondue, téléphonée); keep deliberate errors in mistakes tables only, and ask « is this form real? » of every distractor; (2) **agreement over-correction**: once learners (and authors) learn passive agreement, they agree everything — porter chance à quelqu’un takes no agreement; check the direct object before agreeing; (3) **time zones and shifts in dialogue** — a « ce soir » call to Hanoi is after midnight there, and a night shift starts at 21 h; compute clock times for every cross-time-zone line; (4) hint regexes for participles must include bare -t (ouvert, fait, construit).

## Week 37 — Culture and travel: the gérondif, contrast, adjectives and description (2026-12-01)

Linh’s journey and first week in Hanoi carry the B1 « narration, cultural comparisons, extended descriptions » line: the gérondif (day 1–2), contrast connectors (day 3), adjectives that change meaning with position and rich description (day 4), and comparing cultures without clichés (day 5). Independent review by a second AI reader. Cultural anchors (each checked as well established; hedged where noted): Lyon-Saint-Exupéry airport (named 2000; Saint-Exupéry born in Lyon 1900; Le Petit Prince 1943); the Rhônexpress; the code de la route limit on the horn in towns; Hoàn Kiếm at dawn; the bánh mì and the baguette; the French lunch and dinner times (as generalisations); juillettistes, aoûtiens, the chassé-croisé; the Tour de France (1903; Champs-Élysées finish, « traditionally »); France among the most visited countries; Paris Plages (2002); Marseille (Greek foundation c. 600 BC), the Vieux-Port, le Panier, la Bonne Mère, the calanques national park (2012), pétanque, bouillabaisse, savon de Marseille (« traditionally » olive oil); Provence lavender in July; Hội An’s Japanese bridge; the apéro; Spanish dinner times; Obon (usually mid-August); the regional number of bises; the French habit of nuance against clichés. In-story: Linh leaves on 5 July; the grandmother’s « one more secret » (planted week 30) is paid off on Saturday 10 July — she speaks French.

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The gérondif | 19 | **The lesson broke its own golden rule in a dialogue** (« En cliquant sur le lien, tout a marché » — different subjects) — rewritten with je and the question changed; **invented distractors (en mangant, en sommant)** replaced (mangant kept only in the mistakes table); en sachant added to the irregulars; surtout removed; a redundant « En partant, je pars » and an unnatural joke rewritten; answers rebalanced from 67 %. |
| 2 Hearing it in Hanoi | 19 | surprendre, herbes removed; nine (not ten) months since October; « personne ne klaxonne » softened; « en cas de » glossed. |
| 3 Here and there | 17 | Eight untaught words in readings annotated (centaines, rouler, bol, debout, points communs, les uns, routes, sable); se vider/se remplir, installer removed; **tandis que: « s silent » corrected to « usually silent »** (a distractor was also correct); the distance from Paris to the sea made exact; a generalisation softened. |
| 4 Describing a place | 16 | fleurir, à peine, visiteurs (again), lanternes, colorées removed; an implausible mistakes row and a non-unique ordering item replaced; **canon: the Vieux-Port restaurant is Karim’s parents’**, not his father’s alone; grand homme nuanced (une grande femme = tall). |
| 5 Comparing cultures | 14 | remplacer, toucher, se perdre, béret, escargots, balcon, réservé (person), certaines, compliqué removed; Obon spelled and hedged; Toussaint gloss reworded. |
| 6 Review | 25 | Invented distractor (en commencant) replaced; briller, directement, étonner removed; « ta chère amie » (calling oneself dear) rewritten; answers rebalanced. New row in CHARACTERS for Linh’s grandmother. |

**Recurring risks:** (1) **a lesson can violate its own rule in its dialogues** — the same-subject rule of the gérondif was broken by a friendly message on day 1; after writing the rule, grep the week for every example of the structure and test each against it; (2) **invented forms in distractors are back** with every new morphology (en mangant, en sommant, en commencant) — the QA spell-check flags them as « not in the dictionary »: treat every such French warning on an option as an error, not a name; (3) culture-comparison weeks invite absolute claims (« personne ne klaxonne », « on parle fort ») in the very week that teaches nuance — apply the week’s own nuance rule to its texts; (4) pronunciation « rules » about variable sounds (tandis que) must say « usually ».

## Week 38 — Problems and solutions: organising arguments, proposing and justifying solutions (2026-12-01)

Monday 12 – Saturday 17 July 2027 (14 July on Wednesday). One problem runs through the week: the market square has no shade and no water in a heatwave. The week moves from Karim's café terrace (day 1) to the neighbourhood council (day 2), the 14 July reading (day 3), the written proposal (day 4), the Friday negotiation before the 18 h deadline (day 5) and the Saturday market (day 6). In Hanoi, Linh and Bastien solve her grandmother's problem with a dissertation plan: the two grandmothers will talk by video on Sundays. Independent review by a second AI reader working from the dumps. Cultural anchors (each checked as well established): Descartes, Discours de la méthode (1637), the rule of dividing each difficulty, and the cogito; the free carafe d'eau in French cafés and restaurants; Marseille's summer rhythm (as a generalisation); conseils de quartier; the Wallace fountains; « À la Sainte-Catherine, tout bois prend racine » (25 November); the bals des pompiers on 13 or 14 July; 1789 (bread prices, the cahiers de doléances in spring, the Bastille as a prison and symbol of royal power); the fête de la Fédération (14 July 1790); the fête nationale since 1880, with the Champs-Élysées parade and the Eiffel Tower fireworks; the traboules and the canuts' silk; the Canal du Midi (Riquet, 1681, UNESCO 1996, the way round Spain avoided); Parmentier and the hachis parmentier; the dissertation (thèse, antithèse, synthèse); Sartre and Simone de Beauvoir at the Café de Flore in the 1940s; « refaire le monde »; « couper la poire en deux ».

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 The solution toolbox | 20 | **An invented distractor (« En sorti ») replaced**; frais, mettre and parasols handled (two untaught, one glossed); justement glossed; « il faut sounds like an order » softened; Vietnamese prompts that translated the answer were given gaps. |
| 2 The neighbourhood council | 21 | **« La place du marché a trop chaud » — avoir chaud is for living beings — rewritten in the heading and an exercise**; envoyer… dans la boîte → déposer (glossed); en attendant (meanwhile, not the gérondif), sol and bal glossed; stem fragments (-drait, devr-) rewritten as whole forms; agir, poubelles, papiers and parcs removed; Marcel no longer given an invented memory of the square. |
| 3 14 July: from a problem to a celebration | 19 | **Invented plural distractors (canals, canales) caught by QA** and replaced by a typed answer; **the writing model misused the week's own signpost pour cela** (no goal stated) — rewritten; causative faire rewritten; bateaux, patrimoine mondial, passages à travers, fête de la Fédération and mouiller annotated; fabriquer and récolte removed; grâce à explained as a positive cause. |
| 4 Building an argument | 17 | **The proposal changed from an e-mail to a printed letter** (days 5–6 have it carried to the box); **Linh's spoken « en outre » broke the lesson's own « mostly written » note** → de plus; continuer (untaught; caught in week 36 too) → garder son français; s'asseoir, ouverture, précis and agir removed; the Vietnamese for justifier changed from biện minh (self-excuse) to nêu lý do. |
| 5 Negotiating a solution | 16 | **Karim's line asked « et si on faisait les deux ? » after he had already proposed both** — reordered; a reference that used couper la poire en deux for « do both in full » fixed; « cet été » → « dès septembre » (the vote is in September); c'est‿un marked as an optional liaison; the August-restaurants cliché hedged; answers rebalanced from 75%. |
| 6 Review and check | 24 | **Canon logic: the synthesis said both grandmothers speak Vietnamese, which defeated the goal of French practice** — now Bastien's grandmother speaks French and Vietnamese; Marcel hears of the compromise from Karim instead of reading a letter the librarian keeps confidential; continuer, lycéens, dépenser and agir removed; answers rebalanced from 57%. New row in CHARACTERS for M. Lambert. |

**Recurring risks:** (1) **French idioms of feeling attach to people**: avoir chaud, avoir froid and avoir peur are for living beings; places « font » chaud (il fait chaud sur la place). (2) **A lesson's own register notes get broken in its dialogues** (the week-37 rule, again): when a connector is labelled « written », grep the dialogues for it. (3) **A planned solution must match the plot's calendar**: a September vote cannot deliver a fountain « cet été ». (4) **Signpost words need their logical precondition**: pour cela needs a goal stated just before it, and en effet needs a claim to prove. (5) **Story objects keep one form**: a proposal cannot be an e-mail on Thursday and a letter in a box on Friday.

## Week 39 — Independent expression: summaries, connected texts, short presentations (2026-12-01)

Monday 19 – Saturday 24 July 2027. One project runs through the week: the médiathèque's August talk series « Cinq minutes pour un joyau » (five minutes, one picture, a five-line summary before Friday evening). Mei chooses Versailles, Yuki Monet's garden at Giverny, Minh the Mont-Saint-Michel (« présenté d'en bas »), and Bastien the gratin dauphinois, an idea he got from the grandmothers' first Sunday call. The week moves through choosing (day 1), rehearsing aloud (day 2), summarising a source (day 3), writing a connected text (day 4: Linh and Bastien by video), answering questions (day 5: Yuki at Karim's café) and the programme (day 6: Tuesdays at 16 h on 10, 17, 24 and 31 August), with « Lettre de Hanoï n° 4 » written as a summary. An independent second AI reader reviewed the week from the dumps.

Cultural anchors (each checked as well established): the idea of le patrimoine and les joyaux de la France; Versailles (Louis XIII's hunting lodge, the seat of power from 1682, Louis XIV the Sun King 1643–1715, André Le Nôtre and the jardin à la française, the Hall of Mirrors with more than 300 mirrors and over 70 m long, the Treaty of Versailles signed there in 1919); Pascal's « Je n'ai fait celle-ci plus longue… » (Provinciales, 1656); annoncer le plan at French school and the bac's Grand oral (since 2021); the Mont-Saint-Michel (among Europe's strongest tides, an island again only at the big tides, the 708 tradition, medieval pilgrims, UNESCO 1979, the Couesnon saying); the Carnac alignments (nearly 3,000 menhirs); the fest-noz (UNESCO intangible heritage, 2012); the Dauphiné (French from 1349; the heir's title Dauphin) and the gratin dauphinois (traditionally without cheese, known in the 18th century); Boileau's « Ce que l'on conçoit bien… » (1674); Monet at Giverny (from 1883 until 1926, the Japanese bridge, more than 200 Japanese prints, the water lilies painted for about thirty years, the large canvases at the Orangerie); « Impression, soleil levant » (1872, Le Havre) and the 1874 critic who gave impressionism its name; Monet vs Manet; comté from the Jura; Fourvière; the baie d'Halong (about 2,000 islands).

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Choosing a jewel: celui, celle, ceux, celles | 21 | **An invented form (ce-ci) replaced by ceux-ci**, and the noun given in French so its gender is visible; **qu’ removed from a key where only que fits**; an invented plural distractor (châteaus) caught by QA; affiche glossed where first used; visiteurs and immense replaced (untaught); an œuvre example whose Vietnamese read « the flowers are a work » replaced; a celui item that called Mei's talk long and Yuki's short (Mei's ran shorter) neutralised; the comté model clarified. |
| 2 The plan you can hear | 26 | **le pouvoir (noun) caught by vocabcheck as a duplicate of the verb** and glossed instead; Mei's Vietnamese register made consistent (cậu / mình); « is signed in 1919 » → was signed; haricots and héros glossed in the liaison table; quelques removed. |
| 3 From a text to five lines | 20 | **A past reporting frame with a present clause (« Hugo a écrit que vous préparez ») — backshift is untaught — rewritten**; the fest-noz sentence fixed (elle for a masculine noun; patrimoine immatériel; à un fest-noz); a marée example that contradicted the reading rewritten; « la mer monte de quatorze mètres » → peut monter; menhirs dressés; Vietnamese tide terms; lors, plusieurs and découvertes replaced; answers rebalanced from 69%. |
| 4 Writing without repeating | 19 | **The writing model asked for three paragraphs but was one** — split; « des milliers d'îles » → près de deux mille; a non-sequitur ainsi fixed; an untaught légende / créé sentence and visiteurs removed; « every French pupil knows » and « not an insult » softened; région → province; Vietnamese « cổ » for a dish → lâu đời. |
| 5 Talks and questions | 20 | **An explanation claimed indirect questions take no question mark, while the lesson's own « Si je comprends bien… ? » lines end with one** — corrected (no inversion, no est-ce que inside), and the example put in the past for a dead painter; Minh's « une moquerie qui devient un chef-d'œuvre » made logical; Yuki now separates the flowers from the Nymphéas paintings; rappeler (taught only as « call back ») removed; English labels removed from French options; answers rebalanced from 60%. |
| 6 Review and check | 26 | **Continuity: the grandmothers had already greeted each other on 10 July (W37)**, so « pour la première fois » → leur premier appel du dimanche; Linh helped improve the text of Bastien's talk, not his five-line summary; she has not tasted his gratin; **Yuki's « cinq lignes » (day 5) contradicted « quatre lignes » (day 6)** — day 5 now says « mon résumé »; Marcel's warning addressed to the absent Bastien (dites au jeune homme); « en août » removed from a model that forbids dates. |

**Recurring risks:** (1) **Past reporting verb + present clause** — « il a écrit que vous préparez » still slips in; in letters, use « J'ai lu sur le blog : … ». (2) **Numbers must agree across days** (five lines vs four lines; 4'30 vs 4'50): when an exercise compares characters, check it against the dialogue. (3) **« For the first time » needs a check against the whole canon**, not only the current week. (4) **A lesson's explanation can contradict its own examples** (the question-mark claim): read each rule against every example sentence in the same day. (5) **Writing models must have the shape the task demands** (three paragraphs → three paragraphs).

## Week 40 — B1 integration and the B1 milestone (2026-12-01)

Monday 26 – Saturday 31 July 2027. A milestone week with no new grammar (one gap filled: the verb mettre, untaught until now and repeatedly caught in models). Each of days 1–5 reviews one B1 skill as an integration day — the verb system (day 1), the ear (day 2), reading (day 3), writing (day 4), interaction (day 5) — tied to Mme Dubois's summer « défi du bilan » (three questions: what you learnt, what you will do at the rentrée, what you would change). Day 6 is the B1 milestone: summary table, listening, reading (« Lettre de Hanoï n° 5 : mon bilan »), a formal-email writing check, two speaking checks and the 24-item self-check. **Design note:** the owner asked for « two per week as in weeks 12 and 24 »; B1 spans fifteen authored weeks (25–39), so 24 items are organised as two per B1 strand (twelve strands: 25+38, 26+37, 27, 28, 29, 30, 31, 32+39, 33, 34, 35, 36), each week appearing at least once, four of them listening items, with the week-12/24 honesty wording (self-check, not a scored test, certificate or DELF result). An independent second AI reader reviewed the week from the dumps.

Cultural anchors (each checked as well established; hedged where noted): « Avec des si, on mettrait Paris en bouteille »; Lugdunum (founded 43 BC, capital of the Gauls) and the Roman theatre of Fourvière; Astérix (Goscinny and Uderzo, 1959) and « Ils sont fous, ces Romains ! »; la rentrée (and la rentrée littéraire); Édith Piaf (born Paris 1915, street singer when young, wrote the lyrics of « La Vie en rose » in 1945; « Non, je ne regrette rien », 1960, sung but not written by her; the hall's silence given as « on dit »); Jacques Brel (Belgian, « Ne me quitte pas », 1959), Céline Dion (Quebec), Stromae (Brussels), Charles Aznavour (born in Paris to Armenian parents, sang for over seventy years); Saint-Malo the cité corsaire, Jacques Cartier's departure in 1534, Chateaubriand's tomb on the Grand Bé reachable at low tide; the marinière (Breton sailors, adopted by the Navy in 1858, the 21-stripes-for-Napoleon legend presented as a legend, Chanel); the Panthéon (« Aux grands hommes la patrie reconnaissante », Voltaire, Rousseau, Victor Hugo; Marie Curie 1995, Simone Veil 2018, Joséphine Baker 2021 — annotated as a symbolic entry, her body is in Monaco); the Enlightenment habit of asking « Qui le dit ? » (hedged as today's school practice); Montaigne (Essais 1580, later mayor of Bordeaux, « Que sais-je ? »); the Hanoi Opera House (French architects, opened 1911, inspired by the Opéra Garnier); the Long Biên bridge (Daydé et Pillé, 1899–1902, often wrongly credited to Eiffel), the colonial period named plainly; the quart d'heure de politesse; chrysanthemums for graves at the Toussaint; bread on the tablecloth and hands on the table (as tradition); the « bon appétit » etiquette debate (hedged: « certains guides »); Vietnamese mời (the eldest starts) and Japanese itadakimasu; trinquer eye to eye; cheese before dessert; the 246-cheeses line given as attributed to de Gaulle; the pont du Gard (Roman, nearly two thousand years old, in the south of France — not Provence).

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Telling, planning, imagining | 24 | **« il a plu quand je suis sortie » is also correct** (the rain starting) — the item now says « encore » and the mistakes row explains both; the proverb was said to be « built exactly like » the si rule (it has no si clause); a distractor producing « je ne y » (impossible elision) replaced; « vos cafés vont fondre » → glaçons; « on visiterait Lyon » (they live there) → la Bretagne; reprendre removed; prévoir glossed; hint regex now accepts s'il / s'ils + imparfait. |
| 2 Hearing every B1 verb | 25 | Yuki's Vietnamese register with the librarian (mình → tôi, ạ); a half-translated Vietnamese explanation; an « était née » distractor that is correct in narrative replaced; the [e]/[ɛ] merger note no longer says « both [e] »; a passive item's question matched to its sentence; essai and rappeler (untaught) kept out; the Piaf silence anecdote hedged; Kenji's mother placed « au Japon » (his city is not canon). |
| 3 Reading like a B1 | 24 | **The writing model said the marinière comes from the Navy** — it comes from Breton sailors; the Navy adopted it in 1858 (the lesson's own key); « même si ce n'est pas vrai » → elle n'est pas vraie; **the Petit Journal implied four talks every Tuesday** → one each Tuesday, four in all; cité corsaire translated as « hải tặc » (pirates) → licensed privateers; Mme Dubois's Vietnamese « depuis avril » (canon); idée reçue no longer glossed as « định kiến » (prejudice); the Baker cenotaph annotated; la mairie annotated; a generalisation about French readers hedged. |
| 4 Writing like a B1 | 24 | **An invented distractor (« est construisant ») replaced** — the week-36/37 risk again; annuler (untaught) removed from a mistakes row; « des bâtiments qui ressemblent à Paris » → à ceux de Paris; avoir l'impression de, faire partie de annotated; the Montaigne item no longer claims he spread the word essai; « doubted everything » softened; « tout le monde dit » softened; an unverified façade colour removed; hint regexes now match bien qu'il / même s'il. |
| 5 Speaking like a B1 | 23 | **The week that teaches nuance said « tout le monde dit bon appétit »** → beaucoup de gens; a reference meant to show vous had none (« vous apporter »); « a colleague → vous » qualified (colleagues often say tu); Sofia's stiff « Certes » at a friends' dinner → « D'accord »; Viêt Nam → Vietnam (course spelling); ça dépend (de) added to the vocabulary because references require it; a « Pouvez » distractor that was also correct replaced; Vietnamese stems restored; élégant removed. |
| 6 B1 milestone | 38 | **Three distractors produced impossible elisions** (j'serais, J'le vais, Ça ne est) — rebuilt as whole chunks; « Sixteen weeks ago » → fifteen; a competence claim (« today you can… ») reworded as practice; **Karim, a waiter, no longer gives away coffee himself** — « offert par la maison »; plein and hausse glossed; the writing model no longer praises talks that have not happened yet, placed the pont du Gard in Provence (fixed) and used talent (untaught); the dont strand now tests dont + possession instead of où; consequence and contrast added to the summary table; Vietnamese prompts that hid the tested word now show the French stem; a conditionnel passé distractor (untaught) removed. |

**Recurring risks:** (1) **gap-fill distractors must survive elision**: « j’… » + a consonant-initial option, « ne … » + y, « ça ne … » + est — read each option inside the sentence; offer whole chunks when the stem elides. (2) **A Vietnamese prompt that translates the sentence can hide the tested word** (pas du, mieux, parler de, a noun vs a clause): in grammar items, keep the French stem and put the translation in brackets. (3) **Absolutes return in nuance lessons** (tout le monde dit, dans tous les films): the lesson's own nuance rule applies to its own sentences. (4) **Models contradict their own reading's facts** (the marinière « from the Navy »): check every writing model against the day's texts and answer keys. (5) **« Il a plu quand… » vs « il pleuvait »**: both can be right — an item testing the imparfait needs a cue such as encore or déjà.

## Week 41 — Complex opinions and debate (2026-12-01)

Monday 2 – Saturday 7 August 2027. B2 begins. Grammar: the careful connectors of opposition (cependant, toutefois, néanmoins), the logical or, d'ailleurs, il est vrai que… cependant (day 1); the ladder of agreement and il me semble que + indicative (day 2); degrees of certainty, with sans doute = probably and prétendre = to claim (day 3); the five moves of a nuanced argument and il n'en reste pas moins que (day 4); debate interaction — je te l'accorde, si je te suis bien, qu'est-ce qui te fait dire ça ?, revenons à nos moutons (day 5); review and 10-item check (day 6). Story: Hugo's café philo at Karim's café (Friday 6 August, « Faut-il toujours dire la vérité ? »), Thu's arrival in Hanoi and the Panthéon dinner debate (« Lettre de Hanoï n° 6 »), Linh's last Thursday video with Bastien, the album's last page written (to be read on Tuesday 10 August), Linh back in Lyon on Saturday 7 August. An independent second AI reader reviewed the week from the dumps.

Cultural anchors (each checked as well established; hedged where noted): the café philo (Marc Sautet, 1992, a café on the place de la Bastille, Sunday mornings — the session length was dropped as unverified); the bac philo (four hours in June, one subject out of three, taken in the general and technological tracks — not the voie professionnelle); the Socrates syllogism; Molière's Le Misanthrope (first performed 1666; Alceste, Philinte, Oronte's poem; Alceste wants to leave society at the end); Japanese honne and tatemae; the « Voltaire » quotation actually written by Evelyn Beatrice Hall (The Friends of Voltaire, 1906, as S. G. Tallentyre); Voltaire's Traité sur la tolérance (1763); eighteenth-century salons and Madame Geoffrin; the Panthéon inscription (opinions of characters only); Benjamin Constant's murderer-at-the-door objection and Kant's reply (1797); the French law of 4 March 2002 on patients' right to information; « Revenons à nos moutons » from La Farce de maître Pathelin (fifteenth century); « Vous n'avez pas le monopole du cœur » (Giscard d'Estaing to Mitterrand, TV debate of 1974).

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Oppose, turn, add | 26 | **« presque tous les élèves » take philosophy was false** (the voie professionnelle does not) and an absolute in a nuance week → beaucoup d'élèves / general and technological tracks, one subject out of three; « une heure de débat » for Sautet's sessions (unverified) dropped; néanmoins no longer « the strongest of the three »; il est vrai que no longer « more careful than certes »; toutefois has one e; or described as written and clause-initial; Karim's unearned certainty (« Il dira oui ») → sans doute; **Karim's Friday shift starts at 19 h (canon)** — he comes early; proposer que + subjunctive (untaught) → proposer de; débattre added to the vocabulary (untaught); Vietnamese prompts now keep the French sentence; commander, inutile, critiquer (untaught) replaced. |
| 2 The ladder of agreement | 28 | pas forcément ≠ « pas toujours »; « pas tout à fait d'accord » presented as a polite, partial disagreement, not « 25 % »; **a false error row (« d'accord en partie ») removed** and an order item that rejected correct word orders turned into a multiple choice; distractor aie → ait (the real competing form); **Philinte no longer credited with « franc sans blesser »** — he defends politeness; « a nuancé tout le monde » (nuancer takes an opinion, not people) → a mis tout le monde d'accord; Paul works on Friday evening (he is not among the seven at the café philo); an audio item gave the feminine away through « Elle »; « Trois cent soixante ans » → plus de (1666 → 2027). |
| 3 How sure is the author? | 23 | **Timeline: Thu arrived at midday (day 1), not « lundi soir »**; **the quotation now includes « jusqu'à la mort »** (a lesson on checking sources must quote exactly); « des millions de messages » and « toute sa vie » cut; probablement goes between auxiliary and participle (the English note said « after the verb »); a weak prétendre example replaced; an invented distractor (« serait été ») replaced; thèse, au calme, pensée, moralité, toucher à glossed; **Vietnamese certainty labels re-ordered** (probable = nhiều khả năng, possible = có thể; peut-être no longer shares « có lẽ » with sans doute); prétendre = quả quyết (khẳng định is neutral). |
| 4 The five moves | 21 | **A false rule (« no et before d'autre part ») replaced**; **duplicate vocabulary ID v-dune-part (taught in week 38) removed** — the build caught it; the model was 134 words for a 150–190 task, and its second paragraph supported the concession instead of countering it — rewritten; Bastien's ad-populum step (« beaucoup de lecteurs trouvent… ») → « dire la vérité à l'assassin, c'est l'aider »; Constant now criticises Kant's rule; méchant, créer, base, brutalité (untaught) replaced; critiquer and « un mensonge en appelle un autre » glossed; the plan aligned with the five moves; pieux mensonge IPA fixed; « five words » in a four-word gap. |
| 5 The café philo | 22 | jouer sur les mots = to twist words; **Vietnamese « chơi chữ » collided with the pun distractor** → bắt bẻ câu chữ; « avec du cœur » ≠ « bằng cả trái tim » → bằng tấm lòng; the Pathelin story told precisely (the draper mixes up two complaints); an unrealistic error row → « Je le t'accorde »; Mei asks for reasons before judging; Karim listens before his 19 h shift; Linh's 17 h 45 message read out by Hugo; spices (untaught) removed from a speaking prompt; the 1974 line attributed (Giscard d'Estaing to Mitterrand). |
| 6 Review and check | 27 | **« Tout le monde attribue cette phrase à Voltaire »** (an absolute, and false) → On attribue souvent; **Linh said she read « Revenons à nos moutons » on a blog post that did not contain it** — added; the writing model used il n'en reste pas moins que to return to the conceded point (the opposite of the lesson's definition) and was under length — rewritten; « la terrasse de Karim » → du café de Karim (he is a waiter); Minh's casual phone line no longer uses careful connectors; the quote in item 9 completed; « la pièce » (untaught sense) → l'histoire. |

**Recurring risks:** (1) **A nuance week breeds absolutes in its own facts** (« presque tous les élèves », « tout le monde attribue », « toute sa vie ») — and some of them are simply false; check every quantifier in culture notes. (2) **Messages and letters across days must agree on times** (Thu « arrived at midday » vs « lundi soir »; Linh reading a phrase on a blog that did not contain it): when a later day quotes an earlier text, open that text. (3) **Characters' work hours are canon** (Karim's Friday shift at 19 h; Paul's restaurant evenings): check CHARACTERS.md before placing someone at an event. (4) **Vietnamese glosses can collide with distractors** (chơi chữ = pun) or blur a scale (có lẽ for both sans doute and peut-être): read the Vietnamese options as a set. (5) **Quote famous texts exactly**, above all in a lesson about sources, and represent literary characters by what they actually argue (Philinte defends politeness, not tactful frankness). (6) **Vocabulary IDs taught earlier** (v-dune-part, week 38) — run vocabcheck.js before the build, and look up connectors in the grammar index, not only the vocabulary index.

## Week 42 — Advanced modality: subjonctif versus indicatif (2026-12-01)

Monday 9 – Saturday 14 August 2027. Grammar: certainty → indicative vs doubt and possibility → subjunctive, with puisse, sache, pleuve and the same-subject infinitive (day 1); il semble que + subjunctive vs il me semble que + indicative vs il paraît que, and hearing audible subjunctives (day 2); the past subjunctive and reading a writer's stance through the mood (day 3); judgement (il est normal / important / regrettable que + subjunctive) vs certainty (il est vrai / évident que + indicative), de + infinitive for general statements (day 4); reacting with doubt — ça m'étonnerait que, j'en doute, je n'y crois pas — and Tu crois que… ? vs Crois-tu que… ? (day 5); review and 10-item check (day 6). Story: Linh's first day back at the office (jet lag); Yuki's Giverny talk at the médiathèque on Tuesday 10 August, Kenji's « La Vie en rose » and **the planned scene: Bastien reads Linh's album last page** (« à ma deuxième famille »); Mme Dubois's « Des nouvelles de Bretagne n° 4 » from Brocéliande; Minh, the librarian and « ognon »; Marcel Roux and Hugo's letters to the Petit Journal on spelling; the Friday 13 apéro at the flat-share; the eve of 15 August. An independent second AI reader reviewed the week from the dumps.

Cultural anchors (each checked as well established; hedged where noted): the « Que sais-je ? » collection (since 1941, named after Montaigne's motto); the summer fermeture annuelle of small shops; the Saint-Médard weather saying (8 June); Monet in Giverny (1883–1926), the water lilies painted for nearly thirty years, the 1923 cataract operation, the offer of the Nymphéas to the State just after the 1918 armistice with Clemenceau's help (deed of gift 1922), the Orangerie rooms (1927); 11 November; Brocéliande (« often » identified with the forest of Paimpont near Rennes), Merlin and Viviane, the fontaine de Barenton legend, the Knights of the Round Table and Chrétien de Troyes, Wace's « Fol i alai, fol m'en revinc » (quoted in the usual modern rendering); the Hoàn Kiếm legend (Lê Lợi, the golden turtle) and Thăng Long (1010); the 1990 spelling rectifications (Conseil supérieur de la langue française; ognon, nénufar, paraitre; the circumflex kept in sûr, dû), approved by the Académie française (1635), the 2016 textbook storm, Bernard Pivot's spelling championships (1985–2005; Pivot died in 2024), the circumflex of forêt as a lost s, the h of homme from Latin; onion soup; French superstitions (ladder, Friday the 13th seen as lucky or unlucky, the Loto, broken mirror, knock on wood, crossed fingers, four-leaf clover); the number 4 in Japanese and Chinese, 8 as lucky and the Beijing Olympics opening (8 August 2008, 20 h 08); the Vietnamese xông đất; Bison Futé (since 1976, coloured days); 15 August (Assomption, a public holiday — on a Sunday in 2027).

| Day | Exercises | Corrections from the review pass |
|---|---|---|
| 1 Certainty and doubt | 28 | **The same-subject rule was false as stated** (« que + subjunctive needs two different people »): after penser / douter / être sûr, « que je puisse » is grammatical but heavy; only vouloir-type verbs force the infinitive — rule, error table, MCQ distractor (now « que je peux »), Linh's correction and its question rewritten; « demander à Mme Petit de partir » meant asking Mme Petit to leave → si je peux partir; distractor parle (present for the future is correct) → parlait; feedback now says the future is heard after a negated opinion in speech; negated certainty → subjunctive added; **Vietnamese « ngờ là » means « suspect that » — the opposite of douter que** — replaced in every day; abri and an absolute removed from the model. |
| 2 Il semble que | 26 | Monet « painted his garden all those years / forty years » overstated (the water garden dates from 1893) → de longues années; **the deed of gift is 1922** (the offer came just after the armistice); opéré des yeux → de la cataracte; me / te / lui = that person's opinion, and il ne me semble pas que + subjunctive added; **a Vietnamese prompt translated away the il semble / il me semble contrast** — French kept; Minh used vous to his friend Yuki in the Q&A → a stranger asks; jouait (also correct) and « le micro semble fatigué » replaced; haut-parleur (untaught) removed; Yuki answers the elderly lady with cháu. |
| 3 Doubting the past | 21 | **Invented distractors « ait allé », « aient allé »** (wrong auxiliary) → real forms soit allé, sont allées; a Vietnamese prompt now keeps the tested French; visiteurs, identifier, sceptiques, conférence, format, il a fallu, magie, s'envoler (untaught) replaced; enterré, tombeau, poète, émus, libérer, tortue, épée, aient plu, Wace's line (passé simple) glossed; répéter glossed. |
| 4 Judging | 22 | **Marcel's « the ph of nénuphar comes from very far »** dropped (the ph is not ancient) → the h of homme; **« fermée tout le mois » contradicted the 2–22 August closure** → trois semaines; Minh writing « nénufar » in a Mont-Saint-Michel talk → « paraitre »; invented « ait mort » → était mort, and « dommage » about a death → ont été tristes que; untaught veuille, traces, effacer, craindre, the concessive « Qu'on écrive… », juger, continuer, par hasard, étrangers replaced; plan-table cells mixing French and English made bilingual; Pivot's dates and the Conseil supérieur named; model lengthened into the 150–190 range. |
| 5 Ça m'étonnerait | 25 | **IPA « je n'y » → [ʃni] was wrong** (no devoicing before [n]) → [ʒni], plus casual « J'y crois pas »; Vietnamese prompts now keep the cue (croire aux, un chat noir) on which the y / en answer depends; Kenji's Vietnamese line said the opposite; **Mei's four-leaf clover was quoted on day 6 but absent from the dialogue** — added; « quoi que ce soit » removed; fantôme glossed. |
| 6 Review and check | 26 | **A backshifted « ne pensait pas que les gens viendraient »** (untaught) removed; il a fallu (untaught) replaced; « j'aimerais qu'il existe » → qu'il ait existé; « il fasse orage » (non-standard) → il y ait un orage; Karim « ait pleuré » → ait été ému (canon: wet eyes); the same-subject distractor and Monet's gift item aligned with the corrections above. |

Also corrected in Week 41 (verified error): w41d01-l-q2 quoted Karim as saying « presque tous les élèves » although the dialogue had been corrected to « beaucoup d'élèves » — the prompt now quotes the dialogue.

**Recurring risks:** (1) **a rule taught too strongly** — the same-subject infinitive is compulsory only with will verbs; after opinion and doubt verbs it is a style preference: state rules with their real scope and never mark a grammatical sentence as wrong. (2) **Vietnamese doubt verbs** — « ngờ là / nghi là » assert (suspect that it IS so); for douter que use « không tin là / không chắc là ». (3) **Invented compound forms return with every new compound tense** (ait allé, ait mort): check the auxiliary of every distractor. (4) **Story facts with a closing date** (the bakery 2–22 August) must agree with every later mention (« tout le mois »). (5) **A day 6 text quoting an object or line from an earlier day** (the clover): open the earlier dialogue and check it is there.
