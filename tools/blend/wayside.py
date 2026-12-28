"""What stands by the road and is the whole idea of a wayside (docs/WAYSIDES.md): the box that eats letters, a wall with nothing behind it, a table laid for thirteen, an eye that counts what moves. bash tools/blend/make.sh build wayside way_postbox ...
Every one looks along +z and stands on y 0. What turns, falls, opens or is carried is a model of its own, with its hinge in the middle: way_wall falls round its foot, way_eyelid round the middle of the ball, way_leaf round its hinge."""
from quickplace import *
from quicksmall import *
from quickparts import *
from quickwalls import *
from quickthing import *
def way(tris=900, out=384, **k):
    """One model. None of them is made coarser with distance (keeps): one stands beside these things and looks at them, and a boat thinned to a half has no side left."""
    def told(f):
        def g(T): f(T); T.r['keeps'] = (1., 1.); [weld(p) for p in T.P]
        g.__name__ = f.__name__; thing(f.__name__, tris=tris, out=out, **k)(g); return f
    return told
def weld(p):
    """Whatever goes round and has no picture of its own has no seam either: points that lie on each other are one point, and the light goes over it."""
    if p.get('U') is not None or p.get('like') is not None or p.get('fine') is not None or not len(p['V']): return
    V, F = np.asarray(p['V'], float), np.asarray(p['F']); _, a, b = np.unique(np.round(V * 5000).astype(int), axis=0, return_index=True, return_inverse=True); p['V'], p['F'] = V[a], np.asarray(b).reshape(-1)[F]
def round_(P, n=14): V, F, _ = lathe(P, n); return V, F, None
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
    g = T.g; q = T.st('iron#5c1e18', rough=.66, metal=.12); b = T.st('blackiron#1e1c1e'); n = 16; T.add(round_([(.44, 0), (.45, .10), (.40, .16), (.36, .20), (.345, .90), (.35, 1.46), (.40, 1.50), (.42, 1.56)], n), q); T.add(round_([(.45, 1.55), (.46, 1.61), (.40, 1.70), (.24, 1.79), (.07, 1.82), (.07, 1.86), (.10, 1.90), (.06, 1.96), (0, 1.97)], n), b)
    T.add(round_([(.455, .08), (.455, .13)], n), b); T.add(round_([(.372, .86), (.372, .92)], n), b)
    # the mouth stands out from the box: dark behind, a lip above and below, teeth in both
    R = .405; m = [(math.sin(a) * R, math.cos(a) * R) for a in np.linspace(-.62, .62, 9)]; lo = lambda x: 1.14 - .03 * (1 - (x / .24) ** 2)
    T.add(tube([(x, 1.365, z) for x, z in m], .042, 6), b); T.add(tube([(x, lo(x) - .01, z) for x, z in m], .042, 6), b); [T.add(tube([(x, 1.12, z), (x, 1.37, z)], .040, 6), b) for x, z in (m[0], m[-1])]; P = np.array([(x, y, z * .985) for y in (1.12, 1.36) for x, z in m]); F = grid(None, 8, 1); k = np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]]); T.add((P, F if k[2] > 0 else F[:, ::-1], None), T.st('pit'))
    [T.add(thorn((x * 1.03, 1.345, z * 1.03), (0, -1, .10), .125 if i % 2 else .085, .028), T.st('tooth')) for i, (x, z) in enumerate((math.sin(a) * R, math.cos(a) * R) for a in np.linspace(-.50, .50, 7))]; [T.add(thorn((x * 1.03, 1.12, z * 1.03), (0, 1, .10), .11 if i % 2 else .075, .028), T.st('tooth')) for i, (x, z) in enumerate((math.sin(a) * R, math.cos(a) * R) for a in np.linspace(-.42, .42, 6))]
    T.add(slab((0, .98, .352), (.20, .11, .02)), T.st('script')); T.add(slab((0, .42, .345), (.34, .42, .03)), T.st('iron#4a1712', rough=.7, metal=.1)); rivets(T, [((s * .14, y, .362), (90, 0, 0)) for s in (-1, 1) for y in (.46, .80)]); T.add(put(tube(ring((0, 0, 0), .05, 8), .012, 4, False), (.10, .60, .37), (90, 0, 0)), b)
    T.add(slab((.06, 1.21, .43), (.22, .012, .20), (24, 14, 6)), T.st('paper#c8baa0')); T.spot((0, 1.05, .38), .20, rgb('#2a0a08'), .8, .35); T.spot((.05, .95, .36), .10, rgb('#2a0a08'), .8, .3, (.06, .66, .36))
    for a, y, r in zip(g.uniform(0, TAU, 26), g.choice([.02, .15, .84, .94, 1.47, 1.54], 26), g.uniform(.03, .085, 26)): T.spot((math.sin(a) * .40, y, math.cos(a) * .40), r, rgb('#1c1614' if g.uniform() < .6 else '#4a2a1a'), .9, .8)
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
    T.add(cube((-.72, 0, -.45), (.20, 3.15, .20), g, .012, .03), q); T.add(cube((-.03, 3.0, -.046), (.17, .17, 1.92), g, .012, .03, (0, 59.6, 0)), q); T.add(plank((-.72, 2.28, -.45), (-.12, 3.08, -.10), .12, .11, g, (.5, 0, -.86), seg=1), q)          # the beam lies on the post and passes over the hook
    x, z = .56, .30; T.add(put(tube(ring((0, 0, 0), .05, 8), .016, 4, False), (x, 2.99, z), (90, 0, 0)), i); T.add(tube(spline([(x, 2.95, z), (x, 2.84, z), (x + .06, 2.76, z), (x + .10, 2.83, z)], 2), .015, 5), i)
    [T.add(slab((.55 + j * 0, .33 - j * .165, .84 + j * .26), (.7, .06, .26)), k) for j in range(2)]; [T.add(plank((x_, .0, 1.30), (x_, .46, .66), .10, .05, g, (1, 0, 0), seg=1), q) for x_ in (.22, .88)]; T.lit((-.72, 2.0, -.2), '#ffb468', 0, 0)
    T.add(slab((-.72, 1.35, -.34), (.17, .24, .02), (0, 0, 3)), T.st('script')); T.spot((.55, .56, .3), .22, rgb('#241410'), .7, .4)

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

@way(4200, 768)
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
    g = T.g; q = T.st('panel#452e20'); [T.add(slab((s * .21, 0, z), (.055, h, .055)), q) for s in (-1, 1) for z, h in ((-.21, 1.28), (.20, .46))]; T.add(cube((0, .43, 0), (.50, .06, .48), g, .004, .015), q); T.add(cube((0, .485, .01), (.42, .035, .40), g, .006, .015), T.st('brocade#7a2c2e')); [T.add(slab((0, y, -.215), (.42, b, .035)), q) for y, b in ((.62, .07), (1.10, .10))]; [T.add(slab((x, .66, -.215), (.05, .46, .025)), q) for x in (-.11, 0, .11)]; [T.add(put(lathe([(.035, 0), (.045, .03), (.02, .06), (.03, .09), (0, .12)], 6), (s * .21, 1.27, -.21)), q) for s in (-1, 1)]; T.add(slab((0, .20, .20), (.40, .035, .03)), q); T.add(slab((0, .20, -.21), (.40, .035, .03)), q); [T.spot(p, .06, rgb('#7a5a40'), .7, .5) for p in ((.12, .46, .24), (-.14, .46, .24), (.21, 1.33, -.21), (-.21, 1.33, -.21), (0, 1.18, -.20))]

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
    g = T.g; q = T.st('wool#3a3430'); hem = lambda a, i: 1 + (.17 if i < 2 else .11 if i < 4 else .03) * math.cos(6 * a + .4); V, F, U = tube([(0, .02, .0), (0, .35, .01), (0, .70, .0), (0, .98, .0), (0, 1.12, .0), (0, 1.21, .0), (0, 1.27, .0), (0, 1.32, .0)], [.32, .27, .215, .205, .225, .20, .11, .06], 24, flat=.42, shape=hem); T.add((V, F, None), q)
    for s in (-1, 1):          # a sleeve grows out of the shoulder, hangs close, and is dark inside
        V, F, _ = tube(spline([(s * .10, 1.245, 0), (s * .175, 1.215, 0), (s * .235, 1.10, .008), (s * .262, .86, .025), (s * .250, .60, .045)], 2), np.interp(np.linspace(0, 1, 9), [0, .25, .5, .75, 1], [.045, .080, .082, .070, .062]), 9, flat=.82); T.add((V, F, None), q); T.add(tube([(s * .251, .665, .040), (s * .249, .585, .046)], .073, 9), T.st('hide#4a3a2e')); T.add(put(dome(.056, .012, 9, 1), (s * .249, .583, .046), (180, 0, 0)), T.st('pit'))
    T.add(put(round_([(.12, 0), (.155, .04), (.10, .10)], 12), (0, 1.235, .0), (0, 0, 0), (1, 1, .7)), T.st('fur#2a221c')); T.add(slab((0, .20, .108), (.045, 1.0, .02), (-3, 0, 0)), T.st('hide#4a3a2e')); [T.add(put(dome(.022, .015, 6, 1), (.045, y, .128 - y * .014), (90, 0, 0)), T.st('brass')) for y in (.55, .72, .89, 1.06)]; [T.add(slab((s * .13, .50, .098), (.10, .05, .02), (-4, 0, 0)), q) for s in (-1, 1)]; T.add(put(tube(ring((0, 0, 0), .035, 7), .010, 4, False), (0, 1.35, 0), (0, 0, 90)), T.st('rope'))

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
    g = T.g; R = 1.16; V, F, U = lump(R, g, (0, 0, 0), .004, 4); T.add((V, F, None), T.st("nail#cfc6ac", rough=.14)); P = lambda a, b, k=1.: (math.cos(a) * math.sin(b) * R * k, math.cos(b) * R * k, math.sin(a) * math.sin(b) * R * k)
    [T.spot(P(a, 1.62), .30, rgb('#8a7a3c'), .45, .2) for a in np.arange(14) / 14 * TAU]
    for k in range(17):          # veins: from the back up towards the ring, and they part on the way
        a = k / 17 * TAU + g.normal(0, .08); b0, b1, b2 = 1.75, g.uniform(1.10, 1.25), g.uniform(.62, .82); m = P(a + g.normal(0, .10), b1); T.spot(P(a, b0), .026, rgb('#7e140e'), .85, .15, m); [T.spot(m, .016, rgb('#98201a'), .8, .15, P(a + s * g.uniform(.10, .22), b2 + g.uniform(-.08, .1))) for s in (-1, 1)]
    T.spot((0, R, 0), .62, rgb('#241c10'), .96, .12); T.spot((0, R, 0), .54, rgb('#b8741a'), .97, .12); [T.spot(P(a, .10), .018, rgb('#5a2408'), .7, .12, P(a, .42)) for a in np.arange(18) / 18 * TAU]; T.spot((0, R, 0), .34, rgb('#6e2c0c'), .9, .12); T.spot((0, R, 0), .23, rgb('#030202'), 1., .06)
@way(700, 512)
def way_eyelid(T):
    """half of what closes over it: a quarter of a shell, from the ground at +z up to the middle; it turns round the line along x"""
    g = T.g; R = 1.26; nu, nv = 16, 13; V = []
    for j in range(nv + 1):
        b = j / nv * math.pi / 2
        for i in range(nu + 1): a = i / nu * math.pi; k = R * (1 + .030 * math.sin(b * 15 + .5 * math.sin(a * 2)) * math.sin(a) + .012 * math.sin(a * 4 + j)); V.append((math.cos(a) * k, math.sin(a) * math.sin(b) * k, math.sin(a) * math.cos(b) * k))
    V = np.array(V); F = grid(None, nu, nv); m = np.cross(V[F[70, 1]] - V[F[70, 0]], V[F[70, 2]] - V[F[70, 0]]); F = F if m @ V[F[70, 0]] > 0 else F[:, ::-1]; T.add((V, F, None), T.st('skin#5c3c36', rough=.5)); T.add((V * .955, F[:, ::-1], None), T.st('meat#6a2a2e')); T.add(tube([(math.cos(a) * R, math.sin(a) * R * .995, 0.0) for a in np.linspace(.04, math.pi - .04, 17)], .075, 6), T.st('meat#8a3634', rough=.14)); [T.add(thorn((math.cos(a) * R * 1.02, math.sin(a) * R * 1.02, .03), (math.cos(a) * .6, math.sin(a) * .9, -.75), .30 + .16 * math.sin(a), .030), T.st('horn#221c18')) for a in np.linspace(.35, math.pi - .35, 11)]
    P = lambda a, b: (math.cos(a) * R, math.sin(a) * math.sin(b) * R, math.sin(a) * math.cos(b) * R); [T.spot(P(a, .15), .020, rgb('#5a2430'), .7, .4, P(a + g.normal(0, .14), g.uniform(.7, 1.1))) for a in np.linspace(.3, 2.8, 12)]; [T.spot(P(a, 1.45), .10, rgb('#7e2a26'), .7, .16) for a in np.linspace(.2, 2.95, 14)]

@way(1100, 512)
def way_frame(T):
    """the frame of a front door and its step; the leaf is a model of its own"""
    g = T.g; q = T.st('beam#6a5440'); [T.add(cube((s * .60, 0, 0), (.17, 2.18, .24), g, .010, .025), q) for s in (-1, 1)]; T.add(cube((0, 2.16, 0), (1.56, .19, .28), g, .012, .03), q); T.add(cube((0, -.02, .10), (1.36, .12, .52), g, .015, .03), T.st('limestone')); T.add(plank((-.86, 2.40, .16), (.86, 2.40, .16), .40, .05, g, (0, .85, .5), .04), T.st('shingle')); [T.add(plank((s * .60, 1.95, .12), (s * .60, 2.34, .34), .07, .07, g, (1, 0, 0), seg=1), q) for s in (-1, 1)]; T.add(slab((.60, 1.42, .125), (.10, .15, .02)), T.st('brass')); T.add(put(lathe([(.02, 0), (.06, -.05), (.075, -.10), (.06, -.10)], 7), (-.60, 1.75, .20)), T.st('bronze')); T.spot((-.6, .9, .12), .3, rgb('#1a1412'), .8, .9); T.spot((.2, 2.25, .15), .4, rgb('#1a1412'), .8, .9)
@way(700, 384)
def way_leaf(T):
    """the door itself: its hinge is at x 0, it reaches to +x"""
    leaf(T)
def leaf(T):
    g = T.g; m = T.mark(); [T.add(plank((x, .10, 0), (x, 2.14, 0), .245, .055, g, (0, 0, 1), 0, .002, 1), T.st(c)) for x, c in zip((.145, .390, .635, .880), ('oak#5a7264', 'oak#4e665a', 'oak#648070', 'oak#547060'))]; [(T.add(slab((.50, y, s * .034), (.96, .11, .022)), T.st(WOOD)), T.add(slab((.32, y + .028, s * .050), (.62, .055, .012)), T.st(IRON))) for y in (.34, 1.72) for s in (-1, 1)]; T.add(put(tube(ring((0, 0, 0), .075, 9), .017, 5, False), (.52, 1.40, .075), (90, 0, 0)), T.st('brass')); skull(T, (.52, 1.53, .06), .055, T.st('brass'), 0, 0, False); [T.add(put(lathe([(.02, 0), (.05, .03), (.04, .07), (0, .08)], 7), (.90, 1.02, s * .015), (90 * s, 0, 0)), T.st('brass')) for s in (-1, 1)]; T.spot((.3, .3, 0), .35, rgb('#17110e'), .85, .9); return m
@way(900, 384)
def way_pack(T):
    """the same door as a man carries it: y 0 is his shoulders, the door hangs behind them (its face to -z), a rope over each shoulder comes down to where his fists are"""
    m = leaf(T); T.shift(m, (.50, -1.32, -.20), (0, 180, 0)); q = T.st('rope#8a744c'); [T.rope([(s * .20, .22, -.24), (s * .19, .13, -.06), (s * .17, .09, .06), (s * .16, -.04, .17), (s * .15, -.22, .22), (s * .15, -.30, .23)], .022, stuff=q) for s in (-1, 1)]; T.rope([(-.52, -.62, -.25), (0, -.62, -.27), (.52, -.62, -.25)], .022, stuff=q)

@way(2400, 640)
def way_cart(T):
    """a carter's cart with everything a house had in it; the axle at y .52 has no wheels: they are way_wheel"""
    g = T.g; q = T.st('beam#5e4c3a'); [T.add(plank((-.62, .72, z), (.62, .72, z), .30, .05, g, (0, 1, 0), .03, seg=1), T.st(c)) for z, c in zip(np.linspace(-1.05, .95, 7), ('oak#6a5844', 'oak#5c4c3a', 'oak#72604a', 'oak#64523e', 'oak#6e5c46', 'oak#5a4a38', 'oak#685640'))]; [T.add(plank((s * .66, y, -1.2), (s * .66, y, 1.12), .17, .045, g, (s, 0, 0), .06), T.st('oak#665440')) for s in (-1, 1) for y in (.84, 1.05)]; [T.add(slab((s * .70, .66, z), (.06, .56, .07)), q) for s in (-1, 1) for z in (-1.05, 0, .95)]; [T.add(plank((-.62, y, -1.2), (.62, y, -1.2), .17, .045, g, (0, 0, -1), .04), T.st('oak#665440')) for y in (.84, 1.05)]; T.add(tube([(-.86, .52, 0), (.86, .52, 0)], .05, 7), T.st(IRON)); [T.add(cube((s * .45, .54, 0), (.12, .17, .5), g), q) for s in (-1, 1)]; [T.add(plank((s * .44, .70, .9), (s * .40, .84, 2.35), .09, .08, g, (0, 1, 0), .02, .01, 2), q) for s in (-1, 1)]; T.add(plank((-.44, .84, 2.28), (.44, .84, 2.28), .06, .06, g, (0, 1, 0), seg=1), q)
    T.add(wob(put(tube([(0, 0, -.85), (0, .02, -.3), (0, .0, .25)], [.36, .46, .34], 9, flat=.8), (.05, 1.12, 0)), g, .05), T.st('canvas#8a7a5c')); T.small('chest', (-.22, .75, .55), 8, .62); T.small('barrel', (.34, .75, .62), 0, .55, lying=0); T.add(put(lathe([(.13, 0), (.14, .05), (.12, .36), (.15, .40)], 8), (-.32, 1.38, -.5), (60, 20, 0)), T.st('copper')); [T.add(slab((x, 1.34 + k * .1, -.15), (.05, .5, .05), (14, 0, r)), T.st('panel')) for k, (x, r) in enumerate(((-.16, 12), (.20, 6), (.24, -80)))]; [T.rope([(-.68, 1.02, z)] + [(.05 + math.cos(a) * (rr + .025), 1.13 + math.sin(a) * (rr + .025), z) for a in np.linspace(2.75, .40, 7)] + [(.68, 1.02, z)], .018, stuff=T.st('rope')) for z, rr in ((-.36, .45), (.04, .39))]
    T.add(cube((.58, .56, -1.32), (.14, .20, .14), g), T.st(IRON)); T.lit((.58, .66, -1.32), '#ffb060', 0, 0)
@way(700, 384)
def way_wheel(T): T.wheel((0, 0, 0), .54, 'beam#6a5640', 'blackiron', 8, False, 90)

@way(2900, 640)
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
    g = T.g; [T.add(cube((math.cos(a) * 1.12, 0, math.sin(a) * 1.12), (.40, .50, .62), g, .015, .03, (0, -math.degrees(a), 0)), T.st(g.choice(['granite#5e5c56', 'granite#54524e', 'limestone#7a725e']))) for a in np.arange(13) / 13 * TAU]; T.add(round_([(1.36, .46), (1.34, .54), (1.22, .56), (1.18, .48), (1.02, .46), (1.0, .60), (0, .62)], 26), T.st('stone#7c766a')); T.add(tube([(0, .5, 0), (0, .63, 0), (0, 1.2, 0), (0, 1.62, 0)], .09, 8), T.st('beam#5a4836'))
    T.add(cube((0, .36, 1.42), (.34, .10, .50), g, .008, .02, (12, 0, 0)), T.st('stone#6a645a')); T.add(tube([(0, 0, 1.92), (0, .02, 1.92), (0, .38, 1.92), (0, .42, 1.92)], [.24, .27, .31, .33], 11, cap=False), T.st('oak#6a563e')); T.add(put(dome(.27, .10, 10, 2), (0, .30, 1.92)), T.st('meat#6a2428')); [T.add(put(tube(ring((0, 0, 0), r, 11), .018, 4, False), (0, y, 1.92)), T.st('blackiron')) for r, y in ((.29, .10), (.325, .34))]
    [T.add(cube((x, 0, z), (.30, .44, .24), g, .02, .06), T.st('sack')) for x, z in ((.55, 1.75), (.86, 1.60))]; [T.spot((math.sin(a) * g.uniform(1.06, 1.14), .47, math.cos(a) * g.uniform(1.06, 1.14)), g.uniform(.07, .11), rgb('#2c0606'), .97, .16) for a in np.linspace(-1.5, 1.7, 26)]; [T.spot((g.normal(0, .03), .47, z), g.uniform(.09, .12), rgb('#2c0606'), .97, .16) for z in np.arange(1.2, 1.7, .07)]; [T.spot((math.sin(a) * .97, .60, math.cos(a) * .97), g.uniform(.05, .13), rgb('#380a08'), .9, .3) for a in g.uniform(-2, 2, 16)]; bone_(T, (-.4, .05, 1.62), (-.72, .05, 1.52), .035); skull(T, (-.55, .11, 1.86), .12, None, -30, 10)
@way(1400, 512)
def way_stone(T):
    """the upper stone, r 1.0, with a hopper in its middle, furrows on its rim and two bars to push; y 0 is its underside"""
    g = T.g; T.add(tube([(0, 0, 0), (0, .02, 0), (0, .34, 0), (0, .38, 0)], [.93, .98, .98, .92], 26, shape=lambda a, i: 1 + .012 * math.cos(13 * a))[:2] + (None,), T.st('stone#77726a')); [T.add(slab((math.cos(a) * .65, .372, math.sin(a) * .65), (.50, .013, .040), (0, -math.degrees(a) + 14, 0)), T.st('stone#1e0c0a')) for a in np.arange(12) / 12 * TAU]; [T.spot((math.cos(a) * r_, .38, math.sin(a) * r_), g.uniform(.05, .12), rgb('#340a08'), .85, .35) for a, r_ in zip(g.uniform(0, TAU, 18), g.uniform(.45, .92, 18))]; T.add(lathe([(.16, .36), (.34, .68), (.36, .68), (.18, .36)], 10), T.st('oak#6a563e')); T.add(put(dome(.20, .02, 10, 1), (0, .42, 0)), T.st('pit')); [T.add(plank((s * .35, .40, 0), (s * 1.95, .52, 0), .12, .11, g, (0, 1, 0), .02), T.st('beam#5e4a36')) for s in (-1, 1)]; [T.add(cube((s * .62, .36, 0), (.12, .10, .34), g, .004, .01), T.st(IRON)) for s in (-1, 1)]; [T.spot((math.cos(a) * .96, .16, math.sin(a) * .96), .16, rgb('#300808'), .9, .25) for a in (.4, 1.9, 3.6, 5.1)]; [T.add(thorn((math.cos(a) * .93, .05, math.sin(a) * .93), (math.cos(a), -.35, math.sin(a)), .22, .05), T.st('iron#5a5a5e')) for a in np.arange(12) / 12 * TAU]

@way(1500, 512)
def way_boat(T):
    """a boat of oak with a skin inside and out, two benches at the height of a man's seat (z .74 and -.74), an oarlock either side of the front one at z .28, a lamp at its bow"""
    g = T.g; L, W, H = 4.2, 1.40, .60; m = T.mark(); T.boat((0, .0, 0), L, W, H, 'board#5a5046', 'beam#5e4c3a', 0, 0, False, 0, .4); inside = T.st('board#4a4038')
    for p in list(T.P[m:m + 8]):
        if len(p['V']) == 18 and p['U'] is None: V = np.array(p['V'], float); c = V * (.955, 1, .985) + (0, .012, 0); T.add((c, np.asarray(p['F'])[:, ::-1], None), inside)
    n = [p for p in T.P[m:] if len(p['V']) == 18]
    for p in n:                                                              # whatever is a plank looks out of the boat with one skin and into it with the other
        V, F = np.asarray(p['V'], float), np.asarray(p['F']); k = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); out_ = (k[:, 0] * V[F].mean(1)[:, 0]).sum() > 0; p['F'] = F if out_ == (p['stuff'] != inside) else F[:, ::-1]
    [T.add(slab((0, .43, z), (W * .90, .045, .27)), T.st('oak#6e5a44')) for z in (-.74, .74)]; [T.add(plank((x, .115, -1.45), (x, .115, 1.45), .15, .03, g, (0, 1, 0), .05), T.st(c)) for x, c in ((-.24, 'oak#5a4a38'), (-.08, 'oak#64523e'), (.08, 'oak#56462f'), (.24, 'oak#5e4e3a'))]
    for s in (-1, 1): T.add(cube((s * .70, .58, .28), (.07, .06, .22), g, .003, .01), T.st(WOOD)); [T.add(tube([(s * .70, .63, .28 + k), (s * .70, .72, .28 + k)], .014, 5), T.st(IRON)) for k in (-.05, .05)]
    T.add(tube([(0, .25, 1.92), (0, .60, 1.96), (.02, 1.56, 2.02), (.02, 1.62, 2.20)], .030, 6), T.st('pole')); T.add(cube((.02, 1.36, 2.20), (.085, .15, .085), g, .002, .008), T.st('glow#e09040')); [T.add(tube([(.02 + a * .075, 1.34, 2.20 + b * .075), (.02 + a * .075, 1.54, 2.20 + b * .075)], .009, 4), T.st(IRON)) for a in (-1, 1) for b in (-1, 1)]; [T.add(cube((.02, y, 2.20), (.19, .035, .19), g, .003, .01), T.st(IRON)) for y in (1.32, 1.54)]; T.lit((.02, 1.44, 2.20), '#ffb060', 0, 0)
@way(300, 256)
def way_oar(T):
    """an oar: it turns about y 0, x 0, z 0, where the lock is; the fist is at -z, the blade at +z"""
    g = T.g; T.add(tube([(0, 0, -.62), (0, 0, -.45), (0, 0, .2), (0, 0, 1.15)], [.019, .024, .028, .022], 7), T.st('pole#7a664a')); T.add(tube([(0, 0, -.06), (0, 0, .06)], .036, 7), T.st('hide#3a2a20')); T.add(tube([(0, 0, 1.05), (0, 0, 1.22), (0, 0, 1.55), (0, 0, 1.62)], [.03, .075, .085, .070], 8, flat=.2), T.st('oak#6e5a44'))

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
    T.add(outward(V, F, np.column_stack([V[:, 2], V[:, 0]])), q); T.add(slab((0, .078, .0), (.07, .02, 1.3)), T.st(IRON)); T.add(slab((0, .078, -.36), (.36, .02, .07)), T.st(IRON))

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

# ------------------------------------------------------------------------------------------------ what hands hold here, and what one sits on
@way(700, 384)
def way_broom(T):
    """a besom: the right hand is at y 0, the left a forearm lower, the twigs end at y -1.02"""
    g = T.g; T.add(tube([(0, -.78, 0), (.004, -.2, 0), (0, .46, 0)], [.019, .020, .017], 7), T.st('pole#8a7450')); T.add(tube([(0, -.58, 0), (0, -.66, 0), (0, -.84, 0), (0, -.99, 0)], [.03, .062, .105, .135], 9, flat=.75)[:2] + (None,), T.st('straw#7a6236')); T.straw((0, -.66, 0), (0, -1, 0), 90, .37, .014, T.st('straw#a08448')); [T.add(tube([(0, y - .012, 0), (0, y + .012, 0)], r, 8, flat=.8), T.st('rope#4a3a28')) for y, r in ((-.64, .058), (-.70, .080))]; T.spot((0, -1.0, 0), .16, rgb('#3a0c0a'), .7, .5)
@way(260, 256)
def way_rope(T):
    """a metre of rope from z 0 to z 1, hanging a little: it is laid from one place to another and made as long as that is"""
    T.rope([(0, 0, 0), (0, -.045, .25), (0, -.06, .5), (0, -.045, .75), (0, 0, 1)], .020, stuff=T.st('rope#9a8458'))
@way(1500, 256)
def way_chain(T):
    """a metre of chain, the same"""
    links(T, [(0, 0, 0), (0, -.04, .3), (0, -.05, .55), (0, 0, 1)], .062, T.st('rust#7a5a48'), .4)
@way(700, 256)
def way_bonds(T):
    """what somebody is tied up with: three turns round chest and arms, a knot in front, an end that hangs. y 0 is the middle of the chest"""
    g = T.g; q = T.st('rope#a08a5c'); [T.rope([(math.sin(a) * .262, y + .012 * math.sin(a * 2 + k), math.cos(a) * .185 + .01) for a in np.linspace(0, TAU, 13)], .019, stuff=q, k=1) for k, y in enumerate((.02, -.055, -.13))]; T.add(lump((.045, .055, .04), g, (.03, -.055, .215), .1, 1), q); T.rope([(.03, -.07, .23), (.05, -.20, .25), (.03, -.36, .24)], .016, stuff=q); T.straw((.03, -.36, .24), (0, -1, 0), 7, .07, .01, T.st('straw'))
@way(520, 256)
def way_collar(T):
    """a rope that has done its work: round the neck, the knot behind the left ear, and its torn end down the chest. y 0 is the neck"""
    g = T.g; q = T.st('rope#a08a5c'); T.rope([(math.sin(a) * .098, .02 * math.sin(a), math.cos(a) * .105 + .005) for a in np.linspace(0, TAU, 11)], .021, stuff=q, k=1); T.add(tube([(.095, -.02, -.02), (.125, .10, -.03)], [.036, .036], 7), q); T.rope([(.125, .10, -.03), (.165, .06, .04), (.14, -.10, .13), (.09, -.30, .19), (.08, -.52, .20)], .019, stuff=q); T.straw((.08, -.52, .20), (0, -1, 0), 12, .10, .011, T.st('straw'))
@way(520, 384)
def way_seat(T):
    """a round of a log on its end, with an old sack on it: whoever sits by the road sits on this. The seat is at y .48"""
    g = T.g; V, F, _ = tube([(0, -.03, 0), (0, .06, 0), (0, .38, 0), (0, .41, 0)], [.235, .215, .205, .19], 13, shape=lambda a, i: 1 + .05 * math.cos(3 * a + 1) + .03 * math.cos(7 * a)); T.add((V, F, None), T.st('bark')); T.add(put(dome(.187, .012, 13, 1), (0, .405, 0)), T.st('oak#8a7250')); T.add(cube((0, .41, .0), (.36, .055, .33), g, .012, .02, (0, 22, 0)), T.st('sack')); T.add(put(tube([(0, 0, 0), (0, .20, .02)], [.075, .05], 5, flat=.3), (.15, .24, .13), (0, 40, 0)), T.st('sack'))
@way(300, 256)
def way_plate(T):
    """what tells one coat from another: a breastplate no bigger than a hand"""
    g = T.g; V, F, _ = tube([(0, -.12, 0), (0, -.04, .01), (0, .06, .015), (0, .12, .0)], [.055, .10, .125, .09], 10, flat=.45); T.add((V, F, None), T.st('steel#8a8e94')); T.add(tube([(0, -.11, .03), (0, .02, .075), (0, .11, .045)], .010, 4), T.st('brass')); T.add(put(tube(ring((0, 0, 0), .03, 7), .007, 4, False), (0, .15, 0), (90, 0, 0)), T.st('blackiron'))
@way(300, 256)
def way_spur(T):
    """and a spur with a wheel, as big"""
    T.add(tube([(math.sin(a) * .075, .06 + math.cos(a) * .085, 0) for a in np.linspace(-2.3, 2.3, 9)], .013, 5), T.st('brass')); T.add(tube([(0, -.02, 0), (0, -.08, 0)], .011, 5), T.st('brass')); [T.add(thorn((0, -.105, 0), (math.cos(a), math.sin(a), 0), .062, .013), T.st('steel#a0a4aa')) for a in np.arange(9) / 9 * TAU]; T.add(put(tube([(0, -.008, 0), (0, .008, 0)], .022, 8), (0, -.105, 0), (90, 0, 0)), T.st('brass'))
