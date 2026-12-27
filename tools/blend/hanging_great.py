"""The Hanging Ossuary: its large things. The hoist and what is on it, the bell, the chandelier, the swing, the skins, the cradle, the sail, the last coffin. (hanging.py has the words for chains, coffins and shrouds.)"""
from hanging import *
from hanging import BOOK as _SMALL
from crowfield import grid_cloth, sheet
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def ring(R, w, h, n=48, y=0.): return prism([(R * math.cos(a), R * math.sin(a)) for a in np.arange(n) / n * TAU], y - h / 2, y + h / 2)
def felloe(R, r, z, w, n):
    """A ring of timber in the plane x-y, r deep (inwards) and w thick (along z), made of n straight pieces."""
    V, F = [], []; A = np.arange(n) / n * TAU
    for a in A: c, s = math.cos(a), math.sin(a); V += [(c * R, s * R, z - w / 2), (c * R, s * R, z + w / 2), (c * (R - r), s * (R - r), z + w / 2), (c * (R - r), s * (R - r), z - w / 2)]
    for i in range(n):
        for k in range(4): a, b, c, d = i * 4 + k, i * 4 + (k + 1) % 4, (i + 1) % n * 4 + (k + 1) % 4, (i + 1) % n * 4 + k; F += [(a, b, c), (a, c, d)]
    F = np.array(F); V = np.array(V, float); return V, F[:, ::-1], None
def folds(m, k, top, n=9):
    """Pleats into a turned skirt: deep at the hem, gone at the waist."""
    V = m[0].copy(); a = np.arctan2(V[:, 2], V[:, 0]); y0 = V[:, 1].min(); w = np.clip((top - V[:, 1]) / (top - y0), 0, 1) ** .8 * k * (np.cos(a * n + 1.3 * np.sin(a * 2)) + .4 * np.cos(a * (n + 4) + 1)); V[:, 0] += np.cos(a) * w; V[:, 2] += np.sin(a) * w; return V, m[1], m[2]
def pin(T, p, d, r=.05, l=.10, stuff='nightiron'): d = unit(np.asarray(d, float)); p = np.asarray(p, float); T.add(tube([p, p + d * l * .7, p + d * l], [r, r, r * .55], 6), stuff)


# ------------------------------------------------------------------------------------------------ the hoist
@make
def v_oss_wheel():
    """Eight metres: a wheel to walk in, as they had for building steeples. It went on turning when there was nobody left to walk. The hub is the middle of it, its axle goes along z."""
    T = Thing('v_oss_wheel', 201, sat=.95, light=1.12, blood=.18, S=1024, out=1024, scale=1.5, keeps=(.55, .3)); g = T.g; R = 4.0
    for z in (-.62, .62):
        T.add(felloe(R, .30, z, .15, 32), 'gallow'); T.add(felloe(R - .92, .20, z, .12, 24), 'planks')
        for k in range(8): a = k / 8 * TAU + .1; c, s = math.cos(a), math.sin(a); T.beam((c * .42, s * .42, z), (c * (R - .12), s * (R - .12), z), .20, .13, 'gallow', seg=1.3, bow=.004)
        for k in range(8): a = (k + .5) / 8 * TAU + .1; p = lambda t, q: V3(math.cos(t) * q, math.sin(t) * q, z * .98); T.beam(p(a - .30, R - .22), p(a + .30, R - 1.0), .12, .09, 'planks', seg=9); T.beam(p(a + .30, R - .22), p(a - .30, R - 1.0), .12, .09, 'grey', seg=9)
        for k in range(16): a = k / 16 * TAU; pin(T, (math.cos(a) * (R - .15), math.sin(a) * (R - .15), z + math.copysign(.07, z)), (0, 0, z), .055, .07)
        T.add(felloe(.62, .30, z, .22, 12), 'nightiron')
    n = 40                                                                       # the treads, worn hollow where they walked, one in nine gone
    for k in range(n):
        if k % 9 == 5: continue
        a = (k + .5) / n * TAU; c, s = math.cos(a), math.sin(a); u = V3(c, s, 0) * (R - .05); T.add(board(u + [0, 0, -.72], u + [g.normal(0, .02), g.normal(0, .02), .72], .46, .05, g, unit(u), ragged=.05), ('planks', 'grey', 'pine', 'limed', 'gallow')[k % 5])
    T.add(lathe([(.001, -1.75), (.20, -1.75), (.22, -1.66), (.22, -.9), (.36, -.86), (.36, .86), (.22, .9), (.22, 1.66), (.20, 1.75), (.001, 1.75)], 12), 'gallow', rot=(90, 0, 0)); [T.add(felloe(.28, .10, z, .12, 12), 'nightiron') for z in (-1.35, 1.35)]
    # those who were tied to it to make it heavier on one side: it turns better so
    for k, (a, q, st) in enumerate(((.42, 2.35, 'linen2'), (1.92, 2.3, 'cere'), (3.05, 2.4, 'linen2'), (4.35, 2.3, 'cere'), (5.42, 2.35, 'linen2'))):
        c, s = math.cos(a), math.sin(a); d = V3(-s, c, 0); m = V3(c, s, 0) * q; wrapped(T, m - d * .95 + [0, 0, .74], m + d * .98 + [0, 0, .80], .20, st, seed=k + 3, tris=300, ties=4, bend=.05); skull(T, m + d * .86 + [0, 0, .93], .115, (-90 + math.degrees(a) * 0, 0, math.degrees(a)), stuff='obone', tris=170)
    for k in range(12): a = (k + .5) / 12 * TAU; skull(T, V3(math.cos(a) * (R - .16), math.sin(a) * (R - .16), .78), .135, (0, 0, math.degrees(a) - 90), stuff='obone', tris=150, jaw=0)
    T.rope([(math.cos(a) * (R + .01), math.sin(a) * (R + .01), g.normal(0, .02)) for a in np.linspace(0, TAU, 41)], .065, stuff='hemp', k=1, n=6); T.spot((-1.6, 1.8, .7), .5, BLOOD, .7, .4, (-1.4, .9, .7)); return T
@make
def v_oss_hoist():
    """What the wheel hangs in: two trestles on four beams that come out from under the floor, stays up into the dark, a walk for whoever greases the axle. The hub sits at y 1.4."""
    T = Thing('v_oss_hoist', 202, sat=.92, light=1.08, blood=.12, S=1024, out=512, scale=2., keeps=(.5, .25)); g = T.g; H = 1.4
    for z in (-1.35, 1.35):
        T.beam((-4.9, -.42, z), (4.9, -.42, z), .32, .30, 'gallow', seg=1.2, bow=.004, split=.5); [T.beam((s * 2.7, -.34, z), (s * .20, H + .1, z), .28, .26, 'gallow', seg=.9, bow=.004) for s in (-1, 1)]; T.beam((0, -.4, z), (0, 6.3, z), .30, .28, 'gallow', seg=1.1, bow=.004, split=.4); [T.beam((s * 1.45, .42, z), (s * -1.45, .42, z), .20, .18, 'planks', seg=2) for s in (1,)]; [T.beam((0, 4.3, z), (s * 2.6, 6.2, z), .20, .18, 'planks', seg=1.2) for s in (-1, 1)]
        T.add(prism([(-.34, -.18), (.34, -.18), (.34, .18), (-.34, .18)], H - .32, H - .20, .02, .02), 'nightiron', (0, 0, z)); T.add(put(felloe(.36, .10, 0, .24, 12), (0, H, z)), 'nightiron'); [lashing(T, (0, y, z), UP, (.20, .19), 5, .026) for y in (4.28, .5)]; chain(T, [(0, 6.2, z), (0, 15, z)], .46, .24, .040, n=6)
        for s in (-1, 1): chain(T, [(s * 4.7, -.3, z), (s * .3, 6.1, z)], .42, .21, .034, n=6)
    for x in (-2.6, 0, 2.6): T.beam((x, 6.22, -1.6), (x, 6.22, 1.6), .22, .22, 'gallow', seg=1.4)
    T.beam((-3.1, 6.42, 0), (3.1, 6.42, 0), .26, .28, 'gallow', seg=1.2)
    for x in (-3.0, 3.0): T.beam((x, -.60, -1.7), (x, -.60, 7.2), .34, .30, 'gallow', seg=1.4, bow=.004, split=.4)
    for i in range(17): x = -2.55 + i * .32; T.add(board((x, -.22, 1.55), (x + g.normal(0, .02), -.23, 2.75 + g.uniform(-.1, .1)), .29, .05, g, (0, 1, 0), ragged=.06), ('planks', 'grey', 'pine', 'limed', 'tarred')[i % 5])
    for x in (-2.5, 2.5): T.beam((x, -.3, 2.6), (x, .85, 2.62), .10, .10, 'gallow')
    T.rope(sag((-2.5, .78, 2.62), (2.5, .78, 2.62), .22), .026, stuff='hemp', k=1, n=5); skull(T, (0, 6.75, .0), .24, (14, 0, 0), stuff='obone', tris=420); [tallow(T, (x, 6.55, .05), .05, h) for x, h in ((-.42, .30), (.40, .22), (.72, .36))]
    arm(T, (.22, H + .5, 1.55), (.3, -.7, .6), 0, .5, 'pallor'); T.spot((0, H, 1.6), .45, (.02, .018, .02), .8, .35, (0, .3, 1.6)); T.spot((.3, H + .3, 1.5), .22, BLOOD, .8, .4, (.3, .3, 1.5)); return T
@make
def v_oss_weight():
    """The counterweight: a hundred of them, tied. Heads up and heads down by turns, because it packs better. y = 0 is where the rope takes hold; it hangs down from there."""
    T = Thing('v_oss_weight', 203, sat=.92, light=1.05, blood=.4, S=1024, out=1024, scale=1.6, keeps=(.5, .25)); g = T.g; k = 0
    for lay, (y, n, R) in enumerate(((-2.35, 9, .70), (-3.95, 11, .86), (-5.45, 9, .66))):
        for i in range(n):
            a = (i + .5 * (lay % 2)) / n * TAU + g.normal(0, .08); up = (i + lay) % 2; r = R * g.uniform(.88, 1.06); c, s = math.cos(a), math.sin(a); f = V3(c * r * .92, y - .92, s * r * .92); h = V3(c * r * 1.04, y + .90, s * r * 1.04) + g.normal(0, .06, 3); a_, b_ = (f, h) if up else (h, f); st = ('linen2', 'cere', 'cere', 'linen2', 'burlap')[k % 5]; wrapped(T, a_, b_, .215, st, seed=k, tris=150, ties=1, bend=g.uniform(-.05, .06)); k += 1
            if i % 3 == 0: p = b_ + (a_ - b_) * .08 + V3(c, 0, s) * .12; skull(T, p, .115, (0 if up else 180, math.degrees(math.atan2(c, s)), g.uniform(-15, 15)), stuff='obone', tris=110, jaw=0)
            if i % 5 == 1: p = b_ + (a_ - b_) * g.uniform(.25, .4) + V3(c, 0, s) * .15; arm(T, p, (c, -.9, s), g.uniform(0, 300), .56, 'pallor')
    T.add(lump((.52, 2.2, .52), g, (0, -3.95, 0), .1, 2), 'pit')
    for y, r in ((-1.75, .74), (-2.75, .94), (-3.6, 1.10), (-4.5, 1.08), (-5.5, .86)): chain(T, [(math.cos(a) * r, y + .05 * math.sin(a * 3), math.sin(a) * r) for a in np.linspace(0, TAU, 17)], .25, .13, .022, n=6)
    for a in (.4, 1.97, 3.54, 5.1): c, s = math.cos(a), math.sin(a); T.rope([(0, -.12, 0), (c * .44, -.9, s * .44), (c * .86, -1.75, s * .86), (c * 1.10, -2.9, s * 1.10), (c * 1.14, -4.0, s * 1.14), (c * .98, -5.4, s * .98), (c * .40, -6.5, s * .40), (0, -6.62, 0)], .036, stuff='hemp', k=1, n=5)
    T.add(tube([(.16 * math.cos(a), -.06 + .16 * math.sin(a), 0) for a in np.linspace(0, TAU, 11)], .042, 6), 'nightiron'); lashing(T, (0, -.30, 0), UP, .12, 5, .034); T.spot((.5, -3.2, .8), .55, BLOOD, .8, .4, (.5, -4.6, .8)); T.spot((-.8, -4.9, .3), .45, BLOOD, .8, .4, (-.6, -5.9, .3)); return T
@make
def v_oss_load():
    """What goes up when the hundred go down: a grating with five coffins in a sling. y = 0 is where the rope takes hold."""
    T = Thing('v_oss_load', 204, sat=.95, light=1.05, blood=.2, S=1024, out=512, scale=1.8, keeps=(.5, .25)); g = T.g; y = -4.1
    for x in (-.95, -.32, .32, .95): T.beam((x, y - .10, -1.15), (x, y - .10, 1.15), .16, .15, 'gallow', seg=1)
    for z in (-1.0, 0, 1.0): T.beam((-1.15, y + .02, z), (1.15, y + .02, z), .13, .10, 'nightiron', seg=1.2, bow=0)
    for i, (x, h, z, r, s) in enumerate(((-.72, 0, 0, 2, 'pine'), (0, 0, .05, 181, 'tarred'), (.72, 0, -.03, -2, 'limed'), (-.36, .50, .02, 178, 'planks'), (.38, .50, -.04, 3, 'pine'), (.02, 1.0, .02, 6, 'grey'))): coffin(T, (x, y + .09 + h, z), (0, r, g.normal(0, 1.5)), 2.0, .64, .42, s, s if i != 5 else 'limed', handles=i > 2, bands=1 if i < 3 else 2)
    for x in (-1.05, 1.05):
        for z in (-1.05, 1.05): T.rope([(x, y - .05, z), (x * .96, y + 1.0, z * .96), (x * .55, y + 2.6, z * .55), (0, -.10, 0)], .032, stuff='hemp', k=1, n=5)
    T.add(tube([(.15 * math.cos(a), -.05 + .15 * math.sin(a), 0) for a in np.linspace(0, TAU, 11)], .04, 6), 'nightiron'); lashing(T, (0, -.34, 0), UP, .11, 5, .032); arm(T, (.92, y + .30, .5), (.8, -.8, .3), 0, .6, 'pallor'); rag(T, (-1.12, y + .05, .3), .7, 1.3, (0, 0, 1), seed=3); T.spot((.9, y + .3, .5), .25, BLOOD, .8, .4, (.95, y - .1, .5)); return T
@make
def v_oss_line():
    """A metre of the great rope, from y 0 to 1. The game draws it as long as it has to be."""
    T = Thing('v_oss_line', 205, sat=.95, light=1.05, S=1024, out=256); g = T.g
    for k in range(3): T.add(tube([(math.cos(k * TAU / 3 + t * 9) * .034, t, math.sin(k * TAU / 3 + t * 9) * .034) for t in np.linspace(0, 1, 11)], .036, 5, cap=False), 'hemp')
    return T
@make
def v_oss_lowered():
    """A coffin on its two ropes, fourteen metres of them: the sexton lets it down, and what is under it had better not be."""
    T = Thing('v_oss_lowered', 231, sat=.95, light=1.05, blood=.3, S=1024, out=512); g = T.g; [T.beam((-.38, .05, z), (.38, .05, z), .10, .10, 'gallow', twist=0) for z in (-.62, .62)]; coffin(T, (0, .10, 0), (0, 0, 0), 2.05, .70, .46, 'pine', 'limed', bands=2, mark=True); tag(T, (.0, .36, 1.05), .16, yaw=0); T.spot((.2, .5, .6), .22, OLD, .8, .5, (.32, .1, .5))
    for z in (-.62, .62):                                                    # a sling round each end, up to the ring, and from the ring into the dark
        for s in (-1, 1): T.add(tube(spline([(0, .02, z), (s * .30, .00, z), (s * .40, .12, z), (s * .37, .52, z), (s * .20, .98, z * .96), (0, 1.30, z * .94)], 3), .024, 5), 'hemp')
        T.add(tube([(math.cos(a) * .065, 1.34 + math.sin(a) * .065, z * .94) for a in np.linspace(0, TAU, 11)], .017, 5, cap=False), 'rust'); n0 = len(T.P); [T.add(tube([(math.cos(k * math.pi + u * 14) * .020, 1.38 + u * 1.3, z * .94 + math.sin(k * math.pi + u * 14) * .020) for u in np.linspace(0, 1, 9)], .024, 4, cap=False), 'hemp') for k in (0, 1)]; n1 = len(T.P); [T.again(n0, n1, at=(0, 1.3 * i, 0), rot=(0, 14 * 1.3 * 57.3 * 0, 0), about=(0, 0, z * .94)) for i in range(1, 10)]
    return T
@make
def v_oss_haul():
    """The chain that takes the counterweight up: from the ring on his back into the dark. y = 0 is the ring."""
    T = Thing('v_oss_haul', 232, sat=.95, light=1.0, S=1024, out=256); chain(T, [(0, 0, 0), (0, 1.76, 0)], .30, .155, .027, 'rust', None, 3, 6); n1 = len(T.P); [T.again(0, n1, at=(0, 1.76 * i, 0)) for i in range(1, 9)]; return T
@make
def v_oss_winch():
    """The windlass that sets the wheel going. Its handles are thigh bones; there is a groove in the floor where they went round."""
    T = Thing('v_oss_winch', 206, sat=.95, light=1.08, blood=.3, S=1024, out=512, scale=1.4); g = T.g
    for a in range(4): t = a * TAU / 4 + .78; c, s = math.cos(t), math.sin(t); T.beam((c * 1.25, .09, s * 1.25), (c * .1, .09, s * .1), .22, .18, 'gallow', seg=.6); T.beam((c * 1.10, .16, s * 1.10), (c * .30, .92, s * .30), .13, .12, 'gallow', seg=.5); pin(T, (c * 1.1, .16, s * 1.1), UP, .035, .05)
    T.add(lathe([(.24, .05), (.24, .30), (.30, .32), (.30, .42), (.21, .47), (.18, .8), (.22, 1.15), (.31, 1.20), (.31, 1.28), (.25, 1.32), (.25, 1.62), (.30, 1.66), (.30, 1.78), (.18, 1.86), (.001, 1.88)], 12), 'gallow'); [T.add(felloe(.325, .05, 0, .06, 14), 'nightiron', (0, y, 0), (90, 0, 0)) for y in (1.24, 1.72)]
    P = [(math.cos(a) * (.235 + .03 * abs(math.cos(a * .083))), .50 + a / TAU * .078, math.sin(a) * (.235 + .03 * abs(math.cos(a * .083)))) for a in np.arange(0, TAU * 8.4, TAU / 9)]; T.add(tube(P + [(1.3, 1.02, -.75), (2.3, .5, -1.6)], .036, 5), 'hemp')
    for k in range(6): a = k * TAU / 6 + .2; c, s = math.cos(a), math.sin(a); longbone(T, (c * .16, 1.47, s * .16), (c * 1.42, 1.47 + g.normal(0, .02), s * 1.42), .034); lashing(T, (c * .36, 1.47, s * .36), (c, 0, s), .038, 3, .012)
    q = wrapped(T, (.95, .30, .85), (.15, 1.50, 1.02), .19, 'cere', seed=4, ties=4, bend=.10); skull(T, (.10, 1.50, 1.16), .12, (30, 20, 60), stuff='obone', tris=380); skull(T, (0, 2.0, 0), .15, (10, 0, 0), stuff='obone', tris=420); [tallow(T, (x, 1.87, z), .032, h) for x, z, h in ((-.12, .10, .16), (.13, .06, .11), (.02, -.14, .20))]; T.spot((.3, 1.4, 1.0), .22, BLOOD, .8, .4, (.5, .6, .95)); return T


# ------------------------------------------------------------------------------------------------ what hangs in the holes
@make
def v_oss_chandelier():
    """The chandelier: forty people's ribs, eleven spines, hip bones for sconces. It hangs through the floor, candles at the height of a head."""
    T = Thing('v_oss_chandelier', 211, sat=.95, light=1.05, blood=.06, S=1024, out=1024, scale=1.3, keeps=(.5, .25)); g = T.g; n = 9; V = []
    vert = lambda p, r, d: (lump((r, r * .62, r), g, p, .16, 1))
    chain(T, [(0, 3.55, 0), (0, 14, 0)], .34, .18, .028, n=6); T.add(tube([(.10 * math.cos(a), 3.52 + .10 * math.sin(a), 0) for a in np.linspace(0, TAU, 9)], .028, 5), 'nightiron')
    for k in range(3): skull(T, (0, 3.18 - .36 * k, .02), .15 + .02 * k, (8, 120 * k + 40, 0), stuff='obone', tris=300)
    for k in range(6): a = k / 6 * TAU; skull(T, (math.cos(a) * .27, 2.06, math.sin(a) * .27), .125, (14, 90 - math.degrees(a), 0), stuff='obone', tris=200)
    T.add(lathe([(.001, 1.55), (.12, 1.6), (.20, 1.75), (.17, 1.92), (.22, 1.98), (.10, 2.2), (.07, 3.4), (.001, 3.45)], 8), 'obrown')
    for k in range(n):
        a = k / n * TAU + .17; c, s = math.cos(a), math.sin(a); P = spline([(c * .16, 1.98, s * .16), (c * .62, 1.72, s * .62), (c * 1.16, 1.82, s * 1.16), (c * 1.56, 2.12, s * 1.56), (c * 1.66, 2.42, s * 1.66)], 4); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = 17
        for i in range(m): t = i / (m - 1) * L[-1]; p = np.array([np.interp(t, L, P[:, j]) for j in range(3)]); r = .062 - .026 * i / m; T.add(lump((r, r * .8, r), g, p, .14, 1), 'obone' if i % 4 else 'obrown'); i % 2 or T.add(tube([p, p + UP * r * 1.9 - V3(c, 0, s) * .03], [r * .3, r * .12], 3), 'obone')
        e = V3(c * 1.66, 2.44, s * 1.66)                                          # the sconce: half a hip, and what it carries
        T.add(lathe([(.03, -.06), (.11, -.02), (.15, .05), (.13, .06), (.06, .02), (.001, .015)], 8), 'obone', e); f = tallow(T, e + UP * .03, .036, g.uniform(.16, .28))
        for u, st in ((.36, 1), (.60, 1), (.84, 1)):                                                                  # ribs, hung from the arm like the drops of a dearer one
            p = np.array([np.interp(u * L[-1], L, P[:, j]) for j in range(3)])
            for q in (-1, 1): d = V3(-s, 0, c) * q; T.add(tube([p, p + d * .17 - UP * .05, p + d * .17 - UP * .30, p + d * .03 - UP * .43], [.017, .016, .013, .005], 3, flat=.6), 'obone')
        b = a + TAU / n; p, q = V3(c * 1.55, 2.10, s * 1.55), V3(math.cos(b) * 1.55, 2.10, math.sin(b) * 1.55); S = sag(p, q, .20, 9); T.add(tube(S, .007, 3), 'twine'); [T.add(lump((.026, .022, .026), g, x, .2, 0), 'obone') for x in S[1:-1]]
        o = p * .5 + q * .5; T.add(tube([o - UP * .2, o - UP * .62], .006, 3), 'twine'); longbone(T, o - UP * .62, o - UP * .98, .015)
    for k in range(12): a = k / 12 * TAU; c, s = math.cos(a), math.sin(a); T.add(tube([(c * .19, 1.80, s * .19), (c * .52, 1.42, s * .52), (c * .46, .98, s * .46), (c * .12, .66, s * .12)], [.020, .018, .015, .008], 4, flat=.6), 'obone')     # the bowl below
    skull(T, (0, .60, .0), .15, (0, 45, 0), stuff='obone', tris=420); [T.add(lump((.035, .026, .035), g, (0, .40 - .065 * i, 0), .15, 1), 'obone') for i in range(7)]; T.spot((0, 1.7, 0), .5, (.30, .25, .17), .45, .6); return T
@make
def v_oss_bell():
    """The bell. Its clapper was the ringer. From its rim a cord goes to everybody who has been let down, in case one should turn out not to be dead."""
    T = Thing('v_oss_bell', 212, sat=.95, light=1.2, blood=.12, S=1024, out=1024, scale=1.5, keeps=(.5, .25)); g = T.g; Y = 1.75
    T.add(lathe([(.93, 0), (1.02, .02), (1.04, .10), (.95, .22), (.82, .42), (.70, .72), (.62, 1.08), (.58, 1.38), (.60, 1.42), (.58, 1.48), (.48, 1.62), (.26, 1.72), (.001, 1.75)], 24), 'bronze' if False else 'nightiron', (0, Y, 0)); T.add(lathe([(.001, 1.55), (.40, 1.50), (.52, 1.32), (.57, 1.0), (.66, .66), (.80, .34), (.92, .06), (.93, 0)], 24), 'pit', (0, Y, 0))
    for y, r in ((.30, .905), (.52, .795), (1.22, .612), (1.30, .602)): T.add(tube([(r * math.cos(a), Y + y, r * math.sin(a)) for a in np.linspace(0, TAU, 25)], .018, 4, cap=False), 'rust')
    for k in range(10): a = k / 10 * TAU; c, s = math.cos(a), math.sin(a); skull(T, (c * .70, Y + .86, s * .70), .085, (12, 90 - math.degrees(a), 0), stuff='rust', tris=130, jaw=0)
    for a in (0, 1.05, 2.1): c, s = math.cos(a), math.sin(a); T.add(tube([(c * .22, Y + 1.66, s * .22), (c * .24, Y + 1.98, s * .24), (0, Y + 2.10, 0), (-c * .24, Y + 1.98, -s * .24), (-c * .22, Y + 1.66, -s * .22)], .05, 6), 'nightiron')
    T.beam((-1.3, Y + 2.24, 0), (1.3, Y + 2.24, 0), .34, .32, 'gallow', seg=.7, bow=0); [T.add(prism([(-.06, -.19), (.06, -.19), (.06, .19), (-.06, .19)], Y + 2.02, Y + 2.44, .01, .01), 'rust', (x, 0, 0)) for x in (-.7, 0, .7)]; [chain(T, [(s * 1.1, Y + 2.36, 0), (s * .1, Y + 4.2, 0)], .32, .17, .028, n=6) for s in (-1, 1)]; chain(T, [(0, Y + 4.15, 0), (0, 14, 0)], .36, .19, .031, n=6)
    # the ringer, hung by the feet inside it, down to the ribs out of the mouth
    q = wrapped(T, (.02, Y + .95, 0), (.12, Y - .98, .06), .21, 'cere', seed=3, ties=5, bend=.04); skull(T, (.12, Y - .86, .20), .135, (160, 0, 0), stuff='obone', tris=420); arm(T, (.30, Y - .42, .04), (.25, -1, .1), 0, .70, 'pallor'); arm(T, (-.16, Y - .40, .02), (-.1, -1, .15), 160, .66, 'pallor')
    for k in range(26):                                                      # the cords: from the rim out and down, each with a tag for the toe
        a = k / 26 * TAU + g.normal(0, .05); c, s = math.cos(a), math.sin(a); r = g.uniform(1.1, 1.75); y = g.uniform(-3.6, -1.0); T.add(tube([(c * 1.0, Y + .05, s * 1.0), (c * (1.0 + (r - 1) * .55), Y - 1.1, s * (1.0 + (r - 1) * .55)), (c * r, y, s * r)], .009, 3), 'hemp'); k % 2 or tag(T, (c * (1.0 + (r - 1) * .55), Y - 1.0, s * (1.0 + (r - 1) * .55)), .13)
    T.spot((.12, Y - .7, .1), .3, BLOOD, .85, .4, (.15, Y - 1.1, .1)); T.spot((.6, Y + .4, .6), .4, (.10, .15, .13), .5, .6, (.7, Y, .7)); return T


# ------------------------------------------------------------------------------------------------ and what stands in the rooms
@make
def v_oss_swing():
    """The widow's swing: two ropes, a coffin lid for a seat, him on it, her behind. One rope has been mended with her hair."""
    T = Thing('v_oss_swing', 213, sat=.95, light=1.05, blood=.2, S=1024, out=1024, scale=1.5); g = T.g
    for s in (-1, 1): [T.beam((s * 1.75, -.02, z), (s * 1.42, 4.35, z * .10), .20, .18, 'gallow', seg=.9, split=.4) for z in (-1.15, 1.15)]; T.beam((s * 1.62, 1.45, -.78), (s * 1.62, 1.45, .78), .13, .12, 'planks', seg=.8); lashing(T, (s * 1.42, 4.20, 0), UP, (.20, .16), 5, .024); T.beam((s * 1.75, .06, -1.35), (s * 1.75, .06, 1.35), .20, .14, 'gallow', seg=.9)
    T.beam((-1.85, 4.42, 0), (1.85, 4.42, 0), .24, .22, 'gallow', seg=.8, bow=.006)
    # her: standing behind, both hands on his back, nothing left of her above the shawl but the smile
    b = V3(0, 0, -1.30); T.add(folds(lathe([(.43, .0), (.40, .12), (.35, .38), (.28, .7), (.20, 1.0), (.17, 1.08), (.20, 1.28), (.16, 1.42), (.07, 1.50), (.001, 1.52)], 26), .055, 1.0), 'blue', b); T.add(folds(lathe([(.33, .92), (.31, 1.08), (.27, 1.28), (.19, 1.44), (.09, 1.54), (.08, 1.52)], 20), .035, 1.5, 7), 'black', b); skull(T, b + [0, 1.64, .06], .118, (18, 0, -8), stuff='obone', tris=460); T.add(lathe([(.15, 1.50), (.165, 1.64), (.14, 1.78), (.05, 1.85), (.001, 1.86)], 12, arc=(.62 * math.pi - math.pi, 1.35 * math.pi)) if False else lathe([(.13, 1.72), (.12, 1.80), (.05, 1.85), (.001, 1.86)], 12), 'black', b)
    for s in (-1, 1): arm(T, b + [s * .18, 1.34, .06], (-s * .10, -.05, 1), 0, .66, 'pallor'); T.add(tube([b + [s * .17, 1.36, .02], b + [s * .15, 1.33, .22], b + [s * .13, 1.32, .30]], [.075, .065, .07], 8), 'blue')
    rag(T, b + [0, 1.80, -.10], .30, .85, seed=4, stuff='black', torn=.5); return T
@make
def v_oss_swingseat():
    """The rest of it: ropes, lid and husband. y = 0 is the beam it hangs from; the game swings it."""
    T = Thing('v_oss_swingseat', 219, sat=.95, light=1.05, blood=.25, scale=1.3); g = T.g; q = lambda x, y, z: V3(x, y - 4.30, z)
    for s in (-1, 1): T.rope([q(s * .46, y, 0) for y in np.linspace(4.32, .86, 7)], .026, stuff='hemp', k=2, n=5); [lashing(T, q(s * .46, y, 0), q(0, 1, 0) - q(0, 0, 0), .036, 4, .014) for y in (4.2, 2.6 if s > 0 else 2.0, 1.0)]
    n0 = len(T.P); m = prism(np.array(HEX) * [.32, .74], -.03, .03, .03, .012); T.add((np.column_stack([m[0][:, 2], m[0][:, 1], m[0][:, 0]]), fix(m[0][:, [2, 1, 0]], m[1]), None), 'pine'); put_in(T, n0, np.eye(3), q(0, .84, 0))
    # him: sitting, corded to the rope at the wrists, his head down
    wrapped(T, q(.02, .90, -.02), q(.05, 1.92, .10), .21, 'cere', seed=6, ties=2, tris=360); skull(T, q(.05, 1.78, .22), .13, (52, 8, 16), stuff='obone', tris=460)
    for s in (-1, 1): T.add(tube([q(s * .10, .98, .02), q(s * .14, .94, .48), q(s * .13, .50, .56), q(s * .12, .30, .52)], [.10, .085, .055, .045], 8), 'cere'); boot(T, q(s * .12, .27, .52), (0, 0, 0), leg=.12, tris=260); T.add(tube([q(s * .19, 1.55, .06), q(s * .38, 1.35, .10), q(s * .46, 1.62, .02)], [.055, .045, .028], 7), 'cere'); lashing(T, q(s * .46, 1.60, .01), UP, .05, 4, .012)
    T.spot(q(0, 1.5, .15), .2, BLOOD, .8, .4, q(0, .9, .2)); return T
def hide(T, x, y, w, l, stuff, seed, z=0.):
    """A whole skin pegged out by the wrists: head flap, arms, trunk and legs, with holes where things were."""
    g = np.random.default_rng(seed); nu, nv = 14, 18; V, U, F = [], [], []; ph = g.uniform(0, 6, 4)
    half_ = lambda t: np.interp(t, [0, .035, .10, .15, .30, .50, .56, .75, .95, 1.], [1.0, 1.0, .86, .44, .36, .42, .46, .40, .33, .22])
    for j in range(nv + 1):
        for i in range(nu + 1): t, u = j / nv, i / nu * 2 - 1; k = half_(t); X = u * k * w / 2; Y = -l * t - (abs(u) ** 2 * .0 if t > .12 else (1 - abs(u)) ** 1 * .10 * l * .6 * (1 - t / .12)); V.append((x + X, y + Y, z + .05 * math.sin(X * 9 / w + ph[0]) + .05 * math.sin(t * 6 + ph[1]) + .04 * t)); U.append((X, Y))
    slit = lambda i, j: j / nv > .57 and abs((i + .5) / nu * 2 - 1) < .10 + .20 * (j / nv - .57)
    F = [f for j in range(nv) for i in range(nu) if not slit(i, j) and not (g.random() < .02) for f in ((j * (nu + 1) + i, (j + 1) * (nu + 1) + i, j * (nu + 1) + i + 1), (j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1))]; T.add(backed(np.array(V), np.array(F), np.array(U)), stuff)
    T.add(backed(np.array([(x - .11, y - .055 * l, z + .03), (x + .11, y - .055 * l, z + .03), (x + .12, y + .02, z + .10), (x + .07, y + .11, z + .12), (x - .07, y + .11, z + .12), (x - .12, y + .02, z + .10)]), np.array([(0, 1, 2), (0, 2, 5), (5, 2, 3), (5, 3, 4)])), stuff); [T.add(put(prism([(-.022, -.012), (.022, -.012), (.022, .012), (-.022, .012)], -.0, .006), (0, 0, 0), (90, 0, 0)), 'pit', (x + s * .045, y + .045, z + .118)) for s in (-1, 1)]
@make
def v_oss_skins():
    """The drying line. Four skins, whole, pegged by the wrists; fat still runs out of the last."""
    T = Thing('v_oss_skins', 214, sat=.85, light=.98, blood=.45, S=1024, out=1024, scale=1.4); g = T.g
    for s in (-1, 1): T.beam((s * 2.35, 0, 0), (s * 2.25, 3.05, 0), .17, .16, 'gallow', seg=.6, split=.6); [T.beam((s * 2.34, .75, 0), (s * 2.34 + a, .02, b), .11, .10, 'gallow', seg=.6) for a, b in ((0, .62), (0, -.62), (s * .42, 0))]; lashing(T, (s * 2.26, 2.84, 0), UP, (.10, .10), 5, .020)
    line = lambda x: 2.84 - .16 * (1 - (x / 2.25) ** 2); T.rope([(x, line(x), 0) for x in np.linspace(-2.3, 2.3, 11)], .024, stuff='hemp', k=1, n=5)
    for i, (x, w, l, st) in enumerate(((-1.68, 1.05, 1.85, 'hide'), (-.55, 1.12, 2.10, 'skin'), (.62, 1.05, 1.80, 'hide'), (1.68, .95, 1.95, 'skin'))): y = line(x) - .03; hide(T, x, y, w, l, st, i + 2, .02); [T.add(tube([(x + s * w * .46, y + .07, .03), (x + s * w * .46, y - .07, .035)], .016, 4), 'pine') for s in (-1, -.55, .55, 1)]; T.spot((x + g.normal(0, .1), y - .8, .04), .24, BLOOD, .55, .5, (x, y - 1.6, .06)); T.spot((x, y - .5, .03), .30, (.24, .17, .11), .5, .6)
    T.add(tube([(-.70, 1.75, .08), (-.62, 1.92, .085), (-.55, 1.74, .085), (-.70, 1.75, .085), (-.40, 1.75, .085)], .008, 3), 'blue') if False else None; T.add(lathe([(.001, .02), (.26, .02), (.33, .30), (.35, .32), (.30, .30), (.24, .06), (.001, .05)], 12), 'planks', (1.68, 0, .12)); T.add(put(prism([(.27 * math.cos(a), .27 * math.sin(a)) for a in np.arange(10) / 10 * TAU], .0, .02), (1.68, .22, .12)), 'gut'); T.add(put(prism([(.36 * math.cos(a), .36 * math.sin(a)) for a in np.arange(12) / 12 * TAU], .0, .05), (1.68, .10, .12)), 'rust') if False else None; return T
@make
def v_oss_cradle():
    """The undertaker's cradle: a coffin on rockers, tried out with somebody in it, under a hood of ribs. His tools are put away tidily."""
    T = Thing('v_oss_cradle', 215, sat=.95, light=1.05, blood=.25, S=1024, out=1024, scale=1.4); g = T.g
    for z in (-.85, .85): P = [(-1.02, .46, z), (-.80, .20, z), (-.42, .055, z), (0, .02, z), (.42, .055, z), (.80, .20, z), (1.02, .46, z)]; T.add(tube(spline(P, 3), .075, 6, flat=.7), 'gallow'); T.beam((-.62, .12, z), (-.42, .74, z), .11, .10, 'gallow'); T.beam((.62, .12, z), (.42, .74, z), .11, .10, 'gallow'); T.beam((-.72, .70, z), (.72, .70, z), .13, .12, 'gallow')
    coffin(T, (0, .76, 0), (0, 0, 0), 2.35, .82, .50, 'pine', None, False, handles=True); wrapped(T, (0, .98, 1.0), (0, 1.04, -1.02), .235, 'linen2', seed=9, ties=5, tris=560); skull(T, (.0, 1.22, -.86), .125, (-62, 0, 8), stuff='obone', tris=460); arm(T, (.36, 1.20, -.30), (.75, -.6, .3), 0, .55, 'pallor'); arm(T, (-.30, 1.22, -.20), (.5, .1, .5), 0, .42, 'pallor')
    for i, z in enumerate(np.linspace(-1.05, -.15, 5)): h = 1.18 - .07 * abs(i - 1.5); T.add(tube(spline([(-.42, 1.24, z), (-.52, 1.24 + h * .45, z), (-.32, 1.24 + h * .85, z), (0, 1.24 + h, z), (.32, 1.24 + h * .85, z), (.52, 1.24 + h * .45, z), (.42, 1.24, z)], 2), .030, 5, flat=.6), 'obone')
    [T.add(lump((.055, .040, .055), g, (0, 2.40 - .05 * abs(i - 5) * .3, -1.10 + .10 * i), .15, 1), 'obone') for i in range(11)]; rag(T, (0, 2.36, -1.12), 1.0, 1.15, (1, 0, 0), stuff='linen2', seed=2, blow=-.10); tag(T, (0, .92, 1.24), .16, yaw=0)
    # the bench: plane, saw, a box of nails and three candles
    [T.beam((s * .95 - 0, .02, 1.75), (s * .90, .62, 1.75), .12, .5, 'gallow') for s in (-1, 1)]; T.add(board((-1.15, .66, 1.75), (1.15, .66, 1.75), .52, .08, g, (0, 1, 0), ragged=.03), 'planks'); T.beam((-.62, .76, 1.66), (-.25, .76, 1.72), .12, .09, 'gallow'); T.add(tube([(-.36, .82, 1.70), (-.33, .93, 1.70), (-.27, .90, 1.71)], .020, 4), 'gallow'); V = np.array([(.05, .71, 1.60), (.78, .71, 1.70), (.78, .71, 1.86), (.05, .71, 1.72)]); T.add((np.vstack([V, V + UP * .008]), np.array([(4, 6, 5), (4, 7, 6), (0, 1, 2), (0, 2, 3), (0, 4, 1), (1, 4, 5), (1, 5, 2), (2, 5, 6), (2, 6, 3), (3, 6, 7), (3, 7, 0), (0, 7, 4)]), None), 'rust'); [tallow(T, (x, .70, z), .030, h) for x, z, h in ((-.95, 1.72, .20), (-.86, 1.86, .12), (.98, 1.80, .16))]; [T.add(tube(spline([(x, .705, z), (x + .05, .74, z + .02), (x + .02, .76, z + .06), (x - .02, .73, z + .05)], 2), .010, 3, flat=.3), 'pine') for x, z in ((-.1, 1.9), (.3, 1.93), (-.5, 1.92))]
    T.spot((.3, 1.2, -.3), .22, BLOOD, .85, .4, (.42, .85, -.2)); T.spot((0, 1.1, -.6), .2, BLOOD, .7, .5); return T
@make
def v_oss_sail():
    """Sixty shrouds sewn into a sail, and hung up to be got out of the way. There is still somebody in the hem."""
    T = Thing('v_oss_sail', 216, sat=.95, light=1.05, blood=.2, S=1024, out=1024, scale=1.6); g = T.g; W, H = 5.6, 4.7
    for s in (-1, 1): T.beam((s * 2.95, -.02, -.10), (s * 2.80, 5.25, -.14), .22, .20, 'gallow', seg=.9, split=.5); [T.beam((s * 2.94, 1.1, -.1), (s * 2.94 + a, .02, b), .13, .12, 'gallow', seg=.6) for a, b in ((0, .8), (0, -.9))]; lashing(T, (s * 2.80, 5.02, -.13), UP, (.13, .12), 5, .026)
    T.beam((-3.2, 5.02, -.14), (3.2, 5.02, -.14), .18, .17, 'gallow', seg=.8, bow=.006); nu, nv = 5, 5; z = lambda x, y: .10 - .34 * math.cos(x * .56) * math.sin(min(1, (4.9 - y) / 3.6) * 1.9) * -1 + .06 * math.sin(x * 3.1 + y) - .02; st = ('linen2', 'cere', 'linen2', 'limed', 'cere', 'burlap')
    for j in range(nv):
        for i in range(nu):
            x0, x1 = -W / 2 + W * i / nu, -W / 2 + W * (i + 1) / nu; y0, y1 = 4.90 - (H - .5) * j / nv, 4.90 - (H - .5) * (j + 1) / nv; m = 5; V, U = [], []; r = np.random.default_rng(i * 7 + j); low = .0 if j < nv - 1 else 1.; off = r.uniform(0, .012)
            for b in range(m + 1):
                for a in range(m + 1): X = x0 + (x1 - x0) * (a / m * 1.06 - .03); Y = y0 + (y1 - y0) * (b / m * 1.05 - .02) * (1 + low * .28 * r.uniform(-.5, 1) * (b == m)); V.append((X, Y, z(X, Y) + off + .010 * r.normal())); U.append((X, Y))
            if (i, j) == (3, 2): continue
            T.add(backed(np.array(V), grid(None, m, m)[:, ::-1] if False else grid(None, m, m), np.array(U)), ('linen2', 'cere', 'linen2', 'burlap', 'cere')[(i * 2 + j * 3) % 5])
            if j: [T.add(tube([(X - .05, y0 + .05, z(X, y0) + .035), (X + .03, y0 - .06, z(X, y0) + .035)], .009, 3), 'hemp') for X in np.linspace(x0 + .12, x1 - .12, 6)]
            if i: [T.add(tube([(x0 - .05, Y + .02, z(x0, Y) + .035), (x0 + .05, Y - .03, z(x0, Y) + .035)], .009, 3), 'hemp') for Y in np.linspace(y0 - .12, y1 + .12, 4)]
    for x in np.linspace(-2.7, 2.7, 12): T.add(tube([(x, 4.86, z(x, 4.86) + .02), (x + .02, 5.13, -.02), (x + .01, 5.12, -.26), (x - .02, 4.90, -.02)], .014, 4), 'hemp')
    wrapped(T, (-1.75, .55, z(-1.7, .6) + .16), (-.05, .62, z(0, .6) + .16), .20, 'cere', seed=3, ties=5); arm(T, (.62, 2.72, z(.6, 2.7) + .02), (.25, -.7, .8), 0, .62, 'pallor'); skull(T, (.86, 2.95, z(.9, 2.9) - .02), .14, (10, 6, -12), stuff='obone', tris=460); T.spot((.7, 2.7, .2), .30, BLOOD, .85, .4, (.7, 1.2, .3)); T.spot((-1.6, 3.4, .2), .5, (.20, .14, .09), .55, .6, (-1.5, 2.2, .3)); return T
@make
def v_oss_mast():
    """A spar with a crow's nest: a coffin on end, somebody in it who is to call out if he sees the bottom."""
    T = Thing('v_oss_mast', 217, sat=.95, light=1.05, blood=.2, S=1024, out=512, scale=1.5); g = T.g; T.beam((0, -.05, 0), (.03, 5.1, 0), .24, .23, 'gallow', seg=.8, split=.5, bow=.006); [T.beam((c * .1, .75, s * .1), (c * .75, .02, s * .75), .13, .12, 'gallow', seg=.5) for c, s in ((1, 0), (-1, 0), (0, 1), (0, -1))]; T.beam((-.85, 2.45, .02), (.85, 2.45, .02), .16, .15, 'gallow', seg=.7); lashing(T, (.015, 2.45, 0), UP, (.17, .17), 5, .024); T.beam((-.55, 4.75, .02), (.55, 4.75, .02), .12, .11, 'gallow', seg=.7)
    n0 = len(T.P); coffin(T, (0, 0, 0), (0, 0, 0), 2.05, .74, .40, 'limed', None, False, handles=False)
    for p in T.P[n0:]: V = p['V']; p['V'] = np.column_stack([V[:, 0], -V[:, 2] + 1.02, V[:, 1]]) + [0, 2.52, .10]
    wrapped(T, (0, 2.60, .30), (.02, 4.42, .30), .20, 'cere', seed=2, ties=4, tris=400); skull(T, (.02, 4.28, .48), .13, (34, 14, 6), stuff='obone', tris=460); arm(T, (.26, 3.75, .40), (.5, .15, 1), 0, .60, 'pallor'); T.add(tube([(-.40, 2.45, .10), (-.42, 2.1, .12), (-.40, 1.9, .12)], .010, 3), 'hemp'); T.add(lathe([(.001, .24), (.09, .12), (.15, .01), (.19, 0), (.13, .10), (.10, .22), (.06, .29), (.001, .30)], 10), 'rust', (-.40, 1.60, .12)); T.add(lump(.030, g, (-.40, 1.60, .12), .1, 1), 'nightiron')
    for s in (-1, 1): T.rope([(s * .84, 2.45, .02), (s * .45, 3.7, .0), (s * .04, 5.0, 0)], .020, stuff='hemp', k=1, n=5); T.rope(sag((s * .80, 2.40, .04), (s * .10, .9, .13), .12), .018, stuff='hemp', k=1, n=5)
    tallow(T, (.03, 5.10, 0), .05, .24); [tag(T, (.10 + .10 * i, 2.36, .12), .14) for i in range(4)]; T.spot((0, 3.6, .4), .22, BLOOD, .8, .4, (0, 2.8, .4)); return T
@make
def v_oss_lastcoffin():
    """The sexton's own: four metres, black, bound with iron, hung upright on four chains between two posts, lid off. He has slept in it standing, so as not to get used to it."""
    T = Thing('v_oss_lastcoffin', 218, sat=.95, light=1.08, blood=.15, S=1024, out=1024, scale=1.8, keeps=(.55, .3)); g = T.g; l, w = 4.3, 1.72; n0 = len(T.P); coffin(T, (0, 0, 0), (0, 0, 0), l, w, .95, 'tarred', None, False, handles=False)
    O = np.array(HEX) * [w * .835 * 1.06, l / 2]
    for i in range(6):                                                              # iron on every edge, and studs
        a, b = O[i], O[(i + 1) % 6]; T.beam((a[0], .955, a[1]), (b[0], .955, b[1]), .13, .06, 'nightiron', bow=0, seg=9, twist=0); [T.add(lump(.035, g, (a[0] + (b[0] - a[0]) * t, 1.0, a[1] + (b[1] - a[1]) * t), 0, 1), 'rust') for t in np.linspace(.08, .92, max(3, int(np.hypot(*(b - a)) / .32)))]; T.beam((a[0] / 1.06, .02, a[1]), (a[0], .93, a[1]), .10, .10, 'nightiron', bow=0, seg=9)
    for z in (-1.5, -.6, .4, 1.4): k = np.interp(z / (l / 2), [-1, -.46, 1], [.36, .60, .33]) * w * .835 * .93; T.beam((-k * .86, .10, z), (k * .86, .10, z), .16, .06, 'planks', bow=0, seg=9)          # what he leant on
    [T.rope([(s * .30, .16, -1.4), (s * .36, .20, 0), (s * .22, .16, 1.6)], .03, stuff='hemp', k=1, n=5) for s in (-1, 1)]; rag(T, (0, .2, 0), .1, .1, seed=1) if False else None
    for p in T.P[n0:]: V = p['V']; p['V'] = np.column_stack([V[:, 0], -V[:, 2] + l / 2, V[:, 1] - .5]) @ turn((-6, 0, 0)).T + [0, .62, -.15]
    for s in (-1, 1): T.beam((s * 1.62, -.4, -.35), (s * 1.50, 6.2, -.45), .30, .28, 'gallow', seg=.9, split=.6, bow=.005); T.beam((s * 1.60, 1.2, -.35), (s * 2.5, .02, .35), .18, .16, 'gallow', seg=.8); chain(T, [(s * .95, 3.75, .10), (s * 1.42, 5.9, -.42)], .32, .17, .030, n=6); chain(T, [(s * .52, .95, .15), (s * 1.45, 1.9, -.25)], .30, .16, .027, n=6); chain(T, [(s * 1.50, 6.1, -.45), (s * 1.52, 14, -.5)], .42, .22, .038, n=6); lashing(T, (s * 1.50, 5.72, -.44), UP, (.18, .17), 6, .030)
    T.beam((-1.95, 6.05, -.45), (1.95, 6.05, -.45), .30, .28, 'gallow', seg=.9); [skull(T, (x, 6.40, -.42), .19, (16, a, b), stuff='obone', tris=360) for x, a, b in ((-.75, 14, -6), (0, 0, 4), (.78, -18, 6))]; [tallow(T, (x, 6.20, -.36), .05, h) for x, h in ((-1.15, .22), (-.38, .34), (.40, .26), (1.16, .30))]
    # the lid, stood beside it, with the measure on it: a stroke for every year
    n0 = len(T.P); m = prism(np.array(HEX) * [w * .92, l / 2], 0, .13, .13, .06); T.add(m, 'tarred'); [T.beam((-.30, .15, z), (.30, .15, z), .055, .04, 'rust', bow=0, twist=0) for z in np.arange(-1.5, 1.6, .24)]; T.beam((0, .15, -1.75), (0, .15, 1.75), .07, .05, 'rust', bow=0, twist=0, seg=9)
    for p in T.P[n0:]: V = p['V']; p['V'] = np.column_stack([V[:, 0], -V[:, 2] + l / 2, V[:, 1]]) @ turn((-9, 0, 0)).T @ turn((0, 24, 0)).T + [-2.55, .02, -.05]
    for i, (x, z) in enumerate(((-.62, .75), (-.35, .95), (.10, 1.0), (.48, .85), (.72, .70))): tallow(T, (x, 0, z), .045, (.18, .30, .14, .36, .22)[i])
    [skull(T, (x, .13, z), .13, (0, a, 5), stuff='obone', tris=260) for x, z, a in ((.95, .55, -20), (-.98, .60, 30))]; T.spot((0, 2.4, 0), .5, BLOOD, .6, .4, (0, .9, .1)); return T
