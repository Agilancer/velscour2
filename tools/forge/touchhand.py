"""The steady hand behind touch.py: masks cut with a knife instead of sprayed, bolted things with a paint of their own, and small corrections of the skin itself.

    . tools/meshy/env.sh; $PY tools/forge/touchhand.py <suit> out.png <yaw> <x0,x1,y0,y1> [px a centimetre] [now|raw] [pitch]

draws the resting body from one side with a ruler on it, in centimetres: x across the picture, y above the floor, both for a body of ordinary size. What is read off there goes into Hand.cut(yaw, points)."""
import math, os, sys
import numpy as np
from numba import njit
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
step = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, np.float32) - a) / (b - a), 0, 1))
LUM = np.array([.30, .59, .11]); ARM = ('arm', 'fore', 'hand', 'fing', 'tip'); ROOM = .94


@njit(cache=True)
def zbuf(X, F, w, h):
    """Which triangle is seen in every dot, where in it, and how near. X: dots across, dots down, height towards the eye."""
    Z = np.full((h, w), -1e9, np.float32); I = np.full((h, w), -1, np.int32); U = np.zeros((h, w), np.float32); V = np.zeros((h, w), np.float32)
    for f in range(len(F)):
        a, b, c = F[f]; ax, ay, bx, by, cx, cy = X[a, 0], X[a, 1], X[b, 0], X[b, 1], X[c, 0], X[c, 1]; d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
        if abs(d) < 1e-9: continue
        for y in range(max(0, int(np.ceil(min(ay, by, cy) - .5))), min(h - 1, int(np.floor(max(ay, by, cy) + .5))) + 1):
            for x in range(max(0, int(np.ceil(min(ax, bx, cx) - .5))), min(w - 1, int(np.floor(max(ax, bx, cx) + .5))) + 1):
                v = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d; t = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; u = 1 - v - t
                if u < -1e-4 or v < -1e-4 or t < -1e-4: continue
                z = u * X[a, 2] + v * X[b, 2] + t * X[c, 2]
                if z > Z[y, x]: Z[y, x] = z; I[y, x] = f; U[y, x] = v; V[y, x] = t
    return Z, I, U, V


def view(yaw, pitch=0):
    a, b = math.radians(yaw), math.radians(pitch); R = np.array([[math.cos(a), 0, -math.sin(a)], [0, 1, 0], [math.sin(a), 0, math.cos(a)]]); T = np.array([[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]]); return T @ R


class Hand:
    # ---- the skin itself
    def upright(s):
        """The relief was lit upside down: our exporter gives the fourth number of a tangent the other sign than the painter's sheet expects, and every seam of the sheet became a crease in a face. Turned once for each file, and written down there."""
        ex = s.extras()
        if ex.get('relief') or s.read: return
        i = s.prim()['attributes']['TANGENT']; T = s.rows(i); T[:, 3] = np.where(T[:, 3] > 0, -127, 127); s.lay(i, T); ex['relief'] = 1; s.write()
    def room(s):
        """Makes a free margin right and below on the sheet, once: everything that is there is drawn 6% smaller. What is bolted on is painted there, as finely as the body itself."""
        ex = s.extras()
        if ex.get('room') or s.read: return ex.get('room', 1.)
        i = s.prim()['attributes']['TEXCOORD_0']; U = s.rows(i); s.lay(i, np.round(U * ROOM).astype(U.dtype)); ex['room'] = ROOM; T = {}
        for k in ('base', 'normal', 'orm', 'emissive'):
            if not any(q.get('name') == k for q in s.G.g['images']): continue
            p = s.pic(k).convert('RGB'); z = p.width; r = int(round(z * ROOM)); q = Image.new('RGB', (z, z)); q.paste(p.resize((r, r), Image.LANCZOS)); T[k] = (q, 92)
        s.put(T); return ROOM
    def before(s):
        """The skin as it was before the last hand changed its shape, so that the same hand may come again."""
        ex = s.extras(); s.was = None; a = s.prim()['attributes']
        if 'was' in ex and not s.read:
            v = s.G.g['bufferViews'][ex['was']]; o = v.get('byteOffset', 0); b = bytes(s.G.b[o:o + v['byteLength']]); n = int.from_bytes(b[:4], 'little'); i = np.frombuffer(b, np.uint32, n, 4); P, N = s.rows(a['POSITION']), s.rows(a['NORMAL']); P[i] = np.frombuffer(b, np.float32, 3 * n, 4 + 4 * n).reshape(-1, 3); N[i, :3] = np.frombuffer(b, np.int8, 3 * n, 4 + 16 * n).reshape(-1, 3); s.lay(a['POSITION'], P); s.lay(a['NORMAL'], N); s.write()
        s.was = (s.rows(a['POSITION']), s.rows(a['NORMAL'])) if not s.read else None
    def reshape(s):
        """What Hand.move and Hand.level did to the skin, into the tables, and the old shape beside it."""
        a = s.prim()['attributes']; P0, N0 = s.was; n = len(P0); P, N = s.V[:n].astype(np.float32), N0.copy(); q = np.linalg.norm(s.NV[:n] - s.NV0[:n], axis=1) > 1e-4; N[q, :3] = np.round(s.NV[:n][q] * 127).astype(np.int8); i = np.flatnonzero((np.abs(P - P0) > 1e-6).any(1) | q); ex = s.extras()
        if len(i): P1 = P0.copy(); P1[i] = P[i]; s.lay(a['POSITION'], P1); s.lay(a['NORMAL'], N)
        if len(i) or 'was' in ex:
            if 'was' not in ex: s.G.g['bufferViews'].append(dict(buffer=0, byteOffset=0, byteLength=0)); ex['was'] = len(s.G.g['bufferViews']) - 1
            s.new[ex['was']] = len(i).to_bytes(4, 'little') + i.astype(np.uint32).tobytes() + P0[i].astype(np.float32).tobytes() + N0[i, :3].astype(np.int8).tobytes(); s.write()
        s.was = None
    @property
    def weld(s):
        """Points that share a place count as one."""
        if not hasattr(s, '_weld'): s._weld = np.unique(np.round(s.V0 * 1e4).astype(int), axis=0, return_inverse=True)[1].ravel(); f = s._weld[s.F]; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = e[e[:, 0] != e[:, 1]]; n = s._weld.max() + 1; A = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); A.data[:] = 1; s._ring = A
        return s._weld
    def rebind(s, i, W, gone=None):
        """Points i hang from other bones (W: a row over all bones for each); gone: triangles of the whole body that are cut away with it (a test over triples of points)."""
        a = s.prim()['attributes']; J, Q = s.rows(a['JOINTS_0']), s.rows(a['WEIGHTS_0']); o = np.argsort(-W, axis=1)[:, :4]; w = np.take_along_axis(W, o, 1); w = w / w.sum(1, keepdims=True); full = np.iinfo(Q.dtype).max if Q.dtype.kind == 'u' else 1.; z = np.round(w * full) if full > 1 else w
        if full > 1: z[:, 0] += full - z.sum(1)
        J[i], Q[i] = o.astype(J.dtype), z.astype(Q.dtype); s.lay(a['JOINTS_0'], J); s.lay(a['WEIGHTS_0'], Q); s.W = s.W.copy(); s.W[i] = W / W.sum(1, keepdims=True); s._w = {}
        if gone is not None: s.index(lambda k, q, f: f[~gone(f.astype(int))]); s.F = s.F[~gone(s.F)]
        s.write(); return s
    def skull(s, chin=None, jaw=1.4, deep=8.5):
        """The rig hung chin, beard and half the cheeks on neck and collarbones: he turned his head and the mouth stayed behind. Above the line from the chin to the corner of the jaw everything that belongs to the head goes with the head; below it, within a good centimetre, back to what it was. chin: centimetres over the joint of the head, else found where the face, going down, falls back by 1.6; before `adrift`."""
        n = len(s.W); X = s.V[:n] / s.k * 100 - s.at['head'] / s.k * 100; b = s.bn.index('head'); hw = s.W[:, b]; own = s.pick(s.on('helm'))[:n] > .5; F = s.F[(s.F.max(1) < n)]; F = F[own[F].all(1) & (hw[F].max(1) > .05)]; r = np.random.default_rng(1); T = np.repeat(F, 40, 0); u = r.random((len(T), 3)); u /= u.sum(1, keepdims=True); p = (X[T] * u[..., None]).sum(1); p = p[np.abs(p[:, 0]) < 1.6]
        zf = lambda y: max(p[np.abs(p[:, 1] - y) < .2, 2], default=-99); top = np.median([zf(y) for y in np.arange(5., 9., .4)]); chin = next((y for y in np.arange(7., -3., -.2) if zf(y) < min(zf(y + 1.), zf(y + 1.6)) - 1.6), 1.) - .2 if chin is None else chin
        w = s.weld[:n]; fl = s.pick(s.flesh())[:n]; g = np.zeros(s._ring.shape[0]); np.maximum.at(g, w, np.maximum(own, (fl > .25) & (X[:, 2] > top - 13))); deg = np.maximum(np.asarray(s._ring.sum(1)).ravel(), 1)
        if hasattr(s, 'stay'): np.minimum.at(g, w, s.pick(s.stay)[:n] < .5)                                                    # a scarf that must not turn with the chin
        for _ in range(4): g = np.maximum(g, s._ring @ g / deg > .5)                                                              # the cut between head and chest runs through the beard: what lies among skin is skin
        a = step(X[:, 1] - np.interp(X[:, 2], [top - 14, top - deep, top - 2], [chin + 5.5, chin + jaw, chin]), -1.3, .1) * g[w] * np.maximum(step(hw, .10, .35), fl) * (1 - step(np.abs(X[:, 0]), 8.6, 10.)); m = np.zeros(len(g)); np.maximum.at(m, w, a); a = m[w]; i = np.where((a > .02) & (hw < .995))[0]; W = s.W[i] * (1 - a[i])[:, None]; W[:, b] += a[i]
        print(s.n, f'skull: chin at {chin:.1f},', len(i), 'points,', int((hw[i] < .8).sum()), 'of them hung elsewhere'); s.rebind(i, W); return s
    def shed(s, *spots):
        """Splinters that touch nothing and hang in the air: every small piece of skin whose middle lies at such a spot (x, y, z in centimetres, how near) falls off."""
        n = len(s.W); X = s.V[:n] / s.k * 100; F = s.F[s.F.max(1) < n]; p = cKDTree(X).query_pairs(.1, output_type='ndarray'); e = np.concatenate([F[:, :2], F[:, 1:], p]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1]; bad = np.zeros(n, bool)
        for x, y, z, r in spots:
            for q in np.unique(lab[np.linalg.norm(X - [x, y, z], axis=1) < r]): i = lab == q; bad |= i if i.sum() < 120 and np.linalg.norm(X[i].mean(0) - [x, y, z]) < r else False
        gone = lambda f: (f < n).all(1) & bad[np.minimum(f, n - 1)].all(1); print(s.n, 'shed:', int(gone(s.F).sum()), 'triangles'); s.index(lambda k, q, f: f[~gone(f.astype(int))]); s.F = s.F[~gone(s.F)]; s.write(); return s
    def crumbs(s, most=12, big=.6):
        """Specks: pieces of skin that hold on to nothing and are smaller than `big` centimetres. Nobody sees them while he stands still; when he moves, their corners go with different bones and they are drawn out into threads and black flakes. All of them fall off."""
        n = len(s.W); X = s.V[:n] / s.k * 100; F = s.F[s.F.max(1) < n]; key = np.unique(np.round(X * 200).astype(int), axis=0, return_inverse=True)[1].ravel(); m = key.max() + 1; f = key[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(m, m)), directed=False)[1][key]; o = np.argsort(lab); u, at = np.unique(lab[o], return_index=True); size = np.max(np.maximum.reduceat(X[o], at) - np.minimum.reduceat(X[o], at), axis=1); num = np.bincount(lab[F[:, 0]], minlength=lab.max() + 1)[u]; bad = np.isin(lab, u[(size < big) & (num <= most)])
        gone = lambda f: (f < n).all(1) & bad[np.minimum(f, n - 1)].all(1); c = int(gone(s.F).sum())
        if c: s.index(lambda k, q, f: f[~gone(f.astype(int))]); s.F = s.F[~gone(s.F)]; s.write()
        print(s.n, 'crumbs:', c, 'triangles'); return s
    def sew(s, top=108, pull=.30, fine=.35, most=60):
        """Rags that hang in the air by a thread. Slivers of skin (smaller than `fine` square centimetres) whose corners follow different bones are pulled out into hairs: they go. What is then left of a rag with fewer than `most` triangles is sewn to the nearest whole cloth and moves with it. Only cloth below `top` centimetres, never hands."""
        n = len(s.W); X = s.V[:n] / s.k * 100; W = s.W; body = (s.F < n).all(1); F = s.F[body]; hand = W[:, [i for i, b in enumerate(s.bn) if b[:-1] in ('hand', 'fing', 'tip', 'foot')]].sum(1); d = np.max([.5 * np.abs(W[F[:, a]] - W[F[:, b]]).sum(1) for a, b in ((0, 1), (1, 2), (2, 0))], axis=0); area = .5 * np.linalg.norm(np.cross(X[F[:, 1]] - X[F[:, 0]], X[F[:, 2]] - X[F[:, 0]]), axis=1); here = (X[F][:, :, 1].max(1) < top) & (hand[F].max(1) < .2); cut = here & (d > pull) & (area < fine); keep = F[~cut]
        key = np.unique(np.round(X * 200).astype(int), axis=0, return_inverse=True)[1].ravel(); m = key.max() + 1; loose = here[~cut] & (d[~cut] > .6); f = key[keep[~loose]]; e = np.concatenate([f[:, :2], f[:, 1:]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(m, m)), directed=False)[1][key]; num = np.bincount(lab[keep[~loose][:, 0]], minlength=lab.max() + 1); used = np.zeros(n, bool); used[keep.ravel()] = True; whole = used & (num[lab] >= most); T = cKDTree(X[whole]); who = np.flatnonzero(whole); W2 = W.copy(); mv = np.zeros(n, bool); c = 0
        for q in np.unique(lab[used & ~whole]):
            i = np.flatnonzero((lab == q) & used); r, j = T.query(X[i])
            if X[i, 1].max() > top or hand[i].max() > .2 or r.min() > 4: continue
            W2[i] = W[who[j[r.argmin()]]]; mv[i] = True; c += 1
        gset = set(map(tuple, F[cut])); gone = lambda g: np.array([tuple(x) in gset for x in g.tolist()], bool) if len(gset) else np.zeros(len(g), bool); print(s.n, 'sewn:', c, 'rags,', int(cut.sum()), 'hairs cut'); i = np.flatnonzero(mv)
        if len(i) or len(gset): s.rebind(i, W2[i], gone) if len(i) else (s.index(lambda k, q, f: f[~gone(f.astype(int))]), setattr(s, 'F', s.F[~gone(s.F)]), s.write())
        return s
    @staticmethod
    def steps():
        """Poses for a body with rags: the four of stretch.py without the reach, a run, coat tails before and behind, and the deep lunge in which the heavy ones stand."""
        import stretch as St; X, Z = (1, 0, 0), (0, 0, 1); rv = lambda a, b: ((a / math.hypot(a, b), 0, b / math.hypot(a, b)), math.hypot(a, b)); sk = [f'sk{i}{c}' for i in range(12) for c in 'ab']; P = {q: dict(v) for q, v in St.POSES.items() if q != 'reach'}; P['run'] = dict(thighL=(X, -62), shinL=(X, 80), thighR=(X, 35), shinR=(X, 30)); P['run2'] = dict(thighR=(X, -62), shinR=(X, 80), thighL=(X, 35), shinL=(X, 30)); P['fore'] = {**P['stride'], **{b: (X, 16) for b in sk}}; P['back'] = {**P['astride'], **{b: (X, -14) for b in sk}}; P['lunge'] = dict(thighL=rv(-72, 26), shinL=(X, 66), thighR=rv(40, -30), shinR=(X, 24)); P['lunge2'] = dict(thighR=rv(-72, -26), shinR=(X, 66), thighL=rv(40, 30), shinL=(X, 24)); return P
    def apart(s, far=12., area=8.):
        """A sleeve that is fused to the skirt by two or three triangles draws a black ribbon from elbow to hip as soon as he raises his arm to cast. With both arms up and both before him: such small triangles are cut, and a point of the skirt that hung half on the arm lets go of it. For a few triangles only; a mantle that lies over the arm as a whole is no case for this."""
        import stretch as St; n = len(s.W); B = s.G.body(); k = 100 / s.k; B['V'] = B['V'][:n]; B['W'] = s.W; X = B['V'] * k; Z, Y = (0, 0, 1), (1, 0, 0); P = [St.bend(B, p) * k for p in (dict(armR=(Z, -95), foreR=(Z, -20), armL=(Z, 95), foreL=(Z, 20)), dict(armR=(Y, -85), armL=(Y, -85)))]; arm = s.W[:, [i for i, b in enumerate(s.bn) if b[:-1] in ARM]]; own = arm.sum(1)
        def far_(f, much, by): D = lambda V: np.stack([np.linalg.norm(V[f[:, a]] - V[f[:, b]], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 1); L0 = D(X); return np.any([((D(V) > much * L0) & (D(V) - L0 > by)).any(1) for V in P], axis=0) & (own[f].max(1) > .4) & (own[f].min(1) < .3)
        gone = lambda f: (lambda f: (lambda ok, g: np.where(ok, far_(g, 2.5, far) & (.5 * np.linalg.norm(np.cross(X[g[:, 1]] - X[g[:, 0]], X[g[:, 2]] - X[g[:, 0]]), axis=1) < area), False))((f < n).all(1), np.minimum(f, n - 1)))(np.asarray(f).astype(int))
        F = s.F[(s.F < n).all(1)]; w = s.weld[:n]; rest = F[~gone(F)]; low = np.zeros(w.max() + 1); np.add.at(low, w[rest].ravel(), np.repeat((own[rest] < .1).sum(1) >= 2, 3)); cnt = np.bincount(w[rest].ravel(), minlength=len(low)); i = np.flatnonzero((own > .02) & (own < .56) & (low[w] > .5 * np.maximum(cnt[w], 1)) & np.isin(w, w[F[gone(F)]].ravel())); W = s.W[i].copy(); W[:, [q for q, b in enumerate(s.bn) if b[:-1] in ARM]] = 0; ok = W.sum(1) > .2; i, W = i[ok], W[ok]; print(s.n, 'apart:', int(gone(F).sum()), 'triangles between sleeve and skirt cut,', len(i), 'points let go')
        return s.rebind(i, W, gone) if len(i) else (s.index(lambda k_, q, f: f[~gone(f)]), setattr(s, 'F', s.F[~gone(s.F)]), s.write(), s)[-1]
    def adrift(s, big=250, far=.8, least=5., most=60, pull=2.2, more=3., fine=1.1):
        """The test is a walk: the body is bent into steps, a run and swinging coat tails. A sliver that is drawn out there to more than twice its length is cut. What then hangs in the air falls off if it is small (under `least` centimetres), and is sewn stiffly to the nearest whole cloth if it is a rag. Whole: `big` triangles or more."""
        import stretch as St
        B = s.G.body(); n = len(s.W); k = 100 / s.k; PO = s.steps(); B['V'] = B['V'][:n]; B['W'] = s.W; X = B['V'] * k; P = [St.bend(B, p) * k for p in PO.values()]; bolt = lambda f: (f >= n).any(1)
        def web(f):
            f = np.asarray(f).astype(int); ok = ~bolt(f); g = f[ok]; o = np.zeros(len(f), bool); E = ((0, 1), (1, 2), (2, 0)); D = lambda V: np.stack([np.linalg.norm(V[g[:, a]] - V[g[:, b]], axis=1) for a, b in E], 1); L0 = D(X); a = .5 * np.linalg.norm(np.cross(X[g[:, 1]] - X[g[:, 0]], X[g[:, 2]] - X[g[:, 0]]), axis=1); z = np.zeros(len(g), bool)
            for V in P: L = D(V); z |= ((L > L0 * pull) & (L - L0 > more)).any(1)
            o[ok] = z & ((a < fine) | (a / np.maximum(L0.max(1), 1e-6) < .22 * fine / 1.1)); return o
        cut = web(s.F)
        if cut.any(): y = X[s.F[cut]].mean(1); print('   where:', [tuple(v) for v in y[np.argsort(-y[:, 1])][:12].round(0).astype(int).tolist()])
        F = s.F[~cut & ~bolt(s.F)]; key = np.unique(np.round(X * 200).astype(int), axis=0, return_inverse=True)[1].ravel(); m = key.max() + 1; f = key[F]; e = np.concatenate([f[:, :2], f[:, 1:]]); lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(m, m)), directed=False)[1][key]; num = np.bincount(lab[F[:, 0]], minlength=lab.max() + 1); used = np.zeros(n, bool); used[F.ravel()] = True; whole = used & (num[lab] >= big); who = np.flatnonzero(whole); T = [cKDTree(V[whole]) for V in (X, *P)]; bad = np.zeros(n, bool); W2 = s.W.copy(); mv = np.zeros(n, bool); c = [0, 0]
        for q in np.unique(lab[used & ~whole]):
            i = np.flatnonzero((lab == q) & used); gap = [t.query(V[i])[0].min() for t, V in zip(T, (X, *P))]; size = np.ptp(X[i], axis=0).max()
            if max(gap) < far: continue
            if size < least and num[q] <= 16: bad[i] = True; c[0] += 1
            elif num[q] <= most and gap[0] < 6 and max(gap) > 1.4: r, j = T[0].query(X[i]); W2[i] = s.W[who[j[r.argmin()]]]; mv[i] = True; c[1] += 1
        gone = lambda f: (lambda f: web(f) | (~bolt(f) & bad[np.minimum(f, n - 1)].all(1)))(np.asarray(f).astype(int)); print(s.n, 'adrift:', int(cut.sum()), 'webs cut,', c[0], 'splinters off,', c[1], 'rags sewn'); i = np.flatnonzero(mv)
        if len(i): return s.rebind(i, W2[i], gone)
        if cut.any() or bad.any(): s.index(lambda k, q, f: f[~gone(f)]); s.F = s.F[~gone(s.F)]; s.write()
        return s
    def torn(s, y, wild=1.4):
        """Cloth that hangs from an arm and from the hips at once is cut at the height y: each half goes with its own side, and both end in rags."""
        n = len(s.W); col_ = lambda f: s.W[:, [i for i, b in enumerate(s.bn) if f(b)]].sum(1); up = [i for i, b in enumerate(s.bn) if b[:-1] in ARM]; lo = [i for i, b in enumerate(s.bn) if b == 'hips' or b[:-1] in ('thigh', 'shin', 'foot') or b.startswith('sk')]; a, l = s.W[:, up].sum(1), s.W[:, lo].sum(1); X = s.V[:n] / s.k * 100; w = s.weld; mix = (np.minimum(a, l) > .03) & (X[:, 1] < y + 14) & (X[:, 1] > y - 40); line = y + wild * np.sin(X[:, 0] * 2.9 + X[:, 2] * 1.7) + wild * .6 * np.sin(X[:, 0] * 6.1 - X[:, 2] * 4.3); top = X[:, 1] > line; W = s.W.copy(); W[np.ix_(mix & top, lo)] = 0; W[np.ix_(mix & ~top, up)] = 0; W /= np.maximum(W.sum(1, keepdims=True), 1e-9); a2, l2 = W[:, up].sum(1) > .5, W[:, lo].sum(1) > .5; box = (X[:, 1] < y + 16) & (X[:, 1] > y - 60); gone = lambda f: (lambda g: box[g].any(1) & a2[g].any(1) & l2[g].any(1))(np.minimum(f, n - 1)) & (f < n).all(1); print(s.n, 'torn:', int(mix.sum()), 'points', int(gone(s.F).sum()), 'triangles'); i = np.flatnonzero(mix); return s.rebind(i, W[i], gone)
    def pick(s, m): S = len(s.B); q = np.clip((s.UV % 1.0000001 * S).astype(int), 0, S - 1); return m[q[:, 1], q[:, 0]]                       # a mask of the sheet, read off at every point of the skin
    def at_face(s, V=None): V = s.V if V is None else V; c = s.at['head']; return np.column_stack([(V - s.eye)[:, 0] / s.u, (V - s.eye)[:, 1] / s.u, (V - s.eye)[:, 2] / s.u])      # points in the measure of the face; the third: towards us
    def move(s, d, k):
        """Every point of the skin by d (metres), as much as k says (0..1 for each point)."""
        s.V = s.V + np.asarray(d) * np.clip(np.asarray(k), 0, 1)[:, None]; return s
    def even(s, k, rounds=4, shape=.0):
        """Points move towards the middle of their neighbours (shape: how far each round), or not at all when shape is 0; the shade over them is drawn again from the skin as it now is."""
        w = s.weld; n = w.max() + 1; c = np.bincount(w, minlength=n)[:, None]; mean = lambda X: np.stack([np.bincount(w, X[:, i], n) for i in range(3)], 1) / c; kk = np.zeros(n); np.maximum.at(kk, w, k); D = np.maximum(np.asarray(s._ring.sum(1)), 1); X = mean(s.V)
        if shape:
            X0 = X.copy()
            for i in range(rounds): X = X + (s._ring @ X / D - X) * (shape * kk)[:, None]
            s.V = s.V + (X - X0)[w]
        f = w[s.F]; fn = np.cross(X[f[:, 1]] - X[f[:, 0]], X[f[:, 2]] - X[f[:, 0]]); N = np.zeros((n, 3)); [np.add.at(N, f[:, i], fn) for i in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; N = N[w]; q = np.clip(k, 0, 1)[:, None]; same = (N * s.NV).sum(1, keepdims=True) > .2; M = s.NV + (N - s.NV) * q * same; s.NV = M / (np.linalg.norm(M, axis=1, keepdims=True) + 1e-9); return s
    # ---- seen from one side
    def look(s, yaw, pitch=0, box=None, px=10, arms=True):
        """The resting body from one side, px dots to a centimetre: nearest skin, its triangle and place in it. box in centimetres. arms=False: as if the arms were not there."""
        if not arms and not hasattr(s, 'Fa'): j = [i for i, b in enumerate(s.bn) if b[:-1] in ARM]; s.wa = s.W[:, j].sum(1); s.Fa = np.where((s.wa[s.F].max(1) > .5)[:, None], 0, s.F)
        x0, x1, y0, y1 = box; X = s.V @ view(yaw, pitch).T / s.k * 100; w, h = int((x1 - x0) * px), int((y1 - y0) * px); q = np.column_stack([(X[:, 0] - x0) * px, (y1 - X[:, 1]) * px, X[:, 2]]).astype(np.float64); return zbuf(q, (s.F if arms else s.Fa).astype(np.int64), w, h)
    def seen(s, yaw, pitch=0, deep=.8, arms=True):
        """Which dots of the sheet can be seen from there (a mask), and where they lie in that picture, in centimetres."""
        k = (yaw, pitch, arms)
        if not hasattr(s, '_seen'): s._seen = {}
        if k not in s._seen:
            M = view(yaw, pitch); box = (-110, 110, -15, 215); Z = s.look(yaw, pitch, box, 8, arms)[0]; Z = nd.maximum_filter(np.where(Z < -1e8, -1e8, Z), 1); q = s.P @ M.T.astype(np.float32) / s.k * 100; x, y = (q[..., 0] - box[0]) * 8, (box[3] - q[..., 1]) * 8; z = nd.map_coordinates(Z, [y, x], order=0, mode='nearest'); n = (s.N @ M.T.astype(np.float32))[..., 2]; s._seen[k] = (s.m & (q[..., 2] > z - deep) & (n > -.15) & (True if arms else s.w(*ARM) < .5)), q[..., 0].copy(), q[..., 1].copy(), n
        return s._seen[k]
    def cut(s, yaw, pts, pitch=0, snap=0, soft=.10, deep=.8, face=None, hole=None, arms=True):
        """A mask with a sharp edge: everything seen from there inside the outline (centimetres, as the ruler shows them). snap: the edge may move so many centimetres to lie in the nearest dark fold. face: how squarely it must look at us."""
        on, x, y, n = s.seen(yaw, pitch, deep, arms); p = np.array(pts, float); x0, y0 = p.min(0) - 3; x1, y1 = p.max(0) + 3; f = 16; w, h = int((x1 - x0) * f) + 1, int((y1 - y0) * f) + 1; im = Image.new('L', (w, h)); d = ImageDraw.Draw(im); d.polygon([((a - x0) * f, (y1 - b) * f) for a, b in p], fill=255)
        for q in hole or []: d.polygon([((a - x0) * f, (y1 - b) * f) for a, b in q], fill=0)
        a = np.asarray(im) > 127
        if snap:
            from skimage.segmentation import watershed
            Z, I, U, V = s.look(yaw, pitch, (x0, x0 + w / f, y1 - h / f, y1), f, arms); l = s._flat(I, U, V, s.B0 @ LUM); l = np.log(nd.gaussian_filter(np.where(I >= 0, l, .3), 1.6) + .03); e = nd.gaussian_filter(l, 14) - l; z = nd.gaussian_filter(np.where(I >= 0, Z, Z[I >= 0].min() if (I >= 0).any() else 0), 1.2); e = e + np.clip((nd.gaussian_filter(z, 12) - z) * .5, -.4, .6) + np.clip(np.hypot(*np.gradient(z)) * .25, 0, .5)
            i, o = nd.distance_transform_edt(a) > snap * f, nd.distance_transform_edt(~a) > snap * f; b = watershed(e, i * 1 + o * 2, compactness=0) == 1; b = nd.gaussian_filter(b.astype(np.float32), 2.2) > .5; a = b
        g = nd.distance_transform_edt(a) - nd.distance_transform_edt(~a); g = nd.gaussian_filter(g, 1.); v = nd.map_coordinates(g, [(y1 - y) * f, (x - x0) * f], order=1, mode='constant', cval=-99) / f; r = np.clip(v / (2 * soft) + .5, 0, 1) * on; return (r * (np.clip((n - face) / .15, 0, 1) if face is not None else 1)).astype(np.float32)
    def cuts(s, *L, **k):
        """Several outlines, each from its own side, as one mask: (yaw, points[, more])."""
        return np.maximum.reduce([s.cut(q[0], q[1], **{**dict(face=.22), **k, **(q[2] if len(q) > 2 else {})}) for q in L])
    def belt(s, lo, hi, snap=.7, yaws=(0, 45, 90, 135, 180, 225, 270, 315), wide=60, **k):
        """All the way round between two heights; lo and hi: one number, or one for each side."""
        L = lambda v, i: v if np.isscalar(v) else v[i]
        return np.maximum.reduce([s.cut(a, [(-wide, L(lo, i)), (wide, L(lo, i)), (wide, L(hi, i)), (-wide, L(hi, i))], **{**dict(face=.55, snap=snap, arms=False), **k}) for i, a in enumerate(yaws)])
    # ---- the face
    def wound(s, pts, r=.05, stitch=0, old=1, seed=5, long=.20):
        """A thin crusted line with a swollen rim, sewn up by somebody in a hurry. Measured like Body.line."""
        c = s.line(pts, r, .05, seed); rim = np.clip(s.line(pts, r * 3.2, .07, seed + 9) - c, 0, 1); gap = .62 + .9 * s.noise(90, seed + 3, 2); s.over(rim * (.34 if old else .5), (.45, .23, .19), .5, 0); s.over(np.clip(c * np.clip(gap + .35, .35, 1), 0, 1) * .92, (.135, .034, .026), .55, 0); s.bump(rim, .7); s.bump(c, -1.1)
        if stitch:
            p = np.array(pts, float); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
            for i, u in enumerate((np.arange(stitch) + .5) / stitch * l[-1]):
                j = min(np.searchsorted(l, u, 'right') - 1, len(p) - 2); d = p[j + 1] - p[j]; q = p[j] + d * (u - l[j]) / (np.linalg.norm(d) + 1e-9); d /= np.linalg.norm(d) + 1e-9; n = np.array([-d[1], d[0]]) + d * (.35 if i % 2 else -.2); k = long * (.85 + .3 * ((i * 37) % 10) / 10); e = s.line([q - n * k, q, q + n * k], .034, 0); s.over(e * .95, (.035, .028, .026), .7, 0); s.bump(e, 1.2); [s.over(s.spot(*(q + n * k * z), .05, None, .6) * .8, (.22, .055, .045), .5, 0) for z in (-1, 1)]
        return s
    def tame(s, a, top, k=1.):
        """Painted light is taken down to `top`; what is darker stays."""
        l = s.B @ LUM; f = np.where(l > top, (top / np.maximum(l, 1e-3)) ** k, 1); s.B = s.B * (1 + np.clip(a, 0, 1) * (f - 1))[..., None]; return s
    # ---- things of ours, with a paint of their own
    def mount(s, slot, mesh, bone, paint, at=(0, 0, 0), turn=(0, 0, 0), size=1., den=1., both=False, hold=None, world=False, hard=.45, bind=None, ao=None, chart=130.):
        """A shape bolted on: mesh (points, own coordinates, triangles), or a list of them (parts 0, 1, 2 ...). paint(q) draws it: q.P where on the shape (metres), q.N which way, q.U its own coordinates, q.part, q.cx how much of an edge it is; it fills q.C, q.R, q.M, q.H (relief in millimetres), q.E.
        bone 'arm*': both sides, mirrored. world: the points are places on this very body. bind='skin': it goes with the skin it lies on; a list of places, one for each part: that part goes stiffly with the skin at that place. ao(points): shade. chart: the biggest cut of its paint, in dots; on a sheet that is packed with crumbs there is no bare place for a big one."""
        s.pieces.append(dict(slot=slot, mesh=mesh if isinstance(mesh, list) else [mesh], bone=bone, paint=paint, at=at, turn=turn, size=size, den=den, both=both, hold=hold, world=world, hard=hard, bind=bind, ao=ao, chart=chart)); return s
    def rivet(s):
        import xatlas, armourer as A
        from bring import raster
        from tools.forge import forge as FG
        S = len(s.B); f = s.V[s.F]; u = s.UV[s.F]; area = np.linalg.norm(np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]), axis=1).sum(); ua = np.abs((u[:, 1, 0] - u[:, 0, 0]) * (u[:, 2, 1] - u[:, 0, 1]) - (u[:, 1, 1] - u[:, 0, 1]) * (u[:, 2, 0] - u[:, 0, 0])).sum(); dens = (ua / area) ** .5 * S; todo = []
        for p in s.pieces:
            M = p['mesh']; V = np.concatenate([m[0] for m in M]); U = np.concatenate([m[1] for m in M]); o = np.cumsum([0] + [len(m[0]) for m in M]); F = np.concatenate([m[2] + o[i] for i, m in enumerate(M)]); part = np.repeat(np.arange(len(M)), np.diff(o)); fp = part[F[:, 0]]; ok = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1) > 1e-11; F, fp = F[ok], fp[ok]; z = (1 if p['world'] else p['size'] * s.k); V = V * z
            N = A.normals(V, F, p['hard']); at = xatlas.Atlas(); at.add_mesh((V * dens * p['den']).astype(np.float32), F.astype(np.uint32)); c = xatlas.ChartOptions(); c.max_chart_area = p['chart'] ** 2; c.max_iterations = 2; q = xatlas.PackOptions(); q.padding = 5; q.texels_per_unit = 1.; q.rotate_charts_to_axis = True; q.max_chart_size = 400; at.generate(chart_options=c, pack_options=q); vm, f2, uv = at.get_mesh(0); vm, f2 = vm.astype(int), f2.astype(int); w, h = at.width, at.height
            turnd = ~(vm[f2] == F).all(1)
            if turnd.any(): raise RuntimeError('the unwrapper turned a triangle')
            K = np.column_stack([f2.ravel(), np.round(N * 300).astype(int)]); _, i, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); f3 = np.asarray(inv).reshape(-1, 3); src = vm[f2.ravel()[i]]; n = N[i]; px = np.asarray(uv, float)[f2.ravel()[i]] * [w, h]
            e = np.concatenate([f2[:, [0, 1]], f2[:, [1, 2]]]); ch = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(vm), len(vm))), directed=False)[1][f2.ravel()[i]]; ch = np.unique(ch, return_inverse=True)[1]
            wd = np.unique(np.round(V * 2e4).astype(int), axis=0, return_inverse=True)[1].ravel(); g = wd[F]; ee = np.concatenate([g[:, [0, 1]], g[:, [1, 2]], g[:, [2, 0]]]); m = wd.max() + 1; X = np.stack([np.bincount(wd, V[:, j], m) for j in range(3)], 1) / np.bincount(wd, minlength=m)[:, None]; fn = np.cross(X[g[:, 1]] - X[g[:, 0]], X[g[:, 2]] - X[g[:, 0]]); vn = np.zeros((m, 3)); [np.add.at(vn, g[:, j], fn) for j in range(3)]; vn /= np.linalg.norm(vn, axis=1, keepdims=True) + 1e-12; d = X[ee[:, 0]] - X[ee[:, 1]]; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-12; cx = np.bincount(ee[:, 0], (d * vn[ee[:, 0]]).sum(1), m) + np.bincount(ee[:, 1], (-d * vn[ee[:, 1]]).sum(1), m); cx /= np.maximum(np.bincount(ee[:, 0], minlength=m) + np.bincount(ee[:, 1], minlength=m), 1)
            todo.append(dict(p=p, V=V[src], N=n, U=U[src], part=part[src], F=f3, px=px, ch=ch, w=w, h=h, cx=cx[wd][src], z=z))
        if getattr(s, 'sunk', None) is not None:                                                                              # points that lie hidden under a new clasp: their place on the sheet is free again, in every range of the triangles
            L = []; s.index(lambda k, q, f: (L.append(f.astype(int)), f)[1]); f = np.unique(np.concatenate(L), axis=0); f = f[(f < len(s.sunk)).all(1)]; f = f[~s.sunk[f].all(1)]; s.m = s.m & raster(s.UV % 1.0000001, f, np.zeros((len(s.UV), 1)), S)[1]
        # every small cut of paint finds a place that is still bare
        busy = nd.binary_dilation(s.m, iterations=2); L = sorted(((i, c) for i, t in enumerate(todo) for c in range(t['ch'].max() + 1)), key=lambda q: -np.ptp(todo[q[0]]['px'][todo[q[0]]['ch'] == q[1]], 0).max()); lost = 0
        for t in todo: t['uv'] = np.zeros_like(t['px']); t['lay'] = {}
        for shrink in (1., .85, .7, .55, .4):
            B = busy.copy(); fail = False; I = None
            for i, c in L:
                t = todo[i]; q = t['px'][t['ch'] == c]; z = shrink * min(1, (S * (1 - ROOM) - 11) / np.ptp(q, 0).min()); q = q * z; lo = q.min(0); w, h = (np.ceil(np.ptp(q, 0)).astype(int) + 9); got = None
                for r in (0, 1):
                    a, b = (w, h) if not r else (h, w); I = np.zeros((S + 1, S + 1), np.int32); I[1:, 1:] = B.cumsum(0, dtype=np.int32).cumsum(1, dtype=np.int32); free = (I[b:, a:] - I[:-b, a:] - I[b:, :-a] + I[:-b, :-a]) == 0; y = np.flatnonzero(free.any(1))
                    if len(y): got = (int(free[y[-1]].argmax()), int(y[-1]), r, a, b); break
                if not got: fail = True; break
                x, y, r, a, b = got; B[y:y + b, x:x + a] = True; t['lay'][c] = (x, y, r, lo, z)
            if not fail: break
        else: raise RuntimeError('no room on the sheet for what is bolted on')
        for t in todo:
            p, V, z = t['p'], t['V'], t['z']; S1 = int(max(t['w'], t['h'])) + 2; A1, hit = raster(t['px'] / S1, t['F'], np.column_stack([V / s.k, t['N'], t['U'], t['part'], t['cx'], t['ch']]).astype(float), S1); q = Dab(A1, hit, dens * p['den']); p['paint'](q); C, O, H, E = q.done()
            uv = np.zeros_like(t['px'])
            for c, (x, y, r, lo, shr) in t['lay'].items():
                m = t['ch'] == c; a = (t['px'][m] * shr - lo) + 4.5; a = a if not r else np.column_stack([a[:, 1], a[:, 0]]); uv[m] = a + [x, y]
                own = np.where(hit & (np.round(A1[..., 10]) == c)); b0, b1 = max(own[0].min() - 5, 0), own[0].max() + 6; a0, a1 = max(own[1].min() - 5, 0), own[1].max() + 6; cut = np.s_[b0:b1, a0:a1]; me = (hit & (np.round(A1[..., 10]) == c))[cut]; j = nd.distance_transform_edt(~me, return_distances=False, return_indices=True); W, Hh = int(round(np.ptp(t['px'][m][:, 0]) * shr)) + 9, int(round(np.ptp(t['px'][m][:, 1]) * shr)) + 9
                if r: W, Hh = Hh, W
                yy, xx = np.mgrid[y:min(y + Hh, S), x:min(x + W, S)]; u_, v_ = xx - x + .5 - 4.5, yy - y + .5 - 4.5; u_, v_ = (v_, u_) if r else (u_, v_); sx, sy = (u_ + lo[0]) / shr - .5 - a0, (v_ + lo[1]) / shr - .5 - b0; put = lambda D: np.stack([nd.map_coordinates(D[cut][tuple(j)][..., i], [sy, sx], order=1, mode='nearest') for i in range(3)], -1); w = np.s_[y:y + yy.shape[0], x:x + yy.shape[1]]; h_ = put(H)
                if r: h_ = np.stack([1 - h_[..., 1], 1 - h_[..., 0], h_[..., 2]], -1)
                s.B[w], s.O[w], s.H[w], s.E[w] = put(C), put(O), h_, put(E); near = nd.map_coordinates(nd.distance_transform_edt(~me), [sy, sx], order=1, mode='nearest') < 4.5; s.m[w] |= near
            uv = uv / S; N = t['N']; names = ('L', 'R') if p['both'] or p['bone'].endswith('*') else (' ',)
            for side in names:
                sg = -1 if side == 'R' else 1; b = p['bone'].replace('*', side); R = A.turn(p['turn']); X, Nn, F = V, N, t['F']
                if not p['world']: X, Nn = X @ R.T + np.array(p['at'], float) * s.k, Nn @ R.T
                if sg < 0: X, Nn, F = X * [-1, 1, 1], Nn * [-1, 1, 1], F[:, ::-1]
                if not p['world']: X = X + s.at[b]
                T = FG.Model._tangents(X, Nn, uv, F); T[:, 3] *= -1; d = dict(slot=p['slot'], V=X, N=Nn, F=F, uv=uv, tan=T, bone=s.bn.index(p['hold'].replace('*', side) if p['hold'] else b), look='')
                if p['bind'] is not None: Q = X if isinstance(p['bind'], str) else (np.array(p['bind'], float) * [sg, 1, 1])[t['part']]; d['like'] = cKDTree(s.V).query(Q)[1]
                h = V[:, 1] / s.k; d['ao'] = np.clip(p['ao'](V / s.k), 0, 1) if p['ao'] else np.full(len(V), .92) if p['world'] else .62 + .38 * np.clip((h - h.min()) / (np.ptp(h) * .30 + 1e-6), 0, 1); s.things.append(d)
        s.tris = sum(len(t['F']) * (2 if t['p']['both'] or t['p']['bone'].endswith('*') else 1) for t in todo); print(f"{s.n}: {s.tris} triangles bolted on, their paint at {shrink:.0%}", flush=True); s.pieces = []
    def _flat(s, I, U, V, a):
        """What the sheet shows in every dot of such a picture."""
        t = s.F[np.maximum(I, 0)]; uv = s.UV[t[..., 0]] * (1 - U - V)[..., None] + s.UV[t[..., 1]] * U[..., None] + s.UV[t[..., 2]] * V[..., None]; S = len(a); u = np.clip((uv % 1 * S).astype(int), 0, S - 1); return a[u[..., 1], u[..., 0]]
    def ruler(s, B, yaw, box, px=10, pitch=0, grid=5, path=None):
        Z, I, U, V = s.look(yaw, pitch, box, px); c = s._flat(I, U, V, B); t = s.F[np.maximum(I, 0)]; n = (s.NV[t[..., 0]] * (1 - U - V)[..., None] + s.NV[t[..., 1]] * U[..., None] + s.NV[t[..., 2]] * V[..., None]) @ view(yaw, pitch).T; n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9; L = .55 + .6 * np.clip(n @ np.array([-.35, .45, .82]), 0, 1); im = np.where((I >= 0)[..., None], np.clip(c * L[..., None], 0, 1) ** .72, .20); im = Image.fromarray((im * 255).astype(np.uint8)); d = ImageDraw.Draw(im, 'RGBA'); x0, x1, y0, y1 = box; fo = ImageFont.load_default(max(11, int(px * .9) if px < 24 else 20))
        for x in np.arange(math.ceil(x0 / grid) * grid, x1, grid) if grid < 900 else (): d.line([((x - x0) * px, 0), ((x - x0) * px, im.height)], fill=(255, 255, 0, 80 if x else 170)); d.text(((x - x0) * px + 2, 2), f'{x:g}', fill=(255, 255, 0, 255), font=fo)
        for y in np.arange(math.ceil(y0 / grid) * grid, y1, grid) if grid < 900 else (): d.line([(0, (y1 - y) * px), (im.width, (y1 - y) * px)], fill=(0, 255, 255, 80)); d.text((2, (y1 - y) * px + 1), f'{y:g}', fill=(0, 255, 255, 255), font=fo)
        if path: im.save(path, quality=92)
        return im


class Dab:
    """The bare canvas of a bolted thing, spread out: where on it, which way, which part; and what the painter leaves behind."""
    def __init__(q, A, hit, dens): q.m = hit; q.P, q.N, q.U, q.part, q.cx = (A[..., :3].astype(np.float32), A[..., 3:6].astype(np.float32), A[..., 6:8].astype(np.float32), np.round(A[..., 8]).astype(int), A[..., 9].astype(np.float32)); n = hit.shape; q.C = np.full((*n, 3), .3, np.float32); q.R, q.M, q.H = np.full(n, .7, np.float32), np.zeros(n, np.float32), np.zeros(n, np.float32); q.E = np.zeros((*n, 3), np.float32); q.mm = 1000 / dens
    def n(q, f, seed=0, o=3, st=(1, 1, 1), kind=0):
        """Noise over the shape, f lumps to a metre; kind: 0 clouds, 1 ridges, 2 cells, 3 their edges."""
        from tools.forge.sdf import noise_points; z = np.zeros(q.m.shape, np.float32); z[q.m] = noise_points(np.ascontiguousarray((q.P[q.m] * np.array(st)).astype(float)), kind, float(f), float(seed), o); return z
    def nx(q, X, f, seed=0, o=3, kind=0):
        """The same noise over coordinates of one's own (three layers)."""
        from tools.forge.sdf import noise_points; z = np.zeros(q.m.shape, np.float32); z[q.m] = noise_points(np.ascontiguousarray(np.stack(X, -1)[q.m].astype(float)), kind, float(f), float(seed), o); return z
    def over(q, a, c, r=None, m=None):
        a = np.clip(a, 0, 1).astype(np.float32); q.C = q.C * (1 - a[..., None]) + np.asarray(c, np.float32) * a[..., None]
        if r is not None: q.R += (r - q.R) * a
        if m is not None: q.M += (m - q.M) * a
        return q
    def done(q):
        j = nd.distance_transform_edt(~q.m, return_distances=False, return_indices=True); H = q.H[tuple(j)]; gx, gy = np.gradient(H, axis=1) / q.mm, np.gradient(H, axis=0) / q.mm; n = np.stack([-gx, gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return np.clip(q.C, 0, 1), np.clip(np.stack([np.ones_like(q.R), q.R, q.M], -1), 0, 1), n.astype(np.float32) * .5 + .5, np.clip(q.E, 0, 1)


if __name__ == '__main__':
    import touch; a = sys.argv[1:]; s = touch.Body(a[0], read=True); s.ruler(s.B if (a[5:6] or ['raw'])[0] == 'raw' else np.asarray(s.pic('base').convert('RGB').resize((touch.S, touch.S)), np.float32) / 255, float(a[2]), tuple(map(float, a[3].split(','))), float((a[4:5] or [10])[0]), float((a[6:7] or [0])[0]), 5 if len(a) < 8 else float(a[7]), a[1])
