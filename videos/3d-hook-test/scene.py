"""Opening of lesson 2.1 in real 3D. Usage: python scene.py <timings.json> <font.ttf> <out dir> <frames|a-b> [percent] [samples]"""
import bpy, math, sys, json, os, time
from mathutils import Vector
tim, font, out, frames, pct, spp = (sys.argv[1:] + ['100', '32'])[:6] if len(sys.argv) < 7 else sys.argv[1:7]
L = {l['key']: l for l in json.load(open(tim))['parts'][0]['lines']}; FPS = 30
S = lambda k, f=0: (L[k]['start'] + f * (L[k]['end'] - L[k]['start'])) * FPS + 1
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
def lin(h, a=1): return tuple(((c/12.92) if c <= .04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2], 16)/255 for i in (0, 2, 4))) + (a,)
def mat(name, h, rough=.5, metal=0, alpha=1, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(h); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Alpha'].default_value = alpha
    if emit: b.inputs['Emission Color'].default_value = lin(h); b.inputs['Emission Strength'].default_value = emit
    return m
steel = mat('steel', '9FB0C2', .28, .9); plate = mat('plate', 'C3CEDA', .5, .25); wall = mat('wall', 'EEF2F6', .9); tan = mat('rope', 'B8935A', .85)
P, Q, R = mat('P', '6D3FB0', .4, emit=.12), mat('Q', '00776B', .4, emit=.12), mat('R', '17212E', .4)
def flat(name, h):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); e = t.nodes.new('ShaderNodeEmission'); o = t.nodes.new('ShaderNodeOutputMaterial'); e.inputs[0].default_value = lin(h); t.links.new(e.outputs[0], o.inputs[0]); return m
TP, TQ, INK = flat('tP', '6D3FB0'), flat('tQ', '00776B'), flat('tI', '17212E')
fillm = mat('fill', 'B9C6D4', .8, alpha=.45)
def obj(name, data, m=None):
    o = bpy.data.objects.new(name, data); col.objects.link(o)
    if m: data.materials.append(m)
    return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth = len(p.vertices) == 4
    return o
def prim(op, m, bevel=0, **k):
    getattr(bpy.ops.mesh, op)(**k); o = bpy.context.object; o.data.materials.append(m)
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 4
    return o
# wall plate, bolts, shank and ring
prim('primitive_cube_add', plate, .06, location=(-2.55, 0, 0), scale=(.16, .95, 1.35))
for y in (-.62, .62):
    for z in (-.98, .98): prim('primitive_cylinder_add', steel, .03, vertices=6, radius=.17, depth=.16, location=(-2.33, y, z), rotation=(0, math.pi/2, 0))
smooth(prim('primitive_cylinder_add', steel, vertices=64, radius=.17, depth=1.85, location=(-1.45, 0, 0), rotation=(0, math.pi/2, 0)))
prim('primitive_cylinder_add', steel, .03, vertices=6, radius=.36, depth=.26, location=(-2.26, 0, 0), rotation=(0, math.pi/2, 0))
smooth(prim('primitive_torus_add', steel, major_segments=96, minor_segments=32, major_radius=.46, minor_radius=.17, rotation=(math.pi/2, 0, 0)))
prim('primitive_plane_add', wall, size=60, location=(0, 1.5, 0), rotation=(math.pi/2, 0, 0))
# ropes: three twisted strands plus a loop around the ring
def rope(d, length, y):
    d = Vector(d); side = Vector((0, 1, 0)).cross(d); parent = bpy.data.objects.new('rope', None); col.objects.link(parent)
    for k in range(3):
        c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .085; c.bevel_resolution = 5; s = c.splines.new('POLY'); n = int(length * 22); s.points.add(n)
        for i in range(n + 1):
            u = i / n * length; a = u * 6.2 + k * 2 * math.pi / 3; p = d * (u + .58) + side * .085 * math.cos(a) + Vector((0, 1, 0)) * .085 * math.sin(a); s.points[i].co = (*p, 1)
        s.use_smooth = True; obj('strand', c, tan).parent = parent
    c = bpy.data.curves.new('loop', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .12; c.bevel_resolution = 6; s = c.splines.new('POLY'); s.points.add(48); s.use_cyclic_u = True
    for i in range(49):
        a = 2 * math.pi * i / 49; p = d * (.46 + .3 * math.cos(a)) + Vector((0, 1, 0)) * .3 * math.sin(a); s.points[i].co = (*p, 1)
    obj('loop', c, tan).parent = parent
    return parent
rx, rz = rope((1, 0, 0), 9, 0), rope((0, 0, 1), 7, 0)
def key(o, path, vals, idx=-1):
    for f, v in vals:
        if idx >= 0: getattr(o, path)[idx] = v
        else: setattr(o, path, v)
        o.keyframe_insert(path, index=idx, frame=f)
# arrows sit in front of the ropes and grow from the ring
K = .062; FY = -.55
def arrow(name, m, w):
    e = bpy.data.objects.new(name, None); col.objects.link(e); e.location = (0, FY, 0)
    s = smooth(prim('primitive_cylinder_add', m, vertices=48, radius=w, depth=1, location=(0, 0, .5))); s.parent = e
    h = smooth(prim('primitive_cone_add', m, vertices=64, radius1=w * 2.5, depth=w * 6.4)); h.parent = e
    return e, s, h, w * 6.4
def grow(a, deg, L0, f, d=22):
    e, s, h, hl = a; e.rotation_euler = (0, math.radians(90 - deg), 0)
    for fr, u in [(f + d * i / 10, 1 - (1 - i / 10) ** 3) for i in range(11)]:
        ln = max(.001, L0 * u); b = max(.001, ln - hl * min(1, u * 3)); k = max(.001, min(1, u * 3))
        s.scale = (1, 1, b); s.location = (0, 0, b / 2); h.scale = (k, k, k); h.location = (0, 0, b + hl * k / 2)
        for o in (s, h): o.keyframe_insert('scale', frame=fr); o.keyframe_insert('location', frame=fr)
    for o in (s, h): hide(o, f)
def hide(o, on, off=None):
    for fr, v in ((1, True), (max(2, on), False)) + (((off, True),) if off else ()): o.hide_render = v; o.keyframe_insert('hide_render', frame=int(fr))
F = bpy.data.fonts.load(font); texts = []
def text(s, m, p, size, on, off=None):
    c = bpy.data.curves.new(s, 'FONT'); c.body = s; c.font = F; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .012; o = obj(s, c, m); o.location = p; o.rotation_euler = (math.pi / 2, 0, 0); hide(o, on, off)
    for fr, k in ((on, .6), (on + 7, 1.06), (on + 11, 1)): o.scale = (k,) * 3; o.keyframe_insert('scale', frame=fr)
    texts.append(o); return o
f40, f30 = S('h2', .15), S('h3', .15)
grow(arrow('P', P, .1), 0, 40 * K * 1.25, f40); text('40 N', TP, (1.9, FY - .1, -.55), .62, f40 + 14)
grow(arrow('Q', Q, .1), 90, 30 * K * 1.25, f30); text('30 N', TQ, (-.95, FY - .1, 1.55), .62, f30 + 14)
text('how hard?', INK, (4.35, FY, 2.75), .62, S('h4', .1), S('h5')); text('which way?', INK, (4.35, FY, 2.05), .62, S('h4', .6), S('h5'))
text('70 N ?', INK, (4.35, FY, 2.4), .95, S('h5', .1), S('h6'))
bar = prim('primitive_cube_add', mat('no', 'A8246B', .5, emit=.3), .02, location=(4.35, FY - .12, 2.4), scale=(1.45, .02, .055)); bar.rotation_euler = (0, -.2, 0); hide(bar, S('h5', .8), S('h6'))
px, qz = 40 * K * 1.25, 30 * K * 1.25; f = S('h6', .05)
def dash(a, b, m, on):
    a, b = Vector(a), Vector(b); n = int((b - a).length / .3); q = (b - a).to_track_quat('Z', 'Y')
    for i in range(n): o = prim('primitive_cylinder_add', m, vertices=12, radius=.03, depth=.17, location=a + (b - a) * (i + .5) / n); o.rotation_euler = q.to_euler(); hide(o, on + i * 1.2)
dash((px, FY, 0), (px, FY, qz), Q, f); dash((0, FY, qz), (px, FY, qz), P, f)
me = bpy.data.meshes.new('fill'); y = FY + .12; me.from_pydata([(0, y, 0), (px, y, 0), (px, y, qz), (0, y, qz)], [], [(0, 1, 2, 3)]); hide(obj('fill', me, fillm), f + 12)
grow(arrow('R', R, .13), 36.87, 50 * K * 1.25, f + 14, 30); text('50 N', R, (4.45, FY, 2.75), 1.05, S('h6', .35))
# light, world, camera
def area(p, e, s, tgt=(0, 0, .8)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = s; o = obj('a', l); o.location = p; o.rotation_euler = (Vector(tgt) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
area((-5, -7, 8), 620, 4); area((7, -8, 3), 170, 6); area((-1, -2.5, 7), 110, 2)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = lin('EEF2F6'); bg.inputs[1].default_value = .5
cam = bpy.data.cameras.new('c'); cam.lens = 50; co = obj('c', cam); sc.camera = co
t = bpy.data.objects.new('t', None); col.objects.link(t); c = co.constraints.new('TRACK_TO'); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
END = int(S('h6', 1) + 15)
for fr, p, q in ((1, (-3.6, -5.6, 2.2), (-.5, 0, .1)), (S('h2'), (2.6, -13.2, 2.4), (1.75, 0, 1.15)), (END, (2.6, -13.2, 2.4), (1.75, 0, 1.15))):
    co.location = p; t.location = q; co.keyframe_insert('location', frame=fr); t.keyframe_insert('location', frame=fr)
sc.frame_start, sc.frame_end = 1, END; r = sc.render; r.fps = FPS; r.resolution_x, r.resolution_y, r.resolution_percentage = 1920, 1080, int(pct)
r.engine = 'CYCLES'; cy = sc.cycles; cy.samples = int(spp); cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 3; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .05; r.use_persistent_data = True
sc.view_settings.view_transform = 'Standard'; r.image_settings.file_format = 'PNG'; os.makedirs(out, exist_ok=True)
fl = range(*(lambda a, b: (a, b + 1))(*map(int, frames.split('-')))) if '-' in frames else [END if x == 'end' else int(x) for x in frames.split(',')]
if '-' in frames and int(frames.split('-')[1]) > END: fl = range(fl.start, END + 1)
print('END', END, flush=True)
for n in fl:
    fn = f'{out}/{n:04d}.png'
    if os.path.exists(fn): continue
    t0 = time.time(); sc.frame_set(n); r.filepath = fn + '.tmp.png'; bpy.ops.render.render(write_still=True); os.rename(r.filepath, fn); print('frame', n, round(time.time() - t0, 2), flush=True)
