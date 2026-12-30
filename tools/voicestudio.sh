#!/usr/bin/env bash
# VoiceStudio (AGPL-3.0) with the VoxCPM2 voice model (Apache 2.0), outside this repository.
# Usage: tools/voicestudio.sh install | start | voice   (start keeps running; open to this machine only)
# voice: saves assets/voice/narrator.wav as "narrator". No transcript is given on purpose: with one, the pitch jumps between lines.
set -euo pipefail
REPO=$(cd "$(dirname "$0")/.." && pwd)
D=${VOICESTUDIO_DIR:-$HOME/voicestudio}; REV=b772a2f1891ecbad90e6274ba6c707f05d7b0d3a; MODEL=7936080b41163874f38610f46f438e2c0757f9fd
export OMNIVOICE_ANALYTICS_DISABLED=1 DO_NOT_TRACK=1 HF_HUB_DISABLE_TELEMETRY=1 HF_HUB_DISABLE_XET=1 OMNIVOICE_TTS_BACKEND=voxcpm2 OMNIVOICE_VOXCPM_DEVICE=cpu
case ${1:-} in
install)
  [ -d "$D/.git" ] || { git init -q "$D"; git -C "$D" fetch -q --depth 1 https://github.com/debpalash/VoiceStudio.git "$REV"; git -C "$D" checkout -q FETCH_HEAD; }
  cd "$D"; [ -d .venv ] || uv venv -q --python 3.11 .venv
  uv pip install -q --python .venv --no-sources . 'voxcpm>=2.0.3' torch==2.10.0 torchaudio==2.10.0 torchvision==0.25.0
  .venv/bin/python -c "from huggingface_hub import snapshot_download as s; s('openbmb/VoxCPM2', revision='$MODEL')" ;;
start) cd "$D"; exec .venv/bin/python -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 3900 ;;
voice) curl -sf http://127.0.0.1:3900/profiles --form-string name=narrator --form-string language=en -F ref_audio=@"$REPO/assets/voice/narrator.wav" ;;
*) sed -n 2,4p "$0"; exit 1 ;;
esac
