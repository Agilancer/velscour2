"""What the things of the Forsaken Wilds are made of (tools/borrow/vale.py builds them, valebook.py has the words)."""
import math
import numpy as np
from vale import STUFF, TEX, EXT, soiled, grain, Heap, B, spline, field, block, turn, TAU
from tools.forge.sdf import noise_points
from valebook import thing, nz, DEAD, M, rags, torn
P2 = EXT + '/bm/assets/game/tex/p2/p2_'
STUFF.update(hide=(P2 + 'hessian_c.webp', .5, (.72, .58, .44), .8, 0), wool=(P2 + 'wool_blanket_c.webp', .9, (.80, .72, .60), .92, 0), char=(P2 + 'char_planks_c.webp', 1.1, (.62, .58, .56), .9, 0), daub=(P2 + 'sooty_plaster_c.webp', 1.8, (.80, .74, .62), .92, 0), peat=(TEX + 'dirt_1_c.webp', .9, (.34, .33, .20), .95, 0), tor=(P2 + 'granite_cliff_c.webp', 2.6, (1.05, 1.0, .92), .9, 0), ash=(TEX + 'bark_3_c.webp', .7, (.70, .74, .78), .85, 0), heather=((.205, .130, .140), 1, (1, 1, 1), .95, 0), twig=((.17, .115, .085), 1, (1, 1, 1), .9, 0), pelt=(P2 + 'hessian_c.webp', .8, (.36, .25, .175), .92, 0), raw=(TEX + 'dirt_1_c.webp', .6, (.62, .15, .11), .5, 0), fernleaf=((.215, .135, .075), 1, (1, 1, 1), .9, 0), bent=((.66, .57, .36), 1, (1, 1, 1), .92, 0), cotton=((.86, .84, .76), 1, (1, 1, 1), .95, 0), rust=((.24, .12, .065), 1, (1, 1, 1), .72, .35), skin=((.60, .47, .31), 1, (1, 1, 1), .7, 0), ember=((1., .34, .06), 1, (1, 1, 1), .6, 0), tar=((.045, .038, .034), 1, (1, 1, 1), .42, 0), reed=((.60, .52, .31), 1, (1, 1, 1), .9, 0), foam=((.10, .10, .11), 1, (1, 1, 1), .25, 0))
LEAFY = {'heather', 'fernleaf', 'bent', 'cotton', 'reed', 'blade', 'leaf', 'red', 'hide', 'wool'}
class Heap(Heap):
    def add(self, V, F, stuff, uv=None):
        """A blade and its back have corners of their own: shared, the two sides cancel each other out and the thing is lit from nowhere, that is black."""
        F = np.asarray(F, int); h = len(F) // 2
        if stuff in LEAFY and uv is None and h and len(F) == 2 * h and np.array_equal(np.sort(F[:h], 1), np.sort(F[h:], 1)): super().add(V, F[:h], stuff); return super().add(V, F[h:], stuff)
        return super().add(V, F, stuff, uv)
WILD = dict(land=('dust', .10), sat=.85, blood=.12)

# ------------------------------------------------------------------------------------------------ what is carried, thrown, and left sticking in things
def shaft(q, a, b, r=.022, stuff='ash', n=7, k=.012, r2=None):
    """A pole somebody cut in a hurry: not quite straight, knots in it."""
    a, b = np.array(a, float), np.array(b, float); m = 6; P = [a + (b - a) * i / m + q.g.normal(size=3) * k * (0 < i < m) for i in range(m + 1)]; R = np.linspace(r, r if r2 is None else r2, m + 1) * (1 + .10 * q.g.normal(size=m + 1)); q.mesh(B.tube(P, R, n), stuff); return P
def lash(q, p, r, d=(0, 1, 0), n=4, w=.016, stuff='hide'):
    """Cord round a joint."""
    d = np.array(d, float) / np.linalg.norm(d); s = np.cross(d, [.3, .2, 1.]); s /= np.linalg.norm(s); t = np.cross(d, s); K = n * 7; q.mesh(B.tube([np.array(p) + d * (i / K - .5) * n * w * 2 + (s * math.cos(i / 7 * TAU) + t * math.sin(i / 7 * TAU)) * r for i in range(K + 1)], [w] * (K + 1), 4), stuff)
@thing
def v_boarspear():
    """Leaf blade as long as a forearm, wings below it so that the boar cannot walk up the shaft. He walked on all the same."""
    q = Heap(301); g = q.g; q.mesh(B.slab([(-.028, 0), (.028, 0), (.075, .10), (.082, .20), (.05, .38), (0, .54), (-.05, .38), (-.082, .20), (-.075, .10)], .030, .45), 'iron', (0, 1.86, 0)); q.mesh(B.lathe([(1e-3, 0), (.030, 0), (.036, .04), (.030, .22), (.026, .30), (1e-3, .31)], 8), 'iron', (0, 1.62, 0)); q.mesh(B.tube([(-.21, 1.80, 0), (-.12, 1.755, 0), (0, 1.75, 0), (.12, 1.755, 0), (.21, 1.80, 0)], [.006, .017, .020, .017, .006], 6), 'iron')
    shaft(q, (0, -.02, 0), (0, 1.66, 0), .026); lash(q, (0, 1.58, 0), .030, n=5, w=.010); lash(q, (0, .72, 0), .030, n=6, w=.011)
    for i in range(3): a = i * 2.1; v, t = field(lambda u, w: (math.cos(a) * .03 + (u - .5) * .05 * math.sin(a) + w * .10 * math.cos(a), 1.56 - w * (.34 + .1 * i), math.sin(a) * .03 + (u - .5) * .05 + w * .10 * math.sin(a) + .02 * math.sin(w * 7)), 2, 6); q.add(v, t, 'red'); q.add(v, t[:, ::-1], 'red')
    return q.bake('v_boarspear', dict(WILD, blood=.55, light=1.0), out=512)
@thing
def v_pick():
    """The kobold's trade: a head of bad iron, a haft too long for him."""
    q = Heap(302); q.mesh(B.tube([(-.36, .84, 0), (-.22, .96, 0), (0, 1.01, 0), (.20, .97, 0), (.33, .86, 0)], [.005, .024, .036, .026, .012], 6), 'iron'); q.mesh(B.box(.12, .13, .10, (0, 1.0, 0)), 'rust'); shaft(q, (0, 0, 0), (0, 1.08, 0), .020); lash(q, (0, .90, 0), .026, n=4, w=.010); return q.bake('v_pick', dict(WILD, blood=.25), out=512)
@thing
def v_satchel():
    """Powder, tar, and everybody else's nails."""
    q = Heap(303); g = q.g; v, t = field(lambda u, w: (lambda a, k: (math.cos(a) * .24 * k * (1 + .06 * math.sin(a * 5)), .02 + w * .40, math.sin(a) * .19 * k * (1 + .06 * math.sin(a * 5 + 1))))(u * TAU, max(.05, math.sin(.35 + w * 2.55)) ** .6), 18, 9); q.add(v, t, 'hide'); lash(q, (0, .40, 0), .07, n=3, w=.014)
    for s in (-1, 1): q.mesh(B.tube([(s * .13, .02, .20), (s * .14, .20, .235), (s * .11, .37, .12)], [.013] * 3, 5), 'tar')
    for i in range(3): a = i * 2.2 + .4; q.mesh(B.tube([(math.cos(a) * .02, .38, math.sin(a) * .02), (math.cos(a) * .05, .52, math.sin(a) * .05), (math.cos(a) * .13, .60 - .03 * i, math.sin(a) * .13)], [.012, .010, .008], 5), 'tar'); q.mesh(B.ball(.020, n=5, m=3), 'ember', (math.cos(a) * .13, .60 - .03 * i, math.sin(a) * .13))
    for i in range(14): a = g.uniform(0, TAU); y = g.uniform(.10, .32); q.mesh(B.tube([(math.cos(a) * .19, y, math.sin(a) * .15), (math.cos(a) * .30, y + g.normal() * .02, math.sin(a) * .245)], [.008, .002], 4), 'rust')
    return q.bake('v_satchel', dict(WILD, glow=((1., .42, .08), .35, 1.2)), out=512)

# ------------------------------------------------------------------------------------------------ what grows there, and what stopped
def limb(q, P, r0, r1, stuff='pale', n=7, k=4, skew=.06):
    """A branch through some points, thinner towards its end, closed with a break."""
    P = spline(P, k); m = len(P); q.mesh(B.tube(P + q.g.normal(size=P.shape) * skew * r0 * np.linspace(0, 1, m)[:, None], np.linspace(r0, r1, m) * (1 + .07 * q.g.normal(size=m)), n), stuff); return P
def tussock(q, at, n=26, l=.42, stuff='bent', r=.16, w=.020): q.fringe(lambda t: ((at[0] + math.cos(t * TAU * 7) * r * (.3 + t * .7), at[1], at[2] + math.sin(t * TAU * 7) * r * (.3 + t * .7)), (math.cos(t * TAU * 7) * .7, 0, math.sin(t * TAU * 7) * .7)), n, l, stuff, w=w)
def whitebark(p, n, c, st):
    """White, with the black strokes a birch has, and black at the foot where the bark has split."""
    m = st == 'pale'; d = noise(p * [5, 26, 5], 3.) + .35 * noise(p * [2, 5, 2], 7.); k = np.clip((d - .30) / .12, 0, 1); k = np.maximum(k, np.clip((.75 - p[:, 1] + .5 * noise(p * 4, 9.)) / .6, 0, 1) * .85); w = np.array([.80, .77, .68]) * (.82 + .30 * noise(p * [9, 3, 9], 5.))[:, None]; return np.where(m[:, None], w * (1 - k[:, None]) + np.array([.085, .07, .065]) * k[:, None], c)
def noise(p, seed): return noise_points(np.ascontiguousarray(p), 0, 1., float(seed), 3)
def birch(name, seed, h, lean, broke):
    """White, straight once, dead for ten winters. The bark comes off in rolls and nobody uses it for anything."""
    q = Heap(seed); q.tones = [whitebark]; g = q.g; top = np.array([lean * h, h * (1 if not broke else .62), g.normal() * .3]); P = limb(q, [(0, -.2, 0), (lean * h * .12, h * .2, .06), (lean * h * .40, h * .42 if not broke else h * .40, -.05), top], .19, .035 if not broke else .11, 'pale', 9, 5)
    for i in range(3): a = i * 2.1 + g.random(); q.mesh(B.tube([(math.cos(a) * .62, -.08, math.sin(a) * .62), (math.cos(a) * .30, .04, math.sin(a) * .30), (0, .34, 0)], [.03, .07, .10], 6), 'pale')
    for i in range(15 if not broke else 8):
        b = P[g.integers(len(P) * 3 // 10, len(P) - 1)]; a = i * 2.4 + g.normal() * .4; l = h * g.uniform(.16, .30); e = [b, b + np.array([math.cos(a) * l * .45, l * .42, math.sin(a) * l * .45]), b + np.array([math.cos(a) * l * .8, l * .9, math.sin(a) * l * .8]), b + np.array([math.cos(a) * l * 1.15, l * 1.02, math.sin(a) * l * 1.15])]; Q = limb(q, e, .060, .014, 'pale', 5, 3)
        for _ in range(4): c = Q[g.integers(3, len(Q))]; d = g.normal(size=3) * [1, .5, 1] + [0, -.25, 0]; d /= np.linalg.norm(d); q.mesh(B.tube([c, c + d * l * .22 + [0, .05, 0], c + d * l * .46 + [0, -.10, 0]], [.016, .011, .004], 4), 'twig')
    if broke: limb(q, [top + [.05, -.05, 0], top + [.7, -.9, .3], top + [1.5, -h * .60, .8]], .09, .02, 'pale', 7, 4)
    for i in range(4): y = g.uniform(.6, h * .5); q.stone(seed + i, .10, .05, .07, stuff='twig', tris=36, at=(P[int(y / h * len(P))][0] + .15, y, .05))
    v, t = field(lambda u, w: (.16 + .14 * u * math.cos(w * 5), 1.6 + w * .5, .10 + .16 * u * math.sin(w * 5) + .1 * u), 3, 6); q.add(v, t, 'pale'); q.add(v, t[:, ::-1], 'pale'); tussock(q, (.2, 0, .2), 24, .44); tussock(q, (-.25, 0, -.1), 18, .36)
    return q.bake(name, dict(land=('moss', .10), sat=.7, light=1.0, blood=0), out=512)
@thing
def v_birch_a(): return birch('v_birch_a', 311, 7.2, .05, 0)
@thing
def v_birch_b(): return birch('v_birch_b', 317, 6.6, -.11, 1)
@thing
def v_heather():
    """A cushion of it, gone over: violet that has started to be brown."""
    q = Heap(321); g = q.g
    for i in range(3): x, z = (0, 0) if not i else (math.cos(i * 2.6) * .30, math.sin(i * 2.6) * .28); r = .34 - .06 * i; q.add(*field(lambda u, v: (x + math.cos(u * TAU) * r * math.sin(v * 1.57) * (1 + .18 * nz(u * 5, v * 3, i + 1.)), -.06 + .13 * r / .4 * math.cos(v * 1.57) ** .8, z + math.sin(u * TAU) * r * math.sin(v * 1.57) * (1 + .18 * nz(u * 5, v * 3, i + 4.))), 12, 5), 'heather')
    q.fringe(lambda t: ((lambda a, r: ((math.cos(a) * r + (.18 if t > .5 else -.1), .15 * (1 - r * r * 3) + .01, math.sin(a) * r * .9), (math.cos(a) * r * 1.6, .4, math.sin(a) * r * 1.6)))(t * TAU * 11, g.random() ** .5 * .46)), 440, .22, 'heather', w=.012); tussock(q, (.34, 0, -.3), 14, .40); return q.bake('v_heather', dict(sat=.8, light=.95, blood=0, land=('dust', .03)), leafy=1, out=512)
@thing
def v_bracken():
    """Ferns, the colour of a fox, broken over by the first frost."""
    q = Heap(327); g = q.g
    for i in range(8):
        a = i * 2.4; l = g.uniform(.55, .95); P = spline([(0, 0, 0), (math.cos(a) * l * .3, l * .52, math.sin(a) * l * .3), (math.cos(a) * l * .8, l * .50, math.sin(a) * l * .8), (math.cos(a) * l * 1.15, l * .16, math.sin(a) * l * 1.15)], 5); q.mesh(B.tube(P, np.linspace(.011, .004, len(P)), 4), 'fernleaf')
        for j in range(4, len(P) - 1):
            t = P[j + 1] - P[j]; t /= np.linalg.norm(t); s = np.cross(t, [0, 1, 0]); s /= np.linalg.norm(s) + 1e-9
            for d in (-1, 1): w = .23 * l * (1 - (j - 4) / (len(P) - 3)) ** .8 + .03; q.leaf(P[j], w * 1.5, 'fernleaf', s * d + t * .45 + [0, -.25, 0])
    return q.bake('v_bracken', dict(sat=.95, light=1.05, blood=0, land=('dust', .05)), leafy=1, out=512)
@thing
def v_bogoak():
    """The bog gives things back when it is dry enough: an oak three thousand years old, and whoever was tied to it."""
    q = Heap(331); g = q.g; P = limb(q, [(-2.3, .05, .2), (-1.2, .42, .05), (.1, .52, -.05), (1.3, .72, .0), (2.2, 1.35, .15)], .44, .20, 'briar', 11, 5, .05)
    for a, l, i in ((2.4, 1.5, 4), (.7, 1.9, 9), (3.7, 1.2, 12), (1.5, 1.7, 15), (5.2, 1.0, 17), (1.0, 1.3, 7)): b = P[min(i, len(P) - 1)]; limb(q, [b, b + np.array([.25 * math.cos(a), l * .45, .5 * math.sin(a)]), b + np.array([.55 * math.cos(a), l * .8, .9 * math.sin(a)]), b + np.array([1.1 * math.cos(a), l * .95, 1.3 * math.sin(a)])], .13, .02, 'briar', 7, 4)
    for i in range(6): a = i * 1.05; limb(q, [(-2.2, .1, .2), (-2.7, .3 + .4 * math.sin(a), .2 + .5 * math.cos(a)), (-3.2 + .2 * g.random(), .4 + .9 * math.sin(a), .2 + 1.0 * math.cos(a))], .16, .02, 'briar', 6, 3)
    q.take(M + 'possessed_man_1', 1.80, (.35, .22, .62), (0, 10, 0), 2600, pose=DEAD['slump'], big=True, look=lambda c: c.mean(-1, keepdims=True) * [.62, .40, .24]); [q.mesh(B.tube([(.35 + math.cos(t) * .42, .75 + y, .35 + math.sin(t) * .62) for t in np.linspace(0, TAU, 13)], [.022] * 13, 5), 'hide') for y in (0, .12, .26)]
    return q.bake('v_bogoak', dict(land=('mud', .30), sat=.75, light=.80, blood=.05), out=1024)

# ------------------------------------------------------------------------------------------------ edges: how far you may go
@thing
def v_torrail():
    """Granite the wind has been at: it lies in slabs, like something put down in a hurry."""
    q = Heap(341); g = q.g
    for i in range(5):
        x = -1.75 + i * .88 + g.normal() * .08; y = -.12; n = 2 + (i in (1, 3)) + (g.random() < .4)
        for j in range(n): h = g.uniform(.26, .42); w = g.uniform(1.0, 1.35) * (1 - .10 * j); q.stone(3400 + i * 10 + j, w, h, w * g.uniform(.66, .9), stuff='tor', tris=130, cuts=6, taper=.05, rough=.035, round_=7., at=(x + g.normal() * .10, y, g.normal() * .10), rot=(g.normal() * 3, g.uniform(-24, 24), g.normal() * 3)); y += h * .93
    for i in range(5): tussock(q, (g.uniform(-2, 2), 0, g.choice([-.55, .55])), 14, .40)
    return q.bake('v_torrail', dict(WILD, land=('moss', .12), light=1.0), out=512)
@thing
def v_palisade():
    """Goblins build with whatever stands next to them, and point it at whoever comes."""
    q = Heap(347); g = q.g; q.add(*field(lambda u, v: ((u - .5) * 4.3, .34 * math.sin(v * 3.14) * (.8 + .4 * nz(u * 5, 1, 2.)) - .05, (v - .5) * 1.3), 14, 6), 'peat')
    for i in range(11):
        x = -1.95 + i * .39 + g.normal() * .04; h = g.uniform(1.35, 2.25); a = g.normal() * .07; b = g.uniform(.10, .30); r = g.uniform(.085, .13); p0, p1 = np.array([x, -.1, -.05]), np.array([x + a * h, h, -.05 + b * h * .5]); q.mesh(B.tube([p0, (p0 + p1) / 2 + g.normal(size=3) * .03, p1], [r * 1.06, r, r * .92], 7), 'ash'); d = (p1 - p0) / np.linalg.norm(p1 - p0); q.mesh(B.tube([p1 - d * .02, p1 + d * .30], [r * .92, .008], 7), 'pale')
        if i in (2, 7): skull(q, p1 + d * .20, .16, g.uniform(-30, 30), i == 7)
    for y in (.62, 1.22): q.mesh(B.tube([(-2.15, y, .10 + y * .10), (-.7, y + .05, .13 + y * .10), (.8, y - .03, .12 + y * .10), (2.15, y + .04, .10 + y * .10)], [.05, .06, .055, .05], 6), 'ash')
    for i in range(0, 11, 2): lash(q, (-1.95 + i * .39, .62 if i % 4 else 1.22, .12), .15, (1, .2, 0), 2, .018)
    rags(q, lambda t: ((-1.2 + t * .5, 1.25, .26), (0, -1, .1)), 12, (.2, .55), 'red', .03); [tussock(q, (g.uniform(-2, 2), 0, .5), 12, .36) for _ in range(4)]
    return q.bake('v_palisade', dict(WILD, blood=.30, light=1.0), out=512)
_bare = {}
def bare(f):
    """The one big piece of a thing: a skull without the chains somebody hung on it."""
    if f not in _bare:
        from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; import intake as I, os; from vale import ROOT; m = I.load(os.path.join(ROOT, 'assets', 'models', f + '.glb')); V, F = m['V'], m['F'][:len(m['F'])]; _, w = np.unique(np.round(V * 1e4).astype(int), axis=0, return_inverse=True); w = w.reshape(-1); n = w.max() + 1; E = np.concatenate([w[F[:, [0, 1]]], w[F[:, [1, 2]]]]); _, c = connected_components(coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), (n, n)), False); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); k = np.bincount(c[w[F[:, 0]]], a).argmax(); _bare[f] = c[w] == k
    return _bare[f]
def skull(q, at, s=.16, yaw=0, long=0, tilt=0):
    """Somebody's, or something's (long: with a muzzle and horns)."""
    at = np.array(at, float) - [0, (.62 if not long else .9) * s, 0]
    if long: q.take('w_frost_skull', 2.3 * s, tuple(at), (tilt, yaw, 0), 420, look=lambda c: c * [1.02, .96, .84])
    else: q.take('w_skull_orb', 1.45 * s, tuple(at), (tilt, yaw, 0), 300, keep=lambda V: bare('w_skull_orb'), look=lambda c: np.where((c[..., 1:2] > c[..., 0:1] * 1.12), c * .10, c * [1., .94, .80]))
@thing
def v_hurdle():
    """A farmer wove this. The farm went, the sheep went, the farmer went; half the fence is still doing its work."""
    q = Heap(353); g = q.g; X = [-2.0 + i * .57 for i in range(8)]
    for i, x in enumerate(X): h = g.uniform(1.0, 1.35) * (.55 if i == 5 else 1); q.mesh(B.tube([(x, -.1, 0), (x + g.normal() * .02, h * .5, g.normal() * .02), (x + g.normal() * .05, h, g.normal() * .05)], [.045, .040, .032], 6), 'ash')
    for j in range(13):
        y = .08 + j * .072; a, b = 0, 7
        if j > 6 and g.random() < .75: b = 4 + int(g.random() * 1.6)
        P = [(-2.15, y + g.normal() * .02, 0)] + [(X[i] + .0, y + g.normal() * .016 - (.10 * max(0, i - 3.6) if j > 6 else 0), (.052 if (i + j) % 2 else -.052)) for i in range(a, b + 1)] + [(X[b] + .22, y + g.normal() * .05 - (.12 if b < 7 else 0), .02)]; q.mesh(B.tube(spline(P, 2), np.linspace(.022, .013, len(P) * 2 - 1), 4), 'ash' if j % 3 else 'twig')
    for i in range(8): tussock(q, (g.uniform(-2.1, 2.1), 0, g.normal() * .14), 13, .48)
    return q.bake('v_hurdle', dict(WILD, light=1.0, blood=.05), out=512)
@thing
def v_reedbank():
    """Where the heath stops there is a step down, and the water in it is black."""
    q = Heap(359); g = q.g; q.add(*field(lambda u, v: ((u - .5) * 4.4, .20 * math.sin(min(1, v * 1.8) * 3.14) * (.8 + .5 * nz(u * 5, v * 2, 2.)) - .02 - .42 * max(0, v - .45), .62 - v * 1.7 + .10 * nz(u * 4, 3, 5.)), 16, 7), 'peat')
    for i in range(120):
        x = g.uniform(-2.2, 2.2); z = -.30 - g.random() ** 1.5 * .8 + .1 * nz(x, 2, 1.); h = g.uniform(.75, 1.55); d = np.array([g.normal() * .10 + .08, 1, g.normal() * .10]); a = np.array([x, -.15, z]); b = a + d * h * .6; c = a + d * h + [.10 * h, -.04 * h, 0]; s = np.array([math.cos(i), 0, math.sin(i)]) * .013; q.add([a - s, a + s, b - s * .8, b + s * .8, c], [(0, 1, 3), (0, 3, 2), (2, 3, 4), (1, 0, 3), (3, 0, 2), (3, 2, 4)], 'reed' if i % 4 else 'bent')
        if i % 9 == 0: q.mesh(B.tube([b, b + d * .07, b + d * .20, b + d * .24], [.006, .020, .020, .005], 5), 'twig')
    for i in range(3): tussock(q, (g.uniform(-2, 2), .12, .25), 16, .42)
    for i in range(5): tussock(q, (g.uniform(-2, 2), .16, .10), 8, .34, 'cotton', w=.012)
    return q.bake('v_reedbank', dict(land=('mud', .16), sat=.85, light=1.0, blood=0), out=512)

# ------------------------------------------------------------------------------------------------ lights
@thing
def v_lantern():
    """Pilgrims set one down wherever one of them stayed behind. This one is still lit."""
    q = Heap(361); g = q.g; shaft(q, (0, -.1, 0), (.06, 2.25, 0), .032, k=.016); q.mesh(B.tube(spline([(.06, 2.05, 0), (.10, 2.40, 0), (.30, 2.46, 0), (.42, 2.30, 0)], 4), [.022] * 13, 5), 'iron'); q.mesh(B.tube([(.42, 2.30, 0), (.42, 2.16, 0)], [.006, .006], 4), 'iron')
    for i in range(6): a = i * TAU / 6; q.mesh(B.tube([(.42 + math.cos(a) * .10, 1.78, math.sin(a) * .10), (.42 + math.cos(a) * .115, 1.96, math.sin(a) * .115), (.42 + math.cos(a) * .07, 2.12, math.sin(a) * .07)], [.008] * 3, 4), 'iron')
    q.mesh(B.lathe([(1e-3, 0), (.125, 0), (.13, .03), (1e-3, .035)], 10), 'iron', (.42, 1.75, 0)); q.mesh(B.lathe([(.10, 0), (.05, .07), (.012, .11), (1e-3, .115)], 10), 'iron', (.42, 2.09, 0)); q.candle((.42, 1.79, 0), .035, .15); q.stone(3611, .55, .30, .5, stuff='tor', tris=90, at=(.05, -.08, .05)); q.stone(3612, .4, .22, .36, stuff='tor', tris=70, at=(-.28, -.06, .16))
    lash(q, (.05, 1.95, 0), .04, n=4, w=.010); [rags(q, lambda t: ((.04, 1.55 + t * .3, .03), (.5, -1, .3)), 4, (.18, .42), s, .018) for s in ('wool', 'red', 'linen')]; q.mesh(B.tube([(.07, 1.9, .03), (.10, 1.62, .07), (.02, 1.45, .08), (-.05, 1.62, .06), (.03, 1.9, .02)], [.007] * 5, 4), 'twig'); q.mesh(B.box(.10, .015, .015, (.02, 1.40, .09)), 'bone'); q.mesh(B.box(.015, .15, .015, (.02, 1.385, .09)), 'bone'); tussock(q, (-.1, 0, -.15), 16, .38)
    return q.bake('v_lantern', dict(WILD, land=('dust', .06), light=1.05), out=512)
@thing
def v_brand():
    """A goblin's idea of a street lamp: a cage on three spears, and whatever burns."""
    q = Heap(367); g = q.g
    for i in range(3): a = i * TAU / 3 + .4; shaft(q, (math.cos(a) * .42, -.1, math.sin(a) * .42), (-math.cos(a) * .20, 1.72, -math.sin(a) * .20), .026); q.mesh(B.tube([(-math.cos(a) * .20, 1.72, -math.sin(a) * .20), (-math.cos(a) * .24, 1.95, -math.sin(a) * .24)], [.030, .003], 5), 'iron')
    lash(q, (0, 1.12, 0), .075, n=5, w=.014); q.mesh(B.lathe([(1e-3, 0), (.16, .02), (.27, .16), (.31, .32), (.29, .32), (.24, .17), (1e-3, .06)], 12), 'rust', (0, 1.28, 0)); [q.mesh(B.spike(.03), 'rust', (math.cos(i * .9) * .30, 1.58, math.sin(i * .9) * .30), (math.sin(i * .9) * 26, 0, -math.cos(i * .9) * 26), .24) for i in range(7)]
    for i in range(9): a = i * 2.4; q.mesh(B.tube([(math.cos(a) * .16, 1.50, math.sin(a) * .16), (-math.cos(a) * .10, 1.66 + .02 * i % 3, -math.sin(a) * .10)], [.032, .028], 5), 'char')
    for i in range(7): a = i * 2.4 + 1; q.mesh(B.ball(.05, n=6, m=4), 'ember', (math.cos(a) * .13, 1.55, math.sin(a) * .13))
    skull(q, (.02, 1.02, .16), .15, 10); rags(q, lambda t: ((math.cos(t * 6) * .30, 1.40, math.sin(t * 6) * .30), (math.cos(t * 6) * .3, -1, math.sin(t * 6) * .3)), 14, (.1, .4), 'red', .02); return q.bake('v_brand', dict(WILD, blood=.3, glow=((1., .40, .06), .35, 1.6)), out=512)
@thing
def v_pitlamp():
    """A kobold's candle: tallow in a skull, on a prop that holds up more than it should."""
    q = Heap(373); g = q.g; shaft(q, (0, -.1, 0), (.03, 1.18, .02), .085, 'ash', 8); shaft(q, (-.46, 1.12, 0), (.46, 1.22, 0), .065, 'ash', 7); lash(q, (.02, 1.10, .01), .13, (.3, 1, 0), 4, .018); shaft(q, (-.38, .55, .0), (-.02, .95, 0), .045, 'ash', 6); q.take('t_skull_candles', .62, (.06, 1.20, 0), (0, 0, 0), 1500)
    [q.stone(3730 + i, .3, .22, .28, stuff='tor', tris=60, at=(g.normal() * .3, -.05, g.normal() * .3)) for i in range(5)]; q.take('v_pick', .95, (-.42, 0, .18), (12, 20, -20), 300); return q.bake('v_pitlamp', dict(WILD, land=('mud', .12)), out=512)

# ------------------------------------------------------------------------------------------------ what one finds
@thing
def v_tor():
    """Nobody built it. That is what makes it worse."""
    q = Heap(401); g = q.g; y = -.3
    for i, (w, h) in enumerate(((5.2, 1.5), (4.3, 1.0), (4.7, .75), (3.6, 1.15), (4.0, .62), (2.9, .95), (3.3, .55), (1.9, .8))): q.stone(4010 + i, w, h, w * .72, stuff='tor', tris=330, cuts=8, taper=.05, rough=.030, round_=6.5, at=(g.normal() * .16 + .07 * i, y, g.normal() * .14), rot=(g.normal() * 2, g.uniform(-26, 26), g.normal() * 2.4)); y += h * .92
    for i in range(7): a = i * .95; s = g.uniform(.7, 1.5); q.stone(4030 + i, s * 1.2, s * .7, s, stuff='tor', tris=130, cuts=6, taper=.08, rough=.04, at=(math.cos(a) * 3.0, -.15, math.sin(a) * 2.4), rot=(g.normal() * 9, g.uniform(0, 90), g.normal() * 9))
    for i in range(9): a = i * .72; tussock(q, (math.cos(a) * 3.1, 0, math.sin(a) * 2.5), 16, .5)
    return q.bake('v_tor', dict(WILD, land=('moss', .16), light=1.02, blood=0), out=1024)
@thing
def v_wheel():
    """The Hollow Vale's answer to a thief: a cartwheel on a mast, where the birds can reach."""
    q = Heap(409); g = q.g; shaft(q, (0, -.2, 0), (.10, 4.6, .02), .13, 'ash', 9, .02, .085); [shaft(q, (math.cos(a) * .95, -.1, math.sin(a) * .95), (.03, 1.25, 0), .055, 'ash', 6) for a in (.4, 1.97, 3.5, 5.1)]; T = turn((9, 0, -7)); c = np.array([.10, 4.62, 0]); go = lambda p: tuple(c + T @ np.array(p, float))
    for r, w in ((1.22, .062), (.24, .075)): q.mesh(B.tube([go((math.cos(a) * r, .0, math.sin(a) * r)) for a in np.linspace(0, TAU, 29 if r > 1 else 13)], [w] * (29 if r > 1 else 13), 6), 'ash')
    for i in range(9): a = i * TAU / 9; q.mesh(B.tube([go((math.cos(a) * .2, 0, math.sin(a) * .2)), go((math.cos(a) * 1.2, 0, math.sin(a) * 1.2))], [.038, .032], 5), 'ash')
    q.mesh(B.tube([go((math.cos(a) * 1.29, .0, math.sin(a) * 1.29)) for a in np.linspace(0, TAU, 25)], [.016] * 25, 4), 'rust')
    q.take(M + 'possessed_man_2', 1.80, tuple(c + [-.02, -.86, .16]), (0, 0, 0), 3000, pose=dict(spine=(-62, 0, 0), chest=(-26, 0, 6), neck=(-30, 0, 14), head=(-34, 0, 20), armL=('to', .92, -.10, -.36), foreL=('to', .62, -.76, -.2), armR=('to', -.90, .05, -.42), foreR=('to', -.45, -.88, .1), thighL=('to', .42, .12, .90), shinL=('to', .30, -.93, .16), thighR=('to', -.36, .05, .93), shinR=('to', -.50, -.82, .22)), big=True, look=lambda c: c * [.80, .72, .58])
    for i in range(5): a = 1. + i * 1.3; rags(q, lambda t: (go((math.cos(a + t * .3) * 1.1, -.04, math.sin(a + t * .3) * 1.1)), (math.cos(a) * .2, -1, math.sin(a) * .2)), 5, (.3, .9), ('linen', 'red', 'wool')[i % 3], .03)
    for x, z, y0 in ((1.12, .30, 0), (-.7, -.9, 0), (.35, 1.2, 0)): crow(q, go((x, .08, z)), g.uniform(0, 360))
    [q.stone(4090 + i, .5, .3, .42, stuff='tor', tris=70, at=(math.cos(i * 1.3) * .7, -.08, math.sin(i * 1.3) * .7)) for i in range(5)]; skull(q, (.62, .12, .52), .17, 40); q.mesh(B.tube([(.3, .05, .8), (.62, .07, .95)], [.028, .022], 5), 'bone'); [tussock(q, (g.normal() * .8, 0, g.normal() * .8), 14, .4) for _ in range(5)]
    return q.bake('v_wheel', dict(WILD, blood=.45, light=1.0), out=1024)
def crow(q, at, yaw=0, s=1.):
    """It does not fly up when you come. Why should it."""
    at = np.array(at, float); R = turn((0, yaw, 0)); go = lambda p: tuple(at + R @ (np.array(p, float) * s)); q.mesh(B.tube([go(p) for p in ((0, .10, -.17), (0, .14, -.08), (0, .19, .04), (0, .25, .11), (0, .31, .15), (0, .32, .21))], [.012 * s, .055 * s, .075 * s, .058 * s, .045 * s, .018 * s], 7, flat=1), 'black'); q.mesh(B.tube([go((0, .315, .20)), go((0, .295, .30))], [.018 * s, .003 * s], 5), 'black')
    q.mesh(B.tube([go((0, .12, -.14)), go((0, .05, -.38))], [.05 * s, .035 * s], 5), 'black'); [q.mesh(B.tube([go((d * .03, 0, .02)), go((d * .03, .13, .03))], [.008 * s] * 2, 4), 'black') for d in (-1, 1)]; [q.add([go((d * .06, .22, .08)), go((d * .085, .13, -.06)), go((d * .035, .09, -.30)), go((d * .03, .20, -.10))], [(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)], 'black') for d in (-1, 1)]
@thing
def v_inn():
    """The Last Lamp, on the old road. It burnt with the doors barred, and they were barred from outside. The chimney did not mind."""
    q = Heap(421); g = q.g; W, D = 8.0, 5.4
    def course(a, b, h, seed, t=.52):
        a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = max(1, int(L / .72)); yaw = math.degrees(math.atan2(-(b - a)[1], (b - a)[0]))
        for j in range(int(h / .36) + 1):
            for i in range(n):
                f = (i + .5 + (.25 if j % 2 else -.05)) / n; top = h * (.55 + .5 * abs(nz(f * 3, seed, 2.)) + .30 * (abs(f - .5) > .32))
                if j * .36 > top: continue
                p = a + (b - a) * min(.98, max(.02, f)); q.stone(seed * 100 + j * 17 + i, L / n * 1.05, .40, t * g.uniform(.9, 1.08), stuff='tor' if (i + j) % 4 else 'rubble', tris=54, cuts=4, taper=.0, round_=9., rough=.03, at=(p[0], j * .36 - .1, p[1]), rot=(0, yaw + g.normal() * 2, 0), sub=3)
    x0, x1, z0, z1 = -W / 2, W / 2, -D / 2, D / 2; course((x0, z0), (x1, z0), 1.7, 41); course((x0, z0), (x0, z1), 1.9, 42); course((x1, z0), (x1, z1), 1.2, 43); course((x0, z1), (-1.3, z1), 1.1, 44); course((1.0, z1), (x1, z1), .8, 45)
    y = -.1                                                                                       # the chimney: two flues, taller than anything for a mile
    for j in range(17): w = 1.9 - .055 * j if j > 5 else 2.7 - .06 * j; q.stone(4400 + j, w, .50, 1.35 - .03 * j, stuff='tor' if j % 3 else 'rubble', tris=110, cuts=5, taper=.0, round_=9., rough=.03, at=(x0 + 1.75 + g.normal() * .03, y, z0 + .25 + g.normal() * .03), rot=(0, g.normal() * 3, 0)); y += .445
    q.mesh(B.box(1.35, 1.05, .30, (x0 + 1.75, .72, z0 + 1.02)), 'black'); q.mesh(B.box(2.5, .24, .5, (x0 + 1.75, 1.38, z0 + 1.02)), 'char'); [q.stone(4450 + i, .42, .30, .40, stuff='rubble', tris=50, at=(x0 + 1.4 + i * .5, y - .06, z0 + .2)) for i in range(2)]
    post = lambda a, b, r=.13: q.mesh(B.tube(np.array([a, (np.array(a) + b) / 2 + g.normal(size=3) * .05, b], float), [r, r * .92, r * .6], 6), 'char')
    for a, b in (((x1, 0, z0), (x1 + .1, 3.3, z0)), ((x1, 0, z1), (x1 - .2, 2.2, z1 + .1)), ((x0, 0, z1), (x0, 2.9, z1)), ((.6, 0, z0), (.7, 3.4, z0 + .1)), ((-1.3, 0, z1), (-1.35, 2.5, z1)), ((1.0, 0, z1), (1.05, 2.45, z1)), ((-1.5, 2.45, z1), (1.3, 2.38, z1)), ((.6, 3.35, z0), (x1 + .1, 3.25, z0)), ((x1, 3.25, z0), (2.2, .3, .6)), ((.7, 3.3, z0), (.2, .25, 1.2)), ((x0 + .1, 2.8, z1), (-1.2, .2, .4)), ((2.9, 3.3, z0), (3.4, .8, z1 - .2)), ((-.6, .2, -1.4), (2.6, .55, .9)), ((1.8, .2, -1.6), (3.0, .35, 1.6))): post(a, b)
    v, t = field(lambda u, w: (x1 - .02 + .05 * nz(u * 5, w * 5), .75 + w * 2.2, z0 + .1 + u * 2.6), 7, 6); t = torn(v, t, lambda c: c[1] < 2.6 - (c[2] - z0) * .55 + .5 * nz(c[1] * 3, c[2] * 3, 8.)); q.add(v, t, 'daub'); q.add(v, t[:, ::-1], 'daub')
    for i in range(13): q.stone(4500 + i, g.uniform(.4, .8), g.uniform(.25, .45), g.uniform(.4, .7), stuff='rubble' if i % 2 else 'tor', tris=54, at=(g.uniform(x0 + .5, x1 - .4), -.08, g.uniform(z0 + .8, z1 + .9)), rot=(g.normal() * 14, g.uniform(0, 90), g.normal() * 14))
    q.add(*field(lambda u, v: (x0 + .4 + u * (W - .8), .02 + .22 * max(0, nz(u * 6, v * 5, 3.) + .3), z0 + .4 + v * (D - .8)), 14, 10), 'black')
    post((1.05, 2.42, z1), (1.10, 3.35, z1 + .05), .08); post((1.08, 3.2, z1), (2.35, 3.25, z1 + .55), .06); T = turn((0, 24, -16)); s0 = np.array([1.95, 2.55, z1 + .42]); q.mesh(B.box(.92, .72, .06, (0, 0, 0)), 'wood', tuple(s0), (0, -22, -14)); [q.mesh(B.tube([tuple(s0 + [d * .3, .35, 0]), (1.95 + d * .3, 3.22, z1 + .42)], [.010] * 2, 4), 'rust') for d in (-1,)]
    for i in range(3): q.take(M + 'dawn_boneking', 1.7, (-1.0 + .55 * i, .06, z1 - .75 - .1 * i), (0, 160 + 30 * i, 0), 900, pose=DEAD['slump' if i != 1 else 'reach'], look=lambda c: c * [.34, .30, .28]) if i < 2 else 0
    [tussock(q, (g.uniform(x0, x1), 0, z1 + g.uniform(.2, .8)), 16, .5) for _ in range(9)]
    return q.bake('v_inn', dict(land=('ash', .20), sat=.7, light=.95, blood=.05, hue=((1.02, 1, .94), .15)), out=1024, share=.75)
@thing
def v_den():
    """A bank, a hole under the roots of a tree that fell on it, and everything they brought home."""
    q = Heap(431); g = q.g; R = 2.7
    def hill(u, v): a = u * TAU; r = v * R * (1 + .10 * nz(math.cos(a) * 2, math.sin(a) * 2, 5.)); y = 1.75 * (1 - v ** 2.2) + .22 * nz(math.cos(a) * r, math.sin(a) * r, 9.); z = math.sin(a) * r * .85; x = math.cos(a) * r; k = max(0, 1 - ((x / .85) ** 2 + ((z - 1.8) / 1.3) ** 2)); return (x, max(-.12, y * (1 - .96 * min(1, k * 1.7))), z)
    q.add(*field(hill, 34, 14)[0:1], field(hill, 34, 14)[1][:, ::-1], 'peat'); q.add(*field(lambda u, v: ((u - .5) * 1.5, .0 + math.sin(u * 3.14) * 1.05 * v, .95 + .25 * (1 - v)), 10, 5), 'black')
    P = limb(q, [(-3.0, .9, -.5), (-1.5, 1.7, -.1), (0, 1.72, .45), (1.5, 1.95, .55), (3.4, 2.9, .3)], .40, .16, 'ash', 10, 5)
    for i in range(12): a = i * .52; x = -1.45 + i * .27; limb(q, [(x, 1.6, .62), (x + .1 * math.sin(a), 1.35 + .1 * math.cos(a), 1.35), (x * 1.15, .75, 1.55 + .2 * math.sin(a * 2)), (x * 1.3, -.1, 1.85 + .3 * math.cos(a * 3))], .10, .025, 'ash', 6, 4) if abs(x) > .55 else limb(q, [(x, 1.62, .7), (x * 1.2, 1.25, 1.42), (x * 1.6, .95 + .1 * math.sin(a), 1.60)], .07, .012, 'ash', 5, 4)
    for i in range(6): a = i * 1.05; limb(q, [(-3.0, .9, -.5), (-3.4, 1.0 + .5 * math.sin(a), -.5 + .5 * math.cos(a)), (-3.9 + .3 * g.random(), .9 + 1.1 * math.sin(a), -.5 + 1.1 * math.cos(a))], .15, .02, 'ash', 6, 3)
    for i in range(10): a = g.uniform(.2, 2.9); r = g.uniform(1.9, 3.0); x, z = math.cos(a) * r, math.sin(a) * r * .8 + .5; q.mesh(B.tube([(x, .05, z), (x + g.normal() * .3, .08, z + g.normal() * .3)], [.030, .024], 5), 'bone')
    [skull(q, p, s, y, l) for p, s, y, l in (((.95, .12, 2.55), .20, 20, 0), ((-.75, .13, 2.75), .26, -30, 1), ((-1.5, .10, 2.35), .17, 60, 0), ((.25, .10, 3.0), .16, 170, 0))]
    for i in range(4): x = .6 + .22 * i; q.mesh(B.tube([(x, .04, 2.0), (x + .05, .30, 2.05), (x + .10, .36, 2.28), (x + .10, .12, 2.42)], [.016, .020, .016, .008], 4), 'bone')
    rags(q, lambda t: ((-1.2 + t * .7, .08, 2.2 + t * .3), (1, .1, .4)), 9, (.3, .8), 'red', .05); [tussock(q, (math.cos(i * .6) * 2.7, .05, math.sin(i * .6) * 2.2), 20, .5) for i in range(10) if not 1 < i * .6 < 2.2]; q.fringe(lambda t: ((lambda a, r: hill(a / TAU, r))(t * TAU, g.uniform(.2, .8)), (0, .4, 0)), 170, .40, 'bent')
    return q.bake('v_den', dict(land=('moss', .14), sat=.8, blood=.30, light=1.0), out=1024)
@thing
def v_dig():
    """The kobolds go down after something. The rope is longer than it was yesterday."""
    q = Heap(439); g = q.g
    def ring(u, v): a = u * TAU; r = .95 + v * 1.75; return (math.cos(a) * r, (.62 * math.sin(min(1, v * 1.25) * 3.14) ** .8 if v < .8 else .62 * math.sin(3.14 * v) ** .8 * .8) * (.75 + .5 * nz(math.cos(a) * 2, math.sin(a) * 2, 6.)) - .05 - .06 * (v > .95), math.sin(a) * r)
    v, t = field(ring, 30, 8); q.add(v, t[:, ::-1], 'peat'); q.add(*field(lambda u, w: (math.cos(u * TAU) * (.97 - .10 * w), .02 - w * .9 + .02, math.sin(u * TAU) * (.97 - .10 * w)), 20, 3), 'dirt'); v, t = field(lambda u, w: (math.cos(u * TAU) * .92 * w, -.02, math.sin(u * TAU) * .92 * w), 18, 2); q.add(v, t[:, ::-1], 'black')
    for s in (-1, 1): shaft(q, (s * 1.35, 0, -.6), (s * 1.08, 2.05, 0), .075, 'ash', 7); shaft(q, (s * 1.35, 0, .6), (s * 1.10, 2.05, 0), .075, 'ash', 7); lash(q, (s * 1.12, 1.92, 0), .13, (0, 1, 0), 4, .020)
    q.mesh(B.tube([(-1.6, 1.92, 0), (1.55, 1.95, 0)], [.085, .075], 8), 'ash'); q.mesh(B.tube([(1.55, 1.95, 0), (1.72, 1.95, 0), (1.74, 1.55, .05), (1.98, 1.54, .05)], [.03, .03, .03, .03], 6), 'rust'); lash(q, (.05, 1.935, 0), .115, (1, 0, 0), 9, .020); q.mesh(B.tube([(.12, 1.90, .10), (.12, 1.2, .08), (.10, .52, .02)], [.020] * 3, 5), 'hide')
    q.mesh(B.lathe([(1e-3, 0), (.19, 0), (.23, .36), (.21, .36), (.17, .05), (1e-3, .05)], 12), 'wood', (.10, .10, 0)); q.mesh(B.tube([(-.10, .44, 0), (.10, .60, 0), (.30, .44, 0)], [.012] * 3, 4), 'rust')
    for i in range(16): a = g.uniform(0, TAU); r = g.uniform(1.4, 2.6); s = g.uniform(.18, .42); q.stone(4390 + i, s * 1.2, s * .8, s, stuff='tor' if i % 3 else 'rubble', tris=50, at=(math.cos(a) * r, .25 * (r < 2.1), math.sin(a) * r), rot=(g.normal() * 20, 0, g.normal() * 20))
    [q.take('v_pick', 1.05, p, r, 330) for p, r in (((-1.75, -.12, .95), (10, 0, 24)), ((1.75, -.05, -1.0), (-16, 30, 14)))]; skull(q, (-1.05, 2.12, 0), .16, 0, 1); shaft(q, (.75, -.8, .55), (.85, .75, .85), .035); shaft(q, (.42, -.8, .75), (.50, .78, 1.05), .035); [q.mesh(B.tube([(.78 + .04 * i, -.2 + .28 * i, .62 + .09 * i), (.44 + .03 * i, -.2 + .28 * i, .80 + .09 * i)], [.022, .022], 5), 'ash') for i in range(4)]
    return q.bake('v_dig', dict(land=('mud', .18), sat=.8, blood=.10, light=1.02), out=1024)
@thing
def v_pilgrims():
    """Their camp. Seven staves against a sail, seven pairs of shoes in a row, and the bread cut."""
    q = Heap(443); g = q.g
    for x in (-1.7, 1.7): shaft(q, (x, -.1, .75), (x * .98, 1.95, .70), .045, 'ash', 7)
    shaft(q, (-1.9, 1.95, .70), (1.95, 1.90, .70), .04, 'ash', 7); sail = lambda u, v: (-1.85 + u * 3.7, 1.98 - v * 1.95 - .22 * math.sin(v * 3.14) * math.sin(u * 3.14) + .03 * nz(u * 9, v * 9), .70 - v * 2.2 - .04 * math.sin(u * 20) * v); v, t = field(sail, 20, 12); t = torn(v, t, lambda c: not ((c[0] - 1.0) ** 2 * 5 + (c[1] - .9) ** 2 * 7 < .32 + .3 * nz(c[0] * 5, c[1] * 5, 3.))); q.add(v, t, 'wool'); q.add(v, t[:, ::-1], 'wool')
    for i in range(7): x = -1.45 + i * .30; shaft(q, (x, 0, 1.12 + .02 * g.normal()), (x + g.normal() * .06, 1.80 + g.uniform(-.1, .22), .74), .021, 'ash', 6); q.mesh(B.tube([(x, 1.78, .76), (x + .06, 1.90, .78), (x, 2.0, .77)], [.012, .012, .006], 5), 'ash') if i % 2 else 0
    for i in range(7):
        for d in (-1, 1): x = -1.5 + i * .46 + d * .075; z = 1.95 + g.normal() * .03; q.mesh(B.tube([(x, .055, z - .10), (x, .062, z), (x + d * .005, .045, z + .12), (x + d * .004, .035, z + .17)], [.045, .050, .044, .018], 6), 'hide'); q.mesh(B.lathe([(.030, 0), (.046, .02), (.050, .11), (.040, .11)], 8), 'hide', (x, .06, z - .08))
    for i in range(4): x = -1.2 + i * .8; q.add(*field(lambda u, v: (x + (u - .5) * .62, .05 + .16 * math.sin(u * 3.14) * (.6 + .5 * nz(v * 4, i)), -.75 + v * 1.45), 6, 8), ('wool', 'cloth', 'linen', 'wool')[i]); q.mesh(B.ball(.16, n=9, m=6, squash=.6), 'cloth' if i % 2 else 'hide', (x, .14, .66))
    q.mesh(B.box(.62, .05, .40, (1.35, .30, 1.35)), 'wood'); [q.mesh(B.tube([(1.35 + a * .26, 0, 1.35 + b * .15), (1.35 + a * .24, .29, 1.35 + b * .13)], [.022] * 2, 5), 'ash') for a in (-1, 1) for b in (-1, 1)]; q.mesh(B.ball(.13, n=9, m=6, squash=.6), 'straw', (1.25, .38, 1.35)); [q.mesh(B.box(.14, .03, .11, (1.47 + .06 * i, .345 + .012 * i, 1.38)), 'straw') for i in range(3)]; q.candle((1.55, .33, 1.25), .024, .10)
    return q.bake('v_pilgrims', dict(land=('dust', .08), sat=.8, blood=.10, light=1.05), out=1024)
@thing
def v_campfire():
    """It has been burning for a week. Nobody has put anything on it."""
    q = Heap(449); g = q.g; [q.stone(4490 + i, .36, .24, .30, stuff='tor', tris=60, cuts=5, at=(math.cos(i * .7) * .62, -.05, math.sin(i * .7) * .62), rot=(0, g.uniform(0, 90), 0)) for i in range(9)]; q.add(*field(lambda u, v: (math.cos(u * TAU) * .60 * (1 - v), .02 + .10 * v, math.sin(u * TAU) * .60 * (1 - v)), 14, 3), 'black')
    for i in range(6): a = i * 1.05; q.mesh(B.tube([(math.cos(a) * .52, .05, math.sin(a) * .52), (math.cos(a) * .06, .26, math.sin(a) * .06)], [.055, .045], 6), 'char')
    for i in range(9): a = i * 2.4; q.mesh(B.ball(.045, n=6, m=4), 'ember', (math.cos(a) * .20, .12, math.sin(a) * .20))
    for i in range(3): a = i * TAU / 3 + .5; shaft(q, (math.cos(a) * .85, -.05, math.sin(a) * .85), (-math.cos(a) * .06, 1.62, -math.sin(a) * .06), .026)
    lash(q, (0, 1.52, 0), .06, n=4, w=.014); q.mesh(B.tube([(0, 1.5, 0), (.01, .98, 0)], [.008] * 2, 4), 'rust'); q.mesh(B.lathe([(1e-3, 0), (.15, .02), (.23, .13), (.22, .27), (.24, .30), (.20, .29), (.19, .14), (1e-3, .06)], 14), 'iron', (.01, .60, 0)); q.mesh(B.tube([(-.21, .88, 0), (0, 1.02, 0), (.23, .88, 0)], [.009] * 3, 4), 'iron')
    return q.bake('v_campfire', dict(WILD, land=('ash', .16), blood=0, glow=((1., .40, .06), .35, 1.7)), out=512)
@thing
def v_marker():
    """A hand cut in stone, pointing. Someone has turned the stone."""
    q = Heap(457); q.stone(4570, .85, 2.15, .42, stuff='tor', tris=420, cuts=7, taper=.16, rough=.035, at=(0, -.12, 0), rot=(4, 0, -7)); q.stone(4571, 1.35, .32, .95, stuff='tor', tris=130, cuts=5, at=(0, -.10, 0)); g = q.g; H = lambda *P: [(-.06 + (x + .0) * 1.75, 1.36 + (y - 1.31) * 1.75, z) for x, y, z in P]; q.mesh(B.tube(H((-.26, 1.27, .20), (-.02, 1.30, .245), (.12, 1.31, .245)), [.10, .15, .13], 7), 'tor')
    for i, (y, l) in enumerate(((1.375, .26), (1.325, .07), (1.28, .06), (1.24, .05))): q.mesh(B.tube(H((.12, y, .255), (.12 + l, y + .004, .255)), [.052, .040], 6), 'tor')
    q.mesh(B.tube(H((.02, 1.36, .25), (.07, 1.45, .26)), [.056, .040], 6), 'tor'); q.carve((-.04, .78, .22), (1, 0, 0), (0, 1, 0), .20, 'zigzag', reach=.3); rags(q, lambda t: ((-.25 + t * .5, 1.86, .22), (0, -1, .3)), 6, (.2, .5), 'red', .025); crow(q, (-.08, 1.98, 0), 60); [tussock(q, (math.cos(i) * .6, 0, math.sin(i) * .5), 16, .46) for i in range(6)]
    return q.bake('v_marker', dict(WILD, land=('moss', .16), light=1.05), out=512)
@thing
def v_totem():
    """Whose heath this is, says the warband."""
    q = Heap(461); g = q.g; shaft(q, (0, -.1, 0), (.05, 3.1, 0), .05, 'ash', 8); shaft(q, (-.62, 2.55, .02), (.66, 2.62, .02), .034, 'ash', 6); lash(q, (.04, 2.58, .02), .075, (.4, 1, 0), 5, .016); skull(q, (.05, 3.18, .04), .30, 0, 1); [q.mesh(B.tube([(.05 + s * .10, 3.22, 0), (.05 + s * .34, 3.42, -.05), (.05 + s * .40, 3.72, .04)], [.045, .035, .006], 6), 'bone') for s in (-1, 1)]
    [(q.mesh(B.tube([(x, 2.58, .03), (x, 2.58 - l, .04)], [.008] * 2, 4), 'hide'), skull(q, (x, 2.42 - l, .05), .15, 20 * x)) for x, l in ((-.52, .22), (.56, .36))]; v, t = field(lambda u, w: (-.34 + u * .72, 2.52 - w * 1.05, .06 + .05 * math.sin(u * 9 + w * 3)), 8, 10); t = torn(v, t, lambda c: c[1] > 1.62 + .28 * abs(math.sin(c[0] * 14))); q.add(v, t, 'red'); q.add(v, t[:, ::-1], 'red')
    q.mesh(B.tube([(.02 + math.cos(a) * .17, 2.05 + math.sin(a) * .17, .13) for a in np.linspace(.6, 5.7, 14)], [.018] * 14, 4), 'black'); q.mesh(B.tube([(-.12, 1.90, .13), (.16, 2.20, .13)], [.018] * 2, 4), 'black'); [q.stone(4610 + i, .36, .26, .3, stuff='tor', tris=60, at=(math.cos(i * 1.5) * .26, -.06, math.sin(i * 1.5) * .26)) for i in range(4)]
    return q.bake('v_totem', dict(WILD, blood=.4, light=1.02), out=512)
@thing
def v_wardrum():
    """Two bullocks went into the skin. One hears it as far as the river."""
    q = Heap(463); g = q.g; T = turn((62, 0, 0)); c = np.array([0, 1.42, .05]); go = lambda p: tuple(c + T @ np.array(p, float)); v, _, f = B.put(B.lathe([(.60, -.55), (.74, -.35), (.80, 0), (.74, .35), (.60, .55)], 20), (0, 0, 0)); q.add(v @ T.T + c, f, 'wood')
    for s in (-1, 1): v, _, f = B.put(B.lathe([(1e-3, .02), (.45, .015), (.60, 0), (.64, -.04), (.64, -.12)] if s > 0 else [(.64, .12), (.64, .04), (.60, 0), (1e-3, -.02)], 20), (0, s * .56, 0)); q.add(v @ T.T + c, f, 'skin')
    for i in range(10): a = i * TAU / 10; b = a + TAU / 20; q.mesh(B.tube([go((math.cos(a) * .66, .48, math.sin(a) * .66)), go((math.cos(b) * .84, 0, math.sin(b) * .84)), go((math.cos(a + TAU / 10) * .66, -.48, math.sin(a + TAU / 10) * .66))], [.012] * 3, 4), 'hide')
    for s in (-1, 1): shaft(q, (s * .98, -.1, .55), (s * .84, 2.35, -.32), .062, 'ash', 7); shaft(q, (s * .98, -.1, -.65), (s * .86, 1.75, .25), .055, 'ash', 7); lash(q, (s * .88, 1.42, .02), .14, (0, 1, 0), 4, .018); skull(q, (s * .84, 2.44, -.32), .19, s * 20, s > 0)
    q.mesh(B.tube([(-1.0, .45, .4), (1.0, .42, .4)], [.045] * 2, 6), 'ash'); q.mesh(B.tube([(.45, .05, .95), (.25, .62, .60)], [.030, .026], 6), 'ash'); q.mesh(B.ball(.09, n=8, m=6), 'hide', (.24, .66, .58)); rags(q, lambda t: ((-.8 + t * 1.6, 2.0, -.25), (0, -1, .2)), 10, (.2, .6), 'red', .03)
    return q.bake('v_wardrum', dict(WILD, blood=.35, light=1.02), out=512)
@thing
def v_peatstack():
    """Cut, stacked to dry, never fetched."""
    q = Heap(467); g = q.g; y = 0
    for j in range(6):
        n = 5 - (j > 2) - (j > 4)
        for i in range(n): q.stone(4670 + j * 9 + i, .34, .17, .62 - .05 * j, stuff='peat', tris=44, cuts=3, taper=.0, round_=8., at=((i - (n - 1) / 2) * .30, y - .02, g.normal() * .03), rot=(g.normal() * 3, 90 * (j % 2) * 0 + g.normal() * 6, g.normal() * 3))
        y += .155
    q.fringe(lambda t: ((-.5 + t, y, 0), (0, .2, 1)), 26, .28); return q.bake('v_peatstack', dict(sat=.85, blood=0, land=('moss', .10), light=.95), out=512)
@thing
def v_cagecart():
    """What the warband keeps for later. The door is open."""
    q = Heap(479); g = q.g
    for s in (-1, 1):
        c = np.array([-.25, .56, s * .82]); q.mesh(B.tube([c + [math.cos(a) * .55, math.sin(a) * .55, 0] for a in np.linspace(0, TAU, 21)], [.055] * 21, 6), 'ash'); [q.mesh(B.tube([c, c + [math.cos(i * TAU / 8) * .53, math.sin(i * TAU / 8) * .53, 0]], [.034, .026], 5), 'ash') for i in range(8)]; q.mesh(B.ball(.11, n=8, m=6), 'rust', tuple(c)); q.mesh(B.tube([(-1.5, .86, s * .5), (1.2, .74, s * .5), (2.3, .12, s * .36)], [.055, .055, .045], 6), 'ash')
    q.mesh(B.tube([(-.25, .56, -.95), (-.25, .56, .95)], [.05] * 2, 6), 'ash'); [q.mesh(B.box(.30, .05, 1.35, (-1.25 + i * .33, .92 - .012 * i, 0), (0, g.normal() * 2, 0)), 'wood') for i in range(8)]; X = [-1.35 + i * .33 for i in range(8)]
    for i, x in enumerate(X): [q.mesh(B.tube([(x, .90, s * .62), (x + g.normal() * .03, 1.5, s * .64), (x, 2.05, s * .60)], [.028] * 3, 5), 'ash') for s in (-1, 1)]; q.mesh(B.tube([(x, 2.03, -.62), (x, 2.16, 0), (x, 2.03, .62)], [.028] * 3, 5), 'ash')
    for s in (-1, 1): q.mesh(B.tube([(-1.45, 2.05, s * .62), (1.05, 2.03, s * .62)], [.036] * 2, 6), 'ash')
    for z in (-.35, 0, .35): q.mesh(B.tube([(1.0, .9, z), (1.0, 2.1, z)], [.026] * 2, 5), 'ash')
    q.take(M + 'dawn_boneking', 1.0, (-.55, .93, -.10), (0, 70, 0), 1500, pose=DEAD['slump'], look=lambda c: c * [.86, .80, .64]); [q.mesh(B.tube([(-1.45, .95 + .3 * i, -.5), (-1.95, .8 + .22 * i, -.9)], [.026] * 2, 5), 'ash') for i in range(4)]; [q.mesh(B.tube([(-1.44 - .1 * i, 1.0 + .05 * i, -.55 - .09 * i), (-1.44 - .1 * i, 1.95, -.55 - .09 * i)], [.024] * 2, 5), 'ash') for i in range(4)]; q.fringe(lambda t: ((-1.3 + t * 2.2, .95, g.uniform(-.5, .5)), (0, .1, 0)), 40, .22, 'straw' if 0 else 'bent'); rags(q, lambda t: ((-1.4 + t * 2.4, 2.02, .64), (0, -1, .2)), 9, (.2, .5), 'red', .03)
    return q.bake('v_cagecart', dict(WILD, blood=.35, light=1.0), out=1024)
@thing
def v_tuskoak():
    """The oak he comes to when he itches. No bark up to twice a man's height; higher up, a dog's collar."""
    q = Heap(487); g = q.g; P = limb(q, [(0, -.2, 0), (.10, 1.4, .05), (-.05, 3.0, .10), (.35, 4.6, .0)], .82, .50, 'bark', 13, 4, .03)
    for i in range(9): a = i * TAU / 9 + g.normal() * .15; limb(q, [(math.cos(a) * 2.1, -.15, math.sin(a) * 2.1), (math.cos(a) * 1.25, .12, math.sin(a) * 1.25), (math.cos(a) * .70, .75, math.sin(a) * .70)], .10, .30, 'bark', 7, 4)
    for i in range(6): a = i * 1.1 + .4; l = g.uniform(2.0, 3.3); b = P[-1 - (i % 5)]; Q = limb(q, [b, b + np.array([math.cos(a) * l * .4, l * .22, math.sin(a) * l * .4]), b + np.array([math.cos(a + .3) * l * .8, l * .50, math.sin(a + .3) * l * .8]), b + np.array([math.cos(a + .2) * l * 1.15, l * .48, math.sin(a + .2) * l * 1.15])], .30, .05, 'bark', 8, 4); [limb(q, [Q[k], Q[k] + g.normal(size=3) * [.5, .2, .5] + [0, .5, 0], Q[k] + g.normal(size=3) * [.8, .3, .8] + [0, .9, 0]], .07, .012, 'bark', 5, 3) for k in (6, 8, 10)]
    for i in range(13): a = g.uniform(.2, 2.9); y = g.uniform(.5, 2.5); r = .80 - .06 * y; p = lambda d, h: (math.cos(a + d) * r + .03 * y, y + h, math.sin(a + d) * r + .03); q.mesh(B.tube([p(0, .28), p(.05, .0), p(.12, -.34)], [.012, .070, .012], 5), 'pale')
    q.take('v_boarspear', 2.3, (.28, .75, .62), (62, 8, 0), 420); q.mesh(B.tube([(.62 + math.cos(a) * .20, 3.42 + math.sin(a) * .20, .42) for a in np.linspace(0, TAU, 13)], [.026] * 13, 5), 'hide'); [q.mesh(B.spike(.022), 'iron', (.62 + math.cos(a) * .21, 3.42 + math.sin(a) * .21, .43), (0, 0, math.degrees(a) - 90), .09) for a in np.linspace(0, TAU, 9)[:-1]]
    [tussock(q, (math.cos(i * .7) * 1.9, 0, math.sin(i * .7) * 1.9), 14, .42) for i in range(9)]; return q.bake('v_tuskoak', dict(land=('moss', .12), sat=.8, blood=.20, light=1.0), out=1024)
@thing
def v_kill():
    """A cow, or it was one. They started at the soft end."""
    q = Heap(491); g = q.g; R = lambda u: .44 * max(.02, math.sin(math.pi * (.10 + .80 * u))) ** .55 * (1 + .10 * math.sin(u * 9)); A = lambda w: 1.15 + w * 4.5                       # she lies on her side: hide all round, open along the belly, the ribs standing in the gap
    v, t = field(lambda u, w: (-1.15 + u * 1.85, .30 + R(u) * math.sin(A(w)) * .82 + .02 * nz(u * 7, w * 7), R(u) * math.cos(A(w)) * 1.15 + .03 * nz(u * 6, w * 6, 3.)), 18, 14); t = torn(v, t, lambda c: c[2] < .14 or nz(c[0] * 4, c[1] * 4, c[2] * 4) < .30); q.add(v, t, 'pelt'); q.add(v * [1, .97, .97], t[:, ::-1], 'raw')
    for i in range(9): u = .12 + i * .085; r = R(u) * .95; x = -1.15 + u * 1.85; e = 1.75 if i not in (3, 6) else .8; q.mesh(B.tube([(x + .03 * k, .30 + r * math.sin(a) * .84, r * math.cos(a) * 1.12) for k, a in enumerate(np.linspace(-.95, -.95 + e * 1.25, 8))], np.linspace(.026, .013, 8), 5), 'bone')
    [q.stone(4950 + i, .30, .14, .22, stuff='raw', tris=60, cuts=6, rough=.1, at=(-.7 + i * .33, .16, .02 + .05 * g.normal())) for i in range(4)]; limb(q, [(.66, .40, -.02), (.92, .44, .06), (1.18, .30, .22)], .17, .11, 'pelt', 8, 4, .02); limb(q, [(-1.08, .34, 0), (-1.4, .20, .1), (-1.62, .03, .3)], .035, .015, 'pelt', 5, 4)
    skull(q, (1.35, .20, .28), .34, 70, 1); [q.mesh(B.tube([(1.30, .36, .28 + s * .10), (1.24, .46, .28 + s * .30), (1.34, .62, .28 + s * .36)], [.040, .030, .005], 6), 'bone') for s in (-1, 1)]
    [q.mesh(B.tube([(x, .12, z), (x + .35 * d, .10, z + .35), (x + .2 * d, .05, z + .62)], [.060, .042, .046], 6), 'pelt') for x, z, d in ((-1.0, .2, -1), (.55, .3, 1))]; crow(q, (-.15, .585, -.10), 120); crow(q, (.9, .04, .95), 250); [q.stone(4910 + _, .26 * g.uniform(.6, 1.3), .07, .20, stuff='raw', tris=40, cuts=5, rough=.12, at=(g.normal() * .6, -.01, .35 + g.normal() * .3), rot=(0, g.uniform(0, 360), 0)) for _ in range(9)]
    return q.bake('v_kill', dict(WILD, blood=1.0, light=1.0), out=512)

# ------------------------------------------------------------------------------------------------ what they wear
@thing
def v_shells():
    """A pilgrim's shells, one for every shrine. There is a hook left empty."""
    q = Heap(501); g = q.g; q.mesh(B.tube([(math.cos(a) * .22, .30 + math.sin(a) * (.30 if math.sin(a) < 0 else .10), .02 * math.cos(a * 2)) for a in np.linspace(.35, 2.79 - TAU, 17)], [.010] * 17, 5), 'hide')
    for i in range(6): a = -.45 - i * .45; p = np.array([math.cos(a) * .22, .30 + math.sin(a) * .30 - .05, .03]); q.mesh(B.put(B.slab([(-.012, .03), (.012, .03), (.045, -.03), (.030, -.055), (0, -.062), (-.030, -.055), (-.045, -.03)], .018, .5), rot=(0, 0, math.degrees(a) + 90)), 'bone', tuple(p), (0, 0, 0), 1.25); [q.mesh(B.tube([p + [0, .02, .014], p + [(j - 1) * .028, -.060, .014]], [.004, .004], 4), 'hide') for j in range(3)]
    q.mesh(B.tube([(.0, -.02, .03), (.0, -.10, .035)], [.006, .006], 4), 'hide'); q.mesh(B.tube([(0, -.10, .035), (.02, -.13, .05), (-.005, -.14, .04)], [.006] * 3, 4), 'iron'); return q.bake('v_shells', dict(WILD, light=1.1), out=512)
@thing
def v_cubskulls():
    """Nine small ones on a cord. They were hers."""
    q = Heap(503); g = q.g; R = lambda a: np.array([math.cos(a) * .27, .34 + math.sin(a) * (.36 if math.sin(a) < 0 else .10), .05 * abs(math.cos(a)) * -1 + .03]); q.mesh(B.tube([R(a) for a in np.linspace(.35, 2.79 - TAU, 19)], [.012] * 19, 5), 'hide')
    for i in range(7): a = -.30 - i * .423; p = R(a); q.take('w_frost_skull', .135 + .03 * (i == 3), tuple(p + [0, -.10, .03]), (8, (i - 3) * -13, (i - 3) * 6), 150, keep=lambda V: np.abs(V[:, 0]) < .36 * np.ptp(V[:, 0]) * .72, look=lambda c: c * [1.04, .97, .84])
    for i in range(6): a = -.50 - i * .423; q.mesh(B.tube([R(a), R(a) + [0, -.09, .02]], [.014, .003], 5), 'bone')
    return q.bake('v_cubskulls', dict(WILD, blood=.3, light=1.05), out=512)
