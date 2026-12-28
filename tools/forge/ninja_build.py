"""Second half of tools/forge/ninja.py: from fine nets to the model in the game. See there."""
import io, json, os, re, struct, sys, time
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
import ninja as J, ninja_shapes as N, ninja_paint as C
from ninja_shapes import sst, left, mix
from tools.forge import glb
S = 2048; OUT = J.OUT; OLD = os.path.join(J.ROOT, 'tools', 'forge', 'source', 'ninja_old.npz'); t0 = time.time(); say = lambda *a: print(f'{time.time() - t0:5.0f}s', *a, flush=True)
f_ = {k: v[0] for k, v in N.PIECES.items()}

# ---- what nobody will ever see: a face whose middle lies deeper than so many metres in another piece
UNDER = {'hand_plate': [], 'blade': [('hood', 0)], 'crest': [('hood', .0)], 'knot': [('hood', .001)], 'face': [('hood', .005)], 'eyes': [('face', .003)], 'hood': [('scarf', .012), ('face', .004), ('crest', .004)], 'scarf': [('hood', .001), ('cuirass', .003)], 'tail': [('scarf', .004)], 'cuirass': [('chest_plate', .004), ('back_plate', .004), ('strap', .004), ('girdle', .004), ('scarf', .012), ('scales', .003)],
         'chest_plate': [('cuirass', .001), ('strap', .004)], 'scales': [('cuirass', .0005), ('chest_plate', .002), ('strap', .004)], 'back_plate': [('cuirass', .001), ('strap', .004)], 'strap': [('cuirass', .001), ('chest_plate', .001), ('back_plate', .001), ('scales', .001), ('girdle', .003), ('scarf', .01)], 'buckle': [('strap', .001), ('chest_plate', .001), ('scales', .001)], 'girdle': [('cuirass', .001), ('trousers', .001), ('clasp', .004)], 'clasp': [('girdle', .001), ('cuirass', .001)],
         'arm_skin': [('cuirass', .036), ('bracer', .006), ('band_red', .003)], 'band_red': [('arm_skin', .0005)], 'shoulder': [('arm_skin', .0005)], 'shoulderL1': [('arm_skin', .0005), ('shoulderL0', .001)], 'shoulderL2': [('arm_skin', .0005), ('shoulderL1', .001)], 'shoulderL3': [('arm_skin', .0005), ('shoulderL2', .001)], 'shoulderR1': [('arm_skin', .0005), ('shoulderR0', .001)], 'bracer': [('_forearm', .003)], 'trousers': [('boot', .006), ('shin_guard', .006), ('knee_plate', .007), ('girdle', .006), ('cuirass', .008), ('thigh_strap', .003), ('thigh_case', .004)], 'side': [('trousers', .0005), ('girdle', .003)], 'panel': [('girdle', .004)], 'thigh_strap': [('trousers', .0005)], 'thigh_case': [('trousers', .0005), ('thigh_strap', .002)], 'thigh_knives': [('thigh_case', .002)],
         'shin_guard': [('trousers', .0005), ('boot', .0005), ('knee_plate', .003)], 'knee_plate': [('trousers', .0005), ('shin_guard', .001)], 'boot': [('shin_guard', .006), ('trousers', .003)]}
field = lambda k: N.forearm if k == '_forearm' else f_[k]
def under(n): return UNDER[max((k for k in UNDER if n.startswith(k)), key=len)]


# ---- the skin on the bones, on the skeleton that is alike on both sides
MID = [(1.00, .88, .12, 0, 0, 0), (1.06, .74, .24, .02, 0, 0), (1.12, .48, .44, .08, 0, 0), (1.18, .25, .57, .18, 0, 0), (1.24, .10, .55, .35, 0, 0), (1.30, .03, .38, .59, 0, 0), (1.38, 0, .14, .84, .02, 0), (1.44, 0, .05, .75, .20, 0), (1.49, 0, 0, .40, .50, .10), (1.53, 0, 0, .15, .50, .35), (1.57, 0, 0, .04, .22, .74), (1.61, 0, 0, 0, .05, .95), (1.65, 0, 0, 0, 0, 1)]
def trunk_w(W, B, P, arm=.26):
    c = N.curve(P[:, 1], MID); x = np.abs(P[:, 0]); y = P[:, 1]; cl = .62 * sst(.045, .125, x) * sst(1.22, 1.36, y) * sst(1.53, 1.47, y); a = arm * sst(.135, .200, x) * sst(1.27, 1.37, y); s = np.where(P[:, 0] > 0, 0, 1)
    for i, b in enumerate(('hips', 'spine', 'chest', 'neck', 'head')): W[:, B[b]] += c[:, i] * (1 - cl) * (1 - a)
    for k, q in enumerate('LR'): W[:, B['clav' + q]] += cl * (1 - a) * (s == k); W[:, B['arm' + q]] += a * (s == k)
def arm_w(W, B, P, up=None):
    L = N.Limb(left(P), N.SHO, N.ELB, N.OUT); M = N.Limb(left(P), N.ELB, N.WRI, N.DORSAL); cl = .50 * sst(.000, -.065, L.s) + .06 * sst(.06, .0, L.s) if up is None else up; e = sst(-.045, .045, M.s * .5 + (L.s - L.L) * .5 + 0 * L.v); h = sst(.90, 1.02, M.t) * .5
    for k, q in enumerate('LR'): m = np.where((P[:, 0] > 0) == (k == 0), 1., 0); W[:, B['clav' + q]] += m * cl; W[:, B['arm' + q]] += m * (1 - cl) * (1 - e); W[:, B['fore' + q]] += m * (1 - cl) * e * (1 - h); W[:, B['hand' + q]] += m * (1 - cl) * e * h
def leg_w(W, B, P):
    y = P[:, 1]; x = P[:, 0]; t = N.curve(y, [(.44, 1, .06), (.48, 1, .12), (.52, 1, .27), (.56, 1, .54), (.60, 1, .79), (.64, 1, .90), (.70, 1, .97), (.76, 1, 1), (.84, .97, 1), (.88, .92, 1), (.92, .80, 1), (.96, .58, 1), (1.0, .34, 1), (1.04, .14, 1), (1.07, .06, 1)]); leg = t[:, 0]; th = t[:, 1]; s = sst(-.022, .022, x) * sst(.80, .86, y) + (x > 0) * (1 - sst(.80, .86, y)); mid = 1 - .55 * np.exp(-(x / .035) ** 2) * sst(.82, .87, y); leg = leg * mid; sp = .5 * sst(1.02, 1.09, y)
    ft = sst(.205, .125, y - .18 * np.maximum(P[:, 2], 0))
    for q, m in (('L', s), ('R', 1 - s)): W[:, B['thigh' + q]] += leg * m * th; W[:, B['shin' + q]] += leg * m * (1 - th) * (1 - ft); W[:, B['foot' + q]] += leg * m * (1 - th) * ft
    W[:, B['hips']] += (1 - leg) * (1 - sp); W[:, B['spine']] += (1 - leg) * sp
def stiff(W, B, P, **k):
    for b, w in k.items():
        for i, q in enumerate('LR'):
            m = np.where((P[:, 0] > 0) == (i == 0), 1., 0) if b[-1] == '_' else (1. if i == 0 else 0.); W[:, B[b[:-1] + q if b[-1] == '_' else b]] += w * m
def cloth_w(W, B, P, front, sx):
    y = P[:, 1]; x = np.abs(P[:, 0]); a, b, c = (1 - sst(.86, .72, y)) * sst(1.035, .97, y), sst(.86, .72, y), 0; hp = 1 - sst(1.035, .97, y); mid, side = ('sk0', 'sk1' if sx > 0 else 'sk7') if front else ('sk4', 'sk3' if sx > 0 else 'sk5'); k = np.clip(x / .115, 0, 1) * .5
    W[:, B['hips']] += hp
    for ch, v in (('a', a), ('b', b)): W[:, B[mid + ch]] += v * (1 - k); W[:, B[side + ch]] += v * k
# the two ends of the scarf hang on joints of their own from the nape down (the shared skirt joints begin at the belt: with those only the last hand's breadth of it could fly)
SCARF = {'scarf0': ('chest', (.030, 1.470, -.158)), 'scarf1': ('scarf0', (.034, 1.290, -.222)), 'scarf2': ('scarf1', (.046, 1.105, -.240)), 'scarf3': ('scarf2', (.060, .920, -.214))}
def tail_w(W, B, P):
    y = P[:, 1]; T = N.curve(y, [(.70, 0, 0, 0, 0, 1), (.86, 0, 0, 0, .06, .94), (.92, 0, 0, 0, .50, .50), (.98, 0, 0, .06, .94, 0), (1.04, 0, 0, .10, .90, 0), (1.105, 0, 0, .50, .50, 0), (1.17, 0, .10, .90, 0, 0), (1.22, 0, .12, .88, 0, 0), (1.29, 0, .50, .50, 0, 0), (1.36, .02, .90, .08, 0, 0), (1.42, .20, .80, 0, 0, 0), (1.47, .75, .25, 0, 0, 0), (1.50, 1, 0, 0, 0, 0)])
    for i, b in enumerate(('chest', *SCARF)): W[:, B[b]] += T[:, i]
def weights(n, P, B):
    W = np.zeros((len(P), len(B))); n0 = re.sub(r'\d$', '', n)
    if n0 in ('blade', 'crest', 'knot', 'face', 'eyes'): stiff(W, B, P, head=1)
    elif n in ('hood', 'cuirass', 'chest_plate', 'scales', 'back_plate', 'buckle'): trunk_w(W, B, P, .26 if n == 'cuirass' else .06)
    elif n == 'strap': trunk_w(W, B, P, .04)
    elif n == 'scarf': trunk_w(W, B, P, 0); W[:, B['head']] *= .55
    elif n0 == 'tail': tail_w(W, B, P)
    elif n in ('girdle', 'clasp'): stiff(W, B, P, hips=.86, spine=.14)
    elif n in ('arm_skin', 'band_red'):
        arm_w(W, B, P)
        if n == 'arm_skin': k = sst(.003, .026, -N.PIECES['cuirass'][0](P))[:, None]; T = np.zeros_like(W); trunk_w(T, B, P, 0); W[:] = W / W.sum(1, keepdims=True) * (1 - k) + T / T.sum(1, keepdims=True) * k     # what lies under the vest stays under it: a raised arm stretches the pit, it does not pull its end out
    elif n0.startswith('shoulder'): i = int(n[-1]); s = N.Limb(left(P), N.SHO, N.ELB, N.OUT).s; k = .06 + .94 * sst(.226, .172, np.abs(P[:, 0])) if i == 0 else np.full(len(P), (0, .07, .03, 0)[i]); stiff(W, B, P, clav_=1); c = W.copy(); W[:] = 0; stiff(W, B, P, arm_=1); W[:] = c * k[:, None] + W * (1 - k)[:, None]
    elif n == 'bracer': stiff(W, B, P, fore_=1)
    elif n == 'hand_plate': stiff(W, B, P, hand_=1)
    elif n == 'trousers': leg_w(W, B, P)
    elif n0.startswith('side'): k = (.62, .36, .18)[int(n[-1])]; stiff(W, B, P, hips=k, thigh_=1 - k)
    elif n0.startswith('panel'): cloth_w(W, B, P, n[-1] == 'F', 1 if n[5] == 'L' else -1)
    elif n0.startswith('thigh'): stiff(W, B, P, thigh_=1)
    elif n == 'shin_guard': stiff(W, B, P, shin_=1)
    elif n == 'knee_plate': stiff(W, B, P, shin_=.62, thigh_=.38)
    elif n == 'boot': leg_w(W, B, P)
    else: raise KeyError(n)
    if n == 'shin_guard': pass
    return W / W.sum(1, keepdims=True)


# ---- where a piece is cut open to lie flat: every face gets the number of the patch it belongs to
def patches(n, V, F):
    c = V[F].mean(1).astype(np.float32); f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); f /= np.linalg.norm(f, axis=1, keepdims=True) + 1e-12; x, y, z = c.T; q = left(c); n0 = re.sub(r'\d$', '', n)
    if n in ('hood',): k = (z > -.022)
    elif n == 'girdle': k = (z > -.012) + 2 * ((f[:, 0] * x + f[:, 2] * (z + .012)) / np.hypot(x, z + .012) < -.30)
    elif n in ('clasp', 'buckle', 'chest_plate'): k = f[:, 2] > -.35
    elif n == 'back_plate': k = f[:, 2] < .35
    elif n in ('cuirass', 'strap'): k = (z > -.012)
    elif n in ('trousers', 'thigh_strap'): k = z > np.where(y > .90, -.008, N.curve(y, [(.30, .004), (.42, .022), (.536, .040), (.70, .018), (.90, -.008)])[:, 0])
    elif n in ('arm_skin', 'band_red'): L = N.Limb(q, N.SHO, N.ELB, N.OUT); k = L.v > 0
    elif n == 'bracer': k = np.abs(N.Limb(q, N.ELB, N.WRI, N.DORSAL).a) < 1.88
    elif n == 'boot': k = np.where((y < .010) & (f[:, 1] < -.6), 2, (q[:, 0] - N.ANK[0] - .10 * np.maximum(z, 0) + .008 > 0) * 1)
    elif n == 'scarf': out = (f[:, 0] * x + f[:, 2] * (z + .022)) / np.hypot(x, z + .022); k = (z > -.022) + 2 * (out < -.35)
    elif n0 == 'tail' or n0.startswith('panel') or n == 'knot': k = f[:, 2] > 0
    elif n == 'crest': k = f[:, 0] > 0
    elif n0 == 'blade': k = (f[:, 0] * x + f[:, 2] * (z + .022) + .3 * f[:, 1] * (y - 1.70) > -.004) * 1 + 2 * (x > 0) * 0
    elif n == 'hand_plate': k = np.where(x > 0, 1, -1) * f[:, 0] * N.DORSAL[0] + f[:, 1] * N.DORSAL[1] + f[:, 2] * N.DORSAL[2] > -.2
    elif n in ('thigh_knives', 'hand'): return np.full(len(F), -1)
    elif n0.startswith('shoulder'): L = N.Limb(q, N.SHO, N.ELB, N.OUT); u = N.unit(N.OUT - (N.OUT @ N.unit(N.ELB - N.SHO)) * N.unit(N.ELB - N.SHO)); w = np.cross(N.unit(N.ELB - N.SHO), u); g = f * [[-1 if n[8] == 'R' else 1, 1, 1]]; k = (g @ u * L.u + g @ w * L.v) / np.maximum(L.r, 1e-6) < -.30
    elif n0.startswith('side') or n in ('knee_plate', 'shin_guard', 'thigh_case'): a = N.mix(N.HIP, N.KNEE, .3) if n[0] != 'k' and n[0:2] != 'sh' else N.KNEE; b = q - (a + (N.KNEE - N.HIP if n[0:2] != 'sh' else N.ANK - N.KNEE) * ((y - a[1]) / (N.KNEE - N.HIP if n[0:2] != 'sh' else N.ANK - N.KNEE)[1])[:, None] - [0, 0, .02 if n[0] == 'k' or n[0:2] == 'sh' else 0]); b[:, 1] = 0; g = f * np.where(x > 0, 1, -1)[:, None] ** [[1, 0, 0]]; k = (g * b).sum(1) / np.linalg.norm(b, axis=1) < -.30
    else: k = np.zeros(len(F), int)
    k = np.asarray(k).astype(int)
    e = {}; [e.setdefault((min(a, b), max(a, b)), []).append(i) for i, t in enumerate(F) for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))]; near = [[] for _ in F]; [(near[v[0]].append(v[1]), near[v[1]].append(v[0])) for v in e.values() if len(v) == 2]
    for _ in range(6):                                                    # a face alone among others goes with them
        new = k.copy()
        for i, t in enumerate(near):
            if len(t) > 1: v = k[t]; b = np.bincount(v); m = b.argmax(); new[i] = m if b[m] >= 2 else k[i]
        if (new == k).all(): break
        k = new
    return k


# ---- the sheet
def raster(UV, F, A, S):
    """Numbers of the corners spread over the sheet. UV: per corner of F (n, 3, 2)."""
    out = np.zeros((S, S, A.shape[-1]), np.float32); who = np.full((S, S), -1, np.int32); U = UV * [S, S] - .5
    for i, (a, b, c) in enumerate(U):
        x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, S - 1), min(y1, S - 1); d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(d) < 1e-9 or x1 < x0 or y1 < y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); v = ((X - a[0]) * (c[1] - a[1]) - (Y - a[1]) * (c[0] - a[0])) / d; w = ((b[0] - a[0]) * (Y - a[1]) - (b[1] - a[1]) * (X - a[0])) / d; u = 1 - v - w; e = 1.0 / max(1, np.sqrt(abs(d))) ; ok = (u > -e) & (v > -e) & (w > -e); full = (u >= 0) & (v >= 0) & (w >= 0); q = who[y0:y1 + 1, x0:x1 + 1]; ok &= full | (q < 0); k = np.stack([u, v, w], -1)[ok]; out[y0:y1 + 1, x0:x1 + 1][ok] = k @ A[i]; q[ok] = i
    return out, who
def tangents(V, Nn, UV, F):
    e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; d1, d2 = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]; s = np.sign(d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1])[:, None]; t = (e1 * d2[:, 1:] - e2 * d1[:, 1:]) * s; b = (e2 * d1[:, :1] - e1 * d2[:, :1]) * s; T, B = np.zeros_like(V), np.zeros_like(V)
    for k in range(3): np.add.at(T, F[:, k], t); np.add.at(B, F[:, k], b)
    T -= Nn * (T * Nn).sum(1, keepdims=True); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-20; return np.column_stack([T, np.where((np.cross(Nn, T) * B).sum(1) < 0, -1., 1.)])
_G = {}
LO, H5, DIM = np.array([-.56, -.02, -.36]), .005, np.array([225, 380, 118])
def near(k):
    a, b = N.box(k); i0 = np.clip(((np.array(a) - .06 - LO) / H5).astype(int), 0, DIM); i1 = np.clip(((np.array(b) + .06 - LO) / H5).astype(int) + 1, 0, DIM); g = np.stack(np.meshgrid(*[LO[i] + np.arange(i0[i], i1[i]) * H5 for i in range(3)], indexing='ij'), -1); return i0, i1, f_[k](g.reshape(-1, 3).astype(np.float32)).reshape(g.shape[:3])
def scene():
    """Everything together on one coarse grid: how near the next surface is."""
    D = np.full(DIM, .2, np.float32)
    with ProcessPoolExecutor(5) as ex:
        for x, y, d in ex.map(near, f_): w = tuple(slice(p, q) for p, q in zip(x, y)); D[w] = np.minimum(D[w], d)
    np.save(os.path.join(OUT, '_scene.npy'), D)
def shut(P, Nn):
    if 'D' not in _G: _G['D'] = np.load(os.path.join(OUT, '_scene.npy'))
    o = 0
    for d, w in ((.008, .30), (.020, .34), (.050, .30), (.110, .22)): o = o + w * np.clip((d - nd.map_coordinates(_G['D'], ((P + Nn * d - [-.56, -.02, -.36]) / .005).T, order=1, mode='nearest')) / d, 0, 1)
    return np.clip(1 - o, .06, 1)
def dots(a):
    """One lump of dots of one piece: where the true skin is under each, which way it looks, how bent it is, how shut in, and what it is painted."""
    n, P, Nn = a; f = f_[n]; P0 = P.copy()
    for _ in range(6): P = P - np.clip(f(P), -.0025, .0025)[:, None] * Nn
    far = np.abs(f(P)) > .0015; P[far] = P0[far]; g = J.grad(f, P, .0005); l = np.linalg.norm(g, axis=1, keepdims=True); g = np.where((l > .2) & ~far[:, None], g / np.maximum(l, 1e-6), Nn); bad = (g * Nn).sum(1) < .05; g[bad] = Nn[bad]; e = .0022; E = np.eye(3, dtype=np.float32) * e; bend = sum(f(P + s * v) for v in E for s in (1, -1)) / 6 - f(P); bend = bend / e
    o = shut(P, g); B, r, m, h, glow = C.paint(n, P, g, bend, o); H = lambda q: C.grain(n, q)
    e = .0004; b = np.stack([H(P + e * v) - H(P - e * v) for v in np.eye(3, dtype=np.float32)], 1) / (2 * e); b -= g * (b * g).sum(1, keepdims=True); g2 = g - b; g2 /= np.linalg.norm(g2, axis=1, keepdims=True); return np.column_stack([B, r, m, o, g2, glow]).astype(np.float32)


# ---- fewer triangles over the same points
def fewer(V, F, k, UV):
    """Edges folded together, cheapest first. What lies on a border of the sheet or of the piece slides along it, both sides of a seam at once; a corner stays."""
    import heapq
    _, w = np.unique(np.round(V, 5), axis=0, return_inverse=True); w = w.ravel().tolist(); nW = max(w) + 1; wa = np.array(w); A = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); ar = np.linalg.norm(A, axis=1); nn = A / np.maximum(ar, 1e-12)[:, None]; q = np.column_stack([nn, -(nn * V[F[:, 0]]).sum(1)]); K = q[:, :, None] * q[:, None] * ar[:, None, None]; Q = np.zeros((nW, 4, 4)); [np.add.at(Q, wa[F[:, c]], K) for c in range(3)]; P = np.ones((nW, 4)); P[wa, :3] = V
    T = [list(t) for t in F.tolist()]; at = {}; [at.setdefault(v, set()).add(i) for i, t in enumerate(T) for v in t]; of = {}; [of.setdefault(w[v], set()).add(v) for v in at]
    edge = lambda a, b: sum(b in T[i] for i in at[a]); ver = [0] * nW; H = []; left_ = len(T)
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); u, c = np.unique(np.sort(e, 1), axis=0, return_counts=True)                       # borders pull towards their own line
    for a, b in u[c == 1].tolist(): d = V[b] - V[a]; l = np.linalg.norm(d); i = next(iter(at[a] & at[b])); m = np.cross(d, nn[i]); m = m / (np.linalg.norm(m) + 1e-12); r = np.append(m, -m @ V[a]); X = np.outer(r, r) * l * l * 3; Q[w[a]] += X; Q[w[b]] += X
    def ways(A_):
        """Where a place may go, and which of its points goes to which."""
        out = None
        for a in of[A_]:
            nb = {x for i in at[a] for x in T[i] if x != a}; rim = {x for x in nb if edge(a, x) == 1}
            if rim and len(rim) != 2: return {}
            if not rim and len(of[A_]) > 1: return {}
            m = {}
            for x in (rim or nb): m.setdefault(w[x], []).append(x)
            m = {k_: {a: v[0]} for k_, v in m.items() if len(v) == 1}; out = m if out is None else {k_: {**out[k_], **m[k_]} for k_ in out if k_ in m}
        return {k_: v for k_, v in (out or {}).items() if k_ != A_}
    def push(A_):
        L = ways(A_)
        if not L: return
        c, b = min((float(P[b] @ (Q[A_] + Q[b]) @ P[b]) + 1e-7 * float(((P[A_] - P[b]) ** 2).sum()), b) for b in L); heapq.heappush(H, (c, A_, b, ver[A_]))
    [push(a) for a in list(of)]
    while left_ > k and H:
        c, a, b, v = heapq.heappop(H)
        if v != ver[a] or a not in of: continue
        go = ways(a).get(b)
        if go is None: ver[a] += 1; continue
        good = True; new = []
        for p, r in go.items():
            for i in at[p]:
                t = T[i]
                if r in t: continue
                s = [r if x == p else x for x in t]; n0 = np.cross(V[t[1]] - V[t[0]], V[t[2]] - V[t[0]]); n1 = np.cross(V[s[1]] - V[s[0]], V[s[2]] - V[s[0]]); l = np.linalg.norm(n0) * np.linalg.norm(n1); d0 = (UV[t[1]] - UV[t[0]]); d1 = UV[t[2]] - UV[t[0]]; e0 = UV[s[1]] - UV[s[0]]; e1 = UV[s[2]] - UV[s[0]]
                if l < 1e-18 or n0 @ n1 < .25 * l or (d0[0] * d1[1] - d0[1] * d1[0]) * (e0[0] * e1[1] - e0[1] * e1[0]) <= 0: good = False; break
                new.append((i, s, p, r))
            if not good: break
        if not good: ver[a] += 1; continue
        for p, r in go.items():
            for i in list(at[p]):
                if r in T[i]: left_ -= 1; [at[x].discard(i) for x in T[i]]; T[i] = None
        for i, s, p, r in new: T[i] = s; at[r].add(i)
        for p in go: at.pop(p)
        del of[a]; Q[b] += Q[a]
        for x in {w[x] for r in of[b] for i in at[r] for x in T[i]}: ver[x] += 1; push(x)
    return np.array([t for t in T if t], int)


def main(args):
    k = dict(a.split('=') for a in args if '=' in a); out = k.get('out', os.path.join(J.ROOT, 'assets', 'models', 'ninja_shadow.glb')); names = list(N.PIECES)
    if 'keep' not in args:
        J.blender('ninja_blend.py', 'thin', OUT, ','.join(f'{n}:{int(N.PIECES[n][2] * C.MORE.get(n, 1))}' for n in names if n[:5] != 'blade')); [np.savez(f'{OUT}/_blade{i}.npz', **dict(zip('VF', N.ribbon(i)))) for i in range(3)]; say('thin')
        VV, FF, PP, LL, o = [], [], [], [], 0
        for i, n in enumerate(names):
            z = np.load(f'{OUT}/_{n}.npz'); V, F = z['V'], z['F']; V = V if n[:5] == 'blade' else J.snap(f_[n], V, most=.0012 if n[:5] in ('blade', 'thigh', 'crest') else .004); c = V[F].mean(1); hide = np.zeros(len(F), bool); pts = np.stack([c, *(V[F[:, j]] * .7 + c * .3 for j in range(3))])
            for g, m in under(n): hide |= np.max([field(g)(p.astype(np.float32)) for p in pts], 0) < -m
            F = F[~hide]; u, q = np.unique(F, return_inverse=True); V, F = V[u], q.reshape(-1, 3); VV.append(V); FF.append(F + o); PP.append(np.full(len(F), i)); LL.append(patches(n, V, F)); o += len(V); print(f'   {n}: {len(F)} (-{hide.sum()})', end='')
        h = np.load(OLD); hV, hF = h['hand_V'].astype(np.float32), h['hand_F']; hF = hF[~(field('bracer')(hV)[hF] < -.003).all(1)]; VV.append(hV); FF.append(hF + o); PP.append(np.full(len(hF), len(names))); LL.append(patches('hand', hV, hF))
        V, F, P = map(np.concatenate, (VV, FF, PP)); np.savez(f'{OUT}/_all.npz', patch=np.concatenate(LL), V=V, F=F, piece=P, worth=P, by=np.sqrt([N.PIECES[n][3] for n in names] + [1.0]), angle=[C.ANGLE.get(n, 66) for n in names] + [60]); print(); say(len(F), 'triangles'); J.blender('ninja_blend.py', 'spread', OUT); say('spread')
    z = np.load(f'{OUT}/_all.npz'); V, P = z['V'], z['piece']; u = np.load(f'{OUT}/_uv.npz'); F = u['F'].astype(int); UV = u['UV'].astype(float); UV[..., 1] = 1 - UV[..., 1]; own = np.zeros(len(V), int); own[F.ravel()] = np.repeat(P, 3)
    Nn = np.zeros_like(V)
    for i, n in enumerate(names): m = own == i; g = J.grad(f_[n], V[m], .0012); Nn[m] = g
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); vn = np.zeros_like(V); [np.add.at(vn, F[:, c], fn) for c in range(3)]; vn /= np.linalg.norm(vn, axis=1, keepdims=True) + 1e-12; Nn /= np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-9; bad = (Nn * vn).sum(1) < .4; Nn = np.where(bad[:, None], vn, Nn * .5 + vn * .5); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-12
    # points that lie in two places on the sheet become two
    key = np.column_stack([F.ravel(), np.round(UV.reshape(-1, 2) * 65535).astype(int)]); q, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); src = q[:, 0]; F = inv.reshape(-1, 3); h0 = (own < len(names)).sum(); V, Nn, own = V[src], Nn[src], own[src]; UV = q[:, 1:] / 65535.
    old = np.load(OLD); bn = [str(b) for b in old['bones']] + list(SCARF); B = {b: i for i, b in enumerate(bn)}; W = np.zeros((len(V), len(bn)))
    for i, n in enumerate(names): m = own == i; W[m] = weights(n, V[m], B)
    mark = np.zeros(len(V), int); nv = len(V)
    # the hands: shape, weights and creases as they were, the paint anew
    hn = len(names); hm = np.flatnonzero(own == hn); hs = src[hm] - h0; Nn[hm] = old['hand_N'][hs]; W[np.ix_(hm, np.arange(old['hand_W'].shape[1]))] = old['hand_W'][hs]; mark[hm] = old['hand_M'][hs]; X = np.zeros((len(V), 6)); X[hm] = np.column_stack([old['hand_UV'][hs], old['hand_T'][hs]])
    T = tangents(V, Nn, UV, F); say(len(V), 'points', len(F), 'triangles')
    A, who = raster(UV[F], F, np.concatenate([V, Nn, T, X], 1)[F], S); hit = who >= 0; pc = np.where(hit, own[F[:, 0]][who], -1); say(f'sheet {hit.mean():.0%} full'); scene(); say('scene')
    R = np.zeros((S, S, 12), np.float32); jobs, put = [], []
    for i, n in enumerate(names):
        ij = np.argwhere(pc == i)
        for a in range(0, len(ij), 60000): q = tuple(ij[a:a + 60000].T); nn = A[q][:, 3:6]; jobs.append((n, A[q][:, :3], nn / (np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9))); put.append(q)
    with ProcessPoolExecutor(5) as ex:
        for q, r in zip(put, ex.map(dots, jobs)): R[q] = r
    q = tuple(np.argwhere(pc == hn).T); R[q] = C.hands(A[q], old, shut); say('painted')
    n = A[..., 3:6] / (np.linalg.norm(A[..., 3:6], axis=-1, keepdims=True) + 1e-9); t = A[..., 6:9]; t = t - n * (t * n).sum(-1, keepdims=True); t /= np.linalg.norm(t, axis=-1, keepdims=True) + 1e-9; b = np.cross(n, t) * np.sign(A[..., 9:10]); g = R[..., 6:9]; M = np.stack([(g * t).sum(-1), (g * b).sum(-1), np.maximum((g * n).sum(-1), .05)], -1); M /= np.linalg.norm(M, axis=-1, keepdims=True) + 1e-9; M[~hit] = (0, 0, 1)
    near = nd.distance_transform_edt(~hit, return_distances=False, return_indices=True); fill = lambda a: a[tuple(near)]; im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); col, orm, nrm, glow = fill(R[..., :3]), fill(R[..., [5, 3, 4]]), fill(M) * .5 + .5, fill(R[..., 9:12])
    im(col).save(f'{OUT}/_base.png'); im(nrm).save(f'{OUT}/_normal.png'); im(orm).save(f'{OUT}/_orm.png'); half = lambda a, z: im(a).resize((z, z), Image.LANCZOS); tex = dict(base=(im(col), 84), orm=(half(orm, S // 2), 74), normal=(im(nrm).resize((int(k.get('relief', 1536)),) * 2, Image.LANCZOS), 80))
    if glow.max() > .02: tex['emissive'] = (half(glow, S // 2), 80)
    ao = np.clip(shut(V.astype(np.float32), Nn.astype(np.float32)) * .9 + .15, .15, 1); tip = np.isin(own, [i for i, n in enumerate(names) if n[:5] == 'blade']) * sst(1.2, 1.55, np.arctan2(np.abs(V[:, 0]), V[:, 2] + .022)); ao = np.maximum(ao, .95 * tip); off = np.concatenate([old['off'], np.tile(old['off'][B['chest']], (len(SCARF), 1))]); Wo = W.copy()                                       # the true joints do not stand quite alike left and right: a stiff plate is moved over as softly as the skin beneath it
    for i, n in enumerate(names):
        if n.startswith('shoulder'): m = own == i; w = np.zeros((m.sum(), len(bn))); arm_w(w, B, V[m], up=.05 + .62 * sst(.060, -.090, N.Limb(left(V[m]), N.SHO, N.ELB, N.OUT).s)); Wo[m] = w / w.sum(1, keepdims=True)
    V = V + Wo @ off
    save(out, V, Nn, T, UV, F, W, mark, ao, tex, bn); say('done', out)


SLOT = ['helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots']
def save(out, V, Nn, T, UV, F, W, mark, ao, tex, bn):
    """Into the frame of the old file: same bones, same names, same places to hang things on."""
    sys.path.insert(0, os.path.join(J.ROOT, 'tools', 'meshy')); import types, tools.forge; tools.forge.forge = sys.modules.setdefault('tools.forge.forge', types.ModuleType('forge')); import intake as I          # only its scissors are wanted, not the sculptor (who needs numba)
    j, _ = glb.split(glb.read(os.path.join(OUT, '_old.glb'))); old = np.load(OLD); at = {b: old['joints'][i] if i < len(old['joints']) else np.array(SCARF[b][1]) for i, b in enumerate(bn)}; s = 1.465 / 1.5
    for b, (up, p) in SCARF.items(): o = next(n for n in j['nodes'] if n.get('name') == up); o.setdefault('children', []).append(len(j['nodes'])); j['skins'][0]['joints'].append(len(j['nodes'])); j['nodes'].append(dict(name=b, translation=[float(x) for x in np.array(p) - at[up]]))
    M = [V, Nn, UV, W, np.column_stack([T, ao, mark])]; n0 = len(F); X, cuts = I.slots(M, F, bn, at, s, None); say({k: v[1] // 3 for k, v in cuts.items()}); V, Nn, UV, W, E = M; Nn = Nn / (np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-9); T = np.column_stack([E[:, :3] / (np.linalg.norm(E[:, :3], axis=1, keepdims=True) + 1e-9), np.sign(E[:, 3]) + (E[:, 3] == 0)]); ao, mark = E[:, 4], (E[:, 5] > .99)
    ex = dict(height=1.78, regions=['torso', 'head', 'armL', 'armR', 'legL', 'legR', 'gear', 'extra'], tris=len(X), cloth=.03, neck=1.465, cls='ninja', cuts=cuts, whole=[0, 3 * n0]); L = [X]; o = 3 * len(X); low = {}
    for c, (a, n) in [('whole', ex['whole']), *cuts.items()]: f = X[a // 3:(a + n) // 3]; q = fewer(V, f, len(f) * .38, UV); low[c] = [o, 3 * len(q)]; o += 3 * len(q); L.append(q)
    X = np.concatenate(L); ex['wholeLow'] = low.pop('whole'); ex['cutsLow'] = low; ex['relief'] = 1; ex['tris'] = len(X); say('near', n0, 'far', ex['wholeLow'][1] // 3)
    top = np.argsort(-W, 1)[:, :4]; w4 = np.take_along_axis(W, top, 1); w4[w4 < .004] = 0; w4 /= w4.sum(1, keepdims=True); w8 = np.floor(w4 * 255 + .5).astype(int); w8[:, 0] += 255 - w8.sum(1); top = np.where(w8 > 0, top, 0); m = mark & (w8[:, 3] == 0); top[m, 3] = top[m, 0]; REG = [ex['regions'].index(I.REG(b) if b in I.TREE else 'arm' + b[-1] if b[:-1] in ('fing', 'tip') else 'torso') for b in bn]; reg = np.array(REG)[top[:, 0]]
    b = bytearray(); views, acc = [], []
    def add(a, ct, ty, norm=False, st=None, mm=False, tg=34962):
        while len(b) % 4: b.append(0)
        r = a.tobytes(); v = dict(buffer=0, byteOffset=len(b), byteLength=len(r), target=tg); st and v.update(byteStride=st); b.extend(r); views.append(v); A = dict(bufferView=len(views) - 1, componentType=ct, count=len(a), type=ty); norm and A.update(normalized=True); mm and A.update(min=[float(x) for x in a.min(0)], max=[float(x) for x in a.max(0)]); acc.append(A); return len(acc) - 1
    i8 = lambda x: (lambda z: (z.__setitem__((slice(None), slice(0, x.shape[1])), np.clip(np.round(x * 127), -127, 127)), z)[1])(np.zeros((len(x), 4), np.int8)); u4 = lambda x: (lambda z: (z.__setitem__((slice(None), 0), x), z)[1])(np.zeros((len(x), 4), np.uint8))
    at_ = dict(POSITION=add(V.astype(np.float32), 5126, 'VEC3', mm=True), NORMAL=add(i8(Nn), 5120, 'VEC3', True, 4), TANGENT=add(i8(T), 5120, 'VEC4', True), TEXCOORD_0=add(np.clip(np.round(UV * 65535), 0, 65535).astype(np.uint16), 5123, 'VEC2', True), JOINTS_0=add(top.astype(np.uint8), 5121, 'VEC4'), WEIGHTS_0=add(w8.astype(np.uint8), 5121, 'VEC4', True), _REGION=add(u4(reg), 5121, 'SCALAR', st=4), _AO=add(u4(np.clip(ao * 255, 0, 255)), 5121, 'SCALAR', True, 4)); idx = add(X.ravel().astype(np.uint16 if len(V) < 65536 else np.uint32), 5123 if len(V) < 65536 else 5125, 'SCALAR', tg=34963)
    J_ = np.array([at[q] for q in bn]); ib = np.tile(np.eye(4, dtype=np.float32), (len(bn), 1, 1)); ib[:, 3, :3] = -J_; ibm = add(ib.reshape(-1, 16), 5126, 'MAT4'); views[-1].pop('target'); j['images'], j['textures'], ti = [], [], {}
    for k, (p, q) in tex.items():
        f = io.BytesIO(); p.save(f, 'WEBP', quality=q, method=6, exact=True)
        while len(b) % 4: b.append(0)
        views.append(dict(buffer=0, byteOffset=len(b), byteLength=len(f.getvalue()))); b.extend(f.getvalue()); j['images'].append(dict(name=k, mimeType='image/webp', bufferView=len(views) - 1)); j['textures'].append(dict(sampler=0, extensions=dict(EXT_texture_webp=dict(source=len(j['images']) - 1)))); ti[k] = len(j['textures']) - 1; print('  ', k, len(f.getvalue()) // 1024, 'KB', end='')
    print(); mt = dict(name='ninja_shadow', pbrMetallicRoughness=dict(baseColorTexture=dict(index=ti['base']), metallicRoughnessTexture=dict(index=ti['orm'])), normalTexture=dict(index=ti['normal']), occlusionTexture=dict(index=ti['orm']))
    if 'emissive' in ti: mt.update(emissiveTexture=dict(index=ti['emissive']), emissiveFactor=[1, 1, 1])
    j['materials'] = [mt]; j['meshes'][0]['primitives'][0].update(attributes=at_, indices=idx); j['skins'][0]['inverseBindMatrices'] = ibm; next(n for n in j['nodes'] if 'extras' in n)['extras'] = ex; j['accessors'], j['bufferViews'] = acc, views; glb.write(out, glb.join(j, b)); say(os.path.getsize(out) // 1024, 'KB')
