const Q = (on = 0, off) => label({ text: PART.title, p: [540, 356], size: 80, cls: 'b', width: 900, center: true, on, off });
const M = (tex, y, on, o = {}) => label({ tex, p: [540, y], on, size: 76, ...o });
const full = (k) => { label({ text: 'Full lesson on YouTube', p: [540, 780], size: 62, c: C.mut, on: S(k) }); label({ text: 'Resultant of Two Forces', p: [540, 895], size: 80, cls: 'b', on: S(k, .2) }); label({ note: 'The Engineer', p: [540, 1080], size: 120, on: S(k, .4) }); };
captions([540, 1590]);
// The 3D shot draws the bolt, ropes and arrows; same origin and scale as in shorts/scenes3d.py
const o = [365, 1140], k = 9, Z = S('b13') - .2;
const th = (t) => { let a = 0; for (const [l, f, to] of [['b5', .2, 40], ['b6', 0, 60], ['b7', 0, 90], ['b8', .2, 120], ['b10', 0, 180]]) a = mix(a, to, ramp(t, S(l, f), 1.3)); return mix(a, 45, ramp(t, S('b11', .5), 3)); };
const p = [o[0] + 40 * k, o[1]], q = (t) => pol(o, 30 * k, th(t)), r = (t) => [q(t)[0] + 40 * k, q(t)[1]];
Q(0, Z); shot({ on: -9, off: Z });
art({ on: -9, off: Z }, (g) => el('rect', { x: 20, y: 180, width: 1040, height: 590, rx: 36, fill: '#FFFFFF', opacity: .93 }, g)); // card that keeps the text clear of the ropes
label({ tex: '40\\text{ N}', c: C.P, size: 66, p: [o[0] + 24 * k, o[1] + 78], on: S('b3', .25), off: Z });
label({ tex: '30\\text{ N}', c: C.Q, size: 66, on: S('b3', .75), off: Z, p: (t) => { const a = th(t) * D2R, m = pol(o, 15 * k, th(t)), d = 88 + 20 * Math.sin(a); return [m[0] - Math.sin(a) * d - 60 * Math.max(0, -Math.cos(a)) ** 4, m[1] - Math.cos(a) * d - 34 * (1 - ramp(t, S('b5', .2), 1))]; } });
label({ text: (t) => 'R = ' + Math.sqrt(2500 + 2400 * Math.cos(th(t) * D2R)).toFixed(0) + ' N', p: [540, 590], size: 132, cls: 'num', on: S('b4', .5), off: Z });
label({ text: (t) => 'angle  ' + th(t).toFixed(0) + '°', p: [540, 715], size: 66, cls: 'num', c: C.mut, on: S('b5', .2), off: Z });
label({ note: 'the most you can get', p: [540, 715], size: 72, on: S('b4', .75), off: S('b5') });
label({ note: 'less than one rope!', p: [540, 1420], size: 76, c: C.acc, on: S('b9', .5), off: S('b10') });
label({ note: 'the least you can get', p: [540, 1420], size: 72, on: S('b10', .6), off: S('b11') });
label({ text: '10 N to 70 N', p: [540, 1420], size: 76, cls: 'b', on: S('b11', .2), off: S('b12') }); label({ note: 'direction matters', p: [540, 1420], size: 84, on: S('b12', .3), off: Z });
full('b13');
