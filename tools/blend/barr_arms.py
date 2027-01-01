"""What the garrison of the Abandoned Barracks has on since the owner's word of 31 December 2026 ("not look like military soldiers from eras that don't belong to this game"): iron pots, mail, quilted coats, a torn tabard with the house's number, rags round the shins. Not a shako, a button, a white belt or a musket in it.
Everything lies on what is under it, as in barr_wear.py (which still has the flesh's cloth: garb, jacket, tails); whoever is dressed takes `at` and the parts he already has on."""
from barr_wear import *
P2 = TEX = OWN = ''; one = (1, 1, 1)                                         # the baker reads the next lines by itself and knows these names
STUFFS = dict(
    barr_mail=(OWN + 'mail_c.webp', .19, one, .48, .60),
    barr_quilt=(OWN + 'quilt_c.webp', .36, (.66, .655, .66), .95, 0),
    barr_quilt2=(OWN + 'quilt_c.webp', .36, (.40, .43, .50), .95, 0),          # the same, dyed once
    barr_lining=(OWN + 'quilt_c.webp', .36, (.70, .70, .71), .96, 0),          # the same from the inside
    barr_inside=((.066, .056, .048), 1, one, .92, 0),          # what one sees when a sleeve or a skirt stands open: the cloth from inside, in the dark of itself. It was black, and a sleeve an empty pipe
    barr_hood=(OWN + 'linen_c.webp', .42, (.215, .074, .072), .95, 0),          # madder that has been rained on for thirty years
    barr_goose=((.285, .280, .270), 1, one, .92, 0), barr_goose2=((.235, .085, .066), 1, one, .92, 0),
    barr_match_cord=((.34, .30, .22), 1, one, .95, 0),          # slow match, wound round his hood so that it stays dry
    barr_clay=((.215, .150, .112), 1, one, .90, 0),          # a pot with pitch in it
    barr_tabard=(OWN + 'linen_c.webp', .46, (.205, .245, .325), .94, 0),          # slate, thin from wear: what is left of the house's colour
    barr_hose=(OWN + 'linen_c.webp', .42, (.175, .165, .165), .95, 0),
    barr_wrap=(OWN + 'linen_c.webp', .5, (.285, .31, .365), .95, 0),
    barr_leather=(OWN + 'hide_c.webp', .5, (.235, .220, .205), .78, 0),
    barr_pot=((.190, .192, .202), 1, one, .52, .66),          # beaten iron: helmets, plates, what is riveted to a board
    barr_rim=((.255, .255, .265), 1, one, .46, .72),
    barr_shaft=(P2 + 'adzed_beam_c.webp', .9, (.40, .44, .49), .86, 0),
    barr_planks=(P2 + 'adzed_beam_c.webp', .8, (.41, .43, .46), .88, 0),
)          # bake.py reads this table and does not run the book
UPRIGHT = {'barr_shaft', 'barr_planks'}
vec = np.array; IRON, RIM, HIDE = 'barr_pot', 'barr_rim', 'barr_leather'
def face_frame(p, at_, tilt=(0, 0, 0), k=1.):
    """p, the face's own finder, as a small room of its own: (points) -> where they are, and which way it looks."""
    c = p(*at_); X = vec([p(*(vec(at_, float) + e)) - c for e in np.eye(3) * .1]); R = vec([unit(x) for x in X]).T @ turn(tilt); return (lambda V: (np.asarray(V, float) * k) @ R.T + c), R
def outward(V, F, c):
    """Turned so that it looks away from c."""
    return F if (normals(V, F) * (V - np.asarray(c, float))).sum() > 0 else F[:, ::-1]
def rusty(T, p, r, d=(0, -1, 0), L=.05, k=.7): p = vec(p, float); T.spot(p, r, (.120, .066, .038), k * .62, .88); T.spot(p, r * .5, (.095, .046, .024), k * .62, .9, p + vec(d, float) * L)
def rivets(T, P, r=.007, bone='head', stuff=RIM, weep=True):
    for i, q in enumerate(P): T.add(lump(r, T.g, q, .05, 0), stuff, bone=bone); weep and i % 2 == 0 and rusty(T, q, r * 2.1, L=r * 5, k=.55)
def beaten(T, prof, W, n=20, oval=(.95, 1.12), shape=None, stuff=IRON, bone='head', th=.006, inner='pit', hands=None):
    """One sheet of iron beaten over a stake: prof (radius, height) in the room W, dark inside, with the marks of the hammer on it."""
    V, F, U = lathe(prof, n); V = V * [oval[0], 1, oval[1]]; V = V if shape is None else shape(V); w = W(V); F = outward(w, F, W([[0, np.mean([y for _, y in prof]) - .05, 0]])[0]); N = normals(w, F); fine = None
    T.add((w, F, U), stuff, bone=bone); q, f, u = lathe([(max(.0006, r - th), y - th * .4) for r, y in prof], n); q = q * [oval[0], 1, oval[1]]; q = q if shape is None else shape(q); q = W(q); T.add((q, outward(q, f, W([[0, np.mean([y for _, y in prof]) - .05, 0]])[0])[:, ::-1], u), inner, bone=bone); return V


def cut_number(T, ask, c, no, h, mark, r, x=(1, 0, 0), up=UP):
    """The house's number, letter by letter on whatever it lies on: on a round breast one line of it would go into the cloth at both ends."""
    from barracks import ROMAN
    s = ROMAN.get(no, no); x, up = unit(x), unit(up); wd = [h * .56 * (.36 if q == 'I' else 1) for q in s]; gp = h * .20; a = -(sum(wd) + gp * (len(s) - 1)) / 2
    for q, l in zip(s, wd): z, n = ask(vec(c) + x * (a + l / 2)); e = unit(x - n * (x @ n)); number(T, q, z + n * .002, h, mark, r, e, unit(np.cross(n, e)) * (1 if np.cross(n, e) @ up > 0 else -1)); a += l + gp
# ------------------------------------------------------------------------------------------------ for the head
def kettle(T, p, k=1., tilt=(0, 0, 0), at_=(0, .052, -.006), dent=None, bone='head', strap=True, wide=1.):
    """The pot with a brim that every foot soldier has: a comb beaten along the crown, rivets where the lining is held, a brim that has been sat on. dent: (which way round, how deep)."""
    W, R = face_frame(p, at_, tilt, k); b = wide; S = [(.172 * b, -.020), (.177 * b, -.013), (.168 * b, -.006), (.128, .020), (.108, .032), (.1045, .044), (.101, .074), (.084, .108), (.050, .132), (.018, .1395), (.001, .140)]
    def shape(V):
        a = np.arctan2(V[:, 0], V[:, 2]); r = np.hypot(V[:, 0], V[:, 2]); e = sst(.115, .175, r); V = V + np.outer(e * (.011 * np.cos(a * 2 + .25) - .007 * np.sin(a * 3 + 1)), [0, 1, 0]); V[:, 1] += .010 * np.exp(-(V[:, 0] / .018) ** 2) * sst(.060, .125, V[:, 1])
        if dent: q = np.exp(-(((a - dent[0] + math.pi) % TAU - math.pi) / .55) ** 2) * np.exp(-((V[:, 1] - .082) / .036) ** 2); V = V * (1 - .30 * q * dent[1])[:, None] ** vec([1, 0, 1])
        return V
    V = beaten(T, S, W, 22, shape=shape, bone=bone); rim = V[23:23 + 23]; T.add(tube(W(rim), .0052 * k, 5, False), RIM, bone=bone); rivets(T, W([[math.sin(a) * .1075 * .95, .039, math.cos(a) * .1075 * 1.12] for a in np.linspace(0, TAU, 11)[:-1]]), .0062 * k, bone)
    c = W([[0, .07, 0]])[0]; [rusty(T, W([[math.sin(a) * r, y, math.cos(a) * r]])[0], s * k, k=m) for a, r, y, s, m in ((.5, .10, .07, .040, .6), (2.5, .09, .09, .050, .7), (4.1, .15, .005, .045, .75), (5.4, .10, .05, .035, .6), (1.4, .16, .0, .040, .7), (3.3, .05, .13, .035, .5))]
    if strap: [T.add(tube(spline([W([[s * .092, .012, .030]])[0], p(s * .084, -.030, .045), p(s * .060, -.088, .060), p(s * .012, -.116, .078)], 3), .0068 * k, 4, flat=.4), HIDE, bone=bone) for s in (-1, 1)]
    return W, R
def skullcap(T, p, k=1., tilt=(0, 0, 0), at_=(0, .044, -.006), bone='head', nose=True, tall=1., stuff=IRON, bands=True, ears=True):
    """A cap of four plates in a cross of iron, with a bar down over the nose: older than the house, and worn out by better men."""
    W, R = face_frame(p, at_, tilt, k); h = .112 * tall; S = [(.100, -.016), (.1035, -.012), (.1035, .006), (.1015, .022), (.095, .052 * tall), (.075, .084 * tall), (.042, .105 * tall), (.012, h), (.001, h + .001)]; beaten(T, S, W, 20, bone=bone, stuff=stuff)
    f = lambda a, t: (lambda y: [math.sin(a) * (r := np.interp(y, [s[1] for s in S[2:]], [s[0] for s in S[2:]]) + .0035) * .95, y + .003 * t, math.cos(a) * r * 1.12])(.006 + (h - .006) * t)
    if bands:
        T.add(tube(W([f(a, 0) for a in np.linspace(0, TAU, 21)]), .0125 * k, 5, False, flat=.42), RIM, bone=bone); [T.add(tube(W([f(a, t) for t in (0, .25, .5, .75, 1.)] + [f(a + math.pi, t) for t in (.75, .5, .25, 0)]), .0100 * k, 4, False, flat=.45), RIM, bone=bone) for a in (0, math.pi / 2)]; rivets(T, W([f(a, t) for a in (0, math.pi / 2, math.pi, -math.pi / 2) for t in (.02, .42, .74)] + [f(a, .02) for a in (.8, -.8, 2.3, -2.3)]), .0058 * k, bone)
    if nose: P = [W([[0, .008, .117]])[0], p(0, .006, .112), p(0, -.028, .128)]; T.add(tube(spline(P, 2), vec([.0115, .0110, .0105, .0125, .0135]) * k, 5, flat=.42), RIM, bone=bone)
    if ears:
        for s in (-1, 1):
            Q = vec([p(s * x, y, z) for y, zz, x in ((.030, (-.030, .0, .036), .098), (-.020, (-.034, .004, .046), .099), (-.066, (-.018, .010, .046), .092), (-.092, (.004, .020, .036), .080)) for z in zz]); F = grid(None, 2, 3); c = np.cross(Q[F[0, 1]] - Q[F[0, 0]], Q[F[0, 2]] - Q[F[0, 0]]); T.add(cloth(Q, F if c @ (Q[0] - p(0, 0, 0)) > 0 else F[:, ::-1], None, .003 * k), stuff, bone=bone); rusty(T, p(s * .1, -.04, .01), .03 * k)
    [rusty(T, W([[math.sin(a) * r, y, math.cos(a) * r]])[0], s * k, k=m) for a, r, y, s, m in ((.9, .09, .05, .040, .6), (2.8, .08, .07, .045, .7), (4.4, .09, .03, .040, .7), (5.6, .06, .09, .035, .6))]; return W, R
def coif(T, p, hk, at, k, stuff='barr_mail', open_=(.060, .070), low=.105, tris=760, seed=1, wide=1., drop=-.028):
    """Mail drawn over head and throat, the face in an oval of it, its hem lying on the shoulders. Of cloth it is a hood."""
    n = at['neck']; W, R = face_frame(p, (0, 0, 0)); X = R.T; C = Clay(.0056); C.on('head'); C.egg(p(0, .020, -.010), vec([.096, .110, .114]) * hk, X, .018); C.cap(p(0, -.050, .004), p(0, -.098, .012), .078 * hk, .078 * hk, .030); C.on('neck'); C.cap(p(0, -.095, -.006), n + vec([0, .008, .0]) * k, .084 * hk, .100 * k * wide, .030); C.on('chest'); C.cap(n + vec([0, -.002, -.004]) * k, n + vec([0, -low, -.010]) * k, .108 * k * wide, .172 * k * wide, .040, flat=((0, 0, 1), .80))
    C.on('head'); C.cap(p(0, .004, .046), p(0, .000, .30), open_[0] * hk, (open_[0] + .012) * hk, .012, -1); C.cap(p(0, drop - .030, .046), p(0, drop - .030, .30), open_[1] * .80 * hk, open_[1] * hk, .012, -1)
    V, F, N = C.skin(lambda V, N: .0045 * nz(V * [1, .45, 1], 11, seed) - .0050 * np.abs(nz(V * [1, .35, 1], 9, seed + 2))); v, f = fewer(V, F, tris); T.add((v, f, None), stuff, bone='*', fine=(V, N), W=C.weights(v, .020)); T.P[-1]['full'] = (V, F); T.spot(p(0, -.02, .040), .060 * hk, (.030, .026, .026), .45, .9); return v, f


# ------------------------------------------------------------------------------------------------ for the trunk
def mantle(T, at, k, part=-1, stuff='barr_hood', low=.20, off=.012, flare=.026, torn=.30, seed=1, front=.8, lining='barr_inside', hem_=True):
    """A short cape over the shoulders, cut out of whatever he has on and laid a finger's breadth over it: so it can neither sink into it nor stand off. part: which of the parts on him it lies on."""
    P = T.P[part]; V, F = P['V'], P['F']; n = at['neck']; N = normals(V, F); a = np.arctan2(V[:, 0], V[:, 2] - n[2]); d = (n[1] + .03 * k - V[:, 1]) / k; L = low * (front + (1 - front) * (.5 - .5 * np.cos(a))) * (1 - torn * np.abs(nz(np.column_stack([np.cos(a) * 1.9, np.sin(a) * 1.9, a * 0 + seed]), 1.6, seed)) - torn * .35 * (.5 + .5 * np.sin(a * 13 + seed))); t = np.clip(d / low, 0, 1); keep = (d < L) | (np.hypot(V[:, 0], V[:, 2] - n[2]) < .10 * k)
    X = V + N * (off + flare * t ** 2)[:, None] * k; u, f = hem(X, F, keep); x = X[u]; w = None if P['W'] is None else P['W'][u]; T.add((x, f, None), stuff, bone='*', W=w, fine=(x, normals(x, f))); T.add((x - normals(x, f) * .006 * k, f[:, ::-1], None), lining, bone='*', W=w); return x, f
def skirt(T, at, body, stuff='barr_quilt', seed=1, long=.48, torn=.20, flare=1.20, tris=1300, gap=(.015, .075), off=.014, lining='barr_inside', **o):
    """The coat below the belt: it closes in front, is slit behind, and was never cut away for anybody's breeches."""
    n0 = len(T.P); L = tails(T, at, body, stuff, lining, seed=seed, long=long, gap=gap, flare=flare, torn=torn, off=off, tris=tris, turned=0., split=.06, **o); [P.update(hang=True) for P in T.P[n0:]]; return L
def tabard(T, at, body, stuff='barr_tabard', seed=1, wide=.165, long=.46, torn=.34, sides=(1, -1), tris=1000, off=.010, flare=.05, waist=None, lining='barr_inside', neck=.098, no='17', mark=(.50, .47, .40), h=.115, y_no=0., rows=(6, 11, 9), cols=12, back_no=False):
    """A strip of the house's cloth before and behind, as wide as the breast, open at both sides, over the shoulders in one piece. It lies on whatever he has on; from the hip it hangs."""
    g = np.random.default_rng(seed); k = at['neck'][1] / 1.56; v0, f0, _ = many([(v, f, None) for v, f in body]); tree = on(v0, f0).tree; n = at['neck']; hp = at['hips']; yw = (hp[1] + at['spine'][1]) / 2 if waist is None else waist; r1, r2, r3 = rows; out = []; ySh = at['armL'][1]
    def hit(o, d): q = tree.ray_cast(Vector(o), Vector(d)); return None if q[0] is None else vec(q[0])
    for sd in sides:
        X, Q = [], []; zc = (at['chest'][2] + n[2]) / 2; yc = ySh - .10 * k
        for i in range(cols + 1):
            u = i / cols * 2 - 1; x = u * wide * k; col = []
            for j in range(r1 + 1):                                        # over the shoulder: round from straight above to straight ahead
                a = math.pi / 2 * (1 - j / r1); d = vec([0, math.sin(a), math.cos(a) * sd]); c = vec([x, yc, zc]); q = hit(c + d * .9, -d); q = c + d * .10 * k if q is None else q; col.append(q + d * off * k)
            for j in range(1, r2 + 1): t = j / r2; y = yc + (yw - yc) * t; q = hit(vec([x, y, hp[2] + sd * 1.2]), vec([0, 0, -sd])); z = (q[2] if q is not None else zc + sd * .08 * k) + sd * (off * (1 - .75 * sst(.62, 1., t))) * k; col.append(vec([x * (1 - .10 * sst(.5, 1., t)), y, z]))
            z0 = col[-1][2]; most = z0
            for j in range(1, r3 + 1): t = j / r3; y = yw - long * k * t; q = hit(vec([x, max(y, hp[1] - .34 * k), hp[2] + sd * 1.2]), vec([0, 0, -sd])); z = (q[2] + sd * off * k) if q is not None else most; z = z + sd * (flare * t * k + .012 * k * math.sin(u * 7 + seed + sd) * t); most = z if (z - most) * sd > 0 else most; col.append(vec([x * (.90 + .16 * t), y, most]))
            X.append(col); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(vec(col), axis=0), axis=1))]; Q.append(np.column_stack([np.full(len(col), x), s]))
        m = r1 + r2 + r3; X = vec(X).transpose(1, 0, 2); Q = vec(Q).transpose(1, 0, 2); z = X[..., 2] * sd
        for _ in range(3): z[r1:r1 + r2, 1:-1] = np.maximum(z[r1:r1 + r2, 1:-1], (z[r1:r1 + r2, :-2] + z[r1:r1 + r2, 2:]) / 2 - .001)          # it spans from one high place to the next
        X[..., 2] = z * sd; X, Q = X.reshape(-1, 3), Q.reshape(-1, 2); F = grid(None, cols, m); row = np.repeat(np.arange(m + 1), cols + 1); cu = np.tile(np.arange(cols + 1), m + 1) / cols; t = np.clip((row - r1 - r2) / r3, 0, 1)
        W = fall(X, F, np.where(row <= r1 + r2, 1., .22 - .16 * t), [], 16, stiff=8, heavy=.25, bend=.30); W[row <= r1 + r2] = X[row <= r1 + r2]; e = 1 - torn * (.35 + .65 * nz(np.column_stack([cu * 5, cu * 0, cu * 0 + seed + sd]), 1.5, seed)) * (.30 + .70 * np.sin(cu * 19 + seed * 1.7 + sd) ** 2); ring = np.hypot(W[:, 0], (W[:, 2] - n[2]) * .95); thr = ~((ring < neck * k) & (W[:, 1] > ySh - .13 * k) & (row <= r1 + 2)); side = np.abs(cu * 2 - 1) + .10 * nz(np.column_stack([row * .45, cu * 0 + sd, cu * 0]), 1.2, seed + 4) * (row > r1) < 1.04
        u_, f = hem(W, F, (t <= np.maximum(e, .25)) & thr & side); v, uv = W[u_], Q[u_]; nn = normals(v, f); f = f if (nn[:, 2] * sd).sum() > 0 else f[:, ::-1]; nn = normals(v, f); a, b = thin(v, f, tris // (2 * len(sides))); from mathutils.kdtree import KDTree; K = KDTree(len(v)); [K.insert(Vector(q), i) for i, q in enumerate(v)]; K.balance(); uv = uv[[K.find(Vector(q))[1] for q in a]]
        names = list(IN.TREE); w = np.zeros((len(a), len(names))); y = a[:, 1]; cs, sh = sst(at['spine'][1] - .02 * k, at['chest'][1] - .02 * k, y), sst(yw - .05 * k, yw + .05 * k, y); low = sst(yw - .04 * k, yw - .26 * k, y) * .62; L = sst(-.05 * k, .05 * k, a[:, 0]); w[:, names.index('chest')] = cs; w[:, names.index('spine')] = (1 - cs) * sh; w[:, names.index('hips')] = (1 - cs) * (1 - sh) * (1 - low); w[:, names.index('thighL')] = (1 - cs) * (1 - sh) * low * L; w[:, names.index('thighR')] = (1 - cs) * (1 - sh) * low * (1 - L)
        for V_, F_, s_ in ((a, b, stuff), (a - normals(a, b) * .006 * k, b[:, ::-1], lining)): T.add((V_, F_, uv), s_, bone='*', fine=(v, nn) if s_ == stuff else None, W=w); T.P[-1]['hang'] = .8 * sst(yw - .02 * k, yw - .20 * k, V_[:, 1])
        out.append((v, f))
        if no and (sd > 0 or back_no): ask = on(v, f); q = ask(vec([0, at['chest'][1] + (y_no - .005) * k, zc + sd * .6]))[0]; cut_number(T, ask, q, no, h * k, mark, .0120 * k, (sd, 0, 0))
        for i in range(0, cols + 1, 1): q = W[(m - 1) * (cols + 1) + i]; T.spot(q - UP * .02 * k, .062 * k, (.085, .074, .062), .34, .95)          # the hem has been through everything
    return out
def belt(T, at, parts, y=None, w=.021, stuff=HIDE, tilt=(.03, 1, .05), tail=.20, pouch=True, buckle=True, seed=0, off=.016):
    """One belt, drawn tight over all of it, an iron ring for a buckle, the end hanging down; a purse or a pouch behind the hip."""
    k = at['neck'][1] / 1.56; v, f, _ = many([(a, b, None) for a, b in parts]); c = (at['hips'] + at['spine']) / 2 if y is None else at['hips'] * [1, 0, 1] + [0, y, 0]; T.girdle([(v, f)], c, tilt, 1.03, w * k, .1, stuff=stuff, flat=.30, n=28); ask = on(v, f); h = ask.tree.ray_cast(Vector((.012 * k, c[1], c[2] + .9)), Vector((0, 0, -1))); q, n = (vec(h[0]), vec(h[1])) if h[0] is not None else ask(c + [0, 0, .5]); q = q + vec([0, 0, 1]) * off * k
    if buckle: T.add(tube([q + vec([math.cos(a) * .030, math.sin(a) * .030, .006]) * k for a in np.linspace(0, TAU, 11)], .0062 * k, 5, False), RIM, bone='hips>spine'); T.add(tube([q + vec([-.028, 0, .010]) * k, q + vec([.030, 0, .012]) * k], .0045 * k, 4), RIM, bone='hips>spine')
    if tail: P = [q + vec(e) * k for e in ((.026, -.004, .006), (.040, -.050, .014), (.046, -tail * .6, .012), (.040, -tail, .006))]; T.add(tube(spline(P, 2), vec([.018, .018, .018, .017, .016, .014, .006]) * k, 4, flat=.26), stuff, bone='hips')
    if pouch: low = many([(a, b, None) for a, b in parts[1:] or parts]); q, n = on(low[0], low[1])(vec([.9, c[1] - .07 * k, c[2] - .35])); n = unit(n * [1, 0, 1]); C = Clay(.006); o = q + n * .030 * k; C.on('hips'); C.egg(o - UP * .020 * k, vec([.052, .060, .034]) * k, vec([unit(np.cross(UP, n)), UP, n]), .01); C.egg(o + UP * .026 * k + n * .008 * k, vec([.056, .024, .036]) * k, vec([unit(np.cross(UP, n)), UP, n]), .006); V, F, N = C.skin(lambda V, N: .003 * nz(V, 22, 3)); a, b = fewer(V, F, 130); T.add((a, b, None), stuff, bone='hips', fine=(V, N)); T.add(lump(.010 * k, T.g, o + n * .040 * k + UP * .004 * k, 0, 1), RIM, bone='hips')
    return q
def baldric(T, V, F, at, side=1, w=.046, stuff=HIDE):
    """A strap from one shoulder to the other hip, once round him."""
    k = at['neck'][1] / 1.56; c, n, h, s = at['chest'], at['neck'], at['hips'], at['spine']; q = side; S = at['arm' + ('L' if q > 0 else 'R')] * [.62, 1, 1] + vec([0, .07, -.02]) * k
    for z in (1, -1): band(T, V, F, [S, n * [0, .955, 0] + vec([.105 * q, 0, .09 * k * z]), c + vec([.055 * q, .05, .22 * z]) * k, s + vec([-.045 * q, .05, .22 * z]) * k, h + vec([-.155 * q, .06, .10 * z]) * k, h + vec([-.17 * q, .03, -.02]) * k], w * k, .006 * k, stuff, off=.005 * k, k=4)
def spaulder(T, at, q, k=1., n=3, size=1., stuff=IRON, rim=RIM, leather=True):
    """Plates on a shoulder, one under the other, each with a rolled edge; the strap that holds them goes round the arm."""
    a, e = at['arm' + q], at['fore' + q]; d = unit(e - a); u = unit(UP - d * d[1]); x = np.cross(u, d); g = T.g; s = k * size
    for i, (t, r, w) in list(enumerate(((.108, .092, .060), (.064, .105, .062), (.006, .118, .078))))[3 - n:]:
        nick = 1 + .05 * g.normal(0, 1, 11); A = np.linspace(-1.70, 1.70, 11); rows = ((-.5, .80 if i == 2 else .95), (-.1, 1.0), (.30, 1.03), (.5, 1.07)); V = vec([a + d * (t + w * m) * s + (u * math.cos(z) + x * math.sin(z) * 1.05) * r * h_ * s * (nick[j] if m > .2 else 1) for m, h_ in rows for j, z in enumerate(A)]); F = outward(V, grid(None, 10, 3), a + d * t * s - u * .02); T.add(cloth(V, F, None, .0025 * s), stuff, bone='chest>arm' + q if i == 2 else 'arm' + q); E = V[-11:]; T.add(tube(E, .0058 * s, 4), rim, bone='chest>arm' + q if i == 2 else 'arm' + q); rivets(T, [V[22 + j] + (V[22 + j] - a - d * t * s) * .03 for j in (2, 5, 8)], .0070 * s, 'arm' + q, rim); rusty(T, V[13 + int(g.integers(0, 6))], .040 * s, k=.75)
    if leather: c = a + d * .125 * s; T.add(tube([c + (u * math.cos(z) + x * math.sin(z)) * .066 * k for z in np.linspace(0, TAU, 13)], .010 * k, 4, False, flat=.4), HIDE, bone='arm' + q)
def bracer(T, at, sides='LR', r=.049, k=1., stuff=HIDE, lo=.40, hi=.93, straps=3):
    """Leather round the forearm, laced; the wrist of the sleeve comes out of it, so that no hand begins in a hole."""
    for q in sides:
        e, h = at['fore' + q], at['hand' + q]; d = unit(h - e); L = np.linalg.norm(h - e); z = lambda t: e + d * L * t; T.pipe([z(lo), z(lo + .03), z((lo + hi) / 2), z(hi - .03), z(hi)], vec([r * 1.20, r * 1.24, r * 1.10, r * .98, r * .95]) * k, 12, stuff=stuff, bone='fore' + q, deep=.03, shape=lambda a, i: 1 + .025 * math.cos(3 * a + i)); T.add(tube([z(hi - .10), z(hi), z(1.03)], vec([r * .90, r * .84, .036]) * k, 11), 'barr_quilt', bone='fore' + q); b = basis(d)
        for t in np.linspace(lo + .09, hi - .08, straps): rr = np.interp(t, [lo, hi], [r * 1.25, r * 1.03]) * k; T.add(tube([z(t) + (b[1] * math.cos(a) + b[2] * math.sin(a)) * rr for a in np.linspace(0, TAU, 13)], .0070 * k, 4, False, flat=.5), 'barr_quilt2', bone='fore' + q)
def gorget(T, at, k=1., r=.082, stuff='barr_quilt', h=.050, n=3):
    """The standing collar of a quilted coat: rolls of padding one on the other."""
    c = at['neck']; [T.add(tube([c + vec([math.sin(a) * (r * 1.16 - .012 * i), -.022 + .024 * i, math.cos(a) * (r * 1.10 - .010 * i) + .010 * i]) * k for a in np.linspace(.20, TAU - .20, 15)], (.018 - .002 * i) * k, 6), stuff, bone='neck') for i in range(n)]


# ------------------------------------------------------------------------------------------------ for the legs
def wound_legs(T, at, k=1., sides='LR', stuff='barr_wrap', r=(.066, .060, .049), turns=8, top=.90, seed=1, tall=.10, toe=.048, shoe_='barr_bootleg', tris=440, boot=.050, tail=True):
    """Low shoes, and rags wound from the ankle to under the knee as everybody did who had no boots: every turn lies on the one below it, and no two are as wide."""
    for q in sides:
        shoe(T, at, q, stuff=shoe_, tall=tall, r=boot, toe=toe, k=k, tris=tris, seed=seed, heel=.012); h, e = at['foot' + q], at['shin' + q]; d = unit(e - h); L = np.linalg.norm(e - h); g = np.random.default_rng(seed + (q == 'R')); m = 21; T_ = np.linspace(.13, top, m); cut = np.sort(g.uniform(-.25, .25, turns + 2)); saw = lambda x: ((x + .30 * math.sin(x * 2.3 + seed)) % 1) ** .8
        t = tube([h + d * L * x for x in T_], [np.interp(x, [.13, .6, top], [r[2], r[1], r[0]]) * k for x in T_], 11, False, shape=lambda a, i: .955 + .10 * saw(T_[i] / top * turns + (a / TAU) * (1 if q == 'L' else -1)) + .02 * math.cos(2 * a + .6)); c = h + d * L * .5; T.add((t[0], outward(t[0], t[1], c), t[2]), stuff, bone='shin' + q); T.spot(h + d * L * (top - .02), r[0] * .80 * k, (.030, .024, .022), 1, .98, h + d * L * (top + .03))
        y = h + d * L * (top - .035); b = basis(d); T.add(tube([y + (b[1] * math.cos(a) + b[2] * math.sin(a)) * (r[0] * 1.06) * k for a in np.linspace(0, TAU, 13)], .0088 * k, 4, False), HIDE, bone='shin' + q); o = vec([1. if q == 'L' else -1., 0, .2])
        if tail: z = y + unit(o - d * (o @ d)) * r[0] * 1.08 * k; [T.add(tube(spline([z, z + vec([o[0] * .020, -.03, .01 + .012 * j]) * k, z + vec([o[0] * .014, -.09 - .03 * j, .012 * j]) * k], 2), vec([.0075, .010, .010, .009, .003]) * k, 4, flat=.3), HIDE, bone='shin' + q) for j in (0, 1)]
        T.spot(h + d * .03, .080 * k, (.085, .070, .056), .45, .95, h + d * L * .20)
def greave(T, at, q, k=1., stuff=IRON, r=(.070, .060), knee=True):
    """A plate before the shin, and a cup for the knee on it; two straps behind."""
    h, e = at['foot' + q], at['shin' + q]; d = unit(e - h); L = np.linalg.norm(e - h); b = basis(d); f = b[1] if b[1][2] > 0 else -b[1]; f = unit(vec([0, 0, 1.]) - d * d[2]); x = np.cross(d, f); A = np.linspace(-1.25, 1.25, 9); V = vec([h + d * L * t + (f * math.cos(a) * 1.10 + x * math.sin(a)) * np.interp(t, [.18, .9], [r[1], r[0]]) * k + f * .010 * k * math.exp(-(a / .25) ** 2) for t in (.20, .24, .50, .78, .84) for a in A]); F = outward(V, grid(None, 8, 4), h + d * L * .5 - f * .05); T.add(cloth(V, F, None, .0025 * k), stuff, bone='shin' + q); [T.add(tube(V[i * 9:i * 9 + 9], .0055 * k, 4), RIM, bone='shin' + q) for i in (0, 4)]; [T.add(tube([h + d * L * t + (f * math.cos(a) + x * math.sin(a)) * .068 * k for a in np.linspace(1.1, TAU - 1.1, 9)], .0090 * k, 4, flat=.4), HIDE, bone='shin' + q) for t in (.32, .72)]; rusty(T, V[20], .045 * k, d=-d, L=.09)
    if knee: c = e + f * .050 * k; C = [(.001, .034), (.030, .029), (.050, .012), (.056, -.004)]; v, fc, u = lathe(C, 11); R = vec([x, d, f]); v = v[:, [0, 2, 1]] * k; w = v @ R + c; T.add(cloth(w, outward(w, fc, e - f * .05), None, .002 * k), stuff, bone='thigh>shin'.replace('>', q + '>') + q); T.add(tube(w[-12:], .0050 * k, 4, False), RIM, bone='thigh' + q + '>shin' + q)


# ------------------------------------------------------------------------------------------------ for the hands, and for the back
def leaf(T, o, d, x, l, w, t, bone, stuff='barr_steel'):
    """A blade like a leaf, with a ridge: o its root, d which way, x across."""
    x = unit(x - d * (x @ d)); n = np.cross(x, d); S = ((0, .22, .9), (.16, .80, 1.), (.34, 1., .9), (.66, .66, .7), (1., .0, .0)); V = vec([o + d * l * s + (x * a * w * b + n * c * t * h) for s, b, h in S for a, c in ((1, 0), (0, 1), (-1, 0), (0, -1))]); F = vec([f for i in range(4) for j in range(4) for a, b in ((i * 4 + j, i * 4 + (j + 1) % 4),) for f in ((a, b, a + 4), (b, b + 4, a + 4))]); F = outward(V, F, o + d * l * .4); T.add((V, F, None), stuff, bone=bone); return o + d * l
def spear(T, a, b, up=UP, bone='handR', k=1., head=.36, r=.0165, stuff='barr_shaft', lugs=True, w=.034):
    """A boar spear: ash, an iron shoe, a socket with two lugs so that what is on it stays where it is, a leaf as long as a forearm. a: the shoe, b: the point."""
    a, b = vec(a, float), vec(b, float); d = unit(b - a); L = np.linalg.norm(b - a); u = unit(vec(up, float) - d * (vec(up, float) @ d)); s = np.cross(u, d); e = b - d * head * k; g = T.g; P = [a + d * .05, a + d * L * .25 + s * .004, a + d * L * .5 - s * .003, e - d * .04]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 10), [0, .5, 1], [r * 1.05, r * 1.1, r * .92]) * k, 7, shape=lambda q, i: 1 + .05 * math.cos(2 * q + i * 1.7)), stuff, bone=bone)
    T.add(tube([a, a + d * .012, a + d * .05, a + d * .12], vec([.004, .017, .0205, .0195]) * k, 7), 'barr_iron', bone=bone); T.add(tube([e - d * .135 * k, e - d * .05 * k, e + d * .015 * k], vec([.0205, .0180, .0125]) * k, 8), 'barr_iron', bone=bone); leaf(T, e, d, s, head * k, w * k, .0085 * k, bone)
    if lugs: [T.add(tube([e - d * .030 * k, e - d * .024 * k + s * z * .030 * k, e - d * .010 * k + s * z * .058 * k], vec([.0115, .0100, .0045]) * k, 5), 'barr_iron', bone=bone) for z in (-1, 1)]
    [rusty(T, e - d * t * k, .030 * k, k=.8) for t in (.02, .09)]; T.coil(e - d * .175 * k, d, r * 1.06 * k, 4, .0060 * k, bone=bone, stuff='barr_wrap'); return d, u, e
def shield(T, o, n, up=UP, h=.60, w=.44, k=1., bone='chest', no='17', stuff='barr_planks', bend=.055, mark=(.42, .39, .33), seed=1, boss=True, hurt=True):
    """Boards, hide over half of them, an iron rim, a boss; the number cut into it. o: its middle, n: which way its face looks."""
    n = unit(n); up = unit(vec(up, float) - n * (vec(up, float) @ n)); x = np.cross(up, n); g = np.random.default_rng(seed); nu, nv = 10, 10; half = lambda v: w / 2 * (1 if v < .34 else math.sqrt(max(0, 1 - ((v - .34) / .665) ** 2.1))); P = []
    for j in range(nv + 1):
        for i in range(nu + 1): v, u = j / nv, i / nu * 2 - 1; a = half(v) * u; P.append(vec(o) + (x * a + up * h * (.42 - v) + n * (bend * (1 - (a / (w / 2)) ** 2) - bend * .5 - .02 * v * v)) * k)
    P = vec(P); F = grid(None, nu, nv); F = F if np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]) @ n > 0 else F[:, ::-1]; U = np.column_stack([(P - o) @ x, (P - o) @ up]); T.add((P, F, U), stuff, bone=bone); T.add((P - n * .016 * k, F[:, ::-1], U), stuff, bone=bone)
    E = [P[i] for i in range(nu + 1)] + [P[j * (nu + 1) + nu] for j in range(1, nv + 1)] + [P[j * (nu + 1)] for j in range(nv - 1, -1, -1)]; T.add(tube([q - n * .008 * k for q in E], .0135 * k, 5, False, flat=.9), IRON, bone=bone); m = P[4 * (nu + 1) + nu // 2]
    for j in range(1, 5): q = P[1 * (nu + 1) + j * 2] if j < 5 else 0; T.add(lump(.009 * k, g, q + n * .004, 0, 1), RIM, bone=bone); rusty(T, q + n * .004, .022 * k, d=-up, L=.08 * k)
    for i in (-3, -1, 1, 3): T.spot(P[nu // 2 + i] + n * .002, .0034 * k, (.022, .018, .016), .8, .95, P[7 * (nu + 1) + nu // 2 + i] + n * .002)          # between the boards
    if boss: c = P[3 * (nu + 1) + nu // 2]; v, f, _ = lathe([(.001, .040), (.030, .036), (.052, .016), (.072, .004), (.078, -.002)], 12); R = vec([x, n, -up]); q = (v * k) @ R + c; T.add((q, outward(q, f, c - n * .05), None), IRON, bone=bone); rivets(T, [c + (x * math.cos(a) + up * math.sin(a)) * .066 * k + n * .006 for a in np.linspace(0, TAU, 7)[:-1]], .0065 * k, bone)
    if no:                                                                 # cut letter by letter, for the board bends away under them
        from barracks import ROMAN; s = ROMAN.get(no, no); hh = .125; c0 = P[6 * (nu + 1) + nu // 2]; wd = [hh * .56 * (.36 if c == 'I' else 1) for c in s]; gp = hh * .17; x0 = -(sum(wd) + gp * (len(s) - 1)) / 2
        for c, l in zip(s, wd): a = x0 + l / 2; number(T, c, c0 + (x * a - n * bend * (a / (w / 2)) ** 2) * k + n * .003, hh * k, mark, .0125 * k, x - n * 2 * bend * a / (w / 2) ** 2, up); x0 += l + gp
    if hurt:                                                               # what was stopped by it
        for a, b, l in ((-.26, .16, .16), (.30, -.05, .12), (.12, .30, .10)): q = o + (x * a * w + up * b * h + n * bend * .5) * k; e = unit(x * g.normal(0, 1) + up * g.normal(0, 1)); T.spot(q - e * l * .5 * k, .0075 * k, (.016, .013, .012), .95, .95, q + e * l * .5 * k)
    return P
