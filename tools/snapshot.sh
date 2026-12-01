#!/usr/bin/env bash
# Take a still of a flow at a given step with headless Chrome (needs a local web server on the repo root).
#   tools/snapshot.sh flows/claude-schedule.json 9 out.png [port]
# Step N = the state after the first N steps. Use a big N (e.g. 999) for the final state.
set -euo pipefail
flow=${1:?flow json}; step=${2:-999}; out=${3:-snapshot.png}; port=${4:-8765}
chrome=$(command -v google-chrome || command -v chromium || command -v chromium-browser)
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT
"$chrome" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --user-data-dir="$profile" \
  --window-size=1920,1080 --virtual-time-budget=10000 --screenshot="$out" \
  "http://127.0.0.1:${port}/play.html?flow=${flow}&step=${step}" >/dev/null 2>&1
echo "$out"
