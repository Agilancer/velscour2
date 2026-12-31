"""Turns Meshy's rigged GLBs into game models: our bones (translation only, creature's left = +X, facing +Z), our regions and slots, WebP textures.

    python tools/meshy/intake.py hymn_husk [more]        run from the repo root"""
import io, json, os, struct, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tools.forge import forge as FG, glb
RAW = os.environ.get('MESHY_RAW', 'meshy_raw')
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)


class Glb:
    def __init__(self, path):
        b = glb.read(path); n = struct.unpack('<I', b[12:16])[0]; self.g = json.loads(b[20:20 + n]); self.b = b[20 + n + 8:]
    def acc(self, i):
        a = self.g['accessors'][i]; v = self.g['bufferViews'][a['bufferView']]; T = CT[a['componentType']]; k = NC[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or k * T().nbytes
        r = np.frombuffer(self.b, np.uint8, count=st * (a['count'] - 1) + k * T().nbytes, offset=o); r = np.lib.stride_tricks.as_strided(r, (a['count'], k * T().nbytes), (st, 1)).copy().view(T).reshape(a['count'], k)
        return r.astype(np.float64) / np.iinfo(T).max if a.get('normalized') else r
    def image(self, tex):
        im = self.g['images'][self.g['textures'][tex['index']].get('source', 0)]; v = self.g['bufferViews'][im['bufferView']]; return Image.open(io.BytesIO(self.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]))
    def local(self, n):
        if 'matrix' in n: return np.array(n['matrix'], float).reshape(4, 4).T
        M = np.eye(4); x, y, z, w = n.get('rotation', (0, 0, 0, 1)); s = np.array(n.get('scale', (1, 1, 1)), float)
        M[:3, :3] = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]) * s; M[:3, 3] = n.get('translation', (0, 0, 0)); return M
    def world(self):
        W = {}
        def go(i, P): W[i] = P @ self.local(self.g['nodes'][i]); [go(c, W[i]) for c in self.g['nodes'][i].get('children', [])]
        for r in self.g['scenes'][self.g.get('scene', 0)]['nodes']: go(r, np.eye(4))
        return W


def load(path):
    """Every primitive joined, standing in its rest pose, with joint names and weights if it has a skin."""
    G = Glb(path); W = G.world(); V, N, UV, F, J, WT = [], [], [], [], [], []; names = None; jp = None; o = 0; mat = None
    for i, n in enumerate(G.g['nodes']):
        if 'mesh' not in n: continue
        for p in G.g['meshes'][n['mesh']]['primitives']:
            A = p['attributes']; v = G.acc(A['POSITION']).astype(float); nn = G.acc(A['NORMAL']).astype(float) if 'NORMAL' in A else np.zeros_like(v); h = np.column_stack([v, np.ones(len(v))]); mat = G.g['materials'][p.get('material', 0)]
            if 'skin' in n and 'JOINTS_0' in A:
                s = G.g['skins'][n['skin']]; ib = G.acc(s['inverseBindMatrices']).astype(float).reshape(-1, 4, 4).transpose(0, 2, 1); M = np.array([W[j] for j in s['joints']]) @ ib; j, w = G.acc(A['JOINTS_0']).astype(int), G.acc(A['WEIGHTS_0']).astype(float); w /= w.sum(1, keepdims=True) + 1e-12
                B = (M[j] * w[..., None, None]).sum(1); v = np.einsum('nij,nj->ni', B, h)[:, :3]; nn = np.einsum('nij,nj->ni', B[:, :3, :3], nn); names = [G.g['nodes'][q].get('name', '') for q in s['joints']]; jp = np.array([W[q][:3, 3] for q in s['joints']]); J.append(j); WT.append(w)
            else: M = W[i]; v = (h @ M.T)[:, :3]; nn = nn @ np.linalg.inv(M[:3, :3])
            V.append(v); N.append(nn); UV.append(G.acc(A['TEXCOORD_0']).astype(float)); F.append((G.acc(p['indices']).reshape(-1, 3) if 'indices' in p else np.arange(len(v)).reshape(-1, 3)).astype(int) + o); o += len(v)
    V, N, UV, F = map(np.concatenate, (V, N, UV, F)); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    return dict(G=G, V=V, N=N, UV=UV, F=F, names=names, jp=jp, J=np.concatenate(J) if J else None, W=np.concatenate(WT) if WT else None, mat=mat)


def textures(m, size, boost=1.0):
    """base colour, normal, occlusion-roughness-metal (+ emissive)."""
    G, mat = m['G'], m['mat']; p = mat['pbrMetallicRoughness']; T = {}; fit = lambda im: im.convert('RGB').resize((size, size), Image.LANCZOS) if im.width != size else im.convert('RGB'); half = max(256, size // 2)
    T['base'] = (fit(G.image(p['baseColorTexture'])), 82); mr = np.array(fit(G.image(p['metallicRoughnessTexture']))) if 'metallicRoughnessTexture' in p else np.dstack([np.full((size, size), 255), np.full((size, size), 190), np.zeros((size, size))]).astype(np.uint8)
    mr[..., 0] = np.array(fit(G.image(mat['occlusionTexture'])))[..., 0] if 'occlusionTexture' in mat and mat['occlusionTexture']['index'] != p.get('metallicRoughnessTexture', {}).get('index') else 255
    T['orm'] = (Image.fromarray(mr).resize((half, half), Image.BOX), 78); T['normal'] = (fit(G.image(mat['normalTexture'])) if 'normalTexture' in mat else Image.new('RGB', (4, 4), (128, 128, 255)), 84)
    if 'emissiveTexture' in mat:
        e = fit(G.image(mat['emissiveTexture']))
        if np.array(e).max() > 24: T['emissive'] = (e.resize((size // 2,) * 2), 86)
    return T


MAP = {'Hips': 'hips', 'Spine': 'spine', 'Spine01': ('spine', 'chest'), 'Spine1': ('spine', 'chest'), 'Spine02': 'chest', 'Spine2': 'chest', 'Neck': 'neck', 'neck': 'neck', 'Head': 'head', 'HeadTop_End': 'head', 'head_end': 'head', 'headfront': 'head'}
for a, s in (('Left', 'L'), ('Right', 'R')): MAP.update({a + 'Shoulder': 'clav' + s, a + 'Arm': 'arm' + s, a + 'ForeArm': 'fore' + s, a + 'Hand': 'hand' + s, a + 'UpLeg': 'thigh' + s, a + 'Leg': 'shin' + s, a + 'Foot': 'foot' + s, a + 'ToeBase': 'foot' + s, a + 'Toe_End': 'foot' + s})
TREE = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck', **{b + s: (p if p in ('chest', 'hips') else p + s) for s in 'LR' for b, p in (('clav', 'chest'), ('arm', 'clav'), ('fore', 'arm'), ('hand', 'fore'), ('thigh', 'hips'), ('shin', 'thigh'), ('foot', 'shin'))})
REG = lambda b: 'head' if b in ('neck', 'head', 'jaw') else 'arm' + b[-1] if b[:-1] in ('arm', 'fore', 'hand') else 'leg' + b[-1] if b[:-1] in ('thigh', 'shin', 'foot') else 'torso'


def skeleton(m):
    """Meshy's joints under our names; the weights of joints we do not keep go to the ones we do."""
    nm = [n.split(':')[-1].replace('mixamorig', '') for n in m['names']]; bn = list(TREE); at = {}; W = np.zeros((len(m['V']), len(bn))); K = np.zeros((len(nm), len(bn)))
    for i, n in enumerate(nm):
        t = MAP.get(n)
        if t is None: t = next((MAP[k] for k in sorted(MAP, key=len, reverse=True) if n.startswith(k)), None) or 'hips'
        if isinstance(t, tuple): K[i, bn.index(t[0])] = K[i, bn.index(t[1])] = .5
        else: K[i, bn.index(t)] = 1; at.setdefault(t, m['jp'][i])
    for c in range(m['J'].shape[1]): W += K[m['J'][:, c]] * m['W'][:, c:c + 1]
    return bn, at, W


# ---------------------------------------------------------------- one body plan for everybody on two legs
SK = 8                                                                  # skirt chains, clockwise from the front: every 45 degrees, three bones each
CHAINS = [f'sk{i}{c}' for i in range(SK) for c in 'abc']; FINGERS = [f + s for s in 'LR' for f in ('fing', 'tip')]; PLAN = list(TREE) + FINGERS + CHAINS
PLANTREE = {**TREE, 'load': 'chest', **{'fing' + s: 'hand' + s for s in 'LR'}, **{'tip' + s: 'fing' + s for s in 'LR'}, **{f'sk{i}{c}': ('hips' if c == 'a' else f'sk{i}{"ab"["bc".index(c)]}') for i in range(SK) for c in 'abc'}}
SLOTS = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots']
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def seg(V, a, b):
    """Distance from a segment, and how far along it."""
    d = b - a; t = np.clip(((V - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(V - a - t[:, None] * d, axis=1), t


def fingers(V, bn, at, W):
    """Two joints across the knuckles, so that a hand can close on a haft."""
    for s in 'LR':
        h, e = at['hand' + s], at['fore' + s]; d = (h - e) / np.linalg.norm(h - e); k = bn.index('hand' + s); m = W[:, k] > .5
        if m.sum() < 30: L = .19
        else: c = V[m].mean(0) - h; d = d * .4 + c / np.linalg.norm(c) * .6; d /= np.linalg.norm(d); L = np.quantile((V[m] - h) @ d, .985)
        p = (V - h) @ d / L; w = W[:, k].copy(); f1 = sst(.42, .62, p); f2 = sst(.66, .84, p); at['fing' + s] = h + d * L * .50; at['tip' + s] = h + d * L * .74
        W[:, k] = w * (1 - f1); W[:, bn.index('fing' + s)] = w * f1 * (1 - f2); W[:, bn.index('tip' + s)] = w * f2


def skirt(V, bn, at, W, s, F=None, free=None, thick=1.):
    """Whatever hangs below the hips away from the legs is cloth: eight chains round the waist carry it. free: points that are cloth however near a leg they are. thick: his legs against a man's (the fat 1.5 and more, or their trousers are taken for a skirt; a gown .75, or it is taken for trousers). Returns how much of each vertex is cloth."""
    hp = at['hips']; legs = np.full(len(V), 9.); r = np.full(len(V), 9.); low = min(at['footL'][1], at['footR'][1])
    for q in 'LR':
        for a, b, r0, r1 in (('thigh', 'shin', .135, .125), ('shin', 'foot', .115, .088)):
            d, t = seg(V, at[a + q], at[b + q]); d = d - (r0 + (r1 - r0) * t) * s * thick; m = d < legs; legs[m] = d[m]
        d = np.linalg.norm((V - at['foot' + q]) * [1, .8, .62], axis=1) - .1 * s * max(1., thick); legs = np.minimum(legs, d)
    legs = legs if free is None else np.where(free, 9., legs); arm = W[:, [bn.index(b + q) for q in 'LR' for b in ('arm', 'fore', 'hand', 'fing', 'tip')]].sum(1); top = hp[1] - .035 * s; ang = np.arctan2(V[:, 0] - hp[0], V[:, 2] - hp[2]) / (2 * np.pi / SK) % SK
    c = sst(-.005 * s, .045 * s, legs) * sst(top, top - .13 * s, V[:, 1]) * (1 - sst(.2, .5, arm)) * sst(low + .02 * s, low + .10 * s, V[:, 1] + np.maximum(0, legs) * .6)
    if F is not None:                                                     # cloth hangs from the waist: spikes, plates and bones that stand off a leg do not
        from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
        _, w = np.unique(np.round(V / (.004 * s)).astype(int), axis=0, return_inverse=True); w = w.ravel(); on = c > .2; f = F[on[F].all(1)]; e = w[np.concatenate([f[:, [0, 1]], f[:, [1, 2]]])]; n = w.max() + 1
        g = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), directed=False)[1][w]; hi, lo, m = np.full(n, -9.), np.full(n, 9.), np.zeros(n); np.maximum.at(hi, g[on], V[on, 1]); np.minimum.at(lo, g[on], V[on, 1]); np.add.at(m, g[on], 1)
        ok = (hi > top - .15 * s) & (hi - lo > .16 * s) & (m > 24); c = c * (ok[g] if free is None else ok[g] | free)          # a fringe or a button on a skirt is a piece of its own and small, but it hangs with it
    rad = np.hypot(V[:, 0] - hp[0], V[:, 2] - hp[2]); H = [top, hp[1] - .30 * s, hp[1] - .58 * s, max(low + .06 * s, hp[1] - .86 * s)]
    for i in range(SK):
        a = i * 2 * np.pi / SK; u = np.array([np.sin(a), 0, np.cos(a)]); near = np.abs((ang - i + SK / 2) % SK - SK / 2) < .6; rr = []
        for j, y in enumerate(H): m = near & (c > .5) & (np.abs(V[:, 1] - y) < .07 * s); rr.append(np.quantile(rad[m], .7) if m.sum() > 6 else (.15 + .035 * j) * s)
        for j, ch in enumerate('abc'): at[f'sk{i}{ch}'] = hp * [1, 0, 1] + u * max(rr[j] * .96, .1 * s) + np.array([0, H[j], 0])
        k = np.clip(1 - np.abs((ang - i + SK / 2) % SK - SK / 2), 0, 1); f = [1 - sst(H[1] + .06 * s, H[1] - .06 * s, V[:, 1]), 0, sst(H[2] + .06 * s, H[2] - .06 * s, V[:, 1])]; f[1] = 1 - f[0] - f[2]
        for j, ch in enumerate('abc'): W[:, bn.index(f'sk{i}{ch}')] = c * k * f[j]
    leg = [bn.index(b) for b in bn if not b.startswith('sk')]; W[:, leg] *= (1 - c)[:, None]; W /= W.sum(1, keepdims=True); return c, legs


def clip(M, F, f):
    """Keep the part of the triangles where f > 0, cutting the ones on the border. M: per-vertex arrays (grown in place)."""
    d = f[F]; inn = d > 0; n = inn.sum(1); out = [F[n == 3]]; mix = np.where((n == 1) | (n == 2))[0]; new = {}; V0 = len(M[0]); add = []
    def cut(a, b):
        k = (min(a, b), max(a, b))
        if k not in new: new[k] = V0 + len(add); add.append((a, b, f[a] / (f[a] - f[b])))
        return new[k]
    T = []
    for t in mix:
        i = F[t]; g = f[i] > 0
        if g.sum() == 1: k = int(np.argmax(g)); a, b, c = i[k], i[(k + 1) % 3], i[(k + 2) % 3]; T.append((a, cut(a, b), cut(a, c)))
        else: k = int(np.argmin(g)); a, b, c = i[k], i[(k + 1) % 3], i[(k + 2) % 3]; p, q = cut(b, a), cut(c, a); T += [(b, c, q), (b, q, p)]
    if add:
        A = np.array([x[:2] for x in add], int); t = np.array([x[2] for x in add])[:, None]
        for j in range(len(M)): M[j] = np.concatenate([M[j], M[j][A[:, 0]] * (1 - t) + M[j][A[:, 1]] * t])
    return np.concatenate(out + ([np.array(T, int)] if T else []))


def slots(M, F, bn, at, s, fields):
    """Six pieces of clothing out of one dressed figure. Neighbours overlap by a hand's breadth, so any two pieces meet under one another."""
    cuts = {}; I = [F]; at_ = 3 * len(F); G = lambda *b: M[3][:, [bn.index(x) for x in b]].sum(1)
    def make(name, fn):
        nonlocal at_; f = fn(M[0]); keep = F
        parts = f if isinstance(f, list) else [f]
        for k in range(len(parts)):                                       # one border at a time: the fields are worked out again for the vertices each cut adds
            keep = clip(M, keep, (fn(M[0])[k] if len(parts) > 1 else fn(M[0])))
        cuts[name] = [at_, 3 * len(keep)]; at_ += 3 * len(keep); I.append(keep)
    armset = [b + q for q in 'LR' for b in ('arm', 'fore', 'hand', 'fing', 'tip')]; hy = at['hips'][1]
    def pauld(V, o): return np.maximum.reduce([np.minimum(sg * (V[:, 0] - at['arm' + q][0]) + o, V[:, 1] - (at['arm' + q][1] - .13 * s)) for q, sg in (('L', 1), ('R', -1))])
    def fore(V):
        r = np.full(len(V), -9.)
        for q, sg in (('L', 1), ('R', -1)): e, h = at['fore' + q], at['hand' + q]; m = V[:, 0] * sg > 0; r[m] = ((V[m] - e) @ (h - e)) / ((h - e) @ (h - e))
        return r
    def shin(V): return np.minimum(seg(V, at['shinL'], at['footL'])[0], seg(V, at['shinR'], at['footR'])[0])
    knee = (at['shinL'][1] + at['shinR'][1]) / 2; low = max(at['footL'][1], at['footR'][1])
    make('helm', lambda V: G('head', 'neck') - .36)
    make('shoulders', lambda V: [np.maximum(G(*armset) - .42, np.minimum(pauld(V, .035 * s) * 9, .55 - G('head', 'neck'))), (.34 - fore(V)) * .3 + np.maximum(0, .3 - G(*armset))])
    make('chest', lambda V: [V[:, 1] - (hy - .035 * s), .72 - G('head', 'neck'), -np.maximum(G(*armset) - .80, np.minimum(pauld(V, -.02 * s) * 9, 1))])
    make('gloves', lambda V: [G(*armset) - .5, fore(V) - .10])
    make('legs', lambda V: [(hy + .05 * s) - V[:, 1], .5 - G(*armset), np.maximum(shin(V) - .105 * s, V[:, 1] - (knee - .10 * s))])
    make('boots', lambda V: [(knee + .015 * s) - V[:, 1], np.maximum(.128 * s - shin(V), (low + .02 * s) - V[:, 1]), .5 - G(*armset)])
    return np.concatenate(I), cuts


def ambient(V, N, F, s):
    """How shut in every point is, from a coarse grid of the body's own surface: dark under arms, skirts and hoods."""
    from scipy import ndimage as nd
    c = .02 * s; lo = V.min(0) - .3; n = np.ceil((V.max(0) + .3 - lo) / c).astype(int); P = [V, V[F].mean(1)] + [V[F] @ [.6, .2, .2], V[F] @ [.2, .6, .2], V[F] @ [.2, .2, .6]] if False else [V, V[F].mean(1)]
    g = np.zeros(n, np.float32); q = ((np.concatenate(P) - lo) / c).astype(int); g[tuple(q.T)] = 1; g = np.maximum(g, nd.binary_fill_holes(g > 0)); a = np.zeros(len(V))
    for dist, w in ((.05, .30), (.11, .40), (.22, .45)): b = nd.gaussian_filter(g.astype(np.float32), dist * s * .5 / c); a += w * nd.map_coordinates(b, ((V + N * dist * s - lo) / c).T, order=1)
    return np.clip(1.12 - a * 1.35, .12, 1)


def thin(V, F, n, err, hold=False):
    """Fewer triangles over the same vertices; seams stay where they are, and with hold open edges too."""
    import meshoptimizer as mo
    I = np.ascontiguousarray(F.reshape(-1).astype(np.uint32)); P = np.ascontiguousarray(V.astype(np.float32)); out = np.zeros_like(I); k = mo.simplify(out, I, P, target_index_count=max(36, int(n) * 3), target_error=err, options=1 if hold else 0); return out[:k].reshape(-1, 3).astype(int)


def apart(V, F, n, err, face, share=1.):
    """thin(), but what lies wholly in a face (face: which points, see faces()) keeps this share of its triangles, and only the rest is thinned. The edge between the two stays as it is, so nothing gapes."""
    k = face[F].all(1) if face is not None else np.zeros(len(F), bool)
    if not k.any(): return thin(V, F, n, err)
    A = F[k] if share >= 1 else thin(V, F[k], k.sum() * share, err, True); B = F[~k]; return np.concatenate([A, thin(V, B, len(B) * n / len(F), err, True)]) if len(B) else A


def faces(V, N, hd, head, k=1.):
    """Which points are a face or lie before it (tools/forge/coarse.py keeps the measure): hd says how much of each point the head holds, head where its joint is, k how large the figure is beside a hero."""
    from tools.forge.coarse import face; return face(V, N, hd, np.asarray(head), k)


def lods(V, F, keeps, face=None):
    """Far levels that keep their paint: never the sloppy kind, which pulls triangles from one patch of the sheet to another. No lighter without tearing: the nearer one again. A face (faces()) stays whole in the first of them, which is what a phone draws near by, and keeps half in the next: thinned like a coat, a cheek becomes one flat triangle with a dark corner."""
    L, R = [F], [[0, 3 * len(F)]]
    for i, k in enumerate(keeps):
        q = apart(V, F, len(F) * k, .05, face, .5 ** i); q = q if len(q) else F
        if len(q) > .93 * len(L[-1]): R.append(list(R[-1])); continue
        R.append([R[-1][0] + R[-1][1], 3 * len(q)]); L.append(q)
    return np.concatenate(L), R


# where a hand takes hold, as a share of the length from the bottom; everything else stands on the ground or hangs in the hand by its middle
GRIP = dict(mace_a=.16, mace_b=.16, sword=.09, greatsword=.13, axe=.16, spear=.40, lance=.17, bow=.5, staff=.52, wand=.22, dagger=.14, blade=.12, gun=.16, lute=.5, rang=.5, foearm=.36, claw=.2)


def thing(name, a):
    """A thing without bones: a weapon held at its grip, a shield or orb by its middle, a piece of the world standing on the ground."""
    m = load(os.path.join(RAW, name, 'model.glb')); V, N, UV, F = m['V'], m['N'], m['UV'], m['F']; lo, hi = V.min(0), V.max(0); k = a['size'] / (hi[1] - lo[1]); kind = a.get('kind', a['route']); V = (V - np.array([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2])) * k; H = a['size']
    if name[0] == 'w':
        if kind in GRIP: g = GRIP[kind]; y = g * H; b = np.abs(V[:, 1] - y) < .05 * H; c = V[b][:, [0, 2]].mean(0) if b.sum() > 8 else np.zeros(2); V = V - [c[0], y, c[1]] if kind not in ('bow', 'lute', 'rang') else V - [0, y, 0]
        else: V = V - [0, H / 2, 0]
    big = kind.startswith('t_wall') or kind in ('t_gate', 't_column', 't_statue') or a['route'] == 'house' or name in ('t_organ', 't_altar', 'h_well', 'h_statue_founder'); size = 1024 if big else 512; A = ambient(V, N, F, max(.35, H / 1.8)) if name[0] != 'w' else None
    F, L = lods(V, F, (.4, .14)); T = textures(m, size); write(name, V, N, UV, F, np.ones((len(V), 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(H), 3), parents={'root': None}, ao=A, lods=L, kind=kind, box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]])


def write(name, V, N, UV, F, W, bn, at, tex, reg=None, slot=None, points=None, height=None, parents=None, ao=None, **extras):
    par = parents or TREE; ex = extras.pop('regions_of', {}); spec = {b: (par.get(b), tuple(at[b]), tuple(at[b]), .1, ex.get(b, REG(b) if b in TREE else 'torso')) for b in bn}
    M = FG.Model(name, FG.bones(spec), 1024, height=height or float(V[:, 1].max())); M.extras.update(extras); M.ao = ao
    for k, (b, p) in (points or {}).items(): M.point(k, b, p)
    T = M._tangents(V, N, UV, F); R = np.full((len(V), 2), -1); R[:, 1] = 0
    if reg is not None: R[:, 0] = reg
    if slot is not None: R[:, 1] = slot
    M.bn = bn; M._export(V, N, T, UV % 1.0000001, F, W, R, tex, False)


def matte(T, V, UV, F, head):
    """Skin is not varnished: whatever is on the head and is neither metal nor hair-dark keeps to a dull shine."""
    im, q = T['orm']; a = np.array(im); S = a.shape[0]; tri = UV[F] % 1; m = np.zeros((S, S), bool); from PIL import ImageDraw; k = Image.new('1', (S, S)); d = ImageDraw.Draw(k)
    for t in tri[head[F].all(1)]: d.polygon([tuple(p * S) for p in t], fill=1)
    m = np.array(k); soft = m & (a[..., 2] < 90); a[..., 1] = np.where(soft, np.maximum(a[..., 1], 140), a[..., 1]); T['orm'] = (Image.fromarray(a), q)


def body(name, a, stage='rig2', size=None):
    """A figure on two legs, standing at its real height on the shared body plan. Heroes and sets also come apart into six pieces."""
    m = load(os.path.join(RAW, name, stage + '.glb')); b0, at, W0 = skeleton(m); V = m['V']; worn = a['route'] in ('hero', 'set') and not name.startswith('minion'); lo, hi = V[:, 1].min(), V[:, 1].max(); k = a['h'] / (hi - lo)
    if worn: k = a.get('neck', a['h'] * .823) / (at['neck'][1] - lo)     # crests do not make the wearer smaller: heroes and their sets agree on the height of the neck
    c = np.array([at['hips'][0], lo, (at['footL'][2] + at['footR'][2]) / 2]); f = lambda p: (np.asarray(p) - c) * k; at = {b: f(p) for b, p in at.items()}; V = f(V); s = at['neck'][1] / 1.5; bn = list(PLAN); W = np.zeros((len(V), len(bn)))
    for i, b in enumerate(b0): W[:, bn.index(b)] = W0[:, i]
    fingers(V, bn, at, W); cl, _ = skirt(V, bn, at, W, s); N, UV, F = m['N'], m['UV'], m['F']; T = textures(m, size or a.get('tex', 1024)); cuts = None; hd = W[:, bn.index('head')] > .5; extra = {}
    if a['route'] in ('set', 'folk'): matte(T, V, UV, F, hd)
    if not worn and cl.mean() < .012: keep = [i for i, b in enumerate(bn) if not b.startswith('sk')]; W = W[:, keep]; bn = [bn[i] for i in keep]; W /= W.sum(1, keepdims=True)
    A = ambient(V, N, F, s)[:, None]; M = [V, N, UV, W, A]
    if worn:                                                            # everything twice: as made, and at a third of the triangles for phones and shadows
        F, cuts = slots(M, F, bn, at, s, None); extra['cuts'] = cuts; extra['whole'] = [0, 3 * len(m['F'])]; I = [F]; o = 3 * len(F); low = {}
        fc = faces(M[0], M[1], M[3][:, bn.index('head')], at['head'], s)
        for c, (a0, n0) in [('whole', extra['whole']), *cuts.items()]: q = apart(M[0], F[a0 // 3:(a0 + n0) // 3], n0 * .12, .03, fc); low[c] = [o, 3 * len(q)]; o += 3 * len(q); I.append(q)
        F = np.concatenate(I); extra['wholeLow'] = low.pop('whole'); extra['cutsLow'] = low
    else: F, extra['lods'] = lods(V, F, (.42, .16), faces(V, N, W[:, bn.index('head')], at['head'], s))
    V, N, UV, W, A = M; N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
    pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    write(name, V, N, UV, F, W, bn, at, T, points=pts, height=round(float(a['h']), 3), parents=PLANTREE, ao=A[:, 0], regions_of={b: 'arm' + b[-1] for b in FINGERS}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3), cls=a.get('cls'), **extra)


def job(n):
    import assets; a = assets.A[n]; (body if a['route'] in ('hero', 'set', 'folk', 'foe') else thing)(n, a)


if __name__ == '__main__':
    import assets
    from concurrent.futures import ProcessPoolExecutor
    N = [n for w in sys.argv[1:] for n in ([k for k, v in assets.A.items() if v['route'] == w[1:]] if w[0] == '@' else [w])]; N = [n for n in N if os.path.exists(os.path.join(RAW, n, 'rig2.glb' if assets.A[n]['route'] in ('hero', 'set', 'folk', 'foe') else 'model.glb'))]
    if os.environ.get('NEW'): N = [n for n in N if not os.path.exists(os.path.join('assets/models', n + '.glb'))]
    if len(N) == 1: job(N[0])
    else:
        with ProcessPoolExecutor(int(os.environ.get('JOBS', 3))) as ex: R = {n: ex.submit(job, n) for n in N}
        for n, r in R.items():
            if r.exception(): print('FAILED', n, repr(r.exception())[:300])
