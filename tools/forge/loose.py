"""loose.py <class ...> [--jobs N]: the last step after recast.py and under.py. Every class is dressed in eight mixes that show every piece of every suit once (the same as tools/review/mixes.js); what then touches nothing within a finger's
breadth is a rag and goes, if it is smaller than two hands, or is brought up to the body, if it is a thing (wings, keys, moons, rats on a pole). A whole boot, glove or helmet stays: his body under the gear holds it.
Only looking: python tools/tests/afloat.py

    python tools/forge/loose.py <class ...> --stride          after that: the same while he walks and runs, in the game's own poses (strides.mjs). What is drawn out between two legs or between a leg and the cloth goes, and what then hangs in the air
    python tools/forge/loose.py <class ...> --last            at the very end: threads, and what the critics named by its place (LAST)"""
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


def poses(c):
    """Every triangle of every piece at four moments of the walk and four of the run, as the game moves him (strides.mjs). -> {mix: [moment: {(suit, slot): points, three a triangle}]}"""
    import json, subprocess, tempfile, shutil
    d = tempfile.mkdtemp(); f = os.path.join(d, 'st')
    try:
        r = subprocess.run(['node', '--no-warnings', 'tools/forge/strides.mjs', c, f], capture_output=True, text=True)
        if r.returncode: raise RuntimeError(r.stderr[-600:])
        B = np.fromfile(f + '.bin', 'f4'); M = {}
        for e in json.load(open(f + '.json')): M.setdefault(e['mix'], {}).setdefault((e['way'], e['moment']), {})[e['suit'], e['slot']] = B[e['at'] // 4:e['at'] // 4 + e['n'] * 9].reshape(-1, 3, 3).astype(float)
        return {m: list(x.values()) for m, x in M.items()}
    finally: shutil.rmtree(d, ignore_errors=True)


edges = lambda X: np.stack([np.linalg.norm(X[:, a] - X[:, b], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 1)


def outer(s, F):
    """Which triangles of a pair of legs are the outer cloth: nothing lies further out there, and no leg has a hand in it. That may stretch with a step; what is inside may not."""
    h = s.at['hips']; c = s.V[F].mean(1); cell = lambda P: np.clip(((np.arctan2(P[:, 0], P[:, 2] - h[2]) + np.pi) / (2 * np.pi) * 24).astype(int), 0, 23) + 24 * np.clip((P[:, 1] / (.06 * s.s)).astype(int), 0, 40); p = points(s.V, F)[0]; R = np.zeros(24 * 42); np.maximum.at(R, cell(p), np.hypot(p[:, 0], p[:, 2] - h[2])); l, r = (s.w(*(b + q for b in ('thigh', 'shin', 'foot')))[F].max(1) for q in 'LR'); low = s.w('shin', 'foot')[F]; return (np.hypot(c[:, 0], c[:, 2] - h[2]) > R[cell(c)] - .05 * s.s) & ~((l > .3) & (r > .3)) & ~((low.max(1) > .5) & (low.min(1) < .15))


def strode(c, most=.055):
    """What only shows when he moves. -> {(suit, slot): (webs: triangles drawn out between two things that part; rags: what then touches nothing, [how large, how far off, where])}"""
    L = suits()[c]; S = {n: hale.Suit(f'assets/models/{c}_{n}.glb', n) for n in L}; rest = {(n, k): edges(s.V[s.tri(r)]) for n, s in S.items() for k, r in s.X['cuts'].items() if k in SLOTS or k == 'under'}; size = {(n, k): zones.area(s.V, s.tri(r)) for n, s in S.items() for k, r in s.X['cuts'].items() if k in SLOTS or k == 'under'}; hip = S[L[0]].at['hips'][1]; web, rag, said = {}, {}, []; B = 512
    near = [x * B * B + y * B + z for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1) if (x, y, z) > (0, 0, 0)]; P = poses(c); cloth = {(n, 'legs'): outer(s, s.tri(s.X['cuts']['legs'])) for n, s in S.items()}
    for M in P.values():
        for D in M:
            for w, X in D.items():
                if w[0] == L[0]: continue
                e = edges(X); r = rest[w]; lim = (np.where(cloth[w], .22, most) if w[1] == 'legs' else np.full(len(r), {'boots': most, 'chest': .28}.get(w[1], .14)))[:, None]; web.setdefault(w, np.zeros(len(r), bool)); web[w] |= ((e - r * 1.06 > lim) & (e > 1.3 * r)).any(1)
    for m, M in P.items():
        W = list(M[0]); size_ = np.concatenate([np.where(web.get(w, np.zeros(len(size[w]), bool)), 0, size[w]) for w in W]); base = np.cumsum([0] + [len(size[w]) for w in W]); hits = {}
        for D in M:
            K, T = [], []
            for i, w in enumerate(W): ok = np.where(~web[w])[0] if w in web else np.arange(len(D[w])); V = D[w][ok].reshape(-1, 3); p, j = points(V, np.arange(len(V)).reshape(-1, 3)); k = (np.floor(p / CELL).astype(np.int64) + B // 2) @ np.array([B * B, B, 1]); u = np.unique(np.stack([k, ok[j] + base[i]], 1), axis=0); K.append(u[:, 0]); T.append(u[:, 1])
            K, T = np.concatenate(K), np.concatenate(T); cell, ci = np.unique(K, return_inverse=True); N = len(cell); i, j = [ci], [T + N]
            for d in near: q = np.searchsorted(cell, cell + d); ok = q < N; ok[ok] = cell[q[ok]] == cell[ok] + d; i.append(np.where(ok)[0]); j.append(q[ok])
            i, j = np.concatenate(i), np.concatenate(j); g = connected_components(coo_matrix((np.ones(len(i), np.int8), (i, j)), shape=(N + base[-1],) * 2), directed=False)[1]; a = np.bincount(g[N:], size_, minlength=g.max() + 1); big = a.argmax(); xyz = (np.stack([cell // (B * B), cell // B % B, cell % B], 1) - B // 2 + .5) * CELL; tree = None
            for q in np.where((a > 3e-4) & (a < .07))[0]:
                if q == big: continue
                tree = tree or cKDTree(xyz[g[:N] == big]); x = xyz[g[:N] == q]; far = tree.query(x)[0].min(); t = np.where((g[N:] == q) & (size_ > 0))[0]; key = t.min(); h = hits.setdefault(key, [0, 0., a[q], t, x.mean(0)]); h[0] += 1; h[1] = max(h[1], far)
        for n, far, a, t, x in hits.values():
            if n < 2 and far < .04: continue
            for i, w in enumerate(W):
                u = t[(t >= base[i]) & (t < base[i + 1])] - base[i]
                if len(u) and w[0] != L[0] and (f'{c}_{w[0]}' not in THINGS or w[1] in ('legs', 'boots')): rag.setdefault(w, np.zeros(len(size[w]), bool))[u] = True; said.append((a, f'{c} mix{m} {w[0]} {w[1]}: {a * 1e4:.0f} cm2 in the air at {n} of 8 moments, up to {far * 100:.0f} cm off, x {x[0]:+.2f} y {x[1]:.2f} z {x[2]:+.2f}'))
    return web, rag, [s for _, s in sorted(said, key=lambda o: -o[0])], S, size


def walked(c):
    """Takes away what strode() finds, in the near and in the far level."""
    did = []
    for turn in range(2):
        web, rag, said, S, size = strode(c); n_ = 0
        for n, s in S.items():
            near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; hit = False
            for k in SLOTS:
                w = web.get((n, k)); r = rag.get((n, k)); g = (w if w is not None else np.zeros(len(near[k]), bool)) | (r if r is not None else np.zeros(len(near[k]), bool))
                if not g.any(): continue
                hit = True; n_ += g.sum(); did.append(f'{n} {k}: {0 if w is None else w.sum()} webs, {0 if r is None else r.sum()} in the air ({size[n, k][g].sum() * 1e4:.0f} cm2)'); tree = cKDTree(points(s.V, near[k][g])[0]); keep = cKDTree(points(s.V, near[k][~g])[0]) if (~g).any() else None; x = s.V[far[k]].mean(1); d = tree.query(x)[0]; e = keep.query(x)[0] if keep else np.full(len(x), 9.); near[k] = near[k][~g]; far[k] = far[k][~((d < .014) & (d < e))]
            if hit: hale.save(s, {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}, f'assets/models/{c}_{n}.glb')
        if not n_: break
    return did


# the last leftovers, where the critics measured them on the finished suits (round 6): piece, x, y and z from and to
LAST = {'necromancer_waxseal': [('legs', (.06, .14, .19, .26, -.43, -.39)), ('legs', (-.14, -.06, .19, .26, -.43, -.39))], 'barbarian_glacierheart': [('legs', (-.14, .03, .15, .69, .04, .12))], 'barbarian_whitebear': [('legs', (-.27, -.20, .33, .48, -.2, .2)), ('legs', (.24, .29, .41, .53, -.2, .2))],
        'totem_master_spiritwing': [('legs', (.27, .9, 0, 1.3, -.9, .9))], 'totem_master_moonfeather': [('legs', (.23, .9, .5, 1.3, -.9, .0)), ('legs', (-.9, -.23, .5, 1.3, -.9, .0))], 'arcane_sorcerer_monocle': [('legs', (-.10, .14, 0, .56, .05, .175))],
        'carrion_witch_silkwidow': [('chest', (.10, .30, .2, 1.12, -.33, .03))], 'carrion_witch_mothqueen': [('legs', (.03, .12, .1, .40, -.2, .14)), ('legs', (-.12, -.03, .1, .40, -.2, .14)), ('chest', (.05, .16, 1.0, 1.15, .0, .1))], 'bard_foolscap': [('legs', (.21, .26, .2, .37, .1, .18))],
        'gunner_redbattery': [('legs', (.09, .15, .33, .47, .0, .07))], 'gunner_blackcartridge': [('legs', (-.31, -.20, .30, .47, .08, .18)), ('legs', (.20, .31, .30, .47, .08, .18))]}


def threads(s, k, F):
    """Triangles as thin as a thread and longer than a hand: they tie a scrap to the suit, so that it passes for joined."""
    x = s.V[F]; e = edges(x).max(1); return (e > .09) & (2 * zones.area(s.V, F) / np.maximum(e, 1e-9) < .0035)


OFFCUTS = 'tools/forge/offcuts.json'          # suit -> piece -> middles of the triangles that hung in the air in some step (tools/tests/silhouette.py write=1 adds to it)


def offcut(s, k, F, rough):
    """Which of these triangles are on the list: in the near level the very ones, in the far level whatever lies among them."""
    import json; L = json.load(open(OFFCUTS)).get(s.n if hasattr(s, 'n') else '', {}).get(k) if os.path.exists(OFFCUTS) else None
    if not L or not len(F): return np.zeros(len(F), bool)
    return cKDTree(np.array(L)).query(s.V[F].mean(1))[0] < (.02 if rough else .0015)


def trim(c):
    """Only what is on the list of offcuts, nothing else is touched."""
    did = []
    for n in suits()[c][1:]:
        p = f'assets/models/{c}_{n}.glb'; s = hale.Suit(p, n); s.n = f'{c}_{n}'; near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; cut = {}
        for l in (near, far):
            for k in SLOTS: g = offcut(s, k, l[k], l is far); cut[k] = cut.get(k, 0) + int(g.sum()); l[k] = l[k][~g]
        if any(cut.values()): hale.save(s, {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}, p); did.append(f'{n}: ' + ', '.join(f'{v} {k}' for k, v in cut.items() if v))
    return did


def last(c):
    """After everything else: threads, then what the critics named, then what has lost its hold by that."""
    did = []
    for n in suits()[c][1:]:
        p = f'assets/models/{c}_{n}.glb'; s = hale.Suit(p, n); s.n = f'{c}_{n}'; near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; cut = {}
        for l in (near, far):
            for k in SLOTS: g = offcut(s, k, l[k], l is far); cut[k + ' offcuts'] = cut.get(k + ' offcuts', 0) + int(g.sum()); l[k] = l[k][~g]
        for l in (near, far):
            for k in ('legs', 'boots'):
                g = threads(s, k, l[k]); cut[k + ' threads'] = cut.get(k + ' threads', 0) + int(g.sum()); l[k] = l[k][~g]
            for k, (a, b, e, f, g_, h) in LAST.get(f'{c}_{n}', ()): m = s.V[l[k]].mean(1); g = (m[:, 0] > a) & (m[:, 0] < b) & (m[:, 1] > e) & (m[:, 1] < f) & (m[:, 2] > g_) & (m[:, 2] < h); cut[k] = cut.get(k, 0) + int(g.sum()); l[k] = l[k][~g]
        if any(cut.values()): hale.save(s, {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}, p); did.append(f'{n}: ' + ', '.join(f'{v} {k}' for k, v in cut.items() if v))
    return did + walked(c) + mend(c)


def looked(c): return strode(c)[:3]


if __name__ == '__main__':
    a = sys.argv[1:]; J = 1; stride = '--stride' in a; end = '--last' in a; only = '--trim' in a; a = [x for x in a if x not in ('--stride', '--last', '--trim')]
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    with ProcessPoolExecutor(J) as p:
        for c, r in zip(a, p.map(trim if only else last if end else walked if stride else mend, a)): print(c); print('\n'.join('  ' + x for x in r), flush=True)
