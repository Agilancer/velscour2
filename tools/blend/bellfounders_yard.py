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
def puddle(T, c, r=1., wide=(1., 1.), h=.05, seed=1, n=72, tongues=2, hot=.9):
    """Bronze that has run out and lies there: flat, an outline with bays in it, a rounded edge that has set, and on it a black skin that drifts in plates and is torn between them; what is really hot is only what shows in the middle. A few drops jumped out of it."""
    g = np.random.default_rng(seed); a = np.linspace(0, TAU, n + 1)[:-1]; k = 1 + sum(g.normal(0, .090 / i ** .55) * np.sin(a * i + g.uniform(0, TAU)) for i in range(2, 17))
    for i in range(tongues): b = g.uniform(0, TAU); k += g.uniform(.16, .40) * np.exp(-((np.angle(np.exp(1j * (a - b)))) / g.uniform(.34, .62)) ** 2)
    k = np.clip(k, .45, 1.8); k = np.r_[k, k[0]]; a = np.r_[a, TAU]; Q = ((1., 0., .0), (1.0, .55, .03), (.970, .95, .09), (.93, 1., .17), (.86, .88, .36), (.75, .80, .52), (.60, .76, .64), (.42, .74, .74), (.22, .74, .80), (.001, .74, .82)); c = A3(*c)
    V = np.vstack([np.column_stack([np.sin(a) * k ** (.25 + .75 * q) * q * r * wide[0], np.full(n + 1, y * h), np.cos(a) * k ** (.25 + .75 * q) * q * r * wide[1]]) for q, y, _ in Q]); q = np.repeat([z[0] for z in Q], n + 1); t = np.repeat([z[2] for z in Q], n + 1); crust = np.maximum(sst(.02, .30, nz(V, 1.7 / r, seed + 3, 2)), .9 * sst(.08, .30, nz(V, 4.4 / r, seed + 9, 2))) * (q < .96); t = np.clip(t * (1 - .62 * crust) + .10 * nz(V, 2.6 / r, seed), .0, 1); V[:, 1] += crust * h * .22 * (q < .9)
    U = np.column_stack([t * hot, V[:, 0] * 0]); T.add((V + c, grid(None, n, len(Q) - 1), U, 1), 'molten')
    for i in range(int(3 + 3 * r)): b = g.uniform(0, TAU); q = (np.interp(b, a, k) + g.uniform(.07, .34)) * r; z = g.uniform(.014, .040) * (1 + r * .4); V, F, _ = lathe([(1., 0), (.86, .55), (.45, .85), (.001, .9)], 8); V = V * [z * g.uniform(.8, 1.7), z * .5, z] + c + [math.sin(b) * q * wide[0], 0, math.cos(b) * q * wide[1]]; T.add((V, F, np.column_stack([np.full(len(V), g.uniform(.05, .50) * hot), V[:, 0] * 0]), 1), 'molten')
def ribbon(T, C, N, S_, W, h=.045, hot=.8, seed=1):
    """Bronze that runs along the places C, over ground that looks towards N; S_: which way it is wide, W: half its width at each place. Rounded edges that have set, the middle hot."""
    C, N, S_ = (np.array(np.broadcast_to(np.asarray(q, float), (len(C), 3))) for q in (C, N, S_)); X = (-1., -1.02, -.90, -.55, 0., .55, .90, 1.02, 1.); Y = (-.1, .55, 1., .84, .78, .84, 1., .55, -.1); H = (.0, .04, .16, .52, .74, .52, .16, .04, .0); m, n = len(C), len(X); W = np.broadcast_to(np.asarray(W, float), (m,)) * (1 + .16 * nz(np.column_stack([np.arange(m) * .55, np.zeros(m), np.zeros(m) + seed]), 1.1, seed)); V = np.array([c + s * x * w + u * y * h for c, u, s, w in zip(C, N, S_, W) for x, y in zip(X, Y)]); t = np.tile(H, m); hot = np.repeat(np.broadcast_to(np.asarray(hot, float), (m,)), n)
    t = np.clip(t * (1 - .5 * sst(.0, .32, nz(V, 2.4, seed + 5, 2))) + .08 * nz(V, 5, seed), 0, 1) * hot; F = grid(None, n - 1, m - 1); q = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); f = F[(m // 2 - 1) * (n - 1) + 3]; q = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]); F = F if q @ N[m // 2] > 0 else F[:, ::-1]; T.add((V, F, np.column_stack([t, V[:, 0] * 0]), 1), 'molten')
def flow(T, P, w=.12, h=.045, hot=.8, seed=1, k=4):
    """The same along the floor."""
    P = spline(P, k); d = np.gradient(P, axis=0); s = np.cross(d, UP); s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; ribbon(T, P, UP, s, np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, np.size(w)), np.atleast_1d(w)), h, hot, seed)
def bath(T, c, r, hot=.86, seed=1, n=28, M=np.eye(3)):
    """Bronze standing in something round: the scum has been pushed to the edge and drifts there, the middle is open."""
    Q = ((1., 0., .10), (.93, .012, .20), (.80, .014, .50), (.60, .010, .72), (.34, .010, .84), (.001, .010, .88)); a = np.linspace(0, TAU, n + 1); V = np.array([(math.sin(x) * q, y / r, math.cos(x) * q) for q, y, _ in Q for x in a]) * r; t = np.repeat([z[2] for z in Q], n + 1) * (1 - .66 * sst(.05, .30, nz(V, 1.5 / r, seed, 2)) * (np.repeat([z[0] for z in Q], n + 1) > .3)) + .06 * nz(V, 4 / r, seed + 1); T.add((V @ M.T + np.array(c, float), grid(None, n, len(Q) - 1), np.column_stack([np.clip(t, 0, 1) * hot, V[:, 0] * 0]), 1), 'molten')
def burst(T, P, cracks, n=46, m=15, th=.075, stuff='clayskin', inner='fired', seed=1):
    """A hollow thing of clay, turned on a board, that has burst from its foot up. P: its outline; cracks: (where round it, how wide at the foot, where it begins, how high it goes)."""
    P = np.array(P, float); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; q = np.linspace(0, l[-1], m + 1); r, y = np.interp(q, l, P[:, 0]), np.interp(q, l, P[:, 1]); cracks = sorted(cracks); e = []
    for i, (a, w, y0, y1) in enumerate(cracks): mid = a + .13 * np.sin(y * 7 + i * 2) * np.clip(y * 2, 0, 1) + .10 * nz(np.column_stack([y * 5, y * 0, y * 0 + i]), 1.4, seed); k = w * np.clip(1 - (y - y0) / (y1 - y0), 0, 1) ** .65 * (y >= y0) / 2; e.append((mid - k * (1 + .25 * nz(np.column_stack([y * 11, y * 0, y * 0]), 1.3, seed + i)), mid + k * (1 + .25 * nz(np.column_stack([y * 11, y * 0 + 3, y * 0]), 1.3, seed + i))))
    for i in range(len(e)):
        a0 = e[i][1]; a1 = e[(i + 1) % len(e)][0] + (TAU if i == len(e) - 1 else 0); N = max(5, int(round(n * (a1 - a0).mean() / TAU))); u = np.linspace(0, 1, N + 1); u = u * .55 + (.5 - .5 * np.cos(u * math.pi)) * .45; A = a0[:, None] * (1 - u) + a1[:, None] * u; O = np.column_stack([(np.sin(A) * r[:, None]).ravel(), np.repeat(y, N + 1), (np.cos(A) * r[:, None]).ravel()]); k = 1 + .035 * nz(O, 4, seed + 7)[:, None]; I = np.column_stack([(np.sin(A) * np.maximum(r - th, .001)[:, None]).ravel(), np.repeat(y - th * .3 * (y > .9), N + 1), (np.cos(A) * np.maximum(r - th, .001)[:, None]).ravel()]); O = O * np.column_stack([k, k * 0 + 1, k]); F = grid(None, N, m); T.add((O, F, None), stuff); T.add((I, F[:, ::-1], None), inner)
        w = N + 1; E = [((j + 1) * w, j * w) for j in range(m)] + [(j * w + N, (j + 1) * w + N) for j in range(m)]; o = len(O); T.add((np.vstack([O, I]), np.array([f for u_, v_ in E for f in ((v_, u_, u_ + o), (v_, u_ + o, v_ + o))]), None), inner)
def lick(T, P, side, w=.042, t=.015, stuff='gut', k=4, col=(.150, .050, .056), n=8):
    """A tongue that has been taken out: broad, with a furrow down its middle, thick where it was cut, and quite limp. P: how it lies; side: which way it is wide."""
    C = spline(P, k); m = len(C); d = np.gradient(C, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; s = np.asarray(side, float) - d * (d @ np.asarray(side, float))[:, None]; s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; u = np.cross(d, s); q = np.linspace(0, 1, m); W = w * np.where(q < .72, .80 + .28 * np.sin(q / .72 * 2.2), np.sqrt(np.clip(1 - ((q - .72) / .285) ** 2, 0, 1)) * 1.03); H = t * (1.5 - .9 * q); z_ = n; a = np.linspace(0, TAU, z_ + 1); V = np.array([c + s_ * w_ * math.cos(x) + u_ * h_ * (math.sin(x) - (.75 if abs(math.cos(x)) < .2 else 0) * (.8 if math.sin(x) > 0 else .2)) for c, s_, u_, w_, h_ in zip(C, s, u, W, H) for x in a]); F = grid(None, z_, m - 1); o = len(V); V = np.vstack([V, C[0]]); F = np.vstack([F, [(o, i + 1, i) for i in range(z_)]]); T.add((V, F, None), stuff)
    n = max(1, m // 5); [T.spot(C[i], w * 1.5, tuple(np.array(col) * T.g.uniform(.75, 1.3)), .80, .30, C[min(m - 1, i + n)]) for i in range(0, m - 1, n)]; T.spot(C[0], w * 1.0, (.055, .010, .010), .9, .35)
def bar(T, a, b, w, h, stuff='oldbronze', up=UP):
    """A flat bar let into a floor: five sides, ten triangles."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); s = np.cross(d, up) * w / 2; u = np.asarray(up, float) * h; V = np.array([a - s, a + s, b + s, b - s, a - s * .8 + u, a + s * .8 + u, b + s * .8 + u, b - s * .8 + u]); F = np.array([(4, 5, 6), (4, 6, 7), (0, 1, 5), (0, 5, 4), (1, 2, 6), (1, 6, 5), (2, 3, 7), (2, 7, 6), (3, 0, 4), (3, 4, 7)]); n = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); T.add((V, F if n @ np.asarray(up, float) > 0 else F[:, ::-1], None), stuff)
def mound(T, c, r, h, stuff='waxskin', seed=1, n=26, col=(.36, .24, .12)):
    """What has dripped onto one place for a long time: a dome with an uneven foot, older drips standing out from under the newer ones."""
    a = np.linspace(0, TAU, n + 1); g = np.random.default_rng(seed); k = 1 + sum(g.normal(0, .060 / i ** .5) * np.sin(a * i + g.uniform(0, TAU)) for i in range(2, 9)); k[-1] = k[0]; Q = ((1.02, 0.), (1., .10), (.95, .24), (.82, .40), (.62, .62), (.40, .85), (.18, .98), (.001, 1.)); V = np.array([(math.sin(x) * q * r * (1 + (k_ - 1) * q), y * h, math.cos(x) * q * r * (1 + (k_ - 1) * q)) for q, y in Q for x, k_ in zip(a, k)]); V[:, 1] *= 1 + .22 * nz(V, 2.2 / r, seed); T.add((V + np.array(c, float), grid(None, n, len(Q) - 1), None), stuff)
    for i in range(13): b = g.uniform(0, TAU); q = g.uniform(.66, 1.08) * r; T.spot(np.array(c, float) + [math.sin(b) * q, .01, math.cos(b) * q], r * g.uniform(.07, .30), tuple(np.array((.150, .105, .060)) * g.uniform(.7, 1.4)), .60, .95)
    T.spot(np.array(c, float) + [0, h * .5, 0], r * .95, col, .55, .95)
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
        if c[0] > .03 and c[0] > 5 * max(c[1], c[2]): rough = max(rough, .97)                  # what has dried on a thing does not mirror the sky: under a green one it would turn lilac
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
def pier(T, at_, w, y0, y1, d=None, stuff='yardbrick', nick=.010, top=None, c=.035):
    """A shaft of brick, square, with its corners knocked. The courses lie flat and run on round the corner, and what the copper cries runs down. top(x, z): how high it still is there, when somebody has been taking it down."""
    g = T.g; X, Z = w / 2, (d or w) / 2; R = np.array([(-X + c, Z), (0, Z), (X - c, Z), (X, Z - c), (X, 0), (X, -Z + c), (X - c, -Z), (0, -Z), (-X + c, -Z), (-X, -Z + c), (-X, 0), (-X, Z - c)]); R = np.vstack([R, R[:1]]); per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R, axis=0), axis=1))]; per *= max(1, round(per[-1] / .27)) * .27 / per[-1]; m = max(1, int((y1 - y0) / .5)); V, U = [], []; e = np.array([1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1.])[:, None]
    for i in range(m + 1):
        r = R + g.normal(0, nick, (13, 2)) * e; r[-1] = r[0]; y = np.full(13, y0 + (y1 - y0) * i / m)
        if top is not None: y = np.minimum(y, y0 + (np.array([top(a, b) for a, b in R]) - y0) * (i / m) ** .8)
        V.append(np.column_stack([r[:, 0], y, r[:, 1]]) + at_); U.append(np.column_stack([per, -y]))
    V, U = np.concatenate(V), np.concatenate(U); F = grid(None, 12, m); o = len(V); L = V[-13:-1]; V = np.vstack([V, L, L.mean(0)]); U = np.vstack([U, L[:, [0, 2]], L[:, [0, 2]].mean(0)]); T.add((V, np.vstack([F, [(o + i, o + (i + 1) % 12, o + 12) for i in range(12)]]), U), stuff)
def turned(T, P, n=24, stuff='yardbrick', rough=.018, seed=3, at_=(0, 0, 0)):
    """The same, round: a flue, a chimney, a bottle kiln."""
    V, F, U = lathe(P, n); r = max(p[0] for p in P); U = np.column_stack([U[:, 0] * max(1, round(TAU * r / .27)) * .27 / (TAU * r), -U[:, 1]]); V = V * (1 + rough * nz(V, 3, seed))[:, None]; V[n::n + 1] = V[::n + 1]; T.add((V + np.array(at_, float), F, U), stuff)
def kerb(T, c, r, a0, a1, h, d=.32, n=16, stuff='yardbrick', seed=1):
    """A low round wall, or what is left of one: h(share of the way): how high it still is, broken course by course."""
    A = np.linspace(a0, a1, n + 1); H = np.array([max(1, round(h(i / n) / .09)) * .09 for i in range(n + 1)]); g = np.random.default_rng(seed); c = np.array(c, float); V, U, F = [], [], []; P = lambda a, q, y: c + [math.sin(a) * q, y, math.cos(a) * q]
    for i in range(n):
        y = H[i]; a, b = A[i], A[i + 1]; o = len(V); Q = [P(a, r, -.05), P(b, r, -.05), P(b, r, y), P(a, r, y), P(a, r + d, -.05), P(b, r + d, -.05), P(b, r + d, y), P(a, r + d, y)]; u = [a * r, b * r]; k = [((1, 0, 3, 2), 0), ((4, 5, 6, 7), 0), ((3, 7, 6, 2), 1)] + ([((0, 4, 7, 3), 2)] if i == 0 or H[i - 1] < y else []) + ([((5, 1, 2, 6), 2)] if i == n - 1 or H[i + 1] < y else [])
        for q, w in k:
            o = len(V); E = np.array([Q[j] for j in q]); V += list(E); U += [(u[j % 4 in (1, 2)], -Q[j][1]) for j in q] if w == 0 else [(u[j % 4 in (1, 2)], (j > 3) * d) for j in q] if w == 1 else [((j > 3) * d, -Q[j][1]) for j in q]; F += [(o, o + 1, o + 2), (o, o + 2, o + 3)]
    V = np.array(V); F = np.array(F); T.add((V, F, np.array(U)), stuff)
def louvre(T, top, P, w=.50):
    """Slits in a roof that let the smoke out, and by night one sees by them that somebody is at work under it. P: (along the ridge, down from it, which slope)."""
    for x, z, q in P:
        for i in range(3): a, b = z + i * .34, z + i * .34 + .17; V = np.array([(u, top(u, q * v) + .035 + .05 * (v == a), q * v) for v in (a, b) for u in (x - w, x + w)]); T.add((V, np.array([(0, 2, 3), (0, 3, 1)])[:, ::q], np.column_stack([np.array([.62, .50, .42])[i] + V[:, 0] * 0, V[:, 0] * 0]), 1), 'molten')
        T.beam((x - w - .1, top(x, q * z) + .10, q * (z - .08)), (x + w + .1, top(x, q * z) + .10, q * (z - .08)), .12, .10, 'patina', seg=9, bow=0, twist=0)
def torn(g, n, k=9, lo=.70, hi=1.10, fine=.045):
    """The outline of something broken: k corners with straight breaks between them, and a rough edge. Gives n + 1 shares of a radius, the last like the first."""
    a = np.sort((np.arange(k) + g.uniform(-.32, .32, k)) / k * TAU) % TAU; a = np.sort(a); r = g.uniform(lo, hi, k); f = np.linspace(0, TAU, n + 1); q = np.interp(f, np.r_[a[-1] - TAU, a, a[0] + TAU], np.r_[r[-1], r, r[0]]); q = q + g.normal(0, fine, n + 1) * .6 + np.interp(f, np.linspace(0, TAU, n // 2 + 1), g.normal(0, fine, n // 2 + 1)); q[-1] = q[0]; return q
def piece(T, R, a=(0., .5), y=(.75, .45), th=.16, seed=1, n=44, M=np.eye(3), c=(0, 0, 0), lay=None, outer='fired', inner='loam', edge='clayskin', hay=6, lath=5, span_=(.0, 1.47), bore=1.04, k=1.):
    """A piece of a bell's mould, broken all round: burnt clay a hand thick, laid on over lath and chopped straw, and both still stick out of the break. a, y: the middle of it and how far it goes, round the bell and up the bell. M, c: where the bell lies it belongs to; or lay=(place, turned how): it lies by itself, its outside looking down its own z."""
    g = np.random.default_rng(seed); f = np.linspace(0, TAU, n + 1); q = torn(g, n, 7, .62, 1.14); by, br = [b[1] for b in BELL], [b[0] for b in BELL]; Q = (1., .86, .48, .001); w = n + 1; round_ = lambda s: 1 + (q - 1) * s ** 1.6
    at_ = lambda s, e, off: (lambda A, Y: np.column_stack([np.sin(A), Y * 0, np.cos(A)]) * (np.interp(Y, by, br) * bore * R + off)[:, None] + np.column_stack([Y * 0, Y * R, Y * 0]))(a[0] + a[1] * round_(s) * s * np.sin(f), np.clip(y[0] + y[1] * round_(s) * s * np.cos(f), *span_))
    I = np.vstack([at_(s * (1.02 if i == 0 else 1), 0, 0.) for i, s in enumerate(Q)]); O = np.vstack([at_(s * (.93 if i == 0 else .985 if i == 1 else 1), 0, th * (.80 if i == 0 else 1.)) for i, s in enumerate(Q)]); on_ = np.column_stack([np.sin(a[0] + a[1] * np.outer(Q, q * np.sin(f)).ravel()), np.zeros(len(O)), np.cos(a[0] + a[1] * np.outer(Q, q * np.sin(f)).ravel())]); O = O + on_ * (th * .24 * nz(O, 2.6 / R * 1.6, seed))[:, None]; I = I + on_ * (.02 * nz(I, 5 / R * 2, seed + 2))[:, None]
    mid = (I[:w] * .45 + O[:w] * .55); out_ = mid - mid[:-1].mean(0); out_ /= np.linalg.norm(out_, axis=1, keepdims=True); mid = mid + out_ * g.uniform(-.02, .05, (w, 1)) * th * 2.2; mid[-1] = mid[0]; z = A3(math.sin(a[0]), 0, math.cos(a[0]))
    if lay is None: X = lambda V: V @ M.T + np.array(c, float); D = lambda v: v @ M.T
    else: m0 = np.vstack([I, O]).mean(0); B = turn(lay[1]) @ np.array([[math.cos(a[0]), 0, -math.sin(a[0])], [0, 1, 0], [math.sin(a[0]), 0, math.cos(a[0])]]); low = ((np.vstack([I, O]) - m0) @ B.T)[:, 1].min(); X = lambda V: (V - m0) @ B.T + np.array(lay[0], float) - [0, low, 0]; D = lambda v: v @ B.T
    if lay is not None: [T.spot(X(I[w * 2 + j][None])[0], a[1] * R * .62, tuple(np.array((.052, .040, .030)) * g.uniform(.6, 1.6)), .85, .97) for j in range(0, n, max(1, n // 7))]          # the side the bronze was poured against is black, and it does not shine
    for s_, w_ in ((I, .55), (O, .40)):
        for j in g.permutation(n)[:4]: T.spot(X(s_[w + j][None])[0], a[1] * R * g.uniform(.45, .75), (.085, .066, .048) if w_ > .5 else SOOT, w_ * g.uniform(.8, 1.4), .95)
    G = grid(None, n, len(Q) - 1); T.add((X(O), G[:, ::-1], None), outer); inner and T.add((X(I), G, None), inner); E = np.vstack([I[:w], mid, O[:w]]); T.add((X(E), grid(None, n, 2)[:, ::-1], None), edge); wd = th * k
    for i in range(lath): j = int(g.integers(0, n)); s = np.sign(math.cos(f[j])) or 1; p = mid[j] - A3(0, s, 0) * R * .06; e = p + A3(0, s, 0) * R * .06 + A3(g.normal(0, .02), s, 0) * wd * g.uniform(.8, 2.4); T.add(board(X(p[None])[0], X(e[None])[0], wd * .36, wd * .13, g, D(z), ragged=wd * .5, warp=0), 'grey')
    for i in range(hay): j = int(g.integers(0, n)); T.straw(X(mid[j][None])[0], D(out_[j]), 6, wd * 1.9, .045 * wd + .003, open_=.45, droop=.25, r=wd * .22, seg=2)
def shardof(T, p, rot, R, w=1.6, top=.75, seed=1, stuff='patina', edge='oldbronze', n=14, inner='bellin'):
    """A piece of a bell with its lip on: the bead of the lip and the moulding above it are whole, everything else is broken, and the break is as thick as the bell was cast. w: how far it goes round (radians), top: how far up."""
    g = np.random.default_rng(seed); Lo = [(.90, .0), (.955, -.012), (1.0, .02), (1.005, .075), (.965, .125), (.925, .180), (.940, .196), (.938, .222), (.903, .240)]; up_ = np.linspace(.30, top, 5); by, br = [b[1] for b in BELL[2:]], [b[0] for b in BELL[2:]]; Po = Lo + [(float(np.interp(y, by, br)), float(y)) for y in up_]; cy, cr = [b[1] for b in BORE[::-1]], [b[0] for b in BORE[::-1]]; Pi = [(float(np.interp(max(y, 0), cy, cr)), max(y, .0) if i > 1 else (.0, .004)[i]) for i, (_, y) in enumerate(Po)]; m = len(Po) - 1; kn = np.interp(np.linspace(0, 1, n + 1), np.linspace(0, 1, 6), g.uniform(.55, 1., 6)) + g.normal(0, .035, n + 1)
    L_, R_ = (np.interp(np.linspace(0, 1, m + 1), np.linspace(0, 1, 5), g.uniform(-.17, .17, 5)) + g.normal(0, .02, m + 1) for _ in (0, 1)); u = np.linspace(0, 1, n + 1)
    def face_(P): return np.array([(math.sin(A) * r, y if j < 9 else .24 + (y - .24) * kn[i], math.cos(A) * r) for j, (r, y) in enumerate(P) for i, A in enumerate((-w / 2 + L_[j]) * (1 - u) + (w / 2 + R_[j]) * u)])
    O, I = face_(Po), face_(Pi); m0 = np.vstack([O, I]).mean(0); B = turn(rot); q = np.vstack([O, I]); low = ((q - m0) * R @ B.T)[:, 1].min(); X = lambda V: (V - m0) * R @ B.T + np.array(p, float) - [0, low, 0]; F = grid(None, n, m); k = n + 1; T.add((X(O), F, None), stuff); T.add((X(I), F[:, ::-1], None), inner)
    E = [(m * k + i + 1, m * k + i) for i in range(n)] + [((j + 1) * k, j * k) for j in range(m)] + [(j * k + n, (j + 1) * k + n) for j in range(m)] + [(i, i + 1) for i in range(n)]; o = len(O); T.add((X(np.vstack([O, I])), np.array([f for a, b in E for f in ((b, a, a + o), (b, a + o, b + o))]), None), edge); return X
def crownof(T, p, rot, R, seed=1, stuff='greenbell', edge='oldbronze', n=26, r1=.60):
    """The head of a bell, knocked off below the shoulder: a round lid with loops on it, and one of the loops is gone."""
    g = np.random.default_rng(seed); q = torn(g, n, 8, .66, 1.05, .03); f = np.linspace(0, TAU, n + 1); Po = [(.001, 1.505), (.18, 1.503), (.36, 1.495), (.47, 1.468), (.535, 1.42), (.565, 1.36), (.578, 1.31), (.60, 1.20)]; s0 = np.array([0, .18, .36, .475, .56, .63, .68, .80]); M = turn(rot)
    def face_(d): return np.array([(math.sin(a) * r, y, math.cos(a) * r) for s in np.linspace(.001, 1, 8) for a, k in zip(f, q) for l in [min(.80, s * .80 * (k ** s))] for r, y in [(float(np.interp(l, s0, [b[0] for b in Po])) - d * (l > .4), float(np.interp(l, s0, [b[1] for b in Po])) - d * (1 if l < .5 else .5))]])
    O, I = face_(0), face_(.085); X = lambda V: (np.asarray(V, float) - [0, 1.42, 0]) * R @ M.T + np.array(p, float); F = grid(None, n, 7); T.add((X(O), F[:, ::-1], None), stuff); T.add((X(I), F, None), 'bellin'); k = n + 1; E = [(7 * k + i, 7 * k + i + 1) for i in range(n)]; o = len(O); T.add((X(np.vstack([O, I])), np.array([h for a, b in E for h in ((a, a + o, b), (b, a + o, b + o))]), None), edge)
    for j, a in enumerate((.2, 1.25, 2.3)):
        d = A3(math.sin(a), 0, math.cos(a)); P = [d * .30 + UP * 1.47, d * .30 + UP * 1.66, d * .16 + UP * 1.80, d * -.14 + UP * 1.80, d * -.29 + UP * 1.66, d * -.30 + UP * 1.47]
        if j == 1: T.add(tube(X(P[:3]), .062 * R, 8), stuff); T.add(tube(X(P[4:]), .062 * R, 8), stuff)
        else: T.add(tube(X(P), .062 * R, 8), stuff)
    T.add(tube(X([(0, 1.48, 0), (0, 1.80, 0)]), .085 * R, 9), stuff)
def pallet(T, w=.62, L=.62, z0=.10, n=5, gone_=None, broken=None):
    """Boards on two bearers: whoever is cast has to be carried."""
    g = T.g; [T.beam((x * w * .68, .044, z0 - L - .06), (x * w * .68, .044, z0 + L + .06), .095, .080, 'grey', seg=9) for x in (-1, 1)]; s = 2 * L / n
    for i in range(n):
        if i == gone_: continue
        z = z0 - L + s * (i + .5) + g.normal(0, .008); a, b = A3(-w + g.normal(0, .025), .088, z + g.normal(0, .012)), A3(w + g.normal(0, .025), .090, z + g.normal(0, .012))
        if i == broken: b = a + (b - a) * .52
        T.add(board(a, b, s * g.uniform(.80, .93), .036, g, (0, 1, 0), ragged=.05 if i != broken else .14, warp=.005), 'grey'); T.spot((a + b) / 2, s * .4, (.075, .060, .048), .55, .95, b)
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
    """A launder: a gutter of burnt clay along P, black from use, and down in it the bronze, narrower than the gutter and as thin as it can be made to run."""
    P = np.array(P, float); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, UP); s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; b = .018; S_ = [(-w - t * .7, 0), (-w - t, h * .5), (-w - t, h), (-w, h + .012), (-w * .86, h * .55), (-w * .62, b + .014), (0, b), (w * .62, b + .014), (w * .86, h * .55), (w, h + .012), (w + t, h), (w + t, h * .5), (w + t * .7, 0), (-w - t * .7, 0)]; g = T.g
    V = np.array([p + si * (x * g.normal(1, .02)) + UP * (y + g.normal(0, .004) - h * .5) for p, si in zip(P, s) for x, y in S_]); T.add((V, grid(None, len(S_) - 1, len(P) - 1)[:, ::-1], None), stuff); [T.spot(P[i], w * 1.7, (.040, .032, .027), .78, .9, P[i + 1]) for i in range(len(P) - 1)]
    if hot: ribbon(T, P + UP * (h * -.5 + b + .004), UP, s, [w * (.50 + .10 * math.sin(i * 1.9)) for i in range(len(P))], .030, .80, seed=int(len(P)))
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
    """The twelfth. Eleven came out clean. This one split its mould when they broke it, fell over, and lies as it fell, with its mouth to the door; what is left in it has not gone cold, runs over the lip and away to one side, and whoever was in there has got as far as the rim."""
    T = Thing('v_bell_twelfth', 5, sat=.92, light=1.04, blood=.16, S=1024, out=1024, scale=2.6, keeps=(.7, .52), glow=((1., .68, .26), .5, 0.35)); g = T.g; R = 2.95; c = A3(.45, 3.10, 1.55); d = unit([.52, .27, .81]); M = towards([0, -1, 0], d); W = lambda *p: np.array(p, float) * R @ M.T + c
    # the bell itself: a crack from the lip up, and a scale missing where it hit the floor
    for P, s in ((ringed(BELL, (.21, .56, 1.20), .022), 'greenbell'), (BORE, 'bellin')):
        V, F, _ = lathe(P, 38); a = np.arctan2(V[:, 0], V[:, 2]); k = np.exp(-((a - .95 - .10 * np.sin(V[:, 1] * 9)) / .045) ** 2) * sst(.95, .1, V[:, 1]); V = V * (1 - .10 * k[:, None] * [1, 0, 1]); u, f = hem(V, F, ~((k > .55) & (V[:, 1] < .80))); T.add((V[u] * R @ M.T + c, f, None), s)
    for k in range(3): a = k * math.pi / 3; e = A3(math.sin(a), 0, math.cos(a)); T.add(tube([W(*(e * x + UP * y)) for x, y in ((.30, 1.47), (.29, 1.68), (.15, 1.82), (-.15, 1.82), (-.29, 1.68), (-.30, 1.47))], .16, 7), 'greenbell')
    # what has not gone cold: down the low side of the bell, over the lip, on the floor, and there it has found a way round to the right
    dn = unit(-UP - d * (-UP @ d)); s_ = np.cross(d, dn); O = W(0, 0, 0); C, N, X, B = [], [], [], []; bore = lambda y: np.interp(y, [q[1] for q in BORE[::-1]], [q[0] for q in BORE[::-1]])
    for y in np.linspace(1.22, .0, 15): e = .07 * math.sin(y * 4.6) + .02; o = dn * math.cos(e) + s_ * math.sin(e); C.append(O + o * R * bore(y) - d * y * R); N.append(-o); X.append(s_ * math.cos(e) - dn * math.sin(e)); B.append(.05 + .27 * (1 - y / 1.22) ** 1.6)
    L = C[-1]; f_ = unit(d * [1, 0, 1]); up_ = N[-1]
    for a, y, w, z in ((.16, L[1] + .015, .33, 0.), (.29, L[1] - .05, .30, .45), (.35, L[1] * .55, .27, 1.), (.40, .10, .29, .8), (.52, .035, .36, .2), (.78, .018, .38, 0.)): p = L + f_ * a; C.append(A3(p[0], y, p[2])); N.append(unit(up_ * (1 - z) + f_ * z)); X.append(s_); B.append(w)
    ribbon(T, C, N, X, B, .060, np.r_[np.full(15, .84), .82, .80, .76, .72, .66, .60], seed=4); p = L + f_ * .92; p[1] = .012; puddle(T, p, .56, (1.15, .85), .045, seed=11, n=40, tongues=2, hot=.66)
    e = A3(4.10, .012, 1.95); flow(T, [p + [.10, .002, .0], A3(2.05, .012, 2.95), A3(2.75, .012, 2.62), A3(3.30, .012, 2.45), e + [-.25, .002, .05]], [.24, .15, .19, .16, .24], .038, .74, seed=6); puddle(T, e, .98, (1.12, .84), .055, seed=21, n=64, tongues=3, hot=.90)
    for x, l in ((-.20, .16), (.24, .13)): q = O + (dn * math.cos(x) + s_ * math.sin(x)) * R; pour(T, [q - dn * .03 + d * .02, q + d * .09, q + d * .12 - UP * l, A3(q[0] + d[0] * .13, .03, q[2] + d[2] * .13)], .030, .016, 7, hot=.7)
    # whoever is in it: they have got as far as the rim, and hold on to it from inside
    for i, x in enumerate((-2.72, -2.36, -1.92, -1.50, -1.08, .98, 1.40, 1.72, 2.18, 2.52, 3.02)): o = dn * math.cos(x) + s_ * math.sin(x); y = g.normal(0, .10); reach(T, [(.03, .17, -.62 - .1 * y), (.10 * (-1) ** i, .185, -.33), (.0, .078, -.035)], O + o * R * .955 - d * .03, frame3(d + s_ * y * .5, -o), 3.0 * g.uniform(.92, 1.08), 'oldbronze' if i % 3 else 'bronze', tris=175, curl=1.25, splay=.3, long=1.25)
    # and one that got both arms and his face out before it set
    J = dict(hips=(0, .20, -.70), spine=(0, .25, -.58), chest=(0, .38, -.36), neck=(0, .54, -.17), head=(0, .625, -.10), armL=(.205, .45, -.21), foreL=(.39, .27, -.05), handL=(.34, .045, .16), armR=(-.205, .50, -.20), foreR=(-.33, .55, .06), handR=(-.27, .66, .30), clavL=(.07, .48, -.2), clavR=(-.07, .48, -.2))
    q, fp = somebody(T, J, O + dn * R * .80 - d * .42 + s_ * .35, frame3(d + s_ * -.12, -dn), 2.75, 'oldbronze', tris=1750, legs='', gaunt=.95, head=dict(mouth=1.0, gaunt=1., ears=(1, 1)), hands=dict(curl=.45, splay=.5))
    for x in (-.030, .030): T.spot(fp(x, -.001, .078), .055, (1., .68, .26), 1., .5)
    T.spot(fp(0, -.080, .080), .085, (1., .68, .26), 1., .5); T.spot(q((0, .30, -.30)), .5, RUN, .5, .4)
    # the mould it broke out of: burnt clay a hand thick on lath and straw, four pieces that still cling to it, two that lie where they fell, and crumbs
    dl = M.T @ dn; a0 = math.atan2(dl[0], dl[2])
    for i, (a, y, ra, ry) in enumerate(((-1.20, .78, .74, .56), (-2.35, 1.00, .50, .42), (1.40, .84, .56, .52), (2.45, 1.08, .52, .36))): piece(T, R, (a0 + a, ra), (y, ry), .19, seed=31 + i, n=28, M=M, c=c, inner=None, hay=5, lath=5)
    piece(T, R, (0., .40), (.62, .36), .19, seed=44, n=36, lay=(A3(-3.35, -.03, 1.95), (78, 25, 6)), hay=9, lath=6); piece(T, R, (0., .30), (.95, .26), .17, seed=45, n=32, lay=(A3(3.95, -.05, -.05), (-38, 205, 12)), hay=6, lath=5)
    for i in range(6): a = g.uniform(0, TAU); k = g.uniform(.10, .24); o = A3(-3.0, 0, 2.3) if i < 4 else A3(3.3, 0, .6); p = o + [math.sin(a) * g.uniform(.7, 1.5), k * .25, math.cos(a) * g.uniform(.6, 1.2)]; T.add(lump((k, k * .55, k * .8), g, p, .55, 1), 'clayskin'); T.spot(p, k * 1.6, (.10, .078, .056), .7, .95)
    for y, r_ in ((.44, .99), (.98, .85)): P = [W(math.sin(x) * r_, y, math.cos(x) * r_) for x in np.linspace(a0 - 1.95, a0 + 1.55, 16)]; P[-1] = P[-1] + d * .5 - UP * -.4; P[0] = P[0] + d * .45; T.add(tube(P, .055, 4, flat=.45), 'rust')
    # the gantry that was to lift it, and the chain that did not
    side = A3(d[2], 0, -d[0]); b = A3(d[0], 0, d[2])
    for z in (-1, 1):
        q = c + A3(-.4, 0, -1.9) + side * z * 3.75; q[1] = 0
        for e in (-1, 1): T.beam(q + b * e * 1.25 - UP * .2, q + b * e * .14 + UP * 7.75, .30, .28, 'yardoak', seg=1.4)
        T.beam(q + b * -.95 + UP * 2.3, q + b * .95 + UP * 2.3, .20, .18, 'yardoak', seg=1.2)
        if z < 0: top0 = q + UP * 7.55
        else: T.beam(top0 - side * .5, q + UP * 7.60 + side * .5, .36, .38, 'yardoak', seg=1.2, bow=.006); mid = (top0 + q + UP * 7.55) / 2
    for o in (-.55, .55): x = side * o; T.coil(mid + x, side, .27, 2, .055, stuff='bellrope'); T.add(tube([mid + x + b * .2, mid + x * 1.4 + b * .25 - UP * 1.2, mid + x * 1.7 + b * .32 - UP * (2.1 if o > 0 else 1.5)], .050, 5), 'bellrope')
    T.add(tube([mid + b * .1 - UP * .1, W(0, 1.84, 0)], .06, 5, shape=lambda a, i: 1 + .3 * (i % 2)), 'rust')
    # where it lies: the kerb of the pit, what is left of it, the pit's black sand thrown up behind, wedges that somebody still tried
    kerb(T, c * [1, 0, 1] - b * 1.4, 3.85, 2.35, 5.05, lambda t: .30 + .85 * abs(math.sin(t * 5.3 + .9)) * (.55 + .45 * math.sin(t * 17)), .34, 22, seed=2); heap(T, c * [1, 0, 1] - b * 3.8, (3.7, 3.6), .80, n=26, m=4, seed=3); heap(T, (-4.35, 0, .35), (1.15, .95), .50, n=18, m=4, seed=8, rough=.24)
    for q in (-1, 1): p = W(0, .1, 0) + dn * R * 1.0 + s_ * q * 1.1; T.beam(A3(p[0] + q * .6, .02, p[2] + .5), A3(p[0], .52, p[2] - .25), .34, .22, 'yardoak', taper=.6)
    for i in range(7): x = -.9 + .3 * i; a = W(math.sin(a0 + 3.14 + x) * .86, .34 + .05 * i, math.cos(a0 + 3.14 + x) * .86); T.spot(a, .20, PALE, .65, .7, a - UP * g.uniform(.8, 1.9))
    T.spot(W(0, 0, 0) + dn * R * .98, .5, SOOT, .6, .8); return T


# ------------------------------------------------------------------------------------------------ the walls
def yardwall(T, top=4.72, seed=1, hole=None, piers=(-2.12, 2.12), flashing=True, nu=10, nv=9, z=-.06):
    """What all the walls of the yard have in common: brick, a foot, a pier at each end, a string course, copper over the top."""
    ask = slab(T, -2.30, 2.30, -.05, top, z, nu=nu, nv=nv, hole=hole, seed=seed); g = T.g
    for x in piers: pier(T, (x, 0, z + .04), .46, -.08, top + .12, .34); T.beam((x - .30, top + .17, z + .04), (x + .30, top + .17, z + .04), .46, .13, 'loam', seg=9, bow=0, twist=0)
    T.beam((-2.30, .16, z + .05), (2.30, .16, z + .05), .22, .42, 'yardbrick', seg=1.2, bow=.002, twist=0)
    T.beam((-1.88, 3.62, z + .06), (1.88, 3.62, z + .06), .16, .13, 'loam', seg=1.0, bow=.003, twist=0); T.spot((-1.9, 3.58, z + .1), .10, (.085, .072, .056), .55, .95, (1.9, 3.58, z + .1))
    if flashing: flash(T, -1.90, 1.90, top - .02, z + .02, seed=seed)
    return ask
def vault(T, cx, cy, r0, r1, z, n, d=.10, lift=.012, stuff='yardbrick'):
    """Bricks on edge round an arch, hardly further out than the wall; each a little askew, and the soot of the wall is on them too."""
    g = T.g
    for i in range(n): a = math.pi * (i + .5) / n; k = g.uniform(-.012, .012); e = A3(math.cos(a), math.sin(a), 0); o = A3(cx, cy, z + lift + g.normal(0, .006)); T.beam(o + e * (r0 + k), o + e * (r1 + k), math.pi * (r0 + r1) / 2 / n * .93, d, stuff, seg=9, bow=0, twist=g.normal(0, 2.), nick=.006)
    for i in range(n): a = math.pi * (i + .5) / n; T.spot((cx + math.cos(a) * (r0 + r1) / 2, cy + math.sin(a) * (r0 + r1) / 2, z + d * .5), (r1 - r0) * .7, tuple(np.array((.070, .056, .046)) * g.uniform(.7, 1.6)), g.uniform(.35, .75), .95)
@make
def v_bell_wall_brick():
    """The yard wall: brick, black from above, and green from every copper thing that was ever fixed to it. In a niche a bell for whoever wants to be let in."""
    T = Thing('v_bell_wall_brick', 11, sat=.86, light=1.10, blood=.06, S=1024, out=1024, scale=2.0, keeps=(.48, .33)); g = T.g; nic = lambda x, y: .22 if abs(x - .62) < .36 and (1.45 < y < 2.35 or (y >= 2.35 and math.hypot(x - .62, y - 2.35) < .36)) else 0
    yardwall(T, seed=2, nu=26, nv=26, hole=nic); T.beam((.14, 1.40, .02), (1.10, 1.40, .02), .20, .10, 'loam', seg=9, twist=0); q = bell(T, (.62, 1.72, -.08), .17, 1.05, n=18, bands=(.2,), stuff='patina'); T.add(tube([(.62, 2.03, -.08), (.62, 2.16, -.10), (.62, 2.20, -.24)], .018, 5), 'rust'); T.rope([(.62, 1.50, -.07), (.63, 1.30, .10), (.60, .95, .10), (.62, .78, .11)], .015, n=5, stuff='bellrope')
    vault(T, .62, 2.35, .35, .55, -.06, 11); [T.beam((.62 + s * .45, 1.46, -.05), (.62 + s * .45, 2.35, -.05), .19, .10, 'yardbrick', seg=9, bow=0, twist=0) for s in (-1, 1)]
    # a copper pipe from the gutter, burst half way down
    P = [(-1.10, 4.55, .10), (-1.10, 4.1, .16), (-1.12, 3.0, .12), (-1.08, 2.2, .13)]; T.add(tube(spline(P, 3), .085, 9), 'patina'); T.add(tube([(-1.08, 1.75, .13), (-1.10, .9, .13), (-1.10, .28, .14), (-1.06, .12, .30)], .085, 9), 'patina'); T.add(lathe([(.10, 0), (.20, .22), (.21, .30), (.19, .31)], 8), 'patina', (-1.10, 4.52, .12))
    for y in (3.9, 2.9, 1.5, .6): T.add(tube([(-1.24, y, .02), (-1.21, y, .16), (-1.10, y, .235), (-.99, y, .16), (-.96, y, .02)], .022, 5), 'rust')
    T.spot((-1.08, 2.1, .02), .26, PALE, .8, .8, (-1.0, .3, .02)); T.spot((-1.0, .1, .1), .4, GREEN, .8, .8, (-.7, .1, .15)); T.spot((1.55, 4.1, 0), .18, GREEN, .7, .8, (1.5, 1.2, 0)); T.spot((.62, 1.4, .1), .16, PALE, .6, .8, (.66, .4, .1)); T.spot((-1.7, .4, .1), .5, SOOT, .7, .9, (2.0, .3, .1)); T.spot((.62, 2.6, -.05), .50, SOOT, .40, .95, (.66, 3.3, -.05))
    bricks(T, [((x, .035, z), r) for x, z, r in ((1.6, .32, 20), (1.35, .42, 70), (-.2, .34, 10), (-1.6, .36, 50), (1.75, .5, 120), (1.55, .36, 5))]); T.P[-1]['V'] += [0, .075, 0]; return T
@make
def v_bell_wall_channel():
    """The main launder comes out of the furnace house, along the wall and down to the pits. Nobody has told the furnace that they have stopped. One hardly sees the bronze, it runs deep in its gutter; one sees what it does to the brick."""
    T = Thing('v_bell_wall_channel', 12, sat=.88, light=1.04, blood=.04, S=1024, out=1024, scale=2.0, keeps=(.5, .38), burn=.62); g = T.g; yardwall(T, seed=5)
    n0 = len(T.P); P = np.array([(-2.30, 3.24, .24), (-1.5, 3.14, .25), (-.7, 3.02, .26), (.1, 2.91, .26), (.85, 2.82, .26)]); lay = lambda P: trough(T, spline(P, 3), .135, h=.30, t=.06); lay(P); lay([(1.30, 1.50, .27), (.72, 1.42, .28), (.10, 1.33, .30), (-.35, 1.26, .31)])
    pour(T, [(.80, 2.70, .26), (.93, 2.70, .26), (.985, 2.58, .27), (.99, 2.3, .27), (.985, 1.40, .27)], .042, .020, 8, foot=.05, hot=.86); pour(T, [(-.30, 1.14, .31), (-.42, 1.13, .31), (-.47, 1.00, .32), (-.475, .7, .32), (-.47, .05, .33)], .036, .017, 8, foot=.06, hot=.80)
    for x, y in ((-2.0, 3.16), (-1.1, 3.05), (-.2, 2.92), (.62, 2.82), (1.12, 1.44), (.42, 1.35), (-.18, 1.26)): T.beam((x, y - .17, .0), (x, y - .17, .47), .11, .09, 'rust', seg=9, bow=0, twist=0); T.beam((x, y - .62, .0), (x, y - .19, .38), .06, .05, 'rust', seg=9, bow=0, twist=0)
    for x, y, L in ((-1.62, 3.20, .34), (-.42, 3.02, .22), (.30, 2.94, .46), (.55, 1.44, .30), (-.02, 1.38, .5), (-1.9, 3.24, .16)): T.add(tube([(x, y + .06, .425), (x + .01, y + .04, .462), (x, y - L * .5, .462), (x, y - L, .452)], [.020, .026, .020, .005], 6), 'bronze')
    puddle(T, (-.47, .012, .42), .22, (1.5, .9), .05, seed=8, n=40, tongues=2, hot=.60); heap(T, (-.98, 0, .44), (.62, .42), .20, 'slag', n=16, m=3, seed=4); heap(T, (1.35, 0, .30), (.6, .36), .32, 'slag', n=16, m=3, seed=9); [T.add(lump((k, k * .5, k * .8), g, (x, k * .3, z), .4, 1), 'slag') for x, z, k in ((-.05, .52, .09), (.22, .40, .06), (-1.7, .40, .08))]
    for x, y in ((-1.62, 3.0), (.30, 2.8), (.95, 2.6), (-.4, 1.1), (-1.05, .9)): T.spot((x, y, .0), .16, (.10, .065, .035), .8, .7, (x + .02, y - g.uniform(.5, 1.4), .0))
    for x in (-1.75, .5, 1.5): T.spot((x, 3.5, 0), .13, PALE, .75, .8, (x + .05, g.uniform(1.4, 2.4), 0))
    T.spot((-2.2, 3.35, -.04), .22, SOOT, .55, .95, (.9, 2.98, -.04)); return T
@make
def v_bell_wall_kiln():
    """Two ovens for baking the moulds hard. In the left one something was put in to dry and never called for."""
    T = Thing('v_bell_wall_kiln', 13, sat=.86, light=1.18, blood=.05, S=1024, out=512, scale=2.0, keeps=(.58, .44), burn=.62); g = T.g; arch = lambda x, y, cx, w, h: abs(x - cx) < w and (y < h or math.hypot(x - cx, y - h) < w); yardwall(T, seed=8, nu=30, nv=26, hole=lambda x, y: .42 if y > .30 and (arch(x, y, -.98, .62, 1.55) or arch(x, y, .98, .62, 1.55)) else 0)
    for cx in (-.98, .98):
        vault(T, cx, 1.55, .61, .88, -.06, 13, .13, .02)
        for s in (-1, 1): pier(T, (cx + s * .745, 0, -.05), .26, .30, 1.56, .13)
        T.beam((cx - .85, .36, .16), (cx + .85, .36, .16), .36, .12, 'loam', seg=9, twist=0)
    # the left one is open: who is baked in there still kneels
    q = kneeler(T, (-.98, .40, -.14), .98, 8, 'clayskin', eyes=True); [T.spot(q(p), r, c_, k_, .95) for p, r, c_, k_ in (((0, .5, 0), .75, (.085, .068, .050), .62), ((0, 1.0, .05), .28, SOOT, .45), ((0, .2, .3), .36, (.060, .046, .034), .55))]; T.add(board((-1.72, .42, .10), (-1.80, 2.05, .30), .92, .05, g, (.8, 0, .6)), 'patina'); [T.beam((-1.40 - .3, y, .22), (-1.75 - .15, y + .02, .34), .05, .03, 'rust', seg=9) for y in (.8, 1.7)]
    # the right one is shut, and lit
    V, F, _ = lathe([(.60, 0), (.58, .05), (.40, .085), (.001, .10)], 16, .5); V = V @ turn((90, 0, 90)).T; D = np.array([(x, y, .0) for x in (-.60, .60) for y in (.42, 1.56)]); T.add(board((.98, .42, -.10), (.98, 2.10, -.10), 1.14, .07, g, (0, 0, 1)), 'patina'); [T.beam((.42, y, -.04), (1.54, y, -.04), .09, .05, 'rust', seg=9, twist=0) for y in (.78, 1.62)]
    for x in np.linspace(.60, 1.36, 5): T.add(tube([(x, .56, -.055), (x, .68, -.055)], .030, 5), 'molten')
    T.add(tube([(.98, 1.14, -.05), (.98, 1.20, .06), (.98, 1.10, .10), (.98, 1.05, .02)], .022, 5), 'rust')
    for cx in (-.98, .98): T.spot((cx, 2.4, .05), .42, SOOT, .85, .95, (cx + .06, 3.5, .0))
    for k in range(9): T.pole((g.uniform(-.35, .35), .07 + .10 * (k // 4), .30 + .10 * (k % 4) + g.normal(0, .02)), (g.uniform(-.35, .35) + .9 * (-1) ** k * .0 + .55, .07 + .10 * (k // 4), .32 + .10 * (k % 4)), .055, .050, 'bark', n=6, k=2)
    for x in (-1.9, .0, 1.86): T.spot((x, 4.2, 0), .15, GREEN, .7, .8, (x, g.uniform(1.6, 2.8), 0))
    return T
KNEEL = dict(hips=(0, .34, -.16), spine=(0, .46, -.15), chest=(0, .68, -.07), neck=(0, .87, .05), head=(0, .965, .13), thighL=(.10, .30, -.14), shinL=(.17, .12, .26), footL=(.14, .08, -.20), thighR=(-.10, .30, -.14), shinR=(-.17, .12, .26), footR=(-.14, .08, -.20), armL=(.20, .81, .0), foreL=(.29, .58, .11), handL=(.05, .61, .245), armR=(-.20, .81, .0), foreR=(-.29, .53, .12), handR=(-.05, .50, .265), clavL=(.07, .84, 0), clavR=(-.07, .84, 0))
def kneeler(T, c, k=1., ry=0, stuff='clayskin', eyes=False, bone=None, tris=1300, J=KNEEL, seam=True, rot=None, funnel=True, **m):
    """A mould in the shape of somebody on his knees, his arms round himself: thick clay over whoever it was, a seam, two bands of wire, and on the crown the funnel they poured through. J: another way of kneeling; rot: how it lies, if it does not stand; head=None: it has been knocked off."""
    M = turn(rot or (0, ry, 0)); hd = m.pop('head', dict(mouth=1.0, gaunt=0, nose=.8, k=1.18)); q, fp = somebody(T, J, c, M, k, stuff, bone, tris, **{'gaunt': .1, 'bulk': 1.35, 'belly': .25, 'limb_': 1.25, 'feet': None, 'head': hd, 'hands': dict(curl=.3, thick=1.5), 'cell': .0075, **m}); g = T.g
    if fp: [T.spot(fp(x, -.001, .080), .034 * k, (.02, .017, .014) if not eyes else (1., .68, .26), 1, .9) for x in (.030, -.030)]; T.spot(fp(0, -.078, .084), .036 * k, (.02, .017, .014), 1, .9)
    ask = on(T.P[-1]['V'], T.P[-1]['F'])
    if fp and funnel: h = np.array(J['head']) + [0, .14, -.02]; V, F, U = lathe([(.055, 0), (.050, .07), (.085, .15), (.078, .155), (.040, .08), (.001, .06)], 14); T.add((q(V + h), F, U), stuff, bone=bone)
    if seam and J is KNEEL:
        for y, z, tilt in ((.62, -.02, .05), (.40, .0, -.04)): T.add(tube([ask(q((math.sin(a) * .5, y + tilt * math.cos(a), math.cos(a) * .55 + z)))[0] for a in np.linspace(0, TAU, 19)], .012 * k, 4), 'rust', bone=bone)
    return q
BOWED = dict(KNEEL, hips=(0, .31, -.30), spine=(0, .41, -.17), chest=(0, .45, .07), neck=(0, .38, .27), head=(0, .30, .36), thighL=(.10, .27, -.26), shinL=(.17, .11, .12), footL=(.14, .08, -.34), thighR=(-.10, .27, -.26), shinR=(-.17, .11, .12), footR=(-.14, .08, -.34), armL=(.19, .43, .20), foreL=(.33, .25, .36), handL=(.12, .41, .43), armR=(-.19, .43, .20), foreR=(-.32, .22, .38), handR=(-.10, .44, .39), clavL=(.07, .44, .22), clavR=(-.07, .44, .22))
CALLS = dict(KNEEL, chest=(0, .70, -.11), neck=(0, .89, -.06), head=(0, .98, .0), armL=(.20, .84, -.06), foreL=(.40, .92, .10), handL=(.24, 1.13, .16), armR=(-.20, .82, -.06), foreR=(-.34, .60, .10), handR=(-.12, .74, .22), clavL=(.07, .86, -.06), clavR=(-.07, .86, -.06))
def husk(T, a0, a1, k=1.42, c=(0, 0, 0), hinge=None, by=0., n=15, m=9, th=.13, seed=2, top=1., deep=1.62, outer='clayskin', inner='loam'):
    """One half of the outer mould of somebody on his knees: clay a hand thick, inside it the hollow he was in. a0, a1: from where to where it goes round; hinge, by: about which place it has been swung open, and how far; top: how much of its height is left."""
    A = np.linspace(a0, a1, n + 1); Y = np.linspace(0, 1, m + 1) * top; r = np.interp(Y, [0, .25, .5, .72, .85, 1.], [.44, .40, .36, .36, .22, .16]) * k; I, O = [], []
    for j, (y, r_) in enumerate(zip(Y, r)):
        for i, a in enumerate(A): e = 1 if i in (0, n) or j == m else 0; q = (.10 if top == 1. else .16) * nz(np.array([[a * 3, y * 5, float(seed)]]), 1.6, seed + 2)[0] * e; h = y * deep + q * (1 if j else 0); I.append((math.sin(a + q) * r_, h, math.cos(a + q) * r_ * .95)); u = r_ + th + .02 * nz(np.array([[a * 2, y * 4, 5.]]), 1.6, 3)[0]; O.append((math.sin(a + q) * u, h, math.cos(a + q) * u * .95))
    M = turn((0, by, 0)); p = np.array(hinge if hinge is not None else (0, 0, 0), float); I, O = ((np.array(q) - p) @ M.T + p + np.array(c, float) for q in (I, O)); F = grid(None, n, m); w = n + 1; T.add((O, F, None), outer); T.add((I, F[:, ::-1], None), inner); E = [(m * w + i + 1, m * w + i) for i in range(n)] + [((j + 1) * w, j * w) for j in range(m)] + [(j * w + n, (j + 1) * w + n) for j in range(m)]; o = len(O); T.add((np.vstack([O, I]), np.array([f for u, v in E for f in ((v, u, u + o), (v, u + o, v + o))]), None), 'clayskin')
    for y in (.30, .62): 
        if y < top - .08: j = int(round(y / top * m)); T.add(tube([O[j * w + i] + unit((O[j * w + i] - I[j * w + i])) * .012 for i in range(w)], .017, 4, flat=.6), 'rust')
    return O, I
@make
def v_bell_wall_moulds():
    """Shelves for the halves of the moulds. The founder never threw one away: here one sees who has been a bell."""
    T = Thing('v_bell_wall_moulds', 14, sat=.84, light=1.02, blood=.05, S=1024, out=1024, scale=2.0, keeps=(.48, .3)); g = T.g; yardwall(T, seed=11)
    for x in (-1.80, -.02, 1.80): T.beam((x, -.05, .12), (x, 3.42, .10), .13, .13, 'grey', seg=1.4); T.beam((x, -.05, .60), (x, 3.0, .55), .11, .11, 'grey', seg=1.4)
    for y in (.52, 1.52, 2.50): T.beam((-1.92, y, .56), (1.92, y + .03, .56), .09, .10, 'grey', seg=1.5); [T.add(board((-1.92, y + .06, z), (1.92, y + .08, z), .235, .035, g, (0, 1, 0), ragged=.06), 'grey') for z in (.20, .44)]; [T.spot((g.uniform(-1.8, 1.8), y + .08, g.uniform(.15, .55)), g.uniform(.12, .30), (.050, .040, .032), g.uniform(.4, .8), .95) for _ in range(7)]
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
    T = Thing('v_bell_wall_scaffold', 15, sat=.88, light=1.02, blood=.05, S=1024, out=1024, scale=2.0, keeps=(.55, .4)); g = T.g; yardwall(T, seed=14)
    for x in (-1.72, .12, 1.78): T.beam((x, -.1, .72), (x + .03, 4.95, .66), .13, .13, 'grey', seg=1.6); [T.beam((x, y, -.05), (x, y, .86), .10, .10, 'grey', seg=9) for y in (1.72, 3.30)]
    for y in (1.72, 3.30): T.beam((-2.2, y - .10, .70), (2.2, y - .07, .70), .11, .11, 'grey', seg=1.6); [T.add(board((-2.15 + g.uniform(-.05, .05), y + .07, z), (2.15 + g.uniform(-.1, .1), y + .08, z), .225, .04, g, (0, 1, 0), ragged=.12), 'grey') for z in (.16, .40, .63)]; [T.spot((g.uniform(-1.8, 1.8), y + .09, g.uniform(.15, .55)), g.uniform(.12, .30), (.050, .040, .032), g.uniform(.4, .8), .95) for _ in range(7)]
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
    T = Thing('v_bell_roofs', 61, sat=.80, light=.98, blood=.0, S=1024, out=512, scale=3.4, keeps=(.85, .6), burn=.62); g = T.g; X, R, E = 5.0, 8.4, 6.1
    top = lambda x, z: R - abs(z) / 3.2 * (R - E) - .22 * math.exp(-((x + 1.6) / 1.1) ** 2) * (1.2 - abs(z) / 3.2) + .05 * math.sin(x * 2.1 + z)
    def pane(x0, x1, z0, z1, n, m, stuff, up=0.): V = np.array([(x, top(x, z) + up, z) for x in np.linspace(x0, x1, n + 1) for z in np.linspace(z0, z1, m + 1)]); T.add((V, grid(None, m, n)[:, ::(1 if z1 > z0 else -1)], None), stuff)
    for a, b in ((-3.4, .0), (.0, 3.4)): pane(-X - .3, 1.3, a, b, 9, 4, 'sheet'); pane(3.0, X + .3, a, b, 3, 4, 'sheet')
    pane(1.3, 3.0, -3.4, .0, 2, 4, 'sheet'); pane(1.3, 3.0, 2.0, 3.4, 2, 2, 'sheet')          # where the sheets are gone one looks into the fire
    T.add((np.array([(x, 6.3, z) for x in (1.2, 3.1) for z in (.0, 2.1)]), np.array([[0, 1, 3], [0, 3, 2]]), None), 'molten')
    louvre(T, top, ((-3.9, 1.5, 1), (-1.9, 1.9, -1), (.1, 1.5, 1), (4.0, 1.7, -1)))
    for x in (1.35, 2.1, 2.95): T.beam((x, top(x, 0) - .10, -.1), (x, top(x, 2.1) - .10, 2.1), .13, .16, 'yardoak', seg=9)
    for z in (-3.0, 3.0): T.beam((-X, 3.0, z), (X, 3.0, z), 6.4, .4, 'yardbrick', seg=2.2, bow=0, twist=0)
    for x in (-X, X): T.beam((x, 0, 0), (x, 7.0, 0), .4, 5.8, 'yardbrick', seg=9, bow=0, twist=0)
    T.beam((-X - .3, R + .02, 0), (1.3, R + .02, 0), .34, .22, 'patina', seg=1.4, bow=.01); T.beam((3.0, R + .02, 0), (X + .3, R + .02, 0), .34, .22, 'patina', seg=1.4, bow=.01)
    for x in (-3.4, -.4): pier(T, (x, 0, 0), 1.1, R - .4, R + .95, .9); T.beam((x, R + .90, 0), (x, R + 1.1, 0), 1.35, 1.15, 'patina', seg=9); T.add(lathe([(.30, 0), (.001, .01)], 10), 'molten' if x < -1 else 'bellin', (x, R + 1.12, 0))
    for i in range(9): x = g.uniform(-X, X); q = 1 if i % 3 else -1; z = q * g.uniform(.3, 1.2); T.spot((x, top(x, z), z), .16, GREEN, .7, .8); T.spot((x, top(x, z), z), g.uniform(.10, .22), SOOT, .5, .9, (x + .1, top(x, q * 3.2), q * 3.2))
    T.spot((-3.4, R, .3), .8, SOOT, .7, .95); return T
@make
def v_bell_kiln():
    """A bottle kiln of the lower works: brick, as tall as a house, bound with iron, and open at the top. From the wall one looks down its throat."""
    T = Thing('v_bell_kiln', 62, sat=.80, light=1.0, blood=.0, S=1024, out=512, scale=3.0, keeps=(.85, .6), burn=.62); g = T.g
    P = [(2.55, 0), (2.62, 1.4), (2.55, 2.9), (2.25, 4.3), (1.65, 5.6), (1.15, 6.7), (.95, 7.8), (.98, 8.5), (1.12, 8.6), (1.12, 8.85), (.86, 8.88)]; turned(T, P, 24); T.add(lathe([(.86, 8.88), (.80, 8.3), (.72, 7.3)], 20), 'bellin'); T.add(lathe([(.76, 7.9), (.4, 8.02), (.001, 8.0)], 14), 'molten')
    for y, r in ((1.5, 2.66), (3.0, 2.57), (4.35, 2.27), (5.65, 1.68), (7.0, 1.12)): T.add(tube([(math.sin(a) * r, y + .03 * math.sin(a * 2), math.cos(a) * r) for a in np.linspace(0, TAU, 21)], .055, 4, flat=.5), 'rust')
    T.beam((-1.6, 7.9, .3), (1.8, 8.05, -.3), .20, .20, 'yardoak', seg=9); T.beam((1.5, 3.0, -.2), (1.62, 8.4, -.26), .22, .22, 'yardoak', seg=2); bell(T, (1.72, 7.0, -.30), .36, 1.0, n=12, bands=(.2,), stuff='greenbell', lite=True)
    for a in np.linspace(0, TAU, 8)[:-1]: T.spot((math.sin(a) * 1.0, 8.5, math.cos(a) * 1.0), .30, SOOT, .7, .95, (math.sin(a) * 1.3, 6.4, math.cos(a) * 1.3))
    return T
@make
def v_bell_stack():
    """A chimney of the lower works with the house its fire stands in: tall, leaning a little, bound with copper, and at the top one sees that it is still being fed. (Outside as well: gen.js puts it between the roofs, half as large as it is here.)"""
    T = Thing('v_bell_stack', 63, sat=.80, light=1.0, blood=.0, S=1024, out=512, scale=3.4, keeps=(.85, .6), burn=.62); g = T.g; lean = lambda y: .0022 * y * y
    P = [(1.75, 0), (1.70, 3.0), (1.62, 3.4), (1.45, 7.0), (1.22, 11.5), (1.05, 15.6), (1.22, 15.9), (1.30, 16.4), (1.12, 16.6), (1.12, 17.1), (.84, 17.2)]; n0 = len(T.P); turned(T, P, 22, at_=(-1.4, 0, -.6)); T.add(lathe([(.86, 17.2), (.80, 16.6), (.74, 15.9)], 18), 'bellin', (-1.4, 0, -.6)); bath(T, (-1.4, 16.55, -.6), .80, hot=.98, seed=3, n=18)
    for y, r in ((4.4, 1.60), (7.6, 1.44), (10.6, 1.29), (13.4, 1.16)): T.add(tube([(math.sin(a) * r - 1.4, y + .04 * math.sin(a * 2), math.cos(a) * r - .6) for a in np.linspace(0, TAU, 23)], .075, 4, flat=.5), 'patina')
    for q in T.P[n0:]: q['V'][:, 0] += lean(q['V'][:, 1])
    # the house at its foot, half its roof gone where the heat was
    for x0, x1, z in ((-3.6, 3.6, 2.6), (-3.6, 3.6, -2.6)): V = np.array([(x, y, z) for y in (0, 6.2) for x in (x0, x1)]); T.add((V, np.array([(0, 1, 3), (0, 3, 2)])[:, ::(1 if z > 0 else -1)], np.column_stack([V[:, 0], -V[:, 1]])), 'yardbrick')
    for x in (-3.6, 3.6): V = np.array([(x, 0, -2.6), (x, 0, 2.6), (x, 6.2, 2.6), (x, 6.2, -2.6), (x, 8.4, 0)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3), (3, 2, 4)])[:, ::(-1 if x > 0 else 1)], np.column_stack([V[:, 2], -V[:, 1]])), 'yardbrick')
    top = lambda x, z: 8.5 - abs(z) / 3.0 * 2.6 - .16 * math.exp(-((x - 1.0) / 1.0) ** 2)
    for z0, x0, x1 in ((-3.0, -3.9, 3.9), (3.0, -3.9, .5), (3.0, 2.7, 3.9)): V = np.array([(x, top(x, z) + .03 * math.sin(x * 5 + z), z) for x in np.linspace(x0, x1, 6) for z in np.linspace(0, z0, 4)]); T.add((V, grid(None, 3, 5)[:, ::(1 if z0 > 0 else -1)], None), 'sheet')
    T.add((np.array([(x, 6.5, z) for x in (.4, 2.8) for z in (.0, 2.8)]), np.array([[0, 1, 3], [0, 3, 2]]), None), 'molten'); [T.beam((x, top(x, 0) - .12, 0), (x, top(x, 2.9) - .12, 2.9), .14, .16, 'yardoak', seg=9) for x in (.6, 1.6, 2.6)]; T.beam((-3.9, 8.52, 0), (3.9, 8.52, 0), .36, .22, 'patina', seg=9)
    louvre(T, top, ((-2.6, 1.5, 1), (-.3, 1.6, -1), (2.0, 1.6, -1)), .55)
    for x in (-2.4, -1.0, 3.2): T.spot((x, top(x, 1), 1), .5, SOOT, .5, .9, (x, top(x, 2.6), 2.6))
    for a in np.linspace(0, TAU, 7)[:-1]: T.spot((-1.0 + math.sin(a) * 1.15, 16.4, -.6 + math.cos(a) * 1.15), .45, SOOT, .75, .95, (-1.2 + math.sin(a) * 1.25, 12.6, -.6 + math.cos(a) * 1.25))
    return T
@make
def v_bell_post_pier():
    """A pier of the yard: brick with a cap of copper, and all it has cried in a hundred years."""
    T = Thing('v_bell_post_pier', 21, sat=.88, light=1.08, blood=.05, S=1024, out=512, scale=2.0, keeps=(.7, .5)); g = T.g
    pier(T, (0, 0, 0), .90, .42, 4.40); pier(T, (0, 0, 0), 1.12, -.1, .50, stuff='loam', c=.07, nick=.016); pier(T, (0, 0, 0), 1.02, 4.30, 4.46); pier(T, (0, 0, 0), 1.12, 4.44, 4.62)
    V = np.array([(x * w, y, z * w) for w, y in ((.66, 4.58), (.68, 4.66), (.40, 4.98), (.17, 5.22), (.10, 5.30)) for x, z in ((-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1))]); T.add((V, grid(None, 8, 4)[:, ::-1], None), 'patina'); T.add(lump((.15, .17, .15), g, (0, 5.42, 0), .03, 2), 'patina'); T.add(tube([(0, 5.52, 0), (0, 5.72, 0)], [.03, .004], 5), 'patina')
    for s, (nx, nz_) in enumerate(((0, 1), (1, 0), (0, -1), (-1, 0))):
        for x in np.linspace(-.35, .35, 4): a = A3(nx * .45 + nz_ * x, 4.36, nz_ * .45 + nx * x); T.spot(a, g.uniform(.05, .11), PALE if g.random() < .4 else GREEN, .80, .8, a - [0, g.uniform(.5, 2.6), 0])
    T.spot((0, .62, 0), .72, (.045, .038, .032), .55, .95); T.add(tube([(0, 2.6, .44), (0, 2.6, .58), (0, 2.45, .62), (0, 2.36, .56)], .025, 5), 'rust'); T.spot((0, 2.3, .46), .12, (.16, .08, .04), .7, .8, (0, 1.5, .46)); return T
@make
def v_bell_post_flue():
    """A flue. It goes down further than the yard does."""
    T = Thing('v_bell_post_flue', 22, sat=.86, light=1.18, blood=.04, S=1024, out=512, scale=2.0, keeps=(.72, .58)); g = T.g; turned(T, [(.58, -.1), (.58, .42), (.50, .50), (.47, 1.6), (.44, 2.8), (.41, 4.1), (.40, 4.9), (.50, 5.0), (.50, 5.18), (.40, 5.24), (.36, 5.42), (.30, 5.42), (.28, 4.6)], 24)
    for y, r in ((1.05, .505), (2.2, .478), (3.4, .452), (4.5, .425)): T.add(tube([(math.sin(a) * r, y + .02 * math.sin(a), math.cos(a) * r) for a in np.linspace(0, TAU, 17)], .038, 4, flat=.5), 'patina')
    P = [(.52, .2, .30), (.50, 1.2, .32), (.46, 2.5, .28), (.42, 3.6, .22), (.20, 3.95, .20)]; T.add(tube(spline(P, 3), .075, 8), 'patina'); T.add(lathe([(.02, .0), (.30, .0), (.40, .12), (.40, .16), (.12, .30), (.001, .33)], 14), 'patina', (0, 5.62, 0)); [T.add(tube([(math.sin(a) * .33, 5.35, math.cos(a) * .33), (math.sin(a) * .33, 5.68, math.cos(a) * .33)], .022, 4), 'rust') for a in (0, 1.57, 3.14, 4.71)]
    for a in np.linspace(0, TAU, 9)[:-1]: p = A3(math.sin(a) * .46, 5.0 if a % 2 < 1 else 3.38, math.cos(a) * .46); T.spot(p, .09, PALE if a % 2 < 1 else GREEN, .8, .8, p - [0, g.uniform(.6, 2.1), 0])
    T.spot((0, 5.3, .3), .5, SOOT, .7, .95); return T
@make
def v_bell_post_derrick():
    """A mast of oak with one bell on an arm. It is rung when somebody falls into a pit; one hears it often."""
    T = Thing('v_bell_post_derrick', 23, sat=.9, light=1.09, blood=.05, S=1024, out=512, scale=1.9, keeps=(.68, .52)); g = T.g; T.beam((0, -.2, 0), (.05, 5.55, .02), .34, .32, 'yardoak', seg=1.0, bow=.006); T.beam((-.55, -.05, .0), (.55, -.02, .0), .30, .24, 'yardoak', seg=9); T.beam((0, -.05, -.55), (0, -.02, .55), .30, .22, 'yardoak', seg=9)
    for x, z in ((.5, 0), (-.5, 0), (0, .5), (0, -.5)): T.beam((x, .06, z), (x * .22, 1.05, z * .22), .14, .12, 'yardoak', seg=9)
    T.beam((.0, 4.72, -.35), (.02, 4.80, 1.02), .20, .20, 'yardoak', seg=9); T.beam((0, 3.95, .10), (0, 4.70, .78), .13, .12, 'yardoak', seg=9); bell(T, (0, 3.98, .80), .30, 1.0, n=16, bands=(.2, 1.2), stuff='greenbell'); T.add(tube([(0, 4.50, .80), (0, 4.72, .80)], .03, 5), 'rust'); T.rope([(0, 3.68, .80), (.02, 2.6, .60), (.02, 1.5, .28), (.05, 1.30, .20)], .016, stuff='bellrope'); T.coil((.02, 1.35, .0), (0, 1, 0), .20, 3, .022, stuff='bellrope'); T.coil((.03, 4.1, .0), (0, 1, 0), .20, 2, .024, stuff='rust')
    V = np.array([(x * w, y, z * w) for w, y in ((.24, 5.50), (.25, 5.56), (.03, 5.82)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 2)[:, ::-1], None), 'patina'); [T.spot((x, 5.5, z), .08, PALE, .8, .8, (x, g.uniform(2.5, 4.4), z)) for x, z in ((.12, .16), (-.12, .16), (.17, -.05), (-.17, .03), (0, -.17))]; return T
@make
def v_bell_post_stub():
    """A pier somebody took down for its bricks as far as he could reach."""
    T = Thing('v_bell_post_stub', 24, sat=.88, light=1.09, blood=.08, S=1024, out=512, scale=1.4, keeps=(.65, .48)); g = T.g; pier(T, (0, 0, 0), 1.10, -.1, .50, stuff='loam', c=.07, nick=.016); pier(T, (0, 0, 0), .90, .45, 1.17)
    for i, (x, z, w, d, y) in enumerate(((-.25, -.25, .40, .40, 2.52), (.20, -.25, .50, .40, 1.98), (-.25, .17, .40, .46, 2.16), (.06, .20, .24, .50, 1.62), (.30, .10, .28, .30, 1.35))): pier(T, (x, 0, z), w, 1.12, y, d, c=.012, nick=.006)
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
    T = Thing('v_bell_hung', 31, sat=.92, light=1.06, blood=.12, out=512, S=1024, scale=1.6, keeps=(.72, .56)); g = T.g; gallows(T, 1.12, 3.15, .17, .80); q = bell(T, (0, 1.42, 0), .66, 1.02, n=22, bands=(.2, .56, 1.2), swing=.10); T.add(tube([q(0, 1.75, 0), (0, 3.2, 0)], .05, 6), 'rust')
    for x in (-.14, .14): T.coil((x, 3.22, 0), (1, 0, 0), .135, 2, .024, stuff='rust')
    V, F, _ = lathe([(.52, 0), (.55, .02), (.55, .10), (.52, .12)], 16, .5); T.add(put((V, F, None), (.08, 2.78, 0), (90, 90, 0), .6), 'yardoak'); T.rope([q(.15, -.35, 0), (.12, 1.0, .05), (.16, .62, .10), (.10, .40, .14)], .018, stuff='bellrope'); T.coil((.12, .68, .09), (0, 1, .1), .030, 5, .020, stuff='sally', n=8)
    for a in (.3, 1.4, 2.6, 3.9, 5.2): p = q(math.sin(a) * .97, .12, math.cos(a) * .97); T.spot(p, .06, PALE, .7, .7, p - [0, .04, 0])
    T.spot(q(.55, .1, .85), .10, (.50, .35, .15), .85, .3); T.spot((.0, .02, .1), .35, GORE, .8, .5); sandring(T, .95, .09, .25, seed=3); return T
@make
def v_bell_frame():
    """Eleven bells, by size, in the order they were rung for. They have left a hook for the last, and measured the rope."""
    T = Thing('v_bell_frame', 32, sat=.92, light=1.06, blood=.10, out=1024, S=1024, scale=2.2, keeps=(.65, .55)); g = T.g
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
    T = Thing('v_bell_kneel', 33, sat=.80, light=1.00, blood=.08, out=512, S=1024, scale=1.3, keeps=(.65, .46)); g = T.g; kneeler(T, (0, .10, 0), 1.42, 0, tris=2300); pallet(T, z0=.12)
    for x in (-1, 1): T.pole((x * .52, .02, -.30), (x * .10, 1.18, -.22), .030, .026, 'bark', k=3, n=6)
    T.spot((0, .12, .4), .30, (.12, .09, .06), .6, .9); T.spot((0, 1.75, .12), .08, RUN, .8, .4, (.03, 1.42, .28)); return T
@make
def v_bell_kneel_b():
    """This one they have opened. He was still holding on to himself. He is bronze all the way in; the rods the metal came down by are still on him, and the seam where the halves met. Where his eyes were it has not quite set."""
    T = Thing('v_bell_kneel_b', 34, sat=.92, light=1.10, blood=.06, out=512, S=1024, scale=1.3, keeps=(.7, .54), burn=.62); g = T.g; ears = lambda C, q: [C.path([(x * .12, .84, -.10), (x * .13, .98, -.20), (x * .05, 1.13, -.25)], [.017, .014, .015], .010, n=3) for x in (-1, 1)]; q, fp = somebody(T, KNEEL, (0, .08, 0), np.eye(3), 1.34, 'bronze', tris=1450, feet=dict(), gaunt=.85, head=dict(mouth=1.0, gaunt=1., eyes=.4), hands=dict(curl=.45)); ask = on(T.P[0]['V'], T.P[0]['F'])
    for x in (.030, -.030): T.spot(fp(x, -.002, .078), .034, (.012, .010, .009), 1, .95)
    T.spot(fp(0, -.080, .080), .044, (.012, .010, .009), 1, .95); a = fp(.031, -.014, .082); T.add((lambda m: (m[0], m[1], np.column_stack([np.full(len(m[0]), .62), m[0][:, 0] * 0]), 1))(tube(spline([a, a + [.002, -.05, .006], a + [.012, -.10, -.004], a + [.008, -.15, -.016]], 3), [.010, .009, .008, .007, .006, .005, .005, .006, .007, .004], 6)), 'molten')
    # what a founder would have sawn off: the seam over the crown and down the back, the rods and the cup they all came from
    P = [ask(q((0, .97 + .20 * math.cos(x), .10 + .20 * math.sin(x))))[0] for x in np.linspace(.9, -1.6, 9)] + [ask(q((0, y, -.40)))[0] for y in (.80, .68, .56, .44, .34)]; T.add(tube(P, .010, 4, flat=.5), 'bronze'); cup = q((0, 1.22, -.20))
    for p in ((.20, .83, -.02), (-.20, .83, -.02), (.0, 1.10, .06), (.12, .52, -.24), (-.13, .40, -.26)): b = ask(q(p))[0]; T.add(tube(spline([b, b + (cup - b) * .35 + [p[0] * .5, .02, -.12], cup - [0, .10, 0]], 2), [.021, .017, .016, .018, .022], 6), 'oldbronze')
    T.add(lathe([(.030, -.12), (.034, -.02), (.085, .07), (.078, .075), (.03, .01), (.001, .0)], 14), 'oldbronze', cup); s = ask(q((-.29, .56, .12)))[0]; T.add(tube([s, s + [-.09, .02, .05]], [.020, .018], 7), 'oldbronze'); s = ask(q((.17, .14, .30)))[0]; T.add(tube([s, s + [.05, .02, .11]], [.022, .019], 7), 'oldbronze')
    for p, r in (((.20, .74, -.12), .13), ((-.16, .60, -.20), .12), ((.10, .22, .24), .10), ((-.26, .60, .08), .07), ((.0, .52, -.24), .12), ((-.07, 1.04, .0), .06), ((.14, .30, -.2), .09)): T.spot(q(p), r * 1.3, (.36, .30, .22), .92, .96)          # clay that has not come off yet
    for p, e in (((.20, .84, .02), (.23, .62, .06)), ((-.14, .72, .10), (-.12, .50, .14)), ((.05, .70, .12), (.04, .48, .16))): T.spot(q(p), .05, GREEN, .7, .7, q(e))
    T.spot(q((0, .30, .10)), .20, SOOT, .45, .7)
    # the back of the mould still stands behind him, no higher than his shoulders; the front lies in pieces
    husk(T, 2.00, TAU - 2.00, 1.36, (0, 0, -.13), top=.60, seed=2, n=15, m=6)
    for x, z, s, a in ((.70, .42, .34, 20), (-.62, .62, .30, 80), (.20, .92, .20, 150)): piece(T, .62, (0., .62 * s / .3), (.55, .40 * s / .3), .085, seed=int(a) + 3, n=15, lay=(A3(x, -.01, z), (84 if a != 80 else -78, a, 8)), outer='clayskin', hay=0, lath=1)
    T.spot((0, .03, .5), .45, SOOT, .7, .9); return T
@make
def v_bell_kneel_c():
    """He bent down until his forehead was on the boards, and put his hands over the back of his head. They made the mould round that as well."""
    T = Thing('v_bell_kneel_c', 71, sat=.80, light=1.00, blood=.08, out=512, S=1024, scale=1.2, keeps=(.65, .46)); g = T.g; q = kneeler(T, (0, .10, 0), 1.42, 0, tris=2300, J=BOWED, funnel=False, head=dict(mouth=.3, gaunt=0, nose=.8, k=1.15, R=turn((62, 0, 0)).T, up=.02, ahead=.03)); pallet(T, z0=.05, broken=4); V, F, U = lathe([(.060, -.03), (.052, .07), (.090, .15), (.082, .155), (.040, .08), (.001, .06)], 14); T.add((q(V @ turn((-14, 0, 5)).T + [.0, .535, -.03]), F, U), 'clayskin'); ask = on(T.P[0]['V'], T.P[0]['F'])
    for z in (-.12, .12): T.add(tube([ask(q((math.sin(a) * .5, .40 + .5 * math.cos(a), z + .05 * math.sin(a))))[0] for a in np.linspace(-1.55, 1.55, 14)], .017, 4), 'rust')
    T.spot(q((0, .62, -.02)), .10, RUN, .7, .4, q((.12, .42, .05))); T.spot((0, .10, .5), .34, (.10, .075, .05), .7, .9); return T
@make
def v_bell_kneel_d():
    """He had one arm up when they closed it. The head has come off since; it is as hollow as all the rest, and it lies where it fell."""
    T = Thing('v_bell_kneel_d', 72, sat=.80, light=1.00, blood=.10, out=512, S=1024, scale=1.4, keeps=(.65, .44)); g = T.g; cut = lambda C, q: (C.egg((0, 1.02, -.02), (.12, .125, .12), None, .006, -1), C.egg((0, .90, -.05), (.036, .10, .036), None, .006, -1)); q = kneeler(T, (0, .10, 0), 1.42, 0, tris=2150, J=CALLS, head=None, extra=cut); pallet(T, z0=.12, gone_=0)
    T.spot(q((0, .90, -.04)), .065, (.012, .011, .010), 1, .95); T.spot(q((0, .885, .02)), .05, RUN, .85, .4, q((.03, .66, .10))); T.spot(q((-.04, .88, -.09)), .04, RUN, .8, .4, q((-.07, .60, -.20)))
    # the head, upright no longer
    from flesh import Clay, face, fewer
    C = Clay(.006); p = face(C, np.zeros(3), 1.18, None, 1.0, .8, 1., 0, (0, 0)); C.egg((0, -.12, -.01), (.10, .055, .10), None, .004, -1); C.egg((0, -.05, -.01), (.045, .07, .045), None, .004, -1); V, F, N = C.skin(); v, f = fewer(V, F, 520); M = turn((-64, 38, 12)); X = lambda V: np.asarray(V, float) * 1.42 @ M.T + [.66, .14, .60]; T.add((X(v), f, None), 'clayskin', fine=(X(V), N @ M.T)); [T.spot(X(p(x, -.001, .080)), .045, (.02, .017, .014), 1, .9) for x in (.03, -.03)]; T.spot(X(p(0, -.078, .084)), .050, (.02, .017, .014), 1, .9); T.spot(X((0, -.10, -.01)), .07, (.012, .011, .010), 1, .95)
    for x, z, k in ((.40, .80, .05), (.92, .46, .04), (.52, .36, .035)): T.add(lump((k, k * .6, k * .8), g, (x, k * .4, z), .5, 1), 'clayskin')
    T.pole((-.52, .02, -.30), (-.10, 1.18, -.26), .030, .026, 'bark', k=3, n=6); return T
@make
def v_bell_kneel_e():
    """This one was not dry. It has broken in two across the belly: what kneels, kneels on, and the rest lies beside it with its arms round nothing."""
    T = Thing('v_bell_kneel_e', 73, sat=.80, light=1.00, blood=.10, out=512, S=1024, scale=1.2, keeps=(.68, .5)); g = T.g; pallet(T, z0=.12, broken=1)
    low = lambda C, q: (C.egg((0, .86, -.05), (.42, .37, .40), None, .006, -1), C.egg((0, .44, -.14), (.078, .12, .058), None, .006, -1)); q = kneeler(T, (0, .10, 0), 1.42, 0, tris=1150, head=None, arms='', extra=low, seam=False); T.spot(q((0, .46, -.14)), .13, (.012, .011, .010), 1, .95); T.spot(q((.10, .46, -.02)), .05, RUN, .7, .4, q((.12, .30, .05)))
    up_ = lambda C, q: (C.egg((0, .22, -.14), (.42, .29, .42), None, .006, -1), C.egg((0, .54, -.13), (.085, .16, .062), None, .006, -1)); q = kneeler(T, (.60, .36, .82), 1.42, 0, tris=1500, rot=(-6, 62, 97), extra=up_, seam=False, legs=''); T.spot(q((0, .50, -.13)), .15, (.012, .011, .010), 1, .95); T.spot(q((0, .60, -.1)), .10, (.012, .011, .010), 1, .95)
    for x, z, k in ((-.10, .86, .06), (.06, 1.02, .045), (-.36, .78, .035), (.30, .52, .05)): T.add(lump((k, k * .6, k * .8), g, (x, k * .4, z), .5, 1), 'clayskin')
    return T
@make
def v_bell_kneel_f():
    """The outer mould, half shut. They were called away before the wedges were in, and whoever is inside has got his fingers in the gap."""
    T = Thing('v_bell_kneel_f', 74, sat=.80, light=.96, blood=.14, out=512, S=1024, scale=1.4, keeps=(.68, .48)); g = T.g; pallet(T, .74, .74, z0=0., n=6); k = 1.42; c = A3(0, .10, -.02); husk(T, math.pi / 2, math.pi * 1.5, k, c, seed=6, n=14); husk(T, -math.pi / 2, math.pi / 2, k, c, hinge=(-.44 * k - .06, 0, 0), by=-31, seed=9, n=14)
    T.add(lathe([(.18 * k, 0), (.13, .06), (.085, .10), (.080, .20), (.13, .30), (.12, .31), (.05, .20), (.001, .18)], 16), 'clayskin', c + [0, 1.58, -.06]); V, F, _ = lathe([(.36, .02), (.40, .5), (.34, 1.0), (.18, 1.35), (.001, 1.5)], 12); T.add((V * [1, 1, .72] + c + [0, 0, -.06], F, None), 'pit')
    lumpface(T, c + [.30, 1.03, .20], frame3((.62, .12, .78), (0, 1, 0)), .118, 'flesh', tris=420, open_=.9)
    for y, x, r in ((.78, .60, 1.35), (1.18, .52, 1.25)): o = c + [x, y, .10 if y < 1 else .13]; reach(T, [(-.02, -.05, -.30), (.0, -.02, -.20), (0, 0, -.03)], o, frame3((.55, .10, .80), (.75, .15, -.50)), r, 'flesh', tris=300, curl=1.15, splay=.5); T.spot(o, .11, GORE, .85, .35, o + [.02, -.34, .02])
    T.pole((.95, .0, .62), (.66, .92, .16), .028, .024, 'bark', k=3, n=6); stain(T, (.55, .11, .42), .16); return T
@make
def v_bell_kneel_g():
    """The clay is still soft on the boards. Two knees, two shins, ten toes; and the rope they had him by."""
    T = Thing('v_bell_kneel_g', 75, sat=.82, light=.96, blood=.16, out=512, S=1024, scale=1.0, keeps=(.6, .4)); g = T.g; pallet(T, z0=.12); n = 24; X, Z = np.linspace(-.52, .52, n + 1), np.linspace(-.52, .60, n + 1); V = np.array([(x, 0, z) for z in Z for x in X]); e = np.minimum(.52 - np.abs(V[:, 0]), np.minimum(V[:, 2] + .52, .60 - V[:, 2])) + .05 * nz(V, 4, 3); y = .062 * sst(-.02, .07, e) + .0025 * nz(V, 9, 5); egg = lambda x, z, a, b, k, r=0.: k * np.clip(1 - ((((V[:, 0] - x) * math.cos(r) + (V[:, 2] - z) * math.sin(r)) / a) ** 2 + ((-(V[:, 0] - x) * math.sin(r) + (V[:, 2] - z) * math.cos(r)) / b) ** 2), -.35, 1) * (((V[:, 0] - x) / a) ** 2 + ((V[:, 2] - z) / b) ** 2 < 2.1)
    for s in (-1, 1): y -= np.maximum(0, egg(s * .23, .34, .105, .125, .095)); y += .3 * np.maximum(0, -egg(s * .23, .34, .105, .115, .075)) * .5; y -= np.maximum(0, egg(s * .21, .05, .066, .29, .066, s * -.08)); y -= np.maximum(0, egg(s * .19, -.31, .055, .10, .040)); [y.__isub__(np.maximum(0, egg(s * (.13 + .032 * i), -.45 + .010 * i, .020, .030, .035))) for i in range(5)]
    k = np.hypot(V[:, 0] / .54, V[:, 2] / .60); V[:, 0] *= 1 + .05 * nz(V, 3, 8); V[:, 1] = np.maximum(y, -.01) + .105; T.add((V, grid(None, n, n)[:, ::-1], None), 'loam'); [T.spot((s * .23, .12, .34), .10, (.055, .042, .032), .75, .6) for s in (-1, 1)]; [T.spot((s * .21, .12, .20), .06, (.060, .046, .035), .70, .6, (s * .20, .12, -.30)) for s in (-1, 1)]
    T.rope([(.62, .13, -.30), (.50, .17, -.12), (.30, .185, .02), (.05, .18, .10), (-.16, .185, .02), (-.05, .19, -.14), (.14, .20, -.06), (.20, .19, .12), (.02, .18, .24)], .019, stuff='bellrope'); T.rope([(.62, .13, -.30), (.74, .05, -.10), (.70, .025, .25), (.90, .025, .52)], .019, stuff='bellrope'); stain(T, (.05, .17, .13), .10, 3, down=.1); T.spot((.30, .15, .48), .07, GORE, .9, .35); T.spot((.72, .02, .3), .20, GORE, .8, .4)
    for x in (-1, 1): T.pole((x * .50, .02, -.34), (x * .46, 1.02, -.36), .030, .026, 'bark', k=3, n=6)
    T.pole((-.56, .86, -.335), (.56, .90, -.315), .024, .022, 'bark', k=3, n=6); return T
@make
def v_bell_pit():
    """The pit under the crane. The mould is buried to its shoulders, the bronze is going in, and through the hole they left for the air somebody has put his hand."""
    T = Thing('v_bell_pit', 35, sat=.90, light=1.06, blood=.10, out=1024, S=1024, scale=2.3, keeps=(.65, .5), burn=.62); g = T.g
    for i in range(18): a = i * TAU / 18; T.beam((math.sin(a) * 1.72 - math.cos(a) * .29, .13, math.cos(a) * 1.72 + math.sin(a) * .29), (math.sin(a) * 1.72 + math.cos(a) * .29, .13 + g.normal(0, .012), math.cos(a) * 1.72 - math.sin(a) * .29), .34, .32, 'yardbrick', seg=9, bow=0, twist=0)
    V, F, _ = lathe([(1.60, .16), (1.25, .22), (1.02, .34), (.98, .36)], 28); V = V * (1 + .05 * nz(V, 2.4, 3))[:, None]; T.add((V, F, None), 'castsand')
    P = [(1.00, .20), (.99, .55), (.93, .95), (.80, 1.40), (.66, 1.72), (.45, 1.90), (.22, 1.97), (.20, 2.12), (.30, 2.26), (.26, 2.27), (.13, 2.10), (.001, 2.08)]; V, F, _ = lathe(P, 28); V = V * (1 + .025 * nz(V, 3, 6))[:, None]; T.add((V, F, None), 'clayskin')
    for y in (.62, 1.10, 1.56): r = np.interp(y, [p[1] for p in P[:6]], [p[0] for p in P[:6]]) + .02; T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 21)], .030, 4, flat=.5), 'rust')
    bath(T, (0, 2.165, 0), .264, hot=.95, seed=5, n=26)
    # the hand, out of the air hole, as far as the elbow
    T.add(tube([(.42, 1.78, .38), (.47, 1.95, .42)], [.12, .14], 9, cap=False), 'clayskin'); reach(T, [(0, 0, -.42), (.03, .02, -.13), (0, 0, .13)], (.47, 2.02, .42), frame3((.25, 1, .22), (-.3, .2, 1)), 1.5, 'flesh', tris=420, curl=.75, splay=.7); T.spot((.45, 1.92, .42), .16, GORE, .9, .4, (.60, 1.3, .62)); T.spot((.50, 2.3, .45), .07, (.10, .04, .03), .8, .6)
    # the crane: a mast, an arm, a ladle of bronze that is being tipped
    T.beam((-2.15, -.1, -1.35), (-2.10, 4.7, -1.30), .28, .28, 'yardoak', seg=1.6); [T.beam((-2.15 + x, .05, -1.35 + z), (-2.13, 1.35, -1.33), .16, .15, 'yardoak', seg=9) for x, z in ((.9, 0), (-.9, 0), (0, .9), (0, -.9))]; T.beam((-2.7, 4.42, -1.62), (.42, 4.66, .18), .22, .24, 'yardoak', seg=1.4); T.beam((-2.12, 3.2, -1.30), (-.95, 4.45, -.62), .15, .15, 'yardoak', seg=9)
    T.add(tube([(-.33, 4.40, -.05), (-.33, 3.62, -.05)], .030, 5, shape=lambda a, i: 1.2), 'rust'); lad = A3(-.33, 3.06, -.05); M = turn((0, 0, -24)); V, F, _ = lathe([(.001, -.40), (.24, -.36), (.36, -.20), (.40, .10), (.41, .24), (.37, .24), (.35, .12), (.34, .10)], 24); T.add((V @ M.T + lad, F, None), 'rust'); bath(T, lad + [.045, .145, 0], .358, hot=.95, seed=2, n=26, M=M); T.add(tube(spline([lad + [-.38, .10, 0], lad + [-.28, .52, 0], lad + [0, .60, 0], lad + [.34, .40, 0], lad + [.40, -.02, 0]], 3), .024, 5), 'rust')
    pour(T, [lad + [.30, .02, 0], lad + [.40, .01, .01], lad + [.445, -.09, .03], A3(.40, 2.70, -.03), A3(.395, 2.20, -.02)] if 0 else [lad + [.22, .06, .02], lad + [.34, .035, .03], lad + [.395, -.03, .04], lad + [.415, -.16, .045], A3(.092, 2.60, -.004), A3(.092, 2.40, -.004), A3(.092, 2.18, -.004)], .050, .022, 9, foot=.07, k=4)
    for k in range(7): a = g.uniform(0, TAU); r = g.uniform(1.1, 1.9); T.add(lump((.05, .025, .06), g, (math.sin(a) * r, .30 if r < 1.6 else .33, math.cos(a) * r), .3, 1), 'bronze')
    heap(T, (1.9, 0, -1.3), (.85, .75), .50, n=12, m=3, seed=5); T.pole((2.1, .3, -1.2), (2.35, 1.65, -1.0), .025, .022, 'bark', k=3, n=5); return T
@make
def v_bell_furnace():
    """The furnace. It wants to breathe, so they gave it bellows, and the bellows want to breathe, so they are made of people."""
    T = Thing('v_bell_furnace', 36, sat=.90, light=1.04, blood=.12, out=1024, S=1024, scale=2.6, keeps=(.65, .48), burn=.62); g = T.g
    # a vault of brick on a plinth, bound with copper; its chimney behind
    T.beam((-1.75, .22, 0), (1.75, .22, 0), 2.7, .56, 'loam', seg=9, bow=0, twist=0, nick=.02, up=[0, 1, 0]) if False else T.add(put(beam((-1.75, 0, 0), (1.75, 0, 0), 2.6, .52, g, bow=0, nick=.02, seg=9, twist=0), (0, .24, 0)), 'loam')
    n = 14; A = np.linspace(-1.5708, 1.5708, n + 1); X = np.linspace(-1.55, 1.55, 6); hr = lambda x: 1.0 + .10 * math.cos(x * 1.2); V = np.array([(x * (1 + .0 * a), .48 + (1.05 + .75 * math.cos(a)) * hr(x) if abs(a) < 1.57 else .48, math.sin(a) * 1.12 * hr(x)) for x in X for a in A]); V[:, 1] = [.48 + (1.62 * max(0, math.cos(a)) ** .55) * hr(x) for x in X for a in A]; T.add((V, grid(None, n, 5)[:, ::-1], None), 'yardbrick')
    for s in (-1, 1): W_ = np.array([(s * 1.55, y, z) for (_, y, z) in V[(5 if s > 0 else 0) * (n + 1):][: n + 1]]); W_ = np.vstack([W_, [(s * 1.56, .9, 0)]]); T.add((W_, np.array([(i, i + 1, n + 1) if s > 0 else (i + 1, i, n + 1) for i in range(n)]), None), 'yardbrick')
    for x in (-1.25, -.05, 1.25): T.add(tube([(x, .48 + (1.62 * max(0, math.cos(a)) ** .55) * hr(x) + .02, math.sin(a) * 1.15 * hr(x)) for a in A], .06, 4, flat=.4), 'patina')
    pier(T, (-.93, 0, -1.28), .90, 1.2, 5.4); pier(T, (-.95, 0, -1.29), .78, 5.3, 6.0); V = np.array([(x * w - .95, y, z * w - 1.30) for w, y in ((.50, 5.92), (.52, 6.06), (.40, 6.10), (.38, 5.7)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 3)[:, ::-1], None), 'patina')
    # the mouth, a lid of copper propped up over it, and the tap with its launder
    vault(T, .45, 1.10, .43, .68, 1.06, 11, .18, .03)
    for s in (-1, 1): pier(T, (.45 + s * .55, 0, 1.12), .25, .50, 1.12, .18)
    V = np.array([(.45 + x, y, 1.145) for y, w in ((.52, .42), (1.10, .42), (1.35, .34), (1.50, .14)) for x in (-w, w)]); T.add((V, np.array([(0, 1, 3), (0, 3, 2), (2, 3, 5), (2, 5, 4), (4, 5, 7), (4, 7, 6)]), None), 'molten')
    for x in (.18, .45, .72): T.add(tube([(x, .5, 1.19), (x, 1.46, 1.17)], .030, 5), 'rust')
    T.beam((.08, .78, 1.20), (.82, .78, 1.20), .06, .05, 'rust', seg=9); trough(T, [(-.75, .62, 1.05), (-.82, .55, 1.5), (-1.0, .46, 2.0), (-1.25, .36, 2.5)], .15); bath(T, (-.75, .70, 1.13), .165, hot=.95, seed=4, n=20, M=turn((90, 0, 0))); [T.beam((x, -.02, z), (x, y - .06, z), .14, .14, 'loam', seg=9) for x, z, y in ((-.92, 1.75, .50), (-1.22, 2.42, .38))]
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
    for i in range(9): T.pole((1.05 + .10 * (i % 3) - .05 * (i // 3), .56 + .13 * (i // 3), 1.35 + .16 * (i % 3) - .1), (1.95 + .1 * (i % 3), .10 + .13 * (i // 3), 1.62 + .16 * (i % 3)), .090, .082, 'bark', n=6, k=2)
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
    T = Thing('v_bell_waxrack', 37, sat=.80, light=.98, blood=.06, out=1024, S=1024, scale=1.8, keeps=(.7, .6)); g = T.g; gallows(T, 1.85, 2.75, .15, .62, 'grey'); T.beam((-1.85, .50, -.05), (1.85, .52, -.05), .12, .10, 'grey', seg=1.2)
    for i, (x, h, arms, legs, y) in enumerate(((-1.12, 1.76, 'LR', 'LR', .56), (.02, 1.84, 'L', 'LR', .52), (1.12, 1.70, 'LR', '', .62))):
        J = hung(h, 1.36 if i else 1.25); q, fp = somebody(T, J, (x, y, .02 * i), turn((0, (-12, 6, 18)[i], 0)), 1., 'waxskin', tris=900, arms=arms, legs=legs, gaunt=.35, feet=dict(toes=.4), head=dict(mouth=.35 * i, eyes=.4, gaunt=.3), hands=dict(curl=.25)); n_ = q(J['neck']); T.add(tube([n_ + [0, -.02, -.06], n_ + [0, .20, -.12], A3(n_[0], 2.80, -.02)], .018, 5), 'rust'); [T.spot(fp(a, -.001, .08), .020, (.30, .22, .13), .9, .5) for a in (.03, -.03)]
        ends = [J['footL'], J['footR']] if legs else [J['thighL'] - [0, .1, 0], J['thighR'] - [0, .06, 0]]; ends += [J['handL'] - [0, .15, 0]] + ([J['handR'] - [0, .15, 0]] if 'R' in arms else [J['armR'] - [0, .10, 0]]); low = []
        for e in ends:
            for j in range(2): a = q(e + g.normal(0, .025, 3)); L_ = g.uniform(.10, .34); T.add(tube([a + [0, .05, 0], a - [0, L_ * .4, 0], a - [0, L_ * .8, 0], a - [0, L_, 0]], [.030, .017, .016, .005], 5), 'waxskin')
        # one mound for each of them, right under where it drips from, and small ones that have not joined it yet
        o = A3(x + .02, .018, .06 + .02 * i); mound(T, o, (.36, .42, .46)[i], (.085, .11, .15)[i], seed=i + 3)
        for j in range(2): b = g.uniform(0, TAU); T.add(lathe([(.055, -.01), (.045, .018), (.001, .028)], 10), 'tallow', o + [math.sin(b) * .54, 0, math.cos(b) * .46])
    for x in (-1.6, 1.62): T.add(tube([(x, 2.72, .1), (x, 2.45, .1), (x + .05, 2.38, .1)], [.016, .016, .004], 5), 'rust')
    return T
@make
def v_bell_vat():
    """A copper of wax over a slow fire. It must not boil, or the face goes."""
    T = Thing('v_bell_vat', 38, sat=.90, light=1.00, blood=.06, out=512, S=1024, scale=1.4, keeps=(.68, .52), burn=.62); g = T.g
    for i in range(10): a = (i + .5) * TAU / 11.5 + .45; T.beam((math.sin(a) * .74 - math.cos(a) * .21, .26, math.cos(a) * .74 + math.sin(a) * .21), (math.sin(a) * .74 + math.cos(a) * .21, .26, math.cos(a) * .74 - math.sin(a) * .21), .30, .56, 'yardbrick', seg=9, bow=0, twist=0)
    T.add(lathe([(.30, .34), (.62, .46), (.80, .80), (.84, 1.16), (.94, 1.22), (.93, 1.26), (.80, 1.22), (.78, 1.12)], 28), 'patina')
    # the wax: a skin on it that has been pushed up into folds wherever something came up through it
    f, h = A3(.12, 0, .22), A3(-.40, 0, -.12); Q = (1., .96, .91, .85, .78, .69, .58, .45, .30, .15, .001); n = 40; a = np.linspace(0, TAU, n + 1); V = np.array([(math.sin(x) * p * .79, 1.12, math.cos(x) * p * .79) for p in Q for x in a]); r = np.hypot(V[:, 0], V[:, 2]) / .79; w = nz(V, 1.8, 4, 2); df, dh = np.hypot(V[:, 0] - f[0], V[:, 2] - f[2]), np.hypot(V[:, 0] - h[0], V[:, 2] - h[2]); V[:, 1] += .015 * np.sin(r * 46 + w * 5) * sst(.55, .80, r) * (r < .98) + .034 * np.exp(-((df - .17) / .06) ** 2) + .030 * np.exp(-((dh - .09) / .05) ** 2) + .008 * w; T.add((V, grid(None, n, len(Q) - 1), None), 'tallow')
    for i in range(16): b = i * TAU / 16 + g.uniform(-.1, .1); T.spot((math.sin(b) * .76, 1.13, math.cos(b) * .76), g.uniform(.08, .16), tuple(np.array((.105, .072, .038)) * g.uniform(.7, 1.3)), g.uniform(.6, .9), .55)
    T.spot((0, 1.13, 0), 1.10, (.200, .150, .088), .72, .42)
    for i in range(7): b, p = g.uniform(0, TAU), g.uniform(.1, .55); T.spot((math.sin(b) * p, 1.13, math.cos(b) * p), g.uniform(.12, .22), (.125, .088, .048), g.uniform(.20, .40), .5)
    lumpface(T, f + [0, 1.165, 0], frame3((.12, 1, .55), (0, -.45, 1)) @ turn((0, 0, 172)), .155, 'waxskin', tris=440, open_=.8); T.spot(f + [0, 1.17, .02], .15, (.24, .17, .10), .35, .35); T.spot(f + [0, 1.13, .16], .10, GORE, .5, .4)
    reach(T, [(0, .0, -.40), (.02, .05, -.16), (0, 0, .06)], h + [0, 1.32, .02], frame3((-.30, .90, .12), (.2, .3, .9)), 1.40, 'waxskin', tris=340, curl=.8, splay=.6)
    for s in (-1, 1): T.add(tube(spline([(s * .92, 1.18, -.16), (s * 1.06, 1.12, -.12), (s * 1.06, 1.10, .12), (s * .92, 1.18, .16)], 3), .028, 6), 'patina')
    for a in np.linspace(.3, 5.9, 9): L_ = g.uniform(.2, .7); r = .90; T.add(tube([(math.sin(a) * .84, 1.235, math.cos(a) * .84), (math.sin(a) * .93, 1.265, math.cos(a) * .93), (math.sin(a) * .955, 1.18, math.cos(a) * .955), (math.sin(a) * r, 1.22 - L_ * .6, math.cos(a) * r), (math.sin(a) * (r - .03), 1.2 - L_, math.cos(a) * (r - .03))], [.034, .036, .030, .020, .010], 6), 'tallow'); T.spot((math.sin(a) * .93, 1.2, math.cos(a) * .93), .07, (.13, .09, .05), .6, .5, (math.sin(a) * r, 1.2 - L_, math.cos(a) * r))
    for i in range(5): T.pole((g.uniform(-.25, .25), .10, .95 + .1 * i), (g.uniform(-.2, .2), .16, .30), .045, .04, 'bark', n=5, k=2)
    T.add(lump((.27, .10, .22), g, (0, .12, .44), .3, 2), 'cinder'); [T.add(lump(np.array([1, .8, 1]) * g.uniform(.035, .065), g, (g.uniform(-.24, .24), .20 + g.uniform(-.02, .03), .48 + g.uniform(-.14, .16)), .28, 1, 3.), 'cinder') for _ in range(8)]; T.pole((.95, .0, .55), (.62, 1.75, .12), .028, .024, 'bark', k=3, n=6); T.add(lathe([(.001, 0), (.10, .02), (.13, .10), (.12, .10), (.09, .03)], 14), 'patina', (.60, 1.72, .10), (150, 0, 20)); T.spot((0, .5, .75), .3, SOOT, .85, .95, (0, .9, .8)); return T
def tongue(T, p, d, k=1., bone=None, stuff='gut'):
    """What bells and people are called to speak with."""
    d = unit(d); p = np.array(p, float); s = unit(np.cross(d, [.2, .3, 1])); T.add(tube(spline([p, p + d * .05 * k + s * .004, p + d * .11 * k, p + d * .17 * k + [0, 0, .015 * k], p + d * .20 * k + [0, 0, .03 * k]], 2), np.array([.022, .024, .028, .031, .032, .028, .022, .015, .006]) * k, 7, flat=.42), stuff, bone=bone)
@make
def v_bell_tongues():
    """A bell is tuned by its tongue. So the tuner took out whatever could spoil the note, and hung it with the ones it belonged to."""
    T = Thing('v_bell_tongues', 39, sat=.92, light=0.99, blood=.30, out=512, S=1024, scale=1.6, keeps=(.58, .42)); g = T.g; gallows(T, 1.32, 2.25, .12, .45, 'grey'); T.beam((-1.32, 1.42, .0), (1.32, 1.44, .0), .10, .10, 'grey', seg=1.2); T.add(board((-1.30, .70, .02), (1.30, .72, .02), .30, .05, g, (0, .2, 1)), 'grey')
    for i, x in enumerate(np.linspace(-1.08, 1.08, 7)):
        L_ = .74 - .055 * i; y = 2.24; k = L_ / .74; T.add(tube([(x, y - L_ * t, .02) for t in (-.04, .5, .80, .88, .95, 1.03, 1.08, 1.18)], np.array([.022, .024, .030, .062, .085, .060, .026, .020]) * k, 8), 'bronze' if i in (1, 4) else 'oldbronze'); T.add(tube([(x + math.sin(a) * .045, y + .02 - math.cos(a) * .045, .02) for a in np.linspace(0, TAU, 9)], .012, 4), 'rust')
    for i, x in enumerate(np.linspace(-1.12, 1.12, 11)): z = .075; T.add(tube([(x, 1.44, .02), (x, 1.44, z + .03)], [.012, .010], 5), 'rust'); L_ = g.uniform(.21, .32); w = g.normal(0, .025); lick(T, [(x, 1.475, z - .012), (x, 1.43, z + .012), (x + w * .5, 1.43 - L_ * .55, z + .020), (x + w, 1.43 - L_, z + .012 + g.uniform(-.01, .035))], (1, 0, g.normal(0, .25)), g.uniform(.034, .045), .016, k=2, col=(.40, .055, .050) if i == 7 else (.150, .050, .056)); T.spot((x, 1.40, .06), .05, GORE, .8, .4, (x + g.normal(0, .02), 1.12, .05))
    for i, x in enumerate((-.85, -.42, .05, .50, .95)): L_ = g.uniform(.20, .30); w = g.normal(0, .03); lick(T, [(x, .80, .045), (x, .735, .070), (x + w * .5, .735 - L_ * .55, .078), (x + w, .735 - L_, .070)], (1, 0, g.normal(0, .3)), g.uniform(.034, .044), .016, k=2); T.spot((x, .70, .06), .07, GORE, .8, .4, (x, .42, .05))
    T.spot((0, .05, .2), .6, GORE, .8, .5); return T
@make
def v_bell_bench():
    """The tuning bench. The bell stands on its head and is scraped from inside until it says what one wants. This one was full."""
    T = Thing('v_bell_bench', 40, sat=.90, light=.98, blood=.25, out=512, S=1024, scale=1.6, keeps=(.62, .42)); g = T.g
    for x in (-1.15, 1.15): [T.beam((x, -.02, z), (x * .97, .80, z * .92), .13, .13, 'yardoak', seg=9) for z in (-.42, .42)]; T.beam((x, .28, -.42), (x, .28, .42), .10, .09, 'yardoak', seg=9)
    [T.add(board((-1.35, .84, z), (1.35, .85, z), .23, .08, g, (0, 1, 0), ragged=.03), 'yardoak') for z in (-.36, -.12, .12, .36)]
    R = .44; c = A3(-.38, 1.69, .02); q = bell(T, c, R, 1.02, (180, 0, 0), n=24, bands=(.36,), clap=False, crown=False, stuff='oldbronze'); T.add(lathe([(.33, 0), (.34, .06), (.20, .16)], 16), 'yardoak', (c[0], .885, c[2])); [T.beam((c[0] + math.sin(a) * .36, .90, c[2] + math.cos(a) * .36), (c[0] + math.sin(a) * .27, 1.12, c[2] + math.cos(a) * .27), .12, .09, 'yardoak', seg=9, taper=.6) for a in (.5, 2.6, 4.7)]
    # what stands in it: nearly black, and quite still
    Q = (1., .80, .45, .001); n = 26; a = np.linspace(0, TAU, n + 1); y = c[1] - .115; V = np.array([(math.sin(x) * p * R * .800, 0, math.cos(x) * p * R * .800) for p in Q for x in a]) + [c[0], y, c[2]]; T.add((V, grid(None, n, len(Q) - 1), None), 'gut'); T.spot((c[0], y, c[2]), .62, (.085, .0075, .0085), 1., .86); T.spot((c[0] - .10, y, c[2] - .12), .09, (.085, .0075, .0085), 1., .22)
    for i in range(12): b = i * TAU / 12 + g.uniform(-.2, .2); T.spot((c[0] + math.sin(b) * R, c[1], c[2] + math.cos(b) * R), g.uniform(.05, .11), GORE if i % 3 else (.050, .012, .010), g.uniform(.6, .95), g.uniform(.3, .6), (c[0] + math.sin(b) * R * .97, c[1] - g.uniform(.05, .34), c[2] + math.cos(b) * R * .97))
    # what hangs over its edge, and what floats
    for i, (b, L_) in enumerate(((-.62, .25), (.12, .37), (.80, .20), (1.75, .31), (-1.80, .30))):
        d = A3(math.sin(b), 0, math.cos(b)); s = A3(math.cos(b), 0, -math.sin(b)); w = g.normal(0, .035); P = [c + d * .27 - UP * .108, c + d * .385 - UP * .035, c + d * .435 + UP * .022, c + d * .478 - UP * .045 + s * w * .3, c + d * .474 - UP * (.045 + L_ * .55) + s * w, c + d * .462 - UP * (.045 + L_) + s * w * 1.6]; lick(T, P, s, g.uniform(.050, .060), .017, k=2, n=8); e = P[-1]; T.spot(e, .05, GORE, .9, .35, e - UP * g.uniform(.2, .42) - d * .08)
    for b, r in ((3.9, .12),): o = c + [math.sin(b) * r, -.118, math.cos(b) * r]; lick(T, [o - [.11, .004, .03], o - [.03, -.006, .0], o + [.05, .008, .02], o + [.12, -.004, -.03]], (.2, 0, 1), .050, .014, k=2, n=8)
    # the arm with the scraper, a wheel to turn it by; what one tunes with laid out in a row
    T.beam((.62, .88, -.32), (.62, 2.35, -.30), .13, .13, 'yardoak', seg=9); T.beam((.72, 2.25, -.30), (-.44, 2.30, -.04), .10, .09, 'rust', seg=9); T.add(tube(spline([(-.38, 2.32, -.05), (-.37, 1.98, -.02), (-.30, 1.76, .04), (-.18, 1.60, .10)], 2), [.030, .029, .028, .026, .024, .022, .020], 7), 'rust'); T.add(tube([(1.00, 1.18 + math.cos(a) * .30, math.sin(a) * .30) for a in np.linspace(0, TAU, 21)], .030, 5), 'yardoak'); [T.add(tube([(1.00, 1.18, 0), (1.00, 1.18 + math.cos(a) * .30, math.sin(a) * .30)], .018, 5), 'yardoak') for a in (0, 1.57, 3.14, 4.71)]; T.add(tube([(.62, 1.18, -.30), (.80, 1.18, -.15), (1.03, 1.18, .0)], .024, 6), 'rust')
    for i, (x, l, ry) in enumerate(((.18, .30, 4), (.36, .23, -13), (.56, .35, 8))): M = turn((0, ry, 0)); o = A3(x, .905, .12); T.add(tube([o + M @ A3(0, 0, .0), o + M @ A3(0, 0, .15)], .012, 6), 'oldbronze'); T.add(tube([o + M @ A3(*p) for p in ((-.030, 0, -l), (-.031, 0, -.06), (-.020, 0, -.015), (0, 0, .0), (.020, 0, -.015), (.031, 0, -.06), (.030, 0, -l))], .0105, 4), 'oldbronze'); T.spot(o + M @ A3(0, 0, -l * .6), .07, SOOT if i else GORE, .6, .7)
    T.spot((-.3, .90, .34), .36, GORE, .92, .35); T.spot((-.2, .7, .48), .12, GORE, .9, .4, (-.18, .2, .46)); T.spot((.36, .90, .1), .14, GORE, .6, .5)
    for i in range(14): b = g.uniform(0, TAU); q_ = g.uniform(.05, .32); T.spot((c[0] + math.sin(b) * q_, y, c[2] + math.cos(b) * q_), g.uniform(.14, .24), tuple(np.array((.066, .0052, .0050)) * g.uniform(.45, 1.3)), 1., .98)
    o = c + [math.sin(3.9) * .12, -.110, math.cos(3.9) * .12]; T.spot(o - [.10, 0, .02], .035, (.21, .032, .026), .9, .9, o + [.10, 0, -.02]); return T
@make
def v_bell_scale():
    """One pays by weight. In the one pan a bell, in the other whoever is to be put into it; they add to the one or cut from the other until it is level."""
    T = Thing('v_bell_scale', 41, sat=.90, light=0.98, blood=.22, out=1024, S=1024, scale=1.9, keeps=(.68, .5)); g = T.g; T.beam((0, -.1, -.1), (0, 3.95, -.1), .26, .26, 'yardoak', seg=1.4); [T.beam((x, .04, z - .1), (x * .15, 1.15, z * .15 - .1), .16, .15, 'yardoak', seg=9) for x, z in ((.95, 0), (-.95, 0), (0, .85), (0, -.85))]; T.beam((-1.05, .08, -.1), (1.05, .08, -.1), .20, .18, 'yardoak', seg=1.2); T.beam((0, .08, -1.0), (0, .08, .8), .20, .18, 'yardoak', seg=1.2)
    a, b = A3(-1.75, 3.62, .06), A3(1.75, 4.02, .06); P = spline([a, a * .5 + b * .5 + [-.8, .10, 0], (a + b) / 2 + [0, .16, 0], a * .5 + b * .5 + [.8, .10, 0], b], 3); T.add(tube(P, [.045, .05, .055, .06, .066, .07, .075, .07, .066, .06, .055, .05, .045], 8), 'patina'); T.add(lathe([(.16, -.05), (.17, 0), (.16, .05), (.001, .06)], 14), 'bronze', (0, 3.98, .10), (90, 0, 0)); T.add(tube([(0, 3.98, .12), (0, 4.45, .12)], [.03, .008], 6), 'bronze')
    for e, y, r in ((a, 1.02, .74), (b, 1.60, .66)):
        c = A3(e[0], y, .06); V, F, _ = lathe([(.001, -.10), (.4, -.08), (.86, .0), (1., .08), (.97, .09), (.84, .03), (.4, -.03), (.001, -.05)], 28); T.add((V * [r, 1, r] + c, F, None), 'patina'); [T.add(tube([c + [math.sin(x) * r * .97, .08, math.cos(x) * r * .97], e - [0, .12, 0]], .012, 4), 'rust') for x in (.5, 2.6, 4.7)]; T.add(tube([e + [0, .02, 0], e - [0, .16, 0]], .022, 5), 'rust')
    q, fp = somebody(T, KNEEL, (-1.75, .93, .05), turn((0, 25, 0)), 1.0, 'flesh', tris=2400, feet=None, gaunt=.8, head=dict(mouth=.8, gaunt=.9), hands=dict(curl=.6)); stain(T, q((.0, .30, .25)), .16, 4, down=.4); T.spot(q((-.25, .55, .1)), .09, GORE, .9, .4); [T.spot(fp(x, 0, .08), .018, (.03, .02, .02), .9, .8) for x in (.03, -.03)]; T.coil(q((0, .56, .20)), (1, 0, .1), .058, 3, .014, stuff='bellrope')
    bell(T, (1.75, 1.60, .06), .42, 1.0, (0, 0, 3), n=16, bands=(.2, 1.2), lite=False, stuff='bronze', clap=False)
    for x, z, k in ((1.38, .42, .10), (2.12, .38, .08), (2.2, -.25, .09)): T.add(lathe([(1., 0), (1.0, .8), (.5, 1.0), (.3, 1.25), (.001, 1.3)], 8), 'oldbronze', (x, 1.64, z), 0 * A3(1, 1, 1), k)
    T.add(tube(spline([(-1.45, 1.10, .62), (-1.2, .6, .75), (-1.1, .10, .8)], 2), .018, 5), 'gut'); T.spot((-1.7, .0, .3), .5, GORE, .9, .4); T.spot((-1.75, .95, .7), .12, GORE, .9, .35, (-1.7, .8, .6)); return T
@make
def v_bell_ore():
    """Whatever is green or was a bell once. It is all going back in."""
    T = Thing('v_bell_ore', 42, sat=.92, light=1.05, blood=.06, out=512, S=1024, scale=1.7, keeps=(.8, .62)); g = T.g; ask = heap(T, (0, 0, 0), (1.75, 1.45), 1.25, 'slag', n=20, m=6, seed=6, rough=.20, slope=1.05)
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
    T = Thing('v_bell_grave', 43, sat=.90, light=1.08, blood=.03, out=512, S=1024, scale=1.2, keeps=(.75, .62)); grave(T, (0, 0, 0)); return T
@make
def v_bell_grave_b():
    """One of them got tired of ringing."""
    T = Thing('v_bell_grave_b', 44, sat=.90, light=1.08, blood=.06, out=512, S=1024, scale=1.2, keeps=(.72, .6)); grave(T, (0, 0, 0), True); return T
@make
def v_bell_ropes():
    """The ringing chamber. Eleven ropes, and nobody ever let go of one; they had to be cut off at the elbow."""
    T = Thing('v_bell_ropes', 45, sat=.92, light=1.08, blood=.30, out=1024, S=1024, scale=2.0, keeps=(.75, .7)); g = T.g; gallows(T, 2.35, 3.95, .20, .75); T.beam((-2.35, 3.35, -.02), (2.35, 3.37, -.02), .14, .12, 'yardoak', seg=1.4); X = np.linspace(-1.95, 1.95, 12)
    for i, x in enumerate(X):
        y0 = .50 + .20 * math.sin(i * 2.1); last = i == 7; T.rope([(x, 4.1, .05), (x + .01, 2.8, .06), (x - .02, 1.7, .07), (x + .01, y0, .10)], .018, n=5, k=2, stuff='bellrope'); T.add(tube([(x, 1.55, .068), (x, 1.62, .068), (x, 2.0, .066), (x, 2.08, .066)], [.018, .045, .042, .018], 7), 'sally'); T.add(tube([(x + .01 + math.sin(a) * .07, y0 - .05 + math.cos(a) * .08, .10) for a in np.linspace(0, TAU, 9)], .015, 4), 'bellrope')
        T.add(lathe([(.10, -.03), (.12, 0), (.10, .03), (.001, .035)], 9), 'patina', (x, 3.98, .16), (0, 0, 90))
        if last: continue
        for j, s in enumerate((-1, 1) if i % 3 else (1,)): y = 1.30 + .16 * j + .09 * math.sin(i * 3.7); reach(T, [(0, .02, -.30), (.02, .03, -.24), (0, .038, -.02)], (x, y, .075), frame3((-s * .95, .20, -.15), (0, .1, 1)) , 1.12, 'flesh', tris=140, curl=1.35, thick=1.1); e = A3(x + s * .32, y - .06, .11); T.add(lump((.05, .045, .045), g, e, .2, 1), 'raw'); T.spot(e, .10, GORE, .95, .35, e + [0, -.04, 0]); T.spot((x, y - .1, .08), .035, GORE, .9, .4, (x, y - .55, .09))
    for i in range(26): x = g.uniform(-1.85, 1.85); T.spot((x, .02, .16 + g.normal(0, .10)), g.uniform(.03, .15) * (1.3 if i < 5 else 1), GORE, g.uniform(.6, .95), .97, (x + g.uniform(-.12, .12), .02, .20 + g.uniform(-.1, .22)))
    [T.add(board((-2.2, .03, z), (2.2, .04, z), .26, .05, g, (0, 1, 0), ragged=.12), 'grey') for z in (-.30, -.02, .26, .54)]; return T
@make
def v_bell_big():
    """One of the eleven that came out clean, set down where it was knocked out. It has a face, on the inside, looking out."""
    T = Thing('v_bell_big', 46, sat=.92, light=1.04, blood=.05, out=512, S=1024, scale=1.7, keeps=(.72, .52)); g = T.g; q = bell(T, (0, .10, 0), .98, 1.02, (2.5, 0, 3), n=26, bands=(.21, .56, 1.2), stuff='greenbell', clap=False); lumpface(T, q(0, .80, .635), frame3((0, .17, 1), (0, 1, -.17)), .27, 'greenbell', tris=800, open_=.8)
    for s in (-1, 1): reach(T, [(0, -.10, -.20), (s * .02, -.05, -.12), (0, .012, .0)], q(s * .50, .52, .66), frame3((s * .10, 1, -.22), (s * .45, .1, 1)), 1.9, 'greenbell', tris=330, curl=.12, splay=.6)
    for a in np.linspace(0, TAU, 7)[:-1]: T.beam((math.sin(a) * .75, .0, math.cos(a) * .75), (math.sin(a) * 1.08, .10, math.cos(a) * 1.08), .16, .13, 'yardoak', seg=9)
    for a in (-.5, .45, 1.9, 3.3, 4.4): p = q(math.sin(a) * .66, 1.1, math.cos(a) * .66); T.spot(p, .10, PALE, .6, .7, q(math.sin(a) * .85, .4, math.cos(a) * .85))
    for x in (.075, -.075): T.spot(q(x * .95, .80, .85), .055, (.02, .03, .025), .9, .8)
    sandring(T, 1.15, .08, .22, seed=5); return T
@make
def v_bell_core():
    """A mould begins as a heap of brick with clay on it. The board has the shape of the bell cut out of it, and goes round and round until there is nothing else."""
    T = Thing('v_bell_core', 47, sat=.84, light=0.97, blood=.03, out=512, S=1024, scale=1.5, keeps=(.75, .58)); g = T.g; P = [(b[0] * .80, b[1] * .84 + .12) for b in BELL[2:]]; V, F, _ = lathe(P, 28); V = V * (1 + .02 * nz(V, 4, 2))[:, None]; a = np.arctan2(V[:, 0], V[:, 2]); u, f = hem(V, F, ~((np.abs(a - 2.4) < .62) & (V[:, 1] > .40) & (V[:, 1] < 1.0))); T.add((V[u], f, None), 'loam')
    for y in np.arange(.46, 1.0, .10): r = np.interp(y, [p[1] for p in P], [p[0] for p in P]) - .07; [T.beam(A3(math.sin(x - .15) * r, y, math.cos(x - .15) * r), A3(math.sin(x + .15) * r, y, math.cos(x + .15) * r), .10, .085, 'yardbrick', seg=9, bow=0, twist=0) for x in (1.95 + (int(y * 10) % 2) * .16, 2.28 + (int(y * 10) % 2) * .16, 2.62 + (int(y * 10) % 2) * .12)]
    T.beam((-.95, .06, 0), (.95, .06, 0), .20, .14, 'yardoak', seg=9); T.beam((0, .06, -.95), (0, .06, .95), .20, .14, 'yardoak', seg=9); T.add(tube([(0, 1.3, 0), (0, 2.05, 0)], .035, 7), 'rust'); B = [(r + .02, y) for r, y in P[1:]] ; V = np.array([(r, y, 0) for r, y in B] + [(1.05 if y < 1.0 else .92, y, 0) for r, y in B] ); m = len(B); V = np.vstack([V + [0, 0, .02], V - [0, 0, .02]]); F = [f for i in range(m - 1) for f in ((i, i + m, i + m + 1), (i, i + m + 1, i + 1))]; F = np.array(F); F = np.vstack([F[:, ::-1], F + 2 * m]); V = V @ turn((0, -40, 0)).T; T.add((V, F, None), 'yardoak'); T.beam(A3(0, 1.70, 0), A3(1.0, 1.60, 0) @ turn((0, -40, 0)).T, .08, .07, 'yardoak', seg=9); T.beam(A3(.92, 1.62, 0) @ turn((0, -40, 0)).T, A3(1.0, .45, 0) @ turn((0, -40, 0)).T, .07, .06, 'yardoak', seg=9); sandring(T, .95, .06, .2, stuff='loam', seed=2); return T
@make
def v_bell_scrap():
    """Pieces: a length of the lip, the head with its loops, and what it was struck with."""
    T = Thing('v_bell_scrap', 48, sat=.90, light=1.0, blood=.05, out=512, S=1024, scale=1.0, keeps=(.6, .3)); g = T.g
    shardof(T, (-.34, -.02, -.10), (-22, 22, 5), .72, 1.35, .80, seed=4, n=13); crownof(T, (.42, .17, .06), (52, -28, 14), .50, seed=2); shardof(T, (.02, -.01, .52), (-82, 200, 6), .60, .72, .52, seed=9, stuff='greenbell', n=8)
    T.add(tube([(.05, .20, -.36), (.34, .13, -.40), (.62, .085, -.42), (.74, .09, -.42), (.84, .09, -.43), (.92, .06, -.43)], [.026, .030, .040, .088, .092, .040], 9), 'oldbronze'); heap(T, (.05, 0, .05), (.62, .50), .07, 'slag', n=12, m=2, seed=3)
    for p, q in (((-.34, .45, .05), (-.30, .08, .15)), ((.42, .34, .10), (.46, .05, .22))): T.spot(p, .06, PALE, .7, .8, q)
    T.spot((-.1, .0, .1), .55, SOOT, .5, .9); return T
@make
def v_bell_pots():
    """Crucibles. Used ones are black outside and gold inside."""
    T = Thing('v_bell_pots', 49, sat=.86, light=1.0, blood=.03, out=512, S=1024, scale=1.0, keeps=(.62, .36)); g = T.g; P = [(.001, 0), (.15, .01), (.20, .16), (.23, .40), (.228, .52), (.195, .525), (.188, .40), (.15, .12), (.001, .10)]
    for i, (x, y, z, r, k) in enumerate(((-.26, 0, .02, (0, 0, 0), 1.), (.24, 0, -.10, (4, 0, 3), 1.05), (.0, 0, .30, (0, 0, -3), .85), (0, .50, -.04, (6, 30, -8), .92), (.55, .19, .28, (84, 40, 0), .9))):
        V, F, _ = lathe(P, 20); V[:, 1] += (V[:, 1] > .5) * .012 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 3 + i); T.add(put((V, F, None), (x, y, z), r, k), 'fired' if i % 2 else 'clayskin'); V, F, _ = lathe([(.187, .40), (.15, .125), (.001, .105)], 16); T.add(put((V, F, None), (x, y, z), r, k * .985), 'oldbronze')
    [T.spot((x, .1, z), .2, SOOT, .7, .9, (x, .25, z)) for x, z in ((-.26, .02), (.24, -.1), (0, .3))]; T.spot((0, .5, 0), .55, SOOT, .30, .9); return T
@make
def v_bell_pigs():
    """Bronze in bars, as it comes from wherever it comes from. Some have a finger in them, for the count."""
    T = Thing('v_bell_pigs', 50, sat=.92, light=1.04, blood=.04, out=512, S=1024, scale=1.0, keeps=(.85, .45)); g = T.g; n0 = len(T.P)
    def bar(p, ry): V = np.array([(x * a, y, z * b) for y, a, b in ((0, .30, .085), (.10, .26, .055)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))]); T.add(put((V, np.array([(4, 6, 5), (4, 7, 6)] + [f for i in range(4) for j in [(i + 1) % 4] for f in ((i, j + 4, j), (i, i + 4, j + 4))]), None), p, (0, ry, 0)), 'bronze' if g.random() < .3 else 'oldbronze')
    for l in range(4):
        for i in range(5 - l // 2): t = (i - (4 - l // 2) / 2) * .185; bar((t + g.normal(0, .008), .09 + l * .103, 0) if l % 2 else (0, .09 + l * .103, t + g.normal(0, .008)), (90 if l % 2 else 0) + g.normal(0, 2.5))
    [T.beam((x, .04, -.46), (x, .04, .46), .10, .08, 'grey', seg=9) for x in (-.24, .24)]; reach(T, [(0, 0, -.12), (0, .01, -.08), (0, 0, .02)], (.18, .50, .22), frame3((-.3, .1, 1), (0, 1, 0)), .9, 'flesh', tris=200, curl=.5); bar((.52, .02, .50), 34); return T
@make
def v_bell_barrow():
    """Sand goes down to the pits, and other things come back up."""
    T = Thing('v_bell_barrow', 51, sat=.88, light=1.06, blood=.22, out=512, S=1024, scale=1.1, keeps=(.65, .5)); g = T.g
    for s in (-1, 1): T.beam((s * .30, .42, -.95), (s * .17, .34, .72), .07, .07, 'grey', seg=9); T.beam((s * .28, .40, -.35), (s * .30, .0, -.42), .07, .07, 'grey', seg=9); T.add(board((s * .40, .40, -.45), (s * .30, .40, .42), .02, .02, g), 'grey'); V = np.array([(s * .28, .42, -.45), (s * .22, .42, .42), (s * .34, .78, .60), (s * .44, .80, -.55)]); T.add((np.vstack([V, V - [s * .03, 0, 0]]), np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (2, 6, 7), (2, 7, 3)]), None), 'yardoak')
    for z0, z1, w0, w1 in ((-.45, -.55, .28, .44), (.42, .60, .22, .34)): T.add((np.array([(-w0, .42, z0), (w0, .42, z0), (w1, .79, z1), (-w1, .79, z1)]), np.array([(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)]), None), 'yardoak')
    T.add(tube([(0, .24 + math.cos(a) * .22, .82 + math.sin(a) * .22) for a in np.linspace(0, TAU, 25)], .035, 6), 'yardoak'); [T.add(tube([(0, .24 - math.cos(a) * .22, .82 - math.sin(a) * .22), (0, .24 + math.cos(a) * .22, .82 + math.sin(a) * .22)], .02, 5), 'yardoak') for a in (.2, 1.77)]; T.add(tube([(-.20, .24, .82), (.20, .24, .82)], .022, 6), 'rust')
    V, F, _ = lathe([(1., 0), (.7, .12), (.001, .22)], 12); V = V * [.36, 1, .52] * (1 + .12 * nz(V, 3, 2))[:, None]; T.add((V + [0, .66, .0], F, None), 'castsand'); reach(T, [(0, 0, -.42), (.02, .02, -.14), (0, 0, .10)], (.18, .80, -.10), frame3((.7, .55, -.25), (0, 1, .2)), 1.05, 'flesh', tris=360, curl=.5); lumpface(T, (-.10, .80, .18), frame3((-.2, 1, .3), (0, -.3, 1)), .10, 'flesh', tris=420); T.spot((.05, .8, .05), .22, GORE, .8, .4); T.spot((.42, .7, -.1), .10, GORE, .9, .4, (.33, .45, -.08)); return T
@make
def v_bell_launder():
    """A launder on trestles, and the bronze in it. It goes somewhere; it has always gone somewhere."""
    T = Thing('v_bell_launder', 52, sat=.90, light=1.06, blood=.03, out=512, S=1024, scale=1.4, keeps=(.65, .46), burn=.62); g = T.g; X = np.linspace(-2.05, 2.05, 9); trough(T, [(x, .78 - .055 * (x + 2.05), .03 * math.sin(x * 1.5)) for x in X], .17, h=.15, t=.055)
    for x in (-1.55, 0, 1.55): y = .70 - .055 * (x + 2.05); [T.beam((x, -.03, s * .36), (x, y - .02, s * .09), .10, .09, 'grey', seg=9) for s in (-1, 1)]; T.beam((x, y - .04, -.24), (x, y - .04, .24), .11, .09, 'grey', seg=9); T.beam((x, .26, -.27), (x, .26, .27), .07, .06, 'grey', seg=9)
    for x in (-1.1, .55, 1.25): y = .72 - .055 * (x + 2.05); T.add(tube([(x, y, .235), (x + .01, y - .14, .25), (x, y - .30, .24)], [.026, .020, .005], 5), 'bronze'); V, F, _ = lathe([(.14, -.005), (.12, .012), (.06, .024), (.001, .03)], 18); V = V * (1 + .34 * nz(V + x, 6, 3))[:, None] * [1.25, 1, 1]; V[18::19] = V[::19]; T.add((V + [x + .02, 0, .26], F, None), 'oldbronze')
    T.spot((0, .7, .2), .3, SOOT, .5, .9); return T
@make
def v_bell_ladle():
    """A ladle in its ring, full. They set it down to listen, and nobody has come back for it."""
    T = Thing('v_bell_ladle', 53, sat=.90, light=1.06, blood=.03, out=512, S=1024, scale=1.2, keeps=(.65, .36), burn=.62); g = T.g
    for i in range(3): a = i * TAU / 3 + .5; T.add(tube([(math.sin(a) * .52, .0, math.cos(a) * .52), (math.sin(a) * .40, .45, math.cos(a) * .40), (math.sin(a) * .34, .98, math.cos(a) * .34)], .030, 6), 'rust')
    T.add(tube([(math.sin(a) * .35, .86, math.cos(a) * .35) for a in np.linspace(0, TAU, 17)], .032, 6), 'rust'); V, F, _ = lathe([(.001, .50), (.20, .54), (.31, .70), (.335, .92), (.36, 1.06), (.35, 1.085), (.325, 1.07), (.30, .98)], 26); V = V * (1 + .018 * nz(V, 5, 3))[:, None]; T.add((V, F, None), 'slag'); T.add(lathe([(.315, .995), (.30, 1.012), (.26, 1.008), (.18, 1.014), (.08, 1.016), (.001, 1.016)], 28), 'molten'); T.add(tube([(.34, 1.0, 0), (.62, 1.04, .02), (1.32, 1.18, .05)], [.034, .028, .026], 6), 'rust'); T.coil((1.12, 1.14, .045), (1, .18, .04), .034, 6, .014, stuff='bellrope', n=8)
    for a in (2.6, 3.4, 5.6): T.add(tube([(math.sin(a) * .35, 1.05, math.cos(a) * .35), (math.sin(a) * .375, .98, math.cos(a) * .375), (math.sin(a) * .35, .80, math.cos(a) * .35)], [.024, .026, .008], 5), 'bronze' if a > 3 else 'molten')
    puddle(T, (-.10, .010, .04), .27, (1.2, .9), .040, seed=17, n=26, tongues=2, hot=.38); return T
@make
def v_bell_split():
    """A mould that did not hold. It went on for a long time."""
    T = Thing('v_bell_split', 54, sat=.88, light=0.95, blood=.05, out=512, S=1024, scale=1.2, keeps=(.58, .4), burn=.62); g = T.g; P = [(.62, -.02), (.63, .10), (.56, .34), (.46, .66), (.38, .92), (.24, 1.05), (.12, 1.08), (.16, 1.24), (.12, 1.24), (.05, 1.16), (.001, 1.12)]
    burst(T, P, [(.25, .52, -.03, .96), (-1.35, .34, -.03, .66), (2.7, .16, -.03, .42)], n=26, m=11, th=.085, seed=4); V, F, _ = lathe([(r * .80, y) for r, y in P[:6]], 22); V[:, [0, 2]] *= (1 + .05 * nz(V, 4, 8))[:, None]; t = .90 - .74 * np.clip(V[:, 1], 0, 1) + .16 * nz(V, 6, 2); T.add((V, F, np.column_stack([np.clip(t, .04, .95), V[:, 0] * 0]), 1), 'molten')
    for y, a0, a1 in ((.30, .62, 4.60), (.74, .50, TAU - .02), (.52, 5.15, 5.85)): r = np.interp(y, [p[1] for p in P[:6]], [p[0] for p in P[:6]]) + .025; A = np.linspace(a0, a1, max(5, int((a1 - a0) * 3.2))); q = np.r_[.09, np.zeros(len(A) - 2), .11] * (y != .52); T.add(tube([(math.sin(a) * (r + b), y - b * .4, math.cos(a) * (r + b)) for a, b in zip(A, q)], .021, 4, flat=.6), 'rust')
    flow(T, [(.13, .16, .47), (.16, .10, .58), (.20, .022, .70), (.25, .014, .86), (.30, .012, 1.02)], [.085, .115, .13, .12, .20], .045, .86, seed=3, k=2); puddle(T, (.30, .012, 1.10), .40, (1.18, .82), .045, seed=13, n=44, tongues=3, hot=.86)
    flow(T, [(-.50, .12, .10), (-.62, .03, .13), (-.80, .012, .20), (-.98, .010, .10)], [.055, .075, .06, .09], .035, .42, seed=5, k=2); puddle(T, (-1.02, .010, .08), .17, (1.1, .9), .035, seed=6, n=22, tongues=2, hot=.40)
    for x, z, k in ((.60, .55, .10), (-.30, .74, .08), (.80, .30, .06), (.02, .80, .05)): T.add(lump((k, k * .55, k * .8), g, (x, k * .25, z), .45, 1), 'clayskin')
    T.spot((.20, .3, .52), .16, SOOT, .7, .9, (.12, .95, .36)); T.spot((-.5, .2, .1), .12, SOOT, .6, .9, (-.42, .6, .08)); return T
@make
def v_bell_lantern():
    """A lantern of old copper sheet, with a stub of the wax they had left over in it."""
    T = Thing('v_bell_lantern', 55, sat=.90, light=1.10, blood=.04, out=512, S=1024, scale=1.3, keeps=(.85, .7), burn=.62); g = T.g; T.beam((0, -.1, 0), (.02, 2.55, 0), .11, .11, 'yardoak', seg=9); [T.beam((x, .0, z), (x * .2, .55, z * .2), .07, .07, 'yardoak', seg=9) for x, z in ((.34, 0), (-.34, 0), (0, .34), (0, -.34))]; T.add(tube([(.0, 2.42, .02), (.06, 2.62, .16), (.05, 2.60, .36), (.05, 2.46, .44)], [.022, .022, .020, .018], 6), 'rust'); c = A3(.05, 1.92, .44)
    for i in range(4): a = (i + .5) * TAU / 4; T.beam(c + [math.sin(a) * .155, 0, math.cos(a) * .155], c + [math.sin(a) * .155, .36, math.cos(a) * .155], .026, .026, 'patina', seg=9)
    T.add(lathe([(.001, -.02), (.18, -.02), (.19, .03), (.001, .035)], 8), 'patina', c); T.add(lathe([(.21, .35), (.22, .38), (.10, .50), (.045, .54), (.001, .55)], 8), 'patina', c); T.add(tube([c + [math.sin(a) * .04, .57 - math.cos(a) * .05 + .02, 0] for a in np.linspace(0, TAU, 9)], .010, 4), 'rust'); T.add(lathe([(.055, .03), (.05, .16), (.02, .165)], 8), 'tallow', c); T.add(tube([c + [0, .15, 0], c + [.004, .22, .004], c + [0, .30, 0]], [.020, .032, .003], 6), 'molten')
    for i in range(4): a = i * TAU / 4; o = A3(math.sin(a), 0, math.cos(a)); z = A3(o[2], 0, -o[0]); V = np.array([c + o * .112 + z * x + UP * y for y in (.035, .16, .27, .35) for x in (-.098, 0, .098)]); T.add((V, grid(None, 2, 3), np.column_stack([np.array([.40, .56, .40, .62, .86, .62, .44, .62, .44, .22, .30, .22]), V[:, 0] * 0]), 1), 'molten')
    for x in (.03, -.04): T.spot((x, 2.4, .05), .05, PALE, .7, .8, (x, 1.3, .06))
    return T
@make
def v_bell_sconce():
    """A cup of bronze on a bracket. It lights the wall as long as it stays liquid, and it stays liquid."""
    T = Thing('v_bell_sconce', 56, sat=.90, light=1.08, blood=.03, out=512, S=1024, scale=.9, keeps=(.6, .3), burn=.62); g = T.g; T.add(board((0, .0, .0), (0, .62, .0), .16, .035, g), 'patina'); T.add(tube([(0, .12, .02), (0, .16, .20), (0, .34, .32), (0, .46, .33)], .024, 6), 'rust'); T.add(tube([(0, .52, .02), (0, .50, .16), (0, .44, .24)], .016, 5), 'rust'); T.add(lathe([(.001, 0), (.10, .02), (.17, .10), (.20, .20), (.17, .20), (.155, .15)], 24), 'patina', (0, .46, .33)); bath(T, (0, .635, .33), .170, hot=.96, seed=3, n=24)
    for x, L_ in ((-.13, .22), (.10, .36)): T.add(tube([(x, .65, .46), (x * 1.05, .60, .48), (x, .60 - L_, .46)], [.02, .022, .005], 5), 'bronze')
    T.spot((0, .3, .02), .12, PALE, .7, .8, (0, .05, .02)); return T
@make
def v_bell_gate():
    """The gate. The prices are over it, by weight; one pays in ringers."""
    T = Thing('v_bell_gate', 57, sat=.90, light=1.05, blood=.08, out=1024, S=1024, scale=2.3, keeps=(.65, .5)); g = T.g
    for s in (-1, 1):
        pier(T, (s * 2.05, 0, 0), 1.05, -.1, .45, stuff='loam', c=.07, nick=.016); pier(T, (s * 2.05, 0, 0), .84, .40, 3.58); pier(T, (s * 2.05, 0, 0), 1.02, 3.55, 3.78)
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
        P = [(.40, -.012), (.38, .030), (.30, .034), (.27, .010 if full else -.004), (.001, .012 if full else -.004)]; V, F, _ = lathe(P, 28); T.add((V @ M.T + c, F, None), 'patina' if full else 'oldbronze'); full and T.add(lathe([(.275, .020), (.15, .028), (.001, .030)], 28), 'oldbronze', c)
        bar(T, d * 2.08, d * 3.96, .055, .024, 'oldbronze' if full else 'patina')
        if full: [bar(T, c + x * (.09 * (k - (min(i, 5) - 1) / 2)) - d * .57, c + x * (.09 * (k - (min(i, 5) - 1) / 2)) - d * .45, .035, .026, 'oldbronze') for k in range(min(i, 5))]
    for i in (3, 7, 8): a = i * TAU / 12; T.spot((math.sin(a) * 4.6, .02, math.cos(a) * 4.6), .30, GORE, .7, .4)
    T.add(lathe([(.42, -.01), (.40, .035), (.22, .045), (.20, .012), (.001, .012)], 28), 'patina'); return T
@make
def v_bell_drop():
    """A bell that has come down. It is what was over you."""
    T = Thing('v_bell_drop', 88, sat=.90, light=1.05, blood=.10); bell(T, (0, .02, 0), .78, 1.02, n=26, bands=(.20, .56, 1.22), stuff='patina', clap=False); g = T.g
    for i in range(3): a = i * 2.1 + .4; d = np.array([math.sin(a), 0, math.cos(a)]); lumpface(T, d * .60 + UP * (.62 + .05 * i), turn((-8, math.degrees(a), 10 * (i - 1))), .115, stuff='greenbell', open_=.8)
    for i in range(9): a = g.uniform(0, TAU); d = np.array([math.sin(a), 0, math.cos(a)]); T.spot(d * .62 + UP * .9, .05, VERD if 'VERD' in globals() else (.24, .40, .32), .6, .8, d * .72 + UP * g.uniform(.2, .6))
    T.add(tube(spline([(0, 1.50, 0), (.02, 1.72, .01), (-.03, 1.95, .02)], 3), .022, 6), 'bellrope'); T.straw((-.03, 1.94, .02), (0, 1, .2), 7, .12, .008, stuff='bellrope', open_=.5, r=.015); T.spot((.1, .06, .72), .16, GORE, .7, .4); return T
