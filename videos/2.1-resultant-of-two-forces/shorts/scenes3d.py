"""3D shots of the lesson 2.1 shorts, vertical. Usage: scenes3d.py build/2.1-<short> main <video | seconds> [percent] [samples]
Drawing coordinates in the shorts' scenes.js are (X, Y); on screen that is (66 + .8 X, 130 + .8 Y)."""
import sys, os, math; sys.path[:0] = [os.path.join(os.path.dirname(__file__), '..'), os.path.join(os.path.dirname(__file__), '../../../tools')]
import solid3d, importlib.util
from solid3d import *
sp = importlib.util.spec_from_file_location('lesson', os.path.join(os.path.dirname(__file__), '../scenes3d.py')); lesson = importlib.util.module_from_spec(sp); sp.loader.exec_module(lesson)
solid3d.W, solid3d.H = 1080, 1920
front = lambda X, Y, px, unit, fy: Front(66 + .8 * X, 130 + .8 * Y, .8 * px / unit, fy)   # px per newton, unit per newton
dirv = lambda a: Vector((math.cos(math.radians(a)), 0, math.sin(math.radians(a))))
def slide(rope, deg, out):
    """out from 0 (on the hook) to 1 (pulled away along its own line)."""
    angle(rope, deg); rope.location = dirv(deg) * 11 * out + Vector((0, rope.get('y', 0), 0))
    for c in rope.children: c.hide_render = out > .99
def why_not_70(M, S):
    H = lesson.HOOK = front(442, 1330, 15, lesson.U, -.34); parts = lesson.hook_parts(M); ropes, P, Q, R, *_, cam = parts
    one = rope(M['rope'], 10, parent=ropes[0].parent); tube([(.46 + .3 * math.cos(a), .3 * math.sin(a), 0) for a in (2 * math.pi * i / 48 for i in range(48))], .12, M['rope'], one, True)
    near, tgt = Vector((-3.2, -6.4, 3.4)), Vector((.1, 0, .75))
    def update(t):
        c = ramp(t, .1, S('a2', .3) - .1); cam.look(near.lerp(H.pos, c), tgt.lerp(H.tgt, c)); a = 90 + 30 * ramp(t, S('a13', .1), 1.5)
        swap = ramp(t, S('a12', .05), 1) * (1 - ramp(t, S('a13') + .05, .8)); keep = 1 - swap
        lesson.hook_pose(parts, a, ramp(t, S('a2', .4), .8) * keep, ramp(t, S('a2', .8), .8) * keep, ramp(t, S('a7', .3), 1) * keep, ramp(t, S('a8', .1), 1.1))
        slide(ropes[0], 0, swap); slide(ropes[1], a, swap); slide(one, 36.87, 1 - swap)
    return update
def bolt_parts(M, F, m, r):
    prim('primitive_plane_add', M['wall'], size=80, location=(0, .62, 0), rotation=(math.pi / 2, 0, 0)); lights(tgt=(1, 0, 1)); g = obj('bolt', None); g.location = F.behind(-.1); Y = (math.pi / 2, 0, 0)
    prim('primitive_cube_add', M['plate'], .06, parent=g, location=(0, .5, 0), scale=(.7, .2, .7))
    for x in (-.5, .5):
        for z in (-.5, .5): prim('primitive_cylinder_add', M['steel'], .02, parent=g, vertices=6, radius=.1, depth=.12, location=(x, .27, z), rotation=Y)
    prim('primitive_cylinder_add', M['steel'], .02, parent=g, vertices=64, radius=.42, depth=.07, location=(0, .28, 0), rotation=Y)
    prim('primitive_cylinder_add', M['steel'], smooth=True, parent=g, vertices=64, radius=.17, depth=.7, rotation=Y)
    prim('primitive_cylinder_add', M['steel'], .035, parent=g, vertices=6, radius=.33, depth=.2, location=(0, -.24, 0), rotation=(math.pi / 2, .3, 0)); out = []
    for y in (.13, -.04):
        c = rope(m, 12, r, .27, g); c['y'] = y; tube([(.27 * math.cos(a), 0, .27 * math.sin(a)) for a in (2 * math.pi * i / 48 for i in range(48))], r * 1.7, m, c, True); out.append(c)
    return out
def weaker(M, S):
    N = .05; F = front(365, 1140, 9, N, -.62); ropes = bolt_parts(M, F, M['rope'], .06); P, Q, R = Arrow(M['P'], .085), Arrow(M['Q'], .085), Arrow(M['R'], .115)
    dP, dQ, fill, cam = Dashes(M['P']), Dashes(M['Q']), Sheet(M['fill']), Camera(); o = Vector((0, F.fy, 0)); near, tgt = Vector((-2.6, -5.6, 3)), Vector((.8, 0, .3))
    def th(t):
        a = 0
        for l, f, to in (('b5', .2, 40), ('b6', 0, 60), ('b7', 0, 90), ('b8', .2, 120), ('b10', 0, 180)): a = mix(a, to, ramp(t, S(l, f), 1.3))
        return mix(a, 45, ramp(t, S('b11', .5), 3))
    def update(t):
        c = ramp(t, .1, S('b3') - .1); cam.look(near.lerp(F.pos, c), tgt.lerp(F.tgt, c)); a = th(t); j = ramp(t, S('b5', .2), 1); p, q = Vector((40 * N, 0, 0)), dirv(a) * 30 * N; up = 1 / (.8 * 9 / N) * .8
        slide(ropes[0], 0, 0); slide(ropes[1], a, 0); ropes[1].location.z += 34 * up * (1 - j)
        P.set(o, p, p.length, ramp(t, S('b3', .15), .8)); Q.set(o + Vector((0, 0, 34 * up * (1 - j))), q, q.length, ramp(t, S('b3', .65), .8))
        R.set(o + Vector((0, 0, -165 * up * (1 - j))), p + q, (p + q).length, ramp(t, S('b4', .5), 1)); flat = abs(math.sin(math.radians(a))); d = j * clamp(flat * 5)
        dQ.set(o + p, o + p + q, d); dP.set(o + q, o + p + q, d); fill.set(o + Vector((0, .1, 0)), p, q, d)
    return update
class Tri(Sheet):
    def set(s, o, p, q, u=1): Sheet.set(s, o, p, q, u); s.o.data.vertices[3].co = Vector(o); s.o.data.update()
def which_angle(M, S):
    N = .04; F = front(130, 1390, 7.5, N, -.62); ropes = bolt_parts(M, F, M['cable'], .05); P, Q, R, fill, cam = Arrow(M['P'], .085), Arrow(M['Q'], .085), Arrow(M['R'], .11), Tri(M['fill']), Camera()
    o = Vector((0, F.fy, 0)); near, tgt = Vector((-2.4, -5, 3.2)), Vector((.7, 0, .2)); p, q = dirv(12) * 80 * N, dirv(52) * 50 * N
    def update(t):
        c = ramp(t, .1, S('d3', .1) - .1); cam.look(near.lerp(F.pos, c), tgt.lerp(F.tgt, c)); away = ramp(t, S('d7', .25), 1.2); mv = ramp(t, S('d7', .6), 1.5)
        slide(ropes[0], 12, away); slide(ropes[1], 52, away); P.set(o, p, p.length, ramp(t, S('d3', .3), .8)); Q.set(o + p * mv, q, q.length, ramp(t, S('d3', .5), .8))
        R.set(o, p + q, (p + q).length, ramp(t, S('d8', .1), 1)); fill.set(o + Vector((0, .1, 0)), p, q, ramp(t, S('d8'), .8))
    return update
fn, last = {'a': (why_not_70, 'a14'), 'b': (weaker, 'b13'), 'c': (which_angle, 'd12')}[os.path.basename(sys.argv[1].rstrip('/')).split('-')[1]]
if __name__ == '__main__': run({'main': ('main', fn, lambda S: 0, lambda S: S(last) + .3)})
