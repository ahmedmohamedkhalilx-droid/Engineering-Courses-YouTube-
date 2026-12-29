"""The Engineer: 3D kit for Blender (bpy). A lesson's scenes3d.py builds shots with it.

A shot looks straight at the plane that holds the force arrows, so that plane maps to pixels exactly:
px = ox + ppu * x, py = oy - ppu * z. tools/engine.js can then draw labels and angles on top with the
same origin and scale. Every frame is a pure function of time; equal frames are rendered once and cached.
"""
import bpy, math, os, sys, json, time, hashlib, inspect
from mathutils import Vector, Matrix
FPS = 30; LENS = 50; W, H = 1920, 1080; F_PX = LENS / 36 * W
def lin(h, a=1): return tuple((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in (int(h[i:i+2], 16) / 255 for i in (0, 2, 4))) + (a,)
clamp = lambda x, a=0, b=1: min(b, max(a, x))
ease = lambda u: u * u * u * (u * (6 * u - 15) + 10)
ramp = lambda t, a, d=.6: ease(clamp((t - a) / d))
mix = lambda a, b, u: a + (b - a) * u
class Lines:
    """S('h2', .5) is halfway through line h2 of one part, as in engine.js."""
    def __init__(s, timings, part): s.p = next(p for p in json.load(open(timings))['parts'] if p['id'] == part); s.l = {l['key']: l for l in s.p['lines']}
    def __call__(s, k, f=0): l = s.l[k]; return l['start'] + f * (l['end'] - l['start'])
    def dur(s, k): return s.l[k]['end'] - s.l[k]['start']
def mat(name, h, rough=.5, metal=0, alpha=1, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    for k, v in (('Base Color', lin(h)), ('Roughness', rough), ('Metallic', metal), ('Alpha', alpha)): b.inputs[k].default_value = v
    if emit: b.inputs['Emission Color'].default_value = lin(h); b.inputs['Emission Strength'].default_value = emit
    m['alpha_socket'] = 'Alpha'; return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); M = {}
    for k, a in dict(steel=('9FB0C2', .28, .9), plate=('C3CEDA', .5, .25), wall=('EEF2F6', .9), rope=('B8935A', .85), cable=('66778A', .4, .75), door=('D3DCE6', .55), P=('6D3FB0', .4, 0, 1, .12), Q=('00776B', .4, 0, 1, .12), R=('17212E', .4), fill=('B9C6D4', .8, 0, .45)).items(): M[k] = mat(k, *a)
    return M
def obj(name, data, m=None, parent=None):
    o = bpy.data.objects.new(name, data); bpy.context.scene.collection.objects.link(o); o.parent = parent
    if m: data.materials.append(m)
    return o
def prim(op, m, bevel=0, smooth=False, parent=None, **k):
    getattr(bpy.ops.mesh, op)(**k); o = bpy.context.object; o.data.materials.append(m); o.parent = parent
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 4
    if smooth:
        for p in o.data.polygons: p.use_smooth = len(p.vertices) == 4
    return o
def tube(pts, r, m, parent, cyclic=False):
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; s = c.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = cyclic
    for q, p in zip(s.points, pts): q.co = (*p, 1)
    s.use_smooth = True; return obj('tube', c, m, parent)
def rope(m, length, r=.085, start=.58, parent=None):
    """Three twisted strands along local +X. Turn it with angle()."""
    g = obj('rope', None, None, parent); n = int(length * 22)
    for k in range(3):
        tube([(start + i / n * length, r * math.cos(i / n * length * .527 / r + k * 2.0944), r * math.sin(i / n * length * .527 / r + k * 2.0944)) for i in range(n + 1)], r, m, g)
    return g
def angle(o, deg): o.rotation_euler = (0, -math.radians(deg), 0)
class Arrow:
    def __init__(s, m, w): s.w, s.hl = w, w * 6.2; s.g = obj('arrow', None); s.s = prim('primitive_cylinder_add', m, smooth=True, parent=s.g, vertices=48, radius=w, depth=1); s.h = prim('primitive_cone_add', m, smooth=True, parent=s.g, vertices=64, radius1=w * 2.5, depth=s.hl)
    def set(s, tail, direction, length, u=1):
        """u from 0 to 1 draws it on."""
        on = u > .002; s.s.hide_render = s.h.hide_render = not on
        if not on: return
        ln = length * u; k = min(1, ln / s.hl / 1.3); b = ln - s.hl * k; s.g.location = tail; s.g.rotation_euler = Vector(direction).to_track_quat('Z', 'Y').to_euler()
        s.s.scale = (1, 1, max(b, .001)); s.s.location = (0, 0, b / 2); s.h.scale = (k, k, k); s.h.location = (0, 0, b + s.hl * k / 2)
class Dashes:
    def __init__(s, m, n=14, r=.026): s.o = [prim('primitive_cylinder_add', m, vertices=12, radius=r, depth=1) for _ in range(n)]
    def set(s, a, b, u=1):
        a, b = Vector(a), Vector(b); d = b - a; n = max(1, min(len(s.o), round(d.length / .27))); q = d.to_track_quat('Z', 'Y').to_euler()
        for i, o in enumerate(s.o):
            o.hide_render = i >= n * u or i >= n
            if not o.hide_render: o.location = a + d * (i + .5) / n; o.rotation_euler = q; o.scale = (1, 1, d.length / n * .58)
class Sheet:
    """See-through parallelogram o, o+p, o+p+q, o+q."""
    def __init__(s, m): s.m = m; me = bpy.data.meshes.new('sheet'); me.from_pydata([(0, 0, 0)] * 4, [], [(0, 1, 2, 3)]); s.o = obj('sheet', me, m); s.k = None
    def set(s, o, p, q, u=1):
        s.o.hide_render = u < .002; o, p, q = map(Vector, (o, p, q))
        for v, c in zip(s.o.data.vertices, (o, o + p, o + p + q, o + q)): v.co = c
        s.o.data.update(); next(n for n in s.m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Alpha'].default_value = .45 * u
        s.o['key'] = str([round(x, 4) for x in (*p, *q, u)])
def lights(k=1, world=.5, tgt=(0, 0, .8)):
    for p, e, s in (((-5, -7, 8), 620, 4), ((7, -8, 3), 170, 6), ((-1, -2.5, 7), 110, 2)):
        l = bpy.data.lights.new('a', 'AREA'); l.energy = e * k; l.size = s; o = obj('light', l); o.location = p; o.rotation_euler = (Vector(tgt) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = lin('EEF2F6'); b.inputs[1].default_value = world
class Camera:
    def __init__(s): c = bpy.data.cameras.new('c'); c.lens = LENS; s.o = obj('cam', c); bpy.context.scene.camera = s.o
    def look(s, p, t): s.o.location = p; s.o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
class Front:
    """Head-on view: the origin of plane y=fy lands on pixel (ox, oy) at ppu pixels per unit."""
    def __init__(s, ox, oy, ppu, fy): s.d = F_PX / ppu; s.fy = fy; s.x, s.z = (W / 2 - ox) / ppu, (oy - H / 2) / ppu; s.pos = Vector((s.x, fy - s.d, s.z)); s.tgt = Vector((s.x, 0, s.z))
    def behind(s, y=0):
        """Where to put an object at depth y so it sits behind the origin on screen."""
        r = (s.d + y - s.fy) / s.d; return (s.x * (1 - r), y, s.z * (1 - r))
def run(shots):
    """scenes3d.py <build dir> <shot|all> <out: video | 1.5,3.0 (seconds, stills)> [percent] [samples]"""
    build, which, what = sys.argv[1:4]; pct = int((sys.argv[4:5] or [100])[0]); spp = int((sys.argv[5:6] or [8])[0]); tm = f'{build}/audio/timings.json'; os.makedirs(f'{build}/3d/cache', exist_ok=True); lib = open(__file__).read()
    for name, (part, build_fn, t0, t1) in shots.items():
        if which not in ('all', name): continue
        L = Lines(tm, part); a, b = t0(L), t1(L); M = reset(); update = build_fn(M, L); sc = bpy.context.scene; r = sc.render
        r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, pct; r.engine = 'CYCLES'; c = sc.cycles; c.samples = spp; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 3; c.use_adaptive_sampling = True; c.adaptive_threshold = .05; r.use_persistent_data = True
        sc.view_settings.view_transform = 'Standard'; r.image_settings.file_format = 'PNG'; base = hashlib.md5((lib + inspect.getsource(build_fn) + f'{pct}/{spp}').encode()).hexdigest()
        def frame(t):
            update(t); bpy.context.view_layer.update()
            k = base + ''.join(f'{o.name}{o.hide_render}{o.get("key", "")}' + ('' if o.hide_render else str([round(x, 4) + 0. for v in o.matrix_world for x in v])) for o in bpy.data.objects)
            fn = os.path.abspath(f'{build}/3d/cache/{hashlib.md5(k.encode()).hexdigest()}.png')
            if not os.path.exists(fn): r.filepath = fn[:-4] + '.part.png'; bpy.ops.render.render(write_still=True); os.rename(r.filepath, fn); return fn, 1
            return fn, 0
        if what != 'video':
            for s in what.split(','): t = float(s); fn, _ = frame(a + t); d = f'{build}/3d/{name}-{t:05.2f}.png'; os.path.exists(d) and os.remove(d); os.link(fn, d); print('still', name, s, flush=True)
            continue
        json.dump({'start': a, 'dur': b - a}, open(f'{build}/3d/{name}.json', 'w')); n = round((b - a) * FPS); lst = []; made = 0; z = time.time()
        for i in range(n):
            fn, new = frame(a + i / FPS); lst.append(fn); made += new
            if i % 30 == 0: print(f'{name} frame {i}/{n}, {made} rendered, {time.time() - z:.0f} s', flush=True)
        with open(f'{build}/3d/{name}.txt', 'w') as f: f.write(''.join(f"file '{x}'\nduration {1 / FPS:.8f}\n" for x in lst))
        out = f'{build}/3d/{name}.mp4'
        assert os.system(f'ffmpeg -v error -y -r {FPS} -f concat -safe 0 -i {build}/3d/{name}.txt -vf fps={FPS},format=yuv420p -frames:v {n} -c:v libx264 -crf 12 -preset medium -g 15 -colorspace bt709 -color_primaries bt709 -color_trc bt709 {out}') == 0
        print('done', out, n, 'frames,', made, 'rendered', flush=True)
