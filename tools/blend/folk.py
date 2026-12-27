"""Bodies out of straw, sacking and sticks (atelier.py has the words). A body stands with its arms out and a little down; tools/blend/bake.py hangs it on our skeleton."""
from atelier import *


def joints(h=1.9, wide=1., arm=1., leg=1., drop=.42, lean=0., neck=1., ahead=0.):
    """Where the joints of somebody h metres tall are (to the top of the head). drop: how far the arms hang from level; lean: how far the chest is ahead of the hips."""
    k = h / 1.9; hip = .98 * leg; y = lambda v: hip + (v - .98); c, d = math.cos(drop), math.sin(drop); at = dict(hips=(0, hip, 0), spine=(0, y(1.10), lean * .2), chest=(0, y(1.34), lean * .7), neck=(0, y(1.56), lean), head=(0, y(1.56) + .12 * neck, lean + .03 + ahead))
    for s, q in ((1, 'L'), (-1, 'R')):
        sh = np.array([.215 * wide, y(1.50), lean * .9]); e = sh + np.array([c, -d, .0]) * .28 * arm; w = e + np.array([c, -d, .10]) * .27 * arm; at.update({'clav' + q: (.07 * s * wide, y(1.50), lean * .9), 'arm' + q: sh * [s, 1, 1], 'fore' + q: e * [s, 1, 1], 'hand' + q: w * [s, 1, 1], 'thigh' + q: (.105 * s * wide, hip - .06, 0), 'shin' + q: (.13 * s * wide, hip * .52, .02), 'foot' + q: (.15 * s * wide, .095, -.02)})
    return {b: np.array(v, float) * k for b, v in at.items()}


def four(trunk, nose, fore, hind, tail, jaw, names=('hips', 'spine', 'spine2', 'chest', 'neck', 'neck2', 'head')):
    """The skeleton of something on four legs, named and ordered as the animals' (tools/pets/bones.py), so that anim/beast.js can walk it. Heights and lengths of the trunk; the left legs, the right ones in the mirror."""
    at, kin, tips = {}, {}, {}; v = lambda *p: np.array(p, float)
    for i, n in enumerate(names): at[n] = v(0, *trunk[i]); kin[n] = names[i - 1] if i else None
    tips['head'] = v(0, *nose); at['jaw'], tips['jaw'] = v(*jaw[0]), v(*jaw[1]); kin['jaw'] = 'head'
    for s, sg in (('L', 1), ('R', -1)):
        for limb_, L, root in ((('clav', 'arm', 'fore', 'hand', 'paw'), fore, 'chest'), (('thigh', 'shin', 'hock', 'foot'), hind, 'hips')):
            for k, n in enumerate(limb_): at[n + s] = v(*L[k]) * [sg, 1, 1]; kin[n + s] = limb_[k - 1] + s if k else root
            tips[limb_[-1] + s] = v(*L[-1]) * [sg, 1, 1]
    for k in range(len(tail) - 1): at[f'tail{k + 1}'] = v(*tail[k]); kin[f'tail{k + 1}'] = f'tail{k}' if k else 'hips'
    tips[f'tail{len(tail) - 1}'] = v(*tail[-1]); return at, kin, tips


def limb(at, a, b, r0, r1, g, over=0., n=9, folds=.10, m=9, rough=.02):
    """A sleeve or a trouser leg over nothing much: rings where it bends, sagging on the under side."""
    a, b = np.asarray(at[a] if isinstance(a, str) else a, float), np.asarray(at[b] if isinstance(b, str) else b, float); d = b - a; L = np.linalg.norm(d); t = np.linspace(-.04, 1 + over, m); P = a + d * t[:, None] + g.normal(0, rough * L * .4, (m, 3)); R = r0 + (r1 - r0) * t; ph = g.uniform(0, 6, 3); return P, R, (lambda x, i: 1 + folds * math.sin(i * 2.1 + ph[0] + 1.3 * math.sin(x + ph[1])) + folds * .6 * math.cos(3 * x + ph[2] + i * .7))


def sackhead(T, c, r=.125, tall=1.25, bone='head', stuff='sack', eyes=((.045, .03), (-.045, .02)), hole=.021, mouth=(-.055, .075, -.012), nose=.02, tris=900, seed=1, tie=True, ear=True, look=(0, 0, 1), burn=(.02, .014, .01), knot=(0, 1, 0)):
    """A head somebody made from a sack: pulled together at the neck, a seam over the crown, two burnt holes, a mouth sewn shut."""
    g = T.g; c = np.array(c, float); s = seed; L = [lump((r * .92, r * tall, r * .98), g, c + [0, r * .25, 0], .05, 3), lump((r * .70, r * .7, r * .74), g, c - [0, r * .72, -.01], .05, 2), lump((r * .30, r * .34, r * .34), g, c + [0, -r * .05, r * .90], .1, 2)]
    if ear: L += [lump((r * .26, r * .5, r * .22), g, c + [x * r * .62, r * (tall + .16), -r * .1], .1, 1) for x in (-1, 1)]
    def folds(V, N): q = V - c; y = q[:, 1] / r; a = np.arctan2(q[:, 0], q[:, 2]); return r * (-.05 * np.cos(a * 9 + 2.5 * nz(V, 5, s)) * sst(.0, -1.0, y) - .03 * sst(.05, .0, np.abs(q[:, 0])) * (y > .5) + .045 * nz(V, 9, s + 1))
    def fine(V, N): q = V - c; a = np.arctan2(q[:, 0], q[:, 2]); return r * (.030 * nz(V, 30, s + 2, 3) - .035 * np.cos(a * 15 + 3 * nz(V, 7, s)) * sst(.2, -1.0, q[:, 1] / r) - .02 * np.abs(nz(V, 14, s + 4)))
    m, f = meld(L, r * .075, 3, tris, folds, fine); T.add(m, stuff, bone=bone, fine=f); ask = on(m[0], m[1])
    for x, y in eyes: p, n = ask(c + [x * r / .125, y * r / .125, r * 1.1]); T.spot(p, hole * r / .125 * 1.55, (.20, .10, .04), .9, .95); T.spot(p, hole * r / .125, burn, 1, .95); T.add(lump(hole * r / .125 * .62, g, p - n * .006, .1, 1), 'black', bone=bone)
    if mouth:
        y, w, dy = (v * r / .125 for v in mouth); P = [ask(c + [x * w, y + dy * (1 - (2 * abs(x)) ** 2) * 2, r * 1.2])[0] for x in np.linspace(-.5, .5, 7)]; T.spot(P[1], .008, burn, .9, .9, P[3]); T.spot(P[3], .008, burn, .9, .9, P[5]); T.stitches(P, ask, 7, .040 * r / .125, .0042, bone=bone)
    P = [ask(c + [0, r * (.4 + tall * .9 * math.sin(a)), r * 1.4 * math.cos(a)])[0] for a in np.linspace(.25, 2.4, 7)]; T.stitches(P, ask, 9, .034 * r / .125, .0035, bone=bone)
    if tie: T.coil(c - [0, r * .98, -.005], [.05, 1, .03], r * .66, 3, .011 * r / .125, bone=bone)
    return ask


def coat(T, at, stuff, long=.62, open_=.35, r=(.155, .215), body=None, flare=1.25, torn=.35, seed=1, nu=34, nv=22, frames=34, tris=2200, collar=True, wind=None, depth=.78, wide=1.0, bone='*', pinned=.16, under=(), heavy=.35, stiff=10., back=0.):
    """A coat over whoever is in it: hung from the shoulders, let fall, torn at the hem. open_: how much of the front stands open (share of the round), long: how far down below the hips."""
    g = np.random.default_rng(seed); sh, hp = at['neck'], at['hips']; k = at['neck'][1] / 1.56; y0, y1 = sh[1] - .015 * k, hp[1] - long * k; V, U = [], []; a0 = math.pi * open_
    for j in range(nv + 1):
        t = j / nv; y = y0 + (y1 - y0) * t; q = np.clip((y - hp[1]) / (sh[1] - hp[1]), 0, 1); z = at['chest'][2] * q ** .8; top = sst(0, .10, t); rx = (.075 + (r[1] * wide + .02 - .075) * top) * k if t < .30 else (r[1] * wide + .02 - (r[1] * wide + .02 - r[0] * wide * 1.12) * math.sin(np.clip((t - .30) / .34, 0, 1) * math.pi / 2)) * k; rx = rx if t < .62 else rx * (1 + (flare - 1) * (t - .62) / .38 * 1.6)
        for i in range(nu + 1): a = a0 + (TAU - 2 * a0) * i / nu; V.append((math.sin(a) * rx, y - .05 * k * sst(.02, .22, abs(math.sin(a)) * top) * (t < .3), z + math.cos(a) * rx * depth - back * t)); U.append((a * r[1] * k, y0 - y))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); mid = V.mean(0); F = F if ((np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]) * (V[F].mean(1) - [0, 0, 0] - mid * [1, 0, 1]))[:, [0, 2]].sum() > 0) else F[:, ::-1]; row = np.repeat(np.arange(nv + 1), nu + 1) / nv; pin = np.where(row < pinned, 1., .30 - .22 * row); V = V + g.normal(0, .004 * k, V.shape); C = [body] if body is not None else []
    for q in 'LR': m = tube([at['thigh' + q] + [0, .05, 0], at['shin' + q], at['foot' + q]], [.125 * k * wide, .115 * k, .10 * k], 10); C.append((m[0], m[1]))
    V = fall(V, F, pin, C + list(under), frames, stiff=stiff, heavy=heavy, wind=wind, thick=.010 * k, bend=.6); ii = np.tile(np.arange(nu + 1), nv + 1) / nu; ed = 1 - torn * (.45 + .55 * nz(np.column_stack([ii * 7, ii * 0, ii * 0 + seed]), 1.4, seed)) * (.5 + .5 * np.sin(ii * 37 + seed) ** 2); ed = np.where((ii * 9) % 1 < .10 * torn * 2, ed - .22 * torn, ed); u, f = hem(V, F, row <= ed); v, uv = smooth(V[u], f, 1, .3), U[u]; tr = v, f
    if len(f) * 2 > tris: v2, f2 = thin(v, f, tris // 2); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); uv = uv[[K.find(Vector(p))[1] for p in v2]]; v, f = v2, f2
    n = normals(*tr); hv = np.vstack([tr[0], tr[0]]); hn = np.vstack([n, n]); T.add((v, f, uv), stuff, bone=bone, fine=(tr[0], n)); import atelier; atelier.SIDES > 1 and T.add((v - normals(v, f) * .006 * k, f[:, ::-1], uv), stuff, bone=bone)
    if collar: P = [at['neck'] + np.array([math.sin(a) * .095, .012 - .035 * abs(math.cos(a / 2)) , math.cos(a) * .085 + .01]) * k for a in np.linspace(a0 * .8, TAU - a0 * .8, 9)]; T.add(tube(P, .020 * k, 6, flat=.6), stuff, bone='chest')
    return tr


def frock(T, at, body, stuff, seed=1, front=(.30, .13, .22), off=.018, long=.62, flare=1.6, torn=.35, tris=3000, nu=40, frames=22, wind=None, folds=9, lapel=None, lining=None, waist=1.0, heavy=.3):
    """A coat that is cut to whoever wears it: down to the hips it lies on the body (body: list of (V, F)), below that it falls. front: how far it stands open at the neck, the waist and the hem (share of the round)."""
    g = np.random.default_rng(seed); k = at['neck'][1] / 1.56; hp = at['hips']; V0, F0 = [], []; o = 0
    for v, f in body: V0.append(v); F0.append(np.asarray(f) + o); o += len(v)
    tree = on(np.concatenate(V0), np.concatenate(F0)).tree; top, low = at['neck'][1] + .055 * k, hp[1] - .05 * k; n1, n2 = 13, 13; end = hp[1] - long * k; A = np.linspace(0, 1, nu + 1); mid = lambda y: np.interp(y, [hp[1], at['spine'][1], at['chest'][1], at['neck'][1]], [hp[2], at['spine'][2], at['chest'][2], at['neck'][2]]); R = np.zeros((n1 + n2 + 1, nu + 1)); an = np.zeros_like(R); Y = np.zeros(n1 + n2 + 1)
    for j in range(n1 + n2 + 1):
        up = j <= n1; y = Y[j] = top + (low - top) * (j / n1) ** .9 if up else low + (end - low) * (j - n1) / n2; a0 = math.pi * (np.interp(j / n1, (0, .75, 1), (front[0], front[1], front[1])) if up else np.interp((j - n1) / n2, (0, 1), (front[1], front[2]))); an[j] = a0 + (TAU - 2 * a0) * A
        if up:
            for i, a in enumerate(an[j]):
                d = np.array([math.sin(a), 0, math.cos(a)]); p = np.array([0, min(y, at['neck'][1] + .02 * k), mid(y)]); h = tree.ray_cast(Vector(p + d * 1.5), Vector(-d))[0]; R[j, i] = max(.075 * k, 1.5 - (Vector(p + d * 1.5) - h).length if h else .075 * k) + off * k
    for _ in range(2): R[1:n1, 1:-1] = np.maximum(R[1:n1, 1:-1], (R[:n1 - 1, 1:-1] + R[2:n1 + 1, 1:-1] + R[1:n1, :-2] + R[1:n1, 2:]) / 4)
    R[n1 - 3:n1 + 1] *= waist
    for j in range(n1 + 1, n1 + n2 + 1): t = (j - n1) / n2; R[j] = R[n1] * (1 + (flare - 1) * t ** .85) * (1 + .055 * np.sin(an[j] * folds + seed) * sst(.05, .5, t))
    V, U = [], []; s = 0
    for j in range(n1 + n2 + 1):
        s += 0 if j == 0 else math.hypot(Y[j - 1] - Y[j], (R[j] - R[j - 1]).mean())
        for i in range(nu + 1): a = an[j, i]; V.append((math.sin(a) * R[j, i], Y[j], mid(Y[j]) + math.cos(a) * R[j, i] * (1 if j <= n1 else 1 - .06 * (j - n1) / n2))); U.append((a * .25 * k, s))
    V, U = np.array(V), np.array(U); F = grid(None, nu, n1 + n2); row = np.repeat(np.arange(n1 + n2 + 1), nu + 1); W = V.copy() if not frames else fall(V, F, np.where(row <= n1, 1., .20 - .15 * np.clip((row - n1) / n2, 0, 1)), [], frames, stiff=9, heavy=heavy, bend=.25, wind=wind); W[row <= n1] = V[row <= n1]; ii = np.tile(A, n1 + n2 + 1); t = np.clip((row - n1) / n2, 0, 1); e = 1 - torn * (.4 + .6 * nz(np.column_stack([ii * 7, ii * 0, ii * 0 + seed]), 1.4, seed)) * (.35 + .65 * np.sin(ii * 41 + seed) ** 2); u, f = hem(W, F, t <= np.maximum(e, .25)); v, uv = W[u], U[u]; n = normals(v, f)
    if (n[row[u] < n1] * (v[row[u] < n1] * [1, 0, 1])).sum() < 0: f = f[:, ::-1]; n = -n
    a, b = thin(v, f, tris // 2); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); q = uv[[K.find(Vector(p))[1] for p in a]]; T.add((a, b, q), stuff, bone='*', fine=(v, n)); T.add((a - normals(a, b) * .007 * k, b[:, ::-1], q), lining or stuff, bone='*')
    if lapel:                                                              # turned back over the breast, wider at the shoulder
        for sd in (0, 1):
            X = []
            for j in range(0, n1):
                w = .085 * k * (1 - .82 * (j / (n1 - 1)) ** 1.4)
                for m in range(3): i = m * .5; a = an[j, 0] + w * i / R[j, 0] if sd == 0 else an[j, -1] - w * i / R[j, -1]; r = np.interp(a, an[j], R[j]) + (.012 + .010 * i) * k; X.append((math.sin(a) * r, Y[j] + .012 * k * i, mid(Y[j]) + math.cos(a) * r))
            G = grid(None, 2, n1 - 1); X = np.array(X); c = np.cross(X[G[0, 1]] - X[G[0, 0]], X[G[0, 2]] - X[G[0, 0]]); G = G if c[2] > 0 else G[:, ::-1]; T.add(backed(X, G), lapel, bone='*')
    return v, f


def hat(T, c, r=.25, crown=.115, h=.13, droop=.05, stuff='dark', bone='head', tilt=(-8, 0, 6), seed=1, torn=.25, band='band', tris=700, point=0., n=30):
    """A hat that has been out in all weathers: a brim with a bite out of it, a crown that has given in."""
    g = np.random.default_rng(seed); ph = g.uniform(0, 6, 4); P = [(.001, h), (crown * .55, h * 1.02), (crown * .92, h * .93), (crown * 1.0, h * .45), (crown * 1.05, .012), (crown * 1.25, 0), (r * .62, -.004), (r * .85, -.012), (r, -.03)]; V, U = [], []
    for j, (q, y) in enumerate(P):
        for i in range(n + 1): a = i / n * TAU; b = 1.; out = max(0, j - 4) / 4; b = 1 + out * .07 * math.sin(2 * a + ph[0]) - out ** 2 * torn * max(0, math.sin(3 * a + ph[1]) - .55) * 1.6; V.append((math.sin(a) * q * b, y - out ** 2 * droop * (1.2 + math.sin(2 * a + ph[2]) + .5 * math.sin(5 * a + ph[3])) - (j < 3) * h * .22 * (1 + math.sin(a + ph[1])) * (1 - q / crown * .6) + point * (j < 2) * (2 - j), math.cos(a) * q * b)); U.append((a * r, q + (h - y)))
    V, F = np.array(V), grid(None, n, len(P) - 1); V = V + g.normal(0, .0025, V.shape); V[n::n + 1] = V[::n + 1]; U = np.array(U); T.add(backed(V, F, U), stuff, c, tilt, bone=bone); R = turn(tilt)
    if band: T.coil(np.array(c) + R @ [0, h * .22, 0], R @ [0, 1, 0], crown * 1.05, 1.2, .012, bone=bone, stuff=band, n=14)


def scarf(T, at, stuff='red', bone='chest', r=.085, w=.028, tail=.34, side=1):
    """A rag round the neck, one end of it hanging."""
    k = at['neck'][1] / 1.56; c = at['neck'] + np.array([0, .015, .01]) * k; P = [c + np.array([math.sin(a) * r, .012 * math.sin(2 * a) - .02 * math.cos(a), math.cos(a) * r]) * k for a in np.linspace(0, TAU, 12)]; T.add(tube(P, w * k, 7, flat=.7, shape=lambda a, i: 1 + .14 * math.cos(3 * a + i)), stuff, bone=bone)
    if tail:
        p = c + np.array([side * .03, -.02, r + .02]) * k; V, U = [], []; m = 7
        for j in range(m + 1):
            for i in range(4): t, x = j / m, i / 3 - .5; V.append(p + np.array([side * .05 * t + x * (.05 + .05 * t), -tail * t * (1 + .12 * math.sin(i * 2.4)) , .035 * math.sin(t * 5) + .03 * t + .012 * math.sin(i * 3 + t * 6)]) * k); U.append((x * .1, t * tail))
        T.add(cloth(np.array(V), grid(None, 3, m), np.array(U), .003), stuff, bone=bone)


def twigs(T, at, q, r=.012, n=4, l=.20, spread_=.5, bone=None, stuff='bark'):
    """A hand made of twigs."""
    h = at['hand' + q]; d = unit(h - at['fore' + q]); s = unit(np.cross(d, [0, .3, 1])); bone = bone or 'hand' + q; k = at['neck'][1] / 1.56
    for i in range(n): x = i / (n - 1) - .5; e = unit(d + s * x * spread_ * 2 + UP * T.g.normal(0, .06)); m = h + (d * .05 + s * x * .05) * k + e * l * .5 * k; e2 = unit(e - UP * .35 + d * .2); T.add(tube([h + (d * .01 + s * x * .03) * k, m, m + e2 * l * .55 * k], [r * k, r * .75 * k, r * .25 * k], 5), stuff, bone='fing' + q if bone[:4] == 'hand' else bone)


def sickle(T, h, d, up, l=.36, bone='handR', haft=.16, w=.05, stuff='blade'):
    """A blade like a new moon on a short haft. h: where it is held, d: along the haft, up: the way the bow goes."""
    h, d, up = np.array(h, float), unit(d), unit(up); n = np.cross(d, up); T.add(tube([h - d * haft * .5, h, h + d * haft * .5], [.016, .015, .014], 7), 'oak', bone=bone); T.add(tube([h + d * haft * .47, h + d * haft * .60], .018, 7), 'rust', bone=bone); a = np.linspace(-.25, 3.0, 15); o = h + d * (haft * .55 + l * .47) ; V = []
    for i, x in enumerate(a): t = i / 14; q = o + (-d * math.cos(x) + up * math.sin(x)) * l * .5 * (1 + .08 * t); y = unit(-d * math.cos(x) + up * math.sin(x)); ww = w * (.55 + .8 * math.sin(math.pi * min(1, t * 1.15) ** .8)) * (1 - t ** 5); V += [q + y * .006, q + n * .006, q - y * ww, q - n * .006]
    F = []
    for i in range(14):
        for j in range(4): u, v = i * 4 + j, i * 4 + (j + 1) % 4; F += [(u, v, u + 4), (v, v + 4, u + 4)]
    T.add((np.array(V), np.array(F), None), stuff, bone=bone)
