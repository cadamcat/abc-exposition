#!/usr/bin/env bash
# Rebuild the article PDF, restore the narration, or rebuild the film. See README.md for the requirements.
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in
  article)
    (cd article && latexmk -xelatex main.tex) ;;
  narration)
    # the narration as released: abc-exposition-narration.flac from the release assets
    "${PYTHON:-python3}" film/tools/narration_flac.py unpack "${2:-abc-exposition-narration.flac}" ;;
  film)
    # every chapter at 4K with its checks and flicker scan, then the join (4K, 1080p, subtitles, music bed)
    film/tools/render_chapters.sh c1 c2 c3 c4 c5 c6 c7 c8 c9
    (cd film && "${PYTHON:-python3}" tools/assemble.py --join-only) ;;
  *)
    echo "usage: ./build.sh article | narration [FLAC] | film" >&2
    exit 2 ;;
esac
