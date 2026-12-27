"""What a shield looks like to the one who carries it. The modeller drew the crest on both sides; here each shield gets a back of its own: oak boards or stretched hide, an iron band, a padded strap for the arm and a grip for the hand.

    . tools/meshy/env.sh; $PY tools/forge/backs.py [w_name...]        all shields without a name; once each: the old crest is cut away for good

The sheet grows by a quarter at its foot for the new stuff, everything that was on it stays where it was."""
import glob, io, json, os, struct, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'forge')]
from stretch import Glb, OUT, glb as P
OAK = (.300, .200, .125)
STUFF = dict(scale=((.215, .085, .060), 0), wyrmhead=((.195, .070, .055), 0), feather=((.225, .215, .205), 1), jade=((.150, .170, .135), 1), saint=((.300, .270, .225), 1), starpall=((.120, .125, .175), 0), worldend=((.120, .110, .108), 1), light=((.345, .290, .215), 1), sunburst=((.330, .215, .110), 1))      # colour, boards (1) or hide (0)


def sheets(c, boards, seed):
    """Boards (or hide), leather, iron: three squares side by side, 1024 x 256: colour, roughness and metal, relief."""
    g = np.random.default_rng(seed); W, H = 1024, 256; B, O, Z = np.zeros((H, W, 3), np.float32), np.ones((H, W, 3), np.float32), np.zeros((H, W), np.float32); cl = lambda h, w, a, b: (lambda x: x / x.std())(nd.gaussian_filter(g.normal(size=(h, w)), (a, b), mode='wrap')).astype(np.float32); c = np.array(c, np.float32); w = 512; x = np.arange(w)
    if boards:
        n = 7; e = np.linspace(0, w, n + 1).round() + np.r_[0, g.integers(-9, 9, n - 1), 0]; k = np.searchsorted(e, x, 'right') - 1; k = np.clip(k, 0, n - 1); d = np.minimum(x - e[k], e[k + 1] - x); tone = g.uniform(.78, 1.18, n)[k]; gr = np.zeros((H, w), np.float32)
        for i in range(n): m = k == i; gr[:, m] = (cl(H, w, 46, 1.3) * .075 + cl(H, w, 60, 6) * .085 + cl(H, w, 5, 5) * .05)[:, m]
        seam = np.clip((d - 1.5) / 5., 0, 1); l = np.exp(gr) * tone * (.10 + .90 * seam); Z[:, :w] = np.clip(d / 8., 0, 1) * 2.6 + gr * .8
        for i in range(n):                                                      # nails, two to a board, and the rust below them
            for y in (34, 218): cx = (e[i] + e[i + 1]) / 2; r = np.hypot(np.arange(H)[:, None] - y, x - cx); l = l * (1 - .75 * np.clip((9 - r) / 3, 0, 1)) + .55 * np.clip((5 - r) / 2, 0, 1); run = np.clip(1 - np.abs(x - cx) / 4, 0, 1) * np.clip((np.arange(H)[:, None] - y) / 6, 0, 1) * np.clip(1 - (np.arange(H)[:, None] - y) / 60, 0, 1); l = l * (1 - .35 * run); Z[:, :w] += np.clip(1 - r / 6, 0, 1) * 1.5
    else: q = cl(H, w, 16, 16) * .13 + cl(H, w, 3, 3) * .09 + cl(H, w, 1.2, 1.2) * .06; l = np.exp(q); Z[:, :w] = q * 2.2
    B[:, :w] = c * l[..., None]; O[:, :w, 1] = np.clip(.88 - (l - 1) * .12, .7, .98); O[:, :w, 2] = 0
    q = cl(H, 256, 9, 9) * .12 + cl(H, 256, 1.3, 1.3) * .08; y = np.arange(H)[:, None] / H; st = np.clip(1 - np.abs(np.minimum(y, 1 - y) - .10) / .018, 0, 1) * (np.arange(256) % 14 < 8); wear = np.clip(1 - np.minimum(y, 1 - y) / .05, 0, 1); l = np.exp(q) * (1 + .5 * wear); B[:, w:w + 256] = (np.array([.185, .105, .062]) * l[..., None]) * (1 - st[..., None]) + np.array([.46, .38, .27]) * st[..., None]; O[:, w:w + 256, 1] = np.clip(.72 - q * .3, .5, .95); O[:, w:w + 256, 2] = 0; Z[:, w:w + 256] = q * 1.5 + st * 1.2
    q = cl(H, 256, 12, 12) * .16 + cl(H, 256, 1.5, 1.5) * .10; ru = np.clip(cl(H, 256, 10, 10) * .6 + .1, 0, 1)[..., None]; B[:, w + 256:] = np.array([.20, .19, .185]) * np.exp(q)[..., None] * (1 - ru) + np.array([.20, .095, .050]) * np.exp(q)[..., None] * ru; O[:, w + 256:, 1] = .52 + .35 * ru[..., 0]; O[:, w + 256:, 2] = .85 * (1 - ru[..., 0]); Z[:, w + 256:] = q * 2
    gy, gx = np.gradient(nd.gaussian_filter(Z, .7)); N = np.dstack([-gx * .9, gy * .9, np.ones_like(Z)]); N /= np.linalg.norm(N, axis=2, keepdims=True); return np.clip(B, 0, 1), np.clip(O, 0, 1), N * .5 + .5


def build(V, F, boards, lod):
    """The back itself, seen from behind (-z): points, normals, paint (0..1 across the three squares), triangles."""
    n = 120; lo, hi = V[:, :2].min(0), V[:, :2].max(0); s = (hi - lo).max() / (n - 8); o = (lo + hi) / 2 - s * n / 2; Z = np.full((n, n), 9.); T = V[F]
    A = T.mean(1); k = 7                                                          # what the eye sees from behind: the nearest skin in every small square
    for a in range(k + 1):
        for b in range(k + 1 - a): p = (T[:, 0] * a + T[:, 1] * b + T[:, 2] * (k - a - b)) / k; i = ((p[:, :2] - o) / s).astype(int); np.minimum.at(Z, (i[:, 1], i[:, 0]), p[:, 2])
    full = nd.binary_fill_holes(nd.binary_closing(Z < 8, iterations=3)); D = nd.distance_transform_edt(full) * s; rim = .115 * min(hi - lo) / 2 + .012; ok = Z < 8; Z = np.where(ok, Z, 0); far = np.where(ok & (D > rim * .8), Z, np.nan); yy, xx = np.mgrid[:n, :n]; gx, gy = (xx + .5) * s + o[0], (yy + .5) * s + o[1]; q = np.stack([np.ones_like(gx), gx ** 2, gy, gy ** 2, gx ** 2 * gy, gx ** 4, gx ** 2 * gy ** 2], -1); i = np.isfinite(far); w = np.ones(i.sum())
    for _ in range(12): co = np.linalg.lstsq(q[i] * w[:, None], far[i] * w, rcond=None)[0]; e = np.abs(far[i] - q[i] @ co); w = 1 / np.sqrt(np.maximum(e, .004))      # boards are bent once, evenly, whatever was carved on them
    med = q @ co; fr = np.full((n, n), 9.); nz = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); up = nz[:, 2] > .2 * np.linalg.norm(nz, axis=1)
    for a in range(k + 1):
        for b in range(k + 1 - a): p = (T[up, 0] * a + T[up, 1] * b + T[up, 2] * (k - a - b)) / k; j = ((p[:, :2] - o) / s).astype(int); np.minimum.at(fr, (j[:, 1], j[:, 0]), p[:, 2])
    over = np.where(D > rim * .7, np.maximum(0, med - fr + .006), 0); med = med - min(float(np.percentile(over[D > rim], 97)), .035)
    cy = nd.gaussian_filter(D, 3)[:, n // 2 - 2:n // 2 + 2].mean(1).argmax(); cx = n / 2 - .5
    at = lambda M, x, y: nd.map_coordinates(M, [(y - o[1]) / s - .5, (x - o[0]) / s - .5], order=1, mode='nearest'); c = o + (np.array([cx, cy]) + .5) * s; na, nr = ((56, 7), (30, 4), (16, 2))[lod]; th = np.linspace(0, 2 * np.pi, na, endpoint=False); R = np.zeros(na)
    for i, t in enumerate(th): r = np.arange(.01, .9, .004); d = at(D, c[0] + np.cos(t) * r, c[1] + np.sin(t) * r); j = np.where(d < rim)[0]; R[i] = r[j[0]] if len(j) else r[-1]
    j = (na // 2 - np.arange(na)) % na; R = np.minimum(R, R[j]); R = np.minimum(R, nd.gaussian_filter1d(R, .9 * na / 56, mode='wrap')); P, N, U, Q = [], [], [], []; m = 0
    def add(p, u, q, inside=None, flip=False):
        nonlocal m; p, q = np.asarray(p, float), np.asarray(q, int); q = q[:, ::-1] if flip else q; f = np.cross(p[q[:, 1]] - p[q[:, 0]], p[q[:, 2]] - p[q[:, 0]]); nn = np.zeros_like(p); [np.add.at(nn, q[:, j], f) for j in range(3)]; P.append(p); N.append(nn / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-12)); U.append(np.asarray(u, float)); Q.append(q + m); m += len(p)
    f = np.linspace(0, 1, nr + 1)[1:] ** .9; X = np.concatenate([[c]] + [c + np.column_stack([np.cos(th), np.sin(th)]) * (R * k)[:, None] for k in f]); z = at(med, X[:, 0], X[:, 1]) - .004; p = np.column_stack([X, z]); w = max(hi - lo); u = np.column_stack([.5 * np.clip((X[:, 0] - lo[0]) / (hi[0] - lo[0]), .004, .996), np.clip(.5 + (X[:, 1] - c[1]) / w * .96, .01, .99)]); tri = [(0, 1 + i, 1 + (i + 1) % na) for i in range(na)]
    for r in range(nr - 1): a = 1 + r * na; tri += [t for i in range(na) for t in ((a + i, a + na + i, a + na + (i + 1) % na), (a + i, a + na + (i + 1) % na, a + (i + 1) % na))]
    add(p, u, tri, flip=True)
    e = p[1 + (nr - 1) * na:]; out = np.column_stack([np.cos(th), np.sin(th), 0 * th]); band = [e + out * .016 + [0, 0, .012], e + out * .012 - [0, 0, .007], e - out * .010 - [0, 0, .008], e - out * .014 + [0, 0, .003]]; q = [t for r in range(3) for i in range(na) for t in ((r * na + i, (r + 1) * na + i, (r + 1) * na + (i + 1) % na), (r * na + i, (r + 1) * na + (i + 1) % na, r * na + (i + 1) % na))]; v = np.concatenate(band); add(v, np.column_stack([.76 + .22 * np.abs(np.tile(np.arange(na), 4) / na * 2 - 1), np.repeat([.1, .4, .6, .9], na)]), q)
    # straps: the arm goes through the wide one, the hand holds the narrow one
    W = np.interp(0, [0, 1], [1, 1]) * min(R.min() * 1.5, .19)
    for y, wide, high, half, thick in ((c[1] + min(.10, R.min() * .5), .058, .060, W * .82, .007), (c[1] - min(.13, R.min() * .62), .030, .046, W * .55, .012)):
        k = (12, 7, 4)[lod]; a = np.linspace(-1, 1, k); x = c[0] + a * half; b = at(med, x, np.full(k, y)) - .008; z = b - high * np.clip(1 - np.abs(a) ** 3.2, 0, 1); C = np.column_stack([x, np.full(k, y), z]); g = np.gradient(C, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True); up = np.array([0, 1., 0]); nn = np.cross(g, up); ring = [C + up * wide / 2 + nn * 0, C + up * wide * .42 + nn * thick, C - up * wide * .42 + nn * thick, C - up * wide / 2, C - up * wide * .42 - nn * thick, C + up * wide * .42 - nn * thick]; q = [t for r in range(6) for i in range(k - 1) for t in ((r * k + i, r * k + i + 1, ((r + 1) % 6) * k + i + 1), (r * k + i, ((r + 1) % 6) * k + i + 1, ((r + 1) % 6) * k + i))]; v = np.concatenate(ring); vv = np.repeat([.02, .1, .9, .98, .5, .5], k); f = np.cross(v[[t[1] for t in q]] - v[[t[0] for t in q]], v[[t[2] for t in q]] - v[[t[0] for t in q]]); mid = v[np.array(q)].mean(1); cen = C[np.array([t[0] % k for t in q])]; add(v, np.column_stack([.505 + .24 * np.tile(np.abs((a * 1.5) % 2 - 1), 6), vv]), q, flip=((f * (mid - cen)).sum() < 0))
        for j in (0, -1) if lod < 2 else ():                                      # an iron plate over each end, with a rivet's rise
            h, t = wide * .62, .013; p0 = C[j] + [0, 0, -.001]; g = np.array([[-t, -h, 0], [t, -h, 0], [t, h, 0], [-t, h, 0], [-t * .7, -h * .85, -.007], [t * .7, -h * .85, -.007], [t * .7, h * .85, -.007], [-t * .7, h * .85, -.007]]) + p0; q = [(4, 6, 5), (4, 7, 6)] + [x for i in range(4) for x in ((i, i + 4, (i + 1) % 4 + 4), (i, (i + 1) % 4 + 4, (i + 1) % 4))]; add(g, np.array([[.78, .1], [.97, .1], [.97, .9], [.78, .9], [.8, .2], [.95, .2], [.95, .8], [.8, .8]]), q)
    return np.concatenate(P), np.concatenate(N), np.concatenate(U), np.concatenate(Q), (lambda T: (lambda c, f: ((f[:, 2] < np.where(c[:, 2] < at(med, c[:, 0], c[:, 1]) + .010, .15, -.25) * np.linalg.norm(f, axis=1)) & (c[:, 2] < at(med, c[:, 0], c[:, 1]) + .035), np.stack([at(D, X[:, 0], X[:, 1]) > rim * .9 for X in (T[:, 0], T[:, 1], T[:, 2], c, *[(T[:, j] + T[:, (j + 1) % 3]) / 2 for j in range(3)])], 1)))(T.mean(1), np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0])))      # and for the old triangles: does it look back, and which of its corners and middles lie under the boards


def clear(T, f, test, least):
    """The crest on the wrong side goes. What lies half under the boards is cut smaller until it does not."""
    out = []
    for _ in range(7):
        P = T['POSITION'].astype(float)[f]; back, u = test(P); size = np.linalg.norm(P - P[:, [1, 2, 0]], axis=2).max(1); half = back & u.any(1) & ~u.all(1) & (size > least); out.append(f[~half & ~(back & u[:, 3])]); f = f[half]
        if not len(f): return np.concatenate(out)
        e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); k, i = np.unique(np.sort(e, 1), axis=0, return_inverse=True); n = len(T['POSITION']); m = n + np.asarray(i).reshape(3, -1).T
        for q in T: x = (T[q][k[:, 0]].astype(float) + T[q][k[:, 1]].astype(float)) / 2; T[q] = np.concatenate([T[q], (np.round(x) if T[q].dtype.kind in 'iu' else x).astype(T[q].dtype)])
        f = np.concatenate([np.column_stack([f[:, 0], m[:, 0], m[:, 2]]), np.column_stack([m[:, 0], f[:, 1], m[:, 1]]), np.column_stack([m[:, 2], m[:, 1], f[:, 2]]), m])
    return np.concatenate(out + [f])


def one(name):
    G = Glb(os.path.join(OUT, name + '.glb')); g = G.g; pr = g['meshes'][0]['primitives'][0]; A = pr['attributes']; ex = next(n['extras'] for n in g['nodes'] if 'extras' in n); acc = lambda i: g['accessors'][i]; raw = lambda i: G.view(i, True).copy(); T = {k: raw(i) for k, i in A.items()}; I = raw(pr['indices']).reshape(-1, 3).astype(int); L = [I[a // 3:(a + c) // 3] for a, c in ex['lods']]; pics = {i['name']: i for i in g['images']}; pic = lambda k: (lambda v: Image.open(io.BytesIO(bytes(G.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]))).convert('RGB'))(g['bufferViews'][pics[k]['bufferView']]); P = {k: pic(k) for k in ('base', 'orm', 'normal')}
    if 'back' in ex: raise SystemExit(name + ' has a back already: take the first one from the repository (git show) and start from that')
    key = name[2:].rsplit('_', 1)[0]; c, boards = STUFF.get(key, (OAK, 1)); new = dict(zip(('base', 'orm', 'normal'), sheets(c, boards, sum(map(ord, name))))); V = T['POSITION'].astype(float); F0 = []; made = [build(V, L[0], boards, i) for i in range(3)]
    L = [clear(T, f, made[i][4], (.02, .035, .08)[i]) for i, f in enumerate(L)]; at = len(T['POSITION']); add = {k: [v] for k, v in T.items()}; uv = T['TEXCOORD_0'].astype(float); uv[:, 1] *= .8; add['TEXCOORD_0'] = [np.round(uv).astype(np.uint16)]
    for i in range(3):
        p, nn, u, q, _ = made[i]; u = np.column_stack([u[:, 0], .8 + .2 * (.02 + .96 * u[:, 1])]); add['POSITION'].append(p.astype(np.float32)); add['NORMAL'].append(np.round(nn * 127).astype(np.int8)); add['TEXCOORD_0'].append(np.round(u * 65535).astype(np.uint16)); t = np.cross([0, 1., 0], nn); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; add['TANGENT'].append(np.column_stack([np.round(-t * 127), np.full(len(p), 127)]).astype(np.int8)); F0.append(np.concatenate([L[i], q + at])); at += len(p)
        for k in add:
            if len(add[k]) < i + 2: add[k].append(np.repeat(add[k][0][:1] * 0 + (255 if add[k][0].dtype == np.uint8 else 0), len(p), 0))
    vw, o = {}, 0
    def lay(i, x):
        a = acc(i); v = g['bufferViews'][a['bufferView']]; st = v.get('byteStride'); x = np.ascontiguousarray(x); a['count'] = x.size if a['type'] == 'SCALAR' else len(x); w = x.dtype.itemsize * x.shape[1]
        if st and st != w: z = np.zeros((len(x), st), np.uint8); z[:, :w] = np.frombuffer(x.tobytes(), np.uint8).reshape(len(x), -1); vw[a['bufferView']] = z.tobytes()
        else: vw[a['bufferView']] = x.tobytes()
        if 'min' in a: a['min'], a['max'] = [float(q) for q in x.min(0)], [float(q) for q in x.max(0)]
    for k, i in A.items(): lay(i, np.concatenate(add[k]))
    it = raw(pr['indices']).dtype; assert at < np.iinfo(it).max; lay(pr['indices'], np.concatenate(F0).astype(it).reshape(-1, 1)); ex['lods'] = []
    for f in F0: ex['lods'].append([o, 3 * len(f)]); o += 3 * len(f)
    ex['back'] = 1
    for k, p in P.items():
        w = p.width; q = Image.new('RGB', (w, w * 5 // 4)); q.paste(p, (0, 0)); q.paste(Image.fromarray((new[k] * 255).astype(np.uint8)).resize((w, w // 4), Image.LANCZOS), (0, w)); b = io.BytesIO(); q.save(b, 'WEBP', quality=dict(base=84, orm=78, normal=84)[k], method=5); vw[pics[k]['bufferView']] = b.getvalue()
    B = bytearray()
    for i, v in enumerate(g['bufferViews']): d = vw.get(i) or bytes(G.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]); B += b'\0' * (-len(B) % 4); v['byteOffset'], v['byteLength'] = len(B), len(d); B += d
    B += b'\0' * (-len(B) % 4); g['buffers'][0]['byteLength'] = len(B); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); P.write(G.path, struct.pack('<4sIIII', b'glTF', 2, 28 + len(j) + len(B), len(j), 0x4E4F534A) + j + struct.pack('<II', len(B), 0x004E4942) + bytes(B)); return f'{name}: {ex["lods"][0][1] // 3} triangles, {os.path.getsize(G.path) // 1024} KB'


if __name__ == '__main__':
    for n in sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(OUT + '/w_*shield.glb') + glob.glob(OUT + '/w_*buckler.glb') if 'bell_buckler' not in p): print(one(n), flush=True)
