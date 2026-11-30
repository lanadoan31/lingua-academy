#!/bin/bash
# One-time setup for a fresh Claude Code cloud container (Ubuntu): spelling dictionaries for content QA
# and the Python Playwright package for the browser tests. The container already has Chromium.
set -e
if ! command -v hunspell >/dev/null 2>&1 || ! hunspell -D 2>&1 | grep -q vi_VN; then
  apt-get update -qq && apt-get install -y -qq hunspell hunspell-fr hunspell-en-gb hunspell-en-us hunspell-vi >/dev/null
fi
python3 -c "import playwright" 2>/dev/null || pip install -q playwright
echo "Setup done. Run browser tests with: CHROMIUM_PATH=/opt/pw-browsers/chromium npm run test:e2e"
