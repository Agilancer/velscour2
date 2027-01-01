"""afloat.py [classes] [least=20]: what floats beside a hero in mixed gear. Every class is dressed in eight mixes that show every piece of every suit once
(the same as tools/review/mixes.js), and whatever touches nothing else within a finger's breadth is listed: whose it is, how big, where. Nothing listed: nothing floats."""
import sys, re, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parents[1] / d) for d in ('forge', 'rig')]
import numpy as np, hale, zones
from concurrent.futures import ProcessPoolExecutor
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
CELL = .01
SLOTS = ('helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots')


def suits():
    t = open('src/data/items.js', encoding='utf8').read(); all = hale.suits(); out = {}
    for n in all: out.setdefault(n.rsplit('_', 1)[0], []).append(n.rsplit('_', 1)[1])
    at = lambda c, n: t.find(f"'{n}'", t.find('SUITS')) if f"'{n}'" in t else t.find(n, t.find('SUITS'))
    return {c: sorted(L, key=lambda n: at(c, n)) for c, L in out.items()}


def points(V, F):
    """Points all over the triangles, never more than a centimetre apart or so."""
    a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; P = [(a + b + c) / 3]; I = [np.arange(len(F))]; e = np.maximum.reduce([np.linalg.norm(a - b, axis=1), np.linalg.norm(b - c, axis=1), np.linalg.norm(c - a, axis=1)])
    for lo, hi, n in ((0, .02, 1), (.02, .05, 3), (.05, .12, 7), (.12, 9, 14)):
        k = np.where((e >= lo) & (e < hi))[0]
        for i in range(n + 1):
            for j in range(n + 1 - i): u, v = i / n, j / n; P.append(a[k] * (1 - u - v) + b[k] * u + c[k] * v); I.append(k)
    return np.concatenate(P), np.concatenate(I)


def one(c, L, least):
    R = L[1:]; out = []; got = {}; B = 512; near = [x * B * B + y * B + z for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1) if (x, y, z) > (0, 0, 0)]
    for n in R:
        s = hale.Suit(f'assets/models/{c}_{n}.glb', n)
        for k in SLOTS: F = s.tri(s.X['cuts'][k]); P, I = points(s.V, F); K = (np.floor(P / CELL).astype(np.int64) + B // 2) @ np.array([B * B, B, 1]); u = np.unique(np.stack([K, I], 1), axis=0); got[n, k] = u[:, 0], u[:, 1], zones.area(s.V, F)
    for m in range(8):
        W = [(R[(m + 3 * j) % 8], k) for j, k in enumerate(SLOTS)]; K = np.concatenate([got[w][0] for w in W]); base = np.cumsum([0] + [len(got[w][2]) for w in W]); T = np.concatenate([got[w][1] + base[i] for i, w in enumerate(W)]); A = np.concatenate([got[w][2] for w in W])
        cell, ci = np.unique(K, return_inverse=True); N = len(cell); i, j = [ci], [T + N]                       # a triangle holds its own cells together, and a cell its twenty-six neighbours
        for d in near: q = np.searchsorted(cell, cell + d); ok = (q < N); ok[ok] = cell[q[ok]] == cell[ok] + d; i.append(np.where(ok)[0]); j.append(q[ok])
        i, j = np.concatenate(i), np.concatenate(j); g = connected_components(coo_matrix((np.ones(len(i), np.int8), (i, j)), shape=(N + len(A),) * 2), directed=False)[1]; gt = g[N:]; w = np.bincount(gt, A, minlength=g.max() + 1); big = w.argmax()
        xyz = (np.stack([cell // (B * B), cell // B % B, cell % B], 1) - B // 2 + .5) * CELL; rest = cKDTree(xyz[g[:N] == big])
        for q in np.where(w * 1e4 >= least)[0]:
            if q == big: continue
            x = xyz[g[:N] == q]; who = sorted({W[np.searchsorted(base, t, 'right') - 1] for t in np.where(gt == q)[0]}); out.append((w[q], f"{c} mix{m} {'+'.join(n + ':' + k for n, k in who)} {w[q] * 1e4:.0f} cm2 at x {x[:, 0].mean():+.2f} y {x[:, 1].mean():.2f} z {x[:, 2].mean():+.2f}, {rest.query(x)[0].min() * 100:.0f} cm from anything"))
    return [t for _, t in sorted(out, reverse=True)]


if __name__ == '__main__':
    o = dict(a.split('=') for a in sys.argv[1:] if '=' in a); pick = [a for a in sys.argv[1:] if '=' not in a]; L = suits(); n = 0
    with ProcessPoolExecutor(7) as p:
        for r in [p.submit(one, c, l, float(o.get('least', 20))) for c, l in L.items() if not pick or c in pick]:
            for t in r.result(): print(t); n += 1
    print(n, 'things float'); sys.exit(1 if n else 0)
