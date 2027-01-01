const tN = (v, d = 0) => v.toFixed(d) + ' N';
const head = (on = 0) => label({ text: PART.title, p: [96, 92], align: 'left', size: 56, cls: 'b', on, off: PART.dur - .5 });
const RX = 1430; // centre of the working column
const M = (tex, y, on, o = {}) => label({ tex, p: [o.x ?? RX, y], on, size: 60, ...o });
const par = (F, on1, on2, off) => { seg({ a: F.p, b: F.r, on: on1, off, dash: true, c: C.Q }); seg({ a: F.q, b: F.r, on: on2, off, dash: true, c: C.P }); };

const SCENES = {
hook() {
  // The 3D shot draws the hook, ropes and arrows; same origin and scale as HOOK in scenes3d.py
  const o = [560, 760], k = 14, card = S('h8') - .3; shot({ on: -9, off: card });
  const aQ = (t) => { const u = clamp((t - S('h7', .25)) / (LINES.h7.dur * .75)); return 90 - 50 * Math.sin(u * Math.PI * 2) * Math.sin(u * Math.PI); };
  const off = card, r = (t) => { const q = pol(o, 30 * k, aQ(t)); return [q[0] + 40 * k, q[1]]; };
  label({ text: 'How hard is the hook pulled?', p: [760, 92], align: 'left', size: 56, cls: 'b', on: S('h2', .05), off: S('h7') });
  label({ tex: '40\\text{ N}', c: C.P, size: 66, p: [o[0] + 20 * k, o[1] + 78], on: S('h2', .4), off });
  label({ tex: '30\\text{ N}', c: C.Q, size: 66, p: (t) => { const q = pol(o, 19 * k, aQ(t)), a = aQ(t) * D2R; return [q[0] - 115 * Math.sin(a), q[1] - 115 * Math.cos(a)]; }, on: S('h3', .4), off });
  label({ note: 'how hard?  which way?', p: [1500, 330], size: 66, on: S('h4', .1), off: S('h5') });
  M('40+30=70\\text{ N}\\,?', 330, S('h5', .1), { x: 1500, off: S('h6'), size: 78 });
  seg({ a: [1230, 385], b: [1770, 275], c: C.acc, w: 12, on: S('h5', .8), off: S('h6'), grow: .3 });
  label({ tex: 'R', size: 78, on: S('h6', .4), off, p: (t) => { const q = r(t), d = [q[0] - o[0], q[1] - o[1]], n = Math.hypot(...d); return [o[0] + d[0] * .5 + 82 * d[1] / n, o[1] + d[1] * .5 - 82 * d[0] / n]; } });
  label({ text: (t) => 'R = ' + tN(Math.sqrt(2500 + 2400 * Math.cos(aQ(t) * D2R))), p: [1560, 280], size: 84, cls: 'num', on: S('h6', .3), off });
  label({ text: 'any two forces, any angle', p: [1560, 370], size: 44, c: C.mut, on: S('h7', .4), off });
  label({ text: 'STATICS  2.1', p: [160, 250], align: 'left', size: 44, cls: 'b', c: C.mut, on: S('h8') + .1 });
  label({ text: 'Resultant of Two Forces', p: [160, 345], align: 'left', size: 108, cls: 'b', on: S('h8', .2) });
  [['1', 'The force on a particle', 'h9', .08], ['2', 'The parallelogram law', 'h9', .38], ['3', 'What is a vector?', 'h9', .7], ['4', 'Adding vectors', 'h10', .15], ['5', 'One problem, two solutions', 'h10', .6]].forEach(([n, s, l, f], i) => {
    circ({ p: [190, 510 + i * 92], r: 30, fill: C.ink, on: S(l, f) }); label({ text: n, p: [190, 510 + i * 92], size: 36, cls: 'b', c: '#fff', on: S(l, f) });
    label({ text: s, p: [250, 510 + i * 92], align: 'left', size: 50, on: S(l, f) }); });
  const o2 = [1330, 790], F = forces(o2, 5.5, 60, 8, 45, 62); arrow({ a: o2, b: F.p, c: C.P, on: S('h9', .3) }); arrow({ a: o2, b: F.q, c: C.Q, on: S('h9', .35) }); par(F, S('h9', .5), S('h9', .55)); arrow({ a: o2, b: F.r, on: S('h9', .7), w: 16 });
  seg({ a: [160, 425], b: [1290, 425], c: C.acc, w: 9, on: S('h8', .55), grow: 1 }); tap([190, 510], S('h9'));
},
force() {
  head(); const o = [540, 600], y = [360, 520, 680], A = S('f9') - .2, B = S('g2') - .1, D = S('g6') - .2, k2 = S('f13') - .2;
  const ang = (t) => 35 * ramp(t, S('g4', .42), 1), len = (t) => 300 + 130 * (ramp(t, S('g2', .3), .7) - ramp(t, S('g2', .65), .7)), sg = (t) => 1 - 2 * (ramp(t, S('g5', .3), .8) - ramp(t, S('g5', .62), .8));
  for (const [on, off] of [[0, A], [B, D]]) art({ on, off }, (g) => { const [x, y0] = o; el('path', { d: `M${x - 110} ${y0 - 90}l40 -30h220l-40 30z`, fill: C.top }, g); el('path', { d: `M${x + 110} ${y0 - 90}l40 -30v180l-40 30z`, fill: C.side }, g); el('rect', { x: x - 110, y: y0 - 90, width: 220, height: 180, fill: C.plate, stroke: C.ink, 'stroke-width': 4 }, g); });
  arrow({ a: o, b: pol(o, 300, 0), c: C.P, w: 18, on: S('f2', .2), off: A }); label({ note: 'a push or a pull', p: [560, 330], on: S('f2', .15), off: S('f3') });
  circ({ p: o, r: (t) => 15 + 9 * Math.abs(Math.sin((t - S('g1')) * 3)), fill: C.acc, on: S('g1', .1), off: A });
  // line of action, then the arrow on it
  seg({ a: (t) => pol(o, -360, ang(t)), b: (t) => pol(o, 540, ang(t)), dash: true, on: S('g4', .05), off: D, grow: 1 }); seg({ a: o, b: [1000, 600], c: C.line, w: 5, on: S('g4', .42), off: D });
  arc({ o, r: 210, a1: 0, a2: ang, on: S('g4', .5), off: D, label: { tex: '\\theta', turn: -2 } }); label({ text: 'horizontal', p: [890, 645], size: 38, c: C.mut, on: S('g4', .82), off: D }); label({ note: 'line of action', p: [830, 225], on: S('g4', .6), off: D });
  arrow({ a: o, b: (t) => pol(o, len(t) * sg(t), ang(t)), c: C.P, w: 18, on: B, grow: .3, off: D }); circ({ p: o, r: 15, fill: C.acc, on: B, off: D });
  label({ text: (t) => tN(len(t) / 7.5), p: (t) => [o[0] + len(t) * .72 - 10, o[1] - 66], cls: 'num', c: C.P, size: 50, on: S('g2', .2), off: S('g3', .4) });
  label({ note: 'sense', c: C.acc, p: (t) => { const q = pol(o, 330 * sg(t), ang(t)); return [q[0] + 90, q[1] + 60]; }, on: S('g5', .12), off: D });
  [['Point of application', 'where it acts', 'g1'], ['Magnitude', 'how strong', 'g2'], ['Direction', 'line of action, and sense', 'g3']].forEach(([a, b, l], i) => { for (const [on, off] of [[S('f3', .3), A], [B, D]]) {
    circ({ p: [1160, y[i]], r: 34, on, off }); label({ text: String(i + 1), p: [1160, y[i]], c: '#fff', cls: 'b', size: 40, on, off }); if (S(l) > off) continue;
    label({ text: a, p: [1225, y[i] - 16], align: 'left', cls: 'b', size: 52, on: Math.max(on, S(l, .1)), off }); label({ text: b, p: [1225, y[i] + 40], align: 'left', size: 36, c: C.mut, on: Math.max(on, S(l, .5)), off }); } });
  art({ on: S('f5'), off: S('g3') }, (g) => { el('path', { d: 'M860 800c-34-26-84-6-80 46c4 48 44 74 80 58c36 16 76-10 80-58c4-52-46-72-80-46z', fill: '#C8452F', stroke: C.ink, 'stroke-width': 4 }, g); el('path', { d: 'M860 802c0-20 6-34 18-44', stroke: C.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, g); el('path', { d: 'M800 838c4-12 12-18 22-20', stroke: '#F0A79A', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g); });
  arrow({ a: [860, 850], b: [860, 1000], on: S('f5', .3), off: S('g3'), w: 9 }); label({ tex: '\\approx 1\\text{ N}', p: [985, 960], on: S('f5', .4), off: S('g3') });
  // door, a 3D shot
  const d1 = S('f9') + .1, d2 = B; shot({ on: d1, off: d2 });
  label({ note: 'opens easily', p: [1480, 885], size: 84, on: S('f9', .25), off: S('f9', .52) }); label({ note: 'barely moves', p: [1480, 885], size: 84, on: S('f9', .75), off: d2 });
  label({ text: 'far from the hinge', p: [1480, 975], size: 46, c: C.mut, on: S('f9', .3), off: S('f9', .52) }); label({ text: 'near the hinge', p: [1480, 975], size: 46, c: C.mut, on: S('f9', .7), off: d2 });
  // drawn to scale
  const x0 = 480, x1 = 1440, Y = 560; arrow({ a: [x0, Y], b: [x1, Y], c: C.P, w: 26, on: S('g6', .1), off: k2, grow: 1 });
  label({ text: 'length = magnitude', p: [900, Y - 100], size: 50, on: S('g6', .35), off: S('f11') }); label({ text: 'arrow head = sense', p: [1440, Y - 100], size: 50, on: S('g6', .55), off: S('f11') });
  for (let i = 0; i <= 4; i++) seg({ a: [x0 + 240 * i, Y + 40], b: [x0 + 240 * i, Y + 90], c: C.ink, w: 5, on: S('f11', .15) + i * .12, off: k2 });
  for (let i = 0; i < 4; i++) label({ text: '1 cm', p: [x0 + 120 + 240 * i, Y + 90], size: 40, on: S('f11', .3) + i * .15, off: k2 });
  M('10\\text{ N}=1\\text{ cm}', 330, S('f11', .1), { x: 960, off: k2 }); M('40\\text{ N}=4\\text{ cm}', 800, S('f11', .6), { x: 960, off: k2 });
  const q = [760, 700]; art({ on: S('f13'), off: S('f13', .62) }, (g) => eyebolt(g, q)); arrow({ a: q, b: pol(q, 420, 10), c: C.P, w: 17, on: S('f13', .1) }); arrow({ a: q, b: pol(q, 330, 70), c: C.Q, w: 17, on: S('f13', .2) }); circ({ p: q, r: 18, on: S('f13', .6) }); label({ note: 'particle', p: [760, 790], on: S('f13', .66) }); label({ text: 'we ignore its size', p: [760, 870], size: 40, c: C.mut, on: S('f13', .85) });
  tap(o, S('f1', .5)); tap(o, S('f2', .55)); tap([840, 600], S('f2', .8)); tap([1160, 680], S('g3', .1)); tap([1160, 680], S('g3', .7));
},
para() {
  head(); const A = S('p7') - .2, a1 = [400, 700], a2 = [1220, 700], G0 = forces(a1, 10, 40, 10, 30, 65), G1 = forces(a2, 10, 40, 10, 30, 65);
  circ({ p: a1, r: 15, on: 0, off: A }); arrow({ a: a1, b: G0.p, c: C.P, w: 17, on: S('q1', .1), off: A }); arrow({ a: a1, b: G0.q, c: C.Q, w: 17, on: S('q1', .2), off: A }); label({ text: '=', p: [1000, 600], size: 120, cls: 'b', on: S('q1', .5), off: A });
  circ({ p: a2, r: 15, on: S('q1', .5), off: A }); arrow({ a: a2, b: G1.r, w: 21, on: S('q1', .6), off: A, label: { tex: '?', size: 84, d: 70 } }); label({ note: 'same effect', p: [1000, 860], size: 80, on: S('q1', .78), off: A });
  const o = [380, 830], F = forces(o, 12.5, 40, 10, 30, 65), B = S('p15') - .2, dim = (t) => 1 - .78 * (ramp(t, S('p13', .1)) - ramp(t, S('p14'), .5));
  poly({ pts: [F.o, F.p, F.r, F.q], fill: C.top, alpha: .35, on: S('p10', .3), off: B });
  arrow({ a: o, b: F.p, c: C.P, on: S('p7', .1), off: B, w: 17, alpha: dim, label: { tex: 'P', d: -50, size: 66 } }); arrow({ a: o, b: F.q, c: C.Q, on: S('p7', .3), off: B, w: 17, alpha: dim, label: { tex: 'Q', size: 66 } });
  par(F, S('p8', .2), S('p9', .2), B); circ({ p: F.r, r: 12, on: S('p10'), off: S('p11', .4) }); circ({ p: o, r: 13, on: S('p7'), off: B });
  arrow({ a: o, b: F.r, on: S('p11', .1), off: B, w: 21, grow: 1.1, label: { tex: 'R', on: S('p12', .4), size: 72, d: 64 } });
  label({ note: 'the resultant', p: [1450, 400], on: S('p12', .2), off: B, size: 76 }); label({ text: 'one force, same effect', p: [1450, 500], on: S('p13', .2), off: B, size: 46, c: C.mut }); M('\\vec R=\\vec P+\\vec Q', 640, S('p14', .1), { x: 1450, off: B, size: 84 }); label({ text: 'known from experiments', p: [1450, 750], on: S('p14', .6), off: B, size: 42, c: C.mut });
  const D = S('p18') - .2, o2 = [340, 830], G = forces(o2, 14, 40, 0, 30, 90);
  poly({ pts: [G.o, G.p, G.r, G.q], fill: C.top, alpha: .35, on: S('p15', .7), off: D }); arrow({ a: o2, b: G.p, c: C.P, on: S('p15', .3), off: D, w: 17, label: { tex: '40\\text{ N}', d: -54 } }); arrow({ a: o2, b: G.q, c: C.Q, on: S('p15', .5), off: D, w: 17, label: { tex: '30\\text{ N}', d: 88 } }); par(G, S('p15', .65), S('p15', .72), D);
  arrow({ a: o2, b: G.r, on: S('p16', .1), off: D, w: 21, label: { tex: 'R', size: 70 } }); M('R^2=40^2+30^2', 400, S('p16', .35), { off: D }); M('R^2=2500', 510, S('p16', .75), { off: D }); box({ r: [RX, 650, 420, 120], on: S('p17', .3), off: D }); M('R=50\\text{ N}', 650, S('p17', .35), { off: D, size: 72 });
  const o3 = [640, 850], th = (t) => 90 - 65 * ramp(t, S('p19'), 1.6) + 125 * ramp(t, S('p20'), 2) - 90 * ramp(t, S('p21', .1), 2.2), q = (t) => pol(o3, 330, th(t)), r = (t) => { const p = q(t); return [p[0] + 440, p[1]]; }, p3 = [o3[0] + 440, o3[1]], n = S('p18');
  poly({ pts: (t) => [o3, p3, r(t), q(t)], fill: C.top, alpha: .35, on: n }); seg({ a: p3, b: r, dash: true, c: C.Q, on: n, grow: .1 }); seg({ a: q, b: r, dash: true, c: C.P, on: n, grow: .1 });
  arrow({ a: o3, b: p3, c: C.P, w: 17, on: n, grow: .3, label: { tex: '40\\text{ N}', d: -54 } }); arrow({ a: o3, b: q, c: C.Q, w: 17, on: n, grow: .3, label: { tex: '30\\text{ N}', d: 88, at: .7 } }); arc({ o: o3, r: 95, a1: 0, a2: th, c: C.mut, on: n }); arrow({ a: o3, b: r, w: 21, on: n, grow: .4 });
  label({ text: (t) => 'angle  ' + th(t).toFixed(0) + '°', p: [1560, 330], cls: 'num', size: 56, c: C.mut, on: n }); label({ text: (t) => 'R = ' + tN(Math.sqrt(2500 + 2400 * Math.cos(th(t) * D2R)), 1), p: [1560, 430], cls: 'num', size: 84, on: n });
  label({ note: 'helping each other', p: [1560, 570], on: S('p19', .55), off: S('p20') }); label({ note: 'fighting each other', p: [1560, 570], on: S('p20', .55), off: S('p21') }); label({ note: 'different angle, different answer', p: [1000, 230], on: S('p21', .3) });
  tap(F.p, S('p7', .75)); tap(F.q, S('p7', .9)); tap(F.p, S('p8', .1)); tap(F.q, S('p9', .05)); tap(o3, S('p18', .4)); tap(o3, S('p18', .75)); tap(o, S('p13', .4)); tap(F.r, S('p13', .7));
},
vec() {
  head(); const o = [340, 830], G = forces(o, 14, 40, 0, 30, 90), A = S('v3') - .2, B = S('v4') - .2, D = S('v6') - .2, E1 = S('v7') - .2, F1 = S('v8') - .2;
  arrow({ a: o, b: G.p, c: C.P, w: 17, on: 0, off: A, label: { tex: '40\\text{ N}', d: -54 } }); arrow({ a: G.p, b: G.r, c: C.Q, w: 17, on: .3, off: A, label: { tex: '30\\text{ N}', d: -96 } }); arrow({ a: o, b: G.r, w: 21, on: S('v1', .4), off: A, label: { tex: '50\\text{ N}', size: 70, d: 92 } });
  M('40+30=70\\text{ N}', 420, S('v1', .65), { off: A, size: 76 }); seg({ a: [RX - 270, 470], b: [RX + 270, 370], c: C.acc, w: 12, on: S('v1', .85), off: A, grow: .3 }); label({ note: 'not normal numbers', p: [1500, 620], size: 76, on: S('v2', .3), off: A });
  arrow({ a: [330, 760], b: [800, 420], c: C.P, w: 24, on: S('v3', .05), off: B }); label({ note: 'a vector', p: [560, 860], size: 96, c: C.P, on: S('v3', .2), off: B });
  [['a magnitude', .42], ['a direction', .55], ['adds by the parallelogram law', .75]].forEach(([x, f], i) => { circ({ p: [990, 400 + i * 130], r: 13, fill: C.P, on: S('v3', f), off: B }); label({ text: x, p: [1030, 400 + i * 130], align: 'left', size: 56, on: S('v3', f), off: B }); });
  label({ text: 'Vectors', p: [300, 270], align: 'left', size: 66, cls: 'b', c: C.P, on: S('v4'), off: D }); label({ text: 'Scalars', p: [1120, 270], align: 'left', size: 66, cls: 'b', on: S('v5', .1), off: D }); seg({ a: [960, 230], b: [960, 820], c: C.line, on: S('v4'), off: D });
  [['force', S('v4')], ['velocity', S('v4', .1)], ['displacement', S('v4', .5)], ['acceleration', S('v4', .8)]].forEach(([x, on], i) => { const y = 400 + i * 115; arrow({ a: [300, y + 22], b: [390, y - 22], c: C.P, w: 11, on, off: D }); label({ text: x, p: [440, y], align: 'left', size: 54, on, off: D }); });
  [['mass', '5\\text{ kg}', 0], ['time', '3\\text{ s}', .1], ['temperature', '20\\,^\\circ\\text{C}', .17]].forEach(([x, v, f], i) => { const y = 400 + i * 115, on = S('v5', f); label({ text: x, p: [1120, y], align: 'left', size: 54, on, off: D }); label({ tex: v, p: [1560, y], align: 'left', size: 50, c: C.mut, on, off: D }); });
  label({ text: 'a size, no direction', p: [1120, 745], align: 'left', size: 42, c: C.mut, on: S('v5', .4), off: D }); M('2\\text{ kg}+3\\text{ kg}=5\\text{ kg}', 900, S('v5', .78), { x: 1380, off: D });
  label({ tex: '\\vec P', p: [620, 480], size: 220, c: C.P, on: S('v6', .1), off: E1 }); label({ note: 'the vector', p: [620, 720], size: 76, on: S('v6', .35), off: E1 }); label({ tex: 'P', p: [1300, 495], size: 220, c: C.P, on: S('v6', .55), off: E1 }); label({ note: 'only the magnitude', p: [1300, 720], size: 76, on: S('v6', .78), off: E1 }); tap([640, 395], S('v6', .3));
  const e1 = [330, 780], e2 = [860, 620]; arrow({ a: e1, b: pol(e1, 420, 40), c: C.P, w: 19, on: S('v7', .05), off: F1, label: { tex: '\\vec P', size: 66, d: 66 } }); arrow({ a: e2, b: pol(e2, 420, 40), c: C.Q, w: 19, on: S('v7', .15), off: F1, label: { tex: '\\vec Q', size: 66, d: 66 } }); M('\\vec P=\\vec Q', 480, S('v7', .4), { x: 1540, off: F1, size: 96 }); label({ note: 'different start, still equal', p: [1000, 900], size: 70, on: S('v7', .65), off: F1 });
  const n = [620, 560]; circ({ p: n, r: 14, on: S('v8') }); arrow({ a: n, b: pol(n, 340, 30), c: C.P, w: 19, on: S('v8', .05), label: { tex: '\\vec P', size: 66, d: 66 } }); arrow({ a: n, b: pol(n, 340, 210), c: C.acc, w: 19, on: S('v8', .3), label: { tex: '-\\vec P', size: 66, d: 76 } }); M('\\vec P+(-\\vec P)=0', 520, S('v8', .75), { size: 84 }); label({ note: 'opposite way', p: [RX, 670], size: 70, on: S('v8', .5) });
},
tri() {
  head(); const o = [330, 840], F = forces(o, 13, 40, 10, 30, 65), sh = [F.p[0] - o[0], F.p[1] - o[1]], mv = (t) => ramp(t, S('t3', .1), 1.6), A = S('t6') - .2;
  const qa = (t) => [o[0] + sh[0] * mv(t), o[1] + sh[1] * mv(t)], qb = (t) => [F.q[0] + sh[0] * mv(t), F.q[1] + sh[1] * mv(t)];
  par(F, 0, 0, S('t3', .3)); arrow({ a: o, b: F.p, c: C.P, w: 17, on: 0, off: A, label: { tex: 'P', d: -52, size: 66 } });
  seg({ a: F.p, b: F.r, c: C.Q, w: 24, on: S('t2', .15), off: S('t3', .3) }); label({ text: 'same length, same direction', p: [1450, 430], size: 48, on: S('t2', .4), off: S('t3', .5) });
  arrow({ a: qa, b: qb, c: C.Q, w: 17, on: 0, off: A, label: { tex: 'Q', size: 66, d: (t) => 52 - 104 * mv(t) } });
  arrow({ a: o, b: F.r, w: 21, on: .4, off: S('t3', .1) }); arrow({ a: o, b: F.r, w: 21, on: S('t4', .15), off: A, grow: 1.4, label: { tex: 'R', size: 72 } });
  circ({ p: o, r: 17, fill: C.acc, on: S('t4', .15), off: A }); label({ note: 'tail', p: [o[0], o[1] + 70], on: S('t4', .25), off: A, c: C.acc }); circ({ p: F.r, r: 17, fill: C.acc, on: S('t4', .7), off: A }); label({ note: 'tip', p: [F.r[0] + 85, F.r[1] - 25], on: S('t4', .75), off: A, c: C.acc });
  label({ text: 'Triangle rule', p: [1450, 470], size: 78, cls: 'b', on: S('t5', .1), off: A }); label({ note: 'tip to tail', p: [1450, 590], size: 84, on: S('t5', .65), off: A });
  const B = S('w1') - .2; arrow({ a: o, b: F.p, c: C.P, w: 14, alpha: () => .22, on: S('t6'), off: B }); arrow({ a: F.p, b: F.r, c: C.Q, w: 14, alpha: () => .22, on: S('t6'), off: B });
  arrow({ a: o, b: F.q, c: C.Q, w: 17, on: S('t6', .4), off: B, label: { tex: 'Q', size: 66 } }); arrow({ a: F.q, b: F.r, c: C.P, w: 17, on: S('t6', .75), off: B, label: { tex: 'P', size: 66 } }); arrow({ a: o, b: F.r, w: 21, on: S('t7', .3), off: B, label: { tex: 'R', size: 72, d: -66 } });
  label({ note: 'same R', p: [1450, 420], size: 84, on: S('t7', .6), off: B }); M('\\vec P+\\vec Q=\\vec Q+\\vec P', 590, S('t7', .85), { off: B, size: 78 });
  // subtraction: add the negative of Q
  const W = S('t9') - .2, w0 = [420, 560], H = forces(w0, 13, 40, 10, 30, 65), turn = (t) => 65 + 180 * ramp(t, S('w2', .05), 1.3), nq = (t) => pol(H.p, 390, turn(t)), hm = pol(H.p, 390, 245);
  arrow({ a: w0, b: H.p, c: C.P, w: 17, on: S('w1', .3), off: W, label: { tex: 'P', d: 56, size: 66 } }); arrow({ a: w0, b: H.q, c: C.Q, w: 17, on: S('w1', .5), off: W, alpha: (t) => 1 - .7 * ramp(t, S('w2')), label: { tex: 'Q', size: 66 } });
  arrow({ a: H.p, b: nq, c: C.Q, w: 17, on: S('w2', .02), grow: .2, off: W, label: { tex: '-Q', size: 66, d: 76, on: S('w2', .5) } }); arrow({ a: w0, b: hm, w: 21, on: S('w2', .62), off: W, label: { tex: 'R', size: 72, d: -66 } });
  M('\\vec R=\\vec P-\\vec Q', 430, S('w1', .3), { off: W, size: 80 }); M('\\vec R=\\vec P+(-\\vec Q)', 570, S('w1', .65), { off: W, size: 80 }); label({ note: 'turn Q around', p: [RX, 720], size: 76, on: S('w2', .1), off: W });
  label({ text: 'Polygon rule', p: [1450, 470], size: 78, cls: 'b', on: S('w3', .1), off: S('t11') - .2 }); label({ note: 'any order, same R', p: [1450, 590], size: 76, on: S('w3', .55), off: S('t11') - .2 });
  const D = S('t11') - .2, v = [[360, 840]]; [[280, 0], [250, 30], [240, 60], [260, 95]].forEach(([l, a]) => v.push(pol(v[v.length - 1], l, a))); const cs = [C.P, C.Q, C.acc, C.F4];
  for (let i = 0; i < 4; i++) arrow({ a: v[i], b: v[i + 1], c: cs[i], w: 17, on: S('t9', .3 + i * .17), off: D, label: { tex: 'F_' + (i + 1), d: -56 } });
  arrow({ a: v[0], b: v[4], w: 21, on: S('t10', .1), off: D, grow: 1.3, label: { tex: 'R', size: 72 } }); label({ note: 'first tail', p: [280, 910], on: S('t10', .4), off: D, c: C.acc }); label({ note: 'last tip', p: [v[4][0] + 130, v[4][1] - 30], on: S('t10', .75), off: D, c: C.acc });
  const p = [620, 760], G = forces(p, 11, 40, 8, 30, 68); art({ on: S('t11') }, (g) => eyebolt(g, p)); arrow({ a: p, b: G.p, c: C.P, w: 17, on: S('t11', .05), label: { tex: 'P', d: -52, size: 66 } });
  arrow({ a: G.p, b: G.r, c: C.Q, w: 13, alpha: () => .4, on: S('t11', .15) }); arrow({ a: p, b: G.q, c: C.Q, w: 17, on: S('t11', .55), label: { tex: 'Q', size: 66 } }); label({ note: 'only in the drawing', p: [1500, 560], on: S('t11', .25), c: C.Q }); label({ note: 'the real force', p: [500, 330], on: S('t11', .7), c: C.Q });
  tap(F.r, S('t8', .2)); tap(F.r, S('t8', .6)); tap(o, S('t1', .25)); tap(F.r, S('t1', .55)); tap(F.p, S('t1', .85)); tap(F.p, S('t2', .7)); tap(F.r, S('t2', .85));
},
ex() {
  label({ text: PART.title, p: [96, 92], align: 'left', size: 48, cls: 'b', on: 0, off: PART.dur - .5 }); const o = [330, 850], k = 6.6, F = forces(o, k, 80, 15, 50, 55), g1 = S('x1') + .1, G = S('x7') - .1, mv = (t) => ramp(t, S('x7', .25), 1.5), sh = [F.p[0] - o[0], F.p[1] - o[1]];
  shot({ on: -9, off: g1 }); // the bolt, cables and first arrows in 3D, same origin and scale; the flat arrows take over at the strategy
  seg({ a: o, b: [960, 850], dash: true, on: S('e3', .5), off: G }); arc({ o, r: 300, a1: 0, a2: 15, c: C.P, on: S('e3', .6), off: S('x5') - .1, label: { tex: '15^\\circ', d: 62 } }); arc({ o, r: 205, a1: 0, a2: 55, c: C.Q, on: S('e4', .6), off: S('x4', .5) - .1, label: { tex: '55^\\circ', d: 60, turn: 8 } });
  arrow({ a: o, b: F.p, c: C.P, w: 17, on: g1, grow: .01, label: { tex: 'P', d: -60, size: 64, at: .95, on: S('e3', .15) } });
  arrow({ a: (t) => [o[0] + sh[0] * mv(t), o[1] + sh[1] * mv(t)], b: (t) => [F.q[0] + sh[0] * mv(t), F.q[1] + sh[1] * mv(t)], c: C.Q, w: 17, on: g1, grow: .01, label: { tex: 'Q', on: S('e4', .15), size: 64, d: (t) => 56 - 112 * mv(t), at: .7 } });
  const X = { x: 1450 }, H = (text, l, off) => label({ text, p: [1450, 250], cls: 'b', size: 52, c: C.mut, on: S(l), off });
  label({ text: 'Given', p: [1500, 120], cls: 'b', size: 50, on: S('e3'), off: g1 }); M('P=80\\text{ N at }15^\\circ', 205, S('e3', .2), { x: 1500, c: C.P, off: g1 }); M('Q=50\\text{ N at }55^\\circ', 290, S('e4', .2), { x: 1500, c: C.Q, off: g1 }); label({ text: 'Find', p: [1500, 670], cls: 'b', size: 50, on: S('e5'), off: g1 }); M('R=\\,?\\qquad \\theta_R=\\,?', 755, S('e5', .2), { x: 1500, off: g1 }); label({ note: 'pause and try it', p: [1500, 890], size: 72, c: C.acc, on: S('e6', .1), off: g1 });
  // strategy
  const a0 = S('x2') - .1; H('Strategy', 'x1', a0); [['1', 'Parallelogram law', 'draw it and measure', .6], ['2', 'Triangle rule', 'calculate it', .85]].forEach(([n, a, b, f], i) => { const y = 420 + i * 190; circ({ p: [1160, y], r: 36, on: S('x1', f), off: a0 }); label({ text: n, p: [1160, y], c: '#fff', cls: 'b', size: 42, on: S('x1', f), off: a0 }); label({ text: a, p: [1225, y - 16], align: 'left', cls: 'b', size: 54, on: S('x1', f), off: a0 }); label({ text: b, p: [1225, y + 44], align: 'left', size: 40, c: C.mut, on: S('x1', f) + .2, off: a0 }); });
  // solution 1: graphical
  H('Solution 1: by drawing', 'x2', G); M('10\\text{ N}=1\\text{ cm}', 380, S('x3', .1), { ...X, off: S('x5') }); par(F, S('x4', .1), S('x4', .3), G); arrow({ a: o, b: F.r, w: 21, on: S('x4', .6), off: G, grow: 1.1, label: { tex: 'R', size: 70, at: .5 } });
  art({ on: S('x5', .05), off: S('x5', .56), move: () => [o[0], o[1], -F.aR] }, (g) => { const L = F.R * k; el('rect', { x: -10, y: 26, width: L + 40, height: 74, fill: '#F6E3B4', stroke: C.ink, 'stroke-width': 3 }, g); for (let i = 0; i <= L / 33; i++) el('path', { d: `M${i * 33} 26v${i % 2 ? 16 : 30}`, stroke: C.ink, 'stroke-width': 3 }, g); });
  arc({ o, r: 250, a1: 0, a2: F.aR, c: C.acc, on: S('x5', .62), off: G, label: { tex: '30^\\circ', d: 66, turn: -6 } }); M('R\\approx 123\\text{ N}', 430, S('x5', .3), { ...X, off: G, size: 68 }); M('\\theta_R\\approx 30^\\circ', 550, S('x5', .82), { ...X, off: G, size: 68 }); label({ note: 'a good check, not exact', p: [1450, 720], c: C.acc, on: S('x6', .1), off: G });
  // solution 2: trigonometric
  H('Solution 2: by calculation', 'x7', S('x8') - .1); label({ note: 'tip to tail', p: [1450, 400], size: 76, on: S('x7', .3), off: S('x8') - .1 }); arrow({ a: o, b: F.r, w: 21, on: S('x7', .7), grow: 1.1, label: { tex: 'R', size: 70 } }); poly({ pts: [F.o, F.p, F.r], fill: C.top, alpha: .4, on: S('x7', .8) });
  const s2 = S('x10') - .1; H('The angle inside', 'x8', s2); arc({ o: F.p, r: 48, a1: 55, a2: 195, c: C.acc, on: S('x8', .45) }); label({ tex: 'B', c: C.acc, size: 44, p: pol(F.p, 90, 125), on: S('x8', .8), off: S('e10', .7) }); label({ tex: '140^\\circ', c: C.acc, size: 36, p: pol(F.p, 90, 125), on: S('e10', .75) });
  arrow({ a: o, b: F.q, c: C.Q, w: 13, alpha: () => .35, on: S('x9', .1), off: s2 }); arc({ o, r: 150, a1: 15, a2: 55, c: C.mut, on: S('x9', .2), off: s2, label: { tex: '40^\\circ', d: 100, turn: 8, size: 38 } });
  M('\\theta=55^\\circ-15^\\circ=40^\\circ', 410, S('x9', .35), { ...X, off: s2 }); M('B=180^\\circ-40^\\circ', 540, S('e10', .1), { ...X, off: s2 }); box({ r: [1450, 670, 380, 110], on: S('e10', .65), off: s2 }); M('B=140^\\circ', 670, S('e10', .7), { ...X, size: 68, off: s2 }); label({ note: 'not 40°!', p: [1450, 800], c: C.acc, on: S('e10', .85), off: s2 });
  const s3 = S('x11') - .1, Y = { ...X, off: s3, size: 54 }; H('Law of cosines: the magnitude', 'x10', s3); M('R^2=P^2+Q^2-2PQ\\cos B', 350, S('c4', .02), Y); M('R^2=80^2+50^2-2(80)(50)\\cos 140^\\circ', 450, S('e12', .1), { ...Y, size: 48 }); label({ note: 'negative, so R gets bigger', p: [1450, 640], size: 50, c: C.acc, on: S('e13', .15), off: S('e14') }); M('\\cos 140^\\circ=-0.766', 550, S('e13', .05), { ...Y, off: S('e14') });
  M('R^2=8900+6128=15\\,028', 550, S('e14', .05), { ...Y, size: 50 }); box({ r: [1450, 690, 560, 120], on: S('e14', .55), off: s3 }); M('R=122.6\\approx 123\\text{ N}', 690, S('e14', .6), { ...Y, size: 64 });
  const s4 = S('e18') - .1, Z = { ...X, off: s4, size: 56 }; H('Law of sines: the direction', 'x11', S('x12') - .1); M('\\dfrac{Q}{\\sin A}=\\dfrac{R}{\\sin B}', 380, S('c12', .05), Z); M('\\sin A=\\dfrac{50\\,\\sin 140^\\circ}{122.6}=0.262', 560, S('e16', .1), Z); arc({ o, r: 330, a1: 15, a2: F.aR, c: C.mut, on: S('x11', .55), label: { tex: 'A', d: 40 } }); box({ r: [1450, 730, 380, 110], on: S('e17', .2), off: s4 }); M('A=15.2^\\circ', 730, S('e17', .25), { ...Z, size: 68 });
  seg({ a: o, b: [1000, 850], dash: true, on: S('e18', .15) }); arc({ o, r: 300, a1: 0, a2: 15, c: C.P, on: S('e18', .6), label: { tex: '15^\\circ', d: 62, size: 48 } }); const s5 = S('x12') - .1; label({ note: 'A starts at P, not at the horizontal', p: [1450, 380], size: 50, c: C.acc, on: S('e18', .1), off: s5 }); M('\\theta_R=15^\\circ+15.2^\\circ=30.2^\\circ', 520, S('e19', .1), { ...X, off: s5 });
  box({ r: [1450, 700, 620, 130], on: S('e19', .55), off: s5 }); M('R=123\\text{ N at }30.2^\\circ', 700, S('e19', .6), { ...X, size: 68, off: s5 });
  // look back
  const s6 = S('e20') - .1; H('Look back and check', 'x12'); label({ text: 'By drawing', p: [1130, 400], align: 'left', size: 46, c: C.mut, on: S('x12', .3), off: s6 }); M('123\\text{ N},\\;30^\\circ', 400, S('x12', .3), { x: 1690, off: s6 }); label({ text: 'By calculation', p: [1130, 510], align: 'left', size: 46, c: C.mut, on: S('x12', .5), off: s6 }); M('122.6\\text{ N},\\;30.2^\\circ', 510, S('x12', .5), { x: 1690, off: s6 }); label({ note: 'they agree', p: [1450, 650], size: 76, on: S('x12', .7), off: s6 });
  M('15^\\circ<30.2^\\circ<55^\\circ\\;\\checkmark', 390, S('e20', .3), X); label({ text: 'closer to P, the bigger force', p: [1450, 470], size: 42, c: C.mut, on: S('e20', .6) }); M('123<80+50=130\\;\\checkmark', 610, S('e21', .15), X); box({ r: [1450, 800, 620, 130], on: S('e21', .6) }); M('R=123\\text{ N at }30.2^\\circ', 800, S('e21', .62), { ...X, size: 68 });
  [[1183, 1239, .2, C.P], [1283, 1339, .33, C.Q], [1383, 1815, .5, C.acc]].forEach(([a, b, f, c]) => seg({ a: [a, 492], b: [b, 492], c, w: 7, on: S('e12', f), off: S('e13', .1), grow: .5 })); tap(F.p, S('e12', .82)); [0, 1, 2].forEach((i) => tap([1500, 890], S('e6', .5) + i * 1.3)); tap(o, S('x9', .72)); tap(o, S('x1', .3)); tap(F.r, S('x7', .85));
},
end() {
  const A = S('z6') - .2, B = S('z8') - .2; label({ text: PART.title, p: [96, 92], align: 'left', size: 56, cls: 'b', on: 0, off: A });
  const row = (i, l, s, m) => { const y = 280 + i * 185; label({ text: s, p: [620, y], align: 'left', size: 58, on: S(l, .1), off: A }); m && M(m, y + 74, S(l, .5), { x: 620, align: 'left', size: 46, c: C.mut, off: A }); };
  row(0, 'z2', 'Forces add like arrows, not like numbers', '\\vec R=\\vec P+\\vec Q'); row(1, 'z3', 'Parallelogram, or tip to tail'); row(2, 'z4', 'Cosines for the size, sines for the direction', 'R^2=P^2+Q^2-2PQ\\cos B'); row(3, 'z5', 'Always ask: does it make sense?');
  const i1 = forces([290, 340], 3.2, 40, 5, 30, 65); arrow({ a: i1.o, b: i1.p, c: C.P, w: 9, on: S('z2', .3), off: A }); arrow({ a: i1.o, b: i1.q, c: C.Q, w: 9, on: S('z2', .4), off: A }); arrow({ a: i1.o, b: i1.r, w: 11, on: S('z2', .6), off: A });
  const i2 = forces([290, 530], 3.2, 40, 5, 30, 65); arrow({ a: i2.o, b: i2.p, c: C.P, w: 9, on: S('z3', .2), off: A }); arrow({ a: i2.p, b: i2.r, c: C.Q, w: 9, on: S('z3', .5), off: A }); arrow({ a: i2.o, b: i2.r, w: 11, on: S('z3', .7), off: A });
  const i3 = forces([290, 720], 3.2, 40, 5, 30, 65); poly({ pts: [i3.o, i3.p, i3.r], fill: C.top, stroke: C.ink, w: 6, on: S('z4', .1), off: A }); arc({ o: i3.p, r: 34, a1: 65, a2: 185, c: C.acc, on: S('z4', .3), off: A }); arc({ o: i3.o, r: 70, a1: 5, a2: i3.aR, c: C.mut, on: S('z4', .6), off: A });
  label({ note: '✓', p: [370, 838], size: 120, c: C.mut, on: S('z5', .2), off: A });
  label({ text: 'Your turn', p: [96, 92], align: 'left', size: 56, cls: 'b', on: S('z6'), off: B }); const o = [330, 780], F = forces(o, 10, 60, 0, 40, 60); arrow({ a: o, b: F.p, c: C.P, w: 18, on: S('z6', .15), off: B, label: { tex: '60\\text{ N}', d: -56 } }); arrow({ a: o, b: F.q, c: C.Q, w: 18, on: S('z6', .5), off: B, label: { tex: '40\\text{ N}', d: 90 } }); arc({ o, r: 130, a1: 0, a2: 60, c: C.mut, on: S('z6', .75), off: B, label: { tex: '60^\\circ', d: 66 } }); circ({ p: o, r: 15, on: S('z6', .1), off: B });
  M('R=\\,?\\qquad \\theta_R=\\,?', 480, S('z7', .1), { off: B, size: 76 }); label({ note: 'answer in the comments', p: [RX, 640], on: S('z7', .5), off: B });
  const q = [560, 760], b = pol(q, 560, 38); arrow({ a: q, b, w: 20, on: S('z8', .15) }); arrow({ a: q, b: [b[0], q[1]], c: C.P, w: 17, on: S('z8', .65) }); arrow({ a: [b[0], q[1]], b, c: C.Q, w: 17, on: S('z8', .8) });
  label({ text: 'NEXT LESSON  2.2', p: [1160, 400], align: 'left', size: 40, cls: 'b', c: C.mut, on: S('z8', .2) }); label({ text: 'Components of a Force', p: [1160, 480], align: 'left', size: 64, cls: 'b', on: S('z8', .3) }); label({ text: 'The Engineer', p: [1160, 640], align: 'left', size: 52, on: S('z9') });
  seg({ a: [96, 138], b: [520, 138], c: C.acc, w: 8, on: S('z1', .4), off: A, grow: .8 });
} };
SCENES[PART.id]();
