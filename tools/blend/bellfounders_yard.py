"""The Bellfounder's Yard: its walls, the great bell half out of its mould, and what stands about where bells are cast with somebody in them. (atelier.py has the words; bellfounders_yard_folk.py has the people.)"""
from atelier import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
A3 = lambda *p: np.array(p, float)
GREEN, PALE, SOOT, GORE, RUN = (.19, .33, .265), (.30, .46, .385), (.030, .028, .026), (.17, .014, .010), (.62, .40, .13)
def heat(V, F, top=1.):
    """How hot what has been poured is, point by point (bake.py paints it): a pool is hottest in its middle and has set along its edge, a stream is hottest on its back."""
    V = np.asarray(V, float); F = np.asarray(F, int); size = np.ptp(V, axis=0); n = np.zeros_like(V); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); [np.add.at(n, F[:, i], c) for i in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    if size[1] < .30 * min(size[0], size[2]): m = (V.min(0) + V.max(0)) / 2; a = np.arctan2(V[:, 0] - m[0], V[:, 2] - m[2]); r = np.hypot(V[:, 0] - m[0], V[:, 2] - m[2]); b = ((a / TAU + .5) * 18).astype(int) % 18; R_ = np.array([r[b == i].max() if (b == i).any() else 0 for i in range(18)]); R_ = np.maximum.reduce([R_, np.roll(R_, 1) * .9, np.roll(R_, -1) * .9]); t = .10 + 1.9 * np.clip(1 - r / (R_[b] + 1e-9), 0, 1)
    else: t = .72 + .28 * n[:, 1]
    return np.column_stack([np.clip(t, 0, 1) * top, V[:, 0] * 0])
def puddle(T, c, r=1., wide=(1., 1.), h=.07, seed=1, n=64, tongues=3, hot=1.):
    """Bronze that has run out and lies there: an outline with bays and tongues, a rounded edge that has set, and drops that jumped out of it."""
    g = np.random.default_rng(seed); a = np.linspace(0, TAU, n + 1)[:-1]; k = 1 + sum(g.normal(0, .085 / math.sqrt(i / 2)) * np.sin(a * i + g.uniform(0, TAU)) for i in range(2, 13))
    for i in range(tongues): b = g.uniform(0, TAU); k += g.uniform(.22, .60) * np.exp(-((np.angle(np.exp(1j * (a - b)))) / g.uniform(.10, .20)) ** 2)
    k = np.r_[k, k[0]]; a = np.r_[a, TAU]; Q = ((1., 0., .06), (1.0, .45, .10), (.965, .86, .26), (.92, 1., .44), (.84, .86, .62), (.62, .74, .84), (.34, .70, .97), (.001, .70, 1.)); c = A3(*c); V = np.vstack([np.column_stack([np.sin(a) * k ** (.3 + .7 * q) * q * r * wide[0], np.full(n + 1, y * h), np.cos(a) * k ** (.3 + .7 * q) * q * r * wide[1]]) for q, y, _ in Q]) + c; t = np.repeat([q[2] for q in Q], n + 1) + .16 * nz(V, 1.6 / r, seed); U = np.column_stack([np.clip(t, .04, 1) * hot, V[:, 0] * 0]); T.add((V, grid(None, n, len(Q) - 1), U, 1), 'molten')
    for i in range(int(4 + 3 * r)): b = g.uniform(0, TAU); q = (np.interp(b, a, k) + g.uniform(.08, .30)) * r; z = g.uniform(.018, .05) * (1 + r * .4); V, F, _ = lathe([(1., 0), (.86, .55), (.45, .85), (.001, .9)], 9); V = V * [z * g.uniform(.8, 1.5), z * .55, z] + c + [math.sin(b) * q * wide[0], 0, math.cos(b) * q * wide[1]]; T.add((V, F, np.column_stack([np.full(len(V), g.uniform(.15, .55) * hot), V[:, 0] * 0]), 1), 'molten')
def pour(T, P, r0=.05, r1=.028, n=9, foot=0., k=5, swell=1.5, hot=1.):
    """A stream that falls: it hangs, it thins out as it goes, it thickens where it lands; foot: how wide the crown of drops down there is."""
    P = spline(P, k); m = len(P); t = np.linspace(0, 1, m); g = T.g; R = (r0 * (1 - t) ** 1.6 + r1 * (1 - (1 - t) ** 1.6)) * (1 + .10 * np.sin(np.arange(m) * 1.3)) * (1 + (swell - 1) * np.clip((t - .90) / .10, 0, 1)); T.add(tube(P, R, n), 'molten')
    if foot:
        for i in range(8): a = i * TAU / 8 + g.uniform(-.3, .3); d = A3(math.sin(a), 0, math.cos(a)); T.add(tube([P[-1] + d * r1, P[-1] + d * foot * .55 + UP * foot * g.uniform(.3, .8), P[-1] + d * foot * g.uniform(.8, 1.3) + UP * foot * g.uniform(.0, .5)], [r1 * .5, r1 * .35, r1 * .10], 5), 'molten')
class Thing(Thing):
    """What cries copper cries it in tongues: a wet edge where the water leaves the metal, and from there thin runs, none as wide or as long as the next, that wander a little, thin out and stop. (A streak from p down to q is written as one spot and becomes that here.)"""
    def add(s, m, stuff, *a, **k):
        if stuff == 'molten' and not (len(m) > 3): m = (m[0], m[1], heat(m[0], m[1]))
        return super().add(m[:3], stuff, *a, **k)
    def spot(s, p, r, c, k=1., rough=.5, q=None):
        if q is None or c not in (PALE, GREEN) or p[1] - q[1] < .28: return super().spot(p, r, c, k, rough, q)
        g = s.g; p, q = A3(*p), A3(*q); L = p[1] - q[1]; o = p * [1, 0, 1]; way = unit(np.cross(UP, unit(o))) if ('post' in s.name or 'grave' in s.name) and np.linalg.norm(o) > .02 else A3(1, 0, 0); b = max(r * 1.25, .05); n = max(2, int(round(r * 34)) + g.integers(0, 2))
        for i in range(n + 2): super().spot(p + way * g.uniform(-b, b) * 1.25 - UP * g.uniform(-.01, .05), g.uniform(.022, .050), GREEN, k * g.uniform(.45, .85), rough)
        for i in range(n):
            a = p + way * g.uniform(-b, b); l = L * (g.uniform(.12, .5) if i else 1.) * g.uniform(.85, 1.1); w = g.uniform(.012, .030) * (1.25 if i == 0 else 1.); m = max(3, int(l / .16)); x = 0.; e = a; pale = c is PALE and g.random() < .55; f = 0.
            for j in range(1, m + 1):
                t = j / m; f = f * .6 + g.normal(0, .010); x += f; z = a + (q - p) * [1, 0, 1] * t + way * x - UP * l * t; w_ = w * (1 - .62 * t) * g.uniform(.75, 1.25)
                if g.random() > .10 + .25 * t: super().spot(e, w_ * 1.5, GREEN, k * (.80 - .62 * t), rough, z); (super().spot(e, w_ * .75, PALE, k * .75 * (1 - t / .5), rough, z) if pale and t < .5 else None)
                e = z
        return s
# ------------------------------------------------------------------------------------------------ the words of this yard
BELL = [(.90, .0), (.955, -.012), (1.0, .02), (1.005, .075), (.965, .125), (.885, .245), (.795, .42), (.715, .66), (.655, .92), (.612, 1.14), (.585, 1.30), (.560, 1.385), (.500, 1.455), (.36, 1.495), (.001, 1.505)]
BORE = [(.001, 1.40), (.40, 1.385), (.50, 1.28), (.555, 1.05), (.60, .80), (.665, .55), (.745, .34), (.83, .17), (.90, .0)]
def ringed(P, at_, up_, w=.030):
    """A moulding round a bell: a raised band at that height of the outline."""
    out = []
    for (r0, y0), (r1, y1) in zip(P[:-1], P[1:]):
        out.append((r0, y0))
        for y in sorted(at_):
            if min(y0, y1) + w < y < max(y0, y1) - w: f = lambda q: r0 + (r1 - r0) * (q - y0) / (y1 - y0); out += [(f(y - w), y - w), (f(y - w * .5) + up_, y - w * .5), (f(y + w * .5) + up_, y + w * .5), (f(y + w), y + w)]
    return out + [P[-1]]
def bell(T, c, R, H=1.0, rot=(0, 0, 0), stuff='patina', bone=None, n=22, bands=(.20, .56, 1.22), clap=True, crown=True, inside='bellin', shape=None, cut=None, clapper='oldbronze', swing=0., lite=False):
    """A bell. c: the middle of its mouth, R: how wide the mouth is (radius), H: how tall for its width. rot turns it about the mouth. shape(V) bends the metal; cut(V) says which of its points are still there. Gives back q(x, y, z): a place in the bell's own measure (mouth radius 1) out in the world."""
    M = turn(rot); q = lambda *p: (np.array(p, float) * [1, H, 1] * R) @ M.T + np.array(c, float); g = T.g
    for P, s in ((ringed(BELL[::2] + BELL[-1:] if lite else BELL, bands, .022), stuff), (BORE[::2] if lite else BORE, inside)):
        V, F, _ = lathe(P, n); V = V if shape is None else shape(V)
        if cut is not None: u, F = hem(V, F, cut(V)); V = V[u]
        T.add((V * [1, H, 1] * R @ M.T + np.array(c, float), F, None), s, bone=bone)
    if crown:                                                              # the crown: six loops of bronze and what goes through them
        for k in range(1 if lite else 3): a = k * math.pi / 3; d = A3(math.sin(a), 0, math.cos(a)); T.add(tube([q(*(d * .30 + UP * 1.47)), q(*(d * .29 + UP * 1.66)), q(*(d * .15 + UP * 1.80)), q(*(d * -.15 + UP * 1.80)), q(*(d * -.29 + UP * 1.66)), q(*(d * -.30 + UP * 1.47))], .052 * R, 6), stuff, bone=bone)
        T.add(tube([q(0, 1.48, 0), q(0, 1.84, 0)], .075 * R, 7), stuff, bone=bone)
    if clap: d = A3(math.sin(swing), -math.cos(swing), 0); o = A3(0, 1.36, 0); T.add(tube([q(*(o + d * t)) for t in (0, .5, 1.02, 1.12, 1.24, 1.38, 1.46, 1.62)], np.array([.030, .034, .045, .10, .135, .10, .040, .036]) * R, 5 if lite else 8), clapper, bone=bone)
    return q
def reach(T, P, c, M=np.eye(3), k=1., stuff='flesh', bone=None, tris=300, gaunt=.75, **h):
    """An arm with a hand on it, by its shoulder, its elbow and its wrist. The palm looks down in its own measure (metres of a man); M, k and c put it into the world. The fingers bend round whatever is under them (curl)."""
    from flesh import Clay, armof, hand, fewer
    C = Clay(); at = {n + 'L': np.array(p, float) for n, p in zip(('arm', 'fore', 'hand'), P)}; armof(C, at, 'L', gaunt); hand(C, at, 'L', **{'curl': .5, **h}); V, F, N = C.skin(); v, f = fewer(V, F, tris, np.clip(1 - np.linalg.norm(V - at['handL'], axis=1) / .22, 0, .8)); q = lambda V: V * k @ M.T + np.array(c, float); T.add((q(v), f, None), stuff, bone=bone, fine=(q(V), N @ M.T)); return q
def somebody(T, J, c, M=np.eye(3), k=1., stuff='flesh', bone=None, tris=2200, mirror=(), **m):
    """A whole person put where he is wanted: J the joints in metres of a man (keep the neck under .9), M, k and c put him into the world. Gives back q: a place near him, out in the world, and the finder for his face."""
    from flesh import man
    n0 = len(T.P); at = {b: np.array(p, float) for b, p in J.items()}
    for b in ('hips', 'spine', 'chest', 'neck', 'head'): assert b in at
    r = man(T, at, tris=tris, stuff=stuff, k=1., **{'claws': 0, **m}); q = lambda V: np.asarray(V, float) * k @ M.T + np.array(c, float)
    for p in T.P[n0:]: p.update(V=q(p['V']), bone=bone, W=None, fine=None if p['fine'] is None else (q(p['fine'][0]), p['fine'][1] @ M.T)); p.pop('full', None)
    return q, (lambda *a: q(r.p(*a))) if r.p else None
def frame3(z, y):
    """The three directions of somebody who looks along z with his crown towards y, as columns."""
    z = unit(z); x = unit(np.cross(y, z)); return np.array([x, np.cross(z, x), z]).T
def slab(T, x0, x1, y0, y1, z=0., stuff='yardbrick', nu=8, nv=8, amp=.012, d=.30, top=None, hole=None, seed=3):
    """A piece of wall: its face, its two ends and its top. top(x): where it stops; hole(x, y) -> how far the face stands back there."""
    X, Y = np.linspace(x0, x1, nu + 1), np.linspace(0, 1, nv + 1); V = np.array([(x, y0 + (((y1 if top is None else top(x)) - y0) * y), z) for y in Y for x in X]); V[:, 2] += amp * nz(V, 1.7, seed) - (0 if hole is None else np.array([hole(a, b) for a, b, _ in V])); F = grid(None, nu, nv); T.add((V, F, None), stuff); E = lambda i: V[i]
    L = [np.arange(nv + 1) * (nu + 1), nv * (nu + 1) + np.arange(nu + 1), (np.arange(nv + 1) * (nu + 1) + nu)[::-1]]
    for e in L: a = V[e]; b = a - [0, 0, d]; m = len(a); T.add((np.vstack([b, a]), grid(None, m - 1, 1), None), stuff)
    return on(V, F)
def bricks(T, P, stuff='yardbrick', s=(.24, .075, .115), turn_=8, k=5):
    """Loose bricks: k of them are made, all others are those again."""
    n0 = len(T.P); g = T.g
    for i, (p, ry) in enumerate(P):
        rot = (g.uniform(-turn_, turn_), ry + g.uniform(-turn_, turn_), g.uniform(-turn_, turn_))
        if i < k: V, F, U = beam((-s[0] / 2, 0, 0), (s[0] / 2, 0, 0), s[2], s[1], g, bow=0, nick=.004, seg=9, twist=0); T.add(put((V, F, U), p, rot), stuff); T.P[-1].update(b0=np.array(p, float), rot=rot)
        else: j = n0 + i % k; b = T.P[j]; R = turn(rot) @ turn(b['rot']).T; T.P.append(dict(V=(b['V'] - b['b0']) @ R.T + np.array(p, float), F=b['F'], U=b['U'], stuff=stuff, bone=None, fine=None, W=None, like=j, R=R))
def flash(T, x0, x1, y, z, drop=.34, over=.34, stuff='sheet', n=14, seed=1):
    """Copper folded over the top of a wall, and its hem eaten away: this is where all the green comes from."""
    g = np.random.default_rng(seed); X = np.linspace(x0, x1, n + 1); D = drop * (1 + .35 * nz(np.column_stack([X * 2.3, X * 0, X * 0 + seed]), 1.4, seed)) * np.where(g.random(n + 1) < .16, .45, 1); V = np.array([(x, y + .02 + .015 * math.sin(x * 7), z - over) for x in X] + [(x, y + .055, z - .02) for x in X] + [(x, y + .03, z + .055) for x in X] + [(x, y - d * .55, z + .050 + .012 * math.sin(x * 9)) for x, d in zip(X, D)] + [(x, y - d, z + .075 + .02 * math.sin(x * 5 + 1)) for x, d in zip(X, D)]); T.add((V, grid(None, n, 4), None), stuff)
    for x, d in list(zip(X, D))[1::2]: L = g.uniform(.7, 2.6); T.spot((x, y - d, z + .02), g.uniform(.05, .12), PALE if g.random() < .5 else GREEN, g.uniform(.55, .85), .8, (x + g.normal(0, .03), y - d - L, z + .02))
def drip(T, p, L=.3, r=.018, stuff='molten', end='bronze', n=6):
    """A thread of bronze that runs over an edge, and what has set at its foot."""
    p = np.array(p, float); g = T.g; P = [p, p + [0, -L * .12, .025], p + [g.normal(0, .006), -L * .5, .032], p + [g.normal(0, .01), -L, .034]]; T.add(tube(spline(P, 2), np.linspace(r * 1.25, r * .8, 7), n), stuff)
def trough(T, P, w=.13, stuff='fired', hot=True, t=.045, h=.12, fall_=None):
    """A launder: a gutter of burnt clay along P, and in it the bronze, thin as a thread."""
    P = np.array(P, float); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, UP); s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; S_ = [(-w - t, 0), (-w - t, h), (-w, h + .01), (-w * .72, h * .30), (0, h * .16), (w * .72, h * .30), (w, h + .01), (w + t, h), (w + t, 0), (-w - t, 0)]; g = T.g; V = np.array([p + si * (x * g.normal(1, .02)) + UP * (y - h * .5) for p, si in zip(P, s) for x, y in S_]); T.add((V, grid(None, len(S_) - 1, len(P) - 1)[:, ::-1], None), stuff)
    if hot: r = np.array([.46 + .16 * math.sin(i * 1.9) for i in range(len(P))]) * w; V = np.array([p + si * x * q + UP * (h * -.5 + h * .16 + .020 + (.016 if x == 0 else .008 if abs(x) < 1 else -.006)) for p, si, q in zip(P, s, r) for x in (-1.25, -.7, 0, .7, 1.25)]); T.add((V, grid(None, 4, len(P) - 1)[:, ::-1], np.column_stack([np.tile([.22, .62, 1., .62, .22], len(P)) + .10 * nz(V, 2.2, 5), V[:, 0] * 0]), 1), 'molten')
def heap(T, c, r, h, stuff='castsand', n=18, m=5, seed=1, rough=.16, slope=1.2):
    """Something tipped out: sand, ore, ash. r: how wide (one or two radii)."""
    rx, rz = np.broadcast_to(r, 2); V, F, U = lathe([(t, (1 - t ** slope)) for t in np.linspace(1, 0.001, m + 1)], n); V = V * [rx, h, rz]; k = 1 + rough * nz(V + [seed, 0, 0], 2.2 / max(rx, rz) + .6, seed); V = V * k[:, None]; V[: n + 1, 1] = -.04; T.add((V + np.array(c, float), F, None), stuff); return on(V + np.array(c, float), F)
def shell(T, M, c, R, H=1., y=(.04, 1.5), a=(-1.6, 1.6), n=22, m=9, th=.12, seed=2, stuff='fired', inner='loam', torn=.10, bore=1.04):
    """A piece of a bell's mould: burnt clay with the bell's own shape inside it, broken off all round. a: from which angle to which (0 is ahead), M: how it is turned."""
    ys = np.linspace(*y, m + 1); rr = np.interp(ys, [b[1] for b in BELL], [b[0] for b in BELL]); A = np.linspace(*a, n + 1); g = T.g; I, O = [], []
    for j, (yy, r) in enumerate(zip(ys, rr)):
        for i, x in enumerate(A): e = min(i, n - i, j * 1.4, (m - j) * 1.4); k = torn * nz(np.array([[x * 2.4, yy * 3, seed]]), 1.6, seed)[0] * (e < 1.5) * 2.2; xx = x + k * (1 if i in (0, n) else 0); y2 = yy + k * (1 if j in (0, m) else 0); I.append((math.sin(xx) * r * bore, y2, math.cos(xx) * r * bore)); u = r * bore + th * (1 + .22 * nz(np.array([[xx * 1.8, yy * 2.2, seed + 3]]), 1.5, seed)[0]); O.append((math.sin(xx) * u, y2, math.cos(xx) * u))
    I, O = (np.array(q) * [1, H, 1] * R @ M.T + np.array(c, float) for q in (I, O)); F = grid(None, n, m); T.add((O, F, None), stuff, fine=(O, normals(O, F))); T.add((I, F[:, ::-1], None), inner); w = n + 1; e = [*range(n)], [*range(m)]; E = [(i, i + 1) for i in e[0]] + [(m * w + i + 1, m * w + i) for i in e[0]] + [((j + 1) * w, j * w) for j in e[1]] + [(j * w + n, (j + 1) * w + n) for j in e[1]]; V = np.vstack([O, I]); o = len(O); T.add((V, np.array([f for u, v in E for f in ((v, u, u + o), (v, u + o, v + o))]), None), 'clayskin'); return O, I


# ------------------------------------------------------------------------------------------------ the great thing
@make
def v_bell_twelfth():
    """The twelfth. Eleven came out clean. This one split its mould when they broke it, fell over, and lies as it fell, with its mouth to the door; what is left in it has not gone cold, and whoever was in there has got as far as the rim."""
    T = Thing('v_bell_twelfth', 5, sat=.92, light=1.06, blood=.16, S=1024, out=1024, scale=2.6, keeps=(.52, .24), glow=((1., .68, .26), .5, 0.35)); g = T.g; R = 2.95; c = A3(.45, 3.10, 1.55); d = unit([.52, .27, .81]); M = towards([0, -1, 0], d); rx = np.degrees(0); W = lambda *p: np.array(p, float) * R @ M.T + c
    # the bell itself: a crack from the lip up, and a scale missing where it hit the floor
    for P, s in ((ringed(BELL, (.21, .50, .58, 1.20), .020), 'greenbell'), (BORE, 'bellin')):
        V, F, _ = lathe(P, 40); a = np.arctan2(V[:, 0], V[:, 2]); k = np.exp(-((a - .95 - .10 * np.sin(V[:, 1] * 9)) / .045) ** 2) * sst(.95, .1, V[:, 1]); V = V * (1 - .10 * k[:, None] * [1, 0, 1]); u, f = hem(V, F, ~((k > .55) & (V[:, 1] < .80))); T.add((V[u] * R @ M.T + c, f, None), s)
    for k in range(3): a = k * math.pi / 3; e = A3(math.sin(a), 0, math.cos(a)); T.add(tube([W(*(e * x + UP * y)) for x, y in ((.30, 1.47), (.29, 1.68), (.15, 1.82), (-.15, 1.82), (-.29, 1.68), (-.30, 1.47))], .16, 7), 'greenbell')
    # what has not gone cold: it still comes down the low side, thin, and spreads over the lip
    dn = unit(-UP - d * (-UP @ d)); s_ = np.cross(d, dn); O = W(0, 0, 0); V = []
    for i, y in enumerate(np.linspace(1.30, .02, 29)):
        w = (.045 + .16 * (1 - y / 1.3) ** 3) * (1 + .22 * math.sin(i * .85) + .10 * math.sin(i * 2.1)); r_ = np.interp(y, [q[1] for q in BORE[::-1]], [q[0] for q in BORE[::-1]]) - .012; e = .10 * math.sin(i * .4)
        for x in (-w - .02, -w * .5, w * .5, w + .02): V.append(O + (dn * math.cos(x + e) + s_ * math.sin(x + e)) * R * (r_ - (.012 if abs(x) < w else -.02)) - d * y * R)
    T.add((np.array(V), grid(None, 3, 28)[:, ::-1], None), 'molten')
    for x, L in ((-.13, .8), (.02, 1.5), (.17, .5)): p = O + (dn * math.cos(x) + s_ * math.sin(x)) * R; pour(T, [p - d * .10 - dn * .22, p + d * .10 - dn * .05, p + d * .17 + dn * .10, A3(p[0] + .2 * x, .30, p[2] + .24), A3(p[0] + .3 * x, .05, p[2] + .36 + .2 * L)], .10, .055, 10, foot=.16)
    puddle(T, (O[0] + dn[0] * R + .10, .015, O[2] + dn[2] * R + 1.20), .84, (1.12, .80), .085, seed=5, n=84, tongues=4)
    # whoever is in it: they have got as far as the rim, and hold on to it from inside
    for i, x in enumerate((-2.72, -2.36, -1.92, -1.50, -1.08, .98, 1.40, 1.72, 2.18, 2.52, 3.02)): o = dn * math.cos(x) + s_ * math.sin(x); y = g.normal(0, .10); reach(T, [(.03, .17, -.62 - .1 * y), (.10 * (-1) ** i, .185, -.33), (.0, .078, -.035)], O + o * R * .955 - d * .03, frame3(d + s_ * y * .5, -o), 3.0 * g.uniform(.92, 1.08), 'oldbronze' if i % 3 else 'bronze', tris=260, curl=1.25, splay=.3, long=1.25)
    # and one that got both arms and his face out before it set
    J = dict(hips=(0, .20, -.70), spine=(0, .25, -.58), chest=(0, .38, -.36), neck=(0, .54, -.17), head=(0, .625, -.10), armL=(.205, .45, -.21), foreL=(.39, .27, -.05), handL=(.34, .045, .16), armR=(-.205, .50, -.20), foreR=(-.33, .55, .06), handR=(-.27, .66, .30), clavL=(.07, .48, -.2), clavR=(-.07, .48, -.2))
    q, fp = somebody(T, J, O + dn * R * .80 - d * .42 + s_ * .35, frame3(d + s_ * -.12, -dn), 2.75, 'oldbronze', tris=2300, legs='', gaunt=.95, head=dict(mouth=1.0, gaunt=1., ears=(1, 1)), hands=dict(curl=.45, splay=.5))
    for x in (-.030, .030): T.spot(fp(x, -.001, .078), .055, (1., .68, .26), 1., .5)
    T.spot(fp(0, -.080, .080), .085, (1., .68, .26), 1., .5); T.spot(q((0, .30, -.30)), .5, RUN, .5, .4)
    # the mould it broke out of: burnt clay a hand thick, with bands of iron round it that did not hold
    dl = M.T @ dn; a0 = math.atan2(dl[0], dl[2]); shell(T, M, c, R, y=(.16, 1.42), a=(a0 - 1.75, a0 + 1.35), n=20, m=7, th=.17, seed=4, torn=.12); shell(T, M, c, R, y=(.62, 1.46), a=(a0 + 1.55, a0 + 3.05), n=10, m=5, th=.17, seed=7, torn=.16)
    for y, r_ in ((.44, .99), (.98, .85)): P = [W(math.sin(x) * r_, y, math.cos(x) * r_) for x in np.linspace(a0 - 1.95, a0 + 1.55, 16)]; P[-1] = P[-1] + d * .5 - UP * -.4; P[0] = P[0] + d * .45; T.add(tube(P, .055, 4, flat=.45), 'rust')
    # the gantry that was to lift it, and the chain that did not
    for z in (-1, 1):
        q = c + A3(-.4, 0, -1.9) + A3(d[2], 0, -d[0]) * z * 3.75; q[1] = 0; b = A3(d[0], 0, d[2])
        for e in (-1, 1): T.beam(q + b * e * 1.25 - UP * .2, q + b * e * .14 + UP * 7.75, .30, .28, 'yardoak', seg=1.4)
        T.beam(q + b * -.95 + UP * 2.3, q + b * .95 + UP * 2.3, .20, .18, 'yardoak', seg=1.2)
        if z < 0: top0 = q + UP * 7.55
        else: T.beam(top0 - A3(d[2], 0, -d[0]) * .5, q + UP * 7.60 + A3(d[2], 0, -d[0]) * .5, .36, .38, 'yardoak', seg=1.2, bow=.006); mid = (top0 + q + UP * 7.55) / 2
    for o in (-.55, .55): x = A3(d[2], 0, -d[0]) * o; T.coil(mid + x, A3(d[2], 0, -d[0]), .27, 2, .055, stuff='bellrope'); T.add(tube([mid + x + b * .2, mid + x * 1.4 + b * .25 - UP * 1.2, mid + x * 1.7 + b * .32 - UP * (2.1 if o > 0 else 1.5)], .050, 5), 'bellrope')
    T.add(tube([mid + b * .1 - UP * .1, W(0, 1.84, 0)], .06, 5, shape=lambda a, i: 1 + .3 * (i % 2)), 'rust')
    # where it lies: the pit's black sand thrown up round it, the bricks of the pit, wedges that somebody still tried
    heap(T, c * [1, 0, 1] - b * 3.8, (3.7, 3.6), .80, n=26, m=4, seed=3); heap(T, c * [1, 0, 1] + b * .5 + A3(d[2], 0, -d[0]) * -3.3, (1.3, 1.1), .55, n=12, m=3, seed=8)
    for i in range(6): a = -1.2 + i * .52; p = c * [1, 0, 1] - b * 1.4 + A3(math.sin(a + 3.6), 0, math.cos(a + 3.6)) * 4.05; T.beam(p - UP * .1, p + UP * g.uniform(.5, 1.25) + g.normal(0, .05, 3), .55, .40, 'yardbrick', seg=.5, bow=.0)
    for q in (-1, 1): p = W(0, .1, 0) + dn * R * 1.0 + s_ * q * 1.1; T.beam(A3(p[0] + q * .6, .02, p[2] + .5), A3(p[0], .52, p[2] - .25), .34, .22, 'yardoak', taper=.6)
    for i in range(7): x = -.9 + .3 * i; a = W(math.sin(a0 + 3.14 + x) * .86, .34 + .05 * i, math.cos(a0 + 3.14 + x) * .86); T.spot(a, .20, PALE, .65, .7, a - UP * g.uniform(.8, 1.9))
    T.spot(W(0, 0, 0) + dn * R * .98, .5, SOOT, .6, .8); return T


# ------------------------------------------------------------------------------------------------ the walls
def yardwall(T, top=4.72, seed=1, hole=None, piers=(-2.12, 2.12), flashing=True, nu=10, nv=9, z=-.06):
    """What all the walls of the yard have in common: brick, a foot, a pier at each end, a string course, copper over the top."""
    ask = slab(T, -2.30, 2.30, -.05, top, z, nu=nu, nv=nv, hole=hole, seed=seed); g = T.g
    for x in piers: T.beam((x, -.08, z + .04), (x, top + .12, z + .04), .46, .34, 'yardbrick', seg=1.3, bow=.0, nick=.006, twist=0); T.beam((x - .30, top + .17, z + .04), (x + .30, top + .17, z + .04), .46, .13, 'loam', seg=9, bow=0, twist=0)
    T.beam((-2.30, .16, z + .05), (2.30, .16, z + .05), .22, .42, 'yardbrick', seg=1.2, bow=.002, twist=0)
    T.beam((-1.88, 3.62, z + .06), (1.88, 3.62, z + .06), .16, .13, 'loam', seg=1.0, bow=.003, twist=0)
    if flashing: flash(T, -1.90, 1.90, top - .02, z + .02, seed=seed)
    return ask
@make
def v_bell_wall_brick():
    """The yard wall: brick, black from above, and green from every copper thing that was ever fixed to it. In a niche a bell for whoever wants to be let in."""
    T = Thing('v_bell_wall_brick', 11, sat=.86, light=1.18, blood=.06, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; nic = lambda x, y: .22 if abs(x - .62) < .36 and (1.45 < y < 2.35 or (y >= 2.35 and math.hypot(x - .62, y - 2.35) < .36)) else 0
    yardwall(T, seed=2, nu=26, nv=26, hole=nic); T.beam((.14, 1.40, .04), (1.10, 1.40, .04), .20, .10, 'loam', seg=9, twist=0); q = bell(T, (.62, 1.72, -.08), .17, 1.05, n=14, bands=(.2,), stuff='patina'); T.add(tube([(.62, 2.03, -.08), (.62, 2.16, -.10), (.62, 2.20, -.24)], .018, 5), 'rust'); T.rope([(.62, 1.50, -.07), (.63, 1.30, .10), (.60, .95, .10), (.62, .78, .11)], .015, n=5, stuff='bellrope')
    for i in range(9): a = math.pi * (i + .5) / 9; T.beam(A3(.62 + math.cos(a) * .35, 2.35 + math.sin(a) * .35, .0), A3(.62 + math.cos(a) * .56, 2.35 + math.sin(a) * .56, .0), .12, .10, 'fired', seg=9, bow=0, twist=0)
    # a copper pipe from the gutter, burst half way down
    P = [(-1.10, 4.55, .10), (-1.10, 4.1, .16), (-1.12, 3.0, .12), (-1.08, 2.2, .13)]; T.add(tube(spline(P, 3), .085, 9), 'patina'); T.add(tube([(-1.08, 1.75, .13), (-1.10, .9, .13), (-1.10, .28, .14), (-1.06, .12, .30)], .085, 9), 'patina'); T.add(lathe([(.10, 0), (.20, .22), (.21, .30), (.19, .31)], 8), 'patina', (-1.10, 4.52, .12))
    for y in (3.9, 2.9, 1.5, .6): T.add(tube([(-1.24, y, .02), (-1.21, y, .16), (-1.10, y, .235), (-.99, y, .16), (-.96, y, .02)], .022, 5), 'rust')
    T.spot((-1.08, 2.1, .02), .26, PALE, .8, .8, (-1.0, .3, .02)); T.spot((-1.0, .1, .1), .4, GREEN, .8, .8, (-.7, .1, .15)); T.spot((1.55, 4.1, 0), .18, GREEN, .7, .8, (1.5, 1.2, 0)); T.spot((.62, 1.4, .1), .16, PALE, .6, .8, (.66, .4, .1)); T.spot((-1.7, .4, .1), .5, SOOT, .7, .9, (2.0, .3, .1))
    bricks(T, [((x, .035, z), r) for x, z, r in ((1.6, .32, 20), (1.35, .42, 70), (-.2, .34, 10), (-1.6, .36, 50), (1.75, .5, 120), (1.55, .36, 5))]); T.P[-1]['V'] += [0, .075, 0]; return T
@make
def v_bell_wall_channel():
    """The main launder comes out of the furnace house, along the wall and down to the pits. Nobody has told the furnace that they have stopped."""
    T = Thing('v_bell_wall_channel', 12, sat=.88, light=1.09, blood=.04, S=1024, out=512, scale=2.0, keeps=(.45, .2), burn=.62); g = T.g; yardwall(T, seed=5)
    P = np.array([(-2.30, 3.28, .20), (-1.5, 3.18, .21), (-.7, 3.06, .22), (.1, 2.95, .22), (.85, 2.86, .22)]); lay = lambda P, w: trough(T, spline(P, 3), w, h=.21, t=.055); lay(P, .14); lay([(1.30, 1.50, .23), (.72, 1.42, .24), (.10, 1.33, .26), (-.35, 1.26, .27)], .14)
    pour(T, [(.80, 2.80, .22), (.93, 2.80, .22), (.985, 2.68, .23), (.99, 2.3, .23), (.985, 1.42, .23)], .042, .020, 8, foot=.05); pour(T, [(-.30, 1.20, .27), (-.42, 1.19, .27), (-.47, 1.06, .28), (-.475, .7, .28), (-.47, .07, .29)], .036, .017, 8, foot=.07)
    for x, y in ((-2.0, 3.22), (-1.1, 3.10), (-.2, 2.98), (.62, 2.88), (1.12, 1.46), (.42, 1.37), (-.18, 1.28)): T.beam((x, y - .10, .0), (x, y - .10, .42), .11, .09, 'rust', seg=9, bow=0, twist=0); T.beam((x, y - .55, .0), (x, y - .12, .34), .06, .05, 'rust', seg=9, bow=0, twist=0)
    for x, y, L in ((-1.62, 3.14, .34), (-.42, 2.98, .22), (.30, 2.90, .46), (.55, 1.30, .30), (-.40, 1.20, .5), (-1.9, 3.18, .16)): T.add(tube([(x, y - .02, .395), (x + .01, y - L * .5, .41), (x, y - L, .40)], [.028, .022, .006], 5), 'bronze')
    puddle(T, (-.47, .02, .36), .20, (1.5, .9), .06, seed=8, n=40, tongues=2, hot=.86); heap(T, (-.95, 0, .42), (.62, .42), .16, 'slag', n=12, m=2, seed=4); heap(T, (1.35, 0, .30), (.6, .36), .32, 'slag', n=11, m=3, seed=9)
    for x, y in ((-1.62, 3.0), (.30, 2.8), (.95, 2.6), (-.4, 1.1), (-1.05, .9)): T.spot((x, y, .0), .16, (.10, .065, .035), .8, .7, (x + .02, y - g.uniform(.5, 1.4), .0)); 
    for x in (-1.75, .5, 1.5): T.spot((x, 3.5, 0), .13, PALE, .75, .8, (x + .05, g.uniform(1.4, 2.4), 0))
    return T
@make
def v_bell_wall_kiln():
    """Two ovens for baking the moulds hard. In the left one something was put in to dry and never called for."""
    T = Thing('v_bell_wall_kiln', 13, sat=.86, light=1.18, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2), burn=.62); g = T.g; arch = lambda x, y, cx, w, h: abs(x - cx) < w and (y < h or math.hypot(x - cx, y - h) < w); yardwall(T, seed=8, nu=30, nv=26, hole=lambda x, y: .42 if y > .30 and (arch(x, y, -.98, .62, 1.55) or arch(x, y, .98, .62, 1.55)) else 0)
    for cx in (-.98, .98):
        for i in range(11): a = math.pi * (i + .5) / 11; T.beam(A3(cx + math.cos(a) * .60, 1.55 + math.sin(a) * .60, .03), A3(cx + math.cos(a) * .90, 1.55 + math.sin(a) * .90, .03), .175, .12, 'fired', seg=9, bow=0, twist=0)
        for s in (-1, 1): T.beam((cx + s * .74, .30, .02), (cx + s * .74, 1.55, .02), .26, .12, 'fired', seg=.5, bow=0, twist=0)
        T.beam((cx - .85, .36, .16), (cx + .85, .36, .16), .36, .12, 'loam', seg=9, twist=0)
    # the left one is open: who is baked in there still kneels
    kneeler(T, (-.98, .40, -.14), .98, 8, 'clayskin', eyes=True); T.add(board((-1.72, .42, .10), (-1.80, 2.05, .30), .92, .05, g, (.8, 0, .6)), 'patina'); [T.beam((-1.40 - .3, y, .22), (-1.75 - .15, y + .02, .34), .05, .03, 'rust', seg=9) for y in (.8, 1.7)]
    # the right one is shut, and lit
    V, F, _ = lathe([(.60, 0), (.58, .05), (.40, .085), (.001, .10)], 16, .5); V = V @ turn((90, 0, 90)).T; D = np.array([(x, y, .0) for x in (-.60, .60) for y in (.42, 1.56)]); T.add(board((.98, .42, -.10), (.98, 2.10, -.10), 1.14, .07, g, (0, 0, 1)), 'patina'); [T.beam((.42, y, -.04), (1.54, y, -.04), .09, .05, 'rust', seg=9, twist=0) for y in (.78, 1.62)]
    for x in np.linspace(.60, 1.36, 5): T.add(tube([(x, .56, -.055), (x, .68, -.055)], .030, 5), 'molten')
    T.add(tube([(.98, 1.14, -.05), (.98, 1.20, .06), (.98, 1.10, .10), (.98, 1.05, .02)], .022, 5), 'rust')
    for cx in (-.98, .98): T.spot((cx, 2.4, .05), .42, SOOT, .85, .95, (cx + .06, 3.5, .0))
    for k in range(9): T.pole((g.uniform(-.35, .35), .07 + .10 * (k // 4), .30 + .10 * (k % 4) + g.normal(0, .02)), (g.uniform(-.35, .35) + .9 * (-1) ** k * .0 + .55, .07 + .10 * (k // 4), .32 + .10 * (k % 4)), .055, .050, 'bark', n=6, k=2)
    for x in (-1.9, .0, 1.86): T.spot((x, 4.2, 0), .15, GREEN, .7, .8, (x, g.uniform(1.6, 2.8), 0))
    return T
KNEEL = dict(hips=(0, .34, -.16), spine=(0, .46, -.15), chest=(0, .68, -.07), neck=(0, .87, .05), head=(0, .965, .13), thighL=(.10, .30, -.14), shinL=(.17, .12, .26), footL=(.14, .08, -.20), thighR=(-.10, .30, -.14), shinR=(-.17, .12, .26), footR=(-.14, .08, -.20), armL=(.20, .81, .0), foreL=(.29, .58, .11), handL=(.05, .61, .245), armR=(-.20, .81, .0), foreR=(-.29, .53, .12), handR=(-.05, .50, .265), clavL=(.07, .84, 0), clavR=(-.07, .84, 0))
def kneeler(T, c, k=1., ry=0, stuff='clayskin', eyes=False, bone=None, tris=1300, J=KNEEL, seam=True, **m):
    """A mould in the shape of somebody on his knees, his arms round himself: thick clay over whoever it was, a seam, two bands of wire, and on the crown the funnel they poured through."""
    M = turn((0, ry, 0)); q, fp = somebody(T, J, c, M, k, stuff, bone, tris, **{'gaunt': .1, 'bulk': 1.35, 'belly': .25, 'limb_': 1.25, 'feet': None, 'head': dict(mouth=1.0, gaunt=0, nose=.8, k=1.18), 'hands': dict(curl=.3, thick=1.5), 'cell': .0075, **m}); g = T.g
    for x in (.030, -.030): T.spot(fp(x, -.001, .080), .034 * k, (.02, .017, .014) if not eyes else (1., .68, .26), 1, .9)
    T.spot(fp(0, -.078, .084), .036 * k, (.02, .017, .014), 1, .9); h = np.array(J['head']) + [0, .14, -.02]; T.add(lathe([(.055, 0), (.050, .07), (.085, .15), (.078, .155), (.040, .08), (.001, .06)], 10), stuff, q(h), (0, ry, 0), k, bone=bone)
    ask = on(T.P[-2]['V'], T.P[-2]['F'])
    for y, z, tilt in ((.62, -.02, .05), (.40, .0, -.04)): T.add(tube([ask(q((math.sin(a) * .5, y + tilt * math.cos(a), math.cos(a) * .55 + z)))[0] for a in np.linspace(0, TAU, 19)], .012 * k, 4), 'rust', bone=bone)
    return q
@make
def v_bell_wall_moulds():
    """Shelves for the halves of the moulds. The founder never threw one away: here one sees who has been a bell."""
    T = Thing('v_bell_wall_moulds', 14, sat=.84, light=1.09, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; yardwall(T, seed=11)
    for x in (-1.80, -.02, 1.80): T.beam((x, -.05, .12), (x, 3.42, .10), .13, .13, 'grey', seg=1.4); T.beam((x, -.05, .60), (x, 3.0, .55), .11, .11, 'grey', seg=1.4)
    for y in (.52, 1.52, 2.50): T.beam((-1.92, y, .56), (1.92, y + .03, .56), .09, .10, 'grey', seg=1.5); [T.add(board((-1.92, y + .06, z), (1.92, y + .08, z), .235, .035, g, (0, 1, 0), ragged=.06), 'planks') for z in (.20, .44)]
    # one half, seen from inside: a bell's hollow with a face and two hands pressed into it; made once and shelved again and again
    def half(c, k, ry, lean):
        M = turn((lean, ry, 0)); n, m = 11, 7; A = np.linspace(-1.45, 1.45, n + 1); Y = np.linspace(0, 1.32, m + 1); r = np.interp(Y, [b[1] for b in BELL], [b[0] for b in BELL]); I = np.array([(math.sin(a) * q, y, -math.cos(a) * q) for y, q in zip(Y, r) for a in A]); p = lambda x, y, w, h: np.exp(-(((I[:, 0] - x) / w) ** 2 + ((I[:, 1] - y) / h) ** 2)); dep = .16 * p(0, .86, .20, .26) - .11 * p(.09, .92, .06, .05) - .11 * p(-.09, .92, .06, .05) - .09 * p(0, .73, .08, .045) + .12 * p(.40, .42, .12, .17) + .12 * p(-.40, .42, .12, .17); I = I - unit_rows(I * [1, 0, 1]) * -dep[:, None] * 1.; O = np.array([(math.sin(a) * (q + .14), y, -math.cos(a) * (q + .14)) for y, q in zip(Y, r) for a in A]); F = grid(None, n, m); q = lambda V: V * k @ M.T + np.array(c, float); T.add((q(I), F, None), 'loam'); T.add((q(O), F[:, ::-1], None), 'fired'); w = n + 1; E = [(i, i + 1) for i in range(n)] + [(m * w + i + 1, m * w + i) for i in range(n)] + [((j + 1) * w, j * w) for j in range(m)] + [(j * w + n, (j + 1) * w + n) for j in range(m)]; V = np.vstack([O, I]); o = len(O); T.add((q(V), np.array([f for u, v in E for f in ((u, v, u + o), (v, v + o, u + o))]), None), 'clayskin')
    n0 = len(T.P); half((-1.30, .62, .42), .47, 6, -12); n1 = len(T.P)
    for x, y, s, ry in ((1.05, 0, 1.0, -8), (2.12, .0, .92, 4), (-.10, 1.00, .84, 10), (.75, 1.01, .98, -4), (1.92, 1.02, .80, -12), (2.66, 1.02, .60, 6), (.05, 1.99, .74, -5), (.88, 1.99, .60, 8), (1.86, 2.0, .86, 2)): T.again(n0, n1, (x, y, 0), (0, ry, 0), s, about=(-1.30, .62, .42))
    T.pole((1.98, 0, .92), (1.62, 3.3, .60), .035, .03, 'bark', k=3); T.pole((1.55, 0, .92), (1.24, 3.3, .60), .035, .03, 'bark', k=3); [T.beam((1.52 - y * .095, y, .90 - y * .095), (2.0 - y * .108, y, .90 - y * .095), .045, .04, 'grey', seg=9) for y in np.arange(.35, 3.1, .42)]
    for x in (-1.5, .7): T.spot((x, 3.5, 0), .16, PALE, .7, .8, (x + .05, 2.2, 0))
    return T
def unit_rows(V): return V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9)
@make
def v_bell_wall_scaffold():
    """The scaffold for whoever had to go up to the gutters. Copper sheets, a hoist, three bells that were too small to sell."""
    T = Thing('v_bell_wall_scaffold', 15, sat=.88, light=1.09, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; yardwall(T, seed=14)
    for x in (-1.72, .12, 1.78): T.beam((x, -.1, .72), (x + .03, 4.95, .66), .13, .13, 'grey', seg=1.6); [T.beam((x, y, -.05), (x, y, .86), .10, .10, 'grey', seg=9) for y in (1.72, 3.30)]
    for y in (1.72, 3.30): T.beam((-2.2, y - .10, .70), (2.2, y - .07, .70), .11, .11, 'grey', seg=1.6); [T.add(board((-2.15 + g.uniform(-.05, .05), y + .07, z), (2.15 + g.uniform(-.1, .1), y + .08, z), .225, .04, g, (0, 1, 0), ragged=.12), 'planks') for z in (.16, .40, .63)]
    T.beam((-1.70, .2, .76), (.10, 1.70, .76), .09, .07, 'grey', seg=1.2); T.beam((.14, 1.85, .76), (1.76, 3.25, .74), .09, .07, 'grey', seg=1.2)
    for i, (x, y, w, h, t) in enumerate(((-1.45, .15, .95, 1.5, -3), (-.62, 2.0, .9, 1.35, 4), (1.15, .1, 1.0, 1.42, 2))): V = np.array([(x + w * (a / 4 - .5) + .02 * b * t, y + h * b / 4, .10 + .035 * math.sin(a * 2 + i) + (.10 * (1 - b / 4))) for b in range(5) for a in range(5)]); T.add((V, grid(None, 4, 4), None), 'sheet')
    for x, y, r in ((-1.25, 2.92, .20), (-.74, 2.98, .16), (-.36, 3.02, .125)): bell(T, (x, y - r * 1.1 - .30, .72), r, 1., n=12, bands=(.2,), stuff='patina' if x < -1 else 'greenbell'); T.add(tube([(x, y - .30 + r * .72, .72), (x, 3.22, .72)], .012, 4), 'bellrope')
    T.beam((.12, 4.55, -.05), (.12, 4.70, 1.35), .13, .13, 'grey', seg=9); T.add(tube([(.06, 4.52, 1.22), (.18, 4.52, 1.22)], .15, 10), 'yardoak'); T.rope([(.12, 4.38, 1.36), (.12, 3.2, 1.38), (.12, 2.15, 1.37)], .018, stuff='bellrope'); T.add(tube([(.12, 2.17, 1.37), (.12, 2.02, 1.37), (.20, 1.92, 1.37), (.14, 1.84, 1.37), (.06, 1.90, 1.37)], [.02, .022, .022, .018, .006], 5), 'rust'); T.rope([(.12, 4.38, 1.10), (.30, 3.4, .84), (.24, 3.34, .82)], .018, stuff='bellrope')
    for x in (-1.0, .6, 1.4): T.spot((x, 3.4, 0), .16, PALE, .75, .8, (x + .05, g.uniform(.8, 1.9), 0))
    return T


# ------------------------------------------------------------------------------------------------ what closes a corner
@make
def v_bell_roofs():
    """What lies below the wall: the long hall where they boil the loam, seen from above. It works at night, too. (Nobody gets there: gen.js stands it outside, a storey further down.)"""
    T = Thing('v_bell_roofs', 61, sat=.80, light=.60, blood=.0, S=1024, out=512, scale=3.4, keeps=(.7, .42), burn=.62); g = T.g; X, R, E = 5.0, 8.4, 6.1
    top = lambda x, z: R - abs(z) / 3.2 * (R - E) - .22 * math.exp(-((x + 1.6) / 1.1) ** 2) * (1.2 - abs(z) / 3.2) + .05 * math.sin(x * 2.1 + z)
    def pane(x0, x1, z0, z1, n, m, stuff, up=0.): V = np.array([(x, top(x, z) + up, z) for x in np.linspace(x0, x1, n + 1) for z in np.linspace(z0, z1, m + 1)]); T.add((V, grid(None, m, n)[:, ::(1 if z1 > z0 else -1)], None), stuff)
    for a, b in ((-3.4, .0), (.0, 3.4)): pane(-X - .3, 1.3, a, b, 9, 4, 'sheet'); pane(3.0, X + .3, a, b, 3, 4, 'sheet')
    pane(1.3, 3.0, -3.4, .0, 2, 4, 'sheet'); pane(1.3, 3.0, 2.0, 3.4, 2, 2, 'sheet')          # where the sheets are gone one looks into the fire
    T.add((np.array([(x, 6.3, z) for x in (1.2, 3.1) for z in (.0, 2.1)]), np.array([[0, 1, 3], [0, 3, 2]]), None), 'molten')
    for x in (1.35, 2.1, 2.95): T.beam((x, top(x, 0) - .10, -.1), (x, top(x, 2.1) - .10, 2.1), .13, .16, 'yardoak', seg=9)
    for z in (-3.0, 3.0): T.beam((-X, 3.0, z), (X, 3.0, z), 6.4, .4, 'yardbrick', seg=2.2, bow=0, twist=0)
    for x in (-X, X): T.beam((x, 0, 0), (x, 7.0, 0), .4, 5.8, 'yardbrick', seg=9, bow=0, twist=0)
    T.beam((-X - .3, R + .02, 0), (1.3, R + .02, 0), .34, .22, 'patina', seg=1.4, bow=.01); T.beam((3.0, R + .02, 0), (X + .3, R + .02, 0), .34, .22, 'patina', seg=1.4, bow=.01)
    for x in (-3.4, -.4): T.beam((x, R - .2, 0), (x, R + .95, 0), 1.1, .9, 'yardbrick', seg=9, bow=0); T.beam((x, R + .90, 0), (x, R + 1.1, 0), 1.35, 1.15, 'patina', seg=9); T.add(lathe([(.30, 0), (.001, .01)], 10), 'molten' if x < -1 else 'bellin', (x, R + 1.12, 0))
    for i in range(9): x = g.uniform(-X, X); q = 1 if i % 3 else -1; z = q * g.uniform(.3, 1.2); T.spot((x, top(x, z), z), .16, GREEN, .7, .8); T.spot((x, top(x, z), z), g.uniform(.10, .22), SOOT, .5, .9, (x + .1, top(x, q * 3.2), q * 3.2))
    T.spot((-3.4, R, .3), .8, SOOT, .7, .95); return T
@make
def v_bell_kiln():
    """A bottle kiln of the lower works: brick, as tall as a house, bound with iron, and open at the top. From the wall one looks down its throat."""
    T = Thing('v_bell_kiln', 62, sat=.80, light=.68, blood=.0, S=1024, out=512, scale=3.0, keeps=(.7, .42), burn=.62); g = T.g
    P = [(2.55, 0), (2.62, 1.4), (2.55, 2.9), (2.25, 4.3), (1.65, 5.6), (1.15, 6.7), (.95, 7.8), (.98, 8.5), (1.12, 8.6), (1.12, 8.85), (.86, 8.88)]; V, F, _ = lathe(P, 20); V = V * (1 + .018 * nz(V, 2.4, 5))[:, None]; T.add((V, F, None), 'yardbrick'); T.add(lathe([(.86, 8.88), (.80, 8.3), (.72, 7.3)], 20), 'bellin'); T.add(lathe([(.74, 7.5), (.4, 7.62), (.001, 7.6)], 14), 'molten')
    for y, r in ((1.5, 2.66), (3.0, 2.57), (4.35, 2.27), (5.65, 1.68), (7.0, 1.12)): T.add(tube([(math.sin(a) * r, y + .03 * math.sin(a * 2), math.cos(a) * r) for a in np.linspace(0, TAU, 21)], .055, 4, flat=.5), 'rust')
    T.beam((-1.6, 7.9, .3), (1.8, 8.05, -.3), .20, .20, 'yardoak', seg=9); T.beam((1.5, 3.0, -.2), (1.62, 8.4, -.26), .22, .22, 'yardoak', seg=2); bell(T, (1.72, 7.0, -.30), .36, 1.0, n=12, bands=(.2,), stuff='greenbell', lite=True)
    for a in np.linspace(0, TAU, 8)[:-1]: T.spot((math.sin(a) * 1.0, 8.5, math.cos(a) * 1.0), .30, SOOT, .7, .95, (math.sin(a) * 1.3, 6.4, math.cos(a) * 1.3))
    return T
@make
def v_bell_post_pier():
    """A pier of the yard: brick with a cap of copper, and all it has cried in a hundred years."""
    T = Thing('v_bell_post_pier', 21, sat=.88, light=1.18, blood=.05, S=1024, out=512, scale=2.0, keeps=(.5, .22)); g = T.g
    for y0, y1, w in ((-.1, .5, 1.12), (.5, 4.35, .90), (4.35, 4.62, 1.10)): T.beam((0, y0, 0), (0, y1, 0), w, w, 'yardbrick' if w < 1.11 else 'loam', seg=1.1, bow=0, nick=.010, twist=0)
    V = np.array([(x * w, y, z * w) for w, y in ((.66, 4.58), (.68, 4.66), (.40, 4.98), (.17, 5.22), (.10, 5.30)) for x, z in ((-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1))]); T.add((V, grid(None, 8, 4)[:, ::-1], None), 'patina'); T.add(lump((.15, .17, .15), g, (0, 5.42, 0), .03, 2), 'patina'); T.add(tube([(0, 5.52, 0), (0, 5.72, 0)], [.03, .004], 5), 'patina')
    for s, (nx, nz_) in enumerate(((0, 1), (1, 0), (0, -1), (-1, 0))):
        for x in np.linspace(-.35, .35, 4): a = A3(nx * .45 + nz_ * x, 4.36, nz_ * .45 + nx * x); T.spot(a, g.uniform(.06, .13), PALE if g.random() < .5 else GREEN, .85, .8, a - [0, g.uniform(.8, 3.4), 0])
    T.add(tube([(0, 2.6, .44), (0, 2.6, .58), (0, 2.45, .62), (0, 2.36, .56)], .025, 5), 'rust'); T.spot((0, 2.3, .46), .12, (.16, .08, .04), .7, .8, (0, 1.5, .46)); return T
@make
def v_bell_post_flue():
    """A flue. It goes down further than the yard does."""
    T = Thing('v_bell_post_flue', 22, sat=.86, light=1.18, blood=.04, S=1024, out=512, scale=2.0, keeps=(.5, .22)); g = T.g; V, F, _ = lathe([(.58, -.1), (.58, .42), (.50, .50), (.47, 1.6), (.44, 2.8), (.41, 4.1), (.40, 4.9), (.50, 5.0), (.50, 5.18), (.40, 5.24), (.36, 5.42), (.30, 5.42), (.28, 4.6)], 16); V = V * (1 + .02 * nz(V, 3, 3))[:, None]; T.add((V, F, None), 'yardbrick')
    for y, r in ((1.05, .505), (2.2, .478), (3.4, .452), (4.5, .425)): T.add(tube([(math.sin(a) * r, y + .02 * math.sin(a), math.cos(a) * r) for a in np.linspace(0, TAU, 17)], .038, 4, flat=.5), 'patina')
    P = [(.52, .2, .30), (.50, 1.2, .32), (.46, 2.5, .28), (.42, 3.6, .22), (.20, 3.95, .20)]; T.add(tube(spline(P, 3), .075, 8), 'patina'); T.add(lathe([(.02, .0), (.30, .0), (.40, .12), (.40, .16), (.12, .30), (.001, .33)], 14), 'patina', (0, 5.62, 0)); [T.add(tube([(math.sin(a) * .33, 5.35, math.cos(a) * .33), (math.sin(a) * .33, 5.68, math.cos(a) * .33)], .022, 4), 'rust') for a in (0, 1.57, 3.14, 4.71)]
    for a in np.linspace(0, TAU, 9)[:-1]: p = A3(math.sin(a) * .46, 5.0 if a % 2 < 1 else 3.38, math.cos(a) * .46); T.spot(p, .09, PALE if a % 2 < 1 else GREEN, .8, .8, p - [0, g.uniform(.6, 2.1), 0])
    T.spot((0, 5.3, .3), .5, SOOT, .7, .95); return T
@make
def v_bell_post_derrick():
    """A mast of oak with one bell on an arm. It is rung when somebody falls into a pit; one hears it often."""
    T = Thing('v_bell_post_derrick', 23, sat=.9, light=1.09, blood=.05, S=1024, out=512, scale=1.9, keeps=(.5, .22)); g = T.g; T.beam((0, -.2, 0), (.05, 5.55, .02), .34, .32, 'yardoak', seg=1.0, bow=.006); T.beam((-.55, -.05, .0), (.55, -.02, .0), .30, .24, 'yardoak', seg=9); T.beam((0, -.05, -.55), (0, -.02, .55), .30, .22, 'yardoak', seg=9)
    for x, z in ((.5, 0), (-.5, 0), (0, .5), (0, -.5)): T.beam((x, .06, z), (x * .22, 1.05, z * .22), .14, .12, 'yardoak', seg=9)
    T.beam((.0, 4.72, -.35), (.02, 4.80, 1.02), .20, .20, 'yardoak', seg=9); T.beam((0, 3.95, .10), (0, 4.70, .78), .13, .12, 'yardoak', seg=9); bell(T, (0, 3.98, .80), .30, 1.0, n=16, bands=(.2, 1.2), stuff='greenbell'); T.add(tube([(0, 4.50, .80), (0, 4.72, .80)], .03, 5), 'rust'); T.rope([(0, 3.68, .80), (.02, 2.6, .60), (.02, 1.5, .28), (.05, 1.30, .20)], .016, stuff='bellrope'); T.coil((.02, 1.35, .0), (0, 1, 0), .20, 3, .022, stuff='bellrope'); T.coil((.03, 4.1, .0), (0, 1, 0), .20, 2, .024, stuff='rust')
    V = np.array([(x * w, y, z * w) for w, y in ((.24, 5.50), (.25, 5.56), (.03, 5.82)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 2)[:, ::-1], None), 'patina'); [T.spot((x, 5.5, z), .08, PALE, .8, .8, (x, g.uniform(2.5, 4.4), z)) for x, z in ((.12, .16), (-.12, .16), (.17, -.05), (-.17, .03), (0, -.17))]; return T
@make
def v_bell_post_stub():
    """A pier somebody took down for its bricks as far as he could reach."""
    T = Thing('v_bell_post_stub', 24, sat=.88, light=1.09, blood=.08, S=1024, out=512, scale=1.4, keeps=(.5, .22)); g = T.g; T.beam((0, -.1, 0), (0, .5, 0), 1.10, 1.10, 'loam', seg=9, bow=0, nick=.01, twist=0); V, F, U = beam((0, .5, 0), (0, 2.5, 0), .90, .90, g, bow=0, nick=.01, seg=.25, twist=0); k = np.clip((V[:, 1] - 1.2) / 1.3, 0, 1); V[:, 1] -= k * (.55 * (V[:, 0] + V[:, 2] * .6 + .3) + .25 * nz(V, 3, 2)); T.add((V, F, U), 'yardbrick')
    bricks(T, [((g.uniform(-.36, .36), y, g.uniform(-.36, .36)), g.uniform(0, 180)) for y in (1.95, 2.02, 1.85, 1.75)] + [((math.sin(a) * r, .04, math.cos(a) * r), a * 57) for a, r in ((.4, .78), (1.1, .9), (2.0, .75), (3.0, .85), (4.4, .8), (5.4, .95), (.7, 1.1))], turn_=16); [T.spot((x, 1.9, .46), .12, GREEN, .8, .8, (x, .6, .47)) for x in (-.25, .15)]; return T


# ------------------------------------------------------------------------------------------------ what stands about
from folk import joints
def hung(h=1.86, drop=1.38, nod=.05, **k): J = joints(h, .92, 1.02, 1.0, drop, .03, 1., nod); J['head'] = J['head'] + [0, -.035, .02]; return {**J, **k}
def sandring(T, r, h=.10, w=.35, c=(0, 0, 0), n=22, stuff='castsand', seed=1):
    """The sand that is always left round a thing here, thrown up by whoever dug it in."""
    A = np.linspace(0, TAU, n + 1); V = np.array([(math.sin(a) * (r + e * w * (1 + .3 * math.sin(a * 3 + seed))), y * h * (1 + .5 * math.sin(a * 5 + seed * 2)) - .02, math.cos(a) * (r + e * w * (1 + .3 * math.sin(a * 3 + seed)))) for e, y in ((1, -.2), (.45, .8), (0, 1.), (-.5, .55), (-1, -.1)) for a in A]); V[n::n + 1] = V[::n + 1]; T.add((V + np.array(c, float), grid(None, n, 4), None), stuff)
def gallows(T, w, h, d=.16, foot=.9, stuff='yardoak'):
    """Two posts with feet, a beam across, braces."""
    for s in (-1, 1):
        T.beam((s * w, -.08, 0), (s * w * .97, h, 0), d, d, stuff, seg=1.2); T.beam((s * w, .06, -foot), (s * w, .08, foot), d, d * .9, stuff, seg=1.2)
        for z in (-1, 1): T.beam((s * w, .10, z * foot * .82), (s * w * .985, h * .34, z * d * .4), d * .62, d * .62, stuff, seg=9)
        T.beam((s * w * .96, h * .76, 0), (s * w * .58, h - .02, 0), d * .66, d * .66, stuff, seg=9)
    T.beam((-w - .28, h + d * .45, 0), (w + .28, h + d * .5, 0), d * 1.15, d * 1.25, stuff, seg=1.1, bow=.006)
def stain(T, p, r=.2, n=5, col=GORE, k=.9, down=.8):
    """What has run down somewhere."""
    p = np.array(p, float); T.spot(p, r, col, k, .35)
    for _ in range(n): a = p + T.g.normal(0, r * .5, 3) * [1, .2, .6]; T.spot(a, r * .22, col, k, .35, a - [0, down * T.g.uniform(.3, 1), 0])
@make
def v_bell_hung():
    """A bell on a gallows. It speaks when the yard does. Whoever is under it then does not hear anything else for a while."""
    T = Thing('v_bell_hung', 31, sat=.92, light=1.06, blood=.12, out=512, S=1024, scale=1.6, keeps=(.5, .22)); g = T.g; gallows(T, 1.12, 3.15, .17, .80); q = bell(T, (0, 1.42, 0), .66, 1.02, n=22, bands=(.2, .56, 1.2), swing=.10); T.add(tube([q(0, 1.75, 0), (0, 3.2, 0)], .05, 6), 'rust')
    for x in (-.14, .14): T.coil((x, 3.22, 0), (1, 0, 0), .135, 2, .024, stuff='rust')
    V, F, _ = lathe([(.52, 0), (.55, .02), (.55, .10), (.52, .12)], 16, .5); T.add(put((V, F, None), (.08, 2.78, 0), (90, 90, 0), .6), 'yardoak'); T.rope([q(.15, -.35, 0), (.12, 1.0, .05), (.16, .62, .10), (.10, .40, .14)], .018, stuff='bellrope'); T.coil((.12, .68, .09), (0, 1, .1), .030, 5, .020, stuff='sally', n=8)
    for a in (.3, 1.4, 2.6, 3.9, 5.2): p = q(math.sin(a) * .97, .12, math.cos(a) * .97); T.spot(p, .06, PALE, .7, .7, p - [0, .04, 0])
    T.spot(q(.55, .1, .85), .10, (.50, .35, .15), .85, .3); T.spot((.0, .02, .1), .35, GORE, .8, .5); sandring(T, .95, .09, .25, seed=3); return T
@make
def v_bell_frame():
    """Eleven bells, by size, in the order they were rung for. They have left a hook for the last, and measured the rope."""
    T = Thing('v_bell_frame', 32, sat=.92, light=1.06, blood=.10, out=1024, S=1024, scale=2.2, keeps=(.55, .26)); g = T.g
    for x in (-2.75, 0, 2.75): T.beam((x, -.1, 0), (x, 4.75, 0), .24, .24, 'yardoak', seg=1.6); T.beam((x, .08, -1.0), (x, .08, 1.0), .22, .20, 'yardoak', seg=1.2); [T.beam((x, .12, z * .9), (x, 1.75, z * .08), .15, .14, 'yardoak', seg=9) for z in (-1, 1)]
    for y in (2.35, 4.72): T.beam((-3.05, y, 0), (3.05, y + .03, 0), .24, .26, 'yardoak', seg=1.6, bow=.004)
    for s in (-1, 1): T.beam((s * 2.7, 1.55, 0), (s * 2.05, 2.25, 0), .14, .13, 'yardoak', seg=9); T.beam((s * .06, 3.95, 0), (s * .7, 4.6, 0), .14, .13, 'yardoak', seg=9)
    L = [(-1.95, 2.35, .60), (-.62, 2.35, .52), (.62, 2.35, .45), (1.62, 2.35, .39), (2.38, 2.35, .33), (-2.40, 4.72, .29), (-1.72, 4.72, .255), (-1.12, 4.72, .225), (-.58, 4.72, .20), (.52, 4.72, .175), (.98, 4.72, .155)]
    for i, (x, y, r) in enumerate(L):
        c = A3(x, y - .16 - r * 1.86, .0); q = bell(T, c, r, 1.0, n=16 if i < 2 else 12 if i < 6 else 10, bands=(.2, 1.2) if i < 2 else (.2,), stuff=('patina', 'greenbell')[i % 2], lite=i > 1, swing=.05 * (-1) ** i); T.add(tube([q(0, 1.78, 0), (x, y - .05, 0)], .028, 5), 'rust'); T.coil((x, y, 0), (1, 0, 0), .165, 1.1, .022, stuff='rust', n=8)
        if i < 5: T.rope([q(0, -.24, 0), A3(x, c[1] - r * .24 - .16, .02), A3(x + .02, .55 + .05 * i, .06)], .013, n=4, k=2, stuff='bellrope'); T.add(tube([(x + .012, .72 + .05 * i, .052), (x + .01, .78 + .05 * i, .05), (x + .008, .96 + .05 * i, .046), (x + .006, 1.02 + .05 * i, .044)], [.012, .034, .032, .012], 6), 'sally')
    # the hook that waits, and what it is meant for
    T.add(tube([(1.92, 4.62, 0), (1.92, 4.30, 0), (1.99, 4.16, 0), (1.93, 4.06, 0), (1.84, 4.14, 0)], [.030, .030, .028, .024, .008], 6), 'bronze'); T.rope([(1.92, 4.12, .0), (1.90, 3.7, .05), (1.93, 3.42, .04)], .020, stuff='bellrope'); T.add(tube([(1.93 + math.sin(a) * .13, 3.27 - math.cos(a) * -.16, .04) for a in np.linspace(0, TAU, 13)], .020, 6), 'bellrope'); T.coil((1.93, 3.47, .04), (0, 1, 0), .034, 4, .016, stuff='bellrope')
    stain(T, (1.92, .10, .06), .28); sandring(T, 1.0, .10, .4, (-1.95, 0, 0), seed=2); return T
@make
def v_bell_kneel():
    """Clay round somebody on his knees. When it has dried they open it, take him out, and close it again."""
    T = Thing('v_bell_kneel', 33, sat=.80, light=1.04, blood=.08, out=512, S=1024, scale=1.3, keeps=(.5, .24)); g = T.g; kneeler(T, (0, .10, 0), 1.42, 0, tris=2600); [T.add(board((-.62, .06, z), (.62, .07, z), .22, .06, g, (0, 1, 0), ragged=.05), 'planks') for z in (-.36, -.10, .16, .42, .66)]; [T.beam((x, .0, -.46), (x, .0, .76), .09, .07, 'grey', seg=9) for x in (-.42, .42)]
    for x in (-1, 1): T.pole((x * .52, .02, -.30), (x * .10, 1.18, -.22), .030, .026, 'bark', k=3, n=6)
    T.spot((0, .12, .4), .30, (.12, .09, .06), .6, .9); T.spot((0, 1.75, .12), .08, RUN, .8, .4, (.03, 1.42, .28)); return T
@make
def v_bell_kneel_b():
    """This one they have opened. He was still holding on to himself. He is bronze all the way in, and a little of him is not cold."""
    T = Thing('v_bell_kneel_b', 34, sat=.88, light=1.06, blood=.08, out=512, S=1024, scale=1.3, keeps=(.5, .24), glow=((1., .68, .26), .5, 0.5)); g = T.g; q, fp = somebody(T, KNEEL, (0, .08, 0), np.eye(3), 1.34, 'oldbronze', tris=2600, feet=dict(), gaunt=.85, head=dict(mouth=1.0, gaunt=1.), hands=dict(curl=.45))
    for x in (.030, -.030): T.spot(fp(x, -.002, .078), .026, (1., .68, .26), 1, .5)
    T.spot(fp(0, -.078, .080), .036, (1., .68, .26), 1, .5); T.spot(q((0, .62, .06)), .12, (.50, .34, .14), .7, .3, q((0, .40, .10)))
    # the back half of the mould still stands behind him, the front lies in pieces
    n, m = 15, 9; A = np.linspace(2.05, TAU - 2.05, n + 1); Y = np.linspace(0, 1, m + 1); r = np.interp(Y, [0, .25, .5, .72, .85, 1.], [.44, .40, .36, .36, .22, .16]) * 1.42; I, O = [], []
    for j, (y, r_) in enumerate(zip(Y, r)):
        for i, a in enumerate(A): e = 1 if i in (0, n) or j == m else 0; k = .10 * nz(np.array([[a * 3, y * 5, 2.]]), 1.6, 4)[0] * e; h = y * 1.62 + k; I.append((math.sin(a + k) * r_, h, math.cos(a + k) * r_ * .95 - .12)); u = r_ + .13 + .02 * nz(np.array([[a * 2, y * 4, 5.]]), 1.6, 3)[0]; O.append((math.sin(a + k) * u, h, math.cos(a + k) * u * .95 - .12))
    F = grid(None, n, m); w = n + 1; T.add((np.array(O), F, None), 'clayskin'); T.add((np.array(I), F[:, ::-1], None), 'loam'); E = [(m * w + i + 1, m * w + i) for i in range(n)] + [((j + 1) * w, j * w) for j in range(m)] + [(j * w + n, (j + 1) * w + n) for j in range(m)]; V = np.vstack([O, I]); o = len(O); T.add((V, np.array([f for u, v in E for f in ((v, u, u + o), (v, u + o, v + o))]), None), 'clayskin')
    for x, z, s, a in ((.62, .55, .30, 20), (-.55, .72, .24, 80), (.20, .92, .20, 150), (-.75, .30, .17, 40), (.85, .15, .15, 200)): V, F, _ = lathe([(1., 0), (.93, .34), (.70, .62), (.36, .80)], 6, .32); V = np.vstack([V, V * [.80, .84, .80]]); f = len(F); F = np.vstack([F, F[:, ::-1] + len(V) // 2]); T.add(put((V, F, None), (x, .02, z), (-62, a, 10), s * 1.5), 'clayskin')
    T.spot((0, .03, .5), .45, SOOT, .7, .9); return T
@make
def v_bell_pit():
    """The pit under the crane. The mould is buried to its shoulders, the bronze is going in, and through the hole they left for the air somebody has put his hand."""
    T = Thing('v_bell_pit', 35, sat=.90, light=1.06, blood=.10, out=1024, S=1024, scale=2.3, keeps=(.5, .24), burn=.62); g = T.g
    for i in range(18): a = i * TAU / 18; T.beam((math.sin(a) * 1.72 - math.cos(a) * .29, .13, math.cos(a) * 1.72 + math.sin(a) * .29), (math.sin(a) * 1.72 + math.cos(a) * .29, .13 + g.normal(0, .012), math.cos(a) * 1.72 - math.sin(a) * .29), .34, .32, 'yardbrick', seg=9, bow=0, twist=0)
    V, F, _ = lathe([(1.60, .16), (1.25, .22), (1.02, .34), (.98, .36)], 20); V = V * (1 + .05 * nz(V, 2.4, 3))[:, None]; T.add((V, F, None), 'castsand')
    P = [(1.00, .20), (.99, .55), (.93, .95), (.80, 1.40), (.66, 1.72), (.45, 1.90), (.22, 1.97), (.20, 2.12), (.30, 2.26), (.26, 2.27), (.13, 2.10), (.001, 2.08)]; V, F, _ = lathe(P, 20); V = V * (1 + .025 * nz(V, 3, 6))[:, None]; T.add((V, F, None), 'clayskin')
    for y in (.62, 1.10, 1.56): r = np.interp(y, [p[1] for p in P[:6]], [p[0] for p in P[:6]]) + .02; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 21)], .030, 4, flat=.5), 'rust')
    T.add(lathe([(.262, 2.165), (.24, 2.185), (.17, 2.18), (.08, 2.185), (.001, 2.19)], 20), 'molten')
    # the hand, out of the air hole, as far as the elbow
    T.add(tube([(.42, 1.78, .38), (.47, 1.95, .42)], [.12, .14], 9, cap=False), 'clayskin'); reach(T, [(0, 0, -.42), (.03, .02, -.13), (0, 0, .13)], (.47, 2.02, .42), frame3((.25, 1, .22), (-.3, .2, 1)), 1.5, 'flesh', tris=420, curl=.75, splay=.7); T.spot((.45, 1.92, .42), .16, GORE, .9, .4, (.60, 1.3, .62)); T.spot((.50, 2.3, .45), .07, (.10, .04, .03), .8, .6)
    # the crane: a mast, an arm, a ladle of bronze that is being tipped
    T.beam((-2.15, -.1, -1.35), (-2.10, 4.7, -1.30), .28, .28, 'yardoak', seg=1.6); [T.beam((-2.15 + x, .05, -1.35 + z), (-2.13, 1.35, -1.33), .16, .15, 'yardoak', seg=9) for x, z in ((.9, 0), (-.9, 0), (0, .9), (0, -.9))]; T.beam((-2.7, 4.42, -1.62), (.42, 4.66, .18), .22, .24, 'yardoak', seg=1.4); T.beam((-2.12, 3.2, -1.30), (-.95, 4.45, -.62), .15, .15, 'yardoak', seg=9)
    T.add(tube([(-.33, 4.40, -.05), (-.33, 3.62, -.05)], .030, 5, shape=lambda a, i: 1.2), 'rust'); lad = A3(-.33, 3.06, -.05); M = turn((0, 0, -24)); V, F, _ = lathe([(.001, -.40), (.24, -.36), (.36, -.20), (.40, .10), (.41, .24), (.37, .24), (.35, .12), (.34, .10)], 14); T.add((V @ M.T + lad, F, None), 'rust'); V, F, _ = lathe([(.355, .15), (.32, .155), (.22, .15), (.001, .15)], 20); T.add((V @ M.T * [1, 1, 1] + lad + [.02, .02, 0], F, None), 'molten'); T.add(tube(spline([lad + [-.38, .10, 0], lad + [-.28, .52, 0], lad + [0, .60, 0], lad + [.34, .40, 0], lad + [.40, -.02, 0]], 3), .024, 5), 'rust')
    pour(T, [lad + [.30, .02, 0], lad + [.40, .01, .01], lad + [.445, -.09, .03], A3(.40, 2.70, -.03), A3(.395, 2.20, -.02)] if 0 else [lad + [.20, .03, .02], lad + [.33, .015, .03], lad + [.385, -.07, .04], A3(.055, 2.62, -.01), A3(.05, 2.19, -.01)], .050, .024, 9, foot=.07)
    for k in range(7): a = g.uniform(0, TAU); r = g.uniform(1.1, 1.9); T.add(lump((.05, .025, .06), g, (math.sin(a) * r, .30 if r < 1.6 else .33, math.cos(a) * r), .3, 1), 'bronze')
    heap(T, (1.9, 0, -1.3), (.85, .75), .50, n=12, m=3, seed=5); T.pole((2.1, .3, -1.2), (2.35, 1.65, -1.0), .025, .022, 'bark', k=3, n=5); return T
@make
def v_bell_furnace():
    """The furnace. It wants to breathe, so they gave it bellows, and the bellows want to breathe, so they are made of people."""
    T = Thing('v_bell_furnace', 36, sat=.90, light=1.04, blood=.12, out=1024, S=1024, scale=2.6, keeps=(.5, .24), burn=.62); g = T.g
    # a vault of brick on a plinth, bound with copper; its chimney behind
    T.beam((-1.75, .22, 0), (1.75, .22, 0), 2.7, .56, 'loam', seg=9, bow=0, twist=0, nick=.02, up=[0, 1, 0]) if False else T.add(put(beam((-1.75, 0, 0), (1.75, 0, 0), 2.6, .52, g, bow=0, nick=.02, seg=9, twist=0), (0, .24, 0)), 'loam')
    n = 14; A = np.linspace(-1.5708, 1.5708, n + 1); X = np.linspace(-1.55, 1.55, 6); hr = lambda x: 1.0 + .10 * math.cos(x * 1.2); V = np.array([(x * (1 + .0 * a), .48 + (1.05 + .75 * math.cos(a)) * hr(x) if abs(a) < 1.57 else .48, math.sin(a) * 1.12 * hr(x)) for x in X for a in A]); V[:, 1] = [.48 + (1.62 * max(0, math.cos(a)) ** .55) * hr(x) for x in X for a in A]; T.add((V, grid(None, n, 5)[:, ::-1], None), 'yardbrick')
    for s in (-1, 1): W_ = np.array([(s * 1.55, y, z) for (_, y, z) in V[(5 if s > 0 else 0) * (n + 1):][: n + 1]]); W_ = np.vstack([W_, [(s * 1.56, .9, 0)]]); T.add((W_, np.array([(i, i + 1, n + 1) if s > 0 else (i + 1, i, n + 1) for i in range(n)]), None), 'yardbrick')
    for x in (-1.25, -.05, 1.25): T.add(tube([(x, .48 + (1.62 * max(0, math.cos(a)) ** .55) * hr(x) + .02, math.sin(a) * 1.15 * hr(x)) for a in A], .06, 4, flat=.4), 'patina')
    T.beam((-.9, 1.2, -1.25), (-.95, 6.0, -1.30), .95, .95, 'yardbrick', seg=1.2, bow=0, nick=.012, twist=0, taper=.80); V = np.array([(x * w - .95, y, z * w - 1.30) for w, y in ((.50, 5.92), (.52, 6.06), (.40, 6.10), (.38, 5.7)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 3)[:, ::-1], None), 'patina')
    # the mouth, a lid of copper propped up over it, and the tap with its launder
    for i in range(9): a = math.pi * (i + .5) / 9; T.beam(A3(.45 + math.cos(a) * .42, 1.10 + math.sin(a) * .42, 1.10), A3(.45 + math.cos(a) * .68, 1.10 + math.sin(a) * .68, 1.06), .165, .18, 'fired', seg=9, bow=0, twist=0)
    for s in (-1, 1): T.beam((.45 + s * .55, .50, 1.12), (.45 + s * .55, 1.12, 1.11), .25, .18, 'fired', seg=9, bow=0, twist=0)
    V = np.array([(.45 + x, y, 1.145) for y, w in ((.52, .42), (1.10, .42), (1.35, .34), (1.50, .14)) for x in (-w, w)]); T.add((V, np.array([(0, 1, 3), (0, 3, 2), (2, 3, 5), (2, 5, 4), (4, 5, 7), (4, 7, 6)]), None), 'molten')
    for x in (.18, .45, .72): T.add(tube([(x, .5, 1.19), (x, 1.46, 1.17)], .030, 5), 'rust')
    T.beam((.08, .78, 1.20), (.82, .78, 1.20), .06, .05, 'rust', seg=9); trough(T, [(-.75, .62, 1.05), (-.82, .55, 1.5), (-1.0, .46, 2.0), (-1.25, .36, 2.5)], .15); T.add(lathe([(.17, 0), (.15, .05), (.001, .06)], 10), 'molten', (-.75, .68, 1.13), (90, 0, 0)); [T.beam((x, -.02, z), (x, y - .06, z), .14, .14, 'fired', seg=9) for x, z, y in ((-.92, 1.75, .50), (-1.22, 2.42, .38))]
    # two bellows, each a man's back stretched over ribs, with a pole to tread them
    for s in (-1, 1):
        o = A3(s * 1.62, .95, -.10); b = o + A3(s * 1.75, 0, .30); up_ = 1.02 if s < 0 else .55
        for t, y in ((0, 0), (1, up_)): V = np.array([o + [0, -.04 + y * .1, -.10], o + [0, -.04 + y * .1, .10], b + [0, y, .74], b + [s * .26, y, 0], b + [0, y, -.74]]); V2 = V + [0, .05, 0]; T.add((np.vstack([V, V2]), np.array([(5, 6, 7), (5, 7, 8), (5, 8, 9), (0, 2, 1), (0, 3, 2), (0, 4, 3)] + [f for i in range(5) for j in [(i + 1) % 5] for f in ((i, j, j + 5), (i, j + 5, i + 5))])[:, ::s], None), 'yardoak')
        m = 5; R = []; O2 = lambda t, y: [o + (0, y * .1 * t, -.10), o + (0, y * .1 * t, .10), b + (0, y * t, .74), b + (s * .26, y * t, 0), b + (0, y * t, -.74)]
        for j in range(m + 1): t = j / m; q = np.array(O2(t, up_)); c0 = q.mean(0); k = 1.07 if j % 2 else .90; q = c0 + (q - c0) * [k, 1, k]; mid_ = (q + np.roll(q, -1, 0)) / 2; q = np.stack([q, mid_], 1).reshape(-1, 3); R.append(np.vstack([q, q[:1]]))
        T.add((np.concatenate(R), grid(None, 10, m), None), 'flesh'); T.beam(o + [-s * .25, 0, 0], o + [s * .05, 0, 0], .20, .18, 'patina', seg=9); T.beam(b + [-s * .2, up_ + .06, 0], b + [s * .9, up_ + .50, .05], .10, .10, 'yardoak', seg=9); [T.beam(b + [0, -.98, z], b + [0, -.02, z], .13, .13, 'yardoak', seg=9) for z in (-.55, .55)]; T.beam(b + [-s * .75, -.98, 0], b + [-s * .75, -.06, 0], .13, .13, 'yardoak', seg=9)
        f = b + A3(s * .02, up_ * .52 + .04, .42); C_ = frame3((s * .55, .10, .9), UP); lumpface(T, f, C_, .20 if s < 0 else .15, 'flesh', open_=1.); T.stitches([b + [-s * .9, up_ * .40, .42], b + [-s * .3, up_ * .55, .64]], on(np.concatenate(R), grid(None, 10, m)), 7, .10, .008)
        T.spot(f, .22, (.20, .05, .04), .5, .5)
    # what is burnt here: a stack of it
    for i in range(9): T.pole((1.05 + .10 * (i % 3) - .05 * (i // 3), .56 + .13 * (i // 3), 1.35 + .16 * (i % 3) - .1), (1.95 + .1 * (i % 3), .10 + .13 * (i // 3), 1.62 + .16 * (i % 3)), .075, .07, 'bark', n=6, k=2)
    T.spot((.45, 1.62, 1.15), .26, SOOT, .7, .95, (.42, 1.95, .8)); T.spot((-.95, 5.9, -.8), .4, SOOT, .8, .95)
    for x in (-1.25, 1.25): [T.spot((x, 1.9, z), .12, PALE, .7, .8, (x, .7, z * 1.3)) for z in (.85, .45)]
    return T
def lumpface(T, c, M, r, stuff='flesh', bone=None, tris=520, open_=.55):
    """A face pressed through something: the front of a head and no more."""
    from flesh import Clay, face, fewer
    C = Clay(.0055); p = face(C, np.zeros(3), 1., None, open_, .9, 1., .8, (0, 0)); V, F, N = C.skin(); m = V[:, 2] > -.02; u, F2 = hem(V, F, m); V, N = V[u], N[u]; v, f = fewer(V, F2, tris); k = r / .09; q = lambda V: V * k @ M.T + np.array(c, float); T.add((q(v), f, None), stuff, bone=bone, fine=(q(V), N @ M.T)); [T.spot(q(p(x, y, z)), s * k, (.03, .018, .014), .95, .8) for x, y, z, s in ((.03, -.001, .074, .017), (-.03, -.001, .074, .017), (0, -.071, .076, .019))]; return q
@make
def v_bell_waxrack():
    """The wax room keeps them on hooks, so that they do not lose their shape. They are poured from life. It has to be quick."""
    T = Thing('v_bell_waxrack', 37, sat=.80, light=1.01, blood=.06, out=1024, S=1024, scale=1.8, keeps=(.5, .24)); g = T.g; gallows(T, 1.85, 2.75, .15, .62, 'grey'); T.beam((-1.85, .50, -.05), (1.85, .52, -.05), .12, .10, 'grey', seg=1.2)
    for i, (x, h, arms, legs, y) in enumerate(((-1.12, 1.76, 'LR', 'LR', .56), (.02, 1.84, 'L', 'LR', .52), (1.12, 1.70, 'LR', '', .62))):
        J = hung(h, 1.36 if i else 1.25); q, fp = somebody(T, J, (x, y, .02 * i), turn((0, (-12, 6, 18)[i], 0)), 1., 'waxskin', tris=1900, arms=arms, legs=legs, gaunt=.35, feet=dict(toes=.4), head=dict(mouth=.35 * i, eyes=.4, gaunt=.3), hands=dict(curl=.25)); n_ = q(J['neck']); T.add(tube([n_ + [0, -.02, -.06], n_ + [0, .20, -.12], A3(n_[0], 2.80, -.02)], .018, 5), 'rust'); [T.spot(fp(a, -.001, .08), .020, (.30, .22, .13), .9, .5) for a in (.03, -.03)]
        ends = [J['footL'], J['footR']] if legs else [J['thighL'] - [0, .1, 0], J['thighR'] - [0, .06, 0]]; ends += [J['handL'] - [0, .15, 0]] + ([J['handR'] - [0, .15, 0]] if 'R' in arms else [J['armR'] - [0, .10, 0]])
        for e in ends:
            for _ in range(2): a = q(e + g.normal(0, .025, 3)); L_ = g.uniform(.10, .34); T.add(tube([a + [0, .05, 0], a - [0, L_ * .4, 0], a - [0, L_ * .8, 0], a - [0, L_, 0]], [.022, .010, .012, .003], 5), 'tallow')
        V, F, _ = lathe([(.42 + .08 * i, .004), (.40 + .07 * i, .030), (.20, .045), (.001, .05)], 20); V = V * np.c_[1 + .22 * nz(V + i, 3, i), np.ones(len(V)), 1 + .22 * nz(V + i, 3, i)]; T.add((V + [x + .05, 0, .05], F, None), 'tallow')
    for x in (-1.6, 1.62): T.add(tube([(x, 2.72, .1), (x, 2.45, .1), (x + .05, 2.38, .1)], [.016, .016, .004], 5), 'rust')
    return T
@make
def v_bell_vat():
    """A copper of wax over a slow fire. It must not boil, or the face goes."""
    T = Thing('v_bell_vat', 38, sat=.90, light=1.06, blood=.06, out=512, S=1024, scale=1.4, keeps=(.5, .24), burn=.62); g = T.g
    for i in range(10): a = (i + .5) * TAU / 11.5 + .45; T.beam((math.sin(a) * .74 - math.cos(a) * .21, .26, math.cos(a) * .74 + math.sin(a) * .21), (math.sin(a) * .74 + math.cos(a) * .21, .26, math.cos(a) * .74 - math.sin(a) * .21), .30, .56, 'yardbrick', seg=9, bow=0, twist=0)
    V, F, _ = lathe([(.30, .34), (.62, .46), (.80, .80), (.84, 1.16), (.94, 1.22), (.93, 1.26), (.80, 1.22), (.78, 1.12)], 20); T.add((V, F, None), 'patina'); V, F, _ = lathe([(.79, 1.12), (.4, 1.125), (.001, 1.13)], 18); V[:, 1] += .012 * nz(V, 5, 3); T.add((V, F, None), 'tallow')
    lumpface(T, (.10, 1.10, .20), frame3((.1, 1, .35), (0, -.35, 1)) @ turn((0, 0, 180)), .125, 'waxskin'); reach(T, [(0, .0, -.40), (.02, .03, -.16), (0, 0, .02)], (-.42, 1.18, -.12), frame3((-.6, .55, .1), (0, .8, .3)), 1.25, 'waxskin', tris=380, curl=.9)
    for s in (-1, 1): T.add(tube([(s * .92, 1.18, -.16), (s * 1.06, 1.12, -.12), (s * 1.06, 1.10, .12), (s * .92, 1.18, .16)], .028, 6), 'patina')
    for a in np.linspace(.3, 5.9, 9): L_ = g.uniform(.2, .7); r = .90; T.add(tube([(math.sin(a) * .92, 1.25, math.cos(a) * .92), (math.sin(a) * .93, 1.18, math.cos(a) * .93), (math.sin(a) * r, 1.22 - L_ * .6, math.cos(a) * r), (math.sin(a) * (r - .03), 1.2 - L_, math.cos(a) * (r - .03))], [.03, .032, .022, .012], 5), 'tallow')
    for i in range(5): T.pole((g.uniform(-.25, .25), .10, .95 + .1 * i), (g.uniform(-.2, .2), .16, .30), .045, .04, 'bark', n=5, k=2)
    T.add(lump((.26, .10, .20), g, (0, .14, .42), .3, 2), 'molten'); T.pole((.95, .0, .55), (.62, 1.75, .12), .028, .024, 'bark', k=3, n=6); T.add(lathe([(.001, 0), (.10, .02), (.13, .10), (.12, .10), (.09, .03)], 9), 'patina', (.60, 1.72, .10), (150, 0, 20)); T.spot((0, .5, .75), .3, SOOT, .85, .95, (0, .9, .8)); return T
def tongue(T, p, d, k=1., bone=None, stuff='gut'):
    """What bells and people are called to speak with."""
    d = unit(d); p = np.array(p, float); s = unit(np.cross(d, [.2, .3, 1])); T.add(tube(spline([p, p + d * .05 * k + s * .004, p + d * .11 * k, p + d * .17 * k + [0, 0, .015 * k], p + d * .20 * k + [0, 0, .03 * k]], 2), np.array([.022, .024, .028, .031, .032, .028, .022, .015, .006]) * k, 7, flat=.42), stuff, bone=bone)
@make
def v_bell_tongues():
    """A bell is tuned by its tongue. So the tuner took out whatever could spoil the note, and hung it with the ones it belonged to."""
    T = Thing('v_bell_tongues', 39, sat=.92, light=0.99, blood=.30, out=512, S=1024, scale=1.6, keeps=(.5, .24)); g = T.g; gallows(T, 1.32, 2.25, .12, .45, 'grey'); T.beam((-1.32, 1.42, .0), (1.32, 1.44, .0), .10, .10, 'grey', seg=1.2); T.add(board((-1.30, .70, .02), (1.30, .72, .02), .30, .05, g, (0, .2, 1)), 'planks')
    for i, x in enumerate(np.linspace(-1.08, 1.08, 7)):
        L_ = .74 - .055 * i; y = 2.24; k = L_ / .74; T.add(tube([(x, y - L_ * t, .02) for t in (-.04, .5, .80, .88, .95, 1.03, 1.08, 1.18)], np.array([.022, .024, .030, .062, .085, .060, .026, .020]) * k, 8), 'bronze' if i in (1, 4) else 'oldbronze'); T.add(tube([(x + math.sin(a) * .045, y + .02 - math.cos(a) * .045, .02) for a in np.linspace(0, TAU, 9)], .012, 4), 'rust')
    for i, x in enumerate(np.linspace(-1.12, 1.12, 11)): z = .075; T.add(tube([(x, 1.44, .02), (x, 1.44, z + .03)], [.012, .010], 5), 'rust'); tongue(T, (x, 1.45, z), (g.normal(0, .12), -1, .12), g.uniform(1.05, 1.5)); T.spot((x, 1.40, .06), .06, GORE, .9, .4, (x + g.normal(0, .02), 1.05, .05))
    for i, x in enumerate((-.85, -.42, .05, .50, .95)): tongue(T, (x, .74, .06), (g.normal(0, .15), -1, .15), g.uniform(1.1, 1.5)); T.spot((x, .70, .06), .07, GORE, .9, .4, (x, .45, .05))
    T.spot((0, .05, .2), .6, GORE, .8, .5); return T
@make
def v_bell_bench():
    """The tuning bench. The bell stands on its head and is scraped from inside until it says what one wants. This one was full."""
    T = Thing('v_bell_bench', 40, sat=.92, light=1.06, blood=.25, out=512, S=1024, scale=1.6, keeps=(.5, .24)); g = T.g
    for x in (-1.15, 1.15): [T.beam((x, -.02, z), (x * .97, .80, z * .92), .13, .13, 'yardoak', seg=9) for z in (-.42, .42)]; T.beam((x, .28, -.42), (x, .28, .42), .10, .09, 'yardoak', seg=9)
    [T.add(board((-1.35, .84, z), (1.35, .85, z), .23, .08, g, (0, 1, 0), ragged=.03), 'yardoak') for z in (-.36, -.12, .12, .36)]
    q = bell(T, (-.35, 1.86, 0), .56, 1.02, (180, 0, 0), n=20, bands=(.2, .56), clap=False, stuff='bronze'); T.add(lathe([(.30, 0), (.32, .10), (.28, .12)], 14), 'oldbronze', (-.35, .88, 0)); V, F, _ = lathe([(.47, 0), (.30, .06), (.001, .10)], 14); V[:, 1] += .02 * nz(V, 9, 4); T.add((V + [-.35, 1.78, 0], F, None), 'gut')
    for i in range(12): a, r = g.uniform(0, TAU), g.uniform(.05, .40); tongue(T, (-.35 + math.sin(a) * r, 1.82, math.cos(a) * r), (math.sin(a) + g.normal(0, .5), g.uniform(-.1, .35), math.cos(a) + g.normal(0, .5)), g.uniform(1.0, 1.4))
    for i in range(4): a = 1.2 + i * .75; tongue(T, (-.35 + math.sin(a) * .54, 1.88, math.cos(a) * .54), (math.sin(a) * .5, -.8, math.cos(a) * .5), 1.3); p = A3(-.35 + math.sin(a) * .57, 1.80, math.cos(a) * .57); T.spot(p, .08, GORE, .95, .35, p + [0, -.6, 0] - [math.sin(a) * .15, 0, math.cos(a) * .15])
    # the arm with the scraper, a wheel to turn it by; tongs, shears, forks laid out in a row
    T.beam((.62, .88, -.32), (.62, 2.45, -.30), .13, .13, 'yardoak', seg=9); T.beam((.70, 2.36, -.30), (-.42, 2.42, -.05), .10, .09, 'rust', seg=9); T.add(tube([(-.36, 2.42, -.05), (-.30, 2.05, .02), (-.02, 1.90, .10)], [.030, .028, .020], 6), 'rust'); T.add(tube([(.98 + math.sin(a) * .0, 1.18 + math.cos(a) * .30, .30 + math.sin(a) * .30 - .3) for a in np.linspace(0, TAU, 17)], .030, 6), 'yardoak'); [T.add(tube([(.98, 1.18, 0), (.98, 1.18 + math.cos(a) * .30, math.sin(a) * .30)], .018, 5), 'yardoak') for a in (0, 1.57, 3.14, 4.71)]
    for i, x in enumerate((.35, .50, .66)): T.add(tube([(x, .91, .12), (x + .01, .91, .44 - .05 * i)], .013, 5), 'bronze'); [T.add(tube([(x, .91, .12), (x + s * .035, .91, .06), (x + s * .035, .91, -.16 + .03 * i)], .011, 5), 'bronze') for s in (-1, 1)]
    T.spot((-.1, .90, .3), .35, GORE, .9, .4); T.spot((-.1, .7, .48), .10, GORE, .9, .4, (-.08, .2, .46)); return T
@make
def v_bell_scale():
    """One pays by weight. In the one pan a bell, in the other whoever is to be put into it; they add to the one or cut from the other until it is level."""
    T = Thing('v_bell_scale', 41, sat=.90, light=0.98, blood=.22, out=1024, S=1024, scale=1.9, keeps=(.5, .24)); g = T.g; T.beam((0, -.1, -.1), (0, 3.95, -.1), .26, .26, 'yardoak', seg=1.4); [T.beam((x, .04, z - .1), (x * .15, 1.15, z * .15 - .1), .16, .15, 'yardoak', seg=9) for x, z in ((.95, 0), (-.95, 0), (0, .85), (0, -.85))]; T.beam((-1.05, .08, -.1), (1.05, .08, -.1), .20, .18, 'yardoak', seg=1.2); T.beam((0, .08, -1.0), (0, .08, .8), .20, .18, 'yardoak', seg=1.2)
    a, b = A3(-1.75, 3.62, .06), A3(1.75, 4.02, .06); P = spline([a, a * .5 + b * .5 + [-.8, .10, 0], (a + b) / 2 + [0, .16, 0], a * .5 + b * .5 + [.8, .10, 0], b], 3); T.add(tube(P, [.045, .05, .055, .06, .066, .07, .075, .07, .066, .06, .055, .05, .045], 8), 'patina'); T.add(lathe([(.16, -.05), (.17, 0), (.16, .05), (.001, .06)], 14), 'bronze', (0, 3.98, .10), (90, 0, 0)); T.add(tube([(0, 3.98, .12), (0, 4.45, .12)], [.03, .008], 6), 'bronze')
    for e, y, r in ((a, 1.02, .74), (b, 1.60, .66)):
        c = A3(e[0], y, .06); V, F, _ = lathe([(.001, -.10), (.4, -.08), (.86, .0), (1., .08), (.97, .09), (.84, .03), (.4, -.03), (.001, -.05)], 18); T.add((V * [r, 1, r] + c, F, None), 'patina'); [T.add(tube([c + [math.sin(x) * r * .97, .08, math.cos(x) * r * .97], e - [0, .12, 0]], .012, 4), 'rust') for x in (.5, 2.6, 4.7)]; T.add(tube([e + [0, .02, 0], e - [0, .16, 0]], .022, 5), 'rust')
    q, fp = somebody(T, KNEEL, (-1.75, .93, .05), turn((0, 25, 0)), 1.0, 'flesh', tris=3000, feet=None, gaunt=.8, head=dict(mouth=.8, gaunt=.9), hands=dict(curl=.6)); stain(T, q((.0, .30, .25)), .16, 4, down=.4); T.spot(q((-.25, .55, .1)), .09, GORE, .9, .4); [T.spot(fp(x, 0, .08), .018, (.03, .02, .02), .9, .8) for x in (.03, -.03)]; T.coil(q((0, .56, .20)), (1, 0, .1), .058, 3, .014, stuff='bellrope')
    bell(T, (1.75, 1.60, .06), .42, 1.0, (0, 0, 3), n=16, bands=(.2, 1.2), lite=False, stuff='bronze', clap=False)
    for x, z, k in ((1.38, .42, .10), (2.12, .38, .08), (2.2, -.25, .09)): T.add(lathe([(1., 0), (1.0, .8), (.5, 1.0), (.3, 1.25), (.001, 1.3)], 8), 'oldbronze', (x, 1.64, z), 0 * A3(1, 1, 1), k)
    T.add(tube(spline([(-1.45, 1.10, .62), (-1.2, .6, .75), (-1.1, .10, .8)], 2), .018, 5), 'gut'); T.spot((-1.7, .0, .3), .5, GORE, .9, .4); T.spot((-1.75, .95, .7), .12, GORE, .9, .35, (-1.7, .8, .6)); return T
@make
def v_bell_ore():
    """Whatever is green or was a bell once. It is all going back in."""
    T = Thing('v_bell_ore', 42, sat=.92, light=1.05, blood=.06, out=512, S=1024, scale=1.7, keeps=(.5, .24)); g = T.g; ask = heap(T, (0, 0, 0), (1.75, 1.45), 1.25, 'slag', n=20, m=6, seed=6, rough=.20, slope=1.05)
    for i in range(16): a, r = g.uniform(0, TAU), g.uniform(.3, 1.6); p, n = ask((math.sin(a) * r, 1.4 - r * .6, math.cos(a) * r)); k = g.uniform(.10, .26); T.add(lump((k, k * .75, k * .9), g, p + n * k * .3, .6, 1), ('slag', 'patina', 'loam')[i % 3])
    for i, (x, z, rot, k, w, y) in enumerate(((-.45, .30, (-50, 25, 10), .80, 2.0, (0, 1.0)), (.70, .35, (-35, 150, -20), .62, 1.7, (0, .7)), (.05, -.45, (-20, 250, 15), .75, 2.2, (.1, 1.2)), (-1.05, -.35, (-60, 80, 0), .55, 1.6, (0, .8)))): p, n_ = ask((x, 1.2, z)); shard(T, p - UP * .10, rot, k, w, y, 'patina' if i % 2 else 'greenbell', seed=i + 3)
    T.pole((1.35, .2, .75), (1.62, 1.75, .35), .026, .022, 'bark', k=3, n=6); T.add(board((1.40, -.02, .80), (1.33, .40, .74), .26, .02, g, (.4, 0, 1)), 'rust'); return T
def shard(T, p, rot, k, w=1.2, y=(.0, .9), stuff='patina', n=7, m=6, seed=1):
    """A piece of a bell: as thick as it was cast, and broken all round."""
    M = turn(rot); a = shell(T, M, np.zeros(3), k, y=y, a=(-w / 2, w / 2), n=n, m=m, th=.085, seed=seed, stuff=stuff, inner='oldbronze', torn=.13, bore=.90); L = T.P[-3:]; v = np.concatenate([q['V'] for q in L]); o = np.array(p, float) - [v[:, 0].mean(), v[:, 1].min(), v[:, 2].mean()]
    for q in L: q['V'] = q['V'] + o; q['fine'] = None
    L[2]['stuff'] = 'bronze'
def grave(T, c, hand_=False, L=1.75, w=.62):
    g = T.g; c = np.array(c, float); V, F, _ = lathe([(1., -.03), (.86, .16), (.5, .27), (.001, .31)], 16); V = V * [w, 1, L * .52] * (1 + .10 * nz(V, 3, 4))[:, None]; T.add((V + c, F, None), 'castsand')
    for i in range(12): a = (i + .5) * TAU / 12; p = c + [math.sin(a) * w * 1.10, .04, math.cos(a) * L * .56]; T.beam(p - [math.cos(a) * .12, 0, -math.sin(a) * .12], p + [math.cos(a) * .12, 0, -math.sin(a) * .12], .12, .14, 'yardbrick', seg=9, bow=0, twist=g.uniform(-20, 20))
    z = c[2] - L * .60; T.beam(c + [0, -.1, -L * .60], c + [.02, 1.42, -L * .62], .13, .11, 'grey', seg=9); T.beam(c + [0, 1.28, -L * .60 - .03], c + [.0, 1.33, -L * .60 + .42], .08, .08, 'grey', seg=9); q = bell(T, c + [0, .93, -L * .60 + .36], .155, 1.0, n=12, bands=(.2,), lite=True, stuff='greenbell'); T.add(tube([q(0, 1.7, 0), c + [0, 1.30, -L * .60 + .36]], .010, 4), 'rust'); s_ = c + [.02, .30, -L * .05]; T.add(tube([s_ - [0, .2, 0], s_ + [0, .10, 0]], [.035, .032], 7), 'patina')
    if not hand_: T.add(tube([q(0, -.2, 0), (q(0, -.2, 0) + s_) / 2 + [0, -.05, .03], s_ + [0, .08, 0]], .007, 4), 'twine')
    else: reach(T, [(0, 0, -.42), (.03, .02, -.14), (0, 0, .10)], s_ + [.10, .10, .05], frame3((.1, 1, -.35), (0, .3, 1)), 1.05, 'flesh', tris=380, curl=1.0); T.add(tube([q(0, -.2, 0), s_ + [.12, .36, -.0]], .008, 4), 'twine'); T.spot(s_ + [.1, .12, .05], .10, (.07, .05, .04), .9, .9)
    T.add(board(c + [-.17, .62, z - c[2] + .075], c + [.17, .63, z - c[2] + .075], .17, .02, g), 'oldbronze'); [T.spot(c + [x, 1.0, z - c[2] + .06], .05, PALE, .7, .8, c + [x, .3, z - c[2] + .06]) for x in (.03, -.03)]
@make
def v_bell_grave():
    """A ringer, buried with a string in his hand and a bell on the string, in case. All eleven of them have rung."""
    T = Thing('v_bell_grave', 43, sat=.90, light=1.08, blood=.03, out=512, S=1024, scale=1.2, keeps=(.55, .28)); grave(T, (0, 0, 0)); return T
@make
def v_bell_grave_b():
    """One of them got tired of ringing."""
    T = Thing('v_bell_grave_b', 44, sat=.90, light=1.08, blood=.06, out=512, S=1024, scale=1.2, keeps=(.55, .28)); grave(T, (0, 0, 0), True); return T
@make
def v_bell_ropes():
    """The ringing chamber. Eleven ropes, and nobody ever let go of one; they had to be cut off at the elbow."""
    T = Thing('v_bell_ropes', 45, sat=.92, light=1.08, blood=.30, out=1024, S=1024, scale=2.0, keeps=(.5, .26)); g = T.g; gallows(T, 2.35, 3.95, .20, .75); T.beam((-2.35, 3.35, -.02), (2.35, 3.37, -.02), .14, .12, 'yardoak', seg=1.4); X = np.linspace(-1.95, 1.95, 12)
    for i, x in enumerate(X):
        y0 = .50 + .20 * math.sin(i * 2.1); last = i == 7; T.rope([(x, 4.1, .05), (x + .01, 2.8, .06), (x - .02, 1.7, .07), (x + .01, y0, .10)], .018, n=5, k=2, stuff='bellrope'); T.add(tube([(x, 1.55, .068), (x, 1.62, .068), (x, 2.0, .066), (x, 2.08, .066)], [.018, .045, .042, .018], 7), 'sally'); T.add(tube([(x + .01 + math.sin(a) * .07, y0 - .05 + math.cos(a) * .08, .10) for a in np.linspace(0, TAU, 9)], .015, 4), 'bellrope')
        T.add(lathe([(.10, -.03), (.12, 0), (.10, .03), (.001, .035)], 9), 'patina', (x, 3.98, .16), (0, 0, 90))
        if last: continue
        for j, s in enumerate((-1, 1) if i % 3 else (1,)): y = 1.30 + .16 * j + .09 * math.sin(i * 3.7); reach(T, [(0, .02, -.30), (.02, .03, -.24), (0, .038, -.02)], (x, y, .075), frame3((-s * .95, .20, -.15), (0, .1, 1)) , 1.12, 'flesh', tris=170, curl=1.35, thick=1.1); e = A3(x + s * .32, y - .06, .11); T.add(lump((.05, .045, .045), g, e, .2, 1), 'raw'); T.spot(e, .10, GORE, .95, .35, e + [0, -.04, 0]); T.spot((x, y - .1, .08), .035, GORE, .9, .4, (x, y - .55, .09))
    for x in (-1.6, -.5, .5, 1.6): T.spot((x, .02, .2), .35, GORE, .85, .4)
    [T.add(board((-2.2, .03, z), (2.2, .04, z), .26, .05, g, (0, 1, 0), ragged=.12), 'planks') for z in (-.30, -.02, .26, .54)]; return T
@make
def v_bell_big():
    """One of the eleven that came out clean, set down where it was knocked out. It has a face, on the inside, looking out."""
    T = Thing('v_bell_big', 46, sat=.92, light=1.04, blood=.05, out=512, S=1024, scale=1.7, keeps=(.45, .2)); g = T.g; q = bell(T, (0, .10, 0), .98, 1.02, (2.5, 0, 3), n=26, bands=(.21, .56, 1.2), stuff='greenbell', clap=False); lumpface(T, q(0, .80, .635), frame3((0, .17, 1), (0, 1, -.17)), .27, 'greenbell', tris=800, open_=.8)
    for s in (-1, 1): reach(T, [(0, -.10, -.20), (s * .02, -.05, -.12), (0, .012, .0)], q(s * .50, .52, .66), frame3((s * .10, 1, -.22), (s * .45, .1, 1)), 1.9, 'greenbell', tris=330, curl=.12, splay=.6)
    for a in np.linspace(0, TAU, 7)[:-1]: T.beam((math.sin(a) * .75, .0, math.cos(a) * .75), (math.sin(a) * 1.08, .10, math.cos(a) * 1.08), .16, .13, 'yardoak', seg=9)
    for a in (-.5, .45, 1.9, 3.3, 4.4): p = q(math.sin(a) * .66, 1.1, math.cos(a) * .66); T.spot(p, .10, PALE, .6, .7, q(math.sin(a) * .85, .4, math.cos(a) * .85))
    for x in (.075, -.075): T.spot(q(x * .95, .80, .85), .055, (.02, .03, .025), .9, .8)
    sandring(T, 1.15, .08, .22, seed=5); return T
@make
def v_bell_core():
    """A mould begins as a heap of brick with clay on it. The board has the shape of the bell cut out of it, and goes round and round until there is nothing else."""
    T = Thing('v_bell_core', 47, sat=.84, light=0.97, blood=.03, out=512, S=1024, scale=1.5, keeps=(.5, .22)); g = T.g; P = [(b[0] * .80, b[1] * .84 + .12) for b in BELL[2:]]; V, F, _ = lathe(P, 20); V = V * (1 + .02 * nz(V, 4, 2))[:, None]; a = np.arctan2(V[:, 0], V[:, 2]); u, f = hem(V, F, ~((np.abs(a - 2.4) < .62) & (V[:, 1] > .40) & (V[:, 1] < 1.0))); T.add((V[u], f, None), 'loam')
    for y in np.arange(.46, 1.0, .10): r = np.interp(y, [p[1] for p in P], [p[0] for p in P]) - .07; [T.beam(A3(math.sin(x - .15) * r, y, math.cos(x - .15) * r), A3(math.sin(x + .15) * r, y, math.cos(x + .15) * r), .10, .085, 'yardbrick', seg=9, bow=0, twist=0) for x in (1.95 + (int(y * 10) % 2) * .16, 2.28 + (int(y * 10) % 2) * .16, 2.62 + (int(y * 10) % 2) * .12)]
    T.beam((-.95, .06, 0), (.95, .06, 0), .20, .14, 'yardoak', seg=9); T.beam((0, .06, -.95), (0, .06, .95), .20, .14, 'yardoak', seg=9); T.add(tube([(0, 1.3, 0), (0, 2.05, 0)], .035, 7), 'rust'); B = [(r + .02, y) for r, y in P[1:]] ; V = np.array([(r, y, 0) for r, y in B] + [(1.05 if y < 1.0 else .92, y, 0) for r, y in B] ); m = len(B); V = np.vstack([V + [0, 0, .02], V - [0, 0, .02]]); F = [f for i in range(m - 1) for f in ((i, i + m, i + m + 1), (i, i + m + 1, i + 1))]; F = np.array(F); F = np.vstack([F[:, ::-1], F + 2 * m]); V = V @ turn((0, -40, 0)).T; T.add((V, F, None), 'planks'); T.beam(A3(0, 1.70, 0), A3(1.0, 1.60, 0) @ turn((0, -40, 0)).T, .08, .07, 'yardoak', seg=9); T.beam(A3(.92, 1.62, 0) @ turn((0, -40, 0)).T, A3(1.0, .45, 0) @ turn((0, -40, 0)).T, .07, .06, 'yardoak', seg=9); sandring(T, .95, .06, .2, stuff='loam', seed=2); return T
@make
def v_bell_scrap():
    """Pieces."""
    T = Thing('v_bell_scrap', 48, sat=.92, light=1.06, blood=.05, out=512, S=512 * 2, scale=1.0, keeps=(.6, .3)); g = T.g
    for i, (x, z, rot, k, w, y) in enumerate(((-.16, -.05, (-38, 25, 8), .52, 1.9, (0, .85)), (.28, .10, (-60, 160, -14), .44, 1.5, (0, .6)), (.0, .34, (-72, 80, 0), .36, 1.5, (.2, 1.0)))): shard(T, (x, .03, z), rot, k, w, y, 'greenbell' if i == 1 else 'patina', seed=i + 1)
    heap(T, (0, 0, 0), (.50, .42), .12, 'slag', n=10, m=2, seed=3); T.add(tube([(.35, .06, -.2), (.60, .10, -.05), (.66, .10, .0)], [.03, .034, .06], 7), 'oldbronze'); return T
@make
def v_bell_pots():
    """Crucibles. Used ones are black outside and gold inside."""
    T = Thing('v_bell_pots', 49, sat=.86, light=1.05, blood=.03, out=512, S=1024, scale=1.0, keeps=(.6, .3)); g = T.g; P = [(.001, 0), (.15, .01), (.20, .16), (.23, .40), (.225, .52), (.195, .52), (.19, .40), (.15, .12), (.001, .10)]
    for i, (x, y, z, r, k) in enumerate(((-.26, 0, .02, (0, 0, 0), 1.), (.24, 0, -.10, (4, 0, 3), 1.05), (.0, 0, .30, (0, 0, -3), .85), (0, .50, -.04, (6, 30, -8), .92), (.55, .19, .28, (84, 40, 0), .9))): V, F, _ = lathe(P, 12); T.add(put((V, F, None), (x, y, z), r, k), 'fired' if i % 2 else 'clayskin'); V, F, _ = lathe([(.19, .40), (.15, .125), (.001, .105)], 10); T.add(put((V, F, None), (x, y, z), r, k * .985), 'oldbronze')
    [T.spot((x, .1, z), .2, SOOT, .7, .9, (x, .25, z)) for x, z in ((-.26, .02), (.24, -.1), (0, .3))]; return T
@make
def v_bell_pigs():
    """Bronze in bars, as it comes from wherever it comes from. Some have a finger in them, for the count."""
    T = Thing('v_bell_pigs', 50, sat=.92, light=1.04, blood=.04, out=512, S=1024, scale=1.0, keeps=(.6, .3)); g = T.g; n0 = len(T.P)
    def bar(p, ry): V = np.array([(x * a, y, z * b) for y, a, b in ((0, .30, .085), (.10, .26, .055)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))]); T.add(put((V, np.array([(4, 6, 5), (4, 7, 6)] + [f for i in range(4) for j in [(i + 1) % 4] for f in ((i, j + 4, j), (i, i + 4, j + 4))]), None), p, (0, ry, 0)), 'bronze' if g.random() < .3 else 'oldbronze')
    for l in range(4):
        for i in range(5 - l // 2): t = (i - (4 - l // 2) / 2) * .185; bar((t + g.normal(0, .008), .09 + l * .103, 0) if l % 2 else (0, .09 + l * .103, t + g.normal(0, .008)), (90 if l % 2 else 0) + g.normal(0, 2.5))
    [T.beam((x, .04, -.46), (x, .04, .46), .10, .08, 'grey', seg=9) for x in (-.24, .24)]; reach(T, [(0, 0, -.12), (0, .01, -.08), (0, 0, .02)], (.18, .50, .22), frame3((-.3, .1, 1), (0, 1, 0)), .9, 'flesh', tris=200, curl=.5); bar((.52, .02, .50), 34); return T
@make
def v_bell_barrow():
    """Sand goes down to the pits, and other things come back up."""
    T = Thing('v_bell_barrow', 51, sat=.88, light=1.06, blood=.22, out=512, S=1024, scale=1.1, keeps=(.55, .28)); g = T.g
    for s in (-1, 1): T.beam((s * .30, .42, -.95), (s * .17, .34, .72), .07, .07, 'grey', seg=9); T.beam((s * .28, .40, -.35), (s * .30, .0, -.42), .07, .07, 'grey', seg=9); T.add(board((s * .40, .40, -.45), (s * .30, .40, .42), .02, .02, g), 'grey'); V = np.array([(s * .28, .42, -.45), (s * .22, .42, .42), (s * .34, .78, .60), (s * .44, .80, -.55)]); T.add((np.vstack([V, V - [s * .03, 0, 0]]), np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (2, 6, 7), (2, 7, 3)]), None), 'planks')
    for z0, z1, w0, w1 in ((-.45, -.55, .28, .44), (.42, .60, .22, .34)): T.add((np.array([(-w0, .42, z0), (w0, .42, z0), (w1, .79, z1), (-w1, .79, z1)]), np.array([(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)]), None), 'planks')
    T.add(tube([(0, .24 + math.cos(a) * .22, .82 + math.sin(a) * .22) for a in np.linspace(0, TAU, 15)], .035, 6), 'yardoak'); [T.add(tube([(0, .24 - math.cos(a) * .22, .82 - math.sin(a) * .22), (0, .24 + math.cos(a) * .22, .82 + math.sin(a) * .22)], .02, 5), 'yardoak') for a in (.2, 1.77)]; T.add(tube([(-.20, .24, .82), (.20, .24, .82)], .022, 6), 'rust')
    V, F, _ = lathe([(1., 0), (.7, .12), (.001, .22)], 12); V = V * [.36, 1, .52] * (1 + .12 * nz(V, 3, 2))[:, None]; T.add((V + [0, .66, .0], F, None), 'castsand'); reach(T, [(0, 0, -.42), (.02, .02, -.14), (0, 0, .10)], (.18, .80, -.10), frame3((.7, .55, -.25), (0, 1, .2)), 1.05, 'flesh', tris=360, curl=.5); lumpface(T, (-.10, .80, .18), frame3((-.2, 1, .3), (0, -.3, 1)), .10, 'flesh', tris=420); T.spot((.05, .8, .05), .22, GORE, .8, .4); T.spot((.42, .7, -.1), .10, GORE, .9, .4, (.33, .45, -.08)); return T
@make
def v_bell_launder():
    """A launder on trestles, and the bronze in it. It goes somewhere; it has always gone somewhere."""
    T = Thing('v_bell_launder', 52, sat=.90, light=1.06, blood=.03, out=512, S=1024, scale=1.4, keeps=(.55, .28), burn=.62); g = T.g; X = np.linspace(-2.05, 2.05, 9); trough(T, [(x, .78 - .055 * (x + 2.05), .03 * math.sin(x * 1.5)) for x in X], .17, h=.15, t=.055)
    for x in (-1.55, 0, 1.55): y = .70 - .055 * (x + 2.05); [T.beam((x, -.03, s * .36), (x, y - .02, s * .09), .10, .09, 'grey', seg=9) for s in (-1, 1)]; T.beam((x, y - .04, -.24), (x, y - .04, .24), .11, .09, 'grey', seg=9); T.beam((x, .26, -.27), (x, .26, .27), .07, .06, 'grey', seg=9)
    for x in (-1.1, .55, 1.25): y = .72 - .055 * (x + 2.05); T.add(tube([(x, y, .235), (x + .01, y - .14, .25), (x, y - .30, .24)], [.026, .020, .005], 5), 'bronze'); T.add(lathe([(.14, -.005), (.08, .02), (.001, .03)], 9), 'bronze', (x + .02, 0, .26))
    T.spot((0, .7, .2), .3, SOOT, .5, .9); return T
@make
def v_bell_ladle():
    """A ladle in its ring, full. They set it down to listen, and nobody has come back for it."""
    T = Thing('v_bell_ladle', 53, sat=.90, light=1.06, blood=.03, out=512, S=1024, scale=1.2, keeps=(.55, .28), burn=.62); g = T.g
    for i in range(3): a = i * TAU / 3 + .5; T.add(tube([(math.sin(a) * .52, .0, math.cos(a) * .52), (math.sin(a) * .40, .45, math.cos(a) * .40), (math.sin(a) * .34, .98, math.cos(a) * .34)], .030, 6), 'rust')
    T.add(tube([(math.sin(a) * .35, .86, math.cos(a) * .35) for a in np.linspace(0, TAU, 17)], .032, 6), 'rust'); V, F, _ = lathe([(.001, .50), (.20, .54), (.31, .70), (.335, .92), (.36, 1.06), (.35, 1.085), (.325, 1.07), (.30, .98)], 26); V = V * (1 + .018 * nz(V, 5, 3))[:, None]; T.add((V, F, None), 'slag'); T.add(lathe([(.315, .995), (.30, 1.012), (.26, 1.008), (.18, 1.014), (.08, 1.016), (.001, 1.016)], 28), 'molten'); T.add(tube([(.34, 1.0, 0), (.62, 1.04, .02), (1.32, 1.18, .05)], [.034, .028, .026], 6), 'rust'); T.coil((1.12, 1.14, .045), (1, .18, .04), .034, 6, .014, stuff='bellrope', n=8)
    for a in (2.6, 3.4, 5.6): T.add(tube([(math.sin(a) * .35, 1.05, math.cos(a) * .35), (math.sin(a) * .375, .98, math.cos(a) * .375), (math.sin(a) * .35, .80, math.cos(a) * .35)], [.024, .026, .008], 5), 'bronze' if a > 3 else 'molten')
    T.add(lathe([(.26, 0), (.18, .02), (.001, .03)], 10), 'bronze', (-.18, 0, -.10)); return T
@make
def v_bell_split():
    """A mould that did not hold. It went on for a long time."""
    T = Thing('v_bell_split', 54, sat=.88, light=0.97, blood=.05, out=512, S=1024, scale=1.2, keeps=(.55, .28), burn=.62); g = T.g; P = [(.62, -.02), (.63, .10), (.56, .34), (.46, .66), (.38, .92), (.24, 1.05), (.12, 1.08), (.16, 1.24), (.12, 1.24), (.001, 1.12)]; V, F, _ = lathe(P, 26); a = np.arctan2(V[:, 0], V[:, 2]); V = V * (1 + .03 * nz(V, 4, 3))[:, None]; c1 = np.abs(a - .25 - .16 * np.sin(V[:, 1] * 8)) < .15 - .06 * V[:, 1]; c2 = (np.abs(a + 1.35 + .2 * np.sin(V[:, 1] * 7)) < .13) & (V[:, 1] < .7); u, f = hem(V, F, ~(c1 | c2)); T.add((V[u], f, None), 'clayskin'); V, F, _ = lathe([(r * .86, y) for r, y in P[:6]], 18); T.add((V, F, np.column_stack([.98 - .62 * np.clip(V[:, 1], 0, 1), V[:, 0] * 0]), 1), 'molten')
    for y in (.30, .74): r = np.interp(y, [p[1] for p in P[:6]], [p[0] for p in P[:6]]) + .02; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(.55, TAU - .05, 17)], .022, 4), 'rust')
    pour(T, [(.10, .34, .42), (.13, .22, .52), (.15, .10, .60), (.16, .04, .74)], .075, .085, 9, k=4, swell=1.2); puddle(T, (.24, .015, .98), .33, (.85, 1.25), .055, seed=3, n=56, tongues=3); T.add(tube(spline([(-.52, .06, .10), (-.80, .02, .20), (-1.02, .02, .05)], 3), [.09, .09, .08, .07, .06, .05, .03], 7, flat=.35), 'bronze'); [T.add(lump((.10, .05, .08), g, (x, .03, z), .3, 1), 'clayskin') for x, z in ((.55, .55), (-.35, .72), (.75, .25))]; return T
@make
def v_bell_lantern():
    """A lantern of old copper sheet, with a stub of the wax they had left over in it."""
    T = Thing('v_bell_lantern', 55, sat=.90, light=1.10, blood=.04, out=512, S=1024, scale=1.3, keeps=(.55, .28), burn=.62); g = T.g; T.beam((0, -.1, 0), (.02, 2.55, 0), .11, .11, 'yardoak', seg=9); [T.beam((x, .0, z), (x * .2, .55, z * .2), .07, .07, 'yardoak', seg=9) for x, z in ((.34, 0), (-.34, 0), (0, .34), (0, -.34))]; T.add(tube([(.0, 2.42, .02), (.06, 2.62, .16), (.05, 2.60, .36), (.05, 2.46, .44)], [.022, .022, .020, .018], 6), 'rust'); c = A3(.05, 1.92, .44)
    for i in range(4): a = (i + .5) * TAU / 4; T.beam(c + [math.sin(a) * .155, 0, math.cos(a) * .155], c + [math.sin(a) * .155, .36, math.cos(a) * .155], .026, .026, 'patina', seg=9)
    T.add(lathe([(.001, -.02), (.18, -.02), (.19, .03), (.001, .035)], 8), 'patina', c); T.add(lathe([(.21, .35), (.22, .38), (.10, .50), (.045, .54), (.001, .55)], 8), 'patina', c); T.add(tube([c + [math.sin(a) * .04, .57 - math.cos(a) * .05 + .02, 0] for a in np.linspace(0, TAU, 9)], .010, 4), 'rust'); T.add(lathe([(.055, .03), (.05, .16), (.02, .165)], 8), 'tallow', c); T.add(tube([c + [0, .15, 0], c + [.004, .22, .004], c + [0, .30, 0]], [.020, .032, .003], 6), 'molten')
    for i in range(4): a = i * TAU / 4; o = A3(math.sin(a), 0, math.cos(a)); z = A3(o[2], 0, -o[0]); V = np.array([c + o * .112 + z * x + UP * y for y in (.035, .16, .27, .35) for x in (-.098, 0, .098)]); T.add((V, grid(None, 2, 3), np.column_stack([np.array([.40, .56, .40, .62, .86, .62, .44, .62, .44, .22, .30, .22]), V[:, 0] * 0]), 1), 'molten')
    for x in (.03, -.04): T.spot((x, 2.4, .05), .05, PALE, .7, .8, (x, 1.3, .06))
    return T
@make
def v_bell_sconce():
    """A cup of bronze on a bracket. It lights the wall as long as it stays liquid, and it stays liquid."""
    T = Thing('v_bell_sconce', 56, sat=.90, light=1.08, blood=.03, out=512, S=1024, scale=.9, keeps=(.55, .28), burn=.62); g = T.g; T.add(board((0, .0, .0), (0, .62, .0), .16, .035, g), 'patina'); T.add(tube([(0, .12, .02), (0, .16, .20), (0, .34, .32), (0, .46, .33)], .024, 6), 'rust'); T.add(tube([(0, .52, .02), (0, .50, .16), (0, .44, .24)], .016, 5), 'rust'); T.add(lathe([(.001, 0), (.10, .02), (.17, .10), (.20, .20), (.17, .20), (.155, .15)], 12), 'patina', (0, .46, .33)); T.add(lathe([(.165, .16), (.08, .20), (.001, .215)], 12), 'molten', (0, .46, .33))
    for x, L_ in ((-.13, .22), (.10, .36)): T.add(tube([(x, .65, .46), (x * 1.05, .60, .48), (x, .60 - L_, .46)], [.02, .022, .005], 5), 'bronze')
    T.spot((0, .3, .02), .12, PALE, .7, .8, (0, .05, .02)); return T
@make
def v_bell_gate():
    """The gate. The prices are over it, by weight; one pays in ringers."""
    T = Thing('v_bell_gate', 57, sat=.90, light=1.05, blood=.08, out=1024, S=1024, scale=2.3, keeps=(.5, .24)); g = T.g
    for s in (-1, 1):
        for y0, y1, w in ((-.1, .45, 1.05), (.45, 3.55, .84), (3.55, 3.78, 1.02)): T.beam((s * 2.05, y0, 0), (s * 2.05, y1, 0), w, w, 'yardbrick' if w < 1 else 'loam', seg=1.1, bow=0, nick=.010, twist=0)
        V = np.array([(x * w + s * 2.05, y, z * w) for w, y in ((.62, 3.74), (.64, 3.82), (.10, 4.30)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 2)[:, ::-1], None), 'patina'); bell(T, (s * 2.05, 4.28, 0), .24, 1.0, n=12, bands=(.2,), lite=True, stuff='patina', clap=False)
        for x in (-.3, .0, .3): T.spot((s * 2.05 + x, 3.6, .44), .10, PALE if x else GREEN, .85, .8, (s * 2.05 + x, g.uniform(.6, 2.4), .44))
        # a door of copper sheet over oak; one of them hangs by its lower hinge
        o = A3(s * 1.60, .10, .10); M = turn((0, s * 62, 0)) if s > 0 else turn((0, -100, 9)); q = lambda *p: A3(*p) * [-s, 1, 1] @ M.T + o
        for i in range(5): T.add(board(q(.16 + .29 * i, 0, 0), q(.16 + .29 * i, 2.75 - .10 * abs(i - 1), 0), .28, .06, g, q(0, 0, 1) - q(0, 0, 0), ragged=.03), 'yardoak')
        for i, (x, y, w, h) in enumerate(((.38, .55, .66, .95), (1.05, .60, .62, .90), (.40, 1.75, .66, .95), (1.06, 1.72, .60, .95))): V = np.array([q(x + w * (a - .5), y + h * (b - .5), .045 + .015 * math.sin(a * 5 + b * 4 + i)) for b in (0, .5, 1) for a in (0, .5, 1)]); T.add((V, grid(None, 2, 2) if s < 0 else grid(None, 2, 2)[:, ::-1], None), 'patina')
        for y in (.35, 2.3): T.add(tube([q(-.05, y, .06), q(1.45, y, .07)], .028, 5), 'rust')
    # the arch: a beam plated with copper, letters nobody can read any more, and one bell in the middle, mouth open
    P = spline([(-2.1, 3.80, 0), (-1.2, 4.55, 0), (0, 4.88, 0), (1.2, 4.55, 0), (2.1, 3.80, 0)], 4); T.add(tube(P, .11, 7), 'patina'); T.add(tube(P - np.array([0, .42, 0]), .06, 6), 'patina')
    for i in range(1, len(P) - 1): T.add(tube([P[i], P[i] - [0, .42, 0]], .022, 4), 'rust')
    for i, x in enumerate(np.linspace(-1.35, 1.35, 11)): y = np.interp(x, P[:, 0], P[:, 1]) - .21; k = g.uniform(-.35, .35); T.beam((x + k * .1, y - .13, .06), (x - k * .1, y + .13, .06), .05, .035, 'oldbronze', seg=9); i % 3 and T.beam((x - .06, y + g.uniform(-.1, .1), .06), (x + .07, y + g.uniform(-.1, .1), .06), .045, .035, 'oldbronze', seg=9)
    q = bell(T, (0, 3.35, 0), .44, 1.0, n=18, bands=(.2, 1.2), stuff='greenbell'); T.add(tube([q(0, 1.78, 0), (0, 4.45, 0)], .035, 5), 'rust'); T.add(board((-.75, 1.0 + 1.95, .02), (.75, 1.0 + 1.97, .02), .0001, .0001, g), 'rust') if False else None; return T

@make
def v_bell_dial():
    """Let into the floor of the last room: a round of poured bronze with twelve places on it. Eleven have been filled, with whatever it is they are filled with. The twelfth is where one comes in."""
    T = Thing('v_bell_dial', 58, sat=.90, light=1.0, blood=.12, out=1024, S=1024, scale=2.6, keeps=(.6, .3), glow=((1., .68, .26), .5, .9)); g = T.g
    for r, w, st in ((4.05, .10, 'oldbronze'), (5.15, .13, 'oldbronze'), (2.0, .07, 'patina')): n = 48; A = np.linspace(0, TAU, n + 1); V = np.array([(math.sin(a) * (r + x * w), y, math.cos(a) * (r + x * w)) for x, y in ((-1, -.01), (-.8, .028), (.8, .028), (1, -.01)) for a in A]); T.add((V, grid(None, n, 3)[:, ::-1], None), st)
    for i in range(1, 13):
        a = i * TAU / 12; d = A3(math.sin(a), 0, math.cos(a)); x = A3(d[2], 0, -d[0]); c = d * 4.6; M = np.array([x, UP, d]).T; full = i != 12
        P = [(.40, -.012), (.38, .030), (.30, .034), (.27, .010 if full else -.004), (.001, .012 if full else -.004)]; V, F, _ = lathe(P, 16); T.add((V @ M.T + c, F, None), 'patina' if full else 'oldbronze'); full and T.add((lathe([(.275, .020), (.15, .028), (.001, .030)], 14)[0] + c, lathe([(.275, .020), (.15, .028), (.001, .030)], 14)[1], None), 'oldbronze' if i % 3 else 'bronze')
        T.beam(d * 2.08 + UP * .008, d * 3.96 + UP * .008, .055, .03, 'oldbronze' if full else 'patina', seg=9, bow=0, twist=0, up=UP)
        if full: [T.beam(c + d * .52 * (1 if k % 2 else -1) * 0 + x * (.09 * (k - (min(i, 5) - 1) / 2)) - d * .56 + UP * .010, c + x * (.09 * (k - (min(i, 5) - 1) / 2)) - d * .46 + UP * .012, .035, .03, 'bronze', seg=9, bow=0, twist=0) for k in range(min(i, 5))]
    for i in (3, 7, 8): a = i * TAU / 12; T.spot((math.sin(a) * 4.6, .02, math.cos(a) * 4.6), .30, GORE, .7, .4)
    T.add(lathe([(.42, -.01), (.40, .035), (.22, .045), (.20, .012), (.001, .012)], 18), 'patina'); return T
@make
def v_bell_drop():
    """A bell that has come down. It is what was over you."""
    T = Thing('v_bell_drop', 88, sat=.90, light=1.05, blood=.10); bell(T, (0, .02, 0), .78, 1.02, n=26, bands=(.20, .56, 1.22), stuff='patina', clap=False); g = T.g
    for i in range(3): a = i * 2.1 + .4; d = np.array([math.sin(a), 0, math.cos(a)]); lumpface(T, d * .60 + UP * (.62 + .05 * i), turn((-8, math.degrees(a), 10 * (i - 1))), .115, stuff='greenbell', open_=.8)
    for i in range(9): a = g.uniform(0, TAU); d = np.array([math.sin(a), 0, math.cos(a)]); T.spot(d * .62 + UP * .9, .05, VERD if 'VERD' in globals() else (.24, .40, .32), .6, .8, d * .72 + UP * g.uniform(.2, .6))
    T.add(tube(spline([(0, 1.50, 0), (.02, 1.72, .01), (-.03, 1.95, .02)], 3), .022, 6), 'bellrope'); T.straw((-.03, 1.94, .02), (0, 1, .2), 7, .12, .008, stuff='bellrope', open_=.5, r=.015); T.spot((.1, .06, .72), .16, GORE, .7, .4); return T
