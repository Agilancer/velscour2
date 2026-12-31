"""Where the limbs are: the body cut level at several heights, and the middle and half-width of every piece of each cut (x to its left, z forward).
   $PY tools/tripo/slices.py low.npz turn=90 at=.05,.2,.4 [least=.01]"""
import sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components


def yaw(V, a): c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); return V @ np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])                       # 90: what looked along -x looks along +z


def cut(V, F, y, axis=1):
    _, w = np.unique(np.round(V / 1e-5).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); P = np.zeros((w.max() + 1, 3)); P[w] = V; T = w[F]; d = P[:, axis] - y; k = (d[T] > 0).sum(1); T = T[(k == 1) | (k == 2)]; S, K = [], []
    for a, b in ((0, 1), (1, 2), (2, 0)): p, q = T[:, a], T[:, b]; m = (d[p] > 0) != (d[q] > 0); u = np.where(m, d[p] / np.where(m, d[p] - d[q], 1), 0); S.append(P[p] + (P[q] - P[p]) * u[:, None]); K.append(np.where(m, np.minimum(p, q) * len(P) + np.maximum(p, q), -1))
    S, K = np.stack(S, 1), np.stack(K, 1); o = np.argsort(K < 0, axis=1, kind='stable')[:, :2]; S = np.take_along_axis(S, o[..., None], 1); K = np.take_along_axis(K, o, 1); _, i = np.unique(K, return_inverse=True); i = i.reshape(-1, 2); n, g = connected_components(coo_matrix((np.ones(len(i)), (i[:, 0], i[:, 1])), (i.max() + 1,) * 2), False); out = []
    for c in range(n):
        s = S[g[i[:, 0]] == c]; l = np.linalg.norm(s[:, 0] - s[:, 1], axis=1); L = l.sum()
        if L > 0: q = s.reshape(-1, 3); out.append((L, (s.mean(1) * l[:, None]).sum(0) / L, np.ptp(q, axis=0) / 2))
    return sorted(out, key=lambda r: -r[0])


if __name__ == '__main__':
    a = dict(x.split('=') for x in sys.argv[2:]); d = np.load(sys.argv[1]); V = yaw(d['V'].astype(float), float(a.get('turn', 0))); H = np.ptp(V[:, 1]); ax = 'xyz'.index(a.get('axis', 'y'))
    for y in map(float, a['at'].split(',')): print(f"{'xyz'[ax]}={y:.2f}:", '  '.join(f'({p[0]:+.2f},{p[1]:.2f},{p[2]:+.2f} r{r[0]:.2f}/{r[1]:.2f}/{r[2]:.2f})' for L, p, r in cut(V, d['F'], y, ax) if L > float(a.get('least', .06)) * H))
