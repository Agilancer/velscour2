"""The Trial Glades: everything of them. Dark wood with little clearings in it, and in every clearing another light: silver, moss gold, violet, the red of briars. Twelve trials, five of them waiting."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(trial_bark=(TEX + 'bark_3_c.webp', .9, (.56, .60, .72), .90, 0), trial_root=(TEX + 'bark_3_c.webp', .7, (.34, .36, .46), .92, 0), trial_leaf=((.030, .036, .050), 1, one, .80, 0), trial_leaf2=((.052, .044, .064), 1, one, .84, 0), trial_stone=(P2 + 'granite_cliff_c.webp', 1.3, (.60, .64, .72), .90, 0), trial_slab=(P2 + 'granite_cliff_c.webp', 1.6, (.48, .51, .60), .92, 0),
    trial_moss=(TEX + 'moss_1_c.webp', .8, (.36, .46, .52), .97, 0), trial_withy=((.300, .238, .150), 1, one, .82, 0), trial_withy2=((.160, .128, .088), 1, one, .86, 0), trial_soil=(TEX + 'dirt_2_c.webp', 1.0, (.30, .31, .38), .96, 0), trial_briar=((.110, .030, .034), 1, one, .72, 0), trial_thorn=((.340, .120, .095), 1, one, .50, 0), trial_heart=((.420, .030, .036), 1, one, .30, 0),
    trial_moon=((.80, .90, 1.), 1, one, .5, 0), trial_violet=((.66, .22, 1.), 1, one, .55, 0), trial_cap=((.230, .090, .330), 1, one, .42, 0), trial_cap2=((.36, .20, .44), 1, one, .45, 0), trial_gold=((1., .74, .22), 1, one, .55, 0), trial_glass=((.150, .170, .200), 1, one, .12, 0), trial_black=((.012, .014, .022), 1, one, .10, 0), trial_cord=(P2 + 'hessian_c.webp', .16, (.62, .58, .56), .95, 0),
    trial_red=((.330, .040, .050), 1, one, .85, 0), trial_egg=((.52, .50, .44), 1, one, .45, 0), trial_bell=((.215, .165, .088), 1, one, .54, .70)) if 'TEX' in globals() else {}
MOON_, GOLD_, VIO_, RED_, DARK_, GORE_ = (.80, .90, 1.), (1., .72, .20), (.66, .22, 1.), (.55, .03, .04), (.010, .011, .018), (.15, .016, .012)

# ------------------------------------------------------------------------------------------------ what lies on the ground: grass by night, blue as slate; a ring trodden bare; slabs
ground('trial_a', 'grass', '#12151d #2c3444 #4a5468 #8f98b4', long=17, tufts=.65, bare=.24, flowers=.32, lie=.8, across=3.8, sat=.22)
ground('trial_b', 'moss', '#14161c #323a44 #545c66 #20222a', cushion=22, thick=.7, stones=.4, stars=.6, bare=.35, across=3.4, sat=.16)
ground('trial_c', 'flags', '#101218 #4c5260 #666c7c #3a3f4c', big=74, pattern='crazy', cracked=.35, lost=.10, worn=.7, over='moss', much=.40, overc='#2a323c', across=3.6, sat=.12, light=.55)

# ------------------------------------------------------------------------------------------------ trees that lean over a clearing
def trunk(T, P, R, tris=700, seed=1, strands=3, stuff='trial_bark', nu=96, nv=130, flare=1.5):
    """A stem of several that have wound round each other, along the places P. R: how thick at each."""
    P = spline([V3(*p) for p in P], 6); m = len(P); R = np.interp(np.linspace(0, 1, m), np.linspace(0, 1, len(R)), R); t = np.linspace(0, 1, nv + 1); C = np.column_stack([np.interp(t, np.linspace(0, 1, m), P[:, i]) for i in range(3)]); r0 = np.interp(t, np.linspace(0, 1, m), R); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); X = np.cross(D, [.3, .1, 1.]); X /= np.linalg.norm(X, axis=1, keepdims=True); Y = np.cross(D, X); a = np.arange(nu) / nu * TAU; y = np.cumsum(np.r_[0, np.linalg.norm(np.diff(C, axis=0), axis=1)])
    w = .70 + .34 * np.abs(np.cos((a[None] - y[:, None] * (1.05 / max(.12, R.mean())) * .42) * strands / 2)) ** .8 + .07 * nz(np.column_stack([np.tile(np.cos(a) * 2, nv + 1), np.repeat(y * 1.4, nu), np.tile(np.sin(a) * 2, nv + 1)]), 1.6, seed, 2).reshape(nv + 1, nu); w *= 1 + flare * np.exp(-y[:, None] / (R[0] * 1.1)) * (.45 + .55 * np.clip(np.cos(a[None] * 5 + seed), 0, 1)); r = r0[:, None] * w
    V = (C[:, None] - X[:, None] * (np.cos(a)[None, :, None] * r[..., None]) + Y[:, None] * (np.sin(a)[None, :, None] * r[..., None])).reshape(-1, 3); j, i = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (j * nu + i).ravel(); q = (j * nu + (i + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, q, p + nu]), np.column_stack([q, q + nu, p + nu])]); c = V[F].mean(1) - np.repeat(C[:-1], nu, 0).reshape(-1, 3)[np.tile(np.arange(nv * nu), 2)]; k = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = F if (c * k).sum() > 0 else F[:, ::-1]
    N = normals(V, F); v, f = thin(V, F, tris); T.add((v, f, None), stuff, fine=(V, N)); return P
def twig(T, a, b, r, n=2, stuff='trial_bark', bone=None):
    g = T.g; a, b = V3(*a), V3(*b); l = np.linalg.norm(b - a); m = (a + b) / 2 + g.normal(0, .10, 3) * l + UP * .06 * l; P = spline([a, m, b], 3); T.add(tube(P, np.linspace(r, r * .2, len(P)), 5), stuff, bone=bone)
    for i in range(n): p = P[2 + i * 2 % (len(P) - 2)]; T.add(tube([p, p + (unit(b - a) + g.normal(0, .7, 3)) * l * .30], [r * .4, r * .05], 4), stuff, bone=bone)
    return P
def pad(T, c, r, h=.24, n=30, stuff='trial_leaf', l=.34):
    """Leaves as they lie on a cloud: flat, dense, with a ragged edge."""
    g = T.g; c = V3(*c); T.add(put(lump((r, r * h, r * .86), g, (0, 0, 0), .26, 2, 2.6), c), stuff); V, F = [], []
    for i in range(n):
        a, q = g.uniform(0, TAU), math.sqrt(g.uniform(.25, 1.1)); o = c + V3(math.sin(a) * r * q, r * h * (math.sqrt(max(0, 1 - min(1, q) ** 2)) + g.uniform(-.2, .2)), math.cos(a) * r * .86 * q); d = unit(V3(math.sin(a), g.uniform(-.5, .35), math.cos(a))); s = unit(np.cross(d, UP) + g.normal(0, .25, 3)) * l * .30; k = sum(map(len, V)); V.append(np.array([o, o + d * l * .5 + s, o + d * l * .5 - s, o + d * l])); F += [(k, k + 1, k + 2), (k + 1, k + 3, k + 2)]
    T.add(backed(np.concatenate(V), np.array(F)), 'trial_leaf2' if stuff == 'trial_leaf' else 'trial_leaf')
def bell(T, p, k=1., stuff='trial_bell', cord=.0, bone=None):
    p = V3(*p); cord and T.add(tube([p + UP * cord, p + UP * .05 * k], .006, 3), 'trial_cord', bone=bone); T.add(lathe([(.001, .075), (.030, .070), (.040, .035), (.048, -.01), (.068, -.040), (.058, -.040), (.03, .02)], 8), stuff, at=p, size=k, bone=bone); T.add(lump((.014, .018, .014), T.g, (0, 0, 0), 0, 1), stuff, at=p - UP * .042 * k, size=k, bone=bone)
def ribbon(T, p, l, stuff='trial_red', w=.05, bone=None):
    g = T.g; p = V3(*p); s = unit(g.normal(0, 1, 3) * [1, 0, 1]) * w / 2; P = [p + V3(math.sin(i * 1.3) * .035, -l * i / 4, math.cos(i * 1.7) * .035) for i in range(5)]; V = np.array([q for i, x in enumerate(P) for q in (x - s * (1 - .1 * i), x + s * (1 - .1 * i))]); T.add(backed(V, np.array([q for i in range(4) for q in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))])), stuff, bone=bone)
def roots(T, c, n, l, r, stuff='trial_root', a0=0):
    g = T.g; c = V3(*c)
    for i in range(n): a = a0 + (i + g.uniform(-.25, .25)) / n * TAU; d = V3(math.sin(a), 0, math.cos(a)); s = np.cross(UP, d) * g.normal(0, .3); k = l * g.uniform(.7, 1.25); T.add(tube([c + d * .05 * l + UP * r * 1.6, c + (d + s) * k * .4 + UP * r * .7, c + (d + s * 2) * k * .75 + UP * r * .1, c + (d + s * 2.6) * k - UP * r], np.array([1.3, 1., .7, .25]) * r, 6), stuff)
def arch_tree(T, side, H, reach, R, seed, pads=4):
    """One tree that has grown over towards the middle of something."""
    s = side; P = trunk(T, [(s * reach, -.08, 0), (s * reach * 1.12, H * .28, .06), (s * reach * .96, H * .58, -.04), (s * reach * .42, H * .88, .05), (-s * reach * .10, H, 0)], [R, R * .78, R * .62, R * .46, R * .26], 560, seed); roots(T, (s * reach, 0, 0), 5, R * 3.6, R * .34, a0=seed); return P

@make
def v_trial_tree_a():
    """It stands with its back to the wood and leans over the clearing, as one does who wants to see how it ends."""
    T = Thing('v_trial_tree_a', 3, out=512, S=1024, web=80, blood=.0, light=1.12, relief=1.); g = T.g; P = trunk(T, [(0, -.08, -.3), (.18, 1.5, -.42), (-.10, 3.0, -.22), (.10, 4.4, .30), (.35, 5.4, 1.0)], [.40, .31, .26, .19, .10], 720, 5); roots(T, (0, 0, -.3), 7, 1.35, .13)
    for i, (t, e, r) in enumerate(((.55, (-1.15, 3.7, .35), .82), (.66, (1.25, 4.3, .15), .92), (.80, (-.75, 4.95, 1.15), .86), (1., (.55, 5.75, 1.25), 1.05), (.72, (.15, 4.9, -1.0), .84))): q = P[int(t * (len(P) - 1))]; twig(T, q, V3(*e) - UP * .1, .075, 1); pad(T, e, r, .22, 26, 'trial_leaf' if i % 2 == 0 else 'trial_leaf2')
    for x, y, z, l in ((-1.25, 3.45, .65, .35), (-.8, 4.7, 1.4, .5), (1.35, 4.0, .5, .3), (.3, 5.4, 1.8, .6)): bell(T, (x, y - l, z), 1.6, cord=l)
    for x, y, z in ((-1.4, 3.55, .5), (1.0, 4.1, .7), (.7, 5.5, 1.9)): ribbon(T, (x, y, z), .8, 'trial_red' if x > 0 else 'trial_cord', .07)
    return T
@make
def v_trial_tree_b():
    """Two that have been holding on to each other for so long that nobody knows who is holding whom."""
    T = Thing('v_trial_tree_b', 4, out=512, S=1024, web=80, blood=.0, light=1.12, relief=1.); g = T.g
    for s, sd in ((-1, 11), (1, 12)): P = trunk(T, [(s * .75, -.08, 0), (s * .15, 1.1, s * .20), (-s * .32, 2.2, -s * .12), (s * .22, 3.3, -s * .18), (s * .85, 4.5, s * .1)], [.30, .25, .22, .17, .08], 440, sd, 2); roots(T, (s * .75, 0, 0), 5, .95, .10, a0=sd); [twig(T, P[int(t * (len(P) - 1))], V3(*e) - UP * .08, .06, 1) for t, e in ((.75, (s * 1.35, 3.9, .5)), (.9, (s * .5, 4.9, -.7)))]; pad(T, (s * 1.35, 3.95, .5), .82, .22, 26); pad(T, (s * .95, 4.8, -.25), .92, .22, 26, 'trial_leaf2')
    [bell(T, (x, 3.3, z), 1.5, cord=.4) for x, z in ((-1.5, .8), (1.2, .95))]; ribbon(T, (0, 2.1, .26), .7, 'trial_red', .07); return T
@make
def v_trial_arch():
    """The way in: two trees knotted over it, and what those have hung there who went in before."""
    T = Thing('v_trial_arch', 5, out=512, S=1024, web=80, blood=.06, light=1.12, relief=1.); g = T.g; [arch_tree(T, s, 4.1, 1.95, .30, 21 + s) for s in (-1, 1)]; pad(T, (-.9, 4.05, 0), .95, .20, 24); pad(T, (.95, 4.15, .05), 1.0, .20, 24, 'trial_leaf2'); pad(T, (0, 4.45, -.1), .8, .22, 18)
    X = np.linspace(-1.35, 1.35, 12); T.rope([(-1.9, 2.9, .1), (-.9, 2.55, .22), (0, 2.45, .25), (.9, 2.55, .22), (1.9, 2.9, .1)], .022, stuff='trial_cord', k=3, n=5)
    for i, x in enumerate(X): y = 2.45 + .11 * x * x; k = i % 4; bell(T, (x, y - .22, .24), 1.25, cord=.16) if k in (0, 2) else ribbon(T, (x, y, .24), g.uniform(.4, .75), 'trial_red' if i % 3 else 'trial_cord', .06) if k == 1 else T.add(put(lump((.07, .085, .075), g, (0, 0, 0), .05, 2), (x, y - .14, .24)), 'skullbone')
    for x in (-.89, -.39): pass
    return T
@make
def v_trial_low():
    """Where a glade ends: stones no higher than a knee, a cord from one to the next, and on it bells. Nobody has ever stepped over it."""
    T = Thing('v_trial_low', 6, out=384, S=768, web=80, blood=.0, light=1.12, relief=1.); g = T.g; Q = []
    for i, x in enumerate((-.82, -.05, .78)): h = (.86, .62, .95)[i]; menhir(T, (x, 0, g.normal(0, .05)), h, .20, .13, 30 + i, 130, yaw=g.uniform(-25, 25), lean=g.uniform(-6, 6)); Q.append(V3(x, h * .74, .10))
    for a, b in ((V3(-1., .62, .1), Q[0]), (Q[0], Q[1]), (Q[1], Q[2]), (Q[2], V3(1., .62, .1))): m = (a + b) / 2 - UP * .10; T.add(tube([a, m, b], .013, 4), 'trial_cord'); np.linalg.norm(b - a) > .4 and (bell(T, m - UP * .08, 1.0, cord=.06), ribbon(T, a * .3 + b * .7 - UP * .06, .26, 'trial_red', .04))
    [T.add(lump((.24, .07, .18), g, (x, .01, z), .2, 1), 'trial_moss') for x, z in ((-.5, .1), (.35, -.06), (.9, .1))]; return T
def menhir(T, c, h, w, d, seed=1, tris=300, yaw=0, lean=0, stuff='trial_stone', bone=None, spiral=0, glow=GOLD_, top=.62, roughness=1.):
    """A stone that somebody stood up. spiral: how large what is cut into it is; it glows."""
    g = np.random.default_rng(seed); nu, nv = 64, 64; a = np.arange(nu) / nu * TAU; t = np.linspace(0, 1, nv + 1); V = []
    for q in t: k = (1 - (1 - top) * q ** 1.5) * (1 - max(0, (q - .82) / .18) ** 2.4 * .80) * (1 + .10 * math.sin(q * 5 + seed)); V.append(np.column_stack([np.sign(np.sin(a)) * np.abs(np.sin(a)) ** .72 * w * k + .10 * w * math.sin(q * 3 + seed), np.full(nu, h * q - .06), np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .72 * d * k]))
    V = np.concatenate(V); s = roughness * min(1., h); V = V + (np.column_stack([np.tile(np.sin(a), nv + 1), np.zeros(len(V)), np.tile(np.cos(a), nv + 1)])) * (.050 * nz(V, 1.7, seed, 3) + .022 * nz(V, 7, seed + 1, 2) - .05 * np.clip(np.abs(nz(V * [1, .5, 1], 2.3, seed + 2, 1)) * -9 + .55, 0, 1))[:, None] * s; j, i = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (j * nu + i).ravel(); q = (j * nu + (i + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, q, p + nu]), np.column_stack([q, q + nu, p + nu])]); m = len(V); V = np.vstack([V, V[-nu:].mean(0) + UP * .02]); F = np.vstack([F, [(nv * nu + k, nv * nu + (k + 1) % nu, m) for k in range(nu)]])
    M = turn((0, yaw, lean)); C = V3(*c); V = V @ M.T + C; N = normals(V, F); v, f = thin(V, F, tris); T.add((v, f, None), stuff, fine=(V, N), bone=bone); ask = on(V, F)
    if spiral: carve(T, ask, C + M @ V3(0, h * .60, 0), M @ V3(0, 0, 1.), M @ V3(1., 0, 0), M @ V3(0, 1., 0), spiral, glow, d * .92)
    return ask
def carve(T, ask, c, n, x, y, r, glow=GOLD_, far=1., turns=2.6, w=.020, k=1.):
    """A spiral, and light in it."""
    L = [ask(c + n * far + x * math.sin(a) * r * a / (turns * TAU) + y * math.cos(a) * r * a / (turns * TAU))[0] for a in np.linspace(.5, turns * TAU, int(turns * 15))]; [T.spot(p, w * 2.1, DARK_, .7 * k, .9, q) for p, q in zip(L[:-1], L[1:])]; [T.spot(p, w, glow, 1. * k, .6, q) for p, q in zip(L[:-1], L[1:])]
def cup(T, p, h, r, stuff='trial_cap', bone=None, lean=(0, 0), under='trial_violet'):
    """A mushroom: its gills are what shines."""
    p = V3(*p); e = p + V3(lean[0], h, lean[1]); T.add(tube([p - UP * .02, (p + e) / 2 + V3(lean[0] * .2, 0, 0), e], [r * .26, r * .17, r * .15], 5), 'trial_egg', bone=bone); T.add(lathe([(.001, .50), (.42, .44), (.80, .22), (1., -.05), (.93, -.10)], 10), stuff, at=e, size=r, bone=bone); T.add(lathe([(.93, -.10), (.5, -.02), (.12, .06)], 10), under, at=e, size=r, bone=bone)

@make
def v_trial_bells():
    """Flowers like little bells, white as a tooth. When something heavy goes by, they nod."""
    T = Thing('v_trial_bells', 7, out=192, S=384, web=60, blood=0, light=1.12); g = T.g
    for i in range(7):
        a = i / 7 * TAU + g.uniform(-.3, .3); l = g.uniform(.42, .85); d = V3(math.sin(a), 0, math.cos(a)); P = [d * .03, d * .08 + UP * l * .6, d * .20 + UP * l * .97, d * .34 + UP * l * .90]; T.add(tube(P, [.012, .010, .007, .004], 3), 'trial_moss')
        for q in (P[3], (P[2] + P[3]) / 2 + UP * .01, P[2]): T.add(lathe([(.001, .0), (.030, -.018), (.036, -.055), (.052, -.082), (.030, -.05)], 6), 'trial_moon', at=q - UP * .01)
        s = np.cross(UP, d); b = d * .05; V = np.array([b - s * .03, b + s * .03, b + d * .22 + UP * .26 - s * .045, b + d * .22 + UP * .26 + s * .045, b + d * .44 + UP * .16]); T.add(backed(V, np.array([(0, 1, 2), (1, 3, 2), (2, 3, 4)])), 'trial_leaf')
    return T
@make
def v_trial_stair():
    """Eight stones that stood up once. They have been laid down, faces upwards, and whoever goes to a trial goes over them."""
    T = Thing('v_trial_stair', 8, out=512, S=1024, web=80, blood=.05, light=1.12, relief=1.); g = T.g
    for k in range(8):
        z, y = 2 - .5 * k, .25 * (k + 1); x0 = g.uniform(-.7, .7) if k % 3 == 1 else None; S = [(-2.02, 2.02)] if x0 is None else [(-2.02, x0 - .012), (x0 + .012, 2.02)]
        for a, b in S:
            nx, nzz = 26, 12; X = np.linspace(0, 1, nx + 1); L = b - a; top = np.array([(a + L * u, y + .018 * math.sin(u * 7 + k) + .012 * g.normal() * 0, z + .05 - (.66 if k < 7 else .53) * w) for w in np.linspace(0, 1, nzz + 1) for u in X]); e = np.minimum(np.minimum(top[:, 0] - a, b - top[:, 0]) / .10, np.minimum(z + .05 - top[:, 2], 9) / .07); top[:, 1] += -.055 * np.exp(-np.clip(e, 0, 9) ** 2 * 1.6) + .016 * nz(top, 3.1, k * 7 + 3, 3); front = np.array([(a + L * u, y - h, z + .05 + .03 * math.sin(u * 9 + k * 2 + h * 6) * (h > .05)) for h in (.05, .15, .27) for u in X]); V = np.vstack([top, front]); F = [q for j in range(nzz) for i in range(nx) for p in [j * (nx + 1) + i] for q in ((p, p + 1, p + nx + 1), (p + 1, p + nx + 2, p + nx + 1))]; o = (nzz + 1) * (nx + 1); F += [q for i in range(nx) for q in ((i, o + i, i + 1), (i + 1, o + i, o + i + 1))] + [q for j in range(2) for i in range(nx) for p in [o + j * (nx + 1) + i] for q in ((p, p + nx + 1, p + 1), (p + 1, p + nx + 1, p + nx + 2))]
            F = np.array(F); N = normals(V, F); v, f = thin(V, F, 120 if len(S) == 1 else 70); T.add((v, f, None), 'trial_slab', fine=(V, N))
        k in (1, 3, 6) and carve(T, lambda p, y=y: (V3(p[0], y + .01, p[2]), UP), V3(g.uniform(-1.1, 1.1), y, z - .22), UP * .0 + V3(0, 0, 0), V3(1., 0, 0), V3(0, 0, .60), .30, GOLD_, 0, 2.2, .013)
    P = [(2.0, -.10)] + [q for k in range(8) for q in ((2 - .5 * k - .02, .25 * (k + 1) - .06), (2 - .5 * (k + 1), .25 * (k + 1) - .06))] + [(-2.0, -.10)]; n = len(P)
    for x, o in ((-1.98, 1), (1.98, -1)): V = np.array([(x, y, z) for z, y in P] + [(x, -.10, z) for z, _ in P]); T.add((V, np.array([q[::o] for i in range(n - 1) for q in ((i, i + 1, n + i), (i + 1, n + i + 1, n + i))]), None), 'trial_soil')
    T.add((np.array([(-1.98, -.1, -2.0), (1.98, -.1, -2.0), (1.98, 1.95, -2.0), (-1.98, 1.95, -2.0)]), np.array([(0, 2, 1), (0, 3, 2)]), None), 'trial_soil')
    for s in (-1, 1): [T.add(lump((.20, .14, .34), g, (s * 2.06, .5 * t + .02, 2 - t), .24, 2, 2.2), 'trial_moss') for t in np.linspace(.25, 3.8, 7)]; [cup(T, (s * 2.02, .5 * t + .12, 2 - t), g.uniform(.16, .28), g.uniform(.07, .11), lean=(s * .04, 0)) for t in (.9, 2.4)]; menhir(T, (s * 2.16, 0, 2.05), 1.05, .20, .15, 50 + s, 130, yaw=s * 12)
    return T

# ------------------------------------------------------------------------------------------------ light
@make
def v_trial_lamp_a():
    """A crook, and a jar on it with something in it that wants out. It is lit so that one finds the next glade; not the way back."""
    T = Thing('v_trial_lamp_a', 9, out=384, S=768, web=80, blood=.0, light=1.12, relief=1.); g = T.g; P = spline([V3(-.05, -.05, 0), V3(.03, .8, .02), V3(-.04, 1.7, 0), V3(.06, 2.3, .02), V3(.30, 2.52, .05), V3(.50, 2.34, .06), V3(.44, 2.18, .06)], 4); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), [0, .5, 1], [.060, .046, .020]), 7, shape=lambda a, i: 1 + .16 * math.sin(a * 2 + i * .9)), 'trial_bark'); roots(T, (-.05, 0, 0), 5, .42, .040); T.add(tube([(.44, 2.20, .06), (.44, 2.02, .06)], .010, 4), 'trial_cord'); c = V3(.44, 1.80, .06)
    T.add(lathe([(.001, -.17), (.10, -.17), (.145, -.10), (.150, .02), (.115, .11), (.075, .135), (.085, .175)], 11), 'trial_moon', at=c); [T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) for y, r in ((-.185, .06), (-.10, .158), (.03, .162), (.12, .118), (.18, .09))], .011, 4), 'trial_withy2') for a in np.arange(6) / 6 * TAU]; T.add(lathe([(.095, .17), (.10, .20), (.05, .24), (.001, .245)], 9), 'trial_withy2', at=c); bell(T, (.16, 2.18, .03), 1.2, cord=.2); ribbon(T, (.05, 2.2, .06), .55, 'trial_red', .05); return T
@make
def v_trial_lamp_b():
    """They come up wherever somebody has waited for a long time."""
    T = Thing('v_trial_lamp_b', 10, out=256, S=512, web=80, blood=0, light=1.12, relief=1.); g = T.g; T.add(lump((.42, .10, .36), g, (0, .0, 0), .22, 2), 'trial_moss'); [cup(T, (x, .06, z), h, r, 'trial_cap' if i % 2 else 'trial_cap2', lean=(x * .3, z * .3)) for i, (x, z, h, r) in enumerate(((0, 0, .58, .22), (.20, .10, .34, .15), (-.20, .06, .42, .17), (.06, .24, .22, .11), (-.10, -.20, .30, .13), (-.26, .22, .16, .08), (.28, -.10, .18, .09)))]; return T

# ------------------------------------------------------------------------------------------------ the great thing
@make
def v_trial_great():
    """The lamp tree. Five lamps, one for every trial that is waiting. Whoever has passed one looks up, and sees that there are still some left."""
    T = Thing('v_trial_great', 12, out=1024, S=1536, web=70, blood=.05, light=1.12, relief=1.); g = T.g; P = trunk(T, [(0, -.08, 0), (.22, 1.4, -.10), (-.20, 2.9, .06), (.10, 4.3, -.04), (0, 5.6, 0)], [.80, .54, .46, .38, .22], 1500, 9, 4, flare=1.7, nu=130, nv=200); roots(T, (0, 0, 0), 9, 2.9, .24)
    Q = [(-2.35, 3.55, .95), (2.30, 3.75, 1.05), (-1.55, 5.15, .55), (1.60, 5.35, .45), (0.0, 6.35, .75)]; C = ['trial_moon', 'trial_gold', 'trial_violet', 'trial_heart', 'trial_moon']
    for i, (x, y, z) in enumerate(Q):
        a = P[int((.52, .55, .74, .77, .98)[i] * (len(P) - 1))]; e = V3(x, y + .52, z); m = (a + e) / 2 + V3(0, .55, .05); X = spline([a, m, e + UP * .16 - unit(e - a) * .25, e + unit(V3(x, 0, z)) * .16, e + unit(V3(x, 0, z)) * .10 - UP * .12], 4); T.add(tube(X, np.interp(np.linspace(0, 1, len(X)), [0, .5, 1], [.20, .115, .035]), 7, shape=lambda q, j: 1 + .13 * math.sin(q * 2 + j)), 'trial_bark'); c = V3(x, y, z); T.add(tube([X[-1], c + UP * .34], .014, 4), 'trial_cord'); [twig(T, X[k], X[k] + unit(V3(x * .4 + g.normal(0, .5), 1.1, g.normal(0, .6))) * g.uniform(.5, .9), .045, 1) for k in (3, 6)]
        T.add(lathe([(.001, -.34), (.12, -.34), (.235, -.22), (.27, .0), (.22, .18), (.13, .27)], 12), 'trial_glass', at=c); [T.add(tube([c + V3(math.sin(b) * r, h, math.cos(b) * r) for h, r in ((-.36, .08), (-.22, .250), (.0, .285), (.18, .235), (.29, .13))], .020, 4), 'trial_bell') for b in np.arange(6) / 6 * TAU]; T.add(lathe([(.16, .24), (.19, .28), (.10, .36), (.03, .42), (.001, .43)], 10), 'trial_bell', at=c); T.add(lathe([(.001, -.40), (.05, -.38), (.11, -.34), (.13, -.31)], 9), 'trial_bell', at=c); T.add(lump((.085, .13, .085), g, c - UP * .06, .1, 1), C[i])
    for i, (x, y, z, r) in enumerate(((-1.7, 4.6, -.75, 1.25), (1.75, 4.75, -.85, 1.25), (-.6, 6.1, -.8, 1.15), (.85, 6.35, -.55, 1.05), (0, 5.4, -1.3, 1.2))): twig(T, P[int((.6, .63, .85, .9, .75)[i] * (len(P) - 1))], (x, y - .15, z), .11, 1); pad(T, (x, y, z), r, .20, 34, 'trial_leaf' if i % 2 else 'trial_leaf2', .42)
    ask = on(T.P[0]['fine'][0], np.vstack([(i, i + 1, i + 2) for i in range(0, len(T.P[0]['fine'][0]) - 2, 3)])) if False else None
    for i in range(16): a = g.uniform(0, TAU); h = g.uniform(.5, 2.6); p = V3(math.sin(a) * .62, h, math.cos(a) * .62); ribbon(T, p, g.uniform(.4, .9), ('trial_red', 'trial_cord')[i % 2], .07); T.rope([p * [.7, 1, .7] + UP * .02, p + UP * .03], .02, stuff='trial_cord', k=1, n=4)
    for i in range(9): a = i / 9 * TAU + .2; menhir(T, (math.sin(a) * 2.55, 0, math.cos(a) * 2.55), g.uniform(.45, .85), .19, .13, 60 + i, 90, yaw=math.degrees(a), lean=g.uniform(-7, 7))
    [cup(T, (math.sin(a) * d, .05, math.cos(a) * d), g.uniform(.2, .4), g.uniform(.09, .15)) for a, d in ((.3, 1.3), (.6, 1.6), (2.6, 1.4), (4.6, 1.35), (5.4, 1.7))]
    T.add(lump((.26, .10, .20), g, (0, .10, 1.35), .15, 2), 'trial_slab'); [T.add(lump((.065, .075, .07), g, (x, .24, 1.35 + z), .05, 2), 'skullbone') for x, z in ((-.10, .02), (.07, .05))]; T.spot((0, .2, 1.4), .24, GORE_, .9, .4); return T

# ------------------------------------------------------------------------------------------------ what stands in the glades: one thing for every trial
@make
def v_trial_stone():
    """One of the ring. It counts along."""
    T = Thing('v_trial_stone', 13, out=512, S=1024, web=80, blood=.05, light=1.12, relief=1.); g = T.g; menhir(T, (0, 0, 0), 2.75, .62, .34, 14, 900, lean=3, spiral=.36, top=.68); [T.add(lump((r, r * .5, r * .8), g, (x, .03, z), .22, 2), 'trial_moss') for x, z, r in ((.5, .3, .34), (-.55, .2, .30), (.1, -.42, .36))]; [T.add(lump((.10, .09, .10), g, (x, .06, z), .12, 1), 'trial_slab') for x, z in ((.7, .6), (-.3, .62), (-.8, -.1))]; ribbon(T, (.60, 1.6, .1), .7, 'trial_red', .07); T.rope([(.60, 1.62, .18), (0, 1.55, .38), (-.60, 1.62, .15), (-.55, 1.66, -.22), (0, 1.62, -.36), (.6, 1.64, -.2), (.60, 1.62, .18)], .022, stuff='trial_cord', k=3, n=5); return T
@make
def v_trial_ring():
    """A ring of mushrooms, as wide as two men. A small table is laid in it."""
    T = Thing('v_trial_ring', 14, out=512, S=1024, web=80, blood=.12, light=1.12, relief=1.); g = T.g; n = 17; V = np.array([(math.sin(a) * r, y, math.cos(a) * r) for r, y in ((1.02, .0), (1.22, .10), (1.42, .12), (1.62, .0)) for a in np.arange(26) / 26 * TAU]); V[:, 1] += .03 * nz(V, 3, 5, 2) * (V[:, 1] > .05); F = [q for j in range(3) for i in range(26) for a, b in [(j * 26 + i, j * 26 + (i + 1) % 26)] for q in ((a, a + 26, b), (b, a + 26, b + 26))]; T.add((V, np.array(F), None), 'trial_moss')
    for i in range(n): a = i / n * TAU + g.uniform(-.08, .08); d = 1.33 + g.uniform(-.09, .09); h = g.uniform(.22, .62) * (1.35 if i % 5 == 0 else 1); cup(T, (math.sin(a) * d, .08, math.cos(a) * d), h, h * g.uniform(.34, .46), 'trial_cap' if i % 3 else 'trial_cap2', lean=(math.sin(a) * .08, math.cos(a) * .08))
    T.add(lathe([(.001, .20), (.26, .20), (.27, .17), (.10, .14), (.09, .0)], 10), 'trial_slab'); [T.add(lathe([(.001, 0), (.045, .0), (.06, .03), (.05, .025)], 8), 'trial_bell', at=(x, .20, z)) for x, z in ((.12, .05), (-.12, .08), (0, -.13))]; [T.add(tube([(x, .24, z), (x + .05, .25, z + .02), (x + .085, .24, z + .05)], [.013, .012, .008], 4), 'pallor') for x, z in ((-.13, .05), (-.10, .10), (.09, .04))]; T.spot((0, .2, 0), .20, GORE_, .8, .35); return T
def weave(T, C, R, y0, y1, n=12, rows=9, stuff='trial_withy', w=.024, bone=None, gap=()):
    """A basket round a line C(y) with radii R(y): staves and what goes between them."""
    g = T.g; A = np.arange(n) / n * TAU; Y = np.linspace(y0, y1, 7); [T.add(tube([C(y) + V3(math.sin(a), 0, math.cos(a)) * R(y) for y in Y], w * .85, 4), 'trial_withy2', bone=bone) for a in A]
    for j, y in enumerate(np.linspace(y0, y1, rows)):
        if j in gap: continue
        T.add(tube([C(y) + V3(math.sin(a), 0, math.cos(a)) * (R(y) + (.018 if (i + j) % 2 else -.018)) + UP * g.normal(0, .010) for i, a in enumerate(np.r_[A, A[0] + TAU])], w, 4, cap=False), stuff, bone=bone)
@make
def v_trial_effigy():
    """A man of withies on a pole. When one looks at him he does not move. There is somebody in him."""
    T = Thing('v_trial_effigy', 15, out=512, S=1024, web=80, blood=.20, light=1.12, relief=1.); g = T.g; T.pole((0, -.05, -.05), (0, 3.55, -.05), .065, .05, 'trial_root', n=7, bow=.01); T.pole((-1.25, 2.46, 0), (1.25, 2.50, 0), .05, .045, 'trial_root', n=6, bow=.01); c = lambda y: V3(0, y, .02); weave(T, c, lambda y: np.interp(y, [1.0, 1.5, 2.1, 2.55], [.30, .37, .44, .24]), 1.0, 2.55, 12, 11, gap=(6, 7)); weave(T, c, lambda y: np.interp(y, [2.68, 2.9, 3.1, 3.3], [.13, .24, .24, .10]), 2.68, 3.3, 9, 5, w=.020)
    for s in (-1, 1): [T.straw((s * .45, 2.48, 0), (s, 0, 0), 16, .85, .03, 'trial_withy', open_=.12), T.straw((s * 1.22, 2.48, 0), (s, -.4, 0), 9, .34, .02, 'trial_withy2', open_=.5)]; T.rope([(s * .9, 2.56, .07), (s * .9, 2.40, .07), (s * .9, 2.40, -.07), (s * .9, 2.56, -.07), (s * .9, 2.56, .07)], .022, stuff='trial_cord', k=2, n=4); [T.add(tube([(s * .14, 1.0, .02), (s * (.20 + .03 * i), .55, .06), (s * (.18 + .04 * i), .12, .02 + .04 * i)], [.05, .06, .03], 5), 'trial_withy') for i in range(2)]; T.add(tube(spline([(s * .10, 3.25, 0), (s * .38, 3.55, 0), (s * .30, 3.95, .06)], 3), np.linspace(.035, .006, 7), 5), 'trial_root')
    T.add(tube([(0, 1.05, .0), (0, 1.5, .04), (.02, 2.0, .02), (.0, 2.25, .06)], [.14, .19, .20, .10], 8), 'sack'); T.add(lump((.10, .125, .11), g, (.02, 2.36, .12), .05, 2), 'pallor'); [T.add(lump((.024, .018, .02), g, (.02 + s * .036, 2.385, .215), .03, 1), 'pit') for s in (-1, 1)]; T.add(lump((.030, .040, .02), g, (.02, 2.31, .22), .03, 1), 'pit'); T.add(tube([(.12, 1.9, .16), (.24, 1.72, .36), (.20, 1.52, .56)], [.05, .042, .03], 5), 'pallor'); [T.add(tube([(.20 + (i - 1.5) * .022, 1.52, .57), (.20 + (i - 1.5) * .03, 1.45, .66), (.20 + (i - 1.5) * .03, 1.38, .67)], [.012, .011, .006], 4), 'pallor') for i in range(4)]; T.spot((.1, 1.9, .3), .22, GORE_, .9, .4, (.05, 1.1, .3))
    for i in range(12): a = g.uniform(0, TAU); T.straw((math.sin(a) * .5, .0, math.cos(a) * .42), (math.sin(a) * .6, .5, math.cos(a) * .6), 5, .45, .02, 'trial_withy2', open_=.5)
    T.spot((-.09, 3.0, .24), .05, (.35, 1., .45), 1., .6); T.spot((.09, 3.0, .24), .05, (.35, 1., .45), 1., .6); return T
@make
def v_trial_heart():
    """What the briars grow out of. It beats."""
    T = Thing('v_trial_heart', 16, out=512, S=1024, web=80, blood=.35, light=1.12, relief=1.); g = T.g; V, F, _ = many([lump((.34, .40, .30), g, (-.05, .92, .0), .10, 3, 3.), lump((.22, .24, .22), g, (.20, 1.16, .02), .10, 3, 3.), lump((.15, .30, .14), g, (.02, .62, .03), .08, 3, 3.)]); m, fine = meld([(V, F)], .025, 5, 620, shape=lambda v, n: .018 * nz(v, 6, 3, 2) - .02 * np.exp(-(nz(v, 3, 8, 2) / .06) ** 2)); T.add(m, 'trial_heart', fine=fine); [T.add(tube(spline([(.05 + x, 1.22, 0), (.08 + x * 1.6, 1.46, .02), (.08 + x * 3, 1.62, z)], 3), [.075, .072, .068, .064, .06, .058, .055], 7), 'trial_heart') for x, z in ((.02, .10), (.10, -.10), (-.07, .02))]
    for i in range(15):
        a = i / 15 * TAU + g.uniform(-.2, .2); R = g.uniform(.75, 1.25); d = V3(math.sin(a), 0, math.cos(a)); s = np.cross(UP, d) * g.choice([-1, 1]); X = spline([d * R - UP * .05, d * R * .72 + s * .22 + UP * g.uniform(.5, .8), d * .42 + s * .48 + UP * g.uniform(.9, 1.35), -d * .10 + s * .46 + UP * g.uniform(1.1, 1.55), -d * .45 + s * .12 + UP * g.uniform(.6, 1.1)], 4); r = g.uniform(.030, .055); T.add(tube(X, np.interp(np.linspace(0, 1, len(X)), [0, .4, 1], [r * 1.3, r, r * .35]), 5), 'trial_briar'); [T.add(tube([x, x + unit(g.normal(0, 1, 3)) * g.uniform(.09, .16)], [r * .42, .001], 3), 'trial_thorn') for x in X[1:-1:2]]
    [T.spot((x, y, .3), .10, (1., .10, .06), .9, .4) for x, y in ((-.1, .95), (.18, 1.15), (.02, .66))]; T.add(lump((.85, .08, .75), g, (0, 0, 0), .25, 2), 'trial_soil'); T.spot((0, .05, .45), .5, GORE_, .9, .3); return T
@make
def v_trial_well():
    """A pool no larger than a table, in a ring of stones. The moon lies in it. There is none over it."""
    T = Thing('v_trial_well', 17, out=512, S=1024, web=80, blood=.05, light=1.12, relief=1.); g = T.g; n = 13
    for i in range(n): a = i / n * TAU; menhir(T, (math.sin(a) * 1.22, 0, math.cos(a) * 1.22), g.uniform(.36, .52) + (.65 if i in (6, 7) else 0), .29, .17, 80 + i, 80, yaw=math.degrees(a), lean=0)
    T.add(lathe([(1.14, .30), (.001, .302)], 20), 'trial_black'); T.add(lathe([(.62, .306), (.001, .309)], 20), 'trial_moon', at=(.10, 0, .08)); [T.spot((.10 + x, .31, .08 + z), r, (.42, .50, .62), .8, .5) for x, z, r in ((-.2, .1, .16), (.2, -.18, .12), (.1, .25, .09), (-.05, -.28, .08))]; T.add(lathe([(1.30, .0), (1.20, .12), (1.12, .30)], 20), 'trial_slab'); [T.add(lump((.24, .10, .20), g, (math.sin(a) * 1.45, .02, math.cos(a) * 1.45), .24, 1), 'trial_moss') for a in (.4, 1.8, 3.0, 4.4, 5.5)]; bell(T, (0, 1.05, -1.10), 2.2, cord=.0); T.add(tube([(-.28, 1.02, -1.18), (0, 1.22, -1.14), (.28, 1.02, -1.18)], .030, 5), 'trial_root'); return T

# ------------------------------------------------------------------------------------------------ what breaks
@make
def v_trial_eggs():
    """Whose they are nobody asks twice."""
    T = Thing('v_trial_eggs', 21, out=256, S=512, web=80, blood=.05, light=1.12, relief=1.); g = T.g; [T.add(tube([(math.sin(a) * .42, .05 + .04 * k, math.cos(a) * .42) for a in np.linspace(o, o + 4.6, 9)], .034, 4), ('trial_withy', 'trial_withy2')[k % 2]) for k, o in enumerate((0, 1.2, 2.6, 3.9, 5.1))]; [T.straw((math.sin(a) * .40, .12, math.cos(a) * .40), (math.cos(a), .3, -math.sin(a)), 4, .35, .02, 'trial_withy2', open_=.4) for a in np.arange(8) / 8 * TAU]
    for x, z, k, r in ((0, .02, 1.25, 4), (.20, .10, 1., -14), (-.20, .08, 1.05, 12), (.02, -.20, .95, 6), (-.12, .24, .85, -20)): T.add(put(lathe([(.001, .0), (.075, .025), (.105, .10), (.085, .19), (.040, .245), (.001, .26)], 10), (x, .06, z), (r * .5, 0, r), k), 'trial_egg'); [T.spot((x + g.normal(0, .07), .10 + g.uniform(0, .2), z + g.normal(0, .07) + .05), .020, (.10, .07, .09), .8, .5) for _ in range(6)]
    return T
@make
def v_trial_drum():
    """It is still warm from the hands."""
    T = Thing('v_trial_drum', 22, out=256, S=512, web=80, blood=.15, light=1.12, relief=1.); g = T.g; T.add(tube([(0, 0, 0), (0, .28, 0), (0, .56, 0)], [.24, .28, .30], 12, cap=False), 'trial_bark'); T.add(lathe([(.31, .55), (.30, .575), (.001, .565)], 12), 'pallor'); [T.add(tube([(math.sin(a) * .315, .54, math.cos(a) * .315), (math.sin(a + .26) * .26, .04, math.cos(a + .26) * .26), (math.sin(a + .52) * .315, .54, math.cos(a + .52) * .315)], .010, 3), 'trial_cord') for a in np.arange(12) / 12 * TAU]; T.add(tube([(math.sin(a) * .315, .55, math.cos(a) * .315) for a in np.linspace(0, TAU, 15)], .018, 4, cap=False), 'trial_withy'); T.spot((.05, .57, .04), .13, GORE_, .8, .4); T.add(tube([(-.05, .60, .02), (.30, .64, .16)], [.022, .016], 5), 'bone'); T.add(lump((.045, .04, .04), g, (-.08, .60, .01), .05, 1), 'bone'); return T
@make
def v_trial_cage():
    """For the small ones that got lost here."""
    T = Thing('v_trial_cage', 23, out=256, S=512, web=80, blood=0, light=1.12, relief=1.); g = T.g; weave(T, lambda y: V3(0, y, 0), lambda y: np.interp(y, [0, .15, .5, .8], [.28, .34, .30, .06]), .02, .80, 10, 5, w=.020, gap=(2, 3)); T.add(tube([(math.sin(a) * .07, .86 + math.cos(a) * .07, 0) for a in np.linspace(0, TAU, 9)], .012, 4, cap=False), 'rust'); T.add(lump((.07, .06, .07), g, (.03, .12, .04), .06, 2), 'skullbone'); T.add(tube([(.03, .11, .10), (.04, .10, .24)], [.028, .003], 5), 'beakbone'); [T.add(blades((g.uniform(-.14, .14), .06, g.uniform(-.14, .14)), (0, .4, 1), g, 4, .15, .03), 'crow') for _ in range(4)]; return T

# ------------------------------------------------------------------------------------------------ who waits in them
@make
def v_trial_wolf():
    """A moon wolf: there is hardly anything of it but legs, teeth and light."""
    def moonlit(T, at, q):
        s, g = q.s, T.g; h = at['head']
        for i, (p, n, b) in enumerate(q.places('back', 26, .6)): T.add(tube([p - n * .02, p + unit(n + V3(0, .1, -.55)) * g.uniform(.16, .34) * s], [.014 * s, .001], 3), 'trial_moon', bone=b)
        for p, n, b in q.places('flanks', 16, .5): d = unit(V3(0, .85, -.4) + g.normal(0, .15, 3)); T.spot(p - d * .10 * s, .016 * s, MOON_, .95, .5, p + d * .10 * s)
    return QT.beast('v_trial_wolf', 'quad', like='wolf', size=1.0, hide='fur', tone=(2.3, 2.8, 3.8), ears='prick', eyes='white', tail='brush', long=1.12, leg=1.24, gaunt=.85, neck=1.15, blood=.35, extra=moonlit)
@make
def v_trial_walker():
    """A druid stone that has had enough of standing."""
    def slab(T, at, q):
        k, g = q.k, T.g; b = at['hips'][1] - .10 * k; ask = menhir(T, (0, b, 0), at['head'][1] + .55 * k - b, .52 * k, .28 * k, 31, 1500, bone='chest', spiral=.30 * k, top=.72, lean=2); [T.add(put(lump(V3(.20, .09, .16) * k, g, (0, 0, 0), .22, 2), p), 'trial_moss', bone='chest') for p in (ask(V3(.3, at['head'][1] + .5 * k, .05))[0], ask(V3(-.5 * k, at['chest'][1], 0))[0], ask(V3(.5 * k, at['hips'][1] + .2 * k, .1))[0])]
        for s in 'LR':
            a, e, h = at['thigh' + s], at['shin' + s], at['foot' + s]; [T.add(put(lump(V3(r, r * m, r) * k, g, (0, 0, 0), .18, 2, 3), p), st, bone=b_) for p, r, m, st, b_ in (((a + e) / 2, .155, 1.2, 'trial_stone', 'thigh' + s), ((e + h) / 2, .165, 1.15, 'trial_slab', 'shin' + s), (h + V3(0, .02, .05) * k, .19, .55, 'trial_stone', 'foot' + s))]
            a, e, h = at['arm' + s], at['fore' + s], at['hand' + s]; sd = 1 if s == 'L' else -1; o = V3(sd * .30, .0, 0) * k; [T.add(put(lump(V3(r, r * 1.1, r) * k, g, (0, 0, 0), .18, 2, 3), p + o), st, bone=b_) for p, r, st, b_ in ((a, .15, 'trial_slab', 'arm' + s), ((a + e) / 2, .125, 'trial_stone', 'arm' + s), (e, .13, 'trial_slab', 'fore' + s), ((e + h) / 2, .15, 'trial_stone', 'fore' + s), (h + unit(h - e) * .08 * k, .20, 'trial_slab', 'hand' + s))]
            L = [a + o + V3(sd * .02, -.05, .14) * k, (a + e) / 2 + o + V3(0, 0, .13) * k, e + o + V3(0, 0, .14) * k, (e + h) / 2 + o + V3(0, 0, .15) * k]; [T.spot(p, .018 * k, GOLD_, 1., .6, r) for p, r in zip(L[:-1], L[1:])]
        for x, y in ((-.13, .78), (.13, .78)): p = ask(V3(x * k, at['hips'][1] + (at['head'][1] - at['hips'][1]) * 1.32, 1.))[0]; T.spot(p, .075 * k, DARK_, 1., .9); T.spot(p, .036 * k, GOLD_, 1., .6)
    return QB.body('v_trial_walker', tall=1.98, wide=1.25, bulk=.6, gaunt=.2, lean=0, neck=.4, arm=1.02, leg=.74, head='none', skin=('wetstone', (.10, .105, .12)), wears=[('loin', ('dun', (.05, .055, .06)))], blood=.05, extra=slab)
@make
def v_trial_wicker():
    """An effigy that has come down from its pole. It is nearer every time one looks."""
    def man(T, at, q):
        k, g = q.k, T.g; h, c, m = at['hips'], at['chest'], at['head']; C = lambda y: V3(0, y, np.interp(y, [h[1], c[1], m[1]], [h[2], c[2], m[2]])); weave(T, C, lambda y: np.interp((y - h[1]) / (m[1] - h[1]), [-.35, 0, .45, .72, .85], [.20, .25, .34, .30, .16]) * k, h[1] - .16 * k, h[1] + (m[1] - h[1]) * .84, 11, 9, w=.021 * k, bone='chest', gap=(5,))
        weave(T, lambda y: V3(m[0], y, m[2] + .01 * k), lambda y: np.interp((y - m[1]) / k, [-.10, .06, .20, .34], [.12, .19, .19, .07]) * k, m[1] - .10 * k, m[1] + .34 * k, 9, 5, w=.018 * k, bone='head')
        for s in (-1, 1): X = spline([m + V3(s * .08, .28, 0) * k, m + V3(s * .34, .42, .0) * k, m + V3(s * .50, .74, .08) * k, m + V3(s * .36, 1.0, .16) * k], 3); T.add(tube(X, np.linspace(.034, .006, len(X)) * k, 5), 'trial_root', bone='head'); [T.add(tube([X[i], X[i] + V3(s * .12, .20, .05) * k], [.016 * k, .003], 4), 'trial_root', bone='head') for i in (3, 5)]; p = m + V3(s * .075, .10, .175) * k; T.add(lump((.030 * k, .030 * k, .02 * k), g, p, .05, 1), 'q_eye', bone='head'); bell(T, X[-3] - UP * .16 * k, 1.1 * k, cord=.12 * k, bone='head')
        T.r.setdefault('stuffs', {})['q_eye'] = ('horn', (.35, 1., .45), .6); T.add(tube([h + V3(0, .05, 0) * k, c, c + V3(.02, .18, .03) * k], V3(.13, .16, .07) * k, 7), 'sack', bone='chest'); fc = c + V3(.03, .22, .12) * k; T.add(lump(V3(.075, .095, .08) * k, g, fc, .05, 2), 'pallor', bone='chest'); [T.add(lump(V3(.018, .014, .014) * k, g, fc + V3(s * .028, .015, .072) * k, .03, 1), 'pit', bone='chest') for s in (-1, 1)]; T.add(lump(V3(.022, .030, .014) * k, g, fc + V3(0, -.045, .074) * k, .03, 1), 'pit', bone='chest'); T.spot(fc, .14 * k, GORE_, .7, .4, h)
        for s in 'LR':
            sd = 1 if s == 'L' else -1
            for a, b, r0, r1, bn in ((at['arm' + s], at['fore' + s], .085, .070, 'arm' + s), (at['fore' + s], at['hand' + s], .075, .055, 'fore' + s), (at['thigh' + s], at['shin' + s], .115, .090, 'thigh' + s), (at['shin' + s], at['foot' + s], .095, .065, 'shin' + s)): d = unit(b - a); x = unit(np.cross(d, [0, .1, 1.])); y = np.cross(d, x); [T.add(tube([a + (x * math.cos(q) + y * math.sin(q)) * r0 * k, (a + b) / 2 + (x * math.cos(q + .5) + y * math.sin(q + .5)) * (r0 + r1) * .56 * k, b + (x * math.cos(q + 1.) + y * math.sin(q + 1.)) * r1 * k], .017 * k, 4), ('trial_withy', 'trial_withy2')[i % 2], bone=bn) for i, q in enumerate(np.arange(6) / 6 * TAU)]; [p.__setitem__('far', '01') for p in T.P[-5::2]]; m = len(T.P); [T.add(tube([a + (b - a) * t + (x * math.cos(q) + y * math.sin(q)) * (r0 + (r1 - r0) * t) * 1.12 * k for q in np.linspace(0, TAU, 7)], .013 * k, 3, cap=False), 'trial_cord', bone=bn) for t in (.12, .55, .92)]; T.far('0', m)
            a, d = at['hand' + s], unit(at['hand' + s] - at['fore' + s]); T.straw(a - d * .03 * k, d, 9, .36 * k, .020 * k, 'trial_withy', 'hand' + s, open_=.35)
    return QB.body('v_trial_wicker', tall=2.02, wide=.85, gaunt=1., lean=2, neck=1.1, arm=1.18, leg=1.05, head='none', skin=('pit', (.030, .026, .022)), wears=[], feet='none', blood=.2, extra=man)
@make
def v_trial_rider():
    """One of the fair folk, as long as a forearm, on a hare as large as a dog. They are not here for you. You are merely in the way."""
    def up_(T, at, q):
        s, g = q.s, T.g; h = at['head']
        for sd in (-1, 1): p = h + V3(sd * .05, .07, -.05) * s; X = [p, p + V3(sd * .07, .22, -.10) * s, p + V3(sd * .13, .48, -.22) * s, p + V3(sd * .15, .64, -.34) * s]; V = []; 
        for sd in (-1, 1):
            p = h + V3(sd * .05, .07, -.05) * s; X = np.array([p, p + V3(sd * .05, .20, -.08) * s, p + V3(sd * .10, .44, -.20) * s, p + V3(sd * .12, .62, -.34) * s]); w = [.030, .062, .055, .004]; V = np.array([v for x, y in zip(X, w) for v in (x - V3(1, 0, sd * .3) * y * s, x + V3(0, .0, -.02) * s, x + V3(1, 0, -sd * .3) * y * s)]); F = [f for i in range(3) for j in range(2) for a in [i * 3 + j] for f in ((a, a + 1, a + 3), (a + 1, a + 4, a + 3))]; T.add(backed(V, np.array(F)), 'barr_mt_hide', bone='head'); None
        b = (at['chest'] + at['hips']) / 2; top = q.ask(b + UP * 1.)[0]; o = top + UP * .02 * s; bn = 'chest'; K = 1.0 * s
        T.add(put(lathe([(.001, .02), (.13, .02), (.15, -.01), (.10, -.05)], 10), o, (0, 0, 0), (K, K, K * 1.2)), 'trial_red', bone=bn); hip = o + UP * .07 * K; ch = hip + V3(0, .24, .02) * K; hd = ch + V3(0, .17, .03) * K; T.add(tube([hip, (hip + ch) / 2, ch, ch + UP * .07 * K], V3(.060, .050, .066, .022).tolist() if False else np.array([.060, .050, .066, .022]) * K, 7), 'trial_cap', bone=bn); T.add(lump(V3(.055, .072, .060) * K, g, hd, .04, 2), 'pallor', bone=bn); [T.add(lump(V3(.018, .012, .010) * K, g, hd + V3(sd * .024, .008, .052) * K, .02, 1), 'trial_violet', bone=bn) for sd in (-1, 1)]
        for sd in (-1, 1): X = spline([hd + V3(sd * .03, .06, 0) * K, hd + V3(sd * .13, .16, -.02) * K, hd + V3(sd * .10, .32, .03) * K], 2); T.add(tube(X, np.linspace(.013, .003, len(X)) * K, 4), 'bone', bone=bn); T.add(tube([X[2], X[2] + V3(sd * .08, .07, .02) * K], [.007 * K, .001], 3), 'bone', bone=bn); T.add(tube([hip + V3(sd * .04, 0, .01) * K, hip + V3(sd * .15, -.05, .10) * K, hip + V3(sd * .16, -.20, .05) * K, hip + V3(sd * .17, -.22, .12) * K], np.array([.036, .030, .020, .010]) * K, 5), 'trial_cap', bone=bn); T.add(QT.fan(ch + V3(sd * .03, .02, -.05) * K, V3(sd * .75, .55, -.55), V3(.3, .8, 0), .46 * K, .13 * K, 3, .1, 0, .35), 'trial_moon', bone=bn)
        a, b_ = hip + V3(-.16, .10, -.50) * K, hip + V3(-.13, .24, 1.05) * K; T.add(tube([a, b_], [.016 * K, .009 * K], 5), 'trial_withy', bone=bn); T.add(tube([b_, b_ + unit(b_ - a) * .20 * K], [.026 * K, .001], 5), 'trial_violet', bone=bn); T.add(tube([ch + V3(-.06, .02, 0) * K, ch + V3(-.15, -.07, .10) * K, a + (b_ - a) * .48], np.array([.020, .017, .013]) * K, 5), 'pallor', bone=bn); T.add(tube([ch + V3(.06, .02, 0) * K, ch + V3(.13, -.10, .10) * K, ch + V3(.05, -.12, .24) * K, h + V3(0, .02, -.04) * s], np.array([.020, .017, .010, .006]) * K, 4), 'trial_cord', bone=bn); ribbon(T, b_ - UP * .01, .24 * K, 'trial_red', .05 * K, bn)
    return QT.beast('v_trial_rider', 'quad', like='rat', size=2.5, hide='fur', tone=(2.2, 2.1, 2.3), ears='none', eyes='dark', tail='tuft', leg=1.35, long=.80, hump=.35, bulk=1.1, blood=.15, extra=up_)
@make
def v_trial_scale():
    """The scale man. In one pan lies a heart; what he puts into the other, you will see."""
    def beam_(T, at, q):
        k, g = q.k, T.g; c = q(0, 1.54, -.06); L = c + V3(1.02, .16, .0) * k; R = c + V3(-1.02, .02, .0) * k; X = spline([R, c + V3(-.5, .05, -.02) * k, c + UP * .02 * k, c + V3(.5, .11, -.02) * k, L], 3); T.add(tube(X, np.interp(np.linspace(0, 1, len(X)), [0, .5, 1], [.024, .042, .024]) * k, 7), 'trial_bell', bone='chest'); [T.add(tube([p + V3(0, .05, 0) * k, p + V3(s * .07, .10, 0) * k, p + V3(s * .10, .02, 0) * k], .016 * k, 4), 'trial_bell', bone='chest') for p, s in ((L, 1), (R, -1))]
        for i, (p, l) in enumerate(((L, .66), (R, .86))):
            d = p - UP * l * k; [T.add(tube([p, d + V3(math.sin(a) * .20, .02, math.cos(a) * .20) * k], .008 * k, 3), 'rust', bone='chest') for a in (.3, 2.4, 4.5)]; T.add(lathe([(.001, -.05), (.12, -.04), (.20, .0), (.215, .03), (.195, .015), (.10, -.02), (.001, -.03)], 12), 'trial_bell', at=d, size=k, bone='chest')
            if i == 0: T.add(lump(V3(.095, .11, .085) * k, g, d + UP * .07 * k, .12, 2), 'trial_heart', bone='chest'); T.add(tube([d + V3(.02, .15, 0) * k, d + V3(.05, .23, .02) * k], .026 * k, 5), 'trial_heart', bone='chest'); T.spot(d, .16 * k, GORE_, .9, .35, d - UP * .12 * k)
            else: [T.add(put(lump(V3(.05, .042, .046) * k, g, (0, 0, 0), .1, 1), d + V3(x, .03 + y, z) * k), 'trial_moon', bone='chest') for x, y, z in ((-.06, 0, .02), (.05, 0, .05), (0, 0, -.07), (.0, .06, .0))]
        h = at['head']; T.add(tube([h + V3(math.sin(a) * .115, .035 + .01 * math.sin(a * 3), .005 + math.cos(a) * .118) * k for a in np.linspace(0, TAU, 13)], .030 * k, 5, cap=False, flat=.5), 'trial_red', bone='head'); [ribbon(T, h + V3(s * .03, .03, -.12) * k, .42 * k, 'trial_red', .05 * k, 'head') for s in (-1, 1)]; carve(T, q.ask, q(0, 1.18, 0), V3(0, 0, 1.), V3(1., 0, 0), UP, .13 * k, MOON_, .22, 2.2, .010 * k)
    return QB.body('v_trial_scale', tall=2.10, wide=.82, gaunt=1., lean=-3, neck=1.35, arm=1.25, head='long+crown', skin=('pallor', (.42, .43, .46)), wears=[('gown', ('dun', (.110, .118, .160)), dict(long=1.05)), ('stole', ('dun', (.30, .28, .24))), 'cord'], claws=.05, blood=.30, extra=beam_)

# ------------------------------------------------------------------------------------------------ the guardian
@make
def v_trial_alpha():
    """The Moon-Eyed Alpha. One eye is an eye. The other is the moon; that is why there is none in the sky."""
    def moon(T, at, q):
        s, g = q.s, T.g; h = at['head']; e = q.ask(h + V3(.40, .16, .30) * s)[0]; n = unit(V3(.62, .36, .70)); T.add(put(lump(V3(.150, .150, .150) * s, g, (0, 0, 0), .02, 3, 3), e), 'trial_moon', bone='head'); [T.spot(e + unit(n + V3(*v)) * .15 * s, r * s, (.40, .48, .62), .85, .5) for v, r in (((.4, .2, 0), .040), ((-.3, .3, .1), .030), ((.0, -.4, .3), .046), ((.2, -.1, -.4), .026))]; x = unit(np.cross(n, UP)); y = np.cross(x, n); T.add(tube([e + (x * math.cos(a) + y * math.sin(a)) * .150 * s - n * .02 * s for a in np.linspace(0, TAU, 14)], .030 * s, 5, cap=False), 'raw', bone='head'); T.spot(e - UP * .24 * s, .07 * s, GORE_, .85, .4, e - UP * .42 * s)
        for i, (p, n_, b) in enumerate(q.places('back', 74, .5)): d = unit(n_ + V3(0, .12, -.62) + g.normal(0, .12, 3)); l = g.uniform(.22, .52) * s; T.add(tube([p - n_ * .02, p + d * l * .5 + UP * .02, p + d * l], [.018 * s, .011 * s, .001], 3), 'trial_moon' if i % 3 else 'barr_mt_hide', bone=b)
        for p, n_, b in q.places('neck', 40, .5): d = unit(n_ + V3(0, -.1, -.7) + g.normal(0, .14, 3)); T.add(tube([p - n_ * .02, p + d * g.uniform(.24, .46) * s], [.020 * s, .001], 3), 'trial_moon' if g.uniform() < .5 else 'barr_mt_hide', bone=b)
        c = (at['chest'] + at['hips']) / 2                                                     # between the ribs it is light
        for sd in (-1, 1):
            for i in range(5): z = c[2] + (.30 - .13 * i) * s; X = [q.ask(V3(sd * 2, c[1] + y * s, z - .05 * j * s))[0] for j, y in enumerate((.17, .06, -.06, -.16))]; [T.spot(a, .042 * s, (.03, .035, .05), .9, .6, b) for a, b in zip(X[:-1], X[1:])]; [T.spot(a, .022 * s, MOON_, 1., .5, b) for a, b in zip(X[:-1], X[1:])]
        for p, n_, b in q.places('flanks', 5, .9): T.add(tube([p - n_ * .06, p + unit(n_ + V3(0, .4, -.3)) * .62 * s], .012 * s, 4), 'trial_withy2', bone=b); T.spot(p, .06 * s, GORE_, .95, .3, p - UP * .2 * s)                          # those who stood the trial before you, and left this
    return QT.beast('v_trial_alpha', 'quad', like='wolf', size=2.15, hide='fur', tone=(2.6, 3.1, 4.1), ears='prick', eyes='cold', tail='brush', long=1.12, leg=1.22, gaunt=.8, neck=1.2, headsize=1.12, grows=[], blood=.6, guardian=True, extra=moon)
