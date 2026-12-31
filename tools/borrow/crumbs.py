"""Crumbs: small pieces of a skin that hang on nothing. A body made by a machine is full of them (the tip of a rag, a splinter of a buckle), and as soon as somebody moves they fly along beside him.
    $PY tools/borrow/crumbs.py [name ...]      says which bodies have pieces in the air, how far from the body and how large (no name: every walking dead)
In a book: crumbs.gone(V, F, W, own) leaves out what stands in the air and hangs the rest, whole, on the spot of the body it touches."""
import os, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree


def pieces(V, F):
    """Which piece each corner belongs to; corners in the same place are one."""
    k = np.unique((V * 5000).round().astype(int), axis=0, return_inverse=True)[1].reshape(-1); e = np.concatenate([F[:, :2], F[:, 1:]]); return connected_components(coo_matrix((np.ones(len(e)), (k[e[:, 0]], k[e[:, 1]])), shape=(k.max() + 1,) * 2))[1][k]


def strewn(V, F, n=3):
    """Points all over the triangles, so that the way to a large one is measured to its middle too."""
    t = V[F]; return np.concatenate([V[np.unique(F)], t.mean(1), *(t[:, i] * a + t[:, (i + 1) % 3] * (1 - a) for i in range(3) for a in ((.5,) if n < 3 else (.25, .5, .75)))])


def look(V, F, big=.05):
    """[(piece, triangles, how far from the rest in metres, how large)] of all that are not a real part of the body."""
    lab = pieces(V, F); lf = lab[F[:, 0]]; n = np.bincount(lf, minlength=lab.max() + 1); main = np.flatnonzero(n >= max(big * len(F), 60)); out = []; T = cKDTree(strewn(V, F[np.isin(lf, main)]))
    todo = [j for j in np.flatnonzero(n) if j not in set(main)]; todo.sort(key=lambda j: -n[j]); on = []
    d = {j: float(T.query(strewn(V, F[lf == j], 1))[0].min()) for j in todo}
    # a piece that touches a piece that touches the body is on the body too
    held = {j for j in todo if d[j] < .012}; grown = True
    while grown and held:
        grown = False; Q = cKDTree(np.concatenate([strewn(V, F[lf == j], 1) for j in held]))
        for j in todo:
            if j not in held: q = float(Q.query(strewn(V, F[lf == j], 1))[0].min()); d[j] = min(d[j], q); grown |= q < .012; held |= {j} if q < .012 else set()
    return lab, main, [(int(j), int(n[j]), d[j], float(np.ptp(V[F[lf == j]].reshape(-1, 3), 0).max())) for j in todo]


def gone(V, F, W, own=None, far=.014, small=260):
    own = np.ones(len(F), bool) if own is None else own; f = F[own]; lab, main, L = look(V, f); lf = lab[f[:, 0]]; keep = np.ones(len(f), bool); W = W.copy(); body = np.unique(f[np.isin(lf, main)]); T = cKDTree(V[body]); cut = hung = 0
    for j, n, d, size in L:
        m = lf == j
        if d > far and n < small: keep &= ~m; cut += int(n); continue
        if size < .30 and n < small: q = np.unique(f[m]); dd, i = T.query(V[q]); W[q] = W[body[i[np.argmin(dd)]]]; hung += 1
    return np.concatenate([f[keep], F[~own]]), W, (cut, hung)


if __name__ == '__main__':
    sys.path[:0] = [os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', d) for d in ('meshy', 'pets', 'tests')]; import intake as I; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'models'); bad = 0
    for n in sys.argv[1:] or sorted(f[:-4] for f in os.listdir(R) if f.startswith('dead_') and f != 'dead_can.glb' and f.endswith('.glb')):
        m = I.load(os.path.join(R, n + '.glb')); ex = next((z['extras'] for z in m['G'].g['nodes'] if 'extras' in z), {}); L = ex.get('lods'); F = m['F'][:L[0][1] // 3] if L else m['F']; _, main, L = look(m['V'], F); air = [x for x in L if x[2] > .014]; bad += bool(air)
        print(f'{n:20s} {len(L):4d} small pieces, {len(air):3d} in the air' + (': ' + ', '.join(f'{100 * s:.0f} cm large {100 * d:.1f} cm off ({t})' for _, t, d, s in sorted(air, key=lambda x: -x[2])[:6]) if air else ''))
    print(bad, 'with something in the air')
