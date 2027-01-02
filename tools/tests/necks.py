#!/usr/bin/env python3
"""Does the head of everybody sit on a neck? Two enemies of the Sealed Sanctuary stood there for months whose skull and neck did not meet: half a finger of air in the model, a hand's breadth as soon as they bent, and nobody saw it (round 76).
What hangs on the head and what hangs on neck, chest or spine must either be one skin, or come as near to each other as `far` (a share of the body's height).
   python3 tools/tests/necks.py [name...] [far=.003]      every model with a head and a trunk, or the ones named; a name may be a path"""
import glob, json, os, struct, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models'); KIND = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4', 5120: 'i1', 5122: '<i2'}; WIDE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def gap(f):
    """(name, air between head and trunk as a share of his height; None: has no head or no trunk)"""
    n = os.path.basename(f)[:-4]
    try:
        b = G.read(f); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); o = 20 + l + 8; m = next((q for q in j['nodes'] if 'mesh' in q and 'skin' in q), None)
        if not m: return n, None
        name = [j['nodes'][i]['name'] for i in j['skins'][m['skin']]['joints']]
        if 'head' not in name or not any(q in name for q in ('chest', 'spine')): return n, None
        def get(i):
            a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(KIND[a['componentType']]); w = WIDE[a['type']]; s = v.get('byteStride') or t.itemsize * w; q = np.frombuffer(b, 'u1', s * (a['count'] - 1) + t.itemsize * w, o + v.get('byteOffset', 0) + a.get('byteOffset', 0)); q = np.lib.stride_tricks.as_strided(q, (a['count'], t.itemsize * w), (s, 1)).copy().view(t).reshape(a['count'], w).astype(float)
            return q / np.iinfo(t).max if a.get('normalized') and t.kind in 'ui' else q
        P, J, W, F, k = [], [], [], [], 0
        for p in j['meshes'][m['mesh']]['primitives']: a = p['attributes']; v = get(a['POSITION']); P.append(v); J.append(get(a['JOINTS_0']).astype(int)); w = get(a['WEIGHTS_0']); W.append(w / np.maximum(1e-9, w.sum(1, keepdims=True))); F.append(get(p['indices']).astype(int).reshape(-1, 3) + k); k += len(v)
        P, J, W, F = map(np.vstack, (P, J, W, F)); up = lambda *q: sum((W * (J == name.index(x))).sum(1) for x in q if x in name); h, t = up('head'), up('neck', 'chest', 'spine', 'hips'); H = np.ptp(P, axis=0).max()
        _, u = np.unique(np.round(P / H * 2000).astype(int), axis=0, return_inverse=True); u = u.ravel(); E = np.sort(np.vstack([u[F[:, [0, 1]]], u[F[:, [1, 2]]]]), 1); par = np.arange(u.max() + 1)
        def root(x):
            while par[x] != x: par[x] = par[par[x]]; x = par[x]
            return x
        for x, y in np.unique(E, axis=0):
            x, y = root(x), root(y)
            if x != y: par[x] = y
        R = np.array([root(x) for x in range(len(par))])[u]; A, B = h > .55, t > .55
        if not A.any() or not B.any(): return n, None
        big = np.bincount(R[A], minlength=R.max() + 1); skull = big.argmax()                     # the largest thing on his head: the skull, the helmet, whatever he has there
        if (B & (R == skull)).sum() > 3: return n, 0.
        from scipy.spatial import cKDTree
        net = lambda T: np.vstack([P[T[:, 0]] * a + P[T[:, 1]] * c + P[T[:, 2]] * (1 - a - c) for a in np.linspace(0, 1, 7) for c in np.linspace(0, 1 - a, max(1, round(7 * (1 - a))))]); T = F[(R[F[:, 0]] != skull) & (t[F].mean(1) > .4)]; S = net(F[R[F[:, 0]] == skull]); Q = np.vstack([P[B & (R != skull)]] + ([net(T)] if len(T) else []))
        return n, float(cKDTree(Q).query(S)[0].min() / H)
    except Exception as e: return n, f'cannot be read: {e!r}'
if __name__ == '__main__':
    far = next((float(a[4:]) for a in sys.argv[1:] if a.startswith('far=')), .003); A = [a for a in sys.argv[1:] if '=' not in a]; L = [a if a.endswith('.glb') else os.path.join(D, a + '.glb') for a in A] or sorted(glob.glob(D + '/*.glb'))
    with ProcessPoolExecutor(3) as ex: R = [r for r in ex.map(gap, L, chunksize=8) if r[1] is not None]
    X = sorted((r for r in R if isinstance(r[1], str) or r[1] > far), key=lambda r: -1 if isinstance(r[1], str) else -r[1])
    for n, g in X: print(f'   {n}: ' + (g if isinstance(g, str) else f'{g * 180:.1f} cm of air under the head (as if he were 1.80 m tall)'))
    if A: [print(f'   {n}: {g * 180:.1f} cm') for n, g in R if not isinstance(g, str)]
    print(f'{len(R)} bodies with a head, {len(X)} whose head floats'); sys.exit(bool(X))
