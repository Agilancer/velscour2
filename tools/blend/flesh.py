"""Flesh and bone, modelled in Blender the way one models in clay: rolls and eggs are pressed onto one another in a volume, hollows are pushed in, and the volume becomes a skin (OpenVDB, which Blender brings along).

Clay is the lump on the bench: cap() a roll, egg() an egg, both add or take away; every piece knows which bone it belongs to, so that an arm that hangs by a hip never sticks to it.
man() is a whole body of muscle, rib and tendon on the joints of folk.joints; hand(), foot() and face() are what makes it somebody. crow() and skullhead() are for whoever is not.
Reference: somebody 1.90 m tall, standing straight. All numbers in metres of that man; joints() bends and stretches him."""
from atelier import *
import intake_names as IN
KID = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck', **{a + q: (b + q if b[-1] in 'vmeh' and b not in ('chest', 'hips') else b) for q in 'LR' for a, b in (('clav', 'chest'), ('arm', 'clav'), ('fore', 'arm'), ('hand', 'fore'), ('thigh', 'hips'), ('shin', 'thigh'), ('foot', 'shin'))}}
KID.update({'shinL': 'thighL', 'shinR': 'thighR', 'footL': 'shinL', 'footR': 'shinR'})
def basis(d, f=(0, 0, 1.)):
    """d along, f as nearly ahead as it goes, and the third."""
    d = unit(d); f = np.asarray(f, float); f = unit(f - d * (f @ d)); return d, f, np.cross(d, f)


class Clay:
    def __init__(s, cell=.0048): s.cell, s.L, s.bone = cell, [], 'hips'
    def on(s, bone): s.bone = bone; return s
    def cap(s, a, b, r0, r1=None, k=.014, op=1, bone=None, flat=None):
        """A roll from a to b. k: how softly it melts into what is there. flat: (direction, share) how much thinner it is that way."""
        s.L.append(('c', np.array(a, float), np.array(b, float), float(r0), float(r0 if r1 is None else r1), k, op, bone or s.bone, flat)); return s
    def egg(s, c, r, R=None, k=.014, op=1, bone=None):
        """An egg. R: three rows, its own directions."""
        s.L.append(('e', np.array(c, float), np.broadcast_to(np.array(r, float), (3,)).copy(), None if R is None else np.array(R, float), None, k, op, bone or s.bone, None)); return s
    def path(s, P, r, k=.010, op=1, bone=None, flat=None, n=3):
        P = spline(P, n) if n > 1 else np.array(P, float); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)); [s.cap(P[i], P[i + 1], r[i], r[i + 1], k, op, bone, flat) for i in range(len(P) - 1)]; return s
    @staticmethod
    def far(q, P):
        """How far the points P are from a piece."""
        if q[0] == 'c':
            _, a, b, r0, r1, *_ , flat = q; p = P - a; l = b - a; L = l @ l + 1e-12
            if flat: u = unit(flat[0]); e = 1 / flat[1] - 1; p = p + (p @ u)[..., None] * u * e; l = l + (l @ u) * u * e; L = l @ l + 1e-12
            h = np.clip((p @ l) / L, 0, 1); return np.linalg.norm(p - h[..., None] * l, axis=-1) - (r0 + (r1 - r0) * h)
        _, c, r, R, *_ = q; p = P - c; p = p if R is None else p @ R.T; a = np.linalg.norm(p / r, axis=-1); b = np.linalg.norm(p / (r * r), axis=-1); return a * (a - 1) / np.maximum(b, 1e-6)
    def reach(s, q):
        if q[0] == 'c': m = max(q[3], q[4]); return np.minimum(q[1], q[2]) - m, np.maximum(q[1], q[2]) + m
        m = q[2].max() if q[3] is not None else q[2]; return q[1] - m, q[1] + m
    def skin(s, rough=None):
        """The volume, and the skin of it: points, triangles, normals."""
        import openvdb as vdb; c = s.cell; A = [s.reach(q) for q in s.L if q[6] > 0]; lo = np.min([a for a, _ in A], 0) - .03; hi = np.max([b for _, b in A], 0) + .03; n = np.ceil((hi - lo) / c).astype(int) + 1; D = np.full(n, .05, np.float32); X = [lo[i] + np.arange(n[i]) * c for i in range(3)]
        for q in s.L:
            a, b = s.reach(q); m = q[5] + 2.5 * c; i0 = np.clip(np.floor((a - m - lo) / c).astype(int), 0, n); i1 = np.clip(np.ceil((b + m - lo) / c).astype(int) + 1, 0, n)
            if (i1 <= i0).any(): continue
            sl = tuple(slice(u, v) for u, v in zip(i0, i1)); P = np.stack(np.meshgrid(*[X[i][sl[i]] for i in range(3)], indexing='ij'), -1); d = s.far(q, P).astype(np.float32); k = max(q[5], 1e-4); E = D[sl]
            if q[6] > 0: h = np.clip(.5 + .5 * (E - d) / k, 0, 1); D[sl] = E * (1 - h) + d * h - k * h * (1 - h)
            else: h = np.clip(.5 - .5 * (E + d) / k, 0, 1); D[sl] = E * (1 - h) - d * h + k * h * (1 - h)
        g = vdb.FloatGrid(.05); g.copyFromArray(D); g.transform = vdb.createLinearTransform(voxelSize=c); V, Q = g.convertToQuads(0.); V = V + lo; F = np.vstack([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]]).astype(int); V = V.astype(float); N = normals(V, F); v = np.einsum('ij,ij->i', V[F[:, 0]], np.cross(V[F[:, 1]], V[F[:, 2]])).sum()
        if v < 0: F = F[:, ::-1]; N = -N
        V, F = largest(V, F); N = normals(V, F)
        if rough is not None: V = V + N * np.asarray(rough(V, N))[:, None]; N = normals(V, F)
        return V, F, N
    def weights(s, V, soft=.016, names=None):
        """Which bone holds each point: the piece it lies on, shared only with the bones next to that one."""
        names = names or list(IN.TREE); B = sorted({q[7] for q in s.L if q[6] > 0}, key=names.index); D = np.full((len(V), len(B)), 9.)
        for q in s.L:
            if q[6] > 0: j = B.index(q[7]); D[:, j] = np.minimum(D[:, j], s.far(q, V))
        m = D.argmin(1); near = np.array([[a == b or KID.get(a) == b or KID.get(b) == a or (KID.get(a) == KID.get(b) and a[-1] not in 'LR') for b in B] for a in B]); W = np.exp(-(D - D.min(1, keepdims=True)) / soft) * near[m]; W[W < .04] = 0; W /= W.sum(1, keepdims=True); out = np.zeros((len(V), len(names))); out[:, [names.index(b) for b in B]] = W; return out
def largest(V, F):
    """Crumbs that came loose are left on the bench."""
    p = np.arange(len(V)); E = np.vstack([F[:, :2], F[:, 1:]])
    while True:
        a = np.minimum(p[E[:, 0]], p[E[:, 1]]); q = p.copy(); np.minimum.at(q, E[:, 0], a); np.minimum.at(q, E[:, 1], a); q = q[q]
        if (q == p).all(): break
        p = q
    c = np.bincount(p, minlength=len(V)); keep = c[p] > .02 * len(V); u = np.flatnonzero(keep); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); return V[u], mp[F[keep[F[:, 0]]]]
def fewer(V, F, tris, keep=None):
    """Down to so many triangles. keep: 0 to 1 for every point, where they are to stay dense (hands, faces)."""
    if len(F) <= tris: return V, F
    o = obj(V, F); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / len(F)
    if keep is not None:
        g = o.vertex_groups.new(name='keep'); k = np.round(np.asarray(keep) * 10).astype(int)
        for a in np.unique(k): a > 0 and g.add(np.flatnonzero(k == a).tolist(), a / 10, 'REPLACE')
        m.vertex_group = 'keep'; m.invert_vertex_group = True; m.vertex_group_factor = 1.
    v, f, _ = taken(o); gone(o); return v, f


# ------------------------------------------------------------------------------------------------ somebody
REF = dict(hips=.98, spine=1.10, chest=1.34, neck=1.56, head=1.68)
class Frame:
    """From the straight man of the reference to the one whose joints are given: q(x, y, z) for the trunk."""
    def __init__(s, at, wide=1., deep=1.):
        s.at, s.k = at, at['neck'][1] / 1.56 if at['neck'][1] > .9 else 1.; s.w, s.dp = wide * s.k, deep * s.k; N = ('hips', 'spine', 'chest', 'neck', 'head'); s.Y = np.array([REF[b] for b in N]); s.J = np.array([at[b] for b in N], float); d = np.gradient(s.J, s.Y, axis=0); s.T = d / np.linalg.norm(d, axis=1, keepdims=True); s.s = np.linalg.norm(np.diff(s.J, axis=0), axis=1) / np.diff(s.Y)
    def dirs(s, y): t = unit([np.interp(y, s.Y, s.T[:, i]) for i in range(3)]); x = np.array([1., 0, 0]); return x, t, unit(np.cross(x, t))
    def __call__(s, x, y, z):
        X, T, Z = s.dirs(y); c = np.array([np.interp(y, s.Y, s.J[:, i]) for i in range(3)])
        if y < s.Y[0]: c = s.J[0] + s.T[0] * (y - s.Y[0]) * s.s[0]
        if y > s.Y[-1]: c = s.J[-1] + s.T[-1] * (y - s.Y[-1]) * s.k
        return c + X * x * s.w + Z * z * s.dp
    def R(s, y): return np.array(s.dirs(y))


def trunk(C, at, wide=1., deep=1., gaunt=.6, belly=0., bulk=1., breast=0., hump=0., neck=1.):
    """Ribs under skin, a back with a spine in it, a pelvis one could hang a coat on. gaunt 0 (fed) to 1 (starved)."""
    q = Frame(at, wide, deep); k = q.k; e = lambda x, y, z, r, k_=.02, bone=None, op=1: C.egg(q(x, y, z), np.array(r) * [wide * k, k, deep * k] * (1 if op < 0 else 1), q.R(y), k_ * k, op, bone); m = (1 - .42 * gaunt) * bulk; fl = 1 - gaunt
    e(0, 1.30, -.008, (.140, .185, .100), .02, 'chest'); e(0, 1.43, -.012, (.152, .090, .090), .03, 'chest'); [e(x * .075, 1.492, -.022, (.095, .034 + .012 * fl, .044 + .010 * fl), .03, 'chest') for x in (-1, 1)]; e(0, 1.10, .0, (.098 + .025 * fl + .05 * belly, .150, .070 + .02 * fl + .05 * belly), .05, 'spine'); e(0, .965, -.004, (.132, .085, .088), .04, 'hips')
    if belly: e(0, 1.06, .055 + .05 * belly, (.125 + .06 * belly, .125 + .03 * belly, .075 + .09 * belly), .05, 'spine')
    for s in (-1, 1):
        C.path([q(s * .035, 1.035, .088), q(s * .082, 1.045, .074), q(s * .108, 1.030, .025), q(s * .102, 1.018, -.036), q(s * .05, 1.01, -.074)], [.010, .012, .012, .012, .010], .028 * k, bone='hips')                                                  # the rim of the pelvis
        e(s * .062, .925, -.045, (.062 * m + .018, .075, .050 * m + .020), .04, 'hips'); e(s * .072, 1.405, .072, (.078, .052 + .02 * breast, .026 * m + .008 + .045 * breast), .022, 'chest'); e(s * .118, 1.27, -.035, (.034 * m + .010, .13, .062), .035, 'chest')      # seat, breast, the broad muscle of the back
        e(s * .10, 1.395, -.098, (.048, .078, .015), .012, 'chest'); C.path([q(s * .045, 1.425, -.108), q(s * .10, 1.445, -.112), q(s * .165, 1.485, -.072)], [.007, .010, .010], .010 * k, bone='chest')                                                                             # shoulder blade and its ridge
        C.path([q(s * .018, 1.468, .078), q(s * .085, 1.490, .066), q(s * .175, 1.508, .0)], [.012, .010, .012], .009 * k, bone='chest'); C.cap(q(s * .040, 1.60, -.030), q(s * .165, 1.500, -.022), .034 * m + .012, .028 * m + .012, .04 * k, bone='chest'); C.cap(q(s * .085, 1.43, .045), q(s * .178, 1.475, .008), .034 * m + .008, .030 * m + .006, .03 * k, bone='chest'); C.cap(q(s * .10, 1.40, -.055), q(s * .182, 1.462, -.030), .036 * m + .010, .028 * m + .008, .03 * k, bone='chest')                 # collar bone; the muscle from neck to shoulder
        for i in range(8 if gaunt > .22 else 0):                           # ribs
            y = 1.455 - .036 * i; w = .104 + .036 * math.sin(min(1, (i + 1.2) / 6) * 1.57) - .006 * max(0, i - 5); f = .072 + .020 * math.sin(min(1, (i + 1) / 5) * 1.5); front = .018 + .004 * i + (.030 * (i - 5) if i > 5 else 0); C.path([q(s * .018, y + .030, -.100), q(s * w * .72, y + .020, -.092), q(s * (w + .004), y - .012, -.010), q(s * w * .78, y - .045, f * .86), q(s * front, y - .040 + .006 * i, f + .012)], [.0062, .0078, .0080, .0072, .0056], (.018 - .012 * gaunt) * k, bone='chest', n=4)
        if gaunt > .3: e(s * .052, 1.105, .085, (.040, .075, .030 * gaunt), .03, 'spine', -1)
    C.path([q(0, 1.455, .082), q(0, 1.36, .098), q(0, 1.285, .100)], [.012, .010, .007], .010 * k, bone='chest')
    for i in range(17): y = .985 + .035 * i; C.egg(q(0, y, -.082 - .018 * math.sin(np.clip((y - 1.1) / .4, 0, 1) * math.pi) + (.030 * np.clip((y - 1.46) / .1, 0, 1)) - .012 * gaunt), np.array([.0085, .0095, .011]) * k * (1 + .2 * gaunt), None, .010 * k, bone='hips' if y < 1.04 else 'spine' if y < 1.22 else 'chest')
    C.cap(q(0, 1.49, -.018), q(0, 1.65, .002), .052 * (.72 + .28 * m) * neck, .045 * (.72 + .28 * m) * neck, .03 * k, bone='neck')
    for s in (-1, 1): C.path([q(s * .022, 1.480, .060), q(s * .038, 1.56, .036), q(s * .054, 1.645, -.008)], [.009, .011, .010], (.010 + .02 * fl) * k, bone='neck')
    C.egg(q(0, 1.585, .050), (.011, .018, .010), None, .012, bone='neck'); hump and e(0, 1.47, -.10 - .06 * hump, (.13, .12, .07 + .07 * hump), .05, 'chest'); return q


def armof(C, at, q, gaunt=.6, bulk=1., k=1., upto=1.):
    z = 1 + 1.6 * max(0, .6 - gaunt); s = 1 if q == 'L' else -1; a, e, h = at['arm' + q], at['fore' + q], at['hand' + q]; m = (1 - .40 * gaunt) * bulk * k; d, f, u = basis(e - a); u = u if u[1] > 0 else -u; L = np.linalg.norm(e - a); C.on('arm' + q)
    C.egg(a + d * .026 - u * .002, (.080 * k, .038 * m + .020, .040 * m + .020), (d, f, u), .035); C.cap(a, e, .026 * k * (.7 + .3 * bulk), .024 * k * (.7 + .3 * bulk), .02); C.egg(a + d * L * .52 + f * .016 * m + u * .004, (L * .30, .026 * m, .029 * m), (d, f, u), .014 * z); C.egg(a + d * L * .50 - f * .017 * m, (L * .33, .026 * m, .030 * m), (d, f, u), .014 * z)
    C.egg(e - f * .018 * k + d * .004, (.018 * k, .015 * k, .015 * k), None, .010); [C.egg(e + u * x * .021 * k, .015 * k, None, .010) for x in (-1, 1)]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; L = np.linalg.norm(h - e); C.on('fore' + q)
    C.cap(e, h, .025 * k * (.7 + .3 * bulk), .0175 * k, .015, flat=(u, .85)); C.egg(e + d * L * .27 + f * .013 * m, (L * .27, .022 * m, .026 * m), (d, f, u), .014 * z); C.egg(e + d * L * .27 - f * .010 * m - u * .004, (L * .25, .022 * m, .027 * m), (d, f, u), .014 * z); C.cap(e - f * .012 * k, h - f * .016 * k + u * .006, .010 * k, .009 * k, .007); C.egg(h - d * .012 - f * .017 * k + u * .010 * k, .010 * k, None, .007); [C.cap(e + d * L * .55 + f * x * k, h + f * x * .7 * k - u * .012 * k, .005 * k, .004 * k, .006) for x in (-.004, .006)]
def hand(C, at, q, k=1., curl=.35, splay=.10, claw=0., long=1., thick=1., drop=(), roll=0., lift=0.):
    """Palm down, thumb ahead. curl 0 (flat) to 1 (a fist nearly), claw: how much nail; long: of the fingers; roll: turned about the arm in degrees (90: thumb up, palm ahead, as one holds a stick), lift: moved that far towards the back of the hand, so that a stick has room in it. Gives back where the nails go: point, direction, up, radius."""
    e, h = at['fore' + q], at['hand' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; r_ = math.radians(roll); f, u = f * math.cos(r_) + u * math.sin(r_), u * math.cos(r_) - f * math.sin(r_); h = h + u * lift; C.on('hand' + q); t = thick * k; out = []; C.egg(h + d * .046 * k, (.047 * k, .036 * k, .0135 * t), (d, f, u), .012); C.egg(h + d * .030 * k + f * .024 * k - u * .006 * k, (.030 * k, .017 * k, .015 * t), (d, f, u), .010)
    for i, (x, l, b) in enumerate(((.029, .074, .0), (.0100, .083, .005), (-.0095, .077, .002), (-.0275, .060, -.007))):
        if i in drop: continue
        p = h + (d * (.082 + b) + f * x) * k; C.cap(h + (d * .012 + f * x * .45 + u * .007) * k, p + u * .005 * k, .0060 * t, .0075 * t, .006); w = unit(d + f * (x * 22 * splay)); a = curl * (.55 + .12 * i); P = [p]; ang = 0
        for j, z in enumerate((.46, .31, .23)): ang += a * (1.0 if j else .7) * 1.05; v = w * math.cos(ang) - u * math.sin(ang); P.append(P[-1] + v * l * z * long * k)
        C.egg(P[0] + u * .003 * k, .0098 * t, None, .005); r = (.0084, .0076, .0068, .0054 if claw < .3 else .0045)
        for j in range(3): C.cap(P[j], P[j + 1], r[j] * t, r[j + 1] * t, .0035); j < 2 and C.egg(P[j + 1] + u * .0012 * k, (r[j + 1] + .0016) * t, None, .004)
        out.append((P[3], unit(P[3] - P[2]), u, r[3] * t))
    p = h + (d * .022 + f * .030 - u * .004) * k; w = unit(d * .72 + f * .62 - u * .22); a = p + w * .036 * k; b = a + unit(w + d * .35 - u * .35 * curl) * .032 * k; c = b + unit(d - u * .5 * curl + f * .1) * .024 * k; C.cap(p, a, .0125 * t, .0100 * t, .008); C.egg(a, .0112 * t, None, .004); C.cap(a, b, .0092 * t, .0082 * t, .004); C.cap(b, c, .0082 * t, .0060 * t, .004); out.append((c, unit(c - b), unit(u + f), .0060 * t)); return out
def legof(C, at, q, gaunt=.6, bulk=1., k=1.):
    z = 1 + 1.6 * max(0, .6 - gaunt); s = 1 if q == 'L' else -1; a, e, h = at['thigh' + q], at['shin' + q], at['foot' + q]; m = (1 - .38 * gaunt) * bulk * k; d, f, u = basis(e - a); u = u if u[0] * s > 0 else -u; L = np.linalg.norm(e - a); C.on('thigh' + q); C.cap(a, e, .044 * m + .008, .033 * k, .03); C.egg(a + d * L * .42 + f * .022 * m, (L * .44, .044 * m, .054 * m), (d, f, u), .02); C.egg(a + d * L * .45 - f * .026 * m, (L * .42, .040 * m, .048 * m), (d, f, u), .02); C.egg(a + d * L * .22 - u * .022 * m, (L * .26, .042 * m, .036 * m), (d, f, u), .02); C.egg(a + d * L * .74 + f * .018 * m - u * .020 * m, (L * .16, .022 * m, .022 * m), (d, f, u), .014 * z); C.egg(a + d * L * .70 + f * .016 * m + u * .022 * m, (L * .18, .022 * m, .020 * m), (d, f, u), .014 * z); C.egg(a + u * .034 * k - d * .01, (.045 * k, .030 * k, .022 * k), (d, f, u), .02)
    C.egg(e + f * .030 * k, (.022 * k, .013 * k, .019 * k), (d, f, u), .008); [C.egg(e + u * x * .024 * k + d * .006, .021 * k, None, .012) for x in (-1, 1)]; d, f, u = basis(h - e); u = u if u[0] * s > 0 else -u; L = np.linalg.norm(h - e); C.on('shin' + q); C.cap(e, h, .030 * k, .021 * k, .02); C.cap(e + d * .035 + f * .017 * k, h - d * .03 + f * .010 * k, .0135 * k, .0115 * k, .010); [C.egg(e + d * L * (.27 + .02 * x) - f * .022 * m + u * x * .014 * m, (L * .23, .030 * m, .026 * m), (d, f, u), .014 * z) for x in (-1, 1)]; C.cap(e + d * L * .55 - f * .018 * k, h - f * .030 * k, .008 * k, .007 * k, .008); C.egg(h + u * .027 * k + d * .004, .0125 * k, None, .008); C.egg(h - u * .026 * k - d * .008, .0135 * k, None, .008)
def foot(C, at, q, k=1., out_=.16, toes=1., claw=0., long=1.):
    """A bare foot, flat on the floor. Gives back the nails."""
    s = 1 if q == 'L' else -1; h = np.array(at['foot' + q], float); f = np.array([math.sin(out_) * s, 0, math.cos(out_)]); x = np.array([f[2] * s, 0, -f[0] * s]); g = lambda a, b, c: np.array([h[0], 0, h[2]]) + x * a * k + UP * b * k + f * c * k; C.on('foot' + q); N = []; top = h[1] / k; I = (x, UP, f); C.cap(h, g(0, .040, -.022), .027 * k, .026 * k, .02); C.egg(g(0, .030, -.034), (.030 * k, .031 * k, .034 * k), I, .012)
    C.cap(h - UP * .012 * k, g(-.006, .046, .075), .029 * k, .020 * k, .025, flat=(UP, .9)); C.cap(g(.018, .024, -.01), g(.026, .018, .10), .017 * k, .016 * k, .015); C.egg(g(-.022, .022, .108), (.022 * k, .020 * k, .026 * k), I, .012); C.egg(g(.014, .018, .108), (.034 * k, .017 * k, .024 * k), I, .012); [C.cap(g(-.012 + .012 * i, .060 - .003 * i, .035), g(-.026 + .017 * i, .036 - .003 * i, .112), .0048 * k, .0050 * k, .006) for i in range(4)]
    for i, (a, r, l) in enumerate(((-.030, .0125, .040), (-.008, .0092, .036), (.009, .0088, .031), (.024, .0082, .026), (.037, .0078, .020))): b = g(a, .0145, .118 - .006 * i * (i > 1)); c = b + (f * l * .55 * long + UP * .010 * toes) * k; e = c + (f * l * .50 * long - UP * .012 * toes) * k; C.cap(b, c, r * k, r * .95 * k, .005); C.egg(c, r * 1.12 * k, None, .004); C.cap(c, e, r * .95 * k, r * .86 * k, .004); N.append((e, unit(e - c + f * .01), UP, r * .8 * k))
    return N


def face(C, c, k=1., R=None, mouth=.4, nose=1., eyes=1., gaunt=.7, ears=(1, 1), brow=1., jaw=1., crown=1., bone='head', long=1.):
    """A head at c (the middle of the skull). mouth: how far it hangs open; nose 0: eaten away; eyes 0: grown over. Gives back p(x, y, z), which finds a place on it."""
    R = np.eye(3) if R is None else np.array(R, float); p = lambda x, y, z: np.array(c, float) + (np.array([x, y * long, z]) * k) @ R; E = lambda q, r, k_=.010, op=1: C.egg(p(*q), np.array(r) * k, R, k_ * k, op, bone); P = lambda a, b, r0, r1, k_=.007, op=1: C.cap(p(*a), p(*b), r0 * k, r1 * k, k_ * k, op, bone); o = mouth * .034
    E((0, .022, -.012), (.073, .080 * crown, .092)); E((0, .030, .030), (.062, .066 * crown, .062), .02); E((0, -.030, .040), (.050, .055, .050), .025)
    for s in (-1, 1):
        P((s * .060, -.010, .000), (s * .055, -.058 - o * .4, .006), .012, .013, .015); P((s * .055, -.058 - o * .4, .006), (s * .020, -.088 * jaw - o, .070), .0135, .014, .012); E((s * .047, -.018, .056), (.020, .012, .018), .012); P((s * .052, -.014, .050), (s * .070, -.006, -.002), .0085, .0065, .010); P((s * .056, .024, .050), (s * .008, .018, .083), .010 * brow, .010 * brow, .012)
        gaunt and E((s * .058, -.050, .036), (.018, .026, .024), .020, -1); gaunt and E((s * .078, .022, .036), (.014, .026, .026), .016, -1)
        if eyes: E((s * .030, -.001, .081), (.0190, .0135, .018), .008, -1); eyes > .5 and E((s * .030, -.003, .063), (.0135, .0135, .0135), .003); P((s * .046, .0035, .066), (s * .016, .003, .076), .0040, .0040, .004); P((s * .046, -.012, .064), (s * .016, -.013, .073), .0036, .0036, .004)
        if ears[s > 0]: E((s * .076, -.012, -.010), (.007, .030, .017), .006); E((s * .082, -.012, -.006), (.006, .019, .010), .004, -1)
    E((0, -.092 * jaw - o, .074), (.020, .014, .014), .014)
    if nose: P((0, .012, .084), (0, -.026, .106 * (.6 + .4 * nose) + .004), .0072, .0095, .009); E((0, -.032, .102), (.0100, .0085, .0110), .007); [E((s * .0105, -.034, .094), (.0065, .0065, .0085), .005) for s in (-1, 1)]; [E((s * .0055, -.041, .103), (.0036, .005, .0055), .002, -1) for s in (-1, 1)]
    else: [E((s * .006, -.024, .092), (.0070, .017, .022), .005, -1) for s in (-1, 1)]; P((0, .012, .084), (0, -.004, .092), .0070, .0050, .008)
    P((-.024, -.054, .078), (.024, -.054, .078), .0068, .0068, .010); P((-.021, -.070 - o, .078), (.021, -.070 - o, .078), .0072, .0072, .010); E((0, -.062 - o * .5, .086), (.024, .0032 + o * .62, .030), .004, -1); return p
def teeth(T, p, k=1., mouth=.4, bone='head', n=7, stuff='tooth', gone_=.2, long=1.):
    """What is left of them, in the mouth face() has opened."""
    o = mouth * .034
    for row, y, d in ((0, -.0535, -1), (1, -.0705 - o, 1)):
        for i in range(n):
            if T.g.uniform() < gone_: continue
            a = (i - (n - 1) / 2) * .27; x, z = math.sin(a) * .024, .056 + math.cos(a) * .024; q = p(x, y, z); e = p(x * 1.02, y + d * .0115 * long * T.g.uniform(.7, 1.2), z + .001); T.add(tube([q, (q + e) / 2, e], [.0036 * k, .0034 * k, .0014 * k], 4, flat=.7), stuff, bone=bone)
def nails(T, L, bone, claw=0., stuff='nail', k=1.):
    """On every finger what grows there; claw: how long it has been growing (metres)."""
    for p, d, u, r in L:
        d, u = unit(d), unit(u - unit(d) * (u @ unit(d))); s = np.cross(d, u); l = r * 1.5 + claw; b = p - d * r * .9 + u * r * .62
        if claw < .008: V = np.array([b - s * r * .72, b + s * r * .72, b + d * l * .72 + s * r * .66 + u * r * .12, b + d * l * .72 - s * r * .66 + u * r * .12, b + d * l * .3 + u * r * .30]); T.add(backed(V, np.array([(0, 4, 1), (1, 4, 2), (2, 4, 3), (3, 4, 0)])[:, ::-1]), stuff, bone=bone)
        else: T.add(tube([p - d * r * .7 + u * r * .2, p + d * l * .5 + u * r * .35, p + d * l - u * l * .38], [r * .82, r * .60, .0008], 5, flat=.75), stuff, bone=bone)


def man(T, at, wide=1., deep=1., gaunt=.6, bulk=1., belly=0., breast=0., hump=0., k=None, tris=6400, stuff='flesh', head=None, hands=dict(), feet=dict(), arms='LR', legs='LR', cell=.0048, rough=1., extra=None, neck=1., claws=.004, seed=1, limb_=1.):
    """A whole naked body, painted as `stuff`. head: what face() is told (None: no head), hands and feet: what hand() and foot() are told (None: none; {'L': ..., 'R': ...}: each its own). extra(C, q): what else is pressed on or cut out before it is baked. Gives back the Clay, the frame, the face's p, and the skin (V, F) for whoever dresses it."""
    C = Clay(cell); k = k or at['neck'][1] / 1.56; q = trunk(C, at, wide, deep, gaunt, belly, bulk, breast, hump, neck); N = []; p = None; own = lambda o, x: None if o is None else o.get(x, {k_: v for k_, v in o.items() if k_ not in 'LR'})
    for x in 'LR':
        if x in arms: armof(C, at, x, gaunt, bulk, k * limb_); h = own(hands, x); N += [('hand' + x, hand(C, at, x, k * limb_, **h))] if h is not None else []
        if x in legs: legof(C, at, x, gaunt, bulk, k * limb_); h = own(feet, x); N += [('foot' + x, foot(C, at, x, k * limb_, **h))] if h is not None else []
    if head is not None: hd = dict(head); up = hd.pop('up', .060); ahead = hd.pop('ahead', .022); C.on('head'); kk = hd.pop('k', k); R = hd.pop('R', None); p = face(C, at['head'] + np.array([0, up, ahead]) * k, kk, R, **hd); q.head = (p, kk, hd.get('mouth', .4))
    if extra: extra(C, q)
    V, F, n = C.skin(lambda V, N: rough * (.0016 * nz(V, 16, seed) + .0009 * nz(V, 48, seed + 1, 2))); hd = C.weights(V, .016); I = list(IN.TREE); keep = np.clip(hd[:, [I.index(b) for b in ('handL', 'handR', 'footL', 'footR')]].sum(1) * .55 + hd[:, I.index('head')] * .9, 0, 1); v, f = fewer(V, F, tris, keep); T.add((v, f, None), stuff, bone='*', fine=(V, n), W=C.weights(v)); T.P[-1]['full'] = (V, F); [nails(T, L, b, claws, k=k) for b, L in N]; q.C, q.V, q.F, q.p = C, v, f, p; return q
def livid(T, at, k=1., col=(.16, .10, .12), much=.7, soil=(.085, .062, .045), rub=None):
    """What a week does: the ends go dark, the joints are rubbed, the feet have walked in it."""
    for q in 'LR':
        h, e = at['hand' + q], at['fore' + q]; d = unit(h - e); T.spot(h + d * .02, .075 * k, col, much * .55, .6, h + d * .06 * k); T.spot(h + d * .13 * k, .060 * k, col, much, .6, h + d * .20 * k); T.spot(e, .040 * k, rub or (.26, .10, .07), .45, .6); T.spot(at['shin' + q] + [0, 0, .04], .045 * k, rub or (.25, .10, .07), .5, .6); f = at['foot' + q]; T.spot([f[0], .02, f[2] - .03], .085 * k, soil, .9, .95, [f[0] * 1.1, .015, f[2] + .16]); T.spot(f + [0, .02, 0], .06 * k, soil, .55, .95, f + [0, .12, 0])
