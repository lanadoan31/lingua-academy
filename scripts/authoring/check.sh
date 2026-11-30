#!/bin/bash
# Full definition-of-done check with a short summary.
cd "$(dirname "$0")/../.."
echo "== build"; npm run build 2>&1 | grep -E "QA:|OK —|i18n OK|built|FAIL|ERROR|warn" | grep -v "^npm"
echo "== unit"; npm test 2>&1 | grep -E "^# (pass|fail)|^not ok"
echo "== e2e"; CHROMIUM_PATH=/opt/pw-browsers/chromium npm run test:e2e 2>&1 | grep -E "^errors|wrong answers|passed|FAILED|Traceback|Error|assert|did not finish|not marked" | sort | uniq -c
