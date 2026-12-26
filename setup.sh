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
# Community skill: animated pencil writing (HeyGen's community repository, fixed version)
P5=ba7a0bb6d3567d124c51f6074625043bfe0b32eb
tmp=$(mktemp -d)
curl -fsSL "https://codeload.github.com/heygen-com/hyperframes-community-skills/tar.gz/$P5" | tar xz -C "$tmp" --strip-components=1
mkdir -p ~/.claude/skills/p5-paint-animation
cp -r "$tmp/skills/p5-paint-animation/." ~/.claude/skills/p5-paint-animation/
rm -rf "$tmp"
sh ~/.claude/skills/p5-paint-animation/scripts/setup.sh
# The voice model (about 340 MB) downloads by itself on the first narration.
npx hyperframes doctor
