"""What a body from the Studio holds or carries and did not come with: built in Blender, or taken from the game's own models. Each comes twice: heavy to bake from, light to be drawn.
A thing is made standing: its length along +Z of Blender, its grip at the origin, its broad side towards -Y. bodies.py says where it goes: at (metres of the baked body), along (where its upper end points), face (where its broad side looks)."""
import math, os, sys
import numpy as np
import bpy, bmesh
from mathutils import Matrix, Vector, noise
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def stuff(name, dark, light, rough=.8, metal=0., scale=(6, 6, 1.2), bump=.4, stain=None):
    """A material out of noise: two colours, grain along the length, a stain that creeps up from one end."""
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; p = N['Principled BSDF']; g = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; L.new(g.outputs['Object'], mp.inputs[0])
    a = N.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 7; a.inputs['Detail'].default_value = 8; a.inputs['Roughness'].default_value = .65; L.new(mp.outputs[0], a.inputs['Vector']); r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position, r.color_ramp.elements[1].position = .34, .68; r.color_ramp.elements[0].color, r.color_ramp.elements[1].color = (*dark, 1), (*light, 1); L.new(a.outputs['Fac'], r.inputs[0]); out = r.outputs[0]
    if stain:
        col, lo, hi = stain; s = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Object'], s.inputs[0]); b = N.new('ShaderNodeTexNoise'); b.inputs['Scale'].default_value = 9; b.inputs['Detail'].default_value = 5; L.new(g.outputs['Object'], b.inputs['Vector']); q = N.new('ShaderNodeMath'); q.operation = 'MULTIPLY_ADD'; q.inputs[1].default_value, q.inputs[2].default_value = .5, -.25; L.new(b.outputs['Fac'], q.inputs[0]); u = N.new('ShaderNodeMath'); L.new(s.outputs['Z'], u.inputs[0]); L.new(q.outputs[0], u.inputs[1]); k = N.new('ShaderNodeMapRange'); k.inputs['From Min'].default_value, k.inputs['From Max'].default_value = lo, hi; L.new(u.outputs[0], k.inputs['Value']); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(k.outputs[0], x.inputs['Factor']); L.new(out, x.inputs[6]); x.inputs[7].default_value = (*col, 1); out = x.outputs[2]
    L.new(out, p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .012; L.new(a.outputs['Fac'], b.inputs['Height']); L.new(b.outputs[0], p.inputs['Normal']); return m


WOOD = lambda **k: stuff('birch', (.035, .024, .016), (.17, .125, .085), .82, 0, **k)
IRON = lambda **k: stuff('iron', (.018, .017, .017), (.10, .088, .078), .5, .75, scale=(4, 4, 4), bump=.3, **k)


def tube(b, pts, rad, n, cap=True, mat=0, flat=1.):
    """A round thing along a line of points; flat < 1 makes it an oval."""
    P = [Vector(p) for p in pts]; rings = []; up = Vector((0, 1, 0))
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); u = (up - d * up.dot(d)); u = u.normalized() if u.length > 1e-4 else Vector((1, 0, 0)); v = d.cross(u); rings.append([b.verts.new(p + (u * math.cos(a) * flat + v * math.sin(a)) * rad[i]) for a in (2 * math.pi * k / n for k in range(n))])
    for r, s in zip(rings, rings[1:]):
        for k in range(n): f = b.faces.new((r[k], r[(k + 1) % n], s[(k + 1) % n], s[k])); f.material_index = mat; f.smooth = True
    if cap:
        for r, w in ((rings[0], -1), (rings[-1], 1)): f = b.faces.new(r if w < 0 else r[::-1]); f.material_index = mat
    return rings


def slab(b, outline, thick, mat=0, bevel=.25):
    """A board: an outline (x, z), as thick as said, thinner towards its edge."""
    c = sum((Vector((x, z)) for x, z in outline), Vector((0, 0))) / len(outline); L = []
    for y, k in ((-.5, 1 - bevel), (0, 1), (.5, 1 - bevel)): L.append([b.verts.new((c.x + (x - c.x) * k, y * thick, c.y + (z - c.y) * k)) for x, z in outline])
    n = len(outline)
    for r, s in zip(L, L[1:]):
        for k in range(n): f = b.faces.new((r[k], r[(k + 1) % n], s[(k + 1) % n], s[k])); f.material_index = mat; f.smooth = True
    caps = []
    for r, w in ((L[0], 1), (L[-1], -1)): f = b.faces.new(r if w > 0 else r[::-1]); f.material_index = mat; f.normal_update(); caps.append(f)
    for f in bmesh.ops.triangulate(b, faces=caps)['faces']: f.material_index = mat


def crook(h0, h1, k=1.): return [(math.sin(z * 2.1) * .012 * k, math.sin(z * 3.3 + 1) * .010 * k, z) for z in np.linspace(h0, h1, 14)]


def peel(b):
    """The baker's shovel she pushes them in with: a crooked birch pole, a charred blade, two iron bands."""
    P = crook(-.95, 1.25); tube(b, P, np.linspace(.021, .027, 14), 9, mat=0); w, z0, z1 = .15, 1.17, 1.72; o = [(-.035, z0)] + [(-w * s, z0 + (z1 - z0) * t) for s, t in ((.62, .16), (.96, .34), (1, .6), (.93, .86), (.55, .985))] + [(w * s, z0 + (z1 - z0) * t) for s, t in ((.42, 1.0), (.90, .88), (1, .62), (.94, .32), (.6, .15))] + [(.035, z0)]; slab(b, o[::-1], .030, 1)
    for z in (1.10, 1.21): x, y = np.interp(z, [p[2] for p in P], [p[0] for p in P]), np.interp(z, [p[2] for p in P], [p[1] for p in P]); tube(b, [(x, y, z - .018), (x, y, z + .018)], [.034, .034], 10, mat=2)
    return [WOOD(stain=((.018, .015, .014), .55, 1.25)), stuff('charred', (.010, .009, .009), (.060, .048, .042), .9, 0, scale=(9, 9, 2), bump=.8), IRON()]


OLDGOLD = lambda **k: stuff('oldgilt', (.022, .012, .006), (.27, .165, .055), .50, .80, scale=(9, 9, 9), bump=.6, **k)
GOLD = lambda **k: stuff('gilt', (.075, .040, .012), (.42, .27, .085), .42, .85, scale=(5, 5, 5), bump=.35, **k)
BONE = lambda **k: stuff('bone', (.16, .12, .075), (.55, .46, .33), .7, 0, scale=(7, 7, 2), bump=.5, **k)
turned = lambda b, prof, n=14, mat=0, x=0., y=0.: tube(b, [(x, y, z + i * 1e-4) for i, (r, z) in enumerate(prof)], [max(r, .002) for r, z in prof], n, mat=mat)          # off the lathe: (radius, height)
wound = lambda P, r, turns, z0, z1, n: [(np.interp(z, [p[2] for p in P], [p[0] for p in P]) + r * math.cos(2 * math.pi * turns * k / n), np.interp(z, [p[2] for p in P], [p[1] for p in P]) + r * math.sin(2 * math.pi * turns * k / n), z) for k, z in enumerate(np.linspace(z0, z1, n + 1))]


def thorns(b, line, long, every, mat, seed=3):
    g = np.random.default_rng(seed)
    for i in range(1, len(line) - 1, every): p = Vector(line[i]); d = (Vector(line[i + 1]) - Vector(line[i - 1])).normalized(); s = Vector(g.normal(size=3)); s = (s - d * s.dot(d)).normalized(); l = long * g.uniform(.6, 1.2); tube(b, [p, p + s * l * .5 + d * l * .1, p + s * l + d * l * .35], [long * .22, long * .13, .001], 4, mat=mat)


def crozier(b, low=-1.05, old=0):
    """The bishop's crook, and it was somebody's once: black pole, gilt knob, a scroll with a hook in it. low: where the pole ends below the hand; old: the gilt nearly gone."""
    P = crook(low, .95, .5); tube(b, P, [.022] * 14, 10, mat=0); turned(b, [(.030, .90), (.040, .93), (.026, .96), (.052, 1.0), (.058, 1.03), (.050, 1.06), (.026, 1.10), (.036, 1.13), (.024, 1.16)], 12, 1); turned(b, [(.004, low - .12), (.016, low - .05), (.027, low + .01), (.027, low + .05)], 9, 1)
    a = np.linspace(0, 1, 34); L = [(0, 0, 1.14), (.004, 0, 1.24)] + [(.165 - (.165 - .118 * u) * math.cos(u * 8.6) + .02 * u, 0, 1.33 + (.170 - .120 * u) * math.sin(u * 8.6)) for u in a]; tube(b, L, [.024, .024, *np.linspace(.024, .010, 34)], 8, mat=1)
    for i in range(4, 24, 3): p = Vector(L[i]); c = Vector((.17, 0, 1.33)); d = (p - c).normalized(); tube(b, [p, p + d * .035, p + d * .060 + Vector((0, 0, .012))], [.015, .013, .002], 5, mat=1)
    return [stuff('ebony', (.010, .008, .008), (.055, .040, .030), .6, 0, bump=.4), OLDGOLD() if old else GOLD()]


def censer(b, old=0):
    """Three chains, a pierced lid, a pot of coals. It is made hanging: along points down."""
    n = 9; q = .040
    for i in range(n): c = Vector((0, 0, .02 + i * q)); e = i % 2; tube(b, [c + Vector(((.013 * math.cos(t)) * e, (.013 * math.cos(t)) * (1 - e), .026 * math.sin(t))) for t in np.linspace(0, 2 * math.pi, 9)], [.0048] * 9, 4, mat=0)
    z = .02 + n * q; tube(b, [(.030 * math.cos(t), .030 * math.sin(t), z) for t in np.linspace(0, 2 * math.pi, 11)], [.007] * 11, 5, mat=1)
    for k in range(3): t = k * 2.0944; tube(b, [(.03 * math.cos(t), .03 * math.sin(t), z), (.075 * math.cos(t), .075 * math.sin(t), z + .13), (.108 * math.cos(t), .108 * math.sin(t), z + .27)], [.0055] * 3, 5, mat=0)
    turned(b, [(.004, z + .06), (.012, z + .075), (.020, z + .09), (.010, z + .11), (.030, z + .13), (.052, z + .17), (.090, z + .215), (.110, z + .25), (.114, z + .262)], 14, 1); turned(b, [(.100, z + .258), (.102, z + .285)], 14, 2); turned(b, [(.112, z + .280), (.118, z + .30), (.108, z + .35), (.075, z + .40), (.030, z + .425), (.024, z + .445), (.055, z + .462), (.050, z + .472)], 14, 1)
    for k in range(6): t = k * 1.0472 + .5; tube(b, [(.107 * math.cos(t), .107 * math.sin(t), z + .30), (.127 * math.cos(t), .127 * math.sin(t), z + .325), (.104 * math.cos(t), .104 * math.sin(t), z + .352)], [.010, .013, .008], 5, mat=2)
    return [IRON(), OLDGOLD() if old else GOLD(), stuff('coals', (.85, .16, .02), (1., .48, .10), .9, 0, scale=(20, 20, 20), bump=.5)]


def greataxe(b, low=-.85):
    """The gardener's axe: he was sent in with it to cut the hedge back, and the hedge has it now."""
    P = crook(low, 1.15, 1.6); tube(b, P, np.linspace(.026, .032, 14), 9, mat=0)
    for s in (1, -1): o = [(s * .03, .74), (s * .10, .77), (s * .20, .72), (s * .33, .60), (s * .40, .66), (s * .425, .78), (s * .42, .92), (s * .385, 1.04), (s * .32, 1.12), (s * .20, 1.01), (s * .10, .96), (s * .03, .98)]; slab(b, o if s > 0 else o[::-1], .050, 1, bevel=.10)
    turned(b, [(.034, .70), (.050, .72), (.052, .99), (.036, 1.02)], 10, 1); tube(b, [(0, 0, 1.12), (0, 0, 1.2), (.0, 0, 1.36)], [.03, .022, .002], 6, mat=1); L = wound(P, .040, 4.5, max(-.60, low + .1), .72, 46); tube(b, L, [.011] * 47, 5, mat=2); thorns(b, L, .045, 3, 2)
    return [WOOD(), stuff('rust', (.030, .018, .013), (.19, .105, .060), .72, .45, scale=(5, 5, 5), bump=.6), stuff('briar', (.012, .012, .008), (.060, .055, .030), .85, 0, scale=(9, 9, 3), bump=.6)]


def oathsword(b):
    """Longer than a man, notched by everybody who was owed something; its guard is two antlers."""
    e = [(.052, .16), (.047, .34), (.050, .52), (.040, .58), (.047, .62), (.044, .86), (.045, 1.02), (.034, 1.06), (.041, 1.10), (.037, 1.32), (.026, 1.50), (.002, 1.64)]; slab(b, [(x, z) for x, z in e] + [(-x * (.86 if i % 4 == 2 else 1), z + (.03 if i % 4 == 2 else 0)) for i, (x, z) in reversed(list(enumerate(e[:-1])))], .022, 0, bevel=.55)
    tube(b, [(0, 0, -.22), (0, 0, .16)], [.019, .022], 9, mat=1); L = wound([(0, 0, -.2), (0, 0, .15)], .0225, 9, -.20, .13, 54); tube(b, L, [.0045] * 55, 4, mat=1); turned(b, [(.010, -.31), (.030, -.29), (.036, -.26), (.028, -.23), (.018, -.215)], 9, 0)
    for s in (1, -1):
        A = [(0, 0, .15), (s * .08, .004, .155), (s * .16, .010, .18), (s * .22, .006, .24), (s * .25, -.004, .32)]; tube(b, A, [.024, .020, .017, .012, .002], 7, mat=2)
        for i, h in ((2, .10), (3, .07)): p = Vector(A[i]); tube(b, [p, p + Vector((-s * .005, .012, h * .6)), p + Vector((-s * .02, .016, h))], [.013, .009, .001], 5, mat=2)
    return [IRON(stain=((.10, .045, .022), 1.15, .35)), stuff('grip', (.014, .010, .009), (.075, .045, .030), .85, 0, scale=(9, 9, 9)), BONE()]


def mothstaff(b):
    """A processional staff with a moon for a head; two candles have burned down on it."""
    P = crook(-1.05, 1.05, .7); tube(b, P, [.020] * 14, 9, mat=0); turned(b, [(.026, .96), (.038, .99), (.026, 1.02), (.046, 1.06), (.026, 1.10)], 10, 1); C = Vector((0, 0, 1.42)); a = np.linspace(-1.25 * math.pi + math.pi * .5 + .35, .75 * math.pi + math.pi * .5 - .35, 25)[::-1]; L = [C + Vector((.27 * math.cos(t - .5 * math.pi + math.pi * .5), 0, .27 * math.sin(t))) for t in np.linspace(math.pi * .5 + .55, math.pi * 2.5 - .55, 25)]
    tube(b, L, [.004 + .034 * math.sin(math.pi * i / 24) for i in range(25)], 7, mat=1, flat=.55); tube(b, [(0, 0, 1.08), (0, 0, 1.17)], [.028, .020], 8, mat=1)
    for s in (1, -1):
        o = [(s * .012, 1.30), (s * .07, 1.27), (s * .13, 1.33), (s * .17, 1.45), (s * .15, 1.53), (s * .08, 1.50), (s * .012, 1.42)]; slab(b, o if s > 0 else o[::-1], .012, 2, bevel=.2); x = s * .19; turned(b, [(.026, 1.225), (.030, 1.24), (.024, 1.26), (.022, 1.33), (.018, 1.36), (.004, 1.375)], 8, 3, x=x)
    tube(b, [(0, 0, 1.15), (0, 0, 1.30), (0, 0, 1.46), (0, 0, 1.52)], [.014, .022, .018, .004], 7, mat=2)
    return [stuff('grey', (.050, .044, .036), (.24, .21, .17), .85, 0), GOLD(stain=((.055, .050, .042), 1.55, 1.15)), BONE(), stuff('wax', (.42, .35, .22), (.74, .66, .48), .5, 0, scale=(5, 5, 5), bump=.3)]


def halberd(b):
    """What the knights of the green court stood guard with: an ash pole, a long bill, a hook, moss where the hand never comes."""
    P = crook(-1.15, 1.30, .8); tube(b, P, np.linspace(.024, .027, 14), 9, mat=0); turned(b, [(.030, .86), (.044, .88), (.042, 1.26), (.030, 1.30)], 9, 1)
    o = [(.035, .90), (.12, .87), (.22, .80), (.31, .82), (.36, .93), (.375, 1.07), (.35, 1.22), (.28, 1.36), (.20, 1.33), (.11, 1.24), (.035, 1.20)]; slab(b, o, .036, 1, bevel=.12)
    slab(b, [(-.035, .96), (-.035, 1.16), (-.12, 1.14), (-.20, 1.08), (-.27, .97), (-.31, .83), (-.22, .93), (-.12, .98)], .036, 1, bevel=.14); tube(b, [(0, 0, 1.26), (0, 0, 1.36), (0, 0, 1.54), (0, 0, 1.92)], [.034, .038, .030, .001], 6, mat=1, flat=.5); turned(b, [(.004, -1.32), (.018, -1.22), (.028, -1.12), (.028, -1.06)], 8, 1)
    L = wound(P, .034, 3.2, .34, .84, 26); tube(b, L, [.012] * 27, 5, mat=2); g = np.random.default_rng(5)
    for i in range(7): x, y, z = L[3 + 3 * i]; l = g.uniform(.05, .11); tube(b, [(x, y, z), (x * 1.5, y * 1.5, z - l * .4), (x * 1.6 + .01, y * 1.6, z - l)], [.012, .010, .001], 4, mat=2)
    return [WOOD(stain=((.030, .040, .012), .30, .95)), IRON(stain=((.030, .042, .014), 1.05, .80)), stuff('moss', (.018, .026, .008), (.085, .115, .035), .95, 0, scale=(12, 12, 12), bump=.9)]


def thighsabre(b):
    """His own thigh bone, a ship's cutlass wedged into its end and wound with tarred line; the knob is the pommel."""
    tube(b, [(-.012, 0, -.30), (-.006, 0, -.22), (0, 0, -.12), (.004, 0, .05), (0, 0, .20), (-.004, 0, .30)], [.036, .030, .025, .024, .030, .036], 9, mat=0)
    for x, y, z, r in ((-.040, .010, -.335, .044), (.026, -.006, -.325, .036), (.030, 0, .325, .036), (-.032, 0, .335, .038)): turned(b, [(.004, z - r), (r * .8, z - r * .6), (r, z), (r * .8, z + r * .6), (.004, z + r)], 9, 0, x=x, y=y)
    e = [(-.040, .26), (-.045, .55), (-.030, .85), (.020, 1.15), (.110, 1.42), (.215, 1.60), (.175, 1.40), (.135, 1.22), (.150, 1.16), (.105, 1.05), (.070, .80), (.055, .55), (.050, .26)]; slab(b, e[::-1], .024, 1, bevel=.42); tube(b, wound([(0, 0, .2), (0, 0, .42)], .046, 7, .22, .40, 49), [.0085] * 50, 5, mat=2)
    tube(b, [(.03, 0, .27), (.12, 0, .22), (.150, 0, .06), (.125, 0, -.12), (.05, 0, -.24)], [.016, .015, .014, .014, .012], 6, mat=1, flat=1.6); return [BONE(), IRON(stain=((.10, .050, .024), .95, .30)), stuff('tar', (.010, .008, .007), (.055, .042, .032), .75, 0, scale=(20, 20, 20), bump=.7)]


def anchor(b, links=4):
    """A ship's anchor, and he swings it by the shank: two flukes, an oak stock, shells, a few links of what held it."""
    tube(b, [(0, 0, -.62), (0, 0, -.30), (0, 0, .30), (0, 0, .90), (0, 0, 1.30)], [.034, .032, .034, .046, .062], 8, mat=0)
    for s in (1, -1):
        A = [(s * .60 * math.sin(a), 0, .74 + .58 * math.cos(a)) for a in np.linspace(0, 1.62, 10)]; tube(b, A, np.linspace(.066, .036, 10), 7, mat=0); T = Vector(A[-1]); o = [(s * .52, .66), (s * .66, .84), (s * .70, .60), (s * .66, .42), (s * .60, .30), (s * .49, .46)]; slab(b, o if s > 0 else o[::-1], .085, 0, bevel=.35)
    tube(b, [(0, -.40, -.42), (0, -.22, -.42), (0, 0, -.42), (0, .22, -.42), (0, .40, -.42)], [.030, .044, .052, .044, .030], 7, mat=1)
    for y in (-.24, .24): tube(b, [(0, y - .02, -.42), (0, y + .02, -.42)], [.052, .052], 8, mat=0)
    tube(b, [(.075 * math.cos(a), 0, -.68 + .075 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 13)], [.016] * 13, 5, mat=0)
    for i in range(links): c = Vector((.01 * i, .02 * i, -.79 - i * .085)); e = i % 2; tube(b, [c + Vector((.030 * math.cos(q) * (1 - e), .030 * math.cos(q) * e, .056 * math.sin(q))) for q in np.linspace(0, 2 * math.pi, 9)], [.011] * 9, 4, mat=0)
    g = np.random.default_rng(8)
    for i in range(16): a = g.uniform(-1.5, 1.5); r = g.uniform(.018, .034); p = Vector((.60 * math.sin(a), g.choice([-1, 1]) * .045, .74 + .58 * math.cos(a))) if i < 11 else Vector((g.choice([-1, 1]) * .036, g.uniform(-.02, .02), g.uniform(.35, 1.1))); turned(b, [(r, p.z - .012), (r * .8, p.z + .010), (r * .3, p.z + .018)], 6, 2, x=p.x, y=p.y)
    return [stuff('searust', (.022, .014, .011), (.17, .085, .045), .8, .35, scale=(5, 5, 5), bump=.8), WOOD(), stuff('shell', (.13, .125, .10), (.42, .40, .33), .85, 0, scale=(12, 12, 12), bump=.6)]


def stormlamp(b):
    """The light he shows to ships. It is made hanging: along points down."""
    tube(b, [(.055 * math.cos(a), 0, .055 + .055 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 13)], [.0085] * 13, 5, mat=0); turned(b, [(.006, .105), (.018, .115), (.022, .15), (.050, .165), (.110, .215), (.118, .235), (.085, .245)], 10, 0); turned(b, [(.070, .24), (.086, .30), (.090, .38), (.080, .47), (.070, .50)], 10, 1); turned(b, [(.082, .492), (.112, .505), (.116, .53), (.098, .60), (.060, .635), (.004, .64)], 10, 0)
    for k in range(5): a = k * 1.2566; c, s = math.cos(a), math.sin(a); tube(b, [(.105 * c, .105 * s, .225), (.116 * c, .116 * s, .37), (.105 * c, .105 * s, .515)], [.0075] * 3, 4, mat=0)
    for z in (.31, .43): tube(b, [(.113 * math.cos(a), .113 * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 13)], [.006] * 13, 4, mat=0)
    return [IRON(stain=((.040, .058, .046), .25, .60)), stuff('lamplight', (.75, .80, .30), (1., .96, .62), .3, 0, scale=(5, 5, 5), bump=.1)]


def slate(b):
    """The board he keeps the count on, and it has an edge: slate in an oak frame, on a pole."""
    P = crook(-.70, .80, .8); tube(b, P, np.linspace(.024, .030, 14), 8, mat=0); slab(b, [(-.21, .52), (.23, .50), (.25, 1.20), (.235, 1.34), (.06, 1.40), (-.19, 1.36)], .034, 1, bevel=.03)
    for p, q in (((-.22, .50), (-.20, 1.38)), ((.24, .48), (.255, 1.22)), ((-.24, .52), (.26, .50))): tube(b, [(p[0], 0, p[1]), ((p[0] + q[0]) / 2 + .004, 0, (p[1] + q[1]) / 2), (q[0], 0, q[1])], [.026] * 3, 5, mat=0)
    for z in (.56, .74): tube(b, [(-.045, -.030, z), (.045, -.030, z + .01), (.045, .030, z), (-.045, .030, z), (-.045, -.030, z)], [.008] * 5, 4, mat=2)
    for side in (-1, 1):
        for r in range(4):
            z = .86 + r * .125; n = (5, 5, 5, 3)[r]
            for k in range(min(n, 4)): x = -.15 + k * .055 + .12 * (r % 2); tube(b, [(x, side * .0175, z), (x + .006, side * .0185, z + .085)], [.0055, .0045], 4, mat=3, cap=False)
            if n > 4: x = -.17 + .12 * (r % 2); tube(b, [(x, side * .019, z + .015), (x + .215, side * .019, z + .07)], [.0055, .0045], 4, mat=3, cap=False)
    return [WOOD(stain=((.020, .024, .012), 1.3, .55)), stuff('slatestone', (.016, .018, .020), (.075, .080, .088), .7, 0, scale=(3, 3, 9), bump=.5), stuff('cord', (.045, .035, .022), (.16, .13, .085), .9, 0), stuff('chalk', (.42, .42, .40), (.72, .72, .69), .95, 0)]


def spade(b):
    """A gravedigger's long spade; its edge is worn crooked, and nothing about it is at a right angle."""
    P = crook(-1.05, .95, 1.5); tube(b, P, np.linspace(.023, .028, 14), 8, mat=0); tube(b, [(-.105, 0, -1.09), (-.05, 0, -1.075), (0, 0, -1.07), (.05, 0, -1.065), (.105, 0, -1.05)], [.018, .021, .023, .021, .018], 7, mat=0); turned(b, [(.028, .72), (.036, .74), (.038, .98), (.044, 1.02)], 9, 1)
    slab(b, [(-.045, .98), (.045, .97), (.155, 1.00), (.165, 1.22), (.150, 1.42), (.085, 1.53), (.010, 1.60), (-.060, 1.55), (-.135, 1.40), (-.150, 1.20), (-.140, 1.02)], .024, 1, bevel=.10); tube(b, [(0, -.016, .98), (.003, -.020, 1.15), (.004, -.012, 1.34)], [.026, .018, .003], 6, mat=1); tube(b, [(0, .016, .98), (.003, .020, 1.15), (.004, .012, 1.34)], [.026, .018, .003], 6, mat=1)
    for z in (-.30, -.24, .36): x, y = np.interp(z, [p[2] for p in P], [p[0] for p in P]), np.interp(z, [p[2] for p in P], [p[1] for p in P]); tube(b, [(x, y, z - .012), (x, y, z + .012)], [.032, .032], 9, mat=2)
    return [WOOD(), IRON(stain=((.060, .036, .018), 1.20, 1.48)), GOLD()]


def feller(b, low=-.95):
    """The axe he came with. The handle has taken root in him since, and the blade has bark on its cheeks."""
    P = [(.05 * math.sin((z + .95) * 1.35) * (1 if z > -.4 else 1.0), .012 * math.sin(z * 4), z) for z in np.linspace(low, 1.22, 16)]; tube(b, P, np.linspace(.034, .040, 16), 9, mat=0); x0 = P[-3][0]
    o = [(x0 + .02, .86), (x0 + .14, .87), (x0 + .28, .78), (x0 + .44, .62), (x0 + .52, .66), (x0 + .565, .82), (x0 + .57, 1.00), (x0 + .53, 1.18), (x0 + .46, 1.31), (x0 + .36, 1.22), (x0 + .24, 1.12), (x0 + .12, 1.10), (x0 + .02, 1.13)]; slab(b, o, .070, 1, bevel=.12); slab(b, [(x0 - .02, .88), (x0 - .02, 1.12), (x0 - .15, 1.10), (x0 - .17, 1.0), (x0 - .15, .90)], .095, 1, bevel=.10); turned(b, [(.044, .84), (.058, .86), (.058, 1.14), (.044, 1.16)], 9, 1, x=x0)
    for k, (tw, z0, z1, r) in enumerate(((2.6, -.70, .80, .014), (-2.1, -.55, .84, .011), (1.7, .10, .82, .012))): L = wound(P, .043, tw, max(z0, low + .06), z1, 30); L = [Vector(p) + Vector((.006 * math.sin(i * 1.7 + k), .006 * math.cos(i * 2.1), 0)) for i, p in enumerate(L)]; tube(b, L, np.linspace(r, r * .55, 31), 5, mat=2)
    for k in range(5): z = .90 + .055 * k; s = 1 if k % 2 else -1; tube(b, [(x0 + .01, s * .045, z), (x0 + .13, s * .046, z + .015 * (k - 2)), (x0 + .24 + .02 * k, s * .040, z + .035 * (k - 2)), (x0 + .32 + .02 * k, s * .028, z + .05 * (k - 2))], [.013, .011, .008, .001], 4, mat=2)
    return [WOOD(), stuff('axerust', (.026, .018, .014), (.155, .10, .068), .7, .5, scale=(5, 5, 5), bump=.7), stuff('root', (.022, .014, .009), (.105, .070, .042), .9, 0, scale=(9, 9, 3), bump=.8)]

# ---- grown onto a beast: these are told in metres of the body itself (x to its left, y up, z forward) and find its skin by rays. In the book: at=(0, 0, 0), along=(0, 1, 0), args=dict(...), bone='root' (each piece goes with
# the skin it stands in) or bone='skin' (every point goes with the skin under it).
SKIN = None
B_ = lambda p: Vector((p[0], -p[2], p[1])); G_ = lambda v: np.array([v[0], v[2], -v[1]])


def ray(p, d):
    """Where a line from p along d meets the skin, and how the skin lies there."""
    q = SKIN.ray_cast(B_(p), B_(d).normalized()); return (G_(q[0]), G_(q[1])) if q[0] is not None else None


KINDS = dict(bone=lambda: BONE(), iron=lambda: IRON(), gilt=lambda: GOLD(), rope=lambda: stuff('rope', (.050, .030, .016), (.30, .20, .105), .9, 0, scale=(9, 9, 22), bump=.9), salt=lambda: stuff('salt', (.16, .24, .36), (.66, .80, .95), .22, 0, scale=(5, 5, 2), bump=.3), moon=lambda: stuff('moon', (.20, .46, 1.), (.48, .76, 1.), .35, 0, scale=(4, 4, 2), bump=.25),
    ember=lambda: stuff('ember', (.62, .10, .01), (1., .42, .06), .7, 0, scale=(6, 6, 2), bump=.5), sun=lambda: stuff('sun', (.70, .20, .02), (1., .58, .12), .5, .2, scale=(5, 5, 5), bump=.5), hide=lambda: stuff('hide', (.030, .022, .018), (.135, .10, .080), .88, 0, scale=(9, 9, 4), bump=.7), wax=lambda: stuff('wax', (.34, .25, .13), (.68, .58, .39), .55, 0, scale=(5, 5, 2), bump=.5), rust=lambda: stuff('rust', (.035, .014, .008), (.24, .095, .035), .85, .35, scale=(7, 7, 7), bump=.7))


def spikes(b, rows, mat='bone', sides=6, seed=1):
    """Rows of horns out of the skin: from (x, z) to (x, z), how many, how long at the start, middle and end, how thick, how far they lean back, and from which side the skin is looked for."""
    g = np.random.default_rng(seed)
    for r in rows:
        (x0, z0), (x1, z1), n = r['a'], r['b'], r['n']; far = np.array(r.get('from', (0, 1, 0)), float); L = r['long']; back = np.array(r.get('back', (0, 0, -1)), float)
        for k in range(n):
            t = k / max(1, n - 1); p = np.array([x0 + (x1 - x0) * t, r.get('y', 0), z0 + (z1 - z0) * t]) + g.normal(0, r.get('loose', .008), 3) * (1, 0, 1); h = ray(p + far * r.get('reach', 4), -far)
            if h is None: continue
            q, nn = h; nn = nn * .5 + far * .5; l = np.interp(t, np.linspace(0, 1, len(L)), L) * g.uniform(.8, 1.15); d = nn / np.linalg.norm(nn) + back * r.get('lean', .5); d /= np.linalg.norm(d); w = r.get('thick', .13) * l; s = np.linspace(0, 1, 6); bow = back * r.get('bow', .25) + g.normal(0, .06, 3)
            tube(b, [B_(q - d * w * .9 + d * l * i + bow * l * i * i) for i in s], [w * (1 - i) ** .75 + .0015 for i in s], sides, mat=0)
    return [KINDS[mat]()]


def coils(b, hoops, rad=.012, mat='iron', barbs=0, flat=1., seed=2):
    """Something wound round it: each hoop has a middle, an axis, how far out it may lie, how many turns and how far they travel along the axis."""
    g = np.random.default_rng(seed)
    for h in hoops:
        c0, ax = np.array(h['at'], float), np.array(h['axis'], float); ax /= np.linalg.norm(ax); u = np.cross(ax, (0, 1, 0) if abs(ax[1]) < .8 else (0, 0, 1)); u /= np.linalg.norm(u); v = np.cross(ax, u); turns, go, out = h.get('turns', 1), h.get('go', 0), h['out']; n = int(26 * turns); R, C, D = [], [], []; tilt = h.get('tilt', 0)
        for k in range(n + 1): a = 2 * math.pi * k / 26 + h.get('start', 0); d = u * math.cos(a) + v * math.sin(a); c = c0 + ax * go * (k / n - .5) + ax * tilt * math.sin(a); q = ray(c + d * out, -d); C.append(c); D.append(d); R.append(np.linalg.norm(q[0] - c) if q is not None and (q[0] - c) @ d > 0 else np.nan)
        R = np.array(R); ok = np.isfinite(R)
        if ok.sum() < 4: continue
        R = np.interp(np.arange(len(R)), np.flatnonzero(ok), R[ok]); W = np.array([max(R[max(0, i - 2):i + 3]) for i in range(len(R))]); R = np.maximum(R, np.convolve(np.pad(W, 2, 'edge'), np.ones(5) / 5, 'valid') * .96); w = h.get('rad', rad); wide = h.get('wide', 0); P = [B_(c + d * (r + w * .55)) for c, d, r in zip(C, D, R)]
        if wide:                                                          # a band, not a cord
            L = [[b.verts.new(B_(c + ax * s * wide / 2 + d * (r + e))) for s, e in ((-1, -w * .4), (-1, w), (-.7, w * 1.5), (.7, w * 1.5), (1, w), (1, -w * .4))] for c, d, r in zip(C, D, R)]
            for i in range(len(L) - 1):
                for k in range(5): f = b.faces.new((L[i][k], L[i + 1][k], L[i + 1][k + 1], L[i][k + 1])); f.smooth = True
        else: tube(b, P, [w * g.uniform(.9, 1.1) for _ in P], h.get('sides', 6))
        if barbs:
            for i in range(1, len(P) - 1, barbs): d = B_(D[i]); s = Vector(g.normal(size=3)); e = (d + s * .35).normalized(); tube(b, [P[i] - e * w, P[i] + e * w * 2.6, P[i] + e * w * 6.5], [w * .9, w * .6, .001], 4)
    return [KINDS[mat]()]


def horns(b, L, mat='bone', ridges=0, sides=8, twin=1):
    """Horns, ears, a crescent: each a bow through three points, thick at the root as said; the same on the right side in the mirror about x = mid."""
    for h in L:
        for s in ((1, -1) if twin else (1,)):
            P = np.array(h['p'], float); m = h.get('mid', 0); P[:, 0] = m + (P[:, 0] - m) * s; T = np.linspace(0, 1, h.get('n', 12)); C = [P[0] * (1 - q) ** 2 + 2 * P[1] * q * (1 - q) + P[2] * q * q for q in T]; r = h['r']; prof = h.get('prof', 'horn')
            R = [r * (1 if prof == 'cord' else (1 - q) ** .8 * (1 + ridges * (i % 2)) if prof == 'horn' else math.sin(math.pi * min(1, .16 + q * .86)) ** .8) + .002 for i, q in enumerate(T)]; tube(b, [B_(c) for c in C], R, sides, flat=h.get('flat', 1.))
    return [KINDS[mat]()]


def disc(b, at, r, thick=.06, rays=0, tilt=0.):
    """The sun, as a round plate with a rim, and tongues round it if asked."""
    c = np.array(at, float); f = np.array([0, math.sin(tilt), math.cos(tilt)]); u = np.array([1., 0, 0]); v = np.cross(f, u); n = 40; prof = [(.0, .8), (.55, .9), (.84, .65), (.88, 1.15), (.97, 1.15), (1., .4)]; L = []
    for s in (1, -1): L.append([[b.verts.new(B_(c + (u * math.cos(a) + v * math.sin(a)) * r * max(k, .02) + f * s * thick / 2 * h)) for a in (2 * math.pi * i / n for i in range(n))] for k, h in prof])
    for G in L:
        for j, (p, q) in enumerate(zip(G, G[1:])):
            for i in range(n): fa = b.faces.new((p[i], p[(i + 1) % n], q[(i + 1) % n], q[i])); fa.material_index = 1 if j > 1 else 0; fa.smooth = True
        fa = b.faces.new(G[0])
    for i in range(n): fa = b.faces.new((L[0][-1][i], L[0][-1][(i + 1) % n], L[1][-1][(i + 1) % n], L[1][-1][i])); fa.material_index = 1
    for i in range(rays): a = 2 * math.pi * (i + .5) / rays; d = u * math.cos(a) + v * math.sin(a); l = r * (.42 if i % 2 else .26); tube(b, [B_(c + d * (r * .96 + l * k)) for k in (0, .5, 1)], [r * .085, r * .05, .002], 6, mat=1)
    return [KINDS['sun'](), GOLD()]


def candles(b, pts, seed=5):
    """Candles burnt down unevenly, each on the skin under (x, z) or at its own height, with a flame."""
    g = np.random.default_rng(seed)
    for p in pts:
        x, z = p[0], p[1]; q = ray((x, 5, z), (0, -1, 0)); y = p[2] if len(p) > 2 else q[0][1]; h, r = g.uniform(.13, .30), g.uniform(.026, .038); P = [(x + math.sin(i * 2) * .004, y - .05 + (h + .05) * i, z + math.cos(i * 3) * .004) for i in np.linspace(0, 1, 6)]; tube(b, [B_(c) for c in P], [r * 1.7, r * 1.25, r * 1.05, r, r * .97, r * .85], 9, mat=0)
        for k in range(3): a = g.uniform(0, 6.28); d = np.array([math.cos(a), 0, math.sin(a)]); l = h * g.uniform(.3, .7); c = np.array([x, y + h, z]); tube(b, [B_(c + d * r * .85 - (0, l * i, 0)) for i in (0, .5, 1)], [.004, .008, .010], 5, mat=0)
        c = np.array([x, y + h, z]); tube(b, [B_(c + (0, i, 0)) for i in (-.005, .012, .035, .075)], [.004, .013, .010, .001], 7, mat=1)
    return [KINDS['wax'](), KINDS['ember']()]


def tail_blade(b, a, z, long, wide, mat='iron'):
    """A blade bound to the end of a tail, edge down."""
    o = [(-.5, 0), (-.62, .25), (-.5, .7), (0, 1.0), (.18, .66), (.30, .30), (.22, 0)]; P = [B_((a[0] + s * .012, a[1] + x * wide - t * long * z[1], a[2] - t * long * z[0])) for s in (0,) for x, t in o]
    L = [[b.verts.new(p + Vector((s * w, 0, 0))) for p in P] for s, w in ((-1, .004), (0, .013), (1, .004))]; n = len(P)
    for p, q in zip(L, L[1:]):
        for k in range(n): b.faces.new((p[k], p[(k + 1) % n], q[(k + 1) % n], q[k]))
    b.faces.new(L[0][::-1]); b.faces.new(L[2]); tube(b, [B_((a[0], a[1], a[2] + .10)), B_((a[0], a[1], a[2] - .06))], [.030, .034], 8, mat=1); return [KINDS[mat](), KINDS['rope']()]


SACK = lambda **k: stuff('sacking', (.060, .046, .030), (.27, .215, .140), .95, 0, scale=(26, 26, 9), bump=.55, **k)
ROPE = lambda: stuff('hemp', (.055, .038, .020), (.24, .175, .100), .9, 0, scale=(30, 30, 30), bump=.8)
ringed = lambda b, z, rx, ry, r, mat, cx=0., cy=0., n=18, wob=.0: tube(b, [(cx + rx * math.cos(2 * math.pi * k / n), cy + ry * math.sin(2 * math.pi * k / n), z + wob * math.sin(2 * math.pi * k / n + 1)) for k in range(n + 1)], [r] * (n + 1), 5, cap=False, mat=mat)


def swaddled(b, up=1, sling=(-.36, .36), high=.27):
    """Somebody sewn into sacking and tied round, who was not dead long: bare feet out at one end, the head a tied bag at the other. Lies along z, head up; the toes look to -y. up: which side (x) the ropes go up on, sling: where they hold."""
    P = [(-.70, .070, .060), (-.62, .090, .080), (-.48, .112, .098), (-.30, .108, .100), (-.20, .130, .112), (0, .175, .135), (.12, .188, .140), (.26, .165, .125), (.42, .200, .140), (.54, .215, .132), (.62, .150, .110), (.67, .072, .070), (.72, .088, .092), (.80, .112, .120), (.88, .108, .118), (.94, .075, .085), (.975, .030, .035)]
    n = 16; L = []
    for i, (z, rx, ry) in enumerate(P): sag = .035 * math.cos((z - .05) * 3.6); L.append([b.verts.new((-up * sag + rx * math.cos(a) * w, ry * math.sin(a) * w, z)) for a, w in ((2 * math.pi * k / n, 1 + .045 * math.sin(k * 2.4 + i * 1.3) + .03 * math.sin(k * 5 + i * 2.2)) for k in range(n))])
    for r, s in zip(L, L[1:]):
        for k in range(n): f = b.faces.new((r[k], r[(k + 1) % n], s[(k + 1) % n], s[k])); f.smooth = True
    for r, w in ((L[0], -1), (L[-1], 1)): b.faces.new(r if w < 0 else r[::-1])
    for z, rx, ry in ((-.60, .098, .088), (-.565, .100, .090), (-.24, .122, .110), (.18, .184, .140), (.215, .180, .137), (.575, .200, .132), (.668, .080, .078), (.688, .080, .078)): ringed(b, z, rx, ry, .011, 1, cx=-up * .035 * math.cos((z - .05) * 3.6), wob=.012)
    for z in sling: ringed(b, z, high * .5 + .11, .165, .014, 1, cx=up * (high * .5 - .06), wob=.02); ringed(b, z + .03, high * .5 + .11, .163, .012, 1, cx=up * (high * .5 - .06), wob=-.015)
    for s in (-1, 1):                                                       # the feet, one fallen outwards more than the other
        x = s * .045; o = s * (.030 if s > 0 else .055); tube(b, [(x, 0, -.64), (x * 1.1, .004, -.73), (x * 1.15, .022, -.785)], [.040, .031, .034], 9, mat=2); tube(b, [(x * 1.15, .038, -.785), (x * 1.15 + o * .2, -.02, -.792), (x * 1.15 + o * .6, -.085, -.785), (x * 1.15 + o, -.130, -.778)], [.026, .033, .034, .026], 9, mat=2)
        for k in range(5): q = (k - 2) * .0125; a = x * 1.15 + o + q; tube(b, [(a, -.125, -.780 + .003 * abs(k - 2)), (a + q * .25, -.152 + .005 * abs(k - (0 if s > 0 else 4)), -.779), (a + q * .35, -.170 + .006 * abs(k - (0 if s > 0 else 4)), -.783)], [.0095, .0090, .0060], 5, mat=2)
    return [SACK(stain=((.050, .012, .008), .60, 1.05)), ROPE(), stuff('coldskin', (.085, .082, .086), (.31, .275, .245), .55, 0, scale=(9, 9, 9), bump=.25)]


def fringe(b, rows, mat='moss', seed=4):
    """Rags on a hem, told in metres of the body: rows of (y, rx, rz, z of the middle, how many, how long, how wide, [from, to in degrees, 0 ahead]). Each hangs from the skin as a strip that tapers, frayed, no two of one length."""
    q = np.random.default_rng(seed)
    for y, rx, rz, cz, n, long, wide, *arc in rows:
        a0, a1 = arc[0] if arc else (0, 360)
        for k in range(n):
            a = math.radians(a0 + (a1 - a0) * (k + q.uniform(.2, .8)) / n); d = np.array([math.sin(a), 0, math.cos(a)]); e = np.array([math.cos(a), 0, -math.sin(a)]); c = np.array([0, y, cz]) + d * [rx, 0, rz]; l = long * q.uniform(.45, 1.15); w = wide * q.uniform(.6, 1.25); L = []
            for t, g in ((0, 1.), (.35, .95), (.7, .62), (1., .12)): m = c + d * (.012 + .020 * math.sin(t * 2.6)) + e * (w * .5 * q.uniform(-.35, .35) * t) - [0, l * t, 0]; L.append([b.verts.new(B_(m - e * w * g / 2)), b.verts.new(B_(m + d * .010)), b.verts.new(B_(m + e * w * g / 2)), b.verts.new(B_(m - d * .006))])
            for r, s in zip(L, L[1:]):
                for i in range(4): f = b.faces.new((r[i], r[(i + 1) % 4], s[(i + 1) % 4], s[i])); f.smooth = True
            b.faces.new(L[-1]); b.faces.new(L[0][::-1])
    return [dict(moss=lambda: stuff('hangmoss', (.020, .026, .012), (.105, .120, .050), .95, 0, scale=(30, 30, 6), bump=.9), rag=lambda: stuff('hangrag', (.020, .015, .011), (.12, .090, .062), .95, 0, scale=(24, 24, 7), bump=.8), root=lambda: stuff('hangroot', (.028, .018, .011), (.13, .090, .055), .9, 0, scale=(20, 20, 5), bump=.9))[mat]()]


def strands(b, lines, mat='root', sides=6):
    """Roots, canes or cords that lie on a body, told in metres of the body: lines of (points, thick at the start, thick at the end). bone='skin': they bend with what they lie on."""
    for P, r0, r1 in lines: tube(b, [B_(p) for p in P], np.linspace(r0, r1, len(P)), sides, mat=0)
    return [dict(root=lambda: stuff('paleroot', (.050, .036, .024), (.32, .255, .175), .92, 0, scale=(9, 9, 9), bump=.9), cane=lambda: stuff('cane', (.012, .012, .008), (.070, .058, .032), .85, 0, scale=(9, 9, 9), bump=.7))[mat]()]


def mitreback(b, mid=.125, rx=.172, rz=.205, band=2.43, peak=2.735):
    """The back half of a mitre, told in metres of the body: a second horn as high as the one in front, dark cloth folded between the two, and two lappets down the neck."""
    rim = lambda z: 2.505 + (z + .07) * .60; n = 24; A = [math.radians(x) for x in np.linspace(78, 282, n + 1)]; O, I_ = [], []
    for a in A:
        s, c = math.sin(a), math.cos(a); u = max(0, -math.cos(a)) ; y1 = max(rim(mid + rz * c) + .012, peak - (peak - 2.60) * (abs(math.degrees(a) - 180) / 92) ** 1.15); y0 = min(band + (mid + rz * c) * .22, y1 - .06); o, k = [], []
        for t in (0, .33, .66, 1.): w = 1.03 + .05 * math.sin(t * 2.4) - .10 * t * t; y = y0 + (y1 - y0) * t; z = mid + rz * c * w + .035 * t * t * u; o.append(b.verts.new(B_((rx * s * w, y, z)))); k.append(b.verts.new(B_((rx * s * (w - .07), y - (.006 if t == 1 else 0), mid + rz * c * (w - .07) + .035 * t * t * u))))
        O.append(o); I_.append(k)
    q = lambda v, m: setattr(b.faces.new(v), 'material_index', m)
    for i in range(n):
        for j in range(3): q((O[i][j], O[i + 1][j], O[i + 1][j + 1], O[i][j + 1]), 1 if j == 0 else 0); q((I_[i][j], I_[i][j + 1], I_[i + 1][j + 1], I_[i + 1][j]), 2)
        q((O[i][3], O[i + 1][3], I_[i + 1][3], I_[i][3]), 1); q((O[i][0], I_[i][0], I_[i + 1][0], O[i + 1][0]), 1)
    for i, f in ((0, 1), (n, -1)):
        for j in range(3): v = (O[i][j], O[i][j + 1], I_[i][j + 1], I_[i][j]); q(v[::f], 1)
    m = 20; R = [[b.verts.new(B_((rx * .94 * k * math.sin(a), rim(mid + rz * .92 * k * math.cos(a)) - .010 + .045 * (1 - k) - .012 * (i % 2) * k, mid + rz * .92 * k * math.cos(a)))) for i, a in enumerate(np.linspace(0, 2 * math.pi, m + 1)[:-1])] for k in (1., .5)]; c = b.verts.new(B_((0, rim(mid) + .036, mid)))
    for i in range(m): q((R[0][i], R[0][(i + 1) % m], R[1][(i + 1) % m], R[1][i]), 2); q((R[1][i], R[1][(i + 1) % m], c), 2)
    for s in (1, -1):
        L = [(s * .055, 2.45, -.075), (s * .060, 2.38, -.075), (s * .066, 2.31, -.095), (s * .074, 2.22, -.135), (s * .080, 2.12, -.180)]; V = [[b.verts.new(B_((x + e, y, z - g))) for e, g in ((-.030, 0), (.030, 0), (.030, .010), (-.030, .010))] for x, y, z in L]
        for k, (r_, t_) in enumerate(zip(V, V[1:])):
            for j in range(4): q((r_[j], r_[(j + 1) % 4], t_[(j + 1) % 4], t_[j]), 1 if k == 3 else 0)
        q(V[-1], 1); q(V[0][::-1], 0)
    return [stuff('mitrecloth', (.085, .070, .050), (.50, .45, .36), .9, 0, scale=(10, 10, 10), bump=.6), stuff('braid', (.035, .022, .010), (.22, .145, .060), .7, .3, scale=(26, 26, 26), bump=.8), stuff('lining', (.008, .005, .007), (.050, .024, .034), .95, 0, scale=(9, 9, 9), bump=.6)]


def deadtree(b, k=1., seed=7):
    """A dead tree that has come up out of somebody's back: a trunk as thick as an arm, forked once, bare, and the last few leaves are red."""
    q = np.random.default_rng(seed); ends = []
    def limb_(P, r): P = [Vector(p) * k for p in P]; tube(b, P, r, 8 if r[0] > .06 else 5, mat=0); return P
    T = limb_([(0, .04, -.22), (0, 0, 0), (.035, .02, .32), (.10, 0, .66), (.075, -.03, .98), (.10, 0, 1.16)], [.21, .165, .130, .118, .112, .100])
    A = limb_([(.09, 0, 1.08), (.22, .02, 1.34), (.27, .07, 1.66), (.41, .04, 1.98), (.44, .10, 2.28), (.56, .08, 2.55)], [.088, .076, .058, .044, .028, .006]); B = limb_([(.10, 0, 1.06), (-.05, .03, 1.30), (-.20, -.02, 1.52), (-.25, .05, 1.84), (-.42, .02, 2.10), (-.45, .06, 2.40)], [.092, .078, .060, .044, .028, .006])
    for P, w in ((A, 1), (B, -1)):
        ends.append(P[-1])
        for i, side in ((2, 1), (2, -1), (3, 1), (4, -1)):
            a = P[i]; d = Vector((side * q.uniform(.5, .9), q.uniform(-.7, .7), q.uniform(.25, .75))); m = a + d * .22 * k; e = m + Vector((d.x * .15, d.y * .2, q.uniform(.18, .36))) * k; tube(b, [a, m, e], [.026, .017, .004], 4, mat=0); ends.append(e); f = m + Vector((d.x * .25, d.y * .1, .06)) * k; tube(b, [m, f], [.012, .003], 4, mat=0); ends.append(f)
    a = T[3]; tube(b, [a, a + Vector((.22, .05, .05)) * k, a + Vector((.30, .06, .24)) * k], [.05, .032, .02], 6, mat=0)          # a bough that somebody has broken off
    for i, e in enumerate(ends):
        if i % 2 and i > 4: continue
        for j in range(2 if i % 3 else 1):
            d = Vector((q.uniform(-1, 1), q.uniform(-1, 1), q.uniform(-1.2, .1))).normalized(); s = d.cross(Vector((.3, 1, .2))).normalized(); n = d.cross(s); l = q.uniform(.10, .16) * k; c = [e, e + d * l * .4 + s * l * .42, e + d * l, e + d * l * .4 - s * l * .42]; V = [b.verts.new(x) for x in c]; u, v = b.verts.new(e + d * l * .45 + n * .012), b.verts.new(e + d * l * .45 - n * .006)
            for h in range(4): b.faces.new((V[h], V[(h + 1) % 4], u)).material_index = 1; b.faces.new((V[(h + 1) % 4], V[h], v)).material_index = 1
    return [stuff('deadbark', (.045, .034, .024), (.29, .235, .170), .93, 0, scale=(9, 9, 2.4), bump=1.), stuff('redleaf', (.10, .008, .006), (.42, .040, .020), .8, 0, scale=(9, 9, 9), bump=.3)]


BUILT = dict(mitreback=mitreback, strands=strands, deadtree=deadtree, swaddled=swaddled, fringe=fringe, peel=peel, crozier=crozier, censer=censer, greataxe=greataxe, oathsword=oathsword, mothstaff=mothstaff, halberd=halberd, thighsabre=thighsabre, anchor=anchor, stormlamp=stormlamp, slate=slate, spade=spade, feller=feller, spikes=spikes, coils=coils, horns=horns, disc=disc, candles=candles, tail_blade=tail_blade)


def taken(name, long, pose=None):
    """One of the game's own models, with its three pictures; grip where the game holds it."""
    sys.path[:0] = [os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]; import monsters; m = monsters.fetch(name); V, UV, F = m['V'], m['UV'] % 1.0000001, m['F']; V = beastthings.limp(m, pose) if pose else V; ex = next((z['extras'] for z in m['G'].g['nodes'] if 'extras' in z), {}); F = F[:ex['lods'][0][1] // 3] if ex.get('lods') else F; use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); V, UV, F = V[use], UV[use], mp[F]; k = long / np.ptp(m['V'][:, 1]) if long else 1.; me = bpy.data.meshes.new(name); me.from_pydata((V @ np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]]) * k).tolist(), [], F.tolist()); me.uv_layers.new(name='u'); me.uv_layers[0].data.foreach_set('uv', np.column_stack([UV[:, 0], 1 - UV[:, 1]])[F.reshape(-1)].astype(np.float32).reshape(-1)); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool))
    mt = bpy.data.materials.new(name); mt.use_nodes = True; t = mt.node_tree; p = t.nodes['Principled BSDF']; B, O, H = monsters.paper(m, 1024)
    def pic(a, tag, space):
        im = bpy.data.images.new(name + tag, 1024, 1024, float_buffer=False); im.colorspace_settings.name = space; im.pixels.foreach_set(np.dstack([a[::-1], np.ones((1024, 1024, 1), np.float32)]).astype(np.float32).reshape(-1)); im.update(); n = t.nodes.new('ShaderNodeTexImage'); n.image = im; return n
    t.links.new(pic(B, 'b', 'sRGB').outputs[0], p.inputs['Base Color']); s = t.nodes.new('ShaderNodeSeparateColor'); t.links.new(pic(O, 'o', 'Non-Color').outputs[0], s.inputs[0]); t.links.new(s.outputs[1], p.inputs['Roughness']); t.links.new(s.outputs[2], p.inputs['Metallic']); n = t.nodes.new('ShaderNodeNormalMap'); t.links.new(pic(H, 'n', 'Non-Color').outputs[0], n.inputs['Color']); t.links.new(n.outputs[0], p.inputs['Normal']); me.materials.append(mt); return me


def place(t):
    """The thing of one line of the book, where it belongs, light and heavy (the light one is the same body without its fine relief)."""
    if 'make' in t:
        me = bpy.data.meshes.new(t['make']); b = bmesh.new(); mats = BUILT[t['make']](b, **t.get('args', {})); b.normal_update(); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free(); [me.materials.append(m) for m in mats]
    else: me = taken(t['take'], t.get('long'), t.get('pose'))
    up = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float); g = lambda v: Vector(up @ np.array(v, float)); z = g(t['along']).normalized(); f = g(t.get('face', (0, 0, 1))); y = -(f - z * f.dot(z)).normalized(); x = y.cross(z); k = t.get('scale', 1.); M = Matrix((( *(x * k), 0), (*(y * k), 0), (*(z * k), 0), (0, 0, 0, 1))).transposed(); M.translation = g(t['at']); out = []
    for tag in ('heavy', 'light'):
        q = me.copy() if tag == 'light' else me; o = bpy.data.objects.new(f"{t.get('make', t.get('take'))}_{tag}", q); bpy.context.collection.objects.link(o)
        if tag == 'light' and t.get('tris') and len(q.polygons) > t['tris']: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = t['tris'] / len(q.polygons); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.modifier_apply(modifier='d')
        o.data.transform(M) if tag == 'light' else setattr(o, 'matrix_world', M); out.append(o)
    return out


import beastthings  # noqa: E402  what the beasts carry is written down there; it uses the tools of this page
BUILT.update(beastthings.BUILT)
