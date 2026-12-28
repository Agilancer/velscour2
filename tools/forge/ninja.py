"""Builds the first suit of the Ninja from nothing but numbers: shape (ninja_shapes.py), skin on the bones, paint (ninja_paint.py). Costs nothing, may be run as often as one likes.

    py tools/forge/ninja.py cut [piece ...]      shapes -> tools/tests/out/ninja/<piece>.npz (fine nets); what has not changed is kept
    py tools/forge/ninja.py clay out.png         looks at them, uncoloured, through Blender
    py tools/forge/ninja.py build                thins and spreads them (Blender, no window), hangs them on the bones, paints, writes assets/models/ninja_shadow.glb

Needs a Python with numpy, scipy, Pillow, and Blender (BLENDER=path). From the old model only the bones, the two hands and the strip of face between the cloths are kept: tools/forge/source/ninja_old.npz."""
import hashlib, inspect, os, subprocess, sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'forge')]
import ninja_shapes as N
OUT = os.path.join(ROOT, 'tools', 'tests', 'out', 'ninja'); BLENDER = os.environ.get('BLENDER', r'C:\Program Files\Blender Foundation\Blender 5.2\blender.exe')


def net(f, lo, hi, h):
    """Surface nets: one point in every cell the skin passes through, a square across every edge."""
    lo = np.array(lo, float); n = np.ceil((np.array(hi) - lo) / h).astype(int) + 1; c = 4; m = n // c + 2                      # first coarse, then fine only where the skin is near
    G = [lo[i] + np.arange(m[i]) * h * c for i in range(3)]; q = np.stack(np.meshgrid(*G, indexing='ij'), -1).reshape(-1, 3).astype(np.float32); d = f(q).reshape(m); near = np.abs(d) < h * c * 2.6
    from scipy import ndimage as nd
    near = nd.binary_dilation(near, iterations=1); fine = np.repeat(np.repeat(np.repeat(near, c, 0), c, 1), c, 2)[:n[0], :n[1], :n[2]]; D = np.repeat(np.repeat(np.repeat(np.where(d > 0, 9, -9).astype(np.float32), c, 0), c, 1), c, 2)[:n[0], :n[1], :n[2]].copy(); ix = np.argwhere(fine)
    for a in range(0, len(ix), 400000): i = ix[a:a + 400000]; D[tuple(i.T)] = f((lo + i * h).astype(np.float32))
    s = D < 0; cell = np.zeros(np.array(D.shape) - 1, np.int32); P = np.zeros((*cell.shape, 3), np.float32); w = np.zeros(cell.shape, np.float32)
    C = [(a, b, e) for a in (0, 1) for b in (0, 1) for e in (0, 1)]; at = lambda o: D[o[0]:D.shape[0] - 1 + o[0], o[1]:D.shape[1] - 1 + o[1], o[2]:D.shape[2] - 1 + o[2]]
    for a in C:
        for k in range(3):
            if a[k]: continue
            b = list(a); b[k] = 1; u, v = at(a), at(b); x = (u < 0) != (v < 0); t = np.where(x, u / np.where(x, u - v, 1), 0)
            for i in range(3): P[..., i] += np.where(x, a[i] + (t if i == k else 0), 0)
            w += x
    on = w > 0; cell[:] = -1; cell[on] = np.arange(on.sum()); V = (P[on] / w[on][:, None] + np.argwhere(on)) * h + lo; F = []
    for k in range(3):
        i, j = [(1, 2), (2, 0), (0, 1)][k]; sl = [slice(1, -1)] * 3; sl[k] = slice(0, -1); u = D[tuple(sl)]; sl[k] = slice(1, None); v = D[tuple(sl)]; e = np.argwhere((u < 0) != (v < 0)); e[:, i] += 1; e[:, j] += 1; up = (D[tuple(e.T)] < 0)
        def c_(di, dj): g = e.copy(); g[:, i] -= di; g[:, j] -= dj; return cell[tuple(g.T)]
        q = np.stack([c_(1, 1), c_(0, 1), c_(0, 0), c_(1, 0)], 1); q[~up] = q[~up][:, ::-1]; F.append(q)
    F = np.concatenate(F); F = F[(F >= 0).all(1)]                                              # crumbs in the corners are left out
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    g = cc(coo_matrix((np.ones(3 * len(F)), (F[:, :3].ravel(), F[:, 1:].ravel())), (len(V),) * 2), directed=False)[1]; k = np.bincount(g); ok = (k > max(60, k.max() * .02))[g]; i = np.cumsum(ok) - 1; return V[ok], i[F[ok[F].all(1)]]


def grad(f, P, e=.0006):
    P = P.astype(np.float32); g = np.stack([f(P + e * np.eye(3, dtype=np.float32)[i]) - f(P - e * np.eye(3, dtype=np.float32)[i]) for i in range(3)], 1) / (2 * e); return g


def snap(f, P, n=4, most=.004):
    """Points onto the skin itself."""
    P = P.astype(np.float32); P0 = P.copy()
    for _ in range(n): g = grad(f, P); P = P - np.clip(f(P), -most, most)[:, None] * g / np.maximum((g * g).sum(1), .25)[:, None]
    far = np.linalg.norm(P - P0, axis=1) > most * 1.5; P[far] = P0[far]; return P


def one(n):
    f, h, *_ = N.PIECES[n]; lo, hi = N.box(n); V, F = net(f, lo, hi, h); np.savez(os.path.join(OUT, n + '.npz'), V=V.astype(np.float32), F=F); return n, len(V), V.min(0).round(3), V.max(0).round(3)


def cut(names=()):
    os.makedirs(OUT, exist_ok=True)
    with ProcessPoolExecutor(5) as ex:
        for r in ex.map(one, names or list(N.PIECES)): print(*r, flush=True)


def blender(script, *a): r = subprocess.run([BLENDER, '-b', '--factory-startup', '-P', os.path.join(ROOT, 'tools', 'forge', script), '--', *map(str, a)], capture_output=True, text=True); print('\n'.join(l for l in r.stdout.splitlines() if l.startswith('>'))); 'Traceback' in r.stdout + r.stderr and sys.exit((r.stdout + r.stderr)[-3000:])


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'cut': cut(a[1:])
    elif a[0] == 'clay': blender('ninja_blend.py', 'clay', OUT, a[1], *a[2:])
    elif a[0] == 'build': import ninja_build; ninja_build.main(a[1:])
