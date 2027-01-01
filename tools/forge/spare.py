"""A few triangles fewer in the near level of a suit, where they are least missed: python tools/forge/spare.py <suit model> <most> [piece=legs] [--fix]

For a suit that is a little over what paint.py allows (26,000) after pelvis.py has closed it. thin.py does this for bodies with plain levels; a suit has a whole and six pieces that share their points, and both must stay the same surface.
What whole and piece have in common is thinned with its rim and every seam of the paint held fast, and put back into both. No point is moved or made, so skin, paint and shade stay. The far level, the full thighs and cuts.under are not touched."""
import os, sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale, zones


def melt(V, F, more):
    """Points drawn into a neighbour, the flattest first, until `more` triangles are gone. A point on a rim, on a seam of paint or shade, or whose going would turn a triangle over stays. Returns the triangles and the worst step in metres."""
    F = F.copy(); _, w = np.unique(np.round(V[F.ravel()], 5), axis=0, return_inverse=True); w = w.ravel(); lone = np.zeros(len(V), int); u = np.unique(np.stack([w, F.ravel()], 1), axis=0); many = np.bincount(u[:, 0]); lone[u[:, 1]] = many[u[:, 0]]; worst = 0
    while more > 0:
        E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); e, c = np.unique(E, axis=0, return_counts=True); rim = np.zeros(len(V), bool); rim[e[c != 2].ravel()] = True; at = {}
        for i, t in enumerate(F):
            for v in t: at.setdefault(v, []).append(i)
        best = []
        for v, T in at.items():
            if rim[v] or lone[v] != 1: continue
            T = F[T]; X = V[T]; n0 = np.cross(X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]); m0 = n0 / (np.linalg.norm(n0, axis=1, keepdims=True) + 1e-12); top = (9, 0)
            for q in set(T.ravel()) - {v}:
                R = T[~(T == q).any(1)]; old = m0[~(T == q).any(1)]; Y = V[np.where(R == v, q, R)]; n1 = np.cross(Y[:, 1] - Y[:, 0], Y[:, 2] - Y[:, 0]); m1 = n1 / (np.linalg.norm(n1, axis=1, keepdims=True) + 1e-12)
                if len(R) < 1 or len(T) - len(R) != 2 or ((m1 * old).sum(1) < .8).any(): continue
                top = min(top, (float(np.abs(((V[v] - Y[:, 0]) * m1).sum(1)).min() + np.abs(m0 @ (V[q] - V[v])).max()), q))
            if top[0] < 9: best.append((*top, v))
        best.sort(); busy = set(); to = np.arange(len(V)); did = 0
        for d, q, v in best[:max(40, len(best) // 6)]:
            ring = set(F[at[v]].ravel())
            if more <= 0 or ring & busy: continue
            busy |= ring; to[v] = q; more -= 2; did += 1; worst = max(worst, d)
        if not did: break
        F = to[F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    return F, worst


def spare(name, most, piece, fix):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); W = s.tri(s.X['whole']); P = {k: s.tri(r) for k, r in s.X['cuts'].items()}; code = lambda F: {tuple(t) for t in np.sort(F, 1).tolist()}; n = s.X.get('thighs', 0); more = len(W) - most
    if more <= 0: print(f'{name}: {len(W)} triangles, nothing to do'); return
    full = code(W[-n:]) if n else set(); mine = code(P[piece]) - full; k = np.array([tuple(t) in mine for t in np.sort(W, 1).tolist()]); F = W[k]; both = code(F); rest = P[piece][[tuple(t) not in both for t in np.sort(P[piece], 1).tolist()]]; N, worst = melt(s.V, F, more)
    print(f'{name}: {piece} {len(F)} -> {len(N)}, whole {len(W)} -> {len(W) - len(F) + len(N)}; surface {zones.area(s.V, F).sum() * 1e4:.0f} -> {zones.area(s.V, N).sum() * 1e4:.0f} cm2; the worst step {worst * 1000:.1f} mm')
    if fix: P[piece] = np.concatenate([N, rest]); hale.save(s, {'cuts': (np.concatenate([N, W[~k]]), P), 'cutsLow': (s.tri(s.X['wholeLow']), {q: s.tri(r) for q, r in s.X['cutsLow'].items()})}, p); print('  written')


if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if a[0] != '-' and '=' not in a]; K = dict(a.split('=', 1) for a in sys.argv[1:] if '=' in a); spare(A[0], int(A[1]), K.get('piece', 'legs'), '--fix' in sys.argv)
