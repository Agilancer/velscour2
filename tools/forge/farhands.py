#!/usr/bin/env python3
"""Whole fingers on a phone: python tools/forge/farhands.py <suit ...> [--fix]        the far level's hands are taken from the near level; without --fix it only counts

Thinned to 150 triangles each a hand was a wedge with torn fingers (Slime Lord, Wizard, Bard: round 16). The near hand has some 400. Far triangles that hang on hand and fingers go, the near ones come, with one row more at the wrist, so that no gap opens under the sleeve.
Costs some 500 triangles a figure. Gloves that are shells of their own: cuff.py. Afterwards: pack.py --check, relief.py --add, and look (bench.mjs rows=grips lod=1)."""
import os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools/rig')]
from fingers import Model


def hands(name, fix):
    f = os.path.join(ROOT, 'assets/models', name + '.glb'); m = Model(f); I = m.I.reshape(-1, 3); R = m.ranges(); parts = {(id(d), k): I[d[k][0] // 3:sum(d[k]) // 3] for d, k in R}; h = m.share([n for n in m.names if n[:4] in ('hand', 'fing', 'tipL', 'tipR')]); C, L = m.ex['cuts'], m.ex['cutsLow']
    if m.ex.get('farhands'): print(name, 'has been here'); return
    for (a, k), (b, l) in (((C, 'gloves'), (L, 'gloves')), ((m.ex, 'whole'), (m.ex, 'wholeLow'))):
        N, F = parts[id(a), k], parts[id(b), l]; go, come = (h[F] > .5).all(1), (h[N] > .5).any(1); parts[id(b), l] = np.concatenate([F[~go], N[come]]); print(f'{name:26} {l}: {go.sum()} go, {come.sum()} come, {len(parts[id(b), l])} in all')
    if fix:
        at = 0
        for d, k in R: n = parts[id(d), k].size; d[k] = [at, n]; at += n
        m.ex['farhands'] = 1; m.I = np.concatenate([parts[id(d), k].ravel() for d, k in R]); print('   written', m.save(f) // 1024, 'KB')


if __name__ == '__main__':
    for n in [a for a in sys.argv[1:] if a[0] != '-']: hands(n, '--fix' in sys.argv)
