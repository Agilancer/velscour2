"""An upper arm for somebody who never had one: python tools/forge/limb.py wicker_porter
A body that carries a basket is sculpted with its arms coming out of the wicker. When the basket is stiff (hold.py) and the arm goes up, there is nothing between the shoulder and the elbow. The fore-arm is laid a second time
along the upper arm, with its paint, a little thicker, on the upper arm's bone, in every level. To be run once for a model: it writes `limbs` in the extras and will not do it twice. Afterwards tools/forge/relief.py --add <name>."""
import json, os, struct, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from relod import opened, acc
from stretch import Glb, OUT
LIMBS = dict(wicker_porter=[('foreL', 'handL', 'armL', 'foreL', 1.15, 1.45), ('foreR', 'handR', 'armR', 'foreR', 1.15, 1.45)])     # from, to; onto, to; how thick at the shoulder and at the elbow


def write(path, j, b, at, levels, extra, pics={}):
    """The model again, with other points and triangles; everything else as it was."""
    J = json.loads(json.dumps(j)); body = bytearray(); views = []; p = J['meshes'][0]['primitives'][0]; used = set()
    def put(raw, **kw): body.extend(b'\0' * (-len(body) % 4)); views.append(dict(buffer=0, byteOffset=len(body), byteLength=len(raw), **kw)); body.extend(raw); return len(views) - 1
    for k, i in p['attributes'].items():
        v = at[k]; wide = v.shape[1] * v.dtype.itemsize; pad = -wide % 4; raw = np.zeros((len(v), wide + pad), np.uint8); raw[:, :wide] = np.frombuffer(v.tobytes(), np.uint8).reshape(len(v), -1); a = J['accessors'][i]
        a.update(bufferView=put(raw.tobytes(), target=34962, **(dict(byteStride=wide + pad) if pad else {})), count=len(v)); a.pop('byteOffset', None); used.add(i)
        if k == 'POSITION': a.update(min=[float(x) for x in v.min(0)], max=[float(x) for x in v.max(0)])
    n = len(at['POSITION']); i = p['indices']; J['accessors'][i].update(bufferView=put(np.concatenate(levels).astype('<u4' if n > 65535 else '<u2').tobytes(), target=34963), count=int(sum(map(len, levels))), componentType=5125 if n > 65535 else 5123); J['accessors'][i].pop('byteOffset', None); used.add(i)
    for i, a in enumerate(j['accessors']):
        if i not in used: v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0); J['accessors'][i]['bufferView'] = put(b[o:o + v['byteLength']], **{k: v[k] for k in ('byteStride', 'target') if k in v})
    for i, q in enumerate(j['images']): v = j['bufferViews'][q['bufferView']]; o = v.get('byteOffset', 0); J['images'][i]['bufferView'] = put(pics.get(i) or b[o:o + v['byteLength']])
    next(x['extras'] for x in J['nodes'] if 'extras' in x).update(extra); body.extend(b'\0' * (-len(body) % 4)); J['bufferViews'] = views; J['buffers'][0]['byteLength'] = len(body); h = json.dumps(J, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(h) + len(body)) + struct.pack('<I4s', len(h), b'JSON') + h + struct.pack('<I4s', len(body), b'BIN\0') + body)


def unit(v): return v / max(np.linalg.norm(v), 1e-9)


def onto(a, b):
    """The turn that lays direction a on direction b the shortest way."""
    v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)


def limb(n):
    path = os.path.join(OUT, n + '.glb'); j, b = opened(path); ex = next(x['extras'] for x in j['nodes'] if 'extras' in x)
    if ex.get('limbs'): return f'{n}: has them already'
    B = Glb(path).body(); bn, pos, W, V = B['bn'], B['at'], B['W'], B['V']; p = j['meshes'][0]['primitives'][0]; at = {k: acc(j, b, i).copy() for k, i in p['attributes'].items()}; I = acc(j, b, p['indices']).reshape(-1).astype(int); R = ex['lods']; seen = {}; levels = []; first = {}
    for r in R:
        key = tuple(r)
        if key not in seen: seen[key] = len(levels); levels.append(I[r[0]:r[0] + r[1]])
    said = []
    for a, z, c, d, f0, f1 in LIMBS[n]:
        A, Z, C, D = (pos[bn.index(q)] for q in (a, z, c, d)); u, w = unit(Z - A), unit(D - C); T = onto(u, w); long = np.linalg.norm(D - C) / np.linalg.norm(Z - A); mine = W[:, bn.index(a)] > .5; t = (V - A) @ u / np.linalg.norm(Z - A); mine &= (t > -.05) & (t < 1.02) & (np.linalg.norm(V - A - np.outer((V - A) @ u, u), axis=1) < .12)
        for k in range(len(levels)):
            f = levels[k].reshape(-1, 3); f = f[(f < len(V)).all(1)]; f = f[mine[f].all(1)]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2])]; v, g = np.unique(f, return_inverse=True); q = V[v]; s = (q - A) @ u; side = q - A - np.outer(s, u); new = C + (np.outer(s * long, u) + side * (f0 + (f1 - f0) * np.clip(t[v], 0, 1))[:, None]) @ T.T; o = len(at['POSITION'])
            for q_, x in at.items():
                y = x[v].copy()
                if q_ == 'POSITION': y = new.astype(x.dtype)
                elif q_ in ('NORMAL', 'TANGENT'): e = y[:, :3].astype(float) @ T.T; y[:, :3] = np.round(e) if x.dtype.kind in 'iu' else e
                elif q_ == 'JOINTS_0': y[:] = 0; y[:, 0] = bn.index(c)
                elif q_ == 'WEIGHTS_0': y[:] = 0; y[:, 0] = np.iinfo(x.dtype).max if x.dtype.kind in 'iu' else 1
                at[q_] = np.concatenate([x, y])
            levels[k] = np.concatenate([levels[k], g.reshape(-1) + o]); said.append(len(f))
    st = np.cumsum([0] + [len(x) for x in levels]); lods = [[int(st[seen[tuple(r)]]), int(len(levels[seen[tuple(r)]]))] for r in R]; write(path, j, b, at, levels, dict(lods=lods, limbs=1)); return f'{n}: {said} triangles laid along {[x[2] for x in LIMBS[n]]}'



def pieces(P, F):
    """Which piece of skin a point belongs to; points on the same place are one point."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    _, w = np.unique(np.round(P / 5e-4).astype(int), axis=0, return_inverse=True); w = w.ravel(); f = w[F]; n = w.max() + 1; g = coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), shape=(n, n)); return connected_components(g, False)[1][w]



def leather(j, b, spot):
    """A strip of worn strap leather painted on a free corner of his sheets (spot: u, v, width, height): grain, dark edges, a seam of pale thread on both sides."""
    import io
    from PIL import Image
    from scipy.ndimage import gaussian_filter
    out = {}; r = np.random.default_rng(4)
    for i, q in enumerate(j['images']):
        v = j['bufferViews'][q['bufferView']]; o = v.get('byteOffset', 0); raw = bytes(b[o:o + v['byteLength']]); im = Image.open(io.BytesIO(raw)); a = np.asarray(im).astype(float).copy(); H, Wd = a.shape[:2]; x0, y0, w, h = int(spot[0] * Wd), int(spot[1] * H), int(spot[2] * Wd), int(spot[3] * H)
        g = np.random.default_rng(4).normal(size=(h, w)); g = gaussian_filter(g, (4, 1.2)); g /= g.std(); big = gaussian_filter(np.random.default_rng(5).normal(size=(h, w)), 14); big /= big.std(); u = (np.arange(w) + .5) / w; edge = np.clip(np.minimum(u, 1 - u) / .10, 0, 1)[None]; t = np.arange(h) * 2048 / H; st = ((np.abs(np.minimum(u, 1 - u) - .20) < .025)[None] & ((t % 16) < 10)[:, None]).astype(float); name = q.get('name', '')
        if name == 'normal': e = gaussian_filter(edge * 2 + st * 1.2 + g * .25 * np.ones((h, w)), .8); gy, gx = np.gradient(e); n = np.dstack([-gx * 1.6, -gy * 1.6, np.ones((h, w))]); n /= np.linalg.norm(n, axis=2, keepdims=True); p = n * 127.5 + 127.5
        elif name.startswith(('orm', 'rough', 'metal')): p = np.dstack([np.broadcast_to(255 * (.6 + .4 * edge), (h, w)), 255 * np.clip(.78 + .05 * big, 0, 1), np.zeros((h, w))])
        elif name.startswith(('col', 'base', 'albedo')) or i == j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']].get('source', -1): p = np.array([72, 53, 39.]) * (1 + .10 * g + .12 * big)[..., None] * (.45 + .55 * edge)[..., None]; p = p * (1 - st[..., None]) + np.array([150, 128, 96.]) * st[..., None]
        else: print('  left alone:', name, im.size); continue
        a[y0:y0 + h, x0:x0 + w, :3] = np.clip(p, 0, 255)
        for qual in (92, 88, 84, 80, 76):
            f = io.BytesIO(); Image.fromarray(a.astype(np.uint8), im.mode).save(f, 'WEBP', quality=qual, method=5, exact=True)
            if f.tell() < len(raw) * 1.06: break
        out[i] = f.getvalue()
    return out


def load(n):
    """A load on the back sits on the back: lower, upright, near, on spine and chest together, held by two leather straps over the shoulders that lie on what he wears. What sticks out above it is cut to `top`."""
    K = LOADS[n]; path = os.path.join(OUT, n + '.glb'); j, b = opened(path); ex = next(x['extras'] for x in j['nodes'] if 'extras' in x)
    if ex.get('strapped'): return f'{n}: carries it already'
    B = Glb(path).body(); bn, pos, W, V = B['bn'], B['at'], B['W'], B['V'].astype(float); p = j['meshes'][0]['primitives'][0]; at = {k: acc(j, b, i).copy() for k, i in p['attributes'].items()}; I = acc(j, b, p['indices']).reshape(-1).astype(int); R = ex['lods']; seen = {}; levels = []
    for r in R:
        if tuple(r) not in seen: seen[tuple(r)] = len(levels); levels.append(I[r[0]:r[0] + r[1]].reshape(-1, 3))
    q = pieces(V, I.reshape(-1, 3)); c = np.zeros(len(V), bool)
    for k in np.unique(q):
        m = q == k; mid = (V[m].min(0) + V[m].max(0)) / 2
        if mid[2] < K['behind'] and mid[1] > K['above'] and W[m][:, bn.index('chest')].mean() > .9: c |= m
    was = V[c]; gone = V[:, 1] > K['top']; piv = np.array([0, was[:, 1].min(), was[was[:, 1] < was[:, 1].min() + .2][:, 2].max()]); a = np.radians(K['tilt']); T = np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]])
    full = lambda x: np.iinfo(x.dtype).max if x.dtype.kind in 'iu' else 1
    V2 = V.copy(); V2[c] = (was - piv) @ T.T + piv + np.array([0, -K['down'], K['near']]); at['POSITION'][c] = V2[c].astype(at['POSITION'].dtype)
    for k in ('NORMAL', 'TANGENT'): e = at[k][c][:, :3].astype(float) @ T.T; at[k][np.where(c)[0][:, None], np.arange(3)] = np.round(e) if at[k].dtype.kind in 'iu' else e
    J, Q = at['JOINTS_0'], at['WEIGHTS_0']; J[c] = 0; Q[c] = 0; J[c, 0] = bn.index('chest'); J[c, 1] = bn.index('spine'); f = full(Q); Q[c, 0] = f - round(f * .55) if Q.dtype.kind in 'iu' else .45; Q[c, 1] = round(f * .55) if Q.dtype.kind in 'iu' else .55
    cut = [(gone & c)[f_].any(1) for f_ in levels]; levels = [f_[~k] for f_, k in zip(levels, cut)]
    # the straps: a loop in the plane of the shoulder, laid on the outermost thing he wears there
    body = levels[0][~c[levels[0]].any(1)]; t = V2[body]; r = np.random.default_rng(2); ar = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); k = r.choice(len(t), 500000, p=ar / ar.sum()); u = r.dirichlet((1, 1, 1), len(k)); S = (t[k] * u[..., None]).sum(1); limbs = [bn.index(x) for x in bn if x[:4] in ('head', 'neck', 'fore', 'hand', 'fing', 'tipL', 'tipR') or x[:3] == 'arm']; own = W[body[k][:, 0]][:, limbs].sum(1) < .5
    cy, cz = K['centre']; n0 = len(V); add = {k: [] for k in at}; tris = [[] for _ in levels]; uvs = K['uv']; o = n0
    for sx in (-1, 1):
        x0 = sx * K['x']; m = own & (np.abs(S[:, 0] - x0) < K['wide'] * .6); th = np.arctan2(S[m, 1] - cy, S[m, 2] - cz); rad = np.hypot(S[m, 1] - cy, S[m, 2] - cz); N = K['steps']; ang = np.radians(np.linspace(*K['arc'], N)); rr = np.array([rad[np.abs(np.angle(np.exp(1j * (th - g)))) < .09].max(initial=0) for g in ang]); ok = rr > 0; rr = np.interp(np.arange(N), np.where(ok)[0], rr[ok])
        for _ in range(3): rr = np.maximum(rr, np.convolve(np.pad(rr, 1, 'edge'), [.25, .5, .25], 'valid'))
        rr += .012; C = np.stack([np.full(N, x0), cy + np.sin(ang) * rr, cz + np.cos(ang) * rr], 1); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; side = np.array([1., 0, 0]); out = np.cross(D, side); out *= np.sign((out * (C - [x0, cy, cz])).sum(1))[:, None]; h, d = K['wide'] / 2, .022
        near = np.array([np.argmin(np.linalg.norm(V2 - q_, axis=1) + 9 * (c | (W[:, limbs].sum(1) > .5))) for q_ in C])
        ring = [(-h, 0, -side), (-h, d, -side), (-h, d, None), (h, d, None), (h, d, side), (h, 0, side)]                       # two edges and a face; what lies on him needs none
        for i in range(N):
            for z, (w_, up, nn) in enumerate(ring):
                add['POSITION'].append(C[i] + side * w_ + out[i] * up); add['NORMAL'].append(out[i] if nn is None else nn); add['TANGENT'].append(np.r_[side if nn is None else out[i], 1]); add['TEXCOORD_0'].append(np.array(uvs[:2]) + np.array([(.06, .06, .06, .94, .94, .94)[z], .02 + .96 * abs((i / 6 + 1) % 2 - 1)]) * uvs[2:]); add['JOINTS_0'].append(J[near[i]]); add['WEIGHTS_0'].append(Q[near[i]])
        for v, step in enumerate((1, 2, 3)[:len(levels)]):
            ii = list(range(0, N, step)); ii = ii if ii[-1] == N - 1 else ii + [N - 1]
            for i0, i1 in zip(ii, ii[1:]):
                for z in (0, 2, 4):
                    A, B_, C_, D_ = o + i0 * 6 + z, o + i0 * 6 + z + 1, o + i1 * 6 + z, o + i1 * 6 + z + 1; g = np.cross(np.array(add['POSITION'][B_ - n0]) - add['POSITION'][A - n0], np.array(add['POSITION'][C_ - n0]) - add['POSITION'][A - n0]) @ add['NORMAL'][A - n0]; tris[v] += [[A, B_, C_], [B_, D_, C_]] if g > 0 else [[A, C_, B_], [B_, C_, D_]]
        o += N * 6
    for k, x in at.items():
        y = np.array(add[k], float); y = y * full(x) if x.dtype.kind in 'iu' and k in ('NORMAL', 'TANGENT', 'TEXCOORD_0') else y; at[k] = np.concatenate([x, (np.round(y) if x.dtype.kind in 'iu' else y).astype(x.dtype).reshape(-1, x.shape[1])])
    levels = [np.concatenate([f_, np.array(t_)]).reshape(-1) for f_, t_ in zip(levels, tris)]; st = np.cumsum([0] + [len(x) for x in levels]); lods = [[int(st[seen[tuple(r)]]), int(len(levels[seen[tuple(r)]]))] for r in R]; write(path, j, b, at, levels, dict(lods=lods, strapped=1, tris=int(st[-1] // 3)), leather(j, b, uvs))
    return f'{n}: load of {int(c.sum())} points set down, {[int(k.sum()) for k in cut]} triangles of what stuck out cut, straps of {[len(t_) for t_ in tris]} triangles'


# behind, above: where the load is; top: what is higher goes; tilt in degrees, down and near in metres; x, wide: where a strap runs and how broad; centre: of the chest (y, z); arc: from low on the back over the shoulder to the belt; uv: a calm spot of leather on his own sheet (u, v, size)
LOADS = dict(third_pallbearer=dict(behind=-.12, above=2.25, top=3.80, tilt=-8, down=.24, near=.17, x=.25, wide=.085, centre=(2.45, .05), arc=(205, -35), steps=31, uv=(.80, .77, .045, .20)),
             kneeling_reliquary=dict(behind=-.12, above=2.50, top=9, tilt=17, down=.34, near=.06, x=.23, wide=.095, centre=(2.55, .10), arc=(205, -35), steps=31, uv=(.268, .117, .046, .034)))                                # his sheet is full: the leather lies where the shrine's underside was, which nobody sees any more


LEGS = dict(rime_bones=dict(side='R', knee=(-.18, .587, -.15), ankle=(-.19, .178, -.41), foot=(0, -.78, .62), thick=(.15, .10), below=.60, toes=(0, .006, -.045)))     # where the leg truly bends; how far from its line it reaches at hip and knee; below that height everything on its side is leg; how far the loose toes are pushed home


def ramp(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def leg(n):
    """A leg that was sculpted in the middle of a step while its bones stand under the hip: the skirt's bones took it for cloth, and the foot walked alone. It is set where its bones are, and hangs on thigh, shin and foot."""
    path = os.path.join(OUT, n + '.glb'); j, b = opened(path); ex = next(x['extras'] for x in j['nodes'] if 'extras' in x)
    if ex.get('legs'): return f'{n}: stands on its bones already'
    k = LEGS[n]; q = k['side']; B = Glb(path).body(); bn, pos, W, V = B['bn'], B['at'], B['W'], B['V']; p = j['meshes'][0]['primitives'][0]; at = {c: acc(j, b, i).copy() for c, i in p['attributes'].items()}; ix = [bn.index(c + q) for c in ('thigh', 'shin', 'foot')]; hip, K1, A1 = (pos[i] for i in ix); K0, A0 = np.array(k['knee']), np.array(k['ankle']); sgn = np.sign(hip[0])
    u, v, w = unit(K0 - hip), unit(A0 - K0), unit(np.array(k['foot'], float)); t = (V - hip) @ u / np.linalg.norm(K0 - hip); far = np.linalg.norm(V - hip - np.outer((V - hip) @ u, u), axis=1); mine = (V[:, 0] * sgn > .02) & (np.abs(V[:, 0]) < .46) & ((V[:, 1] < k['below']) | ((t > -.05) & (t < 1.1) & (far < k['thick'][0] + (k['thick'][1] - k['thick'][0]) * np.clip(t, 0, 1))))
    th = ramp(t, -.1, .3); th[V[:, 1] < k['below']] = 1; sh = ramp((V - K0) @ unit(u + v), -.05, .05) * (V[:, 1] < k['below'] + .1); ft = ramp((V - A0) @ unit(v + w), -.035, .035) * (V[:, 1] < A0[1] + .1); S = np.column_stack([th * (1 - sh), sh * (1 - ft), sh * ft]); S[~mine] = 0
    def turn(a, z, c, d): e, f = unit(z - a), unit(d - c); return onto(e, f) @ (np.eye(3) + (np.linalg.norm(d - c) / np.linalg.norm(z - a) - 1) * np.outer(e, e)), onto(e, f)
    M1, R1 = turn(hip, K0, hip, K1); M2, R2 = turn(K0, A0, K1, A1); new = [hip + (V - hip) @ M1.T, K1 + (V - K0) @ M2.T, A1 + (V - A0)]; o = 1 - S.sum(1); P = V * o[:, None] + sum(x * S[:, [i]] for i, x in enumerate(new))
    I = acc(j, b, p['indices']).reshape(-1, 3).astype(int); _, one = np.unique(np.round(V / 5e-4).astype(int), axis=0, return_inverse=True); one = one.reshape(-1); from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; G = one[I]; N = one.max() + 1; _, lab = connected_components(coo_matrix((np.ones(2 * len(G)), (np.r_[G[:, 0], G[:, 1]], np.r_[G[:, 1], G[:, 2]])), (N, N)), directed=False); lab = lab[one]
    toes = np.zeros(len(V), bool)
    for c in np.unique(lab[mine & (V[:, 1] < .06)]):
        m = lab == c
        if V[m][:, 1].max() < .16: toes |= m
    P[toes] = (A1 + V - A0)[toes] + np.array(k['toes']); S[toes] = (0, 0, 1); o[toes] = 0
    for c in ('NORMAL', 'TANGENT'):
        if c in at: x = at[c]; e = x[:, :3].astype(float); y = e * o[:, None] + e @ R1.T * S[:, [0]] + e @ R2.T * S[:, [1]] + e * S[:, [2]]; y *= (np.linalg.norm(e, axis=1) / np.maximum(np.linalg.norm(y, axis=1), 1e-9))[:, None]; x[:, :3] = np.round(y) if x.dtype.kind in 'iu' else y
    X = W * o[:, None]
    for i, c in enumerate(ix): X[:, c] += S[:, i]
    m = S.sum(1) > 0; hang = [i for i, c in enumerate(bn) if c.startswith('sk')]; rest = X[:, hang].sum(1) * m; X[np.ix_(m, hang)] = 0; X[:, bn.index('hips')] += rest; top = np.argsort(-X, 1)[:, :4]; tw = np.take_along_axis(X, top, 1); tw /= np.maximum(tw.sum(1, keepdims=True), 1e-9); J_, W_ = at['JOINTS_0'], at['WEIGHTS_0']; full = np.iinfo(W_.dtype).max if W_.dtype.kind in 'iu' else 1; r = tw[m] * full
    if full > 1: r = np.floor(r); r[:, 0] += full - r.sum(1)
    J_[m] = 0; W_[m] = 0; J_[np.ix_(m, range(4))] = top[m]; W_[np.ix_(m, range(4))] = r; at['POSITION'] = P.astype(at['POSITION'].dtype)
    R = ex['lods']; I = I.reshape(-1); st = {}; levels = []
    for r in R:
        if tuple(r) not in st: st[tuple(r)] = sum(map(len, levels)); levels.append(I[r[0]:r[0] + r[1]])
    write(path, j, b, at, levels, dict(lods=[[st[tuple(r)], r[1]] for r in R], legs=1)); return f'{n}: {int(m.sum())} points of the leg set on its bones, {int(toes.sum())} of them loose toes, at most {np.linalg.norm(P - V, axis=1).max():.2f} m'


if __name__ == '__main__':
    for n in sys.argv[1:]: print(load(n) if n in LOADS else leg(n) if n in LEGS else limb(n))
