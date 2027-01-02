"""A short apron that lies on the lap. Cut from one skin with trousers and belly it folds into the groin in every squat, whatever it shares between hips and thighs.
    python tools/forge/apron.py <suit> [belt=1.035] [side=.135] [look=out.png] [--fix]
Its front (sk7a, sk0a, sk1a) gets its hinge at the belt instead of a hand's breadth below, and the outer face of the panel hangs on it; the inner face goes over from hem to trousers. The other half: moves.apron in the hero's file (src/anim/rig.js, dangle): in front it may rise as far as the thigh under it."""
import os, sys
import numpy as np
import hale, glb as G
from scipy.spatial import cKDTree
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
a = [x for x in sys.argv[1:] if '=' not in x and x[0] != '-']; o = dict(x.split('=') for x in sys.argv[1:] if '=' in x); f = os.path.join(hale.OUT, a[0] + '.glb'); s = hale.Suit(f, a[0]); belt, side = float(o.get('belt', 1.035)), float(o.get('side', .135)); V = s.V; HIP = s.at['thighL'][1]
F = s.tri(s.X['whole']); _, q = np.unique(np.round(V, 4), axis=0, return_inverse=True); q = q.ravel(); P = np.zeros((q.max() + 1, 3)); P[q] = V; T = q[F]; n = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; C = P[T].mean(1)
E = {}
for i, t in enumerate(T):
    for k in range(3): E.setdefault(tuple(sorted((t[k], t[(k + 1) % 3]))), []).append(i)
near = [[] for _ in T]
for l in E.values():
    for x in l:
        for y in l:
            if x != y and n[x] @ n[y] > .25: near[x].append(y)          # round a fold it does not go: the hem is where the panel ends
ok = (C[:, 1] < belt + .01) & (C[:, 1] > HIP - .07) & (C[:, 2] > s.at['hips'][2] + .02) & (np.abs(C[:, 0]) < side + .03) & (n @ (0, .2, 1) > -.1) & (s.w('arm', 'fore', 'hand', 'fing', 'tip')[F].max(1) < .1)
go = [i for i in np.where(ok)[0] if C[i, 1] > belt - .05 and n[i, 2] > .5]; on = np.zeros(len(T), bool); on[go] = True
while go:
    i = go.pop()
    for k in near[i]:
        if ok[k] and not on[k]: on[k] = True; go.append(k)
out = np.zeros(len(P), bool); out[T[on]] = True; d, _ = cKDTree(P[out]).query(P); far = np.full(len(P), 9.)          # the inner face: how far from the panel, over the skin
far[out] = 0
e = np.array(list(E)); le = np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1)
for _ in range(12): np.minimum.at(far, e[:, 0], far[e[:, 1]] + le); np.minimum.at(far, e[:, 1], far[e[:, 0]] + le)
k = np.where(out, 1, np.where((P[:, 2] > .05) & (P[:, 1] < belt) & (P[:, 1] > HIP - .05), 1 - sst(.0, .035, far), 0)) * sst(belt, belt - .035, P[:, 1]) * (1 - sst(side - .035, side + .015, np.abs(P[:, 0]))); k = k[q]
print(a[0], int(on.sum()), 'triangles of panel, y %.2f to %.2f' % (P[out, 1].min(), P[out, 1].max()), int((k > .5).sum()), 'points hang on it')
if 'look' in o:
    from PIL import Image, ImageDraw
    I = Image.new('RGB', (900, 900), 'white'); D = ImageDraw.Draw(I)
    for i in np.argsort(C[:, 2]):
        if C[i, 2] > 0 and n[i, 2] > 0 and HIP - .25 < C[i, 1] < belt + .05: v = k[F[i]].mean(); D.polygon([(450 + p[0] * 2400, (belt + .05 - p[1]) * 2800) for p in P[T[i]]], fill=(int(255 * v), 90, int(255 * (1 - v))), outline=(20, 20, 20))
    I.save(o['look'])
if '--fix' in sys.argv:
    t = [s.bn.index(b) for b in ('sk7a', 'sk0a', 'sk1a')]; x = np.clip(V[:, 0] / s.at['sk1a'][0], -1, 1); w = np.stack([np.maximum(-x, 0), 1 - np.abs(x), np.maximum(x, 0)], 1); W = s.W * (1 - k[:, None]); W[:, t] += w * k[:, None]; m = k > .004
    top = np.argsort(-W, 1)[:, :4]; tw = np.take_along_axis(W, top, 1); tw = np.floor(tw / tw.sum(1, keepdims=True) * 255 + .5); tw[:, 0] += 255 - tw.sum(1); J, Q = s.A['JOINTS_0'].copy(), s.A['WEIGHTS_0'].copy(); J[m], Q[m] = top[m], tw[m]; at = s.j['meshes'][0]['primitives'][0]['attributes']; G.put(s.j, s.b, at['JOINTS_0'], J); G.put(s.j, s.b, at['WEIGHTS_0'], Q)
    sk = s.j['skins'][0]; IB = G.get(s.j, s.b, sk['inverseBindMatrices']).copy(); ids = {s.j['nodes'][i]['name']: (c, i) for c, i in enumerate(sk['joints'])}
    for b in ('sk7', 'sk0', 'sk1'):
        up = belt - s.at[b + 'a'][1]; c, i = ids[b + 'a']; nd = s.j['nodes']; assert not nd[i].get('rotation') or abs(nd[i]['rotation'][3]) > .9999; nd[i]['translation'] = (np.array(nd[i]['translation']) + (0, up, 0)).tolist(); z = ids[b + 'b'][1]; nd[z]['translation'] = (np.array(nd[z]['translation']) - (0, up, 0)).tolist(); M = np.linalg.inv(IB[c].reshape(4, 4).T.astype(float)); M[1, 3] = belt; IB[c] = np.linalg.inv(M).T.reshape(IB[c].shape)
    G.put(s.j, s.b, sk['inverseBindMatrices'], IB); G.save(f, s.j, s.b); print('saved', f)
