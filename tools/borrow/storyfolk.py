"""The people of the long story (src/data/quests/long.js), each made over out of several bodies: a trunk from one, a head from another, everything that tells who they are built new in Blender (tools/blend/storyfolk.py), and one new sheet of paint over all of it.

    BLENDER=<program> PY tools/borrow/storyfolk.py <folder with the raw bodies> [name ...] [--out DIR] [--tmp DIR]        then tools/forge/relief.py --add, pack.py, tools/tests/skins.py, paint.py

How: every body is stood up in our size and under our joints (`stand`), cut (`keep`), joined with the others at the neck, handed to Blender for what is sewn, forged and grown onto it, laid on one sheet (velscour.py, `relaid`) and painted by the hand that paints every borrowed body (monsters.py, `coat`). Recipes: FOLK. The folder is only read."""
import os, subprocess, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
import intake as I, monsters as M, velscour as K
from finish import fewer
step, LUM, BN = M.step, M.LUM, list(I.PLAN)
hsv = lambda B: (B.max(-1), (B.max(-1) - B.min(-1)) / (B.max(-1) + 1e-3))
def tint(B, mask, col, much=1., gain=1.):
    """What is under the mask gets this colour and keeps its light and shade."""
    l = B @ LUM; m = np.clip(mask, 0, 1) * much; c = np.array(col, float); c = c / (c @ LUM); return B * (1 - m[..., None]) + np.clip(l[..., None] * gain * c, 0, 1) * m[..., None]


def stand(path, h, build=None, lean=None):
    """One body in our size: feet on the floor, looking along +Z, under our joints."""
    m, mat, P = K.sheets_of(path); b0, at, W0 = I.skeleton(m); V, N, F = m['V'], m['N'], m['F']; l = sum(at[b + 'L'] - at[b + 'R'] for b in ('arm', 'thigh', 'clav')) * [1, 0, 1]; l /= np.linalg.norm(l); T = np.array([l, [0, 1, 0], np.cross(l, [0, 1, 0])]); V, N = V @ T.T, N @ T.T; at = {b: T @ p for b, p in at.items()}
    lo, hi = V[:, 1].min(), V[:, 1].max(); k = h / (hi - lo); c = np.array([at['hips'][0], lo, (at['footL'][2] + at['footR'][2]) / 2]); V = (V - c) * k; at = {b: (p - c) * k for b, p in at.items()}; V, at = M.built(V, b0, at, W0, dict(build=build or {}, lean=lean or {}), k); low = V[:, 1].min(); V = V - [0, low, 0]; at = {b: p - [0, low, 0] for b, p in at.items()}
    W = np.zeros((len(V), len(BN)))
    for i, b in enumerate(b0): W[:, BN.index(b)] = W0[:, i]
    return dict(V=V, N=N, UV=m['UV'], F=F, W=W, mat=mat, P=P, at=at)
def w(p, *b): return p['W'][:, [BN.index(x) for x in b]].sum(1)
def colour(p):
    """The colour of the paint at the middle of every triangle."""
    out = np.zeros((len(p['F']), 3)); u = (p['UV'][p['F']].mean(1)) % 1.
    for k, q in enumerate(p['P']):
        s = p['mat'] == k; b = q[0]
        if s.any() and b is not None: i = (u[s] * [b.shape[1], b.shape[0]]).astype(int); out[s] = b[np.clip(i[:, 1], 0, b.shape[0] - 1), np.clip(i[:, 0], 0, b.shape[1] - 1)]
    return out
def islands(p, tol=2e-4):
    """Which loose piece every triangle belongs to."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    _, g = np.unique(np.round(p['V'] / tol).astype(np.int64), axis=0, return_inverse=True); g = g.ravel(); f = g[p['F']]; e = np.concatenate([f[:, :2], f[:, 1:]]); n = g.max() + 1; return connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), directed=False)[1][f[:, 0]]
def keep(p, m):
    q = dict(p); q['F'], q['mat'] = p['F'][m], p['mat'][m]; u = np.unique(q['F']); mp = np.full(len(p['V']), -1); mp[u] = np.arange(len(u)); q['F'] = mp[q['F']]
    for k in ('V', 'N', 'UV', 'W'): q[k] = p[k][u]
    return q
def lighter(p, n, err=.006):
    if len(p['F']) <= n: return p
    q = dict(p); fs, ms = [], []
    for k in np.unique(p['mat']): i = p['F'][p['mat'] == k]; f = fewer(p['V'], i, max(12, int(len(i) * n / len(p['F']))), err) if len(i) > 60 else i; fs.append(f); ms.append(np.full(len(f), k))
    q['F'], q['mat'] = np.concatenate(fs), np.concatenate(ms); return keep(q, np.ones(len(q['F']), bool))
def moved(p, about, to, size=1., rot=(0, 0, 0)):
    from tools.forge.graft import turn
    R = turn(rot); q = dict(p); q['V'] = (p['V'] - about) * size @ R.T + to; q['N'] = p['N'] @ R.T; return q
def join(L):
    o = k = 0; X = {a: [] for a in ('V', 'N', 'UV', 'W', 'F', 'mat', 'kind', 'P')}
    for i, p in enumerate(L):
        for a in ('V', 'N', 'UV', 'W'): X[a].append(p[a])
        X['F'].append(p['F'] + o); X['mat'].append(p['mat'] + k); X['kind'].append(np.full(len(p['V']), i)); X['P'] += p['P']; o += len(p['V']); k += len(p['P'])
    return {a: (v if a == 'P' else np.concatenate(v)) for a, v in X.items()}


def bits(name, body, at, tmp):
    """What Blender makes for this one: tools/blend/storyfolk.py. It is shown the body as it is, so that every strap lies on it."""
    f = os.path.join(tmp, name); np.savez(f + '_body.npz', V=body['V'], F=body['F'], N=body['N'], arm=w(body, *[b + q for q in 'LR' for b in ('arm', 'fore', 'hand')]), names=np.array(list(at)), at=np.array([at[b] for b in at])); r = subprocess.run([os.environ.get('BLENDER', 'blender'), '-b', '--factory-startup', '-P', os.path.join(ROOT, 'tools', 'blend', 'storyfolk.py'), '--', name, f + '_body.npz', f + '_bits.npz'], capture_output=True, text=True, encoding='utf8', errors='replace')
    if 'SEWN' not in r.stdout: raise SystemExit(r.stdout[-3000:] + r.stderr[-2000:])
    from scipy.spatial import cKDTree
    Z = np.load(f + '_bits.npz', allow_pickle=True); T = cKDTree(body['V']); out = []
    for p in Z['parts']:
        V, F = p['V'], p['F']; n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
        if p['flat']: V = V[F].reshape(-1, 3); F = np.arange(len(V)).reshape(-1, 3); N = np.repeat(n, 3, 0)
        else: N = np.zeros_like(V); [np.add.at(N, F[:, i], n) for i in range(3)]
        N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12); W = np.zeros((len(V), len(BN)))
        if p['bone'] == 'gown': W[:, BN.index('hips')] = 1
        elif p['bone'] in ('near', 'nearL', 'nearR'):
            only = np.arange(len(body['V'])) if p['bone'] == 'near' else np.flatnonzero(w(body, *[b + p['bone'][-1] for b in ('arm', 'fore', 'hand')]) > .6); d, j = (T if p['bone'] == 'near' else cKDTree(body['V'][only])).query(V, 12); j = only[j]; q = 1 / (d + .01) ** 2; q /= q.sum(1, keepdims=True); W = (body['W'][j] * q[..., None]).sum(1); W /= W.sum(1, keepdims=True)
        elif isinstance(p['bone'], dict): W[:] = sum(np.outer(v, np.eye(len(BN))[BN.index(b)]) for b, v in p['bone'].items())
        else: W[:, BN.index(p['bone'])] = 1
        c = np.ones((4, 4, 3), np.float32) * np.array(p['c'], np.float32); o = np.ones((4, 4, 3), np.float32) * np.array([1, p['rough'], p['metal']], np.float32); U = np.zeros((len(V), 2)); U[:, 0] = V @ [.31, .2, .5] * .01 % 1; U[:, 1] = V @ [.1, .7, .2] * .01 % 1; out.append(dict(V=V, N=N, UV=U, F=F, W=W, mat=np.zeros(len(F), int), P=[(c, o, None, (1, 1, 1))], skin=p['bone'] == 'head', gown=p['bone'] == 'gown'))
    return out


def nd_bleed(c, m, n=10):
    """The colour goes on past the edge of every island: no pale line where the sheet was cut."""
    from scipy import ndimage as nd
    i = nd.distance_transform_edt(~nd.binary_erosion(m, iterations=1), return_distances=False, return_indices=True); return c[i[0], i[1]]
def even(p, rounds=3, k=.6):
    """A face is round: the light goes over its triangles without an edge."""
    _, g = np.unique(np.round(p['V'] / 1e-4).astype(np.int64), axis=0, return_inverse=True); g = g.ravel(); F = g[p['F']]; n = g.max() + 1; N = np.zeros((n, 3)); V = p['V'][p['F']]; f = np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]); [np.add.at(N, F[:, i], f) for i in range(3)]; u = lambda a: a / (np.linalg.norm(a, axis=1, keepdims=True) + 1e-12); N = u(N)
    for _ in range(rounds): S = np.zeros((n, 3)); [np.add.at(S, F[:, i], N[F[:, j]]) for i in range(3) for j in range(3) if i != j]; N = u(N * (1 - k) + u(S) * k)
    p = dict(p); p['N'] = N[g]; return p
def faces(TX, V, UV, F, W, kinds, sheets, r, at, s):
    """A face is not leather: it keeps the paint it came with, calmer, a little darker, with hair of our grey; only the grain of its own creases stays."""
    from PIL import Image; from scipy import ndimage as nd; from bring import raster, spread
    B, O, H = sheets; S = len(B); A, m = raster(UV, F, np.column_stack([np.isin(kinds, r['own']).astype(float), V]), S); k = nd.gaussian_filter((A[..., 0] > .5).astype(np.float32) * m, .8)[..., None]; k = np.maximum(k, ((A[..., 0] > .5) & m)[..., None]); g = r.get('face', {}); k = np.where(m[..., None], k, nd.maximum_filter(k, (17, 17, 1))); soft = nd.gaussian_filter(B, (2.2, 2.2, 0)); c = B * (1 - g.get('young', .3)) + soft * g.get('young', .3); c = c + g.get('sharp', 0) * (B - nd.gaussian_filter(B, (2., 2., 0))); v, st = hsv(B); hair = step(st, .30, .16)[..., None]; hc = np.array(g.get('hair', (1, 1, 1)), float); L = (c @ LUM)[..., None]; c = c * g.get('light', .82) * (1 - hair) + np.clip((L - .5) * 1.15 + .5, 0, 1) * hc * hair; mid = np.array([.42, .29, .22]); c = c * (1 - .12 * (1 - hair)) + mid * .12 * (1 - hair); c = c * (1 + (g.get('flush', (1, 1, 1)) - np.ones(3)) * (1 - hair)); q_ = g.get('sat', .82); l_ = (c @ LUM)[..., None]; red = np.clip((c[..., :1] - c[..., 1:2]) * 3.2 - .28, 0, .5); c = l_ + (c - l_) * np.clip(q_ + red * .5, 0, 1); c = nd_bleed(c, m)
    if g.get('mend'):                                                                 # black hairlines on jaw and throat, where the sculpture was cracked: the skin beside them closes over
        z_ = np.dstack([nd.grey_closing(c[..., i], size=(9, 9)) for i in range(3)]); k_ = ((z_ @ LUM) - (c @ LUM) > .07) & (A[..., 2] < at['head'][1] + g['mend']) & ~((np.abs(A[..., 0]) < .042) & (A[..., 2] > at['head'][1] + .012)) & m; k_ = nd.gaussian_filter(k_.astype(np.float32), 1.)[..., None]; k_ = np.minimum(1, k_ * 1.8); c = c * (1 - k_) + nd.gaussian_filter(z_, (1.5, 1.5, 0)) * k_
    if g.get('back'):                                                                 # behind, where the last owner's clasp and light were painted: her own grey, with its strands and nothing else
        b_ = step(at['head'][2] + .012 - A[..., 3], 0, .03) * step(A[..., 2] - at['head'][1] - .005, 0, .02) * m; l_ = (nd.gaussian_filter(B, (1, 1, 0)) @ LUM); md = np.median(l_[b_ > .5]) if (b_ > .5).any() else .3; c = c * (1 - b_[..., None]) + (hc * g['back'] * np.clip(l_ / md, .72, 1.12)[..., None]) * b_[..., None]; hair = np.maximum(hair, b_[..., None]); c = nd_bleed(c, m)
    im = lambda a, z: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).resize(z, Image.LANCZOS)).astype(np.float32) / 255
    for n, a in (('base', c), ('normal', (H * 2 - 1) * [g.get('crease', .8), g.get('crease', .8), 1] * .5 + .5), ('orm', np.dstack([np.full((S, S), .9), .66 + .14 * hair[..., 0], np.zeros((S, S))]))):
        i, q = TX[n]; b = np.asarray(i).astype(np.float32) / 255; z = i.size; kk = im(np.repeat(k, 3, 2), z); aa = im(spread(a.astype(np.float32), m), z); TX[n] = (Image.fromarray((np.clip(b * (1 - kk) + aa * kk, 0, 1) * 255 + .5).astype(np.uint8)), q)
    return TX


def finish(name, L, at, r):
    """One sheet, one hand, our joints."""
    r['own'] = [r.get('head', 1)] + [i for i, p in enumerate(L) if p.get('skin')]; X = join(L); V, N, F, W0 = X['V'], X['N'], X['F'], X['W']; S = r.get('sheet', 1024); s = at['neck'][1] / 1.5; kinds = X['kind'].astype(float); hd = w(X, 'head'); big = 1 + r.get('room', 1.5) * np.clip(hd * 1.6 - .3, 0, 1) * (kinds == r.get('head', 1)); own = np.array(r.get('small', ())); big[np.isin(kinds, own)] *= .6
    mp, UV, F, sheets, mask = K.relaid(V, N, X['UV'], F, X['mat'], X['P'], S, big); V, N, W, kinds = V[mp], N[mp], W0[mp].copy(), kinds[mp]; built = kinds >= r['bodies']
    for q in 'LR': i, j = BN.index('foot' + q), BN.index('shin' + q); k1 = np.clip((V[:, 1] - at['foot' + q][1] - .01 * s) / (.05 * s), 0, 1); W[:, j] += W[:, i] * k1; W[:, i] *= 1 - k1
    gown = np.isin(kinds, [i for i, p in enumerate(L) if p.get('gown')]); held = np.isclose(W0[mp].max(1), 1) & built & ~gown; Wh = W[held].copy(); Wf = W[~held]; I.fingers(V[~held], BN, at, Wf); W[~held] = Wf; cl, _ = I.skirt(V, BN, at, W, s, F, gown if gown.any() else None); W = soften(F, V, W, at) if r.get('soft') else W; W[held] = Wh; cl[held] = 0
    TX, ao = M.coat(V, N, UV, F, W, np.zeros(len(V)), BN, at, s, sheets, r); F, Ls = I.lods(V, F, r.get('lods', (.42, .16)))
    TX = faces(TX, V, UV, F[:Ls[0][1] // 3], W, kinds, sheets, r, at, s)
    if 'last' in r: TX = r['last'](TX, V, N, UV, F[:Ls[0][1] // 3], W, at, s, kinds)
    pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    I.write(name, V, N, UV, F, W, BN, at, TX, points=pts, height=round(float(at['head'][1] + .2 * s), 3), parents=I.PLANTREE, ao=ao, lods=Ls, regions_of={b: 'arm' + b[-1] for b in I.FINGERS}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3), two=1); f = os.path.join(FG.OUT, name + '.glb'); print(name, Ls[0][1] // 3, 'triangles', os.path.getsize(f) // 1024, 'KB', flush=True)


# ------------------------------------------------------------------------------------------------ Averil Stroud
def rain(p):
    """Plain armour the colour of rain: what was brass is the same steel, what was red is wet slate wool; quiet in itself, darker below the knee, where the road is."""
    from scipy import ndimage as nd
    for i, (b, o, n, c) in enumerate(p['P']):
        L = b @ LUM; v, s = hsv(b); warm = step(b[..., 0] - b[..., 2], .02, .10); red = step(b[..., 0] - b[..., 1] * 1.35, .02, .07); b = tint(b, warm * (1 - red), (.80, .88, .96), 1., .92); b = tint(b, red, (.62, .72, .86), .95, .9); b = tint(b, np.ones(L.shape), (.82, .92, 1.04), .80); b = b * .45 + nd.gaussian_filter(b, (7, 7, 0)) * .55; p['P'][i] = (b.astype(np.float32), o, n, c)
    low = w(p, 'shinL', 'shinR', 'footL', 'footR')[p['F']].min(1) > .5; k = len(p['P']); p['mat'] = p['mat'].copy(); p['mat'][low] += k; p['P'] = p['P'] + [(np.clip(tint(b, np.ones(b.shape[:2]), (.92, .94, .96), .7) * .76, 0, 1).astype(np.float32), o, n, c) for b, o, n, c in p['P']]; return p
def averil(src, foe):
    p = stand(src('ragna'), 1.86, build=dict(chest=(.93, 1.0), clav=(.92, .96), arm=(.92, 1), thigh=(.93, 1.02), shin=(.94, 1.02), foot=(.92, 1), hand=(.95, 1))); at = p['at']; c = p['V'][p['F']].mean(1); hd = w(p, 'head', 'neck')[p['F']].mean(1); isl = islands(p); col = colour(p)
    n, num = np.unique(isl, return_inverse=True)[1], np.bincount(isl); small = num[isl] < 700; whistle = small & (np.abs(c[:, 0]) < .10) & (c[:, 1] > at['chest'][1] - .16) & (c[:, 1] < at['neck'][1]) & (c[:, 2] > at['chest'][2] + .06) & (np.abs(np.bincount(isl, c[:, 0])[isl] / num[isl]) < .03) & (np.bincount(isl, c[:, 1])[isl] / num[isl] < at['neck'][1] - .05)
    print('  loose', [(int(k), int(num[k]), c[isl == k].mean(0).round(2).tolist()) for k in np.argsort(-num)[:40]]) if os.environ.get('ISLES') else None
    m = (w(p, 'head')[p['F']].mean(1) < .5) & ~whistle; under = (c[:, 1] > at['neck'][1] - .005) & (np.hypot(c[:, 0], c[:, 2] - at['neck'][2]) < .132); print('  under the scarf', int((m & under).sum())); m &= ~under; p = rain(keep(p, m)); q = stand(src('herbwoman'), 1.66); a2 = q['at']; c = q['V'][q['F']].mean(1); col = colour(q); shirt = (col[:, 2] > col[:, 0] * 1.05) & (c[:, 1] < a2['head'][1] - .01)
    n = (w(q, 'head', 'neck')[q['F']].mean(1) > .5) & ~shirt & (c[:, 1] > a2['neck'][1] - .02); bun = (np.abs(c[:, 0]) > .035) & (c[:, 1] < a2['head'][1] + .035) & (c[:, 2] < a2['head'][2] - .045) & (np.linalg.norm(c - a2['head'], axis=1) > .10); wisp = (c[:, 1] < a2['head'][1] + .012) & (np.hypot(c[:, 0], c[:, 2] - a2['neck'][2]) > .062) & (c[:, 2] < a2['head'][2] + .05); q = keep(q, n & ~bun & ~wisp); q = moved(q, a2['head'], at['head'] + [0, .010, .012], .985)
    return [lighter(p, 6900 if foe else 4200, .014), even(lighter(q, 2600, .003))], at
# ------------------------------------------------------------------------------------------------ the others: a coat from one, a head from another
def dye(p, col, much=.8, gain=.9, but=None, mid=None):
    """The cloth gets another colour and keeps its folds. but(paint): what stays as it was; mid: how light the middle of it is to be, whatever it was."""
    for i, (b, o, n, c) in enumerate(p['P']):
        if b is not None and mid: l = b @ LUM; b = np.clip(b * np.clip((mid * np.minimum((l / max(.02, np.median(l[l > .004]))) ** .45, 1.25)) / (l + .004), .1, 14)[..., None], 0, 1)
        if o is not None: o = o.copy(); o[..., 1] = np.maximum(o[..., 1], .97); o[..., 2] = 0                  # cloth never shines over a whole panel
        if b is not None: p['P'][i] = (tint(b, np.ones(b.shape[:2]) - (but(b) if but else 0), col, much, gain), o, n, c)
    return p
def hands(p, col=(.345, .255, .205)):
    """Whatever the hands wore or were painted, they are bare: skin, with the light and shade they had."""
    h = w(p, 'handL', 'handR')[p['F']].min(1) > .5; k = len(p['P']); add = []
    uv = p['UV'][p['F']].mean(1) % 1
    for i, (b, o, n, c) in enumerate(p['P']): l = b @ LUM; q = uv[h & (p['mat'] == i)]; s = l[(q[:, 1] * (l.shape[0] - 1)).astype(int), (q[:, 0] * (l.shape[1] - 1)).astype(int)] if len(q) else l; m = max(.01, np.median(s)); u = 1.22 * np.clip((l / m) ** .5, .72, 1.15)[..., None]; q = o.copy() if o is not None else None; add.append((np.clip(u * np.array(col), 0, 1).astype(np.float32), None if q is None else np.dstack([q[..., 0], np.full(q.shape[:2], .62), np.zeros(q.shape[:2])]).astype(np.float32), n, c))
    p = dict(p); p['mat'] = p['mat'].copy(); p['mat'][h] += k; p['P'] = p['P'] + add; return p
def bare(p, s, t, r=.032, skin=(.345, .255, .205)):
    """The sleeve ends at t of the forearm: what is beyond draws in to the thickness of an arm and is skin. The roll or the frayed edge over the step is sewn on (tools/blend/storyfolk.py)."""
    e, h = p['at']['fore' + s], p['at']['hand' + s]; d = h - e; L = np.linalg.norm(d); d /= L; q = (p['V'] - e) @ d / L; k = step(q, t, t + .03) * (1 - step(q, .93, 1.04)) * (w(p, 'fore' + s, 'hand' + s) > .5); c = e + np.outer(q * L, d); o = p['V'] - c; l = np.linalg.norm(o, axis=1, keepdims=True) + 1e-9; want = np.minimum(l, r * (1 - .22 * np.clip(q, 0, 1))[:, None]); p = dict(p); p['V'] = p['V'] * (1 - k[:, None]) + (c + o / l * want) * k[:, None]
    fk = k[p['F']].min(1) > .5; p['mat'] = p['mat'].copy(); p['mat'][fk] = len(p['P']); p['P'] = p['P'] + [(np.ones((4, 4, 3), np.float32) * np.array(skin, np.float32), np.ones((4, 4, 3), np.float32) * np.array([1, .62, 0], np.float32), None, (1, 1, 1))]; return p
def knees(p, ahead=.040, out=.010):
    """A knee knows which way it bends by lying before the line from hip to ankle: src/anim/rig.js, limb()."""
    at = p['at'] = dict(p['at'])
    for s, q in (('L', 1), ('R', -1)): h, k, f = (at[b + s] for b in ('thigh', 'shin', 'foot')); c = h + (f - h) * (h[1] - k[1]) / (h[1] - f[1]); at['shin' + s] = np.array([c[0] + q * min(out, max(0, (k[0] - c[0]) * q)), k[1], max(k[2], c[2] + ahead)])
    return p
def hang(p, r=(.080, .118), wide=.15):
    """A long skirt hangs from the hip and is pushed by the thighs, both at once in the middle; it never holds on to a shin or a boot."""
    at, V, W = p['at'], p['V'], p['W'].copy(); d = np.full(len(V), 9.)
    for s in 'LR':
        for a, b in (('thigh', 'shin'), ('shin', 'foot')): x, y = at[a + s], at[b + s]; u = np.clip((V - x) @ (y - x) / ((y - x) @ (y - x)), 0, 1); d = np.minimum(d, np.linalg.norm(V - x - u[:, None] * (y - x), axis=1))
    top, low = at['hips'][1] - .02, at['footL'][1] + .05; t = np.clip((top - V[:, 1]) / (top - low), 0, 1); arm = w(p, *[b + s for s in 'LR' for b in ('arm', 'fore', 'hand')]); k = step(d, *r) * step(V[:, 1], low, low + .04) * step(top - V[:, 1], 0, .10) * (arm < .3); a = step(V[:, 0] - at['hips'][0], -wide, wide); T_ = np.zeros_like(W); g = .80 * np.minimum(1, t * 2.2); T_[:, BN.index('hips')] = 1 - g; T_[:, BN.index('thighL')] = g * a; T_[:, BN.index('thighR')] = g * (1 - a); p = dict(p); p['W'] = W * (1 - k[:, None]) + T_ * k[:, None]; return p
def lined(p, much=.30):
    """The inside of a coat's skirt is dark: what looks towards the legs gets the same cloth at a third of its light."""
    at, V, F = p['at'], p['V'], p['F']; c = V[F].mean(1); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; best = np.full(len(c), 9.); face = np.zeros(len(c))
    for s in 'LR':
        x, y = at['thigh' + s], at['foot' + s]; u = np.clip((c - x) @ (y - x) / ((y - x) @ (y - x)), 0, 1); o = c - x - u[:, None] * (y - x); d = np.linalg.norm(o, axis=1); m = d < best; best[m] = d[m]; face[m] = ((o / (d[:, None] + 1e-9)) * n).sum(1)[m]
    arm = w(p, *[b + s for s in 'LR' for b in ('arm', 'fore', 'hand')])[F].mean(1); k = (face < -.15) & (c[:, 1] < at['hips'][1] - .02) & (c[:, 1] > at['shinL'][1] - .12) & (arm < .3); q = dict(p); q['mat'] = p['mat'].copy(); q['mat'][k] += len(p['P']); q['P'] = p['P'] + [(None if b is None else b * much, o, nn, cc) for b, o, nn, cc in p['P']]; print('  lined', int(k.sum())); return q
def crumbs(p, n=150):
    """What a cut leaves lying about: pieces too small to be anything."""
    i = islands(p); return keep(p, np.bincount(i)[i] >= n)
def legless(p, shoe=.115):
    """Under a long skirt there is nothing but shoes and a hand's breadth of leg: the grown-on skirt goes, a sewn one takes its place (tools/blend/storyfolk.py, gown)."""
    at, V = p['at'], p['V']; c = V[p['F']].mean(1); d = np.full(len(c), 9.); arm = w(p, *[b + s for s in 'LR' for b in ('arm', 'fore', 'hand')])[p['F']].mean(1)
    for s in 'LR': x, y = at['shin' + s], at['foot' + s]; u = np.clip((c - x) @ (y - x) / ((y - x) @ (y - x)), 0, 1); d = np.minimum(d, np.linalg.norm(c - x - u[:, None] * (y - x), axis=1))
    y = c[:, 1]; low = at['footL'][1]; return crumbs(keep(p, (arm > .3) | (y > at['hips'][1] - .045) | ((y < low + shoe) & (y > low - .03) & (d < .072)) | (y <= low - .03)))
def closer(p, by):
    """Whoever wears a long skirt stands with the feet under it. Only after legless: the shoes are pieces of their own then."""
    p = dict(p); at = p['at'] = dict(p['at']); V = p['V'] = p['V'].copy(); low = V[:, 1] < at['footL'][1] + .16; V[low, 0] -= np.sign(V[low, 0]) * by
    for s, q in (('L', 1), ('R', -1)):
        for b, k in (('thigh', .35), ('shin', .85), ('foot', 1)): at[b + s] = at[b + s] - [q * by * k, 0, 0]
    return p
def soften(F, V, W, at, rounds=14):
    """Between hip and knee neighbours move together: no wedge stands open where a coat grew on a leg."""
    from scipy.sparse import coo_matrix, diags
    _, g = np.unique(np.round(V / 1e-4).astype(np.int64), axis=0, return_inverse=True); g = g.ravel(); f = g[F]; n = g.max() + 1; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); A = A + A.T; A = diags(1 / np.maximum(1, np.asarray(A.sum(1)).ravel())) @ A
    X = np.zeros((n, W.shape[1])); X[g] = W; y = np.zeros(n); y[g] = V[:, 1]; k = (step(y, at['shinL'][1] - .06, at['shinL'][1] + .06) * step(at['hips'][1] + .04 - y, 0, .08))[:, None] * .7
    for _ in range(rounds): X = X * (1 - k) + (A @ X) * k
    return X[g] / X[g].sum(1, keepdims=True)
def two(src, a, ha, b, hb, size=1., up=.0, fwd=.0, n=(6900, 2300), loose=(), hood=False, build=None, lean=None, face=None, trunk=None, low=.02, white=False, rings=False, long=False, narrow=0, nape=0, crumb=False, skin=(.345, .255, .205)):
    """Trunk of a, head of b. loose: tests (middle, size) of pieces that go; face(p, middle, colour): which triangles of the head stay."""
    p = knees(stand(src(a), ha, build, lean)); p = legless(p, .010 if narrow else .080) if long else p; p = closer(p, narrow) if narrow else p; at = p['at']; isl = islands(p); num = np.bincount(isl); c = p['V'][p['F']].mean(1); mid = np.array([np.bincount(isl, c[:, i]) / num for i in range(3)]).T
    if os.environ.get('ISLES'): print('  loose', [(int(k), int(num[k]), mid[k].round(2).tolist()) for k in np.argsort(-num)[:60]], {k: v.round(2).tolist() for k, v in at.items() if k[-1] != 'R'})
    m = w(p, 'head')[p['F']].mean(1) < .5
    for q in loose: m &= ~q(mid[isl], num[isl], at)
    if white: k = colour(p); m &= ~((k @ LUM > .42) & (c[:, 1] > at['chest'][1] - .16) & (np.abs(c[:, 0]) < .20))      # what is left of a long beard
    if nape: m &= ~((c[:, 1] > at['neck'][1] + .004) & (np.hypot(c[:, 0], c[:, 2] - at['neck'][2]) < nape))          # his old collar goes: a sewn one closes round the new neck
    p = crumbs(keep(p, m), 40); p = trunk(p) if trunk else p; p = hands(p if long else lined(p), skin); at = p['at']; q = stand(src(b), hb); a2 = q['at']; c = q['V'][q['F']].mean(1); g = (w(q, 'head', 'neck')[q['F']].mean(1) > .5) & (c[:, 1] > a2['neck'][1] - low); g &= face(q, c, colour(q)) if face else True
    if rings: isl = islands(q); num = np.bincount(isl); mid = np.bincount(isl, c[:, 0]) / num; g &= ~((num[isl] < 900) & (np.abs(mid[isl]) > .042))
    q = moved(crumbs(keep(q, g), 90) if crumb else keep(q, g), a2['head'], at['head'] + [0, up, fwd], size); return [lighter(p, n[0], .014), even(lighter(q, n[1], n[2] if len(n) > 2 else .004))], at
def wenna(src): return two(src, 'carter', 1.70, 'eelseller', 1.66, .97, .0, .012, n=(5000, 2500, .02), build=dict(chest=(1.04, .98), hips=(1.08, 1), hand=(.94, 1), foot=(.95, 1)), loose=(lambda m, n, at: (n < 1500) & (np.abs(m[:, 0]) < .16) & (m[:, 1] < at['chest'][1] - .12) & (m[:, 1] > at['shinL'][1]) & (m[:, 2] > .10),), trunk=lambda p: dye(p, (.62, .60, .42), .75, .95), face=lambda q, c, k: ~((c[:, 1] < q['at']['head'][1] - .035) & (k.max(1) - k.min(1) < .05) & (c[:, 2] > q['at']['head'][2] - .02)))
def emmet(src): return two(src, 'sexton', 1.80, 'pilgrim', 1.78, .97, .0, .010, n=(6600, 2800), crumb=True, low=-.03, build=dict(chest=(.90, 1), hips=(.90, 1), arm=(.86, 1.02), fore=(.90, 1.02), thigh=(.90, 1.02), shin=(.92, 1.02), hips_=(1, 1)), white=True, trunk=lambda p: bare(bare(dye(p, (.52, .56, .62), .9, 1., mid=.12), 'L', .42), 'R', .42), face=lambda q, c, k: ((k[:, 0] - k[:, 2] > .012) | (c[:, 1] > q['at']['head'][1] - .01)) & (np.abs(c[:, 0]) < .128) & ~((c[:, 1] < q['at']['head'][1] + .018) & (np.hypot(c[:, 0], c[:, 2] - q['at']['head'][2]) > .056) & (c[:, 2] < q['at']['head'][2] + .055)) & ~((c[:, 1] < q['at']['head'][1] + .050) & ((np.hypot(c[:, 0], c[:, 2] - q['at']['head'][2] - .02) > .076) & (c[:, 2] < q['at']['head'][2] + .06) | (k[:, 0] - k[:, 2] < .05))))
def tam(src): return two(src, 'offduty', 1.74, 'porter', 1.74, .97, .0, .012, nape=.094, n=(6700, 2700), crumb=True, build=dict(chest=(.88, .98), arm=(.84, 1), fore=(.84, 1), thigh=(.86, 1), shin=(.88, 1), hips=(.90, 1)), loose=(lambda m, n, at: (np.abs(m[:, 0]) > .20) & (m[:, 1] < at['hips'][1] + .10) & (m[:, 1] > at['shinL'][1]) & (n < 900),), trunk=lambda p: bare(bare(dye(p, (.50, .54, .44), 1., 1., mid=.21), 'L', .52), 'R', .46), low=-.01, face=lambda q, c, k: ~((c[:, 1] < q['at']['head'][1] + .052) & (np.hypot(c[:, 0], c[:, 2] - q['at']['head'][2]) > .064) & (c[:, 2] < q['at']['head'][2] + .040)))
def lisandra(src): return two(src, 'herbwoman', 1.56, 'lodginglady', 1.60, .98, -.004, .030, n=(4300, 3200), nape=.105, crumb=True, loose=(lambda m, n, at: (n < 700) & (m[:, 1] > at['neck'][1] - .01),), rings=True, long=True, skin=(.44, .32, .25), build=dict(chest=(.90, .97), arm=(.84, 1), fore=(.84, 1), hips=(.92, 1), hand=(.90, 1)), lean=dict(chest=(0, -.012, .030), neck=(0, -.016, .045)), trunk=lambda p: dye(p, (.50, .40, .50), .97, .80), face=lambda q, c, k: ~((np.abs(c[:, 0]) > .079) & (c[:, 1] < q['at']['head'][1] + .060)) & ~((np.abs(c[:, 0]) > .066) & (c[:, 1] < q['at']['head'][1] + .042)))
def marrin(src): return two(src, 'plaguedoctor', 1.70, 'corpsewasher', 1.68, .98, .0, .010, narrow=.062, face=lambda q, c, k: c[:, 1] < q['at']['head'][1] + .172, long=True, loose=(lambda m, n, at: (n < 2500) & (m[:, 1] > at['chest'][1] + .02) & (m[:, 2] < at['chest'][2] - .02) & (np.abs(m[:, 0]) < .15),), build=dict(chest=(1.02, .98), hips=(1.05, 1), hand=(.92, 1), foot=(.95, 1)), trunk=lambda p: dye(p, (.76, .61, .34), 1., 1., mid=.25))
FOLK = dict(
    averil=dict(face=dict(young=.05, sharp=.9, crease=.5, sat=.46, back=.42, hair=(.66, .68, .71), light=.96, flush=(.96, .99, 1.03)), room=2.4, make=lambda s: averil(s, True), bodies=2, blood=.05, sat=.95, true=.55, light=1.12, grit=.45, cloud=.03, hue=((.92, 1., 1.10), .12)),
    folk_averil=dict(face=dict(young=.05, sharp=.9, crease=.5, sat=.46, back=.42, hair=(.66, .68, .71), light=.96, flush=(.96, .99, 1.03)), room=2.4, make=lambda s: averil(s, False), bodies=2, blood=0, sat=.95, true=.55, light=1.12, grit=.45, cloud=.03, hue=((.92, 1., 1.10), .12)),
    folk_wenna=dict(soft=1, face=dict(sharp=.9, young=.05, crease=.4, hair=(.46, .37, .29), light=.92, flush=(.97, 1.02, 1.03)), room=2.4, make=wenna, bodies=2, blood=0, sat=.95, true=.4, light=1., grit=.42, cloud=.06, hue=((1.02, 1., .94), .08)),
    folk_emmet=dict(face=dict(mend=.050, sharp=.9, young=.05, crease=1., sat=.60, hair=(.44, .44, .45), light=.80, flush=(.92, 1., 1.03)), room=2.4, make=emmet, bodies=2, blood=.10, sat=.95, true=.4, light=1., grit=.42, cloud=.06, hue=((.96, 1., 1.05), .10)),
    folk_tam=dict(soft=1, face=dict(mend=.045, sharp=.9, young=.05, hair=(.80, .79, .76), light=.92, crease=.8, sat=.55, flush=(.90, 1., 1.04)), room=2.4, make=tam, bodies=2, blood=0, sat=.95, true=.4, light=1.02, grit=.42, cloud=.06, hue=((1., 1., .94), .10)),
    folk_lisandra=dict(face=dict(sharp=.9, young=.05, hair=(.74, .75, .78), light=.92, flush=(.94, .98, 1.02)), room=2.4, make=lisandra, bodies=2, blood=0, sat=.95, true=.4, light=1., grit=.42, cloud=.06, hue=((1., .98, 1.02), .06)),
    folk_marrin=dict(face=dict(sharp=.9, young=.05, sat=.60, crease=.4, hair=(.5, .5, .5), light=.90), room=2.4, make=marrin, bodies=2, blood=0, sat=.95, true=.45, light=1., grit=.42, cloud=.06, hue=((1.03, 1., .9), .06)),
)
if __name__ == '__main__':
    a = sys.argv[1:]; tmp = os.environ.get('TMPDIR', '/tmp')
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    if '--tmp' in a: i = a.index('--tmp'); tmp = a[i + 1]; os.makedirs(tmp, exist_ok=True); del a[i:i + 2]
    for n in a[1:] or FOLK: r = dict(FOLK[n]); L, at = r['make'](lambda f: os.path.join(a[0], f + '.glb')); B = join(L); print(n, 'bodies', [len(p['F']) for p in L], flush=True); E = bits(n, B, at, tmp); print('  sewn on', sum(len(p['F']) for p in E), flush=True); finish(n, L + E, at, r)
