"""From a baked body (bake.py) to a model of the game: it is turned to look along +Z, gets joints and weights by heat through its own flesh, is bent straight, painted by our hand and written with its far levels.
   . tools/meshy/env.sh; $PY tools/tripo/into.py v_wood_wolf ... [--out DIR]       the baked bodies lie in $TRIPO/<name>/low.npz (never in the repository)
   then: tools/forge/relief.py --add <name>; tools/forge/pack.py <name>; tools/tests/skins.py; node tools/tests/motion.mjs only=<name>"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); sys.path[:0] = [HERE, os.path.join(ROOT, 'tools', 'borrow'), os.path.join(ROOT, 'tools', 'pets')]
import numpy as np
import monsters
from monsters import I, FG, coat
from bring import raster, spread
import rig
from scipy import ndimage
RAW = os.environ.get('TRIPO', '/ext/tripo')


def yaw(V, a): c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); return V @ np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])
def about(x, y, z): cx, sx, cy, sy, cz, sz = (f(np.radians(a)) for a in (x, y, z) for f in (np.cos, np.sin)); return np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]) @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
def onto(a, b): a, b = np.asarray(a, float) / np.linalg.norm(a), np.asarray(b, float) / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def twist(a, d): a = np.asarray(a, float) / np.linalg.norm(a); t = np.radians(d); K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]]); return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K


class Skin:
    """What tools/pets/rig.py wants to know of a model."""
    def __init__(self, name, V, F): self.name, self.pos, self.tri, self.height, self.extras = name, V, F, float(np.ptp(V[:, 1])), {}


def quad(q, F):
    """The bones of something on four legs, each side as it stands."""
    names = ['hips', 'spine', 'spine2', 'chest', 'neck', 'neck2', 'head']; T = [np.array(p, float) for p in q['trunk']]; B = [(n, names[i - 1] if i else None, T[i]) for i, n in enumerate(names)]; tips = {'head': np.array(q['nose'], float)}; chain = dict(zip(names, names[1:])); belly = q.get('snap', .45) * T[0][1]; kin = {}
    if 'jaw' in q: B.append(('jaw', 'head', np.array(q['jaw'][0], float))); tips['jaw'] = np.array(q['jaw'][1], float)
    for s in 'LR':
        for limb, L, root in ((('clav', 'arm', 'fore', 'hand', 'paw'), q['fore'][s], 'chest'), (('thigh', 'shin', 'hock', 'foot'), q['hind'][s], 'hips')):
            J = [np.array(p, float) for p in L]; end = J[-1] - J[-2]
            for k in range(len(J) - 1):
                if J[k][1] < belly: J[k] = F.ring(J[k])
            J[-1] = J[-2] + end
            for k, n in enumerate(limb): B.append((n + s, (limb[k - 1] + s) if k else root, J[k])); chain[n + s] = limb[k + 1] + s if k + 1 < len(limb) else None
            tips[limb[-1] + s] = J[-1]
        if 'ears' in q: B.append(('ear' + s, 'head', np.array(q['ears'][s][0], float))); tips['ear' + s] = np.array(q['ears'][s][1], float)
    t = [np.array(p, float) for p in q.get('tail', [])]
    for k in range(len(t) - 1): B.append((f'tail{k + 1}', f'tail{k}' if k else 'hips', t[k])); chain[f'tail{k + 1}'] = f'tail{k + 2}' if k + 2 < len(t) else None
    if t: tips[f'tail{len(t) - 1}'] = t[-1]
    f = q.get('fat', .055); fat = {'hips': f, 'spine': f, 'spine2': f, 'chest': f, 'neck': f * .8, 'neck2': f * .6, 'head': f * .8}
    for s in 'LR': fat.update({'clav' + s: f * .45, 'arm' + s: f * .6, 'thigh' + s: f * .75, 'fore' + s: f * .15, 'shin' + s: f * .2})
    fat.update(q.get('fats', {})); return {'bones': B, 'tips': tips, 'chain': chain, 'fat': fat, **{k: q[k] for k in ('cuts', 'heat', 'res', 'smooth', 'loose', 'also', 'cold') if k in q}}


def man(q, F):
    """The twenty-two bones of somebody on two legs."""
    mid = q.get('mid', 0.); at = {k: np.array(v, float) for k, v in q['at'].items()}
    for k in [k for k in at if k[-1] == 'L' and k[:-1] + 'R' not in at]: at[k[:-1] + 'R'] = at[k] * [-1, 1, 1] + [2 * mid, 0, 0]
    B = [(n, p, at[n]) for n, p in I.TREE.items()]; nx = {b + s: k + s for s in 'LR' for b, k in (('clav', 'arm'), ('arm', 'fore'), ('fore', 'hand'), ('thigh', 'shin'), ('shin', 'foot'))}; chain = {'hips': 'spine', 'spine': 'chest', 'chest': 'neck', 'neck': 'head', **nx}; h = F.G.height; tips = {'head': at.get('top', at['head'] + [0, .1 * h, 0])}
    for s in 'LR': d = at['hand' + s] - at['fore' + s]; tips['hand' + s] = at.get('knuckle' + s, at['hand' + s] + d / np.linalg.norm(d) * .09 * h); tips['foot' + s] = at.get('toe' + s, at['foot' + s] + [0, -at['foot' + s][1] * .6, .10 * h])
    for g, n in ((1, 'hngA'), (-1, 'hngB')) if 'arms2' in q else ():             # a second pair of arms: shoulder, elbow, wrist, end of its left one
        P = [np.array(p, float) * [g, 1, 1] for p in q['arms2']]
        for k in range(3): B.append((f'{n}{k + 1}', f'{n}{k}' if k else 'chest', P[k])); chain[f'{n}{k + 1}'] = f'{n}{k + 2}' if k < 2 else None
        tips[n + '3'] = P[3]
    f = q.get('fat', .045); fat = {'hips': f, 'spine': f, 'chest': f * 1.1, 'neck': f * .5, 'head': f * .9}
    for s in 'LR': fat.update({'clav' + s: f * .5, 'arm' + s: f * .5, 'fore' + s: f * .3, 'thigh' + s: f * .7, 'shin' + s: f * .4})
    fat.update(q.get('fats', {})); return {'bones': B, 'tips': tips, 'chain': chain, 'fat': fat, **{k: q[k] for k in ('cuts', 'heat', 'res', 'smooth', 'loose', 'also', 'cold') if k in q}}


def crawl(q, V):
    """The bones of something on many legs, in the short way: hips, head, nose, jaw, tail as (z, y) off the side view; legs: one line of four places (x, y, z) each, shoulder knee ankle tip, front pair first, for its left side (or dict(L=, R=)
    where the two are not alike). The right side is looked for in the mirror; every joint goes into the middle of the limb by itself. `body`: what fills the trunk: [(z, y), (z, y), radius in shares of the height]."""
    H = np.ptp(V[:, 1]); v3 = lambda p: np.array(p if len(p) == 3 else [0, p[1], p[0]], float); mid = q.get('mid', 0.)
    def middle(p, d, r):
        d = d / np.linalg.norm(d); p = p.copy()
        for _ in range(3):
            e = V - p; a = e @ d; b = np.linalg.norm(e - a[:, None] * d, axis=1); m = (np.abs(a) < .035 * H) & (b < r * H)
            if m.sum() < 6: break
            c = V[m]; p = p + ((c.min(0) + c.max(0)) / 2 - p) * .8; p -= d * ((p - c.mean(0)) @ d) * 0
        return p
    B = [('hips', None, v3(q['hips']))]; chain = {'hips': 'head'}; tips = {'head': v3(q['nose'])}
    for n, (on, root, end) in q.get('more', {}).items():                # somebody who grows out of its back: bones of her own, {name: (parent, root, end or the bone that goes on)}; '*' at the end of a name: both sides
        for s, g in (('L', 1), ('R', -1)) if n[-1] == '*' else (('', 1),): b = n.rstrip('*') + s; B.append((b, on.replace('*', s), v3(root) * [g, 1, 1])); chain[b] = end.replace('*', s) if isinstance(end, str) else None; tips.update({} if isinstance(end, str) else {b: v3(end) * [g, 1, 1]})
    B.append(('head', q.get('on', 'hips'), v3(q['head'])))
    if 'jaw' in q: B.append(('jaw', 'head', v3(q['jaw'][0]))); tips['jaw'] = v3(q['jaw'][1])
    t = [v3(p) for p in q.get('tail', [])]
    for k in range(len(t) - 1): B.append((f'tail{k + 1}', f'tail{k}' if k else 'hips', t[k])); chain[f'tail{k + 1}'] = f'tail{k + 2}' if k + 2 < len(t) else None
    if t: tips[f'tail{len(t) - 1}'] = t[-1]
    f = q.get('fat', .03); fat = {'hips': f * 2, 'head': f}
    for i, l in enumerate(q['legs']):
        for s, g in (('L', 1), ('R', -1)):
            P = [np.array(p, float) for p in (l[s] if isinstance(l, dict) else l)]
            if g < 0 and not isinstance(l, dict): P = [p * [-1, 1, 1] + [2 * mid, 0, 0] for p in P]
            r = q.get('leg', .09); P[1:3] = [middle(P[k], P[k + 1] - P[k - 1], r) for k in (1, 2)]; P[3] = V[((V - P[3]) ** 2).sum(1).argmin()]; n = f'leg{2 * i + (1 if g > 0 else 2)}'
            for k, x in enumerate('abc'): B.append((n + x, n + 'abc'[k - 1] if k else 'hips', P[k])); chain[n + x] = n + 'abc'[k + 1] if k < 2 else None; fat[n + x] = q.get('thick', .012)
            tips[n + 'c'] = P[3]
    fat.update(q.get('fats', {})); also = {b: [(v3(a), v3(c), r) for a, c, r in L] for b, L in ({'hips': q['body']} | q.get('also', {}) if 'body' in q else q.get('also', {})).items()}; return {'bones': B, 'tips': tips, 'chain': chain, 'fat': fat, 'also': also, **{k: q[k] for k in ('cuts', 'heat', 'res', 'smooth', 'loose', 'cold') if k in q}}


def fly(q, V):
    """The bones of a bird: hips, chest, neck, head, nose, jaw, tail as (z, y) off the side view; wing: shoulder, elbow, wrist, tip and leg: hip, claws of its left side as (x, y, z), or dict(L=, R=)."""
    v3 = lambda p: np.array(p if len(p) == 3 else [0, p[1], p[0]], float); names = ['hips', 'chest', 'neck', 'head']; B = [(n, names[i - 1] if i else None, v3(q[n])) for i, n in enumerate(names)]; tips = {'head': v3(q['nose'])}; chain = dict(zip(names, names[1:])); f = q.get('fat', .03); fat = {'hips': f * 1.6, 'chest': f * 1.8, 'neck': f, 'head': f}
    if 'jaw' in q: B.append(('jaw', 'head', v3(q['jaw'][0]))); tips['jaw'] = v3(q['jaw'][1])
    B.append(('tail1', 'hips', v3(q['tail'][0]))); tips['tail1'] = v3(q['tail'][1])
    for s, g in (('L', 1), ('R', -1)):
        P = [np.array(p, float) for p in q['wing'][s]] if isinstance(q['wing'], dict) else [np.array(p, float) * [g, 1, 1] for p in q['wing']]; J = [np.array(p, float) for p in q['leg'][s]] if isinstance(q['leg'], dict) else [np.array(p, float) * [g, 1, 1] for p in q['leg']]
        for k in range(3): B.append((f'wing{k + 1}{s}', f'wing{k}{s}' if k else 'chest', P[k])); chain[f'wing{k + 1}{s}'] = f'wing{k + 2}{s}' if k < 2 else None; fat[f'wing{k + 1}{s}'] = f * .5
        tips[f'wing3{s}'] = P[3]; B.append(('leg' + s, 'hips', J[0])); tips['leg' + s] = J[1]; fat['leg' + s] = f * .5
    fat.update(q.get('fats', {})); also = {b: [(v3(a), v3(c), r) for a, c, r in L] for b, L in q.get('also', {}).items()}; return {'bones': B, 'tips': tips, 'chain': chain, 'fat': fat, 'also': also, **{k: q[k] for k in ('cuts', 'heat', 'res', 'smooth', 'loose', 'cold') if k in q}}


def planted(q, at, tips):
    """Every leg that goes is turned at its shoulder until its tip is on the floor; pincers (`carry`: how many pairs in front) stay as they were."""
    A = {}
    for i in range(q.get('carry', 0), len(q['legs'])):
        for n in (f'leg{2 * i + 1}', f'leg{2 * i + 2}'):
            a, b, e = at[n + 'a'], at[n + 'b'], tips[n + 'c']; d = e - a; L = np.linalg.norm(d); h = np.hypot(d[0], d[2]); y = -min(a[1], L * .98); g = np.array([d[0] / h, 0, d[2] / h]) * np.sqrt(L * L - y * y) + [0, y, 0]; R = onto(d, g)
            for x, u, w in (('a', a, b), ('b', b, at[n + 'c']), ('c', at[n + 'c'], e)): A[n + x] = tuple(R @ (w - u))
    T = [b for b in at if b[:4] == 'tail']; A.update({b: level((tips[b] if b in tips else at[c]) - at[b]) for b, c in zip(T, T[1:] + [None])}); return A


def hold(name, V, F, S):
    """Bones, tips and who holds what: heat through flesh, then smoothed over the skin; small loose things move whole."""
    G = Skin(name, V, F); Fl = rig.Flesh(G); S = S(Fl); bones, at = [], {}
    for nm, par, w in S['bones']: at[nm] = len(bones); bones.append((nm, at[par] if par else -1, np.asarray(w, float)))
    W, _ = rig.hold(Fl, bones, S, S.get('res', 150)); W = rig.smooth(Fl, W, S.get('smooth', 3)); W, _ = rig.stiffen(Fl, W, S); return [b[0] for b in bones], {b[0]: b[2] for b in bones}, {b[0]: (bones[b[1]][0] if b[1] >= 0 else None) for b in bones}, S['tips'], W[Fl.of], S


def bent(V, N, W, bn, at, kin, tips, pose, aim, pole={}):
    """It is bent straight, bone by bone from the root: the skin follows its weights, the joints and the ends with it."""
    R, new = {}, {}; kid = lambda b: next((at[c] for c in bn if kin[c] == b), tips.get(b))
    for b in bn:
        p = kin[b]; Q = R[p] if p else np.eye(3); new[b] = new[p] + Q @ (at[b] - at[p]) if p else at[b].copy()
        if b in aim: a = aim[b]; e = tips[b] if b in tips else kid(b); d = Q @ (e - at[b]); Q = onto(d, a[:3]) @ Q; Q = twist(a[:3], a[3]) @ Q if len(a) > 3 else Q
        q = b.replace('fore', 'hand')
        if q in pole and b in aim:                                         # what a fist holds lies along +Z in the attitude all are made in: more than half of the turn is the forearm's, the rest the wrist's
            a = np.array(aim[b][:3], float); a /= np.linalg.norm(a); f = lambda v: v - a * (v @ a); u, w = f(Q @ np.array(pole[q], float)), f(np.array([0, 0, 1.])); d = np.degrees(np.arctan2(np.cross(u, w) @ a, u @ w)); Q = twist(a, d * (.6 if b != q else 1.)) @ Q; b == q and print(f'  {b}: turned {d:.0f} more at the wrist')
        if b in pose: Q = about(*pose[b]) @ Q
        R[b] = Q
    M = np.stack([R[b] for b in bn]); O = np.stack([at[b] for b in bn]); T = np.stack([new[b] for b in bn]); L = np.einsum('vb,bij->vij', W, M); out = np.einsum('vij,vj->vi', L, V) + W @ (T - np.einsum('bij,bj->bi', M, O)); n = np.einsum('vij,vj->vi', L, N); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; return out, n, new, {b: new[b] + R[b] @ (t - at[b]) for b, t in tips.items()}


def planted4(V, W, bn, at, tips):
    """Four feet, four heights: each leg is made longer or shorter from the hip down until its own sole lies where the lowest one does."""
    lo = {}; V = V.copy(); at, tips = dict(at), dict(tips)
    for top, L in (('arm', ('arm', 'fore', 'hand', 'paw')), ('thigh', ('thigh', 'shin', 'hock', 'foot'))):
        for q in 'LR':
            e = L[-1] + q; m = W[:, bn.index(e)] > .5
            if m.sum() > 5: lo[e] = (float(np.quantile(V[m, 1], .01)), top + q, [b + q for b in L])
    y = min(v[0] for v in lo.values())
    for e, (h, top, L) in lo.items():
        d = y - h
        if abs(d) < .004: continue
        w = np.clip(W[:, [bn.index(b) for b in L]].sum(1), 0, 1); a = at[top][1]; k = lambda Y: np.clip((a - Y) / (a - h - .10 * (a - h)), 0, 1); V[:, 1] += d * w * k(V[:, 1])
        for b in L: at[b] = at[b] + [0, d * float(k(at[b][1])), 0]
        tips[e] = tips[e] + [0, d, 0]; print(f'  {e}: set down by {-d:.3f} m')
    return V, at, tips


def hang(V, N, m, wrist, way):
    """A thing on a chain is no part of the arm: however the hand was turned, it hangs from it straight down (or the way the book says)."""
    P = V[m]; g = P[np.linalg.norm(P - wrist, axis=1).argmin()]; d = P.mean(0) - g; R = onto(d, way); V[m] = (P - g) @ R.T + g; N[m] = N[m] @ R.T


level = lambda d: np.array([0, d[1], np.hypot(d[0], d[2]) * (1 if d[2] > 0 else -1)])          # the same way, in the middle plane


def even(bn, at, kin, tips, swing=1.):
    """Something on four legs that was cast looking round, or in the middle of a step: its back in one plane, and every bone of a leg along the mean of itself and its fellow in the mirror."""
    end = lambda b: tips[b] if b in tips else next((at[c] for c in bn if kin[c] == b and (b[-1] not in 'LR' or c[-1] == b[-1])), None); trunk = [b for b in ('hips', 'spine', 'spine2', 'chest', 'neck', 'neck2') if b in at]; A = {}
    for b, c in zip(trunk, trunk[1:] + ['head']): d = at[c] - at[b]; A[b] = np.array([0, d[1], np.hypot(d[0], d[2]) * (1 if d[2] > 0 else -1)])
    d = tips['head'] - at['head']; A['head'] = np.array([0, d[1], np.hypot(d[0], d[2])])
    A.update({b: level(tips.get(b, end(b)) - at[b]) for b in bn if b[:4] == 'tail'})
    for b in bn:
        if b[-1] == 'L' and b[:-1] in ('arm', 'fore', 'hand', 'paw', 'thigh', 'shin', 'hock', 'foot'): l, r = (end(b[:-1] + q) - at[b[:-1] + q] for q in 'LR'); m = (l / np.linalg.norm(l) + r / np.linalg.norm(r) * [-1, 1, 1]) / 2; A[b] = l / np.linalg.norm(l) * (1 - swing) + m * swing; A[b[:-1] + 'R'] = r / np.linalg.norm(r) * (1 - swing) + m * [-1, 1, 1] * swing
    return A


def easy(q, V, F):
    """The short way to say where the joints of a beast are: read off its side view as (z, y), the mean of left and right; which leg is where, and how the body lies across, is found in the skin itself."""
    if 'side' not in q: return q
    from slices import cut
    q = dict(q); H = np.ptp(V[:, 1]); v3 = lambda p: np.array(p if len(p) == 3 else [0, p[1], p[0]], float); T = [v3(p) for p in q['trunk']]; clean = q.get('clean', .30 * H); q['snap'] = 0
    def across(z, y, w=.04, h=.16): m = (np.abs(V[:, 2] - z) < w * H) & (np.abs(V[:, 1] - y) < h * H); return float(np.quantile(V[m, 0], (.04, .96)).mean()) if m.sum() > 8 else 0.
    for p, o in zip(T, q['trunk']): p[0] = o[0] if len(o) == 3 else across(p[2], p[1])
    k = np.array([.25, .5, .25]); X = np.array([p[0] for p in T]); X[1:-1] = np.convolve(X, k, 'valid'); [p.__setitem__(0, x) for p, x, o in zip(T, X, q['trunk']) if len(o) < 3]; q['trunk'] = T; n = v3(q['nose']); m = np.zeros(len(V), bool) if len(q['nose']) == 3 else (np.abs(V[:, 1] - n[1]) < .05 * H) & (V[:, 2] > n[2] - .05 * H); n[0] = V[m, 0].mean() if m.any() else n[0] or T[-1][0]; q['nose'] = n
    def legs(y, a, b):
        """The two legs of a pair at this height: their middles, left first."""
        L = [(l, p) for l, p, r in cut(V, F, y) if l > .02 * H and min(a, b) - .16 * H < p[2] < max(a, b) + .16 * H and np.hypot(r[0], r[2]) < .22 * H]
        if len(L) < 2: return None
        c = sum(l * p[0] for l, p in L) / sum(l for l, _ in L); o = []
        for s in (1, -1): G = [(l, p) for l, p in L if (p[0] - c) * s > 0]; o.append(sum(l * p for l, p in G) / sum(l for l, _ in G) if G else None)
        return o if o[0] is not None and o[1] is not None else None
    for w in ('fore', 'hind'):
        if isinstance(q[w], dict): continue                                 # told joint by joint, left and right
        J = [v3(p) for p in q[w]]; at = {i: g for i, p in enumerate(J[:-1]) if p[1] <= clean and (g := legs(p[1], p[2], p[2]))}; zc = np.interp(clean, [p[1] for p in J[::-1]], [p[2] for p in J[::-1]]); top = legs(clean, zc, zc) or at[min(at)]; m = (top[0][2] + top[1][2]) / 2; q[w] = {}
        for s, n in (('L', 0), ('R', 1)):
            P = []
            for i, p in enumerate(J[:-1]): f = min(1, max(0, (p[1] - clean) / (J[0][1] - clean + 1e-9))); P.append(at[i][n].copy() if i in at else np.array([top[n][0] * (1 - f * q.get('in', .25)) + T[3 if w == 'fore' else 0][0] * f * q.get('in', .25), p[1], p[2] + (top[n][2] - m) * (1 - .5 * f)]))
            P.append(P[-1] + [0, J[-1][1] - J[-2][1], J[-1][2] - J[-2][2]]); q[w][s] = P
    if 'jaw' in q: q['jaw'] = [v3(p) + (T[-1][0], 0, 0) for p in q['jaw']]
    if 'ears' in q:
        y0, z0, z1 = q['ears']; hx = T[-1][0]; m = (V[:, 1] > y0) & (V[:, 2] > z0) & (V[:, 2] < z1); e = {}
        for s, g in (('L', 1), ('R', -1)): k = m & ((V[:, 0] - hx) * g > 0); P = V[k]; tip = P[P[:, 1].argmax()]; b = P[P[:, 1] < y0 + .25 * (tip[1] - y0)].mean(0); e[s] = [b, tip]
        q['ears'] = e
    if 'tail' in q:
        q['tail'] = [v3(p) + (0 if len(p) == 3 else across(p[0], p[1], .02, .06), 0, 0) for p in q['tail']]
    return q


def drape(V, F, W, bn, at, r):
    """A cape on a beast hangs from its back: what is nearer to the back than to the hooves by the way over the skin leaves the legs alone, the more the lower it hangs."""
    g = gown(V, F, {**at, 'footL': at['footL'], 'footR': at['footR'], 'neck': np.array([0, at['chest'][1] * 1.2, 0])}, r | {'legs': [at['pawL'], at['pawR'], *r.get('legs', ())]}, back=[at['spine'] + (0, 9, 0), at['spine2'] + (0, 9, 0), at['chest'] + (0, 9, 0)]); limb = [i for i, b in enumerate(bn) if b[:-1] in ('arm', 'fore', 'hand', 'paw', 'thigh', 'shin', 'hock', 'foot')]; tr = ['hips', 'spine', 'spine2', 'chest']; z = np.array([at[b][2] for b in tr]); y0 = at['hips'][1]
    k = np.where(g, np.clip((y0 * 1.02 - V[:, 1]) / (.25 * y0), 0, 1), 0)[:, None]; w = W[:, limb].sum(1, keepdims=True) * k; W[:, limb] *= 1 - k; o = np.argsort(z); u = np.clip(np.interp(V[:, 2], z[o], np.arange(4)), 0, 3); a = np.floor(u).astype(int).clip(0, 2)
    for i in range(3): m = a == i; W[m, bn.index(tr[o[i]])] += (w[:, 0] * (1 - u + a))[m]; W[m, bn.index(tr[o[i + 1]])] += (w[:, 0] * (u - a))[m]
    print(f'  drape: {g.mean() * 100:.0f} % of the corners'); return W


def gown(V, F, at, r, back=None):
    """What is skirt and what is leg, told by the way over the skin: a point that is nearer to the waist than to the boots is cloth, however close it hangs to the leg; the inside of the skirt too. `cloth` of the book: more points it hangs from; `legs`: points that are leg."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra
    _, w = np.unique(np.round(V / 1e-4).astype(int), axis=0, return_inverse=True); w = w.ravel(); n = w.max() + 1; P = np.zeros((n, 3)); P[w] = V; f = w[F]; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); l = np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1) + 1e-6; G = coo_matrix((l, (e[:, 0], e[:, 1])), (n, n)).tocsr(); s = at['neck'][1] / 1.5
    near = lambda L: [int(((P - np.array(p)) ** 2).sum(1).argmin()) for p in L]; hp = at['hips']; ang = np.arctan2(P[:, 0] - hp[0], P[:, 2] - hp[2]); rad = np.hypot(P[:, 0] - hp[0], P[:, 2] - hp[2]); ring = []; m = (np.abs(P[:, 1] - hp[1]) < .05 * s) & (rad < .5 * s)
    for a in np.linspace(-np.pi, np.pi, 25)[:-1]: k = np.where(m & (np.abs((ang - a + np.pi) % (2 * np.pi) - np.pi) < .14))[0]; len(k) and ring.append(k[rad[k].argmax()])
    if back is not None: top = lambda p: (k := np.where(np.hypot(P[:, 0] - p[0], P[:, 2] - p[2]) < .06 * s)[0])[P[k, 1].argmax()]; ring = [int(top(p)) for p in back]
    a = dijkstra(G, directed=False, indices=ring + near(r.get('cloth', ())), min_only=True); b = dijkstra(G, directed=False, indices=near([at['foot' + q] - (0, at['foot' + q][1] * .8, 0) for q in 'LR'] + list(r.get('legs', ()))), min_only=True); return ((a < b) & (P[:, 1] < hp[1]))[w]


def limb(V, at, tips, L):
    """What is leg however long the way over the skin: whatever is nearer to its axis than (hip, knee, ankle, toe) metres; `hem` = (y, x): below y everything further out than x."""
    m = np.zeros(len(V), bool)
    if not L: return m
    for q in 'LR':
        P = [at['thigh' + q], at['shin' + q], at['foot' + q], tips['foot' + q]]; r = list(L[:4]) + [L[2]] * (4 - len(L[:4]))
        for k in range(3): d = P[k + 1] - P[k]; t = np.clip((V - P[k]) @ d / (d @ d), 0, 1); m |= np.linalg.norm(V - P[k] - d * t[:, None], axis=1) < r[k] + (r[k + 1] - r[k]) * t
        if len(L) > 4: m |= (V[:, 1] < L[4]) & ((V[:, 0] - at['hips'][0]) * (1 if q == 'L' else -1) > L[5])
    return m


def region(b):
    q = b[-1]
    if b[:3] == 'hng': return 'arm' + 'LR'[b[3] == 'B']
    if b[:4] == 'wing': return 'arm' + q
    if b in ('legL', 'legR'): return b
    if q in 'LR' and b[:-1] in ('clav', 'arm', 'fore', 'hand', 'paw', 'fing', 'tip'): return 'arm' + q
    if q in 'LR' and b[:-1] in ('thigh', 'shin', 'hock', 'foot'): return 'leg' + q
    if b[:3] == 'leg': n = int(b[3:-1]); return ('arm' if n < 3 else 'leg') + 'RL'[n % 2]
    return 'head' if b[:3] in ('hea', 'jaw', 'ear') or b == 'neck2' else 'torso'


def sheets(d, S, V, N, UV, F):
    """The Studio's own three pictures on our sheet: colour, roughness and metal, relief turned into the frame of the light body."""
    T = FG.Model._tangents(V, N, UV, F); q, m = raster(UV, F, np.column_stack([N, T]).astype(float), S); n, t, w = q[..., :3], q[..., 3:6], np.sign(q[..., 6:7]); n = n / (np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9); t = t - n * (t * n).sum(-1, keepdims=True); t /= np.linalg.norm(t, axis=-1, keepdims=True) + 1e-9; b = np.cross(n, t) * w
    o = d['norm'].astype(float); o /= np.linalg.norm(o, axis=-1, keepdims=True) + 1e-9; bad = ~m | ~np.isfinite(o).all(-1) | ((o * n).sum(-1) < .05); H = np.stack([(o * t).sum(-1), (o * b).sum(-1), np.maximum((o * n).sum(-1), .15)], -1); H[bad] = [0, 0, 1]; H /= np.linalg.norm(H, axis=-1, keepdims=True); miss = m & ~d['hit'] if 'hit' in d else m & False
    B = d['base'].astype(np.float32) / 255; O = np.dstack([d['ao'], d['rough'], d['metal']]).astype(np.float32) / 255; ok = m & ~miss; return spread(B, ok).astype(np.float32), spread(O, ok).astype(np.float32), (spread(H, ok) * .5 + .5).astype(np.float32), float(miss.sum() / max(1, m.sum()))


def welded(V): q = np.unique(np.round(V / 1e-4).astype(np.int64), axis=0, return_inverse=True)[1]; return q.reshape(-1)


def bones_at(at, kin, bn, turn):
    """Where every bone is when some of them are turned ({bone: (x, y, z) degrees}, each on top of what its parent did)."""
    R, P = {}, {}
    for b in bn: p = kin[b]; Q = R[p] if p else np.eye(3); P[b] = P[p] + Q @ (at[b] - at[p]) if p else at[b].copy(); R[b] = Q @ about(*turn[b]) if b in turn else Q
    return R, P


def wrung(V, W, bn, at, kin, turn):
    R, P = bones_at(at, kin, bn, turn); X = np.zeros_like(V)
    for i, b in enumerate(bn):
        m = W[:, i] > 0
        if m.any(): X[m] += W[m, i:i + 1] * ((V[m] - at[b]) @ R[b].T + P[b])
    return X


def poses(bn, kind):
    """What a body is put through before anybody sees it: long steps, deep knees, arms up, out and across, a bow, a twist."""
    A = []
    if kind == 'man':
        for a, b in (('L', 'R'), ('R', 'L')): A += [{'thigh' + a: (-55, 0, 0), 'shin' + a: (50, 0, 0), 'thigh' + b: (32, 0, 0), 'shin' + b: (25, 0, 0)}, {'thigh' + a: (-20, 0, 0), 'shin' + a: (95, 0, 0), 'thigh' + b: (-85, 0, 0), 'shin' + b: (85, 0, 0)}]
        s = {'L': 1, 'R': -1}
        A += [{**{'arm' + q: (0, 0, 75 * s[q]) for q in 'LR'}, **{'clav' + q: (0, 0, 20 * s[q]) for q in 'LR'}}, {**{'arm' + q: (-95, 0, 0) for q in 'LR'}, **{'fore' + q: (-60, 0, 0) for q in 'LR'}}, {**{'arm' + q: (40, 0, 0) for q in 'LR'}, **{'fore' + q: (-95, 0, 0) for q in 'LR'}}, {'spine': (30, 0, 0), 'chest': (28, 0, 0), 'neck': (-25, 0, 0)}, {'spine': (0, 28, 0), 'chest': (0, 28, 0)}, {'neck': (25, 0, 0), 'head': (25, 30, 0)}]
    elif kind == 'quad':
        fr, hi = [b for b in ('arm', 'fore', 'hand') if b + 'L' in bn], [b for b in ('thigh', 'shin', 'hock') if b + 'L' in bn]
        for a, b in (('L', 'R'), ('R', 'L')): A += [{'arm' + a: (-35, 0, 0), 'arm' + b: (35, 0, 0), 'fore' + b: (-35, 0, 0), 'thigh' + a: (32, 0, 0), 'thigh' + b: (-38, 0, 0), 'shin' + b: (25, 0, 0)}, {'arm' + a: (30, 0, 0), 'fore' + a: (-75, 0, 0), 'hand' + a: (55, 0, 0), 'thigh' + b: (-35, 0, 0), 'shin' + b: (55, 0, 0), 'hock' + b: (-50, 0, 0)}]
        A += [{'spine': (16, 0, 0), 'spine2': (16, 0, 0), 'neck': (30, 0, 0), 'neck2': (25, 0, 0)}, {'spine': (0, 14, 0), 'spine2': (0, 14, 0), 'neck': (0, 28, 0), 'neck2': (0, 24, 0)}, {'neck': (-25, 0, 0), 'neck2': (-20, 0, 0)}]
    return A


def relax(V, F, W, bn, at, kin, own, kind, rounds=14, least=1.7, cut=2.6, far=.035):
    """Where the skin would be drawn out in any of these poses its weights are shared out with its neighbours, a little further every round; what is a web even then (two parts that only lay beside each other when it was cast) is cut."""
    from scipy.sparse import coo_matrix, diags
    q = welded(V); n = q.max() + 1; H = np.ptp(V[:, 1]); f = q[F]; body = own[F[:, 0]] == 0; E = np.unique(np.sort(np.concatenate([f[body][:, [0, 1]], f[body][:, [1, 2]], f[body][:, [2, 0]]]), 1), axis=0); E = E[E[:, 0] != E[:, 1]]; P = np.zeros((n, 3)); P[q] = V; w = np.zeros((n, W.shape[1])); w[q] = W; l0 = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1); A = coo_matrix((np.ones(len(E) * 2), (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), (n, n)).tocsr(); M = diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A; T = poses(bn, kind); first = None
    if not T: return W, F
    for k in range(rounds + 1):
        worst = np.zeros(len(E))
        for t in T: X = wrung(P, w, bn, at, kin, t); worst = np.maximum(worst, np.where((l := np.linalg.norm(X[E[:, 0]] - X[E[:, 1]], axis=1)) > l0 + far * H * .35, l / (l0 + .004 * H), 0))
        hot = worst > least; first = int(hot.sum()) if first is None else first
        if k == rounds or not hot.any(): break
        z = np.zeros(n); z[E[hot].ravel()] = 1
        for _ in range(3): z = np.maximum(z, (A @ z > 0) * .999)
        z = np.clip(M @ z, 0, 1)[:, None] * .8
        for _ in range(3): w = w * (1 - z) + (M @ w) * z
    bad = np.zeros(n, bool); web = worst > cut; key = set(map(tuple, E[web])); drop = np.array([body[i] and sum(tuple(sorted((f[i][a], f[i][b]))) in key for a, b in ((0, 1), (1, 2), (2, 0))) >= 1 for i in range(len(F))]) if web.any() else np.zeros(len(F), bool); w /= w.sum(1, keepdims=True) + 1e-12
    print(f'  relaxed: {first} edges drawn out, {int(hot.sum())} left after {k} rounds; {int(drop.sum())} triangles of web cut'); W = np.where((own == 0)[:, None], w[q], W); return W, F[~drop]


def apart(V, F, W, bn, at, tips, own, y1):
    """Below y1 every point belongs to one leg and only to that; the skin that was cast from thigh to thigh is cut, and each inside is closed."""
    def way(q):
        L = [at['thigh' + q], at['shin' + q], at['foot' + q], tips['foot' + q]]; d = np.full(len(V), 9.)
        for a, b in zip(L, L[1:]): t = np.clip((V - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)[:, None]; d = np.minimum(d, np.linalg.norm(V - a - (b - a) * t, axis=1))
        return d
    s = np.where(way('L') < way('R'), 0, 1); legs = {q: [bn.index(b + q) for b in ('thigh', 'shin', 'foot') if b + q in bn] for q in 'LR'}; low = (own == 0) & (V[:, 1] < y1); k = np.clip((y1 - V[:, 1]) / (.10 * y1), 0, 1)
    for q, o, n in (('L', 'R', 0), ('R', 'L', 1)):
        m = low & (s == n)
        for i, j in zip(legs[q], legs[o]): g = W[m, j] * k[m]; W[m, i] += g; W[m, j] -= g
    lg = W[:, legs['L'] + legs['R']].sum(1); f = low[F].all(1) & (s[F].min(1) != s[F].max(1)) & (V[F][..., 1].max(1) < y1 * .97) & (lg[F].min(1) > .35); print(f'  legs apart below {y1:.2f}: {int(f.sum())} triangles between them cut'); return W, closed(V, F[~f], F[f])


def closed(V, F, gone):
    """The holes along which something was cut off are closed with what corners there are, a fan over each."""
    q = welded(V); edge = {}
    for t in F:
        a = q[t]
        for i in range(3): edge[(a[i], a[(i + 1) % 3])] = (t[i], t[(i + 1) % 3])
    rim = set(q[gone].ravel()); nxt = {}
    for (a, b), (i, j) in edge.items():
        if (b, a) not in edge and a in rim and b in rim: nxt[b] = (a, j, i)
    new, seen = [], set()
    for st in list(nxt):
        if st in seen: continue
        L, c = [], st
        while c in nxt and c not in seen and len(L) < 400: seen.add(c); a, j, i = nxt[c]; L.append(j); c = a
        if len(L) > 2 and c == st: new += [(L[0], L[i], L[i + 1]) for i in range(1, len(L) - 1)]
    return np.concatenate([F, np.array(new, F.dtype)]) if new else F


def swept(V, F, own, hip, small=40):
    """Where webs were cut and hidden legs left out, splinters stay behind and stand in the air beside the hem: whatever hangs together in fewer than `small` triangles below the hips goes."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    _, q = np.unique(np.round(V, 4), axis=0, return_inverse=True); f = q.ravel()[F]; n, l = connected_components(coo_matrix((np.ones(2 * len(f)), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), shape=(q.max() + 1,) * 2), directed=False); l = l[f[:, 0]]
    k = np.bincount(l, minlength=n); bad = (k[l] < small) & (own[F[:, 0]] == 0) & (V[F][..., 1].max(1) < hip); print(f'  splinters: {int(bad.sum())} triangles below the hips swept up'); return F[~bad]


def chained(V, W, bn, at, kin, tips, own, L):
    """What hangs gets bones of its own: {name: dict(on=the bone it hangs from, line=[root, ..., end], box=((x0, x1), (y0, y1), (z0, z1)) or own=n, soft=metres over which it takes over, rear=((y, z), ...): only what lies behind this line, bow=and so much further forward for every metre to the side, ease=it shares with its neighbours to both sides, so far)}; the bones are hng<name>1.. (hangs of quickfolk.js)."""
    for n, c in L.items():
        P = [np.array(p, float) for p in c['line']]; k = len(P) - 1; names = [f'hng{n}{i + 1}' for i in range(k)]
        for i, b in enumerate(names): bn.append(b); at[b] = P[i]; kin[b] = names[i - 1] if i else c['on']
        tips[names[-1]] = P[-1]; W = np.column_stack([W, np.zeros((len(V), k))]); s = np.r_[0, np.cumsum([np.linalg.norm(b - a) for a, b in zip(P, P[1:])])]; best, u = np.full(len(V), 9.), np.zeros(len(V))
        for i in range(k): d = P[i + 1] - P[i]; t = np.clip((V - P[i]) @ d / (d @ d), 0 if i else -9, 1 if i < k - 1 else 9); e = np.linalg.norm(V - P[i] - d * np.clip(t, 0, 1)[:, None], axis=1); m = e < best; best[m], u[m] = e[m], (s[i] + t * (s[i + 1] - s[i]))[m]
        if 'own' in c: m = own == c['own'] + 1; g = np.where(m, 1., 0.)
        else: b = np.array(c['box'], float); m = (own == 0) & (V > b[:, 0]).all(1) & (V < b[:, 1]).all(1) & (best < c.get('r', 9)); m = m & (V[:, 2] < np.interp(V[:, 1], *np.array(c['rear'], float).T) + c.get('bow', 0) * np.abs(V[:, 0])) if 'rear' in c else m; g = np.where(m, np.clip(u / c.get('soft', .12), 0, 1), 0.); g = g * g * (3 - 2 * g); g = g * np.clip((c['ease'] - np.abs(V[:, 0] - P[0][0])) / c['ease'] * 2, 0, 1) if 'ease' in c else g
        z = np.clip(np.interp(u, (s[:-1] + s[1:]) / 2, np.arange(k)), 0, k - 1); a = np.floor(z).astype(int); r = z - a; W[:, :-k] *= 1 - g[:, None]; j = np.arange(len(V)); W[j, len(bn) - k + a] += g * (1 - r); W[j, len(bn) - k + np.minimum(a + 1, k - 1)] += g * r; print(f'  {n}: {int(m.sum())} corners on {k} bones of their own')
    return W


def grown(V, F, W, own, i, whole):
    """What grew out of the skin or lies round it goes with the skin: every point with the nearest, or a whole piece with the place it stands in."""
    from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    body, m = own == 0, np.flatnonzero(own == i); d, j = cKDTree(V[body]).query(V[m], k=6); w = W[body][j]; w = (w / (d[..., None] + 1e-3)).sum(1); w /= w.sum(1, keepdims=True)
    if not whole: return w
    _, q = np.unique(np.round(V / 1e-4).astype(np.int64), axis=0, return_inverse=True); q = q.reshape(-1); E = q[np.concatenate([F[:, :2], F[:, 1:]])]; g = connected_components(coo_matrix((np.ones(len(E)), (E[:, 0], E[:, 1])), (q.max() + 1,) * 2), False)[1][q[m]]
    for k in np.unique(g): h = np.flatnonzero(g == k); w[h] = w[h[d[h, 0].argmin()]]
    return w


def shaped(V, N, W, bn, at, kin, tips, S):
    """Another beast out of the same body: each bone's flesh is made longer, thicker or smaller about its joint ({bone or its first letters: factor or (x, y, z)}), and what hangs on it moves along."""
    k = {b: np.ones(3) for b in bn}
    for q, f in S.items():
        for b in bn:
            if b == q or (q[-1] == '*' and b.startswith(q[:-1])) or b[:-1] == q or (q[-1] == '?' and b[:-1] == q[:-1]): k[b] = k[b] * f
    new = {}
    for b in bn: new[b] = new[kin[b]] + k[kin[b]] * (at[b] - at[kin[b]]) if kin[b] else at[b].copy()
    X, M = np.zeros_like(V), np.zeros_like(N)
    for i, b in enumerate(bn): w = W[:, i:i + 1]; X += w * (new[b] + k[b] * (V - at[b])); M += w * (N / k[b])
    return X, M / (np.linalg.norm(M, axis=1, keepdims=True) + 1e-9), new, {b: new[b] + k[b] * (p - at[b]) for b, p in tips.items()}


def moved(V, N, own, L):
    """A part set right before anything gets bones: tusks shortened and turned out, antlers made larger, a belly drawn out. Each: where (box ((x0, x1), (y0, y1), (z0, z1)) or egg ((x, y, z), (rx, ry, rz)), soft), about which point, turn (degrees about x, y, z), k (larger by, one number or three), shift, point (axis, from, to, k): the other two axes narrow to k from here to there; both: the right side too, in the mirror; own: which things, one or a list (0: the body)."""
    st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a + 1e-9), 0, 1))
    for t in L:
        for g in ((1, -1) if t.get('both') else (1,)):
            m, s = np.array([g, 1., 1.]), t.get('soft', .04); X = V * m; w = np.isin(own, t.get('own', 0)).astype(float)
            if 'box' in t:
                for i, (a, b) in enumerate(t['box']): w *= st(a - s, a + s, X[:, i]) * st(b + s, b - s, X[:, i])
            if 'egg' in t: w *= st(1 + t.get('soft', .25), 1, np.linalg.norm((X - t['egg'][0]) / t['egg'][1], axis=1))
            c, k = np.array(t['about'], float), np.ones(3) * t.get('k', 1); q = X - c; kk = np.tile(k, (len(V), 1))
            if 'point' in t: ax, a, b, e = t['point']; f = 1 + (e - 1) * st(a, b, X[:, ax]); kk[:, [i for i in range(3) if i != ax]] *= f[:, None]
            R = about(*t.get('turn', (0, 0, 0))); P = c + (q * kk) @ R.T + np.array(t.get('shift', (0, 0, 0)), float); M = (N * m / kk) @ R.T; M /= np.linalg.norm(M, axis=1, keepdims=True) + 1e-9
            V = V + w[:, None] * (P * m - V); N = N + w[:, None] * (M * m - N); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    return V, N


def make(name, r=None):
    from bodies import BODIES
    r = r or BODIES[name]; d = dict(np.load(os.path.join(RAW, r.get('from', name), 'low.npz'))); V, N, UV, F = d['V'].astype(float), d['N'].astype(float), d['UV'].astype(float), d['F']; d.setdefault('own', np.zeros(len(V), int)); S = d['base'].shape[0]; V, N = yaw(V, r['turn']), yaw(N, r['turn']); d['norm'] = yaw(d['norm'].astype(float).reshape(-1, 3), r['turn']).reshape(S, S, 3)
    V0 = V.copy()
    for (x0, x1), (y0, y1), (z0, z1), to, *ax in r.get('press', ()): ax = ax[0] if ax else 1; m = (d['own'] == 0) & (V > (x0, y0, z0)).all(1) & (V < (x1, y1, z1)).all(1); V[m, ax] = to + (V[m, ax] - to) * .08          # what a beast need not show
    Sh = sheets(d, S, V, N, UV, F); V, N = moved(V, N, d['own'], r['moved']) if 'moved' in r else (V, N); two = r['kind'] == 'man'; many = r['kind'] == 'crawler'; bird = r['kind'] == 'flyer'; bn, at, kin, tips, W, spec = hold(name, V, F[(own := d['own'])[F[:, 0]] == 0], lambda Fl: crawl(r['crawler'], V) if many else fly(r['flyer'], V) if bird else (man if two else quad)(r[r['kind']] if two else easy(r['quad'], V, F), Fl)); th = r.get('things', ())
    th = [dict(t, bone='load') if t['bone'][:5] == 'load:' else t for t in th]; back = [t['bone'][5:] for t in r.get('things', ()) if t['bone'][:5] == 'load:']          # 'load:chest': what comes off when he falls (src/anim/load.js) has one bone of its own, in the middle of all such things
    if back: m = np.isin(own, [i + 1 for i, t in enumerate(th) if t['bone'] == 'load']); at['load'] = (V[m].min(0) + V[m].max(0)) / 2; tips['load'] = at['load'] + [0, .1, 0]; kin['load'] = back[0]; bn = [*bn, 'load']; W = np.column_stack([W, np.zeros(len(V))])
    for i, t in enumerate(th): W[own == i + 1] = grown(V, F, W, own, i + 1, t['bone'] == 'root') if t['bone'] in ('root', 'skin') else np.eye(len(bn))[bn.index(t['bone'])]
    for i, t in enumerate(th):
        if 'but' in t: m = np.flatnonzero(own == i + 1); no = [j for j, b in enumerate(bn) if b.startswith(tuple(t['but'].split()))]; w = W[m]; w[:, no] = 0; w[w.sum(1) < .02, bn.index(t.get('else', 'spine'))] = 1; W[m] = w / w.sum(1, keepdims=True)          # a cloth that hangs beside a leg does not walk with it
    for (x0, x1), (y0, y1), (z0, z1), b in r.get('stiff', ()): m = (own == 0) & (V > (x0, y0, z0)).all(1) & (V < (x1, y1, z1)).all(1); W[m] = 0; W[m, bn.index(b)] = 1          # a shell, a tower on the back, an oven: no bone bends them
    for t in r.get('spare', ()): (x0, x1), (y0, y1), (z0, z1) = t['box']; e = t.get('soft', .10); m = (own == 0) * np.prod([np.clip((V[:, i] - a) / e + .5, 0, 1) * np.clip((b - V[:, i]) / e + .5, 0, 1) for i, (a, b) in enumerate(t['box'])], 0); no = [j for j, b in enumerate(bn) if b.startswith(tuple(t['but'].split()))]; g = W[:, no] * m[:, None]; W[:, no] -= g; W[:, bn.index(t['to'])] += g.sum(1)          # a belly does not walk with the leg beside it: what legs hold there goes to the trunk
    if r.get('drape'): W = drape(V, F, W, bn, at, r)
    if 'chains' in r: W = chained(V, W, bn, at, kin, tips, own, r['chains'])
    for i, t in enumerate(th):
        if t.get('late'): W[own == i + 1] = grown(V, F, W, own, i + 1, t['bone'] == 'root')          # what is tied into something that hangs goes with it: it is asked once more, after that has its bones
    if 'apart' in r: W, F = apart(V, F, W, bn, at, tips, own, r['apart'])
    aim = {**(even(bn, at, kin, tips, r.get('swing', 1.)) if not two and not many and not bird and r.get('even', 1) else {}), **(planted(r['crawler'], at, tips) if many else {}), **r.get('aim', {})}; V, N, at, tips = bent(V, N, W, bn, at, kin, tips, r.get('pose', {}), aim, {t['bone']: yaw(np.array([t.get('grip', t['along'])], float), r['turn'])[0] for t in th if t['bone'][:4] == 'hand'}); [hang(V, N, own == i + 1, at[t['bone']], t['hang']) for i, t in enumerate(th) if 'hang' in t]; V, N, at, tips = shaped(V, N, W, bn, at, kin, tips, r['shape']) if 'shape' in r else (V, N, at, tips); V, at, tips = planted4(V, W, bn, at, tips) if r['kind'] == 'quad' and r.get('plant', 1) else (V, at, tips); feet = [b for b in at if (b[:3] == 'leg' and b[-1] == 'c' and int(b[3:-1]) > 2 * r['crawler'].get('carry', 0) if many else b[:-1] in ('foot', 'paw'))]; c = at['hips'] - np.array([0, *r['aloft']]) if bird else np.array([at['hips'][0], V[:, 1].min(), np.mean([at[b][2] for b in feet])]); V -= c; at = {b: p - c for b, p in at.items()}; tips = {b: p - c for b, p in tips.items()}; ex = {}; kind = np.zeros(len(V))
    if two:
        s = at['neck'][1] / 1.5; more = [b for b in bn if b[:3] == 'hng' or b == 'load']; full = list(I.PLAN) + more; w = np.zeros((len(V), len(full))); w[:, [full.index(b) for b in bn]] = W; W, bn, kin = w, full, {**I.PLANTREE, **{b: kin[b] for b in more}}; m = own == 0; w = W[m]; I.fingers(V[m], bn, at, w); W[m] = w; keep = W[own > 0].copy(); cl = np.zeros(len(V))
        if r.get('skirt', 1): g = gown(V, F, at, r) & (W[:, [bn.index(b) for b in more]].sum(1) < .5) & ~limb(V, at, tips, r['limb'] if 'limb' in r else None); was = W.copy(); cl, _ = I.skirt(V, bn, at, W, s, F, free=g); leg = ~g & (V[:, 1] < at['hips'][1]); W[leg] = was[leg]; cl[leg] = 0; print(f'  skirt: {g.mean() * 100:.0f} % of the corners')
        if r.get('skirt', 1) and not r.get('bare'):                       # legs nobody sees under a closed skirt only come through it: they end a hand above the hem, and are thinner up to there
            a = np.arctan2(V[:, 0] - at['hips'][0], V[:, 2] - at['hips'][2]); lo = [V[g & (np.abs((a - k + np.pi) % (2 * np.pi) - np.pi) < .4), 1].min(initial=9.) for k in np.arange(8) * np.pi / 4]; hem = float(np.quantile(lo, .7)); hid = leg & (V[:, 1] > hem + .10 * s); n = len(F); mix = g[F].any(1) & leg[F].any(1) & (V[F][..., 1].max(1) < at['hips'][1] - .08 * s); F = F[~(hid[F].all(1) | mix)]          # where the leg had grown together with the cloth it is cut loose
            for q in 'LR':
                A, B = at['shin' + q], at['foot' + q]; m = leg & (W[:, [bn.index(b + q) for b in ('thigh', 'shin')]].sum(1) > .5); k = np.clip(((V - A) @ (B - A)) / ((B - A) @ (B - A)), -.5, 1); X = A + (B - A) * k[:, None]; V[m] = X[m] + (V - X)[m] * (1 - .35 * np.clip((V[m, 1:2] - hem + .02 * s) / (.10 * s), 0, 1))
            print(f'  hem at {hem:.2f} m, {n - len(F)} triangles of hidden leg left out')
        W[own > 0] = keep; cl[own > 0] = 0
        for q in r.get('fist', ''): j = bn.index('hand' + q); W[:, j] += W[:, bn.index('fing' + q)] + W[:, bn.index('tip' + q)]; W[:, [bn.index('fing' + q), bn.index('tip' + q)]] = 0
        made = {q: {} for q in r.get('fist', '')}                         # the game leaves such a fist and what it holds as they are, and is told which way the thing points
        for i, h in enumerate(th):
            if h['bone'][:4] != 'hand': continue
            P = V[own == i + 1]
            if 'hang' in h: made[h['bone'][4]] = dict(way=[0, 0, 1], at=[round(float(x), 4) for x in P[P[:, 1].argmax()] - at[h['bone']]], rad=h.get('rad', .02)); continue
            u = np.linalg.svd(P - P.mean(0), full_matrices=False)[2][0]; u = u if u[2] > 0 else -u; g = P.mean(0) + u * ((at[h['bone']] - P.mean(0)) @ u); made[h['bone'][4]] = dict(way=[round(float(x), 4) for x in u], at=[round(float(x), 4) for x in g - at[h['bone']]], rad=h.get('rad', .025))
        if cl.mean() < .012: k = [i for i, b in enumerate(bn) if not b.startswith('sk')]; W, bn = W[:, k], [bn[i] for i in k]
        ex = dict(**(dict(made=made) if made else {}), cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3)); pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    else: k = r.get('size', 1.); V = V * k; at = {b: p * k for b, p in at.items()}; tips = {b: p * k for b, p in tips.items()}; s = r.get('s', 1.) * k; pts = {}; ex = dict(rig=r['kind'], tips={b: [round(float(x), 5) for x in tips[b] - at[b]] for b in tips})
    if r.get('ease', 1) and not many and not bird: W, F = relax(V, F, W, bn, at, kin, own, r['kind'], **(r['ease'] if isinstance(r.get('ease'), dict) else {}))
    if two: F = swept(V, F, own, at['hips'][1])
    W[W < .015] = 0; W /= W.sum(1, keepdims=True); p = dict(r.get('paint', {})); own = p.pop('own', .6); p = {'look': 'own', 'true': own, 'sat': .95, 'hue': ((1, 1, 1), 0.), 'cloud': .12, 'grit': .5, 'blood': .3, **p}; p.update({k: r[k] for k in ('touch',) if k in r}, V0=V0, own_v=d['own'].astype(float)); A = {'chest': at.get('chest', at['hips']), **at}; T, ao = coat(V, N, UV, F, W, kind, bn, A, s, Sh[:3], p, S)
    F, L = I.lods(V, F, r.get('far', (.45, .20)), I.faces(V, N, W[:, bn.index('head')], at['head'], s) if two else None); low = {b: region(b) for b in bn}; low.update({b: region(r['chains'][b[3:-1]]['on']) for b in bn if b[:3] == 'hng' and b[3:-1] in r.get('chains', {})})
    I.write(name, V, N, UV, F, W, bn, at, T, points=pts, height=round(float(r.get('height', V[:, 1].max())), 3), parents={b: kin[b] for b in bn}, ao=ao, lods=L, regions_of=low, told=1, **ex); return f'{name}: {[l[1] // 3 for l in L]} triangles, {len(V)} corners, {len(bn)} bones, {os.path.getsize(os.path.join(FG.OUT, name + ".glb")) // 1024} KB, {Sh[3] * 100:.1f} % of the sheet missed by the rays'


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    for n in a: print(make(n), flush=True)
