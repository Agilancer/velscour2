"""Loose scraps of a hero's first suit: python tools/forge/scraps.py <model>... [--fix] [most=70] [keep=n,n]

loose.py clears the suits one finds, the first suit of every class it leaves alone; so its torn skirts kept crumbs that are sewn to nothing. They hang on a thigh while the cloth round them hangs on the skirt, and in a fall, a leap or a throw they fly beside him (the
artist, round 14: "two clusters up to 20 cm long, 5 cm clear of any cloth"). Here every island of triangles (welded by place) below the belt with fewer than `most` of them, more than 3 mm from everything else and hanging on thighs, shins or skirt, is named with its number; --fix takes
it out of the whole and out of its piece, near and far. keep= spares some by number. What is a thing and not a rag (a buckle, a key, a skull) is bigger or hangs on the hips, and stays. Nothing else in the file changes."""
import os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components


def isles(s, F, most):
    _, inv = np.unique(np.round(s.V, 4), axis=0, return_inverse=True); g = inv.ravel()[F]; n = g.max() + 1; L = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(n, n)), directed=False)[1][g[:, 0]]; out = []
    for i, k in zip(*np.unique(L, return_counts=True)):
        if k >= most: continue
        v, o = np.unique(F[L == i]), np.unique(F[L != i]); d = cKDTree(s.V[o]).query(s.V[v])[0]; w = s.W[v].mean(0); b = s.bn[w.argmax()]
        if d.min() > .003 and b[:2] in ('th', 'sh', 'sk') and s.V[v][:, 1].mean() < 1.1: out.append((L == i, b, s.V[v].mean(0), np.ptp(s.V[v], axis=0), d.min()))
    return out


def clear(name, fix=False, most=70, keep=()):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); n = 0; done = {}
    for whole, cuts in (('whole', 'cuts'), ('wholeLow', 'cutsLow')):
        F = s.tri(s.X[whole]); P = {k: s.tri(r) for k, r in s.X[cuts].items()}; gone = np.zeros(len(F), bool)
        body = cKDTree(s.V[P['under']].mean(1)) if len(P.get('under', ())) else None
        for g, b, at, size, d in isles(s, F, most):
            if body and np.median(body.query(s.V[F[g]].mean(1))[0]) < 2e-4: continue          # his body under the gear: it closes what the armour leaves open
            n += 1; print(f'  {name} {n:2} {whole:8} {g.sum():3} triangles on {b:7} at {np.round(at * 100).astype(int)} cm, {np.round(size * 100).astype(int)} big, {d * 1000:.0f} mm from anything' + ('  KEPT' if n in keep else '')); gone |= g & (n not in keep)
        if gone.any(): T = cKDTree(s.V[F[gone]].mean(1)); P = {k: f if k == 'under' or not len(f) else f[T.query(s.V[f].mean(1))[0] > 2e-4] for k, f in P.items()}
        done[cuts] = (F[~gone], P)
    if fix and n: hale.save(s, done, p); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for m in [a for a in A if a[0] != '-' and '=' not in a]: clear(m, '--fix' in A, int(K.get('most', 70)), {int(x) for x in K.get('keep', '').split(',') if x})
