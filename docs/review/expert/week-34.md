# Week 34 — expert review (2026-12-03)
Summary: 16 changes (3 critical, 4 major, 9 minor); 9 items checked and left unchanged on purpose.

Scope: all six days (`w34d01`–`w34d06`), every step, vocabulary entry, dialogue line, answer key and the « Coin culture » notes. QA after editing: `node scripts/qa-content.js -w34-` → 0 errors, 0 warnings; every day file loads.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w34d01-g-e3 | text answer | accepted: voudrais | + aimerais, souhaiterais | « Je ___ un jour de congé » made polite: *J’aimerais / Je souhaiterais un jour de congé* are correct, natural polite conditionals a B1 learner may type. | critical |
| 2 | w34d04-g-e4 | text answer | accepted: voudrais | + aimerais, souhaiterais | *J’aimerais / Je souhaiterais vous demander un congé* are correct (souhaiterais is even more formal). | critical |
| 3 | w34d01-g-e6 | order exercise | only « Est-ce que vous pouvez répéter s’il vous plaît » | also « S’il vous plaît est-ce que vous pouvez répéter » (`alts`) | Same tiles; fronting *s’il vous plaît* is correct and natural. | critical |
| 4 | w34d06 | dialogue (Minh) + w34d06-l-dict1 dictation, EN + VI | « Il faut que je sois en vous du premier au dernier mot. » | « Il faut que je dise vous du premier au dernier mot. » | *être en vous* is not French; *dire vous (à quelqu’un)* is the idiom the course already uses. *dise* is a regular subjunctive (taught week 31, used in w31d05). The dictation taught the wrong phrase. | major |
| 5 | w34d05 | grammar « Not this / Say this » | Not this: « Bonjour madame Petit. » → « Bonjour, madame. » (« madame without the family name is the safe form ») | Not this: « Salut, monsieur ! » → « Bonjour, monsieur. » (salut belongs to the tu world; monsieur/madame call for bonjour) | In speech, *Bonjour, Madame Petit* is perfectly correct and polite; only the letter salutation drops the name (day 4 says this correctly). Marking it as a mistake taught a false rule. Replaced by a real register mistake. EN + VI. | major |
| 6 | w34d05 | dialogue (Bastien’s narration) | « trois minutes, tout en vous, pas un seul salut ! » | « trois minutes, vous du début à la fin, pas un seul salut ! » | *tout en vous* is not idiomatic. EN + VI updated. | major |
| 7 | w34d01 v-salaire | vocabulary example | « On ne parle pas de salaire au premier rendez-vous de travail — c’est la tradition française. » | « En France, on parle peu de son salaire, même avec ses amis. » | The claim was wrong (salary expectations are routinely discussed in French job interviews) and « rendez-vous de travail » is odd. French discretion about one’s pay is the well-established cultural point. | major |
| 8 | w34d01 v-formel | vocabulary example | « Avec vous, madame et une phrase complète : le message est formel. » | « Avec « vous », « madame » et des phrases complètes, le message est formel. » | The original read as « with you, madam, and a sentence… » — the quoted words were not marked. | minor |
| 9 | w34d01 | dialogue | Anna’s line contained Mme Dubois’s answer | split: Anna / Mme Dubois | Wrong speaker for half the line (and for TTS). | minor |
| 10 | w34d02 | dialogue | the candidate’s line contained Mme Petit’s answer (« — Linh, justement… ») | split: la candidate / Mme Petit | Same. | minor |
| 11 | w34d05 | dialogue | Karim’s line contained Yuki’s reply and his own reaction | split: Karim / Yuki / Karim | Same. | minor |
| 12 | w34d05 | dialogue | Linh’s line contained Bastien’s reply (« — Silence, madame… ») | split: Linh / Bastien | Same. | minor |
| 13 | w34d06-w1 | writing model | « je parle à mon miroir en vous » | « je dis vous à mon miroir » | Same idiom problem as #4. Hints still pass (salut / je voudrais / cordialement). | minor |
| 14 | w34d04 | reading « Linh’s request » | « pour en parler quand vous voulez » | « pour en parler quand vous le souhaitez » | Register: in a formal email *quand vous le souhaitez* is the expected wording; *quand vous voulez* sounds casual. | minor |
| 15 | w34d04 v-destinataire | vocabulary entry | `gender: 'm'` | `gender: 'mf'`, meaning « (le destinataire, la destinataire) » EN + VI | Same form for both genders; the note already said so (brief rule 6). | minor |
| 16 | w34d05 v-respect | vocabulary note | « The final t is silent: [ʁɛs.pɛ] » | « The final c and t are silent » (EN + VI) | Both consonants of *-ct* are silent; the note mentioned only t. | minor |

## Considered but not changed

- w34d01-g-e1 / w34d06-c1 « À l’examinateur : vous — always, both ways »: true for the in-story class exam. (In the real DELF B1 interaction task the examiner can play a friend and use *tu*; this week does not claim to describe the DELF, so left. If later weeks generalise it to DELF, it needs checking against france-education-international.fr.)
- w34d05 « On peut se tutoyer, si tu veux ? »: the anticipatory *tu* is what French speakers actually say; *si vous voulez* would also be fine. Left.
- w34d05 « the oral exam | a smile, no hands needed »: advice, not a false rule.
- w34d05 « Three formal words refuse their spelling » lists madame/mesdames, which follow their spelling — harmless framing around monsieur/messieurs; left.
- w34d01 « le chef / la cheffe »: *cheffe* is accepted (Académie française 2019); *la chef* also exists. Left.
- w34d04 model signature « Marco Alvès »: a name (French-style spelling of Alves); left.
- w34d06 Karim « … ? — Les deux, chef ! »: a chorus answer inside Karim’s line; no single speaker to split to, so left.
- w34d02-g-e4 distractor [vus.a.tɑ̃.de] and w34d05-p-e1 [mon.si.œʁ]: deliberately wrong transcriptions in options, clearly wrong. Left.
- Coin culture notes checked: three registers (soutenu / courant / familier), tu at work, *Les Liaisons dangereuses* (Laclos, 1782, epistolary), 1936 Front populaire two weeks of paid holidays (five weeks since 1982), Bonjour / Salut / Coucou, the week-34 recap — all well established; nothing to report for `_culture.js`.
