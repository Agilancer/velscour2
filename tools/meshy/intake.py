"""Turns Meshy's rigged GLBs into game models: our bones (translation only, creature's left = +X, facing +Z), our regions and slots, WebP textures.

    python tools/meshy/intake.py hymn_husk [more]        run from the repo root"""
import io, json, os, struct, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tools.forge import forge as FG
RAW = os.environ.get('MESHY_RAW', 'meshy_raw')
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4, MAT4=16)


class Glb:
    def __init__(self, path):
        b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; self.g = json.loads(b[20:20 + n]); self.b = b[20 + n + 8:]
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
    G, mat = m['G'], m['mat']; p = mat['pbrMetallicRoughness']; T = {}; fit = lambda im: im.convert('RGB').resize((size, size), Image.LANCZOS) if im.width != size else im.convert('RGB')
    T['base'] = (fit(G.image(p['baseColorTexture'])), 88); mr = np.array(fit(G.image(p['metallicRoughnessTexture']))) if 'metallicRoughnessTexture' in p else np.dstack([np.full((size, size), 255), np.full((size, size), 190), np.zeros((size, size))]).astype(np.uint8)
    mr[..., 0] = np.array(fit(G.image(mat['occlusionTexture'])))[..., 0] if 'occlusionTexture' in mat and mat['occlusionTexture']['index'] != p.get('metallicRoughnessTexture', {}).get('index') else 255
    T['orm'] = (Image.fromarray(mr), 86); T['normal'] = (fit(G.image(mat['normalTexture'])) if 'normalTexture' in mat else Image.new('RGB', (4, 4), (128, 128, 255)), 90)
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


def write(name, V, N, UV, F, W, bn, at, tex, reg=None, slot=None, points=None, height=None, parents=None, **extras):
    par = parents or TREE; spec = {b: (par.get(b), tuple(at[b]), tuple(at[b]), .1, REG(b) if b in TREE else extras.get('regions_of', {}).get(b, 'torso')) for b in bn}; extras.pop('regions_of', None)
    M = FG.Model(name, FG.bones(spec), 1024, height=height or float(V[:, 1].max())); M.extras.update(extras)
    for k, (b, p) in (points or {}).items(): M.point(k, b, p)
    T = M._tangents(V, N, UV, F); R = np.full((len(V), 2), -1); R[:, 1] = 0
    if reg is not None: R[:, 0] = reg
    if slot is not None: R[:, 1] = slot
    M.bn = bn; M._export(V, N, T, UV % 1.0000001, F, W, R, tex, False)


def creature(name, a, stage='rig', size=None):
    m = load(os.path.join(RAW, name, stage + '.glb')); bn, at, W = skeleton(m); V = m['V']; lo, hi = V[:, 1].min(), V[:, 1].max(); k = a['h'] / (hi - lo); c = np.array([at['hips'][0], lo, (at['footL'][2] + at['footR'][2]) / 2]); f = lambda p: (np.asarray(p) - c) * k
    at = {b: f(p) for b, p in at.items()}; V = f(V); pts = {'head': ('head', at['head'] + (0, .12, 0)), 'chest': ('chest', at['chest'] + (0, .05, .12)), **{'hand' + s: ('hand' + s, at['hand' + s] + (at['hand' + s] - at['fore' + s]) * .32) for s in 'LR'}}
    write(name, V, m['N'], m['UV'], m['F'], W, bn, at, textures(m, size or a.get('tex', 1024)), points=pts, height=a['h'])


if __name__ == '__main__':
    import assets
    for n in sys.argv[1:]: creature(n, assets.A[n])
