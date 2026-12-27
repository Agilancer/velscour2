"""The Moth Cathedral: everything of it. Nobody built it: it was spun, over something that had been a church, and it is still being spun. Whoever brings a light brings them all."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickplace import *
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
STUFFS = dict(moth_silk=(P2 + 'hessian_c.webp', 1.3, (1.50, 1.36, 1.10), .55, 0), moth_silk2=(P2 + 'hessian_c.webp', .8, (1.05, .92, .72), .62, 0), moth_thread=((.42, .37, .28), 1, one, .45, 0), moth_felt=(P2 + 'wool_blanket_c.webp', .9, (1.10, .86, .52), .98, 0), moth_dust=((.30, .215, .110), 1, one, .98, 0), moth_rib=((.34, .27, .17), 1, one, .60, 0), moth_stone=(TEX + 'granite_1_c.webp', 1.6, (.62, .72, .92), .88, 0),
    moth_wing=(OWN + 'broadcloth_c.webp', .5, (1.30, .92, .52), .96, 0), moth_wing2=(OWN + 'broadcloth_c.webp', .5, (.70, .50, .32), .96, 0), moth_pale=(OWN + 'broadcloth_c.webp', .5, (2.10, 1.75, 1.15), .96, 0), moth_shell=((.115, .058, .030), 1, one, .30, 0), moth_fur=(P2 + 'wool_blanket_c.webp', .30, (.80, .62, .40), 1.0, 0), moth_wax=((.46, .40, .28), 1, one, .42, 0),
    moth_amber=((1., .56, .17), 1, one, .55, 0), moth_blue=((.055, .20, .46), 1, one, .35, 0), moth_gild=((.40, .27, .095), 1, one, .42, .75), moth_wood=(P2 + 'adzed_beam_c.webp', .9, (.50, .46, .46), .88, 0), moth_skin=(OWN + 'skin_c.webp', .5, (.95, .88, .74), .60, 0)) if 'TEX' in globals() else {}
BLACK, UMBER, DUST, PALE, BLUE, AMBER, GORE_ = (.012, .011, .014), (.060, .034, .020), (.36, .255, .125), (.52, .43, .28), (.050, .19, .44), (.62, .27, .055), (.15, .016, .012)
FORE = [(.10, -.05), (.55, -.09), (1.0, -.06), (.985, .16), (.90, .36), (.72, .53), (.47, .56), (.22, .44), (.03, .20)]; HIND = [(.08, -.06), (.50, -.06), (.80, .06), (.88, .28), (.80, .52), (.62, .72), (.40, .78), (.18, .64), (.02, .30)]

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('moth_a', 'ash', '#62543a #86714a #4a4032 #a8946c', drift=.45, char=.08, bones=.0, crust=.2, prints=.7, over='petals', much=.34, overc='#5a4630', across=3.6, light=.95)
ground('moth_b', 'hide', '#857757 #94835f #786a4e #b8a67c', pieces=7, stitch=1, folds=1., hair=.0, stain=.25, across=3.4, light=.82)
ground('moth_c', 'carpet', '#1e2029 #67522e #284658 #77663f', figure='eyes', big=74, worn=.5, moth=.4, over='ash', much=.15, overc='#7c6a46', across=3.7, light=.80, sat=.80)

# ------------------------------------------------------------------------------------------------ hands
def fan_(M, nu, nv, root, out, down, nn, L, curl, wave=.022):
    """The points of one wing: rows from the root out to its margin."""
    m = spline(np.array(M, float), 6); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(m, axis=0), axis=1))]; s = np.linspace(0, 1, nu + 1) * l[-1]; m = np.column_stack([np.interp(s, l, m[:, i]) for i in (0, 1)]); m[1:-1:2] *= .945; V = []
    for j in range(nv + 1):
        t = (j / nv) ** .85
        for i in range(nu + 1): a, b = m[i] * t; V.append(root + L * (out * a + down * b) + nn * L * (curl * math.sin(math.pi * .82 * t) + wave * (1 if i % 2 else -1) * t))
    return np.array(V)
def vane(T, root, out, down, L, hind=False, stuff='moth_wing', bone=None, n=(10, 4), curl=.08, eye=1., marks=True, blue=True, deep=1., two=True, lead=.010):
    """One wing of a moth. out: where its front edge goes, down: where the rest of it hangs. Dark along the veins, a dark hem, a pale one, and an eye."""
    root = np.asarray(root, float); out = unit(out); down = unit(np.asarray(down, float) - out * (np.asarray(down, float) @ out)); nn = unit(np.cross(out, down)); nu, nv = n; M = [(a, b * deep) for a, b in (HIND if hind else FORE)]; V = fan_(M, nu, nv, root, out, down, nn, L, curl); F = grid(None, nu, nv); T.add(backed(V, F) if two else (V, F, None), stuff, bone=bone); P = lambda i, t: root + (V[nv * (nu + 1) + i] - root) * t + nn * L * curl * .8 * math.sin(math.pi * .82 * t)
    lead and not hind and T.add(tube([P(0, .02), P(1, .55), P(2, 1.)], np.array([1.6, 1.2, .4]) * lead * L, 4), 'moth_shell', bone=bone)
    if marks:
        [T.spot(P(i, .80), .060 * L, UMBER, .80, .95, P(i + 1, .80)) for i in range(1, nu - 1)]; [T.spot(P(i, .93), .050 * L, PALE, .75, .95, P(i + 1, .93)) for i in range(1, nu - 1)]; [T.spot(P(i, .16), .022 * L, UMBER, .75, .9, P(i, .86)) for i in range(1, nu, 2)]; T.spot(P(nu // 2, .06), .15 * L, UMBER, .7, .95)
    if eye:
        c = P(int(nu * (.46 if hind else .52)), .56); r = .165 * L * eye; [T.spot(c, r * k, q, .97, w) for k, q, w in ((1., BLACK, .9), (.78, AMBER if blue else PALE, .85), (.58, BLUE if blue else UMBER, .45), (.30, BLACK, .25))]; T.spot(c + (UP * .15 - out * .12) * r, r * .12, (.8, .82, .8), .9, .2)
    return P
def pair(T, c, face, L, spread=0., fall_=0., stuff='moth_wing', bone=None, eye=1., n=(10, 4), hindof='moth_wing2', side=(1, -1), hindk=.78, marks=True, curl=.08, deep=1.):
    """Four wings about c, opened towards whoever looks along -face. spread: 0 straight out, 1 folded down the back."""
    f = unit(face); X = unit(np.cross(UP, f)); U = np.cross(f, X); c = np.asarray(c, float)
    for s in side: a = math.radians(24 - 84 * spread); o = X * s * math.cos(a) + U * math.sin(a) - f * fall_; b = math.radians(-26 - 50 * spread); h = X * s * math.cos(b) + U * math.sin(b) - f * fall_; vane(T, c - U * .02 * L - f * .015, h, -U * .9 - X * s * .25, L * hindk, True, hindof, bone, n, curl * .7, eye * .9, marks, deep=deep); vane(T, c, o, -U + X * s * .1, L, False, stuff, bone, n, curl, eye, marks, deep=deep)
def moth(T, c, face, L, bone=None, spread=.25, stuff='moth_wing', n=(6, 2), eye=1.):
    """A whole small one, sitting."""
    f = unit(face); X = unit(np.cross(UP + V3(0, 0, .01), f)); U = np.cross(f, X); c = np.asarray(c, float) + f * L * .06; pair(T, c, f, L, spread, .12, stuff, bone, eye, n, marks=False); T.add(tube([c + U * L * .24, c + U * L * .05 + f * L * .05, c - U * L * .42], np.array([.05, .085, .02]) * L, 5), 'moth_fur', bone=bone)
def pupa(T, a, b, r, stuff='moth_shell', bone=None, open_=False, n=10, rings=9, ties=True):
    """Somebody's case: rings, a blunt head, a point. a: where its head is."""
    a, b = np.asarray(a, float), np.asarray(b, float); t = np.linspace(0, 1, rings * 2 + 1); R_ = r * np.interp(t, [0, .10, .32, .60, .88, 1], [.42, .86, 1.0, .80, .36, .06]) * (1 - .10 * (np.arange(len(t)) % 2)); m = tube(a + (b - a) * t[:, None], R_, n); T.add(m, stuff, bone=bone); d = unit(b - a); x = unit(np.cross(d, V3(.1, .2, 1)))
    T.spot(a + (b - a) * .3, r * .9, (.20, .10, .045), .5, .25, a + (b - a) * .75)
    if open_: f = np.cross(x, d); T.spot(a + (b - a) * .12 + f * r * .9, r * .62, BLACK, 1, .95, a + (b - a) * .5 + f * r * .9)
    if ties: [T.add(tube([a + d * r * .2 + x * r * .4 * s, a - d * r * 1.5 + x * r * 1.6 * s - unit(a * 0 + V3(0, 0, .3)) * r * .6], .010, 3), 'moth_thread', bone=bone) for s in (-1, 0, 1)]
def relief(T, f, x0, x1, y0, y1, stuff, tris, nu=210, nv=210, back=-.34, top=None):
    """A wall as a skin: f(x, y) says how far it comes forward. Closed at its sides and on top."""
    X = np.linspace(x0, x1, nu + 1); gx, gy = np.meshgrid(X, np.linspace(0, 1, nv + 1)); h = np.full(nu + 1, float(y1)) if top is None else np.array([top(x) for x in X]); gy = y0 + (h[None] - y0) * gy; Z = f(gx, gy); V = np.stack([gx, gy, Z], -1); cap_ = lambda q, dz, dy: q * [1, 1, 0] + [0, dy, dz]; V = np.concatenate([V, cap_(V[-1:], back * .5, .03), cap_(V[-1:], back, -.12)]); s0, s1 = V[:, :1].copy(), V[:, -1:].copy(); s0[..., 2] = s1[..., 2] = back; V = np.concatenate([s0, V, s1], 1); ny, nx = V.shape[:2]; V = V.reshape(-1, 3); F = grid(None, nx - 1, ny - 1); N = normals(V, F); v, q = thin(V, F, tris); T.add((v, q, None), stuff, fine=(V, N)); return on(V, F)
def lancet(cx, w, ys, ya): return lambda x, y: np.where(y < ya, w * (1 - np.clip((y - ys) / (ya - ys), 0, 1) ** 1.75), -.3) - np.abs(x - cx)
st_ = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
def felt(x, y, seed=0): P = np.column_stack([x.ravel(), y.ravel(), np.full(x.size, seed * .7)]); return (nz(P, 1.4, seed, 2) * .055 + nz(P * [1, .35, 1], 5.5, seed + 3, 2) * .020 - np.abs(nz(P * [2.2, .22, 1], 3.2, seed + 9, 2)) * .035).reshape(x.shape)
def silkfield(arches, seed, deep=.42, drift=.42, more=None):
    """Wall felt with dust, and in every arch a sheet of silk that hangs in folds."""
    def f(x, y):
        z = .02 + felt(x, y, seed)
        for a, cx in arches: d = a(x, y); k = st_(0, .22, d); P = np.column_stack([x.ravel(), y.ravel() * .16, x.ravel() * 0 + seed]); fo = (nz(P, 4.2, seed + 5, 2) * .13 + nz(P, 10, seed + 6, 1) * .045).reshape(x.shape); z = z * (1 - k) + k * (-deep + .16 * np.exp(-(y / 1.1) ** 2) + fo * (.35 + .65 * st_(0, .6, d)) + .10 * st_(3.6, .6, y))
        if more: z = more(x, y, z)
        return z + drift * np.exp(-(np.maximum(y, 0) / .30) ** 1.4) * (1 + .35 * np.sin(x * 2.1 + seed))
    return f
def rib(T, cx, w, ys, ya, z=.07, r=.085, stuff='moth_rib', y0=.0, n=6):
    P = []; [P.append(V3(cx - w * (1 - max(0, (y - ys) / (ya - ys)) ** 1.75), y, z)) for y in (*np.linspace(y0, ys, 4), *np.linspace(ys, ya, 6)[1:])]; P += [q * [-1, 1, 1] + [2 * cx, 0, 0] for q in P[::-1][1:]]; T.add(tube(P, r, n, shape=lambda a, i: 1 + .16 * math.sin(a * 2 + i * 2.2)), stuff)
def strands(T, L, r=.011, stuff='moth_thread', n=3, sag=.10):
    for a, b in L: a, b = np.asarray(a, float), np.asarray(b, float); l = np.linalg.norm(b - a); T.add(tube([a, a * .6 + b * .4 - UP * sag * l * .9, a * .25 + b * .75 - UP * sag * l * .8, b], np.array([1.6, 1., .9, 1.5]) * r, n), stuff)
def candle(T, p, h, r=.030, bone=None): p = np.asarray(p, float); T.add(tube([p, p + UP * h * .6, p + UP * h], [r * 1.25, r, r * .9], 6), 'moth_wax', bone=bone); T.add(tube([p + UP * h, p + UP * (h + r * 1.6), p + UP * (h + r * 3.6)], [r * .30, r * .52, .001], 5), 'moth_amber', bone=bone)
def drift(T, c, r, h=.16, seed=1): V, F, _ = lump((r, h, r * .8), T.g, c, .22, 2, 1.7); T.add((V, F, None), 'moth_dust')
def wings_(T, n, r0, r1, L=(.10, .24), c=(0, 0), y=.02):
    """Wings that were thrown away when they had been worn out."""
    g = T.g
    for i in range(n): a, d = g.uniform(0, TAU), math.sqrt(g.uniform(r0 ** 2, r1 ** 2)); o = V3(math.cos(a * 3.1), g.uniform(-.05, .25), math.sin(a * 3.1)); vane(T, V3(c[0] + math.sin(a) * d, y + g.uniform(0, .03), c[1] + math.cos(a) * d), o, np.cross(UP, o) + UP * g.uniform(-.1, .3), g.uniform(*L), i % 2, ('moth_wing', 'moth_pale', 'moth_wing2')[i % 3], None, (4, 2), .06, .9 if i % 3 == 0 else 0, False, lead=0)
WALL = dict(out=512, S=1024, web=76, blood=.10, light=1.08, relief=1.)

# ------------------------------------------------------------------------------------------------ walls: something had been a church, and has been spun over
@make
def v_moth_wall_a():
    """Two arches, and what hangs in them is not a curtain."""
    T = Thing('v_moth_wall_a', 3, **WALL); g = T.g; A = [(lancet(cx, .90, 2.35, 4.15), cx) for cx in (-1.18, 1.18)]; relief(T, silkfield(A, 11), -2.36, 2.36, -.05, 4.75, 'moth_silk', 1300, top=lambda x: 4.72 + .10 * math.sin(x * 2.4) - .10 * abs(math.sin(x * 5)))
    for cx in (-1.18, 1.18): rib(T, cx, .92, 2.35, 4.17); T.spot((cx, 2.2, -.3), .62, (.13, .12, .13), .70, .9, (cx, 3.3, -.3)); [T.spot((cx + x, .3, -.2), .20, DUST, .8, .98) for x in (-.6, 0, .6)]
    c = V3(0, 3.92, .06); [T.spot(c, r, q, .96, w) for r, q, w in ((.56, UMBER, .95), (.45, DUST, .95), (.34, BLACK, .9), (.27, BLUE, .4), (.12, BLACK, .3))]; T.spot(c + V3(-.09, .10, .03), .035, (.8, .82, .8), .9, .2)
    for x, y, l in ((-.10, 2.9, .46), (.12, 2.65, .42), (.02, 2.2, .50), (-2.2, 3.4, .44), (2.2, 3.1, .48)): pupa(T, (x, y, .14), (x + g.uniform(-.05, .05), y - l, .16), .092, n=8, rings=6)
    [strands(T, [((-2.05 + g.uniform(-.1, .1), y, .08), (-.32, y + g.uniform(-.5, .5), .08)), ((.32, y + g.uniform(-.5, .5), .08), (2.05, y, .08))]) for y in (1.3, 2.1)]; moth(T, (1.05, 1.75, -.22), (0, .1, 1), .34, n=(7, 2)); [T.spot((x, 4.6, 0), .35, DUST, .8, .98) for x in np.linspace(-2.2, 2.2, 7)]; return T
@make
def v_moth_wall_b():
    """The window. What it is glazed with was alive, and has kept its colours."""
    T = Thing('v_moth_wall_b', 5, **{**WALL, 'light': 1.12}); g = T.g; ys, ya = 2.35, 4.35; w = 1.42; a = lancet(0, w, ys, ya); relief(T, silkfield([(a, 0)], 23, deep=.36), -2.36, 2.36, -.05, 4.8, 'moth_silk2', 900, top=lambda x: 4.78 - .10 * abs(math.sin(x * 4.1)))
    V, F = [], []; nu, nv = 14, 16                                                                   # the light behind it
    for j in range(nv + 1):
        y = .72 + (ya - .80) * j / nv; hw = max(.02, w * (1 - max(0, (y - ys) / (ya - ys)) ** 1.75) - .06); V += [(x * hw, y, -.13 + .02 * math.sin(x * 9)) for x in np.linspace(-1, 1, nu + 1)]
    T.add((np.array(V), grid(None, nu, nv), None), 'moth_blue')
    for s in (1, -1): vane(T, (s * .03, 2.35, -.08), (s * .62, 1, 0), (s * .8, -.7, 0), 1.98, False, 'moth_amber', None, (12, 4), .02, 1.15, deep=1.25, lead=.012); vane(T, (s * .03, 2.05, -.09), (s * 1, -.35, 0), (-s * .1, -1, 0), 1.36, True, 'moth_amber', None, (10, 4), .02, 1.05, lead=.012)
    T.add(tube([(0, 3.1, -.02), (0, 2.75, .0), (0, 2.3, .02), (0, 1.75, .01), (0, .80, -.04)], [.05, .12, .14, .12, .02], 8), 'moth_fur'); rib(T, 0, w + .03, ys, ya + .04, r=.105, z=.05); rib(T, 0, w - .16, ys, ya - .30, r=.035, z=-.03)
    [T.add(tube([(s * .03, 3.05, 0), (s * .22, 3.45, .03), (s * .52, 3.62, .02)], [.022, .016, .005], 4), 'moth_shell') for s in (-1, 1)]; T.add(beam((-1.5, .62, .06), (1.5, .62, .06), .30, .16, g, .02, .02), 'moth_stone'); [candle(T, (x, .70, .12), h) for x, h in ((-1.1, .20), (-.95, .11), (1.02, .24), (.86, .14))]; strands(T, [((-2.1, 3.9, .08), (-1.25, 3.0, .1)), ((2.1, 3.7, .08), (1.2, 3.1, .1)), ((-2.0, 1.4, .1), (-1.4, .9, .1))]); [pupa(T, (x, y, .12), (x, y - .44, .15), .085, n=8, rings=6) for x, y in ((-1.95, 3.2), (1.98, 2.9), (1.86, 2.2))]; return T
@make
def v_moth_wall_c():
    """Somebody leaned against the silk to rest. It has grown over him, and he has not stopped pushing."""
    T = Thing('v_moth_wall_c', 7, **{**WALL, 'blood': .3}); g = T.g; a = lancet(0, 1.30, 2.45, 4.25); S = []; cap_ = lambda p, q, r0, r1: S.append((np.array(p, float), np.array(q, float), r0, r1))
    cap_((0, 2.38, -.04), (.02, 2.22, .0), .180, .150); cap_((-.20, 1.92, -.20), (.20, 1.92, -.20), .17, .17); cap_((0, 1.86, -.20), (0, 1.25, -.24), .24, .20); cap_((-.12, 1.2, -.24), (-.16, .55, -.10), .15, .12); cap_((.12, 1.2, -.24), (.22, .60, -.02), .15, .12); cap_((-.27, 1.92, -.16), (-.66, 2.10, .02), .10, .075); cap_((-.66, 2.10, .02), (-.80, 2.52, .16), .075, .055); cap_((.27, 1.92, -.16), (.70, 1.74, .06), .10, .075); cap_((.70, 1.74, .06), (.74, 2.16, .22), .075, .055)
    for x, y, z in ((-.80, 2.52, .16), (.74, 2.16, .22)): [cap_((x + i * .030, y + .02, z), (x + i * .068, y + .20 - abs(i - .5) * .018, z + .06), .026, .018) for i in (-1.5, -.5, .5, 1.5)]; cap_((x - .06, y + .02, z), (x - .15, y + .10, z + .05), .026, .018)
    def body_(x, y, z):
        P = np.stack([x, y], -1); m = np.full(x.shape, -9.)
        for p, q, r0, r1 in S: l = q[:2] - p[:2]; t = np.clip(((P - p[:2]) @ l) / (l @ l + 1e-9), 0, 1); d = np.linalg.norm(P - p[:2] - t[..., None] * l, axis=-1); r = r0 + (r1 - r0) * t; m = np.maximum(m, p[2] + (q[2] - p[2]) * t + np.where(d < r, np.sqrt(np.maximum(r * r - d * d, 0)), -(d - r) * (1.6 if r0 > .12 else 3.4)))
        k = .06; h = np.clip(.5 + .5 * (m - z) / k, 0, 1); z = z * (1 - h) + m * h + k * h * (1 - h); e = lambda cx, cy, rx, ry, dp: dp * np.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2) ** 2); return z - e(-.060, 2.37, .038, .032, .050) - e(.066, 2.37, .038, .032, .050) - e(.008, 2.225, .050, .075, .085) + e(.004, 2.32, .024, .05, .03)
    relief(T, silkfield([(a, 0)], 37, deep=.34, more=body_), -2.36, 2.36, -.05, 4.7, 'moth_silk', 1650, nu=260, nv=250, top=lambda x: 4.68 + .08 * math.sin(x * 3)); rib(T, 0, 1.34, 2.45, 4.28, r=.10)
    for p, r in (((-.060, 2.37, .02), .036), ((.066, 2.37, .02), .036), ((.008, 2.225, .02), .058)): T.spot(p, r, BLACK, .9, .8)
    T.spot((.01, 2.15, .10), .06, GORE_, .8, .4, (.02, 1.6, .06)); [T.spot((x, y, .24), .07, GORE_, .7, .4, (x * 1.02, y - .5, .1)) for x, y in ((-.82, 2.66), (.76, 2.30))]; [T.spot((s * .95, 2.9, -.3), .40, (.13, .12, .13), .6, .9, (s * .85, 1.0, -.3)) for s in (-1, 1)]
    strands(T, [((-.80, 2.6, .2), (-1.9, 3.5, .1)), ((-.66, 2.1, .1), (-1.9, 1.9, .1)), ((.74, 2.2, .26), (1.9, 3.2, .1)), ((.72, 1.8, .15), (1.9, 1.3, .1)), ((0, 2.5, .1), (-.4, 3.9, -.1)), ((0, 2.5, .1), (.5, 3.8, -.1))], .013); [pupa(T, (x, y, .13), (x, y - .46, .15), .09, n=8, rings=6) for x, y in ((-1.9, 2.7), (-1.72, 1.6), (1.86, 2.3))]; moth(T, (.42, 2.95, -.12), (0, .1, 1), .30); moth(T, (-1.85, 4.0, .08), (0, .1, 1), .36); return T

# ------------------------------------------------------------------------------------------------ posts, their stump, what stands out in the dark
def shaft(T, H, R, seed, tris, flutes=8, wind=5.5, foot=.5, head=.5, ragged=0., at=(0, 0), nu=150, nv=210, stuff='moth_silk'):
    """A pier that has been wound round and round: flutes under it, bands of silk over it, dust at its foot."""
    A = np.arange(nu) / nu * TAU; t = np.linspace(0, 1, nv + 1); a, y = np.meshgrid(A, t); g = np.random.default_rng(seed); Hh = H - (ragged * (.5 + .5 * np.sin(a * 3 + seed) * np.sin(a * 5 + 1)) if ragged else 0); y = y * Hh; r = R * (1 + .10 * np.abs(np.cos(a * flutes / 2)) - .03); b = np.sin(y * wind + a * 1. + .8 * np.sin(y * 1.3)); r = r + R * .13 * st_(-.2, .7, b) + R * foot * np.exp(-y / (R * .75)) + R * .28 * np.exp(-((y - .36) / .10) ** 2) + R * head * st_(H - R * 2.4, H, y) ** 2
    P = np.column_stack([np.sin(a).ravel() * 2, y.ravel() * 1.0, np.cos(a).ravel() * 2]); r = r + ((nz(P, 1.5, seed, 2) * .10 - np.abs(nz(P * [1.6, .5, 1.6] + np.column_stack([y.ravel() * .6, 0 * y.ravel(), 0 * y.ravel()]), 4.2, seed + 4, 2)) * .10).reshape(r.shape)) * R; V = np.stack([at[0] + np.sin(a) * r, y - .05, at[1] + np.cos(a) * r], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]); m = len(V); V = np.vstack([V, V[-nu:].mean(0) - UP * .12]); F = np.vstack([F, [(nv * nu + k, nv * nu + (k + 1) % nu, m) for k in range(nu)]]); N = normals(V, F); v, f = thin(V, F, tris); T.add((v, f, None), stuff, fine=(V, N)); return on(V, F)
@make
def v_moth_post_a():
    """A pier. The cases hang on it like fruit, and most of them are full."""
    T = Thing('v_moth_post_a', 13, **WALL); g = T.g; q = shaft(T, 5.7, .40, 3, 1000)
    for i in range(9): a = g.uniform(-1.5, 1.9); y = g.uniform(1.5, 4.6); p, n = q(V3(math.sin(a) * .6, y, math.cos(a) * .6)); l = g.uniform(.38, .60); pupa(T, p + n * .10, p + n * .13 - UP * l, l * .20, open_=i % 4 == 0, n=8, rings=6)
    for a, y in ((.75, 5.0),): p, n = q(V3(math.sin(a) * .6, y, math.cos(a) * .6)); [T.spot(p, r, k, .96, w) for r, k, w in ((.36, UMBER, .95), (.28, DUST, .95), (.21, BLACK, .9), (.165, BLUE, .4), (.075, BLACK, .3))]
    p, n = q(V3(.35, 1.25, .5)); moth(T, p, n, .34, n=(7, 2)); [T.spot((math.sin(a) * .7, .06, math.cos(a) * .7), .30, DUST, .9, .98) for a in np.linspace(0, TAU, 9)]; return T
@make
def v_moth_post_b():
    """A pier with a saint on it. He had stone wings. These are not stone."""
    T = Thing('v_moth_post_b', 17, **WALL); g = T.g; q = shaft(T, 5.5, .36, 9, 700, flutes=6); d = unit(V3(.7, 0, .7)); X = np.cross(UP, d); o = d * .42 + UP * 1.75; C = Clay(.026); f = lambda x, y, z: o + X * x + UP * y + d * z
    C.path([f(0, 0, 0), f(0, .55, .03), f(0, 1.0, .02), f(0, 1.30, 0)], V3(.21, .18, .20, .13), .06); C.egg(f(0, 1.56, .05), .115, None, .05); [C.path([f(s * .20, 1.28, 0), f(s * .24, 1.0, .14), f(s * .03, 1.16, .26)], V3(.075, .065, .05), .05) for s in (-1, 1)]; V, F, N = C.skin(lambda V, N: .020 * nz(V * [1, .22, 1], 9, 4) - .012 * np.abs(nz(V, 5, 8))); v, k = fewer(V, F, 520); T.add((v, k, None), 'moth_silk', fine=(V, N)); [T.spot(f(x, 1.57, .16), .026, BLACK, .9, .8) for x in (-.045, .045)]; T.spot(f(0, 1.49, .16), .034, BLACK, .9, .8)
    T.add(tube([f(0, -.34, -.05), f(0, -.12, .02), f(0, .02, .04)], [.10, .30, .32], 9), 'moth_stone'); pair(T, f(0, 1.12, -.10), d, 1.10, .12, .10, 'moth_wing', None, 1.1, (9, 3)); pupa(T, (-.42, 3.9, .32), (-.45, 3.3, .36), .12, n=8, rings=6); pupa(T, (.12, 4.4, .46), (.12, 3.9, .50), .10, n=8, rings=6); [T.spot((math.sin(a) * .7, .06, math.cos(a) * .7), .28, DUST, .9, .98) for a in np.linspace(0, TAU, 9)]; return T
@make
def v_moth_stub():
    """Torn off as high as a man. The threads that held the rest have not let go of the thought."""
    T = Thing('v_moth_stub', 19, **WALL); g = T.g; shaft(T, 2.2, .40, 15, 800, head=0, ragged=.75, nv=120)
    for i in range(9): a = i / 9 * TAU + g.uniform(-.2, .2); p = V3(math.sin(a) * .38, 1.75 + g.uniform(-.2, .15), math.cos(a) * .38); T.add(tube([p, p + V3(math.sin(a) * .16, .12, math.cos(a) * .16), p + V3(math.sin(a) * .30, -.35 - .3 * (i % 2), math.cos(a) * .30)], [.020, .014, .004], 3), 'moth_thread')
    moth(T, (.30, 1.10, .42), (.5, .2, 1), .36, n=(7, 2)); pupa(T, (-.34, 1.35, .38), (-.40, .85, .44), .11, n=8, rings=6); drift(T, (.35, .02, .55), .42); wings_(T, 5, .5, .9); return T
@make
def v_moth_beyond():
    """Out in the dark: two more piers, and what is stretched between them breathes."""
    T = Thing('v_moth_beyond', 23, **{**WALL, 'out': 384}); g = T.g; shaft(T, 8.2, .46, 21, 520, at=(-1.5, 0), nu=90, nv=120, head=.2); shaft(T, 6.6, .38, 27, 420, at=(1.5, .3), nu=90, nv=110, ragged=.9, head=0); nu, nv = 12, 12; V = []
    for j in range(nv + 1):
        y = .8 + 5.2 * j / nv
        for i in range(nu + 1): u = i / nu; V.append((-1.3 + 2.6 * u, y - .9 * math.sin(math.pi * u) * (j / nv) + .15 * math.sin(u * 9), .5 * math.sin(math.pi * u) * math.sin(math.pi * min(1, j / nv + .15)) + .05 * math.sin(u * 22)))
    T.add((np.array(V), grid(None, nu, nv), None), 'moth_silk2'); T.spot((0, 3.2, .4), .9, DUST, .5, .95); [T.spot((0, 3.7, .45), r, k, .9, .8) for r, k in ((.62, UMBER), (.48, DUST), (.36, BLACK), (.27, BLUE), (.12, BLACK))]; strands(T, [((-1.3, 7.4, 0), (1.3, 5.4, .3)), ((-1.3, 6.4, 0), (1.3, 6.0, .3)), ((-1.9, 5, 0), (-3.4, 3.2, .5))], .022); [pupa(T, (x, y, .3), (x, y - .9, .35), .19, n=8, rings=6) for x, y in ((-.6, 1.9), (.5, 1.6))]; return T
@make
def v_moth_low():
    """The rail one knelt at. Somebody still does."""
    T = Thing('v_moth_low', 29, **{**WALL, 'out': 384}); g = T.g
    f = lambda x, y: .16 + .03 * np.sin(x * 11) + felt(x, y, 5) * .8 + .16 * np.exp(-(np.maximum(y, 0) / .20) ** 1.4) - .10 * st_(0, .10, .13 - np.abs(((x + 1) % .5) - .25)) * st_(.66, .50, y) * st_(.12, .24, y); relief(T, f, -1., 1., -.04, .80, 'moth_silk2', 460, 130, 70, back=-.24); T.add(beam((-1.03, .84, -.02), (1.03, .84, -.02), .44, .10, g, .02, .015), 'moth_wood'); [T.spot((x, .5, .1), .12, (.13, .12, .13), .8, .9) for x in (-.75, -.25, .25, .75)]
    C = Clay(.022); o = V3(.35, 0, .42); C.path([o + V3(0, .18, .12), o + V3(0, .52, .02), o + V3(0, .80, -.18)], V3(.20, .17, .13), .06); C.egg(o + V3(0, .97, -.30), .10, None, .04); C.path([o + V3(0, .14, .10), o + V3(0, .06, .42)], V3(.15, .06), .05); V, F, N = C.skin(lambda V, N: .018 * nz(V * [1, .3, 1], 9, 4)); v, k = fewer(V, F, 380); T.add((v, k, None), 'moth_silk', fine=(V, N)); moth(T, o + V3(.02, .66, .20), (0, .5, 1), .40, n=(7, 2)); candle(T, (-.55, .89, 0), .16); candle(T, (-.70, .89, .04), .09); strands(T, [((-.6, .8, .2), (-.9, .05, .5)), ((.0, .8, .2), (-.15, .02, .55))]); wings_(T, 3, .3, .6, c=(-.6, .5)); return T

# ------------------------------------------------------------------------------------------------ the great window: a rose, and it is spread, and it is not glass
@make
def v_moth_great():
    T = Thing('v_moth_great', 77, out=1024, S=1536, web=72, blood=.10, light=1.10, relief=1.); g = T.g; cy, R = 4.05, 2.85
    for s in (-1, 1):                                                                               # what holds it: two piers and the sill between
        shaft(T, 6.9 if s < 0 else 6.2, .46, 5 + s, 620, at=(s * 3.25, -.1), nu=100, nv=150, ragged=0 if s < 0 else .7, head=0); [pupa(T, V3(s * 3.25 + x, y, .42), V3(s * 3.25 + x * 1.1, y - .75, .50), .16, n=9, rings=7, open_=x > 0) for x, y in ((-.15, 2.6), (.22, 3.5), (.05, 1.7))]
    f = lambda x, y: .22 + felt(x, y, 7) * 1.2 + .5 * np.exp(-(np.maximum(y, 0) / .30) ** 1.4) - .22 * st_(-.05, .25, R - .1 - np.hypot(x, y - cy)); relief(T, f, -3.1, 3.1, -.05, 1.7, 'moth_silk', 620, 170, 80, back=-.5, top=lambda x: 1.55 + .55 * (abs(x) / 3.1) ** 2)
    a = np.linspace(0, TAU, 41); T.add((np.vstack([[0, cy, -.22], np.column_stack([np.sin(a) * R, cy + np.cos(a) * R, a * 0 - .16])]), np.array([(0, i + 1, i + 2) for i in range(40)])[:, ::-1], None), 'moth_blue')
    c = lambda r, w, z, stuff='moth_rib', n=7, lobes=0, k=0: T.add(tube([(math.sin(x) * (r + k * abs(math.sin(x * lobes / 2))), cy + math.cos(x) * (r + k * abs(math.sin(x * lobes / 2))), z) for x in np.linspace(0, TAU, 49)], w, n, cap=False, shape=lambda b, i: 1 + .12 * math.sin(b * 3 + i * 1.9)), stuff); c(R + .06, .20, 0); c(R - .20, .070, .07, 'moth_gild', 5); c(R - .62, .05, -.06, n=5, lobes=10, k=.30)
    for i in range(10): x = (i + .5) / 10 * TAU; d = V3(math.sin(x), math.cos(x), 0); T.add(tube([V3(0, cy, -.10) + d * .3, V3(0, cy, -.08) + d * (R - .3)], .036, 5), 'moth_rib'); T.add(lump(.12, g, V3(0, cy, .04) + d * (R + .10), .2, 1), 'moth_silk')
    for s in (1, -1): vane(T, (s * .10, cy + .30, .06), (s * .80, .60, .10), (s * .4, -.9, 0), 2.62, False, 'moth_wing', None, (14, 6), .075, 1.12, deep=1.10, lead=.016); vane(T, (s * .08, cy - .02, .02), (s * .92, -.38, .10), (-s * .1, -1, .05), 2.28, True, 'moth_pale', None, (12, 5), .06, 1.05, deep=1.0, lead=0)
    T.add(tube([(0, cy + 1.10, .20), (0, cy + .78, .28), (0, cy + .30, .30), (0, cy - .5, .30), (0, cy - 1.2, .26), (0, cy - 1.95, .16)], [.16, .27, .36, .31, .24, .04], 12, shape=lambda b, i: 1 + .07 * math.sin(b * 5 + i * 2)), 'moth_fur'); [T.straw(V3(math.sin(b) * .28, cy + .75 + g.uniform(-.25, .2), .34 + math.cos(b) * .1), (math.sin(b), -.2, 1), 12, .34, .020, 'moth_fur', open_=.8, droop=.3) for b in np.linspace(-1.3, 1.3, 6)]
    T.add(lump((.21, .20, .20), g, (0, cy + 1.22, .30), .06), 'moth_fur'); [T.add(lump((.13, .15, .12), g, (s * .15, cy + 1.25, .40), .02), 'moth_shell') for s in (-1, 1)]
    for s in (-1, 1):                                                                               # feelers: the tracery at its top
        P = spline([(s * .08, cy + 1.38, .32), (s * .45, cy + 1.95, .30), (s * 1.05, cy + 2.30, .22), (s * 1.62, cy + 2.22, .14)], 4); T.add(tube(P, np.linspace(.045, .012, len(P)), 5), 'moth_shell')
        for i in range(2, len(P) - 1): d = unit(P[i + 1] - P[i - 1]); m = np.cross(d, (0, 0, 1)) * s; l = .32 * math.sin(math.pi * i / len(P)); [T.add(tube([P[i], P[i] + (m * x + d * .5) * l], [.018, .004], 3), 'moth_shell') for x in (-1, 1)]
    for s in (-1, 1): [T.add(tube(spline([(s * .2, cy + y, .42), (s * .62, cy + y - .10, .66), (s * .92, cy + y - .5, .44), (s * 1.02, cy + y - .9, .22)], 2), [.055, .05, .045, .04, .03, .022, .010], 5), 'moth_shell') for y in (.35, .02, -.3)]
    for i in range(16): x = g.uniform(-2.5, 2.5); h = g.uniform(.10, .38); candle(T, (x, 1.62 + .5 * (abs(x) / 3.1) ** 2 - .10, .10 + g.uniform(-.1, .14)), h, .042)
    strands(T, [((s * 3.0, y, .1), (s * x, cy + z, .1)) for s in (-1, 1) for y, x, z in ((6.0, 2.0, 2.0), (3.0, 2.6, -.8), (1.9, 1.8, -2.1))], .024); [drift(T, (x, .02, .75), .62, .20) for x in (-2.3, -.7, 1.1, 2.6)]; wings_(T, 12, .6, 3., (.22, .46), (0, .9)); [moth(T, (x, y, .26), (0, .1, 1), .42, n=(7, 2)) for x, y in ((-1.9, 1.15), (.9, .95), (2.3, 1.3))]
    R = turn((-13, 0, 0)).T; o = V3(0, 1.0, 0); T.spots[:] = [[*((V3(*q[:3]) - o) @ R), *((V3(*q[3:6]) - o) @ R), *q[6:]] for q in T.spots]
    for p in T.P: p['V'] = (p['V'] - o) @ R; p['fine'] = p['fine'] and ((p['fine'][0] - o) @ R, p['fine'][1] @ R)
    return T

# ------------------------------------------------------------------------------------------------ four things that stand in the rooms
@make
def v_moth_pew():
    """Two of the congregation. They came for one evening, with candles."""
    T = Thing('v_moth_pew', 31, **{**WALL, 'blood': .15}); g = T.g; T.add(board((-1.25, .46, -.05), (1.25, .46, -.05), .42, .05, g, (0, 1, 0), .02), 'moth_wood'); T.add(board((-1.25, .82, -.34), (1.25, .84, -.34), .52, .05, g, (0, .15, 1), .02), 'moth_wood'); T.add(board((-1.25, .20, .62), (1.25, .20, .62), .26, .05, g, (0, 1, 0), .03), 'moth_wood')
    for s in (-1, 1): T.add(beam((s * 1.22, 0, -.12), (s * 1.22, 1.16, -.30), .56, .08, g, .02, .015), 'moth_wood'); T.add(lathe([(.001, 0), (.10, .03), (.12, .14), (.05, .24), (.001, .27)], 8), 'moth_wood', (s * 1.22, 1.12, -.30))
    C = Clay(.024)
    for x, bow, h in ((-.55, .34, 1.), (.52, .14, 1.08)):
        o = V3(x, 0, .30); C.path([o + V3(0, .42, .02), o + V3(0, .78 * h, .06), o + V3(0, 1.08 * h, .10 + bow * .4)], V3(.23, .20, .19), .07); C.egg(o + V3(0, 1.30 * h - bow * .22, .12 + bow), V3(.115, .14, .125), None, .05); [C.path([o + V3(s * .19, 1.10 * h, .12), o + V3(s * .22, .86 * h, .30), o + V3(s * .03, .98 * h, .46)], V3(.075, .062, .05), .05) for s in (-1, 1)]; C.path([o + V3(0, .45, .0), o + V3(0, .30, .34), o + V3(0, .22, .02)], V3(.22, .19, .15), .08)
    C.path([V3(-.42, .70, .10), V3(0, .60, .02), V3(.40, .72, .12)], V3(.17, .10, .17), .14)                                                                                                                                                   # between the two it has filled
    V, F, N = C.skin(lambda V, N: .022 * nz(V * [1, .22, 1], 8, 4) - .014 * np.abs(nz(V * [1, .6, 1], 5, 8))); v, k = fewer(V, F, 900); T.add((v, k, None), 'moth_silk', fine=(V, N)); T.spot((-.55, 1.20, .62), .06, BLACK, .8, .9); T.spot((.52, 1.36, .40), .055, BLACK, .8, .9)
    strands(T, [((-.55, 1.1, .1), (-1.22, 1.1, -.3)), ((-.4, 1.2, .3), (.42, 1.3, .3)), ((.6, 1.0, .1), (1.22, .9, -.3)), ((-.6, .6, .4), (-1.1, .02, .8)), ((.6, .6, .4), (1.1, .02, .85)), ((-.2, .7, .1), (0, .02, .7))], .013); pair(T, (.52, .98, .10), (0, .25, -1), .78, .35, .06, n=(8, 3)); moth(T, (-.75, .92, .40), (-.6, .4, 1), .32); candle(T, (-.10, .50, .02), .16); candle(T, (.02, .50, -.08), .08); drift(T, (0, .0, .75), .8, .10); wings_(T, 4, .3, 1.0, c=(0, .7)); return T
@make
def v_moth_organ():
    """The organ. When something hatches there is a note less."""
    T = Thing('v_moth_organ', 37, **{**WALL, 'out': 640, 'blood': .15}); g = T.g; f = lambda x, y: .30 + felt(x, y, 13) + .35 * np.exp(-(np.maximum(y, 0) / .25) ** 1.4) + .10 * np.sin(x * 7) * st_(.2, .9, y); relief(T, f, -1.55, 1.55, -.05, 1.30, 'moth_silk2', 420, 130, 70, back=-.55); T.add(beam((-1.62, 1.36, -.05), (1.62, 1.36, -.05), .95, .16, g, .02, .015), 'moth_wood')
    for i in range(11): x = -1.45 + i * .29; u = abs(i - 5) / 5; h = 2.55 - 1.15 * u ** 1.1 + (.35 if i % 5 == 0 else 0); r = .155 - .035 * u; b = V3(x, 1.42, .06 - .10 * u); pupa(T, b + UP * h, b - UP * .05, r, 'moth_shell' if i % 3 else 'moth_rib', None, i in (2, 6, 9), 9, 10, False); [T.spot(b + V3(0, h * .30, r), r * .42, BLACK, .95, .9)]; T.add(tube([b + V3(-r * .7, h * .34, r * .95), b + V3(0, h * .36, r * 1.12), b + V3(r * .7, h * .34, r * .95)], .020, 4), 'moth_gild')
    T.add(tube([(-1.6, 2.85, .20), (-.9, 3.35, .24), (0, 3.78, .26), (.9, 3.35, .24), (1.6, 2.85, .20)], .055, 6), 'moth_rib'); [T.add(tube([(s * 1.6, 1.4, .12), (s * 1.66, 2.2, .16), (s * 1.6, 2.95, .20)], .085, 7), 'moth_rib') for s in (-1, 1)]
    for i in range(20): x = -.80 + i * .084; T.add(beam((x, 1.02, .50), (x, 1.00, .76), .062, .035, g, .004, .003), 'moth_wax' if i % 7 not in (2, 5) else 'moth_shell')                                                                           # keys
    T.add(beam((-.92, .95, .60), (.92, .95, .60), .36, .07, g, .01, .01), 'moth_wood'); [T.pole((s * .86, 0, .70), (s * .86, .93, .66), .05, .045, 'moth_wood', n=6) for s in (-1, 1)]; T.add(board((-.62, .48, 1.25), (.62, .48, 1.25), .34, .05, g, (0, 1, 0), .02), 'moth_wood'); [T.pole((s * .5, 0, 1.25), (s * .5, .46, 1.25), .04, .04, 'moth_wood', n=5) for s in (-1, 1)]
    [T.add(tube(spline([V3(x, .99, .72), V3(x * 1.1, 1.12, .80), V3(x * 1.2, 1.02, .96)], 2), [.030, .034, .030, .026, .016], 5), 'pallor') for x in (-.34, .30)]; [T.spot((x, .98, .80), .09, GORE_, .9, .35, (x, .6, .8)) for x in (-.40, .36)]                          # whoever played has left his hands
    pair(T, (0, 3.35, .30), (0, .1, 1), .92, .05, .06, n=(9, 3)); T.add(tube([(0, 3.62, .30), (0, 3.4, .36), (0, 2.9, .32)], [.05, .10, .02], 7), 'moth_fur'); strands(T, [((-1.6, 2.9, .2), (-2.0, .1, .5)), ((1.6, 2.9, .2), (2.0, .1, .5)), ((-.9, 3.3, .2), (-1.6, 1.4, .4)), ((.9, 3.3, .2), (1.6, 1.4, .4))], .015); [candle(T, (x, 1.44, .34), h) for x, h in ((-1.3, .22), (-1.15, .12), (1.22, .20), (1.36, .10))]; wings_(T, 5, .4, 1.4, c=(0, 1.1)); return T
@make
def v_moth_womb():
    """The one that is nearly done. It is warm, and whatever is in there has noticed you."""
    T = Thing('v_moth_womb', 41, **{**WALL, 'out': 640, 'blood': .2, 'light': 1.12}); g = T.g
    for i in range(4): a = i / 4 * TAU + .55; d = V3(math.sin(a), 0, math.cos(a)); T.add(tube(spline([d * 1.55 - UP * .05, d * 1.50 + UP * 1.2, d * 1.05 + UP * 2.5, d * .30 + UP * 3.35], 3), np.linspace(.13, .07, 10), 7, shape=lambda b, i: 1 + .14 * math.sin(b * 2 + i * 1.7)), 'moth_rib'); [pupa(T, d * 1.45 + UP * y, d * 1.50 + UP * (y - .4), .08, n=7, rings=5) for y in (1.7,)]
    C = Clay(.034); C.path([V3(0, 3.0, 0), V3(0, 2.55, 0), V3(0, 1.9, .02), V3(0, 1.15, .04), V3(0, .55, .02), V3(0, .25, 0)], V3(.20, .46, .66, .62, .34, .12), .12, n=3); C.path([V3(.06, 2.55, .52), V3(-.05, 1.9, .74), V3(.06, 1.2, .74)], V3(.03, .17, .04), .05, -1, n=4); V, F, N = C.skin(lambda V, N: .040 * nz(V * [1, .30, 1] + np.column_stack([V[:, 1] * .5, 0 * V[:, 1], 0 * V[:, 1]]), 5, 4) - .034 * np.abs(nz(V * [1, 2.4, 1], 2.6, 8, 2))); v, k = fewer(V, F, 1000); T.add((v, k, None), 'moth_silk', fine=(V, N))
    T.add(lump((.22, .66, .16), g, (0, 1.88, .46), .08), 'moth_amber'); T.add(tube([(.02, 2.34, .58), (.0, 2.05, .62), (.03, 1.62, .60)], [.05, .075, .03], 7), 'moth_shell'); T.add(lump((.085, .10, .06), g, (.02, 2.38, .60), .05), 'moth_shell'); [T.add(tube([(0, 2.1 - .16 * i, .62), (s * .10, 2.0 - .16 * i, .66), (s * .07, 1.86 - .16 * i, .64)], [.018, .015, .008], 4), 'moth_shell') for i in range(3) for s in (-1, 1)]                          # it sleeps standing up
    strands(T, [(V3(0, 2.9, 0), V3(math.sin(a) * .5, 3.2, math.cos(a) * .5)) for a in np.linspace(0, TAU, 6)[:-1]] + [(V3(math.sin(a) * .55, 1.6, math.cos(a) * .55), V3(math.sin(a) * 1.45, y, math.cos(a) * 1.45)) for a, y in ((.55, 1.0), (2.1, 2.0), (3.7, 1.2), (5.26, .7), (.55, 2.2), (5.26, 2.4))], .022)
    for i in range(15): a = g.uniform(-1.9, 1.9); r = g.uniform(.75, 1.3); candle(T, (math.sin(a) * r, -.02, math.cos(a) * r), g.uniform(.10, .42), .038)
    drift(T, (0, .0, .1), .95, .18); [moth(T, p, n, l, n=(7, 2)) for p, n, l in (((-.55, 1.3, .38), (-1, .1, .7), .40), ((.60, 2.1, .30), (1, .2, .6), .36), ((.2, .85, .56), (.3, -.1, 1), .30))]; wings_(T, 6, .8, 1.6, (.16, .34)); return T
@make
def v_moth_cocoons():
    """Three who are waiting. One has a hand out already."""
    T = Thing('v_moth_cocoons', 43, **{**WALL, 'blood': .2}); g = T.g
    for i, (x, z, h, lean) in enumerate(((-.62, -.05, 2.05, .10), (.10, .22, 1.80, -.05), (.74, -.12, 2.20, -.12))):
        C = Clay(.026); p = lambda a, y, b: V3(x + a + lean * y, y, z + b); C.path([p(0, h * .76, .02), p(0, h * .60, .03), p(0, h * .42, .02), p(0, h * .16, 0), p(0, 0, 0)], V3(.17, .22, .21, .15, .27), .08, n=3); C.cap(p(-.20, h * .735, .02), p(.20, h * .735, .02), .125, .125, .07); C.cap(p(0, h * .80, .02), p(0, h * .84, .04), .075, .085, .04); C.egg(p(0, h * .89, .05), V3(.115, .150, .135), None, .03); C.path([p(0, h * .96, .03), p(.02, h * 1.04, .0), p(-.03, h * 1.12, -.04)], V3(.05, .028, .012), .03); [C.path([p(x * .27, y * h, .02), p(0, y * h + .05, .25), p(-x * .27, y * h + .02, .02)], .030, .02, n=4) for x, y in ((1, .30), (-1, .44), (1, .58))]; [C.path([p(s * .22, h * .70, .10), p(s * .14, h * .56, .25), p(-s * .05, h * .62, .29)], V3(.075, .065, .05), .05) for s in (-1, 1)]; V, F, N = C.skin(lambda V, N: .026 * nz(V * [1, .30, 1] + np.column_stack([V[:, 1] * .6, 0 * V[:, 1], 0 * V[:, 1]]), 6, 4 + i) - .020 * np.abs(nz(V * [1, 2.2, 1], 3.4, 8 + i, 2))); v, k = fewer(V, F, 560); T.add((v, k, None), ('moth_silk', 'moth_silk2', 'moth_silk')[i], fine=(V, N)); q = on(V, F)
        for s in (-1, 1): e, n = q(p(s * .045, h * .885, .4)); T.spot(e, .034, BLACK, .85, .9)
        e, n = q(p(0, h * .825, .4)); T.spot(e, .036 + .02 * (i == 1), BLACK, .9, .9); T.spot(q(p(0, h * .5, .4))[0], .08, GORE_ if i == 1 else DUST, .6, .6, q(p(.02, h * .25, .4))[0])
        if i == 2: A = [p(-.12, h * .52, .20), p(-.26, h * .50, .40), p(-.30, h * .56, .60)]; T.add(tube(spline(A, 3), [.050, .046, .042, .038, .034, .036, .036], 6), 'pallor'); [T.add(tube([A[2], A[2] + V3(w, .03, .07), A[2] + V3(w * 1.7, -.03, .13)], [.017, .014, .005], 4), 'pallor') for w in (-.045, -.015, .015, .045)]; T.spot(A[0], .10, GORE_, .9, .35, A[1])
    strands(T, [((-.45, 1.7, 0), (.05, 1.5, .2)), ((.15, 1.4, .2), (.55, 1.8, 0)), ((-.7, 1.4, 0), (-1.2, .02, .3)), ((.9, 1.5, 0), (1.35, .02, .2)), ((.1, 1.2, .4), (.2, .02, .9))], .015); moth(T, (-.62, 1.15, .30), (-.2, .1, 1), .42, n=(7, 2)); moth(T, (.60, 1.05, .22), (.3, .1, 1), .30); pupa(T, (-1.05, .42, .35), (-1.05, .0, .42), .11, n=8, rings=6); drift(T, (0, 0, .2), 1.0, .12); wings_(T, 4, .5, 1.1, c=(0, .3)); return T

# ------------------------------------------------------------------------------------------------ the stair, the lamps, what stands about
@make
def v_moth_stair():
    """Eight steps of blue stone, and down the middle of them the cloth nobody wove. Four metres wide, four deep, two up; its foot looks ahead."""
    T = Thing('v_moth_stair', 91, **{**WALL, 'out': 512, 'blood': .2}); g = T.g
    def flight(x0, x1, up_, stuff, nu=6, wob=.012, close=True, soft=0.):
        P = [(2.0 + soft, -.10)]
        for k in range(8): z, y = 2 - .5 * k, .25 * k; P += [(z + soft, y + .02), (z + soft + .01, y + .20 + up_), (z - .07 + soft, y + .25 + up_), (z - .42, y + .25 + up_)]
        P += [(-2.0, 2.0 + up_), (-2.0, -.10)]; n = len(P); X = np.linspace(x0, x1, nu + 1); V = np.array([(x, y + (g.normal(0, wob) if 0 < i < n - 2 else 0), z + (g.normal(0, wob) if 0 < i < n - 2 else 0)) for x in X for i, (z, y) in enumerate(P)]); F = [q for j in range(nu) for i in range(n - 1) for a in [j * n + i] for q in ((a, a + n, a + 1), (a + 1, a + n, a + n + 1))]
        if close:
            for j, o in ((0, 1), (nu, -1)): b = len(V); V = np.vstack([V, [(X[j], -.10, z) for z, _ in P]]); F += [q[::o] for i in range(n - 1) for a, c in [(j * n + i, b + i)] for q in ((a, a + 1, c), (a + 1, c + 1, c))]
        T.add((V, np.array(F), None), stuff)
    flight(-2., 2., 0, 'moth_stone'); flight(-.95, .95, .028, 'moth_silk', 5, .014, True, .03)
    for k in range(0, 8, 2): c = V3(0, .25 * k + .14, 2.04 - .5 * k); [T.spot(c, r, q, .9, w) for r, q, w in ((.12, UMBER, .95), (.085, BLUE, .4), (.035, BLACK, .3))]
    for k in range(1, 8, 2): [T.spot((x, .25 * k + .29, 1.75 - .5 * k), .26, DUST, .35, .98) for x in (-.6, .1, .65)]
    for s in (-1, 1):                                                                               # both sides: spun shut, with somebody's case on every other step
        P = [V3(s * 1.86, .25 * t + .16, 2.12 - .5 * t) for t in range(0, 9)]; T.add(tube(P, [.19, .24, .21, .25, .21, .24, .21, .24, .17], 9, shape=lambda b, i: 1 + .12 * math.sin(b * 3 + i * 1.3)), 'moth_silk2')
        for k in (1, 3, 5, 7): x = s * (1.84 + g.uniform(-.04, .04)); y, z = .25 * k + .30, 1.75 - .5 * k; pupa(T, (x, y + .62, z), (x + g.uniform(-.05, .05), y - .06, z), .135, n=9, rings=7, open_=k == 5, ties=False)
        for k in (0, 2, 4, 6): y, z = .25 * (k + 1), 1.75 - .5 * k; [candle(T, (s * (1.42 + u), y, z + v_), h, .036) for u, v_, h in ((0, 0, .22 + .05 * (k % 4)), (-.12, .09, .10), (.05, .13, .14))]; T.spot((s * 1.42, y, z), .20, (.46, .40, .28), .8, .5)
        for k in range(0, 8): z = 1.75 - .5 * k; T.add(tube([(s * 1.98, .25 * (k + 1), z), (s * 2.02, .12 * (k + 1), z + .1), (s * 2.10, .0, z + .14)], .022, 3), 'moth_thread')
    [T.spot((g.uniform(-1.4, 1.4), .25 * k + .27, 1.8 - .5 * k), .20, GORE_, .7, .4) for k in (2, 3)]; moth(T, (.55, 1.32, -.45), (0, 1, .4), .36, n=(7, 2)); return T
@make
def v_moth_lamp_a():
    """A crook, and on it a lamp that was spun and not blown. It has been found."""
    T = Thing('v_moth_lamp_a', 51, out=384, S=1024, web=76, blood=0, light=1.12); g = T.g; T.add(tube(spline([(0, -.02, 0), (.02, .9, 0), (-.03, 1.75, 0), (.05, 2.35, 0), (.30, 2.58, .02), (.50, 2.42, .03), (.46, 2.24, .03)], 3), np.linspace(.055, .026, 19), 6, shape=lambda a, i: 1 + .14 * math.sin(a * 2 + i * 1.9)), 'moth_rib'); [T.add(tube([(0, .42, 0), (math.sin(a) * .18, .16, math.cos(a) * .18), (math.sin(a) * .32, -.01, math.cos(a) * .32)], [.045, .036, .03], 5), 'moth_rib') for a in (.3, 2.4, 4.5)]
    c = V3(.46, 1.88, .03); T.add(tube([c + UP * .33, c + UP * .24, c + UP * .06, c - UP * .14, c - UP * .28], [.03, .13, .185, .15, .03], 9, shape=lambda a, i: 1 + .06 * math.sin(a * 4 + i)), 'moth_amber'); [T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) for y, r in ((.34, .02), (.20, .155), (.02, .196), (-.17, .145), (-.30, .02))], .011, 3), 'moth_silk2') for a in np.linspace(0, TAU, 7)[:-1]]
    for a, y, l in ((.2, .12, .24), (1.9, -.06, .26), (3.6, .10, .22), (5.0, -.10, .25)): d = V3(math.sin(a), .1, math.cos(a)); moth(T, c + d * .18 + UP * y, d, l, stuff='moth_wing2')
    strands(T, [(c + V3(.0, .2, 0), (.02, 1.3, 0)), (c - UP * .28, c - UP * .62 + V3(.05, 0, .02))], .009); drift(T, (.1, 0, .1), .32, .07); wings_(T, 3, .15, .5, (.10, .18), (.3, .05)); T.lamp = [1.88, 0, 0, .46, .03]; return T
@make
def v_moth_lamp_b():
    """On the wall: a case that was hung up in time, with what was in it still alight."""
    T = Thing('v_moth_lamp_b', 53, out=256, S=1024, web=76, blood=0, light=1.12); T.add(tube(spline([(0, .42, .02), (0, .52, .20), (0, .40, .34), (0, .22, .34)], 3), np.linspace(.035, .018, 10), 5), 'moth_rib'); T.add(lathe([(.001, 0), (.10, .0), (.12, .03), (.001, .06)], 8), 'moth_rib', (0, .42, 0), (90, 0, 0)); c = V3(0, -.08, .34); T.add(tube([c + UP * .32, c + UP * .20, c, c - UP * .24, c - UP * .40], [.03, .12, .155, .10, .015], 9), 'moth_amber'); [T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) for y, r in ((.32, .035), (.18, .13), (0, .164), (-.24, .108), (-.40, .02))], .010, 3), 'moth_shell') for a in np.linspace(0, TAU, 7)[:-1]]
    for a, y, l in ((.5, .06, .24), (-1.0, -.12, .22)): d = V3(math.sin(a), .1, math.cos(a)); moth(T, c + d * .15 + UP * y, d, l, stuff='moth_wing2')
    strands(T, [((0, .5, .2), (-.35, .15, .02)), ((0, .5, .2), (.33, .05, .02))], .009); return T
@make
def v_moth_lamp_c():
    """Candles on the floor, and everybody who came to them."""
    T = Thing('v_moth_lamp_c', 57, out=256, S=1024, web=76, blood=0, light=1.12); g = T.g; [candle(T, (math.sin(a) * r, 0, math.cos(a) * r), h, .044) for a, r, h in ((0, 0, .46), (.6, .13, .34), (2.0, .15, .26), (3.4, .14, .38), (4.6, .16, .20), (5.5, .24, .13), (1.2, .27, .10))]; T.add(lathe([(.36, 0), (.30, .035), (.12, .06), (.001, .06)], 11), 'moth_wax'); wings_(T, 8, .28, .62, (.12, .24)); [moth(T, p, n, .24, stuff='moth_wing2') for p, n in (((.10, .22, .20), (.4, .3, 1)), ((-.18, .12, .12), (-1, .3, .3)))]; return T
@make
def v_moth_bait():
    """The bowl. It stands full and cold, because everybody here knows what happens."""
    T = Thing('v_moth_bait', 59, out=384, S=1024, web=76, blood=0, light=1.1); g = T.g; [T.add(tube(spline([(math.sin(a) * .20, 1.02, math.cos(a) * .20), (math.sin(a) * .10, .62, math.cos(a) * .10), (math.sin(a) * .30, .16, math.cos(a) * .30), (math.sin(a) * .42, 0, math.cos(a) * .42)], 3), np.linspace(.040, .030, 10), 5), 'moth_gild') for a in (.4, .4 + TAU / 3, .4 + 2 * TAU / 3)]
    T.add(lathe([(.001, .88), (.18, .90), (.40, 1.06), (.52, 1.26), (.55, 1.27), (.53, 1.30), (.42, 1.20), (.001, 1.16)], 16), 'moth_gild'); T.add(lathe([(.46, 1.225), (.30, 1.245), (.001, 1.25)], 14), 'moth_wax'); [T.add(tube([(math.sin(a) * .54, 1.27, math.cos(a) * .54), (math.sin(a) * .60, 1.08, math.cos(a) * .60), (math.sin(a) * .57, .84, math.cos(a) * .57)], [.035, .030, .006], 4), 'moth_wax') for a in (.2, 1.5, 2.9, 4.1, 5.4)]
    [T.add(lump((.05, .07, .02), g, (math.sin(a) * .53, 1.12, math.cos(a) * .53), 0, 1), 'moth_blue') for a in np.linspace(0, TAU, 7)[:-1]]; [T.spot((math.sin(a) * .54, 1.12, math.cos(a) * .54), .03, BLACK, .95, .3) for a in np.linspace(0, TAU, 7)[:-1]]; wings_(T, 5, .05, .36, (.12, .22), y=1.26); T.add(tube([(0, 1.24, 0), (.01, 1.36, 0)], [.03, .018], 5), 'moth_shell'); wings_(T, 5, .3, .7, (.14, .24)); return T
@make
def v_moth_pupa():
    """As high as a knee, and it turns when one goes by."""
    T = Thing('v_moth_pupa', 61, out=256, S=512, web=70, blood=.1, light=1.1); g = T.g; pupa(T, (.02, .92, .04), (0, .0, 0), .26, n=12, rings=8, ties=False); pupa(T, (.34, .52, .18), (.26, 0, .10), .15, n=9, rings=6, ties=False); T.add(tube([(math.sin(a) * .34, .10 + .05 * math.sin(a * 3), math.cos(a) * .30) for a in np.linspace(0, TAU, 12)], .055, 6, cap=False), 'moth_silk'); strands(T, [((0, .7, .2), (-.42, .02, .3)), ((.05, .7, .2), (.3, .02, .5)), ((0, .7, -.1), (-.35, .02, -.35))], .012); drift(T, (0, 0, 0), .40, .08); return T
@make
def v_moth_skein():
    """What was combed out of the last ones, wound up and put by."""
    T = Thing('v_moth_skein', 63, out=256, S=512, web=70, blood=0, light=1.1); g = T.g; T.add(tube([(0, 0, 0), (0, .20, 0), (0, .40, 0)], [.30, .36, .33], 12, shape=lambda a, i: 1 + .05 * math.sin(a * 9 + i * 3)), 'moth_wood'); T.add(tube([(math.sin(a) * .34, .41, math.cos(a) * .34) for a in np.linspace(0, TAU, 14)], .032, 5, cap=False), 'moth_rib')
    for p, d, r in (((-.12, .50, .08), (1, .3, .2), .15), ((.14, .52, .02), (.2, .2, 1), .15), ((0, .68, -.02), (1, .1, -.5), .14), ((.05, .48, -.18), (.7, .5, .2), .13)): d = unit(d); T.add(tube([np.array(p) - d * .17, np.array(p) - d * .10, np.array(p), np.array(p) + d * .10, np.array(p) + d * .17], np.array([.5, .95, 1., .95, .5]) * r, 9, shape=lambda a, i: 1 + .05 * math.sin(a * 6 + i * 2)), 'moth_silk'); T.add(tube([np.array(p) - d * .25, np.array(p) + d * .25], .022, 5), 'moth_wood')
    strands(T, [((.2, .5, .1), (.46, .02, .3)), ((-.2, .5, .1), (-.42, .02, .25))], .012); moth(T, (0, .22, .36), (0, .1, 1), .24); return T
small('v_moth_books', 'books', '#4a3420 #a89468 #2e2a30', size=1.)
@make
def v_moth_litter():
    """Wings, worn out and thrown away."""
    T = Thing('v_moth_litter', 67, out=256, S=512, web=66, blood=0, light=1.1); wings_(T, 9, 0, .55, (.16, .34)); drift(T, (0, -.02, 0), .42, .05); return T

# ------------------------------------------------------------------------------------------------ the people
MOTHSKIN, PALESKIN = ('corpse', (.42, .35, .26)), ('corpse', (.50, .46, .38)); OCHRE, SILK, UMBR = ('ashwool', (.30, .215, .110)), ('oldlinen', (.46, .40, .30)), ('ashwool', (.090, .058, .038))
def feelers(T, q, k=1., bone='head', n=9, up=.24, out=.20, fwd=.02):
    """Feathers on a forehead: they hear with them."""
    for s in (-1, 1):
        a = q.p(s * .035, .095, .070); P = spline([a, a + V3(s * out * .35, up * .60, .05 + fwd) * k, a + V3(s * out * .95, up * .98, .06 + fwd) * k, a + V3(s * out * 1.5, up * .86, .02 + fwd) * k], 3); T.add(tube(P, np.linspace(.0085, .003, len(P)) * k, 4), 'moth_shell', bone=bone)
        for i in range(1, n): p = P[min(len(P) - 1, 1 + i)]; d = unit(P[min(len(P) - 1, 2 + i)] - P[max(0, i)]) if i < len(P) - 1 else V3(s, 0, 0); m = unit(np.cross(d, V3(0, .2, 1))); l = .105 * k * math.sin(math.pi * min(1, (i + .8) / (n + 1))); [T.add(backed(np.array([p - d * .010 * k, p + d * .010 * k, p + (m * x * l + d * l * .55)]), np.array([(0, 1, 2)])), 'moth_wing2', bone=bone) for x in (-1, 1)]
def eyes_(T, q, r=.034, x=.050, y=.012, z=.082, stuff='moth_shell', k=1.): [T.add(lump(V3(r, r * 1.15, r * .8) * k, T.g, q.p(s * x, y, z), .0, 2), stuff, bone='head') for s in (-1, 1)]; [T.spot(q.p(s * x * .9 + .012, y + .016, z + r), .008 * k, (.75, .78, .8), .9, .1) for s in (-1, 1)]
@make
def v_moth_priest():
    """Two wings for a cope, and he did not have to have them made."""
    def x(T, at, q):
        k = q.k
        for s in (-1, 1): e = q.b.back(s * .10, 1.44) + V3(s * .02, .03, 0) * k; vane(T, e, (s * .62, -.80, -.22), (-s * .5, -.55, -.25), 1.20 * k, False, 'moth_wing', 'chest', (9, 4), .10, 1.15, deep=1.35); vane(T, e + V3(-s * .03, -.16, -.03) * k, (s * .30, -1, -.18), (-s * .9, -.4, -.1), .98 * k, True, 'moth_pale', 'chest', (8, 3), .06, 1., deep=1.0)
        [T.straw(q(math.sin(a) * .15, 1.52, math.cos(a) * .10), (math.sin(a), .25, math.cos(a) + .1), 9, .15 * k, .010 * k, 'moth_fur', bone='chest', open_=.7, droop=.4) for a in np.linspace(0, TAU, 12)[:-1]]; feelers(T, q, k * 1.25); eyes_(T, q, k=k)
    return QB.body('v_moth_priest', tall=2.02, wide=.88, gaunt=.85, neck=1.2, lean=6, head='noseless', wears=[('gown', OCHRE), ('stole', SILK)], R='crook', skin=MOTHSKIN, blood=.35, light=1.25, extra=x)
@make
def v_moth_verger():
    """He has four hands because there is so much to be done, and he does it to whoever stands still."""
    def x(T, at, q):
        k = q.k; [T.add(lump(.013 * k, T.g, q.p(s * a, b, c), 0, 1), 'moth_shell', bone='head') for s in (-1, 1) for a, b, c in ((.026, .035, .096), (.055, .030, .080), (.034, .065, .088), (.066, .062, .062))]
        for i in range(9): a = T.g.uniform(-1.2, 1.2); p = q(math.sin(a) * .17, T.g.uniform(.86, 1.40), math.cos(a) * .15); T.add(tube([p, p + V3(math.sin(a) * .05, -.20, .06) * k, p + V3(math.sin(a) * .06, -.46 - .2 * (i % 3), .05) * k], [.007 * k, .005 * k, .002], 3), 'moth_thread', bone='spine')
        c = q.b.back(0, 1.30) - V3(0, 0, .10) * k; T.add(tube([c + V3(-.22, .06, 0) * k, c + V3(-.13, .03, 0) * k, c, c + V3(.13, -.03, 0) * k, c + V3(.22, -.06, 0) * k], V3(.10, .15, .165, .15, .10) * k, 10, shape=lambda b, i: 1 + .05 * math.sin(b * 7 + i * 2)), 'moth_silk', bone='chest'); T.add(tube([c + V3(-.34, .09, 0) * k, c + V3(.34, -.09, 0) * k], .020 * k, 5), 'moth_wood', bone='chest')
    return QB.body('v_moth_verger', tall=2.28, wide=.72, gaunt=1., neck=1.35, arm=1.26, leg=1.06, lean=15, hump=.5, second='wide', claws=.045, head='eyeless+cowl', wears=[('gown', SILK), 'wraps', 'cord'], R='hook', skin=PALESKIN, blood=.55, light=1.4, extra=x)
@make
def v_moth_eater():
    """What he has swallowed is still burning, and that is the point of it."""
    def x(T, at, q):
        k = q.k; c = q(0, 1.0, .12); C = Clay(.012); C.egg(c, V3(.31, .27, .27) * k, None, .04, bone='spine'); C.egg(c + V3(0, -.12, .05) * k, V3(.33, .21, .27) * k, None, .06, bone='spine'); V, F, N = C.skin(lambda V, N: .006 * nz(V, 9, 3)); v, f = fewer(V, F, 520); T.add((v, f, None), q.stuff((1., .34, .045, .30)), bone='spine', fine=(V, N)); s_ = on(V, F)
        for i in range(6):                                                                              # his ribs in front of the flame
            y = .24 - .085 * i; [T.add(tube([s_(c + V3(x * math.sin(b), y + .05 * math.cos(b), math.cos(b)) * k * .6)[0] for b in np.linspace(1.75, .10, 6)], np.array([.020, .019, .017, .015, .012, .005]) * k, 5), 'moth_shell', bone='spine') for x in (-1, 1)]
        T.add(tube([s_(c + V3(0, y, .6) * k)[0] for y in (.30, .12, -.06)], np.array([.030, .024, .010]) * k, 5), 'moth_shell', bone='spine'); T.spot(c + V3(0, -.06, .30) * k, .20 * k, (1., .54, .15), .9, .3); [T.spot(c + V3(math.sin(b) * .34, .10 * math.sin(b * 3), math.cos(b) * .34) * k, .10 * k, (.36, .11, .025), .75, .5) for b in (1.5, 2.2, -1.5, -2.2)]; T.spot(q.p(0, -.055, .10), .055 * k, (1., .40, .07), .95, .4); feelers(T, q, k * .9, up=.10, out=.26); eyes_(T, q, .030, k=k, stuff='moth_shell'); QB.lights(q.b, c + V3(0, .02, .45) * k, .55 * k, .6)
        for s in (-1, 1): vane(T, q.b.back(s * .11, 1.40) + V3(0, .02, 0), (s * .9, .35, -.35), (0, -1, -.2), .46 * k, False, 'moth_wing2', 'chest', (7, 2), .05, .9)
        [T.straw(q(math.sin(a) * .20, 1.50, math.cos(a) * .12 - .02), (math.sin(a), .3, math.cos(a) - .1), 8, .12 * k, .010 * k, 'moth_fur', bone='chest', open_=.7, droop=.4) for a in np.linspace(1.2, TAU - 1.2, 8)]
    return QB.body('v_moth_eater', tall=1.66, wide=1.34, deep=1.35, gaunt=.05, belly=1., bulk=1.15, neck=.5, arm=1.18, leg=.70, lean=6, claws=.030, head='fat', wears=[('loin', UMBR), 'bracers'], skin=('corpse', (.62, .46, .30)), blood=.5, extra=x, light=1.4, glow=((1., .40, .07), .42, 1.3))
@make
def v_moth_choir():
    """A grub as broad as a bell and no legs worth the word. It has eaten the choir, and the choir has gone on singing."""
    def x(T, at, q):
        g = T.g; segs = [b for b in at if b[:3] == 'seg']; bn = lambda y: max((b for b in segs if at[b][1] <= y - .05), key=lambda b: at[b][1], default=segs[0]); J = [q.names.index(b) for b in segs]; Y = [at[b][1] for b in segs]
        prof = [(.62, -.02), (.80, .05), (.84, .13), (.74, .21), (.79, .29), (.80, .36), (.68, .44), (.74, .52), (.74, .59), (.61, .67), (.67, .75), (.66, .82), (.52, .90), (.58, .98), (.56, 1.05), (.42, 1.13), (.47, 1.20), (.44, 1.27), (.28, 1.36), (.20, 1.42)]; V, F, U = lathe(prof, 20); V = V * (1 + .035 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 5 + V[:, 1] * 3)[:, None] * [1, 0, 1]); W = np.zeros((len(V), len(q.names)))
        for i, y in enumerate(V[:, 1]): j = int(np.clip(np.searchsorted(Y, y) - 1, 0, len(Y) - 2)); u = float(np.clip((y - Y[j]) / (Y[j + 1] - Y[j] + 1e-6), 0, 1)); W[i, J[j]] += 1 - u; W[i, J[j + 1]] += u
        T.add((V, F, U), q.st, bone='*', W=W); [T.spot((math.sin(b) * .78, .06, math.cos(b) * .78), .24, UMBER, .55, .9) for b in np.linspace(0, TAU, 9)]; [T.spot((math.sin(b + y) * R_, y, math.cos(b + y) * R_), .05, (.24, .10, .06), .7, .5) for y, R_ in ((.44, .70), (.67, .63), (.90, .54), (1.13, .44)) for b in np.linspace(0, TAU, 7)[:-1]]
        def singer(p, d, k, bone, open_=1.):
            d = unit(d); X = unit(np.cross(UP, d)); U_ = np.cross(d, X); M = np.array([X, U_, d]); f = lambda a, b, c: p + (V3(a, b, c) * k) @ M; C = Clay(.0082); C.on(bone); C.egg(f(0, .03, -.02), V3(.090, .112, .105) * k, M, .02); C.egg(f(0, -.055 - .03 * open_, .035), V3(.060, .060, .062) * k, M, .025); C.cap(f(0, -.05, -.05), f(0, -.12, -.20), .075 * k, .11 * k, .04); C.cap(f(0, .03, .085), f(0, -.012, .112), .013 * k, .018 * k, .015); C.cap(f(-.055, .050, .070), f(.055, .050, .070), .016 * k, .016 * k, .02); [C.egg(f(s * .038, .022, .098), V3(.025, .020, .030) * k, M, .008, -1) for s in (-1, 1)]; C.egg(f(0, -.066 - .03 * open_, .098), V3(.031, .046 * open_ + .012, .050) * k, M, .010, -1); V, F, N = C.skin(lambda V, N: .0022 * nz(V, 14, 5)); v, h = fewer(V, F, 430); T.add((v, h, None), q.stuff((.50, .42, .32, .55)), bone=bone, fine=(V, N))
            for s in (-1, 1): T.spot(f(s * .038, .020, .085), .024 * k, BLACK, .97, .7)
            T.spot(f(0, -.066 - .03 * open_, .075), .040 * k, (.030, .010, .010), .97, .5); T.spot(f(0, -.10 - .05 * open_, .11), .030 * k, GORE_, .7, .35, f(0, -.20, .10)); [T.add(tube([f(a, -.022, .098), f(a, -.040, .102)], [.007 * k, .003 * k], 4), 'oldtooth', bone=bone) for a in (-.016, 0, .016)]
        for i, (a, y, k, o) in enumerate(((.10, .62, 1.30, 1.), (-.85, .80, 1.18, .7), (.98, .88, 1.22, 1.), (-.18, 1.04, 1.22, .8), (.66, 1.28, 1.12, .6), (-.92, 1.30, 1.15, 1.), (2.35, 1.02, 1.15, 1.))): R_ = np.interp(y, [b for _, b in prof], [c for c, _ in prof]); d = V3(math.sin(a), .10, math.cos(a)); singer(V3(math.sin(a) * (R_ + .05), y, math.cos(a) * (R_ + .05)), d, k, bn(y), o)
        for s in (-1, 1): [T.add(tube([V3(s * .20, y, R_), V3(s * .24, y - .03, R_ + .12), V3(s * .17, y - .09, R_ + .17)], [.050, .034, .006], 5), 'moth_shell', bone=bn(y)) for y, R_ in ((.36, .72), (.20, .76))]
        [T.add(blades(V3(math.sin(b) * R_, y, math.cos(b) * R_), V3(math.sin(b), .3, math.cos(b)), g, 5, .20, .008, open_=.6, droop=.3, r=.02), 'moth_fur', bone=bn(y)) for b, y, R_ in ((1.6, .30, .76), (-1.7, .52, .70), (2.8, .76, .62), (3.9, .30, .76), (1.9, 1.20, .44), (-2.6, .98, .54), (.5, .98, .54))]
    return QT.beast('v_moth_choir', 'worm', upright=True, size=1., tall=.86, thick=1.05, hide='bald', tone=(1.0, .88, .66), head='face', grows=[], blood=.45, eyes='white', light=1.3, extra=x)
@make
def v_moth_flutter():
    """The small ones. They want the light, and you are in the way of it."""
    def x(T, at, q):
        for s, Q in ((1, 'L'), (-1, 'R')):
            a, b = at['wing2' + Q], at['wing3' + Q] if 'wing3' + Q in at else at['wing2' + Q] + V3(s * .3, 0, 0); c = a * .45 + b * .55 + V3(0, .01, -.17) * q.s; [T.spot(c, r * q.s, k, .97, w) for r, k, w in ((.150, BLACK, .9), (.118, AMBER, .8), (.090, BLUE, .4), (.044, BLACK, .3))]; e = b + V3(s * .13, 0, .02) * q.s; T.spot(e, .10 * q.s, PALE, .7, .9, e - V3(0, 0, .30) * q.s)
            if 'hind2' + Q in at: c = at['hind2' + Q] + V3(s * .02, .01, -.16) * q.s; [T.spot(c, r * q.s, k, .97, w) for r, k, w in ((.115, BLACK, .9), (.090, AMBER, .8), (.066, BLUE, .4), (.030, BLACK, .3))]
    return QT.beast('v_moth_flutter', 'flyer', like='moth', size=1.05, span=1.25, deep=1.25, thick=1.15, hide='fur', tone=(1.35, 1.0, .60), eyes='dark', blood=.35, extra=x)
@make
def v_moth_archbishop():
    """There is nobody in the robe. They take turns."""
    def x(T, at, q):
        g = T.g; k = q.k
        for s in (-1, 1):                                                                            # the cope: three wings a side, one over the other, spread behind him like a throne
            e = q.b.back(s * .11, 1.44) + V3(0, .02, 0) * k; vane(T, e + V3(0, .02, -.04) * k, (s * .86, .52, -.40), (s * .3, -1, -.1), 1.02 * k, False, 'moth_wing', 'chest', (11, 4), .08, 1.2, deep=1.15); vane(T, e + V3(0, -.10, -.05) * k, (s * .86, -.35, -.36), (0, -1, -.1), 1.06 * k, True, 'moth_pale', 'chest', (10, 4), .06, 1.1); vane(T, e + V3(-s * .02, -.22, -.03) * k, (s * .42, -1, -.25), (-s * .8, -.5, -.1), .96 * k, True, 'moth_wing2', 'chest', (9, 3), .05, 1.)
            vane(T, q(s * .16, 1.535, .02), (s * .9, -.28, .12), (0, -.6, .9), .36 * k, False, 'moth_pale', 'chest', (7, 2), .10, 1.)                                                                                                               # shoulders
        for row, (y, n, l) in enumerate(((.92, 11, .34), (.66, 13, .36), (.38, 14, .36))):                                                                                                                                                       # and down the robe, sitting
            for i in range(n): a = (i + .5 * (row % 2)) / n * TAU; p, m = q.ask(q(0, y, 0) * [0, 1, 0] + V3(math.sin(a), 0, math.cos(a)) * .9); s = 1 if i % 2 else -1; X = np.cross(UP, m); vane(T, p + m * .012, unit(-UP + X * s * .42 + m * .22), unit(X * -s - UP * .2), l * k * g.uniform(.85, 1.1), i % 2, ('moth_wing', 'moth_pale', 'moth_wing2', 'moth_wing')[i % 4], None, (5, 2), .05, 1. if i % 2 else 0, False, two=False, lead=0)
        for s in (-1, 1): vane(T, q.p(s * .070, .070, .030), (-s * .26, 1, -.02), (s * 1, .15, -.1), .42 * k, False, 'moth_pale', 'head', (7, 3), .16, 1.15, deep=.9); vane(T, q.p(s * .070, .070, -.030), (-s * .26, 1, -.10), (s * 1, .15, -.1), .42 * k, False, 'moth_wing', 'head', (7, 3), -.16, .9, deep=.9)                          # the mitre has folded itself
        T.add(tube([q.p(math.sin(a) * .104, .085, math.cos(a) * .120 - .006) for a in np.linspace(0, TAU, 17)], .016 * k, 5, cap=False), 'moth_gild', bone='head'); feelers(T, q, k * 1.35, up=.13, out=.30); eyes_(T, q, .040, .046, k=k)
        [T.straw(q(math.sin(a) * .17, 1.53, math.cos(a) * .11), (math.sin(a), .3, math.cos(a) + .1), 10, .17 * k, .011 * k, 'moth_fur', bone='chest', open_=.7, droop=.4) for a in np.linspace(0, TAU, 13)[:-1]]
    return QB.body('v_moth_archbishop', tall=2.75, wide=.95, gaunt=.9, neck=1.15, lean=4, arm=1.16, claws=.030, head='jawless', wears=[('robe', UMBR), ('stole', SILK)], R=('crook', 'oldgilt'), skin=MOTHSKIN, boss=True, blood=.45, extra=x)
