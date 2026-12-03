"""Builds the content-review pack for an outside reviewer (ChatGPT or a person): French correctness and answer keys.
Output: docs/review/chatgpt-content/ (PROMPT.md, README.md, RESULTS-TEMPLATE.md, batches/batch-NN-weeks-AA-BB.md)
and docs/review/chatgpt-content.zip. Source: the readable lesson exports in docs/content/week-NN.md, which
`npm run build` regenerates — run the build first, then:  python3 scripts/make-review-pack.py
"""
import pathlib, re, shutil, zipfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT / 'docs' / 'content'
OUT = ROOT / 'docs' / 'review' / 'chatgpt-content'
WEEKS_PER_BATCH = 1  # one week (~75 KB, ~20k tokens) per message, so it is read in full
LEVELS = {range(1, 13): 'Pre-A1/A1 (Weeks 1–12)', range(13, 25): 'A2 (Weeks 13–24)', range(25, 41): 'B1 (Weeks 25–40)',
          range(41, 49): 'B2 (Weeks 41–48)', range(49, 53): 'DELF B2 preparation (Weeks 49–52)'}

def level(w):
    return next(v for k, v in LEVELS.items() if w in k)

PROMPT = """# Review task: French correctness and answer keys of a French course

You are an expert teacher of French as a foreign language and an experienced DELF examiner (native-level French). You are reviewing the lessons of **Lingua Academy — French Edition**, a free self-study course for adults (English and Vietnamese speakers) from absolute beginner (Pre-A1) to DELF B2: 52 weeks × 6 study sessions. The lessons were written and checked by an AI; no qualified teacher has reviewed them yet. **Your review is that independent check.**

I will send the course in **52 batches** (one week each), as attached Markdown files. Review **every** day and **every** exercise in each batch. Reply after each batch with the table described below. Wait for the next batch before continuing.

## What to check (only these two things)

### 1. French correctness
Every French word, sentence, dialogue, text, example, explanation of a French rule, vocabulary entry (gender, plural, IPA) and model answer:
- grammar, spelling, accents, gender and agreement, conjugation, elision (l’, j’…) and liaison notes;
- natural, idiomatic, current French in the stated register (tu/vous, formal/informal); flag anything a French person would not say;
- **every grammar rule stated in English** must be correct and not misleading for the learner's level;
- IPA transcriptions (broad, Parisian standard);
- French typography is part of the style (« guillemets », a space before ? ! : ;) — do **not** report typography.

### 2. Answer keys
Each graded exercise is listed with its ID, its type and the accepted answer(s):
- **mcq** (multiple choice): « Answer: **X** (option n of N: A · B · C) ». Is the marked answer correct? Is any **other option also correct** (then the question is ambiguous)?
- **text** (typed answer / gap-fill): « Answer: **a** or **b** ». Is every listed answer correct? Is a **correct answer missing**? A learner who types it would be marked wrong. List **all** missing correct answers.
- **order** (put the words in order): is the given order the only correct one? If another order is also correct French, report it.
- **match** (pairs): is every pair right, and is no other pairing equally valid?

How the app grades typed answers (do **not** report differences that the app already accepts): capital letters, punctuation (. , ! ? ; : « » …), spaces and the type of apostrophe (’ or ') are ignored. A missing or wrong accent is shown as « almost » and counted as not correct, so a correct answer that differs only by accents is **not** missing.

## What NOT to report
- English wording, style or teaching choices; Vietnamese text (not in these files); the order or length of lessons.
- The deliberately wrong French in « Common mistakes » tables (the column « Not this ») and in exercises that ask the learner to correct an error — those errors are intentional. Report only if the « Say this » side or the explanation is wrong.
- Wrong options (distractors) being wrong — that is their purpose. Report a distractor only if it is **also correct**.
- Personal preferences where the current French is already correct and natural.

## How to answer (for each batch)

Start with one line: **« Batch NN — Week AA: n issues »**. Then one Markdown table, one row per issue, in course order:

| # | ID | Where | Current text (exact) | Problem | Correction (exact) | Missing correct answers | Severity | Confidence |
|---|---|---|---|---|---|---|---|---|

- **ID**: the exercise ID in bold in the file (e.g. `w05d03-g-e4`), or the day ID (e.g. `fr-a1-w05-d03`) plus the section heading for texts, dialogues, tables and vocabulary. Copy IDs exactly; never invent one.
- **Where**: what part it is (e.g. « vocabulary: chaise », « dialogue line 3 », « grammar rule », « option 2 »).
- **Current text** and **Correction**: copy the exact French, so the change can be applied by search and replace.
- **Missing correct answers**: for answer-key issues, every additional answer that should be accepted (separated by « ; »); otherwise « — ».
- **Severity**: **critical** (teaches wrong French, or a correct learner answer is marked wrong), **major** (unnatural or misleading, ambiguous question), **minor** (small improvement).
- **Confidence**: high / medium / low. Use « low » when it depends on regional usage or register, and explain in Problem.

After the table, add at most three lines of general remarks for the batch (or « none »). If a week has no issues, say « Week NN: no issues found ». Do not summarise the lessons, do not rewrite whole sections, and do not stop before the end of the batch: if the batch is too long, say where you stopped and continue in the next message.

Please confirm you have understood, then I will send Batch 01."""

README = """# Content review by ChatGPT — how to use this pack

What it checks: **French correctness** and **answer keys** of all 312 lessons (52 weeks, one week per batch), the two things the owner asked for (2026-12-03). The report comes back as a table you can give to Claude Code to apply.

## Steps

1. Open **ChatGPT** (a model that reads attached files well; the paid tiers handle long files better) and start a **new conversation**.
2. Copy the whole of **`PROMPT.md`** and send it. Wait for ChatGPT to confirm it understood.
3. Attach **`batches/batch-01-week-01.md`** and send: **« Batch 01 »**.
4. ChatGPT replies with « Batch 01 — Week 01: n issues » and a table. Copy the reply into a file (for example a document called `RESULTS.md`, using `RESULTS-TEMPLATE.md`).
5. Attach the next batch and send « Batch 02 », and so on up to **Batch 52** (Week 52). You can send several in a row and paste the results later.
   - If ChatGPT says it stopped part-way, send « Continue ».
   - If a conversation gets very long or ChatGPT starts to forget the instructions, start a **new conversation**, send `PROMPT.md` again, then continue from the next batch.
   - If ChatGPT seems to skip days of a week, ask it: « Please review Days 4–6 of this batch again, fully. »
6. When you have all (or some) batches done, open **Claude Code** on the repository and paste the tables with:
   > Here is ChatGPT's content review (French correctness and answer keys). Check every row yourself as a French teacher — do not apply anything blindly — fix the ones that are right, add missing correct answers, log all corrections in docs/REVIEW_LOG.md, run all tests, then merge into main.

## Good to know

- ChatGPT can also make mistakes. Claude Code will double-check each row before changing anything, and will tell you which suggestions it rejected and why.
- The files show the English explanations and all the French; Vietnamese text is not included (not part of this check).
- The pack is generated from the current lessons. After content changes, regenerate it: `npm run build`, then `python3 scripts/make-review-pack.py`.
- The batches are also in `docs/review/chatgpt-content.zip` for one download.

## Batches

| Batch | Week | Level | File |
|---|---|---|---|
"""

TEMPLATE = """# Content review results (ChatGPT)

Reviewer: ChatGPT (model: …) · Dates: … · Prompt: docs/review/chatgpt-content/PROMPT.md

Paste each batch's reply below, in order.

## Batch 01 — Week 01

| # | ID | Where | Current text (exact) | Problem | Correction (exact) | Missing correct answers | Severity | Confidence |
|---|---|---|---|---|---|---|---|---|

## Batch 02 — Week 02

…
"""

def main():
    if OUT.exists(): shutil.rmtree(OUT)
    (OUT / 'batches').mkdir(parents=True)
    (OUT / 'PROMPT.md').write_text(PROMPT + '\n', encoding='utf-8')
    rows = []
    weeks = sorted(int(m.group(1)) for f in SRC.glob('week-*.md') if (m := re.match(r'week-(\d+)\.md', f.name)))
    assert weeks == list(range(1, 53)), f'expected 52 week exports, found {len(weeks)} (run npm run build first)'
    for b, start in enumerate(range(1, 53, WEEKS_PER_BATCH), 1):
        ws = [w for w in range(start, start + WEEKS_PER_BATCH) if w <= 52]
        name = f'batch-{b:02d}-week-{ws[0]:02d}.md' if len(ws) == 1 else f'batch-{b:02d}-weeks-{ws[0]:02d}-{ws[-1]:02d}.md'
        span = f'Week {ws[0]:02d}' if len(ws) == 1 else f'Weeks {ws[0]:02d}–{ws[-1]:02d}'
        total = -(-52 // WEEKS_PER_BATCH)
        lv = ' / '.join(dict.fromkeys(level(w) for w in ws))
        parts = [f'# Batch {b:02d} of {total} — {span} · {lv}\n\nReview this batch according to the instructions (French correctness and answer keys). Every exercise ID is in bold; answers follow « Answer: ».\n']
        for w in ws:
            text = (SRC / f'week-{w:02d}.md').read_text(encoding='utf-8')
            text = re.sub(r'^Generated from .*?\n', '', text, flags=re.M)  # internal note, not useful to the reviewer
            text = re.sub(r'^AI review notes:.*\n', '', text, flags=re.M)   # earlier AI review notes would bias an independent review
            parts.append(text.replace('\n# Week', '\n# Week', 1))
        (OUT / 'batches' / name).write_text('\n\n---\n\n'.join(parts), encoding='utf-8')
        size = (OUT / 'batches' / name).stat().st_size
        rows.append(f'| {b:02d} | {span} | {lv} | `batches/{name}` ({size // 1024} KB) |')
    (OUT / 'README.md').write_text(README + '\n'.join(rows) + '\n', encoding='utf-8')
    (OUT / 'RESULTS-TEMPLATE.md').write_text(TEMPLATE, encoding='utf-8')
    z = OUT.parent / 'chatgpt-content.zip'
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as zf:
        for f in sorted(OUT.rglob('*')):
            if f.is_file(): zf.write(f, f.relative_to(OUT.parent))
    print(f'{len(rows)} batches written to {OUT}; zip {z} ({z.stat().st_size // 1024} KB)')

if __name__ == '__main__':
    main()
