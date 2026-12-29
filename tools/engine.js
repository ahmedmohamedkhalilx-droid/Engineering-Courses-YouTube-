// The Engineer: drawing engine. Everything on screen is a pure function of time t (seconds),
// so HyperFrames can seek to any frame. Scenes call these helpers; see videos/*/scenes.js.
const C = { bg: '#EEF2F6', ink: '#17212E', mut: '#4A5A6E', cool: '#0B63B5', warm: '#B84A00',
  P: '#6D3FB0', Q: '#00776B', plate: '#DDE4EB', top: '#B9C6D4', side: '#93A4B7', acc: '#A8246B', F4: '#7A5B1E', line: '#C3CEDA' };
const NS = 'http://www.w3.org/2000/svg', items = [], D2R = Math.PI / 180;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (u) => u * u * u * (u * (6 * u - 15) + 10);
const ramp = (t, a, d = .6) => ease(clamp((t - a) / d));
const mix = (a, b, u) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * u) : a + (b - a) * u;
const val = (v, t) => typeof v === 'function' ? v(t) : v;
const pol = (o, r, deg) => [o[0] + r * Math.cos(deg * D2R), o[1] - r * Math.sin(deg * D2R)];
// S('p7') = when line p7 starts; S('p7', .5) = halfway through it; E('p7') = when it ends
const LINES = {}; PART.lines.forEach((l) => { LINES[l.key] = l; });
const need = (k) => { if (!LINES[k]) throw new Error('No script line ' + k); return LINES[k]; };
const S = (k, f = 0) => need(k).start + f * need(k).dur, E = (k) => need(k).end;
const vis = (o, t) => ramp(t, o.on ?? -9, o.fi ?? .4) * (o.off === undefined ? 1 : 1 - ramp(t, o.off, o.fo ?? .4));
const svg = document.getElementById('stage'), dom = document.getElementById('words');
const el = (tag, at = {}, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent.append(e); return e; };
const set = (e, at) => { for (const k in at) e.setAttribute(k, at[k]); };
const back = el('g'); // fills sit behind arrows
const f1 = (n) => n.toFixed(2);
const show = (e, a) => { e.style.opacity = a.toFixed(3); e.style.visibility = a < .002 ? 'hidden' : 'visible'; };

// Force arrow. a, b: points or functions of t. grow: seconds to draw it.
function arrow(o) {
  const g = el('g'), w = o.w ?? 13, c = o.c ?? C.ink;
  const s = el('path', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'butt', fill: 'none' }, g), h = el('path', { fill: c }, g);
  if (o.dash) s.setAttribute('stroke-dasharray', o.dash);
  const lab = o.label && label({ ...o.label, c: o.label.c ?? c, on: o.label.on ?? (o.on ?? 0) + (o.grow ?? .8) * .7, off: o.off, p: (t) => {
    const a = val(o.a, t), b = val(o.b, t), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
    const k = o.label.at ?? .5, d = val(o.label.d ?? (w > 18 ? 62 : 48), t); return [a[0] + (b[0] - a[0]) * k + n[0] * d, a[1] + (b[1] - a[1]) * k + n[1] * d]; } });
  items.push((t) => {
    const a = val(o.a, t), b0 = val(o.b, t), u = ramp(t, o.on ?? -9, o.grow ?? .8), b = mix(a, b0, u);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); show(g, L < 2 ? 0 : vis({ ...o, fi: .12 }, t) * val(o.alpha ?? 1, t)); if (L < 2) return;
    const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], hl = Math.min(w * 3.1, L), hw = hl * .46, m = [b[0] - d[0] * hl, b[1] - d[1] * hl];
    set(s, { d: `M${f1(a[0])} ${f1(a[1])}L${f1(m[0] + d[0])} ${f1(m[1] + d[1])}` });
    set(h, { d: `M${f1(b[0])} ${f1(b[1])}L${f1(m[0] - d[1] * hw)} ${f1(m[1] + d[0] * hw)}L${f1(m[0] + d[1] * hw)} ${f1(m[1] - d[0] * hw)}Z` });
  });
  return lab;
}
// Straight line, drawn on
function seg(o) {
  const e = el('path', { stroke: o.c ?? C.mut, 'stroke-width': o.w ?? 4, fill: 'none', 'stroke-linecap': 'round' });
  if (o.dash) e.setAttribute('stroke-dasharray', o.dash === true ? '14 14' : o.dash);
  items.push((t) => { const a = val(o.a, t), b = mix(a, val(o.b, t), ramp(t, o.on ?? -9, o.grow ?? .7)); show(e, vis({ ...o, fi: .1 }, t)); set(e, { d: `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}` }); });
}
// Filled polygon
function poly(o) {
  const e = el('path', { fill: o.fill ?? C.cool, stroke: o.stroke ?? 'none', 'stroke-width': o.w ?? 0, 'stroke-linejoin': 'round' }, back);
  items.push((t) => { show(e, vis(o, t) * (o.alpha ?? 1)); set(e, { d: 'M' + val(o.pts, t).map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L') + 'Z' }); });
}
// Angle arc from a1 to a2 degrees (counter-clockwise from the right)
function arc(o) {
  const g = el('g'), c = o.c ?? C.ink, fill = el('path', { fill: c, opacity: .14 }, g), e = el('path', { stroke: c, 'stroke-width': o.w ?? 5, fill: 'none' }, g);
  if (o.label) label({ c, size: 46, ...o.label, on: (o.on ?? 0) + .3, off: o.off, p: (t) => pol(val(o.o, t), o.r + (o.label.d ?? 48), (val(o.a1, t) + val(o.a2, t)) / 2 + (o.label.turn ?? 0)) });
  items.push((t) => {
    const p = val(o.o, t), a1 = val(o.a1, t), a2 = mix(a1, val(o.a2, t), ramp(t, o.on ?? -9, .7)), s = pol(p, o.r, a1), q = pol(p, o.r, a2);
    const d = `M${f1(s[0])} ${f1(s[1])}A${o.r} ${o.r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${f1(q[0])} ${f1(q[1])}`;
    show(g, vis({ ...o, fi: .1 }, t)); set(e, { d }); set(fill, { d: d + `L${f1(p[0])} ${f1(p[1])}Z` });
  });
}
const circ = (o) => { const e = el('circle', { fill: o.fill ?? C.ink, stroke: o.stroke ?? 'none', 'stroke-width': o.w ?? 0 }); items.push((t) => { const p = val(o.p, t); show(e, vis(o, t)); set(e, { cx: f1(p[0]), cy: f1(p[1]), r: f1(Math.max(0, val(o.r, t))) }); }); };

// Words. kind: 'math' (KaTeX), 'note' (handwriting, wiped on) or 'text'. p is the centre unless align is 'left'.
function label(o) {
  const e = document.createElement('div'), k = o.tex !== undefined ? 'math' : o.note !== undefined ? 'note' : 'text';
  e.className = 'w ' + k + (o.cls ? ' ' + o.cls : ''); e.style.color = o.c ?? C.ink; e.style.fontSize = (o.size ?? (k === 'note' ? 60 : k === 'math' ? 54 : 44)) + 'px';
  if (o.width) { e.style.width = o.width + 'px'; e.style.whiteSpace = 'normal'; } if (o.center) { e.style.textAlign = 'center'; e.style.textWrap = 'balance'; }
  if (k === 'math') { if (typeof o.tex === 'string') katex.render(o.tex, e, { throwOnError: true, displayMode: !!o.display, strict: false, trust: true }); }
  else e.textContent = k === 'note' ? o.note : typeof o.text === 'string' ? o.text : '';
  dom.append(e); let last = null;
  items.push((t) => {
    const p = val(o.p, t), a = vis({ fi: k === 'note' ? .05 : .4, ...o }, t);
    if (typeof o.text === 'function' && a > 0) { const s = o.text(t); if (s !== last) e.textContent = last = s; }
    show(e, a * val(o.alpha ?? 1, t));
    const rise = k === 'note' ? 0 : 14 * (1 - ramp(t, o.on ?? -9, .5));
    e.style.transform = `translate(${f1(p[0])}px,${f1(p[1] + rise)}px) translate(${o.align === 'left' ? '0' : '-50%'},-50%)` + (o.rot ? ` rotate(${o.rot}deg)` : '');
    if (k === 'note' || o.wipe) e.style.clipPath = `inset(-20% ${f1(100 - 104 * clamp((t - (o.on ?? -9)) / (o.write ?? Math.max(.5, (o.note ?? '').length * .05))))}% -20% -4%)`;
  });
  return e;
}
// Highlight box behind a point (final answers)
function box(o) {
  const e = el('rect', { rx: 14, fill: o.fill ?? '#FFFFFF', stroke: o.c ?? C.ink, 'stroke-width': o.w ?? 5 });
  items.push((t) => { const [x, y, w, h] = o.r, u = ramp(t, o.on, .5); show(e, vis(o, t)); set(e, { x: x - w / 2 * (.9 + .1 * u), y: y - h / 2 * (.9 + .1 * u), width: w * (.9 + .1 * u), height: h * (.9 + .1 * u) }); });
}
// Static artwork with fade in and out
function art(o, build) { const g = el('g'); build(g); items.push((t) => { show(g, vis(o, t) * val(o.alpha ?? 1, t)); if (o.move) { const [x, y, r = 0] = o.move(t); g.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})`); } }); return g; }

// Steel eye bolt on a plate; its ring is centred on p
const eyebolt = (g, p, k = 1) => {
  const [x, y] = p, X = (v) => x + v * k, Y = (v) => y + v * k, ln = (d, c, w) => el('path', { d, stroke: c, 'stroke-width': w * k, fill: 'none', 'stroke-linecap': 'round' }, g);
  el('path', { d: `M${X(-190)} ${Y(-130)}L${X(-160)} ${Y(-152)}V${Y(108)}L${X(-190)} ${Y(130)}Z`, fill: C.side }, g);
  el('path', { d: `M${X(-240)} ${Y(-130)}L${X(-210)} ${Y(-152)}H${X(-160)}L${X(-190)} ${Y(-130)}Z`, fill: C.top }, g);
  el('path', { d: `M${X(-240)} ${Y(-130)}H${X(-190)}V${Y(130)}H${X(-240)}Z`, fill: C.plate, stroke: C.ink, 'stroke-width': 3 * k }, g);
  ln(`M${X(-176)} ${Y(0)}H${X(-48)}`, C.ink, 32); ln(`M${X(-176)} ${Y(0)}H${X(-48)}`, '#8295AA', 25); ln(`M${X(-172)} ${Y(-6)}H${X(-52)}`, '#C5D0DC', 6);
  for (const [c, w] of [[C.ink, 34], ['#8295AA', 27]]) el('circle', { cx: x, cy: y, r: 46 * k, fill: 'none', stroke: c, 'stroke-width': w * k }, g);
  ln(`M${X(-38)} ${Y(-34)}A${51 * k} ${51 * k} 0 0 1 ${X(30)} ${Y(-41)}`, '#D3DCE6', 6);
};
// Rope from a to b
function rope(o) {
  const g = el('g'), ps = [[C.ink, 25], ['#B8935A', 19]].map(([c, w]) => el('path', { stroke: c, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }, g));
  const tw = el('path', { stroke: '#7C5E33', 'stroke-width': 4, fill: 'none' }, g);
  items.push((t) => {
    const a = val(o.a, t), b = val(o.b, t), L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; show(g, vis(o, t));
    ps.forEach((p) => set(p, { d: `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}` })); let s = '';
    for (let q = 10; q < L - 8; q += 17) { const x = a[0] + d[0] * q, y = a[1] + d[1] * q; s += `M${f1(x - d[0] * 6 - d[1] * 8)} ${f1(y - d[1] * 6 + d[0] * 8)}L${f1(x + d[0] * 6 + d[1] * 8)} ${f1(y + d[1] * 6 - d[0] * 8)}`; }
    set(tw, { d: s });
  });
}
// Parallelogram or triangle set from two forces: o origin, k px per newton
const forces = (o, k, P, aP, Q, aQ) => { const p = pol(o, P * k, aP), q = pol(o, Q * k, aQ), r = [p[0] + q[0] - o[0], p[1] + q[1] - o[1]]; return { o, p, q, r, R: Math.hypot(r[0] - o[0], r[1] - o[1]) / k, aR: Math.atan2(o[1] - r[1], r[0] - o[0]) / D2R }; };

// 3D shot behind the drawing (rendered by scenes3d.py); fades with on and off
function shot(o) { const e = document.getElementById('shot'); if (!e) throw new Error('Render the 3D shot of ' + PART.id + ' first'); items.push((t) => show(e, vis(o, t))); }
// Pointer: a ring that opens around the thing the voice is talking about
function tap(p, on, c = C.acc) {
  const e = el('circle', { fill: 'none', stroke: c });
  items.push((t) => { const u = (t - on) / 1.1, q = val(p, t); show(e, u > 0 && u < 1 ? Math.min(1, u * 6) * (1 - u) ** .6 : 0); set(e, { cx: f1(q[0]), cy: f1(q[1]), r: f1(18 + 62 * ease(clamp(u))), 'stroke-width': f1(12 * (1 - clamp(u)) + 3) }); });
}
// Burned-in captions for shorts: short phrases that never run past a full stop, timed by length
function captions(p, o = {}) {
  const c = [];
  const cut = (s) => { // split long text at a comma, else before a joining word near the middle
    if (s.length <= 44) return [s]; const w = s.split(' '), n = w.length; let best = 0, cost = 1e9;
    for (let i = 2; i <= n - 2; i++) { const k = Math.abs(i - n / 2) + (/[,;:]$/.test(w[i - 1]) ? 0 : /^(and|or|but|so|with|to|in|on|at|of|for|from|is|are|then|than|that|because|when|without|above|between|across|minus|plus|you|we|they)$/i.test(w[i]) ? 2 : 6) + (/^(the|a|an|of|to|in|at|is|and|not|one|two|by)$/i.test(w[i - 1]) ? 4 : 0) + (/^hundred$/.test(w[i - 1]) && w[i] === 'and' ? 9 : 0); if (k < cost) { cost = k; best = i; } }
    return [...cut(w.slice(0, best).join(' ')), ...cut(w.slice(best).join(' '))]; };
  PART.lines.forEach((l) => { let t = l.start; for (const s of l.text.split(/(?<=[.?!])\s+/).flatMap(cut)) { c.push([t, s]); t += l.dur * (s.length + 1) / (l.text.length + 1); } });
  label({ text: (t) => { let s = c[0][1]; for (const [a, x] of c) if (t >= a - .05) s = x; return s; }, p, size: 60, cls: 'b', width: 790, center: true, on: 0, ...o });
}
function start() {
  const draw = (t) => items.forEach((f) => f(t)), s = { t: 0 }; draw(0);
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(s, { t: 0 }, { t: PART.dur, duration: PART.dur, ease: 'none', onUpdate: () => draw(s.t) }, 0);
  window.__timelines = window.__timelines || {}; window.__timelines.main = tl; window.__draw = draw;
}
