"""Finds skin that tears into webs when a body moves: python tools/forge/stretch.py [--min 0] [names...]
Every body is bent into strides, reaches and a crouch with its own weights; a triangle counts as a web when one of its sides grows by more than 2.6 times and 6 cm.
Prints how many square centimetres (at rest) of each body do that, in which pose, and between which bones. Nothing is changed; tools/forge/mend.py mends."""
import os, sys, json, struct, numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'assets', 'models')
CT = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32, 5120: np.int8, 5122: np.int16}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


class Glb:
    def __init__(s, path):
        b = glb.read(path); n = struct.unpack('<I', b[12:16])[0]; s.g = json.loads(b[20:20 + n]); o = 20 + n; s.b = bytearray(b[o + 8:o + 8 + struct.unpack('<I', b[o:o + 4])[0]]); s.path = path
    def view(s, i, raw=False):
        a = s.g['accessors'][i]; v = s.g['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); t = CT[a['componentType']]; c = NC[a['type']]; z = np.dtype(t).itemsize; st = v.get('byteStride') or z * c
        x = np.lib.stride_tricks.as_strided(np.frombuffer(s.b, t, offset=o, count=1 if st != z * c else a['count'] * c), (a['count'], c), (st, z), writeable=False) if st != z * c else np.frombuffer(s.b, t, a['count'] * c, o).reshape(a['count'], c)
        return x if raw or not a.get('normalized') else x / np.iinfo(t).max
    def body(s):
        """Points, triangles of the finest level, weights as a full matrix, bone names, resting places, parents."""
        nd = s.g['nodes']; m = next(n for n in nd if 'mesh' in n and 'skin' in n); p = s.g['meshes'][m['mesh']]['primitives'][0]; A = p['attributes']; V = s.view(A['POSITION']).astype(float); q = s.g['accessors'][A['POSITION']]
        sk = s.g['skins'][m['skin']]; J = sk['joints']; name = [nd[j]['name'] for j in J]; IB = s.view(sk['inverseBindMatrices']).astype(float).reshape(-1, 4, 4).transpose(0, 2, 1); at = np.array([np.linalg.inv(M)[:3, 3] for M in IB]); V = V @ np.eye(3)
        F = s.view(p['indices']).reshape(-1, 3).astype(int); ex = next((n['extras'] for n in nd if 'extras' in n), {}) or {}; ex = ex if ex else s.g.get('asset', {}).get('extras', {}); a, n = (ex['lods'][0] if 'lods' in ex else ex.get('whole', [0, F.size])); F = F[a // 3:(a + n) // 3]
        W = np.zeros((len(V), len(J))); j, w = s.view(A['JOINTS_0'], True).astype(int), s.view(A['WEIGHTS_0']).astype(float)
        for c in range(j.shape[1]): np.add.at(W, (np.arange(len(V)), j[:, c]), w[:, c])
        par = {c: i for i, n in enumerate(nd) for c in n.get('children', [])}; pa = [J.index(par[j]) if par.get(j) in J else -1 for j in J]; return dict(V=V, F=F, W=W, bn=name, at=at, pa=pa, ex=ex, prim=p, IB=IB)


def rot(ax, deg): a = np.radians(deg); u = np.asarray(ax, float); K = np.array([[0, -u[2], u[1]], [u[2], 0, -u[0]], [-u[1], u[0], 0]]); return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K
X, Z = (1, 0, 0), (0, 0, 1)
POSES = {                                                                # degrees, in the body's own frame: + about x leans forwards, a leg swings back
    'stride': dict(thighL=(X, -34), shinL=(X, 14), thighR=(X, 26), shinR=(X, 38), armL=(X, 24), armR=(X, -28), foreL=(X, -20), foreR=(X, -40)),
    'astride': dict(thighL=(X, 26), shinL=(X, 38), thighR=(X, -34), shinR=(X, 14), armL=(X, -28), armR=(X, 24), foreL=(X, -40), foreR=(X, -20)),
    'reach': dict(armL=(X, -80), armR=(X, -80), foreL=(X, -25), foreR=(X, -25), chest=(X, 10)),
    'wide': dict(thighL=(Z, 24), thighR=(Z, -24), armL=(Z, 34), armR=(Z, -34)),
}


def bend(B, pose):
    bn, at, pa = B['bn'], B['at'], B['pa']; R = [None] * len(bn); T = [None] * len(bn)
    def go(i):
        if R[i] is not None: return
        r = rot(*pose[bn[i]]) if bn[i] in pose else np.eye(3)
        if pa[i] < 0: R[i] = r; T[i] = at[i]; return
        go(pa[i]); R[i] = R[pa[i]] @ r; T[i] = T[pa[i]] + R[pa[i]] @ (at[i] - at[pa[i]])
    for i in range(len(bn)): go(i)
    P = np.zeros_like(B['V'])
    for i in range(len(bn)):
        w = B['W'][:, i]; m = w > 0
        if m.any(): P[m] += w[m, None] * ((B['V'][m] - at[i]) @ R[i].T + T[i])
    return P


def webs(B, limit=2.6, more=.06):
    V, F = B['V'], B['F']; E = [(0, 1), (1, 2), (2, 0)]; L0 = np.stack([np.linalg.norm(V[F[:, a]] - V[F[:, b]], axis=1) for a, b in E], 1); ar = .5 * np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1) * 1e4; out = {}
    for k, p in POSES.items():
        P = bend(B, p); L = np.stack([np.linalg.norm(P[F[:, a]] - P[F[:, b]], axis=1) for a, b in E], 1); bad = ((L > L0 * limit) & (L - L0 > more)).any(1); a1 = .5 * np.linalg.norm(np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]), axis=1) * 1e4; out[k] = (bad, float(a1[bad].sum()), L / np.maximum(L0, 1e-6))
    return out


def tell(n):
    B = Glb(os.path.join(OUT, n + '.glb')).body(); w = webs(B); k = max(w, key=lambda q: w[q][1]); bad, a, _ = w[k]; top = B['W'].argmax(1); prs = {}
    for f in B['F'][bad]:
        q = '-'.join(sorted({B['bn'][top[v]] for v in f})); prs[q] = prs.get(q, 0) + 1
    return n, {q: round(v[1]) for q, v in w.items()}, sorted(prs.items(), key=lambda x: -x[1])[:4]


if __name__ == '__main__':
    a = sys.argv[1:]; mn = 0
    if '--min' in a: i = a.index('--min'); mn = float(a[i + 1]); del a[i:i + 2]
    def folk(f):
        try: j = Glb(os.path.join(OUT, f)).g; return bool(j.get('skins')) and any(n.get('name') == 'thighL' for n in j['nodes'])
        except Exception: return False
    L = a or sorted(f[:-4] for f in os.listdir(OUT) if f.endswith('.glb') and folk(f))
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as ex: R = list(ex.map(tell, L))
    R.sort(key=lambda r: -max(r[1].values())); worst = [r for r in R if max(r[1].values()) >= mn]
    for n, w, p in worst: print(f'{n:28}', ' '.join(f'{k} {v:5d}' for k, v in w.items()), '  ', ', '.join(f'{q} x{c}' for q, c in p))
    print(len(R), 'bodies,', len(worst), 'with', mn, 'cm2 of web or more')
