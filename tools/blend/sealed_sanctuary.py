"""The Sealed Sanctuary: walls of lime bricked up from the inside, ink that climbs them, and what the scribes left standing. (atelier.py has the words; the sheets are inks.py's.)"""
from atelier import *
BOOK = {}
_lathe = lathe
def lathe(p, n=14, arc=1.):
    """The same, whichever end the profile was written from: the outside is always outside."""
    q = np.array(p, float); a, b = q[:-1], q[1:]; return _lathe(p if ((a[:, 0] ** 2 + a[:, 0] * b[:, 0] + b[:, 0] ** 2) * (b[:, 1] - a[:, 1])).sum() >= 0 else p[::-1], n, arc)
def make(f): BOOK[f.__name__] = f; return f
Z = np.array([0, 0, 1.])
WALL = dict(S=1024, out=1024, sat=1., blood=0, land=('mud', 0), true=.8, light=.92, keeps=(.5, .22), scale=2.6, grit=.7)
def thing(n, seed, **r): return Thing(n, seed, **{**dict(sat=1., blood=.05, true=.75, light=.86, grit=.7), **r})


# ------------------------------------------------------------------------------------------------ what the walls are made of
def slab(T, w, h, z=.13, stuff='lime', hole=None, nu=20, nv=22, top=None, g=None, x0=0., y0=0., rough=.012, back='brickred', dig=None):
    """A wall face w wide and h high at depth z, with holes in it where hole(x, y) says so; a ragged top; its back is one sheet."""
    g = g or T.g; x, y = np.meshgrid(np.linspace(-w / 2, w / 2, nu + 1), np.linspace(0, 1, nv + 1)); X, t = x.ravel(), y.ravel(); H = np.full(len(X), float(h)) if top is None else top(X); Y = t * H; V = np.column_stack([X + x0, Y + y0, np.full(len(X), z)]); V[:, 2] += rough * nz(V, 1.7, g.integers(1, 99)) + (dig(X, Y) if dig else 0); F = grid(None, nu, nv); c = V[F].mean(1)
    if hole: F = F[~hole(c[:, 0], c[:, 1])]
    n = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if n[2] > 0 else F[:, ::-1]; T.add((V, F, V[:, :2]), stuff); B = np.array([(x0 - w / 2, y0, -.12), (x0 + w / 2, y0, -.12), (x0 + w / 2, y0 + H[-1], -.12), (x0 - w / 2, y0 + H[nv * (nu + 1)], -.12)]); T.add((B, np.array([(0, 2, 1), (0, 3, 2)]), None), back)
    a = V[nv * (nu + 1):]; e = np.vstack([a, a * [1, 1, 0] + [0, 0, -.12]]); T.add((e, grid(None, nu, 1), None), back); return V
def ragged(h, d, seed): return lambda X: h - d * np.clip(.5 + .6 * nz(np.column_stack([X, X * 0, X * 0]), 1.1, seed) + .25 * nz(np.column_stack([X, X * 0, X * 0]), 4., seed + 3), 0, 1)
def quoin(T, a, b, c, stuff='plaster', at=(0, 0, 0), rot=(0, 0, 0), e=.015):
    """A squared stone, edges knocked."""
    g = T.g; V = np.array([(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], float) * [a / 2, b / 2, c / 2] + g.normal(0, e, (8, 3)); F = np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)]); return T.add((V, F, None), stuff, at, rot)
def bricks(T, w, h, z, x0=0., y0=0., inside=None, bw=.33, bh=.135, out=.05, stuff='brickred', mortar=True, miss=.03):
    """Bricks laid in a hurry by somebody who stood on this side of them: no two courses quite level, the mortar squeezed out towards us and never struck off."""
    g = T.g; rows = int(h / bh); T.add((np.array([(x0 - w / 2, y0, z), (x0 + w / 2, y0, z), (x0 + w / 2, y0 + h, z), (x0 - w / 2, y0 + h, z)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'mortar') if mortar and not inside else None
    for k in range(rows):
        y = y0 + (k + .5) * bh + g.normal(0, .006); x = -w / 2 - (k % 2) * bw / 2; tilt = g.normal(0, 1.2)
        while x < w / 2:
            c = x + bw / 2 + x0
            if (inside is None or inside(c, y)) and x0 - w / 2 < c < x0 + w / 2 and g.random() > miss: quoin(T, bw * .92, bh * .84, .12, stuff, (c, y + tilt * (c - x0) * .012, z + out * g.uniform(.1, 1.) - .03), (g.normal(0, 2), g.normal(0, 3), tilt + g.normal(0, 1)), .006)
            if mortar and (inside is None or inside(c, y)) and g.random() < .42: T.add(lump((bw * g.uniform(.2, .5), bh * .22, .05), g, (c + g.normal(0, .05), y + bh / 2, z + out * .9), .3, 1), 'mortar')
            x += bw * g.uniform(.94, 1.05)
def rise_(T, x, y, z, h, w=.05, seed=0, n=9, fork=.5, bulb=1.5, stuff='ink', flat=.42, wander=.10):
    """Ink that has lost its way: it runs UP. Broad where it leaves the floor, a thread, and at the top a drop that hangs upwards."""
    g = np.random.default_rng(seed * 7 + int(abs(x) * 1000)); t = np.linspace(0, 1, n); X = x + np.cumsum(g.normal(0, 1, n)) * wander * h / n - g.normal(0, .02); P = np.column_stack([X, y + t * h, np.full(n, z)]); R = w * np.interp(t, [0, .10, .35, .80, .90, .96, 1], [1.5, 1.0, .62, .42, .50 * bulb, .74 * bulb, .10]); R = R * (1 + g.normal(0, .08, n)); T.add(tube(P, R, 5, True, 0, flat), stuff)
    if fork > g.random() and h > .7: i = n // 2; rise_(T, P[i, 0], P[i, 1], z, h * g.uniform(.25, .55), w * .55, seed + 5, 6, 0, bulb, stuff, flat, wander * 2.4)
    return P
def tide(T, w, z, seed, n=6, top=1.6, low=.35, w0=.055):
    """A row of them along the foot of a wall."""
    g = np.random.default_rng(seed)
    for i in range(n): x = (i + g.uniform(.2, .8)) / n * w - w / 2; rise_(T, x, 0, z, g.uniform(low, top) * (1.5 if g.random() < .2 else 1), w0 * g.uniform(.6, 1.3), seed + i)
def pool(T, x, z, r, y=.02, seed=1, stuff='ink'):
    """Ink standing on a floor: thick at the rim, the way it stands on wax."""
    a = np.linspace(0, TAU, 25)[:-1]; k = 1 + .22 * nz(np.column_stack([np.cos(a), np.sin(a), a * 0]), 1.3, seed); V = [(x, y, z)]
    for q, h in ((.93, y), (1., y * .75), (1.03, 0)): V += [(x + math.cos(b) * r * m * q, h, z + math.sin(b) * r * m * q) for b, m in zip(a, k)]
    F = [(0, i + 1, (i + 1) % 24 + 1) for i in range(24)] + [f for j in (0, 1) for i in range(24) for f in ((1 + j * 24 + i, 25 + j * 24 + i, 25 + j * 24 + (i + 1) % 24), (1 + j * 24 + i, 25 + j * 24 + (i + 1) % 24, 1 + j * 24 + (i + 1) % 24))]; F = np.array(F)[:, ::-1]; T.add((np.array(V), F, None), stuff)
def arch(w, h, n=11, sharp=.62):
    """The line of a pointed opening from one foot over the point to the other: x, y."""
    r = w * (.5 + sharp * .5); c = r - w / 2; a1 = math.acos(c / r); y0 = h - math.sin(a1) * r; a = np.linspace(0, a1, n // 2 + 1); R = np.column_stack([-c + r * np.cos(a), y0 + r * np.sin(a)]); L = R[::-1][1:] * [-1, 1]; return np.vstack([[w / 2, 0], R, L, [-w / 2, 0]]), y0
def inpoly(P, x, y):
    x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float)); c = np.zeros(x.shape, bool)
    for (x0, y0), (x1, y1) in zip(P, np.roll(P, -1, 0)): m = (y0 > y) != (y1 > y); c ^= m & (x < (x1 - x0) * (y - y0) / (y1 - y0 + 1e-12) + x0)
    return c
def voussoirs(T, P, z, w=.22, d=.20, stuff='plaster', n=None):
    """Dressed stones along an arch."""
    l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = n or int(l[-1] / .34); s = np.linspace(0, l[-1], n + 1); Q = np.column_stack([np.interp(s, l, P[:, i]) for i in (0, 1)])
    for a, b in zip(Q[:-1], Q[1:]): m = (a + b) / 2; t = b - a; L = np.linalg.norm(t); o = np.array([t[1], -t[0]]) / L * w * .5; quoin(T, w, L * .97, d, stuff, (m[0] + o[0], m[1] + o[1], z), (0, 0, math.degrees(math.atan2(-t[0], t[1]))), .008)
def reveal(T, P, z0, z1, stuff='plaster'):
    """The inside of an opening, from its edge back into the wall."""
    n = len(P); V = np.vstack([np.column_stack([P, np.full(n, z0)]), np.column_stack([P, np.full(n, z1)])]); T.add((V, grid(None, n - 1, 1), None), stuff)
def cornice(T, w, y, z=.16, gold=True, broken=.0, stuff='plaster'):
    """A moulding under the top; the gilt has gone from where hands could reach."""
    g = T.g; x = -w / 2
    while x < w / 2 - .05:
        L = min(g.uniform(.55, .95), w / 2 - x)
        if g.random() >= broken: p = np.array([(-.02, 0), (.10, .02), (.12, .08), (.06, .12), (.09, .20), (.17, .24), (.17, .33), (-.02, .33)]); V = np.array([(x + .006 + (L - .012) * q, y + b, z + a - .10) for q in (0, 1) for a, b in p]) + g.normal(0, .004, (16, 3)); F = grid(None, 7, 1)[:, ::-1]; F = np.vstack([F, [(0, i, i + 1) for i in range(1, 7)], [(8, 9 + i, 8 + i) for i in range(1, 7)]]); T.add((V, F, None), stuff); gold and T.add(tube([(x + .01, y + .155, z + .005), (x + L - .01, y + .155, z + .005)], .022, 6), 'leafgold')
        x += L
def plinth(T, w, h=.42, z=.15, d=.12, stuff='plaster'):
    g = T.g; x = -w / 2
    while x < w / 2 - .02: L = min(g.uniform(.5, .9), w / 2 - x); L = w / 2 - x if w / 2 - x - L < .2 else L; quoin(T, L * .985, h, d, stuff, (x + L / 2, h / 2, z + d / 2 - .02 + g.normal(0, .006)), (0, g.normal(0, .8), 0), .010); x += L
def bust(g, at=(0, 0, 0), s=1., open_=.5):
    """A head and shoulders under a coat of lime: what one sees is that somebody is there."""
    L = [lump((.115, .145, .12), g, (0, .30, 0), .04), lump((.055, .10, .06), g, (0, .15, 0)), lump((.24, .10, .12), g, (0, .03, -.02)), lump((.07, .06, .05), g, (0, .22, .065)), lump((.022, .035, .03), g, (0, .295, .125)), lump((.045, .018, .02), g, (.045, .345, .10)), lump((.045, .018, .02), g, (-.045, .345, .10))]
    m, f = meld(L, .016, 3, 420, lambda V, N: .012 * nz(V, 6, 3) - .035 * np.exp(-(((V - [.042, .315, .125]) / [.022, .018, .05]) ** 2).sum(1)) - .035 * np.exp(-(((V - [-.042, .315, .125]) / [.022, .018, .05]) ** 2).sum(1)) - .05 * open_ * np.exp(-(((V - [0, .222, .12]) / [.026, .030, .05]) ** 2).sum(1)), lambda V, N: .004 * nz(V, 30, 4)); return (np.asarray(m[0]) * s + at, m[1], None), (np.asarray(f[0]) * s + at, f[1])
def palm(T, p, d, up, s=1., stuff='plaster', curl=.3, n=4, seed=1, bone=None):
    """A hand that comes out of something: p where it leaves it, d the way it reaches, up the back of it."""
    g = np.random.default_rng(seed); d, up = unit(d), unit(up); up = unit(up - d * (d @ up)); x = np.cross(up, d); p = np.array(p, float); k = s; m = tube([p - d * .10 * k, p, p + d * .045 * k, p + d * .095 * k], [.030 * k, .026 * k, .040 * k, .034 * k], 7); T.add((m[0], m[1], None), stuff, bone=bone)
    for i in range(4): a = p + d * .09 * k + x * (i - 1.5) * .021 * k; L = [.075, .088, .082, .062][i] * k; c = curl * g.uniform(.6, 1.4); e = unit(d + x * (i - 1.5) * .10 * g.uniform(.6, 1.6)); T.add(tube([a, a + e * L * .45 - up * c * L * .10, a + e * L * .8 - up * c * L * .42, a + e * L - up * c * L * .85], [.0115 * k, .011 * k, .009 * k, .005 * k], 5), stuff, bone=bone)
    a = p + d * .03 * k + x * .032 * k; T.add(tube([a, a + (x * .6 + d) * .035 * k, a + (x * .5 + d * 1.6 - up * .4) * .045 * k], [.014 * k, .012 * k, .006 * k], 5), stuff, bone=bone)
def leaves(T, p, w=.24, h=.32, n=5, stuff='script', rot=0., curl=.1, seed=1, spread=.15):
    """Loose leaves lying on one another."""
    g = np.random.default_rng(seed)
    for i in range(n): x, z = np.meshgrid(np.linspace(-w / 2, w / 2, 4), np.linspace(-h / 2, h / 2, 5)); q = curl * g.uniform(.2, 1.); V = np.column_stack([x.ravel(), .004 + .005 * i + q * np.abs(x.ravel() / w) ** 2 * w + q * .7 * np.clip(z.ravel() / h, 0, 1) ** 2 * h, z.ravel()]); o = g.uniform(0, 1); T.add((V, grid(None, 3, 4), np.column_stack([z.ravel() * 0 + x.ravel() + o, z.ravel() + o])), stuff if g.random() < .8 else 'vellum', np.array(p) + [g.normal(0, spread * w), 0, g.normal(0, spread * h)], (0, rot + g.normal(0, 14), 0))
def book(T, p, rot=(0, 0, 0), w=.26, h=.36, t=.08, stuff='hide', open_=False, clasp=True):
    """A book: boards, a rounded back with its cords, leaves between. Lying on its side, back along -x."""
    g = T.g; n0 = len(T.P); n = 5; a = np.linspace(-math.pi / 2, math.pi / 2, n); sp = np.column_stack([-w / 2 - np.cos(a) * t * .28, np.sin(a) * t / 2 + t / 2]); V = np.array([(x, y, z) for z in (-h / 2, h / 2) for x, y in np.vstack([[w / 2, 0], sp, [w / 2, t]])]); m = n + 2; F = grid(None, m - 1, 1); T.add((V, F, None), stuff); b = np.array([(x, y, z) for z in (-h / 2 + .012, h / 2 - .012) for x, y in ((-w / 2, .008), (w / 2 - .014, .008), (w / 2 - .014, t - .008), (-w / 2, t - .008))]); T.add((b, np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (1, 5, 6), (1, 6, 2)]), None), 'parch')
    for z in (-.3, 0, .3): T.add(tube(np.column_stack([sp * [1, 1] + [(-.006), 0], np.full(n, z * h)]), .007, 4), stuff)
    if clasp: [quoin(T, .05, .014, .03, 'leafgold', (w / 2 - .01, t / 2, z * h), (0, 0, 90), .001) for z in (-.28, .28)]
    R = turn(rot)
    for q in T.P[n0:]: q['V'] = q['V'] @ R.T + np.array(p, float)
def books(T, p, n, seed=1, big=1., lean=0.):
    """A pile of them."""
    g = np.random.default_rng(seed); y = p[1]
    for i in range(n): t = g.uniform(.05, .11) * big; s = g.uniform(.8, 1.12) * big; book(T, (p[0] + g.normal(0, .02) + lean * (y - p[1]), y, p[2] + g.normal(0, .02)), (0, g.uniform(-28, 28) + (180 if g.random() < .5 else 0), 0), .25 * s, .34 * s, t, ['hide', 'madder', 'parch', 'boots', 'hide'][g.integers(0, 5)], clasp=g.random() < .5); y += t + .002
    return y
def candle(T, p, h=.22, r=.028, lit=True, bone=None):
    """Tallow, run down on one side, and a wick that stands dead straight: nothing moves here."""
    g = T.g; p = np.array(p, float); T.add(tube([p, p + [0, h * .3, 0], p + [0, h * .92, 0], p + [0, h, 0]], [r * 1.12, r * 1.02, r, r * .72], 8), 'tallow', bone=bone)
    for _ in range(3): a = g.uniform(0, TAU); q = p + [math.cos(a) * r, h * .97, math.sin(a) * r]; L = h * g.uniform(.3, .9); T.add(tube([q, q - UP * L * .6, q - UP * L], [r * .24, r * .22, r * .34], 4), 'tallow', bone=bone)
    T.add(tube([p + [0, h - .004, 0], p + [0, h + .03, 0]], .0045, 4), 'wick', bone=bone)
def chain(T, a, b, r=.045, w=.013, stuff='rust', bone=None, sag=0.):
    """Links, one flat, one on edge."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = max(2, int(L / (r * 1.75))); d = unit(b - a); u = unit(np.cross(d, [.31, .2, .93])); v = np.cross(d, u); q = np.linspace(0, TAU, 9); n0 = len(T.P)
    for i in range(n):
        t = (i + .5) / n; c = a + (b - a) * t - UP * sag * 4 * t * (1 - t); s = u if i % 2 else v; P = [c + d * math.cos(x) * r * 1.25 + s * math.sin(x) * r * .62 for x in q]
        if i < 2: T.add(tube(P, w, 5, False), stuff, bone=bone)
        else: j = n0 + i % 2; c0 = a + (b - a) * ((i % 2) + .5) / n; T.again(j, j + 1, c - c0 + UP * 0, about=c0, bone=bone)


@make
def v_ink_wall_a():
    """Limewash over brick, a moulding, and the ink on its way up."""
    T = Thing('v_ink_wall_a', 1, **WALL); slab(T, 4.68, 5.0, stuff='coat1', top=ragged(4.98, .55, 3), dig=lambda x, y: -.035 * sst(.45, .75, nz(np.column_stack([x, y, x * 0]), .8, 5))); plinth(T, 4.68); cornice(T, 4.68, 3.92, broken=.18); tide(T, 4.4, .150, 4, 7, 1.9); return T
@make
def v_ink_wall_b():
    """A door that was. The mortar is on this side."""
    T = Thing('v_ink_wall_b', 2, **WALL); P, y0 = arch(2.3, 3.55); slab(T, 4.68, 5.0, stuff='coat2', hole=lambda x, y: inpoly(P * [.99, .99], x, y), top=ragged(4.98, .4, 8), nu=26, nv=26); reveal(T, P * [1.0, 1.0], .15, -.06); voussoirs(T, P, .17); bricks(T, 2.3, 3.6, .0, inside=lambda x, y: inpoly(P * [.97, .985], x, y), out=.09); Q = np.column_stack([P, np.full(len(P), -.045)]); c = Q.mean(0); T.add((np.vstack([Q, c]), np.array([(i, (i + 1) % len(Q), len(Q)) for i in range(len(Q))]), None), 'mortar'); cornice(T, 4.68, 4.30, broken=.3)
    for s in (-1, 1): quoin(T, .95, .40, .14, 'plaster', (s * 1.86, .20, .19), (0, 0, 0), .01)
    T.add(lump((.18, .035, .16), T.g, (.35, 1.95, .13), .2), 'sealwax', rot=(0, 0, 0)); tide(T, 2.0, .10, 9, 4, 2.6, .8, .06); return T
@make
def v_ink_wall_c():
    """Where the wall is thicker somebody is in it. They limed him over with the rest."""
    T = Thing('v_ink_wall_c', 3, **WALL); g = T.g; P, y0 = arch(1.5, 3.4); slab(T, 4.68, 5.0, stuff='coat3', hole=lambda x, y: inpoly(P, x, y - .55), top=ragged(4.98, .35, 12), nu=28, nv=28); P2 = P + [0, .55]; reveal(T, P2, .15, -.28); voussoirs(T, P2, .17, .19); Q = np.column_stack([P2, np.full(len(P2), -.27)]); T.add((np.vstack([Q, Q.mean(0)]), np.array([(i, (i + 1) % len(Q), len(Q)) for i in range(len(Q))]), None), 'stain'); plinth(T, 4.68, .55, .15, .14); quoin(T, 1.7, .12, .42, 'plaster', (0, .56, .10))
    L = [lump((.27, .17, .17), g, (0, 2.32, -.10)), lump((.22, .32, .16), g, (0, 1.95, -.10)), lump((.24, .62, .17), g, (0, 1.25, -.10)), lump((.27, .30, .19), g, (0, .80, -.09)), lump((.12, .155, .13), g, (.02, 2.72, -.02)), lump((.06, .12, .07), g, (.01, 2.52, -.06)), lump((.07, .30, .08), g, (.27, 1.98, -.03), rough=.08), lump((.07, .30, .08), g, (-.27, 1.98, -.03), rough=.08), lump((.20, .07, .07), g, (.13, 1.74, .09)), lump((.20, .07, .07), g, (-.13, 1.78, .09))]
    m, f = meld(L, .024, 4, 1500, lambda V, N: .020 * nz(V * [1, .35, 1], 9, 3) - .05 * np.exp(-(((V - [.065, 2.735, .11]) / [.03, .022, .07]) ** 2).sum(1)) - .05 * np.exp(-(((V - [-.025, 2.735, .11]) / [.03, .022, .07]) ** 2).sum(1)) - .075 * np.exp(-(((V - [.02, 2.63, .10]) / [.034, .045, .07]) ** 2).sum(1)), lambda V, N: .005 * nz(V, 26, 4)); T.add(m, 'plaster', fine=f)
    for x in (.065, -.025): rise_(T, x, 2.74, .105, .55, .020, 3, 7, 0, 1.3)
    rise_(T, .02, 2.62, .11, .95, .034, 8, 8, .6); cornice(T, 4.68, 4.32, broken=.2); tide(T, 4.4, .150, 14, 5, 1.5); return T
@make
def v_ink_wall_d():
    """They wrote as high as they could reach, and then they fetched the ladder."""
    T = Thing('v_ink_wall_d', 4, **WALL); slab(T, 4.68, 5.0, stuff='coat2', top=ragged(4.98, .5, 21)); V = np.array([(-2.05, .72, .155), (2.05, .72, .155), (2.05, 3.78, .155), (-2.05, 3.78, .155)]); nu, nv = 10, 8; x, y = np.meshgrid(np.linspace(-2.05, 2.05, nu + 1), np.linspace(.72, 3.78, nv + 1)); W = np.column_stack([x.ravel(), y.ravel(), .160 + .012 * nz(np.column_stack([x.ravel(), y.ravel(), x.ravel() * 0]), 1.7, 6)]); T.add((W, grid(None, nu, nv)[:, ::1], np.column_stack([x.ravel() + 2.05, -y.ravel()])), 'scrawl')
    n = np.cross(W[T.P[-1]['F'][0, 1]] - W[T.P[-1]['F'][0, 0]], W[T.P[-1]['F'][0, 2]] - W[T.P[-1]['F'][0, 0]]); T.P[-1]['F'] = T.P[-1]['F'] if n[2] > 0 else T.P[-1]['F'][:, ::-1]
    for a, b in (((-2.1, .70), (2.1, .70)), ((-2.1, 3.80), (2.1, 3.80)), ((-2.1, .70), (-2.1, 3.80)), ((2.1, .70), (2.1, 3.80))): T.beam((*a, .165), (*b, .165), .10, .07, 'plaster', seg=1.2, nick=.006)
    plinth(T, 4.68); cornice(T, 4.68, 4.05, broken=.15); tide(T, 4.0, .172, 24, 6, 2.6, .5, .045)
    for x in (.75, 1.22): T.pole((x, .30, .62), (x - .05, 3.4, .20), .030, .026, 'greypole', n=6, bow=.008)
    for k in range(9): y = .58 + k * .31; z = .62 - .42 * (y - .3) / 3.1; T.pole((.74 - .05 * k / 9, y, z), (1.22 - .05 * k / 9, y, z), .016, None, 'greypole', n=5, k=2) if k != 5 else 0
    return T
@make
def v_ink_wall_e():
    """A hole for every scroll, and in some of them the one who had not finished."""
    T = Thing('v_ink_wall_e', 5, **WALL); g = T.g; C = [(-1.38 + .92 * i, 1.02 + .80 * j) for j in range(4) for i in range(4)]; s = .29; ho = lambda x, y: np.any([(np.abs(x - a) < s) & (np.abs(y - b) < s) for a, b in C], 0); slab(T, 4.68, 5.0, stuff='coat3', hole=ho, top=ragged(4.98, .45, 31), nu=48, nv=50, rough=.006)
    for k, (a, b) in enumerate(C):
        q = s * .99; P = np.array([(-q, -q), (q, -q), (q, q), (-q, q), (-q, -q)]) + (a, b); reveal(T, P[::-1], .14, -.25, 'plaster'); T.add((np.array([(a - q, b - q, -.24), (a + q, b - q, -.24), (a + q, b + q, -.24), (a - q, b + q, -.24)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit')
        c = k * 7 % 16
        if c in (3, 10): palm(T, (a, b - .10, .16), (0.1, .12, 1), (0, 1, .2), 1.5, 'plaster' if c == 3 else 'flesh', .8, seed=k); T.add(tube([(a, b - .16, -.2), (a, b - .11, .10)], [.055, .045], 7), 'inked')
        elif c in (0, 8, 13): bricks(T, .56, .56, .03, a, b - .28, None, .19, .11, .05)
        elif c == 5: candle(T, (a - .08, b - .27, .04), .20, .035); candle(T, (a + .10, b - .27, .0), .12, .03); T.add(lump((.20, .03, .10), g, (a, b - .27, .05), .3), 'tallow')
        else: [T.add(tube([(a + x, b + y, -.2), (a + x * 1.02, b + y, .09 + g.uniform(-.06, .10))], r, 8), ['script', 'vellum', 'parch'][g.integers(0, 3)]) for x, y, r in [(-.17, -.20, .075), (.0, -.21, .068), (.17, -.19, .08), (-.09, -.07, .07), (.10, -.06, .07)][:g.integers(3, 6)]]
        if g.random() < .35: rise_(T, a + g.uniform(-.1, .1), b + s, .150, g.uniform(.3, .7), .028, k, 6, 0)
    plinth(T, 4.68, .55); cornice(T, 4.68, 4.28, broken=.2); tide(T, 4.4, .150, 34, 5, .9); return T
@make
def v_ink_wall_f():
    """The lime has come off here. One had hoped for stone."""
    T = Thing('v_ink_wall_f', 6, **WALL); g = T.g; ho = lambda x, y: ((x - .35) / 1.45) ** 2 + ((y - 2.2) / 1.35) ** 2 + .55 * nz(np.column_stack([x, y, x * 0]), 1.2, 7) < 1; slab(T, 4.68, 5.0, stuff='coat3', hole=ho, top=ragged(4.98, .7, 41), nu=30, nv=30, z=.15); bricks(T, 3.4, 3.0, .02, .35, .70, lambda x, y: ho(np.array([x]), np.array([y]))[0] or g.random() < .3, .34, .15, .06); T.add((np.array([(-1.5, .6, -.02), (2.2, .6, -.02), (2.2, 3.9, -.02), (-1.5, 3.9, -.02)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'mortar')
    for k in range(5): T.add(tube(spline([(.05, 2.55 - .13 * k, .06), (.24, 2.60 - .13 * k, .16), (.46, 2.50 - .13 * k, .15), (.56, 2.38 - .13 * k, .06)], 3), [.022] * 9 + [.018], 5), 'ivory')
    T.add(lump((.115, .13, .12), g, (.32, 2.92, .10), .05, 3), 'ivory'); [T.add(lump((.032, .030, .02), g, (.32 + x, 2.93, .205), .1, 1), 'pit') for x in (-.045, .045)]; T.add(lump((.045, .018, .02), g, (.32, 2.83, .195), .1, 1), 'pit'); palm(T, (.86, 2.15, .13), (.35, .9, .35), (0, 0, 1), 1.25, 'ivory', .5, seed=4); plinth(T, 4.68); cornice(T, 4.68, 4.0, broken=.4); tide(T, 4.4, .165, 44, 6, 1.3); return T
@make
def v_ink_wall_g():
    """Glass was forbidden: it is something one can look out of. This is calf."""
    T = Thing('v_ink_wall_g', 7, **WALL); P, y0 = arch(1.35, 2.9); P1 = P + [0, 1.05]; C = (-1.02, 1.02); ho = lambda x, y: np.any([inpoly(P1 + [c, 0], x, y) for c in C], 0); slab(T, 4.68, 5.0, stuff='coat2', hole=ho, top=ragged(4.98, .35, 51), nu=36, nv=30)
    for c in C:
        Q = P1 + [c, 0]; reveal(T, Q, .15, -.10); voussoirs(T, Q, .165, .15, .16, n=15); n = 9; x, y = np.meshgrid(np.linspace(-.70, .70, n), np.linspace(1.0, 4.0, 15)); V = np.column_stack([x.ravel() + c, y.ravel(), -.03 - .05 * np.cos(x.ravel() * 2.2) * np.sin((y.ravel() - 1.) / 3 * 3.1) + .01 * nz(np.column_stack([x.ravel(), y.ravel(), y.ravel() * 0]), 3., 5)]); F = grid(None, n - 1, 14); k = inpoly(Q * [1, 1], V[F].mean(1)[:, 0], V[F].mean(1)[:, 1]); T.add((V, F[k][:, ::-1], np.column_stack([x.ravel(), -y.ravel()])), 'glowskin')
        for yy in (1.75, 2.5, 3.2): T.add(tube([(c - .67, yy, .0), (c + .67, yy, .0)], .018, 5), 'rust')
        T.add(tube([(c, 1.05, .01), (c, 3.9, .01)], .020, 5), 'rust')
    plinth(T, 4.68, .5); quoin(T, 4.3, .12, .30, 'plaster', (0, 1.0, .18)); cornice(T, 4.68, 4.32, broken=.1); tide(T, 4.4, .150, 54, 5, .9)
    for i in range(4): rise_(T, [-1.5, -.6, .7, 1.4][i], 1.06, .20, [1.2, .5, .7, 1.4][i], .035, 60 + i)
    return T

# ---- where the walls meet
@make
def v_ink_post_a():
    """A pier: base, shaft, a capital that was gilded when there was still somebody to see it."""
    T = Thing('v_ink_post_a', 11, **WALL); pier(T, .82); ink_up(T, .43, 3); return T
def pier(T, w, h=5.6, cap=True):
    g = T.g; quoin(T, w * 1.30, .34, w * 1.30, 'plaster', (0, .17, 0)); quoin(T, w * 1.16, .16, w * 1.16, 'plaster', (0, .42, 0)); nv = 10
    for k in range(4): R = turn((0, 90 * k, 0)); x, y = np.meshgrid(np.linspace(-w / 2, w / 2, 5), np.linspace(.5, h - .95, nv + 1)); V = np.column_stack([x.ravel(), y.ravel(), np.full(x.size, w / 2) - .03 * (np.abs(x.ravel()) > w * .49)]) + 0; V[:, 2] += .012 * nz(V @ R.T, 2., 5); F = grid(None, 4, nv); T.add((V @ R.T, F, V[:, :2]), 'coat2')
    if cap: T.add(lathe([(w * .56, h - 1.0), (w * .60, h - .95), (w * .60, h - .89), (w * .54, h - .85)], 4), 'leafgold', rot=(0, 45, 0), size=(1.18, 1, 1.18)); quoin(T, w * 1.02, .34, w * 1.02, 'plaster', (0, h - .70, 0)); quoin(T, w * 1.25, .16, w * 1.25, 'plaster', (0, h - .45, 0)); quoin(T, w * 1.45, .20, w * 1.45, 'plaster', (0, h - .27, 0)); quoin(T, w * 1.30, .20, w * 1.30, 'plaster', (0, h - .08, 0))
def ink_up(T, r, seed, n=2, top=2.8, y=.5):
    g = np.random.default_rng(seed)
    for k in range(4):
        n0 = len(T.P)
        for i in range(n): rise_(T, g.uniform(-.25, .25), y if g.random() < .6 else 0, r, g.uniform(.6, top), .042 * g.uniform(.7, 1.3), seed + k * 9 + i, 8)
        R = turn((0, 90 * k, 0))
        for q in T.P[n0:]: q['V'] = q['V'] @ R.T
@make
def v_ink_post_b():
    """Four shafts bound together, and round them, from the floor to the vault, one sentence."""
    T = Thing('v_ink_post_b', 12, **WALL); g = T.g; T.add(lathe([(.60, 0), (.60, .22), (.52, .28), (.55, .36), (.46, .46)], 16), 'plaster')
    for k in range(4): a = k * TAU / 4 + TAU / 8; T.add(tube([(math.cos(a) * .19, y, math.sin(a) * .19) for y in (.42, 1.6, 2.9, 4.1, 4.75)], .205, 9), 'plaster')
    n = 46; t = np.linspace(0, 1, n); a = t * TAU * 3.6; r = .395 + .035 * np.cos(4 * (a - TAU / 8)); y = .5 + t * 3.7; V = np.concatenate([np.column_stack([np.cos(a) * r, y + o, np.sin(a) * r]) for o in (0, .30)]); T.add((V, grid(None, n - 1, 1), np.column_stack([np.r_[a, a] * .45, np.r_[a * 0, a * 0 - .19]])), 'scrawl')
    T.add(tube([(math.cos(x) * (q + .012), yy, math.sin(x) * (q + .012)) for x, q, yy in zip(a, r, y)], .012, 4), 'leafgold'); T.add(lathe([(.42, 4.60), (.45, 4.68), (.40, 4.74), (.50, 4.95), (.66, 5.12), (.68, 5.30), (.58, 5.34), (.60, 5.55), (.02, 5.58)], 16), 'plaster'); T.add(lathe([(.435, 4.63), (.475, 4.68), (.435, 4.73)], 16), 'leafgold')
    for k in range(5): b = k * TAU / 5; n0 = len(T.P); rise_(T, 0, .1, .47, g.uniform(.5, 1.3), .04, k + 3, 7); R = turn((0, math.degrees(b), 0)); [q.__setitem__('V', q['V'] @ R.T) for q in T.P[n0:]]
    return T
@make
def v_ink_post_c():
    """Where the stone gave out they went on with what they had most of."""
    T = Thing('v_ink_post_c', 13, **WALL); g = T.g; quoin(T, 1.1, .30, 1.1, 'plaster', (0, .15, 0)); y = .30
    while y < 3.35:
        t = g.uniform(.10, .19); a = g.integers(0, 2) * 90
        for s in (-1, 1): book(T, tuple(turn((0, a, 0)) @ np.array([s * .22, 0, 0]) + [g.normal(0, .02), y, g.normal(0, .02)]), (0, a + (180 if s > 0 else 0) + g.normal(0, 4), 0), .44, g.uniform(.78, .9), t * .97, ['hide', 'boots', 'madder', 'parch', 'hide'][g.integers(0, 5)], clasp=False)
        y += t
    quoin(T, .98, .14, .98, 'plaster', (0, y + .07, 0), (1.5, 4, 1)); n = len(T.P); w = .78; y0 = y + .14
    for k in range(4): R = turn((0, 90 * k, 0)); x, yy = np.meshgrid(np.linspace(-w / 2, w / 2, 4), np.linspace(y0, 4.7, 5)); V = np.column_stack([x.ravel(), yy.ravel(), np.full(x.size, w / 2)]); T.add((V @ R.T, grid(None, 3, 4), V[:, :2]), 'coat3')
    quoin(T, 1.0, .20, 1.0, 'plaster', (0, 4.78, 0)); quoin(T, 1.18, .22, 1.18, 'plaster', (0, 5.0, 0)); quoin(T, 1.05, .22, 1.05, 'plaster', (0, 5.22, 0)); ink_up(T, .47, 6, 1, 2.2, .3); return T
@make
def v_ink_post_d():
    """Fallen, as far as anything falls here."""
    T = Thing('v_ink_post_d', 14, **WALL); g = T.g; w = .82; quoin(T, w * 1.30, .34, w * 1.30, 'plaster', (0, .17, 0)); quoin(T, w * 1.16, .16, w * 1.16, 'plaster', (0, .42, 0)); top = lambda x, z: 1.75 + .5 * nz(np.column_stack([x, x * 0, z]), 1.6, 4)
    for k in range(4): R = turn((0, 90 * k, 0)); x, t = np.meshgrid(np.linspace(-w / 2, w / 2, 7), np.linspace(0, 1, 7)); X = np.column_stack([x.ravel(), x.ravel() * 0, np.full(x.size, w / 2)]) @ R.T; h = top(X[:, 0], X[:, 2]); X[:, 1] = .5 + t.ravel() * (h - .5); T.add((X, grid(None, 6, 6), np.column_stack([x.ravel(), X[:, 1]])), 'lime')
    for y in np.arange(1.0, 1.9, .15): [quoin(T, .33, .125, .20, 'brickred', (g.uniform(-.2, .2), y + g.normal(0, .01), g.uniform(-.2, .2)), (g.normal(0, 4), g.choice([0, 90]) + g.normal(0, 6), g.normal(0, 4)), .008) for _ in range(5)]
    for _ in range(6): a = g.uniform(0, TAU); quoin(T, *g.uniform(.14, .36, 3), g.choice(['plaster', 'brickred', 'plaster']), (math.cos(a) * .72, .10, math.sin(a) * .72), g.uniform(-40, 40, 3), .02)
    ink_up(T, .43, 16, 2, 1.2); return T


# ------------------------------------------------------------------------------------------------ the great thing
def treads(T, n, r0, r1, dy, y0, turn_, thick=.10, a0=0., gone=(), worn=True, stuff='slate', nose=True):
    """Winding steps, one after another round a newel; every one is hollowed where everybody has stepped."""
    g = T.g; a = math.radians(turn_); first = None
    for i in range(n):
        if i in gone: continue
        if first is None:
            w = a * 1.20; m = 5; q = np.linspace(r0, r1, m + 1); P = []
            for lay_ in (0, 1):
                for s in (-.5, 0, .5):
                    for k, r in enumerate(q): P.append((math.cos(w * s) * r, -lay_ * thick * (1. - .25 * k / m) - (.022 * math.exp(-((k / m - .62) / .22) ** 2) * (1 - abs(s) * .5) if not lay_ else 0), math.sin(w * s) * r))
            V = np.array(P); f1 = grid(None, m, 2); f2 = f1[:, ::-1] + 3 * (m + 1); E = []
            for u, v in [(k, k + 1) for k in range(m)] + [(m, 2 * m + 1), (2 * m + 1, 3 * m + 2)] + [(3 * m + 2 - k, 3 * m + 1 - k) for k in range(m)] + [(2 * m + 2, m + 1), (m + 1, 0)]: h = 3 * (m + 1); E += [(u, u + h, v), (v, u + h, v + h)]
            F = np.vstack([f1, f2, E]); n_ = np.cross(V[f1[0, 1]] - V[f1[0, 0]], V[f1[0, 2]] - V[f1[0, 0]]); F = F if n_[1] > 0 else F[:, ::-1]; R = turn((0, -math.degrees(a0 + i * a), 0)); first = (len(T.P), i); T.add((V @ R.T + [0, y0 + i * dy, 0], F, None), stuff)
            e = w * .5; T.add(tube([(math.cos(e) * r, -.004, math.sin(e) * r) for r in np.linspace(r0 * 1.2, r1 * .985, 4)], .015, 4), 'nosing'); T.P[-1]['V'] = T.P[-1]['V'] @ R.T + [0, y0 + i * dy, 0]
        else: j, i0 = first; T.again(j, j + (2 if nose else 1), (0, (i - i0) * dy, 0), (0, -(i - i0) * turn_ + g.normal(0, .7), 0))
@make
def v_ink_stair():
    """Forty steps, polished by feet that all went one way. It hangs from what is left of the landing, and its lowest step hangs over nothing."""
    T = thing('v_ink_stair', 21, S=1024, out=1024, scale=3., light=.95, true=.85, keeps=(.55, .3)); g = T.g; n = 40; dy = .185; y0 = 1.15; treads(T, n, .16, 1.80, dy, y0, 27, thick=.115, gone=(31,)); top = y0 + n * dy
    T.add(tube([(0, .52, 0), (0, .80, 0), (0, 1.0, 0), *[(0, y, 0) for y in np.linspace(1.3, top + .35, 9)]], [.02, .13, .22, *[.20] * 9], 10), 'jet')
    for k in range(20): y = y0 + (k + .5) * dy * 2; T.add(lathe([(.205, -.025), (.235, 0), (.205, .025)], 10), 'jet', (0, y, 0))
    # a rail of iron, thin as a line somebody drew, broken off where the last one held on to it
    P = []
    for i in np.arange(6, n + .1, .5): a = -math.radians(-27 * i); P.append((math.cos(a) * 1.74, y0 + i * dy + .95, math.sin(a) * 1.74))
    T.add(tube(P, .022, 5), 'rust')
    for i in range(6, n, 2): a = math.radians(27 * i); T.add(tube([(math.cos(a) * 1.74, y0 + i * dy, math.sin(a) * 1.74), (math.cos(a) * 1.74, y0 + i * dy + .95, math.sin(a) * 1.74)], .013, 4), 'rust')
    # what is left of the landing
    a = math.radians(27 * n); c = np.array([math.cos(a) * .9, top + .05, math.sin(a) * .9]); m, f = meld([lump((1.25, .22, .85), g, c + [0, .02, 0], .18), lump((.7, .30, .7), g, (0, top + .10, 0), .15), lump((.6, .28, .45), g, c * [1.7, 1, 1.7] + [.1, .05, -.1], .2)], .05, 2, 700, lambda V, N: .05 * nz(V, 3, 5), lambda V, N: .02 * nz(V, 9, 4)); T.add(m, 'lime', fine=f)
    for _ in range(9): b = g.uniform(0, TAU); quoin(T, .33, .13, .17, 'brickred', c + [math.cos(b) * 1.05, -.05 + g.normal(0, .07), math.sin(b) * .75], g.normal(0, 25, 3), .01)
    # ink that climbs it, and what falls up from the lowest step
    for k in range(7): b = k * TAU / 7 + .3; y = np.linspace(0, 1, 9); T.add(tube([(math.cos(b + q * 2.2) * .23, .70 + q * g.uniform(1.6, 4.4), math.sin(b + q * 2.2) * .23) for q in y], .035 * np.interp(y, [0, .5, .9, 1], [1.4, .7, .8, .1]), 5), 'ink')
    for i in (0, 1, 2, 4, 7, 11): b = math.radians(27 * i); L = g.uniform(.25, .7); p = np.array([math.cos(b) * 1.3, y0 + i * dy - .07, math.sin(b) * 1.3]); T.add(tube([p, p - UP * L * .4, p - UP * L], [.028, .012, .004], 5), 'ink'); T.add(lump((.03, .05, .03), g, p - UP * (L + .12), .05, 1), 'ink'); T.add(lump((.018, .03, .018), g, p - UP * (L + .30), .05, 1), 'ink')
    return T
@make
def v_ink_step():
    """One of the forty. It comes up through the floor, or down out of the dark, as it is told."""
    from sealed_sanctuary_folk import slab
    T = thing('v_ink_step', 24, light=.95, true=.85, scale=1.3); g = T.g; X, D, N = np.eye(3)[[0, 2, 1]]; T.add(slab(np.array([0, .0, -.42]), X, D, N, 1.62, .84, .17, g, dip=.045, chip=.02), 'slate'); T.add(tube([(-.78, -.012, -.425), (-.3, -.038, -.40), (.0, -.050, -.395), (.3, -.038, -.40), (.78, -.012, -.425)], .020, 5), 'nosing')
    T.add(slab(np.array([0, -.16, -.33]), X, D, N, 1.34, .66, .62, g, dip=.0, chip=.05, nu=6), 'slate'); m, f = meld([lump((.62, .10, .30), g, (.04, -.74, .02), .3, 2), lump((.25, .13, .2), g, (-.36, -.72, .1), .3, 2)], .04, 2, 160, lambda V, N: .03 * nz(V, 7, 3), None); T.add(m, 'mortar', fine=f)
    for x, z, l in ((-.55, -.44, .5), (.18, -.44, .32), (.62, .1, .42), (-.2, .42, .4)): T.add(tube([(x, .0, z), (x * 1.02, -.12, z * 1.04), (x, -l, z * .96)], [.030, .022, .005], 5), 'ink')
    return T
@make
def v_ink_newel():
    """What one sees when one looks over the edge: more of it. It comes up out of the dark and stops just under the floor."""
    T = thing('v_ink_newel', 22, light=.9, true=.8, scale=2.6); treads(T, 26, .14, 1.0, .215, .1, 31, gone=(9, 20)); T.add(tube([(0, y, 0) for y in np.linspace(0, 5.9, 7)], .16, 9), 'jet'); T.add(lathe([(.17, 5.7), (.34, 5.85), (.36, 6.0), (.05, 6.1)], 9), 'plaster'); return T
@make
def v_ink_rubble():
    """Lime and brick, swept together by somebody who had time."""
    T = thing('v_ink_rubble', 23, light=.9); g = T.g; m, f = meld([lump((.75, .28, .6), g, (0, .05, 0), .2), lump((.4, .35, .4), g, (-.2, .15, .1), .2)], .04, 2, 500, lambda V, N: .05 * nz(V, 4, 3), lambda V, N: .02 * nz(V, 14, 4)); T.add(m, 'mortar', fine=f)
    for i in range(26): a, r = g.uniform(0, TAU), g.uniform(.05, .85); s = i % 3; quoin(T, *((.33, .13, .17) if s else g.uniform(.12, .34, 3)), ['plaster', 'brickred', 'brickred'][s], (math.cos(a) * r, .42 * (1 - r) + .06, math.sin(a) * r * .85), g.uniform(-50, 50, 3), .012)
    palm(T, (.15, .36, .25), (.3, 1, .35), (0, .2, 1), 1.3, 'plaster', .7, seed=2); return T


# ------------------------------------------------------------------------------------------------ light, holding its breath
GLOW = ((1., .70, .30), .50, 1.5)
def flame(T, p, h=.11, bone=None):
    """A flame that does not move: a drop standing on its thick end."""
    T.add(lathe([(.002, 0), (h * .13, h * .10), (h * .17, h * .26), (h * .13, h * .50), (h * .06, h * .78), (.001, h)], 7), 'wickfire', p, bone=bone)
def lit(T, p, h, r=.030, f=.12, bone=None): candle(T, p, h, r, bone=bone); flame(T, np.array(p, float) + [0, h + .018, 0], f, bone)
@make
def v_ink_tree():
    """Nine candles on a stem of iron. They burn as if somebody had told them to."""
    T = thing('v_ink_tree', 31, light=.95, glow=GLOW, blood=0); g = T.g; T.add(tube([(0, .10, 0), (0, .5, 0), (0, 1.0, 0), (0, 1.62, 0)], [.035, .026, .024, .030], 8), 'rust')
    for k in range(3): a = k * TAU / 3 + .4; c, s = math.cos(a), math.sin(a); T.add(tube(spline([(0, .30, 0), (c * .16, .22, s * .16), (c * .30, .05, s * .30), (c * .40, .03, s * .40), (c * .42, .09, s * .42)], 3), [.022] * 10 + [.020, .018, .012], 6), 'rust')
    for y in (.52, 1.05, 1.5): T.add(lathe([(.02, -.05), (.055, -.02), (.055, .02), (.02, .05)], 9), 'leafgold', (0, y, 0))
    for i in range(9):
        a = i * TAU / 8 + .2; r = .40 if i < 8 else 0; y = 1.62 + (.10 if i % 2 else 0) + (.26 if i == 8 else 0); p = np.array([math.cos(a) * r, y, math.sin(a) * r])
        if r: T.add(tube(spline([(0, 1.44, 0), p * [.55, 0, .55] + [0, 1.40, 0], p * [.95, 0, .95] + [0, 1.50, 0], p], 3), .015, 5), 'rust')
        else: T.add(tube([(0, 1.6, 0), p], .022, 6), 'rust')
        T.add(lathe([(.012, -.01), (.065, .0), (.075, .028), (.03, .02)], 9), 'rust', p); lit(T, p + [0, .02, 0], [.20, .11, .26, .15, .08, .22, .17, .12, .30][i], .027, .105)
    return T
@make
def v_ink_sconce():
    """A hand out of the wall, up to the elbow in lime, holding a light for whoever is reading."""
    T = thing('v_ink_sconce', 32, light=1., glow=GLOW, blood=0, scale=.8); g = T.g; T.add(lathe([(.17, 0), (.165, .03), (.11, .06), (.085, .10)], 12), 'plaster', (0, 0, -.30), (90, 0, 0)); T.add(tube(spline([(0, 0, -.28), (0, -.02, -.10), (0, .0, .06), (0, .06, .13)], 3), [.075, .072, .068, .066, .064, .060, .054, .046, .040, .036], 9), 'plaster')
    T.add(tube([(0, .05, .11), (0, .12, .15), (0, .20, .165)], [.036, .055, .044], 8), 'plaster'); c = np.array([0, .16, .215]); lit(T, c - [0, .20, 0], .52, .034, .13); T.add(lathe([(.030, 0), (.10, .015), (.11, .035), (.03, .03)], 10), 'leafgold', c + [0, .03, 0])
    for i in range(4): y = .205 - i * .032; T.add(tube([(-.045, y, .165), (-.055, y + .005, .235), (-.012, y + .004, .268), (.034, y, .245), (.045, y - .004, .215)], [.017, .016, .015, .013, .009], 5), 'plaster')
    T.add(tube([(.035, .12, .15), (.06, .16, .20), (.035, .19, .25)], [.018, .016, .010], 5), 'plaster'); [T.add(tube([(x, .10, .24), (x * 1.1, .10 - L * .6, .245), (x * 1.1, .10 - L, .24)], [.013, .010, .015], 5), 'tallow') for x, L in ((-.03, .22), (.012, .34), (.04, .15))]; rise_(T, .0, .05, -.24, .5, .03, 3, 7, 0); return T
@make
def v_ink_heap():
    """Candle ends on a pile of books nobody will finish."""
    T = thing('v_ink_heap', 33, light=.95, glow=GLOW, blood=0, scale=.9); y = books(T, (0, 0, 0), 5, 4, 1.15); y2 = books(T, (.36, 0, .12), 2, 9, 1.0); g = T.g; T.add(lump((.17, .02, .20), g, (0, y, 0), .3), 'tallow'); T.add(lump((.13, .015, .16), g, (.36, y2, .12), .3), 'tallow')
    for x, z, h in ((-.06, -.05, .22), (.07, .02, .13), (-.02, .11, .08), (.05, -.12, .17)): lit(T, (x, y, z), h, .031, .11)
    for x, z, h in ((.33, .08, .12), (.42, .18, .07)): lit(T, (x, y2, z), h, .031, .10)
    lit(T, (-.30, 0, .16), .15, .034, .10); T.add(lump((.10, .015, .09), g, (-.30, 0, .16), .3), 'tallow'); return T

# ------------------------------------------------------------------------------------------------ what they worked at
def oak(T, a, b, w, t, n=None, stuff='timber', **k): return T.add(board(a, b, w, t, T.g, n, **k), stuff)
def pen(T, p, d, l=.30, w=.020, seed=1, bone=None, stuff='vane2'):
    """A goose quill, cut."""
    d = unit(d); p = np.array(p, float); s = unit(np.cross(d, [.3, .2, .9])); m = 5; V, F = [], []
    for i in range(m + 1): t = i / m; c = p + d * l * (.30 + .70 * t) + np.array([0, -.02, 0]) * t * t; k = w * [.3, .9, 1., .95, .7, .05][i]; V += [c - s * k * 1.15, c, c + s * k]
    F = grid(None, 2, m); V = np.array(V); T.add((np.vstack([V, V]), np.vstack([F, F[:, ::-1] + len(V)]), None), 'linen', bone=bone); T.add(tube([p, p + d * l * .3, p + d * l * .95 - UP * .018], [.0022, .0042, .0018], 4), 'ivory', bone=bone)
def well_ink(T, p, r=.035): T.add(lathe([(r * .9, 0), (r * 1.15, r * .4), (r * 1.1, r * 1.2), (r * .7, r * 1.6), (r * .85, r * 1.9), (r * .66, r * 1.86), (r * .6, r * 1.6)], 9), 'jet', p); T.add(lathe([(.001, r * 1.62), (r * .64, r * 1.6)], 9), 'ink', p)
@make
def v_ink_desk():
    """His place. The line stops in the middle of a word, and the pen is still standing."""
    T = thing('v_ink_desk', 34, glow=GLOW, light=.95); g = T.g
    for x in (-.52, .52): oak(T, (x, 0, -.24), (x, 1.02, -.24), .16, .05, (1, 0, 0)); oak(T, (x, 0, .22), (x, .80, .22), .16, .05, (1, 0, 0)); oak(T, (x, .07, -.36), (x, .07, .36), .12, .07, (1, 0, 0)); oak(T, (x, 1.03, -.32), (x, .77, .34), .12, .05, (1, 0, 0))
    n = unit([0, .68, .24]); [oak(T, (-.62, 1.06 - .083 * k, -.27 + .195 * k), (.62, 1.06 - .083 * k, -.27 + .195 * k), .205, .03, n) for k in range(4)]; oak(T, (-.62, .775, .435), (.62, .775, .435), .07, .025, n); oak(T, (-.62, 1.10, -.38), (.62, 1.10, -.38), .13, .03, UP); oak(T, (-.5, .32, 0), (.5, .32, 0), .16, .04, Z)
    x, z = np.meshgrid(np.linspace(-.40, .28, 7), np.linspace(-.24, .33, 6)); y = 1.075 - (z + .27) * .426 + .012 + .03 * np.abs(np.sin((x + .06) * 4.6)) * (np.abs(x + .06) < .34); T.add((np.column_stack([x.ravel(), y.ravel(), z.ravel()]), grid(None, 6, 5), np.column_stack([x.ravel() * 1.05 + .4, z.ravel() * 1.05])), 'script'); F = T.P[-1]; q = F['V'][F['F'][0]]; F['F'] = F['F'] if np.cross(q[1] - q[0], q[2] - q[0])[1] > 0 else F['F'][:, ::-1]
    for xx in (.38, .47): well_ink(T, (xx, 1.115, -.38), .036)
    pen(T, (.38, 1.15, -.38), (.25, 1, .1), .34); lit(T, (-.48, 1.11, -.38), .15, .032, .11); T.add(lump((.07, .014, .06), g, (-.48, 1.115, -.38), .2, 1), 'tallow'); rise_(T, .05, 1.02, .0, .01, .01) if False else None
    # what came out of the page: it did not run down the slope
    T.add(tube([(.06, .93, .10), (.07, 1.02, .02), (.05, 1.25, -.01), (.08, 1.55, .02), (.06, 1.64, .02)], [.05, .022, .012, .016, .004], 6), 'ink'); T.add(tube([(.12, .92, .12), (.13, 1.05, .10), (.12, 1.22, .10)], [.03, .010, .012], 5), 'ink')
    # the stool, pushed back as one does who is only going to the door
    s = np.array([.12, 0, .86]); T.add(lathe([(.001, .50), (.20, .50), (.21, .47), (.20, .45), (.001, .45)], 12), 'oak', s); [T.pole(s + [math.cos(a) * .22, 0, math.sin(a) * .22], s + [math.cos(a) * .12, .46, math.sin(a) * .12], .022, .018, 'greypole', n=5, k=2) for a in (.5, 2.6, 4.7)]; leaves(T, (-.42, 0, .62), n=4, seed=3); leaves(T, (.55, 0, .52), n=3, seed=5, rot=60); return T
@make
def v_ink_pulpit():
    """Somebody read aloud to them while they wrote. It is the same page as four hundred years ago."""
    T = thing('v_ink_pulpit', 35, glow=GLOW, S=1024, out=1024, scale=1.6); g = T.g; T.add(lathe([(.62, 0), (.62, .16), (.50, .24), (.42, .34), (.30, .48), (.28, 1.10), (.36, 1.22), (.62, 1.40), (.72, 1.46), (.72, 1.54), (.05, 1.54)], 8), 'plaster')
    for k in range(8):
        a = (k + .5) * TAU / 8; R = turn((0, math.degrees(a), 0))
        if k in (3, 4): continue
        n0 = len(T.P); w = .54; quoin(T, w, .86, .07, 'plaster', (0, 1.97, .63), e=.004); T.add((np.array([(-w * .38, 1.66, .672), (w * .38, 1.66, .672), (w * .38, 2.30, .672), (-w * .38, 2.30, .672)]), np.array([(0, 1, 2), (0, 2, 3)]), np.array([(0, .62), (.45, .62), (.45, 0), (0, 0)])), 'scrawl'); quoin(T, w * 1.06, .08, .14, 'leafgold', (0, 2.42, .63), e=.003)
        for q in T.P[n0:]: q['V'] = q['V'] @ R.T
    for k in range(6): a = 2.45 + k * .0; oak(T, (-.36, .20 + k * .23, -1.95 + k * .24), (.36, .20 + k * .23, -1.95 + k * .24), .26, .05, UP)
    for s in (-1, 1): oak(T, (s * .38, .02, -2.05), (s * .38, 1.50, -.55), .20, .05, (1, 0, 0))
    for s in (-1, 1): T.pole((s * .38, 0, -2.0), (s * .38, 1.15, -2.0), .035, .03, 'greypole', k=2); T.pole((s * .38, 1.1, -2.0), (s * .40, 2.45, -.55), .030, .026, 'greypole', k=2)
    # the book: a leaf of it is as long as an arm
    T.add(tube([(0, 2.40, .60), (0, 2.75, .62)], [.09, .06], 8), 'leafgold'); n = unit([0, .80, -.45])
    for s in (-1, 1): x, z = np.meshgrid(np.linspace(0, .62, 7), np.linspace(-.42, .42, 5)); y = 2.86 + z * .52 + .09 * np.sin(np.clip(x / .62, 0, 1) * 3.1) ** .7 * (1 - x) + .02; V = np.column_stack([s * x.ravel(), y.ravel(), .62 + z.ravel() * .84]); f = grid(None, 6, 4); q = V[f[0]]; f = f if np.cross(q[1] - q[0], q[2] - q[0])[1] > 0 else f[:, ::-1]; T.add((V, f, np.column_stack([-s * x.ravel() + .7, -z.ravel()])), 'script'); T.add((V - [0, .10, 0] + (np.abs(V[:, :1]) > .3) * [0, .03, 0], f[:, ::-1], None), 'hide'); T.add((np.vstack([V[(np.arange(5)) * 7 + 6], V[(np.arange(5)) * 7 + 6] - [0, .07, 0]]), grid(None, 4, 1), None), 'parch'); T.add((np.vstack([V[:7], V[:7] - [0, .08, 0]]), grid(None, 6, 1), None), 'parch')
    for s in (-1, 1): lit(T, (s * .66, 2.46, .28), .20, .035, .12)
    for i, (x, h) in enumerate(((-.12, 1.5), (.05, 1.0), (.2, 1.25))): T.add(tube([(x, 2.95, .55), (x + .03, 2.95 + h * .3, .57), (x, 2.95 + h * .7, .55), (x + .02, 2.95 + h, .56)], [.06, .018, .014, .003], 6), 'ink'); T.add(lump((.03, .045, .03), g, (x + .02, 2.95 + h + .1, .56), .05, 1), 'ink')
    ink_up(T, .30, 41, 1, .9, 0); return T
@make
def v_ink_shelf():
    """Every tongue in here is labelled. Every one still knows the word it was taken for."""
    T = thing('v_ink_shelf', 36, S=1024, out=1024, blood=.12, scale=1.6); g = T.g; W, H, D = 1.95, 3.3, .46
    for x in (-W / 2, 0, W / 2): oak(T, (x, 0, 0), (x, H, 0), D, .06, (1, 0, 0))
    ys = [.12, .62, 1.14, 1.66, 2.18, 2.70, 3.22]; [oak(T, (-W / 2, y, 0), (W / 2, y, 0), D, .045, UP) for y in ys]; oak(T, (-W / 2, H / 2, -D / 2), (W / 2, H / 2, -D / 2), H, .02, Z, 'planks') if False else T.add((np.array([(-W / 2, 0, -D / 2), (W / 2, 0, -D / 2), (W / 2, H, -D / 2), (-W / 2, H, -D / 2)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'planks'); T.beam((-W / 2 - .1, H + .05, .04), (W / 2 + .1, H + .05, .04), .14, D + .12, 'timber')
    def tong(p, s=1., hang=False):
        P = [p, p + np.array([0, .02, .05]) * s, p + np.array([0, .02, .11]) * s, p + np.array([.005, -.01, .16]) * s] if not hang else [p, p + np.array([0, -.03, .035]) * s, p + np.array([0, -.10, .045]) * s, p + np.array([.004, -.17, .03]) * s]; T.add(tube(P, np.array([.018, .034, .036, .014]) * s, 5, True, 0, .45), 'tongue')
    for r in range(6):
        for c in (0, 1):
            x0 = -W / 2 + .06 + c * W / 2; y = ys[r] + .024; k = (r * 2 + c * 3 + 1) % 4
            if k == 0:
                x = x0 + .04
                while x < x0 + W / 2 - .16: w = g.uniform(.05, .11); h = g.uniform(.30, .43); n0 = len(T.P); book(T, (0, 0, 0), (0, 0, 0), h * .72, h, w, ['hide', 'parch', 'madder', 'boots'][g.integers(0, 4)], clasp=False); [q.__setitem__('V', q['V'][:, [1, 2, 0]] * [1, 1, -1] + [x, y + h / 2, .02 - 0]) for q in T.P[n0:]]; [q.__setitem__('F', q['F'][:, ::-1]) for q in T.P[n0:]]; x += w + .012
            elif k in (1, 3):
                for i in range(4): x = x0 + .13 + i * .21; T.add(lathe([(.075, 0), (.080, .02), (.080, .24), (.055, .28), (.02, .32)], 7), 'jarglass', (x, y, .05)); tong(np.array([x, y + .27, .02]), 1.25, True); T.add((np.array([(x - .05, y + .05, .135), (x + .05, y + .05, .135), (x + .05, y + .12, .137), (x - .05, y + .12, .137)]), np.array([(0, 1, 2), (0, 2, 3)]), np.array([(0, .1), (.12, .1), (.12, 0), (0, 0)])), 'script')
            else:
                oak(T, (x0 + .02, y + .24, -.05), (x0 + W / 2 - .10, y + .24, -.05), .40, .02, Z, 'grey')
                for i in range(3):
                    for j in (0, 1): x = x0 + .15 + i * .28; p = np.array([x, y + .40 - j * .19, -.035]); tong(p, 1.1, True); T.add(lump(.011, g, p + [0, .0, .03], 0, 1), 'rust')
    for i, (x, h) in enumerate(((-.6, 1.4), (.3, 2.3), (.75, .9))): rise_(T, x, .0, .245, h, .05, 50 + i, 9, .5)
    T.pole((-.9, 0, .85), (-.62, 3.0, .26), .026, .022, 'greypole', k=2); T.pole((-.5, 0, .85), (-.25, 3.0, .26), .026, .022, 'greypole', k=2); [T.pole((-.88 + .28 * t / 3, t, .82 - .56 * t / 3), (-.48 + .25 * t / 3, t, .82 - .56 * t / 3), .015, None, 'greypole', n=5, k=2) for t in np.arange(.3, 2.9, .33)]; return T
@make
def v_ink_confess():
    """Three have gone in to say it. Then somebody limed the doors."""
    T = thing('v_ink_confess', 37, S=1024, out=1024, scale=1.6, light=.9); g = T.g; W, H, D = 2.6, 2.75, 1.0
    for x in (-W / 2, -.42, .42, W / 2): T.beam((x, 0, D / 2 - .05), (x, H, D / 2 - .05), .12, .12, 'timber'); 
    for x in (-W / 2, W / 2): T.add((np.array([(x, 0, -D / 2), (x, 0, D / 2), (x, H, D / 2), (x, H, -D / 2)]), np.array([(0, 1, 2), (0, 2, 3)]) if x < 0 else np.array([(0, 2, 1), (0, 3, 2)]), None), 'planks')
    T.beam((-W / 2 - .12, H + .05, 0), (W / 2 + .12, H + .05, 0), .18, D + .2, 'timber'); T.beam((-W / 2 - .05, H + .22, 0), (W / 2 + .05, H + .22, 0), .14, D, 'timber'); P = np.array([(-1.05, 0), (1.05, 0), (.12, .72), (-.12, .72)]) + [0, H + .26]; V = np.vstack([np.column_stack([P, np.full(4, z)]) for z in (.10, .30)]); T.add((V, np.array([(4, 5, 6), (4, 6, 7), (1, 0, 3), (1, 3, 2), (1, 2, 6), (1, 6, 5), (3, 0, 4), (3, 4, 7), (2, 3, 7), (2, 7, 6)]), None), 'plaster'); [T.beam((q * 1.18, H + .26, .22), (q * .02, H + 1.06, .22), .11, .26, 'timber') for q in (-1, 1)]; quoin(T, .05, .46, .04, 'leafgold', (0, H + .55, .32), e=.002); quoin(T, .26, .05, .04, 'leafgold', (0, H + .63, .32), e=.002)
    for x0, w in ((-.86, .76), (0, .72), (.86, .76)):
        side = x0 != 0; n0 = 8; X, Y = np.meshgrid(np.linspace(-w / 2, w / 2, n0 + 1), np.linspace(.05, H - .05, 17)); V = np.column_stack([X.ravel() + x0, Y.ravel(), D / 2 - .06 + .02 * nz(np.column_stack([X.ravel() + x0, Y.ravel(), X.ravel() * 0]), 3, 5) + .02]); F = grid(None, n0, 16); C = V[F].mean(1); win = (np.abs(C[:, 0] - x0) < .19) & (np.abs(C[:, 1] - 1.62) < .26); f = F[~win]; q = V[f[0]]; f = f if np.cross(q[1] - q[0], q[2] - q[0])[2] > 0 else f[:, ::-1]; T.add((V, f, V[:, :2]), 'plaster' if side else 'stain'); T.add((np.array([(x0 - .24, 1.3, D / 2 - .16), (x0 + .24, 1.3, D / 2 - .16), (x0 + .24, 1.95, D / 2 - .16), (x0 - .24, 1.95, D / 2 - .16)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit')
        for k in range(-3, 4): [T.add(tube([(x0 + max(-.19, min(.19, k * .11 - .24 * s)), 1.36 + (0 if abs(k * .11 - .24 * s) <= .19 else 0), D / 2 - .045), (x0 + max(-.19, min(.19, k * .11 + .24 * s)), 1.88, D / 2 - .045)], .010, 4), 'rust') for s in (-1, 1)] if abs(k) < 3 else 0
        for i in range(3): rise_(T, x0 + (i - 1) * .11 + g.uniform(-.03, .03), 1.80, D / 2 + .0, g.uniform(.5, 1.1), .034, int(x0 * 10) + i + 60, 8, .4)
        T.add(lathe([(.001, .03), (.085, .028), (.10, .012), (.095, 0)], 11), 'sealwax', (x0 + w * .36, 1.05, D / 2 - .02), (90, 0, 0)); palm(T, (x0 - .05, 1.42, D / 2 - .06), (.15, .25, 1), UP, 1.2, 'pallor2', 1.3, seed=int(x0 * 10) + 11) if x0 >= 0 else 0
    oak(T, (-W / 2, .06, D / 2 + .22), (W / 2, .06, D / 2 + .22), .40, .10, UP); tide(T, 2.4, D / 2 + .02, 61, 5, 1.0); return T
@make
def v_ink_door():
    """The abbot sealed it with all he had: wax, and those who carried the wax."""
    T = thing('v_ink_door', 38, S=1024, out=1024, scale=1.7, blood=.10); g = T.g; P, y0 = arch(1.7, 3.0); voussoirs(T, P, 0, .34, .52, n=17); [quoin(T, .52, .26, .66, 'plaster', (s * 1.03, .13, 0), e=.01) for s in (-1, 1)]; quoin(T, 2.5, .14, .8, 'plaster', (0, -.02, .05), e=.01)
    for k in range(6):
        x = -.72 + k * .288; h = np.interp(x, P[::-1, 0][1:-1], P[::-1, 1][1:-1]); oak(T, (x, .05, -.02), (x, h - .02, -.02), .285, .09, Z)
    for y in (.65, 1.75): T.beam((-.80, y, .045), (.80, y, .045), .13, .02, 'rust', nick=.004, seg=.8); [T.add(lump(.024, g, (x, y, .065), .1, 1), 'rust') for x in np.linspace(-.7, .7, 7)]
    # the wax: poured over the joint from top to bottom, and it took what was in it
    L = [lump((.13, .34, .07), g, (.03 + g.normal(0, .03), y, .05), .2) for y in np.arange(.35, 2.9, .38)] + [lump((.34, .20, .10), g, (0, 1.30, .07), .2), lump((.30, .16, .09), g, (-.12, 2.05, .07), .2), lump((.36, .15, .10), g, (.10, .62, .07), .2), lump((.45, .08, .22), g, (0, .06, .26), .25)]
    m, f = meld(L, .022, 3, 1500, lambda V, N: .02 * nz(V * [1.6, .5, 1], 7, 3), lambda V, N: .008 * nz(V * [1.6, .4, 1], 20, 4)); T.add(m, 'sealwax', fine=f)
    for i, (x, y, dx, dy) in enumerate([(-.20, 1.42, -.6, .5), (.22, 1.22, .7, .1), (.02, 2.16, .1, .9), (-.30, 2.02, -.8, -.1), (.24, .72, .5, .5), (-.12, .54, -.5, -.2)]): palm(T, (x, y, .13), (dx, dy, .75), (0, .3, 1), 1.55, 'pallor2' if i % 3 else 'sealwax', .8, seed=i + 3); T.add(tube([(x - dx * .16, y - dy * .16, .02), (x - dx * .06, y - dy * .06, .10)], [.06, .045], 7), 'inked' if i % 2 else 'sealwax')
    for i, (x, y) in enumerate(((-.46, 2.35), (.45, 1.75), (-.48, .95), (.46, .40))): T.add(lathe([(.001, .036), (.07, .034), (.082, .045), (.115, .036), (.125, .012), (.12, 0)], 12), 'sealwax', (x, y, .04), (90, 0, g.uniform(-20, 20))); [T.add((np.array([(x + s * .02 - .03, y - .06, .055), (x + s * .02 + .03, y - .06, .055), (x + s * .09 + .03, y - .42, .062), (x + s * .09 - .03, y - .42, .062)]), np.array([(0, 2, 1), (0, 3, 2)]), np.array([(0, 0), (.08, 0), (.08, .4), (0, .4)])), 'script') for s in (-1, 1)]
    tide(T, 1.5, .07, 71, 3, 1.4, .6); n0 = len(T.P); [rise_(T, s * 1.02, .2, .30, 1.2 + .5 * s, .05, 75 + s) for s in (-1, 1)]; return T
@make
def v_ink_well():
    """It was dug for water. They let him down by the heels and he came up written."""
    T = thing('v_ink_well', 39, S=1024, out=1024, scale=1.8, light=.95); g = T.g; r = 1.22
    for k in range(10): a = k * TAU / 10; R = turn((0, 36 * k, 0)); [quoin(T, .80, .29, .34, 'plaster', R @ np.array([0, .145 + .29 * j, r]), (0, 36 * k + (0 if j != 1 else 6), 0), .014) for j in range(3)]
    for k in range(10): a = (k + .5) * TAU / 10; R = turn((0, 36 * k + 18, 0)); quoin(T, .84, .13, .46, 'plaster', R @ np.array([0, .93, r]), (0, 36 * k + 18, 0), .012)
    a = np.linspace(0, TAU, 33); V = np.vstack([[[0, 1.02, 0]], *[np.column_stack([np.sin(a[:-1]) * q, np.full(32, y), np.cos(a[:-1]) * q]) for q, y in ((.6, 1.01), (1.02, .965), (1.10, .90))]]); F = [(0, i + 1, (i + 1) % 32 + 1) for i in range(32)] + [f for j in (0, 1) for i in range(32) for f in ((1 + j * 32 + i, 33 + j * 32 + i, 33 + j * 32 + (i + 1) % 32), (1 + j * 32 + i, 33 + j * 32 + (i + 1) % 32, 1 + j * 32 + (i + 1) % 32))]; T.add((V, np.array(F), None), 'ink')
    for k in range(5): n0 = len(T.P); rise_(T, 0, .0, r + .19, g.uniform(.5, .95), .05, 80 + k, 7, 0); R = turn((0, k * 72 + 20, 0)); [q.__setitem__('V', q['V'] @ R.T) for q in T.P[n0:]]
    for x in (-1.36, 1.36): T.beam((x, 0, 0), (x, 3.35, 0), .17, .19, 'timber'); T.beam((x, .1, -.55), (x, 1.5, -.05), .11, .11, 'timber'); T.beam((x, .1, .55), (x, 1.5, .05), .11, .11, 'timber')
    T.beam((-1.62, 3.38, 0), (1.62, 3.38, 0), .20, .22, 'timber'); T.pole((-1.55, 2.72, 0), (1.55, 2.72, 0), .10, .09, 'oak', n=9, bow=.004); T.coil((0, 2.72, 0), (1, 0, 0), .115, 7, .020); [T.add(tube([(1.55, 2.72, 0), (1.60, 2.72 + .34 * math.cos(b), .34 * math.sin(b))], .026, 5), 'rust') for b in (.4, 1.97, 3.54, 5.11)]
    # the one who came up: heels in the rope, dipped to the waist
    T.rope([(.02, 2.66, .10), (.02, 2.5, .06), (.02, 2.34, .02)], .022); L = [lump((.07, .13, .06), g, (.05, 2.22, .02)), lump((.07, .13, .06), g, (-.04, 2.24, .0)), lump((.12, .30, .10), g, (.0, 1.98, .0)), lump((.17, .22, .13), g, (0, 1.68, 0)), lump((.17, .20, .12), g, (.0, 1.42, .01)), lump((.21, .16, .13), g, (0, 1.22, .01))]
    m, f = meld(L, .020, 4, 1000, lambda V, N: .016 * nz(V * [1, .4, 1], 10, 3), lambda V, N: .006 * nz(V * [1, .5, 1], 30, 4)); T.add(m, 'linen', fine=f); [T.coil((0, y, 0), (.1, 1, .1), q, 1.6, .012, n=14) for y, q in ((2.10, .115), (1.82, .175), (1.50, .195))]
    T.spot((0, .95, 0), .62, (.022, .021, .026), 1., .2); 
    for q, s in ((1, .30), (-1, -.26)): P = spline([(q * .18, 1.24, .02), (q * .26, 1.12, .10), (q * .30, 1.0, .16)], 3); T.add(tube(P, [.050, .046, .044, .042, .040, .036, .034], 7), 'ink')
    T.add(lump((.10, .12, .11), g, (.01, 1.04, .02), .06), 'ink')
    for i, (x, z, h) in enumerate(((.5, .3, 1.5), (-.6, .2, 1.1), (.1, .72, .8), (-.3, -.5, 1.7), (.7, -.35, 1.0))): T.add(tube([(x, .96, z), (x + .02, 1.06, z), (x, .96 + h * .5, z + .02), (x + .02, .96 + h, z)], [.09, .028, .014, .004], 6), 'ink')
    return T
@make
def v_ink_spring():
    """A crack, and out of it what the page could not hold: up, in threads, into the dark."""
    T = thing('v_ink_spring', 40, scale=1.6, light=1., true=.9, blood=0); g = T.g; pool(T, 0, 0, 1.15, .035, 3); [quoin(T, g.uniform(.3, .6), .16, g.uniform(.3, .5), 'plaster', (math.cos(a) * q, .04, math.sin(a) * q), (g.normal(0, 14), math.degrees(-a), g.normal(0, 14)), .03) for a, q in ((.3, 1.05), (1.3, 1.15), (2.4, 1.0), (3.6, 1.1), (4.5, 1.05), (5.5, 1.15))]
    for i in range(9):
        a, q = g.uniform(0, TAU), .62 * g.uniform(.1, 1) ** .7; h = [3.7, 2.9, 3.3, 2.2, 1.6, 2.6, 1.2, 3.1, 1.9][i]; x, z = math.cos(a) * q, math.sin(a) * q; t = np.linspace(0, 1, 9); w = [.10, .07, .085, .06, .05, .07, .05, .06, .06][i]; T.add(tube(np.column_stack([x + .10 * np.sin(t * 4 + i) * t, .02 + t * h, z + .10 * np.cos(t * 3.4 + i) * t]), w * np.interp(t, [0, .06, .2, .7, .88, .95, 1], [1.7, .85, .42, .26, .34, .46, .05]), 6), 'ink')
    return T
@make
def v_ink_table():
    """Laid for eight. Nobody was to speak at table, and so nobody asked what was in the bowls."""
    T = thing('v_ink_table', 41, S=1024, out=1024, scale=1.5, glow=GLOW, light=.92, blood=.10); g = T.g; L = 3.7
    for x in (-1.45, 0, 1.45): oak(T, (x, 0, -.30), (x, .74, -.18), .14, .07, (1, 0, 0)); oak(T, (x, 0, .30), (x, .74, .18), .14, .07, (1, 0, 0)); oak(T, (x, .05, -.42), (x, .05, .42), .10, .09, (1, 0, 0))
    [oak(T, (-L / 2, .78, z), (L / 2, .78, z), .30, .06, UP) for z in (-.31, 0, .31)]; nu, nv = 24, 8; x, z = np.meshgrid(np.linspace(-L / 2 * .94, L / 2 * .94, nu + 1), np.linspace(-.86, .86, nv + 1)); e = np.clip(np.abs(z) - .47, 0, 1); y = .823 - e * .95 + .0; zz = np.sign(z) * (np.minimum(np.abs(z), .47) + e * (.12 + .16 * np.sin(x * 5.2 + np.sign(z)) * .5)); V = np.column_stack([x.ravel(), y.ravel() + .006 * nz(np.column_stack([x.ravel(), z.ravel(), z.ravel() * 0]), 3, 4), zz.ravel()]); T.add((V, grid(None, nu, nv)[:, ::-1], None), 'linen'); q = V[T.P[-1]['F'][0]]; T.P[-1]['F'] = T.P[-1]['F'] if np.cross(q[1] - q[0], q[2] - q[0])[1] > 0 else T.P[-1]['F'][:, ::-1]
    for i in range(4):
        for s in (-1, 1): x = -1.35 + i * .90; T.add(lathe([(.05, 0), (.06, .012), (.105, .05), (.125, .085), (.115, .085), (.10, .060)], 12), 'ivory' if (i + s) % 3 else 'oak', (x, .825, s * .29)); T.add(lathe([(.001, .068), (.105, .064)], 12), 'ink', (x, .825, s * .29)); T.add(tube([(x + .17, .835, s * .20), (x + .17, .84, s * .33)], [.010, .008], 5), 'oak'); T.add(lump((.024, .008, .034), g, (x + .17, .838, s * .36), 0, 1), 'oak'); T.add(lump((.06, .035, .045), g, (x - .17, .845, s * .28), .1, 1), 'mortar') if i != 2 else palm(T, (x - .17, .845, s * .34), (0, 0, -s), UP, 1.05, 'pallor2', .25, seed=i + 2)
        if i < 3: x = -.90 + i * .9; T.add(tube([(x, .86, .29 * (1 if i % 2 else -1)), (x + .02, .95, .28 * (1 if i % 2 else -1)), (x, 1.25 + .2 * i, .29 * (1 if i % 2 else -1))], [.03, .012, .003], 5), 'ink') if False else None
    for i in (0, 2, 3): x = -1.35 + i * .9; s = 1 if i % 2 else -1; h = [.8, 0, 1.15, .6][i]; T.add(tube([(x, .885, s * .29), (x + .02, 1.0, s * .29), (x, .9 + h * .7, s * .28), (x + .01, .9 + h, s * .29)], [.06, .018, .010, .003], 5), 'ink'); T.add(lump((.02, .034, .02), g, (x + .01, .98 + h, s * .29), .05, 1), 'ink')
    for x in (-.45, .9): T.add(lathe([(.09, 0), (.09, .015), (.025, .04), (.02, .16), (.05, .19), (.055, .22), (.02, .21)], 10), 'leafgold', (x, .825, 0)); lit(T, (x, 1.03, 0), .24, .028, .12)
    for s in (-1, 1): oak(T, (-L / 2 + .2, .44, s * .98), (L / 2 - .2, .44, s * .98), .26, .05, UP); [oak(T, (x, 0, s * .98), (x, .42, s * .98), .22, .05, (1, 0, 0)) for x in (-1.35, 0, 1.35)]
    return T
@make
def v_ink_press():
    """Bound in the full skin of the reader, five raised bands, sewn on his own spine."""
    T = thing('v_ink_press', 42, scale=1.5, S=1024, out=1024, blood=.45); g = T.g; [T.beam((x, 0, 0), (x, 2.75, 0), .20, .22, 'timber') for x in (-.72, .72)]; T.beam((-.98, .10, 0), (.98, .10, 0), .20, .56, 'timber'); T.beam((-.90, .62, 0), (.90, .62, 0), .20, .74, 'timber'); T.beam((-.98, 2.62, 0), (.98, 2.62, 0), .30, .34, 'timber'); T.beam((-.62, 1.58, 0), (.62, 1.58, 0), .16, .62, 'timber')
    P = [(0, y, 0) for y in np.linspace(1.62, 3.3, 24)]; T.add(tube(P, [.075 + (.012 if i % 2 else 0) for i in range(24)], 9), 'rust'); T.add(lump((.15, .11, .15), g, (0, 1.76, 0), .05), 'rust'); T.pole((-.72, 1.76, .20), (.80, 1.76, -.24), .032, .028, 'greypole', bow=.004, k=3)
    # the book: a back with a spine in it, looking at us
    L = [lump((.42, .36, .16), g, (0, 1.10, .24), .03, 3), lump((.46, .15, .17), g, (0, 1.34, .22), .03), lump((.38, .16, .17), g, (0, .86, .22), .03)]; sp = lambda V: .030 * np.exp(-(V[:, 0] / .030) ** 2) * (.55 + .45 * np.cos(V[:, 1] * TAU / .085)) - .020 * np.exp(-((np.abs(V[:, 0]) - .055) / .03) ** 2); rib = lambda V: .013 * np.cos((V[:, 1] + np.abs(V[:, 0]) * .45) * TAU / .105) * sst(.06, .14, np.abs(V[:, 0])) * (V[:, 1] < 1.33)
    m, f = meld(L, .016, 3, 2200, lambda V, N: (sp(V) + rib(V)) * (N[:, 2] > .1), lambda V, N: .004 * nz(V, 30, 3)); T.add(m, 'pallor', fine=f); quoin(T, .92, .74, .34, 'parch', (0, 1.10, .0), e=.01); [oak(T, (-.47, y, .02), (.47, y, .02), .42, .04, UP, 'boots') for y in (.735, 1.475)]
    for y in (.86, .98, 1.10, 1.22, 1.34): T.add(tube(spline([(-.46, y, .10), (-.36, y, .335), (0, y, .425), (.36, y, .335), (.46, y, .10)], 3), .016, 5), 'twine')
    for s in (-1, 1): T.rope([(s * .30, 1.50, .12), (s * .36, 1.3, .36), (s * .33, 1.0, .41), (s * .30, .74, .30)], .010)
    pool(T, .1, .5, .55, .02, 7); T.spot((0, .75, .4), .30, (.20, .012, .010), .8, .35); T.spot((.2, .3, .3), .26, (.17, .012, .010), .7, .35); T.rope([(-.55, 2.5, .2), (-.52, 2.2, .24), (-.55, 1.95, .22)], .010); T.add(tube([(-.55, 1.95, .22), (-.55, 1.78, .24)], [.02, .003], 5), 'blade'); books(T, (1.18, 0, .25), 4, 21, 1.1); leaves(T, (-1.15, 0, .3), n=6, seed=8); return T
@make
def v_ink_vellum():
    """The face is always left on. It is how one knows which way up to write."""
    T = thing('v_ink_vellum', 43, scale=1.4, S=1024, out=1024, blood=.18, light=.95); g = T.g; [T.pole((x, 0, z0), (x * .92, 2.75, -.10), .050, .042, 'bark', k=4) for x, z0 in ((-.95, .1), (.95, .1))]; T.pole((-1.12, 2.55, -.06), (1.12, 2.50, -.06), .045, .040, 'bark'); T.pole((-1.10, .32, .06), (1.10, .30, .06), .045, .040, 'bark'); T.pole((0, 0, -.85), (0, 2.5, -.12), .04, .035, 'bark', k=3)
    nu, nv = 16, 24; u, v = np.meshgrid(np.linspace(-1, 1, nu + 1), np.linspace(0, 1, nv + 1)); half = np.interp(v, [0, .06, .16, .28, .36, .50, .62, .70, .74, .80, .84, .88, 1.0], [.50, .52, .40, .36, .40, .36, .40, .50, .84, .86, .40, .16, .14]); X = u * half; Y = .50 + v * 1.88; X += .02 * np.sin(v * 30) * np.abs(u) ** 4; Zz = .02 + .05 * np.cos(u * 1.5) * np.sin(v * 3.1) - .11 * v + .06; V = np.column_stack([X.ravel(), Y.ravel(), Zz.ravel()])
    hd = V - [0, 2.22, 0]; fc = np.exp(-((hd[:, 0] / .10) ** 2 + (hd[:, 1] / .13) ** 2)); V[:, 2] += .05 * fc; F = grid(None, nu, nv); C = V[F].mean(1); d = lambda x, y, a, b: ((C[:, 0] - x) / a) ** 2 + ((C[:, 1] - y) / b) ** 2 < 1; F = F[~((np.abs(C[:, 0]) < .13 * np.clip(1 - (C[:, 1] - .50) / .42, 0, 1)) | d(-.055, 2.25, .034, .040) | d(.055, 2.25, .034, .040) | d(0, 2.12, .042, .060))]; q = V[F[0]]; F = F if np.cross(q[1] - q[0], q[2] - q[0])[2] > 0 else F[:, ::-1]; T.add((V, F, np.column_stack([V[:, 0], -V[:, 1]])), 'script'); T.P[-1]['stuff'] = 'script'
    for k in range(9):
        for s in (-1, 1): i = min(nv, int(1 + k * nv / 8.6)); p = V[i * (nu + 1) + (nu if s > 0 else 0)]; e = np.array([s * (.95 - .05 * p[1] / 2.7), p[1] + g.uniform(-.05, .12), .0]); T.add(tube([p - [s * .02, 0, 0], (p + e) / 2 + [0, -.015, 0], e], .006, 4), 'twine')
    for x in np.linspace(-.5, .5, 5): T.add(tube([(x, .51, .08), (x * 1.1, .32, .10)], .006, 4), 'twine')
    [T.add(tube([(x, 2.36, .02), (x * 1.6, 2.52, -.04)], .006, 4), 'twine') for x in (-.12, .12)]; T.spot((0, .5, .05), .22, (.20, .02, .014), .7, .4); rise_(T, -.25, 1.1, .12, .9, .03, 6, 8, .8); rise_(T, .20, .8, .11, .7, .03, 9, 8, .3); pen(T, (.32, .02, .42), (.6, .25, .3), .32); return T
def sitter(T, x, z, y=0., stuff='habit', turn_=0.):
    """Somebody who sat down against a wall in his habit, hood over what is left of his face, and has not got up."""
    g = T.g; n0 = len(T.P); L = [lump((.150, .185, .165), g, (0, .80, .13), .05), lump((.09, .12, .10), g, (0, .93, .03), .05), lump((.135, .10, .12), g, (0, .64, .05)), lump((.245, .11, .135), g, (0, .575, .02)), lump((.205, .24, .150), g, (0, .36, .03)), lump((.235, .13, .20), g, (0, .15, .10)), lump((.115, .11, .22), g, (.12, .36, .33), .06), lump((.115, .11, .22), g, (-.12, .34, .33), .06), lump((.105, .22, .085), g, (.13, .20, .50), .06), lump((.105, .21, .085), g, (-.13, .19, .50), .06), lump((.24, .05, .16), g, (0, .04, .46), .15)]
    dig = lambda V, N: .020 * np.cos(V[:, 0] * 46 + 5 * nz(V, 3, 3)) * sst(.05, .3, V[:, 1]) * (V[:, 1] < .62) - .13 * np.exp(-(((V - [0, .785, .30]) / [.075, .105, .09]) ** 2).sum(1)); m, f = meld(L, .018, 4, 1300, dig, lambda V, N: .005 * nz(V * [1, .5, 1], 26, 4)); T.add(m, stuff, fine=f); T.add(lump((.070, .095, .045), g, (0, .785, .195), .05, 2), 'pit')
    for q in (-1, 1): T.add(tube(spline([(q * .20, .60, .02), (q * .29, .44, .10), (q * .25, .36, .26), (q * .15, .42, .42)], 3), [.075, .072, .066, .062, .060, .058, .058, .060, .066, .070], 8), stuff); palm(T, (q * .13, .435, .47), (-q * .5, -.12, 1), UP, 1.05, 'ivory', .7, seed=q + 5); T.add(tube([(q * .12, .035, .54), (q * .13, .035, .66), (q * .135, .028, .72)], [.042, .040, .018], 7, True, 0, .7), 'pallor2')
    R = turn((0, turn_, 0))
    for q in T.P[n0:]:
        q['V'] = q['V'] @ R.T + [x, y, z]
        if q['fine'] is not None: q['fine'] = (q['fine'][0] @ R.T + [x, y, z], q['fine'][1] @ R.T)
@make
def v_ink_tally():
    """One stroke for every day, and the fifth across. He counted the days until he had no wall left; then he counted walls."""
    T = thing('v_ink_tally', 44, S=1024, out=1024, scale=1.6, true=.8); g = T.g; w, h = 2.3, 3.15; tp = lambda X: h - .75 * np.clip((X + .1) / 1.2, 0, 1) - .22 * np.abs(nz(np.column_stack([X, X * 0, X * 0]), 3, 8)); V = slab(T, w, h, .17, 'tally', nu=16, nv=18, top=tp); V2 = V * [-1, 1, -1]; T.add((V2, grid(None, 16, 18), V[:, :2]), 'tally'); q = V2[T.P[-1]['F'][0]]; T.P[-1]['F'] = T.P[-1]['F'] if np.cross(q[1] - q[0], q[2] - q[0])[2] < 0 else T.P[-1]['F'][:, ::-1]
    for s in (-1, 1): y = 0; lim = tp(np.array([s * w / 2]))[0] - .1; k = 0
    for s in (-1, 1):
        y, k = 0, 0
        while y < tp(np.array([s * w / 2]))[0] - .2: quoin(T, .20 if k % 2 else .34, .20, .40, 'plaster', (s * (w / 2 - (.02 if k % 2 else -.02)), y + .10, 0), e=.014); y += .205; k += 1
    # the last who counted
    sitter(T, .22, .27, turn_=-8); T.add(tube([(.42, .84, .28), (.50, 1.0, .29), (.46, 1.16, .24)], [.050, .040, .030], 6), 'habit'); palm(T, (.46, 1.19, .22), (-.1, 1, -.15), (0, 0, 1), 1.0, 'ivory', .5, seed=3); T.add(tube([(.43, 1.28, .20), (.44, 1.36, .185)], [.010, .003], 4), 'rust')
    chain(T, (.12, .10, .66), (-.55, .5, .19), .030, .008, sag=.12); T.add(lathe([(.08, 0), (.11, .05), (.12, .09), (.10, .08)], 10), 'ivory', (-.35, 0, .62)); tide(T, 1.9, .19, 47, 4, 1.2); return T
@make
def v_ink_cot():
    """Two planks and a blanket. The blanket has been folded."""
    T = thing('v_ink_cot', 45, blood=.12); g = T.g; [quoin(T, .22, .30, .66, 'plaster', (x, .15, 0), e=.012) for x in (-.80, .80)]; [oak(T, (-1.02, .34, z), (1.02, .34, z), .33, .05, UP, 'grey') for z in (-.17, .17)]; T.add(lump((.72, .035, .27), g, (-.12, .385, 0), .3, 2, 5), 'stalk2'); [T.straw((x, .395, z), (x * .4, .35, z * 3), 14, .20, .008, open_=.55, droop=.35, r=.09, stuff='stalk2') for x, z in ((-.5, .2), (-.1, .24), (.2, .22), (-.3, -.22), (.1, -.22))]; T.add(lump((.30, .055, .30), g, (.62, .42, 0), .05), 'habit'); T.add(lump((.28, .05, .28), g, (.62, .50, 0), .05), 'habit'); T.add(lump((.20, .06, .26), g, (-.74, .42, 0), .12), 'sack'); chain(T, (.95, .30, .33), (.35, .02, .66), .032, .009, sag=.05); T.add(tube([(.35 + .08 * math.cos(a), .02 + 0 * a, .72 + .08 * math.sin(a)) for a in np.linspace(0, 5.4, 9)], .014, 5), 'rust')
    T.add(lathe([(.09, 0), (.13, .10), (.14, .17), (.12, .16)], 10), 'jet', (-.60, 0, .58)); T.add(lathe([(.001, .13), (.125, .13)], 10), 'ink', (-.60, 0, .58)); T.add(tube([(-.60, .14, .58), (-.59, .3, .58), (-.61, .85, .57), (-.60, 1.0, .58)], [.06, .02, .012, .003], 5), 'ink'); return T
@make
def v_ink_mason():
    """Trough, trowel, plumb line, all on this side of the door. The man too."""
    T = thing('v_ink_mason', 46, S=1024, out=1024, scale=1.5, blood=.06); g = T.g
    for x in (-1.15, 1.15):
        for z in (-.38, .38): T.pole((x, 0, z), (x + g.normal(0, .02), 2.95 + g.uniform(-.2, .2), z * .96), .045, .038, 'bark', k=4)
        T.pole((x, 1.62, -.50), (x, 1.62, .50), .036, None, 'bark', k=2); T.pole((x, .55, -.46), (x, 1.5, .44), .028, None, 'bark', k=2); [T.coil((x, 1.62, z), (0, 1, 0), .058, 3, .012) for z in (-.38, .38)]
    [oak(T, (-1.38, 1.69, z), (1.38, 1.69, z), .27, .045, UP, 'grey', ragged=.06) for z in (-.28, 0, .28)]; T.pole((-1.25, 2.6, -.40), (1.25, 2.62, -.40), .032, None, 'bark')
    for j in range(3): [quoin(T, .32, .125, .155, 'brickred', (.62 + .34 * (i % 2) + (j % 2) * .04, 1.775 + j * .128, -.20 + .17 * (i // 2)), (0, g.normal(0, 4), 0), .006) for i in range(4 - (j == 2) * 2)]
    # the trough and what has set in it
    c = np.array([-.50, 1.72, .02]); [oak(T, c + [-.36, .12, z], c + [.36, .12, z], .24, .03, (0, .3, np.sign(z)), 'grey') for z in (-.19, .19)]; [oak(T, c + [x, .12, -.2], c + [x, .12, .2], .24, .03, (1, 0, 0), 'grey') for x in (-.36, .36)]; T.add(lump((.33, .07, .17), g, c + [0, .16, 0], .12), 'mortar'); T.add(tube([c + [.05, .22, .02], c + [.10, .36, .03]], [.012, .010], 5), 'rust'); T.add(tube([c + [.10, .36, .03], c + [.15, .50, .04]], [.018, .014], 6), 'oak'); T.add((np.array([c + [.0, .10, -.04], c + [.0, .10, .08], c + [.06, .25, .02]]), np.array([(0, 1, 2), (0, 2, 1)]), None), 'blade')
    T.add(tube([(1.0, 2.6, -.40), (1.0, .55, -.40)], .0045, 4), 'twine'); T.add(lathe([(.001, 0), (.035, .07), (.030, .11), (.008, .13)], 8), 'rust', (1.0, .42, -.40)); T.rope([(-.9, 2.6, -.40), (-.9, 2.1, -.36), (-.86, 1.75, -.2)], .014)
    # he sat down against it when the last brick was in
    sitter(T, .18, .02, turn_=6)
    T.add(lathe([(.10, 0), (.14, .20), (.15, .26), (.13, .25)], 10), 'greypole', (-.62, 0, .45)); T.add(lump((.12, .05, .12), g, (-.62, .22, .45), .15, 1), 'mortar'); n0 = len(T.P); [quoin(T, .32, .125, .155, 'brickred', (.85 + g.uniform(-.2, .2), .065 + .12 * (i // 4), .30 + g.uniform(-.25, .25)), (0, g.uniform(0, 180), 0), .006) for i in range(6)]; return T
@make
def v_ink_tomb():
    """The slab says Here lies nothing yet. It has been lifted from below."""
    T = thing('v_ink_tomb', 47, S=1024, out=1024, scale=1.7, glow=GLOW, blood=.12, light=.95); g = T.g; quoin(T, 3.0, .22, 1.7, 'plaster', (0, .11, 0), e=.012); quoin(T, 2.7, .16, 1.42, 'plaster', (0, .30, 0), e=.012)
    for s in (-1, 1):
        for i in range(4): x = -.96 + i * .64; quoin(T, .60, .68, .14, 'plaster', (x, .72, s * .52), e=.008); P, _ = arch(.40, .52, 7); Q = np.column_stack([P[:, 0] + x, P[:, 1] + .44, np.full(len(P), s * .596)]); T.add((np.vstack([Q, Q.mean(0)]), np.array([(k, (k + 1) % len(Q), len(Q)) if s < 0 else ((k + 1) % len(Q), k, len(Q)) for k in range(len(Q))]), None), 'leafgold'); b = bust(g, (x, .60, s * .52), .62); n0 = len(T.P); T.add(b[0], 'plaster', fine=b[1]); T.P[-1]['V'] = (T.P[-1]['V'] - [x, 0, s * .52]) * [1, 1, s] + [x, 0, s * .55]; T.P[-1]['F'] = T.P[-1]['F'][:, ::-1] if s < 0 else T.P[-1]['F']; b[1][0][:] = (b[1][0] - [x, 0, s * .52]) * [1, 1, s] + [x, 0, s * .55]; b[1][1][:] = b[1][1] * [1, 1, s]
    for x in (-1.28, 1.28): quoin(T, .14, .68, 1.14, 'plaster', (x, .72, 0), e=.008)
    T.add((np.array([(-1.22, .86, -.46), (1.22, .86, -.46), (1.22, .86, .46), (-1.22, .86, .46)]), np.array([(0, 2, 1), (0, 3, 2)]), None), 'ink')
    # the lid, in two, pushed up and off
    quoin(T, 1.50, .17, 1.26, 'plaster', (-.72, 1.20, .02), (4, 3, -15), .02); quoin(T, 1.28, .17, 1.24, 'plaster', (1.12, .98, .30), (-8, 14, 28), .02)
    for i in range(7): x = -.4 + i * .17; h = [1.0, 1.7, 2.3, 1.4, 2.0, .9, 1.2][i]; z = g.uniform(-.3, .3); t = np.linspace(0, 1, 8); T.add(tube(np.column_stack([x + .08 * np.sin(t * 4 + i), .86 + t * h, z + .06 * np.cos(t * 3 + i)]), .085 * np.interp(t, [0, .1, .3, .8, .93, 1], [1.4, .7, .4, .28, .42, .05]), 6), 'ink'); T.add(lump((.03, .045, .03), g, (x + .08 * math.sin(4 + i), .98 + h, z), .05, 1), 'ink')
    for x, z in ((-1.42, .72), (1.42, .72), (-1.36, -.70)): T.add(lathe([(.10, 0), (.10, .02), (.03, .05), (.025, .5), (.06, .54), (.07, .58), (.02, .57)], 10), 'leafgold', (x, .22, z)); lit(T, (x, .79, z), .30, .036, .14)
    return T

# ------------------------------------------------------------------------------------------------ small things, and most of them break
@make
def v_ink_jar():
    """They made it here: oak gall, iron, wine, and what the recipe calls the rest."""
    T = thing('v_ink_jar', 48, light=.95, scale=.8); g = T.g; T.add(lathe([(.17, 0), (.25, .10), (.30, .30), (.27, .50), (.17, .62), (.15, .67), (.19, .72), (.17, .73), (.13, .68)], 14), 'plaster'); T.add(lathe([(.001, .66), (.135, .65)], 14), 'ink'); T.coil((0, .64, 0), (0, 1, 0), .165, 2, .011, n=14)
    for k in range(6): a = k * 1.1; h = g.uniform(.15, .45); q = [np.interp(y, [0, .1, .3, .5, .62, .72], [.17, .25, .30, .27, .17, .20]) + .004 for y in np.linspace(.70, .70 - h, 5)]; T.add(tube([(math.cos(a) * r, y, math.sin(a) * r) for r, y in zip(q, np.linspace(.70, .70 - h, 5))], [.028, .018, .014, .016, .012], 5), 'ink')
    T.add(lathe([(.001, .042), (.05, .040), (.07, .02), (.068, 0)], 10), 'sealwax', (.0, .36, .285), (78, 0, 0)); pen(T, (.03, .66, .02), (.3, 1, -.2), .42); T.add(tube([(-.04, .66, 0), (-.03, .8, 0), (-.05, 1.05, .01)], [.04, .012, .003], 5), 'ink'); return T
@make
def v_ink_stack():
    """Waiting to be put away since the shelf was full."""
    T = thing('v_ink_stack', 49, scale=.8); books(T, (0, 0, 0), 8, 31, 1.12, .05); n0 = len(T.P); book(T, (.36, .0, .10), (0, 20, 0), .26, .36, .09, 'madder'); book(T, (.30, .17, .10), (0, 60, 62), .26, .34, .07, 'parch'); leaves(T, (-.34, 0, .20), n=5, seed=4); leaves(T, (.05, T.P[n0 - 1]['V'][:, 1].max() + .01, 0), n=3, seed=6, spread=.08); return T
@make
def v_ink_basket():
    """What they threw away. It had begun to say the wrong thing."""
    T = thing('v_ink_basket', 50, scale=.8); g = T.g; T.add(lathe([(.20, 0), (.24, .20), (.27, .42), (.28, .46), (.25, .45), (.22, .20)], 16), 'sack'); [T.coil((0, y, 0), (0, 1, 0), r, 1.05, .016, n=18) for y, r in ((.06, .22), (.20, .25), (.34, .27), (.45, .285))]; [T.add(tube([(math.cos(a) * .21, 0, math.sin(a) * .21), (math.cos(a) * .285, .46, math.sin(a) * .285)], .010, 4), 'bark') for a in np.arange(0, TAU, .45)]
    for i in range(9): a, r = g.uniform(0, TAU), g.uniform(0, .16); d = unit([math.cos(a) * .5, 1, math.sin(a) * .5]); p = np.array([math.cos(a) * r, .25, math.sin(a) * r]); T.add(tube([p, p + d * g.uniform(.30, .52)], g.uniform(.026, .040), 7), ['script', 'vellum', 'parch'][i % 3])
    for i in range(4): a = g.uniform(0, TAU); T.add(lump((.07, .06, .07), g, (math.cos(a) * .40, .05, math.sin(a) * .40), .4, 2, 3), 'script')
    return T
@make
def v_ink_bell():
    """A bell with its tongue taken out. The tongue is on the shelf with the others."""
    T = thing('v_ink_bell', 51, light=.95); g = T.g; [T.beam((x, 0, 0), (x * .86, 1.62, 0), .10, .11, 'timber') for x in (-.62, .62)]; [T.beam((x, .05, -.36), (x, .05, .36), .10, .10, 'timber') for x in (-.62, .62)]; T.beam((-.72, 1.62, 0), (.72, 1.62, 0), .12, .13, 'timber'); T.add(lathe([(.02, 1.50), (.14, 1.48), (.20, 1.38), (.23, 1.15), (.28, .98), (.37, .88), (.385, .84), (.35, .84), (.26, .97), (.20, 1.15), (.02, 1.42)], 16), 'verdant'); T.add(tube([(0, 1.48, 0), (0, 1.60, 0)], .04, 6), 'rust'); [T.add(lathe([(r, 0), (r + .012, .012), (r, .024)], 16), 'leafgold', (0, y, 0)) for r, y in ((.222, 1.18), (.30, .94))]
    T.rope([(-.05, 1.35, .02), (.06, 1.0, .20), (.02, .84, .37), (-.05, .92, .36)], .014); T.add(lump((.33, .20, .33), g, (0, .92, 0), .08), 'linen'); T.coil((0, 1.02, 0), (0, 1, 0), .285, 2, .013, n=18); return T
