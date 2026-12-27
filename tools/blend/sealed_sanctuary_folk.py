"""Who stayed in the Sealed Sanctuary when the doors were bricked up. Ivory, linen and vellum against black; one red.

    blender -b --factory-startup -P tools/blend/run.py -- sealed_sanctuary_folk <where> [names]"""
from atelier import *
from folk import *
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)


def habit(T, at, stuff, trunk=(.024, .034, .040), arms=(.066, .060, .098), rest=.62, skirt=(.128, .150, .188), low=.055, folds=.020, pleats=8, wide=1., deep=1., cell=.0075, tris=3600, seed=1, wall=.012, sides='LR', belly=0., cut=(), extra=None, front=0., soft=.03, inside=(.030, .027, .025)):
    """A monk's habit in one piece: a trunk, two sleeves as wide as one could sew them, a skirt that lies over both legs and is open below. skirt: radius at the hip, the knee and the hem; low: how high the hem is over the floor;
    pleats: how many folds fall from the girdle; front: how far the skirt is slit in front (metres at the hem); cut: eggs taken out of it, (point, radii). Gives back what lies on it (points, triangles)."""
    C = Clay(cell); q = Frame(at, wide, deep); k = q.k; ends = []; a, b, c = trunk; e = lambda x, y, z, r, k_, bone: C.egg(q(x, y, z), np.array(r) * [wide * k, k, deep * k], q.R(y), k_ * k, 1, bone)
    e(0, 1.36, .002, (.158 + a, .165, .112 + a), .03, 'chest'); [e(s * .085, 1.485, -.010, (.095, .036 + a * .6, .052 + a * .6), .035, 'chest') for s in (-1, 1)]; e(0, 1.14, .004 + belly * .06, (.128 + b + belly * .06, .15, .094 + b + belly * .09), .06, 'spine'); e(0, .985, .0 + belly * .03, (.140 + c, .115, .106 + c), .05, 'hips')
    for s in sides:
        r0, r1, r2 = arms; A, E, H = at['arm' + s], at['fore' + s], at['hand' + s]; X = E + (H - E) * rest; d = unit(H - E); C.cap(A - (E - A) * .04, E, r0, r1, .035, bone='arm' + s); C.cap(E, X - UP * (r2 - r1) * .7, r1 * .98, r2, .02, bone='fore' + s); C.cap(X - d * .12 - UP * (r2 - r1) * .5, X + d * .14 - UP * (r2 - r1) * .7, max(.012, r1 - wall), r2 - wall, .004, -1, 'fore' + s); ends.append((X - UP * (r2 - r1) * .7, d, r2, r1))
    r0, r1, r2 = skirt; hp = at['hips']; P = {}
    for s in 'LR':
        x = 1 if s == 'L' else -1; A = np.array([x * .040 * wide, hp[1] + .01, hp[2]]); E, H = at['shin' + s] * [.62, 1, 1], at['foot' + s]; H = np.array([H[0] * .62, low - .10, H[2] + .035]); P[s] = A, E, H; C.cap(A, E, r0 * k, r1 * k, .06, bone='thigh' + s); C.cap(E, H, r1 * k, r2 * k, .05, bone='shin' + s)
    for s in 'LR': A, E, H = P[s]; C.cap(E * .55 + H * .45, H - UP * .25, (r1 * .6 + r2 * .4) * k - wall, r2 * k - wall, .004, -1, 'shin' + s)
    C.cap((0, at['shinL'][1] * .55, .02), (0, -.3, .03), r1 * .7 * k, r2 * .8 * k, .01, -1, 'shinL')
    if front: C.cap((0, low + .55, .25), (0, low - .1, .30), .01, front, .01, -1, 'shinL')
    for p, r in cut: C.egg(p, np.broadcast_to(np.array(r, float), 3), None, .006, -1)
    if extra: extra(C, q)
    ph = seed * 1.7
    def rough(V, N):
        x, z = V[:, 0], V[:, 2]; a = np.arctan2(x, z); t = np.clip((hp[1] + .10 - V[:, 1]) / hp[1], 0, 1); arm = np.abs(x) > .26 * wide * k; w = 1.1 * nz(V * [1, .35, 1], 3.2, seed); s = np.cos(a * pleats + w * 3 + ph); h = folds * t ** .7 * (1.15 * np.where(s > 0, s ** .7, -np.abs(s) ** 1.4 * .9) + .5 * np.cos(a * (pleats * 2 + 1) + ph + 2 * w)) * (V[:, 1] < hp[1] + .10)
        up_ = V[:, 1] > hp[1] - .05; h += np.where(up_, folds * np.where(arm, .42, .75) * (.5 * nz(V * [1, .55, 1], 9, seed) - .9 * np.abs(nz(V * [1, .6, 1], 6, seed + 3)) + .35), 0)
        for s_ in sides:
            A, E, H = at['arm' + s_], at['fore' + s_], at['hand' + s_]; t = (V - E) @ unit(H - A); l = np.linalg.norm(V - E, axis=1); w_ = np.sin(np.arctan2(V[:, 1] - E[1], V[:, 2] - E[2]) * 1. + t * 34 + 2.6 * nz(V, 5, seed + 5)); h += folds * (.55 * np.exp(-(l / .16) ** 2) * w_ + .55 * sst(.0, .22, t) * np.cos(np.arctan2(V[:, 1] - E[1], V[:, 2] - E[2]) * 5 + 2 * nz(V, 4, seed + 6))) * (np.abs(x) > .20 * k)
        return h + .0022 * nz(V, 38, seed + 7, 2)
    V, F, n = C.skin(rough); f0 = V[F].mean(1); g = low + .030 * nz(np.column_stack([np.arctan2(f0[:, 0], f0[:, 2]) * .5, f0[:, 0] * 0 + seed, f0[:, 0] * 0]), 2.2, seed) + .014; u, F2 = hem(V, F, V[:, 1] > low + .012 + .022 * nz(np.column_stack([np.arctan2(V[:, 0], V[:, 2]) * .7, V[:, 0] * 0 + seed, V[:, 0] * 0]), 2.4, seed)); V, n = V[u], n[u]; F = F2; v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v, soft)); T.P[-1]['full'] = (V, F)
    for X, d, r, r1 in ends: T.spot(X - d * .055, r * .80, inside, 1., .98, X - d * .02)
    T.P[-1]['clay'] = C; return v, f
def strip(T, i, j, near=.022, keep=()):
    """Nobody sees what is under the cloth: the triangles of part i that lie inside garment j are taken away, so that nothing of him can come through it. keep: bones that are left alone."""
    p, C = T.P[i], T.P[j]['clay']; names = list(IN.TREE)
    def deep(V): D = np.full(len(V), 9.); [np.minimum(D, C.far(q, V), out=D) for q in C.L if q[6] > 0]; H = np.full(len(V), 9.); [np.minimum(H, C.far(q, V), out=H) for q in C.L if q[6] < 0]; return D, H
    D, H = deep(p['V']); ok = (D > near) | (H < .004)
    if p['W'] is not None and keep: ok |= p['W'][:, [names.index(b) for b in keep]].sum(1) > .5
    F = p['F'][ok[p['F']].any(1)]; u, m = np.unique(F), np.full(len(p['V']), -1); m[u] = np.arange(len(u)); p['V'], p['F'] = p['V'][u], m[F]; p['W'] = None if p['W'] is None else p['W'][u]; p['U'] = None if p['U'] is None else p['U'][u]


def hang(T, V, F, x, y0, y1, z=1, w=.24, stuff='linen', off=.012, n=11, m=5, taper=0., torn=.05, bone='*', W=None, U=None, wave=.010, seed=1, thick=.005):
    """A long strip of cloth hung over whoever wears it, down the front (z=1) or the back (z=-1), from y0 to y1; it lies on what is under it and hangs clear where that falls away. Gives back its front points as rows."""
    B = on(V, F).tree; P, UV = np.zeros((n + 1, m + 1, 3)), []; last = np.zeros(m + 1)
    for i in range(n + 1):
        t = i / n; y = y0 + (y1 - y0) * t; ww = w * (1 - taper * t)
        for j in range(m + 1):
            s = j / m - .5; px = x + s * ww + .006 * math.sin(7 * t + seed); e = y - torn * (abs(math.sin(j * 2.3 + seed)) if i == n else 0); h = next((h for h in (B.ray_cast(Vector((x + (px - x) * c, e, 2. * z)), Vector((0, 0, -z)))[0] for c in (1., .9, .8, .7, .55, .4, .2, 0.)) if h), None); r = (h.z * z - .25 * max(0, abs(px - x) - abs(h.x - x)) if h else last[j]); r = max(r, last[j] - .010) if i else r; last[j] = r; P[i, j] = (px, e, z * (r + off + wave * math.sin(3.1 * t * 3 + j * 1.9 + seed) * t)); UV.append((s * ww + .5, t * abs(y1 - y0)))
    for _ in range(2): P[1:-1, :, 2] = z * np.maximum(P[1:-1, :, 2] * z, (P[:-2, :, 2] + P[2:, :, 2]) * z / 2)
    Q = P.reshape(-1, 3); G = grid(None, m, n); c = np.cross(Q[G[0, 1]] - Q[G[0, 0]], Q[G[0, 2]] - Q[G[0, 0]]); G = G if c[2] * z > 0 else G[:, ::-1]; T.add(backed(Q, G, np.array(UV) if U is None else np.array(UV) * U), stuff, bone=bone, W=W); return P
def as_worn(T, i, P, k=.02):
    """Weights for what hangs on part number i of the thing: whatever moves the cloth under it moves it too."""
    from mathutils.kdtree import KDTree; p = T.P[i]; K = KDTree(len(p['V'])); [K.insert(Vector(v), j) for j, v in enumerate(p['V'])]; K.balance(); W = np.zeros((len(P), p['W'].shape[1]))
    for a, v in enumerate(np.asarray(P)):
        for _, j, d in K.find_n(Vector(v), 6): W[a] += p['W'][j] * math.exp(-d / k)
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)
def drops(T, P, stuff='ink', bone=None, l=(.05, .18), r=.006, sway=.006, on_=None):
    """Ink that hangs from every point of P: thin, longer than it ought to hold, with a drop at the end."""
    for i, p in enumerate(P):
        h = T.g.uniform(*l); a = T.g.normal(0, sway, 3); T.add(tube([np.array(p) + [0, .006, 0], np.array(p) - UP * h * .4 + a, np.array(p) - UP * h * .86 + a, np.array(p) - UP * h * .95 + a, np.array(p) - UP * h + a], np.array([1.4, .62, .5, 1.15, .2]) * r, 5), stuff, bone=bone)


@make
def ink_hermit():
    """He leaned over the well to read what it said. It has not let go of his face since, and it is still saying it."""
    T = Thing('ink_hermit', 141, body=1, sat=.95, light=.95, blood=.05, true=.8, height=1.96); g = T.g; at = T.at = joints(1.92, .92, 1.10, 1.0, .42, .10, ahead=.05)
    def bowl(C, q): p = q.head_ = None
    q = man(T, at, gaunt=.95, bulk=.86, legs='', feet=None, head=None, hands=dict(curl=.30, splay=.16, long=1.28, thick=.86), claws=.012, tris=4200, stuff='pallor2'); n0 = len(T.P)
    # the head: an old man's skull, and where the face was a basin with a lip, filled to the brim
    C = Clay(.0040); C.on('head'); R = turn((14, 0, 0)).T; c = at['head'] + V3(0, .065, .030); p = face(C, c, 1.04, R, mouth=0, nose=0, eyes=0, gaunt=.9, long=1.10, ears=(1, 1)); C.on('neck'); C.cap(at['neck'] - [0, .05, .01], at['head'] + [0, .01, .0], .052, .046, .03); [C.path([at['neck'] + [s * .030, -.02, .045], at['neck'] + [s * .040, .05, .035], at['head'] + [s * .050, .02, .01]], [.009, .010, .009], .008, bone='neck') for s in (-1, 1)]; C.on('head')
    C.egg(p(0, -.018, .088), (.060, .086, .040), R, .012, -1); A = np.linspace(0, TAU, 25)[:-1]; rim = [p(math.sin(a) * .0605, -.018 + math.cos(a) * .0865, .056 + .012 * math.cos(a) ** 2) for a in A]; C.path(rim + [rim[0]], .0092, .008, n=1)
    V, F, N = C.skin(lambda V, N: .0022 * nz(V, 26, 3) + .0012 * nz(V, 60, 5, 2) - .0022 * np.abs(nz(V * [1, 2.2, 1], 16, 9))); v, f = fewer(V, F, 1900); T.add((v, f, None), 'pallor2', bone='*', fine=(V, N), W=C.weights(v, .016)); T.P[-1]['full'] = (V, F)
    a = np.linspace(0, TAU, 25)[:-1]; pts, uv = [p(0, -.018, .0665)], [(.21, .10)]
    for rr, z in ((.35, .0660), (.70, .0630), (1.0, .0560)): pts += [p(math.sin(x) * .0595 * rr, -.018 + math.cos(x) * .0855 * rr, z) for x in a]; uv += [(.21 + math.sin(x) * .062 * rr, .10 - math.cos(x) * .088 * rr) for x in a]
    F = [(0, i + 1, (i + 1) % 24 + 1) for i in range(24)] + [t for j in (0, 1) for i in range(24) for t in ((1 + j * 24 + i, 25 + j * 24 + i, 25 + j * 24 + (i + 1) % 24), (1 + j * 24 + i, 25 + j * 24 + (i + 1) % 24, 1 + j * 24 + (i + 1) % 24))]; P = np.array(pts); F = np.array(F); F = F if np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]) @ R[2] > 0 else F[:, ::-1]; T.add((P, F, np.array(uv)), 'letters', bone='head')
    # it runs over: down the chin, down the neck, into the cloth
    drops(T, [p(math.sin(x) * .058, -.018 - abs(math.cos(x)) * .088, .062) for x in (-.75, -.42, -.12, .2, .5, .85)], bone='head', l=(.07, .26), r=.0072)
    T.spot(p(0, -.125, .05), .040, (.020, .019, .024), 1, .2, at['neck'] + [0, .02, .06]); T.spot(p(0, .085, .05), .035, (.05, .045, .05), .5, .5)
    # the habit, a cowl thrown back, a scapular on which it goes on writing
    v, f = habit(T, at, 'habit', seed=3, wide=.92, cut=[(at['neck'] + [0, .03, .06], (.085, .10, .10))]); ih = len(T.P) - 1; strip(T, 0, ih, near=.045, keep=('handL', 'handR', 'neck')); full = T.P[ih]['full']
    C = Clay(.0060); c = at['neck']; C.on('chest'); C.path([c + V3(math.sin(x) * .120, -.030 + .030 * math.cos(x + math.pi) , math.cos(x) * .112 - .004) for x in np.linspace(0, TAU, 15)], .046, .02, n=1); C.egg(c + V3(0, -.02, -.150), (.125, .085, .075), None, .05); C.egg(c + V3(0, -.135, -.205), (.072, .110, .050), None, .05); C.egg(c + V3(0, .055, -.150), (.085, .060, .050), None, .012, -1); C.cap(c + [0, -.1, .0], c + [0, .2, .01], .080, .092, .01, -1)
    V, F, N = C.skin(lambda V, N: .012 * np.cos(np.arctan2(V[:, 0], V[:, 2] - c[2]) * 9 + 4 * nz(V, 5, 4)) * .8 - .010 * np.abs(nz(V, 9, 6)) + .003 * nz(V, 36, 8, 2)); v2, f2 = fewer(V, F, 900); T.add((v2, f2, None), 'habit', bone='chest', fine=(V, N)); T.spot(c + V3(0, .06, -.15), .07, (.05, .045, .04), .85, .95)
    for z, y1 in ((1, .34), (-1, .42)):
        P = hang(T, full[0], full[1], 0, at['chest'][1] + (.09 if z > 0 else .06), y1, z, .215, 'linen', seed=2 + z, n=13, W=None); T.P[-1]['W'] = as_worn(T, ih, T.P[-1]['V']); T.P[-1]['cloth'] = True
        if z > 0:
            B = P; w = [(.0, .10, .30, .024), (.045, .22, .62, .018), (-.05, .16, .84, .021), (.02, .45, .95, .013), (-.085, .30, .60, .012)]
            for x, t0, t1, r in w:
                X = []
                for t in np.linspace(t0, t1, 7): i = t * (B.shape[0] - 1); i0 = min(int(i), B.shape[0] - 2); row = B[i0] * (1 - i + i0) + B[i0 + 1] * (i - i0); s = np.clip((x + .010 * math.sin(t * 17) + .1075) / .215 * (B.shape[1] - 1), 0, B.shape[1] - 1.001); X.append(row[int(s)] * (1 - s % 1) + row[int(s) + 1] * (s % 1) + [0, 0, .004])
                T.spot(X[0], r * 1.5, (.022, .021, .026), 1, .35, X[3]); T.spot(X[3], r, (.022, .021, .026), 1, .35, X[6]); m = tube(X, np.array([1., .9, .7, .6, .6, .9, .2]) * r * .42, 5, flat=.5); T.add(m, 'ink', bone='*', W=as_worn(T, ih, m[0]))
    T.girdle([full], at['spine'] + [0, -.075, 0], (0, 1, .04), turns=2.2, w=.0125, sag=.03, tail=.40, start=.35, bone='spine'); T.P[-1]['bone'] = T.P[-2]['bone'] = 'hips'
    # what he writes with now: both arms in it to the elbow; bare feet, black from the floor
    for s in 'LR': h, e = at['hand' + s], at['fore' + s]; T.spot(h, .10, (.022, .021, .026), 1, .28, h + unit(h - e) * .20); T.spot(e + (h - e) * .60, .060, (.03, .028, .032), .85, .5); drops(T, [h + unit(h - e) * x - UP * .03 + V3(0, 0, z) for x, z in ((.10, .01), (.15, -.02))], bone='hand' + s, l=(.03, .10), r=.005)
    C = Clay(.0046); [foot(C, at, s, 1., long=1.15) or 0 for s in 'LR']; [C.cap(at['foot' + s], at['foot' + s] * .75 + at['shin' + s] * .25, .026, .030, .02, bone='shin' + s) for s in 'LR']; V, F, N = C.skin(lambda V, N: .0012 * nz(V, 40, 2)); v, f = fewer(V, F, 900); T.add((v, f, None), 'pallor2', bone='*', fine=(V, N), W=C.weights(v)); T.P[-1]['full'] = (V, F)
    for a_ in np.linspace(0, TAU, 9)[:-1]: T.spot(V3(math.sin(a_) * .25, .03, math.cos(a_) * .22 + .03), .13, (.022, .021, .026), .95, .4)
    for a_ in (.3, 1.7, 2.9, 4.4, 5.5): T.spot(V3(math.sin(a_) * .22, .10, math.cos(a_) * .20 + .03), .035, (.022, .021, .026), .9, .4, V3(math.sin(a_) * .20, .22 + .16 * (a_ % 1), math.cos(a_) * .18 + .02))
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.02, .08))), 'head': ('head', tuple(p(0, .0, .03)))}; return T


def quill(T, p, d, l=.40, w=.030, bone=None, vane=(.34, .96), n=None, bend=.10, r=.0062, dip=.30, stuff='goose'):
    """A goose feather cut to write with: p where it is held, d where the nib points. vane: from where to where back along the shaft the barbs are left on."""

    p, d = np.array(p, float), unit(d); s = unit(np.cross(d, V3(.1, .3, 1.) if n is None else n)); m = np.cross(s, d); c = lambda t: p + d * l * (.5 - t) + m * bend * l * (t - .5) ** 2
    T.add(tube([c(0), c(.05), c(.10), c(.35), c(.75), c(1.)], np.array([.12, .62, 1., 1., .72, .25]) * r, 6), 'ivory', bone=bone); T.spot(c(0), r * 3.4, (.020, .019, .024), 1, .25, c(dip * .5))
    if vane: a, b = vane; q = c(a); e = unit(c(b) - q); L = np.linalg.norm(c(b) - q); plume(T, q, e, L, w, n=m, bone=bone, stuff=stuff, curve=.04)
def lens(T, c, R, rx, ry, stuff='jet', bone='head', n=16, dome=.10, U=None):
    """A surface of ink in something: round, standing a little proud, as ink does. R: its own directions (right, up, out)."""
    a = np.linspace(0, TAU, n + 1)[:-1]; P = [c + R[2] * dome * min(rx, ry)] + [c + R[0] * math.sin(x) * rx * q + R[1] * math.cos(x) * ry * q + R[2] * dome * min(rx, ry) * (1 - q * q) for q in (.55, 1.) for x in a]; F = np.array([(0, i + 1, (i + 1) % n + 1) for i in range(n)] + [t for i in range(n) for t in ((1 + i, 1 + n + i, 1 + n + (i + 1) % n), (1 + i, 1 + n + (i + 1) % n, 1 + (i + 1) % n))]); P = np.array(P); F = F if np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]) @ R[2] > 0 else F[:, ::-1]; T.add((P, F, None), stuff, bone=bone)


@make
def quill_scribe():
    """He wore his fingers down to where they wrote better. When the inkwell was empty he took off the lid of his own."""
    T = Thing('quill_scribe', 142, body=1, sat=.95, light=1.0, blood=.08, true=.75, height=1.80); g = T.g; at = T.at = joints(1.88, .90, 1.20, .92, .42, .25, ahead=.11); at['head'] = at['head'] + V3(0, -.035, .02); at['neck'] = at['neck'] + V3(0, -.02, .0)
    R = turn((20, 0, 0)).T
    def lid(C, q): k = q.head[1]; p = q.head[0]; C.egg(p(0, .105, -.012), (.056, .046, .072), R, .006, -1)
    q = man(T, at, gaunt=1., bulk=.84, hump=.12, wide=.95, stuff='written', head=dict(up=.066, ahead=.03, mouth=.05, nose=1.25, gaunt=1., eyes=.7, brow=1.25, jaw=1.1, long=1.08, R=R), hands={'L': dict(curl=.62, splay=.10, long=1.12, thick=.9), 'R': dict(drop=(0, 1, 2, 3), thick=1.25, long=.5)}, feet=dict(long=1.2), claws=.006, tris=6800, extra=lid); p = q.p; body = T.P[0]['full']
    # what is in there is not his any more
    lens(T, p(0, .083, -.012), np.array([R[0], -R[2], R[1]]), .0560, .0720, 'jet'); [quill(T, p(x, .105, z), (dx, -1, dz), .36 * l, .026, 'head', n=(dz, .2, 1)) for x, z, dx, dz, l in ((.022, -.03, -.25, .32, 1.), (-.020, -.020, .30, .20, .86), (.004, -.055, .06, .52, 1.12))]
    drops(T, [p(math.sin(a) * .066, .062 - .010 * math.cos(a), -.012 + math.cos(a) * .080) for a in (-1.2, -.5, .25, .9, 1.7, 2.6)], bone='head', l=(.04, .11), r=.0060); T.spot(p(0, .078, .055), .040, (.020, .019, .024), 1, .2, p(.012, .010, .09)); T.spot(p(-.05, .06, .04), .026, (.020, .019, .024), 1, .2, p(-.066, -.05, .02))
    for s in (-1, 1): T.spot(p(s * .030, -.001, .080), .017, (.62, .57, .46), .9, .2); T.spot(p(s * .030, -.002, .090), .0062, (.012, .012, .014), 1, .15); T.spot(p(s * .030, -.016, .078), .016, (.17, .05, .05), .5, .5)
    # six quills on the right hand, each let into the bone and bound
    h, e = at['handR'], at['foreR']; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; k = 1.
    for i in range(6): x = (i - 2.3) * .0148; b = h + d * (.080 - .006 * abs(i - 2)) + f * x if i < 5 else h + d * .035 + f * .040; w = unit(d + f * (x * 11) - u * (.18 + .05 * (i % 2))) if i < 5 else unit(d * .75 + f * .75 - u * .30); quill(T, b + w * .17, w, .40 * (1 - .05 * abs(i - 2)), .021, 'handR', vane=(.52, .98), n=u, bend=.22, r=.0068, dip=.55); T.coil(b + w * .012, w, .0105, 2.2, .0030, bone='handR', stuff='twine', n=7)
    T.spot(h + d * .06, .055, (.022, .021, .026), 1, .3); T.spot(h + d * .02 - d * .10, .05, (.022, .021, .026), .85, .4, h)
    # the board he writes on, bound to the other arm, and what he has got so far
    h, e = at['handL'], at['foreL']; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; c = h - d * .02 - u * .048 + f * .02; T.add(board(c - d * .19, c + d * .19, .27, .014, g, f, 0, .02), 'oak', bone='foreL')
    for i in range(4): a = g.normal(0, .06); d2 = unit(d + f * a); f2 = np.cross(u, d2); V = np.array([c + d2 * (x * .175) + f2 * (y * .118) + u * (.0095 + .0022 * i + .012 * (abs(x) > .9) * (i == 3) * (y > 0)) for x in (-1, 0, 1) for y in (-1, 0, 1)]); T.add(backed(V, grid(None, 2, 2), np.array([(y * .13 + .2, x * .19 + .3 * i) for x in (-1, 0, 1) for y in (-1, 0, 1)])), 'script', bone='foreL')
    for x in (-.10, .06): T.coil(h - d * (.10 - x) - u * .020, d, (.040, .034), 1.5, .009, bone='foreL', stuff='leather2', n=12)
    # an apron of vellum, breeches, and the roll he has been writing on since the doors were closed
    garb(T, at, 'habit', legs=(.082, .080, .086), trunk=None, seed=4, rest=(1., .12), folds=.010, tris=1500, extra=lambda C, q: (C.egg(q(0, .97, 0), (.150, .10, .118), None, .05, bone='hips'), None))
    v, f_ = T.P[-1]['full']; full = [body, (v, f_)]; V, F, _ = many([(a, b, None) for a, b in full]); P = hang(T, V, F, 0, at['spine'][1] + .02, .42, 1, .30, 'leather2', seed=5, n=9, taper=-.25, torn=.05, bone='hips'); T.girdle(full, at['hips'] + [0, .075, .02], (0, 1, -.1), turns=2.2, w=.0105, tail=.22, start=1.1, bone='hips')
    for x, z, y in ((.030, .16, .60), (-.07, .17, .47), (.08, .17, .72)): T.spot((x, y, z), .030, (.022, .021, .026), 1, .4, (x + .01, y - .12, z + .02))
    c = at['chest']; path = [at['armL'] + V3(-.055, .055, .03), c + V3(.075, .075, .15), c + V3(-.02, -.06, .16), at['spine'] + V3(-.11, .02, .10), at['hips'] + V3(-.165, .06, .0), at['hips'] + V3(-.05, .03, -.15), at['spine'] + V3(.09, .02, -.13), c + V3(.12, .02, -.14), at['armL'] + V3(-.045, .065, -.06), at['armL'] + V3(-.055, .055, .03)]
    band(T, V, F, path, .135, .0025, 'script', off=.012, k=4, bone='*'); x0 = at['hips'] + V3(-.15, .06, -.05); m, L = 9, []
    for i in range(m + 1): t = i / m; L += [x0 + V3(-.02 * t + s * .068 * (1 - .1 * t), -(x0[1] - .055) * min(1, t * 1.35) ** .9, -.09 - .16 * t ** .7 - .34 * max(0, t - .68) / .32 + .03 * math.sin(t * 9)) for s in (-1, 1)]
    T.add(backed(np.array(L), grid(None, 1, m), np.array([(s * .07 + .2, i / m * 1.2) for i in range(m + 1) for s in (-1, 1)])), 'script', bone='hips'); T.add(tube([L[-1] + V3(.01, .022, -.02), L[-2] + V3(-.01, .022, -.02)], .030, 9), 'parch', bone='hips'); T.add(lathe([(.001, .010), (.018, .010), (.024, .004), (.021, 0)], 11), 'sealwax', c + V3(.03, .0, .165), (78, 0, 0), bone='chest')
    for x, s in ((.13, 1.), (-.02, .8)): o = at['hips'] + V3(x, -.02, .155 - .25 * (x > .1) * .3); T.add(lathe([(.001, -.045), (.028 * s, -.040), (.034 * s, -.010), (.022 * s, .012), (.027 * s, .022), (.001, .020)], 9), 'jet', o, bone='hips')
    for s in 'LR': T.spot(at['foot' + s] * [1, 0, 1] + [0, .01, .05], .09, (.022, .021, .026), .95, .4)
    T.r['points'] = {'mouth': ('head', tuple(p(0, -.06, .09))), 'head': ('head', tuple(p(0, .0, .03)))}; return T
