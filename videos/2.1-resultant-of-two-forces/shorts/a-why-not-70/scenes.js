const Q = (on = 0, off) => label({ text: PART.title, p: [540, 356], size: 80, cls: 'b', width: 900, center: true, on, off });
const M = (tex, y, on, o = {}) => label({ tex, p: [540, y], on, size: 76, ...o });
const full = (k) => { label({ text: 'Full lesson on YouTube', p: [540, 780], size: 62, c: C.mut, on: S(k) }); label({ text: 'Resultant of Two Forces', p: [540, 895], size: 80, cls: 'b', on: S(k, .2) }); label({ note: 'The Engineer', p: [540, 1080], size: 120, on: S(k, .4) }); };
captions([540, 1590]);
// The 3D shot draws the hook, ropes and arrows; same origin and scale as in shorts/scenes3d.py
const o = [442, 1330], k = 15, F = forces(o, k, 40, 0, 30, 90), Z = S('a14') - .2, up = (t) => 90 + 30 * ramp(t, S('a13', .1), 1.5), q = (t) => pol(o, 30 * k, up(t));
Q(0, Z); shot({ on: -9, off: Z });
art({ on: -9, off: Z }, (g) => el('rect', { x: 20, y: 180, width: 1040, height: 555, rx: 36, fill: '#FFFFFF', opacity: .93 }, g)); // card that keeps the text clear of the ropes
const tag = (tex, c, p, on, off = Z) => label({ tex, c, p, size: 66, on, off }), two = [S('a12'), S('a13', .25)];
for (const [a, b] of [[0, two[0]], [two[1], Z]]) { tag('40\\text{ N}', C.P, [o[0] + 20 * k, o[1] + 84], Math.max(a, S('a2', .5)), b); tag('30\\text{ N}', C.Q, (t) => { const m = pol(o, 19 * k, up(t)), g = up(t) * D2R; return [m[0] - 118 * Math.sin(g), m[1] - 118 * Math.cos(g)]; }, Math.max(a, S('a2', .9)), b); }
label({ tex: 'R', size: 84, on: S('a8', .3), off: Z, p: (t) => { const e = [q(t)[0] + 40 * k - o[0], q(t)[1] - o[1]], n = Math.hypot(...e); return [o[0] + e[0] * .5 + 88 * e[1] / n, o[1] + e[1] * .5 - 88 * e[0] / n]; } });
M('40+30=70\\text{ N}\\,?', 520, S('a3', .3), { x: 540, off: S('a6') }); seg({ a: [300, 565], b: [780, 475], c: C.acc, w: 12, on: S('a5'), off: S('a6'), grow: .3 });
label({ note: 'only in the same direction', p: [610, 640], on: S('a4', .4), off: S('a6') });
label({ note: 'a vector', p: [540, 500], size: 100, on: S('a6', .25), off: S('a7') }); label({ text: 'magnitude and direction', p: [540, 625], size: 62, c: C.mut, on: S('a6', .55), off: S('a7') });
label({ text: 'Parallelogram law', p: [540, 500], size: 76, cls: 'b', on: S('a7', .1), off: S('a9') }); label({ note: 'the resultant', p: [540, 630], size: 92, on: S('a8', .6), off: S('a9') });
M('R^2=40^2+30^2=2500', 520, S('a9', .2), { off: S('a11'), size: 68 }); box({ r: [540, 640, 420, 120], on: S('a10', .2), off: S('a13') }); M('R=50\\text{ N}', 640, S('a10', .25), { off: S('a13') });
arc({ o, r: 250, a1: 0, a2: 36.87, c: C.mut, on: S('a11', .4), off: S('a13'), label: { tex: '37^\\circ', d: 74, size: 60 } });
label({ note: 'one rope, same effect', p: [540, 520], size: 72, on: S('a12', .3), off: S('a13') });
label({ note: 'not 90°?', p: [540, 560], size: 96, c: C.acc, on: S('a13', .2), off: Z });
full('a14');
