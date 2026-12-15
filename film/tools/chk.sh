#!/bin/zsh
# chk.sh c1 c2 ... : studio checks (layout, palette, timing) for each chapter; prints failures and the pass count.
cd "$(dirname "$0")/../scenes"
[ -d ../.pw ] && export PLAYWRIGHT_BROWSERS_PATH="$PWD/../.pw"
for ch in "$@"; do
  out=$(node tools/check.js all $ch/scene.html $ch/beats.json 2>&1)
  echo "$ch: $(echo "$out" | grep -c '^PASS') PASS, $(echo "$out" | grep -vc '^PASS') other"
  echo "$out" | grep -v '^PASS' | head -15
done
