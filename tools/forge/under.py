"""The body under the armour. A piece of one suit and a piece of another do not always meet: a breastplate ends at the ribs and the leggings begin at the hip, a shoulder has no arm under it, a
greave is open behind, and the room showed through the hero (critics of 31 December 2026, docs/critics/gear/round1). So each hero has a body of his own under what he wears.

    python tools/forge/under.py <class ...>         lays it into the class's first suit (cuts.under); no name: all twenty; --jobs N side by side
    python tools/forge/under.py --dry <class ...>   changes nothing, only says how large it is

It is as wide as the narrowest of the nine suits of the class is at that place, a finger less: so it stands out of none of them and fills what they leave open. Chest, belly, neck, arms and legs; no head,
hands or feet, which are always whole. Painted with the hero's own suit. src/core/outfit.js draws it always, under his own suit too: that one is hollow at the hips where a leg goes up high. Run it after hale.py and zones.py."""
import os, sys
import numpy as np
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import hale, zones
SLOTS = hale.SLOTS; OUT = hale.OUT; NEXT = dict(arm='fore', fore='hand', thigh='shin', shin='foot')
# one tube each: bones from, to, rings from, to (0: at the first joint, 1: at the next), how many rings, how many round; a man's radius there in body sizes, what goes with it
LIMBS = [(b, NEXT[b], a, z, n, 12, r) for b, a, z, n, r in (('arm', -.12, 1., 8, (.062, .050)), ('fore', 0., .86, 6, (.048, .034)), ('thigh', -.05, 1., 8, (.088, .062)), ('shin', 0., .84, 7, (.060, .042)))]


def turn(a, b):
    """The shortest way from direction a to direction b, as src/core/outfit.js turns a limb (setFromUnitVectors)."""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)


def strewn(s, F, step=.010):
    V = s.V; a = V[F]; n = np.maximum(1, np.ceil(zones.area(V, F) / step ** 2)).astype(int); i = np.repeat(np.arange(len(F)), n); r = np.random.default_rng(1).random((len(i), 2)); m = r.sum(1) > 1; r[m] = 1 - r[m]; B = np.c_[1 - r.sum(1), r]; return (a[i] * B[:, :, None]).sum(1), i, B


def ankles(s):
    """src/core/glb.js lays ankles and knees where the leg is when it loads a suit: the same here."""
    F = s.tri(s.X['whole']); v = np.unique(F); top = s.W[v].argmax(1); z = [s.V[v[top == s.bn.index('foot' + l)], 2] for l in 'LR']
    if min(len(z[0]), len(z[1])) < 8: return
    l, r = [(np.percentile(q, 3) + np.percentile(q, 97)) / 2 - s.at['foot' + k][2] for q, k in zip(z, 'LR')]; h = (l - r) / 4
    for k, d in (('L', h), ('R', -h)):
        for b in ('shin', 'foot'): s.at[b + k] = s.at[b + k] + (0, 0, d)


def worn(own, s):
    """The points of a suit's cloud where they are when this hero wears it (fit() in src/core/outfit.js): every bone of the suit laid on his own."""
    F, i, B, P = s.cloud; z = s.at['neck'][1] / own.at['neck'][1]; out = np.zeros_like(P); full = dict(NEXT, hand='fing', fing='tip')
    for j, b in enumerate(s.bn):
        w = s.near[:, j]
        if not w.any(): continue
        n = b if b in own.at else 'chest'; x = full.get(n[:-1]); d = (P - s.at[n]) / z
        if x and x + n[-1] in own.at: d = d @ turn(own.at[x + n[-1]] - own.at[n], s.at[x + n[-1]] - s.at[n])
        out += w[:, None] * (own.at[n] + d)
    return out / np.maximum(s.near.sum(1), 1e-9)[:, None]


def tubes(own):
    """Every tube in the hero's own rest pose: its middle line, its directions."""
    at, S = own.at, own.s; out = []
    for L in 'LR':
        for b, nx, t0, t1, n, m, r in LIMBS: out.append(dict(name=b + L, a=at[b + L], b=at[nx + L], t=np.linspace(t0, t1, n), m=m, r=np.array(r) * S, bones=(b + L,)))
    lo, hi = at['hips'] - (0, .06 * S, 0), at['neck'] + (0, .005 * S, 0); out.append(dict(name='trunk', a=lo * (0, 1, 1), b=hi * (0, 1, 1), t=np.linspace(0, 1, 12), m=20, r=np.array((.13, .11)) * S, bones=('hips', 'spine', 'chest', 'clavL', 'clavR', 'neck')))
    out.append(dict(name='neck', a=at['neck'] - (0, .05 * S, 0), b=at['head'] + (0, .03 * S, 0), t=np.linspace(0, 1, 5), m=12, r=np.array((.060, .055)) * S, bones=('neck', 'head', 'chest')))
    for T in out:
        d = T['b'] - T['a']; u = d / np.linalg.norm(d); f = np.array([0, 0, 1.]); f = f - u * (f @ u); f /= np.linalg.norm(f); T['u'], T['f'], T['s'] = u, f, np.cross(u, f); T['l'] = np.linalg.norm(d); T['O'] = T['a'] + d * T['t'][:, None]
    return out


def width(own, suits, T):
    """How far it is from the middle line to the narrowest suit: rings x round. The middle line goes first where the limb is: a bone may lie a hand's breadth before it."""
    n, m = len(T['t']), T['m']; base = np.interp(np.linspace(0, 1, n), [0, 1], T['r'])[:, None]; dt = (T['t'][1] - T['t'][0]) * T['l']; trunk = T['name'] in ('trunk', 'neck'); cloud = []
    for s in suits:
        w = s.near[:, [s.bn.index(b) for b in T['bones']]].sum(1) > .5; p = s.on[w]
        d = p - T['a']; x, y = d @ T['s'], d @ T['f']; ring = np.round((d @ T['u'] - T['t'][0] * T['l']) / dt).astype(int); ok = (np.hypot(x, y) < (.30 if T['name'] == 'trunk' else 2.4 * base.max())) & (ring >= 0) & (ring < n); cloud.append((x[ok], y[ok], ring[ok]))
    mid = np.full((n, 2), np.nan)
    for j in range(n):
        C = [[(np.percentile(q[r == j], 8) + np.percentile(q[r == j], 92)) / 2 for q in (x, y)] for x, y, r in cloud if (r == j).sum() > 40]
        if len(C) > 2: mid[j] = np.median(C, 0)
    if T['name'] == 'trunk': mid[:, 0] = 0
    k = np.isfinite(mid[:, 0]); mid = np.stack([np.interp(np.arange(n), np.where(k)[0], mid[k, c]) if k.any() else np.zeros(n) for c in (0, 1)], 1)
    for _ in range(2): mid = (np.vstack([mid[:1], mid[:-1]]) + 2 * mid + np.vstack([mid[1:], mid[-1:]])) / 4
    lim = .6 * base; mid = np.clip(mid, -lim, lim); T['O'] = T['O'] + mid[:, :1] * T['s'] + mid[:, 1:] * T['f']; R = np.full((len(suits), n, m), np.nan)
    for k, (x, y, ring) in enumerate(cloud):
        x, y = x - mid[ring, 0], y - mid[ring, 1]; r = np.hypot(x, y); ok = r > .30 * base.min(); c = ring * m + np.round(np.arctan2(x, y) / 2 / np.pi * m).astype(int) % m; o = np.argsort(c[ok]); cs, rs = c[ok][o], r[ok][o]; u, st = np.unique(cs, return_index=True)
        for j, q in zip(u, np.split(rs, st[1:])):
            if len(q) > 5: R[k, j // m, j % m] = np.percentile(q, 25)
    many = np.isfinite(R).sum(0); Z = np.sort(np.where(np.isfinite(R), R, 9.), 0); N = np.where(many >= 3, Z[0], np.nan); N = np.clip(N, .42 * base, 1.8 * base); fat = np.nanmedian(N / base) if np.isfinite(N).any() else 1.; have = np.isfinite(N); X = np.where(have, N, base * fat)
    for _ in range(60): av = (np.roll(X, 1, 1) + np.roll(X, -1, 1) + np.vstack([X[:1], X[:-1]]) + np.vstack([X[1:], X[-1:]])) / 4; X = np.where(have, N, av)
    low = X.copy()                                                                               # smooth, but never wider than it was
    for _ in range(4): low = np.minimum(X, (2 * low + np.roll(low, 1, 1) + np.roll(low, -1, 1) + np.vstack([low[:1], low[:-1]]) + np.vstack([low[1:], low[-1:]])) / 6)
    W = np.maximum(low - .009 * own.s, .38 * base if trunk else .44 * base); out = (W[None] > R) & np.isfinite(R); return W, fat, out.sum() / max(1, np.isfinite(R).sum())


def bones_of(own, T, P):
    """Which bones a point goes with: [(name, share)]"""
    at, S = own.at, own.s; nm = T['name']; sst = lambda a, b, x: float(hale.sst(a, b, x))
    if nm == 'trunk': y = P[1]; a = sst(at['hips'][1] + .02 * S, at['spine'][1] + .06 * S, y); b = sst(at['spine'][1] + .08 * S, at['chest'][1] + .02 * S, y); return [('hips', 1 - a), ('spine', a * (1 - b)), ('chest', a * b)]
    if nm == 'neck': a = sst(at['neck'][1] - .03 * S, at['neck'][1] + .02 * S, P[1]); b = sst(at['neck'][1] + .03 * S, at['head'][1] + .03 * S, P[1]); return [('chest', 1 - a), ('neck', a * (1 - b)), ('head', a * b)]
    L = nm[-1]; b = nm[:-1]; t = (P - T['a']) @ T['u'] / T['l']
    if b == 'arm': c = .5 - .5 * sst(-.12, .18, t); e = .5 * sst(.80, 1., t); return [('chest', c), ('arm' + L, 1 - c - e), ('fore' + L, e)]
    if b == 'fore': e = .5 - .5 * sst(0., .22, t); return [('arm' + L, e), ('fore' + L, 1 - e)]
    if b == 'thigh': c = .6 - .6 * sst(-.05, .18, t); e = .5 * sst(.84, 1., t); return [('hips', c), ('thigh' + L, 1 - c - e), ('shin' + L, e)]
    e = .5 - .5 * sst(0., .18, t); return [('thigh' + L, e), ('shin' + L, 1 - e)]


def lay(own, T, R, new):
    """The tube as triangles, painted with what the hero wears there: each mesh of the net takes a whole one out of his sheet, from the same height if there is one."""
    n, m = R.shape; a = np.arange(m) * 2 * np.pi / m; D = np.sin(a)[:, None] * T['s'] + np.cos(a)[:, None] * T['f']; P = T['O'][:, None] + D[None] * R[:, :, None]; F, i, B, Q = own.cloud; w = own.near[:, [own.bn.index(b) for b in T['bones']]].sum(1) > .5; Fi, Bi, Qi = F[i[w]], B[w], Q[w]; tr = cKDTree(Qi); d, j = tr.query(P.reshape(-1, 3)); uv = own.A['TEXCOORD_0'].astype(float); U = (uv[Fi[j]] * Bi[j][:, :, None]).sum(1).reshape(n, m, 2)
    nx = lambda x: np.roll(x, -1, 1); Uq = np.stack([U[:-1], nx(U)[:-1], nx(U)[1:], U[1:]], 2); size = (Uq.max(2) - Uq.min(2)).max(2); good = size < 2.0 * np.median(size[size < np.percentile(size, 60)]) + 80; src = np.argwhere(good); src = src if len(src) else np.argwhere(size < 1e9)
    N = np.cross(np.roll(P, -1, 1) - np.roll(P, 1, 1), np.vstack([P[1:], P[-1:]]) - np.vstack([P[:1], P[:-1]])); N *= np.sign((N * D[None]).sum(2))[:, :, None]; N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9; reg = own.A['_REGION'][Fi[j[len(j) // 2]][0]] if '_REGION' in own.A else [0]
    for y in range(n - 1):
        for x in range(m):
            e = np.abs(src[:, 1] - x); e = np.minimum(e, m - e); k = src[np.argmin(np.hypot(src[:, 0] - y, e * .7))]; ids = []
            for (r, c), t in zip(((y, x), (y, (x + 1) % m), (y + 1, (x + 1) % m), (y + 1, x)), Uq[k[0], k[1]]):
                bw = sorted(bones_of(own, T, P[r, c]), key=lambda q: -q[1]); bw = (bw + [(bw[0][0], 0)] * 4)[:4]; b8 = np.round(np.array([max(0, q[1]) for q in bw]) * 255); b8[0] += 255 - b8.sum(); nn = N[r, c]; du = np.cross(T['u'], nn); du /= np.linalg.norm(du) + 1e-9
                val = dict(POSITION=P[r, c], NORMAL=np.round(nn * 127), TANGENT=np.r_[np.round(du * 127), 127], TEXCOORD_0=np.clip(np.round(t), 0, 65535), JOINTS_0=[own.bn.index(q[0]) for q in bw], WEIGHTS_0=b8, _REGION=reg, _AO=[105]); ids.append(len(own.V) + len(own.new['POSITION']))
                for key in own.new: own.new[key].append(np.asarray(val.get(key, np.zeros(own.A[key].shape[1])), float).ravel())
            for q in ((0, 1, 2), (0, 2, 3)):
                t3 = [ids[z] for z in q]; p3 = np.array([own.new['POSITION'][z - len(own.V)] for z in t3]); new.append(t3 if np.cross(p3[1] - p3[0], p3[2] - p3[0]) @ D[x] > 0 else t3[::-1])


MANTLE = {'wizard'}          # whose own shoulders are a mantle over the back: over a foreign breastplate it must lie further out as well


def over(own, suits, key, new_key, lists):
    """Long hair (and a mantle) was made for the hero's own coat: over a thicker one it ran inside and came out again at the waist. A second shape of it, pushed out until it lies over every breastplate of the class. Drawn with a foreign chest."""
    X = own.X
    if key not in X['cuts']: return
    at, S = own.at, own.s; O = np.array([0, 0, (at['chest'][2] + at['spine'][2]) / 2]); m, dy = 40, .025; lo = at['hips'][1] - .25 * S; n = int((at['head'][1] - lo) / dy) + 1
    def see(P): d = P - O; return (np.arctan2(d[:, 0], d[:, 2]) / 2 / np.pi * m) % m, (P[:, 1] - lo) / dy, np.hypot(d[:, 0], d[:, 2])
    R = np.zeros((n, m))
    for s in suits[1:]:
        if 'cape' in s.X or s.name == 'vampire_emptymirror': continue
        k = s.part == 'chest'; x, y, r = see(s.on[k]); ok = (y > -.5) & (y < n - .5) & (r < .30 * S) & ~s.high[k]; c = np.round(y[ok]).astype(int) * m + np.round(x[ok]).astype(int) % m; o = np.argsort(c); u, st = np.unique(c[o], return_index=True); M = np.zeros(n * m)
        for j, q in zip(u, np.split(r[ok][o], st[1:])): M[j] = np.percentile(q, 85) if len(q) > 3 else 0
        R = np.maximum(R, M.reshape(n, m))
    for _ in range(2): R = np.maximum(R, (np.roll(R, 1, 1) + np.roll(R, -1, 1) + np.vstack([R[:1], R[:-1]]) + np.vstack([R[1:], R[-1:]])) / 4)
    made = {}
    for ck in ('cuts', 'cutsLow'):
        F = own.tri(X[ck][key]); v = np.unique(F); P = own.V[v]; x, y, r = see(P); back = np.clip((O[2] + .02 * S - P[:, 2]) / (.06 * S), 0, 1); i0 = np.clip(np.round(y).astype(int), 0, n - 1); need = R[i0, np.round(x).astype(int) % m]
        # the whole strand moves as one: how far its inmost hair must go at this place
        cell = {}
        for a, b, rr, nd in zip(i0, np.round(x).astype(int) % m, r, need): cell[(a, b)] = max(cell.get((a, b), 0), nd + .012 * S - rr)
        D = np.zeros((n, m))
        for (a, b), z in cell.items(): D[a, b] = z
        D = np.clip(D, 0, .10 * S)
        for _ in range(3): D = np.maximum(D, (np.roll(D, 1, 1) + np.roll(D, -1, 1) + np.vstack([D[:1], D[:-1]]) + np.vstack([D[1:], D[-1:]])) / 4)
        push = D[i0, np.round(x).astype(int) % m] * back * np.clip((at['neck'][1] + .02 * S - P[:, 1]) / (.05 * S), 0, 1); d = P - O; d[:, 1] = 0; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; Q = P + d * push[:, None]; to = dict()
        for a, q, z in zip(v, Q, push):
            if z < .002 and a not in made: to[a] = a; continue                                 # what stays where it is needs no second point
            if a not in made:
                made[a] = len(own.V) + len(own.new['POSITION'])
                for kk in own.new: own.new[kk].append(np.asarray(q if kk == 'POSITION' else own.A[kk][a], float).ravel())
            to[a] = made[a]
        lists[ck][1][new_key] = np.vectorize(to.get)(F)
    return len(made)


def load(n):
    s = hale.Suit(os.path.join(OUT, n + '.glb'), n); G = [(k, s.tri(r)) for k, r in s.X['cuts'].items() if k in SLOTS]; F = np.concatenate([f for _, f in G]); P, i, B = strewn(s, F); s.part = np.repeat([k for k, _ in G], [len(f) for _, f in G])[i]; isl = zones.islands(zones.weld(s)[1], F); top = np.full(isl.max() + 1, -9.); np.maximum.at(top, isl, s.V[F][:, :, 1].max(1)); ar = np.bincount(isl, zones.area(s.V, F)); s.high = ((top > s.at['head'][1] + .05) & (ar < .8))[isl][i]; s.cloud = (F, i, B, P); s.near = (s.W[F[i]] * B[:, :, None]).sum(1); return s


def build(cls, dry=False):
    names = [n for n in hale.suits() if n.rsplit('_', 1)[0] == cls]; suits = [load(n) for n in names]; own = suits[0]; X = own.X; [ankles(s) for s in suits]; [setattr(s, 'on', worn(own, s)) for s in suits]; new = []; say = []
    if 'under' in X['cuts'] and not dry: return f'{cls}: has one'
    for T in tubes(own): R, fat, out = width(own, suits, T); lay(own, T, R, new); say.append(f"{T['name']} {fat:.2f} ({out:.0%} out)")
    new = np.array(new, int); lists = {key: (own.tri(X[w]), {**{k: own.tri(r) for k, r in X[key].items()}, 'under': new}) for key, w in (('cuts', 'whole'), ('cutsLow', 'wholeLow')) if key in X}
    if 'hair' in X['cuts']: say.append(f"hair over a foreign chest {over(own, suits, 'hair', 'hairOver', lists)} points")
    if 'hair' in X['cuts'] and any('cape' in s.X for s in suits):                               # under a cape his hair ends at the collar
        for ck in lists: F = lists[ck][1]['hair']; lists[ck][1]['hairShort'] = F[own.V[F][:, :, 1].mean(1) > own.at['neck'][1] - .005 * own.s]
    if cls in MANTLE: say.append(f"mantle {over(own, suits, 'shoulders', 'mantle', lists)} points")
    if len(own.V) + len(own.new['POSITION']) > 65535: raise ValueError('too many points')
    if not dry: hale.save(own, lists, os.path.join(OUT, names[0] + '.glb'))
    return f'{cls}: {len(new)} triangles, {len(own.new["POSITION"])} points, against a plain man: ' + ' '.join(say)


def job(a):
    try: return build(*a)
    except Exception as e: import traceback; return f'{a[0]}: FAILED {e!r} ' + ' | '.join(traceback.format_exc().splitlines()[-4:])
if __name__ == '__main__':
    a = sys.argv[1:]; J = 4
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    dry = '--dry' in a; N = [x for x in a if x[0] != '-'] or list(dict.fromkeys(n.rsplit('_', 1)[0] for n in hale.suits()))
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(J) as ex:
        for r in ex.map(job, [(n, dry) for n in N]): print(r, flush=True)
