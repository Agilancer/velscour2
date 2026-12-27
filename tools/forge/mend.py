"""What critics found in the sculpt of a foe, mended: python tools/forge/mend.py names...   (once per model; writes `mended` in the extras)
  sole    a block-heeled shoe or a foot on a block becomes one flat sole: what is hollow between heel and ball goes down to the floor
  cut     points inside a box go, with every triangle that hangs on them (a needle, a rod, a splinter); `piece`: only whole loose pieces whose middle lies in the box
  tuck    the upper edge of a loose rag goes on under the cloth above it, so that a slit is no hole
  part    cloth and what is under it are pushed apart (seen from behind), so that nothing comes through when he bends
  longer  a hem goes down
  turn    loose pieces turn about a point (degrees x, y, z)
  wide    loose pieces grow across (a blade as thin as wire)
  joint   turned bone: a ball, a socket, a spine, a cap; colour from a spot of its own, dark in the crease
  thread  a cord that sags between two points
  skirt   a torn widow's skirt from the belt to the calf, open in front, cloth from his own cape
  wings   arm, thumb and four fingers of bone with torn skin between them, two bones each side, so that they lag behind him (anim/brood.js, `hangs`)
  lamp    a sheet of light made anew: flames bright at the wick, and what stands near them lit by distance, not by a patch
Afterwards tools/forge/relief.py --add <name>, relief.py --check, tools/tests/skins.py, and a look at it (tools/review/judge.js)."""
import io, sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from held import Thing, lathe, GLOW

ramp = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
def turned(d): x, y, z = np.radians(d); X = np.array([[1, 0, 0], [0, np.cos(x), -np.sin(x)], [0, np.sin(x), np.cos(x)]]); Y = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]]); Z = np.array([[np.cos(z), -np.sin(z), 0], [np.sin(z), np.cos(z), 0], [0, 0, 1]]); return Z @ Y @ X
def inside(V, box): a, b = np.array(box[0], float), np.array(box[1], float); return ((V >= a) & (V <= b)).all(1)
def whole(s, box):
    """Loose pieces whose middle lies in the box."""
    m = np.zeros(len(s.V), bool)
    for c in np.unique(s.q):
        k = s.q == c
        if c != s.main and inside(((s.V[k].min(0) + s.V[k].max(0)) / 2)[None], box)[0]: m |= k
    return m
def moved(s, m, P, N=None):
    """Points `m` go to P; the opened model remembers it."""
    s.set('POSITION', m, P); s.V[m] = P
    if N is not None: s.set('NORMAL', m, N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9))
def like(s, P, N, uv, src, tris):
    """New points that take bones and everything else from the points `src`."""
    o = len(s.at['POSITION']); m = np.arange(o, o + len(P)); src = np.asarray(src)
    for k in s.at: s.at[k] = np.concatenate([s.at[k], s.at[k][src]])
    s.set('POSITION', m, P); s.set('NORMAL', m, N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)); s.set('TEXCOORD_0', m, np.clip(uv, 0, 1)); s.levels = [np.concatenate([f, np.asarray(t, int).reshape(-1, 3) + o]) for f, t in zip(s.levels, tris)]; return m
def weights(s, m, W):
    """W: bone -> share, one number per point."""
    names = list(W); A = np.stack([W[b] * np.ones(len(m)) for b in names], 1); o = np.argsort(-A, axis=1)[:, :4]; w = np.take_along_axis(A, o, 1); w /= w.sum(1, keepdims=True); ids = np.array([s.bn.index(b) for b in names]); full = s.full('WEIGHTS_0'); k = w.shape[1]
    s.at['JOINTS_0'][m] = 0; s.at['WEIGHTS_0'][m] = 0; s.at['JOINTS_0'][m[:, None], np.arange(k)] = ids[o]; q = np.round(w * full); q[:, 0] += full - q.sum(1); s.at['WEIGHTS_0'][m[:, None], np.arange(k)] = q.astype(s.at['WEIGHTS_0'].dtype)
def smooth(P, F):
    N = np.zeros_like(P); F = np.asarray(F).reshape(-1, 3); n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); [np.add.at(N, F[:, i], n) for i in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
def tube(L, R, sides, v=(0, 1)):
    """A rod along the points L with the radii R; closed at both ends."""
    L = np.array(L, float); R = np.array(R, float); T = np.gradient(L, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = np.cross(T[0], (0, 0, 1.) if abs(T[0][2]) < .8 else (1., 0, 0)); u /= np.linalg.norm(u); P, N, U, F = [], [], [], []
    for i in range(len(L)):
        u = u - T[i] * (u @ T[i]); u /= np.linalg.norm(u); w = np.cross(T[i], u)
        for a in range(sides + 1): c, d = np.cos(a * 2 * np.pi / sides), np.sin(a * 2 * np.pi / sides); n = u * c + w * d; P.append(L[i] + n * R[i]); N.append(n); U.append((a / sides, v[0] + (v[1] - v[0]) * i / (len(L) - 1)))
        if i: o, p = (i - 1) * (sides + 1), i * (sides + 1); F += [t for a in range(sides) for t in ((o + a, o + a + 1, p + a), (o + a + 1, p + a + 1, p + a))]
    for e, sg in ((0, 1), (len(L) - 1, -1)):
        o = len(P); P.append(L[e] - T[e] * sg * R[e] * .4); N.append(-T[e] * sg); U.append((.5, v[0] if e == 0 else v[1])); q = e * (sides + 1); F += [((o, q + a + 1, q + a) if sg > 0 else (o, q + a, q + a + 1)) for a in range(sides)]
    return np.array(P), np.array(N), np.array(U), np.array(F)
def paste(s, what, spot, A):
    """A picture (rows, columns, 3; 0..1) laid on a spot of a sheet."""
    from PIL import Image
    i = s.sheet(what); im = Image.open(io.BytesIO(s.image(i))); a = np.asarray(im.convert('RGB')).copy(); H, W = a.shape[:2]; x, y, w, h = int(spot[0] * W), int(spot[1] * H), int(spot[2] * W), int(spot[3] * H); p = Image.fromarray(np.uint8(np.clip(A, 0, 1) * 255)).resize((w, h), Image.LANCZOS); a[y:y + h, x:x + w] = np.asarray(p); f = io.BytesIO(); Image.fromarray(a).save(f, 'WEBP', quality=90, method=5); s.pics[i] = f.getvalue()
def where(s, size):
    """For every point of the sheet the place on the model (nan: nothing), and which way it looks."""
    H, W = size; at = np.full((H, W, 3), np.nan); no = np.zeros((H, W, 3)); f = s.levels[0]; uv = s.at['TEXCOORD_0'].astype(float) / s.full('TEXCOORD_0') * (W, H); V = s.at['POSITION'].astype(float); N = s.dirs('NORMAL', slice(None))
    for t in f:
        a = uv[t]; x0, y0 = np.maximum(np.floor(a.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(a.max(0)).astype(int) + 1, (W - 1, H - 1)); X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); e, g = a[1] - a[0], a[2] - a[0]; d = e[0] * g[1] - e[1] * g[0]
        if abs(d) < 1e-9: continue
        u = ((X - a[0, 0]) * g[1] - (Y - a[0, 1]) * g[0]) / d; v = ((Y - a[0, 1]) * e[0] - (X - a[0, 0]) * e[1]) / d; m = (u > -.2) & (v > -.2) & (u + v < 1.2); w = np.stack([1 - u - v, u, v], -1)[m]; at[Y[m], X[m]] = w @ V[t]; no[Y[m], X[m]] = w @ N[t]
    return at, no
def cloud(h, w, n, seed, stretch=(1, 1)):
    from scipy.ndimage import gaussian_filter
    r = np.random.default_rng(seed); a = np.zeros((h, w)); [a.__iadd__(gaussian_filter(r.standard_normal((h, w)), (max(.6, n / 2 ** i * stretch[0]), max(.6, n / 2 ** i * stretch[1])), mode='wrap') * n / 2 ** i * (stretch[0] * stretch[1]) ** .5 * .75 ** i) for i in range(4)]; return (a - a.min()) / np.ptp(a)
def grow(s, part):
    """All his sheets get an empty strip at the bottom, `part` of their height; returns where it is (u, v, w, h). For a sheet with no room left."""
    from PIL import Image
    k = 1 / (1 + part); full = s.full('TEXCOORD_0'); uv = s.at['TEXCOORD_0'].astype(float); uv[:, 1] *= k; s.at['TEXCOORD_0'] = (np.round(uv) if full > 1 else uv).astype(s.at['TEXCOORD_0'].dtype); have = {s.sheet(w): w for w in ('base', 'normal', 'orm')}
    for i in range(len(s.j['images'])): a = np.asarray(Image.open(io.BytesIO(s.image(i))).convert('RGB')); b = np.zeros((int(round(len(a) * part)), a.shape[1], 3), np.uint8); b[:] = dict(base=(60, 50, 40), normal=(128, 128, 255), orm=(255, 220, 0)).get(have.get(i), (0, 0, 0)); f = io.BytesIO(); Image.fromarray(np.concatenate([a, b])).save(f, 'WEBP', quality=90, method=5); s.pics[i] = f.getvalue()
    return 0, k, 1, part * k
def bony(s, spot, rows, seed=3, size=(96, 512)):
    """Old bone on a spot: `rows` of colour from top to bottom, cracks, dirt in them, a relief to match."""
    H, W = size; g = cloud(H, W, 30, seed, (.6, 2.)); c = np.abs(cloud(H, W, 26, seed + 1, (.5, 2.6)) - .5) * 2; dark = np.clip(1 - c * 14, 0, 1); R = np.array(rows, float); t = np.linspace(0, len(R) - 1, H); base = np.stack([np.interp(t, np.arange(len(R)), R[:, q]) for q in range(3)], 1)[:, None] * (.62 + .7 * g)[..., None] * (1 - .7 * dark[..., None]); paste(s, 'base', spot, base); paste(s, 'normal', spot, relief(g * 1.4 - dark * 1.3, 1.)); paste(s, 'orm', spot, np.tile((1., .78, 0.), (H, W, 1))); return spot
def relief(h, k): gy, gx = np.gradient(h); n = np.stack([-gx * k, gy * k, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * .5 + .5


def sole(s, sides='RL', high=.07):
    said = []
    for q in sides:
        b = s.bn.index('foot' + q); A = s.pos[b]; far = np.linalg.norm(s.V[:, [0, 2]] - A[[0, 2]], axis=1); mine = (s.V[:, 1] < A[1] + .03) & ((s.top == b) | (s.W[:, b] > .3)) & (far < .34); P = s.V[mine]; low = P[P[:, 1] < .035][:, [0, 2]]; o = low.mean(0); d = np.linalg.svd(low - o, full_matrices=False)[2][0]; d = d * np.sign(d[1] if abs(d[1]) > .2 else d @ (o - A[[0, 2]])); t = (s.V[:, [0, 2]] - o) @ d; f = s.levels[0]; f = f[mine[f].all(1)]
        g = np.linspace(0, 1, 9); B = np.array([(1 - x - y, x, y) for x in g for y in g if x + y <= 1.001]); S = np.einsum('kj,ijc->ikc', B, np.c_[t, s.V[:, 1]][f]).reshape(-1, 2); st = .005; t0 = t[mine].min(); n = int(np.ptp(t[mine]) / st) + 2; L = np.full(n, 9.); np.minimum.at(L, ((S[:, 0] - t0) / st).astype(int), S[:, 1]); L = np.where(L > 8, 0, L); up = L > .013; heel = next((i for i in range(2, n // 2) if up[i] and up[i + 1] and (L[:i] < .013).any()), None)
        if heel is None: said.append(f'{q}: flat already'); continue
        ball = next(i for i in range(heel + 1, n) if L[i] < .009); top = L[heel:ball].max(); prof = np.zeros(n); prof[heel:ball] = L[heel:ball]; prof[max(heel - 1, 0)] = prof[heel]; low = np.interp((t - t0) / st - .5, np.arange(n), prof); m = np.where(mine & (low > .004) & (s.V[:, 1] < low + high))[0]; y, l = s.V[m, 1], low[m]; N = s.dirs('NORMAL', m); under = (N[:, 1] < -.35) | (y <= l + .002); new = np.where(under, np.minimum(y * .0, .002), (y - l) * (l + high) / high); Pn = s.V[m].copy(); Pn[:, 1] = np.maximum(new, 0); N[under & (N[:, 1] < -.35)] = (0, -1, 0); N[~under, 1] *= .6; moved(s, m, Pn, N); said.append(f'{q}: a hollow of {(ball - heel) * st * 100:.0f} by {top * 100:.0f} cm closed, {len(m)} points')
    return 'soles ' + ', '.join(said)


def cut(s, box, piece=False, but=None):
    m = whole(s, box) if piece else inside(s.V, box) & ((s.q == s.main) if piece is None else True)
    if but: m &= ~inside(s.V, but)
    return f'{s.drop(m)} triangles cut off'


def tuck(s, box, up=(0, .12, .03), least=.25):
    """box: which loose piece."""
    m = whole(s, box); said = []
    for i, f in enumerate(list(s.levels)):
        f = f[(f < len(m)).all(1)]; f = f[m[f].all(1)]; key = np.unique(np.round(s.V, 4), axis=0, return_inverse=True)[1].ravel(); E = {}
        for t in f:
            for a, b, c in ((t[0], t[1], t[2]), (t[1], t[2], t[0]), (t[2], t[0], t[1])): E.setdefault(tuple(sorted((key[a], key[b]))), []).append((a, b, c))
        G = [e[0] for e in E.values() if len(e) == 1]; P, U, S, F = [], [], [], []; uv = s.at['TEXCOORD_0'].astype(float) / s.full('TEXCOORD_0')
        for a, b, c in G:
            out = (s.V[a] + s.V[b]) / 2 - s.V[c]; out /= np.linalg.norm(out) + 1e-9
            if out[1] < least: continue
            o = len(P); P += [s.V[a], s.V[b], s.V[a] + up, s.V[b] + up]; w = uv[c] - (uv[a] + uv[b]) / 2; U += [uv[a], uv[b], uv[a] + w, uv[b] + w]; S += [a, b, a, b]; F += [(o, o + 2, o + 1), (o + 1, o + 2, o + 3)]
        if P: like(s, np.array(P), s.dirs('NORMAL', np.array(S)), np.array(U), S, [F if k == i else [] for k in range(len(s.levels))]); said.append(len(F))
    return f'a rag goes on under the cloth above it, {said} triangles'


def part(s, box, cloth=.02, body=.02, edge=.06, thick=.035):
    """box: the back, (x, y) from and to; cloth backwards, body forwards."""
    (x0, y0), (x1, y1) = box; V = s.V; st = .012; n = (int((x1 - x0) / st) + 1, int((y1 - y0) / st) + 1); Z = np.full(n, 9.); f = s.levels[0]; g = np.linspace(0, 1, 7); B = np.array([(1 - a - b, a, b) for a in g for b in g if a + b <= 1.001]); S = np.einsum('kj,ijc->ikc', B, V[f]).reshape(-1, 3); m = inside(S[:, :2], ((x0, y0), (x1, y1))); i = ((S[m, :2] - (x0, y0)) / st).astype(int); np.minimum.at(Z, (i[:, 0], i[:, 1]), S[m, 2])
    m = np.where(inside(V[:, :2], ((x0, y0), (x1, y1))))[0]; i = ((V[m, :2] - (x0, y0)) / st).astype(int); d = V[m, 2] - Z[i[:, 0], i[:, 1]]; soft = ramp(np.minimum.reduce([V[m, 0] - x0, x1 - V[m, 0], V[m, 1] - y0, y1 - V[m, 1]]), 0, edge); c = d < thick; b = (d >= thick) & (d < .22) & (s.dirs('NORMAL', m)[:, 2] < .1); P = V[m].copy(); P[c, 2] -= cloth * soft[c]; P[b, 2] += body * soft[b]; moved(s, m, P); return f'{c.sum()} points of cloth back, {b.sum()} of what is under it in'


def longer(s, bones, frm, to, by, box=((-9, -9, -9), (9, 9, 9))):
    ids = [i for i, b in enumerate(s.bn) if b.startswith(bones)]; m = np.where((s.W[:, ids].sum(1) > .15) & (s.V[:, 1] < frm) & inside(s.V, box))[0]; P = s.V[m].copy(); w = s.W[m][:, ids].sum(1); P[:, 1] -= by * ramp(frm - P[:, 1], 0, frm - to) * ramp(w, .1, .5); P[:, 1] = np.maximum(P[:, 1], .01); moved(s, m, P); return f'{len(m)} points of hem down by {by * 100:.0f} cm'


def turn(s, box, about, by): m = np.where(whole(s, box))[0]; R = turned(by); P = (s.V[m] - about) @ R.T + about; N = s.dirs('NORMAL', m) @ R.T; T = s.dirs('TANGENT', m) if 'TANGENT' in s.at else None; moved(s, m, P, N); T is not None and s.set('TANGENT', m, np.c_[T[:, :3] @ R.T, T[:, 3]]); return f'{len(m)} points turned'


def wide(s, box, by, frm=None):
    """by: how much along x, y, z about the middle of the blade; frm: (axis, from, to), where it begins."""
    m = np.where(whole(s, box))[0]; P = s.V[m].copy(); o = np.median(P, axis=0); k = ramp(P[:, frm[0]], frm[1], frm[2])[:, None] if frm else 1; P = o + (P - o) * (1 + (np.array(by, float) - 1) * k); moved(s, m, P); return f'{len(m)} points of a blade wider'


def ink(s, colours, w=.03, h=.06, rough=.8, metal=0., pad=8): spot = s.free(w, h, pad); s.paint(spot, colours, rough, metal); return spot
def joint(s, spot, at, rings, bone, axis=(0, 1, 0), sides=(20, 12, 8), squash=(1, 1, 1), near=None):
    """rings: (radius, height, v) from below, v on the spot from top to bottom; axis: which way it stands."""
    a = np.array(axis, float); a /= np.linalg.norm(a); u = np.cross(a, (0, 0, 1.) if abs(a[2]) < .8 else (1., 0, 0)); u /= np.linalg.norm(u); R = np.stack([u, a, np.cross(u, a)], 1); n = 0; L = len(s.levels); Q = int(np.argmin(np.linalg.norm(s.V - (at if near is None else near), axis=1)))
    for i in range(L):
        P, N, T, F = lathe(np.zeros(3), rings, sides[min(i, 2)]); P = (P * squash) @ R.T + at; N = (N / squash) @ R.T; uv = np.c_[spot[0] + T[:, 0] * spot[2], spot[1] + np.clip(T[:, 1], .02, .98) * spot[3]]; m = like(s, P, N, uv, [Q] * len(P), [F if k == i else [] for k in range(L)]); s.hold(m, bone) if bone else None; n += len(F)
    return n
def thread(s, spot, a, b, sag, bones, r=.004, bends=6, sides=(4, 3, 3), v=.5):
    """bones: one bone, or two: the first at a, the second at b."""
    a, b = np.array(a, float), np.array(b, float); t = np.linspace(0, 1, bends + 1); P0 = a + (b - a) * t[:, None]; P0[:, 1] -= sag * 4 * t * (1 - t); bones = (bones, bones) if isinstance(bones, str) else bones
    for i in range(len(s.levels)):
        q = sides[min(i, 2)]; P, N, T, F = tube(P0, [r] * len(t), q); near = [int(np.argmin(np.linalg.norm(s.V - (a + b) / 2, axis=1)))] * len(P); m = like(s, P, N, np.c_[spot[0] + spot[2] * .5 + 0 * T[:, 0], spot[1] + spot[3] * v + 0 * T[:, 1]], near, [F if k == i else [] for k in range(len(s.levels))]); k = np.clip(((P - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); weights(s, m, {bones[0]: 1 - k, bones[1] if bones[1] != bones[0] else 'hips': k if bones[1] != bones[0] else 0 * k + 1e-6} if bones[0] != bones[1] else {bones[0]: np.ones(len(m))})


def skirt(s, cape, top, low, rx, rz, z0, gap, folds, seed, rags=.12, turn_=0, res=((56, 12), (30, 7), (18, 5))):
    """cape: a box on his back whose cloth is taken; top, low: height of belt and hem; rx, rz: half width and depth at belt and hem; gap: how far it stands open in front (degrees, belt and hem)."""
    f = s.levels[0]; c = s.V[f].mean(1); n = np.cross(s.V[f[:, 1]] - s.V[f[:, 0]], s.V[f[:, 2]] - s.V[f[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; g = f[inside(c, cape) & (n[:, 2] < -.6)]; uv = s.at['TEXCOORD_0'].astype(float) / s.full('TEXCOORD_0')
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    lab = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(len(uv),) * 2), directed=False)[1]; area = np.bincount(lab[g[:, 0]], np.linalg.norm(np.cross(s.V[g[:, 1]] - s.V[g[:, 0]], s.V[g[:, 2]] - s.V[g[:, 0]]), axis=1)); g = g[lab[g[:, 0]] == area.argmax()]; p = np.unique(g); X = np.c_[s.V[p, :2], np.ones(len(p))]; M = np.linalg.lstsq(X, uv[p], rcond=None)[0]; e = np.linalg.norm(X @ M - uv[p], axis=1); keep = e < max(.01, np.median(e) * 2.5)      # one island of his sheet, flat enough to be laid out by a plain rule
    lo, hi = s.V[p][keep][:, :2].min(0) + .05, s.V[p][keep][:, :2].max(0) - .05; r = np.random.default_rng(seed); hem = r.uniform(-1, 1, 40); ph = r.uniform(0, 6.28, 6); total = 0
    for i in range(len(s.levels)):
        nu, nv = res[min(i, 2)]; P, U, T = [], [], []
        for j in range(nv + 1):
            for k in range(nu + 1):
                t, u = j / nv, k / nu; a = np.radians((gap[0] + (gap[1] - gap[0]) * t) / 2 + turn_); th = a + (2 * np.pi - 2 * np.radians((gap[0] + (gap[1] - gap[0]) * t) / 2)) * u; w = (np.cos(th * folds + ph[0]) * .6 + np.cos(th * folds * 1.7 + ph[1]) * .4) * .035 * t ** .7; RX, RZ = rx[0] + (rx[1] - rx[0]) * t ** .8 + w, rz[0] + (rz[1] - rz[0]) * t ** .8 + w; h = np.interp((u * 23) % 39, np.arange(40), hem) * .5 + .5; y = top + (low - top) * t + rags * (h - .25) * ramp(np.array(t), .55, 1.) + .02 * np.cos(2 * th) * (1 - t); P.append((np.sin(th) * RX, y, z0[0] + (z0[1] - z0[0]) * t + np.cos(th) * RZ)); U.append((lo[0] + (hi[0] - lo[0]) * abs(((u * 3) % 2) - 1), hi[1] - (hi[1] - lo[1]) * t)); T.append((t, u))
        P, U, T = np.array(P), np.array(U), np.array(T); F = [q for j in range(nv) for k in range(nu) for a in [j * (nu + 1) + k] for q in ((a, a + nu + 1, a + 1), (a + 1, a + nu + 1, a + nu + 2))]; N = smooth(P, F)
        if (N * (P - (0, 0, z0[0])))[:, [0, 2]].sum() < 0: F = [(a, c, b) for a, b, c in F]; N = -N
        near = int(p[keep][0]); m = like(s, P, N, np.c_[U, np.ones(len(U))] @ M, [near] * len(P), [F if q == i else [] for q in range(len(s.levels))]); t = T[:, 0]; left = ramp(P[:, 0], -.10 - .05 * t, .10 + .05 * t); th = .82 * ramp(t, .02, .5); weights(s, m, dict(hips=1 - th, thighL=th * left, thighR=th * (1 - left))); total += len(F)
    return f'a skirt of {total} triangles, cloth from the cape ({keep.sum()} points, off by {np.median(e[keep]):.4f})'


def wings(s, spot, root, elbow, wrist, tips, thumb, bones=('wgL1', 'wgL2', 'wgR1', 'wgR2'), seed=5, holes=.10):
    """All for his left (x > 0) and mirrored for the right. spot: an empty place on the sheets, two thirds skin, one third bone."""
    from PIL import Image, ImageDraw
    from scipy.ndimage import gaussian_filter
    H, W = 384, 512; r = np.random.default_rng(seed); im = Image.new('L', (W * 2, H * 2)); d = ImageDraw.Draw(im)                              # skin: dark, dry, veins that fork on their way down, thin and paler towards the torn edge
    def vein(x, y, a, w, n):
        while n > 0 and w > .6 and y < H * 2:
            a += r.normal(0, .12); X, Y = x + np.sin(a) * 26, y + np.cos(a) * 26; d.line((x, y, X, Y), fill=255, width=int(round(w))); x, y = X, Y; n -= 1
            if r.random() < .22: vein(x, y, a + r.choice((-1, 1)) * r.uniform(.4, .8), w * .7, n)
            w *= .965
    for x in (90, 260, 430, 600, 780, 930): vein(x, -10, r.uniform(-.2, .2), 9, 40)
    vn = np.asarray(im.resize((W, H), Image.LANCZOS)) / 255.; big, fine = cloud(H, W, 40, 1), cloud(H, W, 5, 2); cr = np.abs(cloud(H, W, 12, 3, (1.6, .7)) - .5) * 2; down = np.linspace(0, 1, H)[:, None]; tone = .55 + .9 * big * (.4 + .6 * fine) + .55 * down ** 2; skin = np.array([.082, .064, .066]) * tone[..., None] + np.array([.075, .020, .018]) * (vn * .8)[..., None] + np.array([.05, .04, .03]) * ((down > .9) * fine)[..., None]; hs = gaussian_filter(vn, 1.4) * 3 + gaussian_filter(1 - np.clip(cr * 6, 0, 1), .8) * -1.2 + fine * .8
    w2 = 192; g = cloud(H, w2, 26, 7, (2.4, .5)); c2 = np.abs(cloud(H, w2, 30, 8, (3, .5)) - .5) * 2; bone = np.array([.47, .43, .37]) * (.55 + .75 * g)[..., None]; dark = np.clip(1 - c2 * 16, 0, 1); bone = bone * (1 - .5 * dark[..., None]) + np.array([.10, .02, .015]) * (np.clip(cloud(H, w2, 30, 9) * 2.6 - 1.7, 0, 1) * .7)[..., None]
    u0, v0, w, h = spot; A, Bn = (u0, v0, w * .7, h), (u0 + w * .72, v0, w * .27, h)
    for sp, col, hg, ro in ((A, skin, hs, .82), (Bn, bone, g * 1.5 - dark * 1.2, .72)): paste(s, 'base', sp, col); paste(s, 'normal', sp, relief(hg, 1.0)); paste(s, 'orm', sp, np.tile((1., ro, 0.), hg.shape + (1,)))
    pad = lambda sp, q: np.c_[sp[0] + sp[2] * (.04 + .92 * q[:, 0]), sp[1] + sp[3] * (.03 + .94 * q[:, 1])]; total = 0; near = int(np.argmin(np.linalg.norm(s.V - root, axis=1)))
    for sg, (b1, b2) in ((1, bones[:2]), (-1, bones[2:])):
        M = np.array([sg, 1, 1.]); s.bone(b1, 'chest', np.array(root) * M); s.bone(b2, b1, np.array(wrist) * M); rr = np.random.default_rng(seed + sg); jag = rr.uniform(0, 1, (8, 40)); hole = rr.random((8, 40, 40))
        root_, el, wr = (np.array(q, float) for q in (root, elbow, wrist)); tp = [np.array(q, float) for q in tips]
        def finger(t, u, i): bow = np.array([.10 * (1 - i * .2), .02, -.10]); return wr + (t - wr) * u + bow * (4 * u * (1 - u))
        for lv in range(len(s.levels)):
            q = (7, 5, 4)[min(lv, 2)]; k = (9, 6, 4)[min(lv, 2)]; parts = []                                                 # bones: shoulder to elbow, to the wrist, thumb, fingers with knuckles
            def rod(L, R, who): parts.append((*tube(L, R, q), who))
            e = np.linspace(0, 1, k)[:, None]; lump = lambda a, b, c, d_: np.interp(e[:, 0], [0, .08, .22, .5, .8, .93, 1], [a * .75, a, b, c, b * .95, d_, d_ * .7])
            rod(root_ + (el - root_) * e, lump(.075, .045, .036, .060), 1); rod(el + (wr - el) * e, lump(.058, .034, .028, .052), 1); rod(wr + (np.array(thumb) - wr) * e, np.interp(e[:, 0], [0, .15, .4, 1], [.034, .026, .024, .003]), 2)
            for i, t in enumerate(tp): n = k + 3; x = np.linspace(0, 1, n); kn = .020 - .012 * x + .012 * np.exp(-((x - .42) / .05) ** 2) + .009 * np.exp(-((x - .74) / .05) ** 2) + .014 * np.exp(-(x / .06) ** 2); kn[-1] = .003; rod(np.array([finger(t, a, i) for a in x]), kn * 1.15, 2)
            nu, nv = ((10, 9), (6, 6), (4, 4))[min(lv, 2)]
            for i in range(len(tp) + 1):                                                                                     # skin: between the fingers, and from the last finger back to elbow and shoulder
                P, U, K, on = [], [], [], []
                for a in range(nu + 1):
                    u = a / nu
                    for b in range(nv + 1):
                        v = b / nv
                        if i < len(tp) - 1: p0, p1 = finger(tp[i], u, i), finger(tp[i + 1], u, i + 1); k2 = 1.
                        elif i == len(tp) - 1: p0 = finger(tp[-1], u, i); p1 = wr + (el - wr) * u + np.array([-.03, -.55, -.06]) * u ** 1.4; k2 = 1 - .55 * v
                        else: p0, p1 = el + np.array([-.03, -.55, -.06]) * u ** 1.4, root_ + np.array([-.02, -.62, .02]) * u; k2 = .45 - .45 * v
                        cup = 4 * v * (1 - v); pull = 1 - (.30 * cup + .10 * jag[i, int(v * 38)] * (cup > .05)) * u ** 2; c = p0 + (p1 - p0) * v; o_ = wr if i < len(tp) else el; c = o_ + (c - o_) * pull if i < len(tp) else c + (o_ - c) * (1 - pull) * .6; c = c + np.array([0, 0, -.10]) * cup * u * (1 if i < len(tp) else .5); P.append(c); U.append(((v + i * .37) % 2 if (v + i * .37) % 2 <= 1 else 2 - (v + i * .37) % 2, u)); K.append(k2)
                F = [t for a in range(nu) for b in range(nv) if not (hole[i, a * 40 // (nu + 1), b * 40 // (nv + 1)] < holes and a >= nu * .45) for z in [a * (nv + 1) + b] for t in ((z, z + nv + 1, z + 1), (z + 1, z + nv + 1, z + nv + 2))]; parts.append((np.array(P), smooth(np.array(P), F), np.array(U), np.array(F), np.array(K)))
            for P, N, U, F, who in parts:
                skin_ = not np.isscalar(who); P = P * M; N = N * M; F = F[:, ::-1] if sg < 0 else F; uv = pad(A if skin_ else Bn, U); m = like(s, P, N, uv, [near] * len(P), [F if z == lv else [] for z in range(len(s.levels))]); k2 = who if skin_ else np.full(len(P), who - 1.)
                weights(s, m, {b1: 1 - k2 + 1e-6, b2: k2 + 1e-6}); total += len(F)
    return f'two wings of {total} triangles in all levels'


def lamp(s, flames, warm, reach=.075, soft=.55, wash=None):
    """flames: (middle, half height, radius) of what burns; warm: (place, reach, strength) of what glows from within; wash: painted light that goes (place, radius, colour from where)."""
    from PIL import Image
    i = s.j['textures'][s.j['materials'][0]['emissiveTexture']['index']]; i = i.get('source', (i.get('extensions') or {}).get('EXT_texture_webp', {}).get('source')); W, H = Image.open(io.BytesIO(s.image(i))).size; at, no = where(s, (H, W)); ok = ~np.isnan(at[..., 0]); E = np.zeros((H, W, 3)); base = np.asarray(Image.open(io.BytesIO(s.image(s.sheet('base')))).convert('RGB').resize((W, H), Image.LANCZOS)) / 255.; p = at[ok]; n = no[ok]; e = np.zeros((len(p), 3)); body = base[ok]; lum = body.mean(1, keepdims=True); inn = np.zeros(len(p), bool)
    for c, h, r in flames:
        c = np.array(c, float); d = p - (c - (0, h * .3, 0)); L = np.linalg.norm(d, axis=1) + 1e-9; face = np.clip(-(n * d).sum(1) / L * .7 + .45, 0, 1); e += (np.exp(-(L / reach) ** 2) * face)[:, None] * soft * (np.array([1., .34, .07]) * (.25 + body * 1.4))
    for c, r, k in warm: d = np.linalg.norm(p - c, axis=1); g = np.exp(-(d / r) ** 2)[:, None] * k; e += g * (np.array([1., .22, .03]) * (.35 + 1.1 * lum) + np.array([.0, .30, .10]) * g)
    for c, h, r in flames:
        c = np.array(c, float); m = (np.abs(p[:, 1] - c[1]) < h) & (np.linalg.norm((p - c)[:, [0, 2]], axis=1) < r); t = 1 - (p[m, 1] - c[1] + h) / (2 * h); R = np.array(GLOW, float); e[m] = np.stack([np.interp(t, np.linspace(0, 1, len(R)), R[:, q]) for q in range(3)], 1); inn |= m
    E[ok] = np.clip(e, 0, 1); f = io.BytesIO(); Image.fromarray(np.uint8(E * 255)).save(f, 'WEBP', quality=92, method=5); s.pics[i] = f.getvalue(); said = f'{inn.sum()} points of the sheet burn'
    if wash:
        b = s.sheet('base'); im = Image.open(io.BytesIO(s.image(b))).convert('RGB'); a = np.asarray(im) / 255.; at, no = where(s, a.shape[:2]); A = a.copy()
        for c, r, src in wash: d = np.linalg.norm(at - c, axis=-1); q = np.linalg.norm(at - src, axis=-1) < .03; col = np.median(a[q], axis=0); k = np.nan_to_num(1 - ramp(d, r * .6, r))[..., None]; g = a.mean(-1, keepdims=True); A = A * (1 - k) + k * col * np.clip(.8 + .4 * (g - g[q].mean()), .7, 1.2)
        f = io.BytesIO(); Image.fromarray(np.uint8(np.clip(A, 0, 1) * 255)).save(f, 'WEBP', quality=90, method=5); s.pics[b] = f.getvalue()
    return said


BONE = [(.12, .055, .04), (.30, .235, .17), (.50, .42, .31), (.62, .54, .41), (.50, .42, .31), (.22, .15, .10)]
BALL = lambda r: [(0, -r, 0), (r * .5, -r * .87, .06), (r * .87, -r * .5, .22), (r, 0, .5), (r * .87, r * .5, .62), (r * .5, r * .87, .5), (0, r, .45)]
SOCKET = lambda r: [(0, -r * .9, 0), (r * .9, -r * .8, .1), (r * 1.25, -r * .35, .45), (r * 1.30, 0, .6), (r * 1.12, r * .28, .5), (r * .98, r * .40, .12), (r * .70, r * .34, .02), (0, r * .30, 0)]


def bone_matron(s):
    out = [cut(s, ((-.85, 1.66, .24), (-.35, 1.76, .30)), piece=True), sole(s)] + [cut(s, ((x - .03, y - .04, -.2), (x + .03, y + .04, -.11)), piece=True) for a, y in ((.515, 3.325), (.88, 2.475)) for x in (-a, a)]
    out.append(tuck(s, ((-.10, 1.0, -.12), (.10, 1.45, 0)), up=np.array((0, .15, .035))))
    out.append(longer(s, 'sk', 1.50, 1.12, .24))
    for x in (-1, 1): out.append(turn(s, ((-1.6 if x < 0 else .3, 2.1, -.3), (-.3 if x < 0 else 1.6, 2.75, .3)), np.array((x * .05, 2.10, -.17)), (0, -14 * x, 15 * x)))
    a, b, w, h = grow(s, .10); sp = bony(s, (a + .01, b + h * .06, .70, h * .88), BONE); cord = (.74, b + h * .1, .2, h * .8); paste(s, 'base', cord, np.tile((.56, .50, .41), (8, 8, 1)))
    n = 0
    for i in range(7):                                                                                                       # a ridge of vertebrae with a thorn each, and four cups the shafts are sunk in
        y = 1.99 + i * .092; z = -.150 - .012 * np.sin(i / 6 * np.pi); at = np.array((0, y, z)); n += joint(s, sp, at, [(0, -.040, 0), (.030, -.040, .05), (.043, -.030, .5), (.036, 0, .30), (.043, .030, .5), (.030, .040, .05), (0, .040, 0)], 'chest', squash=(1.25, 1, .9), sides=(12, 8, 6)); n += joint(s, sp, at, [(.022, .0, .1), (.017, .045, .4), (.012, .080, .55), (0, .112, .6)], 'chest', axis=(0, -.55, -1), sides=(7, 5, 4))
    boxes = {(x, k): ((-1.6 if x < 0 else .02, lo, -.6), (-.02 if x < 0 else 1.6, hi, .6)) for x in (-1, 1) for k, lo, hi in (('up', 3.0, 3.6), ('low', 2.3, 2.95))}; arm = {}
    for x in (-1, 1):
        for k, y in (('up', 2.50), ('low', 2.13)):
            m = [c for c in np.unique(s.q) if c != s.main and (s.q == c).sum() > 300 and inside(((s.V[s.q == c].min(0) + s.V[s.q == c].max(0)) / 2)[None], boxes[x, k])[0]]; P = s.V[np.isin(s.q, m)]; r = np.array((x * .07, y, -.17)); d = np.linalg.norm(P - r, axis=1); o = P[d < d.min() + .06].mean(0); on = lambda t, P=P, o=o: P[np.abs(np.linalg.norm(P - o, axis=1) - t) < .05].mean(0); arm[x, k] = on; ax = on(.45) - o; ax /= np.linalg.norm(ax); n += joint(s, sp, o + ax * .015, [(0, -.050, .02), (.034, -.048, .1), (.050, -.025, .4), (.054, .008, .6), (.050, .030, .55), (.041, .038, .2), (.030, .034, .02), (0, .030, 0)], 'chest', axis=ax, sides=(14, 9, 6))
    out.append(f'{n} triangles of spine and cups')
    for x in (-1, 1):
        for u, l, sag, r in ((1.05, .95, .12, .006), (.78, .70, .08, .006), (.52, .46, .05, .005)): thread(s, cord, arm[x, 'up'](u), arm[x, 'low'](l), sag, 'chest', r)
    for u, sag, r, k in ((1.15, .34, .006, 9), (.80, .16, .006, 7)): thread(s, cord, arm[-1, 'up'](u), arm[1, 'up'](u), sag, 'chest', r, k)
    return out


def pale_dowager(s):
    return [cut(s, ((-.30, -.1, -.5), (.32, .52, -.15))), part(s, ((-.24, .85), (.30, 1.62)), .015, .02), sole(s), skirt(s, ((-.20, .75, -.5), (.32, 1.45, -.05)), 1.10, .30, (.185, .40), (.150, .36), (.045, .01), (24, 74), 7, 11, .14)]


def spine_lancer(s): return [part(s, ((-.34, .78), (.34, 1.60)), .018, .026), sole(s)]


def mortheus(s):
    out = [cut(s, ((-.9, 1.2, -1.0), (.9, 3.6, -.1)), piece=True)]; k = 1 / 1.36
    out.append(wings(s, (.375, k + .012, .615, 1 - k - .024), (.17, 2.98, -.26), (.62, 3.34, -.62), (.66, 4.02, -.74), [(1.50, 3.30, -1.02), (1.42, 2.35, -1.16), (1.06, 1.58, -1.12), (.66, 1.42, -.98)], (.52, 4.24, -.58))); return out


def lid(s, spot, top, low, z, width, bone, lean=5, seed=4, thick=.034, res=(9, 6, 4)):
    """The lid of a coffin, broken off below: outline of six corners, a raised field in the middle."""
    r = np.random.default_rng(seed); jag = r.uniform(0, 1, 9); a = np.radians(lean); near = int(np.argmin(np.linalg.norm(s.V - (0, (top + low) / 2, z[0]), axis=1))); n = 0
    for lv in range(len(s.levels)):
        k = res[min(lv, 2)]; t = np.linspace(0, 1, k + 1); half = np.interp(t, [0, .30, 1], [width * .58, width, width * .62]); across = np.array([-1, -.70, -.62, 0, .62, .70, 1]); rise = np.array([0, 0, .014, .014, .014, 0, 0]); P, U = [], []
        for side in (1, 0):
            for i in range(k + 1):
                for c, up in zip(across, rise): u = t[i]; d = (.10 * jag[int((c + 1) * 4)] if i == k else 0); x = c * half[i]; y = top + (low - top) * (u - d); zz = z[0] + (z[1] - z[0]) * u; P.append((x * np.cos(a) - (y - top) * np.sin(a), top + x * np.sin(a) + (y - top) * np.cos(a), zz - (thick + up * (u > .04) if side else 0))); U.append((.02 + .96 * (u - d), .5 + .47 * c * half[i] / width if side else .96))
        m = len(across); o = (k + 1) * m; F = [q for i in range(k) for j in range(m - 1) for e in [i * m + j] for q in ((e, e + 1, e + m), (e + 1, e + m + 1, e + m))]; F += [(b, a_, c) for a_, b, c in [(x + o, y + o, w + o) for x, y, w in F]]; rim = [(i * m, (i + 1) * m) for i in range(k)] + [(k * m + j, k * m + j + 1) for j in range(m - 1)] + [((i + 1) * m - 1 + m, (i + 1) * m - 1) for i in range(k)] + [(j + 1, j) for j in range(m - 1)]; P = np.array(P); Q, V, G = list(P), list(U), list(F)
        for x, y in rim: q = len(Q); Q += [P[x], P[y], P[x + o], P[y + o]]; V += [(U[x][0], .97), (U[y][0], .97), (U[x][0], .92), (U[y][0], .92)]; G += [(q, q + 1, q + 2), (q + 1, q + 3, q + 2)]
        Q, V = np.array(Q), np.array(V); N = smooth(Q, G); N[:o] = np.where(N[:o, 2:] > 0, -N[:o], N[:o]); c = Q.mean(0); g = np.array(G); fn = np.cross(Q[g[:, 1]] - Q[g[:, 0]], Q[g[:, 2]] - Q[g[:, 0]]); out = (fn * (Q[g].mean(1) - c)).sum(1) < 0; g[out] = g[out][:, ::-1]; N = smooth(Q, g); e = like(s, Q, N, np.c_[spot[0] + V[:, 0] * spot[2], spot[1] + V[:, 1] * spot[3]], [near] * len(Q), [g if i == lv else [] for i in range(len(s.levels))]); weights(s, e, bone); n += len(g)
    return n


def casket_hand(s):
    from scipy.ndimage import gaussian_filter1d
    a, b, w, h = grow(s, .14); spot = (.006, b + h * .05, .62, h * .90); H, W = 128, 640; g = cloud(H, W, 14, 5, (.35, 5.)); knot = cloud(H, W, 40, 6); y = np.linspace(0, 1, H)[:, None]; seam = np.minimum(np.abs(y - .33), np.abs(y - .68)) * np.ones((1, W)); seam = np.clip(1 - seam / .012, 0, 1); wood = np.array([.215, .150, .098]) * (.45 + .95 * g)[..., None] * (.75 + .5 * knot)[..., None] * (1 - .85 * seam[..., None]); edge = np.clip((y - .90) / .02, 0, 1); wood = wood * (1 - edge[..., None]) + np.array([.33, .245, .165]) * (.7 + .5 * g)[..., None] * edge[..., None]; hgt = g * 1.6 - seam * 1.6; metal = np.zeros((H, W)); yy, xx = np.mgrid[0:H, 0:W]
    for cx in (.10, .80): band = np.clip(1 - np.abs(xx / W - cx) / .022, 0, 1) > 0; band &= yy < H * .89; wood[band] = np.array([.115, .108, .10]) * (.7 + .8 * g[band])[:, None]; metal[band] = .75; hgt[band] += 1.2
    for cx in (.10, .80):
        for cy in (.10, .33, .5, .68, .86): d = np.hypot((xx / W - cx) * 5, yy / H - cy); m = d < .035; wood[m] = (.24, .22, .20); hgt[m] += 1.5
    paste(s, 'base', spot, wood); paste(s, 'normal', spot, relief(hgt, .8)); paste(s, 'orm', spot, np.stack([np.ones((H, W)), .86 - .32 * metal, metal], -1)); flesh = (.80, b + h * .1, .18, h * .8); paste(s, 'base', flesh, np.stack([np.interp(y, [0, .5, 1], c) for c in ((.03, .16, .21), (.008, .022, .03), (.007, .016, .022))], -1) * np.ones((1, 16, 1))); paste(s, 'orm', flesh, np.tile((1., .5, 0.), (8, 8, 1)))
    hold = dict(chest=.5, spine=.5); out = [sole(s), f"a lid of {lid(s, spot, 1.58, .93, (-.018, -.096), .185, hold)} triangles, nailed to his back"]; iron = (spot[0] + spot[2] * .795, spot[1] + spot[3] * .2, spot[2] * .02, spot[3] * .1); a = np.radians(5)
    for i, (x, y, tilt) in enumerate(((-.10, 1.505, .25), (.09, 1.48, -.2), (-.075, 1.06, -.3), (.085, 1.035, .2), (.0, 1.29, .12))):
        o = len(s.at['POSITION']); zz = -.018 - .078 * (1.58 - y) / .65; joint(s, iron, np.array((x * np.cos(a) - (y - 1.58) * np.sin(a), 1.58 + x * np.sin(a) + (y - 1.58) * np.cos(a), zz)), [(0, -.16 if y > 1.2 else -.10, 0), (.008, -.08, .3), (.010, .052, .6), (.010, .062, .7), (.025, .066, .8), (.023, .078, .9), (0, .080, 1)], 'chest', axis=(tilt, .10, -1), sides=(7, 5, 4), near=np.array((0, y, -.05))); weights(s, np.arange(o, len(s.at['POSITION'])), hold)
    o = len(s.at['POSITION']); joint(s, flesh, np.array((-.02, 1.505, .118)), [(.132, -.004, 0), (.100, .014, .3), (.070, .030, .6), (.045, .050, .95), (0, .054, 1)], 'chest', axis=(0, .90, .44), sides=(24, 14, 8)); m = np.arange(o, len(s.at['POSITION'])); far = s.top != s.bn.index('handR'); near = np.array([np.argmin(np.linalg.norm(s.V - p, axis=1) + 9 * ~far) for p in s.at['POSITION'][m].astype(float)])      # it goes with whatever is next to it: outside with the collar, inside with the neck
    for k in ('JOINTS_0', 'WEIGHTS_0'): s.at[k][m] = s.at[k][near]
    return out + ['the neck closed']


def loom_doll(s):
    cord = ink(s, [(.62, .57, .48)] * 2, .010, .010, pad=3); n = 0
    for q in 'LR':
        k = [i for i, b in enumerate(s.bn) if b in ('tip' + q, 'fing' + q)]; P = s.V[np.isin(s.top, k)]; ends = []
        for p in P[np.argsort(P[:, 1])]:
            if all(np.linalg.norm((p - e)[[0, 2]]) > .022 for e in ends): ends.append(p)
            if len(ends) == 4: break
        o = np.mean(ends, axis=0); up = 'tip' + q if 'tip' + q in s.bn else 'hand' + q; names = [f'hng{q}{i}' for i in (1, 2, 3)]
        for i, nm in enumerate(names): s.bone(nm, names[i - 1] if i else up, o - [0, .16 * i, 0])
        for j, e in enumerate(ends):
            L = (.46, .38, .50, .42)[j]; a = np.array(e) + (0, .012, 0); c = np.array((o[0] + (e[0] - o[0]) * 2.2, a[1] - L, o[2] + (e[2] - o[2]) * 2.2)); t = np.linspace(0, 1, 9)[:, None]; way = a + (c - a) * t + np.c_[np.sin(t * 7 + j) * .010, 0 * t, np.cos(t * 6 + j * 2) * .010] * t
            for lv in range(len(s.levels)):
                P_, N, T, F = tube(way, [.0038] * 9, (4, 3, 3)[min(lv, 2)]); m = like(s, P_, N, np.tile((cord[0] + .005, cord[1] + .005), (len(P_), 1)), [int(np.argmin(np.linalg.norm(s.V - e, axis=1)))] * len(P_), [F if z == lv else [] for z in range(len(s.levels))]); d = (a[1] - P_[:, 1]) / .16; weights(s, m, {names[0]: np.clip(1.2 - d, 1e-6, 1), names[1]: np.clip(1.2 - np.abs(d - 1.4), 1e-6, 1), names[2]: np.clip(d - 1.4, 1e-6, 1)}); n += len(F)
    return [f'eight threads of {n} triangles on their own bones']


def candle_lich(s):
    F = [((-.021, 1.450, .286), .027, .021), ((-.110, 1.448, .258), .025, .021), ((-.131, 1.415, .261), .023, .018), ((.073, 1.421, .269), .025, .017), ((-.013, 1.538, .238), .028, .021), ((.138, 1.381, .266), .027, .020)]
    fire = ink(s, [(.60, .30, .10)] * 2, .012, .016, .9, pad=2); n = joint(s, fire, np.array((.138, 1.354, .266)), [(0, 0, .95), (.009, .006, .9), (.0145, .017, .7), (.011, .031, .45), (.0055, .044, .2), (0, .056, .02)], 'chest', sides=(10, 7, 5), near=np.array((.138, 1.356, .26)))      # the sixth candle had its flame painted on the robe behind it
    return [f'a flame of {n} triangles on the sixth candle', lamp(s, F, [((-.01, 1.43, .25), .060, .50)], wash=[((.143, 1.394, .22), .05, (.17, 1.27, .20))])]


def slag_bone(s): return [wide(s, ((-.95, .74, .36), (-.66, .90, 1.2)), (2.0, 1.25, 1), (2, .34, .46))]


JOBS = dict(bone_matron=bone_matron, pale_dowager=pale_dowager, spine_lancer=spine_lancer, mortheus=mortheus, casket_hand=casket_hand, candle_lich=candle_lich, slag_bone=slag_bone, loom_doll=loom_doll, shroud_warden=lambda s: [sole(s)], night_wraith=lambda s: [sole(s)], censer_cantor=lambda s: [sole(s)], tallow_vicar=lambda s: [sole(s)])

if __name__ == '__main__':
    for n in sys.argv[1:]:
        s = Thing(n)
        if s.ex.get('mended'): print(n, 'has been done'); continue
        print(n + ':', '; '.join(x for x in JOBS[n](s) if x)); s.save(mended=1)
