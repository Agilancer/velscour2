"""Monsters from the sister game, made over until they are ours: another build (long arms, small head, hunched mass), things grown or nailed onto them, new paint, wounds, and whatever their land does to a body.

    . tools/meshy/env.sh; $PY tools/borrow/monsters.py [name ...] [--out DIR] [--jobs 2]        recipes: tools/borrow/brood.py; SISTERS = where the sister repos are

A recipe: f (their model), h (metres), and as needed
build ({bone: thick or (thick, long)}: every bone's own share; `arm fore hand thigh shin foot clav` mean both sides), lean ({bone: (x, y, z) metres}: moves a joint and what hangs on it)
add ([(model, bone, (x, y, z) from the joint in metres (or 'grip': held in that hand; ('grip', d): held d metres above its lower end), turn in degrees, size in metres of its longest side, share of its triangles or None, (from, to) which part of its height or None)]): kitbash. A model without a slash is one of ours, else a path under SISTERS
hue ((r, g, b), amount): pulls the paint towards a colour; sat, light, grit; look: how light the 2nd, 10th, 50th, 90th and 98th hundredth of its paint come out, 0 to 1; cloud: how strong the big blotches are (.30, cloth .10); blood 0..1; old 0..1 (how much of it has dried); flay 0..1 (skin gone, meat showing); land (moss, mould: thin, in the folds and hollows, frost, hoar, ash, ember, wax, dust, spore, web, mud, flour) and how much of it; with flour: dryfeet (up to what height none lies, in body measures), mire (0..1, mud on the feet), bare ([x, y, z, x2, y2, z2, r, much]: where none stays); glow ((r, g, b), from, strength): what is that bright and that coloured burns
"""
import io, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
from tools.forge.sdf import noise_points
import intake as I, finish
from tools.forge.graft import turn
from bring import raster, spread, whole
from finish import inside, bends, tile, look_up, fewer
EXT = os.environ.get('SISTERS', '/home/user/agilancer'); THEIRS = os.path.join(EXT, 'bm/assets/monsters/tripo'); LUM = np.array([.30, .59, .11])
LOOK = (.10, .155, .285, .45, .58); S = 1024                              # how light ours are (at 2, 10, 50, 90, 98 of 100), measured on the ten of the temple
step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1))
PAIR = ('arm', 'fore', 'hand', 'thigh', 'shin', 'foot', 'clav'); NEXT = dict(hips='spine', spine='chest', chest='neck', neck='head', **{a + s: b + s for s in 'LR' for a, b in (('clav', 'arm'), ('arm', 'fore'), ('fore', 'hand'), ('thigh', 'shin'), ('shin', 'foot'))})


def strapped(R, elbow, wrist, half, off, along, up, s):
    """('strap', how far off the arm, how far along it (0 elbow, 1 wrist), how far up): a shield or a door on a forearm. It is turned as it was told, and then so much further that the arm lies flat behind it and not through it; its long side stands across the arm."""
    e = (wrist - elbow) / np.linalg.norm(wrist - elbow); n = R @ np.array([0, 0, 1.]); n -= e * (n @ e); n /= np.linalg.norm(n); y = np.cross(n, e); y = y if y[1] > 0 or abs(y[1]) < .2 and y[2] > 0 else -y; Q = np.stack([np.cross(y, n), y, n], 1)
    return Q, tuple((elbow + (wrist - elbow) * along + n * off * s + y * (up * s - half) - elbow) / s)

def built(V, bn, at, W, r, k):
    """Another body out of the same one: every bone thicker, thinner, longer or shorter, and all that hangs on it moves along."""
    B = {}
    for b, q in r.get('build', {}).items():
        for n in ([b + 'L', b + 'R'] if b in PAIR else [b]): B[n] = q if isinstance(q, tuple) else (q, q)
    M = {b: np.array(v, float) for q, v in r.get('lean', {}).items() for b in ([q + 'L', q + 'R'] if q in PAIR else [q])}
    for q, v in r.get('lean', {}).items():
        if q in PAIR: M[q + 'R'] = np.array(v, float) * [-1, 1, 1]
    if not B and not M: return V, at
    new, out = {}, np.zeros_like(V)
    for b in bn:
        p = I.TREE[b]; o = at[b]
        if p is None: new[b] = o + M.get(b, 0)
        else:
            d = o - at[p]; th, ln = B.get(p, (1, 1)); a = at[NEXT[p]] - at[p] if p in NEXT else d; a = a / (np.linalg.norm(a) + 1e-9); along = (d @ a) * a; new[b] = new[p] + along * ln + (d - along) * th + M.get(b, 0)
        th, ln = B.get(b, (1, 1)); a = at[NEXT[b]] - o if b in NEXT else np.array([0, 1., 0]); a = a / (np.linalg.norm(a) + 1e-9); q = V - o; along = (q @ a)[:, None] * a; out += W[:, bn.index(b)][:, None] * (new[b] + along * ln + (q - along) * th)
    return out, new


def paper(m, n):
    """The three sheets of a model, whoever made it."""
    G, mat = m['G'], m['mat']; pb = mat['pbrMetallicRoughness']
    def img(t):
        x = G.g['textures'][t['index']]; i = x.get('extensions', {}).get('EXT_texture_webp', {}).get('source', x.get('source', 0)); v = G.g['bufferViews'][G.g['images'][i]['bufferView']]; o = v.get('byteOffset', 0); return np.asarray(Image.open(io.BytesIO(G.b[o:o + v['byteLength']])).convert('RGB').resize((n, n), Image.LANCZOS)).astype(np.float32) / 255
    flat = lambda c: np.full((n, n, 3), c, np.float32); return img(pb['baseColorTexture']), img(pb['metallicRoughnessTexture']) if 'metallicRoughnessTexture' in pb else flat((1, .75, 0)), img(mat['normalTexture']) if 'normalTexture' in mat else flat((.5, .5, 1))


def fetch(f): return I.load(os.path.join(ROOT, 'assets', 'models', f + '.glb') if '/' not in f else os.path.join(EXT, f + '.glb'))


def legs(V, W, bn, at):
    """Their rigs hung soles, boot tips and whole calves partly on the hips: in a stride they were drawn out long, in death they stayed under the floor. What lies well below the crotch hangs on the leg it lies on (cloth on its own chain)."""
    h = bn.index('hips'); y0 = at['hips'][1]; k = np.clip(((y0 - V[:, 1]) / y0 - .24) / .20, 0, 1); k = k * k * (3 - 2 * k) * W[:, h]; hit = k > 1e-4
    if not hit.any(): return
    L = [b + q for q in 'LR' for b in ('thigh', 'shin', 'foot')]; j = [bn.index(b) for b in L]; other = W[hit].copy(); other[:, h] = 0; other[:, [i for i, b in enumerate(bn) if b[:2] != 'sk' and b not in L]] = 0; n = other.sum(1)
    D = np.stack([I.seg(V[hit], at[b], at[{'thigh': 'shin', 'shin': 'foot'}[b[:-1]] + b[-1]] if b[:4] != 'foot' else at[b] * [1, 0, 1] + np.array([0, .03, .16]) * y0)[0] for b in L], 1); D = D / D.min(1, keepdims=True).clip(1e-6); near = np.exp(-(D - 1) * 6); near /= near.sum(1, keepdims=True)
    own = np.clip(n / .25, 0, 1)[:, None]; other = np.divide(other, n[:, None], out=np.zeros_like(other), where=n[:, None] > 1e-6) * own; other[:, j] += near * (1 - own); W[hit] += other * k[hit][:, None]; W[:, h] -= k


HANG = {}          # which bone each hanging one hangs on, of the body that is being made


def gather(name, r):
    """Body and everything put on it, as one mesh over one sheet."""
    m = I.load(os.path.join(THEIRS, r['f'] + '.glb')); b0, at, W0 = I.skeleton(m); l = sum(at[b + 'L'] - at[b + 'R'] for b in ('arm', 'thigh', 'clav')); l = l * [1, 0, 1] / np.linalg.norm(l * [1, 0, 1]); T = np.array([l, [0, 1, 0], np.cross(l, [0, 1, 0])]); V, N = m['V'] @ T.T, m['N'] @ T.T; at = {b: T @ p for b, p in at.items()}; lo, hi = V[:, 1].min(), V[:, 1].max(); k = r['h'] / (hi - lo)
    c = np.array([at['hips'][0], lo, (at['footL'][2] + at['footR'][2]) / 2]); V = (V - c) * k; at = {b: (p - c) * k for b, p in at.items()}; V, at = built(V, b0, at, W0, r, k); low = V[:, 1].min(); V = V - [0, low, 0]; at = {b: p - [0, low, 0] for b, p in at.items()}; F = m['F']; s = at['neck'][1] / 1.5
    bn = list(I.PLAN); W = np.zeros((len(V), len(bn)))
    for i, b in enumerate(b0): W[:, bn.index(b)] = W0[:, i]
    for q in 'LR': i, j = bn.index('foot' + q), bn.index('shin' + q); k1 = np.clip((V[:, 1] - at['foot' + q][1] - .01 * s) / (.05 * s), 0, 1); W[:, j] += W[:, i] * k1; W[:, i] *= 1 - k1      # a trouser leg goes with the shin, not with the foot
    I.fingers(V, bn, at, W); cl, _ = I.skirt(V, bn, at, W, s, m['F'], thick=r.get('legs', 1.))
    legs(V, W, bn, at)
    if cl.mean() < .012 and not r.get('gown'): keep = [i for i, b in enumerate(bn) if not b.startswith('sk')]; W = W[:, keep]; bn = [bn[i] for i in keep]; lost = W.sum(1) < 1e-6; W[lost, bn.index('hips')] = 1; W /= W.sum(1, keepdims=True)
    F, _ = whole(V, F, .0004); F = fewer(V, F, 15000, .02) if len(F) > 16500 else F; add = r.get('add', ()); UV = m['UV'] % 1.0000001; B, O, H = paper(m, S if not add else 768); sheets = (np.zeros((S, S, 3), np.float32), np.zeros((S, S, 3), np.float32), np.full((S, S, 3), .5, np.float32)); kind = np.zeros(len(V))
    for a, b in zip(sheets, (B, O, H)): a[:b.shape[0], :b.shape[1]] = b
    if add: UV = UV * .75
    M = [(V, N, UV, F, W, kind)]; cells = [(768, 0), (768, 256), (768, 512), (768, 768), (0, 768), (256, 768), (512, 768)]; seen = {}
    for a in add:
        f, bone, pos, trn, size, share, part = (*a, None, None)[:7]; loose = bone.startswith('load:'); hangs = bone.split(':')[1:] if bone.startswith('hang:') else None; bone = bone[5:] if loose else hangs[-1] if hangs else bone; root = f[0] == '^'; f = f.lstrip('^'); q = fetch(f); v, n, u, g = q['V'], q['N'], q['UV'] % 1.0000001, q['F']; ex = next((z['extras'] for z in q['G'].g['nodes'] if 'extras' in z), {}); L = ex.get('lods'); g = g[:L[0][1] // 3] if L else g; held = f.startswith('w_') and not root
        if part == 'big':                                                     # only its biggest piece: a shovel without the heap it stands in
            w0, inv = np.unique((v / np.ptp(v, 0).max() * 4000).round().astype(int), axis=0, return_inverse=True); inv = inv.reshape(-1); from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc; e2 = np.concatenate([g[:, :2], g[:, 1:]]); lab = cc(coo_matrix((np.ones(len(e2)), (inv[e2[:, 0]], inv[e2[:, 1]])), shape=(len(w0),) * 2))[1][inv]; ext = [np.ptp(v[g[lab[g[:, 0]] == j]].reshape(-1, 3), 0).max() if (lab[g[:, 0]] == j).any() else 0 for j in range(lab.max() + 1)]; top = v[np.unique(g[lab[g[:, 0]] == int(np.argmax(ext))])]; ok = [j for j, x in enumerate(ext) if x and v[g[lab[g[:, 0]] == j]].reshape(-1, 3)[:, 1].max() > v[:, 1].min() + .13 * np.ptp(v[:, 1])]; g = g[np.isin(lab[g[:, 0]], ok)]
        elif part: y = (v[:, 1] - v[:, 1].min()) / np.ptp(v[:, 1]); g = g[((y[g] > part[0]) & (y[g] < part[1])).all(1)]
        if share: g = fewer(v, g, int(share if share > 1 else len(g) * share), .02)
        use = np.unique(g); mp = np.full(len(v), -1); mp[use] = np.arange(len(use)); v, n, u, g = v[use], n[use], u[use], mp[g]
        if loose and part is None:                                             # what comes off when he falls is one thing: no ring or nail that hangs in the air beside it
            v, g = tied(v, g)
        if not held: v = v - (v.min(0) + v.max(0)) / 2 * [1, 0, 1] - [0, v[:, 1].min(), 0]
        z = size / np.ptp(v, 0).max(); R = turn(trn); strap = pos[1:] if isinstance(pos, tuple) and pos[0] == 'strap' else None
        if strap: R, pos = strapped(R, at['fore' + bone[-1]], at['hand' + bone[-1]], np.ptp(v[:, 1]) * z / 2, *strap, s)
        slide = 0 if isinstance(pos, str) or not isinstance(pos[0], str) else pos[1]; pos = 'grip' if slide else pos; v = (v * z - [0, slide, 0]) @ R.T + (at['hand' + bone[-1]] * .3 + at['fing' + bone[-1]] * .7 if pos == 'grip' else at[bone] + np.array(pos) * s); n = n @ R.T
        if f not in seen:
            x, y = cells[len(seen)]; seen[f] = (x, y); P = paper(q, 256)
            for A, b in zip(sheets, P): A[y:y + 256, x:x + 256] = b
        x, y = seen[f]; e = 1 / 512; u = (np.clip(u, e, 1 - e) * 256 + [x, y]) / S; w = np.zeros((len(v), len(bn)))
        if loose:                                                              # a bone of its own, in the middle of it: src/anim/load.js
            if 'load' not in bn: bn.append('load'); at['load'] = (v.min(0) + v.max(0)) / 2; M = [(*q[:4], np.concatenate([q[4], np.zeros((len(q[4]), 1))], 1), q[5]) for q in M]; w = np.zeros((len(v), len(bn)))
            w[:, bn.index('load')] = 1
        elif hangs:                                                            # 'hang:A:3:neck': three bones hngA1 to hngA3 one under the other, the first on the neck; foes.js lets them swing (hangs)
            q_, k_ = hangs[0], int(hangs[1]); hi_, lo_ = v[:, 1].max(), v[:, 1].min(); top_ = v[v[:, 1] > hi_ - .06 * (hi_ - lo_)].mean(0); end_ = v[v[:, 1] < lo_ + .10 * (hi_ - lo_)].mean(0); new = [f'hng{q_}{i + 1}' for i in range(k_)]; bn += new; M = [(*z_[:4], np.concatenate([z_[4], np.zeros((len(z_[4]), k_))], 1), z_[5]) for z_ in M]; w = np.zeros((len(v), len(bn))); y_ = np.clip((top_[1] - v[:, 1]) / (top_[1] - end_[1] + 1e-9), 0, 1) * k_
            for i, b_ in enumerate(new): at[b_] = top_ + (end_ - top_) * i / k_; HANG[b_] = new[i - 1] if i else bone; w[:, bn.index(b_)] = np.clip(1.25 - np.abs(y_ - i - .5), 0, 1) if k_ > 1 else 1
            w /= w.sum(1, keepdims=True) + 1e-9
        else: w[:, bn.index(bone)] = 1
        M.append((v, n, u, g, w, np.ones(len(v))))
    o = 0; parts = [[] for _ in range(6)]
    for v, n, u, g, w, q in M:
        for l, a in zip(parts, (v, n, u, g + o, w, q)): l.append(a)
        o += len(v)
    V, N, UV, F, W, kind = map(np.concatenate, parts); u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, N, UV, W, kind, F = V[u], N[u], UV[u], W[u], kind[u], mp[F]; N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); return V, N, UV, F, W, kind, bn, at, s, sheets, cl


def tied(v, g, gap=.012):
    """Small pieces that touch nothing go nearer to the big one until they do."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc; from scipy.spatial import cKDTree
    span = np.ptp(v, 0).max(); _, inv = np.unique((v / span * 4000).round().astype(int), axis=0, return_inverse=True); inv = inv.reshape(-1); e = np.concatenate([g[:, :2], g[:, 1:]]); lab = cc(coo_matrix((np.ones(len(e)), (inv[e[:, 0]], inv[e[:, 1]])), shape=(inv.max() + 1,) * 2))[1][inv]; n = np.bincount(lab); big = np.isin(lab, np.flatnonzero(n > .12 * len(v))); v = v.copy()
    if big.all() or not big.any(): return v, g
    tris = v[g[big[g[:, 0]]]]; pts = np.concatenate([tris.mean(1), *(tris[:, i] * .6 + tris[:, (i + 1) % 3] * .4 for i in range(3)), v[big]]); T = cKDTree(pts)
    for l in np.unique(lab[~big]):
        m = lab == l; d, j = T.query(v[m]); a = int(np.argmin(d))
        if d[a] > gap * span: v[m] += (pts[j[a]] - v[m][a]) * (1 - gap * span * .3 / d[a])
    return v, g


SKIN = dict(moss=((.20, .25, .09), .86), mould=((.21, .215, .135), .80), frost=((.60, .80, .98), .30), hoar=((.66, .72, .80), .92), ash=((.30, .28, .27), .95), ember=((.075, .065, .065), .80), wax=((.66, .55, .37), .36), dust=((.55, .49, .39), .97), spore=((.38, .30, .34), .74), web=((.62, .62, .60), .80), mud=((.125, .095, .065), .42), flour=((.80, .77, .69), .97))
FLESH = None


def flesh(P, Nl):
    """The raw meat of the world's own ground, laid on from three sides."""
    global FLESH
    if FLESH is None: FLESH = np.asarray(Image.open(os.path.join(ROOT, 'assets/tex/flesh_c.webp')).convert('RGBA').resize((512, 512), Image.LANCZOS)).astype(np.float32) / 255
    w = np.abs(Nl) ** 4; w /= w.sum(1, keepdims=True) + 1e-9; k = 1 / .42; return sum(look_up(FLESH, u * k, v * k) * w[:, i:i + 1] for i, (u, v) in enumerate(((P[:, 2], -P[:, 1]), (P[:, 0], P[:, 2]), (P[:, 0], -P[:, 1]))))


def hang(V, W, bn, at, s):
    """Arms are modelled stretched out and carried hanging down: what looks up on them here looks aside later. 0 on the shoulder, 1 from a hand's breadth below it: frost settles only on what looks up when somebody stands there."""
    h = np.zeros(len(V))
    for q in 'LR':
        if 'arm' + q in bn and 'hand' + q in at: d = at['hand' + q] - at['arm' + q]; h += W[:, [bn.index(b + q) for b in ('arm', 'fore', 'hand') if b + q in bn]].sum(1) * np.clip(((V - at['arm' + q]) @ (d / np.linalg.norm(d)) / s - .03) / .10, 0, 1)
    return np.clip(h, 0, 1)
def broad(V, N, s, r=.16, n=160):
    """How far the body looks up at every point, at large: the normals of what lies within two hands' breadth, taken together. What falls from the air lies on shoulders, not on every fold."""
    from scipy.spatial import cKDTree; g = np.random.default_rng(3); i = g.permutation(len(V))[:3200]; d, j = cKDTree(V[i]).query(V, k=min(n, len(i)), distance_upper_bound=r * s); ok = j < len(i); j = i[np.where(ok, j, 0)]; w = ok * (1 - (np.where(ok, d, 0) / (r * s)) ** 2) * (np.einsum('ijk,ik->ij', N[j], N) > -.2); q = (N[j] * w[..., None]).sum(1); return q[:, 1] / (np.linalg.norm(q, axis=1) + 1e-9)


def coat(V, N, UV, F, W, kind, bn, at, s, sheets, r, size=S):
    """New paint in our hand: lifted out of the black, its colours held together, relief in every surface, and then what happened to it."""
    B, O, H = sheets; S = len(B); at_ = lambda k, d: r.get(k, d); ao = r['ao'] if r.get('ao') is not None else I.ambient(V, N, F, s); arms = W[:, [bn.index(b) for b in bn if b[:4] in ('hand', 'fing', 'tipL', 'tipR')]].sum(1); hd = W[:, bn.index('head')] if 'head' in bn else np.zeros(len(V)); wide = broad(V, N, s) if at_('land', ('', 0))[0] == 'flour' else N[:, 1]; A, m = raster(UV, F, np.column_stack([V, N, ao, arms, hd, kind, hang(V, W, bn, at, s), wide]).astype(float), S); idx = np.where(m)
    P, Nl = A[..., :3], A[..., 3:6]; Nl = Nl / (np.linalg.norm(Nl, axis=-1, keepdims=True) + 1e-9); AO, HA, HD, KD = (A[..., i] for i in range(6, 10)); p, nl = P[idx], Nl[idx]; put = lambda v: (lambda z: (z.__setitem__(idx, v), z)[1])(np.zeros((S, S) + v.shape[1:], np.float32)); fill = lambda a: spread(a, m)
    dice = at_('dice', 0.) * np.array([1.37, .61, -.93])          # where every patch falls: nothing said, on everybody in the same place
    noise = lambda f, seed=0, o=3, st=(1, 1, 1): put(noise_points(np.ascontiguousarray((p / s + dice) * np.array(st, float)), 0, float(f), float(seed), o).astype(np.float32)); bend, px = bends(P, Nl, m); k1, k2 = (inside(np.clip(bend, -400, 400), m, q) * px * q * 2.2 for q in (1.4, 4.)); crease = np.clip(step(-k1, .08, .5) * .7 + step(-k2, .08, .6), 0, 1.2); edge = np.clip(step(k1, .10, .55) * .6 + step(k2, .10, .6) * .7, 0, 1.1)
    # ---- lightness: ours; colour: theirs, calmer, and drawn towards the land's own
    l = B @ LUM; q = np.quantile(l[m], (.02, .1, .5, .9, .98)); q = np.maximum.accumulate(q + np.arange(5) * 1e-4); y = np.array(q if at_('look', LOOK) == 'own' else at_('look', LOOK)) * at_('light', 1.); l2 = np.interp(l, np.r_[0, q, 1], np.r_[y[0] * .3, y, max(.72, y[4] * 1.15)]); l2 = l2 * .85 + np.clip(l * 1.25, 0, 1) * .15; calm = at_('calm', 0.); l2 = l2 * (1 - calm) + l * (l2[m].mean() / l[m].mean()) * calm; l2 = l2 + (np.clip(l * at_('light', 1.), 0, .72) - l2) * at_('true', 0); C = (B + .012) / (l + .012)[..., None]; C = 1 + (C - 1) * at_('sat', .82); C = np.clip(C, .25, 2.3); t, amt = at_('hue', ((1.08, 1., .88), .25)); t = np.array(t, float); t = t / (t @ LUM); C = C * (1 - amt) + t * amt
    # ---- relief: the drawing itself pulled up out of the paint, and the grain of skin, cloth and iron under it
    fl = fill(np.log(l + .04)); g = lambda a, q: nd.gaussian_filter(a, q); h = sum(w * (g(fl, q) - g(fl, q * 4)) / (g(np.abs(fl - g(fl, q * 4)), q * 6) + .05) for q, w in ((.8, .20), (2., .34), (5., .5))); h = np.clip(h, -2.2, 2.2); Mt = inside(O[..., 2], m, 2.); metal = step(Mt, .3, .6); pale = step(l2, .40, .62) * (1 - metal)
    tri = np.abs(nl) ** 5; tri /= tri.sum(1, keepdims=True) + 1e-9; sc = 1 / (.30 * s); lay = lambda n: put(sum(look_up(tile(n), u * sc + i * .37, v * sc) * tri[:, i:i + 1] for i, (u, v) in enumerate(((p[:, 2], -p[:, 1]), (p[:, 0], p[:, 2]), (p[:, 0], -p[:, 1]))))[:, 0].astype(np.float32)); G = lay('leather') * (1 - metal) * (1 - pale) + lay('steel') * metal * .8 + lay('bone') * pale; pores = noise(95, 3, 2) * 1.2
    R = np.clip(O[..., 1] * .75 + .16, .30, .96); M = np.clip(Mt * .9, 0, .85); L = l2 * np.exp(np.clip(h, -1.5, 1.5) * .15 * at_('grit', 1.) + G * .11 * at_('grit', 1.) + noise(4.5, 7) * at_('cloud', .30) - crease * .55 + edge * .34 * (.7 + .6 * noise(40, 5, 2)) - (1 - AO) * .55); c = np.clip(C * L[..., None], 0, 1); hgt = h * .55 + G * .40 + pores * .30 * (1 - metal) - crease * .5; R += G * -.02 + crease * .06 - edge * .05 + at_('rough', 0.)
    rust = step(noise(9, 9) * 1.3 + noise(28, 10) * .7 + crease * .4, .15, .75) * metal; c = c * (1 - .6 * rust[..., None]) + np.array([.26, .125, .06]) * (.8 + .25 * np.clip(G, -1, 1.5))[..., None] * .6 * rust[..., None]; M *= 1 - .75 * rust; R += (.8 - R) * rust * .6
    own_ = (KD > .5) * at_('clean', 0.)                                     # what he carries has a paint of its own: wood stays wood and iron iron, whatever has happened to him
    if at_('clean', 0.): o3 = own_[..., None]; c = c * (1 - o3) + np.clip(B * np.exp(-crease * .40 + edge * .22 - (1 - AO) * .45)[..., None], 0, 1) * o3; R += (np.clip(O[..., 1], .12, .98) - R) * own_; M += (np.clip(O[..., 2], 0, .9) - M) * own_
    e = np.zeros((S, S, 3), np.float32)
    if at_('clean', 0.) and at_('burn', 0.): hot_ = own_ * step(B.max(-1), .80, .92) * step(B[..., 0] - B[..., 2], .25, .45); e += hot_[..., None] * np.clip(B, 0, 1) ** 1.6 * at_('burn', 0.)          # and a flame is a light
    # ---- skin gone, meat showing, with a curled dark rim
    fy = at_('flay', 0)
    if fy:
        a = noise(4.2, 31) * 1.5 + noise(13, 32) * .55 + noise(50, 33, 2) * .16 + HD * .10; q = np.quantile(a[m & (KD < .5)], 1 - fy); k = step(a, q, q + .10) * (KD < .5) * (1 - metal * .8); rim = step(a, q - .16, q) * (1 - k); x = put(flesh(p / s, nl).astype(np.float32)); c = c * (1 - k[..., None]) + (np.clip(x[..., :3], 0, 1) ** 1.12 * np.array([.92, .50, .46]) * (.30 + .70 * AO)[..., None]) * k[..., None]; c = c * (1 - .55 * rim[..., None] * np.array([.55, .9, .95])); hgt = hgt * (1 - k) + (x[..., 3] * 3.2 - 2.6) * k + rim * 1.1; R += (.44 - R) * k; M *= 1 - k
    # ---- what the land does to a body: it settles on what looks up and creeps along the folds
    if 'land' in r:
        n, amt = r['land']; col, ro = SKIN[n]; col = np.array(col); big = noise(5.5, 41) * 1.1 + noise(17, 42) * .7 + noise(60, 43, 2) * .28; up = Nl[..., 1] * .55 + .1
        a = {'moss': up + crease * .5, 'mould': up * .35 + crease * 1.1 + (1 - AO) * 1.5 + noise(34, 55, 2) * .45, 'frost': up + edge * .5, 'hoar': Nl[..., 1] * (1 - A[..., 10]) * 2.3 + edge * .5 * (1 - .7 * A[..., 10]) - 1.6 * (Nl[..., 1] * (1 - A[..., 10]) < .12), 'ash': up, 'ember': -.05 + (1 - AO) * .2, 'wax': up * 1.2 + HD * .25, 'dust': up + crease * .7, 'spore': up + crease * .3, 'web': (1 - AO) * 1.2, 'mud': 1.3 - P[..., 1] / (.55 * s), 'flour': A[..., 11] * 1.35 + Nl[..., 1] * .16 + crease * .24 - .9 * step(B[..., 0] - B[..., 1] * 1.6, .02, .09) - .5 * HA * step(noise(13, 49), -.2, .3) - 3 * np.clip(1.25 - P[..., 1] / (at_('dryfeet', .13) * s), 0, 1)}[n] + big * (.60 if n == 'flour' else .45 if n == 'mould' else .85); body = n == 'hoar' and 'footL' in bn; amt = amt * .72 if body else amt; a = a - 1.5 * HD * step(.86 - Nl[..., 1], 0, .2) - 1.6 * step(.15 * s - P[..., 1], 0, .05 * s) - 1.1 * step(.72 - AO, 0, .3) if body else a; a = a - sum(q[7] * 2.4 * step(np.linalg.norm(P - (np.array(q[:3]) + np.clip(((P - np.array(q[:3])) @ (np.array(q[3:6]) - np.array(q[:3]))) / (np.sum((np.array(q[3:6]) - np.array(q[:3])) ** 2) + 1e-9), 0, 1)[..., None] * (np.array(q[3:6]) - np.array(q[:3]))), axis=-1) + noise(9, 53, 2) * q[6] * .25, q[6] * 1.1, q[6] * .8) for q in at_('bare', ())); own = (B.min(-1) > .54) & (n == 'flour'); a = np.where(own, a + 9, a); q = np.quantile(a[m & ~own] if (m & ~own).any() else a[m], 1 - amt); w = .75 if n == 'mould' else .32 if n in ('mud', 'ash', 'dust', 'hoar') else .14; k = step(a, q - w * .4, q + w); k = np.where(own, 1, np.clip(k * (.80 + .20 * step(noise(38, 47, 2), -.35, .25)) + .34 * step(a, q - .55, q + .05) * (1 - k), 0, 1)) if n == 'flour' else k; f = .92 + .07 * np.clip(noise(9, 44, 3) * 2., -1, 1) if n == 'flour' else .72 + .28 * np.clip(noise(38, 44, 3) * 2.4, -1, 1) + .10 * np.clip(G, -1, 1)
        k = k * (1 - .85 * own_)
        if body: f = .80 + (f - .72) * .5; c = c * (1 - .75 * HD * step(.62 - AO, 0, .3))[..., None]          # frost in one piece, not in speckles; sockets and mouths stay dark
        if n == 'ember': k = k * .92; v = np.abs(noise(7, 51, 2) + noise(19, 52, 2) * .35); v2 = np.abs(noise(16, 53, 2)); line = np.clip(step(.055 - v, 0, .045) + step(.03 - v2, 0, .025) * .6, 0, 1) * k; c = c * (1 - k[..., None] * .8) + col * f[..., None] * k[..., None] * .8; hgt = hgt - line * 2.2 + k * .3; e += line[..., None] * np.array([1., .32, .06]) * (1.1 + .6 * noise(6, 54))[..., None]; c = c * (1 - .4 * line[..., None]) + line[..., None] * np.array([.9, .3, .06]) * .6
        else: q2 = .92 if n in ('frost', 'wax', 'moss', 'flour') else .62 if n == 'mould' else .8; f = (np.where(own, f * .86, f * .74) if at_('body', 0) else f) if n == 'flour' else f; c = c * (1 - k[..., None] * q2) + np.clip((col if n != 'flour' or at_('body', 0) else np.array([.80, .78, .71])) * f[..., None] * (.55 + .45 * AO)[..., None], 0, 1) * k[..., None] * q2; hgt = hgt * (1 - k * .6) + k * {'moss': 1.4, 'frost': .9, 'wax': 1.6}.get(n, .4) + k * noise(70, 45, 2) * {'moss': 1.8, 'spore': 1.5, 'frost': .9, 'web': 1.2, 'flour': .12}.get(n, .5) * 2; M *= 1 - k * .95
        if n == 'wax': d = step(noise(26, 46, 2, (1, .07, 1)) + noise(60, 47, 2, (1, .12, 1)) * .4 - .30 + a * .25, .05, .22) * (1 - k); c = c * (1 - d[..., None] * .8) + col * .92 * d[..., None] * .8; hgt += d * 1.5; k = np.maximum(k, d)
        R += (ro - R) * k * .9
        if n == 'flour': mk = step(P[..., 1] + (noise(16, 50, 2) * .035 + noise(5, 52, 2) * .03) * s, .105 * s, .035 * s) * .82 * at_('mire', 1.); c = c * (1 - mk[..., None]) + np.array([.185, .150, .112]) * (.75 + .35 * AO)[..., None] * mk[..., None]; R += (.46 - R) * mk; M *= 1 - mk          # and who comes through the bed of the river has it on his feet
        if n == 'frost': e += (np.array([.10, .30, .46]) * (step(noise(22, 48), .25, .5) * k * .22)[..., None])
    # ---- blood: on hands and mouth, down the front, in the folds; old where it is thin, wet where it pools
    bl = at_('blood', .45)
    if bl:
        front = step(Nl[..., 2], -.2, .7); where = HA * .62 + step(P[..., 1], (at['chest'][1] - .05 * s), at['head'][1]) * front * .42 + HD * front * .28 + step(.32 * s - P[..., 1], 0, .3 * s) * .22 if 'head' in at else .30 + noise(2.2, 61) * .5; nb = lambda *q: noise(*q) * 2.2; runs = step(nb(30, 15, 2, (1, .09, 1)) + nb(85, 16, 2, (1, .15, 1)) * .4 + where * 1.5 - 1.30, .0, .22); pool = step(crease * .8 + nb(11, 17) * .5 + where * 1.5 - 1.35, 0, .3); fleck = step(nb(75, 18, 2) + nb(12, 19) * .6 + where * .9 - 1.35, 0, .10); b = np.clip(np.maximum.reduce([runs * .92, pool, fleck * .85]) * min(1.3, .35 + bl * 1.3), 0, 1); wet = np.clip(pool + runs * .5, 0, 1) * step(bl, .2, .8)
        b = b * (1 - .75 * own_); c = c * (1 - b[..., None] * .84) + np.array([.255, .020, .014]) * (.85 + .2 * np.clip(G, -1, 1))[..., None] * b[..., None] * .84; M *= 1 - .9 * b; R += (.52 - R) * b * .75 - .20 * wet * b; hgt += runs * .5
    if at_('old', 0):                       # blood of last week: everything red in it goes brown and black and lies flat; `old` says how much of it
        q = step(c[..., 0] - 1.7 * np.maximum(c[..., 1], c[..., 2]), .02, .11) * at_('old', 0) * step(noise(9, 63) + .55, 0, .5); c = c * (1 - q[..., None]) + (c.mean(-1, keepdims=True) * np.array([1.32, .74, .52]) + .010) * q[..., None]; R += (.66 - R) * q * .6
    if 'glow' in r:
        gc, lo, k, *up = r['glow']; gc = np.array(gc, float); sB = B.max(-1) - B.min(-1); like = 1 - np.abs(B / (B.max(-1, keepdims=True) + 1e-3) - gc / gc.max()).mean(-1) * 2.; hot = step(inside(np.clip(like, 0, 1) * sB * (.35 + B.max(-1)), m, .8), lo, lo + .16) * (step(P[..., 1], up[0], up[0] + .02) if up else 1.); e += hot[..., None] * gc * k; c = c * (1 - .35 * hot[..., None]) + gc * .35 * hot[..., None]; R += (.4 - R) * hot
    keep = 1.
    if r.get('touch'):                      # strokes laid on by hand (tools/tripo/touch.py): places are looked up on the body as it was baked, not as it was bent
        sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../tripo')); from touch import touched; Q, _ = raster(UV, F, np.column_stack([at_('V0', V), at_('own_v', (np.asarray(kind) > .5).astype(float))]).astype(float), S); bw = lambda L: raster(UV, F, np.column_stack([W[:, [i for i, b in enumerate(bn) if any(b.startswith(q) for q in L)]].sum(1)] * 2).astype(float), S)[0][..., 0]
        c, R, M, e, hgt, keep = touched(r['touch'], dict(c=c, R=R, M=M, e=e, hgt=hgt, keep=np.ones((S, S), np.float32), P=Q[..., :3], own=Q[..., 3], N=Nl, B=B, m=m, noise=noise, crease=crease, edge=edge, bw=bw))
    if 'burns' in r: e += r['burns'] * at_('burn', .7)                      # light that was laid into the paint already (tools/blend/bake.py)
    c = np.clip(c * (np.array([1.04, 1., .95])), 0, 1); hgt = nd.gaussian_filter(fill(hgt.astype(np.float32)), .55); gx, gy = np.gradient(hgt, axis=1), np.gradient(hgt, axis=0); k = .30 * at_('relief', 1.); b0 = (H * 2 - 1) * at_('relief', 1.) * (keep if np.isscalar(keep) else np.dstack([keep] * 3)); nx, ny = b0[..., 0] * 1.6 - gx * k, b0[..., 1] * 1.6 + gy * k; n = np.dstack([nx, ny, np.ones_like(nx)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); n = np.where(m[..., None], n, [0, 0, 1])
    T = dict(base=(fill(c), S, 82 if S > 900 else 77), orm=(fill(np.dstack([np.clip(.35 + .65 * AO, 0, 1), np.clip(R, .14, .97), np.clip(M, 0, 1)])), S // 2, 78), normal=(fill(n * .5 + .5), S, 82 if S > 900 else 75)); im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, z), Image.LANCZOS if z >= size else Image.BOX)
    if e.max() > .08: T['emissive'] = (fill(np.clip(e, 0, 1)), S // 2, 84)
    return {k: (im(a, z * size // S), q) for k, (a, z, q) in T.items()}, ao


def make(name, r):
    V, N, UV, F, W, kind, bn, at, s, sheets, cl = gather(name, r); T, ao = coat(V, N, UV, F, W, kind, bn, at, s, sheets, r); F, L = I.lods(V, F, (.42, .16))
    pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    I.write(name, V, N, UV, F, W, bn, at, T, points=pts, height=round(float(at['head'][1] + .2 * s), 3), parents={**I.PLANTREE, **HANG}, ao=ao, lods=L, regions_of={b: 'arm' + b[-1] for b in I.FINGERS}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3)); f = os.path.join(FG.OUT, name + '.glb'); return f'{name}: {L[0][1] // 3} triangles, {os.path.getsize(f) // 1024} KB'


def job(n): import brood; return make(n, brood.BROOD[n])


if __name__ == '__main__':
    import brood; a = sys.argv[1:]; J = 2
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; FG.OUT, J = (os.path.abspath(v), J) if k == '--out' else (FG.OUT, int(v))
    L = a or list(brood.BROOD)
    if len(L) == 1: print(job(L[0]))
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed; import multiprocessing as mp
        with ProcessPoolExecutor(J, mp_context=mp.get_context('fork')) as ex:
            for q in as_completed({ex.submit(job, n): n for n in L}): print(q.result() if not q.exception() else ('BROKE', repr(q.exception())[:300]), flush=True)
