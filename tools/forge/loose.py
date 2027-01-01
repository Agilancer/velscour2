"""loose.py <class ...> [--jobs N]: the last step after recast.py and under.py. Every class is dressed in eight mixes that show every piece of every suit once (the same as tools/review/mixes.js); what then touches nothing within a finger's
breadth is a rag and goes, if it is smaller than two hands, or is brought up to the body, if it is a thing (wings, keys, moons, rats on a pole). A whole boot, glove or helmet stays: his body under the gear holds it.
Only looking: python tools/tests/afloat.py"""
import os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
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


def near_(x, rest):
    """The way from what floats to the nearest thing that does not."""
    d, i = rest.query(x); k = d.argmin(); return rest.data[i[k]] - x[k]


def one(c, L, least):
    R = L[1:]; out = []; got = {}; B = 512; near = [x * B * B + y * B + z for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1) if (x, y, z) > (0, 0, 0)]
    for n in R:
        s = hale.Suit(f'assets/models/{c}_{n}.glb', n)
        for k in SLOTS: F = s.tri(s.X['cuts'][k]); P, I = points(s.V, F); K = (np.floor(P / CELL).astype(np.int64) + B // 2) @ np.array([B * B, B, 1]); u = np.unique(np.stack([K, I], 1), axis=0); got[n, k] = u[:, 0], u[:, 1], zones.area(s.V, F)
    s = hale.Suit(f'assets/models/{c}_{L[0]}.glb', L[0]); F = s.tri(s.X['cuts']['under']); P, I = points(s.V, F); K = (np.floor(P / CELL).astype(np.int64) + B // 2) @ np.array([B * B, B, 1]); u = np.unique(np.stack([K, I], 1), axis=0); got[L[0], 'under'] = u[:, 0], u[:, 1], zones.area(s.V, F)          # his body under the gear: a helmet stands on a neck
    for m in range(8):
        W = [(L[0], 'under')] + [(R[(m + 3 * j) % 8], k) for j, k in enumerate(SLOTS)]; K = np.concatenate([got[w][0] for w in W]); base = np.cumsum([0] + [len(got[w][2]) for w in W]); T = np.concatenate([got[w][1] + base[i] for i, w in enumerate(W)]); A = np.concatenate([got[w][2] for w in W])
        cell, ci = np.unique(K, return_inverse=True); N = len(cell); i, j = [ci], [T + N]                       # a triangle holds its own cells together, and a cell its twenty-six neighbours
        for d in near: q = np.searchsorted(cell, cell + d); ok = (q < N); ok[ok] = cell[q[ok]] == cell[ok] + d; i.append(np.where(ok)[0]); j.append(q[ok])
        i, j = np.concatenate(i), np.concatenate(j); g = connected_components(coo_matrix((np.ones(len(i), np.int8), (i, j)), shape=(N + len(A),) * 2), directed=False)[1]; gt = g[N:]; w = np.bincount(gt, A, minlength=g.max() + 1); big = w.argmax()
        xyz = (np.stack([cell // (B * B), cell // B % B, cell % B], 1) - B // 2 + .5) * CELL; rest = cKDTree(xyz[g[:N] == big])
        for q in np.where(w * 1e4 >= least)[0]:
            if q == big: continue
            x = xyz[g[:N] == q]; who = sorted({W[np.searchsorted(base, t, 'right') - 1] for t in np.where(gt == q)[0]}); out.append((w[q], [(W[i], np.where(gt == q)[0][(np.where(gt == q)[0] >= base[i]) & (np.where(gt == q)[0] < base[i + 1])] - base[i]) for i in range(len(W)) if ((np.where(gt == q)[0] >= base[i]) & (np.where(gt == q)[0] < base[i + 1])).any()], near_(x, rest), f"{c} mix{m} {'+'.join(n + ':' + k for n, k in who)} {w[q] * 1e4:.0f} cm2 at x {x[:, 0].mean():+.2f} y {x[:, 1].mean():.2f} z {x[:, 2].mean():+.2f}, {rest.query(x)[0].min() * 100:.0f} cm from anything"))
    return sorted(out, key=lambda o: -o[0])


THINGS = {'dragon_knight_whitewyrm', 'necromancer_skeletonkeys', 'arcane_sorcerer_ninemoons', 'arcane_sorcerer_stargazer', 'gunner_skyrockets', 'rogue_ratcatcher', 'lancer_lasttourney'}


def mend(c):
    """-> what was done. Twice, since what is brought up may bring something with it."""
    import recast
    L = suits()[c]; did = []
    for turn in range(3):
        todo = {}
        for a, parts, way, text in one(c, L, .5):
            for (n, k), T in parts:
                if k != 'under' and n != L[0] and (a < .07 or f'{c}_{n}' in THINGS): todo.setdefault(n, []).append((k, T, way, a))
        if not todo: break
        for n, W in todo.items():
            p = f'assets/models/{c}_{n}.glb'; s = hale.Suit(p, n); near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; off = {}; go = []
            for k, T, way, a in W:
                F = near[k][T]; P, _ = points(s.V, F)
                if f'{c}_{n}' in THINGS and a > .003: go.append((k, P, way * (1 + .008 / max(np.linalg.norm(way), 1e-6)))); did.append(f'{n} {k}: {a * 1e4:.0f} cm2 brought up by {np.linalg.norm(way) * 100:.0f} cm')
                else: off.setdefault(k, []).append((T, P)); did.append(f'{n} {k}: {a * 1e4:.0f} cm2 off')
            for k, O in off.items():
                gone = np.concatenate([t for t, _ in O]); tree = cKDTree(np.concatenate([p for _, p in O])); m = np.ones(len(near[k]), bool); m[gone] = False; keep = cKDTree(s.V[near[k][m]].mean(1)) if m.any() else None; x = s.V[far[k]].mean(1); d = tree.query(x)[0]; e = keep.query(x)[0] if keep else np.full(len(x), 9.); near[k] = near[k][m]; far[k] = far[k][~((d < .012) & (d < e))]
            for k, P, way in go: tree = cKDTree(P); recast.moved(s, (near, far), k, lambda Q: Q + (tree.query(Q)[0] < .007)[:, None] * way)
            hale.save(s, {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}, p)
    return did


if __name__ == '__main__':
    a = sys.argv[1:]; J = 1
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    with ProcessPoolExecutor(J) as p:
        for c, r in zip(a, p.map(mend, a)): print(c); print('\n'.join('  ' + x for x in r), flush=True)
