"""Three cures for a shoulder, on the finished model: a cape that is torn into streaks when the arm goes away under it, a muscle that was modelled with a shelf, and plates that end in torn scraps.

    python tools/rig/shoulders.py paladin_pilgrim barbarian_pitborn ninja_shadow [from=folder] [to=folder]        # from=: takes the model from there (for a suit in fingerbook.py: the one that has its new fingers)

  cloth   over so many rings of the mesh the share of the arm is evened out where the cape lies on back and shoulder, and on the back panel the arm has no more than CAP of it: what stretched over three centimetres and showed as smears gives over fifteen
  flesh   the skin round the ledge under the shoulder muscle is drawn smooth, and its normals with it
  tuck    the plates of an arm run on past their bright rim into ragged scraps that stand off the skin: the scraps go under the skin and the rim is the edge
RUN IT ONCE, on a model that has not had it."""
import os, sys, numpy as np
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fingers import Model, ROOT, ease
import io
from PIL import Image


def graph(m):
    """Which places of the skin are neighbours: points in the same place are one."""
    P = m.a['POSITION']; _, inv = np.unique(np.round(P / 2e-4).astype(np.int64), axis=0, return_inverse=True); inv = inv.ravel(); a, c = m.ex['whole']; g = inv[m.I[a:a + c].reshape(-1, 3)]; n = inv.max() + 1; r, q = np.r_[g[:, 0], g[:, 1], g[:, 2]], np.r_[g[:, 1], g[:, 2], g[:, 0]]
    A = coo_matrix((np.ones(len(r) * 2), (np.r_[r, q], np.r_[q, r])), (n, n)).tocsr(); A.data[:] = 1; d = np.asarray(A.sum(1)).ravel(); Q = mean(P, inv, n); live = np.where(d > 0)[0]; lone = np.where(d == 0)[0]; to = np.arange(n); to[lone] = live[cKDTree(Q[live]).query(Q[lone])[1]]          # points only the far distance uses do as the nearest near one does
    return inv, n, diags(1 / np.maximum(d, 1)) @ A, to


def colour(m): T = np.asarray(Image.open(io.BytesIO(m.pics[0])).convert('RGB')).astype(float); U = m.uv(); return T[np.clip((U[:, 1] * T.shape[0]).astype(int), 0, T.shape[0] - 1), np.clip((U[:, 0] * T.shape[1]).astype(int), 0, T.shape[1] - 1)]


def mean(v, inv, n): c = np.bincount(inv, minlength=n); v = np.asarray(v, float); return np.stack([np.bincount(inv, v[:, i], n) for i in range(v.shape[1])], 1) / np.maximum(c, 1)[:, None] if v.ndim > 1 else np.bincount(inv, v, n) / np.maximum(c, 1)


def cloth(m, s, rings=14, cap=.35, reach=.30, tone=None):
    P = m.a['POSITION'].astype(float); X = m.X['arm' + s]; g = 1 if s == 'L' else -1; inv, n, A, to = graph(m); w = np.zeros((len(P), len(m.names))); np.add.at(w, (np.arange(len(P))[:, None], m.a['JOINTS_0']), m.a['WEIGHTS_0'] / 255.); c = colour(m); W = mean(w, inv, n); Q = mean(P, inv, n); K = mean(c, inv, n); arm = [m.names.index(k + s) for k in ('arm', 'fore')]
    here = tone(K, Q - X, g) * (1 - ease(np.linalg.norm(Q - X, axis=1), reach * .8, reach))
    for _ in range(3): here = np.minimum(1, .5 * here + .5 * (A @ here)) * (here > 0)
    W1 = W.copy()
    for _ in range(rings):
        B = A @ W1; W1 = W1 + here[:, None] * .7 * (B - W1)
        over = np.maximum(0, W1[:, arm].sum(1) - cap(Q - X, g)) * here; share = over / np.maximum(W1[:, arm].sum(1), 1e-9); lost = W1[:, arm] * share[:, None]; W1[:, arm] -= lost; W1[:, m.names.index('chest')] += lost.sum(1) * .6; W1[:, m.names.index('clav' + s)] += lost.sum(1) * .4
    W1 = W + (W1 - W)[to]; new = w + (W1 - W)[inv]; new[new < 0] = 0; touched = np.abs(W1 - W).max(1)[inv] > .004; i4 = np.argsort(-new, 1)[:, :4]; w4 = np.take_along_axis(new, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0; m.a['JOINTS_0'][touched] = i4[touched]; m.a['WEIGHTS_0'][touched] = q[touched]; print(f'  {s}: {int(touched.sum())} points of the cloth hung anew')


def flesh(m, s, where, rounds=6, force=.55):
    P = m.a['POSITION'].astype(float); X = m.X['arm' + s]; g = 1 if s == 'L' else -1; inv, n, A, to = graph(m); Q = mean(P, inv, n); K = mean(colour(m), inv, n); here = where(K, Q - X, g)
    for _ in range(2): here = .5 * here + .5 * (A @ here)
    Q1 = Q.copy()
    for _ in range(rounds): Q1 += here[:, None] * force * (A @ Q1 - Q1); Q1 -= here[:, None] * force * .55 * (A @ Q1 - Q1)          # smooth, and out again, so that the muscle does not waste away
    Q1 = Q + (Q1 - Q)[to]; here = here[to]; m.a['POSITION'] = (P + (Q1 - Q)[inv]).astype(np.float32); a, c = m.ex['whole']; F = m.I[a:a + c].reshape(-1, 3); X3 = m.a['POSITION'].astype(float); f = np.cross(X3[F[:, 1]] - X3[F[:, 0]], X3[F[:, 2]] - X3[F[:, 0]]); N = np.zeros((n, 3))
    for i in range(3): np.add.at(N, inv[F[:, i]], f)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); N = N[to]; k = np.clip(here * 1.5, 0, 1)[inv][:, None]; o = m.a['NORMAL'] / 127.; new = o * (1 - k) + N[inv] * k; new /= np.maximum(np.linalg.norm(new, axis=1, keepdims=True), 1e-9); on = (k[:, 0] > .02) & (np.abs(o).sum(1) > 0); m.a['NORMAL'][on] = np.round(new[on] * 127)
    t = m.a['TANGENT'][:, :3] / 127.; t = t - new * (t * new).sum(1, keepdims=True); t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9); m.a['TANGENT'][on, :3] = np.round(t[on] * 127); print(f'  {s}: {int(on.sum())} points of the skin smoothed, furthest {np.linalg.norm(Q1 - Q, axis=1).max() * 1000:.0f} mm')


def tuck(m, tiers):
    """tiers: (height of the plate's middle, how far its scrap reaches from the inner end in front, behind, how deep it goes)"""
    P = m.a['POSITION'].astype(float); _, inv = np.unique(np.round(P / 2e-4).astype(np.int64), axis=0, return_inverse=True); g = inv.ravel()[m.I.reshape(-1, 3)]; n = g.max() + 1; C = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (n, n)), directed=False)[1][inv.ravel()]; Q = P.copy()
    for s, side in (('L', 1), ('R', -1)):
        arm = m.share(['arm' + s])
        for k in np.unique(C[(arm > .8) & (P[:, 0] * side > .15)]):
            q = np.where(C == k)[0]; size = np.ptp(P[q], axis=0)
            if len(q) < 12 or arm[q].mean() < .9 or not (.05 < size[1] < .12 and .09 < size[2] and size[0] < .11): continue
            _, front, back, deep = min(tiers, key=lambda t: abs(t[0] - P[q, 1].mean())); mid = (P[q, 2].min() + P[q, 2].max()) / 2
            for f, wide in ((1, front), (-1, back)): h = q[(P[q, 2] - mid) * f > .02]; x = P[h, 0] * side; Q[h, 2] -= f * deep * ease(x.min() + wide - x, 0, .004)
            print(f'  {s}: a plate of {len(q)} points at {P[q, 1].mean():.2f} m')
    m.a['POSITION'] = Q.astype(np.float32)


cream = lambda K, D, g: ((K.sum(1) > 250) & (K[:, 0] - K[:, 2] > 26) & (D[:, 2] < .05)).astype(float)
bare = lambda K, D, g: ((K[:, 0] - K[:, 2] > 40) & (K.sum(1) > 230) & (D[:, 1] > -.30) & (D[:, 1] < .06) & (np.linalg.norm(D, axis=1) < .27)).astype(float)
CURES = {'paladin_pilgrim': lambda m: cloth(m, 'L', cap=lambda D, g: .35 + .65 * ease(D[:, 0] * g - .55 * np.minimum(0, D[:, 2] + .02) * -1, -.02, .07), tone=cream),
         'barbarian_pitborn': lambda m: [flesh(m, s, bare) for s in 'RL'],
         'ninja_shadow': lambda m: tuck(m, [(1.415, .010, .016, .012), (1.375, .017, .023, .022), (1.345, .015, .015, .022)])}

if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a); D = os.path.join(ROOT, 'assets', 'models')
    for n in [a for a in A if '=' not in a]: print(n); m = Model(os.path.join(K.get('from', D), n + '.glb')); CURES[n](m); m.save(os.path.join(K.get('to', D), n + '.glb'))
