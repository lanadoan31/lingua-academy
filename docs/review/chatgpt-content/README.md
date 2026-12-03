# Content review by ChatGPT — how to use this pack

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
| 01 | Week 01 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-01-week-01.md` (88 KB) |
| 02 | Week 02 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-02-week-02.md` (65 KB) |
| 03 | Week 03 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-03-week-03.md` (52 KB) |
| 04 | Week 04 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-04-week-04.md` (65 KB) |
| 05 | Week 05 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-05-week-05.md` (61 KB) |
| 06 | Week 06 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-06-week-06.md` (63 KB) |
| 07 | Week 07 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-07-week-07.md` (65 KB) |
| 08 | Week 08 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-08-week-08.md` (62 KB) |
| 09 | Week 09 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-09-week-09.md` (61 KB) |
| 10 | Week 10 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-10-week-10.md` (56 KB) |
| 11 | Week 11 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-11-week-11.md` (61 KB) |
| 12 | Week 12 | Pre-A1/A1 (Weeks 1–12) | `batches/batch-12-week-12.md` (71 KB) |
| 13 | Week 13 | A2 (Weeks 13–24) | `batches/batch-13-week-13.md` (63 KB) |
| 14 | Week 14 | A2 (Weeks 13–24) | `batches/batch-14-week-14.md` (63 KB) |
| 15 | Week 15 | A2 (Weeks 13–24) | `batches/batch-15-week-15.md` (65 KB) |
| 16 | Week 16 | A2 (Weeks 13–24) | `batches/batch-16-week-16.md` (69 KB) |
| 17 | Week 17 | A2 (Weeks 13–24) | `batches/batch-17-week-17.md` (62 KB) |
| 18 | Week 18 | A2 (Weeks 13–24) | `batches/batch-18-week-18.md` (61 KB) |
| 19 | Week 19 | A2 (Weeks 13–24) | `batches/batch-19-week-19.md` (62 KB) |
| 20 | Week 20 | A2 (Weeks 13–24) | `batches/batch-20-week-20.md` (59 KB) |
| 21 | Week 21 | A2 (Weeks 13–24) | `batches/batch-21-week-21.md` (61 KB) |
| 22 | Week 22 | A2 (Weeks 13–24) | `batches/batch-22-week-22.md` (63 KB) |
| 23 | Week 23 | A2 (Weeks 13–24) | `batches/batch-23-week-23.md` (65 KB) |
| 24 | Week 24 | A2 (Weeks 13–24) | `batches/batch-24-week-24.md` (70 KB) |
| 25 | Week 25 | B1 (Weeks 25–40) | `batches/batch-25-week-25.md` (68 KB) |
| 26 | Week 26 | B1 (Weeks 25–40) | `batches/batch-26-week-26.md` (70 KB) |
| 27 | Week 27 | B1 (Weeks 25–40) | `batches/batch-27-week-27.md` (70 KB) |
| 28 | Week 28 | B1 (Weeks 25–40) | `batches/batch-28-week-28.md` (69 KB) |
| 29 | Week 29 | B1 (Weeks 25–40) | `batches/batch-29-week-29.md` (62 KB) |
| 30 | Week 30 | B1 (Weeks 25–40) | `batches/batch-30-week-30.md` (67 KB) |
| 31 | Week 31 | B1 (Weeks 25–40) | `batches/batch-31-week-31.md` (64 KB) |
| 32 | Week 32 | B1 (Weeks 25–40) | `batches/batch-32-week-32.md` (68 KB) |
| 33 | Week 33 | B1 (Weeks 25–40) | `batches/batch-33-week-33.md` (67 KB) |
| 34 | Week 34 | B1 (Weeks 25–40) | `batches/batch-34-week-34.md` (65 KB) |
| 35 | Week 35 | B1 (Weeks 25–40) | `batches/batch-35-week-35.md` (70 KB) |
| 36 | Week 36 | B1 (Weeks 25–40) | `batches/batch-36-week-36.md` (74 KB) |
| 37 | Week 37 | B1 (Weeks 25–40) | `batches/batch-37-week-37.md` (67 KB) |
| 38 | Week 38 | B1 (Weeks 25–40) | `batches/batch-38-week-38.md` (77 KB) |
| 39 | Week 39 | B1 (Weeks 25–40) | `batches/batch-39-week-39.md` (83 KB) |
| 40 | Week 40 | B1 (Weeks 25–40) | `batches/batch-40-week-40.md` (100 KB) |
| 41 | Week 41 | B2 (Weeks 41–48) | `batches/batch-41-week-41.md` (98 KB) |
| 42 | Week 42 | B2 (Weeks 41–48) | `batches/batch-42-week-42.md` (101 KB) |
| 43 | Week 43 | B2 (Weeks 41–48) | `batches/batch-43-week-43.md` (92 KB) |
| 44 | Week 44 | B2 (Weeks 41–48) | `batches/batch-44-week-44.md` (84 KB) |
| 45 | Week 45 | B2 (Weeks 41–48) | `batches/batch-45-week-45.md` (86 KB) |
| 46 | Week 46 | B2 (Weeks 41–48) | `batches/batch-46-week-46.md` (75 KB) |
| 47 | Week 47 | B2 (Weeks 41–48) | `batches/batch-47-week-47.md` (73 KB) |
| 48 | Week 48 | B2 (Weeks 41–48) | `batches/batch-48-week-48.md` (71 KB) |
| 49 | Week 49 | DELF B2 preparation (Weeks 49–52) | `batches/batch-49-week-49.md` (71 KB) |
| 50 | Week 50 | DELF B2 preparation (Weeks 49–52) | `batches/batch-50-week-50.md` (68 KB) |
| 51 | Week 51 | DELF B2 preparation (Weeks 49–52) | `batches/batch-51-week-51.md` (71 KB) |
| 52 | Week 52 | DELF B2 preparation (Weeks 49–52) | `batches/batch-52-week-52.md` (69 KB) |
