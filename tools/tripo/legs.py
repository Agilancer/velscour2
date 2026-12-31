"""Where the joints of something on many legs are, read from its body: every tip low down is found, and the middle of the leg is followed from there over the skin. `$PY tools/tripo/legs.py low.npz [low=.5] [apart=.12] [step=.15] [x=.1] [upto=2]`: tips are what lies under `low`, further out than `x`; a line is a leg, from its tip inwards, as (x, y, z)."""
import sys
import numpy as np
from scipy.cluster.hierarchy import fcluster, linkage
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
o = {k: float(v) for k, v in (a.split('=') for a in sys.argv[2:])}; z = np.load(sys.argv[1]); V, F = z['V'], z['F']; _, i, w = np.unique(np.round(V / 1e-4).astype(np.int64), axis=0, return_index=True, return_inverse=True); P = V[i]; w = w.reshape(-1); E = w[np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])]
G = coo_matrix((np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) + 1e-9, (E[:, 0], E[:, 1])), (len(P),) * 2).tocsr(); G = G.maximum(G.T); m = np.flatnonzero((P[:, 1] < o.get('low', .5)) & (np.abs(P[:, 0]) > o.get('x', .1))); c = fcluster(linkage(P[m][:, [0, 2]], 'single'), o.get('apart', .12), 'distance'); st = o.get('step', .15)
for k in range(1, c.max() + 1):
    q = m[c == k]
    if len(q) < 4: continue
    t = q[P[q, 1].argmin()]; d = dijkstra(G, directed=False, indices=t, limit=o.get('upto', 2.) + st); L = []
    for s in np.arange(0, o.get('upto', 2.), st):
        r = P[(d >= s) & (d < s + st)]
        if len(r) < 3 or np.ptp(r, axis=0).max() > st * 4: break
        L.append((r.min(0) + r.max(0)) / 2)
    print(' '.join(f'({x:.2f}, {y:.2f}, {h:.2f})' for x, y, h in [P[t], *L]))
