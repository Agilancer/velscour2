"""The Black Wood: everything of it. Trunks nobody can see the top of, black as tar, and leaves the colour of a fox. The first mile teaches you to listen."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(wood_bark=(TEX + 'pine_bark_c.webp', 1.3, (.50, .50, .58), .90, 0), wood_root=(TEX + 'bark_3_c.webp', .8, (.52, .50, .54), .90, 0), wood_leaf=((.185, .062, .028), 1, one, .82, 0), wood_leaf2=((.110, .044, .026), 1, one, .86, 0), wood_fern=((.082, .034, .020), 1, one, .90, 0), wood_moss=(TEX + 'moss_1_c.webp', .8, (.62, .72, .52), .96, 0),
    wood_heart=((.30, .155, .070), 1, one, .80, 0), wood_ear=((.44, .27, .20), 1, one, .62, 0), wood_resin=((.62, .30, .05), 1, one, .18, 0), wood_soil=(TEX + 'dirt_2_c.webp', 1.0, (.42, .40, .42), .95, 0), wood_glow=((.50, 1., .55), 1, one, .6, 0), wood_tallow=((1., .58, .20), 1, one, .6, 0), wood_pole=(P2 + 'adzed_beam_c.webp', .9, (.56, .54, .54), .90, 0)) if 'TEX' in globals() else {}
BARK = ('stork', (.215, .190, .175)); BLACK, GORE_, SOIL = (.006, .006, .008), (.15, .016, .012), (.060, .050, .044)

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('wood_a', 'leaves', '#15161a #743218 #522617 #33231c', big=10, shape='oak', rot=.70, twigs=.7, many=1.25, bare=.24, across=3.6)
ground('wood_b', 'roots', '#141516 #241f1e #342b26 #2a2c20', many=7, thick=13, fine=.4, mossy=.2, leaves=.55, across=3.8)
ground('wood_c', 'planks', '#0e0f12 #3a332e #4e4236 #1c1a1a', wide=27, long=240, gap=2.6, warp=.9, old=.9, over='leaves', much=.22, overc='#7a361c', across=3.2)

# ------------------------------------------------------------------------------------------------ trunks, roots, leaves
def trunk(T, c=(0, 0, 0), R=1., H=7.5, seed=1, tris=1500, lean=(0, 0), top=.70, flare=1.1, roots=7, holes=(), knots=3, bend=.25, stuff='wood_bark', nu=170, nv=170, dark=5.4):
    """A trunk out of the ground: buttresses, bark in long furrows, and at the top it goes out into the dark."""
    g = np.random.default_rng(seed); A = np.arange(nu) / nu * TAU; t = np.linspace(0, 1, nv + 1) ** 1.35; a, y = np.meshgrid(A, t * H); r = R * (top + (1 - top) * np.exp(-y / (H * .45))); w = np.zeros_like(a)
    for i in range(roots): b = i / roots * TAU + g.uniform(-.25, .25); w += np.clip(np.cos(a - b), 0, 1) ** g.uniform(9, 20) * g.uniform(.6, 1.2)
    r = r + R * flare * w * np.exp(-y / (R * .55)) * .75 + R * .20 * np.exp(-y / (R * .8)) + R * .07 * np.cos(a * roots + 1) * np.exp(-y / (R * 3.))
    for _ in range(knots): b, h, k = g.uniform(0, TAU), g.uniform(.25, .7) * min(H, 6), g.uniform(.14, .26); d = ((np.angle(np.exp(1j * (a - b))) * R / k) ** 2 + ((y - h) / k) ** 2); r += R * .13 * np.exp(-d) - R * .12 * np.exp(-d * 6)
    for b, h, wd, hi, dp in holes: d = (np.angle(np.exp(1j * (a - b))) * R / wd) ** 2 + ((y - h) / hi) ** 2; r += -dp * np.exp(-d ** 2) + .16 * np.exp(-(np.sqrt(d) - 1.25) ** 2 * 9)
    Q = np.column_stack([(np.sin(a) * R * 2.6).ravel(), (y * .22).ravel(), (np.cos(a) * R * 2.6).ravel()]); bark = -np.abs(nz(Q, 2.1, seed % 200, 2)) * .13 + nz(Q * [1, 3, 1], .9, seed % 99, 2) * .06 - np.abs(nz(Q * [1, 1.6, 1], 6.5, seed % 77, 2)) * .035; r = r + bark.reshape(r.shape) * min(1.3, R ** .5)
    q = (y / H); cx = c[0] + lean[0] * y + bend * R * np.sin(q * 3.6 + seed) * q; cz = c[2] + lean[1] * y + bend * R * np.sin(q * 2.9 + seed * 2) * q; V = np.column_stack([(cx + np.sin(a) * r).ravel(), (c[1] + y - .06).ravel(), (cz + np.cos(a) * r).ravel()]); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]); m = len(V); V = np.vstack([V, V[-nu:].mean(0) - UP * .3]); F = np.vstack([F, [(nv * nu + k, nv * nu + (k + 1) % nu, m) for k in range(nu)]]); N = normals(V, F); v, f = thin(V, F, tris); T.add((v, f, None), stuff, fine=(V, N))
    for e in np.arange(dark, H + .5, .8): T.spot(V3(c[0] + lean[0] * e, c[1] + e, c[2] + lean[1] * e), R * 2.2, BLACK, min(.9, .15 + .22 * (e - dark)), .95)
    T.spot(V3(c[0], c[1] - .1, c[2]), R * 1.5, SOIL, .35, .95); return V, F
def bark_at(V, a, y, sink=0., nu=170):
    """Where a trunk's bark really is, that way round and that high (V: what trunk() gave back), and which way it looks."""
    V = V[: len(V) // nu * nu].reshape(-1, nu, 3); k = int(np.abs(V[:, :, 1].mean(1) - y).argmin()); c = V[k].mean(0); d = V[k] - c; i = int(np.abs(np.angle(np.exp(1j * (np.arctan2(d[:, 0], d[:, 2]) - a)))).argmin()); n = unit(V3(d[i, 0], 0, d[i, 2])); return V[k, i] - n * sink, n
def surf(R, seed): return np.random.default_rng(seed)
def root(T, a, d, l, r, bend=.6, stuff='wood_bark', n=6, up=.0):
    """A root that lies on the ground, half in it, and goes down at its end. up: how far it arches over something."""
    g = T.g; d = unit(d); s = np.cross(UP, d); a = np.asarray(a, float); w = g.uniform(-1, 1) * bend; P = [a - d * r]
    for i in range(1, 7): t = i / 6; P.append(a * [1, 0, 1] + d * l * t + s * w * l * math.sin(t * 2.6) * .5 + UP * (max(0, a[1] - r * .4) * (1 - t) ** 3 + up * math.sin(t * math.pi) + r * .25 - r * 1.4 * t ** 3))
    T.add(tube(P, np.array([1.3, 1.15, 1., .85, .68, .48, .18]) * r, n, shape=lambda x, i: 1 + .16 * math.sin(x * 2 + i) + .10 * math.sin(x * 3)), stuff); return P
def leaf(p, d, n, l, g):
    """One leaf: folded along its middle and curled at its end. Four triangles."""
    d = unit(d - n * (np.dot(d, n))); s = np.cross(n, d) * l * g.uniform(.26, .38); m = p + d * l * .5 - n * l * g.uniform(-.05, .14); return np.array([p, m + s, m - s, p + d * l + n * l * g.uniform(-.1, .3), m + n * l * .02]), [(0, 1, 4), (0, 4, 2), (4, 1, 3), (2, 4, 3)]
def leaves(T, P, l=.13, stuff='wood_leaf', bone=None):
    """Leaves at places (point, the way that place looks)."""
    g = T.g; V, F = [], []
    for p, n in P: n = unit(np.asarray(n, float) + g.normal(0, .35, 3)); v, f = leaf(np.asarray(p, float) + n * .012, g.normal(0, 1, 3) + V3(.01, 0, 0), n, l * g.uniform(.7, 1.35), g); F += (np.array(f) + sum(map(len, V))).tolist(); V.append(v)
    return T.add(backed(np.concatenate(V), np.array(F)), stuff, bone=bone)
def strewn(T, n, r0, r1, l=.14, stuff='wood_leaf', y=.012, c=(0, 0)): g = T.g; return leaves(T, [(V3(c[0] + math.sin(a) * d, y, c[1] + math.cos(a) * d), UP) for a, d in zip(g.uniform(0, TAU, n), np.sqrt(g.uniform(r0 ** 2, r1 ** 2, n)))], l, stuff)
def shelf(T, p, n, w, stuff='wood_ear', k=1.):
    """A fungus that has grown like an ear: a dish on its edge, with a rim and a way in."""
    n = unit(n); s = unit(np.cross(UP, n)); V = []; nu, nv = 9, 4
    for j in range(nv + 1):
        q = j / nv
        for i in range(nu + 1): a = -2.0 + 4.0 * i / nu; R_ = w * (.12 + .88 * q) * (1 + .18 * math.sin(a * 1.5 + 1)); V.append(np.asarray(p, float) + s * math.sin(a) * R_ * .62 + UP * (math.cos(a) * R_ * .92 + w * .1) + n * w * (.10 + .46 * q ** 1.6 - .22 * (q > .95)))
    T.add((np.array(V), grid(None, nu, nv), None), stuff); T.spot(np.asarray(p, float) + n * w * .1 + UP * w * .15, w * .33, (.050, .022, .020), .9, .6)
def branch(T, a, b, r, n=3, stuff='wood_bark', bone=None, twig=.5):
    """A dead branch with what is left of its twigs."""
    g = T.g; a, b = np.asarray(a, float), np.asarray(b, float); l = np.linalg.norm(b - a); m = (a + b) / 2 + g.normal(0, .09, 3) * l; P = spline([a, a * .6 + m * .4 + g.normal(0, .03, 3) * l, m, b], 2); T.add(tube(P, np.linspace(r, r * .12, len(P)), 5, shape=lambda x, i: 1 + .12 * math.sin(x * 2 + i * 1.7)), stuff, bone=bone)
    for i in range(n): p = P[2 + int(i * (len(P) - 3) / max(1, n))]; d = unit(unit(b - a) + g.normal(0, .7, 3)); q = p + d * l * twig * g.uniform(.3, .6); T.add(tube([p, (p + q) / 2 + g.normal(0, .04, 3) * l, q], [r * .42, r * .28, r * .04], 4), stuff, bone=bone)
def moss(T, p, r, seed=1): V, F, _ = lump((r, r * .38, r * .8), T.g, p, .25, 2, 1.8); T.add((V, F, None), 'wood_moss')
def rack(T, a, s, k, bone=None, tines=5, stuff='bone', lean=(0, 0), spread=1.):
    """One side of a stag's crown, from its root a: s which side, k how big (1: seventy centimetres)."""
    g = T.g; P = spline([a, a + V3(s * .10 * spread, .14, -.04) * k, a + V3(s * .27 * spread, .28, -.05) * k, a + V3(s * .36 * spread, .50, .03) * k, a + V3(s * .28 * spread, .72, .12) * k], 3); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), [0, .5, 1], [.030, .021, .004]) * k, 6, shape=lambda x, i: 1 + .10 * math.sin(x * 3 + i)), stuff, bone=bone)
    for i in range(tines): q = P[2 + int(i * (len(P) - 3) / tines)]; l = g.uniform(.17, .28) * k; d = unit(V3(s * g.uniform(-.7, .25), g.uniform(.6, 1.), g.uniform(-.2, 1.))); T.add(tube([q, q + d * l * .55, q + d * l + UP * .05 * k], V3(.015, .011, .001) * k, 5), stuff, bone=bone)
def stagskull(T, c, k=1., yaw=0, pitch=12, lit=False, horns=True, stuff='bone'):
    """What is left of a stag's head, looking ahead."""
    n0 = len(T.P); V, F, _ = many([lump((.085, .080, .11), T.g, (0, .02, -.02), .06), lump((.052, .046, .10), T.g, (0, -.015, .10), .05), lump((.034, .030, .085), T.g, (0, -.035, .21), .05)]); m, _ = meld([(V, F)], .012, 3, 520); T.add(m, stuff)
    [T.add(lump((.020, .024, .022), T.g, (s * .070, .020, .045), .05, 1), 'wood_tallow' if lit else 'pit') for s in (-1, 1)]; T.add(lump((.014, .012, .03), T.g, (0, -.028, .282), .05, 1), 'pit')
    if horns: [rack(T, V3(s * .045, .075, -.05), s, 1., tines=4, stuff=stuff) for s in (-1, 1)]
    R = turn((pitch, yaw, 0))
    for p in T.P[n0:]: p['V'] = p['V'] @ R.T * k + np.asarray(c, float); p['fine'] = None
    return T

@make
def v_wood_tree_a():
    """Two metres and more through, straight up into nothing. Somebody has cut a tally into it."""
    T = Thing('v_wood_tree_a', 3, out=512, S=1024, web=80, blood=.05, light=1.05, relief=1.); g = T.g; W, _ = trunk(T, R=1.02, H=8.6, seed=5, tris=1500, roots=7, flare=1.25, knots=4)
    for i in range(6): a = i / 6 * TAU + g.uniform(-.3, .3); d = V3(math.sin(a), 0, math.cos(a)); root(T, d * 1.30 + UP * .16, d, g.uniform(1.3, 2.2), g.uniform(.17, .27))
    for a, y, w in ((.5, 1.45, .40), (.68, 2.05, .28), (-.5, 2.7, .42), (-.36, 2.2, .26)): p, n = bark_at(W, a, y, w * .10 + .05); shelf(T, p, n, w)
    [moss(T, V3(math.sin(a) * 1.25, .16, math.cos(a) * 1.25), .34) for a in (2.1, 3.6, -.9)]; branch(T, V3(.75, 4.1, .2), V3(2.0, 4.9, .5), .10); strewn(T, 26, 1.3, 2.4, .17); return T
@make
def v_wood_tree_b():
    """Two that grew into each other and could not get apart. In the fork something has been sitting for a long time."""
    T = Thing('v_wood_tree_b', 7, out=512, S=1024, web=80, blood=.05, light=1.05, relief=1.); g = T.g; trunk(T, (-.52, 0, 0), R=.78, H=8.4, seed=11, tris=900, lean=(-.075, .0), roots=5, flare=1.2, knots=3); trunk(T, (.58, 0, .10), R=.66, H=8.0, seed=23, tris=800, lean=(.095, -.03), roots=5, flare=1.2, knots=3)
    for i in range(6): a = i / 6 * TAU + g.uniform(-.3, .3); d = V3(math.sin(a), 0, math.cos(a)); root(T, d * V3(1.35, 0, 1.0) + UP * .14, d, g.uniform(1.2, 2.0), g.uniform(.15, .23))
    P = [V3(-.28, 2.2, .44), V3(.05, 2.5, .60), V3(.40, 2.3, .52), V3(.10, 1.7, .62), V3(-.25, 1.5, .58), V3(.12, 1.2, .62)]; T.add(tube(spline(P, 4), .055, 6), 'wood_root'); [moss(T, p, .32) for p in ((-1.1, .18, .5), (.2, .22, .95), (1.2, .15, .1))]; stagskull(T, (.02, 2.05, .70), 1.15, 4, 18, horns=False); strewn(T, 24, 1.3, 2.3, .17, 'wood_leaf2'); return T
@make
def v_wood_tree_c():
    """Hollow, and leaning over the way. The hole is as high as a man, and warm."""
    T = Thing('v_wood_tree_c', 13, out=512, S=1024, web=80, blood=.10, light=1.05, relief=1.); g = T.g; W, _ = trunk(T, R=1.16, H=8.2, seed=31, tris=1600, lean=(.03, .05), roots=8, flare=1.3, knots=3, holes=((0.05, 1.25, .40, .95, .62),)); T.spot((.05, 1.2, .75), .42, BLACK, 1, .95, (.05, 1.7, .75)); T.spot((.05, .35, 1.0), .30, BLACK, .8, .95)
    for i in range(7): a = i / 7 * TAU + .45 + g.uniform(-.2, .2); d = V3(math.sin(a), 0, math.cos(a)); root(T, d * 1.45 + UP * .16, d, g.uniform(1.2, 2.1), g.uniform(.17, .26))
    for a, y, w in ((.75, 2.6, .34), (.95, 2.1, .44), (1.15, 1.55, .28), (-.8, 3.0, .38)): p, n = bark_at(W, a, y, w * .10 + .05); shelf(T, p, n, w)
    branch(T, V3(-.8, 3.6, .3), V3(-2.0, 3.9, .9), .12); strewn(T, 26, 1.4, 2.5, .17); [moss(T, p, .36) for p in ((1.3, .15, .8), (-1.3, .18, .6))]; return T

# ------------------------------------------------------------------------------------------------ the great tree: a road goes in at its back, and comes out of its mouth
@make
def v_wood_great():
    T = Thing('v_wood_great', 77, out=768, S=1536, web=70, blood=.12, light=1.08, relief=1.1); g = T.g; C = Clay(.055); W, D = 2.35, 1.9
    C.path([V3(0, -.3, 0), V3(.05, 2.5, 0), V3(-.05, 5.4, -.1), V3(.1, 7.6, -.15)], V3(2.35, 2.15, 1.95, 1.80), .3, n=2)
    for i in range(11):
        a = i / 11 * TAU + g.uniform(-.12, .12)
        if abs(math.sin(a)) < .42: continue                                                          # not in the road
        d = V3(math.sin(a), 0, math.cos(a)); s = np.cross(UP, d) * g.uniform(-.5, .5); C.path([d * 1.7 + UP * g.uniform(1.6, 2.6), d * 2.45 + UP * .75 + s * .3, d * 3.2 + UP * .22 + s * .8, d * 3.9 - UP * .1 + s * 1.3], V3(.55, .46, .30, .12), .35, n=2)
    # the way through, and the mouth it comes out of: wider than it is at the back, with lips
    C.cap(V3(0, 1.0, -4), V3(0, 1.0, 4), 1.28, 1.34, .12, -1); C.cap(V3(0, 1.75, -4), V3(0, 1.95, 4), 1.05, 1.22, .12, -1); C.path([V3(-1.62, 1.1, 1.75), V3(-1.35, 2.75, 2.05), V3(0, 3.38, 2.25), V3(1.35, 2.75, 2.05), V3(1.62, 1.1, 1.75)], V3(.20, .30, .26, .30, .20), .22, n=3); C.cap(V3(0, 1.3, .8), V3(0, 1.5, 3.6), 1.24, 1.42, .10, -1)
    # the face: brow, sockets, a broken nose, cheeks that have slid
    C.path([V3(-1.55, 5.15, 1.25), V3(-.80, 5.42, 1.98), V3(0, 5.05, 2.12), V3(.85, 5.50, 1.92), V3(1.55, 5.10, 1.2)], V3(.22, .34, .30, .34, .20), .22, n=3); [C.egg(V3(s * .82, 4.72 + .06 * s, 2.02), V3(.44, .30, .52), None, .08, -1) for s in (-1, 1)]; C.path([V3(.02, 5.0, 2.02), V3(.05, 4.35, 2.34), V3(-.06, 3.85, 2.52)], V3(.20, .24, .34), .16, n=2); [C.egg(V3(s * .17 - .05, 3.68, 2.62), V3(.12, .10, .2), None, .04, -1) for s in (-1, 1)]; [C.egg(V3(s * 1.28, 4.0, 1.60), V3(.48, .60, .40), None, .3) for s in (-1, 1)]
    rough = lambda V, N: -np.abs(nz(V * [1, .20, 1], 2.0, 9, 2)) * .20 - np.abs(nz(V * [1, .30, 1], 6., 21, 2)) * .07 + nz(V, .8, 4, 2) * .12
    V, F, N = C.skin(rough); F = F[(V[F][:, :, 1] > -.12).any(1)]; k_ = np.unique(F); m_ = np.zeros(len(V), int); m_[k_] = np.arange(len(k_)); V, N, F = V[k_], N[k_], m_[F]; v, f = fewer(V, F, 4600, np.clip((V[:, 2] - 1.2) * .8, 0, 1) * (V[:, 1] < 6) * .8); T.add((v, f, None), 'wood_bark', fine=(V, N)); q = on(V, F)
    for s in (-1, 1): T.spot((s * .82, 4.7, 1.9), .42, BLACK, 1, .95); T.add(lump(.075, g, (s * .80, 4.66 + .06 * s, 1.72), .1, 1), 'wood_tallow')
    T.spot((0, 1.2, -2), 1.35, (.012, .011, .012), .85, .95, (0, 1.6, 1.2)); [T.spot((x, 3.0, 2.2), .22, SOIL, .7, .9) for x in (-.8, 0, .8)]
    for x in np.linspace(-1.08, 1.08, 9):                                                           # teeth: splinters that hang from its upper lip
        a = q(V3(x, 3.02 - .62 * x * x, 2.2))[0]; l = g.uniform(.28, .62); T.add(tube([a + UP * .12, a - UP * l * .5 + V3(0, 0, .06), a - UP * l + V3(g.normal(0, .05), 0, .02)], [.10, .065, .004], 5), 'wood_heart')
    for e in np.arange(7.4, 10, .5): T.spot((0, e, 0), 2.6, BLACK, min(1, .35 + .4 * (e - 7.4)), .95)
    for i in range(9):
        a = i / 9 * TAU + .35
        if abs(math.sin(a)) > .5: d = V3(math.sin(a), 0, math.cos(a)); root(T, d * 2.9 + UP * .26, d, g.uniform(1.8, 2.8), g.uniform(.26, .40))
    for a, y, w in ((1.2, 2.4, .60), (1.35, 3.2, .46), (1.1, 3.8, .36), (-1.3, 2.9, .62), (-1.15, 3.7, .42), (2.0, 2.2, .55), (2.9, 4.3, .60), (3.3, 5.0, .46), (-2.7, 3.6, .5)): p, n = q(V3(math.sin(a) * 2.6, y, math.cos(a) * 2.4)); shelf(T, p - n * .05, n, w)
    [moss(T, p, .6) for p in ((2.7, .25, .9), (-2.7, .25, .6), (-2.5, .3, -1.2), (2.5, .3, -1.3))]; branch(T, V3(1.6, 5.9, .6), V3(3.9, 7.0, 1.3), .24, 5); branch(T, V3(-1.6, 5.6, .5), V3(-3.7, 6.4, 1.6), .22, 5); strewn(T, 40, 2.6, 4.4, .20); return T

# ------------------------------------------------------------------------------------------------ three things that stand in the rooms
@make
def v_wood_log():
    """A trunk that fell and went on listening: ears on its whole back. Whoever crept in to hear what it hears has not come out."""
    T = Thing('v_wood_log', 21, out=512, S=1024, web=80, blood=.25, light=1.08, relief=1.); g = T.g; n0 = len(T.P); V, F = trunk(T, R=.80, H=4.6, seed=41, tris=900, roots=5, flare=.5, top=.88, knots=3, dark=9, nu=140, nv=130); T.spots.clear(); M = turn((0, 0, 84)); off = V3(2.2, .72, 0)
    for p in T.P[n0:]: p['V'] = p['V'] @ M.T + off; p['fine'] = (p['fine'][0] @ M.T + off, p['fine'][1] @ M.T)
    V = V @ M.T + off; q = on(V, F); e = V3(-2.42, .98, 0)
    T.add(tube([e + V3(.0, 0, 0), e + V3(.5, -.05, 0)], [.66, .30], 14, cap=False), 'pit'); T.add(tube([e + V3(-.06, 0, 0), e + V3(.10, -.01, 0)], [.72, .60], 16, cap=False, shape=lambda a, i: 1 + .12 * math.sin(a * 5) + .06 * math.sin(a * 11)), 'wood_heart'); T.add((np.vstack([e + V3(.42, 0, 0), [e + V3(.40, math.cos(a) * .5, math.sin(a) * .5) for a in np.arange(10) / 10 * TAU]]), np.array([(0, i + 1, (i + 1) % 10 + 1) for i in range(10)]), None), 'pit')
    for i in range(13): x = -1.9 + i * .31 + g.uniform(-.08, .08); a = g.uniform(-.9, .9); p, n = q(V3(x, .72 + math.cos(a) * 1.2, math.sin(a) * 1.2 + .1)); shelf(T, p - n * .03, unit(n + V3(0, 0, .5)), g.uniform(.14, .30))
    # an arm that reaches out of the hole
    A = [e + V3(.3, -.30, .12), e + V3(-.12, -.46, .20), e + V3(-.42, -.80, .26), e + V3(-.66, -.90, .30)]; T.add(tube(spline(A, 3), [.060, .056, .050, .046, .044, .042, .038, .034, .034, .032], 7), 'pallor'); [T.add(tube([A[3], A[3] + V3(-.07, .01, z), A[3] + V3(-.15, -.05, z * 1.8)], [.016, .013, .005], 4), 'pallor') for z in (-.045, -.016, .014, .042)]; T.spot(A[2], .10, GORE_, .8, .4, A[3]); T.spot(e + V3(.1, -.5, .1), .26, GORE_, .9, .35, e + V3(-.1, -.95, .2))
    [moss(T, p, r) for p, r in (((.4, 1.36, -.1), .42), ((1.5, 1.42, .1), .36), ((-.9, 1.40, -.2), .30))]; branch(T, V3(1.2, 1.3, .2), V3(1.7, 2.5, .7), .08); branch(T, V3(2.2, 1.1, .3), V3(3.1, 1.7, 1.1), .09); [root(T, V3(2.3, .5, z), (1, 0, z), .9, .10, up=.25) for z in (-.6, .1, .6)]; strewn(T, 30, .8, 2.5, .15); return T
@make
def v_wood_offering():
    """A stump, and every antler this wood has let go of driven into it. In the middle sits what they are for."""
    T = Thing('v_wood_offering', 27, out=384, S=1024, web=80, blood=.35, light=1.08, relief=1.); g = T.g; trunk(T, R=.92, H=1.15, seed=53, tris=700, roots=8, flare=.9, top=.92, knots=1, dark=9, nv=90); T.add(tube([V3(0, .90, 0), V3(0, 1.10, 0)], [.80, .74], 16, shape=lambda a, i: 1 + .05 * math.sin(a * 6)), 'wood_heart'); [T.spot((math.sin(a) * .5, 1.12, math.cos(a) * .5), .16, GORE_, .85, .4, (math.sin(a) * .95, .4, math.cos(a) * .95)) for a in (.2, 1.4, -1.1, 2.8)]
    for i in range(9): a = i / 9 * TAU + .35; d = V3(math.sin(a), 0, math.cos(a)); n0 = len(T.P); rack(T, V3(0, 0, 0), 1 if i % 2 else -1, g.uniform(1.0, 1.7) * (1.25 if math.cos(a) < 0 else .75), tines=2, stuff='bone' if i % 3 else 'oldbone'); R = turn((0, math.degrees(a) + 90, 0)) @ turn((0, 0, -14)); [p.update(V=p['V'] @ R.T + d * .55 + UP * 1.02) for p in T.P[n0:]]
    stagskull(T, (0, 1.40, .12), 1.6, 0, 16, lit=True)
    for i in range(9): a = i / 9 * TAU + .1; r = .62 if i % 2 else .74; h = g.uniform(.06, .17); p = V3(math.sin(a) * r, 1.09, math.cos(a) * r); T.add(tube([p, p + UP * h], [.030, .026], 6), 'bone'); T.add(lump((.012, .030, .012), g, p + UP * (h + .025), .0, 1), 'wood_tallow')
    [stagskull(T, p, 1., y, 30, horns=False) for p, y in (((-.95, .16, .85), -30), ((1.10, .14, .60), 50))]; strewn(T, 30, 1.0, 2.0, .15); [moss(T, p, .28) for p in ((-1.1, .12, -.2), (.9, .12, -.8))]; return T
@make
def v_wood_seat():
    """The high seat: a ladder, four poles and a board. The huntsman is still in it. He heard something, and kept still."""
    T = Thing('v_wood_seat', 33, out=512, S=1024, web=80, blood=.30, light=1.10, relief=1.); g = T.g; H = 2.7; C = [(-.62, -.55), (.62, -.55), (.66, .55), (-.66, .55)]
    for x, z in C: T.pole(V3(x * 1.45, -.05, z * 1.45), V3(x, H + (1.15 if z < 0 else .5), z), .070, .052, 'wood_pole', n=6)
    for (a, b), y in (((0, 1), .9), ((1, 2), 1.5), ((2, 3), H - .1), ((3, 0), 1.3), ((0, 1), H - .1), ((1, 2), H - .1), ((3, 0), H - .1), ((1, 2), H + .5), ((3, 0), H + .5)): k = 1.45 - .45 * y / H; T.pole(V3(C[a][0] * k, y, C[a][1] * k) * [1.08, 1, 1.08], V3(C[b][0] * k, y + g.uniform(-.06, .2 if y < 2 else .02), C[b][1] * k) * [1.08, 1, 1.08], .038, .034, 'wood_pole', n=5)
    for i in range(6): z = -.52 + i * .21; T.add(board((-.74, H, z), (.74, H + g.uniform(-.02, .02), z), .19, .035, g, (0, 1, 0), .06), 'wood_pole')
    for s in (-1, 1): T.pole(V3(s * .24, 0, 1.75), V3(s * .22, H + .35, .60), .040, .034, 'wood_pole', n=5)
    [T.pole(V3(-.30, y, 1.75 - 1.15 * y / (H + .35)), V3(.30, y + g.uniform(-.05, .05), 1.75 - 1.15 * y / (H + .35)), .024, .022, 'wood_pole', n=4) for y in np.arange(.4, H, .42)]; T.add(board((-.55, H + .48, -.30), (.55, H + .48, -.30), .36, .04, g, (0, 1, 0), .03), 'wood_pole')
    # he: a coat with what is left in it
    o = V3(.02, H + .50, -.26); K = Clay(.022); K.path([o + V3(0, .06, 0), o + V3(.02, .34, .02), o + V3(.06, .58, .10)], V3(.17, .17, .15), .06); [K.path([o + V3(s * .09, .06, .03), o + V3(s * .13, .06, .40), o + V3(s * .13, -.36, .46)], V3(.085, .072, .055), .04) for s in (-1, 1)]; [K.path([o + V3(s * .17 + .05, .54, .10), o + V3(s * .24 + .04, .28, .20), o + V3(s * .08, .18, .38)], V3(.070, .058, .045), .04) for s in (-1, 1)]; V, F, N = K.skin(lambda V, N: .012 * nz(V * [1, .4, 1], 9, 3)); v, f = fewer(V, F, 560); T.add((v, f, None), 'weeds', fine=(V, N)); h = o + V3(.10, .76, .20); T.add(lump((.085, .105, .095), g, h, .06), 'pallor'); T.add(lathe([(.21, .02), (.20, .045), (.105, .05), (.10, .15), (.05, .19), (.001, .19)], 11), 'wood_leaf2', h + V3(0, .02, 0), (14, 0, -8)); T.spot(h + V3(0, -.02, .09), .06, (.03, .02, .02), .9, .8); T.spot(o + V3(.05, .45, .2), .13, GORE_, .9, .4, o + V3(.02, 0, .3)); T.spot(V3(0, H, .2), .22, GORE_, .9, .4, V3(.05, H - .3, .62))
    T.add(tube([o + V3(-.38, .20, .46), o + V3(-.05, .25, .44), o + V3(.52, .32, .40)], [.026, .020, .014], 5), 'iron'); [T.add(tube(spline([h + V3(s * .02, .08, .02), h + V3(s * .20, .42, .0), h + V3(s * .10, .80, .1)], 2), [.02, .017, .015, .010, .002], 5), 'wood_root') for s in (-1, 1)]
    [T.add(lump(.06, g, (x, .06, z), .3, 1), 'bone') for x, z in ((.9, 1.2), (-.7, 1.5))]; strewn(T, 26, .7, 2., .15); T.add(lathe([(.001, 0), (.085, .02), (.10, .20), (.085, .24), (.10, .25)], 9), 'iron', (.70, H - .42, .66)); T.rope([V3(.70, H - .16, .66), V3(.70, H + .05, .62)], .010); return T

# ------------------------------------------------------------------------------------------------ along the edges, and between the trees
@make
def v_wood_low():
    """What lies along the way: a fallen trunk, half gone back into the ground, two metres of it."""
    T = Thing('v_wood_low', 45, out=384, S=1024, web=80, blood=.05, light=1.05, relief=1.); g = T.g; n0 = len(T.P); trunk(T, R=.30, H=2.3, seed=61, tris=420, roots=4, flare=.35, top=.85, knots=2, dark=9, nu=90, nv=90); T.spots.clear(); M = turn((0, 0, 88)); [p.update(V=p['V'] @ M.T + [1.15, .26, 0], fine=(p['fine'][0] @ M.T + [1.15, .26, 0], p['fine'][1] @ M.T)) for p in T.P[n0:]]
    [moss(T, V3(x, .50, .02), r) for x, r in ((-.5, .28), (.25, .34), (.8, .22))]; [root(T, V3(x, .30, .1), (x * .3, 0, s), g.uniform(.5, .9), .07, up=.18) for x, s in ((-.8, 1), (.1, 1), (.7, 1), (.4, -1), (-.4, -1))]; branch(T, V3(-.3, .5, 0), V3(-.8, 1.05, .3), .04, 2); branch(T, V3(.6, .5, 0), V3(.9, .95, -.2), .035, 2); strewn(T, 26, .2, 1.1, .13); [shelf(T, V3(x, .38, .215), (0, .1, 1), w) for x, w in ((-.15, .10), (.05, .08), (.55, .11))]; return T
@make
def v_wood_fern():
    """Dead bracken, the colour of a fox."""
    T = Thing('v_wood_fern', 51, out=256, S=512, web=60, blood=0, light=1.1); g = T.g; V, F, k = [], [], 0
    for i in range(9):
        a = i / 9 * TAU + g.uniform(-.3, .3); l = g.uniform(.42, .72); d = V3(math.sin(a), 0, math.cos(a)); s = np.cross(UP, d); P = [d * l * t * .85 + UP * l * (1.65 * t - 1.35 * t * t) for t in np.linspace(.05, 1, 7)]
        for j in range(6): w = l * .30 * math.sin(math.pi * (.16 + .8 * j / 6)); b = P[j]; e = P[j + 1]; V += [b, e, b + s * w - d * .04 - UP * .05 * w, b - s * w - d * .04 - UP * .05 * w, b + s * w * .95 + d * .06 - UP * .10, b - s * w * .95 + d * .06 - UP * .10]; F += [(k, k + 4, k + 2), (k, k + 1, k + 4), (k, k + 3, k + 5), (k, k + 5, k + 1)]; k += 6
    T.add((np.array(V), np.array(F), None), 'wood_fern'); return T
@make
def v_wood_sapling():
    """Young ones that will not get old: too little light."""
    T = Thing('v_wood_sapling', 57, out=256, S=512, web=60, blood=0, light=1.05); g = T.g
    for i in range(5): a = i / 5 * TAU + g.uniform(-.4, .4); r = g.uniform(.05, .35); p = V3(math.sin(a) * r, -.05, math.cos(a) * r); branch(T, p, p + V3(math.sin(a) * .25, g.uniform(.9, 1.7), math.cos(a) * .25), .028, 4, twig=.45)
    leaves(T, [(V3(g.normal(0, .3), g.uniform(.5, 1.4), g.normal(0, .3)), g.normal(0, 1, 3)) for _ in range(12)], .11); strewn(T, 14, .1, .6, .12); return T

# ------------------------------------------------------------------------------------------------ the stair, the lamps, what stands about
@make
def v_wood_stair():
    """Eight logs laid into the slope and pegged there, and the roots that have held them since. Four metres wide, four deep, two up; its foot looks ahead."""
    T = Thing('v_wood_stair', 91, out=384, S=1024, web=80, blood=.15, light=1.10, relief=1.); g = T.g
    P = [(2.0, -.10)] + [q for k in range(8) for q in ((2 - .5 * k - (.02 if k else 0), .25 * (k + 1) - .03), (2 - .5 * (k + 1), .25 * (k + 1) - .01))] + [(-2.0, -.10)]; n = len(P); nu = 6; X = np.linspace(-1.98, 1.98, nu + 1); V = np.array([(x, y + (g.normal(0, .014) if 0 < i < n - 1 else 0), z) for x in X for i, (z, y) in enumerate(P)]); F = [q for j in range(nu) for i in range(n - 1) for a in [j * n + i] for q in ((a, a + n, a + 1), (a + 1, a + n, a + n + 1))]
    for j, o in ((0, 1), (nu, -1)):                                                                 # the two sides, closed down to the ground
        b = len(V); V = np.vstack([V, [(X[j], -.10, z) for z, _ in P]]); F += [q[::o] for i in range(n - 1) for a, c in [(j * n + i, b + i)] for q in ((a, a + 1, c), (a + 1, c + 1, c))]
    T.add((V, np.array(F), None), 'wood_soil')
    for k in range(8):
        z, y = 2 - .5 * k - .11, .25 * (k + 1) - .13; a, b = V3(-2.02 - g.uniform(0, .14), y, z + g.normal(0, .02)), V3(2.02 + g.uniform(0, .14), y, z + g.normal(0, .02)); T.add(tube([a, a * [.33, 1, 1] + V3(0, g.uniform(-.01, .02), 0), b * [.33, 1, 1] + V3(0, g.uniform(-.01, .02), 0), b], [.135, .15, .14, .13], 9, shape=lambda t, i: 1 + .05 * math.sin(t * 3 + i) + .04 * math.sin(t * 7)), 'wood_bark')
        for p, s in ((a, -1), (b, 1)): T.add(tube([p - V3(s * .02, 0, 0), p + V3(s * .012, 0, 0)], [.128, .118], 9), 'wood_heart')
        for x in (-1.45 + g.uniform(-.2, .2), 1.4 + g.uniform(-.2, .2)): T.pole((x, y - .16, z + .15), (x + g.normal(0, .02), y + .19, z + .16), .030, .026, 'wood_pole', n=5)
        T.spot((g.uniform(-1.2, 1.2), y + .13, z - .22), .55, SOIL, .5, .95)
    for s in (-1, 1):                                                                               # the roots that hold it
        for i in range(3): x = s * (1.62 + .22 * i); P = [V3(x + g.normal(0, .06), .25 * (t + 1) + .05 - (.12 if t % 2 else 0) - .10 * i, 2 - .5 * t - .2) for t in range(-1, 8)]; P[0] = V3(x + s * .1, -.05, 2.45 - .12 * i); T.add(tube(spline(P, 2), np.linspace(.06, .15, 17) * (1 - .15 * i), 6, shape=lambda a, i: 1 + .14 * math.sin(a * 2 + i)), 'wood_root')
    [moss(T, p, .22) for p in ((-1.5, .52, 1.1), (1.55, 1.28, -.4), (.5, 1.78, -1.4))]
    for k in range(8): [leaves(T, [(V3(g.uniform(-1.8, 1.8), .25 * (k + 1) + .02, 2 - .5 * k - g.uniform(.22, .46)), UP) for _ in range(5)], .15, st) for st in ('wood_leaf', 'wood_leaf2')]
    return T
@make
def v_wood_lamp_a():
    """A pole with a stag's skull on it, and a candle where it did its thinking."""
    T = Thing('v_wood_lamp_a', 92, out=384, S=768, web=80, blood=.25, light=1.12, relief=1.); g = T.g; T.pole((0, -.05, 0), (.06, 1.92, .02), .050, .036, 'wood_pole', n=6, bow=.03); stagskull(T, (.06, 2.02, .05), 1.45, 0, 18, lit=True); T.add(tube([V3(.06, 2.12, -.02), V3(.06, 2.28, -.02)], [.036, .030], 6), 'bone'); T.add(lump((.020, .055, .020), g, (.06, 2.35, -.02), 0, 1), 'wood_tallow')
    T.rope([(.10, 1.80, .06), (.0, 1.76, .06), (-.02, 1.82, -.05), (.10, 1.80, -.05), (.10, 1.80, .06)], .014, k=2, n=4); T.rope([(.02, 1.78, .06), (.16, 1.50, .10), (.14, 1.26, .12)], .010, k=2, n=4); T.add(put(lump((.05, .07, .05), g, (0, 0, 0), .1, 1), (.14, 1.20, .12)), 'bone')
    for a in (.3, 2.4, 4.4): d = V3(math.sin(a), 0, math.cos(a)); root(T, d * .06 + UP * .10, d, g.uniform(.35, .6), .055)
    T.spot((.06, 1.95, .30), .16, GORE_, .7, .5, (.07, 1.4, .1)); strewn(T, 8, .1, .5, .13); return T
@make
def v_wood_lamp_b():
    """A stump that has rotted until it shines. It is cold."""
    T = Thing('v_wood_lamp_b', 93, out=384, S=768, web=80, blood=.0, light=1.10, relief=1.); g = T.g; V, F = trunk(T, R=.30, H=.52, seed=61, tris=330, roots=6, flare=1.1, top=.9, knots=0, dark=9, nu=70, nv=40); q = on(V, F)
    for i in range(9): a = i / 9 * TAU + g.uniform(-.2, .2); h = g.uniform(.16, .5); r = g.uniform(.05, .10); p, n = q(V3(math.sin(a) * .5, h, math.cos(a) * .5)); shelf(T, p - n * .02, unit(n + UP * .2), r * 1.6, 'wood_glow')
    for i in range(6): a, d = g.uniform(0, TAU), g.uniform(.0, .22); p = V3(math.sin(a) * d, .44, math.cos(a) * d); h = g.uniform(.10, .24); T.add(tube([p, p + UP * h + V3(g.normal(0, .03), 0, g.normal(0, .03))], [.014, .010], 4), 'bone'); T.add(lathe([(.001, .05), (.035, .036), (.055, .0), (.030, .004)], 7), 'wood_glow', p + UP * h)
    strewn(T, 8, .4, .7, .13); return T
@make
def v_wood_crop():
    """What grows in the clearings. First the antlers come up, then the forehead."""
    T = Thing('v_wood_crop', 94, out=384, S=768, web=80, blood=.30, light=1.10, relief=1.); g = T.g; V, F, _ = lump((.74, .13, .66), g, (0, -.01, 0), .30, 2, 2.0); T.add((V, F, None), 'wood_soil'); leaves(T, [(V3(math.sin(a) * d, .13 * max(0, 1 - (d / .74) ** 2) ** .5 + .01, math.cos(a) * d), UP) for a, d in zip(g.uniform(0, TAU, 44), .70 * np.sqrt(g.uniform(.03, 1, 44)))], .15); T.add(lump((.115, .13, .125), g, (0, .20, .06), .05, 2), 'pallor'); [T.add(lump((.028, .020, .02), g, (s * .045, .195, .172), .04, 1), 'pit') for s in (-1, 1)]; [rack(T, V3(s * .055, .27, .03), s, g.uniform(1.5, 1.8), tines=4) for s in (-1, 1)]
    for a, y, z in ((-.42, .10, .30), (.44, .12, .22)):                                            # and somebody's fingers
        for k in range(4): p = V3(a + k * .034, y, z); T.add(tube([p, p + V3(0, .08, .02), p + V3(.0, .10, .07)], [.014, .012, .007], 4), 'pallor')
    for a in (.8, 2.6, 4.2): d = V3(math.sin(a), 0, math.cos(a)); root(T, d * .3 + UP * .08, d, g.uniform(.4, .7), .045, stuff='wood_root')
    T.spot((0, .24, .18), .13, GORE_, .85, .4, (0, .05, .45)); strewn(T, 16, .2, .8, .14); return T
@make
def v_wood_cord():
    """Split wood, stacked by somebody who meant to come back."""
    T = Thing('v_wood_cord', 95, out=256, S=512, web=80, blood=.12, light=1.10, relief=1.); g = T.g
    for r, n in enumerate((5, 4, 4, 3)):
        for i in range(n): x = (i - (n - 1) / 2) * .245 + g.normal(0, .012); y = .115 + r * .205; l = g.uniform(.36, .44); z = g.normal(0, .03); q = g.uniform(.108, .124); a = g.uniform(0, 3); T.add(tube([V3(x, y, z - l), V3(x + g.normal(0, .02), y, z + l)], [q, q * .97], 7, cap=False, shape=lambda t, i, a=a: 1 - .18 * max(0, math.sin(t + a)) ** 4), 'wood_bark'); [T.add(tube([V3(x, y, z + e * (l - .03)), V3(x, y, z + e * (l + .006))], [q * .98, q * .92], 7, shape=lambda t, i, a=a: 1 - .18 * max(0, math.sin(t + a)) ** 4), 'wood_heart') for e in (-1, 1)]
    [T.pole((s * .68, -.05, z), (s * .70, .92, z), .028, .022, 'wood_pole', n=5) for s in (-1, 1) for z in (-.22, .22)]; [shelf(T, V3(x, y, .42), (0, 0, 1), .10) for x, y in ((-.2, .30), (.05, .52))]; strewn(T, 12, .2, .9, .13); return T
@make
def v_wood_creel():
    """A basket of what one can eat here. Something else has been picking too."""
    T = Thing('v_wood_creel', 96, out=256, S=512, web=80, blood=.15, light=1.10, relief=1.); g = T.g; T.add(tube([V3(0, .0, 0), V3(0, .14, 0), V3(0, .30, 0), V3(0, .33, 0)], [.22, .29, .31, .33], 14, cap=False, shape=lambda a, i: 1 + .03 * math.sin(a * 14 + i * 3.1)), 'wicker' if 'wicker' in globals().get('STUFF', {}) else 'rope'); T.add(tube([V3(0, .20, 0), V3(0, .22, 0)], [.29, .27], 12), 'wood_soil'); T.rope([(-.32, .30, 0), (-.24, .58, .02), (0, .68, .03), (.24, .58, .02), (.32, .30, 0)], .022, k=3, n=5)
    for i in range(10): a, d = g.uniform(0, TAU), g.uniform(.0, .22); p = V3(math.sin(a) * d, .22, math.cos(a) * d); h = g.uniform(.08, .16); R_ = g.uniform(.06, .10); T.add(tube([p, p + UP * h], [.022, .018], 5), 'bone'); T.add(lathe([(.001, R_ * .62), (R_ * .7, R_ * .42), (R_, .0), (R_ * .5, .006)], 8), ['wood_leaf', 'wood_ear', 'wood_heart'][i % 3], p + UP * h)
    [T.add(tube([V3(.16 + k * .030, .30, .18), V3(.18 + k * .030, .37, .26), V3(.18 + k * .03, .33, .34)], [.013, .012, .006], 4), 'pallor') for k in range(4)]; strewn(T, 8, .3, .6, .12); return T
@make
def v_wood_block():
    """The block, the axe still in it, and what it was last used for."""
    T = Thing('v_wood_block', 97, out=256, S=512, web=80, blood=.55, light=1.12, relief=1.); g = T.g; trunk(T, R=.33, H=.56, seed=71, tris=300, roots=5, flare=.35, top=.96, knots=1, dark=9, nu=70, nv=40); T.add(tube([V3(0, .46, 0), V3(0, .545, 0)], [.31, .295], 14, shape=lambda a, i: 1 + .04 * math.sin(a * 5)), 'wood_heart'); T.pole((.05, .60, .02), (.52, 1.12, -.06), .020, .024, 'wood_pole', n=6)
    T.add((V3((-.115, .515, .03), (-.10, .545, -.03), (.10, .70, .035), (.07, .73, -.030), (.06, .55, .022), (.03, .60, -.022), (.13, .64, .03), (.12, .67, -.03)), np.array([(0, 4, 2), (4, 6, 2), (1, 3, 5), (5, 3, 7), (0, 2, 1), (1, 2, 3), (0, 1, 4), (1, 5, 4), (4, 5, 6), (5, 7, 6), (2, 6, 3), (3, 6, 7)]), None), 'dark'); T.add(tube(spline([V3(-.16, .57, .10), V3(-.24, .56, .24), V3(-.30, .36, .37)], 2), [.038, .042, .044, .040, .036], 7), 'pallor'); [T.add(tube([V3(-.30 + k * .022, .37, .37), V3(-.31 + k * .026, .28, .40), V3(-.31 + k * .028, .22, .39)], [.012, .011, .005], 4), 'pallor') for k in (-1, 0, 1, 2)]
    T.spot((-.1, .56, .08), .20, GORE_, .95, .3, (-.2, .2, .36)); [T.add(put(tube([V3(0, 0, -.16), V3(0, 0, .16)], [.05, .05], 3), (x, .04, z), (0, y, 0)), 'wood_heart') for x, z, y in ((.5, .2, 30), (-.5, -.1, 70), (.3, .5, 110))]; strewn(T, 8, .4, .7, .12); return T
@make
def v_wood_owlbox():
    """A house for an owl, on a post. It looks out."""
    T = Thing('v_wood_owlbox', 98, out=256, S=512, web=80, blood=.10, light=1.12, relief=1.); g = T.g; T.pole((0, -.05, 0), (0, 1.25, 0), .048, .040, 'wood_pole', n=6); C = (0, 1.52, 0)
    for a, b in (((-.17, 1.24, .15), (-.17, 1.80, .15)), ((.0, 1.24, .16), (.0, 1.36, .16)), ((.17, 1.24, .15), (.17, 1.80, .15)), ((0, 1.62, .16), (0, 1.84, .16))): T.beam(a, b, .172, .025, 'wood_pole')
    [T.beam((s * .25, 1.24, z), (s * .25, 1.80, z), .025, .17, 'wood_pole') for s in (-1, 1) for z in (-.09, .08)]; T.beam((-.10, 1.24, -.17), (-.10, 1.82, -.17), .2, .025, 'wood_pole'); T.beam((.12, 1.24, -.17), (.12, 1.78, -.17), .22, .025, 'wood_pole'); T.beam((-.27, 1.24, 0), (.27, 1.24, 0), .34, .03, 'wood_pole'); T.add(put(lump((.22, .22, .02), g, (0, 0, 0), .02, 1), (0, 1.50, .06)), 'pit')
    for s in (-1, 1): V = V3((0, 2.0, -.26), (0, 2.0, .28), (s * .40, 1.76, .30), (s * .40, 1.76, -.27), (0, 1.96, -.26), (0, 1.96, .28), (s * .39, 1.72, .30), (s * .39, 1.72, -.27)); F = np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (1, 5, 6), (1, 6, 2), (0, 3, 7), (0, 7, 4), (2, 6, 7), (2, 7, 3)]); T.add((V, F if s > 0 else F[:, ::-1], None), 'wood_bark')
    [T.add(lump((.034, .034, .012), g, (s * .055, 1.50, .10), 0, 1), 'wood_tallow') for s in (-1, 1)]; T.add(tube([V3(0, 1.46, .11), V3(0, 1.42, .16), V3(0, 1.39, .15)], [.02, .014, .003], 5), 'bone')
    for i in range(5): p = V3(g.uniform(-.3, .3), .03, g.uniform(-.1, .35)); T.add(tube([p, p + V3(g.normal(0, .1), .01, g.normal(0, .1))], .012, 4), 'bone')
    [root(T, V3(0, .1, 0), (math.sin(a), 0, math.cos(a)), .4, .05) for a in (.6, 2.8, 4.6)]; strewn(T, 8, .1, .5, .13); return T
@make
def v_wood_toads():
    """Five stools, and nobody has sat down. They are warm to the touch."""
    T = Thing('v_wood_toads', 99, out=256, S=512, web=80, blood=.10, light=1.10, relief=1.); g = T.g; V, F, _ = lump((.52, .10, .48), g, (0, .0, 0), .2, 2); T.add((V, F, None), 'wood_moss')
    for x, z, h, R_ in ((.0, .0, .56, .30), (.34, .14, .32, .20), (-.32, .10, .38, .22), (.12, .36, .20, .14), (-.12, .34, .15, .11), (.20, -.30, .26, .17)): l = V3(g.normal(0, .06), 0, g.normal(0, .05)); p = V3(x, .02, z); T.add(tube([p, p + UP * h * .5 + l * .4, p + UP * h + l], [R_ * .30, R_ * .20, R_ * .17], 7), 'bone'); n0 = len(T.P); T.add(lathe([(.001, R_ * .52), (R_ * .45, R_ * .44), (R_ * .85, R_ * .20), (R_, -.02), (R_ * .92, -.05), (R_ * .25, .01)], 12), 'wood_leaf2', p + UP * h + l, (g.normal(0, 7), 0, g.normal(0, 7))); [T.spot(p + UP * (h + R_ * .42) + l + V3(math.sin(a) * R_ * q, -R_ * .3 * q, math.cos(a) * R_ * q), R_ * .15, (.55, .47, .36), .95, .8) for a, q in zip(g.uniform(0, TAU, 6), g.uniform(.2, .75, 6))]
    strewn(T, 10, .3, .7, .13); return T

# ------------------------------------------------------------------------------------------------ who lives here
@make
def v_wood_horned():
    """An antlered dead: they grew through him from below. His own skull he carries before him like a lamp, to see where he is going."""
    def horns(T, at, q):
        k = q.k; [rack(T, q(s * .11, 1.44, -.06), s, 1.28 * k, 'chest', 5, spread=.95) for s in (-1, 1)]; rack(T, q(.05, 1.20, -.10), -1, .75 * k, 'chest', 3, spread=1.5); a = q(-.08, 1.02, .10); T.add(tube([a, a + V3(-.05, .06, .13) * k, a + V3(-.07, .20, .20) * k], V3(.018, .013, .001) * k, 5), 'bone', bone='spine'); T.spot(a, .07, GORE_, 1, .3, a - UP * .25); [T.spot(q(s * .11, 1.42, -.04), .08, GORE_, 1, .3, q(s * .12, 1.15, .05)) for s in (-1, 1)]
    return QB.body('v_wood_horned', tall=1.84, wide=1.04, gaunt=.95, lean=13, arm=1.10, head='none', wears=[('breeches', ('dun', (.075, .070, .078))), ('coat', ('dun', (.095, .088, .092)), dict(long=.8)), ('rags', ('dun', (.30, .10, .05)))], L='skull', R='claws', claws=.03, grows=[('moss', 'back', 5)], blood=.75, extra=horns)
@make
def v_wood_stalker():
    """A tree stalker. He is a trunk until you have gone past."""
    def crown(T, at, q):
        k = q.k; g = T.g
        for i in range(9): a = i / 9 * TAU + g.uniform(-.2, .2); p = at['head'] + V3(math.sin(a) * .07, .16, math.cos(a) * .07) * k; branch(T, p, p + V3(math.sin(a) * .20, g.uniform(.18, .52), math.cos(a) * .16) * k, .020 * k, 2, 'stork', 'head')
        for s in (-1, 1): p = q(s * .20, 1.46, -.02); branch(T, p, p + V3(s * .20, .42, -.10) * k, .030 * k, 3, 'stork', 'chest')
        leaves(T, [(at['head'] + V3(g.normal(0, .14), g.uniform(.2, .5), g.normal(0, .12)) * k, g.normal(0, 1, 3)) for _ in range(9)], .12, 'wood_leaf', 'head')
    return QB.body('v_wood_stalker', tall=2.42, wide=.92, gaunt=.9, arm=1.34, leg=1.02, lean=4, neck=1.2, head=('stump', BARK), skin=BARK, wears=[('gown', BARK, dict(long=1.)), ('shawl', BARK)], claws=.09, grows=[('root', 'legs', 10), ('moss', 'shoulders', 8), ('fungus', 'back', 7)], blood=.15, extra=crown)
@make
def v_wood_listener():
    """A listener: all ears and no eyes. It hears you think; then it screams."""
    def ears(T, at, q):
        k = q.k; h = at['head'] + V3(0, .07, .0) * k; g = T.g
        def ear(p, n, u, w, bone):
            n, u = unit(n), unit(u); u = unit(u - n * (u @ n)); s = np.cross(u, n); V = []; nu, nv = 9, 4
            for j in range(nv + 1):
                t = j / nv
                for i in range(nu + 1): a = -2.35 + 4.7 * i / nu; r = w * (.10 + .90 * t) * (1 + .14 * math.sin(a + .6)); V.append(p + s * math.sin(a) * r * .60 + u * (math.cos(a) * r * .95 + w * .35) + n * w * (.05 + .34 * t ** 1.5 - .16 * (t > .9)))
            T.add(backed(np.array(V), grid(None, nu, nv)), 'wood_ear', bone=bone); T.spot(p + n * w * .06 + u * w * .3, w * .30, (.09, .022, .020), .9, .45)
        for s in (-1, 1): ear(h + V3(s * .085, .03, -.01) * k, (s * .55, .05, .85), (s * .80, .75, 0), .30 * k, 'head'); ear(h + V3(s * .090, -.05, -.01) * k, (s * .60, 0, .80), (s, -.10, 0), .20 * k, 'head'); ear(h + V3(s * .045, .12, -.03) * k, (s * .30, .20, .9), (s * .30, 1, 0), .22 * k, 'head')
        for x, y, w, b in ((.13, 1.44, .14, 'chest'), (-.15, 1.40, .17, 'chest'), (-.05, 1.30, .11, 'chest'), (.08, 1.22, .10, 'chest')): p, n = q.ask(q(x, y, .2)); ear(p, unit(n + V3(0, .2, .3)), (x, 1, 0), w * k, b)
        for s in 'LR': m = at['arm' + s] * .5 + at['fore' + s] * .5; ear(m, (side_(s), .1, .5), (0, 1, -.2), .11 * k, 'arm' + s)
    side_ = lambda s: 1 if s == 'L' else -1
    return QB.body('v_wood_listener', tall=1.62, wide=.90, gaunt=.8, belly=.4, hump=.8, lean=20, arm=1.20, head='eyeless', wears=[('loin', ('dun', (.10, .09, .09))), ('leaves', 'wood_leaf2'), 'cord'], claws=.03, blood=.4, tilt=(-8, 0, 6), extra=ears)
@make
def v_wood_wolf():
    """A wolf of bark. What runs out of him is not blood, and one sticks to it."""
    def resin(T, at, q):
        for p, n, b in q.places('flanks', 7) + q.places('legs', 5): T.add(lump(q.s * T.g.uniform(.018, .032), T.g, p, .1, 1), 'wood_resin', bone=b); T.spot(p, .05 * q.s, (.42, .19, .03), .9, .2, p - UP * .16 * q.s)
    return QT.beast('v_wood_wolf', 'quad', like='wolf', size=1.18, hide='bark', tone=(1.30, 1.27, 1.22), tail='stump', ears='prick', back='branches', eyes='ember', grows=[('fungus', 'rump', 4), ('moss', 'back', 6)], blood=.12, gaunt=1., bulk=.82, leg=1.10, long=1.10, neck=1.1, extra=resin)
@make
def v_wood_drift():
    """A heap of leaves that was not there a moment ago. It has no legs. It has hands."""
    def heap(T, at, q):
        P = q.places('all', 96, .3); leaves(T, [(p, n) for p, n, b in P[:64]], .19 * q.s, 'wood_leaf', 'spine'); leaves(T, [(p, n) for p, n, b in P[64:]], .19 * q.s, 'wood_leaf2', 'chest')
    return QT.beast('v_wood_drift', 'blob', like='heap', size=.98, hide='straw', tone=(.62, .24, .12), head='skull', wide=1.15, tall=.72, tris=4300, grows=[('branch', 'crest', 4, .9)], blood=.3, extra=heap)
@make
def v_wood_thornback():
    """The Thornback: a bear like a hill, with a briar wood on its back, and those who went to look what sings in there."""
    def wood(T, at, q):
        g, s = T.g, q.s; B = q.places('back', 26, 1.)
        # canes: out of the back, over it, and in again
        for i in range(9): (a, n, b), (c, m, _) = B[i], B[(i * 5 + 7) % 26]; h = g.uniform(.45, .80) * s; M = (a + c) / 2 + UP * h * .62 + V3(g.normal(0, .12), 0, g.normal(0, .12)) * s; X = spline([a - n * .03, a + n * h * .4, M, c + m * h * .3, c], 3); T.add(tube(X, np.interp(np.linspace(0, 1, len(X)), [0, .5, 1], [.040, .030, .020]) * s, 5), 'wood_root', bone=b); [T.add(tube([x, x + unit(g.normal(0, 1, 3) + UP * .4) * .085 * s], [.013 * s, .001], 3), 'horn', bone=b) for x in X[1:-1]]
        for a, n, b in B[9:17]: branch(T, a - n * .03, a + unit(n + V3(0, .5, -.25) + g.normal(0, .3, 3)) * g.uniform(.45, .78) * s, .034 * s, 4, 'wood_root', b, .5)
        leaves(T, [(a + n * g.uniform(.0, .10) * s, g.normal(0, 1, 3)) for a, n, b in B for _ in range(2)], .13 * s, 'wood_leaf', 'spine')
        # three who hang in it
        for (a, n, b), t in zip((B[1], B[4], B[7]), (0, 1, 2)):
            o = a + unit(n + UP * .4) * .30 * s; sd = unit(np.cross(n, [0, 0, 1.]) + g.normal(0, .2, 3)); K = .50 * s; T.add(lump((.16 * K, .30 * K, .12 * K), g, o, .12), ('dun', 'sack', 'dark')[t], bone=b); d = unit(-UP + sd * .4); h = o + UP * .36 * K + sd * .10 * K; T.add(lump((.085 * K, .11 * K, .095 * K), g, h, .06), 'pallor', bone=b); T.spot(h + V3(0, -.02, .05) * K, .05 * K, GORE_, .9, .4, o)
            for x in (-1, 1): u = o + sd * x * .15 * K + UP * .16 * K; T.add(tube([u, u + (sd * x * .22 + d * .22) * K, u + (sd * x * .20 + d * .50) * K], V3(.045, .036, .026) * K, 5), 'pallor', bone=b); u = o + sd * x * .08 * K - UP * .24 * K; T.add(tube([u, u + (sd * x * .06 - UP * .28) * K, u + (sd * x * .02 - UP * .58 + n * .08) * K], V3(.060, .048, .030) * K, 5), ('dun', 'dark', 'sack')[t], bone=b)
            T.add(tube([o + UP * .5 * K, h, o - d * .1 * K, a], V3(.012, .016, .016, .02) * s, 4), 'wood_root', bone=b)
    return QT.beast('v_wood_thornback', 'quad', like='bear', size=1.75, hide='fur', tone=(.42, .37, .37), eyes='ember', ears='round', grows=[('thorn', 'flanks', 16, 1.6), ('moss', 'back', 8, 1.5), ('arrow', 'flanks', 4, 1.)], blood=.6, guardian=True, hump=.15, bulk=1.15, extra=wood)
