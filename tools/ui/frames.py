#!/usr/bin/env python3
"""The iron the interface is made of: orb holders, seals, slots, borders, sculpted in Blender from simple shapes and the game's own models, under one light, and saved as small pictures.

  /opt/bl/venv/bin/python tools/ui/frames.py <outdir> [samples] [names...]      writes <name>.png; tools/ui/pack.py makes assets/ui/frame/*.webp of them
Light always falls from the upper left, warm, with a cold edge from the lower right. Nothing glows here: what glows is drawn by the page."""
import math, os, random, sys
import bpy
from mathutils import Vector, Matrix, Euler

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48; ONLY = sys.argv[3:]
D = bpy.data


def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = SAMPLES; s.cycles.use_denoising = True; s.cycles.max_bounces = 4; s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.threads_mode = 'FIXED'; s.render.threads = 3
    w = D.worlds.new('w'); s.world = w; w.use_nodes = True; n = w.node_tree; g = n.nodes.new('ShaderNodeTexGradient'); t = n.nodes.new('ShaderNodeTexCoord'); m = n.nodes.new('ShaderNodeMapping'); r = n.nodes.new('ShaderNodeValToRGB'); m.inputs['Rotation'].default_value = (0, 0, math.radians(-125)); m.inputs['Location'].default_value = (.5, 0, 0); n.links.new(t.outputs['Normal'], m.inputs[0]); n.links.new(m.outputs[0], g.inputs[0]); n.links.new(g.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].color = (.03, .04, .07, 1); e[1].color = (.95, .72, .46, 1); e.new(.55).color = (.10, .08, .07, 1); n.links.new(r.outputs[0], n.nodes['Background'].inputs[0]); n.nodes['Background'].inputs[1].default_value = .55
    c = D.cameras.new('c'); c.type = 'ORTHO'; o = D.objects.new('c', c); s.collection.objects.link(o); s.camera = o; o.location = (0, 0, 10)
    for loc, size, p, col in (((-3.2, 3.6, 5), 1.6, 620, (1, .82, .60)), ((3.4, -3.2, 2.2), 1.2, 190, (.42, .58, 1)), ((0, 5.5, 1.2), 2, 120, (1, .62, .36))):
        l = D.lights.new('l', 'AREA'); l.energy = p; l.size = size; l.color = col; q = D.objects.new('l', l); q.location = loc; q.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); s.collection.objects.link(q)
    return s


def matter(kind, seed=0):
    """iron, brass, bone, stone, wood: dark in the hollows, worn bright on the edges."""
    C = dict(iron=((.010, .008, .007), (.075, .058, .048), (.42, .34, .26), .92, .42), brass=((.030, .012, .004), (.34, .17, .055), (.95, .66, .28), 1., .30), bone=((.045, .020, .010), (.42, .31, .19), (.86, .74, .54), 0., .55), stone=((.020, .018, .020), (.20, .19, .20), (.55, .52, .50), 0., .78), plate=((.006, .004, .004), (.026, .017, .014), (.10, .070, .050), .55, .55), red=((.030, .001, .001), (.22, .010, .006), (.52, .07, .03), .35, .34), talon=((.050, .024, .012), (.50, .385, .250), (.88, .78, .60), 0., .46), garnet=((.020, .000, .000), (.105, .003, .002), (.22, .010, .006), 0., .16))[kind]
    m = D.materials.new(kind); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']; g = n.new('ShaderNodeNewGeometry'); ao = n.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .22; ao.samples = 8; tc = n.new('ShaderNodeTexCoord'); n1 = n.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 5.5; n1.inputs['Detail'].default_value = 8; n1.inputs['Roughness'].default_value = .62; n2 = n.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 34; n2.inputs['Detail'].default_value = 4
    for q in (n1, n2): l.new(tc.outputs['Object'], q.inputs['Vector'])
    bev = n.new('ShaderNodeBevel'); bev.inputs['Radius'].default_value = .035; bev.samples = 6; dot = n.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; l.new(bev.outputs[0], dot.inputs[0]); l.new(g.outputs['Normal'], dot.inputs[1]); edge = n.new('ShaderNodeMapRange'); edge.inputs['From Min'].default_value = 1.; edge.inputs['From Max'].default_value = .90; l.new(dot.outputs['Value'], edge.inputs[0])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs['A'].default_value = (*C[0], 1); mix.inputs['B'].default_value = (*C[1], 1); k = n.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 1.7; l.new(ao.outputs['AO'], pw.inputs[0]); rg = n.new('ShaderNodeMapRange'); rg.inputs['From Min'].default_value = .32; rg.inputs['From Max'].default_value = .66; rg.inputs['To Min'].default_value = .45; rg.inputs['To Max'].default_value = 1.35; l.new(n1.outputs[0], rg.inputs[0]); l.new(pw.outputs[0], k.inputs[0]); l.new(rg.outputs[0], k.inputs[1]); l.new(k.outputs[0], mix.inputs['Factor'])
    m2 = n.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.inputs['B'].default_value = (*C[2], 1); k2 = n.new('ShaderNodeMath'); k2.operation = 'MULTIPLY'; l.new(edge.outputs[0], k2.inputs[0]); l.new(rg.outputs[0], k2.inputs[1]); l.new(mix.outputs['Result'], m2.inputs['A']); l.new(k2.outputs[0], m2.inputs['Factor']); l.new(m2.outputs['Result'], b.inputs['Base Color'])
    b.inputs['Metallic'].default_value = C[3]; r = n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7; r.inputs['To Min'].default_value = C[4] - .14; r.inputs['To Max'].default_value = C[4] + .22; l.new(n2.outputs[0], r.inputs[0]); l.new(r.outputs[0], b.inputs['Roughness'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .10 if kind == 'garnet' else .42 if kind == 'talon' else .55 if kind != 'bone' else .3; bp.inputs['Distance'].default_value = .035; add = n.new('ShaderNodeMath'); add.operation = 'MULTIPLY_ADD'; add.inputs[1].default_value = .35; l.new(n2.outputs[0], add.inputs[0]); l.new(n1.outputs[0], add.inputs[2]); l.new(add.outputs[0], bp.inputs['Height']); l.new(bev.outputs[0], bp.inputs['Normal']); l.new(bp.outputs[0], b.inputs['Normal'])
    if kind == 'talon':                                                        # brown and grained at the root, bone towards the tip: told by how far it is from the middle of the ring
        ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; l.new(g.outputs['Position'], ln.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = .93; mr.inputs['From Max'].default_value = 1.13; l.new(ln.outputs['Value'], mr.inputs[0]); mm = n.new('ShaderNodeMix'); mm.data_type = 'RGBA'; mm.inputs['B'].default_value = (.042, .018, .008, 1); l.new(mr.outputs[0], mm.inputs['Factor']); l.new(m2.outputs['Result'], mm.inputs['A']); l.new(mm.outputs['Result'], b.inputs['Base Color'])
    if kind == 'garnet': b.inputs['Coat Weight'].default_value = 1.; b.inputs['Coat Roughness'].default_value = .06
    return m


M = {}
def mat(k): M[k] = M.get(k) or matter(k); return M[k]
def give(o, k, smooth=True):
    o.data.materials.clear(); o.data.materials.append(mat(k))
    for p in o.data.polygons: p.use_smooth = smooth
    return o
def ring(R, r, k='iron', z=0, flat=1., seg=128): bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=seg, minor_segments=20, location=(0, 0, z)); o = bpy.context.object; o.scale.z = flat; return give(o, k)
def spike(p, a, L, r, k='iron', sides=4, tilt=0): bpy.ops.mesh.primitive_cone_add(vertices=sides, radius1=r, radius2=r * .06, depth=L, location=(0, 0, 0)); o = bpy.context.object; o.matrix_world = Matrix.Translation(p) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(math.pi / 2 - tilt, 4, 'Y') @ Matrix.Translation((0, 0, L / 2)); return give(o, k, False)
def ball(p, r, k='iron', flat=1.): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=24, ring_count=14, location=p); o = bpy.context.object; o.scale.z = flat; return give(o, k)
def bar(p, size, k='iron', bevel=.03, turn=0): bpy.ops.mesh.primitive_cube_add(size=1, location=p, rotation=(0, 0, turn)); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False); b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3; return give(o, k)
def curve(pts, r, k='iron', taper=True):
    c = D.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.use_endpoint_u = True; s.order_u = 4
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = max(.08, 1 - i / (len(pts) - 1)) if taper is True else (taper[i] if taper else 1)
    o = D.objects.new('c', c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat(k)); return o
def model(name, p, size, rot=(0, 0, 0), k=None, cut=0.):
    """One of the game's own models, its middle at p, size across; cut: the lowest share of it is sawn off."""
    import bmesh, tempfile
    sys.path.append(os.path.abspath(ROOT)); from tools.forge import glb          # our models lie packed: Blender gets a plain copy
    f = os.path.join(tempfile.gettempdir(), name + '_plain.glb'); open(f, 'wb').write(glb.read(os.path.join(ROOT, 'assets', 'models', name + '.glb')))
    before = set(D.objects); bpy.ops.import_scene.gltf(filepath=f); os.remove(f); new = [o for o in D.objects if o not in before]; mesh = [o for o in new if o.type == 'MESH']; bpy.context.view_layer.update()
    if cut:
        Z = [(o.matrix_world @ v.co).z for o in mesh for v in o.data.vertices]; at = min(Z) + (max(Z) - min(Z)) * cut
        for o in mesh: b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b, geom=[v for v in b.verts if (o.matrix_world @ v.co).z < at], context='VERTS'); b.to_mesh(o.data); b.free()
    P = [o.matrix_world @ v.co for o in mesh for v in o.data.vertices]; lo = Vector([min(q[i] for q in P) for i in range(3)]); hi = Vector([max(q[i] for q in P) for i in range(3)]); c = (lo + hi) / 2; f = size / max(hi - lo); T = Matrix.Translation(p) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Scale(f, 4) @ Matrix.Translation(-c)
    for o in mesh:
        w = o.matrix_world.copy(); o.parent = None; o.modifiers.clear(); o.matrix_world = T @ w
        if k: give(o, k)
    for o in new:
        if o.type != 'MESH': D.objects.remove(o)
    return mesh
def shoot(name, w, h, px, half):
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = w, h; s.camera.data.ortho_scale = half * 2; s.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True); print('wrote', name, w, h, flush=True)


def holder(kind):
    """An orb's holder; the glass (radius .80) stays empty. The picture reaches from -1.32 to 1.32."""
    ring(.91, .115, 'iron', 0, .9); ring(.815, .034, 'brass', .08); ring(1.005, .036, 'brass', .03); rnd = random.Random(4)
    for i in range(16):
        a = i / 16 * math.tau + .196
        if abs((a - math.tau * .75 + math.pi) % math.tau - math.pi) < .62: continue
        ball((math.cos(a) * .90, math.sin(a) * .90, .10), .030, 'brass')
    if kind == 'life':                                                         # a horned skull holds it in its jaw, ribs close round the glass
        for s in (-1, 1):
            curve([(s * .20, -1.00, .22), (s * .52, -1.10, .30), (s * .92, -.98, .26), (s * 1.16, -.62, .20), (s * 1.20, -.20, .16), (s * 1.08, .10, .12)], .105, 'bone')
            for i, (a, L) in enumerate(((-.05, .42), (.30, .40), (.66, .34), (1.0, .26))): q = -math.pi / 2 + s * (1.02 + a); curve([(math.cos(q) * 1.03, math.sin(q) * 1.03, .05), (math.cos(q + s * .06) * 1.10, math.sin(q + s * .06) * 1.10, .20), (math.cos(q + s * .16) * (1.04 - L * .3), math.sin(q + s * .16) * (1.04 - L * .3), .26), (math.cos(q + s * .30) * (1.02 - L * .55), math.sin(q + s * .30) * (1.02 - L * .55), .20)], .034, 'bone')
        model('g_gib_skull', (0, -.94, .46), .80, tuple(map(math.radians, SK)), None, .50)
    else:                                                                      # a stone head of a saint that has wept too long, two folded wings
        for s in (-1, 1):
            for i in range(7): a = -math.pi / 2 + s * (.44 + i * .235); L = .50 - i * .035; curve([(math.cos(a) * 1.0, math.sin(a) * 1.0, .10 + i * .012), (math.cos(a + s * .10) * 1.13, math.sin(a + s * .10) * 1.13, .16), (math.cos(a + s * (.22 + L * .3)) * 1.20, math.sin(a + s * (.22 + L * .3)) * 1.20, .14), (math.cos(a + s * (.30 + L * .55)) * 1.13, math.sin(a + s * (.30 + L * .55)) * 1.13, .08)], .072, 'stone')
        model('t_fallen_head', (.02, -.93, .46), .95, tuple(map(math.radians, HD)), None, .27)
    for a in (math.pi / 2,): spike((0, 1.0, .04), a, .22, .07); ball((0, 1.0, .10), .075, 'brass')


SK = (-80, 10, 0); HD = (-74, 24, 0)                                             # how the skull and the head are turned to face the player
def orb_life(): holder('life'); shoot('orb_life', 640, 640, 0, 1.32)
def orb_mana(): holder('mana'); shoot('orb_mana', 640, 640, 0, 1.32)
def ult():                                                                     # a monstrance of nails; opening .66
    ring(.74, .085, 'iron'); ring(.665, .022, 'brass', .05); ring(.82, .024, 'brass', .03); r = random.Random(2)
    for i in range(24): a = i / 24 * math.tau; big = i % 6 == 0; mid = i % 2 == 0; spike((math.cos(a) * .80, math.sin(a) * .80, 0), a, .46 if big else .30 if mid else .17, .060 if big else .042, 'brass' if big else 'iron', 4)
    for i in range(4): a = i / 4 * math.tau; ball((math.cos(a) * .80, math.sin(a) * .80, .07), .062, 'brass')
    shoot('ult', 448, 448, 0, 1.30)
def mini():                                                                    # the ring round the small map; opening .86
    ring(.93, .066, 'iron', 0, .9); ring(.872, .018, 'brass', .04)
    for i in range(24): a = i / 24 * math.tau; bar((math.cos(a) * .93, math.sin(a) * .93, .062), (.055 if i % 6 else .09, .014, .014), 'brass', .004, a)
    for i in range(4): a = i / 4 * math.tau; spike((math.cos(a) * .97, math.sin(a) * .97, .02), a, .15, .055, 'iron')
    shoot('mini', 448, 448, 0, 1.14)
def seal():                                                                    # a round button: worn coin of iron, hollow for the sign
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=.80, depth=.10, location=(0, 0, -.12)); give(bpy.context.object, 'plate'); ring(.84, .10, 'iron', 0, .8); ring(.745, .018, 'brass', .02)
    for i in range(8): a = i / 8 * math.tau + .39; ball((math.cos(a) * .86, math.sin(a) * .86, .07), .034, 'brass')
    shoot('seal', 224, 224, 0, .98)
def frame(name, W, H, t, corner, px, k='iron', rivets=True, fill=None, line=True):
    """A border to be cut in nine. W, H half sizes, t thickness."""
    for s in (-1, 1): bar((0, s * (H - t / 2), 0), (2 * W, t, t * .9), k, t * .22); bar((s * (W - t / 2), 0, .001), (t, 2 * H, t * .9), k, t * .22)
    if line:
        q = t * 1.05
        for s in (-1, 1): bar((0, s * (H - q), t * .22), (2 * (W - q), t * .20, t * .3), 'brass', t * .07); bar((s * (W - q), 0, t * .22), (t * .20, 2 * (H - q), t * .3), 'brass', t * .07)
    if fill: bar((0, 0, -t * .6), (2 * W - t, 2 * H - t, t * .3), fill, .01)
    for sx in (-1, 1):
        for sy in (-1, 1): corner(sx, sy, W, H, t)
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = px, round(px * H / W); s.camera.data.ortho_scale = 2 * W * 1.04 if W >= H else 2 * H * 1.04; shoot(name, px, round(px * H / W), 0, max(W, H) * 1.04)
def stud(sx, sy, W, H, t): bar((sx * (W - t * .7), sy * (H - t * .7), t * .25), (t * 1.7, t * 1.7, t * .8), 'iron', t * .2, math.pi / 4); ball((sx * (W - t * .7), sy * (H - t * .7), t * .72), t * .34, 'brass', .7)
def horn(sx, sy, W, H, t):                                                     # corners of the great panels: a boss, two thorned curls along the edges
    x, y = sx * (W - t * .8), sy * (H - t * .8); bar((x, y, t * .3), (t * 2.5, t * 2.5, t), 'iron', t * .25, math.pi / 4); ball((x, y, t * .95), t * .55, 'brass', .7)
    for ax, ay in ((1, 0), (0, 1)):
        d = lambda u, v: (x - sx * (u if ax else v), y - sy * (v if ax else u)); L = t * 7
        curve([(*d(t * .8, 0), t * .7), (*d(L * .35, t * .9), t * .9), (*d(L * .7, t * .5), t * .8), (*d(L, -t * .1), t * .5)], t * .30, 'iron')
        for u, w in ((.32, 1.5), (.55, 1.2)): px, py = d(L * u, t * .7); a = math.atan2(-sy * (1 if ax else .25), -sx * (.25 if ax else 1)); spike((px, py, t * .8), a, t * w, t * .22, 'iron')
def slot(): frame('slot', 1, 1, .115, stud, 224, line=True)
def panel(): frame('panel', 1.6, 1.6, .062, horn, 768)
def card(): frame('card', 1.2, 1.2, .050, lambda sx, sy, W, H, t: (bar((sx * (W - t * .7), sy * (H - t * .7), t * .3), (t * 2.0, t * 2.0, t * .8), 'iron', t * .2, math.pi / 4), ball((sx * (W - t * .7), sy * (H - t * .7), t * .8), t * .40, 'brass', .7)), 480)
def btn(): frame('btn', 1.5, .5, .085, stud, 480, fill='red')
def chip(): frame('chip', 1.5, .5, .060, lambda *a: None, 480, fill='plate', line=False)
def rule():                                                                    # a line with a skull in the middle: under headings and place names
    for s in (-1, 1):
        curve([(s * .22, 0, 0), (s * .8, .035, .05), (s * 1.6, -.03, .05), (s * 2.9, 0, 0)], .046, 'iron'); curve([(s * .22, -.10, 0), (s * .6, -.13, .05), (s * 1.0, -.07, .03), (s * 1.5, -.02, 0)], .030, 'brass')
        for i in range(5): spike((s * (.45 + i * .42), .02, .03), math.pi / 2 if i % 2 else -math.pi / 2, .19 - i * .022, .040, 'iron')
    model('g_gib_skull', (0, 0, .16), .40, tuple(map(math.radians, SK)), None, .50); shoot('rule', 960, 128, 0, 3.0)
def boss():                                                                    # the guardian's bar: a long trough, a skull at each end
    bar((0, .15, 0), (6.4, .07, .1), 'iron', .02); bar((0, -.15, 0), (6.4, .07, .1), 'iron', .02); bar((0, .108, .03), (6.3, .014, .04), 'brass', .005); bar((0, -.108, .03), (6.3, .014, .04), 'brass', .005)
    for s in (-1, 1):
        model('g_gib_skull', (s * 3.12, -.02, .3), .44, tuple(map(math.radians, SK)), None, .50)
        for u, a in ((.10, .5), (-.04, .95), (.10, -.5), (-.04, -.95)): spike((s * (3.10 + u), math.copysign(.12, a), .04), (0 if s > 0 else math.pi) + s * a, .28, .05, 'iron')
    shoot('boss', 1440, 144, 0, 3.6)

def rail():                                                                    # a small rail for gauges and sliders: a trough between two wires, held at both ends
    for s in (-1, 1): bar((0, s * .235, 0), (5.7, .085, .16), 'iron', .03); bar((0, s * .180, .05), (5.6, .020, .05), 'brass', .006)
    for s in (-1, 1): bar((s * 2.84, 0, .04), (.20, .60, .24), 'iron', .06); ball((s * 2.84, 0, .17), .085, 'brass', .7); spike((s * 2.92, 0, .03), 0 if s > 0 else math.pi, .22, .075, 'iron')
    shoot('rail', 960, 104, 0, 3.2)
def cell(): frame('cell', 1, 1, .066, lambda sx, sy, W, H, t: (bar((sx * (W - t * .9), sy * (H - t * .9), t * .3), (t * 2.1, t * 2.1, t * .9), 'iron', t * .25, math.pi / 4), ball((sx * (W - t * .9), sy * (H - t * .9), t * .85), t * .42, 'brass', .7)), 224)
def tag():                                                                     # a slip of black iron with a hook at the left and a torn right end: blessings, short notes
    bar((-.10, 0, -.05), (4.9, .84, .10), 'plate', .02)
    for s in (-1, 1): bar((-.10, s * .43, .02), (5.0, .075, .15), 'iron', .025)
    bar((-2.52, 0, .05), (.20, .98, .24), 'iron', .06); ball((-2.52, 0, .20), .095, 'brass', .7)
    for i, (y, L) in enumerate(((.36, .30), (.13, .52), (-.12, .38), (-.35, .24))): spike((2.28, y, .0), 0, L, .125, 'plate' if i % 2 else 'iron', 4)
    shoot('tag', 960, 192, 0, 2.9)
def link():                                                                    # two and a half links of a chain that repeats upward: 1 across, 2 high
    for y in (-1.5, -.5, .5, 1.5):
        if round(y * 2) % 4 in (1, -3): curve([(math.cos(a) * .25, y + math.sin(a) * .66, 0) for a in [i / 20 * math.tau for i in range(21)]], .085, 'iron', None)
        else: bar((0, y, .05), (.15, 1.24, .22), 'iron', .06); bar((0, y, .16), (.05, .9, .06), 'iron', .02)
    s = bpy.context.scene; s.render.resolution_x, s.render.resolution_y = 128, 256; s.camera.data.sensor_fit = 'VERTICAL'; shoot('link', 128, 256, 0, 1.0)
def place():                                                                   # the seal of a place on the map: a thorned coin with a hollow for its sign or its number
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=.66, depth=.12, location=(0, 0, -.10)); give(bpy.context.object, 'plate'); ring(.68, .095, 'iron', 0, .9); ring(.585, .022, 'brass', .04)
    for i in range(8): a = i / 8 * math.tau + math.pi / 2; spike((math.cos(a) * .72, math.sin(a) * .72, 0), a, .27 if i % 2 == 0 else .15, .085 if i % 2 == 0 else .06, 'brass' if i % 2 == 0 else 'iron', 4)
    shoot('place', 192, 192, 0, 1.03)
def nub():                                                                     # what the finger pulls along a rail: a nail's square head
    bar((0, 0, 0), (1.22, 1.22, .34), 'iron', .10, math.pi / 4); bar((0, 0, .16), (.74, .74, .24), 'brass', .09, math.pi / 4); ball((0, 0, .26), .16, 'red', .8); shoot('nub', 160, 160, 0, 1.0)


def claw(a, R, k='bone', reach=.30, r=.062):                                     # a talon rooted outside a ring that bends over it and holds it down; a clasp where it crosses
    P = lambda q, z, t: (math.cos(a + t) * q, math.sin(a + t) * q, z); n = reach / .30; pts = [P(R + .17 * n, -.02, .24 * n), P(R + .185 * n, .10, .15 * n), P(R + .11 * n, .19, .055 * n), P(R - .02, .22, -.012), P(R - .17 * n, .17, -.045 * n), P(R - .30 * n, .06, -.03 * n)]
    curve(pts, r, k, [1.0, 1.12, .95, .72, .42, .06]); bar(P(R + .035, .16, .012), (.085 * n, .20 * n, .19), 'iron', .022, a - .35)
def talon(a, R):                                                               # like claw, but grown: thin where it comes out from under its clasp, thickest over the ring, sharp at the end
    P = lambda q, z, t: (math.cos(a + t) * q, math.sin(a + t) * q, z)
    curve([P(R + .165, .00, .150), P(R + .145, .10, .110), P(R + .085, .185, .050), P(R - .02, .215, -.015), P(R - .15, .180, -.055), P(R - .27, .09, -.055), P(R - .33, .00, -.030)], .058, 'talon', [.50, .78, 1.0, .92, .68, .38, .05])
    bar(P(R + .100, .13, .085), (.21, .115, .13), 'iron', .025, a - .62); bar(P(R + .100, .20, .085), (.17, .022, .05), 'brass', .008, a - .62); ball(P(R + .158, .10, .118), .034, 'brass', .8)
def gem(p, r):                                                                 # a garnet in a ring of gold with four claws
    ball(p, r, 'garnet', .85); bpy.ops.mesh.primitive_torus_add(major_radius=r * 1.02, minor_radius=r * .26, major_segments=32, minor_segments=10, location=(p[0], p[1], p[2] - r * .1)); give(bpy.context.object, 'brass')
    for i in range(4): a = i / 4 * math.tau + math.tau / 8; ball((p[0] + math.cos(a) * r * .92, p[1] + math.sin(a) * r * .92, p[2] + r * .30), r * .24, 'brass')
def stick():                                                                   # what a thumb steers in: a ring held by four talons, a thorn for each way; opening .86
    ring(1.0, .088, 'iron', 0, .95); ring(.905, .022, 'brass', .045); ring(1.090, .020, 'brass', .03); ring(.872, .016, 'iron', .0)
    for i in range(4):
        a = i / 4 * math.tau; spike((math.cos(a) * 1.03, math.sin(a) * 1.03, .05), a, .27, .105, 'brass', 4); gem((math.cos(a) * 1.0, math.sin(a) * 1.0, .10), .055); talon(a + math.tau / 8, 1.0)
        for d in (-.42, -.24, .24, .42): ball((math.cos(a + d) * 1.0, math.sin(a + d) * 1.0, .085), .026, 'brass')
    shoot('stick', 640, 640, 0, 1.34)
def lip():                                                                     # the rounded, notched rim a thumb finds without looking
    ring(.74, .175, 'iron', 0, .95); ring(.575, .026, 'brass', .10); ring(.905, .022, 'brass', .02)
    for i in range(20): a = (i + .5) / 20 * math.tau; bar((math.cos(a) * .79, math.sin(a) * .79, .150), (.19, .040, .05), 'iron', .015, a)
def thumb():                                                                   # the left one: a worn skull in the hollow
    lip(); bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=.60, depth=.08, location=(0, 0, -.10)); give(bpy.context.object, 'plate'); model('g_gib_skull', (0, .02, .20), .86, tuple(map(math.radians, SK)), None, .50); shoot('thumb', 384, 384, 0, .96)
def grip():                                                                    # the right one: open in the middle, the picture of the blow lies in it; opening .57
    lip()
    for i in range(4): a = i / 4 * math.tau + math.tau / 8; claw(a, .66, 'brass', .17, .040)
    shoot('grip', 384, 384, 0, .96)
def socket():                                                                   # a skill beside the thumb: opening .79
    ring(.87, .085, 'iron', 0, .9); ring(.788, .020, 'brass', .04)
    for i in range(4): a = i / 4 * math.tau + math.tau / 8; bar((math.cos(a) * .88, math.sin(a) * .88, .06), (.17, .17, .14), 'iron', .03, a + math.pi / 4); ball((math.cos(a) * .88, math.sin(a) * .88, .15), .048, 'brass', .7)
    shoot('socket', 256, 256, 0, 1.03)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); e = os.environ; SK = tuple(float(v) for v in e.get('SK', '-80,10,0').split(',')); HD = tuple(float(v) for v in e.get('HD', '-74,24,0').split(','))
    for f in (orb_life, orb_mana, ult, mini, seal, slot, panel, card, btn, chip, rule, boss, rail, cell, tag, link, place, nub, stick, thumb, grip, socket):
        if ONLY and f.__name__ not in ONLY: continue
        M.clear(); clean(); f()
