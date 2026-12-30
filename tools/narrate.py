"""Turn a lesson script into narration, timings and subtitles.
Usage: python3 tools/narrate.py <script.txt> <out dir> [--gap 0.38] [--voice narrator] [--speed 1] [--seed 34] [--kokoro]
The voice comes from VoiceStudio on this machine: run tools/voicestudio.sh start, and once tools/voicestudio.sh voice.
To redo a bad line, delete its file in <out dir>/lines and run again with another --seed. --kokoro uses the old quick voices (am_michael, 0.95).
Script lines: '# part | title' starts a part; 'key| text +1.5' is a spoken line, with extra silence after it."""
import argparse, hashlib, io, json, math, os, re, sys, urllib.error, urllib.request
import numpy as np, soundfile as sf
a = argparse.ArgumentParser(); a.add_argument('script'); a.add_argument('out')
a.add_argument('--voice', default='narrator'); a.add_argument('--speed', type=float, default=1); a.add_argument('--seed', type=int, default=34); a.add_argument('--gap', type=float, default=.38)
a.add_argument('--kokoro', action='store_true')
a = a.parse_args(); a.studio = not a.kokoro
if not a.studio:
    home = os.path.expanduser('~/.cache/hyperframes'); found = {}
    for r, _, fs in os.walk(home):
        for f in fs:
            if f.startswith('kokoro') and f.endswith('.onnx'): found['m'] = os.path.join(r, f)
            if f.startswith('voices') and f.endswith('.bin'): found['v'] = os.path.join(r, f)
    if len(found) < 2: sys.exit('Voice model missing. Run once: npm run hf -- tts "hello" --output /tmp/hello.wav')
    from kokoro_onnx import Kokoro
def studio(text):
    """One line as 48 kHz sound from VoiceStudio's VoxCPM2 (Apache 2.0). Its default model, OmniVoice, is non-commercial: never use it."""
    body = json.dumps(dict(model='voxcpm2', input=text, voice=a.voice, speed=a.speed, language='en', seed=a.seed, response_format='wav')).encode()
    q = urllib.request.Request('http://127.0.0.1:3900/v1/audio/speech', body, {'Content-Type': 'application/json'})
    try: s, sr = sf.read(io.BytesIO(urllib.request.urlopen(q, timeout=1200).read()), dtype='float32'); assert sr == SR; return s
    except urllib.error.HTTPError as e: sys.exit(f'VoiceStudio refused ({e.code}): {e.read().decode()[:400]}')
k = None; SR = 48000 if a.studio else 24000; os.makedirs(a.out + '/lines', exist_ok=True)
parts, start = [], 0.0
for raw in open(a.script, encoding='utf-8'):
    raw = raw.strip()
    if not raw: continue
    if raw[0] == '#':
        n, t = [x.strip() for x in raw[1:].split('|')]; parts.append(dict(id=n, title=t, lines=[])); continue
    key, text = [x.strip() for x in raw.split('|', 1)]
    m = re.search(r'\s\+([\d.]+)$', text); extra = float(m[1]) if m else 0
    if m: text = text[:m.start()]
    f = f"{a.out}/lines/{hashlib.sha1((f'{a.voice}|{a.speed}|{text}' + ('|voxcpm2' if a.studio else '')).encode()).hexdigest()[:16]}.wav"
    if not os.path.exists(f):
        if a.studio: s = studio(text)
        else:
            k = k or Kokoro(found['m'], found['v'])
            s, sr = k.create(text, voice=a.voice, speed=a.speed, lang='en-us'); assert sr == SR
        sf.write(f, s, SR); print(key, flush=True)
    parts[-1]['lines'].append(dict(key=key, text=text, file=f, dur=sf.info(f).duration, extra=extra))
mix, srt, n = [], [], 0
stamp = lambda s: '%02d:%02d:%02d,%03d' % (s//3600, s//60 % 60, s % 60, round(s % 1*1000) % 1000)
for p in parts:
    t = .6
    for l in p['lines']:
        l['start'] = round(t, 3); t += l['dur'] + a.gap + l['extra']; l['end'] = round(l['start'] + l['dur'], 3)
    p['dur'] = math.ceil(t * 30) / 30; p['start'] = start
    buf = np.zeros(round(p['dur'] * SR), dtype=np.float32)
    for l in p['lines']:
        s, _ = sf.read(l['file'], dtype='float32'); i = round(l['start'] * SR); buf[i:i+len(s)] += s
        n += 1; srt.append(f"{n}\n{stamp(start+l['start'])} --> {stamp(start+l['end'])}\n{l['text']}\n")
    mix.append(buf); start += p['dur']
sf.write(a.out + '/voice.wav', np.concatenate(mix), SR); open(a.out + '/subtitles.srt', 'w').write('\n'.join(srt))
for p in parts:
    for l in p['lines']: del l['file']
json.dump(dict(total=start, parts=parts), open(a.out + '/timings.json', 'w'), indent=1)
for p in parts: print(f"{int(p['start']//60)}:{int(p['start']%60):02d}  {p['dur']:6.1f}s  {p['title']}")
print('total %d:%04.1f' % (start//60, start % 60))
