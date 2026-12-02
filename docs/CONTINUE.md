# Message to continue the content work in a new session

Automatic hand-over to a successor session is no longer possible: the session chain reached its depth limit (8) on 2026-12-01. To continue, the owner starts a new Claude Code session on this repository, branch `claude/stoic-sagan-ffbqb6`, and pastes the message below, after updating the starting week and the timeline notes from `PROGRESS.md` (the « Next » line) if more weeks have been finished since.

---

Read CLAUDE.md, PROGRESS.md and TASKS.md. Run `bash scripts/setup-cloud.sh` first (it can take a few minutes because of apt-get; if the Ubuntu mirrors return 503, retry apt-get in a background loop every minute until hunspell installs). Then run `git fetch origin claude/stoic-sagan-ffbqb6 && git checkout claude/stoic-sagan-ffbqb6 && git pull --ff-only`. All the authored content weeks live on that branch, not on main.

Continue the content weeks from the week named in the « Next » line of PROGRESS.md (Week 43 as of 2026-12-01). Write one week at a time, without waiting for me between weeks.

For each week:
- Follow CLAUDE.md and docs/CONTENT_AUTHORING.md, using the helpers in scripts/authoring/ (see their README).
- Read the recurring-risk notes at the end of docs/REVIEW_LOG.md before writing.
- Check every new word with wordcheck.py and newwords.py, and story facts against docs/CHARACTERS.md.
- Run vocabcheck.js before the build.
- After drafting and QA, have an independent general-purpose subagent review the week as a demanding French teacher from the dumps (report only, no edits), then apply its findings.
- Run the full build and all tests. Run test:e2e in the background with CHROMIUM_PATH=/opt/pw-browsers/chromium and a 50+ minute timeout.
- Update PROGRESS.md, TASKS.md, docs/REVIEW_LOG.md and docs/CHARACTERS.md.
- Commit and push to claude/stoic-sagan-ffbqb6 before starting the next week.

The owner's culture-first rule applies to every session (see CLAUDE.md). Mind the curriculum sequence in docs/FRENCH_CURRICULUM.md:
- 43: conditionnel passé and advanced si clauses.
- 44: complex sentences, plus the checkpoint for weeks 41–44.
- 45: formal French.
- 46: critical reading.
- 47: persuasion.
- 48: the B2 milestone (24-item self-check with the honesty wording).
- 49–52: DELF preparation. Verify every DELF fact on france-education-international.fr first.
- After Week 52: the additive « Coin culture » task for Weeks 1–34.

Status 2026-12-02: all 52 weeks and the Coin culture corners for Weeks 1–34 are done. Remaining work is the features in TASKS.md §3 (and teacher review of the content, which only a qualified human can sign off).

The story timeline is in PROGRESS.md and docs/CHARACTERS.md. Never skip the review or the tests, and never commit before e2e passes.
