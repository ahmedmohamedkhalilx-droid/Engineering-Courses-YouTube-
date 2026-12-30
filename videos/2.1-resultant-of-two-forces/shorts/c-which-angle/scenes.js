const Q = (on = 0, off) => label({ text: PART.title, p: [540, 356], size: 80, cls: 'b', width: 900, center: true, on, off });
const M = (tex, y, on, o = {}) => label({ tex, p: [540, y], on, size: 76, ...o });
const full = (k) => { label({ text: 'Full lesson on YouTube', p: [540, 780], size: 62, c: C.mut, on: S(k) }); label({ text: 'Resultant of Two Forces', p: [540, 895], size: 80, cls: 'b', on: S(k, .2) }); label({ note: 'The Engineer', p: [540, 1080], size: 120, on: S(k, .4) }); };
captions([540, 1590]);
// The 3D shot draws the bolt, cables and arrows; same origin and scale as in shorts/scenes3d.py
const o = [130, 1390], k = 7.5, F = forces(o, k, 80, 12, 50, 52), Z = S('d12') - .2, mv = (t) => ramp(t, S('d7', .6), 1.5), sh = [F.p[0] - o[0], F.p[1] - o[1]], N = S('d7');
Q(0, Z); shot({ on: -9, off: Z });
art({ on: -9, off: Z }, (g) => el('rect', { x: 20, y: 180, width: 1040, height: 665, rx: 36, fill: '#FFFFFF', opacity: .93 }, g)); // card that keeps the text clear of the ropes
const tag = (tex, p, d, a, c, on, size = 72) => label({ tex, c, size, on, off: Z, p: (t) => { const m = p(t), g = a * D2R, v = d(t); return [m[0] - Math.sin(g) * v, m[1] - Math.cos(g) * v]; } });
tag('P', () => pol(o, 46 * k, 12), () => -72, 12, C.P, S('d3', .4)); tag('Q', (t) => { const m = pol(o, 27 * k, 52); return [m[0] + sh[0] * mv(t), m[1] + sh[1] * mv(t)]; }, (t) => 78 - 156 * mv(t), 52, C.Q, S('d3', .6)); tag('R', () => [(o[0] + F.r[0]) / 2, (o[1] + F.r[1]) / 2], () => 84, F.aR, C.R, S('d8', .3), 84);
M('P=80\\text{ N}\\qquad Q=50\\text{ N}', 540, S('d3', .25), { off: S('d4'), size: 66 });
arc({ o, r: 210, a1: 12, a2: 52, c: C.mut, on: S('d3', .75), off: S('d7', .5), label: { tex: '40^\\circ', d: 74, size: 60 } });
M('R^2=P^2+Q^2-2PQ\\cos\\,?', 540, S('d4', .3), { off: N, size: 68 }); M('\\cos 40^\\circ\\;\\Rightarrow\\;R=53\\text{ N}', 660, S('d5'), { off: N, size: 68 }); seg({ a: [250, 700], b: [830, 620], c: C.acc, w: 12, on: S('d5', .7), off: N, grow: .3 });
label({ note: 'must be bigger than 80', p: [540, 780], c: C.acc, size: 68, on: S('d6', .6), off: N });
label({ note: 'tip to tail', p: [540, 560], size: 88, on: S('d7', .6), off: S('d9') - .1 });
arc({ o: F.p, r: 66, a1: 52, a2: 192, c: C.acc, w: 8, on: S('d8', .4), off: Z });
M('B=180^\\circ-40^\\circ=140^\\circ', 540, S('d9', .2), { off: S('d11'), size: 68, c: C.acc }); seg({ a: F.p, b: pol(F.p, 200, 12), dash: true, on: S('d9'), off: S('d11') }); 
box({ r: [540, 670, 480, 120], on: S('d10', .4), off: S('d11') }); M('R=123\\text{ N}', 670, S('d10', .45), { off: S('d11') });
label({ note: 'inside, across from R', p: [540, 580], size: 88, c: C.acc, on: S('d11', .4), off: Z });
full('d12');
