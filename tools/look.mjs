// Contact sheets for review.  Usage: node tools/look.mjs <build dir> [part ...]
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright'), [out, ...only] = process.argv.slice(2), T = JSON.parse(fs.readFileSync(out + '/audio/timings.json'));
const b = await chromium.launch(), look = path.join(out, 'look'); fs.mkdirSync(look, { recursive: true });
await Promise.all(T.parts.filter((p) => !only.length || only.includes(p.id)).map(async (p) => {
  const h = fs.readFileSync(`${out}/parts/${p.id}/index.html`, 'utf8'), [W, H] = h.match(/width=(\d+), height=(\d+)/).slice(1).map(Number);
  const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: .5 }); pg.on('pageerror', (e) => console.log(p.id, 'ERROR', e.message)); pg.on('console', (m) => m.type() === 'error' && console.log(p.id, m.text()));
  await pg.goto('file://' + path.resolve(out, 'parts', p.id, 'index.html')); await pg.evaluate(() => document.fonts.ready); const dir = `${look}/${p.id}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir); let i = 0;
  for (const l of p.lines) { const t = l.end - .05; await pg.evaluate(async (t) => { window.__draw(t); const v = document.getElementById('shotv'); if (!v) return; const u = t - v.dataset.start; v.style.visibility = u < 0 || u > +v.dataset.duration ? 'hidden' : 'visible'; if (u >= 0 && u < v.dataset.duration) { v.currentTime = u; await new Promise((r) => { v.onseeked = r; setTimeout(r, 1500); }); } }, t); await pg.waitForTimeout(30);
    const bad = await pg.evaluate(([W, H]) => [...document.querySelectorAll('.w')].filter((e) => +e.style.opacity > .1).map((e) => [e.textContent.slice(0, 30), e.getBoundingClientRect()]).filter(([, r]) => r.left < 40 || r.right > W - 40 || r.top < 30 || r.bottom > H - 20).map(([s]) => s), [W, H]); if (bad.length) console.log(p.id, l.key, 'near edge:', bad.join(' | '));
    await pg.screenshot({ path: `${dir}/${String(i++).padStart(2, '0')}.png` }); }
  const c = W > H ? 4 : 7; execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dir}/%02d.png`, '-vf', `scale=${W > H ? 640 : 300}:-1,tile=${c}x${Math.ceil(i / c)}:padding=6:color=gray`, '-frames:v', '1', `${look}/${p.id}.png`]);
})); await b.close(); console.log('sheets in', look);
