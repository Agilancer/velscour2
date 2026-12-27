"""Three who are met alone (docs/LAIRS.md): the first camel, who was told to stay; ninety years of cows; the one who keeps a cold hearth and says it burns. And what stands about where they are met.

    bash tools/blend/make.sh clay|build lairs_a lair_button ...

The great beasts come from beast() with all that is their own laid over it; the things are Quick things, front to +z, y 0 the ground, metres of the game."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
from quickbeast import beast, BONEISH
import quickbeast as KB
V3 = lambda *p: np.array(p, float)
def lair(tris=900, out=384, **k): return lambda f: thing(f.__name__, tris=tris, out=out, **k)(f)
BRASS = (.40, .27, .085, .42, .75)

# ------------------------------------------------------------------------------------------------ the first camel
@make
def lair_button():
    """A camel of nothing but bones, a thousand years down on its knees: a caravan's saddle over the hump, carpets that were red, a collar with a brass tag as big as a tray, a bell, sand in every hollow."""
    def more(T, at, q):
        g = q.g; H = q.H; S = q.stuff; wood = S((.150, .098, .058, .85)); rope = S((.26, .19, .11, .95)); red = S((.30, .060, .040, .95)); blue = S((.075, .125, .18, .95)); gold = S((.42, .28, .09, .6)); sand = S((.44, .32, .18, .98)); brass = S(BRASS); P = lambda x, y, z: V3(x, y, z) * H
        s, c = at['spine2'], at['chest']; z0, z1 = at['spine'][2] / H, at['chest'][2] / H - .02; m = (z0 + z1) / 2; y = s[1] / H; w = o['wide'] / H if (o := getattr(q, 'o9', None)) else .20
        top = y + .40
        # the hump: what the caravan tied on him, and nobody came to take off. Two saddle trees, bales, a chest, all under one rope
        for z, b in ((z0 + .06, 'spine2'), (z1 - .02, 'spine2')):
            for x in (-1, 1): T.add(tube([P(x * .27, y - .02, z), P(x * .16, y + .22, z), P(-x * .06, top + .12, z)], .017 * H, 5), wood, bone=b)
            T.add(tube([P(-.20, y + .13, z), P(.20, y + .13, z)], .014 * H, 5), wood, bone=b)
        for x in (-1, 1): T.add(tube([P(x * .275, y + .0, z0 - .02), P(x * .275, y + .0, z1 + .05)], .017 * H, 5), wood, bone='spine2')
        for x, h, r, st in ((0, .30, (.17, .105, .22), red), (.10, .16, (.10, .09, .20), blue), (-.11, .17, (.10, .095, .19), S((.34, .24, .13, .95))), (.02, .44, (.105, .075, .15), S((.23, .15, .085, .95)))):
            V, F, _ = lump(1., g, (0, 0, 0), .10, 2); T.add((V * V3(*r) * H + P(x, y + h, m), F, None), st, bone='spine2')
        for z in (m - .10, m + .09): T.add(tube(spline([P(-.27, y, z), P(-.21, y + .24, z), P(-.05, y + .53, z), P(.09, y + .52, z), P(.22, y + .22, z), P(.27, y, z)], 2), .010 * H, 4), rope, bone='spine2')
        # carpets down both flanks, hem and fringe, half of them gone
        for x in (-1, 1):
            n, k = 6, 5; col = red if x > 0 else blue; W = []; 
            for i in range(k):
                for j in range(n + 1): t = i / (k - 1); u = j / n; W.append(P(x * (.272 + .045 * math.sin(t * 2.4) + .012 * math.sin(u * 9 + x)), y + .02 - t * (.36 + .06 * math.sin(u * 7 + x)), z0 + .0 + (z1 - z0) * u + .02 * t * math.sin(u * 5)))
            W = np.array(W); f = grid(None, n, k - 1); T.add(KB.backed(W, f), col, bone='spine2')
            for a, b in ((.18, .26), (.60, .68)): L = [W[int(round(a * (k - 1))) * (n + 1) + j] + P(x * .006, 0, 0) for j in range(n + 1)]; T.add(tube(L, .013 * H, 4, flat=None), gold, bone='spine2')
            for j in range(n * 2): u = j / (n * 2 - 1); p = P(x * .300, y - .34 - .05 * math.sin(u * 7 + x), z0 + (z1 - z0) * u); g.uniform() < .75 and T.add(tube([p, p - P(-x * .01, g.uniform(.05, .11), g.uniform(-.02, .02))], [.006 * H, .003 * H], 3), gold, bone='spine2')
        # sand lies where it has lain
        for p, b, r in ((P(0, y + .535, m), 'spine2', (.09, .035, .12)), (P(.10, y + .27, m + .05), 'spine2', (.08, .03, .12)), (at['hips'] + P(0, .10, -.02), 'hips', (.12, .045, .10)), (at['chest'] + P(0, .23, .04), 'chest', (.08, .04, .09))): V, F, _ = lump(1., g, (0, 0, 0), .16, 2); T.add((V * V3(*r) * H + p, F, None), sand, bone=b)
        # the collar, the bell and what is written on him
        a, b = at['neck2'], at['neck']; d = unit(b - a); X = V3(1, 0, 0); Y = np.cross(d, X); c0 = a * .35 + b * .65; R = .105 * H; T.add(tube([c0 + (X * math.cos(t) + Y * math.sin(t)) * R for t in np.linspace(0, TAU, 15)], .026 * H, 6, flat=None), S((.20, .045, .030, .8)), bone='neck'); [T.add(lump(.013 * H, g, c0 + (X * math.cos(t) + Y * math.sin(t)) * R * 1.22, 0, 1), brass, bone='neck') for t in np.linspace(0, TAU, 9)[:-1]]
        lo = c0 - UP * R * 1.25 + V3(0, 0, .02 * H); T.add(tube([lo, lo - UP * .05 * H], .010 * H, 4), brass, bone='neck'); disc = lathe([(.001, -.008), (.074, -.008), (.080, 0), (.074, .008), (.001, .008)], 14); T.add(((disc[0] * H) @ turn((82, 0, 0)).T + lo - UP * .125 * H + V3(0, 0, .015 * H), disc[1], None), brass, bone='neck')
        for i, x in enumerate((-.055, .0, .055)): T.add(slab(lo - UP * (.125 + .012 * (i - 1)) * H + V3(x * .6 * H, 0, .032 * H), V3(.018, .045, .006) * H, (8, 0, 0)), S((.075, .045, .020, .7)), bone='neck')
        bell = lathe([(.001, .085), (.026, .080), (.034, .050), (.040, .010), (.054, -.012), (.050, -.012), (.001, .03)], 10)
        for x in (-1, 1): p = c0 + (X * x * .88 - UP * .55) * R * 1.25; T.add(((bell[0] * .82 * H) + p - UP * .085 * H, bell[1], None), brass, bone='neck')
        # the leash, bitten through once and knotted
        k0 = c0 + UP * R * .4 - d * .0; [T.add(tube(ring_(k0 + unit(V3(.6, .2, -1)) * (.05 + i * .055) * H - UP * i * i * .012 * H, .032 * H, i), .009 * H, 4, False), S((.075, .070, .072, .5, .5)), bone='neck') for i in range(4)]
        # a bird has lived behind his ear, and on his brow there is still hair
        e = at['head'] + P(.03, .075, -.01); T.add(KB.blades(e, UP, g, 15, .045 * H, .007 * H, open_=1.5, droop=.0, r=.040 * H, seg=1), S((.30, .23, .12, .95)), bone='head'); [T.add(tube([e + P(.045 * math.cos(t), .004, .045 * math.sin(t)) for t in np.linspace(i, i + 4.4, 7)], .007 * H, 4), S((.26, .19, .10, .95)), bone='head') for i in (0, 2.4)]; [T.add(lump(.013 * H, g, e + P(-.012 + .017 * i, .012, .008 * (i % 2)), .0, 1), S((.50, .52, .47, .5)), bone='head') for i in range(3)]
        # he goes on two broad toes, not on claws
        T.P = [p for p in T.P if not (isinstance(p['bone'], str) and p['bone'][:3] in ('paw', 'foo') and len(p['F']) < 40)]
        for b in ('pawL', 'pawR', 'footL', 'footR'):
            for x in (-1, 1): V, F, _ = lump(1., g, (0, 0, 0), .04, 1); T.add((V * V3(.030, .028, .062) * H @ turn((0, x * 10, 0)).T + V3(at[b][0] + x * .028 * H, .026 * H, at[b][2] + .050 * H), F, None), S((.24, .19, .13, .8)), bone=b); T.add(tube([V3(at[b][0] + x * .030 * H, .034 * H, at[b][2] + .095 * H), V3(at[b][0] + x * .034 * H, .012 * H, at[b][2] + .125 * H)], [.014 * H, .004 * H], 5), S((.10, .08, .06, .4)), bone=b)
        q.grow('tuft', [(at['head'] + P(0, .045, .02 + .02 * i), unit(V3(.2 * (i - 1), 1, -.3)), 'head') for i in range(3)], k=1.5); q.grow('tuft', [(at['neck'] * (1 - t) + at['head'] * t + P(0, -.045, .03), V3(0, -1, .5), 'neck2' if t > .5 else 'neck') for t in (.25, .4, .55, .7, .85)], k=1.6)
    def ring_(c, r, i): a = np.linspace(0, TAU, 9); X, Y = (V3(0, 1, 0), V3(1, 0, 0)) if i % 2 else (V3(0, 0, 1), V3(0, 1, 0)); return [c + X * math.cos(t) * r * 1.25 + Y * math.sin(t) * r for t in a]
    return beast('lair_button', 'quad', like='horse', size=1.30, hide='bone', head='skull', neck=1.32, up=40, bow=-8, long=1.0, leg=.98, bulk=1.30, hump=.36, headsize=1.12, tail='tuft', ears='none', eyes=(1., .60, .20), blood=.12, tone=(1.30, 1.22, 1.05), guardian=True, extra=more, tris=2500)

# ---- what stands in his valley
def drift_(T, a, b, h, seed, col='sand#b08c58', n=20):
    """Sand as the wind lays it: long on one side, steep on the other, a sharp crest between."""
    X = np.linspace(-1.12, 1.12, n); Z = np.linspace(-1.12, 1.12, n); gx, gz = np.meshgrid(X, Z); r = np.hypot(gx, gz); crest = .22 * np.sin(gx * 2.6 + seed) - .10; s = gz - crest; prof = np.where(s < 0, np.exp(-(s / .62) ** 2), np.exp(-(s / .26) ** 2)); y = h * prof * np.clip(1 - r ** 2.4, 0, 1) ** .7 + nz(np.column_stack([gx.ravel(), gz.ravel(), gx.ravel() * 0]), 3.2, int(seed * 7) + 3).reshape(gx.shape) * h * .05 * np.clip(1 - r, 0, 1); y = np.where(r > 1, -.12, y - .02)
    V = np.column_stack([gx.ravel() * a, y.ravel(), gz.ravel() * b]); F = grid(None, n - 1, n - 1); m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if m[1] > 0 else F[:, ::-1]; keep = (np.hypot(V[F].mean(1)[:, 0] / a, V[F].mean(1)[:, 2] / b) < 1.03); T.add((V, F[keep], V[:, [0, 2]]), T.st(col)); return lambda x, z: h * math.exp(-((z / b - (.22 * math.sin(x / a * 2.6 + seed) - .10)) / (.62 if z / b < .22 * math.sin(x / a * 2.6 + seed) - .10 else .26)) ** 2) * max(0, 1 - math.hypot(x / a, z / b) ** 2.4) ** .7

@lair(900, 512, over='sand .3')
def lair_drift(T):
    """a dune as long as a cart, one steep side"""
    drift_(T, 2.6, 1.7, 1.05, 1.3); T.add(blades([(-.9, .55, -.2), (-.7, .6, -.3), (-1.0, .5, -.1)], (0, 1, 0), T.g, 12, .5, .012), T.st('reed#8a7444')); T.add(tube(spline([(.9, .2, .5), (1.2, .75, .62), (1.75, .8, .7), (2.1, .2, .75)], 3), [.05, .07, .06, .035, .03, .03, .03, .03, .03, .03][:10] if False else .055, 6), T.st('bone#a8946c'))

@lair(2400, 640, over='sand .5')
def lair_cart(T):
    """a caravan's cart that has lain in the sand for longer than anybody has been anywhere: one wheel up, its hoops, half its cover"""
    g = T.g; w = T.st('oak#6e5236'); d = T.st('beam#5a4230'); i = T.st('rust#6a4632'); c = T.st('canvas#a08c66'); m = T.mark(); L, W = 1.55, .82
    for j, x in enumerate(np.linspace(-W + .13, W - .13, 6)): T.add(plank((x, .86, -L), (x, .86, L), .26, .06, g, (0, 1, 0), .12), T.st(['oak#6e5236', 'oak#5e4630', 'oak#7a5c3c'][j % 3]))
    for s in (-1, 1):
        for y, r in ((1.02, .02), (1.28, .16), (1.52, .5)): (s > 0 and y > 1.4) or T.add(plank((s * W, y, -L), (s * W, y, L), .24, .05, g, (s, 0, 0), r), w)
        for z in (-L + .1, 0, L - .1): T.add(cube((s * (W + .05), .80, z), (.09, .92, .10), g), d)
    T.add(cube((0, .66, -.02), (.16, .18, 2 * L + .3), g), d); T.add(cube((0, .58, -.95), (2.2, .15, .16), g), d); T.add(cube((0, .58, .95), (2.0, .15, .16), g), d)
    def wheel(x, z, r=.66, broken=0, rot=(0, 0, 0)):
        a = T.mark(); n = 14; k = n - broken; [T.add(cube((math.sin(t) * r, math.cos(t) * r - .06, 0), (.33 * r / .66, .12, .11), g, .006, .012, (0, 0, -math.degrees(t))), d) for t in np.arange(k) / n * TAU]; T.add(tube([(math.sin(t) * (r + .06), math.cos(t) * (r + .06), 0) for t in np.linspace(0, TAU * (k - .5) / n, 18)], .030, 4), i); [T.add(plank((0, 0, 0), (math.sin(t) * r * .95, math.cos(t) * r * .95, 0), .08, .06, g, (0, 0, 1), seg=1), w) for t in np.arange(7) / 7 * TAU + .2]; T.add(put(tube([(0, -.13, 0), (0, .13, 0)], .13, 8), (0, 0, 0), (90, 0, 0)), i); T.shift(a, (x, .66, z), (0, 90, 0)); T.shift(a, (0, 0, 0), rot)
    wheel(1.16, -.95); wheel(-1.16, -.95, broken=4); wheel(1.10, .95, broken=0)
    for z in (-1.25, -.35, .6): T.add(tube(spline([(-W, 1.5, z), (-W * .92, 2.15, z), (0, 2.55, z + .04), (W * .92, 2.15, z), (W, 1.5, z)], 3), .035, 5), d)
    P = [[(x * W * 1.02, y + .03, z) for x, y in ((-1, 1.42), (-.95, 2.10), (-.5, 2.44), (0, 2.58 - (.12 if z > .2 else 0)), (.5, 2.42), (.93, 2.12))] for z in (-1.35, -.8, -.35, .1)]; V = np.array(P).reshape(-1, 3) + g.normal(0, .025, (24, 3)); F = grid(None, 5, 3); T.add((V, F, V[:, [2, 1]] * 1.0), c); T.add((V - [0, .02, 0], F[:, ::-1], V[:, [2, 1]] * 1.0), T.st('canvas#6e5e44'))
    drape(T, (W * .95, 2.10, .1), (W * .95, 2.05, .62), .9, c, None, 2, .05, .5, 5, 3, (1, 0, 0)); T.add(put(cube((0, 0, 0), (.62, .46, .5), g), (-.25, .90, -.8), (0, 14, 0)), T.st('board#5a4a34')); T.add(put(lump((.42, .28, .36), g, (0, 0, 0), .1, 1), (.3, 1.06, -.2)), T.st('carpet#6a2a22')); T.add(put(tube([(0, 0, -.45), (0, 0, .45)], .15, 8), (-.15, 1.02, .55), (0, 20, 0)), T.st('carpet#2f4a5a'))
    T.add(plank((-.35, .62, L), (-.30, .12, L + 1.9), .11, .10, g, (0, 1, 0), .15), d); T.add(plank((.35, .62, L), (.42, .30, L + 1.2), .11, .10, g, (0, 1, 0), .5), d); T.shift(m, (0, -.20, 0), (-5, 0, 9)); a = T.mark(); drift_(T, 2.1, 1.25, .62, .6, n=13); T.shift(a, (-.5, -.02, .55), (0, 24, 0)); skull(T, (1.35, .16, 1.35), .13, None, 30, 12)

@lair(1500, 512)
def lair_stake(T):
    """the post he was tied to: a whole cedar, worn thin where the leash went round it for a thousand years"""
    g = T.g; b = T.st('driftwood#96805e'); h = 6.8; P = [(0, -.2, 0), (.03, 1.2, .02), (0, 2.6, 0), (-.05, 4.1, .03), (0, 5.6, 0), (.05, 6.3, 0), (.04, h, 0)]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 19), np.linspace(0, 1, 7), [.62, .50, .46, .42, .36, .22, .34]), 9, shape=lambda a, i: 1 + .10 * math.cos(3 * a + i * .4) + .05 * math.cos(7 * a - i)), b)
    for y, r in ((6.18, .27), (6.28, .26), (6.38, .27), (6.0, .31)): T.add(put(tube(ring((0, 0, 0), r, 12), .055, 5, False), (.04, y, 0), (g.uniform(-7, 7), 0, g.uniform(-7, 7))), T.st('blackiron#3a3634'))
    links(T, [(.28, 6.2, .1), (.5, 5.6, .25), (.42, 4.9, .3), (.55, 4.2, .32)], .15); [T.add(cube((math.sin(a) * .52, .25 + i * .5 % .9, math.cos(a) * .52), (.16, .5, .10), g, rot=(0, math.degrees(a), 0)), T.st('rust#5a3a2c')) for i, a in enumerate((.4, 2.1, 3.9, 5.2))]
    # whoever waited here counted. Four strokes and one across, all the way round, as high as a kneeling head
    for j in range(16): a = j * .39; y = 1.35 + .42 * (j % 4); r = .53 - y * .03; [T.add(put(slab((0, 0, 0), (.022, .22, .02)), (math.sin(a + k * .07) * r, y, math.cos(a + k * .07) * r), (0, math.degrees(a), 0)), T.st('pit#1a120c')) for k in range(3)]
    m = T.mark(); drift_(T, 1.7, 1.5, .55, 2.2, n=12); T.shift(m, (.1, 0, -.1), (0, 60, 0))

@lair(2200, 640, over='sand .4')
def lair_dug(T):
    """what a very large animal throws out behind it, and what was in it"""
    g = T.g; f = drift_(T, 2.5, 2.2, 1.75, .3, 'sand#a27e4c', 16); w = T.st('oak#6a4e34')
    for x, z, y, a, b in ((-.9, .2, 1.0, 24, 40), (.6, -.5, 1.35, -14, 110)): T.add(put(cube((0, 0, 0), (.95, .62, .62), g), (x, y - .35, z), (a, b, 12)), T.st('board#5e4630')); T.add(put(cube((0, .62, 0), (1.0, .14, .68), g), (x, y - .35, z), (a, b, 12)), T.st('iron#5a4638'))
    T.add(put(tube([(0, 0, -.7), (0, 0, .7)], .20, 9), (.35, .95, .55), (12, 60, 0)), T.st('carpet#6a2a22')); T.add(put(tube([(0, 0, -.6), (0, 0, .6)], .17, 9), (-.2, 1.62, -.1), (-20, 10, 0)), T.st('carpet#2f4a5a')); [T.add(put(lathe([(.02, 0), (.16, .02), (.21, .22), (.12, .40), (.09, .46), (.12, .50)], 9), p, r), T.st('clay#8a5638')) for p, r in (((1.1, .55, .4), (30, 0, 40)), ((-1.35, .45, -.5), (-60, 20, 0)), ((.1, 1.0, .95), (70, 0, 10)))]
    for k in range(6): a = -.5 + k * .26; T.add(tube(spline([(-.2 + k * .22, .5, -1.0), (-.25 + k * .23, 1.45 - .1 * abs(k - 2), -1.35), (-.1 + k * .22, 1.75 - .16 * abs(k - 2), -.75)], 3), [.05, .055, .05, .045, .04, .035, .02], 5), T.st('bone#a8946c'))
    T.add(plank((-1.6, .2, .9), (-.5, 1.5, .3), .22, .06, g, (0, 1, .4), .2), w); T.add(plank((1.8, .1, -.4), (1.1, 1.6, -.2), .2, .06, g, (1, .3, 0), .2), w); skull(T, (.95, 1.15, .15), .15, None, 40, 20); T.add(dome(.30, .20, 9, 2, 0), T.st('brass#9a7a3c')); T.shift(T.mark() - 1, (-.55, 1.02, .75), (40, 0, 20))

@lair(1700, 512, over='sand .3')
def lair_ribs(T):
    """somebody's whole ribcage, as high as a house. He was not the only one who waited"""
    b = T.st('bone#b09c74'); g = T.g
    for k in range(7):
        z = -2.4 + k * .8; s = 1 - .10 * abs(k - 2.5)
        for x in (-1, 1): (k, x) in ((5, 1), (1, -1)) or T.add(tube(spline([(x * .12, 2.9 * s + .1, z), (x * 1.0 * s, 3.05 * s, z - .05), (x * 1.65 * s, 1.9 * s, z - .1), (x * 1.45 * s, .3, z + .05), (x * 1.3 * s, -.3, z + .1)], 3), np.interp(np.linspace(0, 1, 13), [0, .5, 1], [.13, .11, .05]), 6), b)
        T.add(put(lump((.23, .20, .26), g, (0, 0, 0), .12, 1), (0, 2.95 * s + .1, z)), b); T.add(thorn((0, 3.0 * s + .15, z), (0, 1, -.35), .75 * s, .10, 5), b)
    m = T.mark(); drift_(T, 2.3, 1.6, .8, .9, n=13); T.shift(m, (.3, 0, .8), (0, 75, 0)); drape(T, (-1.55, 2.0, -.6), (-1.6, 1.9, .3), 1.1, T.st('carpet#5a2620'), None, 3, .08, .5, 6, 3, (-1, 0, .1))

@lair(1100, 512)
def lair_stay(T):
    """a board on two sticks, and on it in white, as high as a man, the last thing anybody said to him"""
    g = T.g; w = T.st('oak#7a6040'); k = T.st('driftwood#8a7858'); [T.add(cube((x, -.2, -.06), (.16, 3.1, .15), g, .012, .03, (0, 0, r)), k) for x, r in ((-1.15, 2), (1.12, -3))]
    for j in range(5): T.add(plank((-1.65, 1.25 + j * .33, .06), (1.65, 1.25 + j * .33 + g.normal(0, .02), .06), .32, .06, g, (0, 0, 1), .10), T.st(['oak#7a6040', 'oak#6a5236', 'oak#86694a'][j % 3]))
    q = T.st('lime#d8d0b8'); W = .125; Z = .112; bar = lambda a, b: T.add(plank((*a, Z), (*b, Z), W, .03, g, (0, 0, 1), .0, seg=1, nick=.008), q); y0, y1 = 1.42, 2.48; ym = (y0 + y1) / 2
    for a, b in [((-1.36, y0), (-.82, y0)), ((-.86, y0), (-.86, ym)), ((-.82, ym), (-1.36, ym)), ((-1.32, ym), (-1.32, y1)), ((-1.36, y1), (-.82, y1)), ((-.66, y1), (-.08, y1)), ((-.37, y1), (-.37, y0)), ((.08, y0), (.32, y1)), ((.32, y1), (.58, y0)), ((.17, ym - .14), (.49, ym - .14)), ((.76, y1), (1.02, ym)), ((1.30, y1), (1.02, ym)), ((1.02, ym), (1.02, y0))]: bar(a, b)
    m = T.mark(); drift_(T, 1.9, .9, .5, 1.7, n=11); T.shift(m, (0, 0, -.1)); links(T, [(1.12, 2.7, .05), (1.3, 1.9, .2), (1.55, 1.0, .25), (1.7, .4, .5)], .09)
lamp('lair_lamp', 'lantern', '#ffb060', foot='hook', high=2.3, over='sand .4')
