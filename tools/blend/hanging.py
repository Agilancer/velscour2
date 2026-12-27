"""The Hanging Ossuary: what holds it up, what it is floored with, and what has been put away in it. (atelier.py has the words.)

Everything a floor meets is four metres wide: rails (their face looks into the room), eaves (what one sees of a floor from below: they look out over the drop), planks and rafts (their tops are the floor, so nothing of them stands over nought)."""
from atelier import *
from folk import *
from crowfield import skull, arm, boot, ribcage
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *a: np.array(a, float)
BLOOD, OLD, SOOT = (.21, .022, .016), (.13, .020, .016), (.03, .025, .025)
GORE, DRY = (.105, .016, .012), (.070, .018, .014)                               # what is on the things here: it has been there for a while


# ------------------------------------------------------------------------------------------------ what everything is made of
def link(a, b, w, r, up, n=8, k=3):
    """One link of a chain, from a to b, w wide."""
    a, b = np.asarray(a, float), np.asarray(b, float); d = b - a; L = np.linalg.norm(d); d = d / L; s = unit(np.cross(d, up)); P = []
    for i in range(n): t = i / n * TAU; c, q = math.cos(t), math.sin(t); P.append(a + d * (L / 2 + np.sign(c) * abs(c) ** .7 * L / 2) + s * np.sign(q) * abs(q) ** .7 * w / 2)
    P = np.array(P); V, F, m = [], [], len(P); 
    for i in range(m):
        t = unit(P[(i + 1) % m] - P[i - 1]); u = unit(np.cross(t, np.cross(d, s))); v = np.cross(t, u); V += [P[i] + (u * math.cos(x) + v * math.sin(x)) * r for x in np.arange(k) / k * TAU]
    for i in range(m):
        for j in range(k): p, q, x, y = i * k + j, i * k + (j + 1) % k, (i + 1) % m * k + j, (i + 1) % m * k + (j + 1) % k; F += [(p, q, x), (q, y, x)]
    return np.array(V), np.array(F), None
def chain(T, P, l=.24, w=.13, r=.020, stuff='rust', bone=None, k=3, n=8, sag=0.):
    """A chain along points, or between two of them and hanging in the middle by sag."""
    P = np.array(P, float)
    if len(P) == 2 and sag: P = np.array([P[0] + (P[1] - P[0]) * t - UP * sag * 4 * t * (1 - t) for t in np.linspace(0, 1, 9)])
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = max(1, round(L[-1] / (l * .80))); S = np.linspace(0, L[-1], m + 1); Q = np.column_stack([np.interp(S, L, P[:, i]) for i in range(3)]); M = []
    for i in range(m):
        d = unit(Q[i + 1] - Q[i]); e = l * .10; up = np.cross(d, [.31, .17, .93]) if i % 2 else np.cross(d, np.cross(d, [.31, .17, .93])); M.append(link(Q[i] - d * e, Q[i + 1] + d * e, w, r * T.g.uniform(.93, 1.07), unit(up), n, k))
    return T.add(many(M), stuff, bone=bone)
HEX = [(-.36, -1), (.36, -1), (.60, -.46), (.33, 1), (-.33, 1), (-.60, -.46)]
def grained(V, F, off=None):
    """Something long that lies along z (or along x, if that is the longer way), as wood wants it: the grain runs the long way on top and on the sides, and across on the two ends (U: along, across, as boards and beams have it)."""
    V, F = np.asarray(V, float), np.asarray(F, int); n = np.abs(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])); w = n.argmax(1); z = 2 if np.ptp(V[:, 2]) >= np.ptp(V[:, 0]) else 0; off = (np.abs(V).sum() * 7.13) % 1.7 if off is None else off; vs, fs, us, o = [], [], [], 0
    for a in range(3):
        l, c = (2 - z, 1) if a == z else (z, 2 - z) if a == 1 else (z, 1)
        f = F[w == a]
        if not len(f): continue
        k, j = np.unique(f, return_inverse=True); vs.append(V[k]); us.append(V[k][:, [l, c]] + [off, off * 1.37]); fs.append(j.reshape(-1, 3) + o); o += len(k)
    return np.vstack(vs), np.vstack(fs), np.vstack(us)
def prism(O, y0, y1, bevel=0., drop=0.):
    """A flat thing with this outline (x, z) between two heights, its upper edge taken off."""
    O = np.array(O, float); n = len(O); c = O.mean(0); q = [np.column_stack([O[:, 0], np.full(n, y), O[:, 1]]) for y in (y0, y1 - drop)]
    if bevel: I = c + (O - c) * (1 - bevel / np.linalg.norm(O - c, axis=1, keepdims=True)); q.append(np.column_stack([I[:, 0], np.full(n, y1), I[:, 1]]))
    V = np.vstack(q); m = len(q); F = [(i + k * n, i + (k + 1) * n, (i + 1) % n + k * n) for k in range(m - 1) for i in range(n)] + [((i + 1) % n + k * n, i + (k + 1) * n, (i + 1) % n + (k + 1) * n) for k in range(m - 1) for i in range(n)] + [((m - 1) * n, (m - 1) * n + i + 1, (m - 1) * n + i) for i in range(1, n - 1)] + [(0, i, i + 1) for i in range(1, n - 1)]; return grained(V, F)
def coffin(T, at=(0, 0, 0), rot=(0, 0, 0), l=2.0, w=.62, h=.42, stuff='pine', lid='pine', shut=True, slide=0., bone=None, handles=True, inside='pit', bands=0, flare=1.06, mark=False, panel=False, sign=None):
    """Six sides and a lid. It lies along z, head at -z, on y = 0; shut=False: open, and one sees in. panel: the lid has a second board on it, a hand smaller, so that there is a step all round with a shadow in it; sign: what is on that ('cross', 'plate', 'rings'). Gives back how to find a place on it."""
    g = T.g; R = turn(rot); at = np.array(at, float); q = lambda V: np.asarray(V, float) @ R.T + at; O = np.array(HEX) * [w * .835, l / 2]; add = lambda m, s: (lambda v, f, u: T.add((q(v), f, u), s, bone=bone))(*(m if m[2] is not None or s in ('rust', 'hemp', 'pit') else grained(*m[:2]))); t = .028
    B = np.vstack([np.column_stack([O[:, 0] * k, np.full(6, y), O[:, 1] * (1 + (k - 1) * .3)]) for k, y in ((1, 0), (flare, h))]); F = [(i, (i + 1) % 6, i + 6) for i in range(6)] + [((i + 1) % 6, (i + 1) % 6 + 6, i + 6) for i in range(6)] + [(0, i + 1, i) for i in range(1, 5)]; add((B, np.array(F)[:, ::-1], None), stuff)
    if not shut:
        I = np.vstack([np.column_stack([O[:, 0] * k * .90, np.full(6, y), O[:, 1] * .965]) for k, y in ((flare, h), (1, .04))]); F = [(i, i + 6, (i + 1) % 6) for i in range(6)] + [((i + 1) % 6, i + 6, (i + 1) % 6 + 6) for i in range(6)] + [(6, 6 + i, 7 + i) for i in range(1, 5)]; F = np.array(F); c = I[F].mean(1); n = np.cross(I[F[:, 1]] - I[F[:, 0]], I[F[:, 2]] - I[F[:, 0]]); F[(n * (c - [0, h * .7, 0])).sum(1) > 0] = F[(n * (c - [0, h * .7, 0])).sum(1) > 0][:, ::-1]; add((I, F, None), inside); E = np.vstack([np.column_stack([O[:, 0] * flare, np.full(6, h), O[:, 1] * 1.018]), np.column_stack([O[:, 0] * flare * .90, np.full(6, h + .004), O[:, 1] * .965])]); add((E, np.array([(i, (i + 1) % 6, i + 6) for i in range(6)] + [((i + 1) % 6, (i + 1) % 6 + 6, i + 6) for i in range(6)])[:, ::-1], None), stuff)
    if lid: m = prism(O * flare * 1.05, h, h + .075, .085, .035); a = math.radians(slide * 14); X = m[0] @ turn((0, slide * 14, 0)).T + [slide * w * .5, .004, slide * .06]; add((X, m[1], m[2]), lid)
    if lid and panel:
        P = O * flare * 1.05; P = P * (1 - .058 / np.linalg.norm(P, axis=1, keepdims=True)); y = h + .075; add(prism(P, y - .004, y + .020, .014, .010), lid); y += .020
        if sign == 'cross': [add(prism([(a, b), (c, b), (c, d), (a, d)], y - .002, y + .011), 'shaftiron') for a, b, c, d in ((-.032, -.74 * l / 2, .032, .24 * l / 2), (-.165, -.47 * l / 2, -.032, -.405 * l / 2), (.032, -.47 * l / 2, .165, -.405 * l / 2))]
        if sign == 'plate': add(prism([(-.105, -.50 * l / 2), (.105, -.50 * l / 2), (.105, -.34 * l / 2), (-.105, -.34 * l / 2)], y - .002, y + .009, .008, .004), 'lead')
        if sign == 'rings': [add(prism([(-k * w, z * l / 2 - .024), (k * w, z * l / 2 - .024), (k * w, z * l / 2 + .024), (-k * w, z * l / 2 + .024)], y - .002, y + .008), 'shaftiron') for z, k in ((-.62, .33), (.55, .27))]
    if lid and mark: [add(prism([(-.022, -.72 * l / 2), (.022, -.72 * l / 2), (.022, .25 * l / 2), (-.022, .25 * l / 2)], h + .073, h + .088), 'rust'), add(prism([(-.13, -.44 * l / 2), (.13, -.44 * l / 2), (.13, -.40 * l / 2), (-.13, -.40 * l / 2)], h + .073, h + .089), 'rust')]
    if handles:
        for s in (-1, 1):
            for z in (-.30, .42): x = s * w * (.50 if z < 0 else .40) * flare; P = [(x, h * .62, z * l / 2 - .07), (x + s * .055, h * .52, z * l / 2 - .06), (x + s * .055, h * .52, z * l / 2 + .06), (x, h * .62, z * l / 2 + .07)]; add(tube(P, .010, 4), 'rust')
    for i in range(bands): z = (-.52, .30, .70)[i] * l / 2; k = np.interp(z / (l / 2), [-1, -.46, 1], [.36, .60, .33]) * w * .835 * flare * 1.05; P = [(-k * .93, -.012, z), (-k - .012, h * .5, z), (-k - .010, h + .04, z), (-k + .07, h + .082, z), (k - .07, h + .082, z), (k + .010, h + .04, z), (k + .012, h * .5, z), (k * .93, -.012, z), (-k * .93, -.012, z)]; add(tube(P, .017, 5), 'hemp')
    return q
def longbone(T, a, b, r=.018, bone=None, stuff='obone'):
    """A bone that carried somebody: a shaft with two knuckles at each end."""
    a, b = np.asarray(a, float), np.asarray(b, float); d = unit(b - a); s = unit(np.cross(d, [.3, .2, 1])); T.add(tube([a, a + (b - a) * .12, a + (b - a) * .5, a + (b - a) * .88, b], [r * 1.5, r, r * .82, r, r * 1.5], 6), stuff, bone=bone); [T.add(lump(r * 1.45, T.g, p + s * r * .85 * x, .06, 1), stuff, bone=bone) for p in (a, b) for x in (-1, 1)]
def tag(T, p, l=.09, bone=None, yaw=None):
    """What hangs from a toe: a slip with a number, on a thread."""
    g = T.g; a = g.uniform(0, TAU) if yaw is None else yaw; s = V3(math.cos(a), 0, math.sin(a)) * .032; p = np.asarray(p, float); q = p - UP * .05; T.add(tube([p + UP * .01, q + UP * .004], .003, 3), 'twine', bone=bone); T.add(backed(np.array([q - s, q + s, q + s * .95 - UP * l, q - s * 1.05 - UP * l * .94]), np.array([(0, 2, 1), (0, 3, 2)])), 'paper', bone=bone)
def put_in(T, n0, M, at):
    """Turns and shifts everything that was added since part n0."""
    for p in T.P[n0:]: p['V'] = p['V'] @ np.asarray(M).T + np.asarray(at, float)
WRAP = [(0, .30, .46, .34), (.018, .42, .62, .30), (.055, .44, .66, .16), (.085, .40, .46, .02), (.16, .45, .50, -.06), (.26, .47, .50, .0), (.305, .54, .58, .09), (.35, .54, .54, .03), (.45, .70, .66, -.02), (.52, .80, .70, -.05), (.60, .72, .62, -.02), (.675, .92, .80, .08), (.75, 1.04, .74, .03), (.795, 1.0, .62, .0), (.828, .62, .52, -.02), (.858, .43, .46, .0), (.895, .50, .62, .05), (.94, .54, .68, .03), (.98, .40, .50, -.02), (1.0, .10, .14, -.03)]          # how far up, half as wide, half as deep, how far forward: toes, heels, shins, knees, hips, forearms on the belly, shoulders, neck, face
def wrapped(T, a, b, r=.17, stuff='laidcloth', bone=None, seed=1, tris=520, ties=5, bend=0., feet=True, front=None, start=0.):
    """Somebody in a shroud, corded from the ankles to the neck: one sees the toes, the knees, the arms on the breast and the face through it. a: the feet, b: the crown of the head; front: where the face looks (up, if nobody says so and it lies). tris: under 400 a coarser one, under 150 for a heap of them; start: only what is above this share of it, for one who sits."""
    a, b = np.asarray(a, float), np.asarray(b, float); g = T.g; L = np.linalg.norm(b - a); d = (b - a) / L; R = towards([0, 1, 0], d); front = UP if front is None and abs(d[1]) < .6 else front
    if front is not None: f = R.T @ np.asarray(front, float); R = R @ turn((0, math.degrees(math.atan2(f[0], f[2])), 0))
    n = 10 if tris >= 400 else 8; K = np.array([k for k in (WRAP if tris >= 400 else [WRAP[i] for i in ((1, 3, 4, 6, 8, 9, 11, 12, 15, 16, 17, 18) if tris >= 150 else (1, 3, 6, 9, 12, 15, 17, 18))]) if k[0] >= start]); y = (K[:, 0] - start) / (1 - start) * L; A = np.linspace(0, TAU, n + 1) + TAU / 4; V, U = [], []; cords = np.linspace(max(.12, start + .08), .845, ties); near = lambda t: math.exp(-(np.abs(cords - t).min() / .018) ** 2)
    for i, (t, x, z, o) in enumerate(K):
        leg = .20 * float(sst(.05, .12, t) * sst(.47, .38, t)); k = (1 - leg * np.exp(-(np.cos(A) / .42) ** 2)) * (1 - .05 * near(t)) * (1 + .035 * np.cos(3 * A + i * 1.3 + seed)); V.append(np.column_stack([np.cos(A) * k * x * r + math.sin(t * 3.1) * bend, np.full(n + 1, y[i]), np.sin(A) * k * z * r + o * r + .05 * L * bend * math.sin(t * 6)])); U.append(np.column_stack([A * r * .8, np.full(n + 1, y[i])]))
    V = np.concatenate(V); U = np.concatenate(U); F = grid(None, n, len(K) - 1); o = len(V); m = len(K) * (n + 1); V = np.vstack([V, V[:n].mean(0), V[m - n - 1: m - 1].mean(0) + [0, .02 * r, 0]]); U = np.vstack([U, [0, 0], [0, L]]); F = np.vstack([F, [(o, i, i + 1) for i in range(n)], [(o + 1, m - n - 1 + i + 1, m - n - 1 + i) for i in range(n)]]); c = V[F].mean(1) - np.column_stack([np.zeros(len(F)), V[F].mean(1)[:, 1], np.zeros(len(F))]); F = F if (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) * c).sum() > 0 else F[:, ::-1]
    e = normals(V, F); e[n:m:n + 1] = e[0:m:n + 1]; h = (.008 * nz(V, 9, seed))[:, None]; h[n:m:n + 1] = h[0:m:n + 1]; V = V + e * h; q = lambda X: np.asarray(X, float) @ R.T + a; T.add((q(V), F, U), stuff, bone=bone)
    for i, t in enumerate(cords):                                                  # the cords have sunk in
        G = V[:m].reshape(len(K), n + 1, 3); k = min(max(int(np.searchsorted(K[:, 0], t)), 1), len(K) - 1); f = (t - K[k - 1, 0]) / (K[k, 0] - K[k - 1, 0]); P = G[k - 1] * (1 - f) + G[k] * f; P[-1] = P[0]; o_ = (P - P[:-1].mean(0)) * [1, 0, 1]; T.add(tube(q(P + o_ / (np.linalg.norm(o_, axis=1, keepdims=True) + 1e-9) * .004 + [0, 1, 0] * np.array(.012 * np.sin(np.arange(n + 1) / n * TAU + i))[:, None]), .0115, 4 if tris >= 600 else 3, cap=False), 'hemp', bone=bone)
    return q
def tallow(T, p, r=.03, h=.18, bone=None, lit=True, wax='tallow', core=None):
    """A candle that has run down over whatever it was stood on."""
    g = T.g; p = np.asarray(p, float); T.add(lathe([(r * 2.1, -.006), (r * 1.5, .010), (r * 1.08, .035), (r * .98, h * .7), (r * 1.0, h * .96), (r * .6, h), (.001, h - .012)], 8), wax, p, bone=bone)
    for _ in range(3): a = g.uniform(0, TAU); o = V3(math.cos(a), 0, math.sin(a)); T.add(tube([p + o * r * .95 + UP * h * .97, p + o * r * 1.12 + UP * h * g.uniform(.25, .6), p + o * r * 1.3 + UP * .01], [r * .16, r * .24, r * .34], 4), wax, bone=bone)
    T.add(tube([p + UP * (h - .012), p + UP * (h + .022)], .004, 3), 'black', bone=bone)
    if lit and core: e = p + UP * (h + .010); T.add(lathe([(.001, 0), (.0125, .015), (.0105, .034), (.0060, .050)], 6), core, e, bone=bone); T.add(lathe([(.0062, .049), (.0035, .064), (.001, .082)], 6), 'wick', e, bone=bone)          # nearly white where it burns, and only its tip has a colour
    elif lit: T.add(lathe([(.001, 0), (.012, .014), (.010, .032), (.001, .070)], 6), 'wick', p + UP * (h + .012), bone=bone)
    return p + UP * (h + .04)
def dip(T, p, r=.03, h=.18, **k):
    """The candles of these places: old wax, and a flame that is brighter than it."""
    return tallow(T, p, r, h, wax='cerewax', core='flamecore', **k)
def dead(T, c, r=.11, rot=(0, 0, 0), bone=None, jaw=True, stuff='ossbone', tris=460):
    """A skull whose jaw still hangs on something: a sinew on either side."""
    skull(T, c, r, rot, bone=bone, jaw=jaw, stuff=stuff, tris=tris)
    if jaw: k = r / .11; R = turn(rot); q = lambda p: (np.asarray(p, float) * k) @ R.T + np.asarray(c, float); [T.add(tube([q((s * .054, -.050, .000)), q((s * .058, -.026, -.004)), q((s * .061, .004, -.006))], np.array([.011, .012, .009]) * k, 4), stuff, bone=bone) for s in (-1, 1)]
def shank(T, a, b, r=.018, bone=None): longbone(T, a, b, r, bone=bone, stuff='ossbone')
def reach(T, p, d, roll=0, l=.52, sh=None, stuff='waxhand', sleeve='laidold', tris=420, bone=None):
    """A forearm with a hand (p: its elbow end, d: where it points), and the rest of that arm: from the shoulder sh it belongs to, in its sleeve, which is torn off below the elbow. Without a shoulder the sleeve ends where whatever it comes out of begins."""
    p = np.asarray(p, float); d = unit(d); k = l / .50; arm(T, p, d, roll, l, stuff, bone=bone, sleeve=None, tris=tris); g = T.g; P = [p - d * .13 * k, p - d * .10 * k, p + d * .02 * k, p + d * .15 * k] if sh is None else [np.asarray(sh, float), (np.asarray(sh, float) + p - d * .10 * k) / 2 + V3(0, .012, 0), p - d * .10 * k, p + d * .02 * k, p + d * .15 * k]; R = np.array([.018, .054, .053, .058] if sh is None else [.082, .068, .058, .053, .058]) * k; n = 7
    V, F, U = tube(P, R, n, cap=False, shape=lambda a, i: 1 + .08 * math.sin(i * 2.1 + 2 * a)); e = g.uniform(-.075, .02, n) * k; V[-(n + 1):] += np.r_[e, e[:1]][:, None] * d; T.add((V, F, U), sleeve, bone=bone)
def fray(T, p, d, r, l=.13, n=11, stuff='hemp', ground=None):
    """The end of a rope: whipped with thread so that it does not go on, and gone on all the same."""
    p = np.asarray(p, float); d = unit(d); g = T.g; s = unit(np.cross(d, [.3, .9, .2])); v = np.cross(d, s); T.coil(p - d * r * 1.6, d, r * 1.10, 3, .008, stuff='twine', n=8)
    for i in range(n):
        a = i * 2.4 + g.normal(0, .2); e = .35 + .5 * ((i * .618) % 1); o = s * math.cos(a) + v * math.sin(a); L = l * g.uniform(.55, 1.1); P = np.array([p - d * r * .8 + o * r * e, p + d * L * .5 + o * r * e * g.uniform(1.0, 1.5), p + d * L + o * r * e * g.uniform(1.3, 2.6)])
        if ground is not None: P[:, 1] = np.maximum(P[:, 1], ground + .010)
        T.add(tube(P, [r * .30, r * .24, .002], 3), stuff)
def wound(T, y0, y1, R, r, stuff='hemp', n=15, sides=3, phase=0.):
    """Rope on a drum that stands on y, turn against turn, from y0 to y1: only the half of it that one sees. R: how far from the middle its own middle lies (a number, or for a height)."""
    R = R if callable(R) else (lambda y, R=R: R); turns = max(1, round((y1 - y0) / (2 * r * .96))); m = int(turns * n); a = np.arange(m + 1) / n * TAU; ys = y0 + r + (y1 - y0 - 2 * r) * a / a[-1]; A = np.radians(np.linspace(-84, 84, sides + 1)); V, U = [], []
    for x, y in zip(a, ys): q = R(y) + r * np.cos(A) + .06 * r * math.sin(x * 3.7); V.append(np.column_stack([math.cos(x + phase) * q, y + r * np.sin(A), math.sin(x + phase) * q])); U.append(np.column_stack([(A + math.pi) * r, np.full(sides + 1, x * R(y))]))
    T.add((np.concatenate(V), grid(None, sides, m)[:, ::-1], np.concatenate(U)), stuff); q = R(ys[-1]); x = a[-1] + phase; return V3(math.cos(x) * q, ys[-1], math.sin(x) * q)
def lashing(T, c, d, r, turns=3, w=.014, bone=None): return T.coil(np.asarray(c, float), d, r, turns, w, stuff='hemp', bone=bone, n=8)
def rag(T, p, w, l, d=(1, 0, 0), stuff='laidold', seed=1, nu=7, nv=7, blow=.05, bone=None, torn=.4):
    """A piece of a shroud that hangs from an edge p, w wide along d, l long."""
    d = unit(d); g = np.random.default_rng(seed); n = unit(np.cross(d, UP)); ph = g.uniform(0, 6, 3); V, U = [], []; ends = 1 - torn * g.uniform(0, 1, nu + 1)
    for j in range(nv + 1):
        for i in range(nu + 1): t, x = j / nv, i / nu - .5; V.append(np.asarray(p, float) + d * x * w * (1 - .16 * t) - UP * l * t * ends[i] + n * (math.sin(x * 11 + ph[0]) * .035 * (.4 + t) + blow * t * t + .02 * math.sin(t * 7 + ph[1]))); U.append((x * w, t * l))
    T.add(backed(np.array(V), grid(None, nu, nv), np.array(U)), stuff, bone=bone)


# ------------------------------------------------------------------------------------------------ rails: four metres, the face into the room (+z)
def sag(a, b, s, n=7): a, b = np.asarray(a, float), np.asarray(b, float); return [a + (b - a) * t - UP * s * 4 * t * (1 - t) for t in np.linspace(0, 1, n)]
@make
def v_oss_rope():
    """Three ropes between stakes, and on the uppermost whatever makes a noise when somebody leans on it."""
    T = Thing('v_oss_rope', 101, sat=.95, light=1.05, blood=.16, scale=1.4); g = T.g; X = (-1.9, 0, 1.9)
    for i, x in enumerate(X): T.beam((x, -.30, -.02), (x + g.normal(0, .03), 1.16 + g.uniform(-.05, .05), -.04), .105, .095, 'gallow', split=.6, seg=.4); [lashing(T, (x, y, -.03), UP, (.066, .062), 3, .014) for y in (1.02, .66, .30)]
    for y, s, r in ((1.02, .13, .024), (.66, .10, .019), (.30, .07, .019)):
        for a, b in ((-2.0, 0), (0, 2.0)): T.rope(sag((a, y, .025), (b, y, .025), s * (1 if y > 1 else g.uniform(.8, 1.25))), r, stuff='hemp', k=1, n=5)
    dead(T, (0, 1.27, .0), .115, (6, 14, -8), tris=300); T.coil((0, 1.17, -.02), UP, (.05, .05), 2, .010, stuff='hemp')
    at = lambda x: 1.02 - .13 * 4 * ((x % 2) / 2) * (1 - (x % 2) / 2)
    for i, x in enumerate(np.linspace(-1.72, 1.72, 13)):
        if abs(x) < .14: continue
        y = at(x) - .02; k = i % 5; T.add(tube([(x, y + .035, .025), (x, y - .075, .030)], .006, 3), 'twine')
        if k in (0, 3): l = g.uniform(.24, .40); shank(T, (x, y - .06, .03), (x + g.normal(0, .03), y - .06 - l, .03 + g.normal(0, .02)), .013)
        elif k == 1: [T.add(lump((.026, .017, .024), g, (x + g.normal(0, .006), y - .075 - .040 * j, .03), .2, 1), 'ossbone') for j in range(6)]; T.add(tube([(x, y - .05, .03), (x, y - .30, .03)], .006, 3), 'twine')
        elif k == 2: tag(T, (x, y - .02, .03), .11); tag(T, (x + .05, y + .015, .03), .09)
        else: T.add(put(lathe([(.001, .05), (.040, .004), (.052, 0), (.038, .03), (.030, .075), (.010, .085)], 8), (x, y - .145, .03)), 'rust'); T.add(lump(.014, g, (x, y - .165, .03), .1, 1), 'rust')
    rag(T, (.95, at(.95) + .0, -.01), .42, .55, seed=4, stuff='laidold'); T.spot((-.7, .85, .03), .10, GORE, .7, .72, (-.35, .80, .03)); return T
@make
def v_oss_chainrail():
    """Iron: four stanchions let into the beam, two chains, and the locks of those who believed that it helps. One hung something else there."""
    T = Thing('v_oss_chainrail', 102, sat=.95, light=1.2, blood=.14, scale=1.4); g = T.g; X = (-1.93, -.65, .65, 1.93)
    for x in X: T.add(lathe([(.105, 0), (.105, .03), (.055, .055), (.036, .09), (.030, .5), (.034, .52), (.030, .54), (.026, .98), (.050, 1.0), (.052, 1.04), (.030, 1.07), (.040, 1.11), (.001, 1.17)], 8), 'shaftiron', (x, -.01, 0)); [T.add(tube([(x + .055 * math.cos(a), y, .055 * math.sin(a)) for a in np.linspace(0, TAU, 8)], .012, 4), 'shaftiron') for y in (.97, .50)]
    at = lambda x, low=0: (lambda u: (.50 - .44 * u * (1 - u)) if low else (.97 - .68 * u * (1 - u)))((x - max(q for q in X if q < x) - .05) / 1.18)
    for a, b in zip(X[:-1], X[1:]): chain(T, [(a + .05, .97, 0), (b - .05, .97, 0)], .165, .088, .0135, sag=.17, n=6); chain(T, [(a + .05, .50, 0), (b - .05, .50, 0)], .165, .088, .0135, sag=.11, n=6)
    for x, low in ((-1.24, 0), (-1.08, 0), (.06, 0), (1.22, 0), (1.38, 0), (-.12, 1)):          # a lock is through its link, and hangs from it
        y = at(x, low); T.add(put(prism([(-.040, -.017), (.040, -.017), (.040, .017), (-.040, .017)], 0, .088, .010, .010), (x, y - .128, .0)), 'rust'); T.add(tube([(x - .024, y - .045, 0), (x - .024, y + .010, .0), (x, y + .032, 0), (x + .024, y + .010, 0), (x + .024, y - .045, 0)], .0085, 4), 'shaftiron')
    T.add(tube(spline([(.62, 1.02, .05), (.62, .86, .07), (.60, .74, .10), (.62, .68, .16), (.65, .73, .20), (.655, .80, .19)], 3), [.016] * 12 + [.012, .010, .006, .003], 5), 'shaftiron'); rag(T, (-.62, 1.0, .02), .50, .72, seed=9, stuff='laidold')
    x = -1.56; y = at(x); T.add(tube([(x, y + .02, .02), (x + .012, y - .10, .035)], .008, 4), 'oldcord'); reach(T, (x, y - .20, .035), (.04, -1, .06), 20, .44, sleeve='laidold'); T.coil((x, y - .15, .035), (.04, -1, .06), .050, 3, .010, stuff='oldcord', n=8); T.spot((x, y - .26, .04), .06, GORE, .8, .72, (x, y - .44, .06)); return T
@make
def v_oss_board():
    """Coffin sides nailed up on end, as high as a hip: the cheapest fence there is, here. Somebody has tried to get through it, from the other side."""
    T = Thing('v_oss_board', 103, sat=.9, light=1.0, blood=.18, scale=1.6); g = T.g; x = -2.0; i = 0; tops = []
    while x < 1.98:
        w = g.uniform(.24, .37); w = min(w, 2.0 - x); h = (.94, 1.12, .84, 1.20, 1.0, .72, 1.08, .92, 1.16, .88, 1.05, .98, .8, 1.1)[i % 14]; c = x + w / 2; s = ('deal', 'limewood', 'pitchwood', 'plainoak', 'deal', 'grey')[(i * 5) % 6]; z = g.uniform(-.02, .02); O = [(-w * .47, -.28), (w * .47, -.28), (w * .47, h * .72), (w * .26, h), (-w * .26, h), (-w * .47, h * .72)]; m = prism(O, -.018, .018, .012, .008); M = turn((g.normal(0, 1.2), 0, g.normal(0, 1.6))); T.add((np.column_stack([m[0][:, 0], m[0][:, 2], -m[0][:, 1]]) @ M.T + [c, 0, z], m[1], m[2]), s); tops.append((M @ V3(0, h, 0) + [c, 0, z], w)); x += w; i += 1
    for y in (.62, .20): T.beam((-2.02, y, -.055), (2.02, y + g.normal(0, .02), -.055), .11, .05, 'gallow', seg=.6)
    for a in (-1.5, -.45, .62, 1.62): T.add(tube([(a - .10, .70, .04), (a, .62, .055), (a + .10, .54, .04), (a, .62, .055), (a - .10, .54, .04), (a, .62, .056), (a + .10, .70, .04)], .014, 4), 'hemp')
    near = lambda x: min(tops, key=lambda p: abs(p[0][0] - x)); p, w = near(-1.02); dead(T, p + [0, .088, .012], .105, (4, 24, 3), tris=300); p, w = near(.18); dip(T, p + [0, .004, 0], .026, .12); T.spot(p, .045, (.30, .23, .14), .5, .5, p - [0, .16, -.02])
    p, w = near(1.14); c = V3(p[0], .72, p[2] + .019); a = np.arange(9) / 9 * TAU; r = np.array([.105, .07, .10, .065, .11, .075, .095, .07, .10]) * min(1., w / .30); T.add((np.vstack([c, c + np.column_stack([np.cos(a) * r, np.sin(a) * r * 1.25, np.full(9, .004)])]), np.array([(0, 1 + k, 1 + (k + 1) % 9) for k in range(9)]), None), 'pit')
    for k in range(0, 9, 2): u = V3(math.cos(a[k]), math.sin(a[k]) * 1.25, 0); v = V3(-u[1], u[0], 0); T.add((np.array([c + u * .115 + v * .026, c + u * .115 - v * .026, c + u * .035 + V3(0, 0, .075)]), np.array([(0, 2, 1)]), np.array([(0, .02), (0, -.02), (.09, 0)])), 'deal')
    reach(T, c + [0, -.01, .02], (.05, -.22, 1), 0, .38); [T.spot(c + [q, -.09, .0], .017, GORE, .85, .62, c + [q * 1.1, -.09 - e, .0]) for q, e in ((-.05, .22), (.0, .38), (.045, .15))]; return T
@make
def v_oss_lids():
    """Whoever could not be hung was stood along the wall, side by side, and roped. One of them has been to the door."""
    T = Thing('v_oss_lids', 104, sat=.92, light=1.02, blood=.22, S=1024, out=512); g = T.g; X = (-1.62, -.96, -.30, .38, 1.04, 1.66)
    for i, x in enumerate(X):
        l = (1.96, 2.16, 1.84, 2.08, 1.90, 1.76)[i]; w = (.60, .66, .60, .66, .60, .54)[i]; s = ('deal', 'pitchwood', 'limewood', 'plainoak', 'deal', 'dusk')[i]; open_ = i == 3; n0 = len(T.P); coffin(T, (0, 0, 0), (0, 0, 0), l, w, .34, s, None if open_ else s, not open_, handles=i % 2 == 0, panel=not open_, sign=('cross', 'rings', 'plate', None, 'cross', None)[i])
        for p in T.P[n0:]: V = p['V']; p['V'] = np.column_stack([V[:, 0], -V[:, 2] + l / 2, V[:, 1]]) @ turn((-5, (-4, 3, -2, 0, 5, -6)[i], (1, -1.5, 1, 0, -1, 2)[i])).T + [x, 0, -.38]          # lying along z, head at -z: now it stands, head up, the lid looks out
    # who is at the door
    wrapped(T, (.38, .06, -.22), (.40, 1.84, -.30), .19, 'laidold', seed=5, tris=400, ties=4); dead(T, (.39, 1.72, -.13), .125, (24, -10, 9), tris=420); reach(T, (.62, 1.25, -.03), (.25, -.35, 1), 0, .48, sh=(.54, 1.42, -.25)); reach(T, (.13, 1.13, -.05), (-.30, -.2, 1), 160, .46, sh=(.24, 1.42, -.25))
    for y, z in ((1.42, -.02), (.62, .035)): T.rope([(-1.80, y + .01, -.42), (-1.99, y, -.24), (-1.93, y, z - .07)] + [(x + k * .2, y - .02 * abs(k) + g.normal(0, .012), z + (.02 if i != 3 else .06)) for i, x in enumerate(X) for k in (-1, 1)] + [(1.94, y, z - .07), (1.98, y, -.24), (1.80, y + .01, -.40)], .022, stuff='hemp', k=2, n=5)          # round the last one at either end, and tied behind it
    for i, (x, y) in enumerate(((-.96, 2.16), (-1.62, 1.97), (1.04, 1.90))): dip(T, (x + .02, y - .03, -.22), .030, (.17, .10, .13)[i])
    [tag(T, (x + .12, 1.40 - .02 * i, .02), .12, yaw=.2 * i) for i, x in enumerate(X) if i != 3]; T.spot((.38, 1.2, 0), .22, GORE, .8, .62, (.40, .3, 0)); return T
@make
def v_oss_net():
    """A net knotted of rope and patched with shrouds, as high as two men. It is not there to keep anybody in. Somebody jumped, once, the wrong way."""
    T = Thing('v_oss_net', 105, sat=.95, light=1.08, blood=.18, S=1024, out=512, scale=2.); g = T.g; H = 3.15
    for s in (-1, 1): T.beam((s * 1.93, -.4, -.10), (s * 1.90, H + .22, -.16), .13, .12, 'gallow', split=.8); lashing(T, (s * 1.90, H - .04, -.155), UP, (.082, .078), 4, .020); lashing(T, (s * 1.92, .16, -.11), UP, (.082, .078), 3, .018)
    top = lambda x: H - .04 - .26 * (1 - (x / 1.9) ** 2); bot = lambda x: .14 - .05 * (1 - (x / 1.9) ** 2); bulge = lambda x, y: -.10 - .30 * math.exp(-((x - .55) / .50) ** 2 - ((y - 1.25) / .60) ** 2) - .10 * math.sin(y * 2.2)
    T.rope([(x, top(x), -.10) for x in np.linspace(-1.9, 1.9, 9)], .028, stuff='hemp', k=1, n=6); T.rope([(x, bot(x), -.08) for x in np.linspace(-1.9, 1.9, 9)], .024, stuff='hemp', k=1, n=5); n = 11; m = 9
    G = [[V3(-1.88 + 3.76 * (i + .5 * (j % 2)) / n, 0, 0) for i in range(n + 1 - j % 2)] for j in range(m + 1)]
    for j in range(m + 1):
        for p in G[j]: t = j / m; p[1] = bot(p[0]) + (top(p[0]) - bot(p[0])) * t + g.normal(0, .02) * (0 < j < m); p[2] = bulge(p[0], p[1]); p[0] += g.normal(0, .018)
    lost = {(3, 2), (3, 3), (4, 2), (4, 3), (2, 2)}; M = []
    for j in range(m):
        for i, p in enumerate(G[j]):
            for k in ((i, i + 1) if j % 2 else (i - 1, i)):
                if 0 <= k < len(G[j + 1]) and (j, i) not in lost: q = G[j + 1][k]; c = (p + q) / 2 - UP * .012; M.append(tube([p, c, q], .0125, 3, cap=False))
    T.add(many(M), 'hemp'); [T.add(lump(.024, g, p, .1, 1), 'hemp') for j in range(1, m) for i, p in enumerate(G[j]) if (i + j) % 2 and (j, i) not in lost]
    # patches, and who is in it
    for x, y, w, h, s, sd in ((-1.22, 2.35, .95, .80, 'laidcloth', 3), (-.25, 2.72, .70, .62, 'laidold', 5), (1.42, 2.45, .74, .95, 'laidcloth', 8), (-1.35, .85, .70, .60, 'laidold', 11)):
        V, U = [], []; r2 = np.random.default_rng(sd)
        for b in range(6):
            for a in range(6): u, v = a / 5 - .5, b / 5 - .5; X, Y = x + u * w * (1 + .1 * v) + r2.normal(0, .02), y + v * h + r2.normal(0, .02); V.append((X, Y, bulge(X, Y) + .018 + .012 * math.sin(a * 2.1 + b))); U.append((u * w, v * h))
        T.add(backed(np.array(V), grid(None, 5, 5)[:, ::-1], np.array(U)), s)
        for a in np.linspace(0, 1, 6)[:-1]: [T.add(tube([V3(X - .03, Y - .02, bulge(X, Y) + .03), V3(X + .03, Y + .02, bulge(X, Y) + .03)], .006, 3), 'twine') for X, Y in ((x - w / 2 + a * w, y + h / 2), (x - w / 2 + a * w, y - h / 2))]
    wrapped(T, (.98, .42, -.38), (.20, 2.02, -.34), .20, 'laidold', seed=2, ties=5, bend=.09, front=(0, 0, 1)); reach(T, (.56, 1.44, -.20), (.10, -.45, 1), 10, .42, sh=(.52, 1.66, -.28)); dead(T, (.27, 1.90, -.20), .112, (16, 6, 24), tris=300); T.spot((.5, 1.2, -.2), .30, GORE, .7, .72, (.75, .7, -.25)); return T
@make
def v_oss_post():
    """Where two rails meet."""
    T = Thing('v_oss_post', 106, out=256, sat=.95, light=1.05, blood=.12, scale=1.2); g = T.g; T.beam((0, -.75, 0), (.015, 1.34, .01), .165, .16, 'gallow', split=.5, seg=.35); T.add(put(prism([(-.105, -.105), (.105, -.105), (.105, .105), (-.105, .105)], 1.30, 1.40, .05, .05), (0, 0, 0)), 'shaftiron'); [lashing(T, (.0, y, 0), UP, (.102, .10), n, .018) for y, n in ((1.04, 4), (.64, 3), (.26, 3))]; T.beam((-.10, -.36, -.0), (.10, -.36, 0), .05, .24, 'rust', bow=0, twist=0); tag(T, (.085, 1.02, .082), .12); return T
@make
def v_oss_stay():
    """What the floors hang by: a post, an iron shoe under the beam, a shackle, and a chain that goes up to where nobody has been."""
    T = Thing('v_oss_stay', 107, out=256, sat=.95, light=1.12, blood=.10, scale=1.7, keeps=(.5, .22)); g = T.g; T.beam((0, -.9, 0), (0, 1.5, 0), .21, .20, 'gallow', split=.4, seg=.35); [T.add(prism([(-w, -w), (w, -w), (w, w), (-w, w)], a, b, .02, .02), 'shaftiron') for w, a, b in ((.125, 1.36, 1.54), (.120, .06, .15), (.125, -.62, -.44))]; [T.add(lump(.022, g, (x, y, z), .05, 1), 'rust') for y in (1.45, .10) for x, z in ((.128, .05), (.128, -.05), (.05, .128), (-.05, .128))]
    for s in (-1, 1): T.add(tube([(s * .10, 1.50, 0), (s * .10, 1.66, 0), (s * .062, 1.78, 0), (0, 1.83, 0)], .026, 6), 'shaftiron')
    chain(T, [(0, 1.76, 0), (0, 13.2, 0)], .34, .185, .030); lashing(T, (0, .84, 0), UP, (.128, .125), 5, .022); T.add(tube([(.0, .92, .13), (.05, .80, .17), (.02, .52, .16), (.06, .34, .18)], .018, 5), 'hemp'); [tag(T, (.03 + .05 * i, .74 - .03 * i, .165), .11) for i in range(3)]; T.spot((0, 1.5, 0), .2, (.20, .09, .05), .6, .8, (0, 1.0, .1)); return T


# ------------------------------------------------------------------------------------------------ floors one can see through, and what is under them
@make
def v_oss_walk_a():
    """Planks across two ropes. Between them one sees how far it is."""
    T = Thing('v_oss_walk_a', 111, sat=.76, light=.90, blood=.22, S=1024, out=1024, scale=2.2, keeps=(.7, .5)); walk(T, 0); return T
def walk(T, how):
    g = T.g; n = 15; p = 4.0 / n
    for i in range(n):
        z = -2 + p * (i + .5); w = p - g.uniform(.012, .032); s = ('drab', 'dusk', 'drab', 'dusk', 'paler', 'dusk', 'drab')[(i * 3 + how) % 7]; a, b = -1.97 + g.uniform(-.07, .10), 1.97 + g.uniform(-.10, .07); y = -.045 - g.uniform(0, .022)
        if how and i == 9: T.add(board((a, y, z), (-.52, y - .02, z + .01), w, .05, g, (0, 1, 0), ragged=.30), s); T.add(board((.30, y - .05, z), (b, y, z), w, .05, g, (0, 1, 0), ragged=.34), s); continue
        if (i + how * 2) % 5 == 2:                                              # half of somebody's lid
            for x0, x1, t in ((a, -.02, 0), (.02, b, 1)): c = (x0 + x1) / 2; O = np.array(HEX) * [w * .82, (x1 - x0) / 2]; m = prism(O, -.03, .012, .03, .014); V = m[0]; W = np.column_stack([(-1 if t else 1) * V[:, 2] + c, V[:, 1] + y + .022, (1 if t else -1) * V[:, 0] * (-1 if t else -1) + z]); f = m[1] if np.linalg.det(np.array([[0, 0, -1 if t else 1], [0, 1, 0], [(-1 if t else 1), 0, 0]], float)) > 0 else m[1][:, ::-1]; T.add((W, fix(W, f), m[2]), ('paler', 'drab')[t])
        else: T.add(board((a, y, z), (b, y + g.normal(0, .008), z + g.normal(0, .012)), w, g.uniform(.045, .065), g, (0, 1, 0), ragged=.05, warp=.007), s)
        for x in (-1.62, 1.62): T.add(tube([(x + .03, y - .13, z - w * .3), (x + .02, y + .035, z - w * .25), (x - .02, y + .036, z + w * .25), (x - .03, y - .13, z + w * .3)], .0125, 4), 'hemp')
        for x in (-1.85, 1.85, -.9, .9)[: 4 if i % 2 else 2]: T.add(lump((.013, .008, .013), g, (x, y + .034, z + g.normal(0, .03)), 0, 1), 'rust')
    for x in (-1.62, 1.62): T.rope([(x + g.normal(0, .01), -.155, z) for z in np.linspace(-2.02, 2.02, 9)], .045, stuff='hemp', k=1, n=6)
    for x in (-1.1, 1.1): T.beam((x, -.20, -2.03), (x, -.20, 2.03), .15, .17, 'gallow', seg=.8)
    T.spot((-.4, -.03, .6), .30, DRY, .75, .72, (.1, -.03, .9)); T.spot((.9, -.03, -1.2), .20, DRY, .7, .72)
def fix(V, F):
    """Triangles the way round that makes a closed thing look outwards."""
    c = V.mean(0); a, b, d = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; s = ((a - c) * np.cross(b - c, d - c)).sum(); return F if s > 0 else F[:, ::-1]
@make
def v_oss_walk_b():
    """The same, a plank short. A hand has hold of the edge; there is nobody at the other end of it."""
    T = Thing('v_oss_walk_b', 112, sat=.92, light=1.0, blood=.35, S=1024, out=1024, scale=2.2, keeps=(.7, .5)); walk(T, 1); z = -2 + 4 / 15 * 9.5; reach(T, (-.10, -.26, z + .05), (0, .55, .75), 0, .36); T.spot((-.2, -.03, z + .25), .20, GORE, .9, .62, (.1, -.03, z + .55)); return T
@make
def v_oss_raft():
    """Twelve coffins lashed into a raft. One walks on the lids."""
    T = Thing('v_oss_raft', 113, sat=.72, light=.78, blood=.12, S=1024, out=1024, scale=2.2, keeps=(.6, .4)); g = T.g; n = 6; p = 4 / n
    for j in range(2):
        for i in range(n):
            up = (i + j) % 2; k = i + j * n; s = ('drab', 'dusk', 'drab', 'paler', 'dusk', 'drab', 'dusk', 'drab', 'paler', 'drab', 'dusk', 'drab')[k]; y = -.550 - g.uniform(0, .030); coffin(T, (-2 + p * (i + .5) + g.normal(0, .010), y, -1 + 2 * j + g.normal(0, .012)), (g.normal(0, .5), (180 if up else 0) + g.normal(0, .9), g.normal(0, .8)), 1.940 + g.uniform(-.03, .02), .655 * 1.10, .44, s, s, handles=False, flare=1.0, panel=True, sign=('cross', None, 'plate', 'rings', None, 'cross', None, 'rings', None, 'cross', 'plate', None)[k])
    for z in (-1.62, -.40, .38, 1.60): T.rope([(x, -.026 + (.008 if k % 2 else -.010), z + g.normal(0, .02)) for k, x in enumerate(np.linspace(-2.02, 2.02, 11))], .022, stuff='oldcord', k=1, n=4)
    for z in (-1.0, 1.0): T.beam((-2.03, -.62, z), (2.03, -.62, z), .16, .15, 'gallow', seg=5)
    for q in T.P:                                                                # nobody ever sees it from below
        n_ = np.cross(q['V'][q['F'][:, 1]] - q['V'][q['F'][:, 0]], q['V'][q['F'][:, 2]] - q['V'][q['F'][:, 0]]); q['F'] = q['F'][n_[:, 1] > -.8 * np.linalg.norm(n_, axis=1)]
    [T.spot(a, r, DRY, .7, .72, b) for a, b, r in (((.68, -.02, .30), (.74, -.02, .95), .05), ((.80, -.02, .42), (.98, -.02, .60), .07), ((-1.32, -.02, -1.25), (-1.10, -.02, -1.0), .06))]; return T
def under(T, seed, coffins, iron=False):
    """What one sees of a floor from beyond its edge (+z looks out): the great beam, the ends of what lies on it, ropes slung under, things that have been hung there to be out of the way."""
    g = T.g; T.beam((-2.03, -.155, -.05), (2.03, -.155, -.05), .22, .21, 'shaftiron' if iron else 'gallow', seg=.7, split=.1, bow=.004)
    for x in np.linspace(-1.75, 1.75, 6): T.beam((x, -.36, -.9), (x + g.normal(0, .02), -.36, .16 + g.uniform(-.06, .10)), .15, .17, 'gallow', seg=.8, split=.6)
    x = -1.98
    while x < 1.9: w = g.uniform(.18, .34); T.add(board((x + w / 2, -.028, -.40), (x + w / 2 + g.normal(0, .01), -.030, g.uniform(.06, .24)), w * .95, .045, g, (0, 1, 0), ragged=.06), ('drab', 'dusk', 'plainoak', 'paler', 'dusk')[int(g.integers(0, 5))]); x += w
    for x, z, s in coffins: coffin(T, (x, -.92, -.75 + z), (g.normal(0, 2), g.normal(0, 4), g.normal(0, 3)), 1.95, .60, .40, s, s, handles=False, bands=2)
    T.rope(sag((-2.0, -.40, .10), (.2, -.40, .13), .55), .026, stuff='hemp', k=1, n=5); T.rope(sag((-.4, -.42, .12), (2.0, -.40, .10), .42), .026, stuff='hemp', k=1, n=5)
@make
def v_oss_eave_a():
    """The end of a floor: beams, the feet of those who lie on them, and a rope with a hook that nobody has pulled up."""
    T = Thing('v_oss_eave_a', 121, sat=.92, light=1.02, blood=.15, scale=1.8, keeps=(.55, .3)); g = T.g; under(T, 1, ((-1.15, .02, 'deal'), (.98, .16, 'pitchwood'))); T.rope([(.22, -.40, .15), (.24, -1.2, .16), (.20, -2.1, .15), (.23, -2.75, .16)], .021, stuff='hemp', k=1, n=5); T.add(tube(spline([(.23, -2.72, .16), (.24, -2.92, .16), (.28, -3.06, .16), (.38, -3.06, .16), (.41, -2.95, .16), (.39, -2.88, .16)], 3), [.026] * 12 + [.020, .015, .009, .003], 6), 'shaftiron'); rag(T, (-.25, -.30, .13), .55, 1.25, seed=3); rag(T, (1.62, -.30, .10), .42, .9, seed=6, stuff='laidcloth'); reach(T, (-1.10, -.70, .26), (.1, -1, .25), 0, .52, sh=(-1.12, -.62, .16)); T.spot((-1.1, -.6, .3), .16, GORE, .8, .62); return T
@make
def v_oss_eave_b():
    """Another: iron, chains, and a string of skulls let down to dry."""
    T = Thing('v_oss_eave_b', 122, sat=.92, light=1.08, blood=.15, scale=1.8, keeps=(.55, .3)); g = T.g; under(T, 2, ((.12, .10, 'limewood'), (1.42, -.06, 'deal')), True); chain(T, [(-1.62, -.30, .12), (-1.60, -2.1, .13)], .22, .12, .019, n=6); chain(T, [(-.72, -.30, .12), (-.74, -1.35, .13)], .22, .12, .019, n=6)
    T.add(tube([(1.0, -.36, .20), (1.0, -1.75, .22)], .012, 4), 'hemp'); [dead(T, (1.0 + g.normal(0, .015), -.62 - .235 * i, .22), .095, (g.uniform(-10, 20), g.uniform(-50, 50), g.uniform(-14, 14)), tris=180) for i in range(5)]; q = wrapped(T, (-1.58, -3.55, .13), (-1.60, -2.02, .13), .18, 'laidold', seed=7, ties=4, front=(.2, 0, 1)); lashing(T, (-1.60, -2.16, .13), UP, .10, 3, .018); rag(T, (-.30, -.30, .12), .5, .8, seed=12); return T


# ------------------------------------------------------------------------------------------------ what hangs beside the way. y = 0 is its lowest point; tied fourteen metres up
@make
def v_oss_hung_a():
    """Put away: one coffin, four chains, a lid that has slipped."""
    T = Thing('v_oss_hung_a', 131, sat=.95, light=1.05, blood=.25, scale=2., keeps=(.5, .22)); g = T.g; coffin(T, (0, .42, 0), (0, 0, 7), 2.06, .68, .44, 'deal', 'deal', False, slide=.52, bands=0); reach(T, (.30, .74, -.35), (1, -.75, .1), 0, .62); [T.beam((-.44, .36, z), (.44, .46, z), .085, .10, 'gallow', bow=0) for z in (-.62, .62)]
    for z in (-.62, .62): [chain(T, [(s * .42, .40 + s * .05, z), (0, 2.55, 0)], .19, .10, .016, n=6) for s in (-1, 1)]
    T.add(tube([(.09 * math.cos(a), 2.62 + .09 * math.sin(a), 0) for a in np.linspace(0, TAU, 9)], .024, 5), 'shaftiron'); chain(T, [(0, 2.68, 0), (0, 14, 0)], .32, .17, .026, n=6); rag(T, (-.34, .72, .25), .5, 1.1, (0, 0, 1), seed=4); tag(T, (.05, .40, 1.03), .13); T.spot((.35, .7, -.35), .2, GORE, .85, .62, (.38, .42, -.30)); return T
@make
def v_oss_hung_b():
    """Three on one chain, feet down, as bacon is kept."""
    T = Thing('v_oss_hung_b', 132, sat=.95, light=1.05, blood=.2, scale=2.2, keeps=(.5, .22)); g = T.g
    for i, (y, s, l) in enumerate(((.1, 'pitchwood', 1.95), (2.75, 'deal', 2.1), (5.5, 'limewood', 1.9))):
        n0 = len(T.P); coffin(T, (0, 0, 0), (0, 0, 0), l, .62, .40, s, s if i != 1 else None, i != 1, bands=2 if i != 1 else 0, handles=i == 0); a = math.radians((20, 130, 250)[i])
        for p in T.P[n0:]: V = p['V']; p['V'] = np.column_stack([V[:, 0], -V[:, 2] + l / 2, V[:, 1] - .2]) @ turn((0, (20, -40, 65)[i], (3, -4, 2)[i])).T + [0, y, 0]
        chain(T, [(0, y + l - .06, 0), (0, y + 2.75 if i < 2 else 14, 0)], .32, .17, .026, n=6)
        if i == 1: R = turn((0, -40, -4)); q = lambda p: np.array(p, float) @ R.T + [0, y, 0]; wrapped(T, q((0, .08, .02)), q((0, 1.95, .02)), .18, 'laidcloth', seed=8, ties=5, front=R @ V3(0, 0, 1)); dead(T, q((0, 1.80, .16)), .11, (20, -40, 8), tris=300)
    return T
@make
def v_oss_hung_c():
    """Those who were too poor for a box: seven in a net."""
    T = Thing('v_oss_hung_c', 133, sat=.95, light=1.08, blood=.3, scale=2., S=1024, out=512, keeps=(.5, .25)); g = T.g; m = .78
    for i in range(7): a = i / 7 * TAU + g.uniform(-.2, .2); r = .36 + .10 * (i % 2); y = .25 + .28 * (i % 3); b = V3(math.cos(a) * r, y, math.sin(a) * r); wrapped(T, b, b * [.55, 0, .55] + [g.normal(0, .08), y + 1.62, g.normal(0, .08)], .17, ('laidcloth', 'laidold', 'laidgrey')[i % 3], seed=i, ties=3, tris=300, front=(b[0], 0, b[2]))
    dead(T, (.42, 1.72, .26), .11, (30, 50, 10), tris=300); reach(T, (.46, 1.0, .40), (.6, -.8, .5), 0, .50, sh=(.30, 1.28, .26)); reach(T, (-.52, .80, .20), (-.6, -.7, .3), 0, .46, sh=(-.34, 1.10, .14)); R = lambda t: .10 + .70 * math.sin(min(1, t * 1.9) * 1.57) * (1 if t < .55 else math.cos((t - .55) / .45 * 1.42) * .9 + .1); M = []; K, J = 11, 9
    P = [[V3(math.cos((i + .5 * (j % 2)) / K * TAU) * R(j / J), .04 + j / J * 2.55, math.sin((i + .5 * (j % 2)) / K * TAU) * R(j / J)) for i in range(K)] for j in range(J + 1)]
    for j in range(J):
        for i in range(K): M += [tube([P[j][i], P[j + 1][(i + d) % K]], .013, 3, cap=False) for d in ((0, 1) if j % 2 else (-1, 0))]
    T.add(many(M), 'hemp'); lashing(T, (0, 2.58, 0), UP, .10, 5, .024); T.rope([(0, y, 0) for y in np.linspace(2.5, 14, 8)], .042, stuff='hemp', k=1, n=6); T.spot((0, .3, 0), .5, GORE, .6, .72); return T


# ------------------------------------------------------------------------------------------------ light
@make
def v_oss_lamp():
    """A lantern of ribs on a crook. The flame stands at y 2.05, a hand's breadth in front of the post on both sides."""
    T = Thing('v_oss_lamp', 141, out=256, sat=.95, light=1.05, blood=.1, scale=1.2); g = T.g; T.beam((0, -.02, 0), (.02, 2.62, 0), .125, .115, 'lampwood', seg=.5, split=.6); [T.beam((c * .05, .50, s * .05), (c * .42, .02, s * .42), .085, .08, 'lampwood', seg=.5) for c, s in ((1, 0), (-1, 0), (0, 1), (0, -1))]; k = .32; shank(T, (.0, 2.50, .0), (k * 1.08, 2.58, k * 1.08), .026); lashing(T, (.01, 2.51, 0), UP, (.074, .07), 5, .015); T.add(tube([(0, 2.12, 0), (k * .5, 2.38, k * .5), (k * .75, 2.55, k * .75)], .018, 5), 'ossbone'); chain(T, [(k, 2.57, k), (k, 2.36, k)], .10, .055, .009, n=6)
    dead(T, (k, 2.31, k), .098, (4, 45, 0), tris=320); T.add(lathe([(.13, 2.20), (.14, 2.215), (.13, 2.23)], 10), 'rust', (k, 0, k))
    for i in range(9): a = i / 9 * TAU; c, s = math.cos(a), math.sin(a); T.add(tube([(k + c * .12, 2.215, k + s * .12), (k + c * .185, 2.09, k + s * .185), (k + c * .18, 1.95, k + s * .18), (k + c * .075, 1.83, k + s * .075)], [.013, .012, .011, .008], 4, flat=.6), 'ossbone')
    T.add(lathe([(.001, 1.80), (.06, 1.80), (.10, 1.845), (.09, 1.86), (.001, 1.855)], 10), 'rust', (k, 0, k)); dip(T, (k, 1.86, k), .045, .13); [T.add(lump((.024, .018, .024), g, (k, 1.76 - .042 * i, k), .2, 1), 'ossbone') for i in range(5)]; tag(T, (.0, 1.42, .065), .13, yaw=0); rag(T, (-.075, 2.30, -.075), .30, .85, (1, 0, -1), seed=5, stuff='lampcloth'); T.spot((0, 1.0, .06), .14, DRY, .6, .72); return T
@make
def v_oss_candles():
    """A bone box, and on it whatever will hold a candle."""
    T = Thing('v_oss_candles', 142, out=256, sat=.95, light=1.05, blood=.08, scale=1.0); g = T.g; T.beam((-.36, .055, 0), (.36, .055, 0), .11, .36, 'gallow', twist=0); casket(T, (0, .11, 0), 0, .80, .44, .40); y = .565
    dead(T, (-.10, y + .100, .02), .125, (2, 14, -4), tris=640); dip(T, (-.10, y + .20, .0), .034, .16); dip(T, (.18, y, .08), .036, .24); dip(T, (.29, y, -.06), .030, .13); dip(T, (-.31, y, .07), .032, .20); dip(T, (.09, y, -.12), .028, .30); dip(T, (-.26, y, -.11), .030, .11); dead(T, (.53, .112, .16), .115, (0, 50, 6), tris=640); dip(T, (.53, .205, .15), .030, .10); shank(T, (-.55, .03, .30), (-.18, .035, .36), .022); [T.add(lump((.10, .02, .06), g, (x, y - .01, .20), .2, 1), 'cerewax') for x in (-.25, .15)]; return T
def casket(T, at, yaw, w=.70, h=.40, d=.40, lid=True, stuff='deal'):
    """A box for bones only: they need less room. Two boards high, a lid that overhangs, iron round the corners, and for a lock a face as thick as a finger."""
    R = turn((0, yaw, 0)); at = np.asarray(at, float); q = lambda m: (np.asarray(m[0]) @ R.T + at, m[1], m[2]); O = lambda k, e=0.: [(-w / 2 * k - e, -d / 2 * k - e), (w / 2 * k + e, -d / 2 * k - e), (w / 2 * k + e, d / 2 * k + e), (-w / 2 * k - e, d / 2 * k + e)]
    T.add(q(prism(O(1), 0, h * .355, .010, .010)), stuff); T.add(q(prism(O(.985), h * .345, h * .38)), 'pit'); T.add(q(prism(O(1), h * .37, h * .74)), stuff)
    if lid: T.add(q(prism(O(1, .035), h * .735, h * .81, .012, .010)), stuff); T.add(q(prism(O(1, .012), h * .80, h * 1.03, .070, .085)), stuff); [T.add(q(prism([(x - .022, -d / 2 - .040), (x + .022, -d / 2 - .040), (x + .022, d / 2 + .040), (x - .022, d / 2 + .040)], h * .725, h * .825, .006, .006)), 'rust') for x in (-w * .30, w * .30)]
    for sx in (-1, 1):
        for sz in (-1, 1): x0, x1, z0, z1 = sx * (w / 2 - .055), sx * (w / 2 + .010), sz * (d / 2 - .055), sz * (d / 2 + .010); [T.add(q(prism([(min(x0, x1), min(z0, z1)), (max(x0, x1), min(z0, z1)), (max(x0, x1), max(z0, z1)), (min(x0, x1), max(z0, z1))], a, b, .006, .006)), 'rust') for a, b in ((-.004, h * .13), (h * .62, h * .745))]
    k = h * .27; c = V3(0, h * .44, d / 2 - .004); up = lambda m, dz=0.: (lambda V: (V, fix(V, m[1]), m[2]))(np.column_stack([m[0][:, 0], -m[0][:, 2], m[0][:, 1] + dz]) + c)
    T.add(q(up(prism([(-k * .7, -k * .6), (k * .7, -k * .6), (k * .62, .1 * k), (k * .34, k * .9), (-k * .34, k * .9), (-k * .62, .1 * k)], 0, .024, .010, .008))), 'shaftiron'); [T.add(q(up(prism([(s * k * .30 - .2 * k, -k * .24), (s * k * .30 + .2 * k, -k * .24), (s * k * .30 + .13 * k, k * .16), (s * k * .30 - .13 * k, k * .16)], .018, .0255))), 'pit') for s in (-1, 1)]; T.add(q(up(prism([(-.10 * k, k * .38), (.10 * k, k * .38), (.06 * k, k * .66), (-.06 * k, k * .66)], .018, .0255))), 'pit'); T.add(q(up(prism([(-.026, -h * .40), (.026, -h * .40), (.026, -k * .5), (-.026, -k * .5)], .030, .046, .005, .005))), 'rust')          # the hasp comes down over it from the lid


# ------------------------------------------------------------------------------------------------ what stands about. y = 0 is the floor
@make
def v_oss_coil():
    """A coil of rope as high as a knee."""
    T = Thing('v_oss_coil', 151, out=256, sat=.95, light=1.05, blood=.06, scale=1.); g = T.g; r = .041; H = 5; n = 16
    a = np.arange(H * n + 1) / n * TAU; R_ = .395 + .009 * np.sin(a * .73 + 1) + .007 * np.sin(a * 2.1); P = np.column_stack([np.cos(a) * R_, r + a / TAU * r * 1.90 + .006 * np.sin(a * 2.3), np.sin(a) * R_]); T.add(tube(P, r, 7, cap=False), 'hemp')          # one rope, turn upon turn
    a = np.arange(3 * 13 + 1) / 13 * TAU + 1; T.add(tube(np.column_stack([np.cos(a) * .315, r + .10 + (a - 1) / TAU * r * 1.92, np.sin(a) * .315]), r, 5, cap=False), 'hemp')
    e = spline([P[-1] - [0, 0, .0], (.36, .425, .13), (.20, .452, .33), (-.10, .440, .43), (-.36, .30, .46), (-.55, .10, .50), (-.76, r, .44), (-.92, r, .28), (-.96, r, .10)], 3); T.add(tube(e, r, 7), 'hemp'); fray(T, e[-1], e[-1] - e[-2], r, .15, ground=0.)
    [T.coil((math.cos(a) * .36, .215, math.sin(a) * .36), (-math.sin(a), 0, math.cos(a)), (.105, .225), 3, .012, stuff='oldcord', n=8) for a in (.8, 3.4)]; reach(T, (.02, .12, 0), (.1, 1, .1), 0, .46); T.spot((.05, .42, .04), .05, GORE, .8, .72); return T
@make
def v_oss_coffin():
    """One that has just come, or is just going."""
    T = Thing('v_oss_coffin', 152, sat=.95, light=1.0, blood=.15, scale=1.2); g = T.g; [T.beam((-.38, .06, z), (.38, .06, z), .11, .12, 'gallow', twist=0) for z in (-.6, .6)]; coffin(T, (0, .12, 0), (0, 0, 0), 2.0, .64, .44, 'deal', 'deal', bands=2, panel=True, sign='cross'); tag(T, (.0, .36, 1.03), .14, yaw=0); T.coil((.10, .690, .30), UP, (.13, .11), 4, .018, stuff='hemp'); dip(T, (-.08, .655, -.62), .030, .10); return T
@make
def v_oss_openbox():
    """The same, from inside."""
    T = Thing('v_oss_openbox', 153, sat=.95, light=1.0, blood=.35, S=1024, out=256, scale=1.2); g = T.g; [T.beam((-.38, .06, z), (.38, .06, z), .11, .12, 'gallow', twist=0) for z in (-.6, .6)]; coffin(T, (0, .12, 0), (0, 0, 0), 2.0, .68, .44, 'limewood', 'limewood', False, slide=1.15); wrapped(T, (0, .30, .86), (-.02, .33, -.86), .20, 'laidold', seed=5, ties=4, tris=420); dead(T, (-.02, .50, -.74), .115, (-70, 0, 12), tris=360); reach(T, (-.34, .57, -.16), (-.7, -.7, .25), 0, .48, sh=(-.17, .40, -.46)); reach(T, (.10, .52, -.02), (-.5, .5, .5), 90, .40, sh=(.16, .40, -.44)); [T.spot((-.37, .54, z), .022, GORE, .85, .62, (-.36, y, z)) for z, y in ((-.26, .22), (-.18, .34), (-.09, .15))]; T.spot((-.02, .45, -.4), .16, GORE, .75, .72); return T
@make
def v_oss_small():
    """Bones only."""
    T = Thing('v_oss_small', 154, out=256, sat=.95, light=1.02, blood=.08, scale=1.); casket(T, (0, 0, 0), 0, .74, .46, .44); lashing(T, (-.16, .24, 0), (1, 0, 0), (.27, .265), 2, .016); T.coil((.05, .485, .02), UP, (.10, .08), 3, .013, stuff='hemp'); tag(T, (.20, .30, .245), .11, yaw=0); return T
@make
def v_oss_urn():
    """Lead, because of the damp."""
    T = Thing('v_oss_urn', 155, out=256, sat=.95, light=1.15, blood=.06, scale=.9); g = T.g; T.add(lathe([(.001, 0), (.15, 0), (.155, .03), (.10, .07), (.13, .12), (.21, .26), (.235, .40), (.20, .52), (.13, .58), (.12, .62), (.17, .65), (.17, .67), (.12, .70), (.05, .76), (.045, .79), (.07, .82), (.04, .87), (.001, .88)], 14), 'lead'); [T.add(tube([(s * .14, .60, 0), (s * .27, .58, 0), (s * .29, .46, 0), (s * .23, .40, 0)], .016, 5), 'lead') for s in (-1, 1)]; [T.add(tube([(math.cos(a) * r, y, math.sin(a) * r) for a in np.linspace(0, TAU, 15)], .010, 4, cap=False), 'rust') for y, r in ((.47, .222), (.30, .222))]; tag(T, (.10, .52, .20), .11, yaw=.3); T.spot((.12, .3, .16), .12, (.30, .29, .26), .5, .7); return T
@make
def v_oss_bundle():
    """Somebody who is waiting for a box."""
    T = Thing('v_oss_bundle', 156, out=256, sat=.95, light=1.02, blood=.3, scale=1.1); wrapped(T, (-.02, .19, .92), (.04, .20, -.90), .245, 'laidcloth', seed=11, ties=6, tris=700, bend=.05); wrapped(T, (.40, .155, -.72), (.47, .165, .80), .205, 'laidold', seed=4, ties=5, tris=420); tag(T, (-.02, .42, .98), .14, yaw=0); [T.spot((x, .42, z), r, GORE, .75, .72, (x + e, .10, z + .05)) for x, z, r, e in ((.05, -.34, .055, .16), (.10, -.22, .03, .12), (.00, -.40, .035, .26))]; T.spot((.03, .42, -.76), .055, GORE, .8, .72, (.03, .38, -.70)); return T
@make
def v_oss_spool():
    """Thread, for those who sew."""
    T = Thing('v_oss_spool', 157, out=256, sat=.95, light=1.05, blood=.05, scale=1.); g = T.g
    for y in (.0, .66): T.add(lathe([(.001, y), (.355, y), (.37, y + .012), (.37, y + .048), (.355, y + .06), (.05, y + .06)], 16), 'plainoak'); [T.beam((math.cos(a) * -.32, y + .062, math.sin(a) * -.32), (math.cos(a) * .32, y + .062, math.sin(a) * .32), .075, .018, 'gallow', bow=0, twist=0, seg=9) for a in ((.4, 1.97) if y else ())]
    e = wound(T, .062, .660, lambda y: .275 + .012 * math.sin(y * 7), .0265, n=14); d = V3(-e[2], 0, e[0]) / np.linalg.norm(e[[0, 2]]); P = spline([e, e + d * .10 - UP * .03, e * [1.32, 0, 1.32] + d * .16 + UP * .34, e * [1.55, 0, 1.55] + d * .24 + UP * .026, e * [1.75, 0, 1.75] + d * .06 + UP * .026, e * [2.05, 0, 2.05] - d * .06 + UP * .026], 2); T.add(tube(P, .024, 5), 'hemp'); fray(T, P[-1], P[-1] - P[-2], .024, .09, 9, ground=0.)
    T.add(tube([(.10, .70, .12), (.16, .98, .20)], [.016, .004], 4), 'shaftiron'); T.add(lathe([(.001, .72), (.05, .72), (.05, .80), (.001, .80)], 8), 'gallow'); return T
@make
def v_oss_tags():
    """The numbers of those who have none any more."""
    T = Thing('v_oss_tags', 158, out=256, sat=.95, light=1.0, blood=.2, scale=1.); g = T.g
    for i in range(16): a = g.uniform(0, TAU); r = g.uniform(.05, .52); b = g.uniform(0, TAU); w, l = .055, g.uniform(.10, .15); R = turn((g.uniform(-14, 14), math.degrees(b), g.uniform(-10, 10))); V = np.array([(-w, 0, -l), (w, 0, -l), (w * .95, .004, l), (-w, .003, l)]) @ R.T + [math.cos(a) * r, .022 + .004 * i, math.sin(a) * r]; T.add(backed(V, np.array([(0, 3, 1), (1, 3, 2)])), 'paper'); i % 3 or T.add(tube([V[0] * .5 + V[1] * .5, V[0] * .5 + V[1] * .5 + [g.normal(0, .08), .01, g.normal(0, .08)]], .004, 3), 'twine')
    shank(T, (-.30, .035, .22), (.10, .035, .40), .020); T.coil((.24, .03, -.16), UP, (.12, .10), 3, .013, stuff='hemp'); dead(T, (-.22, .09, -.18), .105, (-10, 40, 24), tris=300); return T
@make
def v_oss_hooks():
    """The rack of hooks: for under the arms, for the jaw, for the lid, and one for which there is no word."""
    T = Thing('v_oss_hooks', 159, out=256, sat=.95, light=1.12, blood=.3, scale=1.2); g = T.g; [T.beam((s * .82, 0, 0), (s * .74, 1.95, -.02), .12, .11, 'gallow', split=.5) for s in (-1, 1)]; [T.beam((s * .82, .10, -.42), (s * .82, .10, .42), .12, .11, 'gallow') for s in (-1, 1)]; T.beam((-1.0, 1.82, 0), (1.0, 1.82, 0), .13, .12, 'gallow'); T.beam((-.85, .62, 0), (.85, .62, 0), .09, .08, 'plainoak')
    for i, x in enumerate((-.58, -.30, .0, .30, .58)):
        l = (.55, .85, .40, .95, .62)[i]; y = 1.76; chain(T, [(x, y, .02), (x, y - l * .5, .03)], .085, .048, .008, n=6) if i % 2 else T.add(tube([(x, y, .02), (x, y - l * .5, .03)], .013, 4), 'hemp'); r = (.09, .13, .15, .10, .16)[i]; b = V3(x, y - l * .5, .03); P = spline([b, b - UP * l * .30, b - UP * (l * .42 + r * .7) + V3(.02, 0, .02), b - UP * (l * .42 + r * 1.3) + V3(.02, 0, r), b - UP * (l * .42 + r * .9) + V3(.02, 0, r * 1.9), b - UP * (l * .42 + r * .15) + V3(.02, 0, r * 2.0)], 4); T.add(tube(P, list(np.interp(np.linspace(0, 1, len(P)), [0, .7, 1], [.018, .020, .002])), 5), 'shaftiron'); T.spot(P[-4], .10, GORE, .8, .62)
    T.add(tube([(-.36, 1.02, .22), (-.30, .90, .26), (-.33, .78, .24)], [.05, .045, .015], 6), 'flesh') if False else None; [shank(T, (x, .68, .05), (x + .02, 1.18, -.03), .016) for x in (-.68, .70)]; T.add(tube([(.36, .02, .30), (.40, .30, .06), (.44, 1.60, -.10)], .022, 5), 'gallow'); dead(T, (0, 1.97, 0), .115, (4, 0, 0), tris=360); return T
@make
def v_oss_stack():
    """Four, to be let down before dark."""
    T = Thing('v_oss_stack', 160, sat=.95, light=1.0, blood=.15, S=1024, out=512, scale=1.3); g = T.g; [T.beam((-.80, .07, z), (.80, .07, z), .13, .14, 'gallow', twist=0) for z in (-.62, .62)]; coffin(T, (-.37, .14, .02), (0, 2, 0), 2.0, .64, .42, 'deal', 'deal', bands=2); coffin(T, (.38, .14, -.03), (0, 179, 0), 1.96, .62, .42, 'pitchwood', 'pitchwood', bands=1); coffin(T, (.02, .66, .04), (0, 6, 1), 2.04, .64, .42, 'limewood', 'limewood', bands=1, panel=True, sign='plate'); coffin(T, (.05, 1.18, -.12), (3, -14, -2), 1.84, .58, .40, 'plainoak', 'plainoak', bands=2, panel=True, sign='cross'); T.rope([(-.80, .10, .30), (-.76, .55, .32), (-.34, 1.14, .36), (.02, 1.66, .30), (.42, 1.10, .34), (.78, .52, .32), (.82, .10, .30)], .022, stuff='hemp', k=1, n=5); dip(T, (.02, 1.695, -.50), .032, .16); dead(T, (.12, 1.785, -.20), .11, (0, 20, 0), tris=420); tag(T, (.05, 1.35, .82), .15, yaw=0); return T
@make
def v_oss_drum():
    """The great spool: four hundred fathoms, and a seat for whoever minds it."""
    T = Thing('v_oss_drum', 161, sat=.95, light=1.05, blood=.12, S=1024, out=512, scale=1.5); g = T.g; Y = .98; n0 = len(T.P); R = .92
    for z in (-.62, .62): T.add(lathe([(.001, z - .05), (R, z - .05), (R + .01, z), (R, z + .05), (.001, z + .05)], 18), 'plainoak'); [T.beam((math.cos(a) * -.86, z + math.copysign(.07, z), math.sin(a) * -.86), (math.cos(a) * .86, z + math.copysign(.07, z), math.sin(a) * .86), .14, .05, 'gallow', seg=9, bow=0, up=(0, 1, 0)) for a in (.3, 1.87)]
    wound(T, -.57, .57, lambda z: .645 - .05 * abs(z), .041, n=18); T.add(lathe([(.001, -.95), (.10, -.95), (.10, .95), (.001, .95)], 8), 'shaftiron'); put_in(T, n0, turn((90, 0, 0)), (0, Y, 0))
    for z in (-.84, .84): [T.beam((s * .85, 0, z), (s * .06, Y + .05, z), .15, .13, 'gallow', seg=.6) for s in (-1, 1)]; T.beam((-.95, .06, z), (.95, .06, z), .14, .12, 'gallow')
    P = spline([(.685, Y - .05, .2), (.72, .55, .22), (.86, .13, .27), (1.06, .041, .26), (1.32, .041, .10), (1.56, .041, .26)], 2); T.add(tube(P, .040, 6), 'hemp'); fray(T, P[-1], P[-1] - P[-2], .040, .15, ground=0.); T.add(tube([(0, Y, .95), (.0, Y + .0, 1.02), (.30, Y + .22, 1.03), (.30, Y + .22, 1.22)], .026, 5), 'shaftiron'); dead(T, (0, Y, -1.02), .10, (0, 180, 0), tris=300); dip(T, (-.05, Y + .92, .62), .035, .14); return T
@make
def v_oss_rack():
    """Rope by the fathom, on pegs, from new to used. The used is on the right and somebody is still in it."""
    T = Thing('v_oss_rack', 162, sat=.95, light=1.05, blood=.2, S=1024, out=1024, scale=1.5); g = T.g; W = 1.9
    for s in (-1, 0, 1): T.beam((s * W, -.02, -.16), (s * W, 4.0, -.20), .18, .17, 'gallow', seg=.8, split=.6); T.beam((s * W, 2.2, -.2), (s * W, .02, -.95), .13, .12, 'gallow', seg=.9)
    for y in (3.72, 2.45, 1.10): T.beam((-W - .25, y, -.12), (W + .25, y, -.12), .17, .13, 'gallow', seg=.8)
    for r_, y in ((0, 3.68), (1, 2.40)):
        for i, x in enumerate(np.linspace(-1.55, 1.55, 5) + r_ * .12):
            T.add(tube([(x, y, -.10), (x, y + .10, .30)], [.034, .028], 6), 'gallow')
            if (r_, i) == (1, 4): continue
            l = g.uniform(.78, 1.05); n = 4
            for k in range(n): w = .13 + .028 * k; ll = l * (1 - .06 * k); z = .02 + .068 * k; T.add(tube(spline([(x, y + .06, z), (x + w, y - .10, z), (x + w * 1.1, y - ll * .6, z + .02), (x + w * .5, y - ll, z + .02), (x - w * .5, y - ll, z + .02), (x - w * 1.1, y - ll * .6, z + .02), (x - w, y - .10, z), (x, y + .06, z)], 2)[::2], .036, 5, cap=False), 'hemp' if (i + r_) % 4 else 'oldcord')
            lashing(T, (x, y - .32, .13), UP, (.17, .17), 4, .018)
    wrapped(T, (1.72, .52, .10), (1.66, 2.30, .12), .20, 'laidold', seed=8, ties=5); T.rope([(1.66, 2.02, .14), (1.68, 2.42, .10), (1.67, 2.50, .16)], .030, stuff='hemp', k=1, n=5); dead(T, (1.66, 2.16, .28), .12, (30, 0, 34), tris=420); reach(T, (1.93, 1.58, .16), (.1, -1, .15), 0, .56, sh=(1.84, 1.88, .12))
    for i, x in enumerate((-1.45, -.75, -.05, .70)): n0 = len(T.P); T.add(lathe([(.20, .02), (.21, .25), (.30, .26)], 12), 'oldcord'); wound(T, 0, .27, .30, .034, n=13); put_in(T, n0, np.eye(3), (x, .0, .30 + .1 * (i % 2)))
    [tag(T, (x, 2.36 + 1.28 * r_, .03), .16, yaw=0) for r_ in (0, 1) for x in (-1.1, -.35, .5)]; dip(T, (-1.2, 3.81, -.10), .040, .16); dead(T, (.05, 3.92, -.10), .125, (6, 0, 0), tris=360); T.spot((1.7, 1.6, .2), .24, GORE, .8, .62, (1.7, .7, .2)); return T
@make
def v_oss_desk():
    """The sexton's desk: a coffin set on two others, a book as large as a door, the tally on the board behind it, one stroke for each."""
    T = Thing('v_oss_desk', 163, sat=.95, light=1.02, blood=.15, S=1024, out=1024, scale=1.4); g = T.g; [coffin(T, (s * .62, 0, 0), (0, 90 if False else 0, 0), 1.0, .46, .72, st, st, handles=False) for s, st in ((-1, 'deal'), (1, 'pitchwood'))]; n0 = len(T.P); coffin(T, (0, 0, 0), (0, 0, 0), 2.2, .72, .20, 'limewood', 'limewood', handles=False); put_in(T, n0, turn((0, 90, 0)), (0, .80, .02))
    # the board, three metres and a half high, with the strokes in fives
    [T.beam((s * 1.12, 0, -.62), (s * 1.08, 3.55, -.70), .16, .15, 'gallow', seg=.7, split=.6) for s in (-1, 1)]; [T.add(board((-1.10, y, -.60), (1.10, y + g.normal(0, .01), -.62), .30, .045, g, (0, 0, 1), ragged=.05), ('pitchwood', 'plainoak', 'pitchwood', 'gallow')[i % 4]) for i, y in enumerate(np.arange(1.45, 3.4, .315))]; T.add(prism([(-1.35, -.26), (1.35, -.26), (1.35, .22), (-1.35, .22)], 3.52, 3.62, .03, .03), 'plainoak', (0, 0, -.62))
    for r_ in range(6):
        for c in range(5):
            if r_ == 5 and c > 2: continue
            x, y = -.86 + c * .40, 3.18 - r_ * .30; [T.add(tube([(x + k * .062, y + .085 + g.normal(0, .01), -.565), (x + k * .062 + g.normal(0, .008), y - .085, -.565)], .0085, 3), 'ossbone') for k in range(4)]; T.add(tube([(x - .05, y - .06, -.56), (x + .24, y + .06, -.56)], .0085, 3), 'ossbone' if (r_, c) != (5, 2) else 'ossgore')
    # the book, open, a hand still holding the place
    for s in (-1, 1): V = [(s * u * .44, 1.12 + .055 * math.sin(min(1, u * 1.3) * 3.1) * (1 - u * .3) + .012, v) for v in (-.30, .34) for u in np.linspace(0, 1, 7)]; F = grid(None, 6, 1); T.add((np.array(V), fix_up(np.array(V), F), None), 'paper'); T.add(prism([(0, -.33), (s * .47, -.33), (s * .47, .37), (0, .37)] if s > 0 else [(-.47, -.33), (0, -.33), (0, .37), (-.47, .37)], 1.085, 1.115), 'hide'); [T.add(tube([(s * .08, 1.185 - .01 * k % .02, -.22 + .085 * k), (s * (.40 - .06 * (k % 3)), 1.158, -.22 + .085 * k)], .005, 3), 'black') for k in range(6)]
    reach(T, (.42, 1.20, .20), (-1, -.12, -.25), 0, .40); T.add(tube([(.42, 1.20, .20), (.46, 1.21, .21)], .045, 6), 'ossgore'); dead(T, (-.78, 1.20, .04), .13, (0, 20, 0), tris=420); dip(T, (-.78, 1.31, .02), .036, .15); dip(T, (.72, 1.09, -.10), .040, .26); dip(T, (.84, 1.09, .06), .034, .14); T.add(lathe([(.001, 0), (.05, 0), (.06, .04), (.03, .09), (.025, .08), (.001, .03)], 8), 'shaftiron', (.62, 1.09, .16)); T.add(tube([(.62, 1.13, .16), (.56, 1.42, .10)], [.006, .010], 4), 'feather' if False else 'ossbone'); [T.add(tube(spline([(x, 3.50, -.45), (x + .01, 3.2, -.44), (x, 3.0 - .1 * i, -.44)], 2), .009, 3), 'hemp') for i, x in enumerate((-.95, .93))]
    chain(T, [(-1.2, 3.60, -.55), (-1.2, 2.5, -.5)], .12, .066, .010, n=6); T.coil((-1.2, 2.40, -.5), (0, 0, 1), .13, 2, .015, stuff='shaftiron'); [T.add(tube([(-1.2 + .10 * math.sin(a), 2.28, -.5 + .03 * k), (-1.2 + .16 * math.sin(a), 2.02, -.5 + .03 * k)], .012, 4), 'rust') for k, a in enumerate((-.5, 0, .6))]; T.spot((.3, 1.17, .15), .14, GORE, .85, .62, (.5, .9, .35)); return T
def fix_up(V, F): n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])[:, 1].sum(); return F if n > 0 else F[:, ::-1]
@make
def v_oss_tub():
    """Where the skins are scraped. The scraper leans on it."""
    T = Thing('v_oss_tub', 164, out=256, sat=.95, light=1.02, blood=.10, scale=1.1); g = T.g; n = 16; H = .66; r0, r1 = .545, .660; w = .034; o = .002          # staves that touch: each is a slice of the ring, its two edges against its neighbours'
    for i in range(n):
        a0, a1 = (i + o) / n * TAU, (i + 1 - o) / n * TAU; h = H + g.normal(0, .009); P = lambda a, r, y: V3(math.cos(a) * r, y, math.sin(a) * r); e = g.uniform(-.004, .004); V = np.array([P(a, r + e - (0 if q else w), y) for y, r in ((0, r0), (h - .012, r1)) for q in (1, 0) for a in (a0, a1)] + [P(a, r1 + e - (.010 if q else w - .008), h) for q in (1, 0) for a in (a0, a1)])
        F = [(0, 4, 1), (1, 4, 5), (2, 3, 6), (3, 7, 6), (4, 8, 5), (5, 8, 9), (6, 7, 10), (7, 11, 10), (8, 10, 9), (9, 10, 11), (0, 2, 6), (0, 6, 4), (1, 7, 3), (1, 5, 7), (4, 6, 10), (4, 10, 8), (5, 11, 7), (5, 9, 11)]; U = np.column_stack([V[:, 1] + i * .37, np.where(np.arange(12) % 2, .115, -.115) + i * .23]); T.add((V, np.array(F), U), ('plainoak', 'gallow', 'plainoak', 'dusk')[(i * 3) % 4])
    for y in (.13, .49): r = r0 + (r1 - r0) * y / (H - .012) + .003; b = .022; T.add(lathe([(r - .010 - .004, y - b), (r + .010 - .004, y - b), (r + .010 + .004, y + b), (r - .010 + .004, y + b)], n), 'rust', rot=(0, 90, 0)); T.add(lump((.014, .014, .010), g, (0, y, r * math.cos(math.pi / n) + .012), 0, 1), 'shaftiron')          # two hoops, closed, outside; their corners are on the joints
    rf = r1 - w - .002; T.add(lathe([(rf, .600), (rf * .97, .618), (rf * .72, .624), (rf * .36, .616), (.001, .620)], n), 'ossgore'); T.add(lathe([(rf + .001, .648), (rf - .006, .600)], n), 'ossgore')
    [T.add(lump(s, g, (math.cos(a) * r, .612, math.sin(a) * r), .3, 1), st) for a, r, s, st in ((.4, .30, (.14, .045, .10), 'pelt3'), (2.2, .34, (.11, .040, .13), 'ossgore'), (3.9, .24, (.12, .05, .09), 'pelt2'), (5.2, .40, (.09, .035, .12), 'ossgore'))]; reach(T, (.18, .56, -.10), (.5, .8, .1), 0, .50)
    T.add(tube([(-.66, .02, .46), (-.555, .68, .37), (-.44, 1.34, .24)], .024, 5), 'gallow'); T.beam((-.60, 1.30, .28), (-.30, 1.40, .20), .16, .012, 'shaftiron', bow=0, twist=0); rag(T, (.455, .672, .455), .42, .52, (-.7, 0, .7), stuff='pelt2', seed=3, nu=5, nv=5)
    for a, l, r in ((.35, .30, .020), (.52, .46, .026), (.63, .22, .016), (2.0, .38, .020), (2.13, .18, .015), (4.3, .52, .024), (4.42, .30, .016)): c, s = math.cos(a), math.sin(a); k = r1 + (r0 - r1) * l / H; T.spot((c * r1, H, s * r1), r, GORE, .92, .62, (c * k, H - l, s * k))          # over the rim, and down in runs
    return T
@make
def v_oss_lids_heap():
    """Lids that did not fit, leaning on one another. Every one has been tried on."""
    T = Thing('v_oss_lids_heap', 165, out=256, sat=.95, light=1.0, blood=.12, scale=1.2); g = T.g; T.beam((-.9, 0, -.42), (-.85, 1.6, -.44), .12, .11, 'gallow'); T.beam((.9, 0, -.42), (.85, 1.6, -.44), .12, .11, 'gallow'); T.beam((-1.05, 1.30, -.42), (1.05, 1.30, -.42), .11, .10, 'gallow')
    for i, (x, t, l, st) in enumerate(((-.52, 3, 1.98, 'deal'), (.46, -5, 2.10, 'pitchwood'), (.02, 1, 1.86, 'limewood'), (-.34, 8, 1.92, 'plainoak'), (.50, -10, 1.74, 'grey'))): n0 = len(T.P); O = np.array(HEX) * [.56, l / 2]; T.add(prism(O, 0, .055, .03, .014), st); T.add(prism(O * (1 - .062 / np.linalg.norm(O, axis=1, keepdims=True)), .052, .088, .018, .012), st); (i % 2 == 0) and T.beam((-.10, .100, -.40), (.10, .100, -.40), .09, .02, 'rust', bow=0, twist=0); M = lambda V: np.column_stack([V[:, 0], -V[:, 2] + l / 2, V[:, 1]]); a = 12 + 1.2 * i; [p.__setitem__('V', M(p['V']) @ turn((-a, 0, t)).T + [x, .0, .04 + .115 * i]) for p in T.P[n0:]]
    T.add(tube(sag((-.9, 1.1, .3), (.9, 1.1, .3), .08), .018, 4), 'hemp') if False else None; tag(T, (-.30, 1.2, .37), .14, yaw=.1); return T
@make
def v_oss_sleeper():
    """A coffin let into the floor: what one sees of it is the edge and the dark, when the lid is off. Its lid is a thing by itself (only.js throws it)."""
    T = Thing('v_oss_sleeper', 166, out=256, sat=.95, light=1.0, blood=.3, scale=1.2); g = T.g; coffin(T, (0, -.405, 0), (0, 0, 0), 2.05, .74, .43, 'deal', None, False, handles=False, inside='pit'); O = np.array(HEX) * [.74 * .835 * 1.12, 1.07]; [T.add(tube([(O[i][0], .010, O[i][1]), (O[(i + 1) % 6][0], .010, O[(i + 1) % 6][1])], .026, 5), 'hemp') for i in range(6)]; return T
@make
def v_oss_sleeplid():
    """And that is the lid."""
    T = Thing('v_oss_sleeplid', 167, out=256, sat=.95, light=1.02, blood=.15, scale=1.1); O = np.array(HEX) * [.74 * .835 * 1.08, 1.05]; T.add(prism(O, .020, .068, .04, .018), 'deal'); T.add(prism(O * (1 - .062 / np.linalg.norm(O, axis=1, keepdims=True)), .066, .086, .016, .012), 'deal'); T.add(prism([(-.028, -.76), (.028, -.76), (.028, .30), (-.028, .30)], .083, .100), 'rust'); T.add(prism([(-.16, -.48), (.16, -.48), (.16, -.43), (-.16, -.43)], .083, .101), 'rust'); [T.add(lump((.018, .010, .018), T.g, (x, .088, z), 0, 1), 'rust') for x, z in ((-.17, -.88), (.17, -.88), (-.33, -.46), (.33, -.46), (-.15, .88), (.15, .88))]; [T.spot((x, .09, z), r, DRY, .7, .72, (x + .05, .09, z + l)) for x, z, r, l in ((.10, .34, .035, .26), (.17, .46, .05, .06), (.06, .50, .025, .20))]; return T
