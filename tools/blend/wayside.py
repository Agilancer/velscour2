"""What stands by the road and is the whole idea of a wayside (docs/WAYSIDES.md): the box that eats letters, a wall with nothing behind it, a table laid for thirteen, an eye that counts what moves. bash tools/blend/make.sh build wayside way_postbox ...
Every one looks along +z and stands on y 0. What turns, falls, opens or is carried is a model of its own, with its hinge in the middle: way_wall falls round its foot, way_eyelid round the middle of the ball, way_leaf round its hinge."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
def way(tris=900, out=384, whole=None, **k):
    """One model. whole: how many of its first parts are never made coarser (none said: all of them; one stands beside these things and looks at them)."""
    def told(f):
        def g(T): f(T); T.far('012!', 0, whole)
        g.__name__ = f.__name__; thing(f.__name__, tris=tris, out=out, **k)(g); return f
    return told
def outward(V, F, U=None):
    """Every triangle of a shape without hollows, turned to look out of it."""
    V, F = np.asarray(V, float), np.asarray(F); n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); m = (n * (V[F].mean(1) - V.mean(0))).sum(1) < 0; return V, np.where(m[:, None], F[:, ::-1], F), U
WOOD, DARK, IRON, RED = 'oak#5e4c38', 'board#3c342c', 'blackiron#2c2c30', 'iron#7e2a22'
def bone_(T, a, b, r=.03, q=None): a, b = A3(*a), A3(*b); d = b - a; T.add(tube([a, a + d * .16, b - d * .16, b], [r * 1.5, r, r, r * 1.5], 5), q or T.st('bone'))
def rivets(T, P, r=.022, q=None): T.add(many([put(dome(r, r * .8, 5, 1), p, rot) for p, rot in P])[:2] + (None,), q or T.st('blackiron'))
def torn(T, p, w=.16, yaw=0., lift=.0, col='#b8a884'): g = T.g; V = np.array([(-w, 0, -w * .7), (w, 0, -w * .7), (w, lift, w * .7), (-w * .9, lift * .6, w * .6), (0, lift * .3 + .012, 0)]); T.add((V @ turn((0, yaw, 0)).T + A3(*p), np.array([(0, 4, 1), (1, 4, 2), (2, 4, 3), (3, 4, 0)]), None), T.st('script' + col))

@way(1500, 512)
def way_postbox(T):
    """a pillar box as high as a man, with teeth in its slot, and what it did not like round its foot"""
    g = T.g; q = T.st(RED); b = T.st('blackiron#1e1c1e'); n = 14; T.add(lathe([(.44, 0), (.45, .10), (.40, .16), (.36, .20), (.345, .90), (.35, 1.46), (.40, 1.50), (.42, 1.56)], n), q); T.add(lathe([(.45, 1.55), (.46, 1.61), (.40, 1.70), (.24, 1.79), (.07, 1.82), (.07, 1.86), (.10, 1.90), (.06, 1.96), (0, 1.97)], n), b)
    T.add(lathe([(.455, .08), (.455, .13)], n), b); T.add(lathe([(.372, .86), (.372, .92)], n), b)
    # the mouth: a lip above and below, dark between, teeth in both
    m = [(math.sin(a) * .372, math.cos(a) * .372) for a in np.linspace(-.62, .62, 7)]
    T.add(tube([(x, 1.36, z) for x, z in m], .034, 5), b); T.add(tube([(x, 1.14 - .03 * (1 - (x / .22) ** 2), z) for x, z in m], .034, 5), b); T.add((np.array([(x, y, z * 1.005) for y in (1.14, 1.36) for x, z in m]), grid(None, 6, 1)[:, ::-1], None), T.st('pit')); T.add((np.array([(x, y, z * 1.005) for y in (1.14, 1.36) for x, z in m]), grid(None, 6, 1), None), T.st('pit'))
    [T.add(thorn((x * 1.02, 1.345, z * 1.02), (0, -1, .10), .115 if i % 2 else .08, .026), T.st('tooth')) for i, (x, z) in enumerate((math.sin(a) * .375, math.cos(a) * .375) for a in np.linspace(-.52, .52, 7))]; [T.add(thorn((x * 1.02, 1.12, z * 1.02), (0, 1, .10), .10 if i % 2 else .07, .026), T.st('tooth')) for i, (x, z) in enumerate((math.sin(a) * .375, math.cos(a) * .375) for a in np.linspace(-.44, .44, 6))]
    T.add(slab((0, .98, .352), (.20, .11, .02)), T.st('script')); T.add(slab((0, .42, .345), (.34, .42, .03)), T.st('iron#6a241e')); rivets(T, [((s * .14, y, .362), (90, 0, 0)) for s in (-1, 1) for y in (.46, .80)]); T.add(put(tube(ring((0, 0, 0), .05, 8), .012, 4, False), (.10, .60, .37), (90, 0, 0)), b)
    T.add(slab((.06, 1.20, .40), (.22, .012, .20), (24, 14, 6)), T.st('paper#c8baa0')); T.spot((0, 1.05, .36), .20, rgb('#3a0f0c'), .7, .4); T.spot((.05, .95, .36), .10, rgb('#2a0a08'), .8, .3, (.06, .66, .36))
    for a, r in zip(g.uniform(-1.6, 1.6, 9), g.uniform(.48, .80, 9)): torn(T, (math.sin(a) * r, .015, math.cos(a) * r), g.uniform(.07, .12), g.uniform(0, 360), g.uniform(0, .06))
    bone_(T, (.52, .03, .30), (.70, .04, .46)); bone_(T, (-.40, .03, .50), (-.62, .03, .38), .025)

@way(2600, 512)
def way_wall(T):
    """a piece of a house: courses of stone, half a window, two timbers. It stands on its lower edge and falls round it"""
    g = T.g; h = .30; W = 3.3
    for r in range(8):
        y = r * h; w = W * (.5 - .015 * r) * (1 if r < 6 else .80 if r < 7 else .42); x = -w + (r % 2) * .0
        while x < w - .12:
            b = min(g.uniform(.38, .66), w - x); q = x + b / 2; inside = -.55 < q < .50 and 3 <= r < 6
            if not inside: T.add(cube((q, y, g.normal(0, .012)), (b - .018, h - .014, .32 + g.normal(0, .012)), g, .012, .025), T.st(g.choice(['limestone#6e6656', 'limestone#5e5848', 'granite#52524c', 'limestone#7a705e'])))
            x += b
    k = T.st(WOOD); [T.add(cube(c, s_, g, .006, .012), k) for c, s_ in (((-.62, .88, 0), (.13, .98, .38)), ((.56, .88, 0), (.13, .98, .38)), ((-.03, .80, 0), (1.45, .12, .42)), ((-.03, 1.80, 0), (1.50, .14, .40)), ((-.03, 1.32, 0), (1.05, .05, .06)), ((-.03, .92, 0), (.05, .90, .06)))]
    T.add(plank((-1.5, .1, .19), (-.75, 2.2, .19), .15, .09, g, (0, 0, 1), .05), k); T.add(plank((1.5, .1, -.19), (.72, 2.1, -.19), .15, .09, g, (0, 0, -1), .05), k); drape(T, (-.5, 1.76, .08), (-.08, 1.74, .08), .72, T.st('cloth#6a5a4a'), None, 3, .03, .35, 6, 3)
    T.add(slab((.18, .92, .10), (.17, .16, .15)), T.st('pot#7a4e34')); T.straw((.18, 1.08, .10), (0, 1, 0), 12, .24, .02, T.st('leafs#6a5a34'))

@way(1700, 512)
def way_gallows(T):
    """a gallows in good order, with a hook and nothing on it"""
    g = T.g; q = T.st('beam#5e4a36'); k = T.st('oak#6a5640'); i = T.st(IRON); [T.add(plank((-.95, .50, z), (.95, .50, z), .235, .06, g, (0, 1, 0), .03, seg=1), T.st(c)) for z, c in zip(np.linspace(-.62, .62, 6), ('oak#6a5640', 'oak#5c4a36', 'oak#74603e', 'oak#62503a', 'oak#6e583e', 'oak#5a4834'))]; [T.add(cube((x, 0, z), (.13, .48, .13), g), q) for x in (-.85, .85) for z in (-.58, .58)]; [T.add(plank((-.9, .30, z), (.9, .16, z), .10, .04, g, (0, 0, 1), seg=1), q) for z in (-.64, .64)]
    T.add(cube((-.72, 0, -.45), (.20, 3.15, .20), g, .012, .03), q); T.add(cube((0.05, 3.02, -.45 + .30), (.17, .17, 0.0 + 1.75), g, .012, .03, (0, 52, 0)), q); T.add(plank((-.72, 2.25, -.45), (-.12, 3.02, .02), .12, .11, g, (.6, 0, -.7), seg=1), q)
    x, z = .56, .30; T.add(put(tube(ring((0, 0, 0), .05, 8), .016, 4, False), (x, 2.99, z), (90, 0, 0)), i); T.add(tube(spline([(x, 2.95, z), (x, 2.84, z), (x + .06, 2.76, z), (x + .10, 2.83, z)], 2), .015, 5), i)
    [T.add(slab((.55 + j * 0, .33 - j * .165, .84 + j * .26), (.7, .06, .26)), k) for j in range(2)]; [T.add(plank((x_, .0, 1.30), (x_, .46, .66), .10, .05, g, (1, 0, 0), seg=1), q) for x_ in (.22, .88)]; T.lit((-.72, 2.0, -.2), '#ffb468', 0, 0)
    T.add(slab((-.72, 1.35, -.34), (.34, .24, .02), (0, 0, 3)), T.st('script')); T.spot((.55, .56, .3), .22, rgb('#241410'), .7, .4)

@way(3000, 640)
def way_coffin(T):
    """a coffin that was made for something else than a man: eleven feet, iron all round it, three chains, on runners"""
    g = T.g; q = T.st('board#2e2824'); i = T.st('iron#4c4a4a'); L = [(-.42, -1.75), (.42, -1.75), (.74, -.72), (.46, 1.70), (-.46, 1.70), (-.74, -.72)]; y0, y1 = .26, 1.10
    def rim(k, y): return [A3(x * k, y, z * (1 - (1 - k) * .45)) for x, z in L]
    for a, b, k0, k1 in ((y0, y1, .94, 1.), (y1, y1 + .16, 1.05, .86)):
        P, R = rim(k0, a), rim(k1, b)
        for j in range(6): e = (j + 1) % 6; V = np.array([P[j], P[e], R[e], R[j]]); n = unit(np.cross(V[1] - V[0], V[3] - V[0])); V2 = np.concatenate([V, V - n * .05]); f = [(0, 1, 2), (0, 2, 3)] if n @ (V.mean(0) * (1, 0, 1)) > 0 else [(0, 2, 1), (0, 3, 2)]; T.add((V, np.array(f), np.array([(0, 0), (0, np.linalg.norm(V[1] - V[0])), (.45, np.linalg.norm(V[1] - V[0])), (.45, 0)])), q)
    top = rim(.86, y1 + .16); c = A3(0, y1 + .20, -.05); T.add((np.array(top + [c]), np.array([(j, 6, (j + 1) % 6) if np.cross(c - top[j], top[(j + 1) % 6] - top[j])[1] > 0 else ((j + 1) % 6, 6, j) for j in range(6)]), np.array([(p[2], p[0]) for p in top + [c]])), q)
    for z, w in ((-1.30, .60), (-.72, .75), (.30, .645), (1.20, .53)): T.add(tube([(-w, y0, z), (-w * 1.03, y1, z), (-w * 1.05, y1 + .02, z), (-w * .84, y1 + .185, z), (0, y1 + .225, z), (w * .84, y1 + .185, z), (w * 1.05, y1 + .02, z), (w * 1.03, y1, z), (w, y0, z)], .045, 4), i)
    for z, w in ((-1.0, .665), (.0, .665), (.80, .575)): links(T, [(-w * .98, .32, z), (-w * 1.08, 1.02, z + .02), (-w * .8, 1.36, z), (0, 1.37, z + .05), (w * .8, 1.36, z), (w * 1.08, 1.02, z - .02), (w * .98, .32, z)], .085, T.st('rust#6a4636'))
    T.add(cube((0, 1.30, .05), (.26, .13, .30), g, .004, .02, (90, 0, 0)), T.st('brass')); T.add(put(tube(ring((0, 0, 0), .09, 8), .022, 5, False), (0, 1.40, -.10)), i); [T.add(plank((s * .40, .13, -2.0), (s * .40, .13, 1.95), .14, .24, g, (0, 1, 0), .06, .01, 3), T.st('beam#4e4030')) for s in (-1, 1)]; [T.add(plank((-.5, .22, z), (.5, .22, z), .16, .10, g, (0, 1, 0), seg=1), T.st('beam#4e4030')) for z in (-1.2, 0, 1.2)]
    for s in (-1, 1): [T.add(put(tube(ring((0, 0, 0), .11, 9), .020, 5, False), (s * w, .62, z), (0, 0, 90)), T.st('brass')) for z, w in ((-.5, .725), (.6, .60))]
    [T.spot((s * .7, .8, z), .22, rgb('#4a1410'), .6, .5) for s, z in ((1, -.7), (-1, .3))]

@way(4200, 768, 3)
def way_table(T):
    """a round table laid for thirteen, a cloth over it that was white for the first course"""
    g = T.g; R, h = 1.55, .80; n = 40; a = np.linspace(0, TAU, n + 1); c = T.st('linen#857b68'); f = .05 * np.sin(a * 13); V = np.concatenate([[(0, h, 0)]] + [np.column_stack([np.cos(a) * r, np.full(n + 1, y), np.sin(a) * r]) for r, y in ((R * .5, h), (R, h - .004), (R * 1.025, h - .03))] + [np.column_stack([np.cos(a) * (R * 1.03 + f), h - .40 + .06 * np.sin(a * 5 + 1), np.sin(a) * (R * 1.03 + f)])]); F = [(0, i + 2, i + 1) for i in range(n)] + [t for r in range(3) for i in range(n) for o in [1 + r * (n + 1) + i] for t in ((o, o + 1, o + n + 1), (o + 1, o + n + 2, o + n + 1))]; U = np.concatenate([[(0, 0)], *[np.column_stack([np.cos(a) * r, np.sin(a) * r]) for r in (R * .5, R, R * 1.03, R * 1.3)]]); T.add((V, np.array(F), U), c); T.add(lathe([(.16, 0), (.42, .06), (.12, .20), (.10, h - .05)], 9), T.st(WOOD)); T.add(put(dome(R, .01, 20, 1), (0, h - .03, 0), (180, 0, 0)), T.st(DARK))
    for i in range(13):
        q = i / 13 * TAU; p = lambda r, w=0: A3(math.sin(q) * r + math.cos(q) * w, h, math.cos(q) * r - math.sin(q) * w); T.add(put(lathe([(0, .012), (.10, .012), (.145, .030), (.14, .022), (.05, .02), (0, .02)], 10), p(R - .24)), T.st('silver#a09a8c', rough=.42)); T.add(slab(p(R - .26, .20), (.018, .010, .20), (0, math.degrees(q), 0)), T.st('steel')); T.add(slab(p(R - .26, -.20), (.026, .010, .18), (0, math.degrees(q), 0)), T.st('steel')); T.add(put(lathe([(.04, 0), (.012, .02), (.012, .09), (.045, .13), (.05, .19), (.044, .19), (.03, .13), (0, .12)], 6), p(R - .50, .13)), T.st('brass'))
        if i % 3: T.add(lump((.07, .035, .055), g, p(R - .24) + (0, .045, 0), .16, 1), T.st('meat' if i % 3 == 1 else 'fat#8a6238'))
    T.add(lathe([(.17, h), (.19, h + .03), (.05, h + .06), (.04, h + .30), (.08, h + .33)], 9), T.st('brass')); [(T.add(tube(spline([(0, h + .22, 0), (math.cos(b) * .16, h + .20, math.sin(b) * .16), (math.cos(b) * .27, h + .32, math.sin(b) * .27)], 2), .017, 5), T.st('brass')), T.add(tube([(math.cos(b) * .27, h + .32, math.sin(b) * .27), (math.cos(b) * .27, h + .48, math.sin(b) * .27)], [.032, .024], 6), T.st('wax')), T.lit((math.cos(b) * .27, h + .50, math.sin(b) * .27), '#ffb868', 0, .13)) for b in np.arange(5) / 5 * TAU]; T.add(tube([(0, h + .33, 0), (0, h + .56, 0)], [.034, .026], 6), T.st('wax')); T.lit((0, h + .58, 0), '#ffb868', 0, .14)
    T.add(put(lathe([(0, .02), (.30, .02), (.36, .05), (.34, .03), (0, .03)], 12), (.62, h, -.30), (0, 0, 0), (1.1, 1, .7)), T.st('silver#8c8a84')); T.add(lump((.24, .12, .14), g, (.62, h + .10, -.30), .14, 1), T.st('meat')); [bone_(T, (.55 + k * .08, h + .16, -.34), (.55 + k * .10, h + .36, -.36), .018) for k in range(3)]; good(T, 'bottle', (-.55, h, .35), .34); good(T, 'bottle', (-.62, h, .10), .32); T.add(lump((.17, .09, .12), g, (-.40, h + .07, -.52), .08, 1), T.st('fat#8a6238')); good(T, 'urn', (.20, h, .62), .36)
    [T.spot((x, h, z), r, rgb('#5a1418'), .85, .4) for x, z, r in ((.9, .5, .16), (-.7, -.8, .22), (.62, -.05, .13), (-1.1, .2, .12))]

@way(620, 256)
def way_chair(T):
    """a chair with a high back; whoever sits looks along +z"""
    g = T.g; q = T.st('panel#6a4a36'); [T.add(slab((s * .21, 0, z), (.055, h, .055)), q) for s in (-1, 1) for z, h in ((-.21, 1.28), (.20, .46))]; T.add(cube((0, .43, 0), (.50, .06, .48), g, .004, .015), q); T.add(cube((0, .485, .01), (.42, .035, .40), g, .006, .015), T.st('brocade#7a2c2e')); [T.add(slab((0, y, -.215), (.42, b, .035)), q) for y, b in ((.62, .07), (1.10, .10))]; [T.add(slab((x, .66, -.215), (.05, .46, .025)), q) for x in (-.11, 0, .11)]; [T.add(put(lathe([(.035, 0), (.045, .03), (.02, .06), (.03, .09), (0, .12)], 6), (s * .21, 1.27, -.21)), q) for s in (-1, 1)]; T.add(slab((0, .20, .20), (.40, .035, .03)), q); T.add(slab((0, .20, -.21), (.40, .035, .03)), q)

def guest(T, coat, trim, tilt, hat, hands):
    """one of the twelve: a dead man in his good coat, sitting, both hands at the table"""
    g = T.g; q = T.st(coat); b = T.st('bone'); s0 = .52; T.add(put(tube([(0, s0 - .02, -.02), (0, s0 + .12, -.03), (0, s0 + .34, -.02), (0, s0 + .54, .01), (0, s0 + .62, .02)], [.20, .185, .195, .205, .09], 9, flat=.72)), q)
    for s in (-1, 1):
        T.add(tube([(s * .10, s0 + .03, .0), (s * .12, s0 + .05, .24), (s * .13, s0 + .0, .44), (s * .13, s0 - .22, .47), (s * .13, .08, .45)], [.105, .10, .085, .070, .065], 6), q); T.add(cube((s * .13, 0, .50), (.10, .09, .25), g, .004, .02), T.st('hide#2a221e'))
        w = A3(*hands[0 if s < 0 else 1]); el = A3(s * .30, s0 + .24, .16); T.add(tube([(s * .20, s0 + .52, .0), el, w + (0, 0, -.05)], [.075, .066, .05], 6), q); T.add(tube([w + (0, 0, -.06), w + (0, 0, -.02)], .058, 6), T.st(trim)); T.add(lump((.035, .025, .06), g, w + (0, 0, .03), .1, 1), b); T.add(tube([w + (0, .0, .05), w + (s * -.02, .03, .19)], .010, 4), T.st('steel'))
    T.add(put(lathe([(.10, 0), (.13, .03), (.09, .08)], 9), (0, s0 + .58, .02)), T.st('linen#a89c84')); T.add(cube((0, s0 + .28, .135), (.13, .30, .03), g, .006, .01, (4, 0, 0)), T.st('linen#a89c84')); skull(T, (0, s0 + .80, .06), .135, b, 0, tilt)
    if hat == 'cap': T.add(put(dome(.135, .11, 9, 2), (0, s0 + .84, .02), (tilt * .6 - 8, 0, 0)), T.st(trim))
    elif hat == 'tall': T.add(put(lathe([(.21, 0), (.21, .015), (.125, .02), (.12, .22), (.13, .23), (0, .235)], 10), (.01, s0 + .90, .02), (tilt * .5 - 5, 0, 7)), T.st('wool#26242a'))
    elif hat == 'hair': T.add(wob(put(dome(.16, .13, 9, 2), (0, s0 + .82, -.01), (-18, 0, 0)), g, .06), T.st('hair#8a8274')); T.add(put(lump((.07, .07, .07), g, (0, 0, 0), .05, 1), (0, s0 + .94, -.10)), T.st('hair#8a8274'))
    T.spot((0, s0 + .35, .16), .10, rgb('#5a1418'), .8, .4)
@way(900, 384)
def way_guest_a(T): guest(T, 'wool#3c3a48', 'brocade#6a2c30', 8, 'tall', [(-.17, .84, .50), (.20, .86, .46)])
@way(900, 384)
def way_guest_b(T): guest(T, 'brocade#5a3440', 'linen#a89c84', -6, 'hair', [(-.22, .85, .44), (.12, .96, .36)])
@way(900, 384)
def way_guest_c(T): guest(T, 'cloth#4c5240', 'hide#4a3626', 22, 'cap', [(-.15, .84, .52), (.15, .84, .52)])

@way(1500, 512)
def way_hooks(T):
    """a board under a small roof with three hooks, for the coats of whoever is only going in for a moment"""
    g = T.g; q = T.st('beam#5a4836'); [T.add(cube((s * 1.32, -.05, 0), (.15, 2.35, .15), g, .01, .025), q) for s in (-1, 1)]; [T.add(plank((-1.40, y, .09), (1.40, y, .09), .20, .05, g, (0, 0, 1), .03, seg=2), T.st(c)) for y, c in ((1.86, 'oak#6e5a42'), (1.65, 'oak#5e4c38'))]
    [T.add(plank((-1.62, y, z), (1.62, y, z), .30, .035, g, (0, .8, n), .05, seg=2), T.st('shingle')) for y, z, n in ((2.36, .04, .35), (2.27, .26, .55), (2.32, -.20, -.4))]; T.add(plank((-1.5, 2.30, .0), (1.5, 2.30, .0), .12, .10, g, (0, 1, 0), seg=1), q); [T.add(cube((s * 1.32, 2.18, .06), (.09, .09, .66), g, .005, .01), q) for s in (-1, 1)]
    for i in range(3): x = (i - 1) * .88; T.add(tube(spline([(x, 1.84, .12), (x, 1.84, .24), (x, 1.70, .29), (x, 1.66, .22)], 2), .020, 5), T.st('brass')); T.add(slab((x, 1.90, .118), (.17, .13, .015)), T.st('bone#b0a488')); [T.add(slab((x + (j - i / 2) * .035, 1.925, .127), (.012, .08, .01)), T.st('pit')) for j in range(i + 1)]
    T.add(plank((-1.3, .42, .10), (1.3, .42, .10), .34, .05, g, (0, 1, 0), .03), T.st('oak#6e5a42')); [T.add(slab((s * 1.05, 0, .10), (.07, .40, .26)), q) for s in (-1, 1)]; [T.add(put(tube([(0, 0, -.13), (0, .02, -.02), (0, .04, .10)], [.05, .055, .04], 6, flat=1.), (x, .02, .34)), T.st('hide#33281f')) for x in (-.55, -.40)]

@way(620, 384)
def way_coat(T):
    """a long coat on its hook: the hook is at the top, y 0 is where its hem ends"""
    g = T.g; q = T.st('wool#3a3430'); V, F, U = tube([(0, .02, .0), (0, .35, .01), (0, .75, .0), (0, 1.05, .0), (0, 1.22, .0), (0, 1.30, .0)], [.31, .26, .20, .22, .20, .06], 14, flat=.42, shape=lambda a, i: 1 + (.13 if i < 3 else .03) * math.cos(6 * a)); T.add((V, F, None), q); [T.add(tube([(s * .19, 1.17, 0), (s * .25, .92, .03), (s * .245, .60, .05)], [.075, .070, .062], 7), q) for s in (-1, 1)]; [T.add(tube([(s * .245, .64, .05), (s * .245, .57, .05)], .070, 7), T.st('hide#4a3a2e')) for s in (-1, 1)]; T.add(put(lathe([(.12, 0), (.15, .04), (.10, .10)], 10), (0, 1.22, .0), (0, 0, 0), (1, 1, .7)), T.st('fur#2a221c')); T.add(slab((0, .20, .105), (.05, 1.0, .03), (-3, 0, 0)), T.st('hide#4a3a2e')); [T.add(put(dome(.022, .015, 6, 1), (.03, y, .125 - y * .012), (90, 0, 0)), T.st('brass')) for y in (.55, .72, .89, 1.06)]; T.add(put(tube(ring((0, 0, 0), .035, 7), .010, 4, False), (0, 1.34, 0), (0, 0, 90)), T.st('rope'))

@way(1500, 512)
def way_eye(T):
    """the socket in the ground where it lies: stones like a brow all round it"""
    g = T.g
    for k, (r, n, s_, y) in enumerate(((1.50, 15, .40, .10), (1.95, 17, .30, .02))):
        for j in range(n): a = j / n * TAU + k * .2 + g.normal(0, .04); e = 1 + .16 * math.cos(2 * a); T.add(rough((math.cos(a) * r * e, y, math.sin(a) * r * .92), (s_ * g.uniform(.75, 1.1), s_ * g.uniform(.5, .85), s_ * .8), g, 1, .16), T.st(g.choice(['rock#4e5250', 'granite#5a5a58', 'rock#444846'])))
    T.add(lathe([(1.46, .10), (1.28, -.02), (1.25, -.10)], 24), T.st('meat#5a2428')); [T.add(thorn((math.cos(a) * 1.72, .22, math.sin(a) * 1.50), (math.cos(a) * .8, .75, math.sin(a) * .8), g.uniform(.45, .8), .05), T.st('horn#3a322a')) for a in np.arange(16) / 16 * TAU + .2]
@way(900, 512)
def way_eyeball(T):
    """the eye. It looks along +y; the middle of the ball is y 0"""
    g = T.g; R = 1.16; V, F, U = lump(R, g, (0, 0, 0), .004, 3); T.add((V, F, None), T.st('tooth#b8ac94', rough=.16)); T.spot((0, R, 0), .60, rgb('#241c10'), .96, .15); T.spot((0, R, 0), .52, rgb('#a86a1c'), .97, .15); T.spot((0, R, 0), .34, rgb('#6e2c0c'), .9, .15)
    [T.spot((math.cos(a) * R * .52, R * .83, math.sin(a) * R * .52), .035, rgb('#7a1812'), .8, .2, (math.cos(a + .3) * R * .90, R * .40, math.sin(a + .3) * R * .90)) for a in np.arange(9) * .7]; T.spot((0, R, 0), .22, rgb('#030202'), 1., .08)
@way(700, 512)
def way_eyelid(T):
    """half of what closes over it: a quarter of a shell, from the ground at +z up to the middle; it turns round the line along x"""
    g = T.g; R = 1.26; nu, nv = 14, 7; V = []
    for j in range(nv + 1):
        b = j / nv * math.pi / 2
        for i in range(nu + 1): a = i / nu * math.pi; k = R * (1 + .025 * math.sin(b * 9) + .02 * math.sin(a * 5 + j)); V.append((math.cos(a) * k, math.sin(a) * math.sin(b) * k, math.sin(a) * math.cos(b) * k))
    V = np.array(V); F = grid(None, nu, nv); m = np.cross(V[F[40, 1]] - V[F[40, 0]], V[F[40, 2]] - V[F[40, 0]]); F = F if m @ V[F[40, 0]] > 0 else F[:, ::-1]; q = T.st('hide#5a4a44'); T.add((V, F, None), q); T.add((V * .965, F[:, ::-1], None), T.st('meat#6a2a2e')); T.add(tube([(math.cos(a) * R, math.sin(a) * R * .995, 0.015) for a in np.linspace(.06, math.pi - .06, 13)], .045, 5), T.st('meat#7a3a38')); [T.add(thorn((math.cos(a) * R * 1.01, math.sin(a) * R * 1.01, .02), (math.cos(a) * .6, math.sin(a) * .9, -.75), .30 + .16 * math.sin(a), .030), T.st('horn#221c18')) for a in np.linspace(.35, math.pi - .35, 11)]

@way(1100, 512)
def way_frame(T):
    """the frame of a front door and its step; the leaf is a model of its own"""
    g = T.g; q = T.st('beam#6a5440'); [T.add(cube((s * .60, 0, 0), (.17, 2.18, .24), g, .010, .025), q) for s in (-1, 1)]; T.add(cube((0, 2.16, 0), (1.56, .19, .28), g, .012, .03), q); T.add(cube((0, -.02, .10), (1.36, .12, .52), g, .015, .03), T.st('limestone')); T.add(plank((-.86, 2.40, .16), (.86, 2.40, .16), .40, .05, g, (0, .85, .5), .04), T.st('shingle')); [T.add(plank((s * .60, 1.95, .12), (s * .60, 2.34, .34), .07, .07, g, (1, 0, 0), seg=1), q) for s in (-1, 1)]; T.add(slab((.60, 1.42, .125), (.10, .15, .02)), T.st('brass')); T.add(put(lathe([(.02, 0), (.06, -.05), (.075, -.10), (.06, -.10)], 7), (-.60, 1.75, .20)), T.st('bronze')); T.spot((-.6, .9, .12), .3, rgb('#1a1412'), .8, .9); T.spot((.2, 2.25, .15), .4, rgb('#1a1412'), .8, .9)
@way(700, 384)
def way_leaf(T):
    """the door itself: its hinge is at x 0, it reaches to +x"""
    g = T.g; [T.add(plank((x, .10, 0), (x, 2.14, 0), .245, .055, g, (0, 0, 1), 0, .002, 1), T.st(c)) for x, c in zip((.145, .390, .635, .880), ('oak#5a7264', 'oak#4e665a', 'oak#648070', 'oak#547060'))]; [(T.add(slab((.50, y, s * .034), (.96, .11, .022)), T.st(WOOD)), T.add(slab((.32, y + .028, s * .050), (.62, .055, .012)), T.st(IRON))) for y in (.34, 1.72) for s in (-1, 1)]; T.add(put(tube(ring((0, 0, 0), .075, 9), .017, 5, False), (.52, 1.40, .075), (90, 0, 0)), T.st('brass')); skull(T, (.52, 1.53, .06), .055, T.st('brass'), 0, 0, False); [T.add(put(lathe([(.02, 0), (.05, .03), (.04, .07), (0, .08)], 7), (.90, 1.02, s * .015), (90 * s, 0, 0)), T.st('brass')) for s in (-1, 1)]; T.spot((.3, .3, 0), .35, rgb('#17110e'), .85, .9)

@way(2400, 640)
def way_cart(T):
    """a carter's cart with everything a house had in it; the axle at y .52 has no wheels: they are way_wheel"""
    g = T.g; q = T.st('beam#5e4c3a'); [T.add(plank((-.62, .72, z), (.62, .72, z), .30, .05, g, (0, 1, 0), .03, seg=1), T.st(c)) for z, c in zip(np.linspace(-1.05, .95, 7), ('oak#6a5844', 'oak#5c4c3a', 'oak#72604a', 'oak#64523e', 'oak#6e5c46', 'oak#5a4a38', 'oak#685640'))]; [T.add(plank((s * .66, y, -1.2), (s * .66, y, 1.12), .17, .045, g, (s, 0, 0), .06), T.st('oak#665440')) for s in (-1, 1) for y in (.84, 1.05)]; [T.add(slab((s * .70, .66, z), (.06, .56, .07)), q) for s in (-1, 1) for z in (-1.05, 0, .95)]; [T.add(plank((-.62, y, -1.2), (.62, y, -1.2), .17, .045, g, (0, 0, -1), .04), T.st('oak#665440')) for y in (.84, 1.05)]; T.add(tube([(-.86, .52, 0), (.86, .52, 0)], .05, 7), T.st(IRON)); [T.add(cube((s * .45, .54, 0), (.12, .17, .5), g), q) for s in (-1, 1)]; [T.add(plank((s * .44, .70, .9), (s * .40, .84, 2.35), .09, .08, g, (0, 1, 0), .02, .01, 2), q) for s in (-1, 1)]; T.add(plank((-.44, .84, 2.28), (.44, .84, 2.28), .06, .06, g, (0, 1, 0), seg=1), q)
    T.add(wob(put(tube([(0, 0, -.85), (0, .02, -.3), (0, .0, .25)], [.36, .46, .34], 9, flat=.8), (.05, 1.12, 0)), g, .05), T.st('canvas#8a7a5c')); T.small('chest', (-.22, .75, .55), 8, .62); T.small('barrel', (.34, .75, .62), 0, .55, lying=0); T.add(put(lathe([(.13, 0), (.14, .05), (.12, .36), (.15, .40)], 8), (-.32, 1.38, -.5), (60, 20, 0)), T.st('copper')); [T.add(slab((x, 1.34 + k * .1, -.15), (.05, .5, .05), (14, 0, r)), T.st('panel')) for k, (x, r) in enumerate(((-.16, 12), (.20, 6), (.24, -80)))]; T.rope([(-.68, 1.05, -.3), (-.4, 1.52, -.3), (.1, 1.60, -.3), (.5, 1.45, -.3), (.68, 1.05, -.3)], .018, stuff=T.st('rope')); T.rope([(-.68, 1.05, .1), (-.3, 1.50, .05), (.4, 1.46, .05), (.68, 1.05, .1)], .018, stuff=T.st('rope'))
    T.add(cube((.58, .56, -1.32), (.14, .20, .14), g), T.st(IRON)); T.lit((.58, .66, -1.32), '#ffb060', 0, 0)
@way(700, 384)
def way_wheel(T): T.wheel((0, 0, 0), .54, 'beam#6a5640', 'blackiron', 8, False, 90)

@way(2900, 640, 40)
def way_desk(T):
    """the tax office: a high desk with its chair on a low wagon, scales, a spike of receipts, a cask with a tap"""
    g = T.g; q = T.st('beam#54402e'); p = T.st('panel#4c3426'); [T.add(plank((-.72, .52, z), (.72, .52, z), .30, .06, g, (0, 1, 0), .02, seg=1), T.st(c)) for z, c in zip(np.linspace(-1.1, 1.1, 8), ('oak#5e4c3a', 'oak#544434', 'oak#66543e', 'oak#5a4a38') * 2)]; [T.add(plank((s * .60, .46, -1.3), (s * .60, .46, 1.3), .12, .12, g, (0, 1, 0)), q) for s in (-1, 1)]; [(T.wheel((s * .84, .40, z), .40, 'beam#5e4a38', 'blackiron', 6, False, 90), T.add(tube([(s * .5, .40, z), (s * .9, .40, z)], .04, 6), T.st(IRON))) for s in (-1, 1) for z in (-.78, .78)]
    T.add(cube((0, .55, .42), (1.05, .78, .46), g, .008, .02), p); T.add(cube((0, 1.32, .40), (1.24, .07, .66), g, .006, .02, (9, 0, 0)), p); [T.add(cube((x, .70, .66), (.36, .44, .03), g, .004, .02), T.st('panel#5a4030')) for x in (-.26, .26)]; T.add(slab((0, 1.39, .34), (.60, .05, .40), (9, 0, 0)), T.st('script')); T.add(slab((0, 1.37, .34), (.66, .03, .44), (9, 0, 0)), T.st('hide#5a2420'))
    T.add(cube((0, .55, -.45), (.50, .45, .46), g, .005, .02), p); T.add(cube((0, 1.0, -.68), (.54, .86, .06), g, .005, .03), p); T.add(cube((0, 1.0, -.45), (.44, .06, .40), g, .01, .02), T.st('brocade'))
    T.add(tube([(.50, 1.38, .48), (.50, 1.80, .48)], .010, 4), T.st('steel')); [T.add(slab((.50 + g.normal(0, .01), 1.40 + k * .035, .48), (.17, .006, .13), (g.normal(0, 6), g.uniform(-30, 30), g.normal(0, 6))), T.st('paper#b8aa88')) for k in range(9)]; T.add(tube([(-.44, 1.34, .46), (-.44, 1.60, .46), (-.44, 1.90, .46)], [.035, .02, .014], 6), T.st('brass')); T.add(slab((-.44, 1.86, .46), (.56, .022, .022), (0, 0, 7)), T.st('brass')); [(T.add(put(lathe([(0, 0), (.10, .03), (.09, .035), (0, .01)], 8), (-.44 + s * .26, 1.58 + s * .03, .46)), T.st('brass')), [T.add(tube([(-.44 + s * .26 + math.cos(a) * .09, 1.61 + s * .03, .46 + math.sin(a) * .09), (-.44 + s * .26, 1.86 + s * .03, .46)], .004, 3), T.st('twine')) for a in (0, 2.1, 4.2)]) for s in (-1, 1)]
    T.small('barrel', (.42, .56, -1.0), 0, .72, lying=0); T.add(tube([(.42, .78, -1.24), (.42, .78, -1.36)], .028, 6), T.st('brass')); T.spot((.42, .7, -1.25), .22, rgb('#5a1010'), .9, .25); [T.add(plank((s * .30, .44, 1.2), (s * .12, .62, 3.0), .08, .08, g, (0, 1, 0), .02), q) for s in (-1, 1)]; T.add(tube([(-.56, .56, 1.18), (-.56, 1.75, 1.22), (-.56, 1.80, 1.36)], .025, 5), T.st(IRON)); T.add(cube((-.56, 1.52, 1.36), (.16, .22, .16), g, .003, .01), T.st('glow#ffb858')); T.add(cube((-.56, 1.73, 1.36), (.20, .05, .20), g, .003, .01), T.st(IRON)); T.lit((-.56, 1.62, 1.36), '#ffb060', 20, 0)

@way(2600, 640)
def way_mill(T):
    """the bed of a mill in the open: a ring to stand on, a gutter, a spout, a measure under it. Its upper stone is way_stone"""
    g = T.g; [T.add(cube((math.cos(a) * 1.12, 0, math.sin(a) * 1.12), (.40, .50, .62), g, .015, .03, (0, -math.degrees(a), 0)), T.st(g.choice(['granite#5e5c56', 'granite#54524e', 'limestone#7a725e']))) for a in np.arange(13) / 13 * TAU]; T.add(lathe([(1.36, .46), (1.34, .54), (1.22, .56), (1.18, .48), (1.02, .46), (1.0, .60), (0, .62)], 26), T.st('stone#7c766a')); T.add(tube([(0, .5, 0), (0, .63, 0), (0, 1.2, 0), (0, 1.62, 0)], .09, 8), T.st('beam#5a4836'))
    T.add(cube((0, .36, 1.42), (.34, .10, .50), g, .008, .02, (12, 0, 0)), T.st('stone#6a645a')); T.add(tube([(0, 0, 1.92), (0, .02, 1.92), (0, .38, 1.92), (0, .42, 1.92)], [.24, .27, .31, .33], 11, cap=False), T.st('oak#6a563e')); T.add(put(dome(.27, .10, 10, 2), (0, .30, 1.92)), T.st('meat#6a2428')); [T.add(put(tube(ring((0, 0, 0), r, 11), .018, 4, False), (0, y, 1.92)), T.st('blackiron')) for r, y in ((.29, .10), (.325, .34))]
    [T.add(cube((x, 0, z), (.30, .44, .24), g, .02, .06), T.st('sack')) for x, z in ((.55, 1.75), (.86, 1.60))]; T.spot((0, .55, 1.2), .40, rgb('#5a1212'), .9, .3); T.spot((.4, .6, .6), .5, rgb('#4a1010'), .7, .4); bone_(T, (-.4, .05, 1.62), (-.72, .05, 1.52), .035); skull(T, (-.55, .11, 1.86), .12, None, -30, 10)
@way(1400, 512)
def way_stone(T):
    """the upper stone, r 1.0, with a hopper in its middle, furrows on its rim and two bars to push; y 0 is its underside"""
    g = T.g; T.add(tube([(0, 0, 0), (0, .02, 0), (0, .34, 0), (0, .38, 0)], [.93, .98, .98, .92], 26, shape=lambda a, i: 1 + .012 * math.cos(13 * a)), T.st('granite#7a766c')); T.add(lathe([(.16, .36), (.34, .68), (.36, .68), (.18, .36)], 10), T.st('oak#6a563e')); T.add(put(dome(.20, .02, 10, 1), (0, .42, 0)), T.st('pit')); [T.add(plank((s * .35, .40, 0), (s * 1.95, .52, 0), .12, .11, g, (0, 1, 0), .02), T.st('beam#5e4a36')) for s in (-1, 1)]; [T.add(cube((s * .62, .36, 0), (.12, .10, .34), g, .004, .01), T.st(IRON)) for s in (-1, 1)]; [T.spot((math.cos(a) * .96, .16, math.sin(a) * .96), .16, rgb('#4a0e0e'), .8, .3) for a in (.4, 1.9, 3.6, 5.1)]; [T.add(thorn((math.cos(a) * .93, .05, math.sin(a) * .93), (math.cos(a), -.35, math.sin(a)), .22, .05), T.st('iron#5a5a5e')) for a in np.arange(12) / 12 * TAU]

@way(1500, 512)
def way_boat(T): T.boat((0, .02, 0), 3.5, 1.25, .55, 'board#4a4640', 'beam#5a4a3a', 0, 0, False, 2, .4); T.add(tube([(0, .20, 1.50), (0, .45, 1.53), (.02, 1.50, 1.62), (.02, 1.56, 1.80)], .028, 5), T.st('pole')); T.add(cube((.02, 1.34, 1.80), (.15, .20, .15), T.g, .003, .01), T.st('glow#ffb858')); T.add(cube((.02, 1.53, 1.80), (.19, .05, .19), T.g, .003, .01), T.st(IRON)); T.lit((.02, 1.44, 1.80), '#ffb060', 0, 0); T.add(tube([(.45, .55, -1.3), (.50, .62, 1.1)], .025, 5), T.st('pole'))

@way(700, 384)
def way_lamp(T):
    """a post with an iron basket and no fire in it; the fire goes in at y 1.95"""
    g = T.g; i = T.st(IRON); [T.add(rough((math.cos(a) * .17, .05, math.sin(a) * .17), (.17, .13, .15), g, 0, .2), T.st('granite')) for a in np.arange(5) * 1.26]; T.add(cube((0, -.05, 0), (.12, 1.82, .12), g, .008, .02), T.st('beam#54442f')); T.add(tube([(0, 1.72, 0), (0, 1.80, 0)], [.09, .13], 7), i); [T.add(tube(spline([(math.cos(a) * .10, 1.76, math.sin(a) * .10), (math.cos(a) * .22, 1.84, math.sin(a) * .22), (math.cos(a) * .25, 2.08, math.sin(a) * .25)], 2), .014, 4), i) for a in np.arange(7) / 7 * TAU]; [T.add(put(tube(ring((0, 0, 0), r, 10), .015, 4, False), (0, y, 0)), i) for r, y in ((.215, 1.88), (.25, 2.06))]; [T.add(rough((math.cos(a) * .09, 1.88, math.sin(a) * .09), .08, g, 0, .3), T.st('coal')) for a in np.arange(5) * 1.26]; T.add(tube([(.06, 1.30, 0), (.28, 1.30, 0)], .016, 5), i)
@way(300, 256)
def way_torch(T):
    """the flame's carrier: an iron spoon on a stick; the hand is at y 0, the fire at y .52"""
    T.add(tube([(0, -.28, 0), (0, .40, 0)], .020, 6), T.st('pole')); T.add(put(lathe([(.025, 0), (.10, .07), (.11, .14), (.095, .14), (.04, .05)], 9), (0, .38, 0)), T.st(IRON)); T.add(put(dome(.095, .05, 8, 2), (0, .47, 0)), T.st('coal'))

@way(1200, 512)
def way_box(T):
    """a coffin on two trestles, open: planed, clean, almost new"""
    g = T.g; L = [(-.21, -.98), (.21, -.98), (.33, -.52), (.20, .98), (-.20, .98), (-.33, -.52)]; q = T.st('oak#8a7252'); y0, y1 = .50, .86; W = lambda y, k: [A3(x * k, y, z * (1 - (1 - k) * .4)) for x, z in L]; P, R, I, D = W(y0, .94), W(y1, 1.), W(y1, .90), W(y0 + .05, .86)
    for j in range(6):
        e = (j + 1) % 6
        for V, o in (([P[j], P[e], R[e], R[j]], 1), ([D[j], D[e], I[e], I[j]], -1), ([R[j], R[e], I[e], I[j]], 0)):
            V = np.array(V); n = np.cross(V[1] - V[0], V[3] - V[0]); want = V.mean(0) * (1, 0, 1) * o if o else A3(0, 1, 0); f = [(0, 1, 2), (0, 2, 3)] if n @ want > 0 else [(0, 2, 1), (0, 3, 2)]; l = np.linalg.norm(V[1] - V[0]); T.add((V, np.array(f), np.array([(0, 0), (0, l), (.4, l), (.4, 0)])), q if o >= 0 else T.st('linen#9a907a'))
    T.add((np.array(D + [A3(0, y0 + .06, 0)]), np.array([(j, 6, (j + 1) % 6) for j in range(6)]), None), T.st('linen#a89c84')); T.add((np.array(D + [A3(0, y0 + .06, 0)]), np.array([((j + 1) % 6, 6, j) for j in range(6)]), None), T.st('linen#a89c84')); T.add(lump((.17, .06, .12), g, (0, y0 + .10, -.76), .06, 1), T.st('linen'))
    for z in (-.60, .58): T.add(cube((0, .42, z), (.80, .08, .10), g, .005, .015), T.st('beam')); [T.add(plank((s * .34, 0, z + k * .18), (s * .30, .43, z), .07, .05, g, (1, 0, 0), seg=1), T.st('beam')) for s in (-1, 1) for k in (-1, 1)]
@way(400, 384)
def way_lid(T):
    """its lid, lying: y 0 is its underside"""
    g = T.g; L = [(-.23, -1.0), (.23, -1.0), (.35, -.53), (.22, 1.0), (-.22, 1.0), (-.35, -.53)]; q = T.st('oak#8a7252'); a, b = [A3(x, 0, z) for x, z in L], [A3(x * .82, .07, z * .92) for x, z in L]; V = np.array(a + b + [A3(0, .085, 0), A3(0, 0, 0)]); F = []
    for j in range(6): e = (j + 1) % 6; F += [(j, j + 6, e), (e, j + 6, e + 6), (j + 6, 12, e + 6), (j, e, 13)]
    T.add(outward(V, F, np.column_stack([V[:, 2], V[:, 0]])), q); T.add(slab((0, .078, .0), (.07, .02, 1.3)), T.st('brass')); T.add(slab((0, .078, -.36), (.36, .02, .07)), T.st('brass'))

@way(1100, 512)
def way_grave(T):
    """a fresh mound with a board at its head and a bowl at its foot; its head is at -z"""
    g = T.g; V, F, U = dome(1., .34, 14, 4); V = V * (.52, 1, 1.05); T.add(wob((V, F, None), g, .02, 5), T.st('mud#4c3e30')); [T.add(rough((math.cos(a) * .55, .04, math.sin(a) * 1.08), g.uniform(.09, .16), g, 0, .25), T.st('granite#66625a')) for a in np.arange(15) / 15 * TAU]; T.add(plank((0, -.1, -1.02), (.03, .95, -1.06), .34, .05, g, (0, 0, 1), .04), T.st('oak#74624a')); T.add(plank((-.26, .70, -1.0), (.28, .68, -1.0), .11, .04, g, (0, 0, 1), .03, seg=1), T.st('oak#6a5842')); T.add(put(lathe([(.06, 0), (.15, .02), (.17, .08), (.15, .07), (.05, .03), (0, .03)], 10), (.18, .10, .98)), T.st('pot#6a5a48')); T.add(put(lump((.13, .10, .13), g, (0, 0, 0), .1, 1), (-.02, .98, -1.06)), T.st('wool#4a4640'))
    [T.add(rough((x, y, z), .06, g, 0, .3), T.st('mud#3c3026')) for x, y, z in g.normal(0, .3, (9, 3)) * (1, 0, 2) + (0, .06, .2)]

@way(900, 384)
def way_mat(T):
    """where a door ought to be: a mat, a boot scraper, a bell pull on its post"""
    g = T.g; T.add(slab((0, 0, 0), (1.15, .035, .66), (0, 2, 0)), T.st('rope#7a6646')); [T.add(slab((0, .034, z), (1.0, .008, .05), (0, 2, 0)), T.st('rope#4a3a28')) for z in (-.22, .22)]; T.straw((-.55, .02, 0), (-1, .1, 0), 14, .10, .012, T.st('straw')); T.straw((.55, .02, 0), (1, .1, 0), 14, .10, .012, T.st('straw')); T.add(cube((.92, -.05, -.05), (.12, 1.50, .12), g, .006, .015), T.st(WOOD)); T.add(slab((.92, 1.44, -.05), (.24, .04, .24)), T.st(WOOD)); T.add(put(lathe([(0, 0), (.02, 0), (.05, -.03), (.085, -.14), (.10, -.16), (.085, -.16), (0, -.05)], 9), (.92, 1.36, .13)), T.st('brass')); T.add(tube([(.92, 1.42, .0), (.92, 1.40, .13)], .012, 4), T.st(IRON)); T.rope([(.92, 1.33, .13), (.93, 1.05, .14), (.92, .85, .13)], .012, stuff=T.st('rope')); T.add(put(tube(ring((0, 0, 0), .05, 8), .014, 4, False), (.92, .80, .13), (90, 0, 0)), T.st('brass')); [T.add(slab((-.80 + s * .12, 0, .05), (.03, .24, .04)), T.st(IRON)) for s in (-1, 1)]; T.add(slab((-.80, .16, .05), (.26, .05, .012)), T.st(IRON)); T.add(cube((.92, 1.02, .02), (.22, .15, .02), g, .003, .008), T.st('script'))

@way(420, 256)
def way_noose(T):
    """a good rope with a knot in it: y 0 is where it hangs from, the head goes in at y -.72"""
    g = T.g; q = T.st('rope#8a744c'); T.add(tube([(0, 0, 0), (.004, -.22, 0), (0, -.46, 0)], .021, 6), q); T.add(tube([(0, -.40, 0), (0, -.43, 0), (0, -.55, 0), (0, -.58, 0)], [.03, .045, .045, .03], 7), q); T.add(tube(spline([(0, -.56, 0), (.10, -.64, .01), (.13, -.76, .01), (.06, -.86, 0), (-.06, -.86, 0), (-.13, -.76, -.01), (-.10, -.64, -.01), (0, -.56, 0)], 2), .020, 5), q); T.straw((0, 0, 0), (0, 1, 0), 6, .07, .01, T.st('straw'))
