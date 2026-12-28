"""What was done to the two arms of the title: the owner wants them grotesque. The Barbarian's own arms (title_arms.py), torn open to the bone, swollen, and nailed through.

Every wound is a rule in space, told in the limb's own measure (x along it in cm, f round it: 0 towards the eye, + outwards), so it runs over seams and straps alike. `wounds` moves the flesh and gives the paint; `things` builds what stands out of it or hangs from it.
First arm (left on the screen): the bracer is torn open from wrist to elbow, muscle and both bones bare; two fingers are bone. Second arm: iron driven through, boils, the elbow broken out through the skin, the little finger gone."""
import math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
A = lambda *v: np.array(v, float); unit = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12); sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); mix = lambda a, b, t: a + (b - a) * t
_L = np.random.default_rng(66).random((8, 32, 32, 32)).astype(np.float32)
BONE = [dict(k=3, a=.34), dict(k=2, a=.60)], [dict(k=1, a=.52)]; STUMP = {}, {0: .46}                              # fingers worn to the bone, and from where; fingers that are gone, and how much is left
# boils: limb (0 forearm, 1 upper arm), x, round, size
BOILS = [(1, 4.0, -1.02, .8), (1, 5.8, -1.22, 1.0), (1, 2.6, -.86, .65)], [(1, 2.6, -.45, .9), (1, 4.6, -.95, 1.3), (1, 5.6, -.15, 1.4), (1, 7.6, -.70, 1.5), (1, 4.0, .35, .8), (1, 8.2, -1.25, 1.0), (1, 9.6, -.10, 1.0), (0, 25.0, -.55, 1.0), (0, 27.0, -.05, .7)]
SPIKES = [(0, 7.2, 1.25, 7.5, .85, A(.1, .55, .2))], [(0, 7.4, -.95, 8.0, .95, A(0, .45, .25)), (0, 13.2, .62, 10.5, 1.15, A(.25, -.10, .5)), (0, 19.0, -.80, 9.0, 1.05, A(-.1, .15, .45))]      # x, round, how far it stands out, how thick, where it leans
RAGS = [(0, 12.5, -.74, 11, 2.0), (0, 18.0, -.80, 12, 2.0), (0, 23.0, -.66, 7, 1.2)], [(0, 20.6, -.80, 13, 2.2), (0, 26.6, .62, 9, 1.6)]      # strips of flesh that hang, each from the lip of a wound: limb, x, round, long, wide
PEEL = (-.18, 8.4, 3.5), (.35, 11.5, 2.9)                                              # where the upper arm is flayed: round, x, half as wide as this


def nz(P, f, k=0):
    """Soft noise in space, 0 .. 1."""
    return nd.map_coordinates(_L[k % 8], (np.asarray(P) * f + 7.3 * k).T, order=1, mode='grid-wrap')


def fbm(P, f, k=0): return nz(P, f, k) * .55 + nz(P, f * 2.1, k + 1) * .29 + nz(P, f * 4.3, k + 2) * .16


class Limbs:
    """The arm's own measure, in centimetres of the man."""
    def __init__(s, a, K, i):
        s.i = i; s.out = -1 if i == 0 else 1; s.J = [np.asarray(a[k]) / K for k in ('wrist', 'elbow', 'shoulder')]; s.X, s.Fr, s.G, s.L = [], [], [], []
        for p, q in ((s.J[0], s.J[1]), (s.J[1], s.J[2])): x = unit(q - p); f = unit(A(0, .1, 1) - x * (A(0, .1, 1) @ x)); g = np.cross(x, f); g = g * np.sign(g[0]) * s.out; s.X.append(x); s.Fr.append(f); s.G.append(g); s.L.append(np.linalg.norm(q - p))
        s.E = np.asarray(a['burst']) / K if 'burst' in a else None            # where the elbow has come out
    def broken(s, V): s.E = s.skin(V, 0, s.L[0] - 1.0, 1.15); return s
    def at(s, P, m): q = P - s.J[m]; x = q @ s.X[m]; u, v = q @ s.Fr[m], q @ s.G[m]; return x, np.arctan2(v, u), np.hypot(u, v)
    def dirn(s, m, f): return s.Fr[m] * math.cos(f) + s.G[m] * math.sin(f)
    def skin(s, V, m, x, f):
        """The place on the flesh at (x, round)."""
        a, b, r = s.at(V, m); d = (a - x) ** 2 + ((b - f) * 7) ** 2; k = np.argsort(d)[:10]; return s.J[m] + s.X[m] * x + s.dirn(m, f) * np.median(r[k])


gash_mid = lambda x: .02 + .10 * np.sin(x * .22 + .6)


def gash(L, P):
    """How deep inside the torn forearm a place lies (cm, + inside), and where across it."""
    x, f, r = L.at(P, 0); c = gash_mid(x); t = np.clip((x - 4.4) / 21.6, 0, 1); w = 4.0 * np.sin(math.pi * t ** .85) ** .55 * (.80 + .45 * nz(P * A(1, 1, 1), .16, 3)); y = (f - c) * np.minimum(r, 8.5); return np.where((x > 4.2) & (x < 26.2) & (abs(f - c) < 1.6), w - abs(y) + (fbm(P, .55, 1) - .5) * 1.9, -9), y, x


def bed(L, V, low):
    """The floor of the torn forearm: a sheet a finger's breadth below the skin all round the hole. `wounds` sinks its middle to where the flesh lies."""
    n, k = (26, 14) if low else (52, 30); u, v = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, k), indexing='ij'); x, y = 3.2 + 24.4 * u, -5.4 + 10.8 * v; f = gash_mid(x) + y / 7.5; a, b, r = L.at(V, 0); q = np.nonzero((a > 0) & (a < 31) & (abs(b) < 2))[0]; d, i = cKDTree(np.column_stack([a[q], b[q] * 7])).query(np.column_stack([x.ravel(), f.ravel() * 7]), k=6); h = nd.gaussian_filter(np.min(r[q][i], 1).reshape(n, k), 1.2 if low else 2.) - .75
    P = L.J[0] + L.X[0] * x[..., None] + (L.Fr[0] * np.cos(f)[..., None] + L.G[0] * np.sin(f)[..., None]) * h[..., None]; i = np.arange((n - 1) * k).reshape(-1, k)[:, :-1].ravel(); F = np.concatenate([np.column_stack([i, i + k, i + 1]), np.column_stack([i + 1, i + k, i + k + 1])]); P = P.reshape(-1, 3); t = P[F[0]]; F = F if np.cross(t[1] - t[0], t[2] - t[0]) @ L.Fr[0] > 0 else F[:, ::-1]; return P, np.stack([.02 + .96 * u, .03 + .94 * v], -1).reshape(-1, 2), F


def peel(L, P):
    """Where the skin of the upper arm has come off."""
    x, f, r = L.at(P, 1); c, x0, w = PEEL[L.i]; y = (f - c) * np.minimum(r, 9); return np.where(abs(f - c) < 1.7, w - np.hypot(y * .9, (x - x0) * .62) + (fbm(P, .5, 2) - .5) * 3.2, -9), y, x


def flesh(P, y, x, dep, seed):
    """Bare muscle: bundles that run along the limb, each of many threads, wet and dark between them; white where they turn to sinew."""
    b = y + (nz(P, .10, seed) - .5) * 3.4; k = b / 1.25; e = abs(k - np.round(k)) * 2; bun = 1 - e ** 2.2; th = .5 + .5 * np.cos(2 * math.pi * (b * 3.1 + nz(P, .5, seed + 1) * 1.6)); h = bun * .34 + th * .05; v = np.clip(.30 + .52 * bun + .24 * (th - .5) + .5 * (fbm(P, .8, seed + 2) - .5), 0, 1)[:, None]
    c = mix(A(34, 3, 5), A(122, 17, 15), np.minimum(v * 1.6, 1)); c = mix(c, A(178, 74, 60), np.clip(v * 2.2 - 1.45, 0, 1)); fat = sst(.60, .74, fbm(P, .42, seed + 3))[:, None]; c = mix(c, A(206, 168, 104), fat * .55 * (dep[:, None] < 1.0)); return h, c


def ivory(P, seed=0):
    c = mix(A(192, 168, 130), A(138, 106, 68), sst(.40, .78, fbm(P, .55, seed))[:, None]); c = mix(c, A(98, 14, 12), sst(.56, .72, fbm(P, .9, seed + 3))[:, None] * .8); cr = abs(nz(P, .9, seed + 5) - .5); return mix(c, A(58, 34, 22), (1 - sst(.0, .035, cr))[:, None] * .7)


def veins(L):
    """Swollen veins, each a wandering line down the limb with a side branch."""
    r = np.random.default_rng(12 + L.i); V = []
    for m, n in ((0, 3), (1, 5)):
        for j in range(n):
            x = np.linspace((21, 1)[m], (30, 26)[m], 40); f = np.linspace(-1.3, 1.3, n)[j] + nd.gaussian_filter1d(r.normal(0, 1, 40), 3) * .95; V.append((m, x, f, .40 + r.random() * .16)); s = r.integers(8, 24); V.append((m, x[s:s + 14], f[s:s + 14] + np.linspace(0, r.choice([-1, 1]) * .8, 14), .28))
    return V


def wounds(L, P, X, skin, paint=True):
    """For places P (cm) with X = (what, finger, along, round): how far the flesh moves (coarse, for the model), the fine relief on top, how much of his own relief is left, the colour laid over his, how much of it, how rough. `skin`: how much of it is skin."""
    n = len(P); body = (X[:, 0] < .5) | (X[:, 0] > 2.5); deep = X[:, 0] > 3.5; fin = (X[:, 0] > .5) & (X[:, 0] < 1.5); big = np.zeros(n); fine = np.zeros(n); keep = np.ones(n); C = np.zeros((n, 3)); M = np.zeros(n); R = np.zeros(n); RM = np.zeros(n); pu = np.zeros(n)
    def lay(c, m, rough=None):
        nonlocal C, M, R, RM; m = np.clip(m, 0, 1); C = mix(C, c, m[:, None]); M = m + M * (1 - m)
        if rough is not None: R = mix(R, rough, m); RM = np.maximum(RM, m)
    # swollen all over, unevenly
    big += body * skin * (fbm(P, .16, 4) - .42) * 1.5
    x1, f1, r1 = L.at(P, 1); x0, f0, r0 = L.at(P, 0); up = body & (x1 > -2) & (x0 > 20)
    if paint:                                              # dead skin: grey, with green and purple under it; the paint is given as "how it should be", mixed over his
        a = fbm(P, .13, 0); b = fbm(P, .21, 5); z = fbm(P, 1.1, 2); s = mix(A(176, 158, 128), A(126, 132, 96), sst(.44, .66, a)[:, None]); s = mix(s, A(104, 58, 78), sst(.52, .72, b)[:, None] * .85); s = s * (.70 + .55 * z[:, None]); lay(s, skin * .74 * np.where(fin, .75, 1)); pore = fbm(P, 2.6, 6); fine += skin * (pore - .5) * .10
    for m, x, f, w in veins(L):
        a, b, r = L.at(P, m); q = np.nonzero(up & (a > x[0]) & (a < x[-1]))[0]; d = abs(b[q] - np.interp(a[q], x, f)) * np.minimum(r[q], 9); e = np.minimum(1, np.minimum(a[q] - x[0], x[-1] - a[q]) * .7); v = np.zeros(n); v[q] = np.exp(-(d / w) ** 2) * e; h = v * skin; big += h * .36; fine += h * .07; pu = np.maximum(pu, h * .45)
        if paint: g = np.zeros(n); g[q] = np.exp(-(d / (w * 2.4)) ** 2) * e; lay(A(84, 50, 80), g * skin * .55); lay(A(48, 24, 50), v * skin * .85, .35)
    # Where bone breaches leather the rim swells and weeps. Follow the
    # twisted limb, crossing the original islands of skin and iron.
    cx = 14 if L.i == 0 else 21
    y = (f0 - (1.16 if not L.i else .79)) * np.minimum(r0, 8)
    cut = np.hypot((x0 - cx) * .48, y + np.sin(x0 * .52) * 1.3)
    cut += (fbm(P, .56, 4) - .5) * 3.1
    torn = body * sst(4.9, 2.5, cut)
    big += torn * (.4 + 1.1 * np.exp(-((cut - 2.4) ** 2)))
    pu = np.maximum(pu, torn)
    if paint:
        fibre = fbm(P * A(2., .35, 1.), .66, 6)
        lay(mix(A(49, 2, 7), A(171, 21, 18), sst(.32, .75, fibre)[:, None]), torn, .27)
        lay(A(39, 1, 4), torn * sst(1.7, .4, cut), .18)
        fine += torn * (fibre - .5) * .55
    for m, x, f, s in BOILS[L.i]:
        a, b, r = L.at(P, m); d = np.hypot(a - x, (b - f) * np.minimum(r, 9)) * (1 + .25 * (nz(P, .7, 5) - .5)) / s; q = body & (abs(b - f) < 1.4); d = np.where(q, d, 9); cap = np.sqrt(np.clip(1 - (d / 1.02) ** 2, 0, 1)); big += cap * s * .78; pu = np.maximum(pu, cap)
        if paint:
            lay(A(142, 26, 26), np.exp(-(d / 1.6) ** 4) * .85 * (d < 3)); lay(mix(A(134, 96, 44), A(176, 154, 92), np.clip(1.1 - d * 1.5, 0, 1)[:, None]), (1 - sst(.36, .80, d)) * .95, .24)
            if s > 1.1: w = q & (a > x); t = np.clip((a - x) / (3.4 * s), 0, 1); y = (b - f) * np.minimum(r, 9) + .35 * (nz(P, .6, 2) - .5) * t * 4; k = np.exp(-(y / (.34 * s * (1 - .75 * t) + .02)) ** 2) * w * (t < 1); lay(mix(A(158, 128, 66), A(110, 12, 10), sst(.15, .6, t)[:, None]), k * .95, .14); fine += k * .10
    # flayed: the upper arm
    d, y, x = peel(L, P); d = np.where(body & (x > 2.2) & up, d, -9); q = d > -1.2
    if q.any():
        h, c = flesh(P[q], y[q], x[q], d[q], 1); m = sst(0, .5, d[q]); big[q] = big[q] * (1 - m * .8) - .62 * sst(0, .9, d[q]) + .42 * np.exp(-((d[q] + .30) / .34) ** 2) + h * m * .9; fine[q] = fine[q] * (1 - m) + h * m * .55; keep[q] *= 1 - m
        if paint: g = np.zeros((n, 3)); g[q] = c; w = np.zeros(n); w[q] = m; lay(g, w, .22); w = np.zeros(n); w[q] = np.exp(-((d[q] + .25) / .32) ** 2); lay(A(196, 150, 96), w * .8, .3); w[q] = np.exp(-((d[q] - .12) / .22) ** 2); lay(A(38, 3, 5), w * .85, .2)
    if L.i == 0:                                           # torn open: wrist to elbow
        d, y, x = gash(L, P); d = np.where(body, d, -9); q = d > -1.4
        if q.any():
            h, c = flesh(P[q], y[q], x[q], d[q], 0); m = sst(0, .7, d[q]); rt = 4.5 + .045 * x[q] + 1.2 * np.exp(-((x[q] - 25) / 4) ** 2) + h + .20 * abs(y[q]); ten = 1 - sst(7, 12, x[q] + (nz(P[q], .5, 1) - .5) * 5)
            big[q] = big[q] * (1 - m) + (rt - r0[q]) * m + .60 * np.exp(-((d[q] + .32) / .42) ** 2) * (.4 + .9 * nz(P[q], .8, 2)) * (X[q, 0] < 3.5); fine[q] = fine[q] * (1 - m) + h * m * .8; keep[q] *= 1 - m
            if paint:
                c = mix(c, A(196, 172, 138) * (.45 + .5 * h[:, None] / .39), (ten * .6 * (abs(y[q]) > 2.2))[:, None]) * (.42 + .58 * sst(.6, 2.6, abs(y[q])))[:, None]; g = np.zeros((n, 3)); g[q] = c; w = np.zeros(n); w[q] = m; lay(g, w, .20); w[q] = np.exp(-((d[q] - .30) / .42) ** 2); lay(A(30, 2, 4), w * .9, .16); w[q] = np.exp(-((d[q] + .30) / .55) ** 2) * .92 * (X[q, 0] < 3.5); lay(mix(A(150, 22, 18), A(196, 120, 78), sst(.5, .68, nz(P, .9, 5))[:, None]), w, .22)
    else:                                                  # the elbow has come out through the skin
        d = np.linalg.norm(P - L.E, axis=1) + (fbm(P, .6, 3) - .5) * 2.4; d = np.where(body, d, 99); big += np.where(d < 7, 1.0 * np.exp(-((d - 4.1) / .9) ** 2) - 1.0 * (1 - sst(1.5, 3.4, d)), 0)
        if paint: h, c = flesh(P, y, x, 3.4 - d, 3); lay(c * .92, 1 - sst(3.0, 3.8, d), .2); lay(A(34, 3, 5), np.exp(-((d - 3.3) / .45) ** 2) * .9, .16); lay(A(120, 30, 40), np.exp(-((d - 5.0) / 1.4) ** 2) * .55); keep = keep * sst(3.0, 3.8, d)
    for m, x, f, th in [(m, x, f, th) for m, x, f, _, th, _ in SPIKES[L.i]]:                 # round each iron the flesh is torn and swollen
        a, b, r = L.at(P, m); d = np.where(body & (abs(b - f) < 1.5), np.hypot((a - x) * .66, (b - f) * np.minimum(r, 8) * 1.12), 99) * (1 + .9 * (nz(P, .7, 4) - .5)); big += (.25 + 1.5 * nz(P, .42, 6)) * np.exp(-((d - th * 1.5) / .75) ** 2) * (d < 9)
        if paint: h, c = flesh(P, b * 7, a, 3 - d, 2); lay(c, 1 - sst(th * 2.0, th * 2.7, d), .2); lay(A(22, 2, 4), 1 - sst(th * .9, th * 1.5, d), .15); keep = keep * sst(th * 1.6, th * 2.6, d)
    if paint and fin.any():                                # nails black and broken, two of them torn out; the bitten one; the ones worn to the bone
        k, a, th = X[:, 1], X[:, 2], (X[:, 3] + math.pi) % (2 * math.pi) - math.pi; bones = {b['k']: b['a'] for b in BONE[L.i]}
        for j in range(5):
            q = fin & (abs(k - j) < .3); u = (a - .865) / .105; o = np.hypot(np.maximum(abs(u), 0) ** 1.4, th / .80); torn = (L.i, j) in ((0, 1), (1, 3)); nail = q & (o < 1); rim = q * np.exp(-((o - 1.06) / .13) ** 2)
            if j in STUMP[L.i]: h, c = flesh(P, th * 1.6, a, a, 1); w = q * sst(.62, .74, a + (fbm(P, .9, 1) - .5) * .3); lay(c, w, .2); lay(ivory(P), q * sst(.955, .975, a), .35); continue
            if j in bones: b0 = bones[j]; w = q * sst(b0 - .03, b0 + .03, a + (fbm(P, .8, 1) - .5) * .16); h, c = flesh(P, th * 1.5, a, a, 2); lay(c, q * sst(b0 - .20, b0 - .10, a + (fbm(P, .8, 1) - .5) * .16), .2); lay(ivory(P, 1), w, .34); jo = np.minimum(abs(a - .44), abs(a - .70)); lay(A(120, 30, 22), w * (1 - sst(.01, .05, jo)) * .75, .25); keep = keep * (1 - w); continue
            if torn: lay(A(92, 8, 10), nail * 1., .15); lay(A(180, 60, 48), nail * sst(.5, .8, nz(P, 1.4, 2)) * .8, .15)
            else: s = mix(A(74, 62, 38), A(20, 16, 14), sst(.35, .6, fbm(P * 1., 1.0, j) + .35 * (a - .86) / .1)[:, None]); lay(s, nail * 1., .22); fine += nail * .16
            lay(A(84, 8, 10), rim * .9, .2)
        lay(A(88, 8, 10), fin * sst(.50, .64, fbm(P, .33, 7)) * .85 * sst(.0, .2, 1 - abs(M - .4)), .18)         # wet to the knuckles
    if paint:                                              # what has run down from it all, and what the leather drank
        Q = P * A(1.15, .10, 1.15); st = sst(.57, .66, nz(Q, .95, 2) * .7 + nz(P * A(2.4, .16, 2.4), .95, 3) * .3); low = sst(-2, 14, x0) * .75 + .25; lay(A(74, 5, 8), body * st * low * (1 - RM * .7) * .88, .14); lay(A(24, 19, 18), body * (1 - skin) * (1 - RM) * .20, .60); lay(A(48, 5, 7), body * (1 - skin) * (1 - RM * .6) * sst(.44, .64, fbm(P, .2, 6)) * .72, .34)
    big -= (X[:, 0] == 3) * .8 * (1 - sst(16.5, 18.5, x0))        # under the leather the new skin keeps out of its way
    return big, fine, keep, C, M, R, RM, pu


# ---- what stands out of the arms, and what hangs from them
def tile(kind, n=64):
    """Little paintings for the loose parts: iron, bone, a rag of skin, sinew."""
    y, x = np.mgrid[0:n, 0:n] / n; P = np.column_stack([np.cos(y.ravel() * 2 * math.pi) * 2.2, np.sin(y.ravel() * 2 * math.pi) * 2.2, x.ravel() * 9]); o = np.zeros((n * n, 3)); f = fbm(P, .8, 1)[:, None]; g = fbm(P, 1.7, 4)[:, None]
    if kind == 'shaft': n2 = 192; y, x = np.mgrid[0:n, 0:n2] / A(n, n2)[:, None, None]; P = np.column_stack([np.cos(y.ravel() * 2 * math.pi) * 1.2, np.sin(y.ravel() * 2 * math.pi) * 1.2, x.ravel() * 24]); f = fbm(P * A(1, 1, .35), .9, 1)[:, None]; g = fbm(P, 1.7, 4)[:, None]; e = abs(x.ravel() * 2 - 1)[:, None]; c = mix(A(202, 176, 138), A(136, 91, 64), sst(.42, .74, f)); c = mix(c, A(74, 44, 28), (1 - sst(0, .03, abs(nz(P * A(1, 1, .22), 1.3, 5) - .5)))[:, None] * .6); c = mix(c, A(118, 12, 12), sst(.62, .74, g + .49 * e ** 3) * .8); c = mix(c, A(70, 5, 7), sst(.80, .97, e + (f - .5) * .3)); o = np.column_stack([np.full(n * n2, 255.), np.full(n * n2, 88.), np.zeros(n * n2)]); h = (f[:, 0] * 1.4 + g[:, 0]).reshape(n, n2); gy, gx = np.gradient(h * 5); m = unit(np.stack([-gx, gy, np.ones_like(gx)], -1)); r = lambda q: Image.fromarray(np.clip(q, 0, 255).astype(np.uint8).reshape(n, n2, 3)); return r(c), r(o), r((m.reshape(-1, 3) + 1) * 127.5)
    if kind == 'iron': c = mix(A(58, 54, 52), A(24, 20, 19), f); c = mix(c, A(112, 52, 24), sst(.52, .68, g) * .8); c = mix(c, A(70, 5, 7), sst(.62, .15, P[:, 2:] / 9 + (f - .5) * .6)); o[:, 1] = 105 + 90 * g[:, 0]; o[:, 2] = 200 * (1 - sst(.5, .7, g[:, 0]))
    elif kind == 'bone': c = ivory(P, 2); c = mix(c, A(110, 10, 10), sst(.42, .05, P[:, 2:] / 9 + (f - .5) * .5)); o[:, 1] = 95
    elif kind == 'rag': c = mix(mix(A(166, 140, 108), A(112, 104, 78), sst(.4, .6, f)), A(128, 20, 18), sst(.46, .58, g + .22 * P[:, 2:] / 9)); c = mix(c, A(58, 5, 7), sst(.55, 1., P[:, 2:] / 9 + (f - .5) * .6)); o[:, 1] = 80
    else: c = mix(A(206, 176, 146), A(150, 30, 26), sst(.40, .62, f)); o[:, 1] = 70
    o[:, 0] = 255; r = (lambda q: Image.fromarray(np.clip(q, 0, 255).astype(np.uint8).reshape(n, n, 3))); h = (f[:, 0] + g[:, 0]).reshape(n, n); gy, gx = np.gradient(h * 5); m = unit(np.stack([-gx, gy, np.ones_like(gx)], -1)); return r(c), r(o), r((m.reshape(-1, 3) + 1) * 127.5)


def tube(pts, rad, nt=8, jag=0., seed=0):
    """A round thing along points: spike, splinter, string."""
    pts, rad = np.asarray(pts, float), np.asarray(rad, float); T = unit(np.gradient(pts, axis=0)); N = np.zeros_like(T); n = unit(np.cross(T[0], A(.3, .5, .81)))
    for i, t in enumerate(T): n = unit(n - t * (n @ t)); N[i] = n
    B = np.cross(T, N); a = np.linspace(0, 2 * math.pi, nt + 1); j = 1 + jag * (np.random.default_rng(seed).random((len(pts), nt)) - .5) * 2; j = np.c_[j, j[:, :1]]; P = pts[:, None] + (N[:, None] * np.cos(a)[None, :, None] + B[:, None] * np.sin(a)[None, :, None]) * (rad[:, None] * j)[..., None]; u, v = np.meshgrid(np.linspace(.05, .95, len(pts)), np.linspace(.05, .95, nt + 1), indexing='ij'); i = np.arange((len(pts) - 1) * (nt + 1)).reshape(-1, nt + 1)[:, :-1].ravel(); return P.reshape(-1, 3), np.stack([u, v], -1).reshape(-1, 2), np.concatenate([np.column_stack([i, i + 1, i + nt + 1]), np.column_stack([i + 1, i + nt + 2, i + nt + 1])]), u.ravel()


def rag(p, n, side, ln, wd, seed):
    """A strip of skin that hangs: out over the lip, then down, ragged, thinner to the end."""
    r = np.random.default_rng(seed); t = np.linspace(0, 1, 12); c = p + n * (1.3 * np.sin(np.minimum(t * 3.2, 1.9)) - .4)[:, None] + A(0, -1, 0) * (ln * t ** 1.35)[:, None] + side * (np.sin(t * 5 + seed) * .9 * t)[:, None]; w = wd * (1 - t ** 1.15 * .93) * (1 + .5 * (r.random(12) - .5)); u = np.linspace(-1, 1, 5); curl = n * .7; P = c[:, None] + side * (u[None, :] * w[:, None])[..., None] - curl * (u[None, :] ** 2 * (.3 + t[:, None]))[..., None]; P[-1, 1::2] += A(0, 1.6, 0); U, V = np.meshgrid(np.linspace(.05, .95, 12), np.linspace(.05, .95, 5), indexing='ij'); i = np.arange(55).reshape(11, 5)[:, :-1].ravel(); return P.reshape(-1, 3), np.stack([U, V], -1).reshape(-1, 2), np.concatenate([np.column_stack([i, i + 5, i + 1]), np.column_stack([i + 1, i + 5, i + 6])]), U.ravel()


def things(L, V, low):
    """Iron, splinters, rags and strings of one arm: [(paint, points, uv, faces, whose: hand / forearm / upper arm, how loosely it hangs)]. V: the flesh, in cm."""
    o = []; nt = 6 if low else 10; r = np.random.default_rng(4 + L.i); add = lambda k, g, m, sway=0: o.append((k, *g[:3], m, g[3] ** 1.5 * sway)); at = {}
    for m, x, f, ln, th, le in SPIKES[L.i]: p = L.skin(V, m, x, f); d = unit(L.dirn(m, f) + le); q = p + d * np.linspace(-4, ln, 9)[:, None] + np.cross(d, L.X[m]) * (np.linspace(-1, 1, 9) ** 2 * .7)[:, None]; add('iron', tube(q, np.r_[np.full(4, th), th * .86, th * .68, th * .48, th * .26, .04], nt, .13, int(x)), 1); at['hook'] = q[6] if ln > 10 else at.get('hook', q[6])
    for m, x, f, ln, wd in RAGS[L.i]: add('rag', rag(L.skin(V, m, x, f), L.dirn(m, f), unit(L.X[m] * A(1, .2, 1) + A(.2, 0, 0)), ln, wd, int(x)), 1 + m, .9)
    if L.i == 0:                                               # both bones of the forearm, whole, bowed, from wrist to elbow; three sinews tie them down, sunk in meat at both ends
        put = lambda x, y, h: L.J[0] + L.X[0] * x[:, None] + (L.Fr[0][None] * np.cos(gash_mid(15) + y / 6.4)[:, None] + L.G[0][None] * np.sin(gash_mid(15) + y / 6.4)[:, None]) * h[:, None]
        for sd, x0, x1, th in ((-1, 3.0, 27.0, 1.02), (1, 3.6, 26.0, .84)): t = np.linspace(0, 1, 12 if low else 26); e = abs(2 * t - 1); add('shaft', tube(put(x0 + (x1 - x0) * t, sd * (1.28 + .50 * np.sin(math.pi * t)), 5.9 + .045 * 24 * t - 2.6 * e ** 7 + .25 * np.sin(math.pi * t)), th * (.86 + .62 * e ** 3.2), 8 if low else 14, .03, 3 + sd), 1)
        for x, dx, w in ((9.8, 6.8, .36), (14.1, -5.6, .50), (16.4, -6.2, .23), (21.8, 2.1, .38)): t = np.linspace(-1, 1, 9); add('tie', tube(put(x + dx * t / 2, t * 3.7, 7.15 + .045 * x - 2.7 * abs(t) ** 2.6), w * (1 + .7 * abs(t) ** 3), 5), 1)
    else:
        d = unit(L.G[0] + L.X[0] * .45 + L.Fr[0] * .30); e = L.E - d * 3.2
        for j, (sp, ln, th) in enumerate(((A(0, 0, 0), 11.5, 1.6), (A(.35, .3, .3), 9.0, .95), (A(-.2, -.45, .2), 8.0, .8))): D = unit(d + sp * .5); t = np.linspace(0, 1, 8)[:, None]; add('bone', tube(e + D * (t * (ln + 2.5)) + sp * 1.3 + np.cross(D, A(0, 0, 1)) * t ** 2 * .8, th * np.r_[1, 1.05, 1, .92, .84, .7, .42, .03], nt, .22, j), 1)
        for j, q in enumerate((A(.3, -1.6, 1.2), A(-1.4, -1.9, .8))): t = np.linspace(0, 1, 9)[:, None]; add('sinew', tube(L.E - d * 1.2 + q + d * 1.8 * np.sin(np.minimum(t * 3, 1.57)) + A(0, -1, 0) * t ** 1.3 * (6 + 6 * r.random()) + A(1, 0, 0) * np.sin(t * 4 + j) * t * .8, np.r_[np.linspace(.26, .10, 7), .18, .04], 5), 1, 1)

    # The torn bracer is being prised apart from within. Anchor both ends of
    # each tendon to the forearm so it stays taut even while the elbow turns.
    def spur(x, f, length, lift, curve, thick, seed):
        root = L.skin(V, 0, x, f)
        side = L.dirn(0, f)
        along = L.X[0]
        t = np.linspace(0, 1, 9 if low else 15)
        u = t[:, None]
        arc = root + side * (length * (1.45 * u - .45 * u ** 2) - 2.4)
        arc += along * (lift * u + curve * u ** 2) + L.Fr[0] * (u * 3 - 2 * u ** 2)
        radius = thick * (.025 + (1 - t) ** .82 * (1 + .18 * np.sin(t * 12 + seed)))
        add('bone', tube(arc, radius, nt, .12, seed), 1)
        return arc[len(arc) * 2 // 3]

    def tendon(p, q, bow, width):
        t = np.linspace(0, 1, 8 if low else 13)
        u = t[:, None]
        path = p + (q - p) * u + bow * (4 * u * (1 - u))
        add('tie', tube(path, width * (.55 + 1.5 * abs(2 * t - 1) ** 3), 5, .14), 1)

    if L.i == 0:
        barb = spur(14, 1.28, 14, -1, -10, 2.0, 4)
        spur(16, 1.18, 8, -2, -2.7, .95, 5)
        tendon(barb, L.skin(V, 0, 21, .60), A(.4, -2.8, 1), .74)
        tendon(barb, L.skin(V, 0, 17, .77), A(0, -.8, 1.2), .35)
    else:
        # A pair of outward breaks above the elbow. The iron still carries its chain.
        barb = spur(22, 1.24, 12, 2, -8, 1.85, 1)
        spur(22.8, .97, 9.3, 2, -2, 1.34, 2)
        tendon(L.skin(V, 0, 15, .5), barb, A(-1, -1.3, 1), .55)
        for x, dx, f, end, width, bulge in ((7, 14, -.65, .45, 1.12, 1.2),
                                            (9, 17, -.86, .26, .64, 1.6),
                                            (13, 12, -.35, .68, .57, 1.9)):
            start = L.skin(V, 0, x, f)
            stop = L.skin(V, 0, x + dx, end)
            tendon(start, stop, L.Fr[0] * (bulge + 1.5), width)
    return o, at['hook']


def bare(fg, i):
    """Changes a finger before it is built: worn to the bone, or gone."""
    k = {'finger%d' % j: j for j in range(4)}.get(fg.name, 4); a = np.linspace(0, 1, fg.NU)[:, None]
    for b in BONE[i]:
        if b['k'] == k: jo = np.exp(-((a - .44) / .055) ** 2) + np.exp(-((a - .70) / .05) ** 2); r = .56 + .42 * jo + .10 * np.cos(np.linspace(0, 4 * math.pi, fg.NT, endpoint=False))[None] * jo; r = np.where(a > .80, .52 - .25 * sst(.80, .97, a), r); w = sst(b['a'] - .02, b['a'] + .05, a + .05 * np.sin(np.linspace(0, 6 * math.pi, fg.NT, endpoint=False))[None]); fg.R = mix(fg.R + .22 * np.exp(-((a - b['a'] + .04) / .05) ** 2), r, w)
    if k in STUMP[i]: fg.gone = STUMP[i][k]; fg.R = fg.R * np.where(a > .955, .55, 1) + .15 * np.exp(-((a - .80) / .06) ** 2) + np.where(a > .97, .5, 0)
