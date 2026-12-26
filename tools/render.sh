#!/usr/bin/env bash
# Render every part of a built lesson, join them, add the voice at YouTube loudness.
# Usage: tools/render.sh <build dir> <output.mp4>
set -euo pipefail
B=$1; OUT=$2; mkdir -p "$(dirname "$OUT")"; : > "$B/list.txt"; export HYPERFRAMES_NO_TELEMETRY=1
IDS=$(python3 -c "import json;print(*[p['id'] for p in json.load(open('$B/audio/timings.json'))['parts']])")
# HyperFrames renders one project at a time, with three workers. A finished part newer than its project is reused, so a stopped render can resume.
export B; echo $IDS | tr ' ' '\n' | xargs -P 1 -I{} bash -c '
  [ "$B/{}.mp4" -nt "$B/parts/{}/index.html" ] && { echo "kept {}"; exit 0; }
  npx hyperframes render "$B/parts/{}" --workers 3 --output "$B/{}.tmp.mp4" > "$B/{}.log" 2>&1 && mv "$B/{}.tmp.mp4" "$B/{}.mp4" && echo "rendered {}" || { tail -5 "$B/{}.log"; exit 255; }'
for id in $IDS; do echo "file '$id.mp4'" >> "$B/list.txt"; done
N=$(ffmpeg -hide_banner -i "$B/audio/voice.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json,re;d=json.loads(re.search(r'\{[^{}]*\}',sys.stdin.read())[0]);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -v error -y -f concat -safe 0 -i "$B/list.txt" -i "$B/audio/voice.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:$N,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 "$OUT"
