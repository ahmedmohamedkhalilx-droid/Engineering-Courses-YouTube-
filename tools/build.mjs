// Builds one HyperFrames project per part of a lesson.  Usage: node tools/build.mjs <lesson dir> <build dir>
import fs from 'node:fs'; import path from 'node:path';
const [src, out] = process.argv.slice(2), root = path.resolve(import.meta.dirname, '..'), nm = path.join(root, 'node_modules');
const cfg = JSON.parse(fs.readFileSync(path.join(src, 'lesson.json'))), T = JSON.parse(fs.readFileSync(path.join(out, 'audio/timings.json')));
const [W, H] = cfg.size ?? [1920, 1080], font = (p, f, w = 'normal', s = 'normal', n) => `@font-face{font-family:${f};font-weight:${w};font-style:${s};src:url(assets/${path.basename(p)})}`;
const F = [['@fontsource/barlow/files/barlow-latin-500-normal.woff2', 'Barlow', 500], ['@fontsource/barlow/files/barlow-latin-700-normal.woff2', 'Barlow', 700], ['@fontsource/kalam/files/kalam-latin-700-normal.woff2', 'Hand', 700]];
for (const p of T.parts) {
  const d = path.join(out, 'parts', p.id); fs.mkdirSync(path.join(d, 'assets/fonts'), { recursive: true });
  for (const [f] of F) fs.copyFileSync(path.join(nm, f), path.join(d, 'assets', path.basename(f)));
  for (const f of ['gsap/dist/gsap.min.js', 'katex/dist/katex.min.js', 'katex/dist/katex.min.css']) fs.copyFileSync(path.join(nm, f), path.join(d, 'assets', path.basename(f)));
  { const c = path.join(d, 'assets/katex.min.css'); fs.writeFileSync(c, fs.readFileSync(c, 'utf8').replace(/,url\([^)]*\.(woff|ttf)\) format\("\w+"\)/g, '')); }
  for (const f of fs.readdirSync(path.join(nm, 'katex/dist/fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(nm, 'katex/dist/fonts', f), path.join(d, 'assets/fonts', f));
  fs.copyFileSync(path.join(root, 'tools/engine.js'), path.join(d, 'assets/engine.js')); fs.copyFileSync(path.join(src, 'scenes.js'), path.join(d, 'assets/scenes.js'));
  const v3 = path.join(out, '3d', p.id), shot = fs.existsSync(v3 + '.mp4') ? JSON.parse(fs.readFileSync(v3 + '.json')) : null; if (shot) fs.copyFileSync(v3 + '.mp4', path.join(d, 'assets/shot.mp4')); // from scenes3d.py
  fs.writeFileSync(path.join(d, 'hyperframes.json'), JSON.stringify({ paths: { assets: 'assets' } }));
  fs.writeFileSync(path.join(d, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=${W}, height=${H}"><title>${cfg.title}</title>
<link rel="stylesheet" href="assets/katex.min.css"><script src="assets/gsap.min.js"></script><script src="assets/katex.min.js"></script>
<style>${F.map(([f, n, w]) => font(f, n, w)).join('')}
*{margin:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;overflow:hidden;background:#EEF2F6}
#root{position:relative;width:${W}px;height:${H}px;background:#EEF2F6;color:#17212E;font-family:Barlow,sans-serif;font-weight:500}
#shot,#shot video{position:absolute;inset:0;width:100%;height:100%}#stage,#words{position:absolute;inset:0;width:100%;height:100%}#stage{overflow:visible}${cfg.short ? '#stage,#words{transform-origin:0 0;transform:translate(66px,130px) scale(.8)}' : ''}.w{position:absolute;left:0;top:0;white-space:nowrap;line-height:1.2;transform-origin:0 0}.b{font-weight:700}.num{font-variant-numeric:tabular-nums;font-weight:700}
.note{font-family:Hand,cursive;font-weight:700;line-height:1.35}.math .katex{font-size:1em}#mark{position:absolute;${cfg.short ? 'left:138px;top:292px;font-size:34px' : 'right:70px;bottom:44px;font-size:30px'};font-weight:700;color:#4A5A6E}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${p.dur}" data-width="${W}" data-height="${H}">${shot ? `<div id="shot"><video id="shotv" src="assets/shot.mp4" muted playsinline preload="auto" data-start="${shot.start.toFixed(4)}" data-duration="${shot.dur.toFixed(4)}" data-track-index="0"></video></div>` : ''}<svg id="stage" viewBox="0 0 ${W} ${H}"></svg><div id="words"></div><div id="mark">The Engineer</div></div>
<script>const PART=${JSON.stringify(p)};</script><script src="assets/engine.js"></script><script src="assets/scenes.js"></script><script>start();</script></body></html>`);
}
console.log('built', T.parts.map((p) => p.id).join(' '));
