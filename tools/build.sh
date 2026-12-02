#!/usr/bin/env bash
# Build dist/screenkit.iife.js (one classic script, window.ScreenKit) from src/. Run after changing anything in src/.
# The repo itself needs no build; this bundle is only for places that can't load ES modules (HyperFrames).
set -euo pipefail
cd "$(dirname "$0")/.."
# SK_REALTIME=false drops the wall-clock playback code: the bundle is seek-mode only, so HyperFrames' lint stays clean.
npx -y esbuild@0.24.2 src/bundle.js --bundle --format=iife --global-name=ScreenKit --target=es2022 \
  --define:SK_REALTIME=false --minify-syntax --legal-comments=none --outfile=dist/screenkit.iife.js --log-level=warning
echo "dist/screenkit.iife.js ($(wc -c < dist/screenkit.iife.js) bytes)"
