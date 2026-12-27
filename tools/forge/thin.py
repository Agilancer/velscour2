"""Fewer triangles in the near level only, taken where they are wasted: python tools/forge/thin.py <name> <most> [bones=handL,handR]
For a body that is a little over what its kind may have (tools/tests/paint.py says so). Seams of the paint and open edges stay where they are; the far levels are not touched. Afterwards tools/forge/relief.py --add <name>."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from relod import opened, acc
from limb import write
from stretch import Glb, OUT


def thin(n, most, bones):
    import meshoptimizer as mo
    path = os.path.join(OUT, n + '.glb'); j, b = opened(path); p = j['meshes'][0]['primitives'][0]; at = {k: acc(j, b, i).copy() for k, i in p['attributes'].items()}; I = acc(j, b, p['indices']).reshape(-1).astype(np.uint32); R = next(x['extras'] for x in j['nodes'] if 'extras' in x)['lods']; seen = {}; L = []
    for r in R:
        if tuple(r) not in seen: seen[tuple(r)] = len(L); L.append(I[r[0]:r[0] + r[1]])
    F = L[0].reshape(-1, 3); F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; B = Glb(path).body(); on = np.isin(B['W'].argmax(1), [B['bn'].index(x) for x in bones]) if bones else np.ones(len(B['V']), bool); m = on[F].all(1); part = F[m].reshape(-1); goal = max(len(F[m]) - (len(F) - most), 0); V = np.ascontiguousarray(at['POSITION'].astype(np.float32)); out = np.zeros_like(part)
    k = mo.simplify(out, part, V, target_index_count=goal * 3, target_error=.02, options=1); L[0] = np.concatenate([F[~m], out[:k].reshape(-1, 3)]).reshape(-1); st = np.cumsum([0] + [len(x) for x in L]); lods = [[int(st[seen[tuple(r)]]), int(len(L[seen[tuple(r)]]))] for r in R]
    write(path, j, b, at, L, dict(lods=lods, tris=int(st[-1] // 3))); return f'{n}: near level {len(F)} -> {len(L[0]) // 3} triangles ({int(m.sum())} -> {k // 3} on {bones or "all of it"})'


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if '=' not in x]; k = dict(x.split('=') for x in sys.argv[1:] if '=' in x); print(thin(a[0], int(a[1]), k.get('bones', '').split(',') if k.get('bones') else []))
