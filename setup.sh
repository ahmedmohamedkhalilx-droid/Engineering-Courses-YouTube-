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
# Blender 5.3 as a Python module (about 430 MB, needs Python 3.13) and eight Blender skills (fixed version)
python3 -m venv --system-site-packages .venv-blender
.venv-blender/bin/pip install -q bpy==5.3.1 brotli
BL=d26a1324ab74b5e1b952b1f7d5e776231d3aae8e
tmp=$(mktemp -d)
curl -fsSL "https://codeload.github.com/EL4CTEO/blender-skills/tar.gz/$BL" | tar xz -C "$tmp" --strip-components=1
for k in core scene-setup animation hardsurface-modeling camera-framing lighting-lookdev pbr-materials rendering; do
  mkdir -p ~/.claude/skills/blender-$k
  cp -r "$tmp/skills/blender-$k/." ~/.claude/skills/blender-$k/
done
rm -rf "$tmp"
# Skill finder: searches https://skills.sh (fixed version)
FS=d39719a60cc463f507bec94c362b15b2bdd08a4e
mkdir -p ~/.claude/skills/find-skills
curl -fsSL "https://raw.githubusercontent.com/vercel-labs/skills/$FS/skills/find-skills/SKILL.md" -o ~/.claude/skills/find-skills/SKILL.md
# The narrator's voice is a separate, larger install (about 14 GB): tools/voicestudio.sh install
npx hyperframes doctor
