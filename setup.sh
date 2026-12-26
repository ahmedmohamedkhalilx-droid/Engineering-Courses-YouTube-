#!/usr/bin/env bash
# Installs everything the videos need. Safe to run again.
# Needs Node.js 22.19+, Python 3 and FFmpeg.
set -euo pipefail
cd "$(dirname "$0")"
npm ci --ignore-scripts
python3 -m pip install -q -r requirements.txt
export HYPERFRAMES_NO_TELEMETRY=1
npx hyperframes telemetry disable
npx hyperframes skills update
npx hyperframes doctor
