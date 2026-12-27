"""The Scarecrow Wedding, once more and properly: three bodies with one life. The black one mows, the white one carries the flowers, the grey one reads.
What makes them one party: the same old linen, the same pale ears, and on each of them the favour, a knot of straw with an oxblood ribbon. (atelier.py, flesh.py and wear.py have the words.)"""
from atelier import *
from folk import *
from flesh import *
from wear import strawhand, shoe
import crowfield as CF
from mathutils.kdtree import KDTree
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
BLOOD, DRY, SOOT = (.17, .014, .011), (.13, .045, .028), (.022, .018, .017)


# ------------------------------------------------------------------------------------------------ words for this book only
def hit(ask, o, d):
    """Where one ends up who goes from o along d until something is there."""
    c, n, i, l = ask.tree.ray_cast(Vector(o), Vector(unit(d))); return (np.array(c), np.array(n)) if c is not None else ask(o)
def share(T, V, own=False, **w):
    """Weights by the names of the bones: numbers, or one for each point. own: the part also hangs on bones that only this body has (T.more)."""
    n = list(IN.TREE) + (list(T.more) if own else []); W = np.zeros((len(V), len(n)))
    for b, k in w.items(): W[:, n.index(b)] = k
    return W / W.sum(1, keepdims=True)
def beside(at, V):
    """How much a point is at the side of the legs, 0 to 1."""
    x, z = V[:, 0] - at['hips'][0], V[:, 2] - at['hips'][2]; return sst(.55, .92, np.abs(x) / (np.hypot(x, z) + 1e-6))
def upright(T, at, V):
    """What hangs from the trunk: chest, spine and hips take over from one another on the way down; below the hips it is left to the bones of the skirt, but for what the leg beside it takes along (cloth())."""
    y = V[:, 1]; h, s, c = at['hips'][1], at['spine'][1], at['chest'][1]; a = sst(s, c, y); b = sst(h - .02, s, y) * (1 - a); l = beside(at, V) * sst(h - .05, h - .28, y); k = at['shinL'][1]; n = sst(k + .12, k - .12, y); L = V[:, 0] > at['hips'][0]; return share(T, V, chest=a, spine=b, hips=(1 - a - b) * (1 - l), thighL=l * (1 - n) * L, thighR=l * (1 - n) * ~L, shinL=l * n * L, shinR=l * n * ~L)
def cloth(at, V, legs=.30): return 1 - legs * beside(at, V)
def striding(at, V, k, front=.72, back=.42):
    """How much of a skirt goes with the nearest leg instead of hanging from the belt: nothing at the seam, from the middle down most of it in front and at the sides, where a shin would come through otherwise; behind her it may swing."""
    x, z = V[:, 0] - at['hips'][0], V[:, 2] - at['hips'][2]; h, n = at['hips'][1], at['shinL'][1]; a = z / (np.hypot(x, z) + 1e-6); return sst(h - .02, (h + n) / 2 - .06, V[:, 1]) * (back + (front - back) * sst(-.75, .10, a))
def legged(T, at, V, k):
    """The weights that go with it: chest, spine and hips as in upright(), below them thigh and shin of the side a point is on, one side running over into the other in front and behind."""
    y = V[:, 1]; h, s, c = at['hips'][1], at['spine'][1], at['chest'][1]; a = sst(s, c, y); b = sst(h - .02, s, y) * (1 - a); g = sst(h + .02, h - .16, y); n = sst(at['shinL'][1] + .10, at['shinL'][1] - .14, y); l = sst(-.11 * k, .11 * k, V[:, 0] - at['hips'][0]); return share(T, V, chest=a, spine=b, hips=(1 - a - b) * (1 - g), thighL=g * (1 - n) * l, thighR=g * (1 - n) * (1 - l), shinL=g * n * l, shinR=g * n * (1 - l))
def sheet(T, V, F, tris, out, inn, thick=.007, W=None, bone='*', fine=None, hang=False):
    """Cloth: the outside, a lining, and an edge between the two, so that nothing pale looks out where it was cut."""
    n = normals(V, F) if fine is None else fine; a, b = thin(V, F, tris); N = normals(a, b); w = None if W is None else W(a); T.add((a, b, None), out, bone=bone, fine=(V, n), W=w); i = a - N * thick; e = np.concatenate([b[:, [0, 1]], b[:, [1, 2]], b[:, [2, 0]]]); k = e.min(1) * len(a) + e.max(1); _, inv, cnt = np.unique(k, return_inverse=True, return_counts=True); e = e[cnt[inv.ravel()] == 1]; m = len(a); u, v = e[:, 0], e[:, 1]
    T.add((np.vstack([i, a, i]), np.vstack([b[:, ::-1], np.column_stack([u + m, u + 2 * m, v + m]), np.column_stack([u + 2 * m, v + 2 * m, v + m])]), None), inn, bone=bone, W=None if w is None else np.vstack([w] * 3)); T.P[-1]['hang'], T.P[-2]['hang'] = (np.tile(hang(a), 3), hang(a)) if callable(hang) else (hang, hang); return a, b
def folds_of(g, n, deep, wide=(.09, .19), late=.45):
    """Folds round a skirt: where each one is, how wide, how deep, and how far down it begins."""
    a = (np.arange(n) + g.uniform(-.32, .32, n)) / n * TAU; return [(x, g.uniform(*wide), deep * g.uniform(.45, 1.25), g.uniform(0, late), g.normal(0, .10)) for x in a]
def bell(c, R0, y0, long, span, flare, folds, seed=1, torn=.2, points=30, nu=150, nv=34, tilt=(0, 0), closed=False, late=1.):
    """Cloth that falls from a seam: R0(a) how far out the seam is at an angle (0: ahead), long(a) how far down it goes, span(t) from which angle to which, flare(a, t) how much further out it is t of the way down. Its hem hangs in points."""
    g = np.random.default_rng(seed); kn = np.r_[0, np.sort(g.uniform(0, 1, points)), 1]; kv = np.where(np.arange(points + 2) % 2 == 0, g.uniform(0, .35, points + 2), g.uniform(.45, 1., points + 2) ** 1.4); kv[-1] = kv[0]; i = np.arange(nu + 1) / nu; end = 1 - torn * np.interp(i, kn, kv); V = []
    for j in range(nv + 1):
        t = j / nv; a0, a1 = span(t); a = a0 + (a1 - a0) * i; tt = t * end; r = R0(a) + flare(a, tt)
        for x, w, d, s, dr in folds: q = (a - x - dr * tt + math.pi) % TAU - math.pi; r = r + d * (np.exp(-(q / w) ** 2) - w * math.sqrt(math.pi) / TAU) * sst(s * .4, 1, tt) ** late
        V.append(np.column_stack([c[0] + np.sin(a) * r + tilt[0] * tt, np.full(nu + 1, y0) - long(a) * tt, c[2] + np.cos(a) * r + tilt[1] * tt]))
    V = np.concatenate(V); F = grid(None, nu, nv)
    if closed: w = np.arange(len(V)); w[nu::nu + 1] = w[::nu + 1]; F = w[F]; u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, F = V[u], mp[F]
    m = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); return V, (F if (m * (V[F].mean(1) - c) * [1, 0, 1]).sum() > 0 else F[:, ::-1])
def ring(v, f, c, y, off=.004, d=UP):
    """How far out a body is at height y, all the way round: what a seam or a belt is laid on."""
    T_ = on(v, f).tree; A = np.linspace(0, TAU, 73); r = []
    for a in A: e = np.array([math.sin(a), 0, math.cos(a)]); h = T_.ray_cast(Vector(np.array([c[0], y, c[2]]) + e * 1.2), Vector(-e))[0]; r.append(1.2 - (Vector(np.array([c[0], y, c[2]]) + e * 1.2) - h).length if h else .1)
    r = np.array(r); r[-1] = r[0]; return lambda a: np.interp(np.asarray(a) % TAU, A, r) + off
def creased(J, folds=.010, seed=1, fine=.003, seams=()):
    """What a good coat does: it is pushed together at the joints, drawn between shoulder and button, and one sees where it was sewn. seams: functions of (V, N) that are 0 along a seam."""
    def f(V, N):
        h = folds * (.45 * nz(V * [1, .5, 1], 9, seed) - .8 * np.abs(nz(V * [1, .6, 1], 6.5, seed + 3)) + .30)
        for p, d, r, m in J: t = (V - p) @ d; h += folds * m * .8 * np.exp(-(np.linalg.norm(V - p, axis=1) / (r * 1.5)) ** 2) * np.sin(t / r * 5.2 + 5 * nz(V, 5, seed + 5))
        for s in seams: q = s(V, N); h += -.0045 * np.exp(-(q / .0055) ** 2) + .0018 * np.exp(-((np.abs(q) - .013) / .006) ** 2)
        return h + fine * nz(V, 36, seed + 7, 2)
    return f
def cut(C, rough, stuff, T, tris, keep=None, soft=.022, only=None, W=None):
    """Out of the clay and on to the body. only(points): which of it will ever be seen; keep: where it stays dense."""
    V, F, N = C.skin(rough); full = V, F
    if only is not None: u, f = hem(V, F, only(V)); V, N, F = V[u], N[u], f
    v, f = fewer(V, F, tris, None if keep is None else keep(V)); T.add((v, f, None), stuff, bone='*', fine=(V, N), W=C.weights(v, soft) if W is None else W(v)); T.P[-1]['full'] = (V, F); return v, f
def taut(Y, Z):
    """Cloth that is drawn over something does not go into the hollows: between two places where it lies it runs straight. Y falling."""
    H = []
    for p in zip(-np.asarray(Y, float), np.asarray(Z, float)):
        while len(H) > 1 and (H[-1][0] - H[-2][0]) * (p[1] - H[-2][1]) >= (H[-1][1] - H[-2][1]) * (p[0] - H[-2][0]): H.pop()
        H.append(p)
    H = np.array(H); return np.interp(-np.asarray(Y, float), H[:, 0], H[:, 1])
def carve(V, F, S):
    """What of a sheet is left where S is over 0, cut along the line itself and not along the squares it is made of."""
    V = np.asarray(V, float); new, P, G = {}, list(V), []
    def mid(a, b):
        e = (min(a, b), max(a, b))
        if e not in new: t = np.clip(S[a] / (S[a] - S[b]), .04, .96); new[e] = len(P); P.append(V[a] + (V[b] - V[a]) * t)
        return new[e]
    for t in F:
        k = [S[i] > 0 for i in t]; n = sum(k)
        if n == 3: G.append(tuple(t))
        elif n:
            i = k.index(n == 1); a, b, c = t[i], t[(i + 1) % 3], t[(i + 2) % 3]; x, y = mid(a, b), mid(a, c); G += [(a, x, y)] if n == 1 else [(x, b, c), (x, c, y)]
    G = np.array(G); u = np.unique(G); m = np.full(len(P), -1); m[u] = np.arange(len(u)); return np.array(P)[u], m[G]
def smear(T, P, r0, r1, col=BLOOD, k=.92, rough=.30):
    """Blood along an edge: one smear that gets broader towards the end, and no beads."""
    for i, (a, b) in enumerate(zip(P[:-1], P[1:])): T.spot(a, r0 + (r1 - r0) * i / max(1, len(P) - 2), col, k, rough, b)
def lean(T, since, share_=.45, stuffs=('rope', 'iron')):
    """Cord is wound from more triangles than anybody will ever see: from part number since on it gets by with fewer."""
    for p in T.P[since:]:
        if p['stuff'] in stuffs and len(p['F']) > 60: p['V'], p['F'] = thin(p['V'], p['F'], int(len(p['F']) * share_)); p['U'] = None
def button(T, p, n, r=.016, stuff='bone', bone='chest', holes=False):
    n = unit(n); R = towards([0, 1, 0], n); m = lathe([(r, -r * .25), (r * .90, r * .28), (r * .60, r * .16), (.0002, r * .14)], 14) if r >= .02 else lathe([(r, -r * .3), (r * .82, r * .30), (.0002, r * .22)], 7); T.add((m[0] @ R.T + p, m[1], None), stuff, bone=bone)
    if holes: [T.spot(p + R @ np.array([x, .16 * r, z]) * [1, 1, 1], r * .17, (.015, .012, .010), 1, .9) for x, z in ((r * .22, r * .22), (-r * .22, r * .22), (r * .22, -r * .22), (-r * .22, -r * .22))]
def run(T, ask, p, l, w=.009, col=BLOOD, k=.95, step=.05, rough=.34, wander=.012):
    """Blood on its way down: it follows what it runs over, gets thinner, and ends in a drop."""
    p, _ = ask(p); n = max(2, int(l / step)); L = [p]
    for i in range(n): q, _ = ask(L[-1] + [T.g.normal(0, wander), -l / n, 0]); L.append(q)
    for i in range(n): T.spot(L[i], w * (1.15 - .45 * i / n), col, k, rough, L[i + 1])
    T.spot(L[-1], w * 1.35, col, k, rough); return L[-1]
def wound(T, ask, p, r=.05, runs=6, l=.4, drops=12, w=.010, wide=1.2):
    """A place that has bled: brown at the rim, wet in the middle, and it has gone where it had to."""
    p, n = ask(p); T.spot(p, r * 1.45, DRY, .80, .75); T.spot(p, r, BLOOD, .96, .32); T.spot(p, r * .55, (.075, .010, .010), .85, .28)
    for i in range(runs): x = T.g.uniform(-1, 1) * r * wide; run(T, ask, p + [x, -r * .5, 0], l * T.g.uniform(.35, 1.1), w * T.g.uniform(.6, 1.2))
    for i in range(drops): q, _ = ask(p + T.g.normal(0, r * 1.9, 3)); T.spot(q, T.g.uniform(.004, .010), BLOOD, .9, .4)
def furrows(T, ask, c, folds, y0, y1, col, k=.34, r=.020, off=1.2):
    """Between two folds it is dark, and gets darker on the way down: the light of a room does not reach in there."""
    A = sorted((x % TAU, dr) for x, w, d, s, dr in folds)
    for (a, da), (b, db) in zip(A, A[1:] + [(A[0][0] + TAU, A[0][1])]):
        L = []
        for t in (.18, .42, .68, .97): z = (a + b) / 2 + (da + db) / 2 * t; o = np.array([c[0], y0 + (y1 - y0) * t, c[2]]); d = np.array([math.sin(z), 0, math.cos(z)]); L.append(hit(ask, o + d * off, -d)[0])
        for i in range(3): T.spot(L[i], r * (.7 + .35 * i), col, k * (.6 + .2 * i), .95, L[i + 1])
def favour(T, p, n, k=1., bone='chest', tail=.16, down=(0, -1, 0), ears=(-.12, .22, .55)):
    """The wedding favour: ears tied across with a ribbon that has two ends."""
    p, n = np.array(p, float), unit(n); s = unit(np.cross(UP, n)); u = np.cross(n, s); [corn(T, p + n * .012 * k, u + s * x + n * .12, .21 * k, .0125 * k, bone, .06, .35, 'pale_ear') for x in ears]; T.straw(p + n * .010 * k, -u - s * .2, 9, .11 * k, .006 * k, bone=bone, open_=.18, droop=.1, r=.010 * k); dn = unit(down)
    for x in (-1, 1):                                                      # two loops, two ends
        L = [p + n * .018 * k, p + (n * .036 + s * x * .040 + u * .020) * k, p + (n * .030 + s * x * .072 + u * .006) * k, p + (n * .030 + s * x * .046 - u * .016) * k, p + n * .018 * k]; m = tube(spline(L, 2), .016 * k, 4, flat=.25); T.add(m, 'sateen', bone=bone); E = [p + n * .018 * k, p + n * .030 * k + dn * tail * .35 * k + s * x * .020 * k, p + n * .022 * k + dn * tail * .7 * k + s * x * .050 * k, p + n * .030 * k + dn * tail * k + s * x * .046 * k]; T.add(tube(spline(E, 2), np.linspace(.012, .018, 7) * k, 4, flat=.18), 'sateen', bone=bone)
    T.add(lump((.017 * k, .015 * k, .014 * k), T.g, p + n * .026 * k, .08, 1), 'sateen', bone=bone)
def mask(T, at, stuff, k, up, ahead, seed=1, tris=1900, extra=None, gather=11, seam=True, crinkle=1., R=None, neck=(.060, .056), **f):
    """A sack drawn so tight over a face that one knows it. What face() is told goes to face(). Gives back its finder p, the surface, and (points, triangles)."""
    C = Clay(.0046); C.on('head'); c = at['head'] + np.array([0, up, ahead]); p = face(C, c, k, R, **f); C.cap(p(0, -.045, -.012), at['neck'] + [0, -.03, -.005], neck[0] * k, neck[1] * k, .035, bone='neck'); extra and extra(C, p); X = np.array([p(1, 0, 0) - p(0, 0, 0), p(0, 1, 0) - p(0, 0, 0), p(0, 0, 1) - p(0, 0, 0)]) / k
    def rough(V, N): q = (V - p(0, 0, 0)) @ X.T / k; a = np.arctan2(q[:, 0], q[:, 2]); y = q[:, 1]; lo = sst(-.075, -.125, y); return k * (-.0055 * np.abs(np.cos(a * gather / 2 + 1.5 * nz(V, 6, seed))) * lo + crinkle * (.0030 * nz(V, 13, seed + 1) - .0042 * np.abs(nz(V * [1, .6, 1], 9, seed + 2)) * (1 - .4 * lo)) + (.0022 * np.exp(-((q[:, 0] - .004 * np.sin(y * 60)) / .0035) ** 2) * (y > .035) if seam else 0) + .0012 * nz(V, 62, seed + 3, 2))
    V, F, N = C.skin(rough); z = (V - p(0, 0, 0)) @ X[2] / k; v, fc = fewer(V, F, tris, np.clip(sst(.02, .07, z) * .9, 0, 1)); T.add((v, fc, None), stuff, bone='*', fine=(V, N), W=C.weights(v, .020)); T.P[-1]['full'] = (V, F); return p, on(v, fc), (v, fc)
def tuft(T, P, r, bone='head', stuff='braid', n=6, blades_=10, l=.09, w=.006):
    """A twist of straw that lies along points and frays at its end."""
    P = spline(P, 3); R = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(r)), r); T.add(tube(P, R, n, twist=9., shape=lambda a, i: 1 + .20 * math.cos(3 * a)), stuff, bone=bone); blades_ and T.straw(P[-2], P[-1] - P[-3], blades_, l, w, bone=bone, open_=.30, droop=.25, r=R[-1] * 1.2)


# ------------------------------------------------------------------------------------------------ the groom
def mower(T, h, d, up, bone, l=1.0, a=1.12, b=1.02):
    """A scythe: an ash pole somebody has held for thirty harvests, two grips, and a blade that is iron except where it is sharp."""
    g = T.g; d = unit(d); A, B = h - d * a, h + d * b; L = a + b; s = unit(up); s = unit(s - d * (s @ d)); n = np.cross(d, s); P = spline([A, A + d * L * .22 + n * .035, A + d * L * .5 - n * .012, A + d * L * .78 - n * .030, B], 4); R = np.linspace(.0235, .0205, len(P)) * (1 + g.normal(0, .06, len(P))); T.add(tube(P, R, 8), 'ash_pole', bone=bone)
    for t, x in ((.36, 1), (.60, -1)): c = A + d * L * t; T.add(tube([c - n * x * .02, c + n * x * .085, c + n * x * .125 + d * .03, c + n * x * .135 + d * .085], [.012, .013, .016, .017], 7), 'ash_pole', bone=bone); T.coil(c, d, .026, 3, .008, bone=bone, stuff='iron')
    T.coil(B - d * .07, d, .026, 4, .009, bone=bone, stuff='iron'); T.add(tube([B - d * .10 + s * .020, B + s * .030, B + d * .012 + s * .075], [.013, .017, .014], 6, flat=.6), 'iron', bone=bone); m = 16; V, E = [], []
    c = lambda t: B + d * .010 + s * (l * t + .02) - d * (.30 * t ** 1.8) * l; y = lambda t: unit(-d * .92 - s * .55 * t); w = lambda t: (.098 * (1 - t ** 3.2) * (.72 + .28 * sst(0, .12, t)) + .003)
    for t in np.linspace(0, 1, m + 1): q, o, z = c(t), y(t), w(t); V += [q + n * .010 * (1 - .7 * t), q - n * .010 * (1 - .7 * t), q + o * z * .74 - n * .0022, q + o * z * .74 + n * .0022]; E += [q + o * z * .73 + n * .0026, q + o * z * .73 - n * .0026, q + o * z]
    f = [t for i in range(m) for j in range(4) for t in ((i * 4 + j, i * 4 + (j + 1) % 4, i * 4 + j + 4), (i * 4 + (j + 1) % 4, i * 4 + (j + 1) % 4 + 4, i * 4 + j + 4))]; e = [t for i in range(m) for j in range(3) for t in ((i * 3 + j, i * 3 + (j + 1) % 3, i * 3 + j + 3), (i * 3 + (j + 1) % 3, i * 3 + (j + 1) % 3 + 3, i * 3 + j + 3))]
    for V, f, st in ((np.array(V), np.array(f), 'iron'), (np.array(E), np.array(e), 'honed')): z = np.einsum('ij,ij->i', V[f[:, 0]] - V.mean(0), np.cross(V[f[:, 1]] - V.mean(0), V[f[:, 2]] - V.mean(0))).sum(); T.add((V, f if z > 0 else f[:, ::-1], None), st, bone=bone)
    smear(T, [c(t) + y(t) * w(t) for t in np.linspace(.50, 1, 12)], .010, .030); smear(T, [c(t) + y(t) * w(t) * .4 for t in np.linspace(.80, 1, 5)], .020, .034)
    for t, x in ((.47, .5), (.61, .9), (.68, .6)): q, o, z = c(t), y(t), w(t); T.spot(q + o * z, .0075, BLOOD, .9, .3, q + o * z * (1 - x) + s * .02)
    return A, B


@make
def straw_groom():
    """He was the best mower in five parishes. The coat was lent for the day."""
    T = Thing('straw_groom', 78, body=1, sat=.85, look=(.066, .148, .258, .44, .60), cloud=.10, grit=.6, blood=0, land=('mud', .05), height=2.62, fingers=0); g = T.g; at = T.at = joints(2.34, 1.02, 1.08, 1.06, .40, .03); at.update(fingL=np.array([1.125, 1.547, .093]), tipL=np.array([1.212, 1.505, .104]), fingR=np.array([-1.322, 1.972, .245]), tipR=np.array([-1.503, 2.134, .33])); q = Frame(at); k = q.k; vec = np.array
    egg = lambda C, x, y, z, r, k_=.03, b=None, op=1: C.egg(q(x, y, z), vec(r) * k, q.R(y), k_ * k, op, b)
    # ---- trousers and shoes
    lg, lf = garb_legs(T, at, 'mourning', (.092, .070, .076), q, k, seed=4)
    for s in 'LR': spat(T, at, s, 1.22, s == 'R')
    # ---- shirt, waistcoat
    C = Clay(.0065); egg(C, 0, 1.36, 0, (.130, .19, .098), .03, 'chest'); egg(C, 0, 1.485, 0, (.080, .070, .062), .03, 'chest'); C.cap(q(0, 1.49, .0), q(0, 1.60, .010), .066 * k, .058 * k, .03, bone='neck'); sv, sf = cut(C, creased([], .008, 3, .002, [lambda V, N: (V[:, 0]) + (N[:, 2] < 0) * 9]), 'linen', T, 380, only=lambda V: (V[:, 2] > .02 * k) & (np.abs(V[:, 0]) < .12 * k) & (V[:, 1] > q(0, 1.30, 0)[1]))
    C = Clay(.0065); egg(C, 0, 1.34, .0, (.142, .20, .106), .03, 'chest'); egg(C, 0, 1.14, .004, (.122, .15, .096), .05, 'spine'); egg(C, 0, 1.02, .006, (.128, .085, .102), .04, 'hips'); C.path([q(0, 1.30, .16), q(0, 1.40, .16), q(0, 1.50, .15), q(0, 1.60, .13)], vec([.012, .040, .062, .075]) * k, .006 * k, -1, 'chest', flat=((0, 0, 1), 2.6)); [egg(C, x * .10, .93, .05, (.09, .06, .10), .02, 'hips', -1) for x in (-1, 1)]
    wv, wf = cut(C, creased([(q(0, 1.12, .10), UP, .09, .35)], .008, 8, .0022, [lambda V, N: V[:, 0] - .012 * k + (N[:, 2] < 0) * 9]), 'oxblood', T, 620, only=lambda V: (V[:, 2] > .02) & (np.abs(V[:, 0]) < k * np.interp(V[:, 1], [q(0, 1.10, 0)[1], q(0, 1.16, 0)[1], q(0, 1.38, 0)[1]], [.105, .056, .125]))); wa = on(wv, wf)
    for i in range(6): p, n = wa(q(0, 1.285 - .048 * i, .3)); button(T, p + n * .004, n, .0165, 'bone', 'chest' if i < 3 else 'spine', True)
    for i in range(3): p, n = on(sv, sf)(q(0, 1.50 - .058 * i, .3)); button(T, p + n * .002, n, .011, 'bone', 'chest')
    # ---- the coat: padded shoulders, a waist, sleeves that were cut for longer arms
    C = Clay(.0068); egg(C, 0, 1.365, -.006, (.160, .175, .122), .03, 'chest'); egg(C, 0, 1.15, -.002, (.132, .125, .104), .055, 'spine'); egg(C, 0, 1.075, -.004, (.146, .055, .116), .035, 'hips'); J = []
    for s, m in (('L', 1), ('R', -1)):
        A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; C.cap(q(m * .055, 1.530, -.022), A + vec([-m * .020, .010, -.004]), .046 * k, .056 * k, .045 * k, bone='chest'); C.egg(A + vec([m * .014, .012, 0]), vec([.074, .056, .066]) * k, None, .03 * k, bone='arm' + s); egg(C, m * .115, 1.27, -.040, (.040, .13, .070), .04, 'chest')
        C.cap(A - (E - A) * .03, E, .068 * k, .054 * k, .03, bone='arm' + s); d = unit(H - E); X = H - d * .055; C.cap(E, X, .053 * k, .050 * k, .02, bone='fore' + s); C.cap(X - d * .105, X - d * .004, .058 * k, .063 * k, .004, bone='fore' + s); C.cap(X - d * .05, X + d * .10, .050 * k, .054 * k, .004, -1, 'fore' + s); T.spot(X - d * .045, .056 * k, SOOT, 1, .98, X - d * .012); J += [(E, unit(H - A), .055 * k, .85), (A + (E - A) * .16, unit(E - A), .07 * k, .4), (X - d * .16, d, .05 * k, .5)]
        for i in range(3): e = basis(d); p = X - d * (.030 + .030 * i) - e[1] * .061 * k; button(T, p, -e[1], .012, 'bone', 'fore' + s)
    C.path([q(0, 1.115, .17), q(0, 1.20, .17), q(0, 1.32, .17), q(0, 1.44, .15), q(0, 1.62, .12)], vec([.006, .034, .064, .082, .092]) * k, .006 * k, -1, 'chest', flat=((0, 0, 1), 2.6)); C.egg(q(0, .985, .16), vec([.095, .10, .13]) * k, None, .012 * k, -1, 'hips'); C.cap(q(0, 1.525, .015), q(0, 1.70, .03), .078 * k, .10 * k, .008 * k, -1, 'neck')
    side = lambda V: np.abs(V[:, 0]) - k * np.interp(V[:, 1] / k * 1.0, [q(0, 1.06, 0)[1] / k, q(0, 1.18, 0)[1] / k, q(0, 1.44, 0)[1] / k], [.045, .052, .115]); back = lambda V, N: (N[:, 2] > -.1) * 9 + (V[:, 1] > q(0, 1.47, 0)[1]) * 9
    cv, cf = cut(C, creased(J + [(q(0, 1.10, .11), UP, .11, .5), (q(.10, 1.36, .10), unit([1, 1, 0]), .08, .35), (q(-.10, 1.36, .10), unit([-1, 1, 0]), .08, .35), (q(0, 1.15, -.10), UP, .12, .45)], .0080, 5, .0016, [lambda V, N: V[:, 0] + back(V, N), lambda V, N: side(V) + back(V, N)]), 'mourning', T, 2780, soft=.045); ca = on(cv, cf); front = ca.tree
    # ---- lapels of worn satin, a collar that stands
    for m in (-1, 1):
        L = [(1.555, .078, .052), (1.500, .082, .074), (1.450, .080, .088), (1.440, .079, .062), (1.38, .072, .066), (1.30, .056, .054), (1.22, .036, .036), (1.150, .014, .016)]; V = []
        for y, x0, w in L:
            for j in range(4): x = x0 - .006 + w * j / 3; o = q(m * x, y, .5); h = front.ray_cast(Vector(o), Vector((0, 0, -1)))[0]; z = h[2] if h and h[2] > q(0, y, .03)[2] else (V[-1][2] - .004 if j else q(0, y, .098)[2]); V.append([o[0], o[1], z + (.013 - .004 * j / 3) * k])
        V = np.array(V); F = grid(None, 3, len(L) - 1); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); sheet(T, V, F if c[:, 2].sum() > 0 else F[:, ::-1], 999, 'satin', 'pit', .010 * k, lambda V: share(T, V, chest=sst(q(0, 1.12, 0)[1], q(0, 1.26, 0)[1], V[:, 1]) + 1e-6, spine=1 - sst(q(0, 1.12, 0)[1], q(0, 1.26, 0)[1], V[:, 1])))
    A = np.linspace(.62, TAU - .62, 25)
    for st, Q in (('lining', ((.074, -.016), (.0765, .026), (.083, .045))), ('mourning', ((.083, .045), (.094, .047), (.109, .028), (.124, .000)))): V = np.array([q(math.sin(a) * r, 1.522 + y + .020 * (.5 - .5 * math.cos(a)), .000 + math.cos(a) * r * .94) for r, y in Q for a in A]); T.add(backed(V, grid(None, 24, len(Q) - 1)), st, bone='*', W=share(T, np.vstack([V, V]), chest=.8, neck=.2))
    # ---- collar and bow
    V = np.array([q(math.sin(a) * r, 1.545 + y + .010 * math.cos(a), .012 + math.cos(a) * r * .95) for r, y in ((.0635, -.03), (.0655, .050), (.0685, .060), (.0725, .046), (.0710, -.026)) for a in np.linspace(.0, TAU, 25)]); T.add(backed(V, grid(None, 24, 4)), 'linen', bone='*', W=share(T, np.vstack([V, V]), neck=1.)); p = q(0, 1.535, .088)
    for m in (-1, 1): T.add(tube(spline([p, p + vec([m * .035, .012, .008]) * k, p + vec([m * .075, .014 - .010 * (m < 0), -.004]) * k, p + vec([m * .092, .006 - .014 * (m < 0), -.016]) * k], 3), vec([.009, .014, .021, .026, .029, .030, .029, .028, .026, .022]) * k, 8, flat=.26, shape=lambda a, i: 1 + .12 * math.cos(2 * a + 1.5)), 'satin', bone='neck')
    T.add(lump(vec([.015, .017, .013]) * k, g, p + [0, 0, .012], .08, 2), 'satin', bone='neck')
    # ---- the tails: cut away in front, slit to the waist behind, lined with what the parish could afford
    y0 = q(0, 1.090, 0)[1]; c0 = q(0, 1.090, 0) * [1, 0, 1] + [0, y0, 0]; R0 = ring(cv, cf, c0, q(0, 1.083, 0)[1], -.012); tw = lambda V: upright(T, at, V)
    for m in (0, 1):
        sp = (lambda t: (.50 + .80 * sst(0, .9, t) ** 1.1, math.pi - .010 - .10 * t)) if m == 0 else (lambda t: (math.pi + .010 + .16 * t, TAU - .52 - .70 * sst(0, .9, t) ** 1.1)); V, F = bell(c0, R0, y0, lambda a: (.62 + .23 * (.5 - .5 * np.cos(a)) ** 2) * k, sp, lambda a, t: (.022 * sst(0, .25, t) + (.030 + .055 * np.sin(a) ** 2 + .050 * (.5 - .5 * np.cos(a))) * t ** .9) * k, folds_of(g, 11, .042, (.13, .24), .3), 31 + m, .20, 15, 80, 34, tilt=(0, -.06)); a, b = sheet(T, V, F, 600, 'mourning', 'oxblood', .009, tw, hang=lambda V: cloth(at, V, .20)); t_ = on(a, b)
        for x in g.uniform(.12, .88, 9): u = V[len(V) - 81 + int(x * 80)]; T.spot(u + [0, .02, 0], g.uniform(.05, .085), (.105, .020, .016), .72, .55, u + [0, g.uniform(.05, .16), 0])          # wet to the calf with what he has waded through
    for m in (-1, 1): p, n = ca(q(m * .040, 1.105, -.4)); button(T, p + n * .006, n, .020, 'bone', 'hips')
    # ---- what he is stuffed with
    for s, m in (('L', 1), ('R', -1)): A, E = at['arm' + s], at['fore' + s]; p, n = ca(A + (E - A) * .10 + [0, .2, .02]); T.straw(p - n * .02, n + [m * .4, 0, .3], 15, .13, .0066, bone='arm' + s, open_=.42, droop=.7, r=.030, curl=.10); T.spot(p, .040, (.05, .035, .022), .85, .95, p + [m * .05, -.02, .05]); d = unit(at['hand' + s] - E); T.straw(at['hand' + s] - d * .07, d, 20, .16, .0066, bone='hand' + s, open_=.38, droop=.35, r=.034, curl=.10)
    T.straw(q(.0, 1.572, .01), (0, .6, .15), 16, .12, .0066, bone='neck', open_=.9, droop=.9, r=.05, curl=.12)
    # ---- hands, scythe
    n0 = len(T.P); h = at['handR'] + unit(at['handR'] - at['foreR']) * .08; d = unit([.05, 1, .16]); mower(T, h, d, (-.45, .0, .9), 'handR', 1.02); strawhand(T, at, 'R', 1.62, (h, d), l=.15, loose=0); strawhand(T, at, 'L', 1.70, l=.17, loose=0); lean(T, n0)
    # ---- the face: a sack over somebody who smiled for the picture. One eye is a button
    kf = 1.52; eye = lambda C, p: (C.egg(p(-.031, -.001, .080), vec([.0175, .0155, .020]) * kf, None, .004, -1), C.egg(p(-.030, -.002, .061), vec([.0135, .0135, .0135]) * kf, None, .002), C.egg(p(.030, .004, .076), vec([.017, .013, .010]) * kf, None, .02))
    p, fa, fm = mask(T, at, 'feedsack', kf, .108, .028, 24, 1420, eye, mouth=.75, nose=1.15, eyes=0, gaunt=1., ears=(0, 0), brow=1.25, jaw=1.12); teeth(T, p, kf, .75, n=8, gone_=.10, long=1.25); T.spot(p(0, -.066, .070), .024 * kf, (.030, .012, .010), 1, .5, p(0, -.072, .070)); T.spot(p(-.031, -.001, .074), .022 * kf, (.045, .028, .020), .97, .9); T.add(put(lump((.0125, .0125, .0125), T.g, (0, 0, 0), .0, 2), (0, 0, 0), size=kf)[:2] + (None,), 'eyeball', p(-.030, -.002, .0665), bone='head'); T.spot(p(-.0295, -.003, .0790), .0058 * kf, (.30, .36, .30), 1, .15); T.spot(p(-.0295, -.003, .0800), .0030 * kf, (.015, .012, .010), 1, .1)
    c, n = hit(fa, p(.031, .003, .2), (0, 0, -1)); n = unit(n + [0, 0, 1.2]); button(T, c + n * .004, n, .0185 * kf, 'black', 'head', False); u = unit(np.cross(n, UP)); w = np.cross(u, n); [T.add(tube([c + n * .008 * kf + (u * a + w * b) * .010 * kf, c + n * .0105 * kf, c + n * .008 * kf - (u * a + w * b) * .010 * kf], .0021 * kf, 4), 'twine', bone='head') for a, b in ((1, 1), (1, -1))]
    for m in (-1, 1): [tuft(T, [p(m * .002, -.041 + .004 * i, .100 + .003 * i), p(m * .024, -.045 + .005 * i, .100), p(m * (.046 + .004 * i), -.064 + .008 * i, .085), p(m * (.058 + .012 * i), -.090 + .014 * i, .080 - .004 * i)], vec([.0075, .0095, .0070, .0030]) * kf, n=5, blades_=5, l=.07) for i in range(2)]; [T.straw(p(m * .076, .010 - .024 * i, -.004 - .014 * i), (m * .34, -1, .04), 8, .13, .0062, bone='head', open_=.15, droop=.1, r=.012, curl=.06) for i in range(3)]; T.stitches([p(m * .028, -.056, .09), p(m * .052, -.044, .08), p(m * .066, -.022, .06)], fa, 5, .024, .0032, bone='head')
    [run(T, fa, p(-.031 + x, -.016, .09), l * kf, .0048 * kf, DRY, .85, .025, .6, .003) for x, l in ((-.006, .040), (.006, .075))]; [run(T, fa, p(x, -.088, .09), .05 * kf, .0055 * kf, BLOOD, .9, .02, .4, .003) for x in (-.018, .002, .016)]
    # ---- the hat
    c = p(0, .072, -.012); stovepipe(T, c, .142, .43, .262, (-5, 0, 7)); return T


def garb_legs(T, at, stuff, r, q, k, seed=1, tris=1150):
    """Trousers: narrow, too short, pushed together at the knee."""
    C = Clay(.0065); J = []; C.egg(q(0, .985, .0), np.array([.112, .085, .094]) * k, q.R(1.), .04, 1, 'hips')
    for s in 'LR':
        A, E, H = at['thigh' + s], at['shin' + s], at['foot' + s]; X = E + (H - E) * .865; d = unit(H - E); C.cap(A, E, r[0], r[1], .05, bone='thigh' + s); C.cap(E, X, r[1] * .97, r[2], .02, bone='shin' + s); C.cap(X - d * .06, X + d * .12, r[2] - .012, r[2] - .004, .004, -1, 'shin' + s); T.spot(X - d * .05, r[2] * .86, SOOT, 1, .98, X - d * .010); J += [(E, unit(H - A), r[1], .85), (X - d * .05, d, r[2], .7), (A + [0, -.05, .05], unit([.5, 1, 0]), r[0], .4)]
    return cut(C, creased(J, .0085, seed, .0018, [lambda V, N: V[:, 0] * 0 + np.minimum(np.abs(V[:, 0] - at['shinL'][0]), np.abs(V[:, 0] - at['shinR'][0])) + (N[:, 2] < .3) * 9]), stuff, T, tris)
def spat(T, at, s, k, burst=False, stuff='linen'):
    """A narrow shoe with a heel, and the white spat that was buttoned over it for the day. burst: the toe has opened and it is straw in there."""
    m = 1 if s == 'L' else -1; h = at['foot' + s]; v, f = shoe(T, at, s, 'boots', tall=.05, r=.040, toe=.050, long=.245, heel=.040, open_=burst, k=k, tris=300, wide=.92, sole='boots', seed=3 + m); a = .16; f_ = np.array([math.sin(a) * m, 0, math.cos(a)]); x = np.array([f_[2], 0, -f_[0]]); G = lambda u, y, z: np.array([h[0], 0, h[2]]) + (x * u + UP * y + f_ * z) * k; C = Clay(.0048)
    C.cap(G(0, .245, -.005) * [1, 1, 1], G(0, .10, -.006), .0475 * k, .049 * k, .02, bone='shin' + s); C.cap(G(0, .098, -.012), G(0, .078, .085), .056 * k, .050 * k, .03, bone='foot' + s); C.egg(G(0, .072, -.026), np.array([.046, .044, .056]) * k, (x, UP, f_), .02, bone='foot' + s); C.egg(G(0, .010, .03), np.array([.10, .042, .20]) * k, (x, UP, f_), .004, -1, 'foot' + s); C.cap(G(0, .235, -.005), G(0, .33, -.005), .040 * k, .042 * k, .004, -1, 'shin' + s); C.egg(G(0, .05, .185), np.array([.08, .10, .052]) * k, (x, UP, f_), .006, -1, 'foot' + s)
    v, f = cut(C, creased([(h + [0, .02, .03], UP, .06, .8)], .006, 6, .002), stuff, T, 360, soft=.014); A = on(v, f); [button(T, (lambda c, n: c + n * .002)(*A(G(m * .2, .105 + .032 * i, .012 - .004 * i))), A(G(m * .2, .105 + .032 * i, .012 - .004 * i))[1], .010, 'black', 'shin' + s if i else 'foot' + s) for i in range(4)]; T.spot(G(0, .238, -.005), .052 * k, SOOT, 1, .98, G(0, .25, -.005)); [T.spot(G(g_, .055, z), .05 * k, (.13, .085, .055), .7, .9) for g_, z in ((0, .10), (.04, .0), (-.04, .0), (0, -.06))]
    if burst: T.straw(G(0, .055, .225), f_ + UP * .1, 16, .15, .008, bone='foot' + s, open_=.42, droop=.3, r=.022)
def stovepipe(T, c, r, h, brim, tilt=(0, 0, 0), stuff='mourning'):
    """The tall hat: sat on, rained on, and its lid has come open like the lid of a tin."""
    g = T.g; R = turn(tilt); n = 28; a = np.linspace(0, TAU, n + 1); pl = lambda V: np.asarray(V) @ R.T + c; bend_ = lambda y: np.array([.050 * sst(.15, 1., y / h) - .016 * math.sin(y / h * 5), 0, -.035 * (y / h) ** 2]); P = [(1.03, .000), (1.00, .035), (.985, .10), (.955, .19), (.985, .27), (.95, .335), (1.05, .40), (1.09, h)]; V = []
    for u, y in P: dent = 1 - .15 * math.exp(-((y - .24) / .06) ** 2) * np.exp(-((a - 1.1) / .55) ** 2) - .12 * math.exp(-((y - .33) / .05) ** 2) * np.exp(-((a - 4.0) / .6) ** 2) + .020 * np.sin(a * 5 + y * 30); V.append(np.column_stack([np.sin(a) * r * u * dent, y + .010 * np.sin(a * 3) * (y > .3), np.cos(a) * r * u * dent * 1.06]) + bend_(y))
    V = np.concatenate(V); V[n::n + 1] = V[::n + 1]; w = np.arange(len(V)); w[n::n + 1] = w[::n + 1]; F = w[grid(None, n, len(P) - 1)]; F = F if (np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) * (V[F].mean(1) * [1, 0, 1])).sum() > 0 else F[:, ::-1]; T.add((pl(V), F, None), stuff, bone='head'); top = V[-(n + 1):]; m = top.mean(0); D = np.vstack([top * [.97, 1, .97] - [0, .012, 0], m + (top - m) * .5 - [0, .05, 0], m - [0, .07, 0]]); q = n + 1; f = np.vstack([grid(None, n, 1), [(q + i, q + i + 1, 2 * q) for i in range(n)]]); T.add((pl(D), f if np.cross(D[f[0, 1]] - D[f[0, 0]], D[f[0, 2]] - D[f[0, 0]])[1] > 0 else f[:, ::-1], None), 'pit', bone='head')
    # the lid, hanging by its last hand's breadth
    b = top[np.abs(a - 2.5).argmin()]; L = np.vstack([(top - m) * [1, .3, 1] * 1.0, [[0, .012, 0]]]); K = turn((-46, 0, 0)); o = unit((b - m) * [1, 0, 1]); Q = turn((0, math.degrees(math.atan2(-o[0], -o[2])), 0)); hinge = (b - m) * [1, 0, 1]; L = (L - hinge) @ Q @ K.T @ Q.T + hinge + m + [0, .004, 0]; f = np.array([(i, i + 1, n + 1) for i in range(n)]); T.add((pl(np.vstack([L, L + [0, -.004, 0]])), np.vstack([f, f[:, ::-1] + len(L)]), None), stuff, bone='head')
    U, B = [], []
    for u, y in ((r * 1.0, .012), (r * 1.10, .000), (r + (brim - r) * .55, -.004), (brim * .97, .000), (brim, .010), (brim * .965, .014)): roll = .075 * np.sin(a) ** 2 * np.clip((u - r) / (brim - r), 0, 1) ** 1.6 - .030 * np.cos(a) ** 2 * np.clip((u - r) / (brim - r), 0, 1); bite = 1 - .20 * np.exp(-((a - 5.35) / .16) ** 2) * (u > r * 1.3) - .10 * np.exp(-((a - 2.2) / .10) ** 2) * (u > r * 1.5); U.append(np.column_stack([np.sin(a) * u * bite, y + roll + .006 * np.sin(4 * a), np.cos(a) * u * bite * 1.08]))
    U = np.concatenate(U); U[n::n + 1] = U[::n + 1]; w = np.arange(len(U)); w[n::n + 1] = w[::n + 1]; F = w[grid(None, n, 5)]; F = F if np.cross(U[F[60, 1]] - U[F[60, 0]], U[F[60, 2]] - U[F[60, 0]])[1] > 0 else F[:, ::-1]; sheet(T, pl(U), F, 9999, stuff, 'pit', .007, bone='head')
    B = np.concatenate([np.column_stack([np.sin(a) * r * u, np.full(n + 1, y) + .004 * np.sin(2 * a), np.cos(a) * r * u * 1.06]) for u, y in ((1.02, .008), (1.045, .014), (1.03, .062), (1.00, .066))]); F = grid(None, n, 3); F = F if (np.cross(B[F[:, 1]] - B[F[:, 0]], B[F[:, 2]] - B[F[:, 0]]) * (B[F].mean(1) * [1, 0, 1])).sum() > 0 else F[:, ::-1]; T.add((pl(B), F, None), 'satin', bone='head')
    p = pl(m); T.straw(p - R @ [0, .06, 0], R @ [.15, 1, .1], 20, .26, .010, bone='head', open_=.34, droop=.5, r=.06); T.straw(p - R @ [0, .05, 0], R @ [-.4, 1, .5], 12, .20, .010, bone='head', open_=.5, droop=.9, r=.05); s = pl([r * 1.02, .045, .02]); favour(T, pl([math.sin(.85) * r * 1.03, .045, math.cos(.85) * r * 1.09]), R @ [math.sin(.85), .1, math.cos(.85)], 1.25, 'head', .13)


# ------------------------------------------------------------------------------------------------ the bride
def corn(T, p, d, l=.30, r=.017, bone='head', droop=.10, stem=.45, ear='ear', stalk='stalk'):
    """One ear, fat, on a stalk one can see from afar: grains in rows, and a beard."""
    g = T.g; d = unit(d); s = unit(np.cross(d, g.normal(size=3))); P = [np.array(p, float) + d * l * t - UP * droop * l * t * t + s * .02 * l * math.sin(t * 5) for t in (0, stem, stem + .06, .70, .84, 1.)]; T.add(tube(P[:2], [r * .42, r * .36], 5, cap=False), stalk, bone=bone); T.add(tube(P[1:], np.array([.45, 1.0, 1.06, .80, .12]) * r, 6, twist=16, shape=lambda a, i: 1 + .10 * math.cos(3 * a + math.pi * i)), ear, bone=bone); u = unit(P[-1] - P[2]); V, F = [], []
    for i in range(5): z = unit(u + g.normal(0, .22, 3)); x = unit(np.cross(z, g.normal(size=3))) * .0035; q = P[3 + i % 2]; o = len(V); V += [q + x, q - x, q + z * l * .42]; F += [(o, o + 1, o + 2), (o + 1, o, o + 2)]
    T.add((np.array(V), np.array(F), None), ear, bone=bone)
def new_moon(T, h, d, up, l=.40, bone='handR', haft=.15, w=.085):
    """A sickle: ash haft, iron ring, an iron moon whose inner edge has been whetted."""
    h, d, up = np.array(h, float), unit(d), unit(up); n = unit(np.cross(d, up)); T.add(tube([h - d * haft * .5, h, h + d * haft * .55], [.016, .014, .014], 6), 'ash_pole', bone=bone); m = 11; o = h + d * (haft * .55 + l * .47); V, E = [], []
    for i, x in enumerate(np.linspace(-.25, 2.9, m + 1)): t = i / m; y = unit(-d * math.cos(x) + up * math.sin(x)); q = o + y * l * .5 * (1 + .08 * t); z = w * (.55 + .8 * math.sin(math.pi * min(1, t * 1.15) ** .8)) * (1 - t ** 5) + .002; V += [q + y * .005, q + n * .006, q - y * z * .72 + n * .002, q - y * z * .72 - n * .002, q - n * .006]; E += [q - y * z * .70 + n * .0026, q - y * z, q - y * z * .70 - n * .0026]
    for V, k, st in ((np.array(V), 5, 'mooniron'), (np.array(E), 3, 'whetted')): F = np.array([t for i in range(m) for j in range(k) for t in ((i * k + j, i * k + (j + 1) % k, i * k + j + k), (i * k + (j + 1) % k, i * k + (j + 1) % k + k, i * k + j + k))]); c = V[k * (m // 2):k * (m // 2) + k].mean(0); z = np.cross(V[F[k * m // k, 1]] - V[F[k * m // k, 0]], V[F[k * m // k, 2]] - V[F[k * m // k, 0]]); f = F[2 * k * (m // 2)]; z = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]) @ (V[f].mean(0) - c); T.add((V, F if z > 0 else F[:, ::-1], None), st, bone=bone)
    smear(T, [E[3 * i + 1] for i in range(m // 2, m + 1)], .009, .020)
def poppy(T, p, d, r=.042, bone='head'):
    """Four petals, creased, and the black in the middle."""
    d = unit(d); x = unit(np.cross(d, [.2, .3, 1.])); y = np.cross(d, x); V, F = [], []
    for i in range(4):
        a = i * TAU / 4 + T.g.normal(0, .12); u, w = x * math.cos(a) + y * math.sin(a), y * math.cos(a) - x * math.sin(a); o = len(V); V += [p, p + (u * .55 - w * .62) * r + d * r * .22, p + (u * .62) * r + d * r * .10, p + (u * .55 + w * .62) * r + d * r * .22, p + (u * 1.02 - w * .42) * r + d * r * .55, p + (u * 1.12) * r + d * r * .36, p + (u * 1.02 + w * .42) * r + d * r * .58]; F += [(o + a_, o + b_, o + c_) for a_, b_, c_ in ((0, 1, 2), (0, 2, 3), (1, 4, 5), (1, 5, 2), (2, 5, 6), (2, 6, 3))]
    V, F = np.array(V), np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); T.add(backed(V, F if c @ d > 0 else F[:, ::-1]), 'poppy', bone=bone); T.add(lump((r * .26, r * .26, r * .24), T.g, p + d * r * .16, .05, 1), 'black', bone=bone)
def puff(T, at, s, k, stuff='linen', r=(.104, .088, .098), n=13, tris=520):
    """The upper half of a sleeve that has more cloth in it than arm, drawn in at both ends."""
    A, E = at['arm' + s], at['fore' + s]; d, f, u = basis(E - A); c = A + d * .085 * k + UP * .022 * k; C = Clay(.0065); C.egg(c, np.array([r[2], r[0], r[1]]) * k, (d, f, u), .03, bone='arm' + s); C.cap(A - d * .02, A + d * .22 * k, .056 * k, .052 * k, .03, bone='arm' + s)
    def rough(V, N): q = V - c; x = q @ d / k; a = np.arctan2(q @ f, q @ u); w = 1 - .75 * np.exp(-(x / .055) ** 2); return k * (.0105 * w * np.cos(a * n + 2.2 * nz(V, 5, 3)) + .006 * nz(V, 9, 4) - .008 * np.abs(nz(V * [1, .6, 1], 8, 5)) + .0018 * nz(V, 40, 6, 2))
    v, fc = cut(C, rough, stuff, T, tris, W=lambda V: (lambda t: share(T, V, chest=t, **{'arm' + s: 1 - t}))(.55 * sst(.03 * k, -.05 * k, (V - A) @ d))); return v, fc


@make
def straw_bride():
    """She walked up the aisle by herself. Everything she has on was somebody's sheet, and the train is still coming."""
    T = Thing('straw_bride', 79, body=1, sat=.72, look=(.060, .180, .440, .545, .625), cloud=.05, grit=.45, blood=0, land=('mud', .001), height=2.46, fingers=0); g = T.g; vec = np.array; at = T.at = joints(2.16, .92, 1.10, 1.04, .44, .04); at.update(fingL=vec([1.002, 1.356, .09]), tipL=vec([1.076, 1.307, .097]), fingR=vec([-1.099, 1.538, .302]), tipR=vec([-1.219, 1.576, .411])); q = Frame(at); k = q.k
    egg = lambda C, x, y, z, r, k_=.03, b=None, op=1: C.egg(q(x, y, z), vec(r) * k, q.R(y), k_ * k, op, b); hip = q(0, .98, 0)[1]
    # ---- the bodice: cut to her, seams from the shoulder to the point in front, and a collar that holds the head on
    C = Clay(.0062); egg(C, 0, 1.36, -.002, (.132, .165, .100), .03, 'chest'); egg(C, 0, 1.15, .000, (.098, .12, .084), .06, 'spine'); egg(C, 0, 1.055, .000, (.122, .060, .104), .05, 'hips'); [egg(C, m * .050, 1.355, .066, (.060, .062, .044), .045, 'chest') for m in (-1, 1)]; C.cap(q(0, 1.47, -.004), q(0, 1.60, .012), .060 * k, .050 * k, .035, bone='neck')
    for s, m in (('L', 1), ('R', -1)): C.cap(q(m * .05, 1.505, -.012), at['arm' + s], .044 * k, .050 * k, .04 * k, bone='chest')
    hole = q(.046, 1.375, .118); C.egg(hole, vec([.026, .038, .040]) * k, None, .004, -1, 'chest'); low = lambda V: hip + k * (.100 - .085 * np.exp(-(V[:, 0] / (.075 * k)) ** 2) * (V[:, 2] > 0))
    prin = lambda V: np.abs(V[:, 0]) - k * np.interp(V[:, 1], [hip, q(0, 1.16, 0)[1], q(0, 1.36, 0)[1], q(0, 1.52, 0)[1]], [.028, .040, .060, .085])
    bv, bf = cut(C, creased([(q(0, 1.14, .08), UP, .09, .30), (q(0, 1.14, -.08), UP, .09, .30)], .0055, 11, .0016, [lambda V, N: prin(V) + (np.abs(N[:, 2]) < .25) * 9, lambda V, N: V[:, 2] - .004 + (np.abs(N[:, 0]) < .8) * 9, lambda V, N: V[:, 0] + (N[:, 2] > -.3) * 9]), 'bridelinen', T, 1180, only=lambda V: V[:, 1] > low(V)); ba = on(bv, bf)
    X = [hit(ba, q(0, y, .5), (0, 0, -1)) for y in np.linspace(1.550, 1.020, 12)]; tr = lambda V: upright(T, at, V); tab(T, [p + n * .003 for p, n in X], .030 * k, 'bridelinen', tr, t=.004, sewn=True)          # the strip she is buttoned with, a frill on either side of it
    for m in (-1, 1): F_ = [hit(ba, q(m * (.030 + .010 * (i % 2)), y, .5), (0, 0, -1)) for i, y in enumerate(np.linspace(1.535, 1.10, 17))]; tab(T, [p + n * (.004 + .008 * (i % 2)) for i, (p, n) in enumerate(F_)], .026 * k, 'bridelinen', tr, t=.003, sewn=True)
    for i in range(9): p, n = hit(ba, q(0, 1.530 - .054 * i, .5), (0, 0, -1)); button(T, p + n * .010, n, .0125, 'black', 'chest' if i < 5 else 'spine')
    for m in (-1, 1):                                                      # where she was sewn into it
        for zz in (.5, -.5): S_ = [hit(ba, q(m * float(np.interp(y, [.98, 1.16, 1.36, 1.52], [.030, .042, .062, .087])), y, zz), (0, 0, -np.sign(zz)))[0] for y in np.linspace(1.50, 1.06, 9)]; [T.spot(a, .0052, (.20, .15, .105), .62, .95, b) for a, b in zip(S_[:-1], S_[1:])]
    P = [];                                                                 # the corded edge that ends the bodice on the skirt
    for a in np.linspace(0, TAU, 30): e = vec([math.sin(a), 0, math.cos(a)]); y = float(low(vec([[math.sin(a) * .1 * k, 0, math.cos(a)]]))[0]) + .012; p, n = hit(ba, vec([0, y, q(0, 1.05, 0)[2]]) + e * .5, -e); P.append(p + n * .003)
    T.add(tube(P, .0085, 5), 'bridelinen', bone='*'); ruff(T, q, k, 1.565, .052, .020, 15, 'bridelinen', 'neck')
    # ---- sleeves
    for s, m in (('L', 1), ('R', -1)):
        pv, pf = puff(T, at, s, k, 'bridelinen'); pa = on(pv, pf); A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; d = unit(E - A); e = unit(H - E); C = Clay(.0055); X = H - e * .030; C.cap(A + d * .15 * k, E, .049 * k, .041 * k, .03, bone='arm' + s); C.cap(E, X - e * .08, .0405 * k, .037 * k, .02, bone='fore' + s); C.cap(X - e * .08, X, .037 * k, .050 * k, .02, bone='fore' + s); C.cap(X - e * .13, X + e * .1, .030 * k, .050 * k, .004, -1, 'fore' + s); seam = basis(e)[2]
        sv, sf = cut(C, creased([(E, unit(H - A), .045 * k, .8), (A + d * .22 * k, d, .05 * k, .5), (X - e * .16, e, .04 * k, .35)], .0075, 21 + m, .0016), 'bridelinen', T, 480, only=lambda V: (V - X) @ e < .004 + .022 * nz(V * [1, 1, 1], 14, 5)); T.spot(X - e * .055, .042 * k, SOOT, 1, .98, X - e * .015); T.coil(A + d * .205 * k, d, .054 * k, 1.6, .0075, bone='arm' + s, stuff='sateen')
        for i in range(5): p, n = on(sv, sf)(X - e * (.055 + .040 * i) - seam * .2); button(T, p + n * .002, n, .0090, 'black', 'fore' + s)
        p, n = pa(A + d * .06 * k + [0, .3, .10 * (m > 0) - .06 * (m < 0)]); T.spot(p, .030, (.06, .042, .026), .85, .95, p + d * .03); m > 0 and T.straw(p - n * .035, n + d * .5, 12, .085, .0066, bone='arm' + s, open_=.40, droop=.6, r=.024, curl=.12)
    # ---- the skirt: a bell with sixteen folds, a hand's breadth of it always in the mud; over it what was once a table-cloth, caught up at the side
    y0 = q(0, 1.085, 0)[1]; c0 = q(0, 1.085, 0) * [1, 0, 1] + [0, y0, 0]; R0 = ring(bv, bf, c0, y0, -.012); back = lambda a: .5 - .5 * np.cos(a); L = y0 - .022; w = lambda V: legged(T, at, V, k); cl = lambda V: 1 - striding(at, V, k); room = lambda a, t: .045 / k * sst(-.35, .45, np.cos(a)) * sst(.08, .50, t)          # room in front for a knee
    fo = folds_of(g, 15, .100, (.08, .15), .30); V, F = bell(c0, R0, y0, lambda a: L + 0 * a, lambda t: (0, TAU), lambda a, t: k * (.075 * sst(0, .20, t) + (.255 + .080 * back(a)) * t ** 1.10 + room(a, t)), fo, 41, .10, 44, 176, 40, (0, -.05), True); a, b = sheet(T, V, F, 1750, 'bridelinen', 'lining', .008, w, hang=cl); less(T, lambda V: V[:, 1] < .34); sk = on(a, b)
    V, F = bell(c0, lambda a: R0(a) + .012, y0 + .004, lambda a: k * (.36 + .16 * back(a) + .10 * np.sin(a - .4)), lambda t: (.30 + .55 * t, TAU - .26 - .62 * t), lambda a, t: k * (.088 * sst(0, .28, t) + (.120 + .10 * back(a)) * t ** 1.1 + room(a, t)), fo2 := folds_of(g, 12, .055, (.10, .20), .2), 47, .30, 25, 110, 26, (0, -.02)); edge = V[-111:]; a, b = sheet(T, V, F, 900, 'bridelinen', 'lining', .006, w, hang=cl); less(T, lambda V: V[:, 1] < np.quantile(V[:, 1], .55)); so = on(a, b)
    furrows(T, sk, c0, fo, y0, .03, (.20, .155, .125), .52); furrows(T, so, c0, fo2, y0, float(np.median(edge[:, 1])), (.27, .235, .21), .46, .016)
    for i in range(1, 110):                                                 # the table-cloth had a border of holes once
        p, u = edge[i], unit(edge[i + 1 if i < 110 else i] - edge[i - 1]); v = unit(np.cross(u, unit((p - c0) * [1, 0, 1]))); v = v if v[1] > 0 else -v; T.spot(so(p + v * .010)[0], .011, (.70, .68, .64), .60, .9, so(p + v * .010 + u * .018)[0]); [T.spot(so(p + v * (.034 + .018 * j) + u * .018 * j)[0], .0066, (.13, .105, .095), .85, .95) for j in (0, 1)]
    [T.spot((lambda c: c[0])(sk(vec([math.sin(a), .0, math.cos(a)]) * .8)), .055, (.22, .165, .115), .55, .95) for a in np.linspace(0, TAU, 40)]
    for i in range(34): a = g.uniform(0, TAU); p, _ = sk(vec([math.sin(a), .03, math.cos(a)]) * [.8, 1, .8]); T.spot(p, g.uniform(.05, .10), (.26, .20, .14) if i % 4 else (.20, .065, .045), .32, .9, p + [0, g.uniform(.02, .20) + .16 * (i % 5 == 0), 0])
    # ---- the wound: they had to make sure
    p, n = ba(hole + [0, 0, .05]); T.straw(p - n * .035, n + [0, -.2, 0], 20, .12, .0062, bone='chest', open_=.40, droop=.5, r=.016, curl=.12); [T.add(tube(spline([p + vec([x, y, -.02]), p + vec([x * 1.4, y - .015, .022]), p + vec([x * .6 - .012, y - .060, .030]), p + vec([x * .9 - .02, y - .085, .004])], 3), [.009] * 9 + [.007], 6), 'gut', bone='chest') for x, y in ((.012, -.012), (-.010, .004))]
    T.spot(p, .064, DRY, .85, .8); T.spot(p, .048, BLOOD, .96, .3); T.spot(p, .024, (.055, .010, .010), 1, .35)
    for i in range(11): run(T, ba, p + [g.uniform(-.048, .045), -.03 - .02 * g.uniform(), .01], g.uniform(.12, .42), g.uniform(.006, .013))
    for i in range(16): o, _ = ba(p + g.normal(0, .075, 3)); T.spot(o, g.uniform(.004, .009), BLOOD, .9, .4)
    for i in range(12): x = .045 + g.normal(0, .05); o, _ = hit(sk, vec([x, y0 - .10 - .1 * g.uniform(), 1.2]), (0, 0, -1)); run(T, sk, o, g.uniform(.25, .95), g.uniform(.009, .020), step=.07, wander=.016)
    # ---- what she walks on, for when the skirt lies on its side
    for s in 'LR': shank(T, at, s, (.030 * k, .040 * k, .030 * k), 'weddingshoe'); T.far('0'); shoe(T, at, s, 'weddingshoe', tall=.05, r=.036, toe=.042, long=.21, heel=.045, k=k, tris=170, wide=.85, sole='boots', seed=5)
    # ---- the face: linen. Two holes somebody pressed in with his thumbs, a mouth that was sewn up afterwards
    kf = 1.36; hollow = lambda C, p: [C.egg(p(m * .031, .000, .084), vec([.0190, .0165, .030]) * kf, None, .006, -1, 'head') for m in (-1, 1)]; p, fa, fm = mask(T, at, 'linen', kf, .098, .030, 27, 1320, hollow, mouth=.10, nose=.85, eyes=0, gaunt=1., ears=(0, 0), brow=.8, jaw=.94, crinkle=.75, long=1.06, neck=(.048, .044))
    for m in (-1, 1): T.spot(p(m * .031, .000, .066), .0195 * kf, (.016, .012, .012), 1, .95); T.spot(p(m * .031, .000, .078), .0215 * kf, (.12, .075, .050), .55, .9); [run(T, fa, p(m * (.029 + .007 * j), -.014, .09), l * kf, .0052 * kf, (.085, .040, .030), .9, .022, .7, .003) for j, l in ((-1, .050), (0, .095), (1, .062))]
    line = [p(x, -.066 + .20 * abs(x) ** 1.35 * 1.0, .12) for x in np.linspace(-.060, .060, 9)]; Q = [hit(fa, z, (0, 0, -1))[0] for z in line]; T.add(tube([z + [0, 0, .0005] for z in Q], .0038 * kf, 4), 'black', bone='head'); [T.spot(Q[i], .0062 * kf, (.10, .020, .018), .9, .5, Q[i + 1]) for i in range(8)]; T.stitches(Q, fa, 11, .026 * kf, .0030 * kf, bone='head', stuff='black', slant=.2)
    # ---- hair: one plait of straw, over the shoulder
    P = spline([p(-.055, .030, .030), p(-.082, -.030, .035), p(-.080, -.110, .050)] + [ba(q(x, y, .4))[0] + [0, 0, .024] for x, y in ((-.072, 1.44), (-.070, 1.34), (-.058, 1.22), (-.055, 1.12))], 4); R = .021 * k * (1 + .22 * np.cos(np.arange(len(P)) * 2.1)) * np.linspace(1.05, .70, len(P)); Wp = lambda V: (lambda t: share(T, V, head=t, chest=1 - t))(sst(q(0, 1.50, 0)[1], q(0, 1.64, 0)[1], V[:, 1])); m_ = tube(P, R, 7, twist=22, shape=lambda a, i: 1 + .22 * math.cos(3 * a)); T.add(m_, 'fair', bone='*', W=Wp(m_[0])); T.coil(P[-2], P[-1] - P[-3], .017 * k, 2, .006, bone='chest', stuff='sateen'); T.straw(P[-1], P[-1] - P[-3], 14, .13, .0062, bone='chest', open_=.16, droop=.1, r=.010, curl=.05); [T.straw(p(m * .058, .045, .045), (m * .35, -1, .30), 7, .10, .006, bone='head', open_=.22, r=.012, curl=.08) for m in (-1, 1)]
    # ---- the crown: the last ears of the last field
    cr = p(0, .078, -.012); tilt = turn((-9, 0, 5)); n0 = len(T.P)
    for i in range(2): a = np.linspace(0, TAU, 25); T.add(tube([cr + tilt @ vec([math.sin(x) * .092 * kf, .010 * (i * 2 - 1) + .008 * math.cos(x * 6 + i * math.pi), math.cos(x) * .104 * kf]) for x in a], .0125 * kf, 6), 'plait', bone='head')
    for i in range(13):
        x = (i - 6) / 6 * 2.2 + (.06, -.05, .02)[i % 3]; o = vec([math.sin(x), 0, math.cos(x)]); up = 1.25 + .55 * math.cos(x); l = (.27 + .10 * math.cos(x)) * (1.12, .80, .98, .70, 1.05, .86)[i * 5 % 6]; broken = i in (4, 9); a, b = cr + tilt @ (o * [.092, 1, .104] * kf), tilt @ (o * .62 + UP * up)
        if broken: e = unit(b); T.add(tube([a, a + e * l * .42], [.0085, .0075], 5, cap=False), 'pale_ear', bone='head'); a = a + e * l * .41; b = o * .9 - UP * .42 + e * .2; l *= .72
        n1 = len(T.P); corn(T, a, b, l, .0195, droop=.12 if not broken else .35, stem=.45 if not broken else .10, ear='crownear', stalk='pale_ear'); T.far('0', n1); e = unit(b); f = a + e * l * (.45 if not broken else .10); u = unit(np.cross(e, [.3, .1, .9])); T.add(tube([a, f + e * .02], [.010, .009], 3, cap=False), 'pale_ear', bone='head'); T.add(tube([f, f + e * l * .20, a + e * l * .82, a + e * l * 1.16], [.004, .026, .021, .001], 4, cap=False), 'crownear', bone='head'); T.far('12!', len(T.P) - 2)          # from far away an ear is one thick thing on a stalk one can still see
    for i in range(30): x = i * 2.39996; r = .018 + .060 * ((i * .618) % 1); o = vec([math.sin(x), 0, math.cos(x)]); a = cr + tilt @ (o * [r, 1, r * 1.1] * kf + UP * (.052 - 3.4 * r * r) * kf); T.straw(a, tilt @ (o + UP * .12), 1, .115 * kf, .0150, 'fair', bone='head', open_=.05, droop=.75, r=.002, seg=2)          # her hair: straw, laid flat, where the veil has slipped
    T.spot(cr + [0, .055, 0], .115 * kf, (.25, .195, .115), .80, .95)
    [poppy(T, cr + tilt @ (vec([math.sin(x) * .104, .006, math.cos(x) * .116]) * kf), tilt @ vec([math.sin(x), .35, math.cos(x)]), .046) for x in (-1.0, -.60, 1.20)]
    # ---- hands: hers. They have been in the ground
    for s in 'LR': C = Clay(.0040); L_ = hand(C, at, s, k * (1.42 if s == 'L' else 1.30), curl=.30 if s == 'L' else 1., splay=.55 if s == 'L' else .1, claw=.6 if s == 'L' else 0, long=1.35 if s == 'L' else 1., thick=.95); H = at['hand' + s]; e = unit(H - at['fore' + s]); C.cap(H - e * .11, H + e * .02, .026 * k, .024 * k, .02, bone='fore' + s); cut(C, lambda V, N: .0022 * nz(V * [1, 1, 1], 40, 6) - .0030 * np.abs(nz(V, 22, 7)), 'gravehand', T, 640 if s == 'L' else 400, soft=.010); s == 'L' and nails(T, L_, 'hand' + s, .035, 'nail', k)
    # ---- the bouquet
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .05; d = unit([-.15, .75, .75]); T.add(tube([h - d * .20, h - d * .08, h + d * .10, h + d * .26], [.052, .034, .034, .060], 9, shape=lambda a, i: 1 + .10 * math.cos(4 * a + i)), 'braid', bone='handR'); T.straw(h - d * .17, -d, 16, .14, .0066, bone='handR', open_=.22, droop=.1, r=.026, curl=.06); T.coil(h + d * .10, d, .037, 3, .009, bone='handR', stuff='sateen'); X, Y_, _ = towards([0, 0, 1], d).T
    for i in range(9): a = i * 2.4; o = (X * math.cos(a) + Y_ * math.sin(a)) * (.25 + .5 * (i % 3) / 2); corn(T, h + d * .20 + o * .05, d + o, .27, .016, 'handR', .15, ear='pale_ear')
    for a in (.3, 1.5, 2.7, 4.2): v = vec([math.cos(a), math.sin(a), 0]); new_moon(T, h + d * .26 + v * .05, unit(d + v * .55), v + [0, 0, .2], .42)
    for x, y in ((.01, .02), (.085, .05), (-.07, .06), (.02, .11), (-.03, -.07)): poppy(T, h + d * .34 + X * x + Y_ * y, d + (X * x + Y_ * y) * 4 + [0, .2, .2], .056, 'handR')
    for m in (-1, 1): z = h + d * .10 + X * .03 * m; T.add(tube(spline([z, z + X * m * .04 - UP * .10, z + X * m * .03 - UP * .24 + [0, 0, .03], z + X * m * .07 - UP * .38], 3), .015, 4, flat=.18), 'sateen', bone='handR')
    lean(T, n0, .5, ('sateen', 'rope')); o, n = so(q(.15, 1.045, .3)); favour(T, o + n * .006, n + [0, .2, 0], 1.15, 'hips', .30, ears=(-.1, .4))
    veil(T, at, q, k, p, kf, cr); return T


def less(T, keep): p = T.P[-1]; u, f = hem(p['V'], p['F'], keep(p['V'])); p['V'], p['F'], p['W'] = p['V'][u], f, None if p['W'] is None else p['W'][u]; p['hang'] = p['hang'][u] if np.size(p.get('hang', 0)) > 1 else p.get('hang')
def shank(T, at, s, r, stuff):
    """What one sees of a leg under a long skirt: from under the knee down. The knee itself would only come through the cloth."""
    A, B = at['shin' + s], at['foot' + s] + [0, .06, 0]; T.add(tube([A + (B - A) * .22, A + (B - A) * .6, B], np.array(r), 8), stuff, bone='shin' + s)
def ruff(T, q, k, y, r, out_, n, stuff, bone):
    """A frill that stands round the neck."""
    a = np.linspace(0, TAU, 2 * n + 1); V = np.vstack([np.column_stack([np.sin(a) * (r + o + w * (np.arange(2 * n + 1) % 2 - .5)), np.full(2 * n + 1, h) + .008 * np.cos(a), np.cos(a) * (r + o + w * (np.arange(2 * n + 1) % 2 - .5))]) * k for h, o, w in ((-.030, .002, .003), (.012, .003, .006), (.034, out_, .016))]); V[-(2 * n + 1):, 1] += (.006 * np.sin(a * 5) + .004 * np.sin(a * 11)) * k; F = grid(None, 2 * n, 2); T.add(backed(V + q(0, y, .010), F), stuff, bone=bone)
def veil(T, at, q, k, p, kf, cr):
    """Thin and yellow: it hides one half of her face, lies on the back of the skirt, and what is left over follows her along the floor. Two bones carry it down her back, and behind the hem two on either side, so that both halves find the floor by themselves."""
    g = np.random.default_rng(5); nu, nv = 84, 72; hem_ = q(0, .98, 0); vec = np.array; top = cr + vec([0, .030, -.010]); sh = q(0, 1.44, 0); wa = q(0, 1.10, 0)
    # along it: how far, height, how far behind, half its width, how far it comes round
    K = [(0., top[1] + .034, top[2] - .000, .060, .060, 2.55), (.10, top[1] - .010, top[2] - .000, .104 * kf, .112 * kf, 2.40), (.28, p(0, -.04, 0)[1], p(0, 0, -.004)[2], .118 * kf, .122 * kf, 2.20), (.46, sh[1], sh[2] - .02, .190 * k, .150 * k, 1.45), (.80, wa[1] + .02, wa[2] - .035, .205 * k, .165 * k, 1.30), (1.10, hem_[1] - .12, hem_[2] - .06, .32 * k, .29 * k, 1.35), (1.50, .42, hem_[2] - .10, .49 * k, .46 * k, 1.42), (1.86, .085, hem_[2] - .14, .62 * k, .56 * k, 1.46), (2.02, .044, hem_[2] - .24, .67 * k, .62 * k, 1.48), (2.50, .038, hem_[2] - .66, .70 * k, .66 * k, 1.48)]
    K = vec(K); m = K[:, 0] > 1.; K[m, 2] -= .06; K[m, 5] -= .20; K[K[:, 0] == .80, 2] -= .02          # from the hips down it keeps behind the skirt, and does not come round it any more
    S_ = np.linspace(0, K[-1, 0], nv + 1); from_ = lambda i: np.interp(S_, K[:, 0], K[:, i]); sm = lambda x: np.convolve(np.r_[[x[0]] * 2, x, [x[-1]] * 2], [.1, .2, .4, .2, .1], 'valid'); Y, Z, RX, RZ, A = [sm(from_(i)) for i in range(1, 6)]; Y = np.maximum(Y, .036); u = np.linspace(-1, 1, nu + 1); V, UU, SS = [], [], []
    for j in range(nv + 1): a = math.pi + u * A[j] + .10 * sst(.0, .3, S_[j]) * (1 - sst(.3, .5, S_[j])); V.append(np.column_stack([np.sin(a) * RX[j], np.full(nu + 1, Y[j]), Z[j] + np.cos(a) * RZ[j]])); UU.append(u); SS.append(np.full(nu + 1, S_[j]))
    V, U, S1 = np.concatenate(V), np.concatenate(UU), np.concatenate(SS); F = grid(None, nu, nv); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); mid = np.flatnonzero((np.abs(S1[F[:, 0]] - .9) < .1) & (np.abs(U[F[:, 0]]) < .3)); F = F if c[mid, 2].mean() < 0 else F[:, ::-1]; N = normals(V, F); h = np.zeros(len(V))
    for x, w, d, dr in [(x + g.uniform(-.03, .03), g.uniform(.030, .055), g.uniform(.6, 1.3), g.normal(0, .03)) for x in np.linspace(-.95, .95, 15)]: h += d * (np.exp(-((U - x - dr * S1) / w) ** 2) - .35)
    fl = sst(1.75, 2.0, S1); V = V + N * (h * (.004 + .030 * sst(.35, 1.6, S1)) * (1 - .55 * fl) + .010 * nz(np.column_stack([U * 3, S1 * 2, S1 * 0]), 1.6, 4) * sst(.3, .8, S1))[:, None]; V[:, 1] = np.maximum(V[:, 1], .032 + .006 * (1 + np.sin(U * 40)) * fl) + .060 * U ** 2 * sst(1.6, 2.0, S1)          # it lies on its bones and not under them, and curls up at its sides: so no turn of her shoulders pushes it into the ground
    e = 1.0 - .075 * np.abs(nz(np.column_stack([U * 5, U * 0, U * 0]), 1.7, 8)) - .035 * (np.abs(np.sin(U * 21)) ** 3); L = K[-1, 0] * (1 - .16 * U ** 2) * e; torn = nz(np.column_stack([U * 4.2, S1 * 2.4, S1 * 0 + 3]), 2.1, 12, 2) - 1.2 * (1 - sst(.55, 1.4, S1)); side = 1 - .06 * (1 + nz(np.column_stack([S1 * 6, S1 * 0, np.sign(U)]), 1.5, 3)); keep = np.minimum.reduce([L - S1, (.50 - torn) * .35, side - np.abs(U)])
    v, f = largest(*carve(V, F, keep)); v, f = thin(v, f, 1230)
    ch = [('hng1', 'chest', wa + [0, .10, -.18 * k]), ('hng2', 'hng1', vec([0, hem_[1] - .22, hem_[2] - .38 * k])), *[(f'hng{n}{s}', f'hng{n - 1}{s if n > 3 else ""}', vec([m * x * k, y, hem_[2] - z * k])) for s, m in (('L', 1), ('R', -1)) for n, x, y, z in ((3, .30, .10, .62), (4, .36, .025, .92))]]; T.more = {n: (b, tuple(x)) for n, b, x in ch}; Vv = np.vstack([v, v]); y, z = Vv[:, 1], Vv[:, 2]; H = at['head'][1]; a = sst(H - .10, H + .02, y); C_ = ch[0][2][1]; t1 = sst(C_ + .14, C_ - .10, y); y2 = ch[1][2][1]; t2 = sst(y2 + .16, y2 - .16, y); t3 = sst(ch[2][2][1] + .20, ch[2][2][1] - .06, y); t4 = sst(ch[2][2][2] - .10, ch[3][2][2] - .06, z); lf = sst(-.30 * k, .30 * k, Vv[:, 0])
    w = dict(head=a, chest=(1 - a) * (1 - t1), hng1=(1 - a) * t1 * (1 - t2), hng2=(1 - a) * t2 * (1 - t3), hng3L=t3 * (1 - t4) * lf, hng4L=t3 * t4 * lf, hng3R=t3 * (1 - t4) * (1 - lf), hng4R=t3 * t4 * (1 - lf)); T.add((np.vstack([v, v]), np.vstack([f, f[:, ::-1] + len(v)]), None), 'bridetulle', bone='*', W=share(T, Vv, True, **w)); A_ = on(v, f)
    for i in range(20): x = g.uniform(-1, 1); o, _ = A_(vec([x * .95 * k, .01, hem_[2] - .2 - 1.1 * math.sqrt(max(0, 1 - x * x)) * g.uniform(.6, 1)])); T.spot(o, g.uniform(.05, .11), (.36, .30, .22), .20, .95, o + g.normal(0, .07, 3) * [1, 0, 1])


# ------------------------------------------------------------------------------------------------ the parson
def plaited(T, V, F, wide, deep=.007, tris=520, bone='head', stuff='plait', at_=None, W=None):
    """A sheet that somebody has plaited from straw. at_: where every point lies on it (metres)."""
    n = normals(V, F); u, v = at_[:, 0] / wide, at_[:, 1] / wide; a, b = u + v, u - v; over = np.sin(np.floor(a) * math.pi + .5 * math.pi) * np.sin(np.floor(b) * math.pi + .5 * math.pi); fa, fb = np.abs(a - np.floor(a) - .5) * 2, np.abs(b - np.floor(b) - .5) * 2; h = np.where(over > 0, 1 - fa ** 4 + .10 * np.cos(fa * 9), 1 - fb ** 4 + .10 * np.cos(fb * 9)) * deep; hv = V + n * h[:, None]; hn = normals(hv, F); v_, f_ = thin(V + n * deep * .75, F, tris); K = KDTree(len(V)); [K.insert(Vector(p), i) for i, p in enumerate(V)]; K.balance(); T.add((v_, f_, at_[[K.find(Vector(p))[1] for p in v_]]), stuff, bone=bone, fine=(hv, hn), W=W); return v_, f_
def link(T, c, d, side, r=.020, w=.0055, bone=None):
    """One link of a chain: c its middle, d the way the chain runs, side: the way it is flat."""
    d, s = unit(d), unit(side); a = np.linspace(0, TAU, 9); T.add(tube([c + d * math.cos(x) * r * 1.5 + s * math.sin(x) * r for x in a], w, 4, cap=False), 'iron', bone=bone)
def flame(T, p, h=.085, r=.015, bone='head'):
    p = np.array(p, float); b = T.g.normal(0, .006, 3) * [1, 0, 1]; P = [p, p + [0, h * .22, 0] + b * .3, p + [0, h * .52, 0] + b, p + [0, h, 0] + b * 2.4]
    for j, (s, R) in enumerate((('fire1', (.45, 1.)), ('fire1', (1., .72)), ('fire2', (.72, .05)))): T.add(tube(P[j:j + 2], np.array(R) * r, 5), s, bone=bone)
def light(T, p, r, h, bone='head'):
    """A candle that has burnt for a while: a pool at its foot, runs down its side, a wick, and it is lit."""
    p = np.array(p, float); g = T.g; T.add(lathe([(r * 1.8, -.004), (r * 1.25, .012), (r, .030), (r * .97, h), (r * .55, h - .003), (.0004, h - .008)], 7), 'wax', p, bone=bone)
    for _ in range(1): a = g.uniform(0, TAU); q = np.array([math.cos(a) * r, 0, math.sin(a) * r]); l = g.uniform(.3, 1.35) * h; T.add(tube([p + q * .85 + [0, h * .98, 0], p + q * 1.06 + [0, h - l * .5, 0], p + q * 1.10 + [0, h - l, 0]], [.0035, .0055, .0075], 4), 'wax', bone=bone)
    flame(T, p + [0, h - .004, 0], bone=bone)


@make
def straw_parson():
    """He had to be told twice what he was to read. He has not stopped since."""
    T = Thing('straw_parson', 80, body=1, sat=.60, look=(.075, .165, .31, .47, .62), cloud=.08, grit=.6, blood=0, land=('mud', .03), height=2.86, fingers=0, glow=((1., .50, .13), .60, 1.05)); g = T.g; vec = np.array; at = T.at = joints(2.30, .90, 1.14, 1.10, .46, .07); at.update(fingL=vec([1.044, 1.514, .139]), tipL=vec([1.106, 1.474, .151]), fingR=vec([-1.222, 1.936, .225]), tipR=vec([-1.369, 2.098, .278])); q = Frame(at); k = q.k
    egg = lambda C, x, y, z, r, k_=.03, b=None, op=1: C.egg(q(x, y, z), vec(r) * k, q.R(y), k_ * k, op, b); hip = q(0, .98, 0)[1]
    # ---- the gown above the girdle, sleeves one could carry a lamb in
    C = Clay(.0070); egg(C, 0, 1.36, -.008, (.144, .170, .116), .03, 'chest'); egg(C, 0, 1.15, .012, (.118, .13, .108), .06, 'spine'); egg(C, 0, 1.055, .006, (.128, .060, .112), .05, 'hips'); C.cap(q(0, 1.47, -.010), q(0, 1.575, .006), .068 * k, .058 * k, .03, bone='neck'); J = []
    for s, m in (('L', 1), ('R', -1)):
        A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; C.cap(q(m * .05, 1.515, -.022), A, .050 * k, .060 * k, .04 * k, bone='chest'); d = unit(H - E); X = H - d * .050; C.cap(A, E, .066 * k, .062 * k, .03, bone='arm' + s); C.cap(E, E + (X - E) * .45, .061 * k, .076 * k, .03, bone='fore' + s); C.cap(E + (X - E) * .45, X, .076 * k, .118 * k, .03, bone='fore' + s); C.cap(X - d * .24, X + d * .10, .036 * k, .122 * k, .006, -1, 'fore' + s); T.spot(X - d * .16, .080 * k, SOOT, 1, .98, X - d * .035); J += [(E, unit(H - A), .062 * k, .8), (X - d * .20, d, .07 * k, .45)]
    hang_ = lambda V: np.minimum.reduce([(V - (at['hand' + s] - unit(at['hand' + s] - at['fore' + s]) * .050)) @ unit(at['hand' + s] - at['fore' + s]) * -1 for s in 'LR'])
    gv, gf = cut(C, creased(J + [(q(0, 1.10, .10), UP, .10, .5), (q(0, 1.10, -.10), UP, .10, .4)], .0095, 13, .0026, [lambda V, N: V[:, 0] - .012 * k + (N[:, 2] < .1) * 9]), 'ashwool', T, 1850, only=lambda V: hang_(V) > -.004 - .018 * nz(V, 13, 5)); ga = on(gv, gf)
    # ---- below it: to the ankles, and it has been too near a fire
    y0 = q(0, 1.070, 0)[1]; c0 = q(0, 1.070, 0) * [1, 0, 1] + [0, y0, 0]; R0 = ring(gv, gf, c0, y0, -.012); back = lambda a: .5 - .5 * np.cos(a); L = y0 - .13; w = lambda V: upright(T, at, V); V, F = bell(c0, R0, y0, lambda a: L + .03 * back(a), lambda t: (0, TAU), lambda a, t: k * (.030 * sst(0, .20, t) + (.150 + .045 * back(a)) * t ** .95), (fo := folds_of(g, 14, .070, (.09, .17), .25)), 61, .16, 40, 170, 40, (0, -.05), True); a, b = sheet(T, V, F, 1300, 'ashwool', 'lining', .008, w, hang=lambda V: cloth(at, V)); less(T, lambda V: V[:, 1] < .40); sk = on(a, b)
    furrows(T, sk, c0, fo, y0, .15, (.085, .080, .075)); [T.spot(sk(vec([math.sin(a), .12, math.cos(a)]) * [.6, 1, .6])[0], .045, SOOT, .75, .97) for a in np.linspace(0, TAU, 34)]
    for i in range(60): x = g.uniform(0, TAU); p, _ = sk(vec([math.sin(x), .08, math.cos(x)]) * [.8, 1, .8]); T.spot(p, g.uniform(.030, .070), SOOT if i % 3 else (.10, .055, .032), .88, .97, p + [0, g.uniform(.0, .22) * (i % 4 == 0) + g.uniform(0, .06), 0])
    for i in range(17): p, n = hit(ga if i < 8 else sk, q(.012, 1.50 - .058 * i, .6) if i < 8 else vec([.012 * k, y0 - .05 - .085 * (i - 8), 1.2]), (0, 0, -1)); button(T, p + n * .003, n, .0125, 'black', 'chest' if i < 4 else 'spine' if i < 8 else '*'); i > 7 and T.P[-1].update(W=w(T.P[-1]['V']), hang=True)
    for s in 'LR': shank(T, at, s, (.034 * k, .046 * k, .036 * k), 'ashwool'); shoe(T, at, s, 'boots', tall=.05, r=.040, toe=.052, long=.245, heel=.038, k=k * .96, tris=240, sole='boots', seed=7); buckle(T, at, s, k)
    # ---- the cape: a corn sack, slit, with a fringe of what was in it
    nu, nv = 72, 16; V = []; ny = q(0, 1.575, .0); tr = ga.tree
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1):
            a = i / nu * TAU; sx, cz = math.sin(a), math.cos(a); e = 1 - .10 * max(0, nz([[sx * 2, 0, cz * 2]], 2.2, 9)[0]) * t; r = (.068 + (.262 * abs(sx) ** 1.2 + (.150 if cz > 0 else .135) * (1 - abs(sx) ** 1.6)) * t ** .85 * e) * k; x, z = sx * r, ny[2] + cz * r - .030 * k * t; fall_ = (.012 + (.255 - .10 * abs(sx)) * t ** 1.7) * k + .012 * k * math.cos(a * 9 + 1) * t; y = ny[1] - fall_; h = tr.ray_cast(Vector((x, ny[1] + .02, z)), Vector((0, -1, 0)))[0]; y = max(y, h[1] + .016) if h and h[1] > y - .10 else y; V.append((x, y, z))
    V = vec(V); V[nu::nu + 1] = V[::nu + 1]; F = grid(None, nu, nv); wm = np.arange(len(V)); wm[nu::nu + 1] = wm[::nu + 1]; F = wm[F]; n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = F if n[:, 1].sum() > 0 else F[:, ::-1]; ff = np.unique(F); mp = np.full(len(V), -1); mp[ff] = np.arange(len(ff)); edge = V[-(nu + 1):-1].copy(); V, F = smooth(V[ff], mp[F], 2, .4), mp[F]
    for _ in range(2): Z = [tr.find_nearest(Vector(p)) for p in V]; D = vec([(vec(p) - vec(z[0])) @ vec(z[1]) for p, z in zip(V, Z)]); V = V + vec([vec(z[1]) for z in Z]) * np.maximum(0, .012 - D)[:, None] * (np.abs(D) < .07)[:, None]
    n = normals(V, F); hv = V + n * (.004 * nz(V, 14, 3) - .006 * np.abs(nz(V * [1, .6, 1], 9, 4)) + .0018 * nz(V, 60, 5, 2))[:, None]; wc = lambda V: (lambda a: share(T, V, chest=1 - a, armL=a * (V[:, 0] > 0), armR=a * (V[:, 0] <= 0)))(.62 * sst(.12 * k, .29 * k, np.abs(V[:, 0]))); cv, cf = sheet(T, hv, F, 900, 'grainsack', 'lining', .006, wc); ca = on(cv, cf); less(T, lambda V: np.hypot(V[:, 0], V[:, 2] - ny[2]) > .12 * k)
    for i in range(0, nu, 2): p, _ = ca(edge[i]); o = unit((p - ny) * [1, 0, 1]); T.straw(p + o * .004 + [0, .008, 0], o * .30 - UP, 4, .135, .0066, bone='*', open_=.14, droop=.1, r=.012, seg=1); T.P[-1]['W'] = np.repeat(wc(p[None]), len(T.P[-1]['V']), 0)
    for i in range(0, nu, 6): T.stitches([ca(edge[i] + (ny - edge[i]) * .10)[0], ca(edge[(i + 2) % nu] + (ny - edge[(i + 2) % nu]) * .10)[0]], ca, 1, .036, .0042, bone='*'); T.P[-1]['W'] = np.repeat(wc(T.P[-1]['V'].mean(0)[None]), len(T.P[-1]['V']), 0)
    for i in range(9): p, _ = ca(edge[g.integers(nu)] + [0, .05, 0]); T.spot(p, g.uniform(.03, .06), (.14, .09, .055), .5, .9, p + g.normal(0, .06, 3))
    # ---- collar and bands: white once
    a = np.linspace(0, TAU, 25); V = np.concatenate([vec([q(math.sin(x) * r, 1.565 + y + .012 * math.cos(x), .010 + math.cos(x) * r) for x in a]) for r, y in ((.066, -.030), (.067, .032), (.0705, .036), (.0725, .026), (.074, -.030))]); T.add(backed(V, grid(None, 24, 4)), 'linen', bone='neck'); T.spot(q(0, 1.60, .01), .085 * k, (.30, .20, .12), .55, .9)
    for m in (-1, 1): X = [ca(q(m * .017 + m * .010 * i / 3, 1.555 - .040 * i, .4))[0] + [0, 0, .012] for i in range(4)]; tab(T, X, .030 * k, 'linen', lambda V: share(T, V, neck=.5, chest=.5), sewn=True); T.spot(X[3], .035, (.30, .20, .12), .6, .9)
    # ---- the stole: it lies on him, chest, belly and knees
    three = [ca, ga, sk]
    def front(x, y): c = [o.tree.ray_cast(Vector((x, y, 2.)), Vector((0, 0, -1)))[0] for o in three]; z = max([h[2] for h in c if h], default=None); return z
    for m in (-1, 1):
        Y = np.linspace(q(0, 1.530, 0)[1], .66, 18); X = m * k * np.interp(Y, [.66, hip, q(0, 1.40, 0)[1], q(0, 1.535, 0)[1]], [.112, .070, .078, .084]); Z = vec([front(x, y) or 0 for x, y in zip(X, Y)]); Z = np.maximum(Z, np.convolve(np.r_[Z[:1], Z, Z[-1:]], [.25, .5, .25], 'valid')) ; wy = q(0, 1.078, 0)[1]; up = Y > wy; Z[up] = taut(Y[up], Z[up]); up = Y < wy + .06; Z[up] = taut(Y[up], Z[up]); Z = Z + .003 * np.sin(np.arange(18) * 1.3); P = [q(m * .070, 1.592, -.040), q(m * .080, 1.578, .030)] + [vec([x, y, z + .010]) for x, y, z in zip(X, Y, Z)]; P[1:3] = [ca(P[1])[0] + [0, .012, .002], (P[2] + P[3]) / 2]; tab(T, P, .072 * k, 'linen', w, True); e = P[-1]
        for i, y in enumerate((.05, .075)): T.spot(e + [-.036 * k, y, .0], .008, (.16, .025, .020), 1, .8, e + [.036 * k, y, .0])
        for i in range(3):                                                 # sheaves, worked in brown thread
            c = P[-4 - 3 * i] + [0, 0, .004]
            for u in (-.6, -.3, 0, .3, .6): T.spot(c + [0, -.012, 0], .0050, (.21, .115, .045), .95, .8, c + vec([u * .045, .060 - abs(u) * .018, 0]) * k); T.spot(c + [0, -.012, 0], .0045, (.21, .115, .045), .95, .8, c + vec([u * .035, -.046, 0]) * k)
            T.spot(c + [-.018, -.010, 0], .006, (.16, .025, .020), 1, .8, c + [.018, -.010, 0])
        T.straw(e + [0, .004, 0], (0, -1, .1), 20, .12, .006, bone='*', open_=.06, droop=0, r=.022, curl=.03); f_ = T.P[-1]; f_['V'][:, 0] = e[0] + (f_['V'][:, 0] - e[0]) * 1.4; f_['W'] = w(f_['V']); f_['hang'] = True
        for i in range(5): o = P[-1 - g.integers(7)] + [g.uniform(-.03, .03), 0, 0]; T.spot(o, g.uniform(.008, .02), DRY, .7, .8, o - [0, g.uniform(.02, .10), 0])
    # ---- a rope round the middle, two ends with a knot in each
    A = np.linspace(0, TAU, 25); yb = q(0, 1.078, 0)[1]; P = [c0 * [1, 0, 1] + [math.sin(x) * r, yb - .020 * k * math.cos(x), math.cos(x) * r] for x, r in zip(A, [max(R0(x) + .024, float(np.linalg.norm((hit(sk, vec([c0[0] + math.sin(x), y0 - .03, c0[2] + math.cos(x)]), (-math.sin(x), 0, -math.cos(x)))[0] - c0) * [1, 0, 1])) + .018) + .020 * math.exp(-(((x + math.pi) % TAU - math.pi) / .95) ** 4) for x in A])]
    for i in (0, 1): T.rope([p + [0, (i - .5) * .026, 0] for p in P], .0145, 'hips', n=4, k=1)
    kn = P[3] + [0, 0, .012]; T.add(lump((.030, .034, .026), g, kn, .10, 1), 'rope', bone='hips')
    for i, l in enumerate((.42, .60)): X = [kn] + [vec([kn[0] + .020 * i + .03 * t, kn[1] - l * t, (front(kn[0] + .02 * i + .03 * t, kn[1] - l * t) or kn[2]) + .012]) for t in np.linspace(.12, 1., 9)]; Zr = taut([x[1] for x in X], [x[2] for x in X]); X = [vec([x[0], x[1], z + .004]) for x, z in zip(X, Zr)]; T.rope(X, .0125, '*', n=4, k=1); T.P[-1].update(W=w(T.P[-1]['V']), hang=True); T.add(lump((.018, .022, .018), g, X[-1], .1, 1), 'rope', bone='*'); T.P[-1].update(W=w(T.P[-1]['V']), hang=True); T.straw(X[-1], -UP, 6, .06, .005, bone='*', open_=.2, r=.006); T.P[-1].update(W=w(T.P[-1]['V']), hang=True)
    # ---- the face: sewn shut above, torn open below
    kf = 1.46; maw = lambda C, p: (C.cap(p(0, -.066, .085), p(0, -.118, .078), .024 * kf, .019 * kf, .006, -1, 'head'), C.cap(p(0, -.060, .060), p(0, -.112, .050), .022 * kf, .018 * kf, .006, -1, 'head')); p, fa, fm = mask(T, at, 'feedsack', kf, .100, .034, 33, 1250, maw, mouth=1.9, nose=1.7, eyes=0, gaunt=1.25, ears=(0, 0), brow=1.35, jaw=1.0, long=1.10, crinkle=1.15, neck=(.052, .050)); teeth(T, p, kf, 1.9, n=6, gone_=.15, long=1.7); T.spot(p(0, -.066, .066), .024 * kf, (.020, .010, .009), 1, .6, p(0, -.118, .062)); T.spot(p(0, -.066, .088), .030 * kf, (.13, .06, .038), .45, .8, p(0, -.120, .082))
    for m in (-1, 1):
        for a_, b_ in ((.019, .013), (.019, -.013)): c1, c2 = hit(fa, p(m * .031 - a_, -.001 - b_, .2), (0, 0, -1)), hit(fa, p(m * .031 + a_, -.001 + b_, .2), (0, 0, -1)); mid = hit(fa, p(m * .031, -.001, .2), (0, 0, -1)); T.add(tube([c1[0] - [0, 0, .004], c1[0] * .7 + mid[0] * .3 + [0, 0, .007], mid[0] + [0, 0, .007], c2[0] * .7 + mid[0] * .3 + [0, 0, .007], c2[0] - [0, 0, .004]], .0040 * kf, 4, cap=False), 'black', bone='head')
        T.spot(hit(fa, p(m * .031, -.001, .2), (0, 0, -1))[0], .019 * kf, (.12, .06, .045), .75, .8); run(T, fa, p(m * .034, -.012, .09), .075 * kf, .0055 * kf, DRY, .9, .025, .6, .003)
        a = np.linspace(0, TAU, 17); rim = p(m * .034, -.012, .108); T.add(tube([rim + vec([math.cos(x) * .0245, math.sin(x) * .0215, -.006 * abs(math.cos(x) * m + .0) + .002]) * kf for x in a], .0030 * kf, 4, cap=False), 'iron', bone='head'); T.add(tube([rim + vec([m * .0245, .004, -.006]) * kf, p(m * .078, -.002, .050), p(m * .082, -.004, .0)], .0028 * kf, 4), 'iron', bone='head')
    T.add(tube(spline([p(-.010, -.010, .110), p(0, -.003, .116), p(.010, -.010, .110)], 2), .0030 * kf, 4), 'iron', bone='head')
    for i in range(15): x = 1.05 + (TAU - 2.1) * i / 14; o = vec([math.sin(x), 0, math.cos(x)]); T.straw(p(o[0] * .072, .020, o[2] * .088), o * .35 - UP, 7, .22 if 3 < i < 11 else .16, .0066, bone='head', open_=.13, droop=.1, r=.011, seg=1)
    # ---- the mitre: two leaves of plait on a hoop, packed with straw, and six lights
    c = p(0, .070, -.012); tl = turn((-7, 0, -3)); pl = lambda V: np.asarray(V, float) @ tl.T + c; r0 = .096 * kf; H = .60
    for m in (1, -1):
        nu, nv = 60, 90; V, UV = [], []
        for j in range(nv + 1): t = j / nv; A = 1.40 * (1 - np.clip((t - .42) / .585, 0, 1) ** 1.35); r = r0 * (1.00 + .26 * sst(0, .55, t)); a = np.linspace(-A, A, nu + 1); z = r * 1.10 * np.cos(a) * (1 - .62 * t ** 1.5); V.append(np.column_stack([np.sin(a) * r, np.full(nu + 1, t * H), m * (z + .004)])); UV.append(np.column_stack([a * r, np.full(nu + 1, t * H)]))
        V, UV = np.concatenate(V), np.concatenate(UV); F = grid(None, nu, nv); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = F if n[:, 2].sum() * m > 0 else F[:, ::-1]; v, f = plaited(T, pl(V), F, .05, .008, 330, at_=UV); T.add((lambda x, y: (x, y[:, ::-1], None))(*thin(v - tl @ [0, 0, m * .012], f, 90)), 'pit', bone='head')
        B = [pl(V[j * (nu + 1) + (0 if s_ < 0 else nu)]) for s_, js in ((-1, range(0, nv + 1, 9)), (1, range(nv - 9, -1, -9))) for j in js]; T.add(tube(B, .0125, 5), 'plait', bone='head')
    T.straw(pl([0, .30, 0]), tl @ [0, 1, 0], 34, .30, .0085, bone='head', open_=.20, droop=.15, r=.032, curl=.10); T.straw(pl([0, .42, 0]), tl @ [0, 1, 0], 14, .22, .0080, bone='head', open_=.40, droop=.7, r=.020, curl=.12); T.add(tube([pl([0, y, 0]) for y in (.02, .22, .38, .46)], [.115, .115, .070, .02], 8, flat=.70, shape=lambda a, i: 1 + .12 * math.cos(4 * a + i)), 'straw', bone='head'); CF.skull(T, pl([0, .205, r0 * 1.20]), .070, (6, 4, -6), 'head', tris=300); [corn(T, pl([m * .035, .150, r0 * 1.22]), tl @ [m * .80, 1, .10], .24, .016, 'head', .05) for m in (-1, 1)]
    a = np.linspace(0, TAU, 25); [T.add(tube([pl([math.sin(x) * r0 * z, y, math.cos(x) * r0 * z * 1.08]) for x in a], r, 6, twist=8, shape=lambda a, i: 1 + .12 * math.cos(3 * a)), 'plait', bone='head') for z, y, r in ((1.12, .020, .018), (1.33, .004, .017))]; n0 = len(T.P)
    for i, x in enumerate((-1.10, -.55, .55, 1.10, 2.05, -2.05)): o = pl([math.sin(x) * r0 * 1.36, .018, math.cos(x) * r0 * 1.36 * 1.08]); light(T, o, .0180, (.12, .080, .095, .14, .08, .11)[i]); T.spot(o - [0, .02, 0], .018, (.62, .54, .40), .6, .5, o - [0, g.uniform(.04, .09), 0])
    for m in (-1, 1): x = [pl([m * .055, .02, -r0 * 1.18]), pl([m * .062, -.06, -r0 * 1.30]), pl([m * .070, -.19, -r0 * 1.28]), pl([m * .085, -.33, -r0 * 1.40])]; tab(T, spline(x, 2), .050, 'oxblood', None, False, 'head', (0, 0, -1))
    # ---- the book
    n0 = len(T.P); h = at['handL'] + unit(at['handL'] - at['foreL']) * .09; n = unit([-.25, .75, -.6]); u = unit(np.cross(n, [0, 0, 1.])); v = np.cross(u, n); O = h + n * .030; book(T, O, u, v, n, 'handL'); strawhand(T, at, 'L', 1.45, (h - n * .012, u), l=.15, loose=0)
    # ---- the crook, and who hangs from it
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .06; d = unit([-.04, 1, .12]); P = spline([h - d * 1.10, h - d * .45 + [.012, 0, .008], h + d * .20 - [.012, 0, 0], h + d * .85], 3); T.add(tube(P, np.linspace(.023, .021, len(P)) * (1 + g.normal(0, .05, len(P))), 8), 'ash_pole', bone='handR'); T.add(tube([P[0] - d * .012, P[0] + d * .07], [.020, .027], 7), 'iron', bone='handR'); b = h + d * .85; C_ = spline([b - d * .08, b, b + d * .26 + [-.02, 0, 0], b + d * .42 + [.12, 0, .03], b + d * .32 + [.27, 0, .06], b + d * .10 + [.28, 0, .06], b + d * .04 + [.16, 0, .04]], 4); T.add(tube(C_, np.r_[.030, np.linspace(.044, .020, len(C_) - 1)], 9, twist=7, shape=lambda a, i: 1 + .14 * math.cos(3 * a)), 'plait', bone='handR'); [T.coil(b + d * t, d, .044, 2, .009, bone='handR', stuff='sateen' if t > 0 else 'rope') for t in (-.05, .06)]; T.straw(C_[-1], C_[-1] - C_[-2], 10, .10, .006, bone='handR', open_=.3, r=.010); favour(T, b + d * .06 + [0, 0, .045], (0, 0, 1), 1.0, 'handR', .24, ears=())
    e = C_[-3] - UP * .018; T.more = {'hng1': ('handR', tuple(e)), 'hng2': ('hng1', tuple(e - UP * .13))}
    for i in range(3): link(T, e - UP * (.018 + .044 * i), UP, [1, 0, 0] if i % 2 else [0, 0, 1], .017, .0052, 'hng1')
    CF.skull(T, e - UP * .225, .088, (8, 24, 5), 'hng2', tris=420); T.spot(e - UP * .20 + [0, 0, .06], .05, BLOOD, .75, .4, e - UP * .32 + [0, 0, .05]); strawhand(T, at, 'R', 1.50, (h, d), l=.15, loose=0); lean(T, n0, .5, ('rope', 'sateen')); o, n = ca(q(.105, 1.42, .4)); favour(T, o + n * .010, n, 1.1, 'chest', .16)
    T.straw(q(0, 1.60, .0), (0, .7, .1), 14, .10, .006, bone='neck', open_=.9, droop=.9, r=.05, curl=.1); return T


def tab(T, P, w, stuff, W=None, hang=False, bone='*', up=(0, 0, 1), t=.006, sewn=False):
    """A strip of cloth along points, a finger thick, soft at its edges; it looks towards up. sewn: nobody sees its back."""
    P = np.array(P, float); D = np.gradient(P, axis=0); N = []
    for d in D: d = unit(d); n = np.array(up, float); n = n - d * (n @ d); N.append(unit(n))
    N = np.array(N); S = np.cross(D / np.linalg.norm(D, axis=1, keepdims=True), N); V = np.array([p + s * w * x + n * y for p, s, n in zip(P, S, N) for x, y in ((-.5, -.004), (-.47, t), (0, t * 1.5), (.47, t), (.5, -.004))]); F = grid(None, 4, len(P) - 1); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ N[0] > 0 else F[:, ::-1]; m = len(V); r = 5 * (len(P) - 1); X, G = (V, F) if sewn else (np.vstack([V, V]), np.vstack([F, F[:, ::-1] + m])); T.add((X, G, None), stuff, bone=bone, W=None if W is None else W(X)); T.P[-1]['hang'] = hang
def buckle(T, at, s, k):
    m = 1 if s == 'L' else -1; h = at['foot' + s]; f = np.array([math.sin(.16) * m, 0, math.cos(.16)]); x = np.array([f[2], 0, -f[0]]); c = h * [1, 0, 1] + (f * .062 + UP * .108) * k; u = unit(UP * .75 - f * .55); T.add(tube([c + (x * a + u * b) * k for a, b in ((-.022, -.018), (.022, -.018), (.022, .018), (-.022, .018), (-.022, -.018))], .0045 * k, 4), 'iron', bone='foot' + s)
def book(T, o, u, v, n, bone):
    """Open, two lifted leaves, thick with damp. o: the middle of its back; u: across, v: along the lines, n: what looks at the reader."""
    g = T.g
    for s in (-1, 1):
        T.add(board(o + u * s * .088 - v * .195 - n * .006, o + u * s * .088 + v * .195 - n * .006, .176, .014, g, n - u * s * .16), 'hide', bone=bone); X = np.linspace(0, 1, 6); Z = .012 + .034 * np.sin(np.minimum(1, X * 1.6) * math.pi * .62) * (1 - .55 * X); V = np.array([o + u * s * x * .164 + v * y * .18 + n * (z if top else .004) for top in (1, 0) for y in (-1, 1) for x, z in zip(X, Z)]); F = []
        for i in range(5): F += [(i, i + 1, i + 6), (i + 1, i + 7, i + 6), (i, i + 12, i + 1), (i + 1, i + 12, i + 13), (i + 6, i + 7, i + 18), (i + 7, i + 19, i + 18)]
        F += [(5, 17, 11), (11, 17, 23)]; F = np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); T.add((V, F if c @ n > 0 else F[:, ::-1], None), 'page', bone=bone)
        for i in range(6): y = .150 - .058 * i; a, b = o + u * s * .030 + v * y + n * .040, o + u * s * (.145 - .03 * (i == 5)) + v * y + n * .026; T.spot(a, .0070, (.10, .070, .050), .8, .9, b)
        for y in (-1, 1): [T.spot(o + u * s * .02 + v * y * .182 + n * (.010 + .010 * i), .0022, (.25, .18, .11), .8, .9, o + u * s * .16 + v * y * .182 + n * (.008 + .007 * i)) for i in range(3)]
    T.add(tube([o - v * .197 - n * .012, o + v * .197 - n * .012], .017, 6, flat=.6), 'hide', bone=bone)
    for s, a in ((1, 38), (-1, 62)): X = np.linspace(0, 1, 5); r = math.radians(a); L = [o + n * .036 + (u * s * math.cos(r + .5 * x) + n * math.sin(r + .5 * x)) * .150 * x for x in X]; V = np.array([p + v * y for y in (-.176, .176) for p in L]); T.add(backed(V, grid(None, 4, 1)), 'page', bone=bone)
    T.spot(o + u * .10 + v * .04 + n * .035, .040, (.30, .020, .014), .85, .4, o + u * .13 - v * .10 + n * .03); T.spot(o - u * .06 - v * .09 + n * .04, .022, BLOOD, .8, .4)
