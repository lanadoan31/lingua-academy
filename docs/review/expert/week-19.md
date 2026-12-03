# Week 19 — expert review (2026-12-03)
Summary: 5 changes (0 critical, 3 major, 2 minor); 10 items checked and left unchanged on purpose.

All six days read step by step. Itinerary language (de … à, jusqu’à / jusqu’au, en / à + transport, durer without a preposition), announcement vocabulary (à destination de, en provenance de, voie, changement de voie, supprimé), tu imperatives for directions, se trouver, dans / il y a / pendant / pour, rester + length, visiter vs rendre visite à and the counter requests are taught correctly. Paris line 14 facts (Gare de Lyon → Olympiades = 4 stops, terminus Aéroport d’Orly since 2024) are right. QA after editing: `node scripts/qa-content.js -w19-` → 0 errors, 0 warnings; all six source files load.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w19d04-g-e8 | order « Linh is visiting her cousin this weekend » | Only *Linh rend visite à sa cousine ce week-end* | Also accepts *Ce week-end Linh rend visite à sa cousine* (`alts`; the grader ignores the missing comma) | Fronting the time phrase is just as correct and very common; it was marked wrong. | major |
| 2 | w19d06-l-d1 (Linh’s 2nd line) | dialogue « Le récit du lundi » | *je suis partie très vite jusqu’à la voie F* / « I left very fast for platform F » | *je suis allée très vite jusqu’à la voie F* / « I went very fast to platform F » | *partir … jusqu’à* is not idiomatic: *partir* = to leave, it does not take a « as far as » goal. *aller … jusqu’à* is the natural replacement for her self-corrected *j’ai couru*. VI already said « đi thật nhanh đến », unchanged. | major |
| 3 | w19d06-c10 | self-check MCQ | *« Je suis perdue ! » Elle a besoin de… son chemin* | *« Je suis perdue ! » Elle cherche… son chemin*; explanation adds *chercher son chemin*; VI prompt and option updated | *avoir besoin de son chemin* is not French. *chercher son chemin* is the idiom; the distractors (*sa monnaie, sa valise*) stay wrong in context. | major |
| 4 | w19d04 grammar info | « Three little time words » | *Never visiter une personne!* | *For friends and family, don’t say visiter: je rends visite à ma cousine.* (VI updated) | « Never » is false: *visiter un malade, visiter des clients, visiter un prisonnier* are normal French. The useful rule is kept for the learner’s actual situation. | minor |
| 5 | w19d02 pronunciation info | « Trains speak in numbers » | *soixante-six douze (said two by two!)* | *soixante-six douze (it can be read two by two!)* (VI updated) | Train numbers are also read in full (*six mille six cent douze*); stated as an option, not a rule. | minor |

## Considered but not changed

- w19d05 / w19d06 *Ce billet n’est pas remboursé* — ticket conditions usually say *non remboursable* / *n’est pas remboursable*; *n’est pas remboursé* is understandable and is the form taught (g-e5 depends on it). Left; a future pass could teach *remboursable*.
- w19d05 dialogue: the agent’s *Le tram, encore ?* assumes she knows Bastien’s habit — read as a running joke about his lateness; harmless.
- w19d04 reading: *dimanche, le musée est gratuit* — the trip is Sunday 28 February, not a first Sunday; but the museum is unnamed and some Paris museums are free every day, so it is not false.
- w19d03: vocabulary example *sortie 3, « Rue de Tolbiac »* vs Thu’s message *sortie 2, « Rue de Tolbiac »* — exit numbers at Olympiades not verified here; no exercise depends on the number.
- w19d06 refund FAQ (*plus de trente minutes de retard, une partie du prix est remboursée*) — matches the SNCF G30 principle for TGV INOUI / Intercités, and is kept general; fine.
- w19d06-s2 *direction Vaulx-en-Velin* — the terminus is « Vaulx-en-Velin La Soie »; spoken shorthand, kept.
- w19d01 table « en (inside) / à (on) » — simplification (*à cheval*, *en vélo* heard too) acceptable at A2.
- w19d03-c1 (*il est 18 h 50, le train part à 18 h 56 → à l’heure*) — slightly weak logic, but no other option fits.
- Writing models Hanoi–Huế 13 h, Hanoi–Đà Nẵng 15 h by train — realistic.
- Coin culture facts checked: SNCF 1938, first TGV line 1981; gare de Lyon / du Nord / de l’Est naming; line 14 automatic since 1998, line 1 later; Sacré-Cœur finished 1914, consecrated 1919; Le Train Bleu opened 1901; musée d’Orsay = 1900 station, museum 1986. All well established.
