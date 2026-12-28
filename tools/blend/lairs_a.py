"""Three who are met alone (docs/LAIRS.md): the first camel, who was told to stay; ninety years of hired men, sent home by sling; the one who keeps a cold hearth and says it burns. And what stands about where they are met.

    bash tools/blend/make.sh clay|build lairs_a lair_button ...

The great beasts come from beast() with all that is their own laid over it; the things are Quick things, front to +z, y 0 the ground, metres of the game."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
from quickbody import body
from quickbeast import beast, BONEISH
import quickbeast as KB
V3 = lambda *p: np.array(p, float)
def lair(tris=900, out=384, blood=None, **k):
    """blood: how much of it has got onto the thing (0 to 1); what quickthing.py gives when nothing is said is .10"""
    def go(f):
        def made(T): blood is None or T.r.__setitem__('blood', blood); f(T)
        return thing(f.__name__, tris=tris, out=out, **k)(made)
    return go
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

@lair(900, 512, over='dust .3')
def lair_drift(T):
    """a dune as long as a cart, one steep side"""
    drift_(T, 2.6, 1.7, 1.05, 1.3); T.add(blades([(-.9, .55, -.2), (-.7, .6, -.3), (-1.0, .5, -.1)], (0, 1, 0), T.g, 12, .5, .012), T.st('reed#8a7444')); T.add(tube(spline([(.9, .2, .5), (1.2, .75, .62), (1.75, .8, .7), (2.1, .2, .75)], 3), [.05, .07, .06, .035, .03, .03, .03, .03, .03, .03][:10] if False else .055, 6), T.st('bone#a8946c'))

@lair(2400, 640, over='dust .5')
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

@lair(2200, 640, over='dust .4')
def lair_dug(T):
    """what a very large animal throws out behind it, and what was in it"""
    g = T.g; f = drift_(T, 2.5, 2.2, 1.75, .3, 'sand#a27e4c', 16); w = T.st('oak#6a4e34')
    for x, z, y, a, b in ((-.9, .2, 1.0, 24, 40), (.6, -.5, 1.35, -14, 110)): T.add(put(cube((0, 0, 0), (.95, .62, .62), g), (x, y - .35, z), (a, b, 12)), T.st('board#5e4630')); T.add(put(cube((0, .62, 0), (1.0, .14, .68), g), (x, y - .35, z), (a, b, 12)), T.st('iron#5a4638'))
    T.add(put(tube([(0, 0, -.7), (0, 0, .7)], .20, 9), (.35, .95, .55), (12, 60, 0)), T.st('carpet#6a2a22')); T.add(put(tube([(0, 0, -.6), (0, 0, .6)], .17, 9), (-.2, 1.62, -.1), (-20, 10, 0)), T.st('carpet#2f4a5a')); [T.add(put(lathe([(.02, 0), (.16, .02), (.21, .22), (.12, .40), (.09, .46), (.12, .50)], 9), p, r), T.st('clay#8a5638')) for p, r in (((1.1, .55, .4), (30, 0, 40)), ((-1.35, .45, -.5), (-60, 20, 0)), ((.1, 1.0, .95), (70, 0, 10)))]
    for k in range(6): a = -.5 + k * .26; T.add(tube(spline([(-.2 + k * .22, .5, -1.0), (-.25 + k * .23, 1.45 - .1 * abs(k - 2), -1.35), (-.1 + k * .22, 1.75 - .16 * abs(k - 2), -.75)], 3), [.05, .055, .05, .045, .04, .035, .02], 5), T.st('bone#a8946c'))
    T.add(plank((-1.6, .2, .9), (-.5, 1.5, .3), .22, .06, g, (0, 1, .4), .2), w); T.add(plank((1.8, .1, -.4), (1.1, 1.6, -.2), .2, .06, g, (1, .3, 0), .2), w); skull(T, (.95, 1.15, .15), .15, None, 40, 20); T.add(dome(.30, .20, 9, 2, 0), T.st('brass#9a7a3c')); T.shift(T.mark() - 1, (-.55, 1.02, .75), (40, 0, 20))

@lair(1700, 512, over='dust .3')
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
lamp('lair_lamp', 'lantern', '#ffb060', foot='hook', high=2.3, over='dust .4')

# ------------------------------------------------------------------------------------------------ the yard where they land
FONT = dict(A='00-51 51-A0 25-85', B='00-01 01-71 71-A8 A8-75 75-05 75-A3 A3-70 70-00', C='A0-00 00-01 01-A1', D='00-01 01-71 71-A8 A8-A2 A2-70 70-00', E='A0-00 00-01 01-A1 05-75', H='00-01 A0-A1 05-A5', I='50-51', K='00-01 05-A1 05-A0', M='00-01 01-54 54-A1 A1-A0', N='00-01 01-A0 A0-A1', O='00-01 01-A1 A1-A0 A0-00', R='00-01 01-A1 A1-A5 A5-05 55-A0', S='00-A0 A0-A5 A5-05 05-01 01-A1', T='01-A1 51-50', U='01-00 00-A0 A0-A1', W='01-20 20-55 55-80 80-A1', Y='01-55 A1-55 55-50')
def letters(T, text, x, y, h, z, stuff, w=.05, gap=.28):
    """Painted by hand: each letter out of strokes, two thirds as wide as it is high. x, y: where the first one stands. Gives the width."""
    g = T.g; q = lambda c: dict(zip('0123456789A', np.linspace(0, 1, 11)))[c]; x0 = x
    for c in text:
        if c != ' ':
            for s in FONT[c].split(): a, b = s.split('-'); f = lambda p: (x + q(p[0]) * h * .58, y + (1. if p[1] == '1' else q(p[1])) * h + g.normal(0, h * .012), z); T.add(plank(f(a), f(b), w, .02, g, (0, 0, 1), .0, seg=1, nick=.006), stuff)
        x += h * (.58 if c != 'I' else .30) + h * gap if c != ' ' else h * .45
    return x - x0
def width(text, h, gap=.28): return sum(h * .45 if c == ' ' else h * (.58 if c != 'I' else .30) + h * gap for c in text) - h * gap

COATS = (('wool#6a2c26', 'wool#8c7a4e'), ('wool#3c4a58', 'wool#6a5c48'), ('wool#6b5a34', 'wool#7a2f28'), ('hide#5a4230', 'wool#4a5648'))
SPLAY = ((150, 40, 20), (120, 55, -10), (48, 26, 40), (-34, 22, 60))
def man_(T, at=(0, 0, 0), rot=(0, 0, 0), k=1., coat='wool#6a2c26', hose='wool#6a5c48', skin='skin#b09a80', iron='iron#6e6c68', boot='hide#33261c', paper=None, limbs=((8, 10, 14),) * 4, nod=(0, 0), hat=True, bone=None, fine=False, open_=.02):
    """A hired man, 1.75 m, feet at y 0, front to +z: a padded coat, a belt, a kettle hat. limbs: left arm, right arm, left leg, right leg, each (forwards, outwards, how far bent), in degrees; nod: forwards, sideways; paper: his contract, in the right hand."""
    g = T.g; kw = {} if bone is None else dict(bone=bone); m0 = 12 if fine else 6 if bone is None else 5; st = lambda x: T.st(x) if isinstance(x, str) and hasattr(T, 'st') else x; D = math.radians
    def add(m, w): T.add(put((np.asarray(m[0], float), m[1], None), at, rot, k), st(w), **kw)
    def rod(P, r, w, m=m0): P = np.array(P, float); Q = spline(P, 3) if fine and len(P) > 2 else P; add(tube(Q, np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(P)), r), m), w)
    low = bone is not None; way = lambda a, b, x: V3(x * math.sin(D(b)), -math.cos(D(a)) * math.cos(D(b)), math.sin(D(a)) * math.cos(D(b)))
    rod([(0, .88, 0), (0, 1.04, .0), (0, 1.26, .01), (0, 1.43, 0), (0, 1.50, 0)], [.165, .160, .195, .165, .07], coat, m0 + 2); rod([(0, 1.02, 0), (0, .86, 0), (0, .70, .01)], [.175, .205, .235], coat, m0 + 2); add(tube(ring((0, 1.02, 0), .180, 6 if low else 10), .022, 3 if low else 4, False), boot)
    for x, (a, b, c) in ((1, limbs[0]), (-1, limbs[1])):
        q = V3(x * .205, 1.41, 0); e = q + way(a, b, x) * .29; h = e + way(a + c, b * .6, x) * .27; rod([q - V3(x * .06, 0, 0), q, e, h], [.075, .085, .066, .048], coat); add(put(lump((.050, .062, .042), g, (0, 0, 0), .15, 0 if low else 1), h + way(a + c, b * .6, x) * .05), skin)
        if x < 0 and paper: d = h + way(a + c, b * .6, x) * .07; add(put(cube((0, -.02, 0), (.24, .32, .008), g), d, (-12, 14, 6)), paper); add(put(lump((.030, .030, .012), g, (0, 0, 0), .1, 1), d + V3(.06, .035, .016)), 'wax#8c1f1a')
    for x, (a, b, c) in ((1, limbs[2]), (-1, limbs[3])):
        q = V3(x * .095, .90, 0); n = q + way(a, b, x) * .42; f = n + way(a - c, b, x) * .40; rod([q, n, f], [.105, .078, .058], hose); u = way(a - c, b, x); t = unit(np.cross([x * .0 + 1., 0, 0], u)); t = t if t @ way(a - c + 90, 0, x) > 0 else -t; rod([n * .35 + f * .65, f, f + u * .06], [.074, .068, .062], boot); rod([f + u * .055 - t * .05, f + u * .06 + t * .08, f + u * .065 + t * .20], [.050, .056, .036], boot)
    R = turn((nod[0], nod[1], nod[1] * .4)); c = V3(0, 1.49, 0); H = lambda m, w: add((np.asarray(m[0], float) @ R.T + c, m[1], None), w)
    H(tube([(0, -.04, 0), (0, .06, .01)], [.062, .058], m0), skin); H(lump((.082, .118, .098), g, (0, .145, .02), .05, 2 if fine else 1), skin); H(tube([(0, .175, .108), (0, .125, .142)], [.012, .021], 5), skin); H(lump((.036, .010 + open_ * .5, .022), g, (0, .074, .098), .05, 0 if low else 1), 'pit#160c0c')
    for x in () if low else (-1, 1): H(lump((.018, .012, .012), g, (x * .034, .165, .106), 0, 0), 'pit#160c0c')
    hat and H(lathe([(.205, .178), (.200, .188), (.115, .212), (.104, .262), (.060, .305), (.001, .318)], 14 if fine else 7 if low else 9), iron)

@lair(2200, 512)
def lair_man(T):
    """a hired man on his way home, all four of him stretched out. In his middle there is nought, for he turns about it"""
    man_(T, (0, -.95, 0), (0, 0, 0), 1., *COATS[0], limbs=SPLAY, nod=(-24, 10), open_=.10, fine=True, paper='paper#d8ceb0')
@lair(2600, 512, blood=.6)
def lair_man_down(T):
    """the same man afterwards: he has sat up, one leg points at himself, and he holds out what they promised him in writing"""
    g = T.g; man_(T, (0, -.80, 0), (0, 0, 0), 1., *COATS[0], limbs=((-26, 26, 6), (72, 10, 30), (84, 16, 6), (74, 40, -96)), nod=(6, -24), open_=.05, fine=True, paper='paper#d8ceb0'); T.add(put(dome(.95, .05, 14, 2, -.02), (.1, 0, .1)), T.st('meat#4a0f10')); b = T.st('bone#c4b48c')
    for a in (-.10, .02): T.add(tube([(-.10, .44 + a, .06), (-.25, .49 + a, .11), (-.33, .56 + a, .16)], [.026, .021, .006], 5), b)
    T.add(lump((.10, .05, .08), g, (-.16, .43, .08), .3, 1), T.st('meat#7a1c1a'))
@lair(2400, 512)
def lair_man_live(T):
    """the one who had only been asleep. He has his bowl with him"""
    man_(T, (0, 0, 0), (0, 0, 0), 1., *COATS[1], limbs=((46, 6, 52), (10, 14, 60), (4, 5, 4), (-3, 7, 2)), nod=(8, 16), fine=True, paper='paper#d8ceb0'); T.add(put(lathe([(.001, .0), (.05, .0), (.10, .05), (.115, .085), (.102, .085), (.05, .025), (.001, .02)], 12), (.24, 1.24, .46)), T.st('pole#8a6a44'))
@lair(3600, 1024, blood=.6)
def lair_men(T):
    """as many as will lie on top of one another; none of them quite still"""
    g = T.g; T.add(put(lump((1.8, .55, 1.6), g, (0, .05, 0), .14, 2), (0, 0, 0)), T.st('meat#5a2a28')); n = 0
    for r, y, m, up in ((1.60, .34, 10, 88), (.95, .80, 7, 70), (.30, 1.20, 4, 40)):
        for i in range(m): a = i / m * TAU + g.normal(0, .14); R = (g.uniform(up - 18, up + 12), math.degrees(a) + g.uniform(-30, 30), g.uniform(-25, 25)); c = V3(math.sin(a) * r, y, math.cos(a) * r); man_(T, c - turn(R) @ V3(0, .9, 0), R, 1., *COATS[n % 4], limbs=tuple((g.uniform(0, 160) if q < 2 else g.uniform(-30, 60), g.uniform(5, 55), g.uniform(0, 70)) for q in range(4)), nod=(g.uniform(-30, 30), g.uniform(-40, 40)), hat=n % 3 > 0, open_=.08 if n % 2 else .02); n += 1

@lair(2600, 1024)
def lair_curtain(T):
    """eight metres of a castle's wall that has been hit at noon for ninety years"""
    g = T.g; W, H = 8.0, 6.4; T.add(put(slab((0, 0, 0), (W, H - .1, 1.3)), (0, -.2, -.75)), T.st('limestone#6d6c68')); y = -.2; j = 0
    while y < H - .2:
        h = g.uniform(.52, .70); x = -W / 2 - (.45 if j % 2 else 0)
        while x < W / 2 - .05:
            w = g.uniform(.75, 1.25); x1 = min(W / 2, x + w); x0 = max(-W / 2, x); d = math.hypot((x0 + x1) / 2 - 1.1, (y - 3.6) * .9); g.uniform() < (.45 if d < 1.1 else .04) or T.add(block(x0 + .012, x1 - .012, y + .012, y + h - .012, -.12, g.uniform(.0, .055) - (.10 if d < 1.5 else 0), g), T.st(['stone#8c8a80', 'stone#7a786f', 'stone#9c988a', 'stone#837a6c'][int(g.integers(0, 4))])); x += w
        y += h; j += 1
    for i in range(5): i == 3 or T.add(cube((-W / 2 + .8 + i * 1.6, H - .1, -.45), (.92, 1.05, .75), g, .02, .06), T.st('stone#8c8a80'))
    T.add(cube((0, H - .22, -.40), (W, .24, 1.1), g, .015, .05), T.st('stone#9c988a')); [T.add(cube((x, H - .62, .12), (.24, .42, .42), g, .01, .03), T.st('stone#7a786f')) for x in np.linspace(-3.6, 3.6, 7)]
    # somebody has a window here, and has hung out her red blanket
    drape(T, (-2.9, H + .55, .02), (-1.75, H + .55, .02), 1.9, T.st('wool#7a2f2c'), None, 3, .05, .15, 7, 4); [T.add(cube((x, .0, .15), (.5, .16, .5), g, .02, .04), T.st('stone#7a786f')) for x in (-3.4, 2.9)]; T.add(blades([(x, .0, .12) for x in np.linspace(-3.8, 3.8, 16)], (0, 1, .15), g, 40, .5, .012), T.st('grass#5a6a34'))

@lair(2400, 768)
def lair_breach(T):
    """what is left of eight metres of wall when all of them come through it at once"""
    g = T.g; T.add(put(lump((3.6, 1.0, 1.9), g, (0, -.05, -.2), .14, 2), (0, 0, 0)), T.st('stone#6a675e'))
    for i in range(34): a = g.uniform(0, TAU); r = g.uniform(.2, 1.) ** .7; x, z = math.cos(a) * r * 3.7, math.sin(a) * r * 2.0; y = 1.0 * max(0, 1 - r) ** .8 + .1; T.add(cube((x, y - .12, z), (g.uniform(.5, 1.1), g.uniform(.35, .6), g.uniform(.4, .7)), g, .02, .05, (g.uniform(-40, 40), g.uniform(0, 180), g.uniform(-40, 40))), T.st(['stone#8c8a80', 'stone#7a786f', 'stone#9c988a'][i % 3]))
    for s in (-1, 1):
        for j in range(5): w = 1.5 - j * .22 + g.uniform(-.1, .1); T.add(cube((s * (4.0 - w / 2), j * .62 - .1, -.75), (w, .61, 1.25), g, .03, .07), T.st(['stone#8c8a80', 'stone#7a786f'][j % 2]))
    T.add(plank((-2.0, .5, .9), (.6, 1.5, .5), .22, .16, g, (0, 1, .4), .3), T.st('beam#5a4634')); T.add(plank((2.4, .2, .8), (1.2, 1.8, -.2), .20, .16, g, (0, 1, .4), .3), T.st('beam#5a4634')); drape(T, (.2, 1.42, .75), (1.3, 1.10, 1.0), .8, T.st('wool#7a2f2c'), None, 2, .06, .4, 6, 3)

def sheets(T, torn):
    g = T.g; p = T.st('pole#7a6246'); L = [(-2.3, 1.5, 3.1), (2.3, 1.5, 3.1), (-2.2, -1.5, 3.9), (2.2, -1.5, 3.9)]
    for i, (x, z, h) in enumerate(L): h = h * (.45 if torn and i in (1,) else 1); T.add(tube([(x * 1.04, -.1, z * 1.06), (x * 1.01, h * .5, z * 1.02), (x, h + .22, z)], [.075, .065, .050], 7), p); T.add(tube([(x, h, z), (x * 1.22, h * .5, z * 1.45), (x * 1.42, 0, z * 1.85)], .014, 4), T.st('rope#a08456')); T.add(cube((x * 1.42, -.05, z * 1.85), (.08, .28, .08), g, rot=(0, 0, x * 8)), p)
    nu, nv = 14, 10; V = []; gg = g.uniform(0, 6)
    for j in range(nv + 1):
        for i in range(nu + 1): u, v = i / nu, j / nv; h = (3.1 * (1 - v) + 3.9 * v); s = math.sin(u * math.pi) * math.sin(v * math.pi); V.append(((-2.3 + 4.6 * u) * (1 - .04 * v), h - s * .50 + .035 * math.sin(u * 17 + gg) * (1 - s) + .02 * math.sin(v * 13), 1.5 - 3.0 * v))
    V = np.array(V); F = grid(None, nu, nv); m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if m[1] > 0 else F[:, ::-1]; c = V[F].mean(1)
    if torn: F = F[np.hypot(c[:, 0] - .3, c[:, 2] * 1.1) > 1.15 + .3 * np.sin(np.arctan2(c[:, 2], c[:, 0] - .3) * 5)]; V[:, 1] -= 1.1 * np.clip(1.9 - np.hypot(V[:, 0] - .3, V[:, 2]), 0, 1.2); c = V[F].mean(1)
    k = (np.floor((c[:, 0] + 2.3) / 1.54)).astype(int)
    for s, (a, b) in enumerate((('linen#d9d2c0', 'linen#a9a08c'), ('linen#c6c9cc', 'linen#8e9296'), ('linen#dccfae', 'linen#a99c7c'))): f = F[k == s] if s < 2 else F[k >= 2]; len(f) and (T.add((V, f, V[:, [0, 2]]), T.st(a)), T.add((V - [0, .02, 0], f[:, ::-1], V[:, [0, 2]]), T.st(b)))
    for x in (-.77, .77): torn or T.add(tube([(x + .0, 3.1 + (3.9 - 3.1) * v - math.sin((x + 2.3) / 4.6 * math.pi) * math.sin(v * math.pi) * .48 + .02, 1.5 - 3 * v) for v in np.linspace(.04, .96, 7)], .018, 4), T.st('rope#6a5a48'))
    a, b = (('wool#5a6a84', -1.5, .55), ('wool#8a4a3a', 1.25, -.6)), 0
    for c, x, z in a: torn or T.add((lambda q: (q[0] + V3(x, 3.42 - z * .26 - .30, z), q[1], None))(put(slab((0, 0, 0), (.62, .018, .52)), (0, 0, 0), (0, 12 * x, 0))), T.st(c))
@lair(1500, 768)
def lair_sheet(T):
    """the washing of a whole wing, sewn together and put up on four poles. It has held before. Once"""
    sheets(T, False)
@lair(1300, 768)
def lair_sheet_torn(T):
    """the same, after a man has come through it"""
    sheets(T, True)

@lair(1500, 640)
def lair_dinner(T):
    """the besiegers' dinner gong: they have come to the table at its sound for ninety years, and so have those on the wall"""
    g = T.g; b = T.st('beam#5e4834'); i = T.st('blackiron#35302e')
    for x in (-1, 1): T.add(cube((x * 1.15, -.1, 0), (.17, 2.75, .17), g, .01, .03, (0, 0, -x * 3)), b); T.add(cube((x * 1.17, .0, 0), (.2, .16, 1.3), g, .01, .03), b); [T.add(plank((x * 1.15, .9, 0), (x * 1.17, .12, z), .11, .07, g, (x, 0, 0)), b) for z in (-.55, .55)]
    T.add(cube((0, 2.55, 0), (2.75, .19, .20), g, .01, .03), b); R = .80; c = (0, 1.42, 0); m = lathe([(.001, .10), (.16, .10), (.20, .05), (.55, .035), (.72, .02), (.80, -.03), (.82, -.16), (.79, -.16), (.76, -.05), (.001, .02)], 22); T.add(put(m, c, (90, 0, 0)), T.st('brass#b08a3a')); [T.add(tube(ring((0, 0, 0), r, 20), .012, 4, False) if False else put(tube(ring((0, .045, 0), r, 20), .012, 4, False), c, (90, 0, 0)), T.st('brass#7a5a24')) for r in (.36, .58)]
    for x in (-.42, .42): T.add(tube([(x, 2.62, 0), (x * .99, 2.3, -.02), (x * .97, 2.06, -.05)], [.03, .024, .03], 6), T.st('rope#8a6e44'))
    T.add(put(tube([(0, 0, 0), (0, .85, 0)], .028, 6), (.95, .55, .16), (0, 0, 14)), T.st('pole#8a6a44')); T.add(put(lump((.12, .15, .12), g, (0, .92, 0), .05, 1), (.95, .55, .16), (0, 0, 14)), T.st('hide#7a4a2c')); T.add(cube((0, 0, .75), (.9, .10, .5), g), T.st('oak#6e5438')); [T.add(lathe([(.001, .10), (.12, .10), (.16, .17), (.14, .17), (.10, .12), (.001, .11)], 9)[:2] + (None,), T.st('lead#8a8a86')) if False else T.add(put(lathe([(.001, .0), (.10, .0), (.15, .07), (.135, .07), (.09, .02), (.001, .015)], 9), (x, .10, .75)), T.st('lead#8a8a86')) for x in (-.25, .05, .30)]

@lair(2600, 768)
def lair_lobber(T):
    """what throws them: a frame as high as a barn, two baskets of stones, and a stroke of chalk on it for every year. Its arm is another thing (lair_lobber_arm)"""
    g = T.g; b = T.st('beam#64503a'); d = T.st('oak#54402e'); i = T.st('blackiron#38332f')
    for x in (-1, 1):
        T.add(cube((x * 1.35, -.1, 0), (.34, .36, 7.2), g, .02, .04), b); [T.add(plank((x * 1.35, .1, z), (x * 1.22, 5.3, 0), .30, .26, g, (x, 0, 0)), b) for z in (-2.3, 2.3)]; T.add(cube((x * 1.24, .1, 0), (.32, 5.5, .34), g, .02, .04), b); T.add(plank((x * 1.33, 2.3, -1.35), (x * 1.33, 2.3, 1.35), .22, .18, g, (x, 0, 0)), d); T.add(put(lathe([(.001, -.12), (.30, -.12), (.34, 0), (.30, .12), (.001, .12)], 10), (x * 1.36, 5.05, 0), (0, 0, 90)), i)
    for z in (-3.1, -1.2, 1.2, 3.1): T.add(cube((0, .02, z), (3.2, .28, .30), g, .02, .04), d)
    T.add(tube([(-1.6, 5.05, 0), (1.6, 5.05, 0)], .14, 8), i); T.add(tube([(-1.5, .75, 2.2), (1.5, .75, 2.2)], .20, 9), d); [T.add(tube(ring_x((x, .75, 2.2), .215), .02, 4, False), T.st('rope#a08456')) for x in np.linspace(-.5, .5, 8)]
    for j in range(9): x = -.95 + (j % 5) * .48; T.add(put(slab((0, 0, 0), (.24, .02, .13)), (1.56 if j > 4 else -1.56, 1.2 + (j % 5) * .62, 0), (0, 0, 90)), T.st('lime#d0c8b0'))
def ring_x(c, r, n=10): a = np.arange(n + 1) / n * TAU; return np.column_stack([a * 0, np.cos(a) * r, np.sin(a) * r]) + np.array(c, float)
@lair(1200, 512)
def lair_lobber_arm(T):
    """its arm: turns round its own middle (y 0). The long end is behind, where the sling hangs"""
    g = T.g; b = T.st('beam#6a543c'); T.add(tube([(0, 0, 1.9), (0, 0, 0), (0, 0, -3.2), (0, 0, -5.6)], [.26, .25, .17, .09], 7), b); [T.add(tube(ring((0, 0, 0), .27 - max(0, -z) * .025, 9) @ turn((90, 0, 0)).T + V3(0, 0, z), .03, 4, False), T.st('blackiron#38332f')) for z in (1.5, .6, -.6, -1.8, -3.)]
    m = T.mark(); T.add(cube((0, -2.0, 0), (1.75, 1.5, 1.5), g, .02, .04), T.st('oak#54402e')); [T.add(cube((x, -2.05, z), (.14, 1.65, .14), g), T.st('blackiron#38332f')) for x in (-.85, .85) for z in (-.72, .72)]; [T.add(rough((g.uniform(-.6, .6), -.42, g.uniform(-.5, .5)), .30, g), T.st('stone#87847a')) for _ in range(7)]; [T.add(plank((x, -.6, 0), (x * .3, .15, 0), .12, .06, g, (0, 0, 1)), T.st('blackiron#38332f')) for x in (-.8, .8)]; T.shift(m, (0, 0, 1.75)); [T.add(tube([(0, 0, -5.5), (x, -1.2, -5.3), (x * 1.3, -2.2, -5.0)], .025, 4), T.st('rope#a08456')) for x in (-.4, .4)]; T.add(put(dome(.62, -.25, 9, 2), (0, -2.15, -5.0)), T.st('hide#5a3a24')); T.add(put(dome(.60, -.22, 9, 2), (0, -2.14, -5.0)), T.st('hide#3a2618')) if False else None

@lair(1500, 512)
def lair_beans(T):
    """a row of beans. They have been in the ground out here for as long as the war"""
    g = T.g; p = T.st('pole#8a7450'); [T.add(tube([(x + s * .0, -.1, s * .42), (x, .75, s * .20), (x, 1.62, -s * .05)], [.022, .020, .014], 5), p) for x in np.linspace(-1.7, 1.7, 7) for s in (-1, 1)]; T.add(tube([(-1.9, 1.45, 0), (1.9, 1.45, 0)], .02, 5), p); T.add(put(lump((2.1, .16, .55), g, (0, 0, 0), .16, 2), (0, 0, 0)), T.st('mud#4a3626'))
    P, D = [], []
    for x in np.linspace(-1.75, 1.75, 15):
        for y in np.linspace(.15, 1.5, 6):
            for s in (-1, 1): z = s * .40 * (1 - y / 1.55); P.append((x + g.normal(0, .07), y + g.normal(0, .06), z)); D.append((g.normal(0, .5), g.uniform(-.2, .4), s * .9))
    P, D = np.array(P), np.array(D); q = g.permutation(len(P)); T.add(blades(P[q[:100]], D[q[:100]], g, 100, .23, .062, 2, .4), T.st('leaf#4f6e34')); T.add(blades(P[q[100:]], D[q[100:]], g, 80, .20, .055, 2, .4), T.st('leaf#6d8440')); T.add(blades(P[q[:34]] + [0, -.04, 0], (0, -1, .1), g, 34, .24, .016, 1, 0), T.st('leaf#8a9a4a')); [T.add(lump((.035, .035, .035), g, P[k] + D[k] * .12, .1, 0), T.st('silk#b8453a')) for k in q[:14]]

def board(T, rows, h=.34, w=3.0, col='oak#6a5438', ink='lime#ddd6c2', high=1.2):
    g = T.g; n = len(rows); H = n * h * 1.75 + .2; [T.add(plank((-w / 2, high + (j + .5) * H / 4, 0), (w / 2, high + (j + .5) * H / 4, 0), H / 4 - .01, .06, g, (0, 0, 1), .05), T.st([col, 'oak#5c4830'][j % 2])) for j in range(4)]; [T.add(cube((x * (w / 2 - .25), -.2, -.10), (.15, high + H + .45, .14), g, .01, .03, (0, 0, x * 2)), T.st('driftwood#7c6c54')) for x in (-1, 1)]
    for j, s in enumerate(rows): letters(T, s, -width(s, h) / 2, high + H - (j + 1) * h * 1.72 + h * .22, h, .055, T.st(ink), h * .15)
    return high + H
@lair(1500, 640)
def lair_mind(T):
    """a board on the way in, and what is meant by it"""
    y = board(T, ['MIND', 'YOUR HEAD'], .40, 3.5); g = T.g; skull(T, (0, y + .12, .05), .20, T.st('bone#b8a880'), 0, 10, False); T.add(put(lathe([(.33, .0), (.32, .02), (.19, .06), (.17, .15), (.10, .22), (.001, .24)], 14), (0, y + .27, .03), (6, 0, -9)), T.st('iron#6e6c68'))
@lair(1500, 640)
def lair_slate(T):
    """a board on the wall's foot, on which somebody writes every day whether there is any news"""
    g = T.g; board(T, ['NO NEWS'], .42, 3.0, 'slate#2e3234', 'lime#e8e2d0', .95); T.add(cube((0, .86, .12), (2.8, .06, .22), g), T.st('oak#6a5438')); [T.add(cube((x, .92, .12), (.16, .035, .035), g, rot=(0, 20 * i, 0)), T.st('lime#e8e2d0')) for i, x in enumerate((-.7, .4))]
@lair(1500, 640)
def lair_slate_b(T):
    """the same board, on the day on which nobody came down"""
    g = T.g; board(T, ['NO NOON'], .42, 3.0, 'slate#2e3234', 'lime#e8e2d0', .95); T.add(cube((0, .86, .12), (2.8, .06, .22), g), T.st('oak#6a5438')); T.add(cube((.2, .92, .12), (.16, .035, .035), g), T.st('lime#e8e2d0'))

@make
def lair_noon():
    """Ninety years of them, one a day, on four legs: a thing as high as a house, made of hired men. Along the belly hang their purses, and there is nothing in any of them."""
    def more(T, at, q):
        g = q.g; H = q.H; S = q.stuff; P = lambda x, y, z: V3(x, y, z) * H; coat = [S(('linen', c)) if False else S((*c, .95)) for c in ((.20, .060, .048), (.080, .105, .140), (.17, .125, .055), (.13, .085, .052))]; hose = [S((*c, .95)) for c in ((.24, .19, .10), (.13, .105, .075), (.19, .055, .045), (.075, .10, .070))]; skin = S((.42, .34, .26, .7)); iron = S((.17, .165, .155, .42, .7)); boot = S((.055, .038, .026, .8)); paper = S((.62, .56, .42, .95)); pit = S((.02, .012, .012, .5)); wax = S((.30, .03, .025, .4)); y0 = at['spine2'][1] / H; zh, zc = at['hips'][2] / H, at['chest'][2] / H; n = 0
        def one(b, c, r, k, **o):
            nonlocal n; M = dict(coat=coat[n % 4], hose=hose[n % 4], skin=skin, iron=iron, boot=boot, bone=b); n += 1; X = T.mark() if hasattr(T, 'mark') else len(T.P); man_(T, c - turn(r) @ V3(0, .95, 0) * k, r, k, **M, **o)
            for z in T.P[X:]: z['stuff'] = {'pit#160c0c': pit, 'wax#8c1f1a': wax}.get(z['stuff'], z['stuff'])
        # they lie over it like shingles, each hanging on to the one before, and all of them reach forwards
        L = [('chest', (.17, .20, zc + .06), (74, 24, 0)), ('chest', (-.18, .18, zc + .02), (80, -30, 0)), ('chest', (.0, .28, zc - .06), (84, 6, 0)), ('spine2', (.22, .12, (zc + zh) / 2 + .04), (78, 14, 40)), ('spine2', (-.23, .12, (zc + zh) / 2 + .02), (76, -12, -42)), ('spine2', (.05, .27, (zc + zh) / 2 - .02), (86, 192, 0)), ('spine', (-.10, .25, zh + .16), (82, -20, 0)), ('spine', (.15, .20, zh + .10), (88, 34, 20)), ('hips', (.18, .10, zh - .04), (70, 28, 44)), ('hips', (-.19, .10, zh - .04), (72, -30, -44)), ('hips', (.0, .20, zh - .10), (66, 4, 0)), ('hips', (.05, .02, zh - .22), (24, 184, 0))]
        for b, p, r in L: one(b, P(p[0], y0 + p[1], p[2]), r, .27 * H, limbs=((g.uniform(110, 170), g.uniform(8, 40), g.uniform(-10, 40)), (g.uniform(60, 165), g.uniform(8, 50), g.uniform(0, 50)), (g.uniform(-20, 40), g.uniform(4, 34), g.uniform(0, 60)), (g.uniform(-25, 30), g.uniform(4, 34), g.uniform(0, 60))), nod=(g.uniform(-46, -10), g.uniform(-30, 30)), hat=n % 3 > 0, open_=.09 if n % 2 else .02, paper=paper if n % 4 == 1 else None)
        # and everywhere else as well: flat against the ones underneath, face down or face up, whichever way they came
        for where, m, k in (('flanks', 18, .30), ('back', 4, .28), ('rump', 4, .28), ('neck', 4, .20), ('legs', 4, .20)):
            for pt, nn, b in q.places(where, m):
                nn = unit(np.asarray(nn, float)); up = unit(np.array([g.normal(0, .35), g.normal(.25, .5), 1.]) if where != 'legs' else np.array([g.normal(0, .2), 1., g.normal(0, .3)])); up = unit(up - nn * (up @ nn)); z = nn * (1 if g.uniform() < .4 else -1); R = np.column_stack([np.cross(up, z), up, z]); X = len(T.P); one(b, V3(0, 0, 0), (0, 0, 0), 1., limbs=((g.uniform(20, 172), g.uniform(10, 60), g.uniform(0, 50)), (g.uniform(-20, 165), g.uniform(10, 60), g.uniform(0, 60)), (g.uniform(-15, 25), g.uniform(6, 36), g.uniform(0, 60)), (g.uniform(-15, 25), g.uniform(6, 36), g.uniform(0, 60))), nod=(g.uniform(-30, 20), g.uniform(-40, 40)), hat=g.uniform() < .55, open_=.09 if g.uniform() < .5 else .02)
                for part in T.P[X:]: part['V'] = part['V'] * k * H @ R.T + np.asarray(pt, float) + nn * .055 * k * H * 1.75
        # one on each leg, arms and knees round it, as one goes up a mast
        for b, x in (('armL', 1), ('armR', -1), ('thighL', 1), ('thighR', -1)): p = at[b]; e = at[{'arm': 'fore', 'thi': 'shin'}[b[:3]] + b[-1]]; one(b, p * .30 + e * .70 + V3(x * .085 * H, 0, 0), (4, -90 * x, 0), .215 * H, limbs=((82, 26, 20), (112, 26, 10), (58, 24, 70), (40, 24, 60)), nod=(-20, 24 * x), open_=.06)
        # and on the neck three heads that would all like to be the front one
        def head_(c, d, k, b, i, o):
            M = towards([0, 0, 1], d); f = lambda m, w: T.add(((np.asarray(m[0], float) * k) @ M.T + c, m[1], None), w, bone=b); f(tube([(0, -.10, -.62), (0, .0, -.20), (0, .10, .05)], [.30, .24, .20], 8), coat[i]); f(lump((.27, .38, .32), g, (0, .34, .16), .05, 2), skin); f(tube([(0, .44, .45), (0, .28, .56)], [.04, .07], 6), skin); f(lump((.12, .04 + o, .08), g, (0, .12, .41), .05, 1), pit)
            for x in (-1, 1): f(lump((.065, .05, .05), g, (x * .115, .42, .42), 0, 1), S((.60, .56, .50, .25)))
            f(lathe([(.66, .46), (.64, .49), (.36, .56), (.33, .74), (.18, .88), (.001, .92)], 16), iron)
        hc = at['head']; head_(at['neck2'] * .4 + hc * .6 + P(.15, -.04, .0), unit(V3(.62, -.06, 1)), .175 * H, 'neck2', 1, .10); head_(at['neck2'] * .4 + hc * .6 + P(-.16, .02, -.02), unit(V3(-.7, .10, 1)), .160 * H, 'neck2', 2, .04)
        # what it is all about
        leather = S((.20, .115, .055, .85)); string = S((.34, .27, .16, .95))
        for i in range(9): z = zc + .10 - (zc - zh + .12) * i / 8; x = (-.085, .02, .10)[i % 3]; b = 'chest' if i < 3 else 'spine2' if i < 6 else 'hips'; c = P(x, y0 - .30 - .02 * (i % 2), z); T.add(tube([c + P(0, .14, 0), c + P(.004, .07, .003), c], .0055 * H, 4), string, bone=b); m = lathe([(.012, .012), (.030, .006), (.014, -.012), (.034, -.040), (.042, -.075), (.028, -.104), (.001, -.110)], 9); V = m[0] * H * g.uniform(.95, 1.25) * V3(1, 1, .45); T.add((V @ turn((0, g.uniform(-40, 40), 0)).T + c, m[1], None), leather, bone=b)
        # and what they were promised, on a string round the neck, with a seal as big as a plate
        a, b = at['neck2'], at['neck']; c = b * .6 + a * .4; T.add(tube([c + (V3(1, 0, 0) * math.cos(t) + unit(V3(0, -.6, 1)) * math.sin(t)) * .150 * H for t in np.linspace(0, TAU, 13)], .012 * H, 5, flat=None), string, bone='neck'); d = c - V3(0, .36, -.17) * H; T.add(put(cube((0, 0, 0), (.20 * H, .26 * H, .010 * H), g), d, (-14, 0, 5)), paper, bone='neck'); [T.add(put(cube((-.01 * H, (.20 - .03 * i) * H, .008 * H), (.13 * H * (1 if i < 4 else .5), .006 * H, .003 * H), g), d, (-14, 0, 5)), pit, bone='neck') for i in range(5)]; T.add(put(lump((.034 * H, .034 * H, .012 * H), g, (.05 * H, .045 * H, .012 * H), .1, 1), d, (-14, 0, 5)), wax, bone='neck')
    return beast('lair_noon', 'quad', like='bull', size=1.42, hide='flayed', tone=(.78, .66, .62), head='face', horns='none', ears='none', neck=1.0, up=8, bulk=1.30, leg=.88, hump=.10, headsize=1.45, tail='none', eyes='white', blood=.45, guardian=True, extra=more, tris=2300)

# ------------------------------------------------------------------------------------------------ the hearth at the top of the sky
def drop_(T, p, r, h, stuff, n=10):
    """What everything ends in up there: a drop, the point upwards. It was a flame once."""
    T.add(put(lathe([(.001, -r * .9), (r * .62, -r * .66), (r * .98, -r * .06), (r * .86, r * .46), (r * .50, h * .52), (r * .20, h * .80), (.001, h)], n), p), stuff)
def quill(T, p, d, l, w, stuff, z=0., droop=.10, tip=None, from_=0.):
    """One flat feather in the plane of the wing, seen from both sides: narrow at the root, broad, round at the end. tip: another stuff for the last part of it."""
    d = V3(*d); d = d / np.linalg.norm(d); s = np.cross([0, 0, 1.], d); K = ((0., .22), (.12, .62), (.35, 1.), (.62, 1.), (.80, .84), (.93, .50), (1., .05)); n = len(K); c = lambda t: V3(*p) + d * l * t - UP * droop * l * l * t * t + V3(0, 0, z + .05 * l * t * t)
    for a, b, st in ((0, n, stuff),) if tip is None else ((0, 5, stuff), (4, n, tip)):
        V = np.array([q for t, k in K[a:b] for q in (c(t) - s * w * k * .8, c(t) + V3(0, 0, .02 * k), c(t) + s * w * k * 1.1)]); F = [f for i in range(b - a - 1) for e in [i * 3] for f in ((e, e + 1, e + 3), (e + 1, e + 4, e + 3), (e + 1, e + 2, e + 4), (e + 2, e + 5, e + 4))]; F = np.array(F); T.add((np.vstack([V, V - [0, 0, .008]]), np.vstack([F, F[:, ::-1] + len(V)]), None), st)
def pinion(T, burnt):
    """One wing, as long as two men: its root at nought, straight up along y, feathers towards +x. gold, and its edge has caught fire; or what is left of it."""
    g = T.g; bone = [(0, 0, 0), (-.10, .55, 0), (-.06, 1.25, .02), (.10, 2.0, 0), (.36, 2.75, -.03)]; P = spline(bone, 5); n = len(P); T.add(tube(P, np.interp(np.linspace(0, 1, n), [0, .4, 1], [.115, .085, .030]), 7), T.st('bone#2a2220' if burnt else 'meat#8a4a34')); arm = lambda t: P[min(n - 1, int(t * (n - 1)))]
    gold = [T.st(s) for s in ('feather#e8bf62', 'feather#d8a040', 'feather#f3dba0')] if not burnt else [T.st('feather#1c1816')] * 3; hot = T.st('glow#ff9a2e'); white = T.st('glow#ffe0a0')
    rows = ((15, .16, 1.0, 1.75, .125, -.015), (17, .05, .98, .95, .105, .015), (15, .0, .92, .50, .085, .040)) if not burnt else ((11, .2, 1.0, 1.5, .05, 0), (6, .1, .8, .6, .05, .02))
    for r, (m, t0, t1, L, w, z) in enumerate(rows):
        for i in range(m):
            t = t0 + (t1 - t0) * i / (m - 1); p = arm(t) + V3(0, 0, z); a = math.radians(-34 + 118 * t ** 1.5 + g.normal(0, 2 if not burnt else 9)); d = V3(math.cos(a), math.sin(a), 0); l = L * (.62 + .55 * math.sin(.35 + 2.3 * t)) * g.uniform(.94, 1.05) * (g.uniform(.3, 1.) if burnt else 1)
            quill(T, p, d, l, w * (1.45 if not burnt else .8), gold[(i + r) % 3], z=.006 * (i % 2), tip=hot if not burnt and r == 0 else None)
            if burnt or r == 0: T.add(tube([p, p + d * l * .5 - UP * .025 * l * l, p + d * l * .96 - UP * .092 * l * l], [.016, .011, .004], 4), T.st('bone#e8d8b0' if not burnt else 'bone#18120f'))
            if not burnt and r == 0: q = p + d * l * .90 - UP * .08 * l * l + V3(0, 0, .05 * l); quill(T, q, d, l * .20, w * .7, white, z=.012)
    burnt or T.add(lump((.14, .16, .10), g, (0, .03, 0), .2, 1), T.st('meat#7a1c1a'))
@lair(2600, 640)
def lair_wing(T):
    """one of nine"""
    pinion(T, False)
@lair(900, 384)
def lair_wing_out(T):
    """and what is left when it has been burnt to keep the room warm"""
    pinion(T, True)

@lair(4200, 1024)
def lair_hearth(T):
    """a bowl for a fire, seven metres across, on seven steps, swept, cold. In a crack there is a glaze, large as a hand, and it glows green"""
    g = T.g; a = T.st('marble#d6d2cc'); b = T.st('marble#bdbac0'); c = T.st('marble#8c8a96'); n = 40; y = 0; R0 = 5.4
    for i in range(7):
        r = R0 - i * .36; h = .20; V, F, U = lathe([(r, y - .02), (r, y + h - .03), (r - .03, y + h), (r - .42, y + h)], n); V = V + g.normal(0, .004, V.shape); T.add((V, F, U), a if i % 2 else b); y += h
    T.add(lathe([(2.9, y - .05), (2.5, y + .05), (1.35, y + .22), (1.10, y + .42), (1.45, y + .62), (2.45, y + .86), (3.15, y + 1.28), (3.42, y + 1.72), (3.50, y + 1.80), (3.42, y + 1.86), (3.24, y + 1.80), (2.9, y + 1.42), (2.2, y + 1.06), (1.2, y + .90), (.001, y + .86)], n), a); y1 = y + 1.86
    for i in range(27): t = i / 27 * TAU; drop_(T, (math.sin(t) * 3.44, y1 + .03, math.cos(t) * 3.44), .105, .36, b, 7)
    for i in range(9): t = (i + .5) / 9 * TAU; p = V3(math.sin(t) * 2.55, y + .80, math.cos(t) * 2.55); T.add(tube(spline([(math.sin(t) * 1.2, y + .46, math.cos(t) * 1.2), (math.sin(t) * 2.2, y + .62, math.cos(t) * 2.2), (math.sin(t) * 3.1, y + 1.12, math.cos(t) * 3.1), (math.sin(t) * 3.5, y + 1.62, math.cos(t) * 3.5)], 3), [.06, .07, .08, .09, .09, .08, .07, .06, .05, .04][:10], 5), c)
    # ash, swept into a tidy heap; the crack; and what is in it
    T.add(put(dome(.55, .16, 12, 2, -.02), (.7, y + .92, -.4)), T.st('ash#6e6a6a')); k = [(-.25, y + .905, 2.0), (-.05, y + .90, 1.35), (.22, y + .895, .85), (.10, y + .895, .35), (.35, y + .895, -.1)]; T.add(tube(spline(k, 3), .035, 4, flat=None), T.st('pit#141216')); T.add(lump((.13, .02, .10), g, (.12, y + .915, .62), .2, 1), T.st('glow#48e07a'))
    T.add(tube([(1.9, y + 1.2, 1.5), (2.5, y + 2.0, 2.0), (3.0, y + 2.75, 2.45)], .025, 5), T.st('pole#a88a5a')); T.add(blades([(1.9, y + 1.2, 1.5)], (-.55, -.75, -.45), g, 18, .42, .02), T.st('straw#c8a860'))
    for i in range(7): t = 2.3 + i * .13; T.add(blades([(math.sin(t) * (4.2 - i * .1), .8, math.cos(t) * (4.2 - i * .1))], (g.normal(0, 1), .2, g.normal(0, 1)), g, 2, .36, .035), T.st('feather#d8a040'))

@lair(700, 384)
def lair_slab(T):
    """a piece of the floor that has stayed because somebody was holding it up"""
    g = T.g; T.add(cube((0, -.42, 0), (4.1, .44, 4.1), g, .02, .06), T.st('marble#cfccc8')); [T.add(put(lump((g.uniform(.6, 1.3), g.uniform(.5, 1.1), g.uniform(.6, 1.3)), g, (0, 0, 0), .2, 1), (g.uniform(-1.1, 1.1), -.8, g.uniform(-1.1, 1.1))), T.st('marble#8c8a96')) for _ in range(6)]
@lair(500, 256)
def lair_nothing(T):
    """where the floor was. One looks down, and there is only evening. Half as large as it is: a model may be thirty metres at the most"""
    n = 48; V = []; [V.extend([(math.sin(t) * 12.2, .035, math.cos(t) * 12.2), (math.sin(t) * 13.6, .04, math.cos(t) * 13.6), (math.sin(t) * 19.5, .035, math.cos(t) * 19.5)]) for t in np.arange(n + 1) / n * TAU]; V = np.array(V); V[1::3] *= [1, 1, 1]; j = T.g.uniform(-.55, .35, n + 1); j[-1] = j[0]; V[0::3, [0, 2]] *= (1 + j / 12.2)[:, None]; V = V * .5; F = [f for i in range(n) for a in [i * 3] for f in ((a, a + 1, a + 3), (a + 1, a + 4, a + 3), (a + 1, a + 2, a + 4), (a + 2, a + 5, a + 4))]; F = np.array(F); m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); T.add((V, F if m[1] > 0 else F[:, ::-1], None), T.st('pit#07080f'))

@lair(900, 512)
def lair_rail(T):
    """a low balustrade, three metres of it: drops on short stems, so that nobody falls off who is polite"""
    g = T.g; a = T.st('marble#d6d2cc'); b = T.st('marble#a8a6ae'); T.add(cube((0, -.1, 0), (3.0, .22, .46), g, .01, .03), a); T.add(cube((0, .66, 0), (3.05, .13, .36), g, .01, .03), a); [T.add(lathe([(.10, .10), (.13, .16), (.07, .26), (.12, .44), (.06, .60), (.10, .67)], 8)[:2] + (None,), b) if False else T.add(put(lathe([(.10, .10), (.13, .16), (.07, .26), (.12, .44), (.06, .60), (.10, .67)], 8), (x, 0, 0)), b) for x in np.linspace(-1.2, 1.2, 5)]; [drop_(T, (x, .90, 0), .15, .46, b, 8) for x in (-1.42, 1.42)]
@lair(1900, 640)
def lair_pipes(T):
    """an organ nobody treads: white pipes as high as a house. The wind is supposed to do it, and there is none left"""
    g = T.g; a = T.st('marble#d2cfd0'); b = T.st('marble#aeb0bc'); T.add(cube((0, -.2, 0), (3.4, 1.0, 1.2), g, .015, .05), a); T.add(cube((0, .8, 0), (3.0, .22, 1.0), g, .015, .05), b)
    for i, h in enumerate((3.4, 4.6, 5.8, 7.0, 6.2, 5.0, 3.7)): x = -1.23 + i * .41; T.add(put(lathe([(.02, .95), (.09, 1.05), (.185, 1.55), (.185, h), (.20, h + .03), (.16, h + .04), (.15, h - .3)], 9), (x, 0, .08 * math.cos(i - 3))), [a, b][i % 2]); T.add(cube((x, 1.62, .19 + .08 * math.cos(i - 3)), (.17, .16, .04), g, .002, .01), T.st('pit#1a1820')); drop_(T, (x, h + .16, .08 * math.cos(i - 3)), .10, .34, b, 7)
@lair(900, 512)
def lair_stand(T, no=0):
    """a stand for a wing, with a number chalked on it. It is empty"""
    g = T.g; w = T.st('pole#8a7450'); T.add(lathe([(.42, -.02), (.42, .06), (.30, .11), (.10, .16), (.06, .3)], 12), T.st('marble#c8c4be')); T.add(tube([(0, .1, 0), (0, 1.3, 0), (.0, 2.35, 0)], [.05, .042, .035], 7), w); T.add(tube(spline([(-.42, 1.75, 0), (-.30, 2.12, 0), (0, 2.32, 0), (.42, 2.20, 0), (.80, 1.72, 0)], 3), .035, 6), w); T.add(cube((0, .95, .06), (.42, .30, .03), g, .003, .01), T.st('slate#2e3234')); letters(T, 'I' * 3, -.13, .99, .20, .085, T.st('lime#e8e2d0'), .03, .5); [T.add(blades([(x, 1.7 + .3 * math.sin(x * 3), 0)], (.2, -1, .2), g, 2, .30, .03), T.st('feather#d8a040')) for x in (-.3, .55)]; drop_(T, (0, 2.42, 0), .07, .22, T.st('marble#c8c4be'), 7)
@lair(1300, 512)
def lair_bundle(T):
    """what he burns now: hens' feathers, white and brown, tied up like firewood"""
    g = T.g
    for (x, y, z, r) in ((-.42, .30, 0, 8), (.40, .28, .05, -6), (.0, .82, -.02, 3)): m = T.mark(); T.add(tube([(0, 0, -.62), (0, 0, -.3), (0, 0, 0), (0, 0, .3), (0, 0, .62)], [.24, .30, .25, .30, .24], 9), T.st('feather#d8d2c4')); [T.add(blades([(math.cos(t) * .22, math.sin(t) * .22, s * .5) for t in np.linspace(0, 6, 12)], (0, .1, s), g, 34, .42, .075, 2, .25), T.st(c)) for s in (-1, 1) for c in ('feather#e8e2d4', 'feather#8a5a34')]; T.add(tube(ring((0, 0, 0), .27, 10) @ turn((90, 0, 0)).T, .022, 4, False), T.st('rope#8a6e44')); T.shift(m, (x, y, z), (0, r, 0))

@make
def lair_aurion():
    """Aurion, who sits on somebody else's hearth and says that it burns: a very old man, very upright, in a gold coat that was made for a larger one. The wings are other things (lair_wing): nine of them, for as long as there are nine."""
    def more(T, at, q):
        g = T.g; k = q.k; c = at['chest']; p = at['spine2'] if 'spine2' in at else c; st = q.stuff((.36, .045, .035))
        for i in range(9): a = math.radians(-128 + 32 * i); o = V3(math.sin(a) * .115, .10 + math.cos(a) * .115, -.165) * k + c; T.add(put(lump((.034, .034, .022), g, (0, 0, 0), .2, 1), o), st, bone='chest')
    return body('lair_aurion', tall=2.35, wide=1.02, gaunt=.72, lean=2, neck=1.08, arm=1.06, head='old+hair', skin=(.50, .40, .33), wears=[('gown', ('linen', (.62, .56, .44))), ('coat', ('brocade', (.52, .35, .10)), dict(long=1.05)), ('stole', ('linen', (.60, .20, .06))), 'cord'], R='stake' if False else None, feet='bare', blood=.05, boss=True, extra=more, light=1.25)
