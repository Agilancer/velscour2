#!/usr/bin/env python3
"""A thin, two-sided thing that is lit inside out on a phone: python tools/forge/facing.py <suit> at=x,y,z [r=.10] [--fix]        without --fix it only counts

When the far level was thinned, front and back of a tag or strap were left with the same corners: one normal for both, so the front is lit as the back (the Slime Lord's tag, round 16). Within `r` metres of `at` (rest pose, his right is -x)
every far triangle in the plane of the largest one there, whose normals lie more than 50 degrees off its own face gets three corners of its own, with the normals of the near level on the same side of the same thing, or its own face's where there are none.
Afterwards: pack.py --check, relief.py --add, and look (bench.mjs rows=clay lod=1)."""
import os, sys
import numpy as np
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def facing(name, at, r, fix):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f); I = m.I.reshape(-1, 3).copy(); P = m.a['POSITION'].astype(float); N = m.a['NORMAL'][:, :3].astype(float); big = np.linalg.norm(N, axis=1, keepdims=True); N = N / (big + 1e-9)
    g = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-12; w = m.ex['whole']; n = I[w[0] // 3:sum(w) // 3]; tree = cKDTree(P[n].mean(1)); gn = g[w[0] // 3:sum(w) // 3]
    far = np.concatenate([np.arange(q[k][0] // 3, sum(q[k]) // 3) for q, k in m.ranges() if (q is m.ex['cutsLow'] and k != 'under') or k == 'wholeLow']); far = far[np.linalg.norm(P[I[far]].mean(1) - at, axis=1) < r]
    a = np.linalg.norm(np.cross(P[I[far, 1]] - P[I[far, 0]], P[I[far, 2]] - P[I[far, 0]]), axis=1); top = far[a.argmax()]; far = far[(abs(g[far] @ g[top]) > .9) & (abs((P[I[far]].mean(1) - P[I[top, 0]]) @ g[top]) < .012)]          # the thing itself is flat: its largest triangle gives the plane, the cloth beside it is left alone
    bad = far[(np.einsum('tcx,tx->tc', N[I[far]], g[far]) < .64).any(1)]; print(f'{name:26} {len(bad)} of {len(far)} far triangles there have a normal more than 50 degrees off their face')
    if not fix or not len(bad): return
    out = np.zeros((len(bad), 3, 3))
    for i, t in enumerate(bad):
        for c in range(3):
            p = P[I[t, c]]; k = np.array(tree.query_ball_point(p, .025), int); k = k[gn[k] @ g[t] > .5] if len(k) else k; v = gn[k].mean(0) if len(k) else g[t]; v = v + g[t] * .5; out[i, c] = v / np.linalg.norm(v)
    flat = I[bad].ravel(); new = {x: a[flat].copy() for x, a in m.a.items()}; D = m.a['NORMAL']; s = np.median(big); v = out.reshape(-1, 3) * s; new['NORMAL'][:, :3] = (np.round(v) if D.dtype.kind != 'f' else v).astype(D.dtype)
    at0 = m.grow(new); I[bad] = np.arange(at0, at0 + len(flat)).reshape(-1, 3); m.I = I.ravel(); print('   written', m.save(f) // 1024, 'KB')


if __name__ == '__main__':
    K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a)
    for n in [a for a in sys.argv[1:] if '=' not in a and a[0] != '-']: facing(n, np.array([float(x) for x in K['at'].split(',')]), float(K.get('r', .10)), '--fix' in sys.argv)
