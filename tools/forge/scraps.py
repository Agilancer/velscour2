"""Loose scraps of a hero's first suit: python tools/forge/scraps.py <model>... [--fix] [most=70] [keep=n,n] [strand=16] [cut=x0,x1,y0,y1,z0,z1 in cm]

loose.py clears the suits one finds, the first suit of every class it leaves alone; so its torn skirts kept crumbs that are sewn to nothing. They hang on a thigh while the cloth round them hangs on the skirt, and in a fall, a leap or a throw they fly beside him (the
artist, round 14: "two clusters up to 20 cm long, 5 cm clear of any cloth"). Here every island of triangles (welded by place) below the belt with fewer than `most` of them, more than 3 mm from everything else and hanging on thighs, shins or skirt, is named with its number; --fix takes
it out of the whole and out of its piece, near and far. keep= spares some by number. What is a thing and not a rag (a buckle, a key, a skull) is bigger or hangs on the hips, and stays. Nothing else in the file changes.
strand=16: besides, what hangs as a thread: where within 5 cm along the cloth of the leggings there are fewer than that many square centimetres of it, and 4 cm or more of it in a row (a strip a finger wide has 20 and more; both sides count where it has two). In a fall such threads stood
against the sky as loops and specks. cut=: a tuft that has been seen and measured, by its place; only leggings.
Order: strands and cuts first, then the islands that are left over."""
import os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
import zones


def isles(s, F, most):
    _, inv = np.unique(np.round(s.V, 4), axis=0, return_inverse=True); g = inv.ravel()[F]; n = g.max() + 1; L = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(n, n)), directed=False)[1][g[:, 0]]; out = []
    for i, k in zip(*np.unique(L, return_counts=True)):
        if k >= most: continue
        v, o = np.unique(F[L == i]), np.unique(F[L != i]); d = cKDTree(s.V[o]).query(s.V[v])[0]; w = s.W[v].mean(0); b = s.bn[w.argmax()]
        if d.min() > .003 and b[:2] in ('th', 'sh', 'sk') and s.V[v][:, 1].mean() < 1.1: out.append((L == i, b, s.V[v].mean(0), np.ptp(s.V[v], axis=0), d.min()))
    return out


def strands(s, F, lim, long=.04):
    """Which triangles hang as threads."""
    _, inv = np.unique(np.round(s.V, 4), axis=0, return_inverse=True); u, g = np.unique(inv.ravel()[F], return_inverse=True); g = g.reshape(-1, 3); n = len(u); P = np.zeros((n, 3)); P[g.ravel()] = s.V[F.ravel()]; va = np.bincount(g.ravel(), np.repeat(zones.area(s.V, F) / 3, 3), n)
    e = np.concatenate([g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]); A = np.isfinite(dijkstra(coo_matrix((np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1) + 1e-6, (e[:, 0], e[:, 1])), (n, n)).tocsr(), directed=False, limit=.05)) @ va * 1e4
    hang = np.zeros(n); hang[g.ravel()] = s.W[F.ravel()][:, [i for i, b in enumerate(s.bn) if b[:2] in ('sk', 'th')]].sum(1); t = ((A < lim) & (P[:, 1] < s.at['hips'][1]) & (hang > .5))[g].sum(1) >= 2; out = np.zeros(len(F), bool)
    if not t.any(): return out
    L = connected_components(coo_matrix((np.ones(t.sum() * 2), (np.r_[g[t, 0], g[t, 1]], np.r_[g[t, 1], g[t, 2]])), (n, n)), directed=False)[1]; lab = np.where(t, L[g[:, 0]], -1)
    for i in np.unique(lab[t]): k = lab == i; out |= k & (np.ptp(P[g[k]].reshape(-1, 3), axis=0).max() > long)
    return out


def clear(name, fix=False, most=70, keep=(), lim=0, box=None):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); n = 0; done = {}
    for whole, cuts in (('whole', 'cuts'), ('wholeLow', 'cutsLow')):
        F = s.tri(s.X[whole]); P = {k: s.tri(r) for k, r in s.X[cuts].items()}; gone = np.zeros(len(F), bool)
        if lim or box:
            f = P['legs']; g = strands(s, f, lim) if lim else np.zeros(len(f), bool)
            if box: c = s.V[f].mean(1) * 100; g |= np.all([(c[:, i] > box[2 * i]) & (c[:, i] < box[2 * i + 1]) for i in range(3)], 0)
            print(f'  {name}    {whole:8} {g.sum()} triangles of threads and tufts'); n += int(g.sum() > 0)
            if g.any(): T = cKDTree(s.V[f[g]].mean(1)); P = {k: q if k == 'under' or not len(q) else q[T.query(s.V[q].mean(1))[0] > 2e-4] for k, q in P.items()}; F = F[T.query(s.V[F].mean(1))[0] > 2e-4]; gone = np.zeros(len(F), bool)
        body = cKDTree(s.V[P['under']].mean(1)) if len(P.get('under', ())) else None
        for g, b, at, size, d in isles(s, F, most):
            if body and np.median(body.query(s.V[F[g]].mean(1))[0]) < 2e-4: continue          # his body under the gear: it closes what the armour leaves open
            n += 1; print(f'  {name} {n:2} {whole:8} {g.sum():3} triangles on {b:7} at {np.round(at * 100).astype(int)} cm, {np.round(size * 100).astype(int)} big, {d * 1000:.0f} mm from anything' + ('  KEPT' if n in keep else '')); gone |= g & (n not in keep)
        if gone.any(): T = cKDTree(s.V[F[gone]].mean(1)); P = {k: f if k == 'under' or not len(f) else f[T.query(s.V[f].mean(1))[0] > 2e-4] for k, f in P.items()}
        done[cuts] = (F[~gone], P)
    if fix and n: hale.save(s, done, p); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for m in [a for a in A if a[0] != '-' and '=' not in a]: clear(m, '--fix' in A, int(K.get('most', 70)), {int(x) for x in K.get('keep', '').split(',') if x}, float(K.get('strand', 0)), [float(x) for x in K['cut'].split(',')] if 'cut' in K else None)
