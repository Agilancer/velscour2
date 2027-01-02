#!/usr/bin/env python3
"""Can one look through a shield at the man behind it? Every shield and buckler seen straight from the front, near, middle and far: the share of it where nothing looks at the foe, or only the strap of its back.
   . tools/meshy/env.sh; $PY tools/tests/boards.py [name...] [most=2.5]      half a minute. The cure: tools/forge/board.py"""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'forge')]
from board import front
from stretch import Glb, OUT


def one(n):
    G = Glb(os.path.join(OUT, n + '.glb')); p = G.g['meshes'][0]['primitives'][0]; A = p['attributes']; V = G.view(A['POSITION']).astype(float); T = G.view(A['TEXCOORD_0'], True) / 65535; I = G.view(p['indices']).reshape(-1, 3).astype(int); ex = next(x['extras'] for x in G.g['nodes'] if 'lods' in x.get('extras', {})); T = T if 'back' in ex else T * .8
    return n, [(lambda r: 100 * r[0].sum() / r[1].sum())(front(V, I[a // 3:(a + c) // 3], T)) for a, c in ex['lods']]


if __name__ == '__main__':
    K = dict(a.split('=') for a in sys.argv[1:] if '=' in a); N = [a for a in sys.argv[1:] if '=' not in a] or sorted(os.path.basename(f)[:-4] for k in ('shield', 'buckler') for f in glob.glob(f'{OUT}/w_*_{k}.glb')); most = float(K.get('most', 2.5)); bad = 0
    with ProcessPoolExecutor(4) as X:
        for n, r in X.map(one, N): w = max(r) > most; bad += w; print(f"{'OPEN  ' if w else 'ok    '}{n:22s} {' / '.join(f'{x:.1f}' for x in r)} %")
    print(f'{len(N)} shields, {bad} one can look through'); sys.exit(bad > 0)
