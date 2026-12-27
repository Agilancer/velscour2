"""What stands in the fields of the Grateful, and what they leave (docs/GRATEFUL.md): everything in the measure of whoever used it, so a stair of theirs is as high as a man's hip and a letter as large as a bed.
bash tools/blend/make.sh build grateful_place great_flight ...   Every one looks along +z and stands on y 0, 1 = one metre of the world."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
from flesh import Clay
V3 = A3
STONE, WORN, OAK, GILT, PAPER, WAX = 'granite#8a8276', 'granite#a39a88', 'oak#5a4230', 'brass#b08a3c', 'script#c9bb9a', 'wax#8e1f16'
def block(T, w, h, d, at, rot=(0, 0, 0), q=None, dip=.05, nick=.05, n=(14, 3, 6)):
    """A block of stone that has been trodden on for a thousand years: hollow in the middle of its tread, broken along its nose."""
    g = T.g; nx, ny, nz_ = n; P, F = [], []
    def face(o, a, b, na, nb): s = len(P); [P.append(np.array(o) + np.array(a) * i / na + np.array(b) * j / nb) for j in range(nb + 1) for i in range(na + 1)]; F.extend([f for j in range(nb) for i in range(na) for f in ((s + j * (na + 1) + i, s + j * (na + 1) + i + 1, s + (j + 1) * (na + 1) + i), (s + j * (na + 1) + i + 1, s + (j + 1) * (na + 1) + i + 1, s + (j + 1) * (na + 1) + i))])
    x, z = w / 2, d / 2; face((-x, h, z), (w, 0, 0), (0, 0, -d), nx, nz_); face((-x, 0, z), (w, 0, 0), (0, h, 0), nx, ny); face((x, 0, z), (0, 0, -d), (0, h, 0), nz_, ny); face((-x, 0, -z), (0, 0, d), (0, h, 0), nz_, ny); face((x, 0, -z), (-w, 0, 0), (0, h, 0), nx, ny)
    V, F = np.array(P, float), np.array(F); up = np.clip(V[:, 1] / h, 0, 1); V[:, 1] -= dip * np.exp(-(V[:, 0] / (w * .26)) ** 2) * up ** 3 * np.clip(.5 + V[:, 2] / d, 0, 1); e = np.clip(V[:, 2] / z, 0, 1) ** 6 * up ** 6; m = nz(V * 2.1 + at, 1., T.s); V -= np.column_stack([m * 0, e * (.04 + .10 * np.clip(m, 0, 1)), e * (.05 + .10 * np.clip(-m, 0, 1))]) * (nick / .05); V += g.normal(0, .006, V.shape); T.add((V, F, None), q or T.st(STONE), at, rot)

@thing('great_flight', great=True, tris=5200, out=1024)
def _(T):
    """five steps of a flight of stairs that led down to the boots, broken off where the sixth was; the post of the rail still stands on one side"""
    g = T.g; W, H, D = 8.4, 1.05, 1.9; q, o = T.st(STONE), T.st(WORN)
    for i in range(5):
        w = W - .15 * i; z = -D * i; T.add(beam((-w / 2 + .3, H * i + .5, z - D * .1), (w / 2 - .3, H * i + .5, z - D * .1), D * .8, H * .96, g, bow=.0, nick=.0, seg=2.), T.st('granite#4a453e')) if i else None
        cut = 0 if i < 3 else (1.4, 2.8)[i - 3]; block(T, w - cut, H, D, (-(cut / 2) * (1 if i % 2 else -1) * (i > 2), H * i, z), (0, g.normal(0, .5), 0), o if i < 3 else q, dip=.12, nick=.07)
        if i: [T.add(beam((x, 0, z + D * .2), (x + g.normal(0, .05), H * i + .02, z + D * .2), 1.1, 1.5, g, bow=.0, nick=.05, seg=.8), q) for x in np.linspace(-w / 2 + .7, w / 2 - .7 - cut * (i % 2), 4)]
    for i in range(9): r = g.uniform(.25, .7); T.add(lump(r, g, (g.uniform(-4.6, 4.6), r * .5, -D * 4 - g.uniform(.4, 2.2)), .2, 1), q)
    x = W / 2 - .45; pro = [(.0, 0), (.44, .01), (.46, .20), (.34, .26), (.22, .55), (.34, .95), (.36, 1.25), (.20, 1.55), (.24, 1.62), (.22, 2.0), (.38, 2.1), (.38, 2.25), (.20, 2.34), (.34, 2.6), (.42, 2.86), (.34, 3.12), (.0, 3.26)]; T.add(put(lathe(pro, 14), (x, H - .05, .25)), T.st(OAK))
    for i in range(1, 4): L = (1.6, 2.0, .7)[i - 1]; T.add(put(lathe([(.0, 0), (.16, .01), (.12, .4), (.20, .7), (.21, .95), (.11, 1.2), (.13, L)], 10), (x, H * (i + 1) - .05, -D * i + .2), (g.normal(0, 3), 0, g.normal(0, 4))), T.st(OAK))
    T.add(beam((x, H + 2.25, .1), (x + .05, H * 3 + 1.95, -D * 2 + .1), .26, .30, g, bow=.02, nick=.02), T.st(OAK)); T.moss = .3
    for a, b in ((-1.1, .9), (1.2, .2)): [T.spot((a + g.normal(0, .3), H * i + .9, .5 - D * i), .55, rgb('#3a120c'), .55, .6) for i in range(3)]

@thing('great_tread', tris=900, out=512)
def _(T):
    """one step of theirs, as it comes up out of the ground: earth and roots along its foot"""
    g = T.g; block(T, 5.2, 1.25, 1.7, (0, -.25, 0), q=T.st(WORN), dip=.11, nick=.08); [T.add(lump(g.uniform(.16, .36), g, (g.uniform(-2.7, 2.7), .06, .85 * g.choice([-1, 1]) + g.normal(0, .1)), .25, 1), T.st('mud')) for i in range(9)]

@thing('great_envelope', tris=900, out=512)
def _(T):
    """a letter from court, as large as a door laid down; the seal is broken"""
    g = T.g; w, d = 1.7, 1.15; nu, nv = 12, 8; f = lambda x, z: .10 + .018 * math.sin(x * 1.2 + 1) + .012 * z * z
    V = np.array([(x, f(x, z) + e, z) for e in (.05, 0) for z in np.linspace(-d, d, nv + 1) for x in np.linspace(-w, w, nu + 1)]); F = grid(None, nu, nv); F = F if normals(V[:len(V) // 2], F)[:, 1].sum() > 0 else F[:, ::-1]; n = len(V) // 2; q = T.st(PAPER); T.add((V[:n], F, None), q); T.add((V[n:], F[:, ::-1], None), q)
    e = [j * (nu + 1) for j in range(nv + 1)] + [nv * (nu + 1) + i for i in range(1, nu + 1)] + [j * (nu + 1) + nu for j in range(nv - 1, -1, -1)] + [i for i in range(nu - 1, 0, -1)]; E = np.array([(e[i], e[(i + 1) % len(e)], n + e[i]) for i in range(len(e))] + [(e[(i + 1) % len(e)], n + e[(i + 1) % len(e)], n + e[i]) for i in range(len(e))]); T.add((V, E, None), q); T.add((V, E[:, ::-1], None), q)
    for s, h in ((1, .06), (-1, .05)): t = np.array([(-w * .98, f(-w, s * d) + h, s * d * .97), (w * .98, f(w, s * d) + h, s * d * .97), (.05, f(0, 0) + h + (.16 if s < 0 else .01), s * d * .06)]); m = np.array([t[0], t[1], t[2], (t[0] + t[1]) / 2, (t[1] + t[2]) / 2, (t[2] + t[0]) / 2]); X = np.array([(0, 3, 5), (3, 1, 4), (5, 4, 2), (3, 4, 5)]); T.add((m, X, None), T.st('script#d8caa8')); T.add((m, X[:, ::-1], None), T.st('script#d8caa8'))
    r = [(.0, .10), (.20, .10), (.26, .06), (.27, 0)]; T.add(put(lathe(r, 12), (-.06, f(0, 0) + .065, .10), (4, 0, 3)), T.st(WAX)); T.add(put(lathe([(0, .02), (.13, .02), (.15, 0)], 9), (-.06, f(0, 0) + .16, .10), (4, 0, 3)), T.st('wax#6e130d')); T.add(lump(.12, g, (.34, f(.3, 0) + .08, -.02), .25, 1), T.st(WAX))

@thing('great_coin', tris=520, out=512)
def _(T):
    """one coin of the Sultan's: as large as a cart wheel, a face on it that somebody has filed off"""
    g = T.g; q = T.st(GILT); r = 1.25; T.add(lathe([(0, 0), (r * .96, 0), (r, .04), (r, .20), (r * .96, .24), (r * .88, .24), (r * .85, .205), (0, .205)], 30), q); C = Clay(.03); C.egg(V3(0, .19, -.05), V3(.46, .10, .56)); C.egg(V3(.30, .19, .10), V3(.18, .09, .12)); C.egg(V3(-.05, .20, -.55), V3(.50, .08, .16)); v, f, _ = C.skin(); v, f = thin(v, f, 170); T.add((v, f, None), q)
    [T.add(put(beam((0, 0, -.06), (0, 0, .06), .045, .05, g, bow=0, nick=0), (math.sin(a) * r * .92, .245, math.cos(a) * r * .92), (0, math.degrees(a), 0)), q) for a in np.linspace(0, TAU, 28)[:-1]]

@thing('great_cup', tris=1500, out=512)
def _(T):
    """a cup of tea, with its saucer, for somebody the height of a church; it has been cold for a thousand years"""
    g = T.g; q = T.st('bone#b8ab94'); T.add(lathe([(0, .02), (.9, .02), (1.7, .20), (1.86, .30), (1.80, .33), (1.62, .26), (.8, .12), (0, .12)], 26), q); T.add(lathe([(.42, .10), (.50, .16), (.42, .26), (.72, .48), (1.02, .95), (1.18, 1.52), (1.22, 1.62), (1.15, 1.60), (1.06, 1.36), (0, 1.36)], 24), q)
    T.add(lathe([(1.07, 1.37), (0, 1.39)], 20), T.st('water#3a1810')); T.add(tube([V3(math.sin(a) * .46 + 1.32, .98 + .44 * math.cos(a), 0) for a in np.linspace(-.5, math.pi + .5, 9)], [.10] * 9, 6), q); [T.add(put(lathe([(1.225 + .004, 0), (1.235, .03), (1.225, .06)], 24), (0, y, 0), (0, 0, 0), (k, 1, k)), T.st(GILT)) for y, k in ((1.50, .985),)]
    T.spot((.4, 1.2, 1.1), .4, rgb('#3a120c'), .5, .5)

@thing('great_growth', tris=1500, out=512)
def _(T):
    """what the Earl has, when somebody else has it: it has come up out of the ground as high as a man, and it is full"""
    g = T.g; C = Clay(.05); C.cap(V3(0, -.1, 0), V3(.05, 1.0, 0), .55, .42, .12)
    B = [(0, 1.45, .1, .62), (.5, .95, .15, .40), (-.48, 1.15, .2, .42), (.15, .8, .52, .36), (-.25, .45, .45, .34), (.42, 1.7, -.1, .30), (-.3, 1.95, 0, .32), (.1, .9, -.5, .40), (-.62, .4, -.1, .3), (.62, .35, .2, .28)]
    for x, y, z, r in B: C.egg(V3(x, y, z), V3(r, r * 1.05, r), None, .10)
    for i in range(7): a = i / 7 * TAU + .3; C.path([V3(math.sin(a) * .3, .4, math.cos(a) * .3), V3(math.sin(a) * .8, .12, math.cos(a) * .8), V3(math.sin(a + .3) * 1.35, .0, math.cos(a + .3) * 1.35)], V3(.16, .10, .03), .06)
    v, f, _ = C.skin(); v, f = thin(v, f, 1000); T.add((v, f, None), T.st('skin#8f8a62')); [T.spot((x * 1.35, y + r * .2, z * 1.35 + .02), r * .62, (.62, .58, .16), .8, .3) for x, y, z, r in B]; [T.add(put(dome(.10, .09, 7, 2), (x + g.normal(0, .1), y + r * .85, z + r * .5)), T.st('wax#c8b84a')) for x, y, z, r in B[:6]]

@thing('great_sleeve', tris=1800, out=768)
def _(T):
    """one sleeve of the Margravine's, laid down as whoever stays the night lays down a coat: nine metres of it, and it is not empty"""
    g = T.g; n = 28; L = 4.5; A = np.linspace(-L, L, n); P = np.column_stack([A, .62 + .10 * np.sin(A * 1.3), .35 * np.sin(A * .6)]); R = .72 + .10 * np.sin(A * 2.1) + .07 * np.sin(A * 4.7 + 1); R[0], R[-1] = .50, .84; T.add(tube(P, R, 16, shape=lambda a, i: (1 + .09 * math.cos(5 * a + i * .4) + .04 * math.cos(9 * a - i * .3)) * (1 if math.cos(a) > -9 else 1), flat=.86), T.st('cloth#5e2430')); E = np.array([(L - .05, .66 + .80 * math.cos(a), .35 * math.sin(L * .6) + .84 * math.sin(a)) for a in np.linspace(0, TAU, 19)]); T.add(tube(E, [.24 + .03 * math.sin(i * 2) for i in range(19)], 8, cap=False), T.st('linen#cfc3a8'))
    for i in range(26): a = g.uniform(0, TAU); c = np.array([L - .05 + g.normal(0, .16), .66 + .80 * math.cos(a), .35 * math.sin(L * .6) + .84 * math.sin(a)]); d = np.array([.5 * g.normal(0, 1), abs(math.cos(a)) * .5 + .2, math.sin(a)]); d /= np.linalg.norm(d); T.add(tube([c + d * .2, c + d * .30 - V3(0, .02, 0), c + d * .34 - V3(0, .16, 0)], [.045, .042, .006], 4), T.st('tar'))
    T.add(tube([(L - .3, .5, .5), (L + .5, .32, .75), (L + 1.0, .10, .9)], [.10, .08, .06], 6), T.st('skin#8a7c6a')); [T.add(tube([(L + 1.0, .10, .9), (L + 1.25, .12, .9 + z), (L + 1.42, .03, .9 + z * 1.5)], [.035, .028, .012], 5), T.st('skin#8a7c6a')) for z in (-.14, -.05, .05, .13)]
