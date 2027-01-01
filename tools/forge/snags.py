"""Cloth that is caught on the leg, freed: python tools/forge/snags.py <class>... [--fix] [at=.80] [pull=3] [long=10] [lone=14] [loose=60] [wire=1]

Where a torn hem was modelled against a shin guard the two share points, and points of the guard hung partly on the skirt. Standing one sees nothing; in a fall the cloth flies and the leg does not, and a triangle of a centimetre is drawn out to thirty: loops and specks against the sky (the artist,
round 15, Lancer). Here every point of the leggings and boots below at= (in parts of the height of the hip joints) goes wholly with the leg or wholly with the cloth, whichever it mostly does; then the hero is laid through his falls, his leap and his blows by the game's own rig (falls.mjs),
and what is still drawn out to more than pull= times its length and more than long= centimetres between leg and cloth is cut, near and far, in the whole and in its piece. Cloth that only swings with cloth is left alone.
Also goes what then stands alone in the air: triangles of the leggings with less than lone= square centimetres of anything within 4 cm of them (never the plates of knee and calf; at 27 plates had holes and the tail had slits: look at rows=clay before and after), and, with wire=1, every long thin triangle of cloth with a free edge (the far level had some of 20 cm), and pieces of fewer than loose= triangles that hang on nothing and come 2.8 cm away from everything. Afterwards: scraps.py (what has lost its hold), tools/tests/skins.py, and a look at die."""
import json, os, subprocess, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
import zones
edges = lambda X: np.stack([np.linalg.norm(X[:, a] - X[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 1)


def posed(c):
    f = f'.lab/out/falls_{c}'; os.makedirs('.lab/out', exist_ok=True); r = subprocess.run(['node', '--no-warnings', 'tools/forge/falls.mjs', c, f, 'every=.07'], capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr[-500:])
    L = json.load(open(f + '.json')); B = np.fromfile(f + '.bin', 'f4').reshape(len(L), -1, 3); os.remove(f + '.bin'); return L, B


def slivers(s, F, long=.08, wide=.03):
    """Triangles of cloth or thigh that are long, narrow and have a free edge: wires, one after the other until none is left."""
    _, inv = np.unique(np.round(s.V, 4), axis=0, return_inverse=True); g = inv.ravel()[F]; V = s.V[F]; e = edges(V); width = np.linalg.norm(np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]), axis=1) / np.maximum(e.max(1), 1e-9); top = s.W[F].mean(1).argmax(1); mine = np.array([b[:2] == 'sk' or b[:5] == 'thigh' for b in s.bn])[top] & (V[:, :, 1].max(1) < s.at['hips'][1]); thin = mine & (e.max(1) > long) & (width < wide * np.clip(e.max(1) / .2, .35, 1)); gone = np.zeros(len(F), bool)
    for _ in range(4):
        k = np.flatnonzero(~gone); E = np.sort(np.stack([g[k][:, [0, 1]], g[k][:, [1, 2]], g[k][:, [2, 0]]], 1), 2).reshape(-1, 2); _, i, n = np.unique(E, axis=0, return_inverse=True, return_counts=True); free = (n[i.ravel()].reshape(-1, 3) == 1).any(1); new = k[free & thin[k]]
        if not len(new): break
        gone[new] = True
    return gone


def alone(s, B, P, lone, loose):
    """Which triangles of the leggings stand in the air by themselves in one of these moments, and which small pieces hang on nothing."""
    F = P['legs']; W = np.concatenate([f for k, f in P.items() if k in ('legs', 'boots', 'under', 'chest', 'gloves')]); low = np.full(len(F), 1e9); hip = s.V[F][:, :, 1].max(1) < s.at['hips'][1]
    _, inv = np.unique(np.round(s.V, 4), axis=0, return_inverse=True); g = inv.ravel()[F]; n = inv.max() + 1; isl = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (n, n)), directed=False)[1][g[:, 0]]; cnt = np.bincount(isl); far = np.zeros(len(cnt)); small = [i for i in np.flatnonzero((cnt > 0) & (cnt < loose))]; U = np.unique(P['under'])
    for X in B:
        a = zones.area(X, W) * 1e4; N = cKDTree(X[W].mean(1)).query_ball_point(X[F].mean(1), .04, workers=2); low = np.minimum(low, [a[i].sum() for i in N])
        for i in small: far[i] = max(far[i], np.median(cKDTree(np.r_[X[U], X[np.unique(F[isl != i])]]).query(X[np.unique(F[isl == i])])[0]))
    metal = s.W[F].mean(1)[:, [i for i, b in enumerate(s.bn) if b.startswith('shin')]].sum(1) > .2
    return hip & ~metal & (low < lone), hip & (far[isl] > .028)


def free(c, fix, at, pull, long, lone, loose, wire):
    n = next(x for x in hale.suits() if x.rsplit('_', 1)[0] == c); p = f'assets/models/{n}.glb'; keep = open(p, 'rb').read(); s = hale.Suit(p, n)
    try:
        sk = np.array([b.startswith('sk') for b in s.bn]); leg = np.array([b[:-1] in ('thigh', 'shin', 'foot', 'toe') for b in s.bn]); v = np.unique(np.concatenate([s.tri(s.X[k][q]).ravel() for k in ('cuts', 'cutsLow') for q in ('legs', 'boots')])); a, b = s.W[v][:, sk].sum(1), s.W[v][:, leg].sum(1); low = s.V[v][:, 1] < at * s.at['hips'][1]; m = low & (a > .02) & (b > .02); cloth = a > b
        w = s.W[v].copy(); w[np.ix_(m & cloth, leg)] = 0; w[np.ix_(m & ~cloth, sk)] = 0; w[m] /= w[m].sum(1, keepdims=True); s.W[v] = w; s.turned = np.zeros(s.n0, bool); s.turned[v[m]] = True; print(f'{c}: {int(m.sum())} points below {at * s.at["hips"][1] * 100:.0f} cm hung on leg and cloth at once, {int((m & cloth).sum())} are cloth now and {int((m & ~cloth).sum())} leg')
        same = {k: (s.tri(s.X[q]), {x: s.tri(r) for x, r in s.X[k].items()}) for k, q in (('cuts', 'whole'), ('cutsLow', 'wholeLow'))}; hale.save(s, same, p); L, B = posed(c); s = hale.Suit(p, n)
        if B.shape[1] != len(s.V): raise RuntimeError('the game has another body than the file')
        lists = {}
        for k, q in (('cuts', 'whole'), ('cutsLow', 'wholeLow')):
            F = s.tri(s.X[q]); P = {x: s.tri(r) for x, r in s.X[k].items()}; W3 = s.W[F][:, :, sk].sum(2); mixed = (W3.max(1) - W3.min(1) > .3) & (s.V[F][:, :, 1].max(1) < s.at['hips'][1]); r = np.maximum(edges(s.V[F]), .008); bad = np.zeros(len(F), bool); worst = 0
            for X in B: e = edges(X[F]); g = mixed & ((e / r > pull) & (e > long / 100)).any(1); bad |= g; worst = max(worst, e[mixed].max() if mixed.any() else 0)
            print(f'  {q:8} {int(mixed.sum())} triangles join leg and cloth, {int(bad.sum())} are drawn out (the longest to {worst * 100:.0f} cm)')
            if lone: a, b = alone(s, B[::2], P, lone, loose); g = a | b; print(f'  {q:8} {int(a.sum())} triangles stand alone in the air, {int(b.sum())} are of loose pieces'); bad |= (cKDTree(s.V[P['legs'][g]].mean(1)).query(s.V[F].mean(1))[0] < 2e-4) if g.any() else False
            if wire:
                g = slivers(s, F); print(f'  {q:8} {int(g.sum())} wires'); bad |= g
                for x in ('legs',): h = slivers(s, P[x]); P[x] = P[x][~h]
            if bad.any(): T = cKDTree(s.V[F[bad]].mean(1)); P = {x: f if x == 'under' or not len(f) else f[T.query(s.V[f].mean(1))[0] > 2e-4] for x, f in P.items()}
            lists[k] = F[~bad], P
        if fix: hale.save(s, lists, p); print('  written')
    finally:
        if not fix: open(p, 'wb').write(keep)


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for c in [a for a in A if a[0] != '-' and '=' not in a]: free(c, '--fix' in A, float(K.get('at', .8)), float(K.get('pull', 3)), float(K.get('long', 10)), float(K.get('lone', 14)), int(K.get('loose', 60)), K.get('wire') == '1')
