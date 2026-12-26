const tN = (v, d = 0) => v.toFixed(d) + ' N';
const head = (on = 0) => label({ text: PART.title, p: [96, 92], align: 'left', size: 56, cls: 'b', on, off: PART.dur - .5 });
const RX = 1430; // centre of the working column
const M = (tex, y, on, o = {}) => label({ tex, p: [o.x ?? RX, y], on, size: 60, ...o });
const par = (F, on1, on2, off) => { seg({ a: F.p, b: F.r, on: on1, off, dash: true, c: C.Q }); seg({ a: F.q, b: F.r, on: on2, off, dash: true, c: C.P }); };

const SCENES = {
hook() {
  const o = [560, 720], k = 10, card = S('h8') - .3, pull = (t) => .5 * Math.sin(t * 2.2);
  const aQ = (t) => { const u = clamp((t - S('h7', .25)) / (LINES.h7.dur * .75)); return 90 - 50 * Math.sin(u * Math.PI * 2) * Math.sin(u * Math.PI); };
  label({ text: 'How hard is the hook pulled?', p: [96, 92], align: 'left', size: 56, cls: 'b', on: 0, off: card });
  rope({ a: (t) => pol(o, 46, 0), b: (t) => pol(o, 640 + pull(t) * 6, 0), on: S('h1', .1), off: card });
  rope({ a: (t) => pol(o, 46, aQ(t)), b: (t) => pol(o, 500 + pull(t + 1) * 6, aQ(t)), on: S('h1', .1), off: card });
  art({ on: 0, off: card }, (g) => eyebolt(g, o));
  arrow({ a: o, b: pol(o, 400, 0), c: C.P, on: S('h2', .2), off: card, w: 16, label: { tex: '40\\text{ N}', d: -62, at: .62 } });
  arrow({ a: o, b: (t) => pol(o, 300, aQ(t)), c: C.Q, on: S('h3', .2), off: card, w: 16, label: { tex: '30\\text{ N}', d: 90, at: .75 } });
  label({ note: 'how hard?  which way?', p: [1500, 330], on: S('h4', .1), off: S('h5') });
  M('40+30=70\\text{ N}\\,?', 330, S('h5', .1), { x: 1500, off: S('h6'), size: 70 });
  seg({ a: [1310, 372], b: [1690, 288], c: C.acc, w: 10, on: S('h5', .8), off: S('h6'), grow: .3 });
  arrow({ a: o, b: (t) => { const q = pol(o, 300, aQ(t)); return [q[0] + 400, q[1]]; }, on: S('h6', .1), off: card, w: 18, label: { tex: 'R', d: 50, size: 66 } });
  label({ text: (t) => 'R = ' + tN(Math.sqrt(2500 + 2400 * Math.cos(aQ(t) * D2R))), p: [1500, 330], size: 78, cls: 'num', on: S('h6', .2), off: card });
  label({ text: 'any two forces, any angle', p: [1500, 420], size: 44, c: C.mut, on: S('h7', .4), off: card });
  label({ text: 'STATICS  2.1', p: [160, 250], align: 'left', size: 44, cls: 'b', c: C.mut, on: S('h8') + .1 });
  label({ text: 'Resultant of Two Forces', p: [160, 345], align: 'left', size: 108, cls: 'b', on: S('h8', .2) });
  [['1', 'What is a force?', 'h9', .05], ['2', 'The parallelogram law', 'h9', .5], ['3', 'The triangle rule', 'h9', .75], ['4', 'Law of cosines and law of sines', 'h10', .1], ['5', 'A full example', 'h10', .6]].forEach(([n, s, l, f], i) => {
    circ({ p: [190, 510 + i * 92], r: 30, fill: C.ink, on: S(l, f) }); label({ text: n, p: [190, 510 + i * 92], size: 36, cls: 'b', c: '#fff', on: S(l, f) });
    label({ text: s, p: [250, 510 + i * 92], align: 'left', size: 50, on: S(l, f) }); });
  const o2 = [1330, 790], F = forces(o2, 5.5, 60, 8, 45, 62); arrow({ a: o2, b: F.p, c: C.P, on: S('h9', .3) }); arrow({ a: o2, b: F.q, c: C.Q, on: S('h9', .35) }); par(F, S('h9', .5), S('h9', .55)); arrow({ a: o2, b: F.r, on: S('h9', .7), w: 16 });
  seg({ a: [160, 425], b: [1290, 425], c: C.acc, w: 9, on: S('h8', .55), grow: 1 }); tap([190, 510], S('h9'));
},
force() {
  head(); const o = [540, 600], y = [360, 520, 680], off = S('f9') - .2;
  const ang = (t) => 180 * (ramp(t, S('f6', .45), .7) - ramp(t, S('f6', .8), .7)) + 35 * ramp(t, S('f7', .15), 1);
  const len = (t) => 300 + 130 * (ramp(t, S('f4', .35), .7) - ramp(t, S('f4', .7), .7));
  art({ on: 0, off }, (g) => { const [x, y0] = o; el('path', { d: `M${x - 110} ${y0 - 90}l40 -30h220l-40 30z`, fill: C.top }, g); el('path', { d: `M${x + 110} ${y0 - 90}l40 -30v180l-40 30z`, fill: C.side }, g); el('rect', { x: x - 110, y: y0 - 90, width: 220, height: 180, fill: C.plate, stroke: C.ink, 'stroke-width': 4 }, g); });
  seg({ a: o, b: [980, 600], dash: true, on: S('f7', .3), off });
  arc({ o, r: 210, a1: 0, a2: ang, on: S('f7', .3), off, label: { tex: '\\theta', turn: -2 } });
  arrow({ a: o, b: (t) => pol(o, len(t), ang(t)), c: C.P, w: 18, on: S('f2', .2), off });
  label({ text: (t) => tN((len(t)) / 7.5), p: (t) => { const q = pol(o, len(t) * .72, ang(t)); return [q[0] - 10, q[1] - 66]; }, cls: 'num', c: C.P, size: 50, on: S('f4', .2), off: S('f6', .4) });
  label({ note: 'a push or a pull', p: [560, 330], on: S('f2', .15), off: S('f4') });
  circ({ p: o, r: (t) => 15 + 9 * Math.abs(Math.sin((t - S('f8')) * 3)), fill: C.acc, on: S('f8', .4), off });
  [['Magnitude', 'how strong', 'f4'], ['Direction', 'which way', 'f6'], ['Point of application', 'where it acts', 'f8']].forEach(([a, b, l], i) => {
    circ({ p: [1160, y[i]], r: 34, on: S('f3', .3), off: S('f10') }); label({ text: String(i + 1), p: [1160, y[i]], c: '#fff', cls: 'b', size: 40, on: S('f3', .3), off: S('f10') });
    label({ text: a, p: [1225, y[i] - 16], align: 'left', cls: 'b', size: 52, on: S(l, .1), off: S('f10') }); label({ text: b, p: [1225, y[i] + 40], align: 'left', size: 36, c: C.mut, on: S(l, .35), off: S('f10') }); });
  art({ on: S('f5'), off: S('f6') }, (g) => { el('path', { d: 'M860 800c-34-26-84-6-80 46c4 48 44 74 80 58c36 16 76-10 80-58c4-52-46-72-80-46z', fill: '#C8452F', stroke: C.ink, 'stroke-width': 4 }, g); el('path', { d: 'M860 802c0-20 6-34 18-44', stroke: C.ink, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, g); el('path', { d: 'M800 838c4-12 12-18 22-20', stroke: '#F0A79A', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g); });
  arrow({ a: [860, 850], b: [860, 1000], on: S('f5', .3), off: S('f6'), w: 9 }); label({ tex: '\\approx 1\\text{ N}', p: [985, 960], on: S('f5', .4), off: S('f6') });
  // door from above
  const h = [270, 700], a = (t) => 38 * ramp(t, S('f9', .22), 1.1) * (1 - ramp(t, S('f9', .55), .5)) + 5 * ramp(t, S('f9', .72), 1), d1 = S('f9') + .1, d2 = S('f10') - .1;
  art({ on: d1, off: d2 }, (g) => { el('path', { d: 'M120 672h130v56h-130z', fill: C.side, stroke: C.ink, 'stroke-width': 4 }, g); });
  art({ on: d1, off: d2, move: (t) => [h[0], h[1], -a(t)] }, (g) => { el('rect', { x: 0, y: -17, width: 620, height: 34, fill: C.plate, stroke: C.ink, 'stroke-width': 4 }, g); el('circle', { r: 15, fill: C.ink }, g); el('path', { d: 'M560 -17v-26h36', stroke: C.ink, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, g); });
  const push = (r) => ({ a: (t) => { const q = pol(h, r, a(t)); return [q[0] + 200 * Math.sin(a(t) * D2R), q[1] + 18 + 200 * Math.cos(a(t) * D2R)]; }, b: (t) => { const q = pol(h, r, a(t)); return [q[0] + 18 * Math.sin(a(t) * D2R), q[1] + 18]; } });
  arrow({ ...push(560), c: C.P, w: 18, on: S('f9', .1), off: S('f9', .5) }); arrow({ ...push(80), c: C.P, w: 18, on: S('f9', .62), off: d2 });
  label({ note: 'opens easily', p: [620, 330], on: S('f9', .25), off: S('f9', .52) }); label({ note: 'barely moves', p: [620, 330], on: S('f9', .75), off: d2 }); label({ text: 'hinge', p: [270, 640], size: 36, c: C.mut, on: d1, off: d2 }); label({ text: 'door, seen from above', p: [560, 960], size: 36, c: C.mut, on: d1, off: d2 });
  // arrow anatomy
  const x0 = 480, x1 = 1440, Y = 560, k2 = S('f12') - .2;
  arrow({ a: [x0, Y], b: [x1, Y], c: C.P, w: 26, on: S('f10', .1), off: k2, grow: 1 });
  seg({ a: [x0, Y + 90], b: [x1, Y + 90], c: C.mut, on: S('f10', .4), off: S('f11') }); [x0, x1].forEach((x) => seg({ a: [x, Y + 70], b: [x, Y + 110], c: C.mut, on: S('f10', .4), off: S('f11') }));
  label({ text: 'length = magnitude', p: [960, Y + 150], size: 50, on: S('f10', .45), off: S('f11') }); label({ text: 'arrow head = direction', p: [1400, Y - 100], size: 50, on: S('f10', .78), off: S('f11') });
  for (let i = 0; i <= 4; i++) seg({ a: [x0 + 240 * i, Y + 40], b: [x0 + 240 * i, Y + 90], c: C.ink, w: 5, on: S('f11', .15) + i * .12, off: k2 });
  for (let i = 0; i < 4; i++) label({ text: '1 cm', p: [x0 + 120 + 240 * i, Y + 90], size: 40, on: S('f11', .3) + i * .15, off: k2 });
  M('10\\text{ N}=1\\text{ cm}', 330, S('f11', .1), { x: 960, off: k2 }); M('40\\text{ N}=4\\text{ cm}', 800, S('f11', .6), { x: 960, off: k2 });
  arrow({ a: [560, 640], b: [820, 440], c: C.P, w: 20, on: S('f12', .1), off: S('f13') }); label({ text: 'magnitude', p: [1160, 420], size: 60, on: S('f12', .2), off: S('f13') }); label({ text: '+ direction', p: [1160, 510], size: 60, on: S('f12', .35), off: S('f13') }); label({ note: 'a vector', p: [1160, 660], size: 96, c: C.P, on: S('f12', .85), off: S('f13') });
  const q = [760, 700]; art({ on: S('f13'), off: S('f13', .62) }, (g) => eyebolt(g, q)); arrow({ a: q, b: pol(q, 420, 10), c: C.P, w: 17, on: S('f13', .1) }); arrow({ a: q, b: pol(q, 330, 70), c: C.Q, w: 17, on: S('f13', .2) }); circ({ p: q, r: 18, on: S('f13', .6) }); label({ note: 'particle', p: [760, 790], on: S('f13', .66) }); label({ text: 'we ignore its size', p: [760, 870], size: 40, c: C.mut, on: S('f13', .85) });
  tap(o, S('f1', .5)); tap(o, S('f2', .55)); tap(() => pol(o, 300, 0), S('f2', .8)); tap([980, 600], S('f7', .65)); tap([980, 600], S('f7', .85)); tap([560, 640], S('f12', .5)); tap([820, 440], S('f12', .65));
},
para() {
  head(); const x = 420, k = 11, A = S('p7') - .2;
  label({ note: 'the easy cases first', p: [900, 480], size: 84, on: S('p1', .4), off: S('p3') - .1 });
  const row = (y, sgn, l, tex) => { const off = A; arrow({ a: [x, y], b: [x + 40 * k, y], c: C.P, on: S(l, .1), off, w: 16, label: { tex: '40\\text{ N}' } }); arrow({ a: [x + 40 * k, y + (sgn < 0 ? 34 : 0)], b: [x + 40 * k + sgn * 30 * k, y + (sgn < 0 ? 34 : 0)], c: C.Q, on: S(l, .3), off, w: 16, label: { tex: '30\\text{ N}', d: sgn < 0 ? 48 : 46 } });
    arrow({ a: [x, y + 150], b: [x + (40 + sgn * 30) * k, y + 150], on: S(l, .7), off, w: 18 }); M(tex, y + 60, S(l, .6), { x: 1520, off }); };
  row(300, 1, 'p3', '40+30=70\\text{ N}'); row(610, -1, 'p4', '40-30=10\\text{ N}');
  label({ note: 'at an angle: between 10 and 70', p: [900, 900], on: S('p5', .4), off: A });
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
  tap([x + 55, 760], S('p4', .92)); tap([1520, 670], S('p5', .15)); tap([1520, 360], S('p5', .75)); tap([1520, 670], S('p5', .92)); tap(F.p, S('p7', .75)); tap(F.q, S('p7', .9)); tap(F.p, S('p8', .1)); tap(F.q, S('p9', .05)); tap(o3, S('p18', .4)); tap(o3, S('p18', .75)); tap(o, S('p13', .4)); tap(F.r, S('p13', .7));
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
  const B = S('t9') - .2; arrow({ a: o, b: F.p, c: C.P, w: 14, alpha: () => .22, on: S('t6'), off: B }); arrow({ a: F.p, b: F.r, c: C.Q, w: 14, alpha: () => .22, on: S('t6'), off: B });
  arrow({ a: o, b: F.q, c: C.Q, w: 17, on: S('t6', .4), off: B, label: { tex: 'Q', size: 66 } }); arrow({ a: F.q, b: F.r, c: C.P, w: 17, on: S('t6', .75), off: B, label: { tex: 'P', size: 66 } }); arrow({ a: o, b: F.r, w: 21, on: S('t7', .3), off: B, label: { tex: 'R', size: 72, d: -66 } });
  label({ note: 'same R', p: [1450, 420], size: 84, on: S('t7', .6), off: B }); M('\\vec P+\\vec Q=\\vec Q+\\vec P', 590, S('t7', .85), { off: B, size: 78 });
  const D = S('t11') - .2, v = [[360, 840]]; [[280, 0], [250, 30], [240, 60], [260, 95]].forEach(([l, a]) => v.push(pol(v[v.length - 1], l, a))); const cs = [C.P, C.Q, C.acc, C.F4];
  for (let i = 0; i < 4; i++) arrow({ a: v[i], b: v[i + 1], c: cs[i], w: 17, on: S('t9', .3 + i * .17), off: D, label: { tex: 'F_' + (i + 1), d: -56 } });
  arrow({ a: v[0], b: v[4], w: 21, on: S('t10', .1), off: D, grow: 1.3, label: { tex: 'R', size: 72 } }); label({ note: 'first tail', p: [280, 910], on: S('t10', .4), off: D, c: C.acc }); label({ note: 'last tip', p: [v[4][0] + 130, v[4][1] - 30], on: S('t10', .75), off: D, c: C.acc });
  const p = [620, 760], G = forces(p, 11, 40, 8, 30, 68); art({ on: S('t11') }, (g) => eyebolt(g, p)); arrow({ a: p, b: G.p, c: C.P, w: 17, on: S('t11', .05), label: { tex: 'P', d: -52, size: 66 } });
  arrow({ a: G.p, b: G.r, c: C.Q, w: 13, alpha: () => .4, on: S('t11', .15) }); arrow({ a: p, b: G.q, c: C.Q, w: 17, on: S('t11', .55), label: { tex: 'Q', size: 66 } }); label({ note: 'only in the drawing', p: [1500, 560], on: S('t11', .25), c: C.Q }); label({ note: 'the real force', p: [500, 330], on: S('t11', .7), c: C.Q });
  tap(F.r, S('t8', .2)); tap(F.r, S('t8', .6)); tap(o, S('t1', .25)); tap(F.r, S('t1', .55)); tap(F.p, S('t1', .85)); tap(F.p, S('t2', .7)); tap(F.r, S('t2', .85));
},
calc() {
  head(); const o = [230, 850], F = forces(o, 13, 40, 8, 30, 62), dim = (t) => 1 - .8 * (ramp(t, S('c7')) - ramp(t, S('c8', .1)));
  arrow({ a: o, b: F.p, c: C.P, w: 17, on: 0, label: { tex: 'P', d: -52, size: 66 } }); arrow({ a: F.p, b: F.r, c: C.Q, w: 17, on: .3, alpha: dim, label: { tex: 'Q', d: -54, size: 66 } }); arrow({ a: o, b: F.r, w: 21, on: .6, label: { tex: 'R', size: 72, on: S('c2') } });
  art({ on: S('c1', .3), off: S('c2'), move: () => [o[0], o[1], -F.aR] }, (g) => { const L = F.R * 13; el('rect', { x: -10, y: -112, width: L + 40, height: 84, fill: '#F6E3B4', stroke: C.ink, 'stroke-width': 3 }, g); for (let i = 0; i <= L / 26; i++) el('path', { d: `M${i * 26} -28v-${i % 5 ? 18 : 34}`, stroke: C.ink, 'stroke-width': 3 }, g); });
  label({ note: 'a good check', p: [1450, 420], on: S('c1', .6), off: S('c2') });
  poly({ pts: [F.o, F.p, F.r], fill: C.top, alpha: .4, on: S('c2', .1) });
  label({ text: 'Law of cosines', p: [RX, 250], size: 54, cls: 'b', on: S('c3', .2) }); label({ text: 'finds the magnitude', p: [RX, 310], size: 38, c: C.mut, on: S('c3', .7) }); M('R^2=P^2+Q^2-2PQ\\cos B', 400, S('c4', .05), { size: 64 });
  arc({ o: F.p, r: 95, a1: 62, a2: 188, c: C.acc, on: S('c5', .1), label: { tex: 'B', d: 46 } });
  const e = S('c10') - .1; label({ note: 'not the angle between the ropes!', p: [RX, 540], size: 54, c: C.acc, on: S('c6', .3), off: S('c8') });
  arrow({ a: o, b: F.q, c: C.Q, w: 17, on: S('c7', .1), off: e, label: { tex: 'Q', size: 66 } }); arc({ o, r: 130, a1: 8, a2: 62, c: C.mut, on: S('c7', .6), off: e, label: { tex: '\\theta', d: 66, turn: 12 } });
  seg({ a: F.p, b: pol(F.p, 230, 8), dash: true, on: S('c8', .25), off: e }); arc({ o: F.p, r: 130, a1: 8, a2: 62, c: C.mut, on: S('c8', .35), off: e, label: { tex: '\\theta', d: 48, turn: -14 } });
  M('B=180^\\circ-\\theta', 540, S('c8', .55), { size: 66, off: S('c14') + 99 }); label({ note: 'easy to mix up', p: [RX, 650], c: C.acc, on: S('c9', .3), off: e });
  M('B=90^\\circ\\;\\Rightarrow\\;\\cos 90^\\circ=0', 670, S('c10', .25), { off: S('c11') - .1, size: 54 }); M('R^2=P^2+Q^2', 770, S('c10', .75), { off: S('c11') - .1 });
  label({ text: 'Law of sines', p: [RX, 680], size: 54, cls: 'b', on: S('c11', .2) }); label({ text: 'finds the direction', p: [RX, 740], size: 38, c: C.mut, on: S('c11', .7) }); M('\\dfrac{Q}{\\sin A}=\\dfrac{R}{\\sin B}', 870, S('c12', .05), { size: 62 });
  arc({ o, r: 210, a1: 8, a2: F.aR, c: C.mut, on: S('c12', .2), label: { tex: 'A', d: 44 } });
  seg({ a: F.p, b: F.r, c: C.Q, w: 30, on: S('c13', .1), off: S('c13', .5) }); seg({ a: o, b: F.r, c: C.ink, w: 32, on: S('c13', .55), off: E('c13') });
  label({ note: 'where R points', p: [470, 330], c: C.mut, on: S('c14', .5) });
  tap(F.p, S('c4', .9)); tap(F.p, S('c11', .1)); tap(o, S('c11', .4)); tap(o, S('c10', .95)); tap(F.p, S('c8', .75)); tap(F.p, S('c8', .95)); tap(o, S('c9', .05)); tap(o, S('c2', .3)); tap(F.p, S('c2', .5)); tap(F.r, S('c2', .75)); [[1052, 1120, .02, C.ink], [1192, 1266, .24, C.P], [1326, 1402, .42, C.Q], [1462, 1806, .62, C.acc]].forEach(([a, b, f, c]) => seg({ a: [a, 452], b: [b, 452], c, w: 7, on: S('c4', f), off: S('c5', .1), grow: .4 })); tap(F.p, S('c5', .4)); seg({ a: o, b: F.r, c: C.acc, w: 10, on: S('c5', .75), off: S('c6', .2) }); tap(F.p, S('c6', .1));
},
fin() {
  head(); const o = [330, 830], G = forces(o, 13, 40, 0, 30, 90), n = S('k5') - .1;
  poly({ pts: [G.o, G.p, G.r], fill: C.top, alpha: .4, on: 0, off: n }); arrow({ a: o, b: G.p, c: C.P, w: 17, on: 0, off: n, label: { tex: 'P=40\\text{ N}', d: -56 } }); arrow({ a: G.p, b: G.r, c: C.Q, w: 17, on: .3, off: n, label: { tex: 'Q=30\\text{ N}', d: -130 } }); arrow({ a: o, b: G.r, w: 21, on: .6, off: n, label: { tex: 'R=50\\text{ N}', d: 130 } });
  arc({ o: G.p, r: 60, a1: 90, a2: 180, c: C.acc, on: S('k1', .75), off: n, label: { tex: '90^\\circ', d: 48, size: 42 } }); arc({ o, r: 190, a1: 0, a2: G.aR, c: C.mut, on: S('k2', .1), off: n, label: { tex: 'A', d: 44 } });
  M('\\sin A=\\dfrac{Q\\,\\sin B}{R}=\\dfrac{30\\,\\sin 90^\\circ}{50}=0.6', 380, S('k2', .1), { x: 1420, size: 56, off: n }); M('A=36.9^\\circ\\approx 37^\\circ', 540, S('k3', .2), { x: 1420, off: n }); box({ r: [1420, 710, 560, 130], on: S('k4', .4), off: n }); M('50\\text{ N at }37^\\circ', 710, S('k4', .45), { x: 1420, size: 72, off: n });
  [['Draw the triangle', 'k6'], ['Find the angle inside', 'k7'], ['Law of cosines for the magnitude', 'k8'], ['Law of sines for the direction', 'k9']].forEach(([a, l], i) => { const y = 330 + i * 150; circ({ p: [480, y], r: 42, on: S('k5', .3) + i * .12 }); label({ text: String(i + 1), p: [480, y], c: '#fff', cls: 'b', size: 48, on: S('k5', .3) + i * .12 }); label({ text: a, p: [570, y], align: 'left', size: 64, on: S(l, .05) }); });
  tap([593, 885], S('k1', .3)); tap([970, 635], S('k1', .45)); tap([510, 530], S('k1', .6)); tap(G.p, S('k2', .4)); tap([1580, 380], S('k2', .6)); tap([1745, 380], S('k2', .88)); tap(o, S('k3', .5)); tap(G.r, S('k4', .05)); tap(o, S('k4', .25)); tap([1420, 710], S('k4', .7)); tap([1420, 710], S('k4', .95)); tap([480, 630], S('k8', .55));
},
ex() {
  head(); const o = [330, 850], k = 6.6, F = forces(o, k, 80, 15, 50, 55), g1 = S('e7') + .1, mv = (t) => ramp(t, S('e7', .6), 1.5), sh = [F.p[0] - o[0], F.p[1] - o[1]], all = PART.dur - .4;
  rope({ a: pol(o, 30, 15), b: pol(o, 690, 15), on: S('e2', .1), off: g1 }); rope({ a: pol(o, 30, 55), b: pol(o, 560, 55), on: S('e2', .1), off: g1 });
  art({ on: 0, off: g1 }, (g) => { const [x, y] = o; el('path', { d: `M${x - 90} ${y - 110}l26 -20h180l-26 20z`, fill: C.top }, g); el('path', { d: `M${x + 90} ${y - 110}l26 -20v200l-26 20z`, fill: C.side }, g); el('rect', { x: x - 90, y: y - 110, width: 180, height: 200, fill: C.plate, stroke: C.ink, 'stroke-width': 4 }, g);
    const hex = (r) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => pol(o, r, 60 * i + 10).map(f1).join(' ')).join('L') + 'Z'; el('path', { d: hex(50), fill: '#8295AA', stroke: C.ink, 'stroke-width': 4 }, g); el('circle', { cx: x, cy: y, r: 31, fill: '#A9B8C8', stroke: C.ink, 'stroke-width': 3 }, g); });
  seg({ a: o, b: [960, 850], dash: true, on: S('e3', .5), off: S('e9') }); arc({ o, r: 300, a1: 0, a2: 15, c: C.P, on: S('e3', .6), off: g1, label: { tex: '15^\\circ', d: 62 } }); arc({ o, r: 205, a1: 0, a2: 55, c: C.Q, on: S('e4', .6), off: g1, label: { tex: '55^\\circ', d: 60, turn: 8 } });
  arrow({ a: o, b: F.p, c: C.P, w: 17, on: S('e3', .05), label: { tex: 'P', d: -60, size: 64, at: .95 } });
  arrow({ a: (t) => [o[0] + sh[0] * mv(t), o[1] + sh[1] * mv(t)], b: (t) => [F.q[0] + sh[0] * mv(t), F.q[1] + sh[1] * mv(t)], c: C.Q, w: 17, on: S('e4', .05), label: { tex: 'Q', size: 64, d: (t) => 56 - 112 * mv(t), at: .7 } });
  const X = { x: 1450 }; label({ text: 'Given', p: [1450, 290], cls: 'b', size: 50, on: S('e3'), off: g1 }); M('P=80\\text{ N at }15^\\circ', 390, S('e3', .2), { ...X, c: C.P, off: g1 }); M('Q=50\\text{ N at }55^\\circ', 490, S('e4', .2), { ...X, c: C.Q, off: g1 }); label({ text: 'Find', p: [1450, 620], cls: 'b', size: 50, on: S('e5'), off: g1 }); M('R=\\,?\\qquad \\theta_R=\\,?', 710, S('e5', .2), { ...X, off: g1 }); label({ note: 'pause and try it', p: [1450, 850], c: C.acc, on: S('e6', .1), off: g1 });
  arrow({ a: o, b: F.r, w: 21, on: S('e8', .1), grow: 1.2, label: { tex: 'R', size: 70 } }); poly({ pts: [F.o, F.p, F.r], fill: C.top, alpha: .4, on: S('e8', .5) });
  const step = (n, s, l, off) => label({ text: `Step ${n}: ${s}`, p: [1450, 250], cls: 'b', size: 52, c: C.mut, on: S(l), off });
  step(1, 'draw the triangle', 'e7', S('e9') - .1); label({ note: 'tip to tail', p: [1450, 380], size: 76, on: S('e7', .7), off: S('e9') - .1 });
  const s2 = S('e11') - .1; step(2, 'the angle inside', 'e9', s2); arrow({ a: o, b: F.q, c: C.Q, w: 13, alpha: () => .35, on: S('e9', .25), off: s2 }); arc({ o, r: 150, a1: 15, a2: 55, c: C.mut, on: S('e9', .4), off: s2, label: { tex: '40^\\circ', d: 100, turn: 8, size: 38 } });
  M('\\theta=55^\\circ-15^\\circ=40^\\circ', 410, S('e9', .5), { ...X, off: s2 }); arc({ o: F.p, r: 48, a1: 55, a2: 195, c: C.acc, on: S('e10', .1), label: { tex: '140^\\circ', d: 42, size: 36 } }); M('B=180^\\circ-40^\\circ', 540, S('e10', .1), { ...X, off: s2 }); box({ r: [1450, 670, 380, 110], on: S('e10', .65), off: s2 }); M('B=140^\\circ', 670, S('e10', .7), { ...X, size: 68, off: s2 });
  const s3 = S('e15') - .1; step(3, 'law of cosines', 'e11', s3); const Y = { ...X, off: s3, size: 54 }; M('R^2=P^2+Q^2-2PQ\\cos B', 350, S('e11', .4), Y); M('R^2=80^2+50^2-2(80)(50)\\cos 140^\\circ', 450, S('e12', .1), { ...Y, size: 48 }); label({ note: 'negative, so R gets bigger', p: [1450, 640], size: 50, c: C.acc, on: S('e13', .15), off: S('e14') }); M('\\cos 140^\\circ=-0.766', 550, S('e13', .05), { ...Y, off: S('e14') });
  M('R^2=8900+6128=15\\,028', 550, S('e14', .05), { ...Y, size: 50 }); box({ r: [1450, 690, 560, 120], on: S('e14', .55), off: s3 }); M('R=122.6\\approx 123\\text{ N}', 690, S('e14', .6), { ...Y, size: 64 });
  const s4 = S('e18') - .1, Z = { ...X, off: s4, size: 56 }; step(4, 'law of sines', 'e15', S('e20') - .1); M('\\dfrac{Q}{\\sin A}=\\dfrac{R}{\\sin B}', 380, S('e15', .3), Z); M('\\sin A=\\dfrac{50\\,\\sin 140^\\circ}{122.6}=0.262', 560, S('e16', .1), Z); arc({ o, r: 330, a1: 15, a2: F.aR, c: C.mut, on: S('e15', .7), label: { tex: 'A', d: 40 } }); box({ r: [1450, 730, 380, 110], on: S('e17', .2), off: s4 }); M('A=15.2^\\circ', 730, S('e17', .25), { ...Z, size: 68 });
  seg({ a: o, b: [1000, 850], dash: true, on: S('e18', .15) }); arc({ o, r: 300, a1: 0, a2: 15, c: C.P, on: S('e18', .6), label: { tex: '15^\\circ', d: 62, size: 48 } }); const s5 = S('e20') - .1; label({ note: 'A starts at P, not at the horizontal', p: [1450, 380], size: 50, c: C.acc, on: S('e18', .1), off: s5 }); M('\\theta_R=15^\\circ+15.2^\\circ=30.2^\\circ', 520, S('e19', .1), { ...X, off: s5 });
  box({ r: [1450, 700, 620, 130], on: S('e19', .55), off: s5 }); M('R=123\\text{ N at }30.2^\\circ', 700, S('e19', .6), { ...X, size: 68, off: s5 });
  label({ text: 'Does it make sense?', p: [1450, 250], cls: 'b', size: 52, c: C.mut, on: S('e20') }); M('15^\\circ<30.2^\\circ<55^\\circ\\;\\checkmark', 390, S('e20', .3), X); label({ text: 'closer to P, the bigger force', p: [1450, 470], size: 42, c: C.mut, on: S('e20', .6) }); M('123<80+50=130\\;\\checkmark', 610, S('e21', .15), X); box({ r: [1450, 800, 620, 130], on: S('e21', .6) }); M('R=123\\text{ N at }30.2^\\circ', 800, S('e21', .62), { ...X, size: 68 });
  [[1183, 1239, .2, C.P], [1283, 1339, .33, C.Q], [1383, 1815, .5, C.acc]].forEach(([a, b, f, c]) => seg({ a: [a, 492], b: [b, 492], c, w: 7, on: S('e12', f), off: S('e13', .1), grow: .5 })); tap(F.p, S('e12', .82)); [0, 1, 2].forEach((i) => tap([1450, 940], S('e6', .5) + i * 1.3)); tap(o, S('e9', .72)); tap(o, S('e9', .9));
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
