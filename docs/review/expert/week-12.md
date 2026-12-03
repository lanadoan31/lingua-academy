# Week 12 — expert review (2026-12-03)
Summary: 5 changes (2 critical, 1 major, 2 minor); 12 items checked and left unchanged on purpose.

Severity follows the brief: a correct learner answer that the app marks wrong counts as critical.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w12d01-g-i1 | tip on *ils sont / ils ont* | « ils sont [sɔ̃] and ils ont [ilz‿ɔ̃] differ only by the [z] of the liaison » | « ils sont [il sɔ̃] and ils ont [ilz‿ɔ̃] differ by one sound: [s] in sont, the liaison [z] in ont » (EN + VI) | The old wording suggested *ils sont* is [il ɔ̃] without the [z]; the real contrast is [s] vs [z]. Matches the explanation of w12d01-l-q6. | minor |
| 2 | w12d01-g-e9 | order « Since when have you lived here? » | Only *Vous habitez ici depuis quand ?* | Also accepts *Depuis quand vous habitez ici ?* | Same tiles; question phrase first without inversion is correct everyday French (cf. *Où tu vas ?*, *D’où tu es ?* accepted elsewhere). | critical |
| 3 | w12d01-c3 | MCQ *Tu étudies le français … combien de temps ?* | No context; distractor *pour* | Prompt adds « (= for how long, up to now?) » (EN + VI) | *Tu étudies le français pour combien de temps ?* (how long do you plan to study) is also grammatical, so the item had two answers without the context. | major |
| 4 | w12d03-c3 | order « Closed on Sundays and Mondays » | One order | Also accepts *Fermé le lundi et le dimanche.* | Same tiles, same meaning, correct. | critical |
| 5 | w12d06-l-d1 glossary | *au deuxième étage* | « Vietnamese: tầng ba » / « tầng ba theo cách đếm của Việt Nam » | northern Vietnam *tầng ba*, southern Vietnam *lầu hai* (EN + VI) | Floor counting differs between North and South Vietnam; the old note was only right for the North. | minor |

The same floor-numbering issue was fixed in w09d03 and w11d06 (counted in those weeks’ reports). QA after the changes: `node scripts/qa-content.js -w12-` → 0 errors, 0 warnings.

## Considered but not changed

- w12d01 depuis rule and the Vietnamese comparison (*Tôi sống ở Lyon từ tháng mười*): accurate and helpful.
- w12d01-g-e8 does not accept *Ça fait trois mois que…*: not taught yet; the prompt asks for the course structure implicitly (depuis is the lesson).
- w12d02 dates: Sunday 3 January, Thursday 7 and Friday 8 January, Wednesday 6 January 2027 all fall on the right weekdays; phone numbers are read in pairs — correct.
- w12d02 v-message note (-age masculine except *la page, la plage, l’image*): true; *la cage, la nage* left for later.
- w12d03 galette facts: Epiphany 6 January, celebrated in France on the Sunday between 2 and 8 January; *fève* once a bean, now usually a porcelain figure; frangipane the classic filling; turrón — all well established.
- w12d03 Kenji’s *on fait la galette des rois* (he buys the cakes): colloquially « we’re having the galette »; acceptable.
- w12d03 *la reine* = « nữ hoàng »: « hoàng hậu » would also do for the galette; not wrong.
- w12d04 *de belles montagnes* in the match: correct (de before a plural adjective), shown as exposure only.
- w12d05 Lyon–Grenoble train 9:15 → 10:37 and 42 € return: plausible TER times and price; fictional schedule.
- w12d05 « In a speaking test, it is fine to ask the examiner to repeat »: true in practice; no specific DELF rule is claimed.
- w12d06 dates: Monday 11 January and Tuesday 2 February 2027 (Chandeleur) are right; door code 4721 matches `docs/CHARACTERS.md`.
- w12d06-c12 accepts *soixante-et-onze* (1990 spelling): correct.
