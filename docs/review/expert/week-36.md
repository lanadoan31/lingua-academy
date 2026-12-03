# Week 36 — expert review (2026-12-03)
Summary: 5 changes (1 critical, 2 major, 2 minor); 9 items checked and left unchanged on purpose.

Scope: all six days (`w36d01`–`w36d06`, including the weeks 33–36 checkpoint), every step, vocabulary entry, dialogue line, answer key and cultural fact. QA after editing: `node scripts/qa-content.js -w36-` → 0 errors, 0 warnings; every day file loads.

| # | ID | Where | Before | After | Why | Severity |
|---|---|---|---|---|---|---|
| 1 | w36d01-g-e6 | order exercise | only « Le mot de passe est changé chaque mois » | also « Chaque mois le mot de passe est changé » (`alts`) | Same tiles; time adverbial first is correct French. | critical |
| 2 | w36d05 | pronunciation « Listen to the verb, not the participle », EN + VI | « ils‿ont été [il.zɔ̃.te.te] (liaison [z], then [t]). Nous avons‿été [nu.za.vɔ̃.ze.te]: two liaisons. » | « … (liaison [z], then an optional [t]). Nous‿avons été [nu.za.vɔ̃.e.te]; in careful speech also avons‿été [nu.za.vɔ̃.ze.te] (optional liaison). » | Liaison after a verb form (*ont‿été, avons‿été*) is optional and frequently not made in everyday speech; only *nous‿avons / ils‿ont* is compulsory. The box presented both as required, and contradicted the day’s own dictation note (which correctly gives only nous‿avons). | major |
| 3 | w36d02 v-spectateur | vocabulary example, EN + VI | « En 1895, les spectateurs ont eu peur du train sur l’écran — c’est la légende. » | « Devant les premiers films, les spectateurs ont eu peur d’un train sur l’écran — c’est la légende. » | The train film (*L’Arrivée d’un train en gare de La Ciotat*) was not in the first public programme of 28 December 1895; it was shown from 1896. Removing the year keeps the legend without a doubtful date. | major |
| 4 | w36d03 v-ancetre | vocabulary entry | `gender: 'm'`, meaning « ancestor; forerunner » | `gender: 'mf'`, meaning « ancestor (un ancêtre, une ancêtre); forerunner (un ancêtre) » EN + VI | Same form for both genders for people (the note already said *une ancêtre*); brief rule 6. | minor |
| 5 | w36d06-c6 | explanation, EN + VI | « t’as — spoken, informal; never in writing. » | « … never in formal writing. » | Week 34 shows *T’es où ?* in a written group chat; informal written messages do use it. | minor |

## Considered but not changed

- w36d02-p-e3 « La porte est ouverte par Hugo » with option label « Passive: it was done »: the label is generic (active vs passive); the sentence is correctly passive. Left.
- w36d04 « only verbs with a direct object can be passive (rare exceptions such as pardonner à) »: true at this level (*obéir à* is the other classic exception).
- w36d04 guide « manger devant son ordinateur, ça ne se fait pas »: framed as *Ici* (this office’s custom); fair as French savoir-vivre.
- w36d06 Brittany post « la crêpe se mange sucrée, la galette salée »: the usual distinction (in western Brittany a buckwheat galette is also called *crêpe de blé noir*); acceptable simplification.
- w36d06-c3 « le plat dont je suis le plus fière »: invariable *le plus* is the normative form here; correct.
- w36d06 Léa « on fête la prise de la Bastille, en 1789 »: the 1880 law also recalls the 1790 Fête de la Fédération, but « la prise de la Bastille » is how the French present it; fine at B1.
- w36d05 « Le café est offert par la maison »: correct (*c’est offert par la maison*).
- w36d01 options « At 9 h » in English: house style for times.
- Facts checked and kept: TGV Paris–Lyon 1981, Minitel switched off 30 June 2012, *ordinateur* coined 1955 for IBM France (Jacques Perret), *logiciel* c. 1970, Villa Lumière c. 1900, cinématographe 1895, rue du Premier-Film, Fête des Lumières since 1852, Lumière brothers born in Besançon, Pascal’s machine 1642 (Rouen, his father’s taxes), Montgolfier balloon 1783 Annonay, Jacquard loom (early 19th c., canuts), Braille at 15, smart card 1974 (Roland Moreno), phone ban at école/collège from September 2018, Temple of Literature 1070 / 1076, French gastronomic meal on UNESCO’s list 2010, *droit à la déconnexion* 2017, Parc de la Tête d’Or 1857, Fourvière late 19th century, 14 July. Time differences (Lyon–Hanoi +5 h in summer) and the July 2021 calendar dates are consistent.
