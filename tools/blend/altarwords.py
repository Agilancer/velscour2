"""The words the Altar Beneath the Meat is said in: masonry that has become teeth, gum that holds it, ribs, vertebrae, veins, eyes behind lids, mouths, candles stuck in fat.
Everything living is pressed from one lump (flesh.Clay) so that it has no seams; stone, bone and wax are set into it and never float. altar.py builds with it, altarfolk.py and altarbeasts.py too.

Lightness (the picture, not the light): flank .12-.30, gum .25-.34, tallow .47, stone .30-.40, bone .34-.42. Red ('shed') only where something has just been bitten."""
from atelier import *
from flesh import *
V3 = lambda *p: np.array(p, float)


def skinned(T, C, stuff, tris, rough=None, bone=None, keep=None, W=None, soft=.016):
    """What is on the bench becomes a skin of `tris` triangles, with the finer one as its light and shade. Gives back (points, triangles) of the thin one: to lay veins and stitches on."""
    V, F, N = C.skin(rough); v, f = fewer(V, F, tris, None if keep is None else keep(V)); T.add((v, f, None), stuff, bone=bone, fine=(V, N), W=C.weights(v, soft) if W else None); T.P[-1]['full'] = (V, F); return v, f
def meaty(seed=1, big=.030, small=.010, f=1.6, wrinkle=0.):
    """How flesh in bulk is uneven: slack bundles, then the grain. All in metres outwards."""
    def go(V, N): h = big * nz(V * [1.6, .7, 1.6], f, seed) + small * nz(V * [2.2, .8, 2.2], f * 4, seed + 1) + small * .45 * nz(V, f * 13, seed + 2, 2); return h - wrinkle * np.abs(nz(V * [.7, 1.5, .7], f * 3.2, seed + 4)) if wrinkle else h
    return go
def block(T, c, size, rot=(0, 0, 0), stuff='chapel', bev=.028, nick=.010, bone=None):
    """A hewn stone: every edge knocked, no two alike. 44 triangles."""
    g = T.g; h = np.array(size, float) / 2; b = min(bev, h.min() * .45); V, ix = [], {}
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                for a in range(3): p = np.array([sx, sy, sz]) * (h - b * (1 + .9 * g.uniform(-.6, 1) * (g.uniform() < .55))); p[a] = [sx, sy, sz][a] * h[a]; ix[sx, sy, sz, a] = len(V); V.append(p + g.normal(0, nick, 3))
    F = []; q = lambda *k: F.extend([(k[0], k[1], k[2]), (k[0], k[2], k[3])])
    for a in range(3):
        u, v = (a + 1) % 3, (a + 2) % 3
        for s in (-1, 1):
            K = [];
            for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1)): e = [0, 0, 0]; e[a], e[u], e[v] = s, x, y; K.append(ix[(*e, a)])
            q(*(K if s > 0 else K[::-1]))
        for x in (-1, 1):                                                   # the knocked edges, which run along a
            for y in (-1, 1):
                e0, e1 = [0, 0, 0], [0, 0, 0]; e0[a], e0[u], e0[v] = -1, x, y; e1[a], e1[u], e1[v] = 1, x, y; K = [ix[(*e0, u)], ix[(*e1, u)], ix[(*e1, v)], ix[(*e0, v)]]; q(*(K if x * y > 0 else K[::-1]))
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1): t = (ix[sx, sy, sz, 0], ix[sx, sy, sz, 1], ix[sx, sy, sz, 2]); F.append(t if sx * sy * sz > 0 else t[::-1])
    V = np.array(V); F = np.array(F); return T.add((V @ turn(rot).T + np.array(c, float), F, None), stuff, bone=bone)
def courses(T, x0, x1, y0, y1, z, deep=.34, h=.34, l=.62, keep=None, stuff='chapel', jut=.02, bone=None):
    """Ashlar in courses in the plane of a wall. keep(x, y): 0 to 1, how much of the stone there is still seen; what is quite swallowed is not built."""
    g = T.g; n = max(1, round((y1 - y0) / h)); H = (y1 - y0) / n; k = 0
    for j in range(n):
        x = x0 - (l * .5 if j % 2 else 0)
        while x < x1 - .02:
            w = l * g.uniform(.78, 1.22); a, b = max(x, x0), min(x + w, x1); x += w
            if b - a < .12: continue
            c = np.array([(a + b) / 2, y0 + H * (j + .5)]); s = 1. if keep is None else keep(*c)
            if g.uniform() > s: continue
            block(T, (c[0], c[1], z - deep / 2 + g.normal(0, jut) - (1 - s) * .05), (b - a - .014, H - .014, deep), g.normal(0, .5 + 2.4 * (1 - s), 3), stuff, bone=bone); k += 1
    return k
def tooth(T, p, d, l, w, t=None, stuff='molar', bone=None, bend=.10, blunt=.45, side=None, n=7):
    """One tooth out of p along d: a root that is thicker than the neck, a crown that has been used. blunt 0: a fang, 1: a grinder."""
    p, d = np.array(p, float), unit(d); s = unit(np.cross(d, [.2, .3, 1.] if side is None else side)); q = np.cross(d, s); t = t or w * .8; e = q * bend * l * T.g.uniform(.4, 1.3); R = np.array([.62, .92, 1., .94, .80, .30 + .45 * blunt]); y = np.array([-.22, .02, .30, .62, .88, 1.]); P = [p + d * l * a + e * a * a for a in y]; V = []; a = np.linspace(0, TAU, n + 1)[:-1]
    for k, r in zip(P, R): V += [k + s * math.cos(x) * w / 2 * r + q * math.sin(x) * t / 2 * r for x in a]
    V.append(P[-1] + d * l * .02 * (1 - blunt) + d * w * .05); m = len(P); F = [f for i in range(m - 1) for j in range(n) for b in [(j + 1) % n] for f in ((i * n + j, i * n + b, i * n + n + j), (i * n + b, i * n + n + b, i * n + n + j))] + [((m - 1) * n + j, (m - 1) * n + (j + 1) % n, m * n) for j in range(n)]; V = np.array(V); F = np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ (V[F[0]].mean(0) - P[0]) > 0 else F[:, ::-1]; return T.add((V, F, None), stuff, bone=bone)
def rib(T, P, w=.10, t=.055, stuff='oldbone', bone=None, k=4, n=8, tip=.35, head=1.25):
    """A rib along P: flat, thick at the back, thin at the breast."""
    P = spline(P, k); m = len(P); a = np.linspace(0, 1, m); R = w / 2 * np.interp(a, [0, .06, .2, .8, 1.], [head, head * .95, 1., .92, tip]); return T.add(tube(P, R, n, flat=t / w, shape=lambda x, i: 1 + .05 * math.cos(2 * x + i)), stuff, bone=bone)
def vertebra(T, c, d, r=.2, back=(0, 0, -1), h=None, stuff='oldbone', bone=None, wings=1., spike=1.):
    """One bone of a spine: the drum, dished in the middle; two wings; the spike one counts them by. About 150 triangles."""
    c, d = np.array(c, float), unit(d); b = np.array(back, float); b = unit(b - d * (b @ d)); s = np.cross(d, b); h = h or r * .9; T.add(tube([c + d * h * y for y in (-.5, -.38, 0, .38, .5)], np.array([.90, 1.04, .80, 1.04, .90]) * r, 11, shape=lambda x, i: 1 + .05 * math.cos(3 * x + i)), stuff, bone=bone)
    T.add(tube([c + b * r * .5, c + b * r * 1.25 - d * h * .10, c + b * r * (1.25 + .75 * spike) - d * h * .42], np.array([.42, .30, .15]) * r, 6, flat=.6), stuff, bone=bone); [T.add(tube([c + b * r * .35 + s * x * r * .5, c + b * r * .5 + s * x * r * (1. + .35 * wings), c + b * r * .62 + s * x * r * (1. + .85 * wings) + d * h * .12], np.array([.34, .26, .17]) * r, 6, flat=.7), stuff, bone=bone) for x in (-1, 1) if wings]
from stuffs_altar import OURS
def wound(T):
    """Every piece wound one way round, and outwards. The game draws one side only: a knocked edge that lies inside out is a slit one looks through, and a stone made of six cards. (An open sheet goes with the larger part of it.)"""
    turned = 0
    for p in T.P:
        V, F = np.asarray(p['V'], float), np.asarray(p['F']).copy(); m = len(F)
        if m < 2: continue
        w = np.unique(np.round(V, 5), axis=0, return_inverse=True)[1].ravel()[F]; e = np.concatenate([w[:, [0, 1]], w[:, [1, 2]], w[:, [2, 0]]]); who = np.tile(np.arange(m), 3); good = e[:, 0] != e[:, 1]; e, who = e[good], who[good]; up = e[:, 0] < e[:, 1]; k = np.sort(e, 1) @ np.array([int(w.max()) + 1, 1])
        o = np.argsort(k, kind='stable'); who, up, k = who[o], up[o], k[o]; at, n = np.unique(k, return_index=True, return_counts=True)[1:]; near = [[] for _ in range(m)]; rim = np.bincount(who[at[n == 1]], minlength=m)
        for i in at[n == 2].tolist(): x, y, q = int(who[i]), int(who[i + 1]), bool(up[i] == up[i + 1]); near[x].append((y, q)); near[y].append((x, q))
        flip = np.full(m, -1)
        for c in range(m):
            if flip[c] >= 0: continue
            flip[c] = 0; g = [c]
            for x in g:
                for y, q in near[x]:
                    if flip[y] < 0: flip[y] = flip[x] ^ q; g.append(y)
            if len(g) < 2: continue
            g = np.array(g); h = flip[g] == 1; f = np.where(h[:, None], F[g][:, ::-1], F[g]); mid = V[f].mean((0, 1)); vol = np.einsum('ij,ij->i', V[f[:, 0]] - mid, np.cross(V[f[:, 1]] - mid, V[f[:, 2]] - mid)).sum()
            if (vol < 0) if rim[g].sum() == 0 else h.mean() > .5: flip[g] = 1 - flip[g]
        h = flip == 1; F[h] = F[h][:, ::-1]; p['F'] = F; turned += int(h.sum())
    if turned: print('WOUND', T.name, turned, 'of', sum(len(p['F']) for p in T.P))
    return T
def worded(f):
    """What a book of ours has made, with our own stuffs on it."""
    def made():
        T = wound(f())
        for p in T.P: p['stuff'] = OURS.get(p['stuff'], p['stuff'])
        return T
    return made
def vessel(T, V, F, P, r=.022, stuff='vein', bone=None, sink=.35, k=5, taper=.4, n=6, W=None):
    """A vein that lies on a skin along P, half sunk into it."""
    ask = on(V, F); Q = np.array([(lambda c, m: c + m * r * (1 - sink * 2))(*ask(p)) for p in spline(P, k)]); R = r * np.linspace(1, taper, len(Q)) * (1 + .16 * np.sin(np.arange(len(Q)) * 1.9)); m = tube(Q, R, n); T.add(m, stuff, bone=bone, W=None if W is None else W(m[0])); return Q
def wander(g, a, b, n=6, off=.18, plane=(1, 1, 0)):
    """A way from a to b that does not go straight."""
    a, b = np.array(a, float), np.array(b, float); q = np.linspace(0, 1, n)[:, None]; return a + (b - a) * q + g.normal(0, off * np.linalg.norm(b - a) / n * 1.6, (n, 3)) * np.array(plane) * np.sin(q * math.pi)
def eye(T, p, d, r=.06, open_=.8, bone=None, look=(0, 0), lids='gum', pupil=.42, slit=False, blood=0, up=UP, k=1.):
    """An eye in its lids: p the middle of the ball, d where it looks. open_ 0: shut, and one sees the ball under the lid."""
    p, d = np.array(p, float), unit(d); x = np.cross(np.array(up, float), d); x = unit(x if np.linalg.norm(x) > .1 else np.cross([.3, 0, 1.], d)); u = np.cross(d, x); m = lump(r, T.g, p, 0, 2 if r > .05 else 1); T.add(m, 'eyewhite' if open_ > .08 else lids, bone=bone)
    if open_ > .08:
        g = unit(d + x * look[0] + u * look[1]); R = towards([0, 0, 1], g); disc = lambda q, z, n: many([(np.array([[math.cos(a) * q * r, math.sin(a) * q * r, math.sqrt(max(0, 1 - q * q)) * r + z * r] for a in np.linspace(0, TAU, n + 1)[:-1]] + [[0, 0, r * (1.03 + z)]]) @ R.T + p, np.array([(i, (i + 1) % n, n) for i in range(n)]), None)]); T.add(disc(.58, .015, 12), 'iris', bone=bone); T.add(disc(pupil * .58, .035, 8), 'pupil', bone=bone)
    for s in (1, -1):                                                      # two lids, each a quarter of a rind, thick at the edge
        a0 = (open_ * 34 + 4) * s if open_ > .08 else 1.5 * s; V = []
        for j, (th, q) in enumerate(((a0, 1.06), (a0 + 3 * s, 1.20), (a0 + 26 * s, 1.24), (62 * s, 1.20), (92 * s, 1.06))):
            for i in range(9): f = math.radians(-88 + 176 * i / 8); t = math.radians(th * (math.cos(f) ** .6 if j < 2 else 1) + (0 if j > 1 else (1 - math.cos(f) ** .6) * 2 * s)); V.append(p + (x * math.sin(f) * math.cos(t) + u * math.sin(t) + d * math.cos(f) * math.cos(t)) * r * q * k)
        F = grid(None, 8, 4); c = np.cross(np.array(V[F[10][1]]) - V[F[10][0]], np.array(V[F[10][2]]) - V[F[10][0]]); F = F if c @ (np.array(V[F[10][0]]) - p) > 0 else F[:, ::-1]; T.add(backed(np.array(V), F), lids, bone=bone)
def maw(C, c, R, w=.3, h=.12, deep=.25, lip=.045, op=1, bone=None):
    """A mouth pressed into the clay at c: lips all round, and a hole. R: rows across, up, out."""
    R = np.array(R, float); a = np.linspace(0, TAU, 15); P = [np.array(c, float) + R[0] * math.cos(x) * w / 2 + R[1] * math.sin(x) * h / 2 * (1 - .25 * abs(math.cos(x))) + R[2] * (.02 - .10 * w * math.cos(x) ** 2) for x in a]; C.path(P, lip, .030, bone=bone, n=1); C.egg(np.array(c, float) - R[2] * deep * .30, (w * .50, h * .52, deep), R, .012, -1, bone); return R
def bite(T, c, R, w=.3, h=.12, n=8, l=.07, bone=None, stuff='molar', deep=.03, gone=.12, blunt=.6, rows=(1, -1), tongue=True, back=True, lick=.3):
    """The teeth, the tongue and the dark for a mouth that maw() has made."""
    R = np.array(R, float); c = np.array(c, float); g = T.g
    for s in rows:
        for i in range(n):
            if g.uniform() < gone: continue
            x = (i + .5) / n * 2 - 1; y = math.sqrt(max(0, 1 - x * x * .92)); p = c + R[0] * x * w * .47 + R[1] * s * h * .52 * y - R[2] * (deep + .10 * w * x * x); tooth(T, p, -R[1] * s + R[2] * g.normal(0, .10) + R[0] * g.normal(0, .08), l * g.uniform(.75, 1.2), w / n * .98 * 1.0, stuff=stuff, bone=bone, blunt=blunt * g.uniform(.5, 1.3), side=R[2], n=6)
    if tongue: P = [c - R[2] * deep * 5 - R[1] * h * .15, c - R[2] * deep * 1.2 - R[1] * h * .12, c + R[2] * w * lick * .5 - R[1] * h * .20, c + R[2] * w * lick - R[1] * h * .55]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 10), [0, .4, .8, 1.], [w * .20, w * .23, w * .17, w * .05]), 9, flat=.42, shape=lambda a, i: 1 - .16 * max(0, math.sin(a)) ** 8), 'gum', bone=bone)
def taper(T, p, r=.030, h=.22, lit=True, bone=None, drip=3):
    """A candle, and what has run down it. The flame is the game's (kit.lamps, wicks.js)."""
    p = np.array(p, float); g = T.g; a = np.array([g.normal(0, .02), 1, g.normal(0, .02)]); T.add(tube([p - UP * r, p + a * h * .15, p + a * h * .6, p + a * h * .93, p + a * h], np.array([1.12, 1.02, .97, .98, .72]) * r, 8, shape=lambda x, i: 1 + .07 * math.cos(3 * x + i * 1.3)), 'taper', bone=bone); T.add(tube([p + a * h * .97, p + a * (h + r * .7)], r * .10, 4), 'pupil', bone=bone)
    for _ in range(drip): x = g.uniform(0, TAU); o = V3(math.cos(x), 0, math.sin(x)) * r; T.add(tube([p + a * h * .96 + o * .85, p + a * h * g.uniform(.5, .75) + o * 1.05, p + a * h * g.uniform(.1, .4) + o * 1.12], [r * .16, r * .22, r * .26], 5), 'taper', bone=bone)
    return p + a * (h + r * .8)
def gut(T, P, r=.05, stuff='gum', bone=None, k=5, n=8, seed=0): P = spline(P, k); return T.add(tube(P, r, n, shape=lambda a, i: 1 + .15 * math.sin(i * 1.55 + seed) + .06 * math.cos(2 * a + i)), stuff, bone=bone)
def web(T, A, B, sag=.10, stuff='gum', nu=8, nv=4, bone=None, d=(0, 0, 1), holes=0, thick=.012):
    """Skin stretched between two lines, a little hollow."""
    A, B = spline(A, 4), spline(B, 4); pick = lambda L, t: np.array([np.interp(t, np.linspace(0, 1, len(L)), L[:, i]) for i in range(3)]); V = np.array([pick(A, i / nu) * (1 - j / nv) + pick(B, i / nu) * (j / nv) - np.array(d, float) * sag * math.sin(j / nv * math.pi) * (.6 + .4 * math.sin(i / nu * math.pi)) for j in range(nv + 1) for i in range(nu + 1)]); F = grid(None, nu, nv); return T.add((np.vstack([V, V + np.array(d, float) * thick]), np.vstack([F, F[:, ::-1] + len(V)]), None), stuff, bone=bone)
def outward(T, least=1e-7):
    """Whatever is closed and lies inside out (its volume is less than nothing) is turned: who is drawn from one side only (two=0) would be lit from the wrong one. Sheets, and what is meant to be looked into (pit, maw), stay as they are."""
    for p in T.P:
        if p['stuff'] in ('pit', 'maw') or len(p['F']) < 4 or 'like' in p: continue
        V = p['V'] - p['V'].mean(0); F = p['F']; v = np.einsum('ij,ij->i', V[F[:, 0]], np.cross(V[F[:, 1]], V[F[:, 2]])).sum() / 6
        if v < -least: p['F'] = F[:, ::-1].copy()
    return T
def pelt(T, x0, y0, z0, h=1.8, w=.62, seed=1, stuff='pallid', inside='palate', fold=0., arms=(.86, .80), k=1., face_=True):
    """Somebody's whole skin, off in one piece, and nobody in it: shoulders, two arms with the hands still on, two legs, a face that has slid. Hung up by the scruff at (x0, y0, z0); or, fold: how much of it (0 to 1, from the neck) hangs in front, the rest behind, laid over a rail like a towel. Everything of it hangs by its own weight. k: how large."""
    g = np.random.default_rng(seed); nv = 18; P = lambda *a: np.array(a, float); half = lambda t: w * np.interp(t, [0, .04, .09, .15, .30, .44, .56, .64, .80, .93, 1.], [.07, .17, .33, .42, .38, .31, .37, .40, .34, .27, .31]); rag_ = lambda i: .06 * nz(P(i * 1.3 + seed, 0, 0)[None], 1.7, seed)[0]
    def at(u, t):                                                           # u -1..1 across, t 0..1 down the body
        s = h * t + h * rag_(u * 3) * sst(.9, 1., t); x = x0 + u * half(t) + .02 * math.sin(t * 5 + seed) + (.05 * w * sst(.60, .72, t) * (1 if u > 0 else -1) if abs(u) > .05 else 0); wave = .050 * k * math.sin(u * 7 + seed + t * 2.4) * (.25 + t) + .022 * k * math.sin(u * 13 - t * 3 + seed) * sst(.05, .4, t) + .05 * k * abs(u) ** 5
        if not fold: return P(x, y0 - s - .10 * w * abs(u) * (t < .2), z0 + wave + .06 * k * t * math.sin(t * 5 + seed))
        q = s - h * fold; b = .075 * k; a = np.clip(q / b, -math.pi / 2, math.pi / 2) if abs(q) < b * math.pi / 2 else math.copysign(math.pi / 2, q); return P(x, y0 + b * math.cos(a) - max(0, abs(q) - b * math.pi / 2), z0 - b * math.sin(a) + wave * .6 * (1 if q < 0 else -1) + (.03 * k if q < 0 else -.03 * k))
    def sheet(rows, keep=None):
        V = np.array(rows); m, n = V.shape[1] - 1, V.shape[0] - 1; V = V.reshape(-1, 3); F = grid(None, m, n); F = F if keep is None else F[[i for i in range(len(F)) if keep((i % (m * n)) % m, (i % (m * n)) // m)]]; N = normals(V, F); s = 1 if N[:, 2].sum() * (1 if not fold else 0) >= 0 else -1
        if fold: s = 1 if (N * (V - V.mean(0)))[:, 2].sum() >= 0 else -1
        F = F if s > 0 else F[:, ::-1]; N = N * s; T.add((V + N * .006 * k, F, None), stuff); T.add((V - N * .006 * k, F[:, ::-1], None), inside); return V, F
    U = np.linspace(-1, 1, 9); body = sheet([[at(u, j / nv) for u in U] for j in range(nv + 1)], lambda i, j: not (i in (3, 4) and j >= nv * .60)); ask = on(*body)
    for s, a in zip((-1, 1), arms):                                          # the arms begin as the edge of the shoulders and go straight down
        l = a * h * .52; R_ = []; e = at(s * .96, .115), at(s * .98, .165), at(s * .80, .25)
        for j in range(9): q = j / 8; m = e[0] * (1 - sst(0, .16, q)) + (P(x0 + s * w * (.60 + .05 * math.sin(q * 4 + seed)), min(e[0][1], e[1][1]) - l * q, z0 + (.05 + .05 * math.sin(q * 5 + seed + s)) * k)) * sst(0, .16, q) if j else e[0]; b = w * np.interp(q, [0, .10, .30, .48, .64, .86, 1.], [.02, .09, .125, .085, .105, .060, .085]); R_.append([m + P(b * v * s, (.10 * w * (v - .2) if j == 0 else 0), .025 * k * math.sin(v * 3 + q * 6 + seed)) for v in (-1, -.35, .35, 1)])
        R_[0] = [e[2] * (1 - q) + e[0] * q for q in (0, .35, .7, 1.)]; sheet(R_); c = (R_[-1][1] + R_[-1][2]) / 2
        for i in range(5): d = (i - 2) * .027 * w / .62 * k; f = .115 * k * (1 - .10 * abs(i - 1.6)) * (.72 if i == 4 else 1); T.add(tube(spline([c + P(d, .03, 0), c + P(d * 1.25, -f * .55, .012 * k), c + P(d * 1.35, -f, .034 * k * math.sin(i + seed))], 2), [.0135 * k, .0150 * k, .0135 * k, .0125 * k, .005 * k], 5, flat=.45), stuff)
    if face_:
        c = at(0, .02) + (P(0, -.115 * k, .085 * k) if not fold else P(0, -.13 * k, .055 * k)); up = 1 if not fold else -1; q = lambda x, y, z: c + P(x, y * up, z) * k; C = Clay(.0095 * k); C.egg(q(0, .035, 0), P(.080, .110, .036) * k, None, .03); C.egg(q(.006, -.085, .004), P(.055, .115, .028) * k, None, .04); C.cap(q(0, .11, -.02), q(0, .17, -.05), .055 * k, .035 * k, .04)
        C.path([q(.002, .050, .034), q(.006, .000, .044), q(.004, -.022, .038)], P(.009, .015, .012) * k, .015, n=2); [C.path([q(s * .018, .040, .040), q(s * .040, .030 - .012 * (s > 0), .036), q(s * .058, .004 - .016 * (s > 0), .024)], P(.0070, .0125, .0060) * k, .006, -1, n=2) for s in (-1, 1)]; C.egg(q(.008, -.095, .034), P(.0185, .050, .030) * k, None, .010, -1)
        skinned(T, C, stuff, 420, lambda V, N: .004 * nz(V * [1.6, .7, 1], 12, seed)); [T.spot(q(s * .024, .036, .034), .0135 * k, (.045, .028, .032), 1., .8, q(s * .054, .012 - .012 * (s > 0), .022)) for s in (-1, 1)]; T.spot(q(.008, -.060, .028), .022 * k, (.050, .026, .030), 1., .8, q(.010, -.128, .024))
    T.spot(at(-.5, .985), .10 * k, (.150, .082, .085), .60, .6, at(.5, .985)); T.spot(at(0, .20), .05 * k, (.20, .125, .125), .45, .6, at(.02, .55)); return ask
