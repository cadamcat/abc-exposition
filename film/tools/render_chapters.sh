#!/bin/zsh
# render_chapters.sh c3 c5 ... : assemble each chapter (4K frames, checks at 1080p, 4K + 1080p MP4, contact sheet),
# run the flicker check on the frames (out/cN/flicker.log; it reports, it does not stop the run), then delete that
# chapter's frame PNGs. Log: film/out/render.log
cd "$(dirname "$0")/.."
[ -d .pw ] && export PLAYWRIGHT_BROWSERS_PATH="$PWD/.pw"
PY="${PYTHON:-python3}"
failed=0
for ch in "$@"; do
  echo "=== $ch $(date -u)"
  "$PY" tools/assemble.py --chapters $ch || { echo "FAILED $ch"; failed=1; continue; }
  grep -c PASS out/$ch/checks.log; grep FAIL out/$ch/checks.log | head -5
  "$PY" tools/check_flicker.py out/$ch/frames --fps 60 --log out/$ch/flicker.log | tail -2
  if [ -d out/$ch/frames ]; then rm -r "out/${ch:?}/frames"; fi
done
echo "=== done $(date -u)"
exit "$failed"
