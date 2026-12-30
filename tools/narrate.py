"""Turn a lesson script into narration, timings and subtitles.
Usage: python3 tools/narrate.py <script.txt> <out dir> [--voice am_michael] [--speed 0.95] [--gap 0.38] [--eleven]
With --eleven, --voice is an ElevenLabs voice id. The key is a network secret for api.elevenlabs.io (header xi-api-key), added by the proxy; it is never read here.
Script lines: '# part | title' starts a part; 'key| text +1.5' is a spoken line, with extra silence after it."""
import argparse, hashlib, json, math, os, re, sys, urllib.error, urllib.request
import numpy as np, soundfile as sf
a = argparse.ArgumentParser(); a.add_argument('script'); a.add_argument('out')
a.add_argument('--voice', default='am_michael'); a.add_argument('--speed', type=float, default=.95); a.add_argument('--gap', type=float, default=.38)
a.add_argument('--eleven', action='store_true'); a.add_argument('--model', default='eleven_multilingual_v2')
a = a.parse_args()
if not a.eleven:
    home = os.path.expanduser('~/.cache/hyperframes'); found = {}
    for r, _, fs in os.walk(home):
        for f in fs:
            if f.startswith('kokoro') and f.endswith('.onnx'): found['m'] = os.path.join(r, f)
            if f.startswith('voices') and f.endswith('.bin'): found['v'] = os.path.join(r, f)
    if len(found) < 2: sys.exit('Voice model missing. Run once: npm run hf -- tts "hello" --output /tmp/hello.wav')
    from kokoro_onnx import Kokoro
def eleven(text, before, after):
    """One line as 24 kHz sound; the neighbouring lines keep the tone continuous."""
    body = json.dumps(dict(text=text, model_id=a.model, previous_text=before, next_text=after, voice_settings=dict(stability=.5, similarity_boost=.75, speed=a.speed))).encode()
    q = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{a.voice}?output_format=pcm_24000', body, {'Content-Type': 'application/json', 'xi-api-key': 'set-by-proxy'})
    try: return np.frombuffer(urllib.request.urlopen(q, timeout=120).read(), dtype='<i2').astype('float32') / 32768
    except urllib.error.HTTPError as e: sys.exit(f'ElevenLabs refused ({e.code}): {e.read().decode()[:400]}')
k = None; SR = 24000; os.makedirs(a.out + '/lines', exist_ok=True)
parts, start = [], 0.0
raws = [r.strip() for r in open(a.script, encoding='utf-8')]; said = lambda i: re.sub(r'\s\+[\d.]+$', '', raws[i].split('|', 1)[1].strip()) if 0 <= i < len(raws) and raws[i] and raws[i][0] != '#' else ''
for n_raw, raw in enumerate(raws):
    if not raw: continue
    if raw[0] == '#':
        n, t = [x.strip() for x in raw[1:].split('|')]; parts.append(dict(id=n, title=t, lines=[])); continue
    key, text = [x.strip() for x in raw.split('|', 1)]
    m = re.search(r'\s\+([\d.]+)$', text); extra = float(m[1]) if m else 0
    if m: text = text[:m.start()]
    f = f"{a.out}/lines/{hashlib.sha1((f'{a.voice}|{a.speed}|{text}' + (f'|{a.model}' if a.eleven else '')).encode()).hexdigest()[:16]}.wav"
    if not os.path.exists(f):
        if a.eleven: s = eleven(text, said(n_raw - 1), said(n_raw + 1))
        else:
            k = k or Kokoro(found['m'], found['v'])
            s, sr = k.create(text, voice=a.voice, speed=a.speed, lang='en-us'); assert sr == SR
        sf.write(f, s, SR)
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
