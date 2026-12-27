"""The Bellfounder's Yard: its walls, the great bell half out of its mould, and what stands about where bells are cast with somebody in them. (atelier.py has the words; bellfounders_yard_folk.py has the people.)"""
from atelier import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
A3 = lambda *p: np.array(p, float)
GREEN, PALE, SOOT, GORE, RUN = (.21, .40, .31), (.46, .66, .54), (.030, .028, .026), (.17, .014, .010), (.62, .40, .13)
# ------------------------------------------------------------------------------------------------ the words of this yard
BELL = [(.90, .0), (.955, -.012), (1.0, .02), (1.005, .075), (.965, .125), (.885, .245), (.795, .42), (.715, .66), (.655, .92), (.612, 1.14), (.585, 1.30), (.560, 1.385), (.500, 1.455), (.36, 1.495), (.001, 1.505)]
BORE = [(.001, 1.40), (.40, 1.385), (.50, 1.28), (.555, 1.05), (.60, .80), (.665, .55), (.745, .34), (.83, .17), (.90, .0)]
def ringed(P, at_, up_, w=.030):
    """A moulding round a bell: a raised band at that height of the outline."""
    out = []
    for (r0, y0), (r1, y1) in zip(P[:-1], P[1:]):
        out.append((r0, y0))
        for y in sorted(at_):
            if min(y0, y1) + w < y < max(y0, y1) - w: f = lambda q: r0 + (r1 - r0) * (q - y0) / (y1 - y0); out += [(f(y - w), y - w), (f(y - w * .5) + up_, y - w * .5), (f(y + w * .5) + up_, y + w * .5), (f(y + w), y + w)]
    return out + [P[-1]]
def bell(T, c, R, H=1.0, rot=(0, 0, 0), stuff='patina', bone=None, n=22, bands=(.20, .56, 1.22), clap=True, crown=True, inside='bellin', shape=None, cut=None, clapper='oldbronze', swing=0.):
    """A bell. c: the middle of its mouth, R: how wide the mouth is (radius), H: how tall for its width. rot turns it about the mouth. shape(V) bends the metal; cut(V) says which of its points are still there. Gives back q(x, y, z): a place in the bell's own measure (mouth radius 1) out in the world."""
    M = turn(rot); q = lambda *p: (np.array(p, float) * [1, H, 1] * R) @ M.T + np.array(c, float); g = T.g
    for P, s in ((ringed(BELL, bands, .022), stuff), (BORE, inside)):
        V, F, _ = lathe(P, n); V = V if shape is None else shape(V)
        if cut is not None: V, F = hem(V, F, cut(V))[:1][0] if False else (lambda u, f: (V[u], f))(*hem(V, F, cut(V)))
        T.add((q(*V.T).reshape(-1, 3) if False else (V * [1, H, 1] * R) @ M.T + np.array(c, float), F, None), s, bone=bone)
    if crown:                                                              # the crown: six loops of bronze and what goes through them
        for k in range(3): a = k * math.pi / 3; d = A3(math.sin(a), 0, math.cos(a)); T.add(tube([q(*(d * .30 + UP * 1.47)), q(*(d * .29 + UP * 1.66)), q(*(d * .15 + UP * 1.80)), q(*(d * -.15 + UP * 1.80)), q(*(d * -.29 + UP * 1.66)), q(*(d * -.30 + UP * 1.47))], .052 * R, 6), stuff, bone=bone)
        T.add(tube([q(0, 1.48, 0), q(0, 1.84, 0)], .075 * R, 7), stuff, bone=bone)
    if clap: d = A3(math.sin(swing), -math.cos(swing), 0); o = A3(0, 1.36, 0); T.add(tube([q(*(o + d * t)) for t in (0, .5, 1.02, 1.12, 1.24, 1.38, 1.46, 1.62)], np.array([.030, .034, .045, .10, .135, .10, .040, .036]) * R, 8), clapper, bone=bone)
    return q
def grasp(T, p, d, up, k=1., stuff='flesh', bone=None, curl=.8, arm_=.30, thumb=1, tris=300, r=.040, sleeve=None):
    """A hand that has hold of something, and the arm it is on. p: the wrist; d: the way the fingers go; up: the back of the hand."""
    d = unit(d); s = unit(np.cross(d, up)); u = np.cross(s, d); g = T.g; R = np.array([s, u, d]).T; q = lambda *a: np.array(a) @ R.T * k + np.array(p, float); L = []
    e = np.array(p, float) - d * arm_ * k; L.append(tube([e, (e + p) / 2 + u * .006 * k, q(0, 0, -.02), q(0, 0, .02)], [r * 1.15 * k, r * 1.05 * k, .027 * k, .029 * k], 8)); L.append(put(lump((.044 * k, .018 * k, .052 * k), g, (0, 0, 0), .05, 2))); L[-1] = (L[-1][0] @ R.T + q(0, 0, .060), L[-1][1])
    for i in range(4): x = (i - 1.5) * .024; c = curl * g.uniform(.8, 1.15); a = [q(x, 0, .095), q(x * 1.12, -.016 * c, .138), q(x * 1.14, -.052 * c, .150 + .02 * (1 - c)), q(x * 1.1, -.080 * c, .132 + .05 * (1 - c))]; L.append(tube(a, np.array([.0135, .0125, .0110, .0085]) * k, 6))
    L.append(tube([q(-.040 * thumb, -.004, .035), q(-.066 * thumb, -.018, .070), q(-.060 * thumb, -.042 * curl, .100)], np.array([.0155, .0135, .0095]) * k, 6)); m, f = meld([(a[0], a[1]) for a in L], .0095 * k, 2, tris, None, lambda V, N: .0022 * k * nz(V / k, 38, 3)); T.add(m, stuff, bone=bone, fine=f); return e
def slab(T, x0, x1, y0, y1, z=0., stuff='yardbrick', nu=8, nv=8, amp=.012, d=.30, top=None, hole=None, seed=3):
    """A piece of wall: its face, its two ends and its top. top(x): where it stops; hole(x, y) -> how far the face stands back there."""
    X, Y = np.linspace(x0, x1, nu + 1), np.linspace(0, 1, nv + 1); V = np.array([(x, y0 + (((y1 if top is None else top(x)) - y0) * y), z) for y in Y for x in X]); V[:, 2] += amp * nz(V, 1.7, seed) - (0 if hole is None else np.array([hole(a, b) for a, b, _ in V])); F = grid(None, nu, nv); T.add((V, F, None), stuff); E = lambda i: V[i]
    L = [np.arange(nv + 1) * (nu + 1), nv * (nu + 1) + np.arange(nu + 1), (np.arange(nv + 1) * (nu + 1) + nu)[::-1]]
    for e in L: a = V[e]; b = a - [0, 0, d]; m = len(a); T.add((np.vstack([b, a]), grid(None, m - 1, 1), None), stuff)
    return on(V, F)
def bricks(T, P, stuff='yardbrick', s=(.24, .075, .115), turn_=8, k=5):
    """Loose bricks: k of them are made, all others are those again."""
    n0 = len(T.P); g = T.g
    for i, (p, ry) in enumerate(P):
        rot = (g.uniform(-turn_, turn_), ry + g.uniform(-turn_, turn_), g.uniform(-turn_, turn_))
        if i < k: V, F, U = beam((-s[0] / 2, 0, 0), (s[0] / 2, 0, 0), s[2], s[1], g, bow=0, nick=.004, seg=9, twist=0); T.add(put((V, F, U), p, rot), stuff); T.P[-1].update(b0=np.array(p, float), rot=rot)
        else: j = n0 + i % k; b = T.P[j]; R = turn(rot) @ turn(b['rot']).T; T.P.append(dict(V=(b['V'] - b['b0']) @ R.T + np.array(p, float), F=b['F'], U=b['U'], stuff=stuff, bone=None, fine=None, W=None, like=j, R=R))
def flash(T, x0, x1, y, z, drop=.34, over=.34, stuff='sheet', n=14, seed=1):
    """Copper folded over the top of a wall, and its hem eaten away: this is where all the green comes from."""
    g = np.random.default_rng(seed); X = np.linspace(x0, x1, n + 1); D = drop * (1 + .35 * nz(np.column_stack([X * 2.3, X * 0, X * 0 + seed]), 1.4, seed)) * np.where(g.random(n + 1) < .16, .45, 1); V = np.array([(x, y + .02 + .015 * math.sin(x * 7), z - over) for x in X] + [(x, y + .055, z - .02) for x in X] + [(x, y + .03, z + .055) for x in X] + [(x, y - d * .55, z + .050 + .012 * math.sin(x * 9)) for x, d in zip(X, D)] + [(x, y - d, z + .075 + .02 * math.sin(x * 5 + 1)) for x, d in zip(X, D)]); T.add((V, grid(None, n, 4), None), stuff)
    for x, d in list(zip(X, D))[1::2]: L = g.uniform(.7, 2.6); T.spot((x, y - d, z + .02), g.uniform(.05, .12), PALE if g.random() < .5 else GREEN, g.uniform(.55, .85), .8, (x + g.normal(0, .03), y - d - L, z + .02))
def drip(T, p, L=.3, r=.018, stuff='molten', end='bronze', n=6):
    """A thread of bronze that runs over an edge, and what has set at its foot."""
    p = np.array(p, float); g = T.g; P = [p, p + [0, -L * .12, .025], p + [g.normal(0, .006), -L * .5, .032], p + [g.normal(0, .01), -L, .034]]; T.add(tube(spline(P, 2), np.linspace(r * 1.25, r * .8, 7), n), stuff)
def trough(T, P, w=.13, stuff='fired', hot=True, t=.045, h=.12, fall_=None):
    """A launder: a gutter of burnt clay along P, and in it the bronze, thin as a thread."""
    P = np.array(P, float); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, UP); s /= np.linalg.norm(s, axis=1, keepdims=True) + 1e-9; S_ = [(-w - t, 0), (-w - t, h), (-w, h + .01), (-w * .72, h * .30), (0, h * .16), (w * .72, h * .30), (w, h + .01), (w + t, h), (w + t, 0), (-w - t, 0)]; g = T.g; V = np.array([p + si * (x * g.normal(1, .02)) + UP * (y - h * .5) for p, si in zip(P, s) for x, y in S_]); T.add((V, grid(None, len(S_) - 1, len(P) - 1)[:, ::-1], None), stuff)
    if hot: r = np.array([.40 + .22 * math.sin(i * 1.9) for i in range(len(P))]) * w; V = np.array([p + si * x * q + UP * (h * -.5 + h * .16 + .020 + (.016 if x == 0 else 0)) for p, si, q in zip(P, s, r) for x in (-1.25, 0, 1.25)]); T.add((V, grid(None, 2, len(P) - 1)[:, ::-1], None), 'molten')
def heap(T, c, r, h, stuff='castsand', n=18, m=5, seed=1, rough=.16, slope=1.2):
    """Something tipped out: sand, ore, ash. r: how wide (one or two radii)."""
    rx, rz = np.broadcast_to(r, 2); V, F, U = lathe([(1 - (1 - t) * 1.0 if False else t, (1 - t ** slope)) for t in np.linspace(1, 0.001, m + 1)], n); V = V * [rx, h, rz]; k = 1 + rough * nz(V + [seed, 0, 0], 2.2 / max(rx, rz) + .6, seed); V = V * k[:, None]; V[: n + 1, 1] = -.04; T.add((V + np.array(c, float), F, None), stuff); return on(V + np.array(c, float), F)
def shell(T, M, c, R, H=1., y=(.04, 1.5), a=(-1.6, 1.6), n=22, m=9, th=.12, seed=2, stuff='fired', inner='loam', torn=.10, bore=1.04):
    """A piece of a bell's mould: burnt clay with the bell's own shape inside it, broken off all round. a: from which angle to which (0 is ahead), M: how it is turned."""
    ys = np.linspace(*y, m + 1); rr = np.interp(ys, [b[1] for b in BELL], [b[0] for b in BELL]); A = np.linspace(*a, n + 1); g = T.g; I, O = [], []
    for j, (yy, r) in enumerate(zip(ys, rr)):
        for i, x in enumerate(A): e = min(i, n - i, j * 1.4, (m - j) * 1.4); k = torn * nz(np.array([[x * 2.4, yy * 3, seed]]), 1.6, seed)[0] * (e < 1.5) * 2.2; xx = x + k * (1 if i in (0, n) else 0); y2 = yy + k * (1 if j in (0, m) else 0); I.append((math.sin(xx) * r * bore, y2, math.cos(xx) * r * bore)); u = r * bore + th * (1 + .22 * nz(np.array([[xx * 1.8, yy * 2.2, seed + 3]]), 1.5, seed)[0]); O.append((math.sin(xx) * u, y2, math.cos(xx) * u))
    I, O = (np.array(q) * [1, H, 1] * R @ M.T + np.array(c, float) for q in (I, O)); F = grid(None, n, m); T.add((O, F, None), stuff, fine=(O, normals(O, F))); T.add((I, F[:, ::-1], None), inner); w = n + 1; e = [*range(n)], [*range(m)]; E = [(i, i + 1) for i in e[0]] + [(m * w + i + 1, m * w + i) for i in e[0]] + [((j + 1) * w, j * w) for j in e[1]] + [(j * w + n, (j + 1) * w + n) for j in e[1]]; V = np.vstack([O, I]); o = len(O); T.add((V, np.array([f for u, v in E for f in ((v, u, u + o), (v, u + o, v + o))]), None), 'clayskin'); return O, I


# ------------------------------------------------------------------------------------------------ the great thing
@make
def v_bell_twelfth():
    """The twelfth. Eleven came out clean. This one split its mould when they broke it, fell over, and lies as it fell, with its mouth to the door; what is left in it has not gone cold, and whoever was in there has got as far as the rim."""
    T = Thing('v_bell_twelfth', 5, sat=.92, light=1.06, blood=.16, S=1024, out=1024, scale=2.6, keeps=(.52, .24), glow=((1., .80, .36), .5, 1.25)); g = T.g; R = 2.95; c = A3(.45, 3.10, 1.55); d = unit([.34, .26, .92]); M = towards([0, -1, 0], d); rx = np.degrees(0); W = lambda *p: np.array(p, float) * R @ M.T + c
    # the bell itself: a crack from the lip up, and a scale missing where it hit the floor
    for P, s in ((ringed(BELL, (.21, .50, .58, 1.20), .020), 'greenbell'), (BORE, 'bellin')):
        V, F, _ = lathe(P, 40); a = np.arctan2(V[:, 0], V[:, 2]); k = np.exp(-((a - .95 - .10 * np.sin(V[:, 1] * 9)) / .045) ** 2) * sst(.95, .1, V[:, 1]); V = V * (1 - .10 * k[:, None] * [1, 0, 1]); u, f = hem(V, F, ~((k > .55) & (V[:, 1] < .80))); T.add((V[u] * R @ M.T + c, f, None), s)
    for k in range(3): a = k * math.pi / 3; e = A3(math.sin(a), 0, math.cos(a)); T.add(tube([W(*(e * x + UP * y)) for x, y in ((.30, 1.47), (.29, 1.68), (.15, 1.82), (-.15, 1.82), (-.29, 1.68), (-.30, 1.47))], .16, 7), 'greenbell')
    # what has not gone cold: it lies in the low side of the mouth and runs out over the lip
    dn = unit(-UP - d * (-UP @ d)); s_ = np.cross(d, dn); pool = [W(0, 0, 0) + dn * R * r_ * math.cos(x) + s_ * R * r_ * math.sin(x) - d * dep for r_, dep in ((.80, .45), (.66, .75)) for x in np.linspace(-.62, .62, 9)]; V = np.array(pool); T.add((V, grid(None, 8, 1), None), 'molten')
    for x, L in ((-.12, 1.), (.05, 1.3), (.20, .7)): p = W(0, 0, 0) + dn * R * .96 * math.cos(x) + s_ * R * .96 * math.sin(x); T.add(tube(spline([p - d * .45 - dn * .25, p + d * .06 - dn * .02, p + d * .16 + dn * .10, A3(p[0] + .12 * x, .06, p[2] + .30), A3(p[0] + x, .03, p[2] + .75 + L * .5)], 3), np.linspace(.085, .055, 13), 6), 'molten')
    # the hands of whoever is in it: all round the lip, holding on to it from inside; they are bronze as far as they came
    for i, x in enumerate((-2.62, -2.25, -1.75, -1.32, -.98, 1.22, 1.52, 2.0, 2.36, 2.78, 3.05)): o = dn * math.cos(x) + s_ * math.sin(x); p = W(0, 0, 0) + o * R * .905 + d * .06; grasp(T, p - o * .10, unit(o * .82 + d * .75), unit(d - o * .55), 2.7 * g.uniform(.9, 1.1), 'oldbronze' if i % 4 else 'bronze', curl=1.05, arm_=.62, thumb=1 if i % 2 else -1, r=.046, tris=210)
    # and one that got both arms and his head out
    h = W(0, 0, 0) - UP * .55 - s_ * .30 - d * .55; f = d; face = [lump((.34, .42, .36), g, h, .05, 3), lump((.22, .20, .22), g, h - UP * .34 + f * .10, .05, 2), lump((.30, .30, .36), g, h - UP * .62 - f * .20, .06, 2)]
    m, fi = meld(face, .045, 3, 620, lambda V, N: sum(-dp * np.exp(-(np.linalg.norm((V - (h + s_ * a + UP * b + f * e)) / [r1, r1, r1], axis=1)) ** 2) for a, b, e, r1, dp in ((.13, .06, .34, .10, .12), (-.13, .06, .34, .10, .12), (0, -.30, .32, .12, .20))) + .05 * np.exp(-(np.linalg.norm((V - (h + f * .36 - UP * .04)), axis=1) / .06) ** 2), lambda V, N: .012 * nz(V, 9, 4)); T.add(m, 'oldbronze', fine=fi)
    for a in (.13, -.13): T.spot(h + s_ * a + UP * .06 + f * .30, .085, (.9, .62, .22), .9, .5)
    T.spot(h - UP * .30 + f * .28, .11, (1., .80, .36), 1., .5)
    for q in (-1, 1): p = h + s_ * q * .75 - UP * .35 + d * .35; grasp(T, p, unit(d * .9 - UP * .5 + s_ * q * .2), unit(UP + d * .4), 2.6, 'oldbronze', curl=.35, arm_=.55, thumb=-q, r=.048, tris=230)
    # the mould it broke out of: burnt clay a hand thick, with bands of iron round it that did not hold
    dl = M.T @ dn; a0 = math.atan2(dl[0], dl[2]); shell(T, M, c, R, y=(.16, 1.42), a=(a0 - 1.75, a0 + 1.35), n=20, m=7, th=.17, seed=4, torn=.12); shell(T, M, c, R, y=(.62, 1.46), a=(a0 + 1.55, a0 + 3.05), n=10, m=5, th=.17, seed=7, torn=.16)
    for y, r_ in ((.44, .99), (.98, .85)): P = [W(math.sin(x) * r_, y, math.cos(x) * r_) for x in np.linspace(a0 - 1.95, a0 + 1.55, 16)]; P[-1] = P[-1] + d * .5 - UP * -.4; P[0] = P[0] + d * .45; T.add(tube(P, .055, 4, flat=.45), 'rust')
    # the gantry that was to lift it, and the chain that did not
    for z in (-1, 1):
        q = c + A3(-.4, 0, -1.9) + A3(d[2], 0, -d[0]) * z * 3.75; q[1] = 0; b = A3(d[0], 0, d[2])
        for e in (-1, 1): T.beam(q + b * e * 1.25 - UP * .2, q + b * e * .14 + UP * 7.75, .30, .28, 'oak', seg=1.4)
        T.beam(q + b * -.95 + UP * 2.3, q + b * .95 + UP * 2.3, .20, .18, 'oak', seg=1.2)
        if z < 0: top0 = q + UP * 7.55
        else: T.beam(top0 - A3(d[2], 0, -d[0]) * .5, q + UP * 7.60 + A3(d[2], 0, -d[0]) * .5, .36, .38, 'oak', seg=1.2, bow=.006); mid = (top0 + q + UP * 7.55) / 2
    for o in (-.55, .55): x = A3(d[2], 0, -d[0]) * o; T.coil(mid + x, A3(d[2], 0, -d[0]), .27, 2, .055, stuff='bellrope'); T.add(tube([mid + x + b * .2, mid + x * 1.4 + b * .25 - UP * 1.2, mid + x * 1.7 + b * .32 - UP * (2.1 if o > 0 else 1.5)], .050, 5), 'bellrope')
    T.add(tube([mid + b * .1 - UP * .1, W(0, 1.84, 0)], .06, 5, shape=lambda a, i: 1 + .3 * (i % 2)), 'rust')
    # where it lies: the pit's black sand thrown up round it, the bricks of the pit, wedges that somebody still tried
    heap(T, c * [1, 0, 1] - b * 2.0, (4.5, 4.3), .95, n=26, m=4, seed=3); heap(T, c * [1, 0, 1] + b * .9 + A3(d[2], 0, -d[0]) * -2.5, (1.5, 1.2), .55, n=12, m=3, seed=8)
    for i in range(6): a = -1.2 + i * .52; p = c * [1, 0, 1] - b * 1.4 + A3(math.sin(a + 3.6), 0, math.cos(a + 3.6)) * 4.05; T.beam(p - UP * .1, p + UP * g.uniform(.5, 1.25) + g.normal(0, .05, 3), .55, .40, 'yardbrick', seg=.5, bow=.0)
    for q in (-1, 1): p = W(0, .1, 0) + dn * R * 1.0 + s_ * q * 1.1; T.beam(A3(p[0] + q * .6, .02, p[2] + .5), A3(p[0], .52, p[2] - .25), .34, .22, 'oak', taper=.6)
    for i in range(7): x = -.9 + .3 * i; a = W(math.sin(a0 + 3.14 + x) * .86, .34 + .05 * i, math.cos(a0 + 3.14 + x) * .86); T.spot(a, .20, PALE, .65, .7, a - UP * g.uniform(.8, 1.9))
    T.spot(W(0, 0, 0) + dn * R * .98, .5, SOOT, .6, .8); return T


# ------------------------------------------------------------------------------------------------ the walls
def yardwall(T, top=4.72, seed=1, hole=None, piers=(-2.12, 2.12), flashing=True, nu=10, nv=9, z=-.06):
    """What all the walls of the yard have in common: brick, a foot, a pier at each end, a string course, copper over the top."""
    ask = slab(T, -2.30, 2.30, -.05, top, z, nu=nu, nv=nv, hole=hole, seed=seed); g = T.g
    for x in piers: T.beam((x, -.08, z + .04), (x, top + .12, z + .04), .46, .34, 'yardbrick', seg=1.3, bow=.0, nick=.006, twist=0); T.beam((x - .30, top + .17, z + .04), (x + .30, top + .17, z + .04), .46, .13, 'loam', seg=9, bow=0, twist=0)
    T.beam((-2.30, .16, z + .05), (2.30, .16, z + .05), .22, .42, 'yardbrick', seg=1.2, bow=.002, twist=0)
    T.beam((-1.88, 3.62, z + .06), (1.88, 3.62, z + .06), .16, .13, 'loam', seg=1.0, bow=.003, twist=0)
    if flashing: flash(T, -1.90, 1.90, top - .02, z + .02, seed=seed)
    return ask
@make
def v_bell_wall_brick():
    """The yard wall: brick, black from above, and green from every copper thing that was ever fixed to it. In a niche a bell for whoever wants to be let in."""
    T = Thing('v_bell_wall_brick', 11, sat=.86, light=.98, blood=.06, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; nic = lambda x, y: .22 if abs(x - .62) < .36 and (1.45 < y < 2.35 or (y >= 2.35 and math.hypot(x - .62, y - 2.35) < .36)) else 0
    yardwall(T, seed=2, nu=26, nv=26, hole=nic); T.beam((.14, 1.40, .04), (1.10, 1.40, .04), .20, .10, 'loam', seg=9, twist=0); q = bell(T, (.62, 1.72, -.08), .17, 1.05, n=14, bands=(.2,), stuff='patina'); T.add(tube([(.62, 2.03, -.08), (.62, 2.16, -.10), (.62, 2.20, -.24)], .018, 5), 'rust'); T.rope([(.62, 1.50, -.07), (.63, 1.30, .10), (.60, .95, .10), (.62, .78, .11)], .015, n=5, stuff='bellrope')
    for i in range(9): a = math.pi * (i + .5) / 9; T.beam(A3(.62 + math.cos(a) * .35, 2.35 + math.sin(a) * .35, .0), A3(.62 + math.cos(a) * .56, 2.35 + math.sin(a) * .56, .0), .12, .10, 'fired', seg=9, bow=0, twist=0)
    # a copper pipe from the gutter, burst half way down
    P = [(-1.10, 4.55, .10), (-1.10, 4.1, .16), (-1.12, 3.0, .12), (-1.08, 2.2, .13)]; T.add(tube(spline(P, 3), .085, 9), 'patina'); T.add(tube([(-1.08, 1.75, .13), (-1.10, .9, .13), (-1.10, .28, .14), (-1.06, .12, .30)], .085, 9), 'patina'); T.add(lathe([(.10, 0), (.20, .22), (.21, .30), (.19, .31)], 8), 'patina', (-1.10, 4.52, .12))
    for y in (3.9, 2.9, 1.5, .6): T.add(tube([(-1.24, y, .02), (-1.21, y, .16), (-1.10, y, .235), (-.99, y, .16), (-.96, y, .02)], .022, 5), 'rust')
    T.spot((-1.08, 2.1, .02), .26, PALE, .8, .8, (-1.0, .3, .02)); T.spot((-1.0, .1, .1), .4, GREEN, .8, .8, (-.7, .1, .15)); T.spot((1.55, 4.1, 0), .18, GREEN, .7, .8, (1.5, 1.2, 0)); T.spot((.62, 1.4, .1), .16, PALE, .6, .8, (.66, .4, .1)); T.spot((-1.7, .4, .1), .5, SOOT, .7, .9, (2.0, .3, .1))
    bricks(T, [((x, .035, z), r) for x, z, r in ((1.6, .32, 20), (1.35, .42, 70), (-.2, .34, 10), (-1.6, .36, 50), (1.75, .5, 120), (1.55, .36, 5))]); T.P[-1]['V'] += [0, .075, 0]; return T
@make
def v_bell_wall_channel():
    """The main launder comes out of the furnace house, along the wall and down to the pits. Nobody has told the furnace that they have stopped."""
    T = Thing('v_bell_wall_channel', 12, sat=.88, light=.98, blood=.04, S=1024, out=512, scale=2.0, keeps=(.45, .2), glow=((1., .80, .36), .5, 1.25)); g = T.g; yardwall(T, seed=5)
    P = np.array([(-2.30, 3.28, .20), (-1.5, 3.18, .21), (-.7, 3.06, .22), (.1, 2.95, .22), (.85, 2.86, .22)]); trough(T, P, .15); trough(T, [(.98, 1.42, .23), (.35, 1.33, .26), (-.25, 1.24, .28), (-.9, 1.12, .32)], .15)
    T.add(tube(spline([(.80, 2.90, .22), (.93, 2.89, .22), (.985, 2.6, .23), (.98, 2.0, .23), (.95, 1.46, .23)], 3), [.055, .055, .05, .045, .04, .036, .034, .034, .034, .034, .036, .040, .05], 6), 'molten'); T.add(tube(spline([(-.80, 1.17, .31), (-.98, 1.14, .33), (-1.05, .9, .36), (-1.04, .4, .38), (-1.02, .10, .40)], 3), [.05, .05, .05, .045, .04, .034, .032, .032, .032, .034, .036, .04, .05], 6), 'molten')
    for x, y in ((-2.0, 3.22), (-1.1, 3.10), (-.2, 2.98), (.62, 2.88), (.80, 1.38), (.10, 1.28), (-.62, 1.16)): T.beam((x, y - .10, .0), (x, y - .10, .42), .11, .09, 'rust', seg=9, bow=0, twist=0); T.beam((x, y - .55, .0), (x, y - .12, .34), .06, .05, 'rust', seg=9, bow=0, twist=0)
    for x, y, L in ((-1.62, 3.14, .34), (-.42, 2.98, .22), (.30, 2.90, .46), (.55, 1.30, .30), (-.40, 1.20, .5), (-1.9, 3.18, .16)): T.add(tube([(x, y - .02, .395), (x + .01, y - L * .5, .41), (x, y - L, .40)], [.028, .022, .006], 5), 'bronze')
    T.add(tube([(-1.02, .03, .42), (-.8, .03, .62), (-.45, .03, .74), (0, .03, .70)], [.10, .085, .075, .03], 6, flat=.35), 'molten'); heap(T, (-.95, 0, .42), (.62, .42), .16, 'slag', n=12, m=2, seed=4); heap(T, (1.35, 0, .30), (.6, .36), .32, 'slag', n=11, m=3, seed=9)
    for x, y in ((-1.62, 3.0), (.30, 2.8), (.95, 2.6), (-.4, 1.1), (-1.05, .9)): T.spot((x, y, .0), .16, (.10, .065, .035), .8, .7, (x + .02, y - g.uniform(.5, 1.4), .0)); 
    for x in (-1.75, .5, 1.5): T.spot((x, 3.5, 0), .13, PALE, .75, .8, (x + .05, g.uniform(1.4, 2.4), 0))
    return T
@make
def v_bell_wall_kiln():
    """Two ovens for baking the moulds hard. In the left one something was put in to dry and never called for."""
    T = Thing('v_bell_wall_kiln', 13, sat=.86, light=.98, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2), glow=((1., .80, .36), .5, 1.0)); g = T.g; arch = lambda x, y, cx, w, h: abs(x - cx) < w and (y < h or math.hypot(x - cx, y - h) < w); yardwall(T, seed=8, nu=30, nv=26, hole=lambda x, y: .42 if y > .30 and (arch(x, y, -.98, .62, 1.55) or arch(x, y, .98, .62, 1.55)) else 0)
    for cx in (-.98, .98):
        for i in range(11): a = math.pi * (i + .5) / 11; T.beam(A3(cx + math.cos(a) * .60, 1.55 + math.sin(a) * .60, .03), A3(cx + math.cos(a) * .90, 1.55 + math.sin(a) * .90, .03), .175, .12, 'fired', seg=9, bow=0, twist=0)
        for s in (-1, 1): T.beam((cx + s * .74, .30, .02), (cx + s * .74, 1.55, .02), .26, .12, 'fired', seg=.5, bow=0, twist=0)
        T.beam((cx - .85, .36, .16), (cx + .85, .36, .16), .36, .12, 'loam', seg=9, twist=0)
    # the left one is open: who is baked in there still kneels
    kneeler(T, (-.98, .42, -.18), .62, 0, 'clayskin', eyes=True); T.add(board((-1.72, .42, .10), (-1.80, 2.05, .30), .92, .05, g, (.8, 0, .6)), 'patina'); [T.beam((-1.40 - .3, y, .22), (-1.75 - .15, y + .02, .34), .05, .03, 'rust', seg=9) for y in (.8, 1.7)]
    # the right one is shut, and lit
    V, F, _ = lathe([(.60, 0), (.58, .05), (.40, .085), (.001, .10)], 16, .5); V = V @ turn((90, 0, 90)).T; D = np.array([(x, y, .0) for x in (-.60, .60) for y in (.42, 1.56)]); T.add(board((.98, .42, -.10), (.98, 2.10, -.10), 1.14, .07, g, (0, 0, 1)), 'patina'); [T.beam((.42, y, -.04), (1.54, y, -.04), .09, .05, 'rust', seg=9, twist=0) for y in (.78, 1.62)]
    for x in np.linspace(.60, 1.36, 5): T.add(tube([(x, .56, -.055), (x, .68, -.055)], .030, 5), 'molten')
    T.add(tube([(.98, 1.14, -.05), (.98, 1.20, .06), (.98, 1.10, .10), (.98, 1.05, .02)], .022, 5), 'rust')
    for cx in (-.98, .98): T.spot((cx, 2.4, .05), .42, SOOT, .85, .95, (cx + .06, 3.5, .0))
    for k in range(9): T.pole((g.uniform(-.35, .35), .07 + .10 * (k // 4), .30 + .10 * (k % 4) + g.normal(0, .02)), (g.uniform(-.35, .35) + .9 * (-1) ** k * .0 + .55, .07 + .10 * (k // 4), .32 + .10 * (k % 4)), .055, .050, 'bark', n=6, k=2)
    for x in (-1.9, .0, 1.86): T.spot((x, 4.2, 0), .15, GREEN, .7, .8, (x, g.uniform(1.6, 2.8), 0))
    return T
def kneeler(T, c, k=1., ry=0, stuff='clayskin', eyes=False, hands=True, bone=None, tris=900, open_=0.):
    """A mould in the shape of somebody on his knees, his arms round himself: the wax ran out of it long ago."""
    g = T.g; M = turn((0, ry, 0)); L = [lump((.24, .15, .34), g, (0, .15, .06), .05, 3), lump((.20, .26, .18), g, (0, .46, -.06), .05, 3), lump((.235, .20, .165), g, (0, .74, .02), .05, 3), lump((.10, .10, .10), g, (0, .93, .08), .04, 2), lump((.115, .145, .13), g, (0, 1.05, .15), .04, 3)]
    for s in (-1, 1): L += [tube([(s * .24, .80, .02), (s * .31, .62, .08), (s * .26, .46, .20)], [.085, .075, .065], 8)[:2], tube([(s * .26, .46, .20), (s * .12, .52, .27), (s * -.02, .60 + .05 * s, .27)], [.062, .055, .050], 8)[:2], tube([(s * .15, .18, .10), (s * .17, .15, .36), (s * .16, .10, .44)], [.13, .12, .09], 8)[:2]]
    def cut(V, N): d = np.zeros(len(V)); d -= .024 * np.exp(-(V[:, 0] / .010) ** 2) * (V[:, 1] > .2); d += .012 * nz(V, 6, 5); return d - sum(.045 * np.exp(-(np.linalg.norm(V - np.array([x, 1.07, .27]), axis=1) / .030) ** 2) for x in (.045, -.045)) - .05 * np.exp(-(np.linalg.norm((V - [0, .975, .265]) / [1.2, 1, 1], axis=1) / .030) ** 2)
    m, f = meld(L, .022, 4, tris, cut, lambda V, N: .007 * nz(V, 26, 8)); q = lambda V: np.asarray(V) * k @ M.T + np.array(c, float); T.add((q(m[0]), m[1], None), stuff, fine=(q(f[0]), f[1] @ M.T), bone=bone)
    for x in (.045, -.045): T.spot(q([x, 1.07, .245]), .030 * k, (.02, .017, .014) if not eyes else (1., .80, .36), 1, .9)
    T.spot(q([0, .975, .245]), .034 * k, (.02, .017, .014), 1, .9); T.add(tube([q([0, 1.16, .12]), q([0, 1.27, .10])], [.055 * k, .075 * k], 8), stuff, bone=bone)
    T.add(tube([q([math.sin(a) * .262, .60, math.cos(a) * .235 + .03]) for a in np.linspace(0, TAU, 15)], .012 * k, 4), 'rust', bone=bone); return q
@make
def v_bell_wall_moulds():
    """Shelves for the halves of the moulds. The founder never threw one away: here one sees who has been a bell."""
    T = Thing('v_bell_wall_moulds', 14, sat=.84, light=1.0, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; yardwall(T, seed=11)
    for x in (-1.80, -.02, 1.80): T.beam((x, -.05, .12), (x, 3.42, .10), .13, .13, 'grey', seg=1.4); T.beam((x, -.05, .60), (x, 3.0, .55), .11, .11, 'grey', seg=1.4)
    for y in (.52, 1.52, 2.50): T.beam((-1.92, y, .56), (1.92, y + .03, .56), .09, .10, 'grey', seg=1.5); [T.add(board((-1.92, y + .06, z), (1.92, y + .08, z), .235, .035, g, (0, 1, 0), ragged=.06), 'planks') for z in (.20, .44)]
    # one half, seen from inside: a bell's hollow with a face and two hands pressed into it; made once and shelved again and again
    def half(c, k, ry, lean):
        M = turn((lean, ry, 0)); n, m = 14, 9; A = np.linspace(-1.45, 1.45, n + 1); Y = np.linspace(0, 1.32, m + 1); r = np.interp(Y, [b[1] for b in BELL], [b[0] for b in BELL]); I = np.array([(math.sin(a) * q, y, -math.cos(a) * q) for y, q in zip(Y, r) for a in A]); p = lambda x, y, w, h: np.exp(-(((I[:, 0] - x) / w) ** 2 + ((I[:, 1] - y) / h) ** 2)); dep = .16 * p(0, .86, .20, .26) - .11 * p(.09, .92, .06, .05) - .11 * p(-.09, .92, .06, .05) - .09 * p(0, .73, .08, .045) + .12 * p(.40, .42, .12, .17) + .12 * p(-.40, .42, .12, .17); I = I - unit_rows(I * [1, 0, 1]) * -dep[:, None] * 1.; O = np.array([(math.sin(a) * (q + .14), y, -math.cos(a) * (q + .14)) for y, q in zip(Y, r) for a in A]); F = grid(None, n, m); q = lambda V: V * k @ M.T + np.array(c, float); T.add((q(I), F, None), 'loam'); T.add((q(O), F[:, ::-1], None), 'fired'); w = n + 1; E = [(i, i + 1) for i in range(n)] + [(m * w + i + 1, m * w + i) for i in range(n)] + [((j + 1) * w, j * w) for j in range(m)] + [(j * w + n, (j + 1) * w + n) for j in range(m)]; V = np.vstack([O, I]); o = len(O); T.add((q(V), np.array([f for u, v in E for f in ((u, v, u + o), (v, v + o, u + o))]), None), 'clayskin')
    n0 = len(T.P); half((-1.30, .62, .42), .47, 6, -12); n1 = len(T.P)
    for x, y, s, ry in ((1.05, 0, 1.0, -8), (2.12, .0, .92, 4), (-.10, 1.00, .84, 10), (.75, 1.01, .98, -4), (1.92, 1.02, .80, -12), (2.66, 1.02, .60, 6), (.05, 1.99, .74, -5), (.88, 1.99, .60, 8), (1.86, 2.0, .86, 2)): T.again(n0, n1, (x, y, 0), (0, ry, 0), s, about=(-1.30, .62, .42))
    T.pole((1.98, 0, .92), (1.62, 3.3, .60), .035, .03, 'bark', k=3); T.pole((1.55, 0, .92), (1.24, 3.3, .60), .035, .03, 'bark', k=3); [T.beam((1.52 - y * .095, y, .90 - y * .095), (2.0 - y * .108, y, .90 - y * .095), .045, .04, 'grey', seg=9) for y in np.arange(.35, 3.1, .42)]
    for x in (-1.5, .7): T.spot((x, 3.5, 0), .16, PALE, .7, .8, (x + .05, 2.2, 0))
    return T
def unit_rows(V): return V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9)
@make
def v_bell_wall_scaffold():
    """The scaffold for whoever had to go up to the gutters. Copper sheets, a hoist, three bells that were too small to sell."""
    T = Thing('v_bell_wall_scaffold', 15, sat=.88, light=1.0, blood=.05, S=1024, out=512, scale=2.0, keeps=(.45, .2)); g = T.g; yardwall(T, seed=14)
    for x in (-1.72, .12, 1.78): T.beam((x, -.1, .72), (x + .03, 4.95, .66), .13, .13, 'grey', seg=1.6); [T.beam((x, y, -.05), (x, y, .86), .10, .10, 'grey', seg=9) for y in (1.72, 3.30)]
    for y in (1.72, 3.30): T.beam((-2.2, y - .10, .70), (2.2, y - .07, .70), .11, .11, 'grey', seg=1.6); [T.add(board((-2.15 + g.uniform(-.05, .05), y + .07, z), (2.15 + g.uniform(-.1, .1), y + .08, z), .225, .04, g, (0, 1, 0), ragged=.12), 'planks') for z in (.16, .40, .63)]
    T.beam((-1.70, .2, .76), (.10, 1.70, .76), .09, .07, 'grey', seg=1.2); T.beam((.14, 1.85, .76), (1.76, 3.25, .74), .09, .07, 'grey', seg=1.2)
    for i, (x, y, w, h, t) in enumerate(((-1.45, .15, .95, 1.5, -3), (-.62, 2.0, .9, 1.35, 4), (1.15, .1, 1.0, 1.42, 2))): V = np.array([(x + w * (a / 4 - .5) + .02 * b * t, y + h * b / 4, .10 + .035 * math.sin(a * 2 + i) + (.10 * (1 - b / 4))) for b in range(5) for a in range(5)]); T.add((V, grid(None, 4, 4), None), 'sheet')
    for x, y, r in ((-1.25, 2.92, .20), (-.74, 2.98, .16), (-.36, 3.02, .125)): bell(T, (x, y - r * 1.1 - .30, .72), r, 1., n=12, bands=(.2,), stuff='patina' if x < -1 else 'greenbell'); T.add(tube([(x, y - .30 + r * .72, .72), (x, 3.22, .72)], .012, 4), 'bellrope')
    T.beam((.12, 4.55, -.05), (.12, 4.70, 1.35), .13, .13, 'grey', seg=9); T.add(tube([(.06, 4.52, 1.22), (.18, 4.52, 1.22)], .15, 10), 'oak'); T.rope([(.12, 4.38, 1.36), (.12, 3.2, 1.38), (.12, 2.15, 1.37)], .018, stuff='bellrope'); T.add(tube([(.12, 2.17, 1.37), (.12, 2.02, 1.37), (.20, 1.92, 1.37), (.14, 1.84, 1.37), (.06, 1.90, 1.37)], [.02, .022, .022, .018, .006], 5), 'rust'); T.rope([(.12, 4.38, 1.10), (.30, 3.4, .84), (.24, 3.34, .82)], .018, stuff='bellrope')
    for x in (-1.0, .6, 1.4): T.spot((x, 3.4, 0), .16, PALE, .75, .8, (x + .05, g.uniform(.8, 1.9), 0))
    return T


# ------------------------------------------------------------------------------------------------ what closes a corner
@make
def v_bell_post_pier():
    """A pier of the yard: brick with a cap of copper, and all it has cried in a hundred years."""
    T = Thing('v_bell_post_pier', 21, sat=.88, light=.96, blood=.05, S=512, out=512, scale=2.0, keeps=(.5, .22)); g = T.g
    for y0, y1, w in ((-.1, .5, 1.12), (.5, 4.35, .90), (4.35, 4.62, 1.10)): T.beam((0, y0, 0), (0, y1, 0), w, w, 'yardbrick' if w < 1.11 else 'loam', seg=1.1, bow=0, nick=.010, twist=0)
    V = np.array([(x * w, y, z * w) for w, y in ((.66, 4.58), (.68, 4.66), (.40, 4.98), (.17, 5.22), (.10, 5.30)) for x, z in ((-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1))]); T.add((V, grid(None, 8, 4)[:, ::-1], None), 'patina'); T.add(lump((.15, .17, .15), g, (0, 5.42, 0), .03, 2), 'patina'); T.add(tube([(0, 5.52, 0), (0, 5.72, 0)], [.03, .004], 5), 'patina')
    for s, (nx, nz_) in enumerate(((0, 1), (1, 0), (0, -1), (-1, 0))):
        for x in np.linspace(-.35, .35, 4): a = A3(nx * .45 + nz_ * x, 4.36, nz_ * .45 + nx * x); T.spot(a, g.uniform(.06, .13), PALE if g.random() < .5 else GREEN, .85, .8, a - [0, g.uniform(.8, 3.4), 0])
    T.add(tube([(0, 2.6, .44), (0, 2.6, .58), (0, 2.45, .62), (0, 2.36, .56)], .025, 5), 'rust'); T.spot((0, 2.3, .46), .12, (.16, .08, .04), .7, .8, (0, 1.5, .46)); return T
@make
def v_bell_post_flue():
    """A flue. It goes down further than the yard does."""
    T = Thing('v_bell_post_flue', 22, sat=.86, light=.96, blood=.04, S=512, out=512, scale=2.0, keeps=(.5, .22)); g = T.g; V, F, _ = lathe([(.58, -.1), (.58, .42), (.50, .50), (.47, 1.6), (.44, 2.8), (.41, 4.1), (.40, 4.9), (.50, 5.0), (.50, 5.18), (.40, 5.24), (.36, 5.42), (.30, 5.42), (.28, 4.6)], 16); V = V * (1 + .02 * nz(V, 3, 3))[:, None]; T.add((V, F, None), 'yardbrick')
    for y, r in ((1.05, .505), (2.2, .478), (3.4, .452), (4.5, .425)): T.add(tube([(math.sin(a) * r, y + .02 * math.sin(a), math.cos(a) * r) for a in np.linspace(0, TAU, 17)], .038, 4, flat=.5), 'patina')
    P = [(.52, .2, .30), (.50, 1.2, .32), (.46, 2.5, .28), (.42, 3.6, .22), (.20, 3.95, .20)]; T.add(tube(spline(P, 3), .075, 8), 'patina'); T.add(lathe([(.02, .0), (.30, .0), (.40, .12), (.40, .16), (.12, .30), (.001, .33)], 14), 'patina', (0, 5.62, 0)); [T.add(tube([(math.sin(a) * .33, 5.35, math.cos(a) * .33), (math.sin(a) * .33, 5.68, math.cos(a) * .33)], .022, 4), 'rust') for a in (0, 1.57, 3.14, 4.71)]
    for a in np.linspace(0, TAU, 9)[:-1]: p = A3(math.sin(a) * .46, 5.0 if a % 2 < 1 else 3.38, math.cos(a) * .46); T.spot(p, .09, PALE if a % 2 < 1 else GREEN, .8, .8, p - [0, g.uniform(.6, 2.1), 0])
    T.spot((0, 5.3, .3), .5, SOOT, .7, .95); return T
@make
def v_bell_post_derrick():
    """A mast of oak with one bell on an arm. It is rung when somebody falls into a pit; one hears it often."""
    T = Thing('v_bell_post_derrick', 23, sat=.9, light=1.0, blood=.05, S=512, out=512, scale=1.9, keeps=(.5, .22)); g = T.g; T.beam((0, -.2, 0), (.05, 5.55, .02), .34, .32, 'oak', seg=1.0, bow=.006); T.beam((-.55, -.05, .0), (.55, -.02, .0), .30, .24, 'oak', seg=9); T.beam((0, -.05, -.55), (0, -.02, .55), .30, .22, 'oak', seg=9)
    for x, z in ((.5, 0), (-.5, 0), (0, .5), (0, -.5)): T.beam((x, .06, z), (x * .22, 1.05, z * .22), .14, .12, 'oak', seg=9)
    T.beam((.0, 4.72, -.35), (.02, 4.80, 1.02), .20, .20, 'oak', seg=9); T.beam((0, 3.95, .10), (0, 4.70, .78), .13, .12, 'oak', seg=9); bell(T, (0, 3.98, .80), .30, 1.0, n=16, bands=(.2, 1.2), stuff='greenbell'); T.add(tube([(0, 4.50, .80), (0, 4.72, .80)], .03, 5), 'rust'); T.rope([(0, 3.68, .80), (.02, 2.6, .60), (.02, 1.5, .28), (.05, 1.30, .20)], .016, stuff='bellrope'); T.coil((.02, 1.35, .0), (0, 1, 0), .20, 3, .022, stuff='bellrope'); T.coil((.03, 4.1, .0), (0, 1, 0), .20, 2, .024, stuff='rust')
    V = np.array([(x * w, y, z * w) for w, y in ((.24, 5.50), (.25, 5.56), (.03, 5.82)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))]); T.add((V, grid(None, 4, 2)[:, ::-1], None), 'patina'); [T.spot((x, 5.5, z), .08, PALE, .8, .8, (x, g.uniform(2.5, 4.4), z)) for x, z in ((.12, .16), (-.12, .16), (.17, -.05), (-.17, .03), (0, -.17))]; return T
@make
def v_bell_post_stub():
    """A pier somebody took down for its bricks as far as he could reach."""
    T = Thing('v_bell_post_stub', 24, sat=.88, light=.98, blood=.08, S=512, out=512, scale=1.4, keeps=(.5, .22)); g = T.g; T.beam((0, -.1, 0), (0, .5, 0), 1.10, 1.10, 'loam', seg=9, bow=0, nick=.01, twist=0); V, F, U = beam((0, .5, 0), (0, 2.5, 0), .90, .90, g, bow=0, nick=.01, seg=.25, twist=0); k = np.clip((V[:, 1] - 1.2) / 1.3, 0, 1); V[:, 1] -= k * (.55 * (V[:, 0] + V[:, 2] * .6 + .3) + .25 * nz(V, 3, 2)); T.add((V, F, U), 'yardbrick')
    bricks(T, [((g.uniform(-.36, .36), y, g.uniform(-.36, .36)), g.uniform(0, 180)) for y in (1.95, 2.02, 1.85, 1.75)] + [((math.sin(a) * r, .04, math.cos(a) * r), a * 57) for a, r in ((.4, .78), (1.1, .9), (2.0, .75), (3.0, .85), (4.4, .8), (5.4, .95), (.7, 1.1))], turn_=16); [T.spot((x, 1.9, .46), .12, GREEN, .8, .8, (x, .6, .47)) for x in (-.25, .15)]; return T
