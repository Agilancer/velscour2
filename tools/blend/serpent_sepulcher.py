"""The Serpent Sepulcher: everything of it. Jade that has been carved into scales, doors that are throats, and a skin nine metres high that somebody has grown out of."""
from quickparts import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(throat_jade=((.080, .270, .175), 1, one, .24, 0), throat_deep=((.030, .105, .078), 1, one, .34, 0), throat_rose=((.50, .185, .165), 1, one, .34, 0), throat_red=((.24, .045, .045), 1, one, .30, 0), throat_ivory=(OWN + 'ivory_c.webp', .6, (1.0, .95, .80), .42, 0), throat_scale=(P2 + 'fishscale_slate_c.webp', .42, (.62, 1.32, .86), .40, 0), throat_belly=(P2 + 'fishscale_slate_c.webp', .60, (2.3, 2.05, 1.45), .46, 0), throat_linen=(OWN + 'linen_c.webp', .7, (.86, .86, .66), .92, 0), throat_robe=(OWN + 'broadcloth_c.webp', 1, (.20, .42, .32), .90, 0), throat_skin=(OWN + 'skin_c.webp', .9, (.82, .98, .80), .55, 0), throat_gold=((.52, .34, .09), 1, one, .36, .75), throat_shed=(OWN + 'vellum_c.webp', .8, (1.10, 1.02, .78), .50, 0), throat_ice=((.40, .60, .72), 1, one, .10, 0)) if 'P2' in globals() else {}
JADE, DEEP, ROSE, IVORY, GOLD, VENOM = '#3c8f6c', '#1d4a3a', '#cf7a72', '#cdbf98', '#b08a3c', '#c4ffdc'
GORE_, SOOT, DAMP = (.15, .014, .016), (.012, .020, .016), (.03, .10, .07)

# ------------------------------------------------------------------------------------------------ what one walks on: scales of jade, the tongue that lies from door to door, and shed skin
ground('throat_a', 'tiles', '#0c1a15 #3b7f63 #2c624d #b39a56', big=42, pattern='check', figure='none', shape='fish', lost=.04, glaze=.9, across=3.4, wet=.35)
ground('throat_b', 'tiles', '#3a3322 #b7a87e #9c8c64 #6d5f40', big=17, pattern='field', figure='none', shape='fish', lost=.12, glaze=.3, across=3.2)
ground('throat_c', 'flesh', '#4a1c1e #a85a54 #c98078 #6d2a30', across=3.0, wet=.6)

# ------------------------------------------------------------------------------------------------ hands
def inside(P, c, ax):
    """Which way the faces of a throat look: inwards."""
    return P
def maw(T, c, r=1.15, dep=1.25, ribs=5, rot=None, teeth=2, lip=.17, small=9, m=20, stone=None, dark=1.):
    """A throat: five ribs, wet, narrower with each, and at the end of it nothing. Looks along +z. Fangs above, small teeth below, and a lip of the serpent it belongs to."""
    c = V3(*c); g = T.g; R = np.eye(3) if rot is None else turn(rot); at = lambda P: np.asarray(P, float) @ R.T + c; nr = ribs * 4; V, T_ = [], np.linspace(0, 1, nr + 1); A = np.arange(m) / m * TAU
    for t in T_: k = r * (1 - .60 * t ** .9) * (1 + .085 * math.cos(TAU * ribs * t)) ; V += [(math.sin(a) * k * (1 + .02 * math.sin(3 * a + 9 * t)), math.cos(a) * k, -dep * t) for a in A]
    V = np.array(V); F = np.array([f for j in range(nr) for i in range(m) for f in ((j * m + i, j * m + (i + 1) % m, (j + 1) * m + i), (j * m + (i + 1) % m, (j + 1) * m + (i + 1) % m, (j + 1) * m + i))]); a, b, d = V[F[0]]; n = np.cross(b - a, d - a); F = F if n @ (V3(0, 0, a[2]) - a) > 0 else F[:, ::-1]; h = ribs * 2
    for j0, j1, col in ((0, nr // 3, ROSE), (nr // 3, 2 * nr // 3, '#a8524e'), (2 * nr // 3, nr, '#5c2226')): T.add((at(V), F[j0 * m * 2:j1 * m * 2], None), T.st('fat' + col, rough=.30))
    T.add((at(np.array([(0, 0, -dep * .99)] + [(math.sin(x) * r * .46, math.cos(x) * r * .46, -dep * .99) for x in A])), np.array([(0, (i + 1) % m + 1, i + 1) for i in range(m)]), None), T.st('pit')); T.add((at(np.array([(0, 0, -dep * .985)] + [(math.sin(x) * r * .46, math.cos(x) * r * .46, -dep * .985) for x in A])), np.array([(0, i + 1, (i + 1) % m + 1) for i in range(m)]), None), T.st('pit'))
    lip and T.add(tube([at((math.sin(a) * (r + lip * .55), math.cos(a) * (r + lip * .55), .02)) for a in np.arange(25) / 24 * TAU], lip, 6, cap=False), stone or T.st('glaze' + JADE))
    for s in ([-1, 1] if teeth == 2 else []): T.add(tube(at([(s * r * .42, r * .96, .06), (s * r * .43, r * .66, .20), (s * r * .40, r * .34, .20), (s * r * .37, r * .08, .08)]), [.105 * r, .085 * r, .055 * r, .006], 6), T.st('tooth' + '#d8caa0')); T.spot(at((s * r * .37, r * .16, .12)), .06, (.55, .95, .62), .9, .1)
    for i in range(small): a = math.pi + (i - (small - 1) / 2) * .22; p = V3(math.sin(a), math.cos(a), 0) * r * .98 + (0, 0, .06); T.add(tube(at([p, p * .86 + (0, 0, .05), p * .76 + (0, 0, .02)]), [.045 * r, .030 * r, .004], 4), T.st('tooth' + '#d8caa0'))
    [T.spot(at((x, -r * .9, .1)), .10, GORE_, .9, .25, at((x + g.uniform(-.1, .1), -r * 1.35, .16))) for x in (-.3 * r, .1 * r, .35 * r)]
def head(T, c, k=1., face=(0, 0, 1), up=(0, 1, 0), stuff=None, gape=.35, bone=None, eye='#ffd36a', fangs=True, inner=None):
    """A serpent's head, carved or not: a wedge with a brow, eyes at the sides, the lower jaw a little open. k: metres from its neck to its nose."""
    c = V3(*c); Z = unit(V3(*face)); X = unit(np.cross(V3(*up), Z)); Y = np.cross(Z, X); f = lambda x, y, z: c + (X * x + Y * y + Z * z) * k; s_ = stuff or T.st('glaze' + JADE); kw = {} if bone is None else dict(bone=bone)
    S = [(-.05, .20, .17, .02), (.12, .27, .20, .05), (.34, .30, .18, .06), (.60, .24, .13, .03), (.84, .16, .09, -.01), (1.0, .06, .04, -.04)]; n = 9; V = np.array([f(math.sin(a) * w, y + math.cos(a) * (h if math.cos(a) > 0 else h * .45), z) for z, w, h, y in S for a in np.arange(n) / n * TAU]); F = [q for j in range(len(S) - 1) for i in range(n) for q in ((j * n + i, j * n + (i + 1) % n, (j + 1) * n + i), (j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))]; F = np.array(F); a, b, d = V[F[0]]; F = F if np.cross(b - a, d - a) @ (a - f(0, .02, 0)) > 0 else F[:, ::-1]; T.add((V, F, None), s_, **kw)
    g_ = math.radians(8 + 50 * gape); J = [(0, .19, .06), (.30, .22, .07), (.62, .15, .05), (.86, .04, .03)]; W = np.array([f(math.sin(a) * w, -.06 - z * math.sin(g_) * .8 + math.cos(a) * h, z * math.cos(g_ * .7)) for z, w, h in J for a in np.arange(7) / 7 * TAU]); G_ = np.array([q for j in range(3) for i in range(7) for q in ((j * 7 + i, j * 7 + (i + 1) % 7, (j + 1) * 7 + i), (j * 7 + (i + 1) % 7, (j + 1) * 7 + (i + 1) % 7, (j + 1) * 7 + i))]); a, b, d = W[G_[0]]; G_ = G_ if np.cross(b - a, d - a) @ (a - f(0, -.06, 0)) > 0 else G_[:, ::-1]; T.add((W, G_, None), s_, **kw)
    T.add(put(lump((.13 * k, .035 * k, .30 * k), T.g, (0, 0, 0), .0, 1), f(0, -.055 - .12 * gape, .40)), inner or T.st('fat' + ROSE, rough=.3), **kw)
    for s in (-1, 1):
        T.add(tube([f(s * .16, .20, .16), f(s * .245, .20, .36), f(s * .19, .13, .56)], V3(.045, .055, .02) * k, 5), s_, **kw); T.add(lump(.052 * k, T.g, f(s * .235, .125, .40), 0, 1), T.st('glow' + eye, shine=.9) if bone is None else 'eyeball', **kw); bone is not None and T.spot(f(s * .27, .13, .42), .035 * k, (.95, .70, .16), 1, .1); T.spot(f(s * .285, .125, .42), .012 * k, (.01, .01, .01), 1, .1, f(s * .285, .16, .42))
        if fangs: T.add(tube([f(s * .10, -.02, .80), f(s * .105, -.13, .84), f(s * .10, -.24, .78)], V3(.026, .020, .003) * k, 5), T.st('tooth#d8caa0') if bone is None else 'throat_ivory', **kw)
    return f
def body(T, P, r, stuff=None, k=4, n=8, belly=None, taper=(1., 1.), **kw):
    P = spline([V3(*p) for p in P], k); R = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(taper)), taper) * r; T.add(tube(P, R, n), stuff or T.st('glaze' + JADE), **kw); return P
def hood(T, P, W, D, stuff, inner=None, m=11, curl=.35, bone=None, eyes=True, thick=.03, torn=0):
    """The spread hood: a sheet that follows P, W[i] wide to each side, curled forward at its edges by curl; two faces, the inner one of its own colour, and on it the two eyes that are none."""
    P = [V3(*p) for p in P]; V, B = [], []; U = np.linspace(-1, 1, m); n = len(P); kw = {} if bone is None else dict(bone=bone)
    for i, p in enumerate(P): d = unit(P[min(i + 1, n - 1)] - P[max(i - 1, 0)]); X = V3(1, 0, 0); N = unit(np.cross(X, d)); N = N if N[2] > 0 else -N; V += [p + X * u * W[i] * (1 - .10 * u * u) + N * (D[i] * (1 - u * u) + curl * W[i] * u * u * .9) for u in U]; B += [p + X * u * W[i] * (1 - .10 * u * u) + N * (D[i] * (1 - u * u) + curl * W[i] * u * u * .9 - thick) for u in U]
    V, B = np.array(V), np.array(B); F = grid(None, m - 1, n - 1); a, b, d = V[F[0]]; F = F if np.cross(b - a, d - a)[2] > 0 else F[:, ::-1]; 
    if torn: F = F[[T.g.random() > torn * (np.abs(V[f][:, 0]).mean() / max(W)) ** 2 for f in F]]
    T.add((V, F, None), inner or stuff, **kw); T.add((B, F[:, ::-1], None), stuff, **kw); return V.reshape(n, m, 3)
def flame(T, p, h=.30, k=1.): T.lit(V3(*p), VENOM, flame=h); T.r.setdefault('tips', []).append([round(float(q), 2) for q in V3(*p)] + ([round(k, 2)] if k != 1 else []))
def bowl(T, p, r=.20, stuff='bronze#8a7440'): p = V3(*p); T.add(put(lathe([(.001, -r * .5), (r * .55, -r * .42), (r, 0), (r * 1.08, r * .10), (r * .9, r * .04)], 10), p), T.st(stuff)); T.add(put(lathe([(.001, .0), (r * .92, .0)], 10), p), T.st('glow#8fe8b4', shine=.9)); flame(T, p + (0, .04, 0), r * 1.7)
def blocks(T, x0, x1, H, z=0, rows=(1.15, 1.15, 1.2), cols=3, stuff=None, skip=None, dep=.34):
    g = T.g; y = -.05; S = stuff or [T.st('marble' + c, rough=.26) for c in ('#3f8a6b', '#367a5e', '#47957a')]
    for j, h in enumerate(rows):
        e = [x0] + [x0 + (x1 - x0) * (i + (.5 if j % 2 else 0) + g.uniform(-.06, .06)) / cols for i in range(0 if j % 2 else 1, cols)] + [x1]
        for a, b in zip(e, e[1:]):
            if b - a < .1 or (skip and skip((a + b) / 2, y + h / 2)): continue
            T.add(cube(((a + b) / 2, y, z - dep / 2 + g.normal(0, .008)), (b - a - .02, h - .02, dep), g, .006, .035), S[int(g.integers(0, len(S)))])
        y += h
def jwall(name, f=None, skip=None, **k):
    def g_(T, _, q):
        T.P.clear(); blocks(T, -2.36, 2.36, 3.5, skip=skip); T.add(cube((0, -.05, .08), (4.72, .26, .24), T.g, .005, .04), T.st('marble#24543f', rough=.3)); body(T, [(-2.36, 3.50, -.06), (-.8, 3.56, -.06), (.8, 3.50, -.06), (2.36, 3.50, -.06)], .20, T.st('glaze#2f7257'), 2, 7); [T.spot((x, y, .03), r, DAMP, .7, .4, (x, max(.05, y - l), .04)) for x, y, r, l in zip(T.g.uniform(-2.1, 2.1, 5), T.g.uniform(1.6, 3.2, 5), T.g.uniform(.05, .14, 5), T.g.uniform(.5, 1.4, 5))]; f and f(T)
    return wall_(name, 'brick', JADE + ' ' + DEEP, high=3.5, crown='none', foot='none', piers=0, tris=2500, extra=g_, **k)

# ------------------------------------------------------------------------------------------------ the halls: they wind like a body
@make
def v_throat_wall_a():
    """A coil as thick as a man runs along the wall. It goes on in the next one."""
    def f(T): x = np.linspace(-2.36, 2.36, 11); body(T, [(a, 1.70 + .52 * math.sin(TAU * a / 4.72), .10) for a in x], .43, T.st('glaze#4aa27c'), 2, 10); body(T, [(a, 1.70 + .52 * math.sin(TAU * a / 4.72) - .30, .30) for a in x], .16, T.st('glaze#b9ab7c'), 2, 6); [T.spot((a, 1.70 + .52 * math.sin(TAU * a / 4.72) + .38, .32), .10, (.50, .35, .10), .8, .35, (a + .2, 1.70 + .52 * math.sin(TAU * (a + .2) / 4.72) + .38, .32)) for a in np.linspace(-2.1, 1.9, 9)]
    return jwall('v_throat_wall_a', f)
@make
def v_throat_wall_b():
    """A door. Nobody here ever made another kind."""
    def f(T):
        maw(T, (0, 1.42, .06), 1.12, 1.15, 5, m=20); [T.add(lump((.20, .15, .10), T.g, (s * 1.62, 2.62, .06), 0, 2), T.st('glow#ffcf66', shine=.75)) for s in (-1, 1)]; [T.spot((s * 1.62, 2.62, .16), .035, (.01, .01, .01), 1, .1, (s * 1.62, 2.72, .15)) for s in (-1, 1)]; [T.add(tube([(s * 1.05, 2.72, .10), (s * 1.62, 2.94, .16), (s * 2.10, 2.60, .06)], [.10, .15, .06], 6), T.st('glaze#4aa27c')) for s in (-1, 1)]; [T.add(lump((.10, .07, .05), T.g, (s * .22, 2.98, .10), 0, 1), T.st('shade#0c1a15')) for s in (-1, 1)]; T.lit((0, 1.3, .5), '#ff9a8a')
    return jwall('v_throat_wall_b', f, skip=lambda x, y: False)
@make
def v_throat_niche():
    """The dead stand in the wall. Each has been given a snake, so that he is not alone, and so that he comes when he is called."""
    def f(T):
        g = T.g; T.add(put(dome(.78, .03, 14, 1), (0, 1.55, .02), (90, 0, 0), (1, 1, 1.75)), T.st('shade#0c1713')); T.add(tube([(math.sin(a) * .84, 1.55 + math.cos(a) * 1.38, .06) for a in np.arange(25) / 24 * TAU], .10, 6, cap=False), T.st('gold#a98a40')); li, sk = T.st('linen#c9c09c'), T.st('bone#b9ac84'); limb(T, [(0, .42, .16), (.02, 1.0, .18), (0, 1.55, .20), (0, 1.98, .18)], .17, .20, li, 8, 4); T.add(lump((.13, .17, .13), g, (0, 2.24, .22), .02, 2), li); [T.spot((x, 2.27, .345), .030, (.01, .02, .015), 1) for x in (-.045, .045)]; T.spot((0, 2.14, .34), .03, (.02, .015, .01), 1, .5, (.02, 2.10, .34)); [limb(T, [(s * .20, 1.86, .18), (s * .22, 1.55, .28), (-s * .08, 1.52, .40)], .06, .045, li, 6, 2) for s in (-1, 1)]; [T.spot((g.uniform(-.1, .1), y, .36), .02, (.30, .26, .16), .8, .9, (g.uniform(-.15, .15), y + .06, .36)) for y in np.linspace(.6, 1.9, 9)]
        A = np.linspace(0, TAU * 3.1, 30); body(T, [(math.sin(a) * (.27 + .02 * math.sin(a)), .45 + 1.35 * a / A[-1], .20 + math.cos(a) * .27) for a in A] + [(.24, 2.02, .34), (.20, 2.34, .30), (.10, 2.56, .36)], .070, T.st('glaze#3f9a70'), 1, 6, taper=(.25, .9, 1., 1., .8)); head(T, (.08, 2.60, .38), .30, (-.15, -.25, 1), gape=.6); T.lit((0, 1.6, .7), VENOM)
        bowl(T, (-.95, .52, .30), .15); bowl(T, (.95, .52, .30), .15); [T.add(cube((s * .95, .10, .22), (.22, .36, .22), g, .003, .03), T.st('marble#24543f', rough=.3)) for s in (-1, 1)]
    return jwall('v_throat_niche', f)
@make
def v_throat_wall_c():
    """The hood, carved: and under it the names of all who have been let in."""
    def f(T):
        g = T.g; P = [(0, y, .10 + .14 * math.sin((y - .7) * 1.2)) for y in (.70, 1.10, 1.55, 2.0, 2.40, 2.75, 3.0)]; V = hood(T, P, [.30, .62, 1.05, 1.28, 1.16, .72, .30], [.16, .16, .15, .14, .13, .14, .16], T.st('glaze#3f9a74'), T.st('glaze#4fb088'), 11, .16, thick=.10); [T.spot((s * .56, 2.12, .32), .15, (.52, .36, .10), .95, .3) for s in (-1, 1)]; [T.spot((s * .56, 2.12, .36), .07, (.02, .05, .04), 1, .3) for s in (-1, 1)]; body(T, [(0, .1, .26), (.10, .5, .28), (-.04, 1.1, .32), (.04, 1.8, .34), (0, 2.6, .30)], .20, T.st('glaze#b9ab7c'), 3, 7, taper=(1.3, 1., .9, .8, .8)); head(T, (0, 2.68, .28), .62, (0, -.16, 1), gape=.45)
        [T.spot((x, y, .02), .018, (.50, .36, .10), .9, .35, (x + g.uniform(-.05, .05), y - g.uniform(.05, .12), .02)) for s in (-1, 1) for x in np.arange(5) * .15 * s + s * 1.55 for y in np.arange(9) * .20 + .75]
    return jwall('v_throat_wall_c', f)
@make
def v_throat_post_a():
    """A column, and somebody has gone up it."""
    def f(T, _, q):
        T.P.clear(); g = T.g; m = [T.st('marble' + c, rough=.26) for c in ('#3f8a6b', '#367a5e')]; T.add(cube((0, -.05, 0), (1.18, .42, 1.18), g, .005, .05), T.st('marble#24543f', rough=.3)); [T.add(lathe([(.40, y), (.42, y + .06), (.42, y + .90), (.40, y + .96)], 12), m[i % 2]) for i, y in enumerate((.36, 1.33, 2.30, 3.27))]; T.add(cube((0, 4.22, 0), (1.10, .28, 1.10), g, .005, .05), T.st('marble#24543f', rough=.3)); A = np.linspace(.4, TAU * 2.35 + .4, 27); P = body(T, [(math.sin(a) * .54, .22 + 3.5 * (a - .4) / (A[-1] - .4), math.cos(a) * .54) for a in A], .155, T.st('glaze#54ad86'), 1, 7, taper=(.2, .8, 1., 1., .9)); a = A[-1]; body(T, [P[-1], P[-1] + (.28 * math.cos(a), .16, .10), (.18, 4.02, .74), (.12, 4.0, .92)], .14, T.st('glaze#54ad86'), 2, 7); head(T, (.12, 4.0, .88), .60, (0, -.30, 1), gape=.6)
    return post_('v_throat_post_a', 'brick', JADE + ' ' + DEEP, form='pier', high=4.6, thick=1.0, extra=f)
@make
def v_throat_post_b():
    """Somebody's tooth."""
    def f(T, _, q):
        T.P.clear(); g = T.g; T.add(cube((0, -.05, 0), (1.18, .50, 1.18), g, .005, .05), T.st('marble#24543f', rough=.3)); T.add(wob(lathe([(.56, .30), (.58, .55), (.46, .72)], 12), g, .02), T.st('fat' + ROSE, rough=.35)); T.add(tube(spline([(0, .4, 0), (.02, 1.4, .10), (0, 2.6, .10), (-.02, 3.7, -.12), (-.02, 4.6, -.52)], 3), np.linspace(1, 0, 13) ** .7 * .43 + .012, 11), T.st('tooth#cdbf98')); [T.spot((g.uniform(-.3, .3), y, .42), .05, (.30, .22, .10), .7, .5, (g.uniform(-.3, .3), y + .9, .36)) for y in (.8, 1.2, 1.7)]; T.spot((-.02, 4.4, -.4), .14, (.40, .85, .55), .8, .2)
    return post_('v_throat_post_b', 'brick', JADE + ' ' + DEEP, form='pier', high=4.6, thick=1.0, extra=f)
@make
def v_throat_stub(): return post_('v_throat_stub', 'brick', '#3a7a60 #24543f', of='marble marble', form='pier', torn=1, tris=1500)
@make
def v_throat_beyond(): return beyond_('v_throat_beyond', 'brick', '#1c4436 #14332a', form='arches')
@make
def v_throat_stair():
    def f(T, _, q):
        g = T.g; b, r = T.st('marble#3f8a6b', rough=.26), T.st('tooth#c4b68e'); [T.add(cube((x, .25 * i + .15, 1.90 - .5 * i), (1.95, .12, .20), g, .003, .03), r) for i in range(8) for x in (-.98, .98)]; [body(T, [(s * 1.86, .22, 2.15), (s * 1.92, .45, 1.8), (s * 1.86, 1.0, .6), (s * 1.92, 1.6, -.6), (s * 1.86, 2.18, -1.75)], .17, T.st('glaze#54ad86'), 3, 6) for s in (-1, 1)]; [head(T, (s * 1.86, .26, 2.05), .55, (s * -.1, -.05, 1), gape=.2) for s in (-1, 1)]; [T.spot((g.uniform(-.5, .5), .25 * (i + 1) + .03, 1.75 - .5 * i), g.uniform(.14, .26), GORE_, .9, .3, (g.uniform(-.5, .5), .25 * i + .05, 2.0 - .5 * i)) for i in (1, 2, 5)]
    return stair_piece('v_throat_stair', 'blocks', '#2f6b52', of='marble', tris=2900, extra=f)

# ------------------------------------------------------------------------------------------------ light: venom burns pale
@make
def v_throat_lamp_a():
    """It has risen as high as a man, and holds the fire in what it has opened."""
    def f(T, _, q):
        T.P.clear(); s = T.st('bronze#7c6e3e', rough=.42); A = np.linspace(0, TAU * 1.6, 13); body(T, [(math.sin(a) * (.42 - .05 * a / 3), .07 + .07 * a / 6, math.cos(a) * (.42 - .05 * a / 3)) for a in A] + [(.10, .40, -.16), (.02, .85, -.14), (0, 1.25, -.02), (0, 1.52, .04)], .072, s, 2, 6, taper=(.3, 1., 1.1, 1., .8, .8)); hood(T, [(0, 1.02, -.10), (0, 1.22, -.04), (0, 1.42, .02), (0, 1.58, .05)], [.10, .27, .27, .10], [.03] * 4, s, T.st('gold#a98a40'), 7, .2, thick=.02); head(T, (0, 1.56, .02), .30, (0, .10, 1), stuff=s, gape=.7); bowl(T, (0, 1.80, .02), .21); T.lit((0, 1.95, .02), VENOM)
    return lamp_('v_throat_lamp_a', 'bowl', VENOM, GOLD + ' ' + JADE, foot='tripod', high=1.7, tris=1400, extra=f)
@make
def v_throat_lamp_b():
    def f(T, _, q): T.P.clear(); s = T.st('bronze#7c6e3e', rough=.42); body(T, [(0, -.22, -.32), (0, .02, -.20), (0, .16, -.02), (0, .12, .14)], .07, s, 3, 6); head(T, (0, .12, .08), .32, (0, .1, 1), stuff=s, gape=.8); bowl(T, (0, .16, .32), .13)
    return lamp_('v_throat_lamp_b', 'bowl', VENOM, GOLD + ' ' + JADE, on='wall', extra=f)
@make
def v_throat_lamp_c():
    def f(T, _, q): T.P.clear(); A = np.linspace(0, TAU * 1.7, 14); body(T, [(math.sin(a) * (.36 - .02 * a), .06 + .012 * a, math.cos(a) * (.36 - .02 * a)) for a in A], .06, T.st('glaze#54ad86'), 1, 6, taper=(.2, 1., 1.)); bowl(T, (0, .22, 0), .22)
    return lamp_('v_throat_lamp_c', 'bowl', VENOM, GOLD + ' ' + JADE, on='floor', extra=f)

# ------------------------------------------------------------------------------------------------ the great thing: what she has grown out of
@make
def v_throat_great():
    def f(T):
        g = T.g; pale, inn = T.st('glaze#d9cda4', shine=.16, rough=.5), T.st('paper#e2d6ae', shine=.34); w = [T.st('marble' + c, rough=.26) for c in ('#3f8a6b', '#24543f')]
        for r, h, y in ((3.0, .30, 0), (2.35, .30, .30)): T.add(put(lathe([(r, 0), (r, h - .05), (r - .05, h), (.001, h)], 20), (0, y, -.3)), w[0 if y else 1])
        # it lies down behind, comes round, and stands up
        A = np.linspace(-.9, 4.2, 14); P = [V3(math.sin(a) * 1.75, .92, -.3 - math.cos(a) * 1.60) for a in A]; body(T, P, .42, pale, 1, 11, taper=(.12, .55, .8, .95, 1.)); C = spline([P[-1], V3(-.75, 1.15, .95), V3(.15, 1.9, .55), V3(.42, 3.2, -.25), V3(.10, 4.6, -.75), V3(-.05, 6.0, -.70), V3(0, 7.3, -.20), V3(0, 8.3, .30), V3(0, 8.75, .55)], 3); T.add(tube(C[:16], np.linspace(.42, .46, 16), 12), pale)
        k = 14; Q = C[-k:]; W = np.interp(np.linspace(0, 1, k), [0, .16, .42, .66, .84, 1], [.46, 1.0, 2.15, 2.05, 1.05, .52]); V = hood(T, Q, W, [.34] * k, pale, inn, 13, .30, thick=.09, torn=.10)
        [T.spot(V[int(k * .52), i], .46, (.62, .40, .10), .95, .5) for i in (3, 9)]; [T.spot(V[int(k * .52), i] + (0, 0, .1), .21, (.03, .06, .04), 1, .5) for i in (3, 9)]; [T.spot(V[j, 6] + (x, 0, .06), .05, (.42, .34, .18), .8, .6, V[j, 6] + (-x, 0, .06)) for j in range(1, k - 1) for x in (.36,)]
        f_ = head(T, (0, 8.60, .42), 1.55, (0, -.30, 1), stuff=pale, gape=.75, eye='#0a0f0c', inner=T.st('shade#1a1712')); [T.spot(f_(s * .27, .13, .42), .16, (.01, .015, .01), 1, .9) for s in (-1, 1)]
        # rags of it, and the lamps somebody has put behind
        for x, y, z, l in ((1.9, 5.3, .35, 1.5), (-1.95, 5.6, .35, 1.2), (.9, 4.4, -.1, 1.1), (-1.2, 4.6, 0, .9)): T.add(put(board((-.10, 0, 0), (.10, 0, 0), l, .012, g), (x, y - l, z), (g.uniform(-8, 8), g.uniform(-40, 40), g.uniform(-8, 8))), inn)
        for x, y, z in ((-1.15, .62, -1.45), (1.05, .62, -1.55), (0, .62, -2.0), (-1.9, .62, .9), (1.95, .62, .7)): T.add(put(lathe([(.12, 0), (.05, .10), (.04, .5), (.09, .56)], 7), (x, y, z)), T.st('bronze#7c6e3e')); bowl(T, (x, y + .66, z), .26)
        T.lit((0, 5.5, -1.6), '#ffe2a0'); T.lit((0, 7.2, -1.2), VENOM)
        # they still kneel to it
        for a, h in ((-.75, 1.0), (-.25, .95), (.35, 1.05), (.85, .92)): p = V3(math.sin(a) * 2.55, .0, math.cos(a) * 2.75 - .1); person(T, tuple(p), h, stuff=T.st('linen#8f8a68'), yaw=180 + math.degrees(a), bow=52, arms='praying')
    return thing_('v_throat_great', f, great=True, out=768, light=VENOM)

# ------------------------------------------------------------------------------------------------ what stands in the halls
@make
def v_throat_maw():
    """One of the doors that stand by themselves. When it is hungry it glows."""
    def f(T):
        g = T.g; T.add(cube((0, 0, -.30), (2.5, .28, 1.5), g, .006, .05), T.st('marble#24543f', rough=.3)); maw(T, (0, 1.72, .30), 1.18, 1.05, 5, m=20, lip=0); s = T.st('glaze#4aa27c'); A = np.linspace(-.35, TAU - .75, 27); P = body(T, [(math.sin(a) * 1.40, 1.72 - math.cos(a) * 1.40, .16) for a in A], .27, s, 1, 9, taper=(.35, .8, 1., 1., 1., .9)); e = P[-1]; head(T, tuple(e), .80, tuple(unit(V3(math.cos(A[-1]), .0, 0)) * 1.0 + V3(0, -.25, .45)), stuff=s, gape=.35)
        T.add(put(lathe([(1.30, 0), (1.05, .5), (.70, 1.0)], 14), (0, 1.72, .25), (-90, 0, 0)), T.st('glaze#2f7257')); [body(T, [(sg * .9, .25, .55), (sg * 1.35, .12, .8), (sg * 1.75, .10, .45), (sg * 1.95, .08, -.1)], .11, s, 2, 6, taper=(1, .8, .5, .1)) for sg in (-1, 1)]; [T.add(cube((x, .02, z), (.4, .10, .3), g, .01, .03, (0, r, 0)), T.st('bone#b9ac84')) for x, z, r in ()]; limb(T, [(-.5, .62, .55), (-.62, .34, .85), (-.75, .22, 1.1)], .05, .035, T.st('linen#c9c09c'), 6, 2); T.lit((0, 1.6, .8), '#ff8a78')
    return thing_('v_throat_maw', f, light='#ff8a78')
@make
def v_throat_press():
    """The venom press. Ten a day; the bowls are for the living."""
    def f(T):
        g = T.g; o, b, br = T.st('beam#5a4a34'), T.st('marble#367a5e', rough=.26), T.st('bronze#7c6e3e', rough=.42); T.add(cube((0, 0, 0), (2.3, .42, 1.25), g, .006, .05), b); [T.add(cube((s * .98, .40, 0), (.24, 2.15, .30), g, .006, .03), o) for s in (-1, 1)]; T.add(cube((0, 2.50, 0), (2.45, .32, .42), g, .006, .03), o); A = np.linspace(0, TAU * 7, 60); T.add(tube([(0, 1.28, 0), (0, 3.15, 0)], .09, 8), br); T.add(tube([(math.sin(a) * .11, 1.3 + 1.75 * a / A[-1], math.cos(a) * .11) for a in A], .025, 4), br); T.add(tube([(-.85, 3.10, .25), (.85, 3.10, -.25)], .045, 6), o); T.add(cube((0, 1.12, 0), (1.66, .20, .86), g, .006, .03), br)
        for i, x in enumerate((-.62, -.31, 0, .31, .62)): body(T, [(x, .98, -.55), (x + .03, .95, -.1), (x, .96, .30)], .085, T.st(['glaze#54ad86', 'glaze#b9ab7c', 'glaze#7a6a3a'][i % 3]), 2, 6); head(T, (x, .96, .28), .34, (0, -.22, 1), stuff=T.st(['glaze#54ad86', 'glaze#b9ab7c', 'glaze#7a6a3a'][i % 3]), gape=.9); body(T, [(x, .98, -.5), (x + .1, .55, -.75), (x - .1, .15, -.8)], .06, T.st('glaze#54ad86'), 2, 5, taper=(1, .7, .2)); T.spot((x, .62, .62), .03, (.55, .95, .62), 1, .1, (x, .48, .66))
        T.add(cube((0, .42, .52), (1.7, .12, .34), g, .004, .02), br); T.add(cube((0, .50, .52), (1.56, .05, .22), g, .001, .01), T.st('glow#8fe8b4', shine=.8)); [T.add(put(lathe([(.001, 0), (.11, .03), (.17, .13), (.15, .12)], 8), (x, .0, .95)), T.st('pot#4a3a2c')) for x in (-.7, .55)]; [T.add(put(lathe([(.001, .10), (.14, .10)], 8), (x, .0, .95)), T.st('glow#8fe8b4', shine=.7)) for x in (-.7, .55)]; T.spot((.3, 1.05, .45), .2, GORE_, .9, .3, (.3, .5, .6)); T.lit((0, .7, .7), VENOM)
    return thing_('v_throat_press', f, light=VENOM)
@make
def v_throat_nest():
    """Hers. They are warm."""
    def f(T):
        g = T.g; A = np.linspace(0, TAU * 1.75, 25); body(T, [(math.sin(a) * (1.25 - .03 * a), .20 + .10 * a / 3, math.cos(a) * (1.15 - .03 * a)) for a in A], .21, T.st('glaze#d9cda4', shine=.08), 1, 8, taper=(.2, .8, 1., 1., .7, .3)); sh = [T.st('shell' + c, rough=.4, shine=s) for c, s in (('#d9c9a8', .10), ('#cfae98', .16), ('#c4b48e', .08))]
        for i in range(17): a = i * 2.4; r = .88 * math.sqrt((i + .3) / 17); k = g.uniform(.20, .30); T.add(put(lump((k * .78, k, k * .78), g, (0, 0, 0), .02, 2), (math.sin(a) * r, .22 + .42 * (1 - r) + k * .3, math.cos(a) * r), (g.uniform(-28, 28), 0, g.uniform(-28, 28))), sh[i % 3])
        p = V3(.35, .62, .72); T.add(put(lathe([(.001, -.26), (.20, -.12), (.23, .05), (.20, .14)], 9), p), sh[1]); T.add(put(lathe([(.20, .13), (.21, .04), (.12, -.14), (.001, -.2)], 9), p), T.st('fat' + ROSE, rough=.3)); body(T, [p + (0, -.05, 0), p + (.05, .22, .05), p + (-.02, .42, .14)], .05, T.st('glaze#54ad86'), 3, 6); head(T, p + V3(-.02, .42, .12), .20, (-.1, 0, 1), gape=.7); T.spot(p + (0, -.1, .22), .12, GORE_, .8, .3, p + (0, -.4, .3)); [T.add(put(board((-.08, 0, 0), (.08, 0, 0), .3, .01, g), (x, .02, z), (80, y, 0)), T.st('paper#d9cda4')) for x, z, y in ((1.2, .9, 30), (-1.2, .7, 80))]; T.lit((0, .9, .2), '#ffb49a')
    return thing_('v_throat_nest', f, light='#ffb49a')
@make
def v_throat_pit():
    """The pens. A number on every one of them, and none has its number on the door."""
    def f(T):
        g = T.g; m = [T.st('marble' + c, rough=.26) for c in ('#3f8a6b', '#367a5e')]; n = 14; [T.add(cube((0, 0, 0), (.62, .52, .30), g, .006, .04), m[i % 2], (math.sin(a) * 1.35, 0, math.cos(a) * 1.35), (0, math.degrees(a), 0)) for i, a in enumerate(np.arange(n) / n * TAU)]; T.add(put(lathe([(.001, .06), (1.25, .06)], 16), (0, 0, 0)), T.st('pit')); C_ = [T.st('glaze' + c) for c in ('#54ad86', '#b9ab7c', '#7a6a3a', '#2f7257', '#b0605a')]
        for i in range(13): a = i * 2.4; r = 1.0 * math.sqrt((i + .5) / 13); p = V3(math.sin(a) * r, .14 + .20 * (1 - r) + .05 * (i % 3), math.cos(a) * r); q = [p + V3(math.sin(b + a) * .26, .05 * math.sin(b * 2), math.cos(b + a) * .26) for b in np.linspace(0, 4.6, 8)]; body(T, q, .055 + .02 * (i % 3), C_[i % 5], 1, 5, taper=(.2, 1, 1, .8))
        for i, (a, h) in enumerate(((.3, .75), (-.8, .95), (1.5, .6), (2.7, .8))): p = V3(math.sin(a) * .85, .2, math.cos(a) * .85); body(T, [p, p + (0, h * .5, 0), p + V3(math.sin(a) * .22, h, math.cos(a) * .22)], .065, C_[i], 3, 6); head(T, p + V3(math.sin(a) * .20, h, math.cos(a) * .20), .26, (math.sin(a), -.2, math.cos(a)), stuff=C_[i], gape=.7)
        limb(T, [(-.2, .3, .3), (-.1, .7, .7), (.0, .60, 1.25), (.05, .2, 1.55)], .06, .04, T.st('skin#8f9a80'), 6, 3); T.spot((0, .5, 1.35), .16, GORE_, .9, .3, (.05, .1, 1.55)); T.add(tube([(1.25, .5, .3), (1.55, 1.7, .5)], .025, 5), T.st('beam#5a4a34')); T.add(tube([(1.55, 1.7, .5), (1.50, 1.85, .60), (1.62, 1.95, .55), (1.68, 1.82, .48)], .016, 4), T.st('blackiron'))
    return thing_('v_throat_pit', f)
@make
def v_throat_hoard():
    """What was in those who were swallowed, and would not dissolve."""
    def f(T):
        g = T.g; gd, br = T.st('gold#b08a3c'), T.st('bronze#8a7440'); T.add(wob(put(dome(1.35, .60, 15, 4), (0, 0, 0), (0, 0, 0), (1.1, 1, .9)), g, .10), gd)
        for i in range(34): a = i * 2.4; r = 1.25 * math.sqrt((i + .5) / 34); T.add(put(lathe([(.001, .012), (.07, .010), (.07, 0)], 6), (math.sin(a) * r * 1.1, .60 * (1 - (r / 1.42) ** 2) + .03, math.cos(a) * r * .92), (g.uniform(-40, 40), 0, g.uniform(-40, 40)), g.uniform(.8, 1.5)), gd if i % 3 else T.st('silver'))
        [T.add(put(lathe([(.001, 0), (.10, .02), (.04, .08), (.04, .22), (.14, .32), (.15, .46), (.13, .45)], 9), p, r), s) for p, r, s in (((-.65, .42, .35), (0, 0, 62), br), ((.55, .50, .20), (20, 0, -18), gd), ((.05, .60, -.1), (0, 0, 8), gd))]; skull(T, (.15, .62, .50), .14, T.st('bone#b9ac84'), 10, -8); skull(T, (-.45, .60, .05), .13, T.st('bone#b9ac84'), -30, 14); [limb(T, [(x, .45, z), (x + .15, .55, z + .2), (x + .36, .40, z + .36)], .035, .025, T.st('bone#b9ac84'), 5, 2) for x, z in ((.3, .2), (-.9, -.1))]; T.add(put(tube([(0, 0, 0), (0, .95, 0)], [.045, .012], 4), (.7, .35, -.2), (24, 0, -22)), T.st('steel')); T.add(put(cube((0, .10, 0), (.32, .05, .06), g, .002, .01), (.7, .35, -.2), (24, 0, -22)), gd)
        A = np.linspace(-.6, 4.4, 16); P = body(T, [(math.sin(a) * 1.30, .16 + .10 * max(0, a - 2.4), math.cos(a) * 1.12) for a in A] + [(-1.0, .62, .55), (-.62, .95, .75), (-.40, 1.10, .92)], .15, T.st('glaze#54ad86'), 1, 8, taper=(.15, .7, 1., 1., .8)); head(T, tuple(P[-1]), .46, (.45, -.25, 1), gape=.5)
    return thing_('v_throat_hoard', f)
@make
def v_throat_skull():
    """Her mother."""
    def f(T):
        g = T.g; b = T.st('bone#c4b68e'); d = T.st('bone#9a8a62'); f_ = lambda x, y, z: V3(x, y, z); S = [(-1.15, .34, .30, 1.05), (-.75, .62, .42, 1.12), (-.20, .70, .42, 1.18), (.35, .58, .34, 1.10), (.95, .40, .24, .98), (1.45, .22, .16, .86), (1.62, .06, .06, .80)]; n = 12; V = np.array([(math.sin(a) * w * (1.12 if abs(math.sin(a)) > .8 else 1), y + math.cos(a) * (h if math.cos(a) > 0 else h * .5), z) for z, w, h, y in S for a in np.arange(n) / n * TAU]); F = np.array([q for j in range(len(S) - 1) for i in range(n) for q in ((j * n + i, j * n + (i + 1) % n, (j + 1) * n + i), (j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))]); a_, b_, c_ = V[F[0]]; F = F if np.cross(b_ - a_, c_ - a_) @ (a_ - V3(0, 1, a_[2])) > 0 else F[:, ::-1]; T.add(nz_(V, F, g), b)
        for s in (-1, 1):
            T.add(put(dome(.25, .06, 11, 2), (s * .60, 1.26, .12), (18, s * 62, 0), (1, 1, 1)), T.st('pit')); T.add(tube([(s * .60 + math.sin(a) * .10 * s, 1.26 + math.cos(a) * .30, .12 + math.sin(a) * .30) for a in np.arange(13) / 12 * TAU], .065, 5, cap=False), b); T.add(tube(spline([(s * .30, .82, 1.12), (s * .33, .45, 1.32), (s * .31, .12, 1.22), (s * .27, .0, 1.02)], 3), np.linspace(1, .05, 10) * .105, 6), T.st('tooth#d8caa0')); T.add(tube([(s * .62, .95, -.95), (s * .72, .40, -.70), (s * .55, .12, .2), (s * .28, .10, 1.25), (s * .08, .14, 1.55)], [.10, .13, .11, .09, .05], 7), d); [T.add(tube([(s * (.52 - .10 * i), .84 - .02 * i, .25 + .24 * i), (s * (.50 - .10 * i), .62, .30 + .24 * i)], [.04, .006], 4), T.st('tooth#d8caa0')) for i in range(3)]; [T.add(tube([(s * (.55 - .09 * i), .18, .15 + .28 * i), (s * (.52 - .09 * i), .40, .12 + .28 * i)], [.04, .006], 4), T.st('tooth#d8caa0')) for i in range(4)]
        for i in range(4): z = -1.45 - i * .42; T.add(put(lump((.20, .17, .15), g, (0, 0, 0), .06, 2), (0.05 * i * i, .55 - .1 * i, z)), b); T.add(tube([(.05 * i * i, .65 - .1 * i, z), (.05 * i * i, 1.05 - .12 * i, z - .15)], [.07, .02], 5), b); [T.add(tube(spline([(.05 * i * i + s * .12, .55 - .1 * i, z), (.05 * i * i + s * .55, .62 - .1 * i, z - .05), (.05 * i * i + s * .72, .25, z), (.05 * i * i + s * .55, .02, z + .05)], 2), [.05, .05, .045, .04, .035, .03, .01], 5), b) for s in (-1, 1)]
        bowl(T, (0, .30, .45), .24); T.lit((0, .6, .5), VENOM)
    return thing_('v_throat_skull', f, light=VENOM)
def nz_(V, F, g): return V + g.normal(0, .012, V.shape), F, None

# ------------------------------------------------------------------------------------------------ what breaks
@make
def v_throat_egg():
    def f(T, _, q): T.P.clear(); g = T.g; [T.add(put(lump((k * .78, k, k * .78), g, (0, 0, 0), .02, 2), p, (r, 0, -r)), T.st('shell' + c, rough=.4, shine=.10)) for p, k, r, c in (((0, .30, 0), .32, 8, '#d9c9a8'), ((.34, .20, .16), .22, -24, '#cfae98'), ((-.26, .19, .24), .21, 26, '#c4b48e'))]; body(T, [(math.sin(a) * .44, .05, math.cos(a) * .40) for a in np.linspace(.4, 5.4, 12)], .05, T.st('glaze#d9cda4'), 1, 5, taper=(.2, 1, 1, .3))
    return small_piece('v_throat_egg', 'eggs', '#cfae98 #d9c9a8', extra=f)
@make
def v_throat_canopic():
    """Somebody's inside, and on it the one who is looking after it."""
    def f(T, _, q): T.P.clear(); T.add(lathe([(.17, 0), (.20, .05), (.27, .30), (.25, .52), (.17, .60)], 11), T.st('marble#3f8a6b', rough=.26)); T.add(lathe([(.18, .58), (.20, .63), (.12, .70), (.001, .70)], 11), T.st('gold#a98a40')); body(T, [(0, .66, -.02), (0, .80, -.03), (0, .90, .02)], .075, T.st('gold#a98a40'), 2, 6); hood(T, [(0, .70, -.03), (0, .80, -.02), (0, .92, .01)], [.09, .17, .08], [.02] * 3, T.st('gold#a98a40'), None, 5, .15, thick=.02); head(T, (0, .90, 0), .20, (0, -.1, 1), stuff=T.st('gold#a98a40'), gape=.3); T.spot((0, .32, .27), .05, GORE_, .9, .3, (.02, .08, .24))
    return small_piece('v_throat_canopic', 'jar', JADE, extra=f)
@make
def v_throat_basket(): return small_piece('v_throat_basket', 'bucket', '#6a5638 #5a4a34 #4f9a78')
@make
def v_throat_venom():
    def f(T, _, q): T.P.clear(); T.add(lathe([(.16, 0), (.20, .05), (.10, .16), (.12, .26), (.36, .44), (.40, .56), (.35, .52), (.001, .50)], 12), T.st('bronze#7c6e3e', rough=.42)); T.add(lathe([(.001, .515), (.345, .515)], 12), T.st('glow#8fe8b4', shine=.8)); body(T, [(math.sin(a) * .41, .56 + .02 * math.sin(a * 3), math.cos(a) * .41) for a in np.linspace(.2, 5.6, 14)], .035, T.st('glaze#54ad86'), 1, 5, taper=(.2, 1, 1)); head(T, (math.sin(5.6) * .41, .58, math.cos(5.6) * .41), .16, (.7, -.5, .3), gape=.4)
    return small_piece('v_throat_venom', 'pot', GOLD, extra=f)
@make
def v_throat_shed():
    """Rags of skin that have blown together."""
    def f(T, _, q): T.P.clear(); [body(T, [(math.sin(a) * r + dx, .10 + y, math.cos(a) * r) for a in np.linspace(s, s + 4.4, 10)], .11, T.st('glaze' + c, shine=.06), 1, 6, taper=(.2, 1, 1, .4)) for r, s, y, dx, c in ((.40, 0, 0, 0, '#d9cda4'), (.27, 2, .14, .05, '#c9bb90'), (.16, 4, .26, -.04, '#ded3ae'))]
    return small_piece('v_throat_shed', 'basket' if False else 'eggs', '#d9cda4 #c9bb90', extra=f)

# ------------------------------------------------------------------------------------------------ who is buried here, and does not lie still
@make
def v_throat_priest():
    """Serpent priest: they have cut the skin of his back loose and spread it on ribs of gold. He was awake; it was an honour."""
    def f(T, at, q):
        k = q.k; h = at['head']; c = at['chest']; P = [c + V3(0, y, z) * k for y, z in ((-.06, -.13), (.10, -.20), (.26, -.22), (.42, -.19), (.57, -.12), (.68, -.03))]; W = V3(.15, .37, .52, .50, .33, .12) * k; V = hood(T, P, W, [.02 * k] * 6, 'throat_skin', 'throat_rose', 9, .34, 'chest', thick=.018 * k); [T.spot(V[3, i] + (0, 0, .02), .095 * k, (.55, .40, .10), .95, .4) for i in (2, 6)]; [T.spot(V[3, i] + (0, 0, .03), .045 * k, (.02, .05, .04), 1, .3) for i in (2, 6)]; [T.add(tube([V[0, 4] + (0, 0, -.01), V[2, i] + (0, 0, .012), V[4, j] + (0, 0, .012)], [.012 * k, .010 * k, .005 * k], 4), 'throat_gold', bone='chest') for i, j in ((0, 1), (2, 3), (6, 5), (8, 7))]
        [T.spot(h + V3(s * .035, .025, .10) * k, .016 * k, (.95, .75, .20), 1, .1) for s in (-1, 1)]; T.add(tube([h + V3(0, -.055, .11) * k, h + V3(0, -.075, .19) * k], .010 * k, 4), 'throat_red', bone='head'); [T.add(tube([h + V3(0, -.075, .19) * k, h + V3(s * .025, -.09, .25) * k], [.008 * k, .002 * k], 4), 'throat_red', bone='head') for s in (-1, 1)]; T.add(tube([at['neck'] + V3(math.sin(a) * .15, -.02 + math.cos(a) * -.05, .02 + math.cos(a) * .13) * k for a in np.arange(17) / 16 * TAU], .030 * k, 6, cap=False), 'throat_gold', bone='chest'); [T.spot(q(x, y, .15), .018 * k, (.50, .36, .10), .95, .35, q(x, y + .05, .15)) for y in (.45, .6, .75) for x in (-.12, -.04, .04, .12)]
    return QB.body('v_throat_priest', sheet=640, tall=1.92, wide=.98, gaunt=.8, lean=6, neck=1.15, arm=1.06, head='noseless', skin='throat_skin', wears=[('gown', 'throat_robe'), ('sash', 'throat_linen'), 'bracers'], R='claws', L='claws', claws=.05, blood=.3, extra=f)
@make
def v_throat_coiled():
    """Coiled dead: an embalmed man, and round him the snake that moves him. He has no say in it."""
    def f(T, at, q):
        k = q.k; H, C, N = at['hips'], at['chest'], at['neck']; A = np.linspace(0, TAU * 3.2, 34); P = []; 
        for a in A: t = a / A[-1]; m = H + (N - H) * t - V3(0, .12, 0) * k * (1 - t); r = (.235 - .035 * abs(t - .55)) * k; P.append(m + V3(math.sin(a) * r * 1.12, .02 * math.sin(a), math.cos(a) * r * .86))
        for i, b in ((0, 'hips'), (11, 'spine' if 'spine' in at else 'chest'), (22, 'chest')): Q = P[i:i + 13]; T.add(tube(Q, np.linspace(.05 + .02 * (i > 0), .072, len(Q)) * k, 7), 'throat_scale', bone=b)
        h = at['head']; E = spline([P[-1], h + V3(.22, .02, -.08) * k, h + V3(.20, .24, -.06) * k, h + V3(.05, .36, .06) * k], 3); T.add(tube(E, .070 * k, 7), 'throat_scale', bone='head'); head(T, h + V3(.04, .36, .05) * k, .30 * k, (-.05, -.35, 1), stuff='throat_scale', gape=.8, bone='head', inner='throat_rose'); [T.spot(p + V3(0, .0, .06) * k, .030 * k, (.55, .42, .14), .9, .4) for p in P[2::3]]
        [T.spot(h + V3(s * .035, .02, .10) * k, .022 * k, (.012, .015, .012), 1, .9) for s in (-1, 1)]
    return QB.body('v_throat_coiled', sheet=640, tall=1.78, wide=1.0, gaunt=.9, lean=12, arm=1.08, head='skull+wraps', skin='throat_linen', wears=[('wraps', 'throat_linen'), ('loin', 'throat_robe'), ('rags', 'throat_linen')], R='claws', L='claws', claws=.05, blood=.3, extra=f)
@make
def v_throat_widow():
    """Rattle widow: her skirt is what is left of nine husbands, threaded. When she turns her hips they all hurry."""
    def f(T, at, q):
        k = q.k; g = T.g; H = at['hips']; 
        for j in range(8):
            t = j / 7; y = H[1] - .02 * k - t * (H[1] - .10 * k); r = (.19 + .42 * t ** 1.25) * k; n = 9 + j * 2
            for i in range(n): a = (i + (j % 2) * .5) / n * TAU; p = V3(H[0] + math.sin(a) * r, y, H[2] + math.cos(a) * r); T.add(put(lump(V3(.052 + .022 * t, .042, .038) * k, g, (0, 0, 0), .05, 1), p, (0, math.degrees(a), 0)), 'throat_ivory', bone='hips'); j < 7 and (i % 2 == 0) and T.add(tube([p, p + V3(math.sin(a) * .05, -.10, math.cos(a) * .05) * k], [.018 * k, .012 * k], 4), 'throat_ivory', bone='hips')
        T.add(tube([(H[0] + math.sin(a) * .20 * k, H[1] + .02 * k, H[2] + math.cos(a) * .17 * k) for a in np.arange(17) / 16 * TAU], .035 * k, 6, cap=False), 'throat_gold', bone='hips'); h = at['head']; [T.add(tube(spline([h + V3(s * .05, .12, -.02) * k, h + V3(s * .16, .26, -.05) * k, h + V3(s * .10, .42, -.02) * k, h + V3(s * .20, .54, .04) * k], 2), np.linspace(.030, .012, 7) * k, 5), 'throat_scale', bone='head') for s in (-1, 1)]; [head(T, h + V3(s * .20, .54, .04) * k, .13 * k, (s * .4, -.1, 1), stuff='throat_scale', gape=.6, bone='head', inner='throat_rose', fangs=False) for s in (-1, 1)]
        [T.spot(h + V3(s * .036, .03, .10) * k, .020 * k, (.01, .02, .015), 1, .4, h + V3(s * .04, -.05, .10) * k) for s in (-1, 1)]; hd = at.get('handR'); hd is not None and [T.add(put(lump(V3(.045, .055, .045) * k * (1 - i * .11), g, (0, 0, 0), .05, 1), hd + V3(0, -.10 + i * .085, .10 + i * .03) * k), 'throat_ivory', bone='handR') for i in range(6)]
    return QB.body('v_throat_widow', sheet=640, tall=2.06, wide=.84, gaunt=.9, lean=2, neck=1.2, arm=1.14, head='noseless+veil', skin='throat_skin', wears=[('shawl', 'throat_robe'), 'bracers'], R='claws', L='claws', claws=.07, blood=.2, extra=f)
@make
def v_throat_idol():
    """Fang idol: the upper jaw of something in jade. It was never given a lower one, and looks for it in the floor."""
    def f(T, at, q):
        g = T.g; V = np.concatenate([p['V'] for p in T.P]); top = float(V[:, 1].max()); T.P.clear(); s = top / .9; bn = 'chest' if 'chest' in at else 'hips'; L = sorted([b for b in at if b[-1] in 'LR' and any(w in b for w in ('leg', 'shin', 'foot', 'arm', 'fore', 'hand', 'limb', 'coxa', 'tibia'))]); y = .92 * s
        S = [(-.62, .34, .26, -.02), (-.30, .52, .40, .05), (.10, .56, .42, .06), (.48, .44, .32, .0), (.80, .28, .20, -.08), (.98, .08, .08, -.14)]; n = 12; W = np.array([(math.sin(a) * w * s, y + (yy + (math.cos(a) * (h if math.cos(a) > 0 else h * .35))) * s, z * s) for z, w, h, yy in S for a in np.arange(n) / n * TAU]); F = np.array([x for j in range(len(S) - 1) for i in range(n) for x in ((j * n + i, j * n + (i + 1) % n, (j + 1) * n + i), (j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))]); a, b, d = W[F[0]]; F = F if np.cross(b - a, d - a) @ (a - V3(0, y, a[2])) > 0 else F[:, ::-1]; T.add((W, F, None), 'throat_jade', bone=bn); T.add(put(lathe([(.001, 0), (.34 * s, .01)], 12), (0, y + .02 * s, -.62 * s), (-90, 0, 0)), 'throat_deep', bone=bn)
        for sd, Q in ((1, 'L'), (-1, 'R')):
            T.add(tube([(sd * .20 * s, y + .30 * s, .02 * s), (sd * .46 * s, y + .34 * s, .26 * s), (sd * .36 * s, y + .20 * s, .56 * s)], V3(.09, .11, .04) * s, 6), 'throat_jade', bone=bn); T.add(lump(.105 * s, g, (sd * .46 * s, y + .17 * s, .30 * s), 0, 2), 'throat_gold', bone=bn); T.spot((sd * .555 * s, y + .17 * s, .34 * s), .032 * s, (.01, .02, .015), 1, .1, (sd * .55 * s, y + .24 * s, .34 * s))
            for front in (1, 0): A = [b for b in L if b[-1] == Q]; 
            legs = sorted({b for b in at if b[-1] == Q}, key=lambda b: at[b][2]); fr = legs[len(legs) // 2:] or legs; near = min(at, key=lambda b: np.linalg.norm(at[b] - V3(sd * .30 * s, y * .5, .55 * s)) + (0 if b[-1] == Q else 9)); back = min(at, key=lambda b: np.linalg.norm(at[b] - V3(sd * .30 * s, y * .5, -.45 * s)) + (0 if b[-1] == Q else 9))
            T.add(tube(spline([(sd * .26 * s, y - .02 * s, .52 * s), (sd * .30 * s, y * .62, .72 * s), (sd * .29 * s, y * .28, .70 * s), (sd * .26 * s, .0, .54 * s)], 3), np.linspace(1, .04, 10) ** .8 * .135 * s, 8), 'throat_ivory', bone=near); T.add(tube([(sd * .26 * s, y + .02 * s, .46 * s), (sd * .27 * s, y - .10 * s, .56 * s)], [.17 * s, .15 * s], 8), 'throat_rose', bone=bn); T.add(tube(spline([(sd * .26 * s, y - .02 * s, -.38 * s), (sd * .34 * s, y * .55, -.50 * s), (sd * .30 * s, .0, -.60 * s)], 3), np.linspace(1, .06, 7) * .085 * s, 6), 'throat_ivory', bone=back)
            [T.add(tube([(sd * (.36 - .05 * i) * s, y - .06 * s, (.10 - .16 * i) * s), (sd * (.35 - .05 * i) * s, y - .24 * s, (.12 - .16 * i) * s)], [.04 * s, .005 * s], 4), 'throat_ivory', bone=bn) for i in range(3)]; T.spot((sd * .28 * s, .12 * s, .62 * s), .10 * s, GORE_, .95, .25, (sd * .28 * s, .4 * s, .72 * s))
        [T.spot((0, y + (.44 - .10 * abs(i - 1)) * s, (-.3 + .34 * i) * s), .05 * s, (.50, .36, .10), .95, .35, (0, y + .4 * s, (-.12 + .34 * i) * s)) for i in range(3)]; [T.spot((g.uniform(-.4, .4) * s, y + .3 * s, g.uniform(-.4, .5) * s), .012 * s, (.01, .05, .035), .9, .5, (g.uniform(-.4, .4) * s, y + .3 * s, g.uniform(-.4, .5) * s)) for _ in range(6)]
    return QT.beast('v_throat_idol', 'crawler', like='chest', size=1.35, hide='stone', tone=(.5, .9, .7), legs=4, blood=.15, tris=3600, extra=f)
@make
def v_throat_mason():
    """Scale mason: he lays the floor, and at night he is a piece of it."""
    def f(T, at, q):
        g = T.g; c = np.mean([v for v in at.values()], 0); V = np.concatenate([p['V'] for p in T.P]); R = float((V[:, 1].max() - V[:, 1].min()) / 2); c = V3(0, float(V[:, 1].max() + V[:, 1].min()) / 2, float(V[:, 2].max() + V[:, 2].min()) / 2); T.P.clear(); bn = [b for b in ('hips', 'spine', 'chest') if b in at][0]; T.add(lump(R * .84, g, c, .02, 2), 'throat_deep', bone=bn); rows = 8
        for j in range(rows):
            th = math.pi * (j + .7) / (rows + .4); m = max(5, round(11 * math.sin(th)))
            for i in range(m):
                a = (i + .5 * (j % 2)) / m * TAU; n_ = V3(math.cos(th), math.sin(th) * math.sin(a), math.sin(th) * math.cos(a)); t_ = unit(np.cross(V3(1, 0, 0), n_)); s_ = np.cross(n_, t_); w = R * .40; X = [c + n_ * R * .80 - t_ * w * .55 - s_ * w * .62, c + n_ * R * .80 - t_ * w * .55 + s_ * w * .62, c + n_ * R * 1.01 + t_ * w * .30 + s_ * w * .60, c + n_ * R * 1.07 + t_ * w * .85, c + n_ * R * 1.01 + t_ * w * .30 - s_ * w * .60]; F = np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]); X = np.array(X); F = F if np.cross(X[1] - X[0], X[2] - X[0]) @ n_ > 0 else F[:, ::-1]; e = X - n_ * R * .055; T.add((np.vstack([X, e]), np.vstack([F, F[:, ::-1] + 5, [(i0, i0 + 5, (i0 + 1) % 5) for i0 in range(5)], [((i0 + 1) % 5, i0 + 5, (i0 + 1) % 5 + 5) for i0 in range(5)]]), None), ['throat_jade', 'throat_scale', 'throat_jade', 'throat_deep'][int(g.integers(0, 4))], bone=bn)
        for s in (-1, 1): p = c + V3(s * R * .30, R * .30, R * .98); T.add(lump(R * .10, g, p, 0, 1), 'throat_gold', bone=bn); T.spot(p + (0, 0, R * .10), R * .035, (.01, .02, .015), 1, .1); [T.add(tube([c + V3(s * R * .7, -R * .45, R * (.6 * z)), c + V3(s * R * 1.05, -R * .85, R * (.75 * z)), c + V3(s * R * 1.0, -R * .98, R * (.95 * z))], V3(.13, .10, .03) * R, 5), 'throat_ivory', bone=bn) for z in (-1, 1)]
        T.spot(c + V3(0, -R * .1, R), R * .2, GORE_, .9, .3)
    return QT.beast('v_throat_mason', 'roller', like='ball', size=.92, hide='stone', tone=(.5, .9, .7), blood=.2, tris=2600, extra=f)
@make
def v_throat_sister():
    """Rimefork's Elder Sister: two heads. One is alive. The other has been dead for nine hundred years, and embalmed, and crowned, and she carries it, and talks to it."""
    def f(T, at, q):
        g = T.g; k = float(np.linalg.norm(at['head'] - at['neck'])) or 1.; N, C, S = at['neck'], at['chest'], at['spine']; Z = V3(0, 0, 1); P = [S + V3(0, .30, -.1) * k, S + (C - S) * .6 + V3(0, .42, 0) * k, C + V3(0, .48, 0) * k, C + (N - C) * .5 + V3(0, .46, 0) * k, N + V3(0, .40, 0) * k, N + (at['head'] - N) * .45 + V3(0, .30, 0) * k]; W = V3(.5, 1.35, 1.95, 1.90, 1.25, .5) * k; m = 11; U = np.linspace(-1, 1, m); V, B = [], []
        for p, w in zip(P, W): V += [p + V3(u * w, -abs(u) ** 1.6 * w * .34, 0) for u in U]; B += [p + V3(u * w, -abs(u) ** 1.6 * w * .34 - .07 * k, 0) for u in U]
        V, B = np.array(V), np.array(B); F = grid(None, m - 1, 5); a, b, d = V[F[0]]; F = F if np.cross(b - a, d - a)[1] > 0 else F[:, ::-1]; own = lambda j: ['spine', 'chest', 'chest', 'neck', 'neck'][j]; nf = 2 * (m - 1)
        for j in range(5): T.add((V, F[j * nf:(j + 1) * nf], None), 'throat_scale', bone=own(j)); T.add((B, F[j * nf:(j + 1) * nf][:, ::-1], None), 'throat_rose', bone=own(j))
        M = V.reshape(6, m, 3); [T.spot(M[2, i] + (0, .02, 0), .36 * k, (.55, .40, .10), .95, .35) for i in (2, 8)]; [T.spot(M[2, i] + (0, .04, 0), .17 * k, (.02, .05, .04), 1, .3) for i in (2, 8)]
        # five throats along her: they glow before they speak
        for i, bn in enumerate(('tail4', 'tail3', 'tail2', 'tail1', 'hips')):
            p = at.get(bn); 
            if p is None: continue
            a_, n_ = q.ask(p + V3((-1) ** i * .25, .6, 0) * k); R = towards(Z, unit(V3(*n_))); [T.add((np.array([(math.sin(x) * r * k, math.cos(x) * r * k, z * k) for x in np.arange(11) / 10 * TAU]) @ R.T, None, None) if False else tube([a_ + R @ V3(math.sin(x) * r * k, math.cos(x) * r * k, z * k) for x in np.arange(11) / 10 * TAU], .06 * k, 5, cap=False), s_, bone=bn) for r, z, s_ in ((.26, .02, 'throat_scale'), (.19, .05, 'throat_rose'), (.11, .03, 'throat_red'))]; T.spot(a_, .13 * k, (.62, 1.0, .62), 1, .2)
        # the dead one: linen, gold, a crown, and eyes that are shut
        if 'head2' in at:
            h, e = at['head2'], at.get('jaw2', at['head2']); Y = V3(0, 1, 0); d = unit(e - h + V3(0, .1, 0)); X_ = unit(np.cross(Y, d)); [T.add(tube([h + d * z * k + (X_ * math.sin(x) + np.cross(d, X_) * math.cos(x)) * r * k for x in np.arange(13) / 12 * TAU], .035 * k, 5, cap=False), 'throat_linen', bone='head2') for z, r in ((-.45, .36), (-.30, .38), (-.15, .40), (.02, .41), (.20, .40), (.38, .36))]; c_ = h + V3(0, .34, 0) * k - d * .12 * k; T.add(tube([c_ + V3(math.sin(x) * .30, .02, math.cos(x) * .30) * k for x in np.arange(15) / 14 * TAU], .045 * k, 6, cap=False), 'throat_gold', bone='head2'); [T.add(tube([c_ + V3(math.sin(x) * .30, .02, math.cos(x) * .30) * k, c_ + V3(math.sin(x) * .36, .36 + .10 * (i % 2), math.cos(x) * .36) * k], [.05 * k, .008 * k], 4), 'throat_gold', bone='head2') for i, x in enumerate(np.arange(9) / 9 * TAU)]; [T.spot(h + d * .30 * k + X_ * s * .34 * k + V3(0, .08, 0) * k, .06 * k, (.42, .62, .80), 1, .1, h + d * .42 * k + X_ * s * .32 * k + V3(0, .07, 0) * k) for s in (-1, 1)]
        for bn in ('tail1', 'tail2', 'tail3', 'tail5', 'tail6'): p = at.get(bn); p is not None and [T.spot(p + V3(s * .3, .5, z) * k, .16 * k, (.55, .42, .14), .85, .4) for s in (-1, 1) for z in (-.3, .3)]
    return QT.beast('v_throat_sister', 'worm', like='snake', size=2.7, hide='scales', tone=(.62, 1.15, .82), head='two', eyes='ember', tail='none', guardian=True, blood=.25, thick=1.75, rear=1., extra=f)
