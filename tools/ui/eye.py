#!/usr/bin/env python3
"""The Nailed Eye that opens when Velscour speaks (src/ui/velscour.js): a crown of briar, seven nails, and the lids they drag apart, sculpted in Blender under the lamps of frames.py.

  /opt/bl/venv/bin/python tools/ui/eye.py <outdir> [samples] [frames...]          or, where Blender itself is installed:   blender -b -P tools/ui/eye.py -- <outdir> [samples] [frames...]
  python3 tools/ui/eye.py pack <outdir>                                            lays them out: assets/ui/frame/eye.webp (lids, shut to open) and eye_ball.webp (left the white, right the iris)

Frames: 0 (sewn shut) to 11 (torn open), and 'ball'. The slit, the one light on the eye, the flesh in its corners and the colour of the mood are drawn by the page. The picture reaches from -1.5 to 1.5 across and -1.25 to 1.25 up.
The white fills the whole opening and hardly moves; the iris alone travels, or the eye slides about behind its mask like a coin."""
import math, os, random, sys

HERE = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]; N, W, H, COLS = 12, 480, 400, 4

if A[0] == 'pack':
    from PIL import Image, ImageEnhance, ImageFilter
    OUT = os.path.join(HERE, '../../assets/ui/frame'); w, h = 360, 300; S = Image.new('RGBA', (w * COLS, h * (N // COLS)))
    def fine(f, size):
        a = Image.open(os.path.join(A[1], f + '.png')).convert('RGBA'); al = a.getchannel('A'); c = ImageEnhance.Contrast(ImageEnhance.Brightness(a.convert('RGB')).enhance(1.12)).enhance(1.06); c = Image.merge('RGBA', (*c.split(), al)).resize(size, Image.LANCZOS); al = c.getchannel('A'); c = c.filter(ImageFilter.UnsharpMask(1.1, 50, 2)); c.putalpha(al); return c
    for i in range(N): S.paste(fine(f'lids_{i:02d}', (w, h)), (i % COLS * w, i // COLS * h))
    B = Image.new('RGBA', (512, 256)); B.paste(fine('ball', (256, 256)), (0, 0)); B.paste(Image.open(os.path.join(A[1], 'iris.png')).convert('RGBA').resize((256, 256), Image.LANCZOS), (256, 0))
    for n, im in (('eye', S), ('eye_ball', B)): p = os.path.join(OUT, n + '.webp'); im.save(p, quality=84, method=6, alpha_quality=90); print(n, im.size, os.path.getsize(p))
    sys.exit()

sys.argv = ['frames.py', A[0], A[1] if len(A) > 1 else '64']; sys.path.insert(0, HERE); WANT = A[2:]
import bpy
import numpy as np
from mathutils import Vector, Euler
import frames as F
D = bpy.data; TAU = math.tau; NAILS = [math.pi / 2 + k * TAU / 7 for k in range(7)]; RX, RY = 1.10, .84         # the crown is wider than high


def stuff(name, base, rough, coat=0., sub=0., bump=0., scale=9., dark=None):
    """Flesh and blood: wet, dark in the folds."""
    m = D.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12; b.inputs['Subsurface Weight'].default_value = sub; b.inputs['Subsurface Radius'].default_value = (.12, .03, .02)
    tc = n.new('ShaderNodeTexCoord'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = 9; t.inputs['Roughness'].default_value = .66; l.new(tc.outputs['Object'], t.inputs['Vector'])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs['A'].default_value = (*(dark or [v * .3 for v in base]), 1); mix.inputs['B'].default_value = (*base, 1); r = n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .36; r.inputs['From Max'].default_value = .64; l.new(t.outputs[0], r.inputs[0]); ao = n.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .16; ao.samples = 8; k = n.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; p = n.new('ShaderNodeMath'); p.operation = 'POWER'; p.inputs[1].default_value = 1.6; l.new(ao.outputs['AO'], p.inputs[0]); l.new(p.outputs[0], k.inputs[0]); l.new(r.outputs[0], k.inputs[1]); l.new(k.outputs[0], mix.inputs['Factor']); l.new(mix.outputs['Result'], b.inputs['Base Color'])
    if name == 'flesh':                                                              # bruises, and dark veins under the skin
        out = mix.outputs['Result']
        for sc, lo, hi, col, how in ((2.6, .46, .66, (.050, .018, .042), .72), (0, .0, .035, (.030, .006, .014), .80)):
            if sc: t2 = n.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value = sc; t2.inputs['Detail'].default_value = 3; l.new(tc.outputs['Object'], t2.inputs['Vector']); src = t2.outputs[0]; ends = (0., how)
            else:
                wob = n.new('ShaderNodeTexNoise'); wob.inputs['Scale'].default_value = 4.; add = n.new('ShaderNodeVectorMath'); add.operation = 'MULTIPLY_ADD'; add.inputs[1].default_value = (.35, .35, .35); l.new(tc.outputs['Object'], wob.inputs['Vector']); l.new(wob.outputs[1], add.inputs[0]); l.new(tc.outputs['Object'], add.inputs[2]); t2 = n.new('ShaderNodeTexVoronoi'); t2.feature = 'DISTANCE_TO_EDGE'; t2.inputs['Scale'].default_value = 3.4; l.new(add.outputs[0], t2.inputs['Vector']); src = t2.outputs[0]; ends = (how, 0.)
            r2 = n.new('ShaderNodeMapRange'); r2.inputs['From Min'].default_value = lo; r2.inputs['From Max'].default_value = hi; r2.inputs['To Min'].default_value, r2.inputs['To Max'].default_value = ends; l.new(src, r2.inputs[0]); m2 = n.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.inputs['B'].default_value = (*col, 1); l.new(r2.outputs[0], m2.inputs['Factor']); l.new(out, m2.inputs['A']); out = m2.outputs['Result']
        l.new(out, b.inputs['Base Color'])
    if bump: q = n.new('ShaderNodeBump'); q.inputs['Strength'].default_value = bump; q.inputs['Distance'].default_value = .03; l.new(t.outputs[0], q.inputs['Height']); l.new(q.outputs[0], b.inputs['Normal'])
    return m


def dark(iron):
    """The same iron a third darker, with rust in it: for what lies nearest to the lamp."""
    m = iron.copy(); n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']; src = b.inputs['Base Color'].links[0].from_socket; tc = n.new('ShaderNodeTexCoord'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 14; t.inputs['Detail'].default_value = 6; l.new(tc.outputs['Object'], t.inputs['Vector']); r = n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .46; r.inputs['From Max'].default_value = .62; l.new(t.outputs[0], r.inputs[0]); hue = n.new('ShaderNodeMix'); hue.data_type = 'RGBA'; hue.inputs['A'].default_value = (.62, .58, .55, 1); hue.inputs['B'].default_value = (.62, .30, .15, 1); l.new(r.outputs[0], hue.inputs['Factor']); mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1; l.new(src, mul.inputs['A']); l.new(hue.outputs['Result'], mul.inputs['B']); l.new(mul.outputs['Result'], b.inputs['Base Color']); return m


def near(t, a): return (t - a + math.pi) % TAU - math.pi
def edge(t, o):
    """The rim of the lids at the angle t; o: how far they stand open. Each nail drags its bit of the rim outward."""
    c, s = math.cos(t), math.sin(t); f = abs(s) ** 1.25; shut = -.26 * (1 - c * c) ** .8; y = shut + ((.50 if s > 0 else -.35) * f - shut) * o; x = .80 * c * (1 + .015 * o); d = max(math.exp(-(near(t, a) / .10) ** 2) for a in NAILS) * (.030 + .085 * o)
    return x + c * d * .9, y + (s * d if o > .04 else 0)
def dome(x, y): return math.sqrt(max(0, .90 ** 2 - x * x - y * y * .92)) * .82 + .05


def lids(o):
    rnd = random.Random(7); nt, nv = 336, 40; V, P = [], []; ph = [rnd.uniform(0, TAU) for _ in range(9)]
    for i in range(nt):
        t = i / nt * TAU; ex, ey = edge(t, o); ox, oy = RX * math.cos(t), RY * math.sin(t)
        for j in range(nv):
            v = j / (nv - 1); k = v ** .92; x, y = ex + (ox - ex) * k, ey + (oy - ey) * k; z = dome(x, y) * (1 - v ** 5) - .02; soft = math.sin(math.pi * min(1, v * 1.05)) ** .7
            pull = sum(math.exp(-(near(t, a) / .20) ** 2) * math.cos(near(t, a) * 46) for a in NAILS); z += soft * .036 * pull * o                                 # folds that run to the nails: none before they pull
            up = math.sin(t) > 0; z += soft * .012 * math.sin(v * (17 - 6 * o) + 1.1 * math.sin(t * 3 + ph[0]) + .5 * math.sin(t * 7 + ph[1])); at = (.40 if up else .52) + .03 * math.sin(t * 5 + ph[4]); z -= abs(math.sin(t)) ** .5 * ((.085 if up else .040) * math.exp(-((v - at) / .050) ** 2) - (.030 if up else .012) * math.exp(-((v - at + .13) / .09) ** 2))      # one deep crease in the upper lid, a bag under the lower
            z += soft * .015 * math.sin(t * 31 + ph[2] + v * 9) * math.sin(v * 23 + ph[3]); V.append((x, y, z))
    for i in range(nt):
        for j in range(nv - 1): a, b = i * nv + j, (i + 1) % nt * nv + j; P.append((a, a + 1, b + 1, b))
    m = D.meshes.new('lids'); m.from_pydata(V, [], P); ob = D.objects.new('lids', m); bpy.context.scene.collection.objects.link(ob); m.materials.append(FLESH)
    for q in m.polygons: q.use_smooth = True
    q = ob.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1
    pts = []
    for i in range(121): t = i / 120 * TAU; x, y = edge(t, o); pts.append((x, y, dome(x, y) + .012))
    c = F.curve(pts, .036 + .006 * o, 'iron', [.62 + .38 * abs(math.sin(i * .31)) * abs(math.sin(i * .117 + 1)) + .18 * math.sin(i * .9) ** 2 for i in range(121)]); c.data.materials.clear(); c.data.materials.append(RIM)
    for k, a in enumerate(NAILS):                                                    # seven nails, through the lid and drawn outward
        u = Vector((math.cos(a), math.sin(a) * .92, 0)).normalized(); foot = lambda o: (lambda q: Vector((q[0], q[1], dome(*q) + .02)) + u * .045)(edge(a, o)); head = lambda o: Vector((RX * math.cos(a), RY * math.sin(a), 0)) + u * (-.06 + .30 * o)
        p, q = foot(0), head(0); L = math.hypot((q - p).length, .20); at = foot(o); far = head(o); far.z = at.z + math.sqrt(max(.01, L * L - (far.x - at.x) ** 2 - (far.y - at.y) ** 2)); d = far - at                     # as long shut as open: the head goes .30 out, what is left of the way it rises
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=.022, radius2=.060, depth=L, location=(at + far) / 2); n = bpy.context.object; n.rotation_mode = 'QUATERNION'; n.rotation_quaternion = d.to_track_quat('Z', 'Y'); F.give(n, 'iron', False)
        r2 = random.Random(40 + k); w2 = .088 * r2.uniform(.90, 1.12); q4 = [(sx * w2 * r2.uniform(.82, 1.10), sy * w2 * r2.uniform(.82, 1.10)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; tip = [(x * .26 + r2.uniform(-.012, .012), y * .26 + r2.uniform(-.012, .012)) for x, y in q4]          # a forged head: four hammered faces up to a blunt point, no two alike
        m = D.meshes.new('head'); m.from_pydata([(x * .86, y * .86, -.030) for x, y in q4] + [(x, y, .010 + r2.uniform(-.008, .008)) for x, y in q4] + [(x, y, .062) for x, y in tip], [], [(3, 2, 1, 0)] + [(a + b, a + (b + 1) % 4, a + 4 + (b + 1) % 4, a + 4 + b) for a in (0, 4) for b in range(4)] + [(8, 9, 10, 11)]); h = D.objects.new('head', m); bpy.context.scene.collection.objects.link(h); h.location = far; h.rotation_mode = 'QUATERNION'; h.rotation_quaternion = d.to_track_quat('Z', 'Y') @ Euler((0, 0, r2.uniform(-.35, .35))).to_quaternion(); b = h.modifiers.new('b', 'BEVEL'); b.width = .012; b.segments = 2; m.materials.append(HEAD)
        w = F.ball(far - d.normalized() * .045, .050, 'iron', .7); w.data.materials.clear(); w.data.materials.append(GORE)
        w = F.ball((at.x, at.y, at.z + .01), .052, 'iron', .6); w.data.materials.clear(); w.data.materials.append(GORE)
        run = .10 + .17 * o * (.4 + rnd.random()); g = [(at.x + math.sin(i * 1.3 + k) * .008, at.y - run * i / 5, dome(at.x, at.y - run * i / 5) + .022) for i in range(6)]
        if y > 0 and run > at.y - edge(-a, o)[1] - .1: g = [p for p in g if p[1] > y - .02] or g[:2]                       # no thread hangs across the open eye
        if len(g) > 1: c = F.curve(g, .020, 'iron', [.7, .55, .5, .5, .65, 1.][:len(g)]); c.data.materials.clear(); c.data.materials.append(GORE if k else DULL)


    for k in range(10):                                                               # he had been sewn shut: whole stitches in the first picture, torn ends in every other
        x0 = -.62 + k * .138 + rnd.uniform(-.02, .02)
        if min(abs(x0 - .80 * math.cos(a)) for a in NAILS) < .045: x0 += .055
        ta = math.acos(max(-1, min(1, x0 / .80))); (x1, y1), (x2, y2) = edge(ta, o), edge(-ta, o); lean = rnd.uniform(-.045, .045); hi, lo = Vector((x1 + lean, y1 + .10, 0)), Vector((x2 - lean, y2 - .09, 0))
        for q in (hi, lo): q.z = dome(q.x, q.y) + .012; w = F.ball(q, .024, 'iron', .5); w.data.materials.clear(); w.data.materials.append(GORE)
        if o < .02: g = [hi.lerp(lo, i / 6) for i in range(7)]; g = [(q.x, q.y, dome(q.x, q.y) + .018 + .055 * math.sin(math.pi * i / 6)) for i, q in enumerate(g)]; runs = [g]
        else: runs = [[(q.x + bend * (i / 4) ** 2, q.y + sy * .034 * i, dome(q.x, q.y) + .03 + .02 * math.sin(i)) for i in range(5)] for q, sy, bend in ((hi, -1, rnd.uniform(-.09, .09)), (lo, 1 if k % 2 else -1, rnd.uniform(-.07, .07)))]
        for g in runs: c = F.curve(g, .0165, 'iron', None); c.data.materials.clear(); c.data.materials.append(THREAD)


def crown():
    rnd = random.Random(11)
    for k in range(3):
        pts = []; R = []
        for i in range(145): t = i / 144 * TAU; q = t * 7 + k * TAU / 3; r = 1.02 + .062 * math.sin(q) + .016 * math.sin(t * 13 + k * 2); pts.append((RX * r * math.cos(t), RY * r * math.sin(t) * 1.01, .10 + .072 * math.cos(q))); R.append(.86 + .30 * abs(math.sin(t * 9 + k * 1.7)))
        F.curve(pts, .044, 'iron', R)
    for i in range(46):
        t = i / 46 * TAU + rnd.uniform(-.04, .04)
        if min(abs(near(t, a)) for a in NAILS) < .085: continue
        out = rnd.random() < .80; r = 1.02 + (.07 if out else -.05); a = math.atan2(RX * math.sin(t), RY * math.cos(t)) + rnd.uniform(-.55, .55) + (0 if out else math.pi); low = abs(near(t, -math.pi / 2)) < .46; F.spike((RX * r * math.cos(t), RY * r * math.sin(t), .15), a, rnd.uniform(.17, .30) * (.45 if low else 1) if out else .12, .036, 'iron', 5, rnd.uniform(-.1, .5))


def ball():
    """The eye itself, without its slit: old ivory with too many veins, and apart from it an iris like the inside of a furnace."""
    n = 1024; y, x = np.mgrid[1:-1:n * 1j, -1:1:n * 1j]; r = np.hypot(x, y); a = np.arctan2(y, x); g = np.random.default_rng(5)
    def noise(u, v, k):                                                             # value noise that wraps round the angle
        T = g.random((64, 64)); u = (u * k) % 64; v = (v * k) % 64; i, j = u.astype(int), v.astype(int); f, h = u - i, v - j; f = f * f * (3 - 2 * f); h = h * h * (3 - 2 * h); s = lambda p, q: T[p % 64, q % 64]; return (s(i, j) * (1 - f) + s(i + 1, j) * f) * (1 - h) + (s(i, j + 1) * (1 - f) + s(i + 1, j + 1) * f) * h
    w = a + .22 * (noise(x + 2, y + 2, 5) - .5) + .10 * (noise(x + 2, y + 2, 13) - .5); vein = np.zeros_like(r)
    for k, s, d in ((10.186, .10, .27), (20.372, .16, .40), (40.74, .22, .52)): q = np.abs(noise((w + math.pi) , r * .55 + k, k / 1.0) - .5); vein += np.clip(1 - q / (s * (.25 + r)), 0, 1) ** 2 * np.clip((r - d) / .25, 0, 1)
    for a0 in (.30, 2.62, 3.62, 5.75): q = np.abs((w - a0 - .30 * np.sin(r * 8 + a0 * 3) * r + math.pi) % TAU - math.pi) * r; vein += np.clip(1 - q / (.020 * (.35 + r)), 0, 1) ** 1.3 * np.clip((r - .31) / .10, 0, 1) * 1.2          # four thick ones that reach the iris
    old = np.clip((np.abs(x) - .30) / .45, 0, 1)[..., None]; c = np.stack([.46 - .14 * r, .35 - .15 * r, .22 - .12 * r], -1) * (1 - old) + np.array([.27, .20, .10]) * old; v = np.clip(vein, 0, 1)[..., None] * .85; c = c * (1 - v) + np.array([.23, .010, .008]) * v
    q = np.clip((r - .30) / .16, 0, 1)[..., None]; R = .96; f = r / R; fib = .55 * noise((a + math.pi) * 1.0, f * .30, 20.372) + .45 * noise((a + math.pi), f * .5 + 9, 61.1); fib = np.clip((fib - .28) / .44, 0, 1); glow = np.clip(1 - np.abs(f - .52) / .55, 0, 1)
    iris = np.stack([.10 + .95 * fib * glow + .28 * glow, .012 + .44 * fib * glow ** 1.5 + .07 * glow, .004 + .10 * fib * glow ** 2], -1); iris *= np.clip((1.02 - f) / .16, 0, 1)[..., None] * .92 + .08; k = np.clip((1. - f) / .05, 0, 1)
    lit = np.clip(iris * 1.35 * (1.08 - .30 * (y + x) * .5)[..., None], 0, 1); out = np.where(lit < .0031308, lit * 12.92, 1.055 * lit ** (1 / 2.4) - .055); io = D.images.new('iris', n, n, alpha=True); px = np.ones((n, n, 4), np.float32); px[..., :3] = out[::-1]; px[..., 3] = k[::-1]; io.pixels.foreach_set(px.ravel()); io.filepath_raw = os.path.join(os.path.abspath(A[0]), 'iris.png'); io.file_format = 'PNG'; io.save()
    im = D.images.new('eye', n, n, float_buffer=True); px = np.ones((n, n, 4), np.float32); px[..., :3] = np.clip(c, 0, 1)[::-1]; im.pixels.foreach_set(px.ravel()); im.pack()
    o = F.ball((0, 0, 0), 1., 'iron'); o.modifiers.new('s', 'SUBSURF').render_levels = 2; m = D.materials.new('ball'); m.use_nodes = True; N_ = m.node_tree.nodes; l = m.node_tree.links; b = N_['Principled BSDF']; b.inputs['Roughness'].default_value = .95; b.inputs['Specular IOR Level'].default_value = .05; tc = N_.new('ShaderNodeTexCoord'); mp = N_.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, .5, 1); mp.inputs['Location'].default_value = (.5, .5, 0); t = N_.new('ShaderNodeTexImage'); t.image = im; t.extension = 'EXTEND'
    l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs[0]); l.new(t.outputs[0], b.inputs['Base Color']); l.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .22; o.data.materials.clear(); o.data.materials.append(m)


os.makedirs(A[0], exist_ok=True)
for f in WANT or [*map(str, range(N)), 'ball']:
    F.M.clear(); F.clean(); FLESH = stuff('flesh', (.150, .050, .040), .50, .16, .14, .35, 14., (.030, .009, .010)); DULL = stuff('dull', (.17, .004, .003), .42, .15); HEAD = dark(F.mat('iron')); THREAD = stuff('thread', (.020, .014, .011), .8, 0., 0., .4, 30.); RIM = stuff('rim', (.24, .020, .016), .24, .8, .10, .5, 11., (.055, .004, .004)); GORE = stuff('gore', (.17, .004, .003), .07, 1.)
    if f == 'ball': ball(); F.shoot('ball', 512, 512, 0, 1.02)
    else: lids((int(f) / (N - 1)) ** .9); crown(); F.shoot(f'lids_{int(f):02d}', W, H, 0, 1.5)
