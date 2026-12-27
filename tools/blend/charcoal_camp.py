"""The Charcoal Burners' Camp: everything of it. Soot, ash, wood stacked higher than a man, and kilns of turf with the fire showing through the cracks. The kilns are breathing. They have been well fed."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(char_turf=(TEX + 'dirt_2_c.webp', 1.1, (.215, .215, .225), .97, 0), char_sod=(TEX + 'moss_1_c.webp', .9, (.30, .205, .20), .97, 0), char_bark=(TEX + 'pine_bark_c.webp', .8, (.46, .43, .42), .93, 0), char_burnt=(TEX + 'bark_3_c.webp', .8, (.20, .19, .195), .80, 0),
    char_end=((.185, .150, .120), 1, one, .92, 0), char_end2=((.235, .198, .162), 1, one, .92, 0), char_end3=((.095, .080, .070), 1, one, .90, 0), char_coal=((.022, .021, .023), 1, one, .42, 0), char_ash=((.235, .218, .206), 1, one, 1., 0),
    char_fire=((1., .40, .07), 1, one, .6, 0), char_clay=(P2 + 'sooty_plaster_c.webp', 1.2, (.50, .42, .38), .92, 0), char_pole=(P2 + 'adzed_beam_c.webp', .9, (.44, .41, .40), .90, 0), char_plank=(P2 + 'tar_boards_c.webp', 1.2, (.42, .40, .40), .85, 0), char_tooth=((.300, .272, .240), 1, one, .8, 0),
    char_skin=(OWN + 'skin_c.webp', .85, (.60, .60, .60), .70, 0), char_sack=(P2 + 'hessian_c.webp', .62, (.44, .39, .34), .96, 0)) if 'TEX' in globals() else {}
SOOT, FIRE_, HOT_, GORE_, ASH_ = (.012, .011, .011), (1., .40, .06), (1., .70, .26), (.15, .016, .012), (.215, .200, .188)

# ------------------------------------------------------------------------------------------------ what lies on the ground: nothing on it glows. What glows is in the cracks of the kilns
ground('char_a', 'ash', '#1b1918 #5b5450 #0c0b0b #8d8171', drift=.75, char=.75, bones=.10, crust=.35, prints=.55, across=3.6)
ground('char_b', 'gravel', '#060606 #121112 #1d1b1b', big=7.5, mixed=.5, sunk=.45, sort=.2, over='ash', much=.14, overc='#3a3533', across=2.8, light=.56, sat=.05)
ground('char_c', 'cobble', '#0c0b0a #3a322b #4c4239 #141313', big=21, round=1.15, rows=.75, mossy=.30, lost=.07, over='ash', much=.20, overc='#4a4441', across=3.0, light=.80, sat=.13)

# ------------------------------------------------------------------------------------------------ cracks, and fire in them
def veins(g, n, u0, u1, v0, v1, step=.28, branch=.40, start=(0, .4), w=.05):
    """Cracks in a plane (metres): from below upwards, never straight, with branches. [(points, how wide)]"""
    L = []
    for i in range(n):
        P, d = [(u0 + (u1 - u0) * (i + .5 + g.uniform(-.32, .32)) / n, v0 + (v1 - v0) * g.uniform(*start))], g.normal(0, .5)
        for k in range(int(g.integers(4, max(5, int((v1 - v0) / step)) + 1))):
            d = float(np.clip(d * .35 + g.normal(0, .85), -1.25, 1.25)); q = P[-1]; P.append((q[0] + math.sin(d) * step, q[1] + math.cos(d) * step))
            if P[-1][1] > v1: P.pop(); break
            if g.uniform() < branch:
                s, B = g.choice([-1, 1]), [P[-1]]
                for _ in range(int(g.integers(2, 5))): e = s * g.uniform(.9, 1.75); B.append((B[-1][0] + math.sin(e) * step * .9, float(np.clip(B[-1][1] + math.cos(e) * step * .5, v0, v1))))
                L.append((np.array(B), w * .66))
        len(P) > 1 and L.append((np.array(P), w))
    return L
def burn(T, P, w, k=1., dark=3.2):
    """Paints a crack with fire in it along places: soot, then red, then what is hottest."""
    P = np.asarray(P, float); n = len(P) - 1
    if dark: [T.spot(P[i], w * dark, SOOT, .62 * k, .95, P[i + 1]) for i in range(n)]
    for i in range(n): t = .55 + .45 * math.sin(math.pi * min(1, .15 + .85 * i / max(1, n))); T.spot(P[i], w * t, FIRE_, 1., .6, P[i + 1]); T.spot(P[i], w * t * .42, HOT_, .9, .6, P[i + 1])
def far_from(Q, L, wrap=0):
    """How far each place of a plane is from the nearest crack."""
    if not L: return np.full(len(Q), 9.)
    D = np.concatenate([np.array([a + (b - a) * t for a, b in zip(P[:-1], P[1:]) for t in np.linspace(0, 1, 6)]) for P, _ in L]); D = np.vstack([D, D + [wrap, 0], D - [wrap, 0]]) if wrap else D; return np.concatenate([np.sqrt(((q[:, None] - D[None]) ** 2).sum(-1).min(1)) for q in np.array_split(Q, max(1, len(Q) // 1500))])
def crust(T, f, U, V, L=(), nu=150, nv=80, tris=900, stuff='char_turf', wrap=False, cut=None, deep=.07, wide=.06, rough_=.05, sods=.30, seed=1, bone=None, fire=1.):
    """A skin of turf over f(places of a plane) -> points: sods laid in rows, cracks in it, fire in the cracks. Gives back f with its lumps on: (point, the way it looks)."""
    def lay(Q, open_=True):
        P = f(Q); e = 2e-3; n = np.cross(f(Q + [e, 0]) - P, f(Q + [0, e]) - P); n = n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12); h = rough_ * nz(P, 1.3, seed, 3) + rough_ * .45 * nz(P, 5.5, seed + 1, 2)
        if sods: r = Q[:, 1] / sods + .22 * nz(P * [1, .2, 1], 1.7, seed + 3, 2); b = Q[:, 0] / (sods * 1.9) + .5 * (np.floor(r) % 2) + .3 * nz(P, .9, seed + 4, 1); h += sods * .17 * (1 - r % 1) ** 1.5 - sods * .10 * np.exp(-(np.minimum(b % 1, 1 - b % 1) / .06) ** 2)
        if open_ and len(L): d = far_from(Q, L, (U[1] - U[0]) if wrap else 0); h += -deep * np.exp(-(d / wide) ** 2) + deep * .7 * np.exp(-((d - wide * 2.1) / (wide * .9)) ** 2)
        return P + n * h[:, None], n
    us = np.linspace(*U, nu + 1)[:nu if wrap else nu + 1]; vs = np.linspace(*V, nv + 1); m = len(us); uu, vv = np.meshgrid(us, vs); Q = np.column_stack([uu.ravel(), vv.ravel()]); P, _ = lay(Q); F = []
    j, i = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); a = (j * m + i).ravel(); b = (j * m + (i + 1) % m).ravel(); F = np.vstack([np.column_stack([a, b, a + m]), np.column_stack([b, b + m, a + m])])
    if cut is not None: c = Q[F].copy(); c[:, :, 0] = np.where(c[:, :, 0].max(1, keepdims=True) - c[:, :, 0] > (U[1] - U[0]) / 2, c[:, :, 0] + (U[1] - U[0]), c[:, :, 0]) if wrap else c[:, :, 0]; F = F[~cut(P[F].mean(1))]
    N = normals(P, F); v, k = thin(P, F, tris); T.add((v, k, None), stuff, fine=(P, N), bone=bone)
    if fire: [burn(T, lay(q)[0], w, fire) for q, w in L]
    return lambda *q: tuple(x[0] for x in lay(np.array([q], float), False))
def domed(R, H, c=(0, 0, 0), k=.72):
    """The shape of a kiln: (places of a plane) -> points; and how far round and how far up it goes."""
    l = (R + H) * .5 * math.pi / 2; c = V3(*c)
    def f(Q): a, p = Q[:, 0] / R, np.clip(Q[:, 1] / l, 0, 1) * math.pi / 2; r = R * np.clip(np.cos(p), 0, 1) ** k; return c + np.column_stack([np.sin(a) * r, H * np.sin(p), np.cos(a) * r])
    return f, (-math.pi * R, math.pi * R), (0, l * .93)
def sods_on(T, P, r=.16, stuff='char_sod'): [T.add(lump((r * T.g.uniform(.8, 1.3), r * .42, r * T.g.uniform(.7, 1.1)), T.g, p, .22, 1, 1.8), stuff) for p in P]

# ------------------------------------------------------------------------------------------------ wood in stacks, and who lies in it
def cordwood(T, x0, x1, y0, top, z0=0., z1=-.45, r=.165, both=False, skip=None, split=.28, jut=.06, coal=.12, lit=(), nx=.012):
    """Logs laid one on another with their ends to us. top(x): how high. skip(x, y): where there is no wood. lit: (x, y, how far) where it glimmers behind."""
    g = T.g; M = {q: ([], []) for q in ('char_end', 'char_end2', 'char_end3', 'char_bark', 'char_coal')}; y, row = y0 + r * .92, 0; R_ = []
    def put_(q, V, F): v, f = M[q]; o = sum(map(len, v)); v.append(np.array(V)); f += [tuple(i + o for i in t) for t in F]
    while y < max(top(x) for x in np.linspace(x0, x1, 9)):
        x = x0 + r * (1 + (row % 2) * .85)
        while x < x1 - r * .55:
            q = r * g.uniform(.84, 1.06)
            if y + q * .6 < top(x) and not (skip and skip(x, y)):
                zz = z0 + g.normal(0, jut); a0 = g.uniform(0, TAU)
                if g.uniform() < split: A = a0 + np.array([0, .75, 1.5, 3.1]); K = q * np.array([1.05, 1.12, 1.05, .62])
                else: n = 6; A = a0 + np.arange(n) / n * TAU; K = q * g.uniform(.93, 1.05, n)
                n = len(A); C = np.column_stack([x + np.cos(A) * K + g.normal(0, nx), y + np.sin(A) * K + g.normal(0, nx)]); C[:, 0] = np.clip(C[:, 0], x0 + .004, x1 - .004); cap = 'char_coal' if g.uniform() < coal else str(g.choice(['char_end', 'char_end', 'char_end2', 'char_end3'])); put_(cap, [(*c, zz) for c in C], [(0, i, i + 1) for i in range(1, n - 1)])
                put_('char_bark' if cap != 'char_coal' else 'char_coal', [(*c, zz) for c in C] + [(*c, z1) for c in C], [t for i in range(n) for j in [(i + 1) % n] for t in ((i, i + n, j), (j, i + n, j + n))]); both and put_(cap, [(*c, z1) for c in C], [(0, i + 1, i) for i in range(1, n - 1)]); R_.append((x, y, q, zz)); n == 6 and cap != 'char_coal' and T.spot((x, y, zz), q * .42, (.055, .042, .034), .55, .9)
            x += q + r * g.uniform(.93, 1.03)
        y += r * 1.72; row += 1
    [T.add((np.concatenate(v), np.array(f), None), q) for q, (v, f) in M.items() if v]
    for x, y, d in lit: V = [(x, y, z0 - .16)] + [(np.clip(x + math.cos(a) * d * g.uniform(.6, 1.1), x0 + .02, x1 - .02), max(y0, y + math.sin(a) * d * g.uniform(.5, .9)), z0 - .16) for a in np.arange(8) / 8 * TAU]; T.add((np.array(V), np.array([(0, i + 1, (i + 1) % 8 + 1) for i in range(8)]), None), 'char_fire')
    return R_
def soles(T, p, d=(0, 0, 1), k=1., roll=0., stuff='char_skin'):
    """Two feet, seen from below, as one sees them who walks past."""
    y = math.degrees(math.atan2(d[0], d[2]))
    for s in (-1, 1):
        o = V3(*p) + turn((0, y, 0)) @ V3(s * .062 * k, 0, 0); R = (0, y, roll + s * 9)
        T.add(many([lump((.042, .060, .05), T.g, (0, -.062, 0), .05, 1), lump((.036, .070, .040), T.g, (s * .006, -.005, -.006), .04, 1), lump((.050, .045, .045), T.g, (0, .062, .0), .05, 1), *[lump((.0115, .020, .018), T.g, (s * (-.036 + i * .0185), .108 - .0075 * i * i * .5, .006), .02, 1) for i in range(5)]]), stuff, at=o, rot=R, size=k)
        T.spot(o + V3(0, -.05, .05) * k, .05 * k, SOOT, .7, .9); T.spot(o + V3(0, .06, .05) * k, .04 * k, SOOT, .55, .9)
def hand(T, w, d, k=1., stuff='char_skin', curl=.5, bone=None, up=(0, 1, 0)):
    g = T.g; d = unit(d); s = unit(np.cross(up, d)); n = np.cross(d, s); T.add(lump((.036 * k, .036 * k, .036 * k), g, w + d * .03 * k, .05, 1), stuff, bone=bone)
    for i in range(4): o = w + d * .055 * k + s * (i - 1.5) * .021 * k; e = o + d * .045 * k - n * .02 * curl * k; T.add(tube([o, e, e + (d * (1 - curl) - n * curl) * .045 * k], V3(.0125, .011, .007) * k, 4), stuff, bone=bone)
    T.add(tube([w + s * .03 * k, w + s * .065 * k + d * .035 * k, w + s * .06 * k + d * .07 * k], V3(.013, .012, .008) * k, 4), stuff, bone=bone)
def arm(T, a, e, w, k=1., stuff='char_skin', cloth=None, curl=.5, bone=None):
    a, e, w = V3(*a), V3(*e), V3(*w); T.add(tube([a, (a + e) / 2 + V3(0, .01, 0), e, (e + w) / 2, w], V3(.050, .047, .040, .038, .027) * k, 6), stuff, bone=bone); cloth and T.add(tube([a, (a + e) / 2, e * .85 + a * .15], V3(.064, .060, .056) * k, 6), cloth, bone=bone); hand(T, w, w - e, k, stuff, curl, bone)
def face(T, p, d=(0, 0, 1), k=1., pitch=0., roll=0., stuff='char_skin', agape=.6, eyes='pit', bone=None):
    """Somebody's head, black in the wrinkles, looking along d."""
    y = math.degrees(math.atan2(d[0], d[2])); a = V3(*p); R = turn((pitch, y, roll)); q = lambda *v: a + R @ (V3(*v) * k); T.add(many([lump((.078, .092, .092), T.g, (0, .022, -.012), .03, 2), lump((.056, .060, .058), T.g, (0, -.052 - .02 * agape, .030), .04, 1), lump((.014, .026, .020), T.g, (0, -.002, .088), .02, 1), *[lump((.020, .014, .018), T.g, (s * .040, -.012, .066), .02, 1) for s in (-1, 1)]]), stuff, at=a, rot=(pitch, y, roll), size=k, bone=bone)
    [T.add(lump((.019, .015, .012), T.g, (0, 0, 0), .02, 1), eyes, at=q(s * .030, .018, .072), rot=(pitch, y, roll), size=k, bone=bone) for s in (-1, 1)]; T.add(lump((.026, .012 + .022 * agape, .014), T.g, (0, 0, 0), .02, 1), 'pit', at=q(0, -.058 - .012 * agape, .076), rot=(pitch, y, roll), size=k, bone=bone); [T.spot(q(*v), r * k, SOOT, .8, .9) for v, r in (((-.03, .02, .08), .030), ((.03, .02, .08), .030), ((0, -.07, .085), .034), ((0, .10, 0), .07))]
def coals(T, c, r, h, n=26, hot=.3, stuff='char_coal', big=.075, bone=None):
    """A heap of charcoal, here and there one that is not out."""
    g = T.g; T.add(lump((r, h, r), g, c, .16, 2, 2.4), stuff, bone=bone)
    for i in range(n): a, d = g.uniform(0, TAU), r * math.sqrt(g.uniform(0, 1)); p = V3(c[0] + math.sin(a) * d, c[1] + h * math.sqrt(max(0, 1 - (d / r) ** 2)) * .95, c[2] + math.cos(a) * d); T.add(put(lump(big * V3(g.uniform(.6, 1.1), g.uniform(.5, .8), g.uniform(.9, 1.5)), g, (0, 0, 0), .16, 1, 5), p, (g.uniform(-40, 40), g.uniform(0, 180), 0)), stuff, bone=bone); g.uniform() < hot and T.spot(p, big * 1.05, FIRE_, .95, .6)
def ladder(T, a, b, w=.42, n=7, stuff='char_pole'):
    a, b = V3(*a), V3(*b); s = unit(np.cross(b - a, [0, 0, 1.] if abs(unit(b - a)[2]) < .8 else [0, 1., 0])) * w / 2; [T.pole(a + s * x, b + s * x * .85, .034, .028, stuff, n=5, k=3) for x in (-1, 1)]; [T.pole(a + (b - a) * t - s * 1.12, a + (b - a) * t + s * 1.12, .021, .021, stuff, n=4, k=2) for t in np.linspace(.10, .93, n)]
def vent(T, p, n, r=.12, lit=True):
    """A pipe of clay in the flank of a kiln: where it draws breath, and where the smoke comes from."""
    n = unit(n); p = V3(*p); T.add(tube([p - n * .15, p + n * .16, p + n * .20], [r * 1.12, r * 1.2, r * 1.42], 9), 'char_clay'); T.add(tube([p + n * .197, p + n * .206], [r * .98, r * .92], 9), 'pit'); T.spot(p + n * .15 + UP * r * 1.6, r * 1.8, SOOT, .9, .95, p + UP * r * 5)
    if lit: T.spot(p + n * .206 - UP * r * .35, r * .55, FIRE_, 1., .6)

# ------------------------------------------------------------------------------------------------ walls: a town of firewood
def lid(T, top, z=-.20, w=.36, seed=0):
    """Turf on top of the stack, so that the rain stays out and the smoke stays in."""
    g = T.g; X = np.linspace(-2.34, 2.34, 8)
    for a, b in zip(X[:-1], X[1:]): m = (a + b) / 2; T.add(lump(((b - a) * .60, .115, w), g, (np.clip(m, -2.34 + (b - a) * .6, 2.34 - (b - a) * .6), top(m) + .03, z), .16, 2, 2.2), 'char_sod' if g.uniform() < .4 else 'char_turf')
    for _ in range(5): x = g.uniform(-2, 2); T.spot((x, top(x) + .12, z), .34, ASH_, .55, 1.)
def behind(T, h, z=-.40): X = np.linspace(-2.34, 2.34, 9); V = np.array([(x, y, z) for y in (-.06, 1) for x in X]); V[9:, 1] = [h(x) for x in X]; F = [q for i in range(8) for q in ((i, i + 1, i + 9), (i + 1, i + 10, i + 9))]; T.add((V, np.array(F), None), 'pit'); T.add((np.array([(-2.34, .0, z), (2.34, 0, z), (2.34, h(2.3), z), (-2.34, h(-2.3), z), (-2.34, 0, -.62), (2.34, 0, -.62), (2.34, h(2.3), -.62), (-2.34, h(-2.3), -.62)]), np.array([(4, 7, 5), (5, 7, 6), (0, 3, 4), (4, 3, 7), (1, 5, 2), (5, 6, 2)]), None), 'char_bark')
WALL = dict(out=512, S=1024, web=80, blood=.12, light=1.12, relief=1.)
@make
def v_char_wall_a():
    """Firewood to the height of two men, with turf on it. Behind it something glimmers."""
    T = Thing('v_char_wall_a', 11, **WALL); h = lambda x: 4.42 + .14 * math.sin(x * 1.7 + 1) + .10 * math.sin(x * 4.1); behind(T, h); cordwood(T, -2.34, 2.34, 0, h, lit=((-1.1, 1.5, .75), (-.5, 2.1, .5), (1.45, 3.3, .55))); lid(T, h)
    for x in (-1.62, 1.70): T.pole((x, -.05, .20), (x + .05, 4.75, .06), .085, .070, 'char_burnt', n=7, bow=.02); T.rope([(x - .10, 3.1, .12), (x, 3.12, .24), (x + .11, 3.08, .12)], .022, k=2)
    coals(T, (.35, .0, .34), .42, .16, 12, 0.); return T
@make
def v_char_wall_b():
    """The same, looked at more closely. Not everything that lies in it is wood."""
    T = Thing('v_char_wall_b', 12, **{**WALL, 'out': 384}); h = lambda x: 4.55 + .16 * math.sin(x * 2.1 + 3) + .08 * math.sin(x * 5); H = [(-1.35, 1.62, .24), (.35, 2.55, .25), (1.45, 1.10, .23), (-.45, .82, .24), (1.2, 3.5, .22)]; skip = lambda x, y: any(math.hypot(x - a, y - b) < r + .13 for a, b, r in H) or abs(y - 1.95) < .30 and -.1 < x < .9; behind(T, h); cordwood(T, -2.34, 2.34, 0, h, skip=skip, lit=((-1.6, 3.4, .5),)); lid(T, h)
    for a, b, r in (H[0], H[2], H[4]): soles(T, (a, b - .01, .06), k=1.45, roll=T.g.uniform(-14, 14)); T.add(tube([(a, b, .02), (a, b, -.38)], [.16, .19], 7), 'char_sack')
    face(T, (.35, 2.52, .03), (.15, 0, 1), 1.75, 12, 8, agape=1.); arm(T, (.42, 2.32, -.05), (.50, 2.05, .30), (.42, 1.62, .40), 1.5, cloth='char_sack', curl=.3); face(T, (-.45, .84, .02), (-.2, 0, 1), 1.7, -4, -24, agape=.3); arm(T, (-.02, 2.02, -.05), (.10, 1.84, .26), (.02, 1.42, .34), 1.45, curl=.2)
    T.spot((.4, 2.3, .06), .18, GORE_, .85, .45, (.42, 1.5, .08)); T.spot((-1.35, 1.45, .06), .12, GORE_, .7, .45, (-1.33, .9, .08)); T.pole((2.02, -.05, .18), (1.98, 4.9, .04), .085, .07, 'char_burnt', n=7); return T
@make
def v_char_wall_c():
    """The flank of a kiln that is longer than one sees: turf in rows, and the fire looks out of the cracks."""
    T = Thing('v_char_wall_c', 13, **WALL); g = T.g; h = lambda x: 4.5; L = veins(g, 4, -2.0, 2.0, .5, 4.0, .34, .45, (0, .3), .050); f = lambda Q: np.column_stack([Q[:, 0], Q[:, 1], .34 * np.cos(np.clip(Q[:, 1] / 4.7, 0, 1) * math.pi / 2) ** .8 - .10]); crust(T, f, (-2.34, 2.34), (-.06, 4.62), L, 150, 140, 900, deep=.08, wide=.07, seed=7, sods=.36); T.add((np.array([(-2.34, 4.60, -.10), (2.34, 4.60, -.10), (2.34, 4.40, -.62), (-2.34, 4.40, -.62)]), np.array([(0, 1, 3), (1, 2, 3)]), None), 'char_turf'); sods_on(T, [(x, 4.58 + g.uniform(-.03, .05), g.uniform(-.35, -.12)) for x in np.linspace(-2.05, 2.05, 9)], .27)
    for i, x in enumerate(np.linspace(-2.1, 2.1, 8)): T.pole((x, -.05, .58), (x + g.normal(0, .03), 1.02 + g.uniform(0, .2), .52), .042, .034, 'char_pole', n=5, k=3)
    for k, y in enumerate(np.linspace(.12, .88, 6)): X = np.linspace(-2.30, 2.30, 16); T.add(tube([(x, y + g.normal(0, .014), .56 + (.052 if (i // 2 + k) % 2 else -.052)) for i, x in enumerate(X)], .045, 4, flat=.6), 'char_bark')
    for x in (-1.15, .95): vent(T, (x, 1.55, .27), (0, .10, 1), .15)
    return T
@make
def v_char_post():
    """What the fire left of a trunk; and it is not out."""
    T = Thing('v_char_post', 21, out=384, S=1024, web=80, blood=.05, light=1.12, relief=1.); g = T.g; charred(T, (0, 0, 0), .50, 5.5, 3, 1250); [T.add(tube(spline([(math.sin(a) * .42, .30, math.cos(a) * .42), (math.sin(a) * .78, .10, math.cos(a) * .78), (math.sin(a) * 1.02, -.06, math.cos(a) * 1.02)], 2), [.16, .15, .12, .09, .05], 6), 'char_burnt') for a in np.arange(5) / 5 * TAU + .3]; return T
def charred(T, c, R, H, seed=1, tris=900, seam=2, top=.62, w=.045, lean=(0, 0)):
    """A burnt trunk: scales of charcoal, broken off above, with a crack that glows all the way up."""
    g = np.random.default_rng(seed); c = V3(*c); nu, nv = 110, 150; L = veins(g, seam, -2.0 * R, 2.0 * R, .3, H * .72, .34, .22, (0, .15), w)
    def f(Q): a, y = Q[:, 0] / R, Q[:, 1]; q = np.clip(y / H, 0, 1); r = R * (top + (1 - top) * np.exp(-y / (H * .5)) + .35 * np.exp(-y / (R * .7))) * (1 - .35 * np.clip((q - .86) / .14, 0, 1)); jag = np.clip((q - .80) / .20, 0, 1) * .55 * R * nz(np.column_stack([np.sin(a) * 2.4, a * 0, np.cos(a) * 2.4]), 1.1, seed, 2); return c + np.column_stack([np.sin(a) * r + lean[0] * y, y - .06 + jag, np.cos(a) * r + lean[1] * y])
    crust(T, f, (-math.pi * R, math.pi * R), (0, H), L, nu, nv, tris, 'char_burnt', True, deep=.06, wide=.05, rough_=.05 * R ** .5, sods=.16, seed=seed); p = f(np.array([[0, H * .97]]))[0]; T.add(lump((R * top * .55, .12, R * top * .55), g, (c[0] + lean[0] * H, p[1] - .10, c[2] + lean[1] * H), .2, 1), 'char_coal')
@make
def v_char_stub():
    """As far as it stood when they came for the wood."""
    T = Thing('v_char_stub', 22, out=384, S=1024, web=80, blood=.05, light=1.12, relief=1.); charred(T, (0, 0, 0), .44, 1.75, 9, 520, 3, .8); g = T.g; [T.add(put(tube([(0, 0, -.45), (0, 0, .45)], [.11, .10], 6), (x, .11, z), (0, y, 0)), 'char_bark') for x, z, y in ((.62, .25, 40), (-.58, .3, -70), (.1, .7, 95))]; coals(T, (-.35, 0, .45), .30, .10, 8, .2); return T
@make
def v_char_low():
    """Two metres of firewood as high as the hip, between four stakes."""
    T = Thing('v_char_low', 23, out=384, S=1024, web=80, blood=.10, light=1.12, relief=1.); g = T.g; h = lambda x: .86 + .06 * math.sin(x * 5); cordwood(T, -.98, .98, 0, h, .26, -.26, .128, both=True, split=.3, lit=((-.3, .40, .30),)); [T.pole((x, -.05, z), (x * 1.03, 1.02, z * 1.05), .042, .034, 'char_pole', n=5, k=3) for x in (-.90, .90) for z in (-.33, .33)]; sods_on(T, [(x, h(x) + .02, g.normal(0, .04)) for x in (-.7, -.25, .2, .68)], .24); return T
@make
def v_char_far():
    """What one sees beyond the edge: two kilns that nobody watches any more."""
    T = Thing('v_char_far', 31, out=512, S=1024, web=80, blood=0, light=1.12, relief=1., scale=2.4); g = T.g
    for c, R, H, n, s in (((-1.3, -1.2, 0), 2.3, 3.8, 6, 3), ((2.3, -1.2, -1.4), 1.7, 2.9, 4, 5)): f, U, V = domed(R, H, c); crust(T, f, U, V, veins(g, n, U[0], U[1], .8, V[1] * .85, .42, .45, (0, .3), .075), 130, 70, 620, wrap=True, deep=.11, wide=.10, seed=s, sods=.42); T.add(tube([V3(*c) + UP * (H - .25), V3(*c) + UP * (H + .35)], [.42, .30], 8), 'char_clay')
    charred(T, (3.4, -1.2, 1.3), .30, 4.6, 7, 300, 1, .5, lean=(.06, 0)); return T
# ------------------------------------------------------------------------------------------------ the stair: firewood too
@make
def v_char_stair():
    """Eight steps of firewood, ends to the front, trodden soot on them. In two of them it still glows."""
    T = Thing('v_char_stair', 41, out=512, S=1024, web=80, blood=.12, light=1.12, relief=1.); g = T.g; P = [(2.0, -.10)] + [q for k in range(8) for q in ((2 - .5 * k, .25 * (k + 1)), (2 - .5 * (k + 1), .25 * (k + 1)))] + [(-2.0, -.10)]; n = len(P); nu = 4; X = np.linspace(-1.98, 1.98, nu + 1); V = np.array([(x, y, z) for x in X for z, y in P]); F = [q for j in range(nu) for i in range(n - 1) for a in [j * n + i] for q in ((a, a + n, a + 1), (a + 1, a + n, a + n + 1))]
    for j, o in ((0, 1), (nu, -1)): b = len(V); V = np.vstack([V, [(X[j], -.10, z) for z, _ in P]]); F += [q[::o] for i in range(n - 1) for a, c in [(j * n + i, b + i)] for q in ((a, a + 1, c), (a + 1, c + 1, c))]
    T.add((V, np.array(F), None), 'char_turf')
    for k in range(8):
        z, y = 2 - .5 * k, .25 * k; A, E, S_ = [], [], []; fv, ff, sv, sf = [], [], [], []; x = -1.98 + .125 + g.uniform(-.02, .02); lit = k in (2, 5)
        while x < 1.90: q = g.uniform(.112, .130); a0 = g.uniform(0, 1); zz = z + .055 + g.normal(0, .014); C = [(x + math.cos(a) * q, y + .122 + math.sin(a) * q * .97, zz) for a in a0 + np.arange(6) / 6 * TAU]; o = len(fv); fv += C; ff += [(o, o + i, o + i + 1) for i in range(1, 5)]; o = len(sv); sv += C + [(p[0], p[1], z - .02) for p in C]; sf += [t for i in range(6) for j in [(i + 1) % 6] for t in ((o + i, o + i + 6, o + j), (o + j, o + i + 6, o + j + 6))]; T.spot((x, y + .122, zz), q * .4, (.06, .045, .036), .5, .9); x += q + g.uniform(.122, .136)
        T.add((np.array(fv), np.array(ff), None), ('char_end', 'char_end2', 'char_end')[k % 3]); T.add((np.array(sv), np.array(sf), None), 'char_bark')
        if lit: T.add((np.array([(-1.5 + k * .1, y + .02, z + .012), (1.1 + k * .1, y + .02, z + .012), (1.1 + k * .1, y + .235, z + .012), (-1.5 + k * .1, y + .235, z + .012)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'char_fire')
        [T.spot((x, y + .26, z - d), g.uniform(.03, .07), SOOT, g.uniform(.4, .8), 1., (x + g.uniform(.5, 1.6), y + .26, z - d)) for x, d in zip(g.uniform(-1.9, .8, 5), g.uniform(.06, .44, 5))]
    for s in (-1, 1):
        for i in range(4): t0, t1 = i * 1.0, i * 1.0 + 1.15; T.add(tube([(s * (2.06 + g.normal(0, .02)), .5 * t + .10 + g.normal(0, .02), 2 - t) for t in np.linspace(t0, t1, 4)], [.15, .19, .18, .14], 6), 'char_sod' if i % 2 else 'char_turf')
        for t in (.3, 2.2, 3.6): T.pole((s * 2.20, .5 * t - .3 if t > .5 else -.05, 2 - t), (s * 2.16, .5 * t + .55, 2 - t), .036, .028, 'char_pole', n=5, k=3)
    return T

# ------------------------------------------------------------------------------------------------ light: only what comes through a crack
@make
def v_char_lamp_a():
    """Three poles, and a pot of clay on a chain with embers in it. It has cracked. That is the light."""
    T = Thing('v_char_lamp_a', 51, out=384, S=768, web=80, blood=.05, light=1.12, relief=1.); g = T.g; [T.pole((math.sin(a) * .46, -.05, math.cos(a) * .46), (-math.sin(a) * .10, 2.30, -math.cos(a) * .10), .036, .026, 'char_pole', n=5, k=3) for a in (.2, 2.3, 4.4)]; T.rope([(.1, 2.02, .06), (.10, 2.06, -.08), (-.1, 2.04, -.05), (-.08, 2.02, .1), (.1, 2.02, .06)], .022, k=2, n=5); T.add(tube([(0, 2.0, 0), (0, 1.62, 0)], .014, 5), 'rust')
    R, H = .27, .27; c = V3(0, 1.36, 0); l = R * math.pi; L = veins(g, 6, -math.pi * R, math.pi * R, .15, l * .80, .13, .5, (0, .4), .024); f = lambda Q: c + np.column_stack([np.sin(Q[:, 0] / R) * np.sin(Q[:, 1] / l * math.pi) * R, -np.cos(Q[:, 1] / l * math.pi) * H, np.cos(Q[:, 0] / R) * np.sin(Q[:, 1] / l * math.pi) * R]); crust(T, f, (-math.pi * R, math.pi * R), (l * .02, l * .86), L, 60, 40, 330, 'char_clay', True, deep=.012, wide=.018, rough_=.012, sods=0); T.add(lathe([(.10, .22), (.15, .235), (.155, .27), (.115, .28), (.10, .25)], 10), 'char_clay', at=c); T.add(lump((.10, .05, .10), g, c + UP * .24, .1, 1), 'char_fire'); return T
@make
def v_char_lamp_w():
    """An iron door in the wood, a hand wide open."""
    T = Thing('v_char_lamp_w', 52, out=256, S=512, web=80, blood=.05, light=1.12, relief=1.); g = T.g; T.add(board((0, -.30, .03), (0, .32, .03), .62, .10, g, (0, 0, 1)), 'char_clay'); T.add(board((0, -.20, .085), (0, .20, .085), .40, .02, g, (0, 0, 1)), 'char_fire'); [T.add(tube([(x, -.22, .115), (x, .22, .115)], .014, 5), 'rust') for x in (-.13, -.045, .045, .13)]; [T.add(tube([(-.23, y, .11), (.23, y, .11)], .020, 5), 'rust') for y in (-.22, .22)]; T.add(put(board((0, -.22, 0), (0, .22, 0), .40, .025, g, (0, 0, 1)), (.38, 0, .22), (0, -62, 0)), 'rust'); T.spot((0, .42, .06), .26, SOOT, .95, .95, (0, .75, .03)); return T
@make
def v_char_lamp_b():
    """Raked out of the kiln and forgotten."""
    T = Thing('v_char_lamp_b', 53, out=256, S=512, web=80, blood=0, light=1.12, relief=1.); coals(T, (0, -.03, 0), .46, .20, 24, .55, big=.085); T.pole((-.5, .02, .35), (.35, .36, -.35), .022, .018, 'char_pole', n=5, k=2); return T

# ------------------------------------------------------------------------------------------------ the great thing
@make
def v_char_great():
    """The mother kiln: seven metres of turf, older than the camp. Its door is a mouth, and they have fed it."""
    T = Thing('v_char_great', 61, out=1024, S=1536, web=80, blood=.18, light=1.10, relief=1.); g = T.g; R, H = 3.15, 6.0; f, U, V = domed(R, H); mw, mh, my = 1.22, 1.05, 1.42; inside = lambda P, k=1.: (np.abs(P[:, 0]) / (mw * k)) ** 2.3 + (np.abs(P[:, 1] - my) / (mh * k)) ** 2.0 < 1
    L = [(P, w) for P, w in veins(g, 13, U[0], U[1], .5, V[1] * .90, .46, .50, (0, .45), .075) if not (np.abs(P[:, 0]) < 1.75).any() or P[:, 1].min() > 2.9]; crust(T, f, U, V, L, 240, 130, 2100, wrap=True, cut=lambda P: inside(P, 1.02) & (P[:, 2] > 0), deep=.13, wide=.10, rough_=.09, sods=.42, seed=5)
    A = np.arange(22) / 22 * TAU; lip = lambda k, z: np.array([(math.copysign(abs(math.cos(a)) ** .87, math.cos(a)) * mw * k, my + math.copysign(abs(math.sin(a)) ** 1., math.sin(a)) * mh * k + (.10 * math.cos(a * 2) if math.sin(a) > 0 else 0) * k, z) for a in A]); zf = lambda y: math.sqrt(max(0, 1)) * R * max(.1, 1 - (y / H) ** 2) ** .36 - .10
    Lp = lip(1.06, 0); Lp[:, 2] = [zf(y) * math.cos(min(1.2, abs(x) / R)) + .04 for x, y, _ in Lp]; T.add(tube(np.vstack([Lp, Lp[:1]]), .25, 8, cap=False, shape=lambda a, i: 1 + .16 * math.sin(i * 1.9 + a) + .10 * math.sin(i * 3.7)), 'char_clay')
    R0 = [Lp, lip(.98, 0) * [1, 1, 0] + np.column_stack([A * 0, A * 0, Lp[:, 2] - .35]), lip(.90, R - 1.25), lip(.62, R - 2.0)]; W_ = np.vstack([*R0, [[0, my - .2, R - 2.3]]]); m = len(A); F = [q for j in range(3) for i in range(m) for a, b in [(j * m + i, j * m + (i + 1) % m)] for q in ((a, b, a + m), (b, b + m, a + m))] + [(3 * m + i, 3 * m + (i + 1) % m, 4 * m) for i in range(m)]; T.add((W_, np.array(F), None), 'char_coal')                    # the throat
    T.add(lump((.98, .36, .85), g, (0, my - mh + .12, R - .95), .18, 2, 2.6), 'cinder'); [T.add(put(lump(V3(.13, .09, .17) * g.uniform(.7, 1.3), g, (0, 0, 0), .18, 1, 5), (x, my - mh + .16 + .32 * math.sqrt(max(0, 1 - x * x)), z), (g.uniform(-30, 30), g.uniform(0, 180), 0)), 'char_fire' if g.uniform() < .6 else 'char_coal') for x, z in zip(g.uniform(-.8, .8, 20), g.uniform(R - 1.5, R - .35, 20))]; T.spot((0, my - .1, R - 2.1), 1.0, FIRE_, 1., .6); T.spot((0, my + .1, R - 1.5), .8, (.9, .20, .02), .55, .6)
    for i, x in enumerate(np.linspace(-.92, .92, 7)): y = my + mh * (1 - abs(x / mw) ** 2.3) ** .5 + .08; l = g.uniform(.46, .78); z = zf(y) + .06; T.add(tube([(x, y + .16, z - .06), (x * .97, y - l * .5, z + .08), (x * .95 + g.normal(0, .03), y - l, z + .12)], [.125, .10, .030], 6), 'char_tooth')            # teeth: logs, burnt to a point
    for i, x in enumerate(np.linspace(-.80, .80, 6)): y = my - mh * (1 - abs(x / mw) ** 2.3) ** .5 - .06; l = g.uniform(.34, .56); z = zf(y) + .06; T.add(tube([(x, y - .16, z), (x, y + l * .5, z + .06), (x + g.normal(0, .03), y + l, z + .03)], [.12, .095, .028], 6), 'char_tooth')
    arm(T, (-.42, my - .62, R - .55), (-.40, my - .50, R + .10), (-.52, my - .92, R + .42), 1.75, curl=.2); arm(T, (.55, my - .55, R - .6), (.62, my - .30, R + .08), (.50, my - .52, R + .55), 1.7, curl=-.2); face(T, (.10, my - .52, R - .10), (.1, 0, 1), 1.9, 16, 14, agape=1.); soles(T, (-.05, my + .25, R - .72), (0, 0, 1), 1.9, 10)
    for x, y in ((-.72, my + mh + .75), (.78, my + mh + .85)):                                                                            # two stoke holes over it: one cannot help seeing eyes
        z = zf(y) * math.cos(x / R * 1.1) + .02; T.add(tube([(x, y, z - .30), (x, y, z + .10), (x, y + .01, z + .15)], [.27, .29, .33], 10), 'char_clay'); T.add(tube([(x, y, z + .140), (x, y, z + .156)], [.23, .20], 10), 'pit'); T.spot((x, y - .10, z + .16), .15, FIRE_, 1., .6); T.spot((x, y - .13, z + .16), .07, HOT_, 1., .6); T.spot((x, y + .40, z), .36, SOOT, .95, .95, (x * .9, y + 1.5, z - .5))
    T.add(lathe([(.95, -.25), (.86, .10), (.66, .42), (.62, .95), (.74, 1.02), (.74, 1.12), (.52, 1.12), (.48, .7)], 14), 'char_clay', at=(0, H - .10, 0)); T.spot((0, H + .95, 0), .8, SOOT, .95, .95); T.add(lump((.46, .06, .46), g, (0, H + .72, 0), .1, 1), 'char_fire')
    ladder(T, (2.05, -.05, 3.05), (1.30, 4.15, 1.90), .60, 11); [T.add(tube([(x, -.05, z), (x * .93, 1.15 + g.uniform(-.1, .1), z * .93)], [.085, .070], 6), 'char_burnt') for x, z in ((-2.3, 2.62), (-1.62, 3.05), (2.95, 1.9), (-3.1, 1.6), (3.45, .2), (-3.45, .3))]
    T.add(lump((1.55, .16, .9), g, (0, -.02, R + .55), .22, 2, 2.4), 'char_ash'); coals(T, (.95, 0, R + .75), .42, .20, 12, .35); [T.add(tube([(x, .10, R + z), (x + dx, .13, R + z + dz)], [.036, .030], 5), 'bone') for x, z, dx, dz in ((-.9, .7, .35, .1), (-.5, 1.0, .1, .32), (.2, 1.05, .36, -.05))]; T.add(lump((.085, .095, .10), g, (-.25, .16, R + .72), .05, 2), 'bone'); [T.add(lump((.022, .022, .02), g, (-.25 + s * .034, .165, R + .81), .02, 1), 'pit') for s in (-1, 1)]
    T.spot((0, my - mh, R + .2), .55, GORE_, .9, .4, (0, .05, R + .8)); return T

# ------------------------------------------------------------------------------------------------ set pieces
@make
def v_char_kiln():
    """A kiln as high as a hut. Put your ear to it. No, do not."""
    T = Thing('v_char_kiln', 71, out=512, S=1024, web=80, blood=.10, light=1.12, relief=1.); g = T.g; R, H = 1.45, 2.35; f, U, V = domed(R, H); q = crust(T, f, U, V, veins(g, 8, U[0], U[1], .35, V[1] * .88, .27, .50, (0, .45), .046), 170, 90, 1000, wrap=True, deep=.065, wide=.055, seed=3); p, n = q(0, .55); vent(T, p, n, .15); T.add(lathe([(.34, -.15), (.28, .10), (.27, .32), (.33, .36), (.33, .42), (.22, .42), (.20, .2)], 10), 'char_clay', at=(0, H - .05, 0)); T.spot((0, H + .35, 0), .34, SOOT, .95, .95)
    ladder(T, (-1.15, -.04, 1.35), (-.62, 2.05, .72), .40, 6); [T.pole((math.sin(a) * 1.72, -.05, math.cos(a) * 1.72), (math.sin(a) * 1.60, .55, math.cos(a) * 1.60), .045, .036, 'char_burnt', n=5, k=2) for a in (.75, 1.3, 1.95, 2.7, 3.5, 4.2)]; coals(T, (.62, 0, 1.62), .28, .12, 9, .4); T.add(lump((.5, .07, .34), g, (-.1, -.01, 1.75), .2, 1), 'char_ash'); return T
@make
def v_char_stack():
    """What is to go in next: cut to length, all of it, and laid straight."""
    T = Thing('v_char_stack', 72, out=384, S=1024, web=80, blood=.22, light=1.12, relief=1.); g = T.g; h = lambda x: 1.62 - .22 * (x / 1.3) ** 2; H = [(-.58, .98, .22), (.62, .55, .22), (.10, 1.18, .24)]; cordwood(T, -1.35, 1.35, 0, h, .52, -.52, .135, both=True, skip=lambda x, y: any(math.hypot(x - a, y - b) < r + .06 for a, b, r in H), lit=()); [T.pole((x, -.05, z), (x * 1.04, 1.85, z), .055, .045, 'char_burnt', n=6, k=3) for x in (-1.42, 1.42) for z in (-.36, .36)]
    for a, b, r in H[:2]: T.add(tube([(a, b, .44), (a, b, .1), (a, b, -.52)], [.13, .17, .19], 7), 'char_sack'); soles(T, (a, b, .50), k=1.4, roll=g.uniform(-12, 12))
    face(T, (.10, 1.18, .47), (.1, 0, 1), 1.6, 14, 10, agape=.9); arm(T, (.28, 1.10, .40), (.40, .92, .72), (.30, .56, .80), 1.35, cloth='char_sack', curl=.2); T.rope([(-1.45, 1.2, .42), (-.5, 1.52, .57), (.5, 1.50, .57), (1.45, 1.1, .42)], .026, k=3, n=5); sods_on(T, [(x, h(x) + .0, g.normal(0, .14)) for x in (-.9, -.35, .3, .85)], .34); T.spot((.3, 1.0, .55), .16, GORE_, .9, .4, (.32, .05, .6)); T.spot((-.58, .9, .55), .12, GORE_, .8, .4, (-.55, .1, .6)); return T
def standing(T, c, a, l=1.75, stuff='char_sack', bare=True, lean=.42):
    """Somebody bound like a log and stood up in the ring, leaning on the pole."""
    g = T.g; d = V3(-math.sin(a), 0, -math.cos(a)); s = np.cross(UP, d); up = unit(UP + d * lean); b = V3(*c); P = lambda t: b + up * l * t; T.add(tube([P(.0), P(.12), P(.30), P(.52), P(.70), P(.82), P(.86)], [.085, .10, .125, .165, .195, .13, .06], 7, flat=.78), stuff); n = -d; face(T, P(.935) + n * .01, n, 1.12, g.uniform(-5, 30), g.uniform(-25, 25), agape=g.uniform(.1, 1.), stuff='char_skin') if bare else T.add(lump((.10, .125, .11), g, P(.94), .08, 2), stuff)
    for t in (.24, .48, .66): r = .15 if t < .4 else .20; X = [P(t) + (s * math.sin(q) * r + n * math.cos(q) * r * .85) + UP * .012 * math.sin(q * 3) for q in np.linspace(0, TAU, 9)]; T.add(tube(X, .014, 4, cap=False), 'rope')
@make
def v_char_meiler():
    """A kiln that is not finished yet. One stands the long ones round the pole, then the short ones, then the turf."""
    T = Thing('v_char_meiler', 73, out=384, S=1024, web=80, blood=.25, light=1.12, relief=1.); g = T.g; T.pole((0, -.05, 0), (.04, 3.1, .02), .085, .062, 'char_burnt', n=7)
    for i in range(9): a = (i + g.uniform(-.12, .12)) / 9 * TAU + .1; standing(T, (math.sin(a) * .92, -.02, math.cos(a) * .92), a, g.uniform(1.62, 1.86), ('char_sack', 'dun', 'char_sack')[i % 3], i % 4 != 2)
    for i in range(15): a = 1.35 + i / 15 * 3.7 + g.uniform(-.06, .06); T.add(tube([(math.sin(a) * 1.42, -.05, math.cos(a) * 1.42), (math.sin(a) * .98, g.uniform(1.0, 1.3), math.cos(a) * .98)], [.105, .09], 6), 'char_bark')
    R, H = 1.62, 1.9; f, U, V = domed(R, H); crust(T, f, (R * 2.0, R * 4.35), (0, V[1] * .42), (), 70, 30, 260, deep=0, seed=11); sods_on(T, [(math.sin(a) * 1.75, .06, math.cos(a) * 1.75) for a in (.9, 1.25, 4.9, 5.2)], .20); T.spot((0, .1, 1.1), .5, GORE_, .7, .4); [T.spot((math.sin(a) * .85, 1.4, math.cos(a) * .85), .09, GORE_, .8, .4, (math.sin(a) * .98, .5, math.cos(a) * .98)) for a in (.1, .8, 5.7)]; return T
@make
def v_char_hut():
    """Where a burner sleeps for ten nights with one eye open. A cone of poles with turf on it."""
    T = Thing('v_char_hut', 74, out=384, S=1024, web=80, blood=.10, light=1.12, relief=1.); g = T.g; R, H = 1.55, 2.75; f = lambda Q: np.column_stack([np.sin(Q[:, 0] / R) * R * (1 - .90 * Q[:, 1]) , H * Q[:, 1] * 1.02, np.cos(Q[:, 0] / R) * R * (1 - .90 * Q[:, 1])]); crust(T, lambda Q: f(Q * [1, 1 / H]), (-math.pi * R, math.pi * R), (0, H * .97), (), 150, 90, 900, wrap=True, cut=lambda P: (np.abs(P[:, 0]) < .40 - .10 * np.clip(P[:, 1] - .8, 0, 1)) & (P[:, 1] < 1.32) & (P[:, 2] > 0), sods=.34, seed=8, rough_=.07)
    for a in np.arange(9) / 9 * TAU + .2: d = V3(math.sin(a), 0, math.cos(a)); T.pole(d * .24 + UP * 2.35, -d * .30 + UP * (3.15 + g.uniform(-.15, .2)), .038, .026, 'char_burnt', n=5, k=2)
    for x in (-.44, .44): T.pole((x, -.05, 1.62), (x * .72, 1.42, 1.02), .055, .045, 'char_pole', n=6, k=3)
    T.pole((-.50, 1.36, 1.08), (.50, 1.40, 1.08), .05, .045, 'char_pole', n=6, k=2); T.add((np.array([(-.46, -.02, 1.38), (.46, -.02, 1.38), (.36, 1.40, .80), (-.36, 1.40, .80)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit'); T.add((np.array([(.40, .02, 1.60), (.02, .05, 1.52), (.10, .75, 1.30), (.05, 1.36, 1.10), (.42, 1.36, 1.10)]), np.array([(0, 2, 1), (0, 4, 2), (4, 3, 2)]), None), 'char_sack'); arm(T, (-.18, .10, 1.30), (-.14, .10, 1.68), (-.26, .06, 2.0), 1.2, cloth='char_sack', curl=.2); T.spot((-.2, .05, 1.8), .30, GORE_, .9, .4); coals(T, (.95, 0, 1.45), .26, .10, 8, .3)
    T.pole((-.95, -.05, 1.55), (-1.05, 1.95, .75), .026, .022, 'char_pole', n=5, k=2); T.add(put(tube([(-.26, 0, 0), (.26, 0, 0)], [.022, .022], 5), (-1.05, 1.95, .75), (0, 15, 0)), 'rust'); return T

# ------------------------------------------------------------------------------------------------ what breaks
@make
def v_char_sack():
    T = Thing('v_char_sack', 81, out=256, S=512, web=80, blood=.05, light=1.12, relief=1.); g = T.g; T.add(lathe([(.001, .0), (.27, .01), (.32, .14), (.31, .40), (.25, .62), (.20, .70), (.235, .78), (.20, .76)], 11), 'char_sack'); coals(T, (0, .66, 0), .18, .12, 9, .12, big=.062); coals(T, (.34, 0, .22), .15, .06, 5, 0., big=.06); T.spot((0, .5, .28), .22, SOOT, .8, .9, (0, .1, .32)); T.rope([(.22, .66, .05), (0, .64, .23), (-.22, .66, 0), (0, .67, -.22), (.22, .66, .05)], .016, k=2, n=4); return T
@make
def v_char_tar():
    """Tar, and whatever fell in."""
    T = Thing('v_char_tar', 82, out=256, S=512, web=80, blood=0, light=1.12, relief=1.); g = T.g; n = 11; [T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for y, r in ((0, .27), (.25, .33), (.55, .33), (.84 + g.uniform(-.03, .03), .28))], .092, 4, flat=.35), 'char_plank') for a in np.arange(n) / n * TAU]; [T.add(tube([(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 13)], .020, 4, cap=False), 'rust') for y, r in ((.16, .345), (.66, .355))]; T.add(lathe([(.30, .70), (.18, .73), (.001, .725)], 11), 'tar'); [T.add(tube([(math.sin(a) * .31, .84, math.cos(a) * .31), (math.sin(a) * .385, .5, math.cos(a) * .385), (math.sin(a) * .39, .5 - l, math.cos(a) * .39)], [.05, .045, .012], 5, flat=.5), 'tar') for a, l in ((.3, .35), (.9, .2), (5.8, .42), (3., .3))]; hand(T, V3(.06, .74, .04), V3(.1, 1, .15), 1.3, 'tar', .35); return T
@make
def v_char_block():
    """Where it is cut to length."""
    T = Thing('v_char_block', 83, out=256, S=512, web=80, blood=.5, light=1.12, relief=1.); g = T.g; T.add(tube([(0, -.02, 0), (0, .2, 0), (0, .50, 0)], [.36, .32, .31], 11, cap=False, shape=lambda a, i: 1 + .06 * math.sin(a * 5)), 'char_bark'); T.add(lathe([(.31, .50), (.001, .51)], 11), 'char_end3'); T.spot((.05, .5, .05), .22, GORE_, .95, .35, (.12, .1, .36)); T.pole((-.12, .50, .02), (-.62, 1.05, -.28), .024, .022, 'char_pole', n=5, k=2); T.add(put(board((0, -.11, 0), (0, .11, 0), .17, .035, g, (1, 0, 0)), (-.02, .52, .03), (0, 60, 40)), 'rust'); arm(T, (.32, .02, .30), (.42, .05, .52), (.22, .05, .72), 1.15, cloth='char_sack'); [T.add(put(tube([(0, 0, -.2), (0, 0, .2)], [.07, .065], 5), (x, .06, z), (0, y, 0)), 'char_bark') for x, z, y in ((.5, -.1, 30), (-.45, .35, -50))]; return T
@make
def v_char_coop():
    """The hens were first. They got away; what is left of the coop still smokes."""
    T = Thing('v_char_coop', 84, out=256, S=512, web=80, blood=.15, light=1.12, relief=1.); g = T.g; [T.pole((x, -.02, z), (x, .62, z), .022, .02, 'char_burnt', n=4, k=2) for x in np.linspace(-.42, .42, 6) for z in (-.27, .27)]; [T.pole((x, .30, z), (x, .62 + (.0), z), .02, .02, 'char_burnt', n=4, k=2) for x in (-.42, .42) for z in (-.09, .09)]; [T.add(put(board((-.5, 0, 0), (.5, 0, 0), .34, .03, g, (0, 1, 0)), (0, .72, s * .15), (s * 32, 0, 0)), 'char_plank') for s in (-1, 1)]; T.add(board((-.46, .05, 0), (.46, .05, 0), .56, .05, g, (0, 1, 0)), 'char_plank'); coals(T, (.05, .06, 0), .24, .10, 9, .6, big=.05); [T.add(blades((g.uniform(-.4, .4), .08, g.uniform(-.2, .3)), (0, .4, 1), g, 4, .16, .03), 'crow') for _ in range(4)]; return T
@make
def v_char_brush():
    """What grows here: nothing. What stuck in the ground when it burned."""
    T = Thing('v_char_brush', 85, out=192, S=384, web=60, blood=0, light=1.12); g = T.g
    for i in range(9): a = i / 9 * TAU + g.uniform(-.3, .3); l = g.uniform(.4, .95); p = V3(math.sin(a) * .10, -.03, math.cos(a) * .10); e = p + V3(math.sin(a) * l * .5, l, math.cos(a) * l * .5); m = (p + e) / 2 + g.normal(0, .05, 3); T.add(tube([p, m, e], [.022, .016, .003], 4), 'char_burnt'); q = m + V3(g.normal(0, .16), .22, g.normal(0, .16)); T.add(tube([m, q], [.012, .002], 3), 'char_burnt'); g.uniform() < .45 and T.spot(e, .055, FIRE_, 1., .6)
    return T

# ------------------------------------------------------------------------------------------------ who works here
SKIN = ('pallor', (.120, .108, .104)); RAG = ('dun', (.066, .058, .056)); COAT = ('dun', (.105, .088, .078))
@make
def v_char_carrier():
    """A soot carrier: a small old man bent under a basket larger than himself. Not everything in it is coal."""
    def load(T, at, q):
        k, g = q.k, T.g; c = q(0, 1.30, 0); z = min(q.ask(q(0, y, -.5))[0][2] for y in (1.0, 1.2, 1.35)) - .22 * k; c = V3(0, c[1] + .12 * k, z); n = 14; pr = [(-.42, .13), (-.20, .20), (.08, .27), (.36, .335), (.60, .37)]
        T.add(lathe([(.001, -.42), *[(r * .94, y) for y, r in pr]], n), 'pit', at=c, size=k, bone='chest')
        for i in range(n): a = i / n * TAU; T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for y, r in pr], .019 * k, 4, flat=.5), 'char_pole', bone='chest')
        for j, (y, r) in enumerate(((-.36, .15), (-.24, .19), (-.10, .225), (.05, .265), (.20, .30), (.35, .335), (.50, .36), (.60, .375))): T.add(tube([c + V3(math.sin(a) * (r + (.014 if (i + j) % 2 else -.006)), y, math.cos(a) * (r + (.014 if (i + j) % 2 else -.006))) * k for i, a in enumerate(np.linspace(0, TAU, n * 1 + 1))], (.030 if j < 7 else .034) * k, 4, cap=False, flat=.6), 'char_bark', bone='chest')
        coals(T, c + UP * .56 * k, .33 * k, .16 * k, 15, .28, big=.082 * k, bone='chest'); a = c + V3(.16, .58, .10) * k; arm(T, a, a + V3(.18, .20, .10) * k, a + V3(.36, .02, .20) * k, 1.0 * k, 'char_skin', curl=.3, bone='chest'); face(T, c + V3(-.17, .70, .10) * k, (-.3, 0, 1), 1.0 * k, 20, 24, bone='chest')
        for s in (-1, 1): X = [c + V3(s * .17, .30, .20) * k, q.ask(q(s * .13, 1.50, .05))[0] + V3(0, .015, 0), q.ask(q(s * .15, 1.32, .30))[0] + V3(0, 0, .012), q.ask(q(s * .20, 1.12, .10))[0], c + V3(s * .15, -.20, .12) * k]; T.add(tube(spline(X, 3), .022 * k, 4, flat=.4), 'char_sack', bone='chest')
    return QB.body('v_char_carrier', tall=1.50, wide=1.02, gaunt=.75, hump=.85, lean=30, neck=.8, arm=1.12, leg=.84, head='old+cowl', skin=SKIN, wears=[('breeches', RAG), ('shirt', ('dun', (.12, .10, .088))), ('apron', ('dun', (.045, .040, .038))), 'cord', ('wraps', 'char_sack')], claws=.012, blood=.25, tilt=(-14, 0, 0), extra=load)
@make
def v_char_stoker():
    """A stoker: tall, dry, in a leather apron to the ground. Where he had a right hand they fitted a rake."""
    def rake(T, at, q):
        k = q.k; h, e = at['handR'], at['foreR']; d = unit(h - e); s = unit(np.cross(d, [0, 0, 1.])); n = np.cross(s, d); a = h - d * .20 * k; b = h + d * .86 * k; T.add(tube([a, h, b], [.030 * k, .026 * k, .024 * k], 6), 'rust', bone='handR'); [T.add(tube([a + d * t * k - s * .055 * k, a + d * t * k - n * .055 * k, a + d * t * k + s * .055 * k, a + d * t * k + n * .055 * k, a + d * t * k - s * .055 * k], .018 * k, 4, cap=False), 'rust', bone='handR') for t in (.04, .14)]; T.add(tube([b - n * .34 * k, b + n * .34 * k], .030 * k, 5), 'rust', bone='handR'); T.add(tube([b - n * .20 * k, h + d * .35 * k, b + n * .20 * k], .014 * k, 4), 'rust', bone='handR')
        for i, t in enumerate(np.linspace(-.31, .31, 6)): p = b + n * t * k; X = [p, p + d * .16 * k, p + d * .30 * k - s * .07 * k, p + d * .34 * k - s * .20 * k]; T.add(tube(X, V3(.017, .016, .012, .002) * k, 5), 'rust', bone='handR'); burn(T, X[1:], .022 * k, 1., 0)
        T.spot(h, .10 * k, GORE_, .95, .4, h - d * .16 * k)
        p = q.p; o = at['head']; T.add(lathe([(.125, -.16), (.135, -.02), (.128, .10), (.09, .175), (.001, .20)], 12), 'rust', at=o + V3(0, .05, .01) * k, size=k, bone='head'); T.add(tube([o + V3(math.sin(a) * .142, -.02, .01 + math.cos(a) * .142) * k for a in np.linspace(0, TAU, 13)], .014 * k, 4, cap=False), 'rust', bone='head')                                                             # a stove pipe with its lid on, and a grate to look through
        for x in (-.052, -.018, .018, .052): c = o + V3(x, .055, .150 - x * x * 4) * k; T.add(tube([c - UP * .055 * k, c + UP * .045 * k], .0095 * k, 4), 'char_fire', bone='head')
        T.add(tube([o + V3(-.04, .24, -.05) * k, o + V3(-.04, .40, -.07) * k, o + V3(-.10, .47, -.08) * k], V3(.040, .038, .042) * k, 7), 'rust', bone='head')
    return QB.body('v_char_stoker', tall=2.16, wide=.96, gaunt=.85, lean=7, neck=1.05, arm=1.22, leg=1.05, head='none', skin=SKIN, wears=[('breeches', RAG), ('boots', 'char_burnt' if 'TEX' in globals() else RAG), ('shirt', ('dun', (.085, .072, .066))), ('apron', ('oxblood', (.095, .060, .042)), dict(long=1.15)), ('bracers', ('oxblood', (.07, .05, .04))), 'belt'], L=None, blood=.65, extra=rake)
@make
def v_char_golem():
    """A kiln golem: a kiln that got up. It has a door, and it opens it."""
    def shell(T, at, q):
        k, g = q.k, T.g; b = at['hips'] - UP * .16 * k; t = at['head'][1] + .16 * k; R, H = .66 * k, t - b[1]; c = V3(0, b[1], .02 * k); f, U, V = domed(R, H, c, .62); L = [(P, w) for P, w in veins(g, 7, U[0], U[1], .12 * k, V[1] * .85, .17 * k, .5, (0, .4), .026 * k) if not ((np.abs(P[:, 0]) < .26 * k) & (P[:, 1] < .80 * k)).any()]; crust(T, f, U, V, L, 110, 60, 1150, 'char_turf', True, cut=lambda P: (np.abs(P[:, 0]) < .20 * k) & (P[:, 1] - c[1] > .10 * k) & (P[:, 1] - c[1] < .56 * k) & (P[:, 2] > 0), deep=.035 * k, wide=.032 * k, rough_=.05 * k, sods=.19 * k, seed=4, bone='chest')
        w = R * .93; X = [c + V3(x, y, w * .98 - .05 * y * y) * [1 * k, k, 1] for x, y in ((-.20, .08), (-.215, .30), (-.17, .47), (0, .56), (.17, .47), (.215, .30), (.20, .08))]; T.add(tube(X, .055 * k, 6), 'char_clay', bone='chest'); T.add(tube([X[0], X[-1]], .055 * k, 6), 'char_clay', bone='chest'); B = [c + V3(x * k, y * k, w * .55) for x, y in ((-.21, .08), (.21, .08), (.21, .42), (0, .56), (-.21, .42))]; T.add((np.array(B), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]), None), 'char_fire', bone='chest'); T.spot(c + V3(0, .42 * k, w * .55), .20 * k, (.35, .05, .01), .8, .6); [T.add(tube([V3(x * k, c[1] + .10 * k, w * .80), V3(x * k, c[1] + (.50 - abs(x)) * k, w * .80)], .016 * k, 5), 'rust', bone='chest') for x in (-.10, 0, .10)]; coals(T, c + V3(0, .10 * k, w * .74), .17 * k, .08 * k, 8, .8, big=.05 * k, bone='chest')
        T.add(put(board((0, -.22, 0), (0, .24, 0), .36, .03, g, (0, 0, 1)), c + V3(.40 * k, .32 * k, w * 1.02), (0, -70, 6), k), 'rust', bone='chest'); T.add(lathe([(.17, -.10), (.135, .06), (.13, .22), (.17, .25), (.17, .30), (.11, .30), (.10, .12)], 9), 'char_clay', at=c + UP * (H - .05 * k), size=k, bone='chest'); T.spot(c + UP * (H + .2 * k), .20 * k, SOOT, .9, .9)
        for x, y, z in ((-.16, .86, 1), (.17, .90, 1)): o = c + V3(x * k, y * k, R * .80); T.add(tube([o, o + V3(0, .0, .10) * k], [.060 * k, .072 * k], 8), 'char_clay', bone='chest'); T.spot(o + V3(0, 0, .10) * k, .05 * k, FIRE_, 1., .6)
        for s in 'LR': a, e, h = at['arm' + s], at['fore' + s], at['hand' + s]; sd = 1 if s == 'L' else -1; [T.add(put(lump(V3(r * 1.15, r, r) * k, g, (0, 0, 0), .18, 2, 2.6), p), 'char_turf' if i % 2 else 'char_clay', bone=b_) for i, (p, r, b_) in enumerate(((a + V3(sd * .10, -.02, 0) * k, .17, 'arm' + s), ((a + e) / 2 + V3(sd * .02, 0, 0), .13, 'arm' + s), (e, .14, 'fore' + s), ((e + h) / 2, .15, 'fore' + s), (h + unit(h - e) * .06 * k, .165, 'hand' + s)))]; burn(T, [a + V3(sd * .22, 0, .08) * k, (a + e) / 2 + V3(sd * .10, 0, .12) * k, e + V3(sd * .06, 0, .15) * k, (e + h) / 2 + V3(sd * .06, 0, .14) * k], .024 * k)
        for s in 'LR': a, e, h = at['thigh' + s], at['shin' + s], at['foot' + s]; [T.add(put(lump(V3(r, r * hh, r) * k, g, (0, 0, 0), .16, 2, 2.6), p), st, bone=b_) for p, r, hh, st, b_ in (((a + e) / 2, .150, 1.2, 'char_clay', 'thigh' + s), (e, .140, .9, 'char_turf', 'shin' + s), ((e + h) / 2, .150, 1.1, 'char_clay', 'shin' + s), (h + V3(0, .02, .05) * k, .150, .62, 'char_turf', 'foot' + s))]
    return QB.body('v_char_golem', tall=2.06, wide=1.62, deep=1.3, bulk=.8, gaunt=0., lean=2, neck=.5, arm=1.12, leg=.86, head='none', skin=('stork', (.110, .096, .090)), wears=[('greaves', ('stork', (.10, .088, .082)))], blood=.12, extra=shell)
@make
def v_char_bellows():
    """The bellows lung. They took out what was in him, and he went on breathing for them."""
    def bag(T, at, q):
        k, g = q.k, T.g; lo, hi = q(0, .98, 0), q(0, 1.52, 0); c0, c1 = lo + V3(0, 0, .02) * k, hi + V3(0, .02, .0) * k; n = 18; V, F = [], []; ring_ = 13
        for j in range(ring_): t = j / (ring_ - 1); w = .315 + .10 * math.sin(math.pi * min(1, t * 1.1)); r = w * (1.0 if j % 2 else .72); m = c0 + (c1 - c0) * t; V += [m + V3(math.sin(a) * r, 0, math.cos(a) * r * .86) * k for a in np.arange(n) / n * TAU]
        for j in range(ring_ - 1): F += [q_ for i in range(n) for a, b in [(j * n + i, j * n + (i + 1) % n)] for q_ in ((a, b, a + n), (b, b + n, a + n))]
        T.add((np.array(V), np.array(F), None), ('q_bag'), bone='chest'); T.r.setdefault('stuffs', {})['q_bag'] = ('oxblood', (.150, .078, .046), .60)
        for c, r in ((c0 - UP * .03 * k, .37), (c1 + UP * .02 * k, .33)): T.add(put(lathe([(.001, -.03), (r, -.03), (r + .01, 0), (r, .03), (.001, .03)], 14), c, (0, 0, 0), (k, k, k * .88)), 'char_plank', bone='chest' if c is not c0 - UP else 'hips'); T.add(tube([c + V3(math.sin(a) * (r + .005), 0, math.cos(a) * (r + .005) * .88) * k for a in np.linspace(0, TAU, 15)], .016 * k, 4, cap=False), 'rust', bone='chest')
        h = c1 + UP * .05 * k; X = spline([h, h + V3(0, .16, .02) * k, h + V3(0, .30, .10) * k, h + V3(0, .30, .30) * k, h + V3(0, .20, .52) * k, h + V3(0, .14, .66) * k], 3); T.add(tube(X, np.interp(np.linspace(0, 1, len(X)), [0, .25, .6, .92, 1], [.150, .092, .070, .050, .062]) * k, 9), 'rust', bone='head'); e = X[-1]; d = unit(X[-1] - X[-2]); T.add(tube([e + d * .002, e + d * .006], [.044 * k, .040 * k], 8), 'char_fire', bone='head'); [T.add(tube([X[i] + (V3(math.cos(a), 0, 0) + np.cross(d_, [1., 0, 0]) * math.sin(a)) * r * k for a in np.linspace(0, TAU, 10)], .012 * k, 4, cap=False), 'barr_tr_brass', bone='head') for i, r, d_ in ((3, .118, V3(0, .9, .3)), (8, .078, V3(0, -.2, 1)), (12, .060, V3(0, -.3, 1)))]                    # the nozzle: where his head was
        T.spot(e, .09 * k, SOOT, .7, .9); face(T, c1 + V3(0, -.24, .345) * k, (0, 0, 1), 1.0 * k, 4, 6, 'char_skin', 1., bone='chest'); T.spot(c1 + V3(0, -.36, .36) * k, .12 * k, GORE_, .9, .4, c0 + V3(0, .1, .36) * k)                                          # his face is still on the leather
        for s in 'LR': sd = 1 if s == 'L' else -1; a = c1 + V3(sd * .30, .02, .02) * k; T.add(tube([a, a + V3(sd * .22, .03, .03) * k], [.026 * k, .022 * k], 5), 'char_pole', bone='chest')
    return QB.body('v_char_bellows', tall=1.86, wide=1.10, gaunt=.9, lean=3, neck=.5, arm=1.12, leg=1.0, head='none', skin=SKIN, wears=[('breeches', RAG), ('loin', ('dun', (.10, .085, .075))), 'belt'], claws=.015, blood=.5, extra=bag)
@make
def v_char_hen():
    """An ember hen. They were in the coop when it burned, and they did not stop."""
    def comb(T, at, q):
        s, g = q.s, T.g; h = at['head']; [T.add(put(lump(V3(.014, .052, .032) * s, g, (0, 0, 0), .1, 1), h + V3(0, .125 - .014 * abs(i), .04 - .042 * i) * s), 'char_fire', bone='head') for i in (-1, 0, 1, 2)]; T.add(put(lump(V3(.014, .040, .020) * s, g, (0, 0, 0), .1, 1), h + V3(0, -.100, .095) * s), 'char_fire', bone='head')
        B = at['chest'] * .5 + at['hips'] * .5; T.spot(B + V3(0, -.16, .02) * s, .15 * s, FIRE_, 1., .6); T.spot(B + V3(0, -.17, .02) * s, .08 * s, HOT_, 1., .6)
        for p, n, b in q.places('all', 26, .5): d = unit(np.cross(n, g.normal(0, 1, 3))); burn(T, [p - d * .05 * s, p + UP * .012 * s, p + d * g.uniform(.03, .08) * s], g.uniform(.008, .015) * s, 1., 0)
        for i in range(7): a = (i - 3) * .24; o = at['hips'] + V3(0, .05, -.14) * s; T.add(QT.fan(o, V3(math.sin(a), .95, -.55), V3(math.cos(a), 0, 0), .30 * s, .055 * s, 2, .1, 0, .6), 'crow', bone='tail1'); T.spot(o + unit(V3(math.sin(a), .95, -.55)) * .28 * s, .035 * s, FIRE_, 1., .6)
    return QT.beast('v_char_hen', 'flyer', like='bird', size=1.05, hide='feather', tone=(.26, .24, .25), wing='feather', high=.44, thick=1.65, long=1.0, span=.66, deep=1.5, headsize=1.45, eyes='ember', tail='stump', blood=.1, extra=comb)

# ------------------------------------------------------------------------------------------------ the guardian
@make
def v_char_cinderhand():
    """Mother Cinderhand: she has fed the kiln with one hand for so long that it is coal. On her back, tied up, what goes in next."""
    def hers(T, at, q):
        k, g = q.k, T.g; a, e, h = at['armR'], at['foreR'], at['handR']; d = unit(h - e); ways = [(a + V3(-.05, .06, 0) * k, .185, 'chest'), (a, .175, 'armR'), ((a + e) / 2, .150, 'armR'), (e, .165, 'foreR'), (e * .5 + h * .5, .170, 'foreR'), (h, .175, 'handR'), (h + d * .13 * k, .185, 'handR')]
        for p, r, b in ways:
            T.add(put(lump(V3(r, r * .95, r) * k, g, (0, 0, 0), .20, 2, 3.2), p, (g.uniform(0, 90), g.uniform(0, 90), 0)), 'char_coal', bone=b)
            for i in range(4): n = unit(g.normal(0, 1, 3)); T.add(put(lump(V3(.05, .075, .045) * k * g.uniform(.8, 1.5), g, (0, 0, 0), .2, 1, 4), p + n * r * .82 * k, tuple(g.uniform(0, 180, 3))), 'char_coal', bone=b)
        for j in range(3):                                                                                       # fire in the cracks of it, from the shoulder into the palm
            off = V3((-.13, .0, .12)[j], (.02, .05, -.03)[j], (.10, .165, .10)[j]) * k; X = [p + off * (r / .17) + g.normal(0, .02, 3) * k for p, r, b in ways[1:]]; burn(T, X, .036 * k, 1.)
        s = unit(np.cross(d, [0, 0, 1.])); n = np.cross(s, d); o = h + d * .22 * k
        for i in range(5): t = (i - 2) * .085; p = o + n * t * k + s * (.05 if i in (0, 4) else 0) * k; X = [p, p + (d + n * t * 2.) * .15 * k, p + (d * 1.0 + n * t * 2.6 - s * .25) * .30 * k, p + (d * 1.1 + n * t * 2.8 - s * .75) * .38 * k]; T.add(tube(X, V3(.066, .058, .044, .010) * k, 6, shape=lambda x, i: 1 + .16 * math.sin(x * 3 + i * 2)), 'char_coal', bone='handR'); burn(T, X, .022 * k, 1., 0)
        # the peel: she puts them in with it, and takes others out
        h2, e2 = at['handL'], at['foreL']
        # on her back
        z = min(q.ask(q(0, y, -.6))[0][2] for y in (1.1, 1.3, 1.45)) - .10 * k
        for i, (y, dz, r) in enumerate(((1.10, 0, .135), (1.32, .02, .145), (1.52, .05, .125), (1.21, -.21, .13), (1.43, -.18, .125))):
            c = q(0, y, 0) * [0, 1, 0] + V3(g.normal(0, .03) * k, 0, z - dz * k * .2 + (dz if dz < 0 else 0) * k); u = unit(V3(1, g.normal(0, .06), g.normal(0, .05))) * (1 if i % 2 else -1); L_ = .62 * k; T.add(tube([c - u * L_ * 1.05, c - u * L_ * .7, c - u * L_ * .2, c + u * L_ * .35, c + u * L_ * .62, c + u * L_ * .74], V3(.055, .085, .13, r * 1.08, .11, .05) * k, 7), ('char_sack', RAGS_, 'char_sack', 'char_sack', RAGS_)[i], bone='chest'); fc = c + u * L_ * .86; face(T, fc, unit(V3(u[0] * .5, -.2, -1 if i > 2 else .4)), 1.15 * k, g.uniform(-10, 30), g.uniform(-40, 40), agape=g.uniform(.3, 1), bone='chest')
        for x in (-.30, .26): X = [q.ask(q(x * .6, 1.50, .1))[0], q(x * .8, 1.62, -.10) + V3(0, .02, 0), q(x, 1.60, 0) * [1, 1, 0] + V3(0, .06 * k, z - .10 * k), q(x, 1.3, 0) * [1, 1, 0] + V3(0, 0, z - .36 * k), q(x, 1.02, 0) * [1, 1, 0] + V3(0, 0, z - .10 * k), q.ask(q(x * .7, 1.02, -.1))[0]]; T.rope(X, .020 * k, 'chest', k=3, n=5)
    return QB.body('v_char_cinderhand', tall=2.62, wide=1.26, deep=1.2, gaunt=.15, belly=.55, breast=.8, bulk=.5, hump=.55, lean=13, neck=.7, arm=1.16, head='old+bonnet', skin=('pallor', (.185, .160, .148)), wears=[('gown', ('dun', (.075, .062, .060)), dict(long=1.0)), ('apron', ('dun', (.225, .190, .160)), dict(long=1.05)), ('shawl', ('dun', (.150, .060, .040))), 'belt', ('keys', 'rust')], L='oar', boss=True, blood=.75, tilt=(-8, 0, 4), extra=hers)
RAGS_ = 'dun'
