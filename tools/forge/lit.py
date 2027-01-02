"""The far level of a feathered or scaled skirt, lit like the near one: python tools/forge/lit.py <model> [from=.50] [to=1.02] [near=.035] [wide=1] [--fix]

Made coarser, a skirt of scales keeps some of its old points with their old normals, and many of those belonged to the underside of a scale: on phones the Dragon Knight's skirt stood there nearly black where the near one is red (artist and technical lead, rounds 14 and 15).
Here every point of the far level between from= and to= (metres high) that lies on a triangle looking outwards gets the mean normal of what the near level shows within near= of it. Only the far level gets such points, of its own; the near one and every outline stay as they are. Once only. wide=1: not only what hangs on skirt bones and thighs but cape, sleeves and waist as well (the Wizard's coat, round 16; then give to=1.6); head, hands and boots never."""
import sys, pathlib
sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parents[1] / 'rig')]
import numpy as np, hale
from scipy.spatial import cKDTree


def face(V, F): n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); a = np.linalg.norm(n, axis=1); return n / (a[:, None] + 1e-12), a, V[F].mean(1)


def run(name, lo, hi, r, fix, wide=False, soft=2., thr=.9):
    p = f'assets/models/{name}.glb'; s = hale.Suit(p, name); V = s.V; N = s.A['NORMAL'].astype(float); X = s.X; c0 = np.array([0, 0, s.at['hips'][2]]); hang = np.array([b[:2] == 'sk' or b[:5] == 'thigh' or wide and b[:4] in ('hips', 'spin', 'ches', 'clav', 'armL', 'armR', 'fore', 'shin') for b in s.bn])
    if X.get('lit'): print(f'{name}: lit already'); return
    def outward(F): n, a, c = face(V, F); d = (c - c0) * (1, 0, 1); return n, a, c, ((n * d).sum(1) > 0) & (c[:, 1] > lo) & (c[:, 1] < hi) & hang[s.W[F].mean(1).argmax(1)]
    F = s.tri(X['whole']); n, a, c, o = outward(F); co = c[o]; no = n[o]; T = cKDTree(c[o]); nn = (N[F[o]].mean(1) * (1 - .5) / 127 + n[o] * .5) * a[o][:, None]; twin = {}; seen = 0
    def near(p, q, f):          # a soft mean, and only of what looks roughly where this point's own triangles look: one side of a fold does not iron out the other
        q = np.array(q); d2 = ((co[q] - p) ** 2).sum(1); w = np.exp(-d2 / (2 * (r * .45) ** 2)) * np.clip(no[q] @ f, 0, 1) ** soft; return (nn[q] * w[:, None]).sum(0)
    def own(F):
        nonlocal seen; G = F.copy(); fn, fa, _, m = outward(F); own_n = np.zeros(V.shape)
        for k in range(3): np.add.at(own_n, F[m][:, k], fn[m] * fa[m][:, None])
        for v in np.unique(F[m]):
            q = T.query_ball_point(V[v], r)
            if not q: continue
            z = near(V[v], q, own_n[v] / (np.linalg.norm(own_n[v]) + 1e-12)) if wide else nn[q].sum(0); l = np.linalg.norm(z)
            if l < 1e-9: continue
            z /= l; seen += 1
            if z @ N[v] / 127 > (thr if wide else .8): continue
            if v not in twin:
                twin[v] = len(V) + len(s.new['POSITION'])
                for k in s.new: s.new[k].append(np.round(z * 127) if k == 'NORMAL' else np.asarray(V[v] if k == 'POSITION' else s.A[k][v], float).ravel())
        for i in np.where(m)[0]: G[i] = [twin.get(v, v) for v in F[i]]
        return G
    L = {'cuts': (F, {k: s.tri(q) for k, q in X['cuts'].items()}), 'cutsLow': (own(s.tri(X['wholeLow'])), {k: own(s.tri(q)) if k == 'legs' or wide and k in ('chest', 'shoulders', 'back', 'mantle') else s.tri(q) for k, q in X['cutsLow'].items()})}
    print(f'{name}: {len(twin)} of {seen} looked at get a normal of their own')
    if fix: X['lit'] = len(twin); hale.save(s, L, p); print('  written')


if __name__ == '__main__':
    A = sys.argv[1:]; K = dict(a.split('=', 1) for a in A if '=' in a)
    for n in [a for a in A if a[0] != '-' and '=' not in a]: run(n, float(K.get('from', .50)), float(K.get('to', 1.02)), float(K.get('near', .035)), '--fix' in A, K.get('wide') == '1', float(K.get('soft', 2)), float(K.get('thr', .9)))
