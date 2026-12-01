# Authoring helpers

Small tools used during the weekly content workflow (`docs/CONTENT_AUTHORING.md`). They are not part of the build and add no dependencies.

| Command | What it does |
|---|---|
| `node scripts/authoring/dump.js NN en` / `vi` | Prints every day of week NN as plain text (vocabulary, explanations, every exercise with its accepted answers marked `*`, dialogues, models, hints) for the AI review pass. Redirect to a file and read it. |
| `node scripts/authoring/words.js NN` | Counts the words in each reading text of week NN and flags a wrong `words:` value. |
| `node scripts/authoring/vocabcheck.js NN` | Lists new vocabulary in week NN whose ID or French form already exists in another week (Weeks 1–3 use short helpers, so a plain search for `id: 'v-…'` misses them). |
| `python3 scripts/authoring/stamp.py notes.json [date]` | After the review pass: adds `provenance.created`, `reviewStatus: 'published-ai-reviewed'` and the AI review notes to each day listed in `notes.json` (`{"w12d01": "what was checked and corrected", …}`). It never sets `humanReview`. |
| `python3 scripts/authoring/charfacts.py facts.json` | Appends new facts to characters’ rows in `docs/CHARACTERS.md` (`{"Linh Nguyen": "Week 14: …"}`); each name must match the start of exactly one row. |
| `python3 scripts/authoring/fixwords.py NN` | Writes the counted word total into each reading text’s `words:` in week NN (run after words.js flags a difference). |
| `bash scripts/authoring/check.sh` | Runs the definition-of-done checks (build, unit tests, browser tests) and prints a short summary. Set up the container first with `bash scripts/setup-cloud.sh`. |
| `python3 scripts/authoring/wordcheck.py mot "une phrase" …` | Before using a word: is it in the vocabulary index (taught when), and which weeks already use it. Untaught words in models, references, dialogues and exercises must be glossed or replaced. |
| `python3 scripts/authoring/newwords.py NN` | After drafting week NN: every word in its French strings that no earlier week and no index entry contains — review by hand. Prompts inside `L()` are not scanned; spot-check them too. |
