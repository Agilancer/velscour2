"""Three bodies of the last battle, put together out of what we already have: the man who is left over (the Lord's own face on somebody's shirt sleeves), the Omega (four arms at a door, and the same face, split), and the Alpha Being (a hound of the marches grown into a horror, with the Demon Lord's wings on its back).

    PY tools/borrow/throne_bodies.py <folder with human.glb and demon.glb> man|alpha|omega ... [--out DIR]        then relief.py --add, pack.py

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
    v = G.g['bufferViews'][G.g['images'][i]['bufferView']]; o = v.get('byteOffset', 0); return np.asarray(Image.open(io.BytesIO(bytes(G.b[o:o + v['byteLength']]))).convert('RGB').resize((S, S))).astype(np.float32) / 255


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
    h = L['hair']; c = h['V'][h['F']].mean(1); an = np.arctan2(c[:, 0], c[:, 2]); h = only(h, c[:, 1] > .792 + .016 * np.sin(an * 9) + .010 * np.sin(an * 23 + 1));
    # ---- the Lord's own hair, cut off ragged at the collar; its lower half hangs on bones of its own
    for n, s in (('L', 1), ('R', -1), ('B', 0)): B.bone(f'hair{n}1', put(V3(s * .046, .875, -.03 if s else -.055)), 'head'); B.bone(f'hair{n}2', put(V3(s * .058, .820, -.03 if s else -.060)), f'hair{n}1')
    side = lambda x: 'B' if abs(x) < .030 else 'L' if x > 0 else 'R'; g = np.array([side(x) for x in h['V'][:, 0]]); y = h['V'][:, 1]; h1, h2 = step(y, .875, .835), step(y, .825, .795); v = put(h['V']); B.add({**h, 'V': v}, 1.3, 4, W={'head': 1 - h1, **{f'hair{q}1': h1 * (1 - h2) * (g == q) for q in 'LRB'}, **{f'hair{q}2': h1 * h2 * (g == q) for q in 'LRB'}})
    # ---- the iron he has worn: a ring on each wrist, and the skin under it
    iron = stuff('iron', (.10, .095, .095), .5, .75, 3); rings = {}
    for q in 'LR': a, b = at['hand' + q], at['fore' + q]; d = unit(b - a); c = a + (b - a) * .17; u = unit(np.cross(d, (0, 0, 1))); w9 = np.cross(d, u); rings[q] = c; P = [c + (u * math.cos(t) * 1.0 + w9 * math.sin(t) * .86) * .036 + d * .004 * math.sin(t * 2) for t in np.linspace(0, TAU, 19)[:-1]]; v, f, uv = pipe(P, .0068, 6, shut=True); B.add((v, f, uv, iron), 1.2, 6, bone='fore' + q); [B.add((*pipe([P[j] + d * .012, P[j] - d * .012], .0075, 6), iron), 1.2, 6, bone='fore' + q) for j in (4, 13)]
    B.lay(1024); C, O, H = B.sheets; A = B.look(B.V, B.N, B.T, B.W[:, [B.bn.index(b + q) for b in ('hand', 'fing', 'tip', 'fore') for q in 'LR']].sum(1), B.W[:, [B.bn.index(b + q) for b in ('shin', 'foot', 'thigh') for q in 'LR']].sum(1)); x, y, z, T = A[..., 0], A[..., 1], A[..., 2], A[..., 6]; body, face, beard, hair = (np.abs(T - n) < .5 for n in (1, 2, 3, 4)); leg = A[..., 8]; l = C @ LUM; sat = (C.max(-1) - C.min(-1)) / (C.max(-1) + 1e-3)
    from scipy import ndimage as nd
    dye = lambda m, c, g=1.: C.__setitem__(slice(None), C * (1 - m[..., None]) + np.clip(np.array(c) * ((l / max(1e-3, np.median(l[m > .5])) if (m > .5).any() else l) ** g)[..., None], 0, 1) * m[..., None]); sm = lambda m: nd.gaussian_filter(m.astype(np.float32), 1.2)
    skin = body & (C[..., 0] > C[..., 2] * 1.28) & (l > .30) & (A[..., 7] > .35); up = body & (y > 1.0) & ~skin; green = nd.gaussian_filter(C[..., 1] / (C[..., 0] + .01) * B.mask, 5) / (nd.gaussian_filter(B.mask.astype(np.float32), 5) + 1e-3); arms_ = B.look(B.W[:, [B.bn.index(b + q) for b in ('arm', 'fore') for q in 'LR']].sum(1))[..., 0]; shirt = up & ((green > .757) | ((arms_ > .72) & (green > .70)) | ((A[..., 7] > .3) & (l > .3)) | ((np.abs(x) < .045) & (y > 1.15) & (z > .05))); vest = up & ~shirt & (l < .42); cord = up & ~shirt & ~vest; trous = body & (y > .36) & (y <= 1.03) & (leg > .5)
    if 'dump' in os.environ: print('green', np.quantile(green[up], (.05, .2, .35, .5, .65, .8, .95)).round(3)); print('median light', [round(float(np.median(l[m])), 3) if m.any() else None for m in (skin, shirt, vest, cord, trous, face, hair, beard)], [int(m.sum()) for m in (skin, shirt, vest, cord, trous)])
    dye(sm(shirt), (.47, .435, .37), .62); dye(sm(vest), (.085, .070, .072), .8); dye(sm(trous), (.105, .098, .098), .8); knee = sm(trous) * np.exp(-((y - at['shinL'][1] - .01) / .07) ** 2) * step(A[..., 5], .1, .6); C += knee[..., None] * np.array([.11, .105, .10]); dye(sm(cord), (.20, .165, .12), .8)
    dye(sm(skin), (.46, .335, .27), .9); f = sm(face); g = C @ LUM; C[:] = C * (1 - f[..., None]) + f[..., None] * np.clip((C * .50 + g[..., None] * np.array([1.0, .90, .84]) * .50) * 1.42 + .02, 0, 1); hm = sm(hair | beard); g = np.clip(.10 + (C @ LUM) * 1.9, 0, .62); C[:] = C * (1 - hm[..., None] * .92) + g[..., None] * np.array([1., .985, .97]) * hm[..., None] * .92; O[..., 1] = np.where(hair | beard, .66, O[..., 1]); O[..., 1] = np.where(face, .62, O[..., 1]); O[..., 2] = np.where(np.abs(T - 6) < .5, O[..., 2], 0)
    for q in 'LR': d = np.linalg.norm(A[..., :3] - rings[q], axis=-1); m = np.clip(1 - d / .062, 0, 1)[..., None] * (np.abs(T - 1) < .5)[..., None]; C[:] = C * (1 - m * .75) + np.array([.30, .055, .040]) * m * .75; O[..., 1] = O[..., 1] * (1 - m[..., 0] * .5) + .2 * m[..., 0]
    B.write('velscour_man', 1.84, {'head': ('head', B.at['head'] + (0, .10, 0)), 'chest': ('chest', at['chest'] + (0, .0, .12)), 'back': ('chest', at['chest'] + (0, .0, -.13)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}, cloth=.05, neck=round(float(at['neck'][1]), 3))


QUADTREE = {'hips': None, 'spine': 'hips', 'spine2': 'spine', 'chest': 'spine2', 'neck': 'chest', 'neck2': 'neck', 'head': 'neck2', 'jaw': 'head', **{a + q: b if b in ('chest', 'hips') else b + q for q in 'LR' for a, b in (('clav', 'chest'), ('arm', 'clav'), ('fore', 'arm'), ('hand', 'fore'), ('paw', 'hand'), ('thigh', 'hips'), ('shin', 'thigh'), ('hock', 'shin'), ('foot', 'hock'))}, 'tail1': 'hips', **{f'tail{i}': f'tail{i - 1}' for i in range(2, 6)}}


def wings_of(src, tris=5200):
    """The Demon Lord's wings, cut off him: a piece with the shares of its sixteen bones, and where these sit. He is a metre tall and looks at us (velscour.py, `make`)."""
    m, mat, P = sheets_of(os.path.join(src, 'demon.glb')); _, at, _ = I.skeleton(m); V, N, F = m['V'], m['N'], m['F']; l = sum(at[b + 'L'] - at[b + 'R'] for b in ('arm', 'thigh', 'clav')); l = l * [1, 0, 1] / np.linalg.norm(l * [1, 0, 1]); T = np.array([l, [0, 1, 0], np.cross(l, [0, 1, 0])]); V, N = V @ T.T, N @ T.T; hx = (T @ at['hips'])[0]
    lo, hi = V[:, 1].min(), V[:, 1].max(); V = (V - [hx, lo, 0]) / (hi - lo); V[:, 2] -= (V[:, 2].min() + V[:, 2].max()) / 2; w, K = Q.winged(V); F = F[(w[F] > .75).all(1)]; F = Q.fewer(V, F, tris, .02) if len(F) > tris else F; u, i = np.unique(F, return_inverse=True); W = np.zeros((len(u), 16)); L = V[u][:, 0] > 0; W[L, :8] = K[u][L]; W[~L, 8:] = K[u][~L]; W /= W.sum(1, keepdims=True) + 1e-9
    return dict(V=V[u], N=N[u], UV=m['UV'][u], F=i.reshape(-1, 3), W=W, bn=Q.WINGS, pic=P[0]), Q.wing_joints(lambda p: p)


def alpha(src):
    """A hound of the marches, grown: chest and neck twice what a hound has, a skull that has split from the brow to the teeth and shines in the crack, round ridged horns, a collar with what is left of a chain, and two wings that were never meant for four legs."""
    p = ours('moor_wolf'); V, W, bn, at = p['V'], p['W'], p['bn'], dict(p['at']); w = lambda *L: W[:, [bn.index(b) for b in L]].sum(1); X = V.copy()
    for q in 'LR':
        for a, b, f in (('arm', 'fore', 1.42), ('fore', 'hand', 1.30), ('hand', 'paw', 1.34), ('thigh', 'shin', 1.30), ('shin', 'hock', 1.28), ('hock', 'foot', 1.36)): o, e = at[a + q], at[b + q]; d = e - o; t = np.clip(((V - o) @ d) / (d @ d), 0, 1); c = o + t[:, None] * d; X += (V - c) * (f - 1) * w(a + q)[:, None]
        for b in ('paw', 'foot'): X += (V - at[b + q] * [1, 0, 1]) * (np.array([1.42, 1.25, 1.36]) - 1) * w(b + q)[:, None]
    ch, ne, lo = w('chest', 'clavL', 'clavR', 'spine2'), w('neck', 'neck2'), w('spine', 'hips'); X += (V - [0, .86, .36]) * (np.array([1.42, 1.36, 1.10]) - 1) * ch[:, None] + (V - [0, .90, .64]) * (np.array([1.40, 1.34, 1.]) - 1) * ne[:, None] + (V - [0, .82, -.12]) * (np.array([1.06, .98, 1.]) - 1) * lo[:, None]; X += (V - at['head']) * .26 * w('head', 'jaw')[:, None]; at['jaw'] = at['head'] + (at['jaw'] - at['head']) * 1.26
    for q, s in (('L', 1), ('R', -1)):          # and it stands wider in front
        d = V3(s * .045, 0, 0); X += d * w(*[b + q for b in ('arm', 'fore', 'hand', 'paw')])[:, None]; [at.__setitem__(b + q, at[b + q] + d) for b in ('arm', 'fore', 'hand', 'paw')]
    k = 1.70; X[:, 1] -= X[:, 1].min(); X = X * k; at = {b: v * k for b, v in at.items()}; p['V'] = X; p['N'] = norms(X, p['F']); B = Body(bn, at, QUADTREE); B.add(p, 1., 1); hp = lambda *v: (V3(*v) - p['at']['head']) * 1.26 * k + at['head']
    # ---- his wings. On him they hung down his back; here they lie back along the flanks, the wrists above the withers
    wg, j = wings_of(src); a = math.radians(58); R = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]]); root = V3(.045, .775, -.02); kw = 2.75; to = V3(.10, 1.05 * k, .33 * k)
    def put(v): v = np.atleast_2d(v); s = np.sign(v[:, :1]); q = (v * [1, 1, 1] - np.hstack([s * root[0], np.full((len(v), 1), root[1]), np.full((len(v), 1), root[2])])) * kw; return q @ R.T + np.hstack([s * to[0], np.full((len(v), 1), to[1]), np.full((len(v), 1), to[2])])
    for b in Q.WINGS: B.bone(b, put(j[b])[0], Q.WINGTREE[b])
    B.add({**wg, 'V': put(wg['V']), 'N': wg['N'] @ R.T}, .62, 2)
    # ---- horns: two great round ones that wind back and out, two short ones under them; a collar of iron and links
    horn = stuff('horn', (.33, .27, .20), .5, seed=5); iron = stuff('iron', (.10, .095, .10), .46, .8, 8)
    for s in (1, -1):
        for P, r0, n in (([(.050, .985, .885), (.105, 1.060, .840), (.190, 1.085, .775), (.262, 1.030, .735), (.285, .935, .760), (.262, .862, .830), (.236, .850, .905)], .050, 26), ([(.078, .935, .895), (.140, .950, .880), (.196, .925, .900), (.232, .900, .950)], .026, 12)):
            P = np.array(P); t = np.linspace(0, len(P) - 1, n); P = np.array([[np.interp(x, range(len(P)), P[:, c]) for c in range(3)] for x in t]); P = np.array([P[max(0, i - 1):i + 2].mean(0) for i in range(n)]); x = np.linspace(0, 1, n); rr = r0 * 1.26 * k * (1 - x) ** .75 * (1 + .10 * np.cos(np.arange(n) * math.pi)) + .003; B.add((*pipe([hp(q[0] * s, q[1], q[2]) for q in P], rr, 10), horn), .8, 3, bone='head')
    n0, n1 = at['neck'], at['neck2']; c = n0 * .35 + n1 * .65; d = unit(n1 - n0); ring = p['V'][(ne > .5)]; ring = ring[np.abs((ring - c) @ d) < .10]; u = V3(1, 0, 0); v9 = np.cross(d, u); ru, rv = (np.quantile(np.abs((ring - c) @ e), .80) for e in (u, v9)); P = [c + u * math.cos(t) * (ru + .02) + v9 * math.sin(t) * (rv + .02) for t in np.linspace(0, TAU, 25)[:-1]]
    for o in (-.045, .045): B.add((*pipe([q + d * o for q in P], .024, 6, shut=True), iron), .8, 4, bone='neck2')
    B.add((*pipe(P, .046, 6, flat=.35, shut=True, up=d), iron), .8, 4, bone='neck2')
    for i in range(0, 24, 3): o = unit(P[i] - c); B.add((*pipe([P[i], P[i] + o * .10, P[i] + o * .17], [.030, .020, .002], 6), iron), .8, 4, bone='neck2')
    q = c - v9 * (rv + .05) * np.sign(v9[1]); at_ = q
    for i in range(7):
        a1 = i % 2 * math.pi / 2; e = V3(math.cos(a1), 0, math.sin(a1)); L = TAU if i < 6 else TAU * .62; pts = [at_ + e * math.cos(t) * .042 + V3(0, 1, 0) * math.sin(t) * .062 for t in np.linspace(0, L, 13)[:-1 if i < 6 else None]]; B.add((*pipe(pts, .0135, 5, shut=i < 6), iron), .8, 4, bone='neck2'); at_ = at_ + V3(.006, -.088, .010)
    # ---- eyes: small and wet, where the eyes were
    S0 = p['V']; eyes = []
    for s in (1, -1):
        e = hp(s * .056, .897, .962); i = np.argmin(np.linalg.norm(S0 - e, axis=1)); e = S0[i] * .6 + e * .4 - V3(0, 0, .016); eyes.append(e); a_, b_ = np.meshgrid(np.linspace(0, math.pi, 6), np.linspace(0, TAU, 9)); g = np.column_stack([(np.sin(a_) * np.cos(b_)).ravel(), np.cos(a_).ravel(), (np.sin(a_) * np.sin(b_)).ravel()]); f = np.array([t for r_ in range(8) for c_ in range(5) for t in ((r_ * 6 + c_, r_ * 6 + c_ + 1, r_ * 6 + c_ + 6), (r_ * 6 + c_ + 1, r_ * 6 + c_ + 7, r_ * 6 + c_ + 6))]); vol = (g[f[:, 0]] * np.cross(g[f[:, 1]], g[f[:, 2]])).sum(); f = f if vol > 0 else f[:, ::-1]; B.add((e + g * .019, f, np.abs(g[:, :2]), stuff('skin', (.5, .03, .02), .12)), 1.2, 5, bone='head')
    B.lay(1024); C, O, H = B.sheets; A = B.look(B.V, B.N, B.T, B.W[:, [B.bn.index('head'), B.bn.index('jaw')]].sum(1)); T = A[..., 6]; hound, wing = np.abs(T - 1) < .5, np.abs(T - 2) < .5; head = A[..., 7] > .5; l = C @ LUM
    from scipy import ndimage as nd
    sm = lambda m, s=1.5: nd.gaussian_filter(m.astype(np.float32), s)[..., None]
    # the back as black as it was, the belly and the inside of the legs pale and raw; the skull is bone
    up = step(A[..., 4], -.55, .35)[..., None]; h = sm(hound); warm = np.clip(l[..., None] * 1.9, 0, 1) * np.array([.62, .44, .40]) + (C - l[..., None]) * .8; cold = l[..., None] * np.array([.50, .50, .56]) + (C - l[..., None]) * .75; C[:] = C * (1 - h) + np.clip(warm * (1 - up) + cold * up, 0, 1) * h
    face = sm(hound & head, 3) * step(((A[..., :3] - hp(0, .93, .86)) @ unit((0, -.35, 1))), .0, .10)[..., None]; bone = np.clip(l[..., None] * 2.1 + .03, 0, .75) * np.array([.88, .78, .64]); C[:] = C * (1 - face * .85) + bone * face * .85
    # the skin of the wings darker, with veins where it is thin
    r = np.random.default_rng(3); q = A[..., :3]; f = lambda z: np.sin(q[..., 0] * 9 * z + 2.1 * np.sin(q[..., 2] * 7 * z) + 1.3 * np.sin(q[..., 1] * 11 * z)) + .6 * np.sin(q[..., 2] * 17 * z - q[..., 1] * 13 * z + 2 * np.sin(q[..., 0] * 8 * z)); vein = np.exp(-(np.minimum(np.abs(f(1.)), np.abs(f(1.9))) / .10) ** 2); red = step((C[..., 0] - C[..., 1]) / (C[..., 0] + .02), .30, .55) * wing; g = l / (np.median(l[wing]) + 1e-6); skin = np.array([.36, .105, .090]) * np.clip(g, .35, 1.8)[..., None]; skin = skin * (1 - .62 * vein[..., None]); m = sm(red); bon = np.clip(l[..., None] * np.array([1., .86, .80]) * 1.25, 0, 1); C[:] = C * (1 - sm(wing)) + (skin * m + bon * (1 - m)) * sm(wing); O[..., 1] = np.where(wing, .55 - .12 * vein, O[..., 1]); O[..., 2] = np.where(hound | wing | (np.abs(T - 5) < .5), 0, O[..., 2])
    # the crack: from the brow down to the teeth
    y0, y1 = hp(0, .800, 0)[1], hp(0, 1.02, 0)[1]; t = np.clip((A[..., 1] - y0) / (y1 - y0), 0, 1); z = A[..., 2]; path = .016 * np.sin(z * 31) + .010 * np.sin(z * 67 + 1); wide = .002 + .011 * (.7 + .3 * np.sin(z * 120)) * np.sin(np.pi * np.clip(t, .04, .96)); d = np.abs(A[..., 0] - path) / wide; on = (hound & head & (A[..., 1] > y0) & (A[..., 1] < y1) & (z > hp(0, 0, .86)[2]) & (A[..., 4] + A[..., 5] > .2)); core = np.exp(-(d / .8) ** 2) * on; rim = np.exp(-(d / 2.6) ** 2) * on
    C[:] = C * (1 - .85 * rim[..., None]) + np.array([.05, .008, .006]) * .85 * rim[..., None]; E = np.zeros_like(C); E += core[..., None] * np.array([1., .30, .10]) * 1.0 + (rim * .22)[..., None] * np.array([.9, .05, .02]); E += (np.abs(T - 5) < .5)[..., None] * np.array([1., .20, .06]) * .9; top = B.V[:, 1].max()
    B.write('velscour_alpha', 2.1, {'mouth': ('jaw', hp(0, .78, 1.02)), 'head': ('head', hp(0, .96, .90)), 'chest': ('chest', at['chest'] + (0, 0, .2)), 'back': ('chest', at['chest'] + (0, .4, 0))}, k=1.3, glow=E, rig='quad', told=1, tips={b: [round(float(x), 4) for x in np.array(v) * k * (1.26 if b in ('head', 'jaw') else 1)] for b, v in p['ex']['tips'].items()}, regions_of={b: 'arm' + b[2] for b in Q.WINGS})


def finer(p, n=1):
    """Every triangle in four."""
    for _ in range(n):
        F = p['F']; V = p['V']; e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, i = np.unique(e, axis=0, return_inverse=True); i = i.ravel().reshape(3, -1) + len(V); mid = lambda a: np.vstack([a, (a[u[:, 0]] + a[u[:, 1]]) / 2]); a, b, c = F.T; p = {**p, **{k: mid(p[k]) for k in ('V', 'N', 'UV', 'W') if p.get(k) is not None}, 'F': np.vstack([np.column_stack(q) for q in ((a, i[0], i[2]), (i[0], b, i[1]), (i[2], i[1], c), (i[0], i[1], i[2]))])}
    return p


def limb_of(name, bones, side='L', least=.5):
    """One limb of one of ours, looked at as a left one, with its joints."""
    p = ours(name); w = p['W'][:, [p['bn'].index(b + side) for b in bones]]; q = only({**p, 'W': w}, (w.sum(1)[p['F']] > least).all(1)); s = 1 if side == 'L' else -1; at = {b: p['at'][b + side] * [s, 1, 1] for b in bones}
    # what he holds in his hand is not his hand: only the piece the shoulder belongs to
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    _, i = np.unique(np.round(q['V'] * 1e4).astype(int), axis=0, return_inverse=True); i = i.ravel(); F = i[q['F']]; n, l = connected_components(coo_matrix((np.ones(len(F) * 2), (F[:, [0, 1]].ravel(), F[:, [1, 2]].ravel())), (i.max() + 1,) * 2), False); m = np.bincount(l[F[:, 0]], minlength=n).argmax(); q = only(q, l[F[:, 0]] == m)
    if s < 0: q['V'], q['N'], q['F'] = q['V'] * [-1, 1, 1], q['N'] * [-1, 1, 1], q['F'][:, ::-1]
    return q, at


def omega(src):
    """What holds the door: a flayed giant with four arms, a ring of horns grown out of his skull, and in the middle of it the face everybody knows, thirty times too large and split from the brow to the chin. A crown for a man of ordinary size sits on the crack."""
    p = ours('flayed_watchman'); k = 1.13; bn = [b for b in p['bn'] if not b.startswith('sk')]; W = p['W']; ix = lambda *L: W[:, [p['bn'].index(b) for b in L]].sum(1); arms = ix(*[b + q for q in 'LR' for b in ('arm', 'fore', 'hand', 'fing', 'tip')]); X = p['V'] * k; at = {b: v * k for b, v in p['at'].items()}; sy = lambda b: [at.__setitem__(b + 'R', at[b + 'L'] * [-1, 1, 1])]
    up = step(X[:, 1], 1.35, 1.65) * (1 - ix('head', 'neck')); X[:, 0] *= 1 + .24 * up; X[:, 2] = X[:, 2] * (1 + .22 * up); shin = ix('shinL', 'shinR', 'footL', 'footR'); keep = (arms[p['F']] < .72).all(1) & (ix('head')[p['F']] < .5).all(1) & ((shin[p['F']] < .6).all(1) | (X[p['F']][:, :, 1].min(1) > p['at']['shinL'][1] * k - .13)); sh = V3(.315, 1.80, .0)
    B = Body(bn + [f'hng{a}{i}' for a in 'AB' for i in (1, 2, 3)], at, {**{b: I.PLANTREE.get(b) for b in bn}, **{f'hng{a}{i}': 'chest' if i == 1 else f'hng{a}{i - 1}' for a in 'AB' for i in (1, 2, 3)}}); sk = [i for i, b in enumerate(p['bn']) if b.startswith('sk')]; W[:, p['bn'].index('hips')] += W[:, sk].sum(1); ch = p['bn'].index('chest')
    for q in 'LR':
        for b in ('fore', 'hand', 'fing', 'tip'): W[:, ch] += W[:, p['bn'].index(b + q)]; W[:, p['bn'].index(b + q)] = 0          # what is left of his own arms is shoulder
        W[:, ch] += W[:, p['bn'].index('arm' + q)] * .6; W[:, p['bn'].index('arm' + q)] *= .4
    trunk = {**p, 'V': X, 'W': np.delete(W, sk, 1), 'bn': bn}; B.add(only(trunk, keep), .95, 1)
    # ---- the two arms that hold, with hands like doors; the two that hang on him since he stopped using them
    A, a0 = limb_of('press_brute', ('arm', 'fore', 'hand', 'fing', 'tip')); C2, c0 = limb_of('graft_man', ('arm', 'fore', 'hand', 'fing', 'tip')); legs, l0 = limb_of('press_brute', ('shin', 'foot'), 'L', .45); ks = 1.10
    big = A['W'][:, 2:].sum(1); A['V'] = A['V'] + (A['V'] - a0['hand']) * .34 * big[:, None]; a0 = {b: v + (v - a0['hand']) * (.34 if b in ('fing', 'tip') else 0) for b, v in a0.items()}
    torn = stuff('skin', (.20, .035, .03), .35, seed=9); t = math.radians(38); Rz = np.array([[math.cos(t), -math.sin(t), 0], [math.sin(t), math.cos(t), 0], [0, 0, 1]]); s2 = V3(.245, 1.50, -.10)
    for q, s in (('L', 1), ('R', -1)):
        put = lambda v: ((v - a0['arm']) * ks + sh) * [s, 1, 1]; d = {**A, 'V': put(A['V']), 'N': A['N'] * [s, 1, 1], 'F': A['F'] if s > 0 else A['F'][:, ::-1], 'bn': [b + q for b in ('arm', 'fore', 'hand', 'fing', 'tip')]}; [at.__setitem__(b + q, put(v)) for b, v in a0.items()]; B.add(d, .95, 2)
        put2 = lambda v: ((v - c0['arm']) @ Rz.T * 1.12 + s2) * [s, 1, 1]; h = 'A' if q == 'L' else 'B'; w = C2['W']; d = {**C2, 'V': put2(C2['V']), 'N': C2['N'] @ Rz.T * [s, 1, 1], 'F': C2['F'] if s > 0 else C2['F'][:, ::-1], 'W': np.column_stack([w[:, 0], w[:, 1], w[:, 2:].sum(1)]), 'bn': [f'hng{h}{i}' for i in (1, 2, 3)]}; [at.__setitem__(f'hng{h}{i + 1}', put2(c0[b])) for i, b in enumerate(('arm', 'fore', 'hand'))]; B.add(d, .8, 3)
        kn = at['shin' + 'L'] * [1, 1, 1]; kf = (kn[1]) / l0['shin'][1]; put3 = lambda v: ((v - l0['shin']) * [1.08, kf, 1.08] + kn) * [s, 1, 1]; B.add({**legs, 'V': put3(legs['V']), 'N': legs['N'] * [s, 1, 1], 'F': legs['F'] if s > 0 else legs['F'][:, ::-1], 'bn': ['shin' + q, 'foot' + q]}, .7, 2); at['foot' + q] = put3(l0['foot']); at['shin' + q] = kn * [s, 1, 1]
        B.add((*pipe([at['shin' + q] + V3(math.sin(t) * .098, -.045 + .02 * math.sin(3 * t), math.cos(t) * .105 - .01) for t in np.linspace(0, TAU, 15)[:-1]], .034, 6, shut=True), torn), .6, 9, bone='shin' + q)
        for b in ('clav', 'thigh'): at[b + q] = at[b + 'L'] * ([1, 1, 1] if s > 0 else [-1, 1, 1])
    for b in B.bn: B.at[b] = at[b]
    # ---- the face: his. Split, each half turned outwards, and behind it the light that is behind the door
    L = lord_parts(src); kh = 2.75; hd = at['head'] = V3(0, 1.965, .115); at['neck'] = V3(0, 1.81, .03); B.at.update(at); put = lambda v: (np.asarray(v, float) - V3(.002, .893, -.012)) * kh * [1.08, 1., 1.10] + hd + V3(0, .055, .02); headW = lambda v: (lambda y: {'head': step(y, 1.84, 1.94), 'neck': 1 - step(y, 1.84, 1.94)})(v[:, 1]); r = np.random.default_rng(11)
    def halves(q, big_, tag, n=1):
        q = finer({**q, 'W': None}, n); c = q['V'][q['F']].mean(1); cut = .0022 * np.sin(c[:, 1] * 900) + .0016 * np.sin(c[:, 1] * 2300 + 1) + .002
        for s in (1, -1): m = (c[:, 0] > cut) == (s > 0); o = only(q, m); a = math.radians(5.5 * s); v = o['V'] - V3(0, 0, -.02); f = step(o['V'][:, 1], .835, .875); a = a * f; x = v[:, 0] * np.cos(a) + v[:, 2] * np.sin(a) + .0016 * s * f; z = v[:, 2] * np.cos(a) - v[:, 0] * np.sin(a); v = put(np.column_stack([x, v[:, 1], z - .02])); B.add({**o, 'V': v, 'N': norms(v, o['F'])}, big_, tag, W=headW(v))
    halves(L['face'], 1.7, 4, 2); halves(L['beard'], 1.2, 5, 1); h = L['hair']; h = only(h, h['V'][h['F']][:, :, 1].mean(1) > .868); halves(h, .8, 6)
    core = stuff('skin', (.9, .25, .1), .3); g = np.array([(x, y, z) for y in np.linspace(.858, .966, 9) for x, z in ((-.013, .020), (0, .026), (.013, .020))]); g[:, 2] -= np.abs(g[:, 1] - .915) * .35; F9 = np.array([f for i in range(8) for j in range(2) for f in ((i * 3 + j, i * 3 + j + 1, i * 3 + j + 3), (i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3))]); B.add((put(g), F9, (g[:, :2] - [-.016, .858]) * [10, 8], core), .7, 7, bone='head')
    # ---- horns: grown out of the skull, each with a collar of torn skin; three lengths, two bends, two of them broken off
    horn = stuff('horn', (.36, .31, .25), .5, seed=6); raw = stuff('skin', (.20, .035, .03), .35, seed=9); mid = put(V3(0, .925, -.015))
    for i in range(11):
        a = (i - 5) / 5 * math.radians(112) + r.uniform(-.05, .05); d = V3(math.sin(a), math.cos(a), -.18); d = unit(d); e = V3(math.cos(a), -math.sin(a), 0) * (1 if a > 0 else -1); base = mid + d * [.175, .195, .19]; ln = (.62, .40, .50)[i % 3] * (1.12 if i in (3, 7) else 1.); br = i in (2, 8); b1, b2 = (.24, .10) if i % 2 else (-.12, .52); n = 15; T9 = np.linspace(0, 1, n) * (.55 if br else 1.); P = [base - d * .06 + d * ln * x + e * ln * (b1 * math.sin(x * 2.6) + b2 * x * x) + V3(0, 0, 1) * ln * (.70 * x * x - .22 * x) for x in T9]; R = .052 * (1 - T9) ** .8 * (1.15 if i % 3 == 0 else .95) * (1 + .11 * np.cos(np.arange(n) * math.pi)) + .002; B.add((*pipe(P, R, 9), horn), .8, 8, bone='head')
        B.add((*pipe([base - d * .035, base + d * .012, base + d * .045, base + d * .075], [.075, .072, .062, .050], 8, cap=False), raw), .6, 9, bone='head')
    brass = stuff('iron', (.42, .28, .10), .34, .9, 12); c = put(V3(.002, .984, .012)); [B.add((*pipe([c + V3(math.sin(t) * .088, y, math.cos(t) * .080) for t in np.linspace(0, TAU, 25)[:-1]], th, 6, shut=True), brass), 1.3, 10, bone='head') for y, th in ((0, .0125), (.034, .008))]
    for i in range(8): t = i / 8 * TAU; o = V3(math.sin(t) * .088, 0, math.cos(t) * .080); B.add((*pipe([c + o, c + o * 1.05 + V3(0, .055, 0), c + o * 1.12 + V3(0, .125 if i % 2 == 0 else .085, 0)], [.014, .017 if i % 2 == 0 else .012, .002], 6), brass), 1.3, 10, bone='head')
    # ---- in the open chest a hole, a light in it, seven bars before it, and a lock
    iron = stuff('iron', (.085, .08, .085), .42, .8, 8); X = trunk['V']; f = lambda x, y: (lambda m: np.quantile(X[m, 2], .9) if m.sum() > 2 else .14)((np.abs(X[:, 0] - x) < .05) & (np.abs(X[:, 1] - y) < .05) & (arms < .3)); cy = 1.53; Z = max(f(0, cy), f(.08, cy), f(-.08, cy)); a_, b_ = np.meshgrid(np.linspace(0, math.pi / 2, 5), np.linspace(0, TAU, 17)); D = np.column_stack([(np.sin(a_) * np.cos(b_)).ravel(), (np.sin(a_) * np.sin(b_)).ravel(), np.cos(a_).ravel()]); Fd = np.array([q for i in range(16) for j in range(4) for q in ((i * 5 + j, i * 5 + j + 1, i * 5 + j + 5), (i * 5 + j + 1, i * 5 + j + 6, i * 5 + j + 5))])
    vol = np.cross(D[Fd[:, 1]] - D[Fd[:, 0]], D[Fd[:, 2]] - D[Fd[:, 0]])[:, 2].sum(); Fd = Fd if vol > 0 else Fd[:, ::-1]; pit = stuff('skin', (.03, .006, .006), .6); B.add((D * [.160, .200, .020] + V3(0, cy, Z - .008), Fd, np.abs(D[:, :2]), pit), .7, 11, bone='chest'); B.add((D * [.072, .092, .040] + V3(0, cy, Z + .004), Fd, np.abs(D[:, :2]), core), .8, 7, bone='chest')
    for x in np.linspace(-.125, .125, 7): e = math.sqrt(max(0, 1 - (x / .16) ** 2)) * .20; B.add((*pipe([V3(x, cy + y * e, Z + .070 - .070 * abs(y) ** 3 - x * x * 1.6) for y in np.linspace(-1, 1, 9)], .0115, 6), iron), .9, 12, bone='chest')
    for y in (.12, 0, -.12): e = math.sqrt(1 - (y / .22) ** 2) * .17; B.add((*pipe([V3(x * e, cy + y, Z + .073 - .074 * abs(x) ** 3 - x * x * .02) for x in np.linspace(-1, 1, 11)], .0125, 6), iron), .9, 12, bone='chest')
    B.add((*pipe([V3(0, cy - .002, Z + .065), V3(0, cy - .002, Z + .100)], .052, 8), brass), 1.2, 10, bone='chest'); B.add((*pipe([V3(0, cy + .012, Z + .099), V3(0, cy + .012, Z + .104)], .014, 7), pit), 1.2, 11, bone='chest'); B.add((*pipe([V3(0, cy + .008, Z + .1025), V3(0, cy - .034, Z + .1025)], [.006, .012], 5), pit), 1.2, 11, bone='chest')
    t9 = np.linspace(0, TAU, 27)[:-1]; B.add((*pipe([V3(math.sin(t) * .172, cy + math.cos(t) * .212, Z - .010 - .030 * abs(math.sin(t))) for t in t9], .030 * (1 + .30 * np.sin(np.arange(26) * 2.3)), 6, shut=True), raw), .7, 9, bone='chest')          # torn open, not cut
    # a spine that stands out of the back, a few grey spurs on the shoulders, iron on the wrists
    bz = lambda y: np.quantile(X[(np.abs(X[:, 0]) < .07) & (np.abs(X[:, 1] - y) < .05), 2], .06)
    for i, y in enumerate(np.linspace(1.22, 1.78, 8)): z = bz(y); o = V3(0, y, z + .03); n = .11 + .06 * math.sin(i / 7 * math.pi); B.add((*pipe([o, o + V3(0, .02, -n * .55), o + V3(0, -.03, -n)], [.040, .028, .003], 6), horn), .7, 8, bone='chest' if y > 1.5 else 'spine')
    for s in (1, -1):
        for i in range(3): t = math.radians(28 + i * 30); o = sh * [s, 1, 1] + V3(s * math.sin(t) * .10, math.cos(t) * .10, -.02 - .03 * i); d = unit(V3(s * math.sin(t), math.cos(t), -.45)); B.add((*pipe([o, o + d * .10, o + d * (.21 - .03 * i) + V3(0, .02, 0)], [.036, .024, .003], 6), horn), .7, 8, bone='arm' + ('L' if s > 0 else 'R'))
        q = 'L' if s > 0 else 'R'; a, b = at['hand' + q], at['fore' + q]; d = unit(b - a); c = a + (b - a) * .30; u = unit(np.cross(d, (0, 0, 1))); v9 = np.cross(d, u); rad = np.quantile(np.linalg.norm(np.cross(A['V'] * 1. - a0['hand'] - (a0['fore'] - a0['hand']) * .30, unit(a0['fore'] - a0['hand'])), axis=1)[np.abs((A['V'] - a0['hand'] - (a0['fore'] - a0['hand']) * .30) @ unit(a0['fore'] - a0['hand'])) < .03], .9) * ks + .012
        for o in (-.035, .035): B.add((*pipe([c + d * o + (u * math.cos(t) + v9 * math.sin(t)) * rad for t in np.linspace(0, TAU, 21)[:-1]], .016, 6, shut=True), iron), .8, 12, bone='fore' + q)
    print({n: v.round(2).tolist() for n, v in at.items() if n[:3] in ('arm', 'for', 'han', 'hng', 'shi', 'foo') and n[-1] != 'R'}) if 'dump' in os.environ else None
    B.lay(1536); C, O, H = B.sheets; hand = B.W[:, [B.bn.index(b + q) for b in ('hand', 'fing', 'tip') for q in 'LR'] + [B.bn.index('hngA3'), B.bn.index('hngB3')]].sum(1); A9 = B.look(B.V, B.N, B.T, hand); T = A9[..., 6]; is_ = lambda *n: np.isin(np.round(T).astype(int), n); l = C @ LUM
    from scipy import ndimage as nd
    sm = lambda m, s=1.5: nd.gaussian_filter(m.astype(np.float32), s)[..., None]
    for tags, med in (((1,), 1.), ((2,), 1.), ((3,), .95), ((6,), .7)):          # one flesh out of four: dark plum where it is whole, red where it is open, black to the wrists
        m = is_(*tags) & B.mask; g = np.clip(l / (np.median(l[m]) + 1e-5), .2, 2.0)[..., None]; own = (C - l[..., None]) * .35; f = np.clip(g * np.array([.135, .052, .056]) * med + own * .4 + np.clip(g - 1.4, 0, 1) * np.array([.07, .05, .04]), 0, 1); f = f * (1 - .55 * A9[..., 7:8]); C[:] = C * (1 - sm(m)) + f * sm(m); O[..., 1] = np.where(m, np.clip(O[..., 1], .42, .85), O[..., 1]); O[..., 2] = np.where(m, 0, O[..., 2])
    m = is_(4, 5); f = np.clip((l[..., None] * np.array([1., .90, .84]) * .7 + C * .3) * 1.22, 0, .82); hurt = np.exp(-(np.abs(A9[..., 0]) / .035) ** 2)[..., None]; f = f * (1 - hurt * .7) + np.array([.24, .03, .025]) * hurt * .7; C[:] = C * (1 - sm(m, 1)) + f * sm(m, 1); O[..., 2] = np.where(is_(4, 5, 7, 9, 11), 0, O[..., 2])
    E = np.zeros_like(C); eye = np.zeros(T.shape)
    for x in (-.0185, .0178): s = np.sign(x); a = math.radians(5.5 * s); v = V3(x * math.cos(a) + .072 * math.sin(a) + .0016 * s, .9225, .05); e = put(v); eye += np.exp(-(((A9[..., 0] - e[0]) / .017) ** 2 + ((A9[..., 1] - e[1]) / .0085) ** 2) * 1.2) * is_(4)
    E += eye[..., None] * np.array([1., .20, .06]) + is_(7)[..., None] * np.array([1., .26, .08]) * np.clip(.16 + .75 * np.exp(-((A9[..., 0] + .010 * np.sin(A9[..., 1] * 70)) / .020) ** 2) * (.72 + .28 * np.sin(A9[..., 1] * 170 + A9[..., 0] * 60)), 0, 1)[..., None]; E += np.exp(-(np.abs(A9[..., 0]) / .022) ** 2)[..., None] * is_(4)[..., None] * np.array([.5, .05, .02]) * .5
    B.write('velscour_omega', 2.392, {'mouth': ('head', put((0, .88, .08))), 'head': ('head', at['head'] + (0, .10, 0)), 'chest': ('chest', V3(0, cy, Z + .1)), 'back': ('chest', V3(0, cy, -.2)), **{'hand' + q: ('hand' + q, at['hand' + q] * .4 + at['fing' + q] * .6) for q in 'LR'}}, k=1.3, glow=E, told=1, neck=1.86, regions_of={f'hng{a}{i}': 'arm' + ('L' if a == 'A' else 'R') for a in 'AB' for i in (1, 2, 3)})


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    for n in a[1:]: globals()[n](a[0])
