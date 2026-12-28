"""Two bodies of the last battle, put together out of what we already have: the man who is left over (the Lord's own face on somebody's shirt sleeves), and the Alpha Being (a hound of the marches grown into a horror, with the Demon Lord's wings on its back).

    PY tools/borrow/throne_bodies.py <folder with human.glb and demon.glb> man|alpha ... [--out DIR]        then relief.py --add, pack.py

Every piece keeps its shape and its own picture; all pictures are laid on one new sheet (velscour.py, `relaid`), dyed by region and written with one skeleton. Of our own models the nearest level is taken as it stands in assets/models. The folder is only read."""
import math, os, sys
import numpy as np
import velscour as Q
from velscour import I, FG, M, ROOT, step, LUM, relaid, raster, sheets_of
from tools.forge import glb as G9
TAU = 2 * math.pi; unit = lambda v: np.asarray(v, float) / (np.linalg.norm(v) + 1e-12); MODELS = os.path.join(ROOT, 'assets', 'models'); V3 = lambda *p: np.array(p, float)


def pictured(G, i, S=1024):
    import io
    from PIL import Image
    v = G.g['bufferViews'][G.g['images'][i]['bufferView']]; o = v.get('byteOffset', 0); return np.asarray(Image.open(io.BytesIO(bytes(G.bin[o:o + v['byteLength']]))).convert('RGB').resize((S, S))).astype(np.float32) / 255


def ours(name):
    """A model of the game as it lies: its nearest level, its weights by name, its three pictures."""
    import tempfile, subprocess
    f = os.path.join(tempfile.gettempdir(), f'plain_{os.getpid()}_{name}.glb'); subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'forge', 'pack.py'), '--plain', name, f], check=True, stdout=subprocess.DEVNULL); m = I.load(f); os.remove(f); ex = next(e for e in (x.get('extras') for x in m['G'].g['scenes'] + m['G'].g['nodes'] + m['G'].g['meshes'] + [m['G'].g['asset']]) if e and 'lods' in e)
    V, N, UV, F = m['V'], m['N'], m['UV'], m['F'][:ex['lods'][0][1] // 3]; W = np.zeros((len(V), len(m['names']))); [np.add.at(W, (np.arange(len(V)), m['J'][:, c]), m['W'][:, c]) for c in range(4)]; g = m['G'].g; from_ = lambda k: (lambda t: pictured(m['G'], t.get('extensions', {}).get('EXT_texture_webp', t).get('source', 0)))(g['textures'][k['index']]); mt = g['materials'][0]; pbr = mt['pbrMetallicRoughness']; pic = tuple(from_(k) for k in (pbr['baseColorTexture'], pbr['metallicRoughnessTexture'], mt['normalTexture']))
    return dict(V=V, N=N, UV=UV, F=F, W=W, bn=list(m['names']), at={b: p.copy() for b, p in zip(m['names'], m['jp'])}, pic=(*pic, (1, 1, 1)), ex=ex)


def only(p, keep):
    """Of a piece only these triangles, and no points nobody needs."""
    F = p['F'][keep]; u, i = np.unique(F, return_inverse=True); q = {**p, 'F': i.reshape(-1, 3)}; [q.__setitem__(k, p[k][u]) for k in ('V', 'N', 'UV', 'W') if p.get(k) is not None]; return q


def norms(V, F):
    _, w = np.unique(np.round(V * 2e4).astype(int), axis=0, return_inverse=True); w = w.ravel(); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); A = np.zeros((w.max() + 1, 3)); [np.add.at(A, w[F[:, k]], n) for k in range(3)]; A /= np.linalg.norm(A, axis=1, keepdims=True) + 1e-12; return A[w]


def pipe(P, R, n=6, flat=None, cap=True, shut=False, up=None):
    """A pipe along points; flat: how thick across (a strand of hair, a rib). Its picture runs once round it and along it by the metre."""
    P = np.array(P, float); m = len(P); R = np.broadcast_to(np.asarray(R, float), (m,)); T = np.gradient(P, axis=0) if not shut else np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; u = unit(np.cross(T[0], up if up is not None else [.13, .21, 1.])); a = np.linspace(0, TAU, n + 1); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; V, U = [], []
    for i in range(m): u = unit(u - T[i] * (u @ T[i])); v = np.cross(T[i], u); V.append(P[i] + R[i] * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * v * (flat or 1.))); U.append(np.column_stack([a / TAU, np.full(n + 1, l[i] * 2.)]))
    F = [f for i in range(m - 1 + shut) for k in range(n) for p, q in [((i * (n + 1) + k), ((i + 1) % m) * (n + 1) + k)] for f in ((p, p + 1, q), (p + 1, q + 1, q))]; V = np.concatenate(V); U = np.concatenate(U)
    if cap and not shut:
        for i, s in ((0, 1), (m - 1, -1)): c = len(V); V = np.vstack([V, P[i]]); U = np.vstack([U, [.5, l[i] * 2.]]); F += [(c, i * (n + 1) + k + (s > 0), i * (n + 1) + k + (s < 0)) for k in range(n)]
    F = np.array(F); vol = (V[F[:, 0]] * np.cross(V[F[:, 1]], V[F[:, 2]])).sum(); F = F if vol > 0 else F[:, ::-1]; U = np.column_stack([U[:, 0], U[:, 1] % 1.0]) if U[:, 1].max() <= 1 else np.column_stack([U[:, 0], U[:, 1] / max(1., U[:, 1].max())]); return V, F, U


def stuff(kind, c, rough, metal=0., seed=1, S=256):
    """A picture of our own for what is made here: hair (streaks), iron (rust in blotches), horn (rings along it), skin."""
    from scipy import ndimage as nd
    r = np.random.default_rng(seed); f = lambda a, b: (lambda g: (g - g.min()) / (np.ptp(g) + 1e-9))(nd.gaussian_filter(r.random((S, S)), (a, b), mode='wrap'))
    g = {'hair': lambda: .55 * f(40, .8) + .45 * f(18, 2), 'iron': lambda: .6 * f(6, 6) + .4 * f(1.2, 1.2), 'horn': lambda: .5 * f(1.5, 24) + .5 * f(20, 2), 'skin': lambda: .7 * f(9, 9) + .3 * f(1, 1)}[kind](); g = (g - g.mean()) / (g.std() + 1e-9)
    B = np.array(c)[None, None] * np.clip(1 + g[..., None] * dict(hair=.16, iron=.30, horn=.26, skin=.12)[kind], .25, 1.9)
    if kind == 'iron': k = np.clip(f(4, 4) * 3 - 1.6, 0, 1)[..., None]; B = B * (1 - k) + np.array([.17, .075, .035]) * k
    if kind == 'horn': v = np.linspace(0, 1, S)[:, None, None]; B = B * (.42 + .75 * v) + np.array([.10, .012, .010]) * np.clip(1 - v * 3.4, 0, 1)          # dark and bloody where it grows, pale at the point
    gy, gx = np.gradient(g); q = 0. if kind == 'hair' else .10; H = np.dstack([.5 - gx * q, .5 - gy * q, np.full((S, S), .95)]); O = np.dstack([np.ones((S, S)), np.clip(rough - g * .05, .1, 1), np.full((S, S), metal)]); return tuple(a.astype(np.float32) for a in (B.clip(0, 1), O, H)) + ((1, 1, 1),)


class Body:
    """All pieces of one body, and the skeleton they share."""
    def __init__(s, bn, at, kin): s.bn, s.at, s.kin, s.P = list(bn), dict(at), dict(kin), []
    def bone(s, b, p, of): s.bn.append(b); s.at[b] = V3(*p); s.kin[b] = of
    def add(s, p, big=1., tag=0, W=None, bone=None, turn=False):
        """p: a piece (dict), or (points, triangles, uv, picture). bone: hangs on this one alone. tag: a number the painting knows it by."""
        if not isinstance(p, dict): V, F, U, pic = p; p = dict(V=V, F=F, UV=U, N=norms(V, F), pic=pic)
        n = len(p['V']); X = np.zeros((n, len(s.bn)))
        if bone: X[:, s.bn.index(bone)] = 1
        elif W is not None: [X.__setitem__((slice(None), s.bn.index(b)), v) for b, v in W.items()]
        else: [X.__setitem__((slice(None), s.bn.index(b)), X[:, s.bn.index(b)] + p['W'][:, i]) for i, b in enumerate(p['bn'])]
        s.P.append((p, X, float(big), tag)); return p
    def lay(s, S=1024):
        n = 0; V, N, U, F, W, T, B, mat, pics = [], [], [], [], [], [], [], [], []
        for i, (p, X, big, tag) in enumerate(s.P): X = np.hstack([X, np.zeros((len(X), len(s.bn) - X.shape[1]))]); V.append(p['V']); N.append(p['N']); U.append(p['UV']); F.append(p['F'] + n); W.append(X); T.append(np.full(len(X), tag)); B.append(np.full(len(X), big)); k = next((j for j, q in enumerate(pics) if q is p['pic']), None); k = len(pics) if k is None else k; pics += [p['pic']] if k == len(pics) else []; mat.append(np.full(len(p['F']), k)); n += len(X)
        V, N, U, F, W, T, B, mat = map(np.concatenate, (V, N, U, F, W, T, B, mat)); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); mp, UV, F, sheets, mask = relaid(V, N, U, F, mat, pics, S, B); s.V, s.N, s.UV, s.F, s.W, s.T = V[mp], N[mp], UV, F, W[mp] / W[mp].sum(1, keepdims=True), T[mp]; s.S, s.sheets, s.mask = S, [a.astype(np.float32) for a in sheets], mask; return s
    def look(s, *A): return raster(s.UV, s.F, np.column_stack(A).astype(float), s.S)[0]
    def write(s, name, height, points, k=1., glow=None, **ex):
        from PIL import Image
        B, O, H = s.sheets; f = lambda a, S: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).resize((S, S), Image.LANCZOS); ao = I.ambient(s.V, s.N, s.F, k); F, L = I.lods(s.V, s.F, (.42, .16)); T = {'base': (f(B, s.S), 84), 'orm': (f(O, s.S // 2), 80), 'normal': (f(H, s.S), 86)}
        if glow is not None: T['emissive'] = (f(glow, s.S // 2), 86)
        I.write(name, s.V, s.N, s.UV, F, s.W, s.bn, s.at, T, points=points, height=round(float(height), 3), parents=s.kin, ao=ao, lods=L, two=1, **ex); f = os.path.join(FG.OUT, name + '.glb'); print(name, L[0][1] // 3, 'triangles', os.path.getsize(f) // 1024, 'KB,', len(s.bn), 'bones', flush=True)


def lord_parts(src):
    """What of the Lord is his own: the face with the neck (8), the hair (10), the beard (33). A metre tall, looking at us."""
    m, mat, P = sheets_of(os.path.join(src, 'human.glb')); names = [n['name'] for n in m['G'].g['nodes'] if 'mesh' in n]; F, out, o = m['F'], {}, 0; count = []
    for n in m['G'].g['nodes']:
        if 'mesh' in n: count.append((n['name'], sum((m['G'].acc(p['indices']).size if 'indices' in p else m['G'].g['accessors'][p['attributes']['POSITION']]['count']) // 3 for p in m['G'].g['meshes'][n['mesh']]['primitives'])))
    for n, c in count: out[n] = np.arange(o, o + c); o += c
    del names; return {k: only(dict(V=m['V'], N=m['N'], UV=m['UV'], F=F, W=None, pic=P[mat[out[f'tripo_part_{i}'][0]]]), out[f'tripo_part_{i}']) for k, i in (('face', 8), ('hair', 10), ('beard', 33))}


def man(src):
    """A clerk in a waistcoat with his sleeves turned up, thin; and over the collar the face everybody knows, without the crown. The hair is grey and hangs in strands."""
    p = ours('folk_finn'); k = 1.09; V, W, bn, at = p['V'] * k, p['W'], p['bn'], {b: q * k for b, q in p['at'].items()}; w = lambda *L: W[:, [bn.index(b) for b in L]].sum(1); arm = {q: w(*[b + q for b in ('arm', 'fore', 'hand', 'fing', 'tip')]) for q in 'LR'}; cl = {q: w('clav' + q) for q in 'LR'}; legs = w('thighL', 'thighR', 'shinL', 'shinR', 'footL', 'footR')
    # ---- narrower and thinner: the shoulders come in and down, the waist goes in, the forearms are sticks
    trunk = np.clip(1 - arm['L'] - arm['R'] - legs, 0, 1); nar = np.interp(V[:, 1], [.95, 1.12, 1.25, 1.45, 1.6], [.95, .84, .86, .88, .90]); X = V.copy(); X[:, 0] *= 1 + (nar - 1) * trunk; X[:, 2] *= 1 + (np.interp(V[:, 1], [.95, 1.12, 1.45], [.96, .86, .90]) - 1) * trunk
    for q, s in (('L', 1), ('R', -1)): d = V3(-s * .034, -.030, 0); X += d * (arm[q] + cl[q] * .55)[:, None]; [at.__setitem__(b + q, at[b + q] + d * (1 if b != 'clav' else .5)) for b in ('clav', 'arm', 'fore', 'hand', 'fing', 'tip')]
    for q in 'LR':
        a, b = at['fore' + q], at['hand' + q]; d = b - a; t = np.clip(((X - a) @ d) / (d @ d), 0, 1); c = a + t[:, None] * d; f = 1 - .20 * w('fore' + q) * step(t, .22, .42) - .08 * w('hand' + q, 'fing' + q, 'tip' + q); X = c + (X - c) * f[:, None]
        a, b = at['thigh' + q], at['shin' + q]; d = b - a; t = np.clip(((X - a) @ d) / (d @ d), 0, 1); c = a + t[:, None] * d; X = c + (X - c) * (1 - .10 * w('thigh' + q))[:, None]
    p.update(V=X); keep = ~((w('head', 'neck')[p['F']] > .5).all(1) & (X[p['F']][:, :, 1].min(1) > at['neck'][1] - .005)); B = Body([b for b in bn if not b.startswith('sk')], at, {b: I.PLANTREE.get(b) for b in bn}); sk = [i for i, b in enumerate(bn) if b.startswith('sk')]; W[:, bn.index('hips')] += W[:, sk].sum(1); p['W'] = np.delete(W, sk, 1); p['bn'] = B.bn; B.add(only(p, keep), 1.05, 1)
    # ---- his own head: as large as on the Lord, a little forward, tired
    L = lord_parts(src); kh = 1.98; top = 1.835; put = lambda v: (v - V3(0, .98, 0)) * kh + V3(0, top, at['neck'][2] + .012); hd, nk = put(V3(0, .885, .0)), at['neck']; B.at['head'] = hd; headW = lambda v: (lambda y: {'head': step(y, nk[1] + .035, hd[1] + .02), 'neck': 1 - step(y, nk[1] + .035, hd[1] + .02)})(v[:, 1])
    if 'dump' in os.environ: print({n: (q['V'].min(0).round(3).tolist(), q['V'].max(0).round(3).tolist()) for n, q in L.items()}, nk, hd)
    for n in ('face', 'beard'): v = put(L[n]['V']); B.add({**L[n], 'V': v}, 2.5 if n == 'face' else 2.0, 2 if n == 'face' else 3, W=headW(v))
    h = L['hair']; y = h['V'][h['F']][:, :, 1]; h = only(h, y.mean(1) > .842); v = put(h['V']); B.add({**h, 'V': v}, 1.3, 4, W={'head': np.ones(len(v))})
    # ---- strands: out of the crown, over temple and neck, down on collar and shoulders. The lowest third of each hangs on a bone of its own
    r = np.random.default_rng(7); pic = stuff('hair', (.34, .33, .33), .62, seed=4)
    for n, s in (('L', 1), ('R', -1), ('B', 0)): B.bone(f'hair{n}1', put(V3(s * .046, .875, -.03 if s else -.055)), 'head'); B.bone(f'hair{n}2', put(V3(s * .058, .820, -.03 if s else -.060)), f'hair{n}1')
    c0 = h['V'][:, [0, 2]].mean(0); lo, hi = h['V'][:, 0].min(), h['V'][:, 0].max(); z0, z1 = h['V'][:, 2].min(), h['V'][:, 2].max(); cx, cz, rx, rz = (lo + hi) / 2, (z0 + z1) / 2, (hi - lo) / 2, (z1 - z0) / 2; del c0
    for i in range(26):
        a = math.radians(62 + (i + .5) / 26 * 236 + r.uniform(-3, 3)); s, c = math.sin(a), math.cos(a); ln = r.uniform(.125, .175) * (1 if abs(s) < .8 else .88); y0 = .945 + r.uniform(-.012, .012); q = lambda t, R: V3(cx + s * rx * R, y0 - ln * t, cz + c * rz * R - .006 * t); P = [q(t, R) for t, R in ((0, .66), (.16, .84), (.36, .93 + r.uniform(0, .04)), (.56, .95 + r.uniform(-.03, .05)), (.78, .98 + r.uniform(-.06, .08)), (1., 1.02 + r.uniform(-.08, .12)))]; P = np.array([np.array([np.interp(x, np.linspace(0, 1, 6), np.array(P)[:, j]) for j in range(3)]) for x in np.linspace(0, 1, 9)]); P[:, 0] += .0025 * np.sin(np.linspace(0, 5, 9) + i); P = put(P)
        v, f, u = pipe(P, np.array([.006, .012, .0135, .0135, .012, .011, .0095, .006, .0012]) * r.uniform(.75, 1.25), 6, .26, up=np.array([c, 0, -s])); g = 'B' if abs(s) < .55 else 'L' if s > 0 else 'R'; y = (v[:, 1] - P[-1, 1]) / (P[0, 1] - P[-1, 1]); h1 = step(y, .62, .42); h2 = step(y, .34, .14); B.add((v, f, u, pic), .85, 5, W={'head': 1 - h1, f'hair{g}1': h1 * (1 - h2), f'hair{g}2': h2})
    # ---- the iron he has worn: a ring on each wrist, and the skin under it
    iron = stuff('iron', (.10, .095, .095), .5, .75, 3); rings = {}
    for q in 'LR': a, b = at['hand' + q], at['fore' + q]; d = unit(b - a); c = a + (b - a) * .17; u = unit(np.cross(d, (0, 0, 1))); w9 = np.cross(d, u); rings[q] = c; P = [c + (u * math.cos(t) * 1.0 + w9 * math.sin(t) * .86) * .036 + d * .004 * math.sin(t * 2) for t in np.linspace(0, TAU, 19)[:-1]]; v, f, uv = pipe(P, .0068, 6, shut=True); B.add((v, f, uv, iron), 1.2, 6, bone='fore' + q); [B.add((*pipe([P[j] + d * .012, P[j] - d * .012], .0075, 6), iron), 1.2, 6, bone='fore' + q) for j in (4, 13)]
    B.lay(1024); C, O, H = B.sheets; A = B.look(B.V, B.N, B.T, B.W[:, [B.bn.index(b + q) for b in ('hand', 'fing', 'tip', 'fore') for q in 'LR']].sum(1), B.W[:, [B.bn.index(b + q) for b in ('shin', 'foot', 'thigh') for q in 'LR']].sum(1)); x, y, z, T = A[..., 0], A[..., 1], A[..., 2], A[..., 6]; body, face, beard, hair = (np.abs(T - n) < .5 for n in (1, 2, 3, 4)); leg = A[..., 8]; l = C @ LUM; sat = (C.max(-1) - C.min(-1)) / (C.max(-1) + 1e-3)
    from scipy import ndimage as nd
    dye = lambda m, c, g=1.: C.__setitem__(slice(None), C * (1 - m[..., None]) + np.clip(np.array(c) * ((l / max(1e-3, np.median(l[m > .5])) if (m > .5).any() else l) ** g)[..., None], 0, 1) * m[..., None]); sm = lambda m: nd.gaussian_filter(m.astype(np.float32), 1.2)
    skin = body & (C[..., 0] > C[..., 2] * 1.28) & (l > .30) & (A[..., 7] > .35); up = body & (y > 1.0) & ~skin; shirt = up & ((C[..., 1] > C[..., 0] * .985) | (A[..., 7] > .3)); vest = up & ~shirt & (l < .42); cord = up & ~shirt & ~vest; trous = body & (y > .36) & (y <= 1.03) & (leg > .5)
    if 'dump' in os.environ: print('median light', [round(float(np.median(l[m])), 3) if m.any() else None for m in (skin, shirt, vest, cord, trous, face, hair, beard)], [int(m.sum()) for m in (skin, shirt, vest, cord, trous)])
    dye(sm(shirt), (.47, .435, .37), .62); dye(sm(vest), (.085, .070, .072), .8); dye(sm(trous), (.105, .098, .098), .8); knee = sm(trous) * np.exp(-((y - at['shinL'][1] - .01) / .07) ** 2) * step(A[..., 5], .1, .6); C += knee[..., None] * np.array([.11, .105, .10]); dye(sm(cord), (.20, .165, .12), .8)
    dye(sm(skin), (.46, .335, .27), .9); f = sm(face); g = C @ LUM; C[:] = C * (1 - f[..., None]) + f[..., None] * np.clip((C * .50 + g[..., None] * np.array([1.0, .90, .84]) * .50) * 1.42 + .02, 0, 1); hm = sm(hair | beard); g = np.clip(.10 + (C @ LUM) * 1.9, 0, .62); C[:] = C * (1 - hm[..., None] * .92) + g[..., None] * np.array([1., .985, .97]) * hm[..., None] * .92; O[..., 1] = np.where(hair | beard, .66, O[..., 1]); O[..., 1] = np.where(face, .62, O[..., 1]); O[..., 2] = np.where(np.abs(T - 6) < .5, O[..., 2], 0)
    for q in 'LR': d = np.linalg.norm(A[..., :3] - rings[q], axis=-1); m = np.clip(1 - d / .062, 0, 1)[..., None] * (np.abs(T - 1) < .5)[..., None]; C[:] = C * (1 - m * .75) + np.array([.30, .055, .040]) * m * .75; O[..., 1] = O[..., 1] * (1 - m[..., 0] * .5) + .2 * m[..., 0]
    B.write('velscour_man', 1.84, {'head': ('head', B.at['head'] + (0, .10, 0)), 'chest': ('chest', at['chest'] + (0, .0, .12)), 'back': ('chest', at['chest'] + (0, .0, -.13)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}, cloth=.05, neck=round(float(at['neck'][1]), 3))


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    for n in a[1:]: globals()[n](a[0])
