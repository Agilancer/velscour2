"""What is bolted onto the twenty first suits, and the paint of it (touchhand.Hand.mount): crowns, horns, moons, wings, a crow. Shapes in metres, foot at the origin, +Y out of the body, +Z to the front.
A painter gets the bare canvas q (touchhand.Dab) and works by place on the thing: ribs run round a horn, soot lies in the pits, what stands out is worn."""
import io, math, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
import bolts as Z
from bolts import tube, slab, board, lathe, sheet, many, put, flip, rod, wire, ring, ball, stud
LUM = np.array([.30, .59, .11])
ROOMY = ('slime_lord_runaway', 'arcane_sorcerer_orrerykeeper', 'dragoon_cliffporter', 'dragon_knight_scalesmith', 'death_knight_honourguard', 'carrion_witch_crowwife', 'boomerang_knight_falconer')      # suits whose sheet needs a margin for such paint
step = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, np.float32) - a) / (b - a), 0, 1))
col = lambda *c: np.array(c, np.float32)
def top(x, m, a, b):
    """The highest places of a drawing, whatever its measure: nothing below the share a, all of it above the share b."""
    lo, hi = np.quantile(x[m > .5], [a, b]) if (m > .5).any() else (0, 1); return step(x, lo, max(hi, lo + 1e-6))
def ramp(x, *S):
    """Colours along a line: (place, colour), (place, colour) ..."""
    P = [p for p, _ in S]; return np.stack([np.interp(x, P, [c[i] for _, c in S]) for i in range(3)], -1).astype(np.float32)


# ------------------------------------------------------------------------------------------------ stuffs
def metal(q, base, dark, green=None, dent=60, wear=.5, m=None, seed=0, rough=.46, met=.92):
    """Beaten metal: hammer marks, black in the pits, bright where hands and years have rubbed it, verdigris where nobody has."""
    m = np.ones(q.m.shape, np.float32) if m is None else m; a, b = q.n(dent, seed, 1, kind=2), q.n(dent * .45, seed + 3, 3); f = q.n(260, seed + 5, 2); g = q.n(16, seed + 7, 3); low = step(-b - .25 * a, -.10, .22); c = np.array(base) * (1 + .50 * (a - .45) + .55 * b + .5 * f)[..., None]; c = c * (1 - .62 * low[..., None]) + np.array(dark) * .62 * low[..., None]
    edge = step(q.cx, .10, .42) * (.45 + 1.1 * f + .5) * wear; c = c * (1 + 1.1 * edge[..., None]); q.over(m, c, None, None); q.R += (np.clip(rough + .22 * low - .14 * edge + .4 * f, .2, .95) - q.R) * m; q.M += (met * (1 - .38 * low) - q.M) * m; q.H += (.9 * a + .8 * b + .12 * f) * m
    if green is not None: v = step(g + .35 * b + .4 * low - .35 * edge, .12, .34) * m; q.over(v * .86, np.array(green) * (1 + 1.2 * f + .5 * b)[..., None], .86, .12); q.H += v * .10
    s = step(q.n(420, seed + 9, 2, (1, .10, .5), 1), .80, .93) * m; q.over(s * .30, np.array(base) * 1.9, .35, None); return q
def hornpaint(q, y, a, root=(.110, .078, .054), mid=(.300, .212, .135), tip=(.620, .520, .370), ribs=15, m=None, seed=0):
    """Horn: y along it (0 root, 1 tip), a round it (0..1). Rings grow close at the root, fibres run up it, the tip is worn pale, a few cracks."""
    m = np.ones(q.m.shape, np.float32) if m is None else m; n, f = q.n(38, seed), q.n(150, seed + 2, 2); yy = y + .012 * n * 2; w = ribs * (1.25 * yy - .45 * yy * yy); r = np.abs((w % 1) - .5) * 2; groove = step(r, .62, 1.) * (1 - step(y, .70, .95)); fib = q.n(60, seed + 4, 2) + .5 * np.sin(a * 2 * np.pi * 17 + 5 * n)
    c = ramp(y + .10 * n + .05 * f, (0, root), (.35, mid), (.72, np.array(mid) * 1.45), (.90, tip), (1, np.array(tip) * 1.12)) * (1 + .20 * fib + .35 * f)[..., None]; c = c * (1 - .62 * groove)[..., None] + c * (.30 * step(r, .30, .55) * (1 - step(r, .55, .68)) * (1 - y))[..., None]; k = step(q.n(26, seed + 6, 2, (1, .22, 1), 1), .84, .95) * step(y, .08, .2); q.over(m, c, .58, 0); q.over(k * m * .8, (.040, .028, .022), .85, 0); q.R -= .16 * step(y, .7, 1) * m; q.H += (-1.1 * groove + .35 * fib * .4 - .9 * k) * m; return q
def leather(q, base=(.150, .092, .058), m=None, stitch=None, seed=0):
    m = np.ones(q.m.shape, np.float32) if m is None else m; n, f, g = q.n(24, seed), q.n(190, seed + 1, 2), q.n(120, seed + 2, 1, kind=3); crack = 1 - step(g, .02, .10); edge = step(q.cx, .10, .40); c = np.array(base) * (1 + .7 * n + .5 * f + .75 * edge - .45 * crack)[..., None]; q.over(m, c, .72, 0); q.H += (-.25 * crack + .3 * n) * m
    if stitch is not None: q.over(stitch * m, (.34, .28, .19), .8, 0); q.H += .45 * stitch * m
    return q
def rust(q, m, seed=0): n = q.n(34, seed) + .5 * q.n(120, seed + 1, 2); q.over(step(n, -.05, .3) * m * .8, np.array((.215, .095, .042)) * (1 + 1.2 * q.n(200, seed + 2, 2))[..., None], .9, .25); return q


# ------------------------------------------------------------------------------------------------ cut out of a model we have
class Cut:
    """Whole pieces of a finished model, thinned, with its own paint: that is read off the nearest spot of the old skin."""
    def __init__(s, name, keep, tris=None):
        from touchhand import connected_components as cc; from stretch import Glb, OUT; G = Glb(os.path.join(OUT, name + '.glb')); p = G.g['meshes'][0]['primitives'][0]; a = p['attributes']; ex = next(n['extras'] for n in G.g['nodes'] if 'extras' in n); V = G.view(a['POSITION']).astype(float); UV = G.view(a['TEXCOORD_0']).astype(float); F = G.view(p['indices']).reshape(-1, 3).astype(int); o, c = ex['lods'][0] if 'lods' in ex else ex['whole']; F = F[o // 3:(o + c) // 3]
        w = np.unique(np.round(V * 2e4).astype(int), axis=0, return_inverse=True)[1].ravel(); n = w.max() + 1; f = w[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); lab = cc(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1][f[:, 0]]; box = lambda k: (V[F[lab == k]].reshape(-1, 3).min(0), V[F[lab == k]].reshape(-1, 3).max(0)); ok = np.isin(lab, [k for k in np.unique(lab) if keep(*box(k), int((lab == k).sum()))]); F, f = F[ok], f[ok]
        pic = lambda k: (lambda i: np.asarray(Image.open(io.BytesIO(bytes(G.b[G.g['bufferViews'][i['bufferView']].get('byteOffset', 0):][:G.g['bufferViews'][i['bufferView']]['byteLength']]))).convert('RGB'), np.float32) / 255)(next(i for i in G.g['images'] if i.get('name') == k)); B, O = pic('base'), pic('orm'); g = np.random.default_rng(1); ar = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); t = np.repeat(np.arange(len(F)), np.maximum(1, np.ceil(ar / ar.sum() * 160000)).astype(int)); b = g.dirichlet((1, 1, 1), len(t)); s.X = (V[F[t]] * b[..., None]).sum(1); uv = (UV[F[t]] * b[..., None]).sum(1) % 1; at = lambda M: M[np.clip((uv[:, 1] * len(M)).astype(int), 0, len(M) - 1), np.clip((uv[:, 0] * len(M)).astype(int), 0, len(M) - 1)]; s.C, s.O = at(B), at(O)
        u, q = np.unique(f, return_inverse=True); P = np.zeros((n, 3)); P[w] = V; P = P[u]; f = np.asarray(q).reshape(-1, 3)
        if tris and tris < len(f):
            import fast_simplification as fs; P, f = fs.simplify(P.astype(np.float32), f.astype(np.uint32), target_count=int(tris)); P = np.asarray(P, float); f = np.asarray(f).astype(int)
        s.P, s.F = P, f; s.tree = cKDTree(s.X)
    def mesh(s, bend=lambda P: P):
        """Points bent into their new shape; where each came from stays with it as its own coordinates (x and z round, y in the painter through `home`)."""
        s.B = bend(s.P.copy()); s.home = cKDTree(s.B); return s.B, s.P[:, :2], s.F
    def paint(s, q, back):
        """Old paint for every dot; back: from places on the thing as it is bolted on to places on the old model."""
        i = np.where(q.m); P = back(q.P[i]); j = s.tree.query(P)[1]; q.C[i] = s.C[j]; q.R[i] = s.O[j][:, 1]; q.M[i] = s.O[j][:, 2]; return q


# ------------------------------------------------------------------------------------------------ lying close to a body
def hits(V, F, O, D, far=True):
    """How far from O along D the skin is hit (the farthest hit, or the nearest); nan where it is not."""
    A, B, C = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; e1, e2 = B - A, C - A; out = np.full(len(O), np.nan)
    for i, (o, d) in enumerate(zip(np.asarray(O, float), np.asarray(D, float))):
        p = np.cross(d, e2); de = (e1 * p).sum(1); ok = np.abs(de) > 1e-14; iv = np.where(ok, 1 / np.where(ok, de, 1), 0); s = o - A; u = (s * p).sum(1) * iv; q = np.cross(s, e1); v = q @ d * iv; w = (e2 * q).sum(1) * iv; h = w[ok & (u >= -1e-4) & (v >= -1e-4) & (u + v <= 1.0002) & (w > 0)]
        if len(h): out[i] = h.max() if far else h.min()
    return out
class Round:
    """A head (or a limb) as seen from its own middle line: how far out the skin is at an angle a (0 front, + to the left hand) and a height y."""
    def __init__(s, t, bones, mid, low=-9, high=9): j = [t.bn.index(b) for b in bones]; w = t.W[:, j].sum(1); F = t.F[t.F.max(1) < len(w)]; X = t.V[F]; s.F = F[(w[F].min(1) > .6) & (X[..., 1].max(1) > low) & (X[..., 1].min(1) < high)]; s.V, s.mid, s.seen = t.V, np.array(mid, float), {}
    def d(s, a): return np.stack([np.sin(a), 0 * a, np.cos(a)], -1)
    def r(s, a, y):
        a, y = np.broadcast_arrays(np.asarray(a, float), np.asarray(y, float)); O = np.stack([0 * a + s.mid[0], y, 0 * a + s.mid[2]], -1); return hits(s.V, s.F, O.reshape(-1, 3), s.d(a).reshape(-1, 3)).reshape(a.shape)
    def at(s, a, y, r): a, y, r = np.broadcast_arrays(np.asarray(a, float), np.asarray(y, float), np.asarray(r, float)); return s.d(a) * r[..., None] + np.stack([0 * a + s.mid[0], y, 0 * a + s.mid[2]], -1)
def grid(P, closed=False):
    """Rows and columns of points (rows, columns, 3) into a shape; own coordinates: column, row (0..1)."""
    n, m = P.shape[:2]; i, j = np.meshgrid(np.arange(n - 1), np.arange(m - 1), indexing='ij'); a = (i * m + j).ravel(); b = a + m; U = np.stack(np.meshgrid(np.arange(m) / (m - 1), np.arange(n) / (n - 1)), -1).reshape(-1, 2); return P.reshape(-1, 3), U, np.concatenate([np.column_stack([a, a + 1, b]), np.column_stack([a + 1, b + 1, b])])
def smooth_ring(x, s):
    from scipy.ndimage import gaussian_filter1d as g; x = np.asarray(x, float); i = np.arange(len(x)); ok = np.isfinite(x); return g(np.interp(i, i[ok], x[ok]), s, mode='wrap')


# ------------------------------------------------------------------------------------------------ the slime lord's crown
def crown_slime(t):
    """A dead king's circlet, too small for him: pressed into the slime at the brow, and he has begun to grow over it."""
    k, j = t.k * .01, t.at['head']; H = t.V[t.W[:, t.bn.index('head')] > .8]; H = H[H[:, 1] > j[1] + 14 * k]; mid = (H.min(0) + H.max(0)) / 2; R = Round(t, ['head'], mid, low=j[1]); y0 = j[1] + 20.3 * k; tilt = 2.6 * k; T = np.linspace(-np.pi, np.pi, 72, endpoint=False); yb = lambda a: y0 + tilt * (np.cos(a) - 1) * .5 + .10 * k * np.sin(3 * a + 1); base = smooth_ring(np.nanmax([R.r(T, yb(T) + d * k) for d in (-.4, .3, .9)], 0), 2.2); dent = 1 + .010 * np.sin(5 * T + .4) + .008 * np.sin(9 * T + 2); band = base * dent - .06 * k * step(np.cos(T), .2, .8); rb = lambda a: np.interp((np.asarray(a) + np.pi) % (2 * np.pi), np.append(T + np.pi, 2 * np.pi), np.append(band, band[0]))
    # points: where, how high, half as wide, which way they lean, broken where
    PT = [(0, 6.4, .39, .04, 0), (.70, 4.2, .30, -.10, 0), (1.32, 4.6, .31, .16, .42), (1.98, 3.7, .33, -.05, 0), (2.62, 4.4, .30, .08, 0), (-2.98, 3.4, .34, 0, .50), (-2.36, 4.0, .27, -.18, 0), (-1.68, 3.8, .37, .10, 0), (-.86, 4.4, .42, .02, .55)]; A, C, L_ = [], [], []
    for a, h, w, lean, br in sorted(PT):
        for x, y in ((-1, 0), (-.70, .22), (-.40, .58), (0, 1), (.40, .58), (.70, .22)) if not br else ((-1, 0), (-.76, .16), (-.50, br * .84), (-.04, br * .55), (.38, br), (.72, .16)): A.append(a + x * w); C.append(h * y); L_.append(lean * y)
    A, C, L_ = np.array(A), np.array(C), np.array(L_); A, C, L_ = [np.append(x, x[0] + e) for x, e in ((A, 2 * np.pi), (C, 0), (L_, 0))]; y = yb(A); r = rb(A); row = lambda dy, dr, up=0.: R.at(A + L_ * up, y + (dy + C * up) * k, r + (dr + .22 * up * np.sin(A * 3 + 1) * np.minimum(C, 1.) + .13 * up * C) * k); B = grid(np.stack([row(-1.30, -.05), row(-1.25, .40), row(-.80, .40), row(-.62, .20), row(.66, .20), row(.84, .40), row(1.25, .38), row(1.32, .24), row(1.3, .24, .5), row(1.3, .17, 1), row(1.3, -.05, .5), row(1.2, -.10)]))
    out = lambda a, yy: np.nanmax([np.nan_to_num(R.r(a, yy)), np.where(np.abs(yy - yb(a)) < 1.45 * k, rb(a) + .40 * k, 0)], 0); tongues = []
    for a, w, l, up, dr in ((-.40, 1.5, 2.4, 2.9, .5), (.98, 1.6, 3.4, 2.8, .3), (2.25, 1.6, 3.0, 2.8, .4), (3.0, 1.2, 2.2, 2.6, -.3), (-2.05, 1.7, 3.4, 2.9, 0), (-1.38, 1.2, 2.2, 2.6, -.4)):      # he creeps over the rim and hangs down again
        s = np.array([0, .20, .42, .62, .80, .93, 1]); wide = np.array([1.9, 1.25, .92, .62, .56, .62, .06]) * w; thick = np.array([-.25, .30, .46, .42, .46, .60, -.02]); v = up + (-1.4 - l - up) * s; c = np.linspace(-1, 1, 5); rows = []
        for q in range(len(s)): yy = yb(np.array(a)) + v[q] * k; aa = a + dr * s[q] * .10 + c * wide[q] * .5 * k / rb(a); rows.append(R.at(aa, yy, out(aa, np.full(5, yy)) + (thick[q] * np.sqrt(np.clip(1 - c * c, 0, 1)) - .10) * k))
        tongues.append(grid(np.stack(rows)[::-1]))
    def paint(q):
        g = (q.part == 0).astype(np.float32); f, n = q.n(230, 5, 2), q.n(26, 6); row = q.U[..., 1] * 11; metal(q, (.480, .325, .120), (.060, .045, .026), (.085, .185, .130), dent=95, wear=.7, m=g, seed=3, rough=.44); inside = step(row, 9.2, 9.8) * g; q.over(inside * .7, (.045, .038, .026), .85, .3); chan = step(row, 2.9, 3.2) * (1 - step(row, 3.9, 4.2)) * g; a = np.arctan2(q.P[..., 0] * t.k - mid[0], q.P[..., 2] * t.k - mid[2]); w = np.abs((a * 24 / (2 * np.pi)) % 1 - .5) * 2; stud = (1 - step(np.hypot(w * 1.15, (row - 3.55) * 2.2), .52, .70)) * chan; q.H += 1.3 * stud; q.over(chan * (1 - stud) * .55, (.030, .032, .022), .85, .3); q.over(stud * .5, np.array((.50, .33, .12)) * (1 + f)[..., None], .36, .95)
        br = step(q.n(30, 11, 2, (1, .3, 1), 1), .86, .95) * g; q.H -= .9 * br; q.over(br * .8, (.022, .018, .012), .9, .2); s = 1 - g; q.over(s, np.array((.030, .125, .400)) * (1 + .35 * n)[..., None], .10, 0)
    t.mount('helm', [B, *tongues], 'head', paint, world=True, den=1.1, hard=.35, ao=lambda P: np.full(len(P), .95))


# ------------------------------------------------------------------------------------------------ horns and thorns that grow out of something
unit = lambda v: np.array(v, float) / (np.linalg.norm(v) + 1e-12)
def spike(b, d, L, r, bend=(0, 0, 0), n=8, m=9, foot=(1.55, 1.3), fn=9, thin=.80, k=.01):
    """A horn (part 1) in its riveted foot (part 2): b where on the skin, d which way out, L long and r thick (centimetres), bend: how far its tip is drawn aside."""
    b, d, bend = np.array(b, float), unit(d), np.array(bend, float); s = np.concatenate([[-.05], np.linspace(0, 1, m) ** .9]); P = b + (d * (s * L)[:, None] + bend * (np.clip(s, 0, 1) ** 2)[:, None]) * k; R = r * k * np.maximum((1 - np.clip(s, 0, 1)) ** thin, .012); horn = tube(P, R, n, up=np.cross(d, [.2, .3, 1.])); w, h = foot
    q = [(-.55, w * 1.10), (.22 * h, w * 1.04), (h, w * .74), (h * .92, w * .55)]; return horn, tube([b + d * a * k for a, _ in q], [x * r * k for _, x in q], fn, up=np.cross(d, [.2, .3, 1.]))
def horned(q, horn, foot, ribs=13, seed=0, hc=None, iron=((.230, .205, .180), (.050, .038, .030)), rivets=6):
    """Paint for spikes: horn and foot are masks over the parts."""
    y, a = q.U[..., 1], q.U[..., 0]; h, f = horn.astype(np.float32), foot.astype(np.float32); hornpaint(q, y, a, ribs=ribs, m=h, seed=seed, **(hc or {})); q.over(h * (1 - step(y, .05, .20)) * .6, (.022, .016, .012), .8, 0)
    metal(q, *iron, dent=130, wear=.55, m=f, seed=seed + 20, rough=.55, met=.55); w = np.abs((a * rivets) % 1 - .5) * 2; stud = (1 - step(np.hypot((1 - w) * 1.5, (y - .50) * 5.0), .55, .80)) * f; q.H += 1.5 * stud; q.over(stud * .6, (.34, .30, .25), .38, .9); rust(q, f * (1 - stud * .6) * step(q.n(24, seed + 31, 3) + .5 * step(np.abs(y - .55), .1, .5), .12, .45), seed + 30); return q


# ------------------------------------------------------------------------------------------------ the dragon knight
def dragon_horns(t):
    """A leather and iron circlet laid into her hair, the horns riveted to it; three thorns on each shoulder guard, each in an iron foot."""
    k = t.k * .01; mid = (0, 0, -1.2 * k); R = Round(t, ['head'], mid, low=1.66 * t.k); yb = lambda a: (178.6 + 2.0 * np.cos(a) - 1.6 * step(-np.cos(a), .1, 1)) * k; T = np.linspace(-np.pi, np.pi, 35); r = np.nanmax([R.r(T, yb(T) + d * k) for d in (-.8, 0, .8)], 0); r = smooth_ring(r[:-1], 1.0); r = np.append(r, r[0]); drop = 1.7 * np.clip(1 - np.abs(T) / .20, 0, 1)
    row = lambda dy, dr, s=0.: R.at(T, yb(T) + (dy - drop * s) * k, r + dr * k); band = grid(np.stack([row(-1.25, -.35, 1), row(-1.2, .16, 1), row(-.70, .40, 1), row(.66, .40), row(1.15, .14), row(1.2, -.35)]))
    a = 1.52; y = yb(np.array(a)); b = R.at(np.array(a), y, np.interp(a, T, r) - .2 * k); H = spike(b, (.94, .30, -.16), 18, 2.35, (-1.5, 8.6, -4.2), n=8, m=10, foot=(1.36, 1.8), fn=8, k=k, thin=.74); fl = lambda m: (m[0] * [-1, 1, 1], m[1], m[2][:, ::-1])
    def paint(q):
        p = q.part; c = (p == 0).astype(np.float32); row = np.interp(q.U[..., 1] * 5, [0, 1, 2, 3, 4, 5], [0, 1, 2.6, 4.4, 6, 7]); iron = step(row, 2.55, 2.75) * (1 - step(row, 4.3, 4.5)) * c; leather(q, (.165, .098, .058), c * (1 - iron), seed=2); metal(q, (.250, .220, .190), (.055, .042, .034), dent=110, wear=.6, m=iron, seed=5, rough=.52, met=.55); w = np.abs((q.U[..., 0] * 26) % 1 - .5) * 2; stud = (1 - step(np.hypot((1 - w) * 1.25, (row - 3.5) * 1.6), .45, .70)) * iron; q.H += 1.4 * stud; q.over(stud * .7, (.42, .31, .16), .36, .95); rust(q, iron * step(q.n(30, 8), .05, .3) * .8, 12); st = step(np.abs((q.U[..., 0] * 150) % 1 - .5), .22, .30); q.over(c * (1 - iron) * st * (step(row, 1.35, 1.5) * (1 - step(row, 1.75, 1.9)) + step(row, 5.3, 5.45) * (1 - step(row, 5.7, 5.85))) * .8, (.30, .24, .16), .8, 0)
        horned(q, (p == 1) | (p == 3), (p == 2) | (p == 4), ribs=17, seed=3)
    t.mount('helm', [band, *H, *map(fl, H)], 'head', paint, world=True, hard=.55)
    X = t.F[t.F.max(1) < len(t.W)]; X = X[(t.W[X][..., [t.bn.index(q) for q in ('clavL', 'armL', 'chest')]].sum(-1).min(1) > .5)]; S, roots = [], []
    for z, f, L, r, be in ((4.4, 54, 11.5, 1.70, (-1.0, 4.0, 2.2)), (.2, 36, 15.0, 2.0, (-.6, 4.5, -.6)), (-4.6, 62, 12.5, 1.80, (-1.0, 4.4, -3.2))):
        o = np.array([16.5, 146, z]) * k; d = unit([math.sin(math.radians(f)), math.cos(math.radians(f)), 0]); h = hits(t.V, X, [o], [d])[0]; b = o + d * (h - .25 * k); S += spike(b, unit(d + [0, 0, z * .03]), L, r, be, n=6, m=6, foot=(1.4, 1.35), fn=7, k=k); roots += [b, b]
    t.mount('shoulders', S, 'arm*', lambda q: horned(q, q.part % 2 == 0, q.part % 2 == 1, ribs=11, seed=9), world=True, bind=roots, hard=.55)


# ------------------------------------------------------------------------------------------------ the arcane sorcerer
def disc(c, u, v, n, R, seg, prof):
    """A round thing in its own plane: prof: (radius, height) from the middle of its face over the rim to the middle of its back; own coordinates: where in the round, -1..1 (as 0..1). A height may be a row, one for each edge."""
    a = np.arange(seg) / seg * 2 * np.pi; V, U, F = [], [], []; ringat = lambda r, h: c + (np.outer(np.cos(a), u) + np.outer(np.sin(a), v)) * r + np.outer(np.broadcast_to(h, seg), n); prev = None
    for i, (r, h) in enumerate(prof):
        o = sum(map(len, V)); me = np.array([o]) if r <= 0 else o + np.arange(seg); V.append(np.array([c + n * h]) if r <= 0 else ringat(r, h)); U.append(np.array([[.5, .5]]) if r <= 0 else np.column_stack([np.cos(a), np.sin(a)]) * r / R * .5 + .5)
        if prev is not None:
            j = np.arange(seg); k = (j + 1) % seg
            if len(prev) == 1: F.append(np.column_stack([0 * j + prev[0], me[j], me[k]]))
            elif len(me) == 1: F.append(np.column_stack([prev[j], 0 * j + me[0], prev[k]]))
            else: F.append(np.column_stack([prev[j], me[j], me[k]])); F.append(np.column_stack([prev[j], me[k], prev[k]]))
        prev = me
    return np.concatenate(V), np.concatenate(U), np.concatenate(F)
def sorcerer_moons(t):
    """Seven phases of the moon, beaten out of old brass, on a bow that two rods carry from his shoulders; and the stone on his breast, in gold."""
    k = t.k * .01; tilt = math.radians(27); c0 = np.array([0, 166.5, -19.5]) * k; u, v, n = np.array([1., 0, 0]), np.array([0, math.cos(tilt), -math.sin(tilt)]), np.array([0, math.sin(tilt), math.cos(tilt)]); at = lambda a, r=26., h=0.: c0 + (u * math.sin(a) * r + v * math.cos(a) * r + n * h) * k; M = []; info = []; g = np.random.default_rng(7)
    for i, (a, R, seg) in enumerate(((-90, 4.1, 14), (-61.5, 5.0, 16), (-32, 5.9, 18), (0, 7.1, 20), (32, 5.9, 18), (61.5, 5.0, 16), (90, 4.1, 14))):
        a = math.radians(a); uu, vv = u * math.cos(a) - v * math.sin(a), v * math.cos(a) + u * math.sin(a); R *= k; w = .55 * k; m = disc(at(a, h=.7), uu, vv, n, R, seg, [(0, .55 * k), (.78 * R, .12 * k), (.83 * R, w), (R, w * .75), (R * .985, -w), (0, -.45 * k)]); wob = 1 + .012 * np.sin(5 * np.arctan2(m[1][:, 1] - .5, m[1][:, 0] - .5) + i); M.append((m[0], (m[1] - .5) * wob[:, None] + .5, m[2])); info.append((i - 3) / 3.)
    A = np.radians(np.linspace(-99, 99, 19)); sec = np.array([(-.10, .75), (.32, 0), (-.10, -.75)]); B = np.stack([[at(a + 0 * q, 26 + r, h) for h, r in sec[[0, 1, 2, 0]]] for q, a in enumerate(A)]); bow = grid(B); bow = (bow[0], bow[1], bow[2][:, ::-1]); arms = []; plates = []
    X = t.F[t.F.max(1) < len(t.W)]
    for s in (1, -1):
        e = at(math.radians(98 * s)); o = np.array([18.5 * s, 175, -5.5]) * k; y = hits(t.V, X, [o], [(0, -1, 0)], far=False)[0]; b = o - np.array([0, y, 0]); P = [e, e + np.array([-.4 * s, -3.4, 2.6]) * k, (e + b) / 2 + np.array([1.8 * s, -1.6, 1.0]) * k, b + np.array([.5 * s, .3, -.2]) * k]; arms.append(tube(P, np.array([.42, .50, .55, .70]) * k, 5)); nn = unit([.55 * s, 1, -.25]); uu = unit(np.cross([0, 0, 1.], nn)); plates.append(disc(b, uu, np.cross(nn, uu), nn, 2.5 * k, 9, [(0, .95 * k), (1.5 * k, .62 * k), (2.5 * k, -.35 * k)]))
    par = M + [bow] + arms + plates; ph = np.array(info + [9] * 5)
    def paint(q):
        p = q.part; moon = (p < 7).astype(np.float32); f, m2, big = q.n(230, 5, 2), q.n(60, 6), q.n(22, 7); metal(q, (.400, .275, .110), (.040, .030, .020), (.070, .130, .100), dent=105, wear=.75, seed=11, rough=.46, met=.85)
        X, Y = (q.U[..., 0] - .5) * 2, (q.U[..., 1] - .5) * 2; r = np.hypot(X, Y); front = step(q.N @ n.astype(np.float32), .1, .3); face = moon * front * (1 - step(r, .775, .80)); f_ = ph[np.clip(p, 0, len(ph) - 1)].astype(np.float32); x = X * np.where(f_ < 0, -1, 1) / .80; yy = np.clip(np.abs(Y) / .80, 0, .999); term = (np.abs(f_) * 2 - 1) * np.sqrt(1 - yy * yy); lit = np.where(f_ == 0, 1., step(x - term + .06 * m2, -.03, .05)) * face; dark = face * (1 - lit)
        bk = moon * (1 - step(q.N @ n.astype(np.float32), -.3, -.1)); ang = np.arctan2(Y, X); ham = q.n(70, 21, 1, kind=2); q.over(bk, np.array((.420, .300, .160)) * (1 + .7 * big + .5 * m2 + .4 * f)[..., None], .66, .30); q.over(bk * step(big + .5 * m2, .10, .30) * .55, (.085, .125, .098), .82, .1); q.H += bk * (1 - step(ham, .10, .34)) * -.9; riv = (1 - step(np.hypot(r - .66, .66 * (np.abs((ang / (2 * np.pi) * 8) % 1 - .5) - .0) * 2 * np.pi / 8), .045, .075)) * bk; plate = bk * (1 - step(r, .40, .43)); q.over(bk * np.exp(-((r - .43) / .022) ** 2) * .8, (.040, .030, .020), .8, .2); q.over(plate * .45, (.520, .385, .210), .58, .35); q.H += plate * .6 + riv * 1.6; q.over(riv * .8, (.640, .490, .280), .50, .45)      # the back: beaten bronze, a plate and eight rivets
        q.over(dark, np.array((.052, .046, .058)) * (1 + 1.2 * m2 + .8 * f)[..., None], .70, .35); q.over(dark * step(q.n(120, 13, 2, kind=1), .78, .92) * .5, (.16, .12, .07), .5, .7); q.over(lit, np.array((.700, .575, .345)) * (1 + .55 * big + .45 * m2 + .4 * f)[..., None], .46, .30)
        sea = step(big + .4 * m2, .06, .22) * lit; q.over(sea * .55, (.360, .270, .150), .55, .3); cr = q.n(62, 15, 1, kind=2); c2 = q.n(135, 17, 1, kind=2); pit = (1 - step(cr, .10, .24)) + .6 * (1 - step(c2, .10, .22)); rim = step(cr, .14, .24) * (1 - step(cr, .26, .36)); q.over(np.clip(pit, 0, 1) * lit * .60, (.150, .100, .050), .66, .5); q.over(rim * lit * .55, (.92, .80, .54), .34, .4); q.H += (-1.1 * np.clip(pit, 0, 1) + .8 * rim) * face * (.4 + .6 * lit)
        q.H += face * 2.4 * np.sqrt(np.clip(1 - (r / .8) ** 2, 0, 1)); gr = moon * step(r, .78, .80) * (1 - step(r, .83, .86)); q.over(gr * front * .8, (.022, .017, .014), .85, .2); a = np.arctan2(Y, X); tick = moon * front * step(r, .88, .89) * (1 - step(r, .96, .97)) * step(np.abs((a * 36 / (2 * np.pi)) % 1 - .5), .36, .42); q.H -= .7 * tick; q.over(tick * .75, (.030, .022, .015), .8, .2)
        back = moon * (1 - front) * (1 - bk) * (1 - step(r, .9, .95)); q.over(back * .55, np.array((.085, .062, .042)) * (1 + m2)[..., None], .7, .5); q.over(step(q.n(300, 23, 2, (1, .2, 1), 1), .82, .93) * moon * .35, (.80, .66, .38), .35, .8)
    t.mount('shoulders', par, 'chest', paint, world=True, den=1.0, hard=.55, ao=lambda P: np.full(len(P), .97))
    # the stone
    P0 = np.array([[1.2, 141.6], [-.6, 141.6], [3.0, 141.6], [1.2, 143.2], [1.2, 140.0]]) * k; d = hits(t.V, X, np.column_stack([P0, np.full(5, .6)]), [(0, 0, -1)] * 5, far=False); Q = np.column_stack([P0, .6 - d]); nn = unit(np.cross(Q[2] - Q[1], Q[3] - Q[4])); uu = unit(np.cross([0, 1, 0], nn)); vv = np.cross(nn, uu); C = Q[0] + nn * .25 * k; O = 1.18
    sett = disc(C, uu, vv * O, nn, 2.9 * k, 16, [(1.75 * k, .55 * k), (2.0 * k, .95 * k), (2.45 * k, .72 * k), (2.9 * k, .30 * k), (2.95 * k, -.35 * k)]); stone = disc(C, uu, vv * O, nn, 1.9 * k, 10, [(0, 1.62 * k), (.98 * k, 1.55 * k), (1.62 * k, 1.12 * k), (1.92 * k, .50 * k)]); claws = [rod(C + (uu * math.cos(a) * 2.25 + vv * O * math.sin(a) * 2.25 + nn * .55) * k, C + (uu * math.cos(a) * 1.45 + vv * O * math.sin(a) * 1.45 + nn * 1.52) * k, .30 * k, .16 * k, n=4) for a in np.radians((45, 135, 225, 315))]
    def gold(q):
        s = (q.part == 1).astype(np.float32); f, m2 = q.n(300, 3, 2), q.n(80, 4); metal(q, (.500, .345, .130), (.050, .036, .020), (.080, .150, .110), dent=260, wear=.8, m=1 - s, seed=21, rough=.40); X, Y = (q.U[..., 0] - .5) * 2, (q.U[..., 1] - .5) * 2; r = np.hypot(X, Y); a = np.arctan2(Y, X); bead = np.abs(np.sin(a * 14)) * (q.part == 0) * step(r, .70, .74) * (1 - step(r, .82, .86)); q.H += 1.0 * bead; q.over((q.part == 0) * step(r, .68, .72) * (1 - step(r, .86, .90)) * (1 - step(bead, .25, .6)) * .8, (.035, .025, .016), .8, .3)
        flat = np.round((q.N @ uu.astype(np.float32)) * 7) * 13.7 + np.round((q.N @ vv.astype(np.float32)) * 7) * 7.3; tone = .75 + .5 * np.abs(np.sin(flat * 12.9)); core = np.clip(1 - r / .95, 0, 1); q.over(s, np.array((.115, .030, .230)) * (tone * (1 + .4 * m2))[..., None], .10, 0); q.over(s * step(q.cx, .05, .3) * .6, (.52, .34, .78), .12, 0); vein = step(q.n(140, 31, 2, kind=1), .80, .93) * s; q.over(vein * .5, (.50, .25, .85), .15, 0); scr = (1 - step(np.abs(X * .55 + Y * .8 - .18), .012, .035)) * step(X, -.55, -.4) * (1 - step(X, .45, .6)) * s; q.over(scr * .7, (.70, .60, .85), .5, 0); q.E += (s * (.16 + .85 * core ** 1.4) * (.75 + .5 * m2) * tone + .3 * vein * core)[..., None] * np.array((.50, .13, 1.), np.float32)
    t.mount('chest', [sett, stone, *claws], 'chest', gold, world=True, den=1.7, hard=.80, bind=[C] * 6, ao=lambda P: np.full(len(P), 1.))


# ------------------------------------------------------------------------------------------------ the death knight
def grave_thorns(t):
    """Three thorns on each shoulder plate, old dark horn in rusted iron feet; they go with the plate they are riveted to."""
    k = t.k * .01; X = t.F[t.F.max(1) < len(t.W)]; X = X[(t.W[X][..., [t.bn.index(q) for q in ('clavL', 'armL', 'chest')]].sum(-1).min(1) > .5)]; S, roots = [], []
    for z, f, L, r, be in ((-3.8, 24, 11.5, 2.0, (-1.4, 3.6, 2.0)), (-7.4, 42, 16.5, 2.5, (.6, 6.0, -1.5)), (-11.2, 60, 13.0, 2.15, (1.0, 5.6, -3.4))):
        o = np.array([17, 143, z]) * k; d = unit([math.sin(math.radians(f)), math.cos(math.radians(f)), 0]); h = hits(t.V, X, [o], [d])[0]; b = o + d * (h - .3 * k); S += spike(b, unit(d + [0, 0, (z + 7.4) * .05]), L, r, be, n=7, m=8, foot=(1.42, 1.5), fn=8, k=k, thin=.70); roots += [b, b]
    t.mount('shoulders', S, 'arm*', lambda q: horned(q, q.part % 2 == 0, q.part % 2 == 1, ribs=12, seed=4, hc=dict(root=(.125, .100, .085), mid=(.300, .245, .200), tip=(.640, .570, .450)), iron=((.200, .190, .185), (.050, .038, .032))), world=True, bind=roots, hard=.55)


# ------------------------------------------------------------------------------------------------ the dragoon's wings
def patch(t, X, c, u, v, d, nu, nv, off=.4, edge=1., k=.01, over=1.):
    """A piece of leather that lies on the body: a grid of places round c, spanned by u and v, dropped onto the skin along d; its rim touches, its middle stands off a little."""
    A, B = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(-1, 1, nv)); r = np.maximum(np.abs(A), np.abs(B)); R = np.hypot(A, B); s = np.where(R > 0, 1 / np.maximum(R / np.maximum(r, 1e-6), 1e-6), 1) * .55 + .45; O = np.array(c)[None, None] + (A * s)[..., None] * u + (B * s)[..., None] * v; d = unit(d); h = hits(t.V, X, (O - d * 30 * k).reshape(-1, 3), [d] * (nu * nv), far=False).reshape(nv, nu); m = np.nanmedian(h); h = np.where(np.isfinite(h) & (np.abs(h - m) < 5 * k), h, m); from scipy.ndimage import gaussian_filter as g; h = np.minimum(g(h, .8, mode='nearest'), h) ; P = O - d * 30 * k + d * (h - np.where(r > .99, -.25, off) * k)[..., None]; V, U, F = grid(P); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]).sum(0); return V, U, F if n @ d < 0 else F[:, ::-1]
def dragon_wings(t):
    """Two wings off a young drake, dried and wired: jointed fingers of bone with a claw at the bend, skin with veins, holes and a frayed hem, laced to his shoulder straps."""
    k = t.k * .01; X = t.F[t.F.max(1) < len(t.W)]; X = X[t.W[X][..., [t.bn.index(q) for q in ('clavL', 'armL', 'chest', 'neck', 'spine')]].sum(-1).min(1) > .5]; p = lambda *a: np.array(a, float)
    root, elbow, wrist = p(15.8, 150.0, -14.5), p(20.0, 161.5, -20.5), p(25.5, 168.5, -20.0); tips = [p(38.5, 182.5, -31), p(47.0, 163.5, -37), p(41.5, 145.5, -35.5), p(29.5, 134.0, -28.5)]; end = p(13.0, 143.0, -17.0); up = unit(np.cross(tips[0] - wrist, tips[2] - wrist)); up = up if up[2] > 0 else -up; g = np.random.default_rng(5)
    def finger(T, s, bow): s = np.asarray(s)[..., None]; L = np.linalg.norm(T - wrist); return wrist + (T - wrist) * s + up * (4 * s * (1 - s) * bow) + p(0, 1, 0) * (4 * s * (1 - s) * bow * .55)
    bones = []; J = np.array([0, .03, .30, .345, .39, .66, .695, .73, 1.0]); Rr = np.array([.62, .92, .50, .78, .44, .34, .55, .30, .05])
    for i, T in enumerate(tips): bones.append(tube(finger(T, J, 2.6) * k, Rr * k * (1.12 - .08 * i), 4, up=up))
    arm = tube(np.array([root, root * .75 + elbow * .25 + p(-.6, 0, -.8), root * .3 + elbow * .7 + p(-.5, .4, -.4), elbow, elbow * .5 + wrist * .5 + p(-.2, .7, 0), wrist + (elbow - wrist) * .06, wrist + unit(wrist - elbow) * .9]) * k, np.array([1.5, 1.15, 1.05, 1.55, .95, 1.35, .5]) * k, 7, up=(0, 0, 1)); cl = wrist + p(.2, .6, .4); claw = tube(np.array([cl, cl + p(.6, 2.2, 1.6), cl + p(1.9, 3.7, 3.4), cl + p(3.6, 4.1, 5.0)]) * k, np.array([1.05, .85, .48, .03]) * k, 5)
    # skin: four sails between the fingers and the arm
    sails = []; ribs = [(lambda s, T=T: finger(T, s, 2.6)) for T in tips] + [lambda s: np.where(np.asarray(s)[..., None] < .45, wrist + (elbow - wrist) * (np.asarray(s)[..., None] / .45), elbow + (end - elbow) * ((np.asarray(s)[..., None] - .45) / .55))]; vs = np.array([.0, .36, .70, 1.0]); us = np.array([0, .14, .34, .52, .72, .87, 1.0]); torn = {0: (3, .74), 1: (2, .70), 2: (4, .80), 3: (3, .78)}; gone = {(1, 1, 3), (2, 1, 1), (0, 1, 2)}
    for i in range(4):
        P = np.zeros((len(vs), len(us), 3))
        for a, u_ in enumerate(us):
            sc = 1 - .23 * math.sin(math.pi * u_) ** .8 + (0 if a in (0, len(us) - 1) else g.normal(0, .035)); sc = min(sc, torn[i][1]) if a == torn[i][0] else sc; v_ = vs * sc * .985; q = ribs[i](v_) * (1 - u_) + ribs[i + 1](v_) * u_; sag = np.sin(np.pi * u_) * np.sin(np.pi * np.clip(vs * .9 + .08, 0, 1)) * 2.4; P[:, a] = q - up * sag[:, None] + (g.normal(0, .32, (len(vs), 3)) * (0 if a in (0, len(us) - 1) else 1) * (vs[:, None] > .1))
        for s_, r_, c_ in gone:
            if s_ == i: mid = P[r_:r_ + 2, c_:c_ + 2].reshape(-1, 3).mean(0); [P.__setitem__((r_ + a, c_ + b), P[r_ + a, c_ + b] + (mid - P[r_ + a, c_ + b]) * z) for (a, b), z in zip(((0, 0), (0, 1), (1, 1), (1, 0)), g.permutation([-.12, .38, .10, .22]))]
        V, U, F = grid(P); nu = len(us) - 1; cell = np.repeat(np.arange(len(F) // 2)[None], 2, 0).ravel(); F = F[~np.isin(cell, [r * nu + c for s, r, c in gone if s == i])]; thin = (.16 * (1 - .8 * U[:, 1]))[:, None] * up; fl = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ up > 0; U = np.column_stack([(i + U[:, 0]) / 4, U[:, 1]]); F = F if fl else F[:, ::-1]; sails.append(((np.concatenate([V + thin, V - thin])) * k, np.concatenate([U, U]), np.concatenate([F, F[:, ::-1] + len(V)])))
    pad = patch(t, X, root * k + np.array([-.1, -.8, 0]) * k, np.array([3.9, 1.0, 0]) * k, np.array([-1.1, 5.2, 0]) * k, (0, -.25, 1), 5, 4, off=.7, k=k); cuff = tube(np.array([root + (elbow - root) * s + p(-.3, 0, -.4) for s in (-.10, .02, .22, .24)]) * k, np.array([2.5, 2.15, 1.75, 1.2]) * k, 8, up=(0, 0, 1)); W = (wrist * k).astype(np.float32); parts = [arm, *bones, claw, *sails, pad, cuff]; UU, = (up.astype(np.float32),)
    def paint(q):
        P = q.P * t.k; b = (q.part < 5).astype(np.float32); c = (q.part == 5).astype(np.float32); s = ((q.part > 5) & (q.part < 10)).astype(np.float32); le = (q.part >= 10).astype(np.float32); f, n, big = q.n(240, 3, 2), q.n(70, 4), q.n(18, 5); y = q.U[..., 1]
        jo = np.max([1 - step(np.abs(y - a), .01, .045) for a in (.02, .345, .695)], 0) * (q.part > 0) + (1 - step(np.abs(y * 6 - 3), .2, .7)) * (q.part == 0); fib = q.n(330, 8, 2, (.35, .35, .35), 1); bone = ramp(np.clip(.55 + .8 * n + .35 * f - .30 * jo, 0, 1), (0, (.120, .082, .054)), (.45, (.330, .265, .185)), (1, (.500, .435, .320))); q.over(b, bone, .82, 0); q.over(b * step(fib, .70, .9) * .45, (.10, .068, .045), .75, 0); q.over(b * step(q.cx, .12, .35) * .30, (.56, .50, .38), .75, 0); q.H += b * (.5 * n + .25 * f)
        hornpaint(q, y, q.U[..., 0], ribs=6, m=c, seed=5, root=(.09, .065, .05), mid=(.24, .18, .13)); D = P - W; r = np.linalg.norm(D, axis=-1) / k; D = D / (np.linalg.norm(D, axis=-1, keepdims=True) + 1e-6); w2 = r * .012; XX = (D[..., 0] * 1.0 + .10 * n, D[..., 1] * 1.0 + .06 * big, D[..., 2] + r * .010)
        vein = q.nx(XX, 5.2, 31, 2, 1); fine = q.nx((P[..., 0] / k * .10 + .3 * n, P[..., 1] / k * .10, P[..., 2] / k * .10), 1.9, 33, 3, 1); v1 = top(vein, s, .86, .955) * (1 - .5 * step(r, 16, 34)); v2 = top(fine, s, .84, .95); u4 = q.U[..., 0] * 4; mid = 1 - np.abs((u4 % 1) - .5) * 2; rim = step(y + .10 * n, .74, 1.0); light = np.clip(.65 * rim + .45 * step(mid, .35, 1.) * step(y, .3, .8) + .5 * big, 0, 1); side = step(q.N @ UU, -.1, .1)
        skin = ramp(np.clip(.18 + .70 * light + .25 * n + .10 * f, 0, 1), (0, (.085, .024, .022)), (.35, (.205, .050, .040)), (.70, (.400, .118, .068)), (1, (.600, .245, .120))); q.over(s, skin * (.80 + .20 * side)[..., None], .84, 0); q.over(s * v2 * .45, (.115, .022, .026), .82, 0); q.over(s * v1 * .75, (.070, .016, .022), .80, 0); q.H += s * (.9 * v1 + .45 * v2 + .35 * n)
        pores = q.n(520, 41, 1, kind=2); q.over(s * (1 - step(pores, .1, .3)) * .25, (.06, .02, .02), None, None); wr = top(q.nx((u4 * 9 + .5 * n, y * 1.2, u4 * 0), 1., 43, 2, 1), s, .70, .92) * s * (1 - rim); q.H += .5 * wr; hem = step(y + .10 * n + .06 * f + .05 * q.n(150, 47, 2), .84, .98) * s; q.over(hem * .92, (.022, .012, .011), .92, 0); near = (1 - step(np.minimum(u4 % 1, 1 - u4 % 1), .02, .10)) * s; q.over(near * .55, (.060, .026, .022), .65, 0); sc = top(q.n(48, 45, 2, (1, .25, 1), 1), s, .975, .992) * s; q.over(sc * .55, (.62, .36, .25), .5, 0)
        leather(q, (.160, .100, .062), le, seed=9); a = q.U[..., 0]; e = np.minimum(np.minimum(a, 1 - a), np.minimum(y, 1 - y)) * (q.part == 10); seam = step(e, .10, .12) * (1 - step(e, .135, .155)); th = step(np.abs(((a + y) * 13) % 1 - .5), .16, .24); q.over(seam * th * .85, (.36, .29, .20), .8, 0); q.H += .5 * seam * th; ri = (1 - step(np.hypot(np.abs(a - .5) - .33, np.abs(y - .5) - .33), .035, .055)) * (q.part == 10); q.over(ri, (.42, .31, .15), .38, .9); q.H += 1.5 * ri; la = step(np.abs((y * 5) % 1 - .5), .28, .38) * (q.part == 11); q.H += .9 * la; q.over(la * .5, (.26, .19, .12), .75, 0)
    t.mount('shoulders', parts, 'chest', paint, world=True, both=True, den=.86, hard=.25, ao=lambda P: np.full(len(P), .96))


# ------------------------------------------------------------------------------------------------ the witch's crow
def crow(t, x=19.0, z=1.0):
    """He sits in her feathers to the ankles, wings folded, head turned to whoever is looking."""
    k = t.k * .01; X = t.F[t.F.max(1) < len(t.W)]; h = np.nanmedian(hits(t.V, X, [np.array([x + a, 175, z + b]) * k for a, b in ((0, 0), (1.5, 1), (-1.5, 1), (0, -1.5))], [(0, -1, 0)] * 4, far=False)); foot = np.array([x * k, 175 * k - h - 3.0 * k, z * k]); p = lambda *a: np.array(a, float); turn_ = math.radians(26); look = math.radians(30); L = []
    def head(P): P = P.copy(); w = step(P[:, 1], 11.5, 15)[:, None]; c, s = math.cos(look), math.sin(look); Q = P - [0, 0, 5]; return P * (1 - w) + (np.column_stack([Q[:, 0] * c + Q[:, 2] * s, Q[:, 1], -Q[:, 0] * s + Q[:, 2] * c]) + [0, 0, 5]) * w
    path = p([0, 5.6, -11], [0, 6.4, -8.5], [0, 7.3, -5], [0, 8.3, -1.2], [0, 10.0, 2.2], [0, 12.4, 4.2], [0, 14.6, 5.0], [0, 16.4, 5.9], [0, 16.8, 7.5], [0, 16.5, 8.9]); body = tube(path, [.5, 1.9, 3.3, 4.3, 4.35, 3.35, 2.75, 2.75, 2.15, 1.2], 9, up=(1, 0, 0), flat=.92); body = (head(body[0]), body[1], body[2]); beak = tube(p([0, 16.55, 8.3], [0, 16.6, 9.8], [0, 16.2, 11.6], [0, 15.0, 13.1]), [1.25, 1.0, .68, .04], 6, up=(1, 0, 0), flat=1.05); beak = (head(beak[0]), beak[1], beak[2])
    g = np.random.default_rng(3); wings = []
    for s in (1, -1):
        rows = []
        for i, v in enumerate(np.linspace(0, 1, 8)):
            c = p(3.6 - 2.3 * v ** 1.6, 12.0 - 7.2 * v, 3.6 - 20.5 * v); top_ = c + p(-1.5 * (1 - v), 1.6 * (1 - v ** 2) + .2, 0); w = 6.4 * math.sin(math.pi * min(1, .16 + .62 * v)) * (1 - .62 * v ** 3) + (.75 if i % 2 else -.35) * (i > 1); low = c + p(.7 - .6 * v, -w, -.8 - 1.6 * v); mid = (top_ + low) / 2 + p(1.35 * (1 - .75 * v), 0, 0); rows.append([top_, top_ * .35 + mid * .65 + p(.35, .25, 0), mid * .45 + low * .55 + p(.25, 0, 0), low])
        P = np.array(rows) * [s, 1, 1]; V, U, F = grid(P); V2 = V - p(.35 * s, 0, 0); wings.append((np.concatenate([V, V2]), np.concatenate([U, U]), np.concatenate([F if s < 0 else F[:, ::-1], (F[:, ::-1] if s < 0 else F) + len(V)])))
    tail = []; A = np.radians(np.linspace(-15, 15, 6)); R1 = [10.6, 12.6, 12.0, 13.4, 12.2, 10.8]; P = np.array([[p(math.sin(a) * r, 5.4 - .18 * r + .5 * math.cos(a * 6), -8 - math.cos(a) * r) for a, r in zip(A, (np.array(R1) if j == 2 else np.full(6, (1.0, 6.5)[j])))] for j in range(3)]); V, U, F = grid(P); tail = (np.concatenate([V, V - p(0, .4, 0)]), np.concatenate([U, U]), np.concatenate([F, F[:, ::-1] + len(V)]))
    legs, toes = [], []
    for s in (1, -1):
        legs.append(tube(p([s * 1.7, 6.0, -1.0], [s * 1.8, 3.4, -.7], [s * 1.8, 1.9, -.2], [s * 1.8, .5, .2]), [1.7, 1.35, .55, .38], 5, up=(1, 0, 0)))
        for a, l in ((-24, 3.3), (2, 3.8), (28, 3.3), (180, 2.4)): a = math.radians(a); d = p(math.sin(a), 0, math.cos(a)); b = p(s * 1.8, .45, .2); toes.append(tube(np.array([b, b + d * l * .6 + p(0, .25, 0), b + d * l + p(0, -.55, 0)]), [.40, .34, .03], 3))
    M = [body, beak, *wings, tail, *legs, *toes]; c, s = math.cos(turn_), math.sin(turn_); M = [(np.column_stack([v[:, 0] * c + v[:, 2] * s, v[:, 1], -v[:, 0] * s + v[:, 2] * c]) * 1.06 * k + foot, u, f) for v, u, f in M]; eye = [head(p([e * 2.15, 17.3, 7.35]))[0] for e in (1, -1)]; eye = np.array([[v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c] for v in eye]) * 1.06 * k + foot
    def paint(q):
        P = q.P * t.k; f, n, big = q.n(420, 3, 2), q.n(110, 4), q.n(30, 5); a, y = q.U[..., 0], q.U[..., 1]; bo, wi, ta = (q.part == 0), (q.part == 2) | (q.part == 3), (q.part == 4); lg = ((q.part == 5) | (q.part == 6)); toe = q.part > 6; m = q.m.astype(np.float32)
        def tiles(u, v, nu, nv):                                                     # feathers like tiles: which, how far from its middle, how far down
            r = np.floor(v * nv); x = (u * nu + .5 * (r % 2)) % 1 - .5; d = v * nv - r; return r, x, d
        r, x, d = tiles(a + .012 * n, y + .012 * n, 11, 17); lap = d - 1.15 * x * x * 1.6; body_ = np.clip(.35 + .75 * (lap % 1), 0, 1); edge = step(lap % 1, .80, .95); shaft = (1 - step(np.abs(x), .03, .09)) * step(d, .1, .3)
        u2, v2 = a, y; long_ = v2 * 9; lx = (long_ + 1.8 * u2) % 1; prim_ = step(u2, .38, .48); r3, x3, d3 = tiles(v2 + .01 * n, u2 / .45, 13, 3); covert = np.clip(.35 + .7 * ((d3 - 1.6 * x3 * x3) % 1), 0, 1); wtone = np.where(prim_ > .5, .35 + .65 * lx, covert); wedge = np.where(prim_ > .5, step(lx, .86, .95), step((d3 - 1.6 * x3 * x3) % 1, .82, .95)); wsh = np.where(prim_ > .5, 1 - step(np.abs(lx - .45), .03, .08), 0)
        tx = (a * 5) % 1; tone = np.where(wi, wtone, np.where(ta, .35 + .65 * tx, body_)); ed = np.where(wi, wedge, np.where(ta, step(tx, .86, .95), edge)); sh = np.where(wi, wsh, np.where(ta, 1 - step(np.abs(tx - .45), .03, .08), shaft)); sheen = np.clip(.55 * step(q.N[..., 1], -.2, .8) + .8 * big + .3 * n, 0, 1); c0 = np.array((.030, .032, .040), np.float32)[None, None] * (1 - sheen[..., None]) + np.array((.035, .105, .125), np.float32) * sheen[..., None]; vio = step(big + .4 * n, .10, .30)[..., None]; c0 = c0 * (1 - .5 * vio) + np.array((.075, .052, .125), np.float32) * .5 * vio
        q.over(m, c0 * (.62 + 1.75 * tone * (1 + .5 * f))[..., None], .42, .05); q.over(ed * .60, np.array((.190, .220, .240)) * (1 + f)[..., None], .5, 0); q.over((1 - step(tone, .36, .50)) * .7, (.010, .011, .014), .7, 0); q.over(sh * .35, (.13, .14, .15), .45, 0); q.H += .55 * tone + .35 * sh
        thr = bo * step(y, .48, .54) * (1 - step(y, .74, .80)); hk = q.n(160, 9, 2, (1, .22, 1), 1); q.over(thr * step(hk, .5, .68) * .55, (.095, .110, .125), .5, 0); q.H += thr * hk * .8
        be = (q.part == 1).astype(np.float32); q.over(be, np.array((.085, .078, .072)) * (1 + 1.2 * n + .6 * f)[..., None], .38, 0); q.over(be * step(q.cx, .1, .35) * .5, (.26, .24, .21), .3, 0); q.over(be * (1 - step(y, .10, .30)) * .75, (.028, .028, .032), .7, 0); my = (1 - step(np.abs(np.abs(a - .5) - .25), .012, .035)) * be * (1 - step(y, .8, .95)); q.over(my * .0, (.02, .015, .015)); q.H -= .0 * my
        q.over(lg * step(y, .45, .62) + toe, np.array((.105, .098, .090)) * (1 + .8 * n + .6 * np.sign(np.sin(y * 60)) * .25)[..., None], .6, 0); q.over(toe * step(y, .68, .8), (.028, .025, .024), .35, 0)
        rim = bo | wi | ta; side = step(np.abs(q.N[..., 1]), -.1, .75); q.over(rim * step(tone, .55, .95) * (.30 + .40 * side), np.array((.088, .125, .200)) * (1 + .6 * f + .5 * n)[..., None], .34, .12); q.over(ed * rim * .55, (.270, .330, .420), .40, .05)
        for e in eye: D = np.linalg.norm(P - e, axis=-1) / k; q.over((bo | be.astype(bool)) * (1 - step(D, .78, 1.02)), (.018, .017, .020), .6, 0); q.over(bo * (1 - step(D, .52, .66)), (.80, .78, .62), .12, 0); q.over(bo * (1 - step(D, .20, .30)), (.010, .010, .012), .06, 0)
    t.mount('shoulders', M, 'armL', paint, world=True, hold='clavL', den=1.7, hard=.45, ao=lambda P: np.clip(.70 + .3 * (P[:, 1] - P[:, 1].min()) / .06, 0, 1))


# ------------------------------------------------------------------------------------------------ hands
def fists(t, edge, skin=(.62, .42, .32), hem=(.105, .072, .048), thumb=None):
    """Fingers that come out of a glove: worn threads and a shadow at its edge (edge: its height at rest, centimetres; thumb: the same for the thumb), knuckles, creases, black under the nails."""
    y = t.P[..., 1] / t.k * 100; w = t.soft(t.w('hand', 'fing', 'tip') * step(t.w('hand', 'fing', 'tip'), .3, .6), 1); ax = np.abs(t.P[..., 0]) / t.k * 100; j = t.at['handL'] / t.k * 100; th = step(-(ax - j[0]), 1.2, 2.4) if thumb else 0 * y; e = edge * (1 - th) + (thumb or edge) * th; n, f = t.noise(30, 71), t.noise(110, 72, 2); d = e - y + .35 * n * 2 + .5 * f; bare_ = t.soft(w * step(t.B0[..., 0] - t.B0[..., 2], .07, .13) * step(t.B0 @ LUM, .26, .34) * step(d, -.4, .1), 1)
    t.over(bare_ * (1 - step(d, .1, 1.5)) * .75, (.085, .050, .038), .85, 0); t.over(bare_ * step(d, 1.2, 6) * step(f + .6 * n, -.1, .3) * .30, (.115, .080, .058), .85, 0); gap = step(t.wide(t.B0 @ LUM, 5) - t.B0 @ LUM, .015, .06) * bare_; t.over(gap * .8, (.075, .038, .030), .8, 0); [t.over(bare_ * (1 - step(np.abs(d - c), .12, .32)) * step(n + .4 * f, -.15, .15) * .5, (.170, .085, .065), .7, 0) for c in (2.6, 2.95, 5.2)]; nk = bare_ * (1 - step(np.abs(d - 2.75), .5, 1.2)) * step(n, -.2, .2); t.over(nk * .30, (.420, .165, .125), .6, 0)
    lip = w * (1 - step(np.abs(d + .25), .15, .45)); t.over(lip * step(f, -.12, .10) * .7, np.array(hem) * 2.1, .9, 0); t.over(w * (1 - bare_) * (1 - step(np.abs(d + .9), .1, .35)) * .5, np.array(hem) * .55, .9, 0); return bare_


# ------------------------------------------------------------------------------------------------ the falconer's brooch
def moon_brooch(t, y=147.2, x0=0.):
    """A new moon of beaten old gold, pinned through the braided collar in front: horns up, a boss with his four-armed wheel where it is thickest."""
    k = t.k * .01; X = t.F[t.F.max(1) < len(t.W)]; z = lambda x, yy: np.nan_to_num(hits(t.V, X, [np.array([(x + x0) * k, yy * k, 40 * k])], [(0, 0, -1)], far=False), nan=99 * k)[0]; back = max(40 * k - z(x, yy) for x in (-3, 0, 3) for yy in (y - 1.2, y, y + 1.2)); o = np.array([x0 * k, y * k, back + .55 * k]); a = np.radians(np.linspace(-222, 42, 13)); r = 4.15; s = np.linspace(-1, 1, 13); w = np.maximum(1.32 * (1 - np.abs(s) ** 2.1), .07); up = 1.25 * np.sin(np.pi * (s * .5 + .5)); rows = []
    for dr, dz in ((-1.0, -.05), (-.96, .30), (-.10, .82), (.96, .30), (1.0, -.05), (0, -.45), (-1.0, -.05)): R_ = r + dr * w; rows.append(np.column_stack([np.cos(a) * R_, np.sin(a) * R_ * .96 + 1.0, dz * np.minimum(w, 1) + .25 * s * s * 1.6]) * k + o)
    V, U, F = grid(np.stack(rows)); fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); front = V[F].mean(1)[:, 2] > o[2] + .4 * k; F = F[:, ::-1] if fn[front, 2].sum() < 0 else F; print('moon', 'turned' if fn[front, 2].sum() < 0 else 'right'); moon = (V, U, F); c = o + np.array([0, (1.0 - r * .96), .55]) * k; boss = disc(c, np.array([1., 0, 0]), np.array([0, 1., 0]), np.array([0, 0, 1.]), 1.75 * k, 14, [(0, .52 * k), (.95 * k, .46 * k), (1.18 * k, .62 * k), (1.62 * k, .58 * k), (1.75 * k, .20 * k), (1.70 * k, -.5 * k)]); b0 = np.array([-3.5, .9, .30]) * k + o; pin = tube(np.array([b0 + np.array([x, .34 * x * 0, 0]) * k for x in (0, 3.5, 7.0)]), [.26 * k, .30 * k, .26 * k], 5, up=(0, 0, 1))
    def paint(q):
        metal(q, (.345, .258, .135), (.055, .042, .026), (.095, .140, .100), dent=120, wear=.55, seed=4, rough=.60); m0, m1 = (q.part == 0).astype(np.float32), (q.part == 1).astype(np.float32); f = q.n(260, 6, 2); q.C *= (1 - .38 * m1 * (1 - .5 * step(q.cx, .1, .4)))[..., None]; q.R += (.66 - q.R) * m1 * .8; q.M *= 1 - .25 * m1; row = q.U[..., 1] * 6; g = (1 - step(np.abs(row - 1.25), .10, .24)) + (1 - step(np.abs(row - 2.75), .10, .24)); tick = step(np.abs((q.U[..., 0] * 30) % 1 - .5), .30, .42) * step(row, 1.35, 1.5) * (1 - step(row, 2.5, 2.65)) * step(np.abs(q.U[..., 0] - .5), .16, .2) * (1 - step(np.abs(q.U[..., 0] - .5), .38, .42)); cutl = np.clip(g + tick, 0, 1) * m0; q.H -= 1.1 * cutl; q.over(cutl * .60, (.070, .048, .028), .85, .3)
        x, y_ = q.U[..., 0] * 2 - 1, q.U[..., 1] * 2 - 1; rr = np.hypot(x, y_); fld = (1 - step(rr, .56, .64)) * m1; arm = np.minimum(np.abs(x), np.abs(y_)); q.over(fld * step(arm, .06, .12) * .85, np.array((.060, .046, .028)) * (1 + 1.5 * f)[..., None], .85, .4); q.H += (1 - step(arm, .06, .12)) * fld * 1.2 + step(rr, .60, .68) * m1 * .8
    t.mount('chest', [moon, boss, pin], 'chest', paint, world=True, den=1.5, hard=.5, ao=lambda P: np.full(len(P), .92))


def clasp(t, x, y, r, face='old', n=8, boss=0., rim=.80, seg=None, base=(.510, .412, .268), rough=.62, met=.42, lift=0., R=None, turn=0., centre=True, fit=None, pin=True, deep=None, stiff=True):
    """A clasp that is round on the model: the lump of the raw body has seven to ten corners and the wheel only painted on. x, y, r: where it lies seen from in front and how big it is, in centimetres (read them off the ruler). It is measured (its plane, its corners, the cloth round it), its points sink into the new one, and a disc with `seg` edges is put over it, whose skirt goes down into the cloth all round. It goes stiffly with the skin it sits on.
    face 'old': it wears the paint the lump had, drawn from its corners out to the circle (boss: share of the radius that is a raised boss; rim: where the raised rim begins). 'wheel': cast anew, n spokes that stand out, hub, a pin behind (pin=False: none, and a hub with one step less, for a body that is near its limit). fit: where neighbours touch the lump its outline cannot be measured: 'circle' takes r all round, 'oval' the smooth part of what was measured. Never six spokes: that reads as a six-pointed star.
    deep: how far the rim stands over the cloth round it, in centimetres (1.5 is a brooch, 4 is a jar lid); None: as high as the old lump was. stiff: cloth and strap below and close round it hang from the same bones as the disc and give way to their own over one more radius; else the old lump comes through the disc as soon as he moves."""
    assert n != 6, 'no wheel with six spokes'
    seg = seg or (24 if r < 3.4 else 28)
    if not hasattr(t, 'src'): t.src = t.B.copy(), t.O.copy()                                                             # the paint of all the lumps, before the first grime
    cm = 100 / t.k; N = len(t.W); X = t.V[:N] * cm; F = t.F[t.F.max(1) < N]; F = F[(np.hypot(X[:, 0] - x, X[:, 1] - y) < 3.2 * r + 3)[F].any(1)]; g = np.array([(i, j) for i in np.linspace(-.75, .75, 7) for j in np.linspace(-.75, .75, 7) if math.hypot(i, j) < .8]) * r + [x, y]; z = 60 - hits(X, F, np.column_stack([g, np.full(len(g), 60.)]), np.tile([0, 0, -1.], (len(g), 1)), far=False); ok = np.isfinite(z) & (np.abs(z - np.nanmedian(z)) < 2.5); A = np.column_stack([g, np.ones(len(g))]); p = np.linalg.lstsq(A[ok], z[ok], rcond=None)[0]
    w = np.array([-p[0], -p[1], 1.]); w /= np.linalg.norm(w); u = np.array([1., 0, p[0]]); u /= np.linalg.norm(u); v = np.cross(w, u); c = np.array([x, y, p @ [x, y, 1.]]); th = np.arange(seg) / seg * 2 * np.pi; ray = lambda a, q: np.nan_to_num(9. - hits(X, F, c + np.outer(np.cos(a) * q, u) + np.outer(np.sin(a) * q, v) + 9. * w, np.tile(-w, (len(a), 1)), far=False), nan=-9.)
    qs = np.linspace(.55, 1.4, 35) * r
    for go in range(4):                                                                                                  # measured from the middle of the lump: the first guess is moved there
        H = np.stack([ray(th, np.full(seg, q)) for q in qs]); hi = np.clip(H[(qs > .70 * r) & (qs < .92 * r)], -2, 3).max(0); lo = np.clip(H[qs > 1.15 * r], -4, 3).min(0); mid = np.maximum((hi + lo) / 2, hi - .55); edge = np.array([next((qs[i] for i in range(8, len(qs)) if H[i, j] < mid[j]), r) for j in range(seg)]); edge = np.clip(nd.median_filter(edge, 3, mode='wrap'), .75 * r, 1.25 * r) if fit != 'circle' else np.full(seg, r); f_ = np.fft.rfft(np.clip(edge, .85 * r, 1.12 * r)); edge = np.fft.irfft(np.where(np.arange(len(f_)) < 3, f_, 0), seg) if fit == 'oval' else edge; off = np.array([(edge * np.cos(th)).mean(), (edge * np.sin(th)).mean()]) * 2
        if go == 3 or not centre or np.hypot(*off) < .06: break
        off *= min(1, .5 * r / 3 / np.hypot(*off)) * .8; c = c + off[0] * u + off[1] * v
    R = float(np.percentile(edge, 85)) if R is None else R; top_ = float(np.percentile(hi, 50)) + lift
    out = ray(th, np.full(seg, R * 1.04)); near = np.percentile(np.where(out > top_ + 1.5, top_, out), 60); top_ = np.clip(near + .55, top_ - .35, top_ + .35); ground = np.stack([ray(th, np.full(seg, R * q)) for q in (1.12, 1.22, 1.35)]); ground = float(np.median(ground[(ground < top_ + .4) & (ground > top_ - 6)])) if ((ground < top_ + .4) & (ground > top_ - 6)).any() else top_ - 1.5; was_ = top_ - ground; top_ = top_ if deep is None else min(top_, ground + deep); hb = np.clip(np.minimum(out, ray(th, np.full(seg, R * .98))) - .55, top_ - 2.0, top_ - .5); hb = nd.minimum_filter1d(hb, 3, mode='wrap'); hb = np.minimum(hb, nd.gaussian_filter1d(hb, 2., mode='wrap')); m = r * .12
    P = X - c; a, b, h = P @ u, P @ v, P @ w; q = np.hypot(a, b); keep = dict(ab=np.column_stack([a, b]), h=h, F=F[(h[F] > -3).all(1) & (q[F] < 2 * r).any(1)]); skirt = np.interp(np.arctan2(b, a) % (2 * np.pi), np.append(th, 2 * np.pi), np.append(hb, hb[0])); floor = top_ - 1.15 * m - .25; near = (q < max(R * 1.10, np.interp(np.arctan2(b, a) % (2 * np.pi), np.append(th, 2 * np.pi), np.append(edge, edge[0])).max() * 1.08)) & (h > skirt - .1) & (h < top_ + 3. + max(was_ - (deep or 99), 0)) & (t.V[:N, 2] * cm > c[2] - 5)
    q2 = np.minimum(q * .90, .92 * R); h2 = np.minimum(h, floor); D = (u * ((a / np.maximum(q, 1e-6)) * (q2 - q))[:, None] + v * ((b / np.maximum(q, 1e-6)) * (q2 - q))[:, None] + w * (h2 - h)[:, None]) / cm; d = np.zeros_like(t.V); d[:N][near] = D[near]; t.move(d, np.ones(len(d))); hid = near & (q < R); 
    if stiff:
        A_ = t.W[(q < .8 * R) & (h > floor - 1.5) & (h < top_ + 6) & (t.V[:N, 2] * cm > c[2] - 5)]; A_ = A_.mean(0) if len(A_) else t.W[cKDTree(X).query(c)[1]]; f_ = (1 - step(q, 1.15 * R, 2.2 * R)) * step(h, floor - 6, floor - 3) * (1 - step(h, top_ + 5, top_ + 8)) * (1 - step(t.W[:, [i for i, b in enumerate(t.bn) if b in ('head', 'neck')]].sum(1), .15, .4)); ex = t.extras(); tag = [round(float(x), 1), round(float(y), 1)]
        if tag not in ex.setdefault('stiff', []): ex['stiff'].append(tag); i = np.flatnonzero(f_ > .01); t.rebind(i, t.W[i] * (1 - f_[i, None]) + A_ * f_[i, None])
    t.sunk = hid if getattr(t, 'sunk', None) is None else t.sunk | hid; e = 1.25 * m
    if face == 'wheel': prof = [(0, 1.9 * e), (.13, 1.55 * e), *([(.185, .75 * e)] if pin else []), (.20, .10 * e), (rim - .05, -.75 * e), (rim, .75 * e), (.92, 1.0 * e), (1., .25 * e), (1., None)]
    elif boss: prof = [(0, 2.0 * e), (boss * .62, 1.55 * e), (boss, .30 * e), (rim - .03, -.10 * e), (rim, .70 * e), (.93, .95 * e), (1., .20 * e), (1., None)]
    else: prof = [(0, .25 * e), (rim - .03, -.20 * e), (rim, .70 * e), (.93, .95 * e), (1., .20 * e), (1., None)]
    k = t.k * .01; C = c * k; V, U, G = disc(C, u, v, w, R * k, seg, [(i * R * k, hb * k if j is None else (top_ + j) * k) for i, j in prof]); parts = [(V, U, G)]
    if face == 'wheel':
        for j in range(n):
            f = 2 * np.pi * j / n + turn; du, dv = math.cos(f) * u + math.sin(f) * v, -math.sin(f) * u + math.cos(f) * v; B = [];
            for q_, wd, z_ in ((.16, .110, .60 * e), (.50, .082, .30 * e), (rim + .03, .105, .42 * e)): fl = top_ + np.interp(q_, [.2, rim - .05], [.10 * e, -.75 * e]) - .12; B += [c + (du * q_ - dv * wd) * R + w * fl, c + du * q_ * R + w * (top_ + z_), c + (du * q_ + dv * wd) * R + w * fl]
            parts.append((np.array(B) * k, np.tile([[.5 + .5 * .3 * math.cos(f), .5 + .5 * .3 * math.sin(f)]], (9, 1)), np.array([(0, 1 + 3 * 0, 4), (0, 4, 3), (1, 2, 5), (1, 5, 4), (3, 4, 7), (3, 7, 6), (4, 5, 8), (4, 8, 7)])[:, ::-1]))
        if pin: pd = u * math.cos(-.42) + v * math.sin(-.42); L = R + .95; ends = [ray(np.array([-.42 + s]), np.array([L]))[0] for s in (np.pi, 0)]; zz = lambda e_: min(max(e_, top_ - 1.6), top_ - .25) + .16; z0 = zz(ends[0]); z1 = zz(ends[1]); parts.append(tube(np.array([c - pd * L + w * z0, c - pd * (L - .5) + w * z0, c + w * (top_ - .9), c + pd * (L - .2) + w * z1, c + pd * (L + .1) + w * z1, c + pd * (L + .35) + w * z1]) * k, [.05 * k, .15 * k, .16 * k, .15 * k, .30 * k, .10 * k], 6, up=tuple(w)))
    sh = np.abs(t.P * cm - c); d_ = t.P * cm - c; rr = np.hypot(d_ @ u, d_ @ v); zc = np.abs(d_ @ w) < 4; gr = np.where(zc, (1 - step(rr, R * .98, R + 1.5)), 0).astype(np.float32); t.over(gr * .62, (.052, .040, .030), .92, 0); last = len(parts) - 1 if pin and face == 'wheel' else -1

    def was(q):
        """The paint the lump had, pulled from its corners out to the circle."""
        x_, y_ = q.U[..., 0] * 2 - 1, q.U[..., 1] * 2 - 1; rr = np.hypot(x_, y_); an = np.arctan2(y_, x_) % (2 * np.pi); ro = np.minimum(rr, .955) * np.interp(an, np.append(th, 2 * np.pi), np.append(edge, edge[0])) * .965; S = np.stack([np.cos(an) * ro, np.sin(an) * ro], -1).reshape(-1, 2); best = np.full(len(S), -99.); uv = np.zeros((len(S), 2))
        for f in keep['F']:
            A_, B_, C_ = keep['ab'][f]; de = (B_[0] - A_[0]) * (C_[1] - A_[1]) - (B_[1] - A_[1]) * (C_[0] - A_[0])
            if de < 1e-7: continue
            s1 = ((S[:, 0] - A_[0]) * (C_[1] - A_[1]) - (S[:, 1] - A_[1]) * (C_[0] - A_[0])) / de; s2 = ((B_[0] - A_[0]) * (S[:, 1] - A_[1]) - (B_[1] - A_[1]) * (S[:, 0] - A_[0])) / de; i = np.where((s1 > -.002) & (s2 > -.002) & (s1 + s2 < 1.002))[0]; z_ = keep['h'][f[0]] * (1 - s1[i] - s2[i]) + keep['h'][f[1]] * s1[i] + keep['h'][f[2]] * s2[i]; j = z_ > best[i]; i = i[j]; best[i] = z_[j]; W_ = np.column_stack([1 - s1[i] - s2[i], s1[i], s2[i]]); uv[i] = W_ @ t.UV[f]
        Z = len(t.B); co = [(uv[:, 1] % 1.0000001) * Z - .5, (uv[:, 0] % 1.0000001) * Z - .5]; pick = lambda M: np.stack([nd.map_coordinates(M[..., i], co, order=1, mode='nearest') for i in range(3)], -1).reshape(q.U.shape[:-1] + (3,)); return pick(t.src[0]), pick(t.src[1])

    def paint(q):
        x_, y_ = q.U[..., 0] * 2 - 1, q.U[..., 1] * 2 - 1; rr = np.hypot(x_, y_); d0 = (q.part == 0).astype(np.float32); f = q.n(230, 6, 2)
        if face == 'old':
            C_, O_ = was(q); side = step(rr, .985, .999); ed = (rr > .86) & (rr < .96); C_ = C_ * (1 - side)[..., None] + (np.median(C_[ed], 0) if ed.any() else np.array(base)) * .5 * side[..., None]; q.over(np.ones_like(rr, np.float32), C_, None, None); q.R += O_[..., 1] - q.R; q.M += O_[..., 2] - q.M; dent = q.n(46, 9, 2, kind=2); q.H += .5 * dent + .12 * f; q.C *= (1 + .10 * f + .10 * (dent - .4))[..., None]; return
        metal(q, base, (.150, .108, .062), (.190, .225, .150), dent=70, wear=.55, seed=5, rough=rough, met=met); fld = d0 * step(rr, .20, .235) * (1 - step(rr, rim - .055, rim - .015)); q.over(fld * .88, np.array(base) * (.46, .41, .37) * (1 + 1.4 * f)[..., None], .92, .05); gr_ = d0 * np.maximum((1 - step(np.abs(rr - .205), .012, .05)), (1 - step(np.abs(rr - (rim - .012)), .012, .045))); q.over(gr_ * .7, (.080, .058, .038), .95, .05)
        ring = d0 * (1 - step(np.abs(rr - .955), .006, .020)); q.over(ring * .55, (.080, .058, .034), .85, .3); q.H -= .8 * ring; q.over(step(rr, .985, .999) * d0 * .75, (.075, .054, .034), .88, .3); q.over((q.part == last).astype(np.float32) * .35, (.240, .180, .108), .66, .4)
    t.mount('chest' if y > 116 else 'legs', parts, 'chest', paint, world=True, den=1.8, chart=34., hard=.5, bind=[c * k] * len(parts), ao=lambda P: np.full(len(P), .94)); print(t.n, f'clasp at {x},{y}, middle {c[0]:.1f},{c[1]:.1f}: R {R:.2f}, stood {was_:.1f} over the cloth, now {top_ - ground:.1f}, corners {edge.min():.2f} to {edge.max():.2f}, plane', w.round(2), 'triangles', sum(len(p_[2]) for p_ in parts), 'points sunk', int(near.sum())); return t


# ------------------------------------------------------------------------------------------------ skulls and other round things that were cut with too few corners
def swell(t, keep, slot='helm', cuts=2, name='swell'):
    """A finer skin over the coarse one: every triangle whose middle (centimetres) passes keep(x, y, z) is cut into cuts*cuts and bent along the normals of its corners; the rim stays where it was. It wears the very paint that lies below it."""
    n = len(t.W); X = t.V / t.k * 100; F = t.F[t.F.max(1) < n]; F = F[keep(*X[F].mean(1).T)]; w = t.weld; m = w.max() + 1; c = np.maximum(np.bincount(w, minlength=m), 1)[:, None]; mean = lambda A: np.stack([np.bincount(w, A[:, i], m) for i in range(3)], 1) / c; P, N = mean(X), mean(t.NV); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; f = w[F]; ok = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2]); f, F = f[ok], F[ok]; e = np.sort(np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); _, inv, cnt = np.unique(e, axis=0, return_inverse=True, return_counts=True); rim = (cnt[np.asarray(inv).ravel()] == 1).reshape(3, -1).T
    A, B = [P[f[:, i]] for i in range(3)], [N[f[:, i]] for i in range(3)]; ctl = lambda i, j, r: (2 * A[i] + A[j]) / 3 - np.where(r, 0, ((A[j] - A[i]) * B[i]).sum(1))[:, None] * B[i] / 3; b210, b120, b021, b012, b102, b201 = ctl(0, 1, rim[:, 0]), ctl(1, 0, rim[:, 0]), ctl(1, 2, rim[:, 1]), ctl(2, 1, rim[:, 1]), ctl(2, 0, rim[:, 2]), ctl(0, 2, rim[:, 2]); E = (b210 + b120 + b021 + b012 + b102 + b201) / 6; b111 = E + (E - sum(A) / 3) / 2
    pt = lambda a, b, d: A[0] * a ** 3 + A[1] * b ** 3 + A[2] * d ** 3 + 3 * (b210 * a * a * b + b120 * a * b * b + b201 * a * a * d + b021 * b * b * d + b102 * a * d * d + b012 * b * d * d) + 6 * b111 * a * b * d; at = t.prim()['attributes']; own = [t.UV, t.rows(at['TANGENT']).astype(float) / 127, t.rows(at['_AO']).astype(float).reshape(len(t.rows(at['_AO'])), -1)[:, :1] / 255]; out = [[] for _ in range(5)]
    for i in range(cuts):
        for j in range(cuts - i):
            for L in ([(i, j), (i + 1, j), (i, j + 1)], [(i + 1, j), (i + 1, j + 1), (i, j + 1)])[:2 if i + j < cuts - 1 else 1]:
                for a, b in L: g = ((cuts - a - b) / cuts, a / cuts, b / cuts); out[0].append(pt(*g)); out[1].append(sum(B[q] * g[q] for q in range(3))); [out[2 + r].append(sum(own[r][F[:, q]] * g[q] for q in range(3))) for r in range(3)]
    V, NN, UV, TA, AO = (np.stack(o, 1).reshape(-1, o[0].shape[-1]) for o in out); V = V + NN * .015; NN /= np.linalg.norm(NN, axis=1, keepdims=True) + 1e-9; TA[:, :3] -= NN * (TA[:, :3] * NN).sum(1, keepdims=True); TA[:, :3] /= np.linalg.norm(TA[:, :3], axis=1, keepdims=True) + 1e-9; TA[:, 3] = np.sign(TA[:, 3]); K = np.column_stack([np.round(V * 400), np.round(UV * 16384), TA[:, 3]]).astype(int); _, i, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); T = np.asarray(inv).reshape(-1, 3); V = V * .01 * t.k; print(t.n, name, len(f), '->', len(T), 'triangles')
    t.things.append(dict(slot=slot, V=V[i], N=NN[i], F=T, uv=UV[i], tan=TA[i], like=cKDTree(t.V[:n]).query(V[i])[1], ao=AO[i, 0], look='', bone=0)); return t
