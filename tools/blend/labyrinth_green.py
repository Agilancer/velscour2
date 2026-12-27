"""The Green Labyrinth: everything of it. Clipped hedges under glass at noon; where the shears have been one sees what a hedge is made of."""
from flesh import *
from quickthing import *
from quickplace import wall, post, lamp, small                                 # (their words: tools/blend/quickplace.py)
from quickwalls import wall_, post_, low_piece, beyond_, face, ready, row
from quicksmall import lamp_, small_piece
from quickparts import thing_, stair_piece, tuft_, Z
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f):
    """Into the book. Leaves are the hardest thing there is to press: at 60 of a hundred nobody misses anything from where the game looks, and the place is a quarter lighter."""
    def g():
        o = f(); o.r['press'] = (60, 55, 50); o.r.update({n: {'sheet': 384 if n != 'skep' else 256} for n in 'post_a post_b stub stair knight tea far_a skep'.split()}.get(f.__name__[8:], {})); return o
    BOOK[f.__name__] = g; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(hedge_leaf=(TEX + 'leaves_c.webp', .42, (.62, .98, .46), .80, 0), hedge_pale=((.36, .46, .19), 1, one, .72, 0), hedge_bloom=((.66, .60, .50), 1, one, .60, 0), hedge_meat=((.42, .12, .10), 1, one, .30, 0), hedge_fat=((.58, .40, .32), 1, one, .42, 0), hedge_bone=((.60, .52, .38), 1, one, .55, 0), hedge_straw=(OWN + 'straw_c.webp', .8, (1.25, 1.02, .66), .92, 0), hedge_steel=((.36, .38, .40), 1, one, .28, .75), hedge_lamp=((1., .74, .28), 1, one, .5, 0), hedge_canvas=(P2 + 'hessian_c.webp', .5, (1.10, 1.02, .82), .94, 0)) if 'TEX' in globals() else {}
GREEN, DEEP, PALE = 'leaf#55803c', 'leaf#37582f', 'leafs#8cae58'
MEAT, FAT, BONE_, GORE_ = 'meat#b8584c', 'fat#dcb49c', 'bone#dccba6', (.17, .016, .012)

def panes(c, h, E):
    """The shadow of the glass roof: bars every two metres one way, every four the other. All three floors have them in the same place."""
    n = c.shape[0]; y, x = np.mgrid[0:n, 0:n] / n; s = np.ones((n, n))
    for q, w in (((x * 2) % 1, .024), (y, .016)): d = np.abs(q - .5); s *= 1 - .50 * np.exp(-(d / w) ** 4)
    return c * s[..., None], h
def mown(c, h, E):
    """And the roller has gone up and down: one light, one dark, a metre each."""
    n = c.shape[0]; x = np.arange(n) / n; s = 1 + .30 * np.tanh(9 * np.sin(x * TAU * 2)); return panes(c * s[None, :, None], h, E)
ground('hedge_a', 'grass', '#2c3418 #4c6c2c #7c9a4c #efe6d6', long=5, tufts=.25, bare=.06, lie=.9, flowers=.10, across=4.0, dirt=.2, extra=mown)
ground('hedge_b', 'gravel', '#7a6c54 #cbbc98 #b0a07c #ddd0b0', big=3, mixed=.5, sunk=.3, across=4.0, light=1.15, extra=panes)
ground('hedge_c', 'tiles', '#3a2c28 #bfae8c #8c3a34 #662824', big=100, pattern='check', figure='none', lost=.02, glaze=.45, across=4.0, light=1.05, extra=panes)

# ------------------------------------------------------------------------------------------------ what a hedge is made of
def leafy(T, V, F, n, l=.13, w=.42, bone=None, stuff=None, inn=.02):
    g = T.g; N = normals(V, F); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); t = g.choice(len(F), n, p=a / a.sum()); q = g.dirichlet((1, 1, 1), n)[..., None]; P = (V[F[t]] * q).sum(1); D = unit3((N[F[t]] * q).sum(1) + g.normal(0, .45, (n, 3))); m = blades(P - D * inn, D, g, n, l, l * w); T.add(m if not bone else backed(*m), stuff or T.st(PALE), bone=bone)
def clip(T, m, n=80, l=.13, stuff=GREEN, k=.014, f=9):
    """Something of hedge that somebody keeps in shape: smooth, and still made of leaves."""
    V, F, _ = wob(m, T.g, k, f); T.add((V, F, None), T.st(stuff)); n and leafy(T, V, F, n, l); return V, F
def blood(T): return T.st('tar#64100c', rough=.20)
def raw(T, x0, x1, y0, y1, z, bones=5, drip=6, n=9, stain=True):
    """Where it has been cut: meat, its fat all round, stems like marrow bones, and it runs. Looks along +z."""
    g = T.g; s = int(g.integers(1, 900)); w, h = x1 - x0, y1 - y0; X, Y = np.meshgrid(np.linspace(x0, x1, n + 1), np.linspace(y0, y1, n + 1)); V = np.column_stack([X.ravel(), Y.ravel(), np.zeros(X.size)]); V[:, 2] = z + .05 * nz(V, 2.4, s); T.add((V, grid(None, n, n), None), T.st(MEAT)); R = [(x0, y0, z), ((x0 + x1) / 2, y0, z + .02), (x1, y0, z), (x1, (y0 + y1) / 2, z + .02), (x1, y1, z), ((x0 + x1) / 2, y1, z + .02), (x0, y1, z), (x0, (y0 + y1) / 2, z + .02), (x0, y0, z)]; T.add(tube(np.array(R) + g.normal(0, .012, (9, 3)) * [1, 1, 0], .055, 5), T.st(FAT))
    for i in range(3): t = (i + .6) / 3; P = [(x0 + w * (t + .06 * math.sin(k * 1.9 + i)), y0 + h * k / 6, z + .045) for k in range(7)] if w > h * .7 else [(x0 + w * k / 6, y0 + h * (t + .06 * math.sin(k * 1.9 + i)), z + .045) for k in range(7)]; T.add(tube(P, [.018, .034, .024, .038, .026, .034, .018], 4), T.st(FAT))
    for i in range(bones): x, y, r = x0 + w * (.14 + .72 * ((i * .618 + .2) % 1)), y0 + h * (.12 + .76 * (i + .5) / bones), g.uniform(.055, .095); T.add(tube([(x, y, z - .05), (x + g.normal(0, .02), y, z + g.uniform(.09, .17))], [r, r * .94], 8), T.st(BONE_)); T.add(lump((r * .55, r * .55, .02), g, (x, y, z + .13), .1, 0), T.st('meat#7c1c18'))
    for _ in range(drip): x = g.uniform(x0 + .05, x1 - .05); l = g.uniform(.12, .55) * min(1, h); T.add(tube([(x, y0 + .05, z + .05), (x + g.normal(0, .015), y0 - l * .5, z + .07), (x, y0 - l, z + .06)], [.030, .018, .026], 5), blood(T)); stain and T.spot((x, y0, z), .09, GORE_, .95, .25, (x, y0 - l * 1.7, z))
def flat(T, m, at, rot, k=1.): return T.shift(m, at, rot, k)
def wound(T, q, c, n, a, b, bone=None, ribs=4, stuff=None, k=1.):
    """An open place in a body of leaves: it lies on whatever is there. a: along `up`-ish, b: across. q: asks the surface."""
    st = (lambda s: T.st(s)) if hasattr(T, 'st') else (lambda s: {MEAT: 'hedge_meat', FAT: 'hedge_fat', BONE_: 'hedge_bone'}[s]); c = V3(*c); n = unit(n); u = unit(np.cross(n, [.0, .3, 1.] if abs(n[2]) < .8 else [1., 0, 0])); v = np.cross(n, u); g = T.g; m = 12; V = [q(c)[0] + n * .02 * k]; J = [1 + .14 * math.sin(i * 2.1 + a * 7) for i in range(m)]
    for r in (.5, 1.):
        for i in range(m): t = i / m * TAU; p, o = q(c + (u * math.cos(t) * a + v * math.sin(t) * b) * r * J[i]); V.append(p + o * (.022 if r < 1 else .010) * k)
    F = [(0, 1 + i, 1 + (i + 1) % m) for i in range(m)] + [f for i in range(m) for j in [(i + 1) % m] for f in ((1 + i, 1 + m + i, 1 + j), (1 + j, 1 + m + i, 1 + m + j))]; V, F = np.array(V), np.array(F); F = F if np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ n > 0 else F[:, ::-1]; T.add((V, F, None), st(MEAT), bone=bone); E = V[1 + m:]; T.add(tube(np.vstack([E, E[:1]]), .034 * k, 4), st(FAT), bone=bone)
    for i in range(ribs): x = (i + .5) / ribs * 1.5 - .75; w = math.sqrt(1 - x * x) * .92; P = [q(c + u * a * x + v * b * w * y)[0] + n * (.045 + .02 * (1 - y * y)) * k for y in (-1, -.4, .3, 1)]; T.add(tube(P, np.array([.020, .032, .030, .016]) * k, 5), st(BONE_), bone=bone)
    T.spot(c, max(a, b) * 1.5, GORE_, .8, .3, c - UP * max(a, b) * 2.2); return V
def limb_(T, P, r, stuff='skin#b8947c', n=6): T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, (len(P) - 1) * 3 + 1), np.linspace(0, 1, len(r)), r), n), T.st(stuff))
def hand_(T, p, d, k=1., stuff='skin#b8947c'):
    """A hand at the end of an arm that has nobody."""
    d = unit(d); s = unit(np.cross(d, UP + V3(.1, 0, .1))); p = V3(*p); T.add(lump(V3(.045, .055, .032) * k, T.g, p + d * .04 * k, .08, 1), T.st(stuff)); [T.add(tube([p + (d * .08 + s * x) * k, p + (d * .13 + s * x * 1.25 - UP * .012) * k, p + (d * .175 + s * x * 1.3 - UP * .045) * k], np.array([.014, .012, .007]) * k, 4), T.st(stuff)) for x in (-.036, -.012, .012, .036)]
def shears(T, at, d, k=1., open_=16, stuff='steel#9aa0a6', grip='oak#5a3a26', st=None):
    """A pair of garden shears as long as an arm. at: its rivet; d: where it points."""
    st = st or T.st; g = T.g; d = unit(d); s = unit(np.cross(d, [0, 0, 1.] if abs(d[2]) < .8 else [1., 0, 0])); n = np.cross(s, d); at = V3(*at)
    for q in (-1, 1): a = math.radians(open_) * q; e = d * math.cos(a) + s * math.sin(a); f = np.cross(n, e) * q; w = .055 * k; P = [at - f * w * .7, at + e * .30 * k - f * w, at + e * .62 * k - f * w * .3, at + e * .66 * k, at + e * .3 * k + f * w * .5, at + f * w * .3]; V = np.array([p + n * .010 * k * j for j in (-1, 1) for p in P]); F = [(0, i, i + 1) for i in range(1, 5)] + [(6, 7 + i, 6 + i) for i in range(1, 5)] + [x for i in range(6) for j in [(i + 1) % 6] for x in ((i, i + 6, j), (j, i + 6, j + 6))]; T.add((V, np.array(F), None), st(stuff)); o = -e * math.cos(a * .3); T.add(tube([at, at - e * .30 * k, at - e * .50 * k], np.array([.016, .018, .026]) * k, 5), st(grip))
    T.add(lump(.026 * k, g, at, 0, 1), st(stuff))
def cuttings(T, n, r0, r1, l=.12, k=1.): g = T.g; a, r = g.uniform(0, TAU, n), g.uniform(r0, r1, n); T.add(blades(np.column_stack([np.cos(a) * r, g.uniform(.012, .05, n), np.sin(a) * r]), g.normal(0, 1, (n, 3)) * [1, .15, 1], g, n, l, l * .40, droop=0), T.st(PALE)); [T.add(lump((.05 * k, .028 * k, .04 * k), g, (math.cos(x) * y, .02, math.sin(x) * y), .2, 0), T.st(MEAT)) for x, y in zip(g.uniform(0, TAU, n // 6), g.uniform(r0, r1, n // 6))]

# ------------------------------------------------------------------------------------------------ the hedges
def hedge(name, top=None, hole=None, n=260, high=4.7, extra=None):
    """A hedge that is clipped every week: flat, square, and at its foot one sees on how many legs it stands. top(x): how it is cut above; hole: (x0, x1, y0, y1) where it is not."""
    T = Quick(name, 'leaf leafs twig', '', '', None, 2500, 512); g = T.g; ready(T, 'hedge', -2.34, 2.34, high); s = T.s; top and setattr(T, 'top', top); hole and T.holes.append((*hole, 'cut')); f = lambda V: .16 + .035 * nz(V, 2.6, s) + .02 * nz(V, 7, s + 1) - .20 * np.clip(.34 - V[:, 1], 0, .34) / .34 * 1.4
    m = face(T, T.st(GREEN), f, 26, 15, -.55); V, F, _ = m; k = V[F].mean(1); F_ = F[(k[:, 2] > -.10) & (k[:, 1] > .4)]; leafy(T, V, F_, n, .15); X = np.linspace(-2.34, 2.34, 27); P = np.array([(x, T.top(x) + .01, z) for x in X for z in (.10, -.25)]); T.add(blades(P, g.normal(0, .6, (len(P), 3)) + (0, 1, .4), g, len(P), .14, .055), T.st(PALE))
    [T.add(tube([(x, -.05, .02), (x + g.normal(0, .04), .22, .06), (x + g.normal(0, .06), .50, .04)], [.075, .050, .040], 5), T.st('twig#7c5848')) for x, _ in row(T, .36, .5)]; T.add(blades(np.column_stack([g.uniform(-2.3, 2.3, 26), np.full(26, .02), g.uniform(.2, .8, 26)]), g.normal(0, 1, (26, 3)) * [1, .1, 1], g, 26, .13, .05, droop=0), T.st(PALE)); extra and extra(T); return T
@make
def v_hedge_wall_a():
    """The plain one. Its upper edge goes in scallops; the gardener has a string for it."""
    return hedge('v_hedge_wall_a', lambda x: 4.72 - .42 * abs(math.sin(x * math.pi / 1.56)) ** 1.6, None, 300)
@make
def v_hedge_wall_b():
    """Here somebody wanted to know how thick it is."""
    def f(T):
        raw(T, -1.25, 1.15, .75, 3.35, .02, 7, 9, 10); g = T.g
        for x, y in ((-.7, 2.6), (.5, 1.6)): limb_(T, [(x, y, .0), (x + .04, y - .08, .22), (x + .10, y - .42, .34)], [.055, .05, .034]); hand_(T, (x + .10, y - .43, .34), (.1, -1, .15), 1.15)
        cuttings(T, 1, .1, .2); P = np.column_stack([g.uniform(-1.4, 1.4, 34), np.full(34, .03), g.uniform(.3, .95, 34)]); T.add(blades(P, g.normal(0, 1, (34, 3)) * [1, .15, 1], g, 34, .16, .06, droop=0), T.st(PALE)); [T.add(rough((x, .08, z), (.16, .09, .12), g, 0, .3), T.st(MEAT)) for x, z in ((-.6, .55), (.2, .7), (.9, .5))]
    return hedge('v_hedge_wall_b', None, (-1.25, 1.15, .75, 3.35), 190, extra=f)
@make
def v_hedge_wall_c():
    """A niche for a lady of box. Somebody has grown a face behind hers."""
    def f(T):
        T.add((np.array([(-.86, .55, -.16), (.86, .55, -.16), (.86, 3.4, -.16), (-.86, 3.4, -.16)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); m = T.mark(); T.person((0, 0, 0), 2.25, T.st(GREEN), T.st('skin#d8b8a0'), arms='folded', n=9) if hasattr(T, 'person') else person(T, (0, .72, .02), 2.25, T.st(GREEN), T.st('skin#d8b8a0'), arms='folded', n=9); L = [p for p in T.P[m:] if len(p['F']) > 40]; [leafy(T, p['V'], p['F'], 26, .13) for p in L[:1]]
        T.add(cube((0, .52, .05), (1.5, .22, .62), T.g, .006, .03), T.st('limestone#c0b492')); T.add(tube([(.0, 1.95, .28), (-.02, 1.5, .33), (.03, 1.0, .35)], [.022, .03, .02], 5), blood(T)); T.spot((0, 2.55, .1), .22, GORE_, .9, .3, (0, 1.2, .3)); [T.spot((s * .045, 2.82, .20), .035, (.03, .02, .02), 1, .9) for s in (-1, 1)]; T.spot((0, 2.71, .21), .035, (.20, .02, .02), 1, .4)
    return hedge('v_hedge_wall_c', lambda x: 4.55 + .32 * math.exp(-(x / .75) ** 4), (-.86, .86, .55, 3.4), 200, extra=f)
ROOK = [(1., 0), (1.02, .05), (.90, .085), (.82, .13), (.66, .18), (.55, .34), (.54, .62), (.62, .70), (.86, .745), (.90, .78), (.90, .90), (.64, .90), (.60, .86), (.02, .86)]
BISHOP = [(1., 0), (1.02, .05), (.88, .085), (.80, .13), (.56, .19), (.40, .36), (.34, .54), (.62, .575), (.66, .60), (.40, .63), (.52, .69), (.60, .755), (.56, .82), (.38, .90), (.14, .945), (.18, .965), (.12, .985), (.02, 1.)]
def piece(T, prof, h, r, n=200, sides=14): return clip(T, lathe([(a * r, y * h - .04) for a, y in prof], sides), n, .15, k=.006)
@make
def v_hedge_post_a():
    """A rook. The corners of the labyrinth are chessmen, and it is not said whose move it is."""
    T = Quick('v_hedge_post_a', 'leaf', '', '', None, 2200, 512); piece(T, ROOK, 5.5, .66); [clip(T, put(cube((0, 0, 0), (.34, .52, .24), T.g, .01, .03), (math.sin(a) * .50, 4.90, math.cos(a) * .50), (0, math.degrees(a), 0)), 8, .13, k=.01) for a in np.arange(6) / 6 * TAU]; return T
@make
def v_hedge_post_b():
    """A bishop: his mitre has been opened, once, with one cut."""
    T = Quick('v_hedge_post_b', 'leaf', '', '', None, 2200, 512); piece(T, BISHOP, 5.7, .66); m = T.mark(); raw(T, -.36, .36, -.30, .34, 0, 2, 4, 5); T.shift(m, (.10, 4.42, .33), (-22, 18, 24)); return T
@make
def v_hedge_stub():
    """What is left of one: like a ham on a dish."""
    T = Quick('v_hedge_stub', 'leaf', '', '', None, 1500, 512); g = T.g; piece(T, [(1., 0), (1.02, .16), (.9, .3), (.80, .44), (.72, .62), (.66, 1.)], 1.55, .66, 130); D = lathe([(.44, 1.49), (.40, 1.56), (.12, 1.58), (.001, 1.58)], 14); T.add(wob(D, g, .02, 6), T.st(MEAT)); T.add(tube(ring((0, 1.53, 0), .43, 13), .045, 5, False), T.st(FAT)); T.add(tube([(.03, 1.5, .02), (.03, 1.72, .03)], [.12, .11], 9), T.st(BONE_)); T.add(lump((.07, .03, .07), g, (.03, 1.72, .03), .1, 0), T.st('meat#7c1c18')); [T.add(tube([(math.sin(a) * .42, 1.52, math.cos(a) * .42), (math.sin(a) * .49, 1.3, math.cos(a) * .49), (math.sin(a) * .52, 1.3 - l, math.cos(a) * .52)], [.03, .02, .03], 5), blood(T)) for a, l in zip(g.uniform(0, TAU, 8), g.uniform(.1, .7, 8))]; return T
@make
def v_hedge_low():
    """Box, knee high, cut square; both its ends are fresh."""
    T = Quick('v_hedge_low', 'leaf', '', '', None, 850, 384); g = T.g; V, F, _ = cube((0, -.05, 0), (1.92, .84, .46), g, .012, .05); n = 7; X = np.linspace(-.96, .96, n + 1); q = [(-.23, 0), (-.24, .40), (-.22, .74), (0, .79), (.22, .74), (.24, .40), (.23, 0)]; V = np.array([(x, y + .02 * math.sin(x * 5 + z * 9) - .04, z * (1 + .05 * math.sin(x * 7))) for z, y in q for x in X]); clip(T, (V, grid(None, n, 6)[:, ::-1], None), 90, .12, k=.008)
    for s in (-1, 1): m = T.mark(); T.add((np.array([(z * .96, y - .04, 0) for z, y in q] + [(0, .35, .02)]), np.array([(i, i + 1, 7) for i in range(6)] + [(6, 0, 7)])[:, ::-1], None), T.st(MEAT)); T.add(tube([(z * .96, y - .04, .01) for z, y in q], .028, 4), T.st(FAT)); T.add(tube([(0, .36, -.03), (0, .36, .06)], .055, 7), T.st(BONE_)); T.shift(m, (s * .965, 0, 0), (0, 90 * s, 0))
    return T
@make
def v_hedge_far_a():
    """More of it, further down: a gate of hedge with a ball on either side, and dark beyond."""
    T = Quick('v_hedge_far_a', 'leaf', '', '', None, 1500, 384, over=''); T.r['scale'] = 2.4; g = T.g; h = 7.4
    for x in (-2.7, 2.7): clip(T, put(cube((0, 0, 0), (2.6, h, 2.2), g, .03, .12), (x, 0, 0)), 90, .34, DEEP, .01); clip(T, lump(1.15, g, (x, h + 1.0, 0), .03, 2), 50, .32, DEEP)
    clip(T, put(cube((0, 0, 0), (3.2, 2.2, 1.9), g, .03, .1), (0, h - 2.2, 0)), 40, .34, DEEP, .01); m = T.mark(); raw(T, -1.1, 1.1, 1.6, 5.2, 1.14, 5, 6, 6); T.shift(m, (-2.7, 0, 0)); return T
@make
def v_hedge_far_b():
    """A rib of the glasshouse, white once, with some of its panes. Where it is noon, it is noon because of this."""
    T = Quick('v_hedge_far_b', 'iron glass', '', '', None, 1500, 384); T.r['scale'] = 2.4; g = T.g; W = T.st('blackiron#b4b8aa'); A = lambda t, x=0: V3(x, 11.5 * math.sin(t * math.pi / 2), -4 + 8 * (1 - math.cos(t * math.pi / 2)))
    for x in (-3, 0, 3): T.add(tube([A(t, x) for t in np.linspace(0, 1, 9)], .15, 5), W)
    for t in (.15, .35, .55, .75, .95): T.add(tube([A(t, -3.2), A(t, 3.2)], .075, 4), W)
    for i, t in enumerate((.15, .35, .55, .75)):
        for j, x in enumerate((-3, 0)):
            if (i * 2 + j * 3) % 5 in (0, 2, 3): a, b = A(t + .01, x + .15), A(t + .19, x + .15); T.add((np.array([a, a + V3(2.7, 0, 0), b + V3(2.7, 0, 0), b]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('clear#a8c4a4', rough=.12))
    return T
@make
def v_hedge_stair():
    """Turf on the treads, box at the sides, white stone in front; and somebody has let his cuttings lie."""
    def f(T, at, q):
        g = T.g
        for i in range(8): z = Z(i) - .25; n = 26; P = np.column_stack([g.uniform(-1.75, 1.75, n), np.full(n, .25 * (i + 1) - .012), g.uniform(z - .2, z + .18, n)]); T.add(blades(P, g.normal(0, .5, (n, 3)) + (0, .5, .3), g, n, .075, .022), T.st('grass#8aa04e')); T.spot((-1.2, .25 * (i + 1), z), .34, rgb('#56702e'), .9, .95, (1.2, .25 * (i + 1), z)); T.spot((-1.7, .25 * (i + 1), z), .30, rgb('#56702e'), .9, .95, (1.7, .25 * (i + 1), z))
        for s in (-1, 1):
            for i in range(4): y = .5 * i; clip(T, put(cube((0, 0, 0), (.44, y + 1.02, 1.06), g, .008, .04), (s * 2.14, -.05, 1.5 - i)), 26, .11, k=.006)
            clip(T, lump(.30, g, (s * 2.12, 1.22, 1.62), .02, 2), 24, .11); clip(T, lump(.30, g, (s * 2.12, 2.72, -1.62), .02, 2), 24, .11)
        for x, i in ((-.9, 1), (.6, 3), (1.1, 6), (-.4, 5)): p = V3(x, .25 * (i + 1) + .03, Z(i) - .25); T.add(tube([p, p + V3(.09, .012, .03), p + V3(.15, 0, .08)], [.022, .020, .010], 5), T.st('skin#b8947c')); T.spot(p, .16, GORE_, .9, .3, p + V3(0, -.25, .35))
    return stair_piece('v_hedge_stair', 'blocks', '#c4b896', 'limestone', tris=2700, extra=f)

# ------------------------------------------------------------------------------------------------ light, and what stands about
@make
def v_hedge_lamp_a():
    """Wasps in a jar. They burn because they are angry."""
    def f(T, at, q): clip(T, put(dome(.34, .36, 11, 3)), 40, .11); g = T.g; p = V3(*[T.lamp[3], T.lamp[0], T.lamp[4]]); [T.add(lump((.018, .013, .013), g, p + g.normal(0, .06, 3), 0, 0), T.st('glow#ffe07a', shine=1.)) for _ in range(9)]
    return lamp_('v_hedge_lamp_a', 'jar', '#ffd860', on='stand', foot='hook', high=2.0, size=1.5, extra=f)
@make
def v_hedge_lamp_b():
    """A flower that has learned from the sun."""
    return lamp_('v_hedge_lamp_b', 'flower', '#ffc070', on='wall', size=1.35)
@make
def v_hedge_clip():
    """Cuttings nobody has raked: leaves, and what the leaves were on."""
    T = Quick('v_hedge_clip', 'leaf', '', '', None, 420, 256, blood=.6); g = T.g; cuttings(T, 46, .02, .55, .15, 1.3); limb_(T, [(-.2, .04, .1), (-.05, .06, .05), (.1, .05, .1)], [.03, .035, .028], n=5); hand_(T, (.1, .05, .1), (1, -.1, .3), .9); T.spot((-.2, .02, .1), .2, GORE_, .9, .3); return T
@make
def v_hedge_daisy():
    """Daisies: they turn after whoever walks past."""
    return tuft_('v_hedge_daisy', 'grass', '#7c9448', n=54, h=.34, w=.020, r=.34, extra=lambda T, a, q: [(T.add(tube([(x, 0, z), (x * 1.1, h, z * 1.1)], .008, 3), T.st('leafs#6c8a40')), T.add(put(lathe([(.001, .012), (.028, .014), (.075, .0)], 7), (x * 1.1, h, z * 1.1), (T.g.uniform(-30, 30), 0, T.g.uniform(-30, 30))), T.st('silk#e8e0d0')), T.add(lump(.020, T.g, (x * 1.1, h + .014, z * 1.1), 0, 0), T.st('silk#c8902c'))) for x, z, h in zip(T.g.normal(0, .2, 9), T.g.normal(0, .2, 9), T.g.uniform(.24, .46, 9))])
@make
def v_hedge_pot():
    """A box ball in a pot. It breathes."""
    def f(T): g = T.g; T.add(lathe([(.20, -.02), (.24, .06), (.30, .36), (.34, .37), (.34, .44), (.29, .44), (.27, .40), (.001, .39)], 12), T.st('clay#a8683e')); T.add(tube([(0, .38, 0), (0, .6, 0)], .035, 5), T.st('twig#7c5848')); V, F = clip(T, lump(.36, g, (0, .86, 0), .02, 2), 70, .11); q = on(V, F); wound(T, q, (.14, .92, .34), (.35, .25, 1), .13, .10, ribs=2, k=.7)
    return thing_('v_hedge_pot', f, tris=900, out=384)
@make
def v_hedge_skep():
    """A hive of straw. It has a keyhole, and the light is on."""
    def f(T): g = T.g; [T.add(tube(ring((0, y, 0), r, 13), .058, 5, False), T.st('straw#c09c54')) for y, r in zip(np.linspace(.34, .98, 8), (.36, .40, .41, .39, .35, .28, .19, .09))]; T.add(put(dome(.38, .66, 12, 4), (0, .32, 0)), T.st('straw#8a6c36')); T.table((0, 0, 0), .86, .72, .30, 'oak#7c5c3a', on_='nothing'); T.add(lump((.07, .09, .03), g, (0, .47, .40), 0, 1), T.st('glow#ffb040', shine=.8)); [T.add(lump((.020, .015, .015), g, g.normal(0, .3, 3) * [1, .5, 1] + V3(0, .85, .2), 0, 0), T.st('tar#3a2a10')) for _ in range(9)]
    return thing_('v_hedge_skep', f, tris=1000, out=384)
@make
def v_hedge_barrow():
    """The barrow, with what came off today."""
    def f(T):
        g = T.g; O = T.st('oak#7a5c3c'); [T.add(plank((x, .34, -.30), (x, .42, .52), .20, .03, g, (0, 1, 0)), O) for x in (-.2, 0, .2)]; [T.add(plank((s * .33, .46, -.34), (s * .38, .54, .56), .30, .03, g, (s, .2, 0)), O) for s in (-1, 1)]; T.add(plank((-.34, .56, .56), (.34, .56, .56), .30, .03, g, (0, .2, 1)), O); [T.add(tube([(s * .26, .40, .5), (s * .30, .36, -.4), (s * .30, .52, -.98)], .026, 5), O) for s in (-1, 1)]; T.wheel((0, 0, .72), .24, spokes=6); [T.add(tube([(s * .28, .36, -.36), (s * .30, -.02, -.44)], .024, 5), O) for s in (-1, 1)]
        clip(T, put(dome(1, 1, 10, 3), (0, .44, .08), (0, 0, 0), (.36, .26, .44)), 60, .15); limb_(T, [(.1, .6, .1), (.26, .78, .2), (.40, .62, .34)], [.05, .048, .034]); hand_(T, (.40, .62, .34), (.4, -1, .3), 1.1); limb_(T, [(-.16, .62, -.1), (-.22, .74, .22), (-.18, .66, .52)], [.075, .06, .045]); T.add(lump((.05, .045, .11), g, (-.18, .70, .62), .1, 1), T.st('skin#b8947c')); T.spot((0, .5, .55), .3, GORE_, .9, .3, (0, .1, .6))
    return thing_('v_hedge_barrow', f, tris=1200, out=384)
@make
def v_hedge_can():
    """A watering can. It does not water with water."""
    def f(T): g = T.g; C = T.st('copper#6e8c74'); T.add(lathe([(.21, -.01), (.22, .05), (.20, .36), (.17, .40), (.13, .41), (.001, .40)], 12), C); T.add(tube([(0, .10, .18), (0, .22, .40), (0, .46, .60)], [.045, .034, .026], 6), C); T.add(put(lathe([(.03, 0), (.10, .07), (.001, .085)], 9), (0, .45, .59), (42, 0, 0)), C); T.add(tube([(0, .38, .08), (0, .60, 0), (0, .50, -.22), (0, .22, -.22)], .020, 5), C); T.add(lump((.13, .02, .13), g, (0, .41, 0), 0, 1), blood(T)); [T.add(tube([(x, .50, .66), (x, .44, .70), (x, .30, .72)], [.010, .008, .012], 4), blood(T)) for x in (-.04, 0, .05)]; T.add(put(dome(.26, .012, 11, 2), (0, 0, .74)), blood(T))
    return thing_('v_hedge_can', f, tris=700, out=256)
@make
def v_hedge_cloche():
    """A bell of glass over a head of something. It grows better so."""
    def f(T): g = T.g; T.add(put(dome(.34, .10, 12, 2)), T.st('mud#4a3626')); T.add(lump((.13, .16, .145), g, (0, .22, 0), .06, 2), T.st('skin#c4a088')); T.add(put(dome(.15, .16, 9, 3), (0, .25, -.02)), T.st(GREEN)); [T.spot((s * .05, .25, .13), .026, (.02, .02, .02), 1, .9) for s in (-1, 1)]; T.spot((0, .16, .14), .03, (.18, .02, .02), 1, .4); T.add(blades(np.tile([(0, .36, 0)], (26, 1)) + g.normal(0, .05, (26, 3)), g.normal(0, .5, (26, 3)) + (0, 1, 0), g, 26, .16, .05), T.st(PALE)); T.add(lathe([(.30, .02), (.29, .30), (.24, .47), (.12, .58), (.03, .61), (.05, .66), (.001, .69)], 12), T.st('clear#9cb8a0', rough=.10))
    return thing_('v_hedge_cloche', f, tris=900, out=384)

# ------------------------------------------------------------------------------------------------ what stands in the rooms
@make
def v_hedge_great():
    """The horse and his rider: twenty-six feet of box. The gardener has begun to take them down, from the sword arm."""
    def f(T):
        g = T.g; C = Clay(.06); y0 = 1.15
        C.path([V3(0, 3.15, -1.0), V3(0, 4.0, -.35), V3(0, 4.95, .45), V3(0, 5.35, .75)], [1.02, .92, .98, .78], .4, n=2); C.path([V3(0, 5.2, .75), V3(0, 6.2, 1.15), V3(0, 6.95, 1.75)], [.72, .52, .42], .35, n=3); C.path([V3(0, 6.95, 1.70), V3(0, 6.70, 2.40), V3(0, 6.25, 3.0)], [.44, .34, .25], .2, n=2)
        [C.path([V3(s * .17, 7.1, 1.65), V3(s * .24, 7.65, 1.72)], [.14, .05], .1, n=1) for s in (-1, 1)]; C.path([V3(0, 7.3, 1.4), V3(0, 6.6, .75), V3(0, 5.8, .25)], [.26, .34, .30], .15, n=3)
        for s, k in ((-1, .0), (1, .55)): C.path([V3(s * .48, 4.75, .95), V3(s * .52, 4.75 + k, 1.95), V3(s * .50, 3.9 + k, 2.35), V3(s * .50, 3.55 + k, 2.15)], [.46, .30, .20, .24], .25, n=2)
        for s in (-1, 1): C.path([V3(s * .55, 3.2, -.95), V3(s * .75, 2.45, -.25), V3(s * .70, 1.75, -1.05), V3(s * .72, 1.0, -.75)], [.78, .52, .30, .34], .3, n=2)
        C.path([V3(0, 3.6, -1.75), V3(0, 3.4, -2.35), V3(.1, 2.2, -2.55), V3(.1, 1.0, -2.3)], [.30, .42, .46, .34], .25, n=3)
        # who rides
        C.path([V3(0, 4.9, -.62), V3(0, 6.0, -.85), V3(0, 6.75, -.80)], [.60, .50, .56], .25, n=2); C.egg(V3(0, 7.55, -.72), V3(.34, .42, .36), None, .15); C.path([V3(0, 7.75, -.72), V3(0, 7.85, -.72)], [.62, .60], .04, n=1); C.path([V3(0, 7.8, -.72), V3(0, 8.45, -.78)], [.34, .30], .05, n=1)
        for s in (-1, 1): C.path([V3(s * .45, 5.0, -.45), V3(s * 1.02, 4.45, .35), V3(s * 1.05, 3.45, .10), V3(s * 1.05, 3.35, .45)], [.42, .34, .22, .20], .15, n=2)
        C.path([V3(-.55, 6.8, -.75), V3(-.75, 6.1, -.1), V3(-.25, 6.1, .55)], [.30, .24, .2], .12, n=2); C.path([V3(.55, 6.85, -.75), V3(1.20, 7.35, -.45), V3(1.45, 8.05, -.30)], [.32, .27, .25], .12, n=2); C.path([V3(0, 6.7, -1.15), V3(0, 5.2, -1.75), V3(.1, 4.2, -2.0)], [.52, .62, .40], .2, n=2)
        V, F, N = C.skin(lambda V, N: .035 * nz(V, 1.6, 5, 2) + .02 * nz(V, 6, 9, 1)); v, F_ = fewer(V, F, 3300); T.add((v, F_, None), T.st(GREEN), fine=(V, N)); leafy(T, v, F_, 260, .27); q = on(V, F); clip(T, put(cube((0, 0, 0), (3.3, 1.2, 4.6), g, .02, .09), (0, -.05, -.4)), 130, .2, k=.006)
        m = T.mark(); T.add(lathe([(.25, -.02), (.24, .03), (.09, .05), (.001, .05)], 12), T.st(MEAT)); T.add(tube(ring((0, .02, 0), .245, 11), .04, 4, False), T.st(FAT)); T.add(tube([(0, 0, 0), (.0, .20, 0)], [.085, .08], 8), T.st(BONE_)); T.shift(m, (1.46, 8.17, -.28), (6, 0, -14)); [T.add(tube([(1.46 + math.sin(a) * .25, 8.12, -.28 + math.cos(a) * .25), (1.42 + math.sin(a) * .28, 7.8, -.32 + math.cos(a) * .28), (1.38 + math.sin(a) * .29, 7.8 - l, -.35 + math.cos(a) * .28)], [.04, .028, .045], 5), blood(T)) for a, l in zip((.2, 1.1, 2.4, 3.9, 5.2), (.5, .9, .3, .7, .4))]
        wound(T, q, (1.1, 4.3, .1), (1, .15, .25), .62, .46, ribs=6, k=2.6); wound(T, q, (-.2, 5.4, 1.6), (-.35, .1, 1), .40, .30, ribs=3, k=2.2); wound(T, q, (-1.2, 3.2, -.9), (-1, .2, .1), .5, .4, ribs=4, k=2.4)
        O = 'oak#8a6a44'; a, b = V3(1.75, -.03, 1.15), V3(1.22, 5.0, -.45); s = V3(.22, 0, .10); [T.add(tube([a + s * k, b + s * k], .045, 5), T.st(O)) for k in (-1, 1)]; [T.add(tube([a + (b - a) * t - s, a + (b - a) * t + s], .028, 4), T.st(O)) for t in np.arange(.06, 1, .075)]
        shears(T, (1.45, 1.5, 1.75), (-.2, -1, -.1), 1.5); m = T.mark(); cuttings(T, 80, 2.2, 3.6, .24, 2.2); [T.spot(p, .5, GORE_, .9, .3, (p[0], p[1] - 1.5, p[2])) for p in ((1.3, 6.9, -.4), (.9, 4.0, .4))]; T.shift(0, (0, 0, 0), (0, 58, 0))
    return thing_('v_hedge_great', f, great=True, out=768)
@make
def v_hedge_cut():
    """A hedge that is being taken down. Half of it is a hedge."""
    def f(T):
        g = T.g; clip(T, put(cube((0, 0, 0), (1.75, 2.75, 1.45), g, .012, .06), (-.92, -.05, 0)), 130, .15, k=.006); clip(T, put(cube((0, 0, 0), (1.75, .95, 1.45), g, .012, .06), (.86, -.05, 0)), 60, .15, k=.006)
        m = T.mark(); raw(T, -.84, .84, -.68, .68, 0, 7, 0, 8); T.shift(m, (.88, .93, 0), (-90, 0, 0)); m = T.mark(); raw(T, -.68, .68, 1.0, 2.6, 0, 5, 5, 7); T.shift(m, (-.02, 0, 0), (0, 90, 0))
        for i, x in enumerate(np.linspace(.25, 1.5, 5)): T.add(tube(spline([(x, .9, -.52), (x + .02, 1.35 + .1 * math.sin(i), -.50), (x + .05, 1.62, -.10), (x + .04, 1.5, .28)], 3), [.045, .055, .055, .05, .05, .045, .04, .035, .03, .02], 6), T.st(BONE_))
        limb_(T, [(.9, .95, .3), (1.05, 1.25, .5), (1.1, .95, .85)], [.065, .06, .042]); hand_(T, (1.1, .95, .85), (.1, -1, .2), 1.35); O = 'oak#8a6a44'; [T.add(tube([(x, -.02, 1.35), (x - .05, 2.85, .62)], .034, 5), T.st(O)) for x in (-1.45, -.95)]; [T.add(tube([(-1.46, y, 1.35 - y * .255), (-.96, y, 1.35 - y * .255)], .022, 4), T.st(O)) for y in np.arange(.3, 2.8, .32)]
        shears(T, (.35, 1.55, .15), (.15, -1, .1), 1.25); cuttings(T, 60, 1.2, 1.9, .16, 1.5); [T.add(rough((x, .10, z), (.2, .11, .15), g, 0, .3), T.st(MEAT)) for x, z in ((.6, 1.0), (1.2, 1.15), (.1, 1.3))]
    return thing_('v_hedge_cut', f, tris=3000)
@make
def v_hedge_block():
    """A length of the innermost maze: breast high, so that one sees who is coming and cannot do anything about it."""
    def f(T):
        g = T.g; n = 9; X = np.linspace(-1.7, 1.7, n + 1); q = [(-.40, 0), (-.42, .5), (-.42, 1.1), (-.38, 1.62), (0, 1.68), (.38, 1.62), (.42, 1.1), (.42, .5), (.40, 0)]; V = np.array([(x, y - .04 + .03 * math.sin(x * 4 + z * 9), z + .03 * math.sin(x * 3 + y * 4)) for z, y in q for x in X]); clip(T, (V, grid(None, n, 8)[:, ::-1], None), 210, .14, k=.012)
        for s in (-1, 1): m = T.mark(); raw(T, -.34, .34, .12, 1.5, 0, 3, 4, 5, False); T.shift(m, (s * 1.76, 0, 0), (0, 90 * s, 0))
        for i in range(2): x = g.uniform(-1.1, 1.1); m = T.mark(); raw(T, -.36, .36, .5, 1.2, .50, 2, 4, 4, False); T.shift(m, (x, 0, 0), (0, 180 * i, 0))
    return thing_('v_hedge_block', f, tris=2300)
@make
def v_hedge_knight():
    """A knight, off the board for once. He has been taken: somebody has cut the crest off him to count the rings."""
    def f(T):
        g = T.g; C = Clay(.026); C.cap(V3(0, .02, 0), V3(0, .16, 0), .62, .60, .03); C.cap(V3(0, .2, 0), V3(0, .40, 0), .50, .40, .06); C.path([V3(0, .4, -.05), V3(0, .95, -.12), V3(0, 1.5, -.05), V3(0, 1.88, .12)], [.38, .34, .31, .25], .10, n=3); C.path([V3(0, 1.88, .12), V3(0, 1.80, .42), V3(0, 1.58, .70)], [.25, .20, .155], .08, n=2); [C.path([V3(s * .11, 2.0, .06), V3(s * .14, 2.26, .04)], [.07, .02], .03, n=1) for s in (-1, 1)]; C.path([V3(0, 1.98, -.14), V3(0, 1.5, -.36), V3(0, .9, -.42)], [.12, .15, .10], .05, n=3); C.egg(V3(0, 1.52, .82), V3(.20, .035, .12), None, .02, -1)
        V, F, N = C.skin(lambda V, N: .012 * nz(V, 4, 3, 2)); v, F_ = fewer(V, F, 1300); T.add((v, F_, None), T.st(GREEN), fine=(V, N)); leafy(T, v, F_, 150, .11); q = on(V, F); wound(T, q, (.3, 1.25, .05), (1, .1, .2), .30, .20, ribs=4, k=1.4); [T.add(lump((.03, .035, .03), g, q((s * .3, 1.86, .30))[0], 0, 1), T.st('silk#e8e0d0')) for s in (-1, 1)]; m = T.mark(); raw(T, -.11, .11, -.26, .26, 0, 2, 0, 4, False); T.shift(m, (0, 1.62, -.44), (-10, 180, 0)); cuttings(T, 24, .55, .9, .13)
    return thing_('v_hedge_knight', f, tris=2300)
@make
def v_hedge_tea():
    """Tea. The guests are of box and sit very well; one chair was for somebody who could still get up."""
    def f(T):
        g = T.g; W = T.st('linen#e0d4bc'); T.table((0, 0, 0), 2.5, 1.15, .82, 'oak#6a4c34', on_='nothing'); T.add(cube((0, .82, 0), (2.6, .03, 1.25), g, .003, .01), W); [drape(T, a, b, .42, W, None, 6, .05, .1, 12, 3, n) for a, b, n in (((-1.3, .84, .62), (1.3, .84, .62), (0, 0, 1)), ((1.3, .84, .62), (1.3, .84, -.62), (1, 0, 0)))]
        P = T.st('silk#d8dcd4'); T.add(put(lathe([(.10, 0), (.17, .08), (.19, .17), (.12, .27), (.04, .29), (.05, .33), (.001, .35)], 11), (-.25, .85, .05)), P); T.add(tube([(-.10, .95, .05), (.02, 1.0, .05), (.07, 1.12, .05)], [.035, .025, .02], 5), P); [(T.add(put(lathe([(.03, .03), (.075, .10), (.07, .10), (.001, .06)], 8), (x, .85, z)), P), T.add(put(lathe([(.11, .012), (.05, .0)], 8), (x, .85, z)), P), T.add(lump((.055, .012, .055), g, (x, .93, z), 0, 0), blood(T))) for x, z in ((-.85, .3), (.45, .35), (.95, .1), (-.9, -.25), (.5, -.3))]
        T.add(put(lathe([(.08, 0), (.025, .04), (.025, .16), (.25, .18), (.24, .20), (.001, .19)], 12), (.62, .85, .02)), P); limb_(T, [(.50, 1.09, .02), (.62, 1.12, .0), (.72, 1.09, .03)], [.05, .05, .036]); hand_(T, (.72, 1.09, .03), (1, .15, .1), 1.05)
        for x, z, y in ((-.75, -.95, 6), (.65, -.98, -8), (-1.75, .0, 84)):
            m = T.mark(); person(T, (x, -.05, z), 1.62, T.st(GREEN), T.st('skin#d8b8a0'), y, arms='folded', n=9); q = T.P[m]; leafy(T, q['V'], q['F'], 34, .12); R = turn((0, y, 0)); c = R @ V3(0, 1.56, .0) + V3(x, 0, z); T.add(put(lathe([(.30, 0), (.29, .03), (.13, .05), (.12, .20), (.001, .21)], 11), c), T.st('straw#c09c54')); T.add(tube(ring(c + V3(0, .06, 0), .135, 10), .02, 4, False), T.st('silk#a4483e'))
        for x, z, y in ((1.75, .1, -80), (-.3, 1.2, 178)): c = V3(x, 0, z); R = turn((0, y, 0)); I = T.st('blackiron#a8aca0'); [T.add(tube([c + R @ V3(a, 0, b), c + R @ V3(a * .95, .46, b * .95)], .018, 4), I) for a in (-.2, .2) for b in (-.2, .2)]; T.add(tube(ring(c + V3(0, .47, 0), .24, 10), .022, 4, False), I); T.add(put(dome(.23, .02, 10, 1), c + V3(0, .46, 0)), I); T.add(tube([c + R @ V3(-.22, .47, -.16), c + R @ V3(-.20, .95, -.24), c + R @ V3(0, 1.08, -.26), c + R @ V3(.20, .95, -.24), c + R @ V3(.22, .47, -.16)], .020, 5), I); T.add(tube([c + R @ V3(0, .47, -.22), c + R @ V3(0, 1.08, -.26)], .014, 4), I)
        T.spot((1.7, .5, .1), .4, GORE_, .95, .3, (1.2, .5, .1)); T.spot((1.1, .86, .1), .28, GORE_, .95, .3)
    return thing_('v_hedge_tea', f, tris=3000)
@make
def v_hedge_fount():
    """The fountain. She has poured since the garden was laid out, and nobody has asked where it comes from."""
    def f(T):
        g = T.g; S_ = 'limestone#c8bc9a'; T.pool((0, 0, 0), 1.75, .48, S_, 'water#7a1c18'); T.add(lathe([(.42, 0), (.40, .3), (.22, .45), (.20, 1.0), (.34, 1.08), (.75, 1.22), (.80, 1.30), (.70, 1.28), (.001, 1.24)], 14), T.st(S_)); T.add(put(dome(.70, .02, 14, 1), (0, 1.27, 0)), T.st('water#7a1c18')); m = T.mark(); person(T, (0, 1.24, 0), 1.75, T.st(GREEN), T.st('skin#d8b8a0'), 0, arms='open', n=10); leafy(T, T.P[m]['V'], T.P[m]['F'], 60, .13)
        U = V3(.60, 2.62, .32); T.add(put(lathe([(.05, 0), (.15, .10), (.17, .20), (.10, .30), (.12, .36)], 10), U, (0, 0, -118)), T.st(S_)); [T.add(tube(spline([U + V3(.30, -.14, 0), U + V3(.52, -.35, .04 * k), U + V3(.60, -1.2, .06 * k), U + V3(.62, -2.18, .07 * k)], 2), [.05, .05, .045, .04, .04, .045, .06], 6), blood(T)) for k in (-.6, .6)]; [T.add(tube([(math.sin(a) * .79, 1.27, math.cos(a) * .79), (math.sin(a) * .84, 1.0, math.cos(a) * .84), (math.sin(a) * .86, .44, math.cos(a) * .86)], [.03, .018, .03], 4), blood(T)) for a in (.4, 1.9, 3.1, 4.4, 5.5)]
        [T.add(put(lathe([(.16, 0), (.17, .03), (.001, .02)], 9), (math.sin(a) * r, .43, math.cos(a) * r)), T.st('leafs#5c7c3c')) for a, r in ((2.0, 1.2), (3.6, 1.25), (5.1, 1.1))]; [clip(T, lump(.36, g, (math.sin(a) * 2.15, .30, math.cos(a) * 2.15), .02, 2), 24, .12) for a in np.arange(6) / 6 * TAU + .5]
    return thing_('v_hedge_fount', f, tris=3000)
@make
def v_hedge_bed():
    """A bed of roses in a frame of box. They are not petals."""
    def f(T):
        g = T.g; [clip(T, put(cube((0, 0, 0), (1.7, .46, .26), g, .008, .04), (math.sin(math.radians(a)) * .72, -.03, math.cos(math.radians(a)) * .72), (0, a, 0)), 26, .10, k=.006) for a in (0, 90, 180, 270)]; T.add(put(cube((0, 0, 0), (1.3, .18, 1.3), g, .01, .03)), T.st('mud#4a3626'))
        for i in range(9):
            x, z, h = (i % 3 - 1) * .40 + g.normal(0, .05), (i // 3 - 1) * .40 + g.normal(0, .05), g.uniform(.62, .98); T.add(tube([(x, .1, z), (x + g.normal(0, .03), h * .6, z), (x, h, z)], .016, 4), T.st('twig#5a6a38')); T.add(blades(np.array([(x, h * t, z) for t in (.35, .5, .7, .8)]), g.normal(0, 1, (4, 3)) * [1, .3, 1], g, 4, .17, .055), T.st(PALE)); L = []
            for k, (r, y) in enumerate(((.13, 0), (.10, .035), (.065, .065))): a = np.linspace(0, TAU * 1.12, 9) + k; L.append((np.array([(x + math.cos(t) * r * (.55 + .45 * j) * (1 + .15 * math.sin(3 * t)), h + y + .07 * j, z + math.sin(t) * r * (.55 + .45 * j) * (1 + .15 * math.sin(3 * t))) for j in (0, 1) for t in a]), grid(None, 8, 1), None))
            T.add(many(L)[:2] + (None,), T.st(MEAT if i % 3 else FAT)); T.add(lump((.05, .04, .05), g, (x, h + .05, z), .1, 0), T.st('meat#7c1c18'))
    return thing_('v_hedge_bed', f, tris=1500, out=384)

# ------------------------------------------------------------------------------------------------ who lives here
LEAF, PALE_, MEAT_, FAT_, BON = 'hedge_leaf', 'hedge_pale', 'hedge_meat', 'hedge_fat', 'hedge_bone'
def ball(T, c, r, bone, n=26, l=.07, sub=2): m = lump(r, T.g, c, .03, sub); T.add((m[0], m[1], None), LEAF, bone=bone); leafy(T, m[0], m[1], n, l, .42, bone, PALE_, .01); return m
def snips(T, root_, d, k, bone, n=(0, 0, 1)):
    """A blade and a blade, for whoever has them instead of a hand."""
    d = unit(d); s = unit(np.cross(d, n)); w = np.cross(s, d); root_ = np.asarray(root_, float)
    for q in (-1, 1):
        a = math.radians(11) * q; e = d * math.cos(a) + s * math.sin(a); f = s * q; W = .060 * k; o = root_ + s * q * .018 * k; P = [o - f * W * .3, o + e * .30 * k - f * W * .55, o + e * .74 * k - f * W * .1, o + e * .80 * k, o + e * .40 * k + f * W * .95, o + e * .06 * k + f * W * .8]; V = np.array([p + w * .011 * k * j for j in (-1, 1) for p in P]); F = np.array([(0, i, i + 1) for i in range(1, 5)] + [(6, 7 + i, 6 + i) for i in range(1, 5)] + [x for i in range(6) for j in [(i + 1) % 6] for x in ((i, i + 6, j), (j, i + 6, j + 6))]); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ w; T.add((V, F if c < 0 else F[:, ::-1], None), 'hedge_steel', bone=bone); T.spot(o + e * .5 * k, .09 * k, GORE_, .75, .3, o + e * .75 * k)
    T.add(lump(.030 * k, T.g, root_ + d * .03 * k + w * .012 * k, 0, 1), 'hedge_steel', bone=bone)
@make
def v_hedge_gardener():
    """An under-gardener. They gave him the shears for good, so that he need not look for them in the morning."""
    def f(T, at, q):
        k = q.k
        for s in 'LR': d = unit(at['hand' + s] - at['fore' + s]); a = at['hand' + s] - d * .02 * k; T.add(tube([a - d * .13 * k, a - d * .02 * k, a + d * .09 * k], np.array([.052, .056, .050]) * k, 8), 'boots', bone='hand' + s); [T.add(tube(ring((0, 0, 0), .058 * k, 9) @ towards([0, 1, 0], d).T + a + d * y * k, .009 * k, 4), 'rope', bone='hand' + s) for y in (-.09, -.02, .05)]; snips(T, a + d * .05 * k, d, 1.12 * k, 'hand' + s, (0, 0, 1) if s == 'L' else (.3, 0, 1))
        h = at['head']; leafy_ = [(p, n) for p, n in (q.ask(q(x, y, .2)) for x, y in ((.1, 1.2), (-.12, 1.05), (.05, .9)))]; [T.spot(p, .10, GORE_, .9, .35, p - UP * .2) for p, _ in leafy_]
        for i in range(7): p = q.ask(q(T.g.uniform(-.2, .2), T.g.uniform(1.3, 1.52), T.g.choice([-.2, .2])))[0]; T.add(backed(*blades(np.array([p]), np.array([T.g.normal(0, 1, 3)]), T.g, 1, .12 * k, .045 * k)), PALE_, bone='chest')
    return QB.body('v_hedge_gardener', tall=1.88, wide=.94, gaunt=.85, lean=15, arm=1.12, head='wraps+hat', wears=[('breeches', ('dun', (.12, .10, .07))), ('boots', 'boots'), ('shirt', 'hedge_canvas'), ('apron', ('dun', (.42, .15, .12)), dict(long=1.)), 'cord'], grows=[('nail', 'back', 0)], blood=.8, extra=f)
@make
def v_hedge_lion():
    """A lion of box, clipped as one clips a poodle. Somebody has looked what he was grown over."""
    def f(T, at, q):
        g, s = T.g, q.s; h, c = at['head'], at['neck'] if 'neck' in at else at['head']; m = (h + c) / 2
        for i, (a, r) in enumerate(zip(np.arange(8) / 8 * TAU, (.17, .19, .20, .19, .17, .19, .20, .19))): p = m + V3(math.sin(a) * .22, math.cos(a) * .23 + .02, -.06) * s; ball(T, p, r * s, 'head' if i % 2 else 'neck', 22, .075 * s)
        for b in [x for x in at if x.startswith(('foot', 'paw', 'hoof', 'toe', 'shin', 'fore'))][:8]: ball(T, at[b] + V3(0, .03, 0) * s, .085 * s, b, 9, .06 * s, 1)
        for p, n, b in q.places('flanks', 14)[:3]: wound(T, lambda x: q.ask(x), p, n, .17 * s, .12 * s, b, 4, k=.8 * s)
        L = q.places('back', 24) + q.places('flanks', 30) + q.places('rump', 14); P, D = np.array([p for p, n, b in L]), np.array([n for p, n, b in L])
        for b in {b for _, _, b in L}: i = [j for j, x in enumerate(L) if x[2] == b]; T.add(backed(*blades(P[i], unit3(D[i] + g.normal(0, .5, (len(i), 3))), g, len(i), .085 * s, .036 * s)), PALE_, bone=b)
    QT.HIDE['box'] = (('hedge_leaf', .5, (1, 1, 1), .80, 0), ('crag', 9, .0060, .6), None)
    return QT.beast('v_hedge_lion', 'quad', like='cat', size=1.42, hide='box', tone=(1, 1, 1), eyes='bile', ears='round', tail='tuft', blood=.45, bulk=1.15, extra=f)
@make
def v_hedge_dial():
    """A sundial. It is always noon where he stands, and his shadow goes round all the same."""
    def f(T, at, q):
        g, k = T.g, q.k; m = len(T.P); BR, DK = ('bronze_', 'dark')[1], 'dark'; br = q.stuff((.34, .30, .17, .42)); gn = q.stuff((.20, .32, .25, .55)); R = .50
        D = lathe([(R * .30, -.09), (R * .96, -.05), (R, -.02), (R, .025), (R * .94, .03), (R * .92, .015), (.001, .02)], 26); T.add((D[0], D[1], None), br, bone='head')
        for i in range(12): a = i / 12 * TAU; d = V3(math.sin(a), 0, math.cos(a)); T.add(tube([d * R * .66 + UP * .022, d * R * .88 + UP * .022], .014 if i % 3 else .024, 4), gn, bone='head')
        [T.add(tube(ring((0, .022, 0), r, 22), .009, 4, False), gn, bone='head') for r in (R * .60, R * .91)]
        G_ = np.array([(x, y, z) for x in (-.013, .013) for y, z in ((.02, -.26), (.02, .34), (.40, -.24), (.30, -.10))]); F = np.array([(0, 1, 3), (0, 3, 2), (4, 7, 5), (4, 6, 7), (1, 5, 7), (1, 7, 3), (3, 7, 6), (3, 6, 2), (0, 2, 6), (0, 6, 4)]); T.add((G_, F, None), gn, bone='head'); R_ = turn((26, 0, 0)); o = at['head'] + V3(0, .10, .02) * k
        for p in T.P[m:]: p['V'] = (p['V'] * k) @ R_.T + o
        T.add(tube([at['neck'], o - UP * .05 * k], np.array([.075, .13]) * k, 9), 'wetstone', bone='neck!' if 0 else 'neck'); T.spot(o + V3(.1, 0, .2) * k, .2, GORE_, .7, .4, o + V3(.2, -.2, .5) * k)
        for i in range(9): p, n = q.ask(q(g.uniform(-.25, .25), g.uniform(.2, 1.4), g.choice([-.3, .3]))); T.spot(p, .10, (.14, .19, .07), .8, .95)
    ST = ('wetstone', (.44, .42, .36))
    return QB.body('v_hedge_dial', tall=2.12, wide=1.04, gaunt=.2, lean=0, arm=1.0, head='none', skin=ST, wears=[('gown', ST, dict(long=1.)), ('shawl', ST)], claws=.004, grows=[('moss', 'shoulders', 5)], blood=.25, extra=f)
@make
def v_hedge_bees():
    """A bee dress. There was a lady who kept them; they have kept the dress."""
    def f(T, at, q):
        g, k = T.g, q.k; w = q(0, 1.02, 0); hem = V3(w[0], .10 * k, w[2]); N = 11; H = w[1] - hem[1]
        P = [(.74 * math.sin(max(.0, 1 - t) * 1.25 + .20) ** .8, t) for t in np.linspace(0, 1, N)]; prof = [(r * k, hem[1] + H * t) for r, t in P]
        L = lathe([(r * .94, y) for r, y in prof], 20); T.add((L[0] + V3(w[0], 0, w[2]), L[1], None), q.stuff(('hedge_straw', (.30, .21, .10))), bone='hips')
        for (r, y) in prof: T.add(tube(ring((w[0], y, w[2]), r, 17), .048 * k, 5, False), 'hedge_straw', bone='hips')
        a = .35; D = V3(math.sin(a), 0, math.cos(a)); c = V3(w[0], hem[1] + H * .42, w[2]) + D * .62 * k; T.add(lump(V3(.13, .20, .10) * k, g, c, .06, 1), 'hedge_lamp', bone='hips'); [T.add(tube(ring((0, 0, 0), .062 * k, 6) @ towards([0, 1, 0], D).T + c + (UP * y + np.cross(UP, D) * x) * k + D * .10 * k, .014 * k, 4), q.stuff((.30, .15, .03, .4)), bone='hips') for x, y in ((0, 0), (.11, .06), (-.11, .06), (0, .13), (.0, -.12), (.11, -.07), (-.11, -.07))]
        n = at['neck'] + UP * .02 * k; T.add(lump(V3(.10, .05, .09) * k, g, n, .05, 1), 'hedge_lamp', bone='neck')
        for i in range(26): t = g.uniform(0, TAU); p = n + V3(math.cos(t) * g.uniform(.05, .32), g.uniform(-.05, .52), math.sin(t) * g.uniform(.05, .28)) * k; T.add(lump(V3(.024, .017, .017) * k, g, p, .1, 0), 'hedge_lamp' if i % 4 == 0 else q.stuff((.16, .10, .03, .5)), bone='head'); T.add(backed(*blades(np.array([p, p]), np.array([(1, .7, 0), (-1, .7, 0)]), g, 2, .05 * k, .02 * k, droop=0)), q.stuff((.50, .48, .40, .3)), bone='head')
        T.add(tube(ring((n[0], n[1], n[2]), .115 * k, 12), .018 * k, 5, False), 'hedge_bloom', bone='neck'); [T.add(backed(*blades(np.tile(n, (1, 1)), np.array([(math.sin(t), .55, math.cos(t))]), g, 1, .20 * k, .075 * k)), 'hedge_bloom', bone='neck') for t in np.arange(9) / 9 * TAU]
    return QB.body('v_hedge_bees', tall=1.92, wide=.84, gaunt=.1, lean=2, arm=1.04, head='none', skin=('hedge_straw', (.40, .31, .18)), wears=[('gown', ('linen', (.42, .33, .20)), dict(long=.9)), ('bracers', ('dun', (.30, .10, .08)))], claws=.004, feet='none', blood=.3, extra=f)
@make
def v_hedge_minotaur():
    """A thorn minotaur. The labyrinth did not have one, so it grew one, out of what it had: roses."""
    def f(T, at, q):
        g, k = T.g, q.k; h = at['head']; TH = ('stork', (.22, .13, .10)); t_ = q.stuff(TH)
        for s in (-1, 1):
            P = [h + V3(s * .07, .13, .02) * k, h + V3(s * .27, .20, .0) * k, h + V3(s * .46, .30, .10) * k, h + V3(s * .50, .52, .22) * k]; X = spline(P, 4); [T.add(tube(X + g.normal(0, .010, X.shape) + V3(0, .016 * math.sin(j * 2.1), .016 * math.cos(j * 2.1)) * k, np.linspace(.040, .008, len(X)) * k, 5), t_, bone='head') for j in range(3)]; [T.add(tube([x, x + unit(g.normal(0, 1, 3) + UP * .6) * .085 * k], [.012 * k, .001], 3), 'hedge_bone', bone='head') for x in X[2:-1:2] for _ in range(2)]
        R = [h + V3(math.sin(a) * .13, .145 + .02 * math.cos(a), math.cos(a) * .10 + .0) * k for a in np.arange(7) / 7 * TAU] + [q.ask(q(s * x, y, z))[0] for s in (-1, 1) for x, y, z in ((.24, 1.52, .0), (.18, 1.50, -.14), (.27, 1.40, .06), (.10, 1.38, .22))]
        for i, p in enumerate(R):
            b = 'head' if i < 7 else 'chest'; r = (.052 if i < 7 else .075) * k; L = []
            for j, (u, y) in enumerate(((1., 0), (.72, .3), (.42, .55))): a = np.linspace(0, TAU, 7) + j; L.append((np.array([(math.cos(t) * r * u * (.5 + .5 * e), r * (y + .55 * e), math.sin(t) * r * u * (.5 + .5 * e)) for e in (0, 1) for t in a]) @ towards([0, 1, 0], (g.normal(0, .3), 1, .4)).T + p, grid(None, 6, 1), None))
            m = many(L); T.add(backed(m[0], m[1]), ('hedge_meat', 'hedge_bloom', 'hedge_meat')[i % 3], bone=b); T.add(lump(r * .35, g, p + UP * r * .6, .1, 0), 'hedge_meat', bone=b)
    return QB.body('v_hedge_minotaur', tall=2.46, wide=1.22, bulk=1.45, gaunt=.35, lean=16, hump=.5, arm=1.14, neck=1.1, head=('ox', 'bone'), skin=('stork', (.24, .15, .115)), wears=[('loin', ('dun', (.10, .13, .06)))], R='greataxe', claws=.05, grows=[('thorn', 'back', 16, 1.5), ('thorn', 'arms', 12, 1.2), ('thorn', 'legs', 8, 1.1)], blood=.55, extra=f)
@make
def v_hedge_regent():
    """The Hedge Regent. He rules until the king comes back out of the middle. His mantle is the inside of a hedge, and he trims himself."""
    def f(T, at, q):
        g, k = T.g, q.k; h = at['head'] + V3(0, .04, .01) * k
        # his crown is a chessman's: he is the piece they are all afraid to lose
        D = lathe([(r * k, y * k) for r, y in ((.16, .02), (.19, .06), (.15, .10), (.17, .22), (.25, .36), (.24, .40), (.12, .41), (.001, .40))], 14); T.add((D[0] + h, D[1], None), LEAF, bone='head'); leafy(T, D[0] + h, D[1], 70, .06 * k, .42, 'head', PALE_, .01)
        for a in np.arange(8) / 8 * TAU: ball(T, h + V3(math.sin(a) * .235, .42, math.cos(a) * .235) * k, .048 * k, 'head', 5, .045 * k, 1)
        ball(T, h + V3(0, .47, 0) * k, .085 * k, 'head', 14, .05 * k); ball(T, h + V3(0, .58, 0) * k, .045 * k, 'head', 5, .04 * k, 1)
        for i, (r, y) in enumerate(((.33, .02), (.27, .055))): 
            a = np.linspace(0, TAU, 33); n = at['neck'] + UP * (.03 + y) * k; V = np.array([n + V3(math.sin(t) * r * u, .035 * math.sin(t * 11 + i) * u - .05 * u, math.cos(t) * r * u) * k for u in (.35, 1.) for t in a]); T.add(backed(V, grid(None, 32, 1)), 'hedge_bloom', bone='neck')
        for s, b in ((1, 'armL'), (-1, 'armR')): [ball(T, at[b] + V3(s * x, y, 0) * k, r * k, b, 26, .065 * k) for x, y, r in ((.02, .02, .155), (.09, -.12, .115))]
        for y, n in ((1.36, 3), (1.18, 3), (1.0, 3)): [T.add(lump(.020 * k, g, q.ask(q(x, y, .3))[0], .05, 1), q.stuff((.62, .46, .16, .35)), bone='chest' if y > 1.1 else 'spine') for x in (-.04, .04)]
        for x, y, z in ((.14, 1.22, .3), (-.16, .86, .3), (.05, .62, .4)): p, n = q.ask(q(x, y, z)); wound(T, q.ask, p, n, .10 * k, .075 * k, 'chest' if y > 1.1 else 'hips', 3, k=.8)
    return QB.body('v_hedge_regent', tall=2.62, wide=1.12, gaunt=.35, lean=2, arm=1.06, head='mask', skin=('hedge_leaf', (.30, .42, .20)), wears=[('gown', 'hedge_leaf', dict(long=1.)), ('cloak', 'hedge_meat', dict(long=1.)), ('belt', ('boots', (.30, .20, .08)))], R='halberd', L='skull', grows=[('moss', 'legs', 6)], claws=.03, blood=.5, boss=True, extra=f)
