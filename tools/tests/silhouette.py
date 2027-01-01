"""What hangs in the air beside a hero in mixed gear, seen from eight sides while he walks and runs (his outline from behind is the one from the front, so four are drawn).
    python tools/tests/silhouette.py [class ...] [least=12] [far=2.5]      -> piece, how large (cm2), how far off (cm), how often of 32 looks, and where it lies in the suit at rest (x, y, z from and to). Threads under 1.5 cm do not count as a hold
    rungs=1: the other kind: thin strips of a skirt that run level from leg to leg under the hem, with air above and below (each end touches a leg, so the outline calls them held). Columns as above, far = how thick at most (cm), long=8 how long at least (cm)
    write=1: puts them on the list tools/forge/offcuts.json, which python tools/forge/loose.py <class ...> --last then takes off"""
import os, sys; sys.path.insert(0, 'tools/forge')
import numpy as np
from multiprocessing import Pool
from scipy import ndimage as N
PX = .0075
WORN = {'arcane_sorcerer_ninemoons chest': 'the moons hover', 'vampire_nativesoil chest': 'the coffin', 'dragoon_stormkite chest': 'the tail of the kite'}          # hangs free on purpose


def points(X):
    """Points all over the triangles, never more than a pixel apart, however large they are."""
    P, I = [], []; e = np.maximum.reduce([np.linalg.norm(X[:, a] - X[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))]); n = np.clip(np.ceil(e / PX).astype(int), 1, 260); n = np.where(n > 12, (n + 7) // 8 * 8, n)
    for k in np.unique(n):
        q = np.where(n == k)[0]; i, j = np.array([(i, j) for i in range(k + 1) for j in range(k + 1 - i)]).T / k; P.append((X[q, None, 0] * (1 - i - j)[None, :, None] + X[q, None, 1] * i[None, :, None] + X[q, None, 2] * j[None, :, None]).reshape(-1, 3)); I.append(np.repeat(q, len(i)))
    return np.concatenate(P), np.concatenate(I)


def note(new):
    import json; f = 'tools/forge/offcuts.json'; A = json.load(open(f)) if os.path.exists(f) else {}
    for s, D in new.items():
        for k, L in D.items(): A.setdefault(s, {})[k] = sorted(map(list, {tuple(x) for x in A.get(s, {}).get(k, []) + L}))
    open(f, 'w', newline='\n').write('{\n' + ',\n'.join(f' {json.dumps(s)}: {json.dumps(A[s])}' for s in sorted(A)) + '\n}\n')


def look(a):
    import hale, loose
    c, least, far = a; P = loose.poses(c); S = {}; H = {}
    for m, M in P.items():
        for D in M:
            W = list(D); V = np.concatenate([D[w] for w in W]); who = np.concatenate([np.full(len(D[w]), i) for i, w in enumerate(W)]); num = np.concatenate([np.arange(len(D[w])) for w in W]); p, t = points(V)
            for v in range(4):
                th = v * np.pi / 4; x = p[:, 0] * np.cos(th) + p[:, 2] * np.sin(th); i = ((p[:, 1] - p[:, 1].min()) / PX).astype(int) + 4; j = ((x - x.min()) / PX).astype(int) + 4; I = np.zeros((i.max() + 5, j.max() + 5), bool); I[i, j] = True; I = N.binary_closing(I, iterations=1)
                O = N.binary_opening(I, np.ones((2, 2)), iterations=1); L, n = N.label(O, np.ones((3, 3))); 
                if n < 2: continue
                A = np.bincount(L.ravel()); A[0] = 0; big = A.argmax(); d = N.distance_transform_edt(L != big) * PX * 100
                for q in np.where((A * PX * PX * 1e4 >= least) & (A < A[big] * .2))[0]:
                    y = d[L == q].min()
                    if y < far: continue
                    for o in np.unique(np.stack([who[t], num[t]], 1)[L[i, j] == q], axis=0): H.setdefault((W[o[0]], int(o[1])), []).append((y, A[q] * PX * PX * 1e4, m))
    out = []
    for w in sorted({k[0] for k in H}):
        s = S.setdefault(w[0], hale.Suit(f'assets/models/{c}_{w[0]}.glb', w[0])); F = s.tri(s.X['cuts'][w[1]]); T = np.array(sorted(k[1] for k in H if k[0] == w)); R = s.V[F[T]]; C = R.mean(1); near = np.linalg.norm(C[:, None] - C[None], axis=2) < .08
        from scipy.sparse.csgraph import connected_components; g = connected_components(near)[1]
        for q in range(g.max() + 1):
            K = T[g == q]; h = [e for k in K for e in H[w, int(k)]]; lo, hi = R[g == q].reshape(-1, 3).min(0), R[g == q].reshape(-1, 3).max(0)
            out.append((w, max(e[1] for e in h), max(e[0] for e in h), max(len(H[w, int(k)]) for k in K), len(K), sorted({e[2] for e in h}), lo.round(2).tolist(), hi.round(2).tolist(), C[g == q].round(4).tolist()))
    return c, sorted(out, key=lambda e: -e[1] * e[3])

def rung(a):
    """Air shut in above, a thin strip, air below: what the strip is made of."""
    import hale, loose
    c, least, thick = a; P = loose.poses(c); H = {}
    for m, M in P.items():
        for D in M:
            W = [w for w in D if w[1] != 'under']; V = np.concatenate([D[w] for w in W]); who = np.concatenate([np.full(len(D[w]), i) for i, w in enumerate(W)]); num = np.concatenate([np.arange(len(D[w])) for w in W]); p, t = points(V); soft = np.array([w[1] in ('legs', 'chest') for w in W]); all_ = np.bincount(t, minlength=len(V))
            for v in (1, 2, 3):
                th = v * np.pi / 4; x = p[:, 0] * np.cos(th) + p[:, 2] * np.sin(th); i = ((p[:, 1] - p[:, 1].min()) / PX).astype(int) + 4; j = ((x - x.min()) / PX).astype(int) + 4; I = np.zeros((i.max() + 5, j.max() + 5), bool); I[i, j] = True; I = N.binary_closing(I, iterations=1); hard = np.zeros_like(I); q = ~soft[who[t]]; hard[i[q], j[q]] = True
                L, n = N.label(~I); A = np.bincount(L.ravel()); A[0] = 0; A[L[0, 0]] = 0
                for h in np.where(A * PX * PX * 1e4 >= least)[0]:
                    r, k = np.where(L == h)
                    if k.max() - k.min() < .05 / PX or r.mean() > .55 * I.shape[0]: continue
                    B = np.zeros_like(I); z = []
                    for u in np.unique(k):
                        y = r[k == u].min() - 1; b = y
                        while b > 0 and I[b, u]: b -= 1
                        if (y - b) * PX * 100 <= thick and not hard[b + 1:y + 1, u].any(): B[b + 1:y + 1, u] = True; z.append(u)
                    if len(z) < .5 * (k.max() - k.min() + 1): continue
                    g = np.bincount(t[B[i, j]], minlength=len(V)) >= .6 * all_
                    for o in np.where(g & soft[who])[0]: H.setdefault((W[who[o]], int(num[o])), []).append((len(z) * PX * 100, A[h] * PX * PX * 1e4, m))
    out = []
    for w in sorted({k[0] for k in H}):
        s = hale.Suit(f'assets/models/{c}_{w[0]}.glb', w[0]); F = s.tri(s.X['cuts'][w[1]]); T = np.array(sorted(k[1] for k in H if k[0] == w)); R = s.V[F[T]]; C = R.mean(1); h = [e for k in T for e in H[w, int(k)]]; lo, hi = R.reshape(-1, 3).min(0), R.reshape(-1, 3).max(0)
        out.append((w, max(e[1] for e in h), max(e[0] for e in h), max(len(H[w, int(k)]) for k in T), len(T), sorted({e[2] for e in h}), lo.round(2).tolist(), hi.round(2).tolist(), C.round(4).tolist()))
    return c, sorted(out, key=lambda e: -e[1])


if __name__ == '__main__':
    K = dict(x.split('=') for x in sys.argv[1:] if '=' in x); import loose; C = [x for x in sys.argv[1:] if '=' not in x] or list(loose.suits())
    with Pool(7) as p:
        n = 0; new = {}
        for c, O in p.imap(rung if 'rungs' in K else look, [(c, float(K.get('least', 12)), float(K.get('far', 4 if 'rungs' in K else 2.5))) for c in C]):
            for w, a, f, k, t, m, lo, hi, mid in O:
                if f'{c}_{w[0]} {w[1]}' in WORN or ('rungs' in K and f < float(K.get('long', 8))): continue
                if t <= 60 or 'rungs' in K: new.setdefault(f'{c}_{w[0]}', {}).setdefault(w[1], []).extend(mid)
                n += 1; print(f'{c}_{w[0]} {w[1]}: {a:.0f} cm2, {f:.0f} cm {"long" if "rungs" in K else "off"}, {k} looks, {t} triangles, mix {m}, x {lo[0]} {hi[0]} y {lo[1]} {hi[1]} z {lo[2]} {hi[2]}')
    print(n, 'things hang in the air')
    if 'write' in K: note(new)
