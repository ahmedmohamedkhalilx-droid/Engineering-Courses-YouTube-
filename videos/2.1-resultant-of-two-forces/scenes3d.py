"""3D shots of lesson 2.1. See tools/solid3d.py."""
import sys, os, math; sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../tools'))
from solid3d import *
U = .0775; HOOK = Front(560, 760, 14 / U, -.34)   # 14 pixels per newton
def hook_parts(M):
    prim('primitive_plane_add', M['wall'], size=80, location=(0, 1.5, 0), rotation=(math.pi / 2, 0, 0)); lights()
    g = obj('hook', None); g.location = HOOK.behind(0); X = (0, math.pi / 2, 0)
    prim('primitive_cube_add', M['plate'], .06, parent=g, location=(-2.55, 0, 0), scale=(.16, .95, 1.35))
    for y in (-.62, .62):
        for z in (-.98, .98): prim('primitive_cylinder_add', M['steel'], .03, parent=g, vertices=6, radius=.17, depth=.16, location=(-2.33, y, z), rotation=X)
    prim('primitive_cylinder_add', M['steel'], smooth=True, parent=g, vertices=64, radius=.17, depth=1.85, location=(-1.45, 0, 0), rotation=X)
    prim('primitive_cylinder_add', M['steel'], .03, parent=g, vertices=6, radius=.36, depth=.26, location=(-2.26, 0, 0), rotation=X)
    prim('primitive_torus_add', M['steel'], smooth=True, parent=g, major_segments=96, minor_segments=32, major_radius=.46, minor_radius=.17, rotation=(math.pi / 2, 0, 0))
    ropes = [rope(M['rope'], 10, parent=g) for _ in 'PQ']
    for r in ropes: tube([(.46 + .3 * math.cos(a), .3 * math.sin(a), 0) for a in (2 * math.pi * i / 48 for i in range(48))], .12, M['rope'], r, True)
    return ropes, Arrow(M['P'], .1), Arrow(M['Q'], .1), Arrow(M['R'], .13), Dashes(M['P']), Dashes(M['Q']), Sheet(M['fill']), Camera()
def hook_pose(parts, aQ, uP, uQ, uD, uR):
    ropes, P, Q, R, dP, dQ, fill, cam = parts; y = HOOK.fy; a = math.radians(aQ); p = Vector((40 * U, 0, 0)); q = Vector((30 * U * math.cos(a), 0, 30 * U * math.sin(a))); o = Vector((0, y, 0))
    angle(ropes[0], 0); angle(ropes[1], aQ); P.set(o, p, p.length, uP); Q.set(o, q, q.length, uQ); R.set(o, p + q, (p + q).length, uR)
    dQ.set(o + p, o + p + q, uD); dP.set(o + q, o + p + q, uD); fill.set(o + Vector((0, .1, 0)), p, q, clamp(uD * 1.6 - .6))
def hook(M, S):
    parts = hook_parts(M); near, tgt = Vector((-2.9, -5.4, 2.1)), Vector((-.45, 0, .05))
    def update(t):
        u = clamp((t - S('h7', .25)) / (S.dur('h7') * .75)); c = ramp(t, .1, S('h2', .1) - .1)
        hook_pose(parts, 90 - 50 * math.sin(u * math.pi * 2) * math.sin(u * math.pi), ramp(t, S('h2', .2), .8), ramp(t, S('h3', .2), .8), ramp(t, S('h6', .02), .7), ramp(t, S('h6', .14), .9))
        parts[-1].look(near.lerp(HOOK.pos, c), tgt.lerp(HOOK.tgt, c))
    return update
def answer(M, S):
    parts = hook_parts(M); parts[-1].look(HOOK.pos, HOOK.tgt)
    return lambda t: hook_pose(parts, 90, 1, 1, 1, ramp(t, S('k4', .3), 1))
V = .04; BOLT = Front(330, 850, 6.6 / V, -.62)    # 6.6 pixels per newton
def bolt(M, S):
    prim('primitive_plane_add', M['wall'], size=80, location=(0, .62, 0), rotation=(math.pi / 2, 0, 0)); lights(tgt=(1, 0, 1)); g = obj('bolt', None); g.location = BOLT.behind(-.1); Y = (math.pi / 2, 0, 0)
    prim('primitive_cube_add', M['plate'], .06, parent=g, location=(0, .5, 0), scale=(.8, .2, .8))
    for x in (-.58, .58):
        for z in (-.58, .58): prim('primitive_cylinder_add', M['steel'], .02, parent=g, vertices=6, radius=.11, depth=.12, location=(x, .27, z), rotation=Y)
    prim('primitive_cylinder_add', M['steel'], .02, smooth=False, parent=g, vertices=64, radius=.42, depth=.07, location=(0, .28, 0), rotation=Y)
    prim('primitive_cylinder_add', M['steel'], smooth=True, parent=g, vertices=64, radius=.17, depth=.7, location=(0, 0, 0), rotation=Y)
    prim('primitive_cylinder_add', M['steel'], .035, parent=g, vertices=6, radius=.33, depth=.2, location=(0, -.24, 0), rotation=(math.pi / 2, .3, 0))
    for deg, y in ((15, .13), (55, -.04)):
        c = rope(M['cable'], 12, .05, .27, g); c.location = (0, y, 0); angle(c, deg); tube([(.27 * math.cos(a), 0, .27 * math.sin(a)) for a in (2 * math.pi * i / 48 for i in range(48))], .085, M['cable'], c, True)
    P, Q, cam = Arrow(M['P'], .085), Arrow(M['Q'], .085), Camera(); o = (0, BOLT.fy, 0); d = lambda a: (math.cos(math.radians(a)), 0, math.sin(math.radians(a))); near, tgt = Vector((-2.2, -4.2, 2.4)), Vector((.25, 0, .15))
    def update(t):
        c = ramp(t, .1, S('e2', .4) - .1); cam.look(near.lerp(BOLT.pos, c), tgt.lerp(BOLT.tgt, c)); P.set(o, d(15), 80 * V, ramp(t, S('e3', .05), .8)); Q.set(o, d(55), 50 * V, ramp(t, S('e4', .05), .8))
    return update
def door(M, S):
    prim('primitive_plane_add', M['wall'], size=60, location=(0, 0, 0)); prim('primitive_plane_add', M['wall'], size=60, location=(0, 5, 0), rotation=(math.pi / 2, 0, 0)); lights(.62, .42, tgt=(1, 0, 1.4))
    for x, w in ((-10.1, 10), (12.14, 10)): prim('primitive_cube_add', M['wall'], location=(x, .06, 2.2), scale=(w, .12, 4))
    prim('primitive_cube_add', M['wall'], location=(1.02, .06, 4.65), scale=(1.12, .12, 1))
    for x in (-.06, 2.1): prim('primitive_cube_add', M['steel'], .02, location=(x, .02, 1.8), scale=(.06, .2, 1.8))
    prim('primitive_cube_add', M['steel'], .02, location=(1.02, .02, 3.64), scale=(1.14, .2, .06))
    g = obj('door', None); prim('primitive_cube_add', M['door'], .02, parent=g, location=(1.02, 0, 1.79), scale=(1.0, .06, 1.77))
    for z in (.95, 2.6): prim('primitive_cube_add', M['plate'], .05, parent=g, location=(1.02, -.055, z), scale=(.72, .025, .62))
    for z in (.5, 1.8, 3.1): prim('primitive_cylinder_add', M['steel'], .01, parent=g, vertices=32, radius=.05, depth=.3, location=(0, -.07, z))
    prim('primitive_cylinder_add', M['steel'], smooth=True, parent=g, vertices=32, radius=.035, depth=.2, location=(1.86, -.14, 1.78), rotation=(math.pi / 2, 0, 0)); tube([(1.88, -.22, 1.78), (1.6, -.22, 1.78)], .04, M['steel'], g)
    A, cam = Arrow(M['P'], .07), Camera(); cam.look((-2.6, -11.2, 6.2), (2.75, 0, 1.72))
    def update(t):
        a = math.radians(38 * ramp(t, S('f9', .22), 1.1) * (1 - ramp(t, S('f9', .55), .5)) + 5 * ramp(t, S('f9', .72), 1)); g.rotation_euler = (0, 0, a); second = t > S('f9', .56)
        r, u = (.16, ramp(t, S('f9', .62), .5)) if second else (1.7, ramp(t, S('f9', .08), .5) * (1 - ramp(t, S('f9', .5), .3))); n = Vector((-math.sin(a), math.cos(a), 0)); tip = Vector((r * math.cos(a), r * math.sin(a), 1.3)) - n * .1; A.set(tip - n * 1.25, n, 1.25, u)
    return update
if __name__ == '__main__': run({'hook': ('hook', hook, lambda S: 0, lambda S: S('h8') + .3), 'force': ('force', door, lambda S: S('f9') - .1, lambda S: S('f10') + .4),
     'fin': ('fin', answer, lambda S: S('k4') - .3, lambda S: S('k5') + .4), 'ex': ('ex', bolt, lambda S: 0, lambda S: S('e7') + .6)})
