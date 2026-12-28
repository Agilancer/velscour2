"""Leechwater: everything of it. A cure the doctors used to send people to: terraces of pink clay with a basin of warm wine-coloured water on every step, bathing huts on wheels, a kitchen where leeches are sorted by size. The last red of an evening stands inside the steam. Nobody has ever been glad to learn why the water is warm."""
from flesh import *
from quickthing import *
from quickplace import *                                                    # wall post stub low lamp small stair weed thing make
from quickwalls import face, ready, row, edge_of
from quicksmall import lamp_
from quickparts import Z, shade_
from atelier import backed
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
CLAY, PALE, DEEP, WINE = 'clay#c9967a', 'clay#e6c4a8', 'clay#8e5848', 'water#6a1a34'       # scalded clay: as it is, where it has dried, where it is wet; and what stands on it
TOWEL, STRIPE, WICK, WHITEWOOD, BRASS = 'linen#d8c8b0', 'stripes#b86a5c', 'wicker#b08a5e', 'board#c4ac90', 'brass#a87c3c'
SKIN_, LEECH, GORE_, BRUISE = 'skin#c89a88', 'slime#34161c', (.22, .018, .020), (.20, .05, .07)

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('cure_a', 'mud', '#7e4c3e #d0a084 #5e1a30 #ead0b6', tracks=.40, puddles=.42, stones=.02, slick=.95, ruts=0, across=3.6)
ground('cure_b', 'tiles', '#4e2a28 #d8c0a0 #74303a #b8866a', big=24, pattern='border', figure='ring', shape='hex', lost=.16, glaze=.7, across=3.4)
ground('cure_c', 'ripples', '#9a5c4a #e2bc9c #d0a084 #f0dcc4', waves=8, sharp=.75, cross=.15, pebbles=0, wander=1.4, across=3.6)

# ------------------------------------------------------------------------------------------------ what the place is made of
def lip(T, c, a, b, y, r=.09, n=18, a0=0, a1=TAU, wave=.10, st=PALE, seed=0.):
    """The edge of a basin: clay that has run over and stayed there, in scallops."""
    A = np.linspace(a0, a1, n + 1); k = 1 + wave * np.sin(A * 5 + seed) + wave * .5 * np.sin(A * 9 + seed * 2); P = np.column_stack([c[0] + np.cos(A) * a * k, y + .015 * np.sin(A * 7 + seed), c[2] + np.sin(A) * b * k]); T.add(tube(P, r * (1 + .25 * np.sin(A * 11 + seed)), 6, cap=a1 - a0 < 6), T.st(st)); return P
def pond(T, P, y, st=WINE):
    """What stands in it, up to y."""
    c = P.mean(0) * [1, 0, 1] + V3(0, y, 0); V = np.vstack([c, P * [1, 0, 1] + V3(0, y, 0)]); n = len(P); T.add((V, np.array([(0, i + 2, i + 1) for i in range(n - 1)]), None), T.st(st, rough=.06))
def runs(T, P, down, n=9, st=PALE, r=.05):
    """And over the edge: tongues of clay with wine down the middle."""
    g = T.g
    for i in g.integers(1, len(P) - 1, n): p = P[i]; o = unit(V3(p[0], 0, p[2]) + V3(0, 0, .001)); l = down * g.uniform(.4, 1.); T.add(tube([p + UP * .02, p + o * .07 - UP * l * .4, p + o * .12 - UP * l], [r, r * 1.3, r * .3], 5), T.st(st)); g.uniform() < .5 and T.spot(p + o * .06, .045, GORE_, .9, .15, p + o * .14 - UP * l)
def leech(T, p, n, k=1., st=None, bone=None):
    """One of them, at its work: a fat drop with both ends down."""
    g = T.g; n = unit(n); u = unit(np.cross(n, g.normal(0, 1, 3))); p = V3(*p); Q = [p - u * .085 * k, p - u * .05 * k + n * .022 * k, p + n * .042 * k, p + u * .06 * k + n * .026 * k, p + u * .10 * k]; T.add(tube(Q, np.array([.014, .024, .036, .024, .010]) * k, 6), st or T.st(LEECH), bone=bone)
def tub(T, at=(0, 0, 0), r=1.2, h=.62, seed=1., lips=2):
    """A basin that has built itself, step by step, out of what the water left behind."""
    m = T.mark(); g = T.g; T.add(wob(lathe([(r * 1.32, -.05), (r * 1.22, h * .25), (r * 1.10, h * .55), (r * 1.02, h * .95), (r * .90, h * .90), (r * .84, h * .55)], 20), g, .02, 5), T.st(CLAY)); P = lip(T, (0, 0, 0), r, r, h, .085, 22, seed=seed); pond(T, P * [.96, 1, .96], h - .10); runs(T, P, h * .85, 9)
    for i in range(lips): a = g.uniform(0, TAU); c = V3(math.cos(a), 0, math.sin(a)) * r * 1.36; q = .40 + .12 * i; Q = lip(T, c, q, q * .8, .20 + .05 * i, .055, 11, seed=seed + i); pond(T, Q, .17 + .05 * i); T.add(wob(put(dome(q * 1.05, .20, 10, 2), c), g, .03), T.st(CLAY))
    return T.shift(m, at)
def bather(T, at=(0, 0, 0), yaw=0., k=1., arms=True, leeches=5, face_=True, cap_=True):
    """Somebody taking the cure, from the breast up. He has been taking it for a while."""
    m = T.mark(); g = T.g; S = T.st(SKIN_); T.add(tube([(0, -.05, -.02), (0, .16, -.02), (0, .30, .0), (0, .38, .01)], [.17, .20, .17, .07], 9, flat=.68), S); T.add(tube([(0, .36, .0), (.02, .47, .03)], [.055, .05], 6), S); T.add(lump((.088, .118, .105), g, (.03, .56, .05), .05, 1), S); cap_ and T.add(put(dome(.10, .10, 9, 2), (.03, .60, .035), (-18, 0, -6)), T.st(TOWEL))
    if arms:
        for s in (-1, 1): T.add(tube(spline([(s * .19, .28, .0), (s * .36, .22, .10), (s * .46, .16, .34)], 2), [.062, .056, .050, .044, .036], 6), S); T.add(lump((.045, .026, .06), g, (s * .47, .16, .40), .1, 1), S)
    T.spot((.03, .515, .145), .034, (.05, .012, .012), 1, .4); [T.spot((.03 + s * .036, .575, .135), .020, (.04, .02, .02), 1, .6) for s in (-1, 1)]; [leech(T, (s * g.uniform(.05, .16), g.uniform(.10, .30), .15), (s * .3, .2, 1), 1.0) for s in g.choice([-1, 1], leeches)]; T.spot((0, .2, .14), .12, BRUISE, .6, .5); return T.shift(m, at, (0, yaw, 0), k)
def cup(T, p, n, r=.05, st=None, bone=None, rim=True):
    """A cupping glass: thin, blown by hand, and what it has drawn stands dark in it."""
    n = unit(n); R = towards([0, 1, 0], n); f = lambda m: (m[0] @ R.T + V3(*p), m[1], None); a, b = st or (T.st('clear#d8b0a0', rough=.08), T.st('meat#7a1c28')); T.add(f(lathe([(r, 0), (r * 1.12, r * .7), (r * .95, r * 1.5), (r * .45, r * 1.95), (.001, r * 2.05)], 8)), a, bone=bone); rim and T.add(f(lathe([(r * 1.25, -.004), (r * 1.02, r * .16), (.001, r * .22)], 8)), b, bone=bone)
def leechjar(T, at=(0, 0, 0), k=1., n=4):
    """Glass, a cloth over it, and they are all on the side one is standing at."""
    m = T.mark(); g = T.g; T.add(lathe([(.10, .30), (.155, .26), (.165, .10), (.15, .0), (.001, .0)], 11), T.st('clear#a87a74', rough=.08)); T.add(put(dome(.13, .035, 10, 1), (0, .30, 0)), T.st(TOWEL)); T.add(put(tube(ring((0, 0, 0), .115, 10), .012, 4), (0, .295, 0)), T.st('twine#5c3a2a')); [leech(T, (math.sin(a) * .155, y, math.cos(a) * .155), (math.sin(a), .1, math.cos(a)), .75) for a, y in zip(g.uniform(-1.2, 1.2, n), g.uniform(.05, .24, n))]; return T.shift(m, at, (0, 0, 0), k)
def number(T, p, n, r=.12, tally=3, st='lime#f0e6d6'):
    n = unit(n); u = unit(np.cross([0, 1, .02] if abs(n[1]) < .9 else [0, 0, 1.], n)); v = np.cross(n, u); p = V3(*p) + n * .012; T.add(tube([p + (u * math.cos(a) + v * math.sin(a)) * r for a in np.linspace(0, TAU, 10)], .012, 3), T.st(st)); [T.add(tube([p + u * x * r - v * r * .5, p + u * (x + .06) * r + v * r * .5], .011, 3), T.st(st)) for x in np.linspace(-.4, .4, tally)]

# ------------------------------------------------------------------------------------------------ the walls
def terraces(name, tiers=5, high=4.7, extra=None, seed=1):
    """A hillside of basins, one below the other; from the topmost it runs all night."""
    T = Quick(name, 'clay clay water', '', '', seed, 2500, 512); g = T.g; ready(T, 'strata', -2.34, 2.34, high); H = np.linspace(.62, high, tiers); D = np.linspace(.62, -.62, tiers); ph = g.uniform(0, 6, tiers); fr = g.uniform(2.2, 3.4, tiers); X = np.linspace(-2.34, 2.34, 19); out = lambda j, x: D[j] + .24 * np.abs(np.sin(x * fr[j] * .62 + ph[j])) + .05 * np.sin(x * 5 + ph[j])
    for j in range(tiers):
        y1 = H[j]; y0 = H[j - 1] - .06 if j else -.06; z1 = out(j, X); V = np.array([(x, y0 + (y1 - y0) * t, z + b + .05 * math.sin(x * 7 + t * 5 + j)) for t, b in ((0, .10), (.35, .03), (.72, -.02), (1., .03)) for x, z in zip(X, z1)]); T.add((V, grid(None, 18, 3), None), T.st(CLAY if j % 2 else 'clay#bd866c')); L = np.column_stack([X, y1 + .02 * np.sin(X * 6 + j), z1 + .02]); T.add(tube(L, .075 * (1 + .3 * np.sin(X * 9 + j)), 5), T.st(PALE)); back = D[j + 1] - .02 if j < tiers - 1 else -.95; V = np.array([(x, y1 - .035, z) for z_ in (0, 1) for x, z in zip(X, z1 if z_ == 0 else np.full(19, back))]); T.add((V, grid(None, 18, 1), None), T.st(WINE, rough=.06))
        for _ in range(7): x = g.uniform(-2.2, 2.2); z = float(out(j, x)); l = (y1 - y0) * g.uniform(.4, .95); T.add(tube([(x, y1 + .03, z + .04), (x + .01, y1 - l * .5, z + .10), (x, y1 - l, z + .09)], [.05, .075, .015], 5), T.st(PALE if g.uniform() < .7 else 'clay#d8ac8e')); g.uniform() < .45 and T.spot((x + .02, y1, z + .07), .05, GORE_, .95, .12, (x, y1 - l * 1.1, z + .12))
    extra and extra(T, lambda j, x: V3(x, H[j], out(j, x))); return T
@make
def v_cure_wall_a(): return terraces('v_cure_wall_a', 5, 4.7)
@make
def v_cure_wall_b():
    """Two of the guests did not go in to supper."""
    def f(T, at): bather(T, at(1, -.9) + V3(0, -.12, -.30), 8, 1.25); bather(T, at(2, 1.1) + V3(0, -.16, -.26), -12, 1.15, leeches=8); p = at(3, -.5); T.add(tube([p + V3(-.1, .05, -.2), p + V3(-.08, .06, .12), p + V3(-.05, -.35, .20)], [.05, .045, .034], 6), T.st(SKIN_)); T.spot(p + V3(-.05, -.3, .2), .06, GORE_, .9, .2, p + V3(-.02, -1.2, .3))
    return terraces('v_cure_wall_b', 5, 4.6, f, 7)
wall('v_cure_wall_c', 'planks', 'c4ac90 8e5848 a87c3c', has='door:-1.0 lit:1.15', crown='eaves', roof='shingle#7a4a44', extra=lambda T, *_: (drape(T, (.35, 3.0, .16), (1.95, 3.0, .16), .5, T.st(STRIPE), None, 6, .05, .1, 12, 3), [number(T, (x, 2.72, .10), (0, 0, 1), .15, n) for x, n in ((-1.0, 3),)], T.add(cube((0, -.05, .55), (4.4, .22, .7), T.g, .01, .03), T.st(WHITEWOOD))))
wall('v_cure_wall_d', 'wattle', 'b08a5e 7a5238', crown='none', high=3.5, extra=lambda T, *_: [drape(T, (x, 3.4, .20), (x + w, 3.42, .20), l, T.st(c), None, 2, .05, .1, 6, 5) for x, w, l, c in ((-1.9, .8, 1.5, TOWEL), (-.7, .9, 1.9, 'linen#c49a88'), (.9, .7, 1.3, TOWEL))])
def pillar(name, h, torn=0):
    T = Quick(name, 'clay clay', '', '', None, 1500 if torn else 1900, 512 if not torn else 384); g = T.g; ready(T, 'dripstone', -.6, .6, h); y = -.05; r = .56
    while y < h: k = g.uniform(.42, .62); r2 = r * g.uniform(.80, .95); T.add(wob(lathe([(r * .92, y), (r, y + k * .30), (r * .96, y + k * .8), (r * .72, y + k)], 15), g, .02, 6), T.st(CLAY if g.uniform() < .6 else 'clay#bd866c')); P = lip(T, (0, 0, 0), r * .98, r * .98, y + k * .86, .055, 14, seed=y * 3, wave=.05); g.uniform() < .8 and runs(T, P, k * .8, 4, r=.035); y += k; r = max(.36, r2) if y < h * .7 else r * 1.08
    if torn: P = lip(T, (0, 0, 0), r * .8, r * .8, y - .05, .05, 12); pond(T, P, y - .09)
    return T
@make
def v_cure_post_a(): return pillar('v_cure_post_a', 5.2)
@make
def v_cure_stub(): return pillar('v_cure_stub', 1.5, 1)
@thing('v_cure_low', tris=850, out=384)
def _(T):
    """The lip of the lowest basin, with the lowest basin behind it."""
    g = T.g; X = np.linspace(-1., 1., 11); w = .10 * np.sin(X * 4.2); V = np.array([(x, y, z + q) for y, z in ((-.05, .36), (.20, .30), (.42, .16), (.50, .05), (.46, -.06)) for x, q in zip(X, w)]); T.add((V, grid(None, 10, 4), None), T.st(CLAY)); L = np.column_stack([X, .50 + .02 * np.sin(X * 9), w + .06]); T.add(tube(L, .07 * (1 + .25 * np.sin(X * 11)), 6), T.st(PALE)); T.add((np.array([(x, .44, z) for z in (0, 1) for x, z in zip(X, w + .02 if z == 0 else np.full(11, -.42))]), grid(None, 10, 1), None), T.st(WINE, rough=.06)); L2 = np.column_stack([X, np.full(11, .43), np.full(11, -.44)]); T.add(tube(L2, .065, 6), T.st(PALE)); T.add((np.array([(x, y, -.46) for y in (-.05, .42) for x in X]), grid(None, 10, 1)[:, ::-1], None), T.st(DEEP)); [T.add(tube([(x, .50, .12), (x, .30, .27), (x, .10, .36)], [.045, .06, .012], 5), T.st(PALE)) for x in g.uniform(-.9, .9, 6)]
beyond('v_cure_far', 'dunes', 'c08a70')
weed('v_cure_salt', 'fungus#e8cdb4', '', n=16, h=.22, w=.07, r=.30, lean=.8)
@thing('v_cure_drip', tris=420, out=256)
def _(T):
    """A step of it that has only begun."""
    P = lip(T, (0, 0, 0), .34, .30, .10, .05, 12, seed=2.); pond(T, P, .075); T.add(wob(put(dome(.40, .10, 11, 1), (0, -.02, 0)), T.g, .03), T.st(CLAY))

# ------------------------------------------------------------------------------------------------ the great thing, and what stands in the rooms
@thing('v_cure_great', great=True, out=768, light='#ff8a5a')
def _(T):
    """The Ox. It was led here with a cough. It is seven metres long now, it is held up with beams, thirty taps have been let into its flank, and it is still chewing."""
    g = T.g; hd = 'hide#a87058'; C = Clay(.075); C.egg(V3(0, 2.75, -.2), V3(2.05, 1.95, 2.75), None, .3); C.egg(V3(0, 3.1, 1.5), V3(1.5, 1.45, 1.4), None, .5); C.cap(V3(0, 3.2, 2.4), V3(0, 2.7, 3.25), .85, .55, .3); C.egg(V3(0, 2.55, 3.6), V3(.52, .50, .62), None, .2); C.cap(V3(0, 2.35, 3.8), V3(0, 1.95, 4.35), .36, .32, .15); C.egg(V3(0, 1.92, 4.42), V3(.34, .24, .22), None, .1); C.cap(V3(0, 1.95, 3.75), V3(.08, 1.66, 4.25), .24, .20, .08)
    for x in (-1, 1): C.cap(V3(x * 1.35, 1.6, 1.4), V3(x * 1.75, .75, 1.7), .42, .22, .3); C.cap(V3(x * 1.75, .75, 1.7), V3(x * 1.72, .1, 1.75), .20, .22, .1); C.cap(V3(x * 1.35, 1.5, -1.7), V3(x * 1.8, .75, -1.9), .46, .24, .3); C.cap(V3(x * 1.8, .75, -1.9), V3(x * 1.76, .1, -1.85), .21, .23, .1); C.egg(V3(x * .50, 2.95, 3.5), V3(.12, .10, .14), None, .1, op=1)
    C.egg(V3(0, 1.0, -.9), V3(.62, .42, .6), None, .25); V, F, N = C.skin(); v, f = fewer(V, F, 2500); T.add((v, f, None), T.st(hd), fine=(V, N)); q = on(V, F)
    for x in (-1, 1): T.add(tube(spline([(x * .34, 2.95, 3.45), (x * .85, 3.05, 3.50), (x * 1.20, 3.45, 3.75), (x * 1.10, 3.85, 3.95)], 3), np.linspace(.13, .015, 10), 7), T.st('horn#6a5444')); T.add(lump((.085, .085, .07), g, (x * .44, 2.72, 3.98), .02, 1), T.st('fat#e0cdb8')); T.spot((x * .44, 2.72, 4.05), .05, (.02, .01, .01), 1, .2); T.add(tube([(x * .45, 2.72, 3.4), (x * .95, 2.55, 3.35), (x * 1.15, 2.28, 3.42)], [.07, .15, .03], 6, flat=.4), T.st(hd)); [T.spot((x * .12, 1.98, 4.63), .06, (.03, .012, .012), 1, .3)]
    T.spot((0, 1.72, 4.5), .22, (.12, .03, .03), .9, .3); T.add(blades(np.array([(g.uniform(-.2, .3), 1.70, 4.45) for _ in range(12)]), (0, -.6, 1), g, 12, .45, .03), T.st('straw#c8a860'))
    S = [(x, y, z) for y, zs in ((1.75, (-1.9, -1.2, -.5, .2, .9)), (2.35, (-2.1, -1.4, -.7, .0, .7, 1.4)), (2.95, (-1.8, -1.0, -.2, .6))) for z in zs for x in (-1, 1)]
    for x, y, z in S:
        h = T.g.normal(0, .05); o = V3(x * 3.2, y, z + h); hit = q.tree.ray_cast(Vector(o), Vector((-x, 0, 0)))
        if hit[0] is None: continue
        p = V3(*hit[0]); n = V3(x, -.05, 0); T.add(tube([p - n * .06, p + n * .16, p + n * .24, p + n * .24 - UP * .10], [.05, .045, .036, .028], 6), T.st(BRASS)); T.add(slab(p + n * .16 + UP * .03, (.03, .09, .10)), T.st(BRASS)); T.spot(p, .13, BRUISE, .9, .4); T.spot(p + n * .0 - UP * .1, .05, GORE_, .95, .12, p - UP * g.uniform(.4, .9) - n * .12)
    for x, y, z, tz in ((-3.0, 3.3, .8, 1.4), (-3.1, 3.2, -1.2, -1.5), (3.0, 3.3, .7, 1.3), (3.1, 3.2, -1.3, -1.6), (2.7, 2.6, -2.8, -3.2), (-2.7, 2.6, -2.8, -3.2)): b = V3(x * .60, y, z); a = V3(x, -.1, tz); T.add(plank(a, b, .24, .20, g, unit(V3(x, .6, 0)), .02, .004, 2), T.st('beam#7a5a44')); T.add(slab(b - UP * .05, (.55, .12, .55), (0, 0, -40 * np.sign(x))), T.st('beam#8a684e'))
    for x in (-2.35, 2.35): T.add(plank((x, .62, -2.4), (x, .62, 1.6), .46, .08, g, (0, 1, 0), .02), T.st(WHITEWOOD)); [T.add(cube((x, -.05, z), (.14, .66, .30), g, .01), T.st('beam#7a5a44')) for z in (-2.0, -.4, 1.2)]; [T.add(lathe([(.10, .0), (.15, .24), (.13, .24), (.11, .18), (.001, .18)], 9), T.st('copper#b07a50'), at=(x, .66, z)) for z in (-1.9, -1.2, -.5, .2, .9)]
    T.add(tube(spline([(0, 4.6, -.6), (1.3, 4.1, -.6), (2.05, 2.9, -.55), (1.6, 1.4, -.6), (0, .85, -.6), (-1.6, 1.4, -.6), (-2.05, 2.9, -.55), (-1.3, 4.1, -.6), (0, 4.6, -.6)], 2), .055, 5), T.st('rope#a88a64')); number(T, V3(1.72, 3.6, 1.3), (.8, .55, .1), .32, 5); number(T, V3(1.55, 3.95, .2), (.6, .75, 0), .34, 4)
    for x in (-2.35, 2.35): m = lamp_(T.name + f'_l{x}', 'jar', '#ff8a5a', 'a87c3c 8e5848', on='floor', many=1); T.borrow(m, (x, .66, 1.35), 0, .9)
def hang(T, at, k=1., light='#ff9a62'): type(T).borrow(T, lamp_(T.name + '_light', 'jar', light, 'a87c3c 8e5848', on='floor', many=1), at, 0, k)
@thing('v_cure_basin', tris=2500, out=512)
def _(T):
    """A basin for one. It is the right warmth. It is always the right warmth, for four breaths."""
    g = T.g; tub(T, (0, 0, 0), 1.30, .55, 1.3, 3); bather(T, (-.45, .30, -.62), 25, 1.2, leeches=4); T.add(plank((-.2, .62, 1.12), (1.0, .62, 1.02), .24, .04, g, (0, 1, 0)), T.st(WHITEWOOD)); T.add(wob(put(dome(.16, .10, 8, 2), (.7, .66, 1.05), (0, 0, 0), (1.4, 1, .8)), g, .05), T.st(TOWEL)); leechjar(T, (.2, .65, 1.08), .75, 3)
@thing('v_cure_hut', tris=2500, out=512)
def _(T):
    """A bathing hut on wheels, so that nobody need be seen. The curtain is drawn, and what has come out under it is not water."""
    g = T.g; W_ = [T.st(WHITEWOOD), T.st('board#b0967c'), T.st('board#a0605a')]; T.add(cube((0, .62, -.1), (1.75, .12, 1.7), g, .006), T.st('beam#7a5a44'))
    for s in (-1, 1): [T.add(plank((s * .84, .72, z), (s * .84, 2.45, z), .27, .05, g, (s, 0, 0), .02, .002, 1), W_[i % 2 * 2 if i % 3 else 0]) for i, z in enumerate(np.linspace(-.80, .60, 6))]; [T.add(put(tube([(math.cos(a) * .42, math.sin(a) * .42, 0) for a in np.linspace(0, TAU, 15)], .05, 5), (s * 1.0, .42, z), (0, 90, 0)), T.st('beam#7a5a44')) for z in (-.65, .45)]; [T.add(tube([(s * 1.0, .42, z), (s * 1.0, .42 + math.cos(a) * .40, z + math.sin(a) * .40)], .022, 4), T.st('beam#8a684e')) for z in (-.65, .45) for a in np.arange(6) / 6 * TAU]; [T.add(tube([(s * .8, .42, z), (s * 1.10, .42, z)], .06, 6), T.st('blackiron')) for z in (-.65, .45)]
    [T.add(plank((x, .72, -.92), (x, 2.45, -.92), .28, .05, g, (0, 0, -1), .02, .002, 1), W_[i % 2 * 2]) for i, x in enumerate(np.linspace(-.72, .72, 6))]; X = np.linspace(-1.05, 1.05, 9); V = np.array([(x, 2.45 + .42 * (1 - (x / 1.05) ** 2) + .02, z) for z in (-1.1, .92) for x in X]); T.add((V, grid(None, 8, 1)[:, ::-1], np.array([(x, z) for z in (0, 2) for x in X])), T.st(STRIPE)); [T.add((np.array([(x, y, z) for y in (0, 1) for x in X]) * [1, 0, 1] + np.array([(0, (2.45 + .42 * (1 - (x / 1.05) ** 2)) * y + 2.40 * (1 - y), 0) for y in (0, 1) for x in X]), grid(None, 8, 1), None), T.st(WHITEWOOD)) for z in (.72,)]
    drape(T, (-.80, 2.42, .74), (.80, 2.42, .74), 1.62, T.st(STRIPE), None, 7, .06, .12, 16, 6); [T.add(cube((0, .02 + .2 * i, 1.35 - .24 * i), (.9, .12, .26), g, .006), T.st(WHITEWOOD)) for i in range(3)]; [T.add(plank((x, .0, 1.44), (x, .58, .74), .16, .05, g, (1, 0, 0), .01), T.st('beam#7a5a44')) for x in (-.47, .47)]; T.spot((.1, .72, .80), .22, GORE_, .95, .15, (.15, .02, 1.6)); T.add(tube([(.30, .74, .72), (.34, .72, .98), (.33, .55, 1.12)], [.05, .042, .03], 6), T.st(SKIN_)); T.add(lump((.045, .06, .03), g, (.33, .49, 1.14), .1, 1), T.st(SKIN_)); number(T, (.0, 2.60, .74), (0, 0, 1), .13, 3)
@thing('v_cure_kitchen', tris=2500, out=512, light='#ff9a62')
def _(T):
    """The kitchen: small ones, middling ones, and the jar that has a stone on its lid."""
    g = T.g; [T.add(plank((-1.35, .86, z), (1.35, .86, z), .27, .06, g, (0, 1, 0), .02), T.st(WHITEWOOD)) for z in (-.28, 0, .28)]; [T.add(cube((x, -.05, z), (.11, .9, .11), g, .006), T.st('beam#7a5a44')) for x in (-1.2, 1.2) for z in (-.3, .3)]; [leechjar(T, p, k, n) for p, k, n in (((-1.1, .89, -.15), .7, 2), ((-.75, .89, -.2), .8, 3), ((-.35, .89, -.18), 1.0, 4), ((.15, .89, -.12), 1.35, 5))]
    T.add(lathe([(.30, .0), (.38, .55), (.40, .60), (.36, .60), (.33, .50), (.001, .48)], 13), T.st('copper#b07a50'), at=(.85, .89, .0)); T.add(put(dome(.33, .01, 12, 1), (.85, 1.40, 0)), T.st(WINE)); [leech(T, (.85 + math.cos(a) * .38, 1.46, math.sin(a) * .38), (math.cos(a), .5, math.sin(a)), 2.1) for a in (.6, 1.5, 2.6)]; hang(T, (-.1, .89, .28), .8)
    T.add(slab((-.75, .90, .20), (.55, .03, .32), (0, 8, 0)), T.st('board#8a5a48')); T.add(tube([(-.95, .96, .2), (-.70, .97, .2), (-.50, .95, .22)], [.055, .06, .05], 7), T.st(SKIN_)); [leech(T, (x, 1.01, .2), (0, 1, .1), 1.) for x in (-.9, -.72, -.58)]; T.add(cube((-.35, .90, .22), (.05, .02, .30), g, .002), T.st('steel')); T.spot((-.7, .93, .25), .22, GORE_, .95, .15, (-.6, .4, .42)); T.add(lathe([(.24, 0), (.29, .30), (.26, .30), (.24, .24), (.001, .22)], 11), T.st('board#a88468'), at=(.4, -.02, .55)); [leech(T, (.4 + x, .30, .55 + z), (x, 1, z), 1.6) for x, z in ((.12, .1), (-.1, .05), (.0, -.12))]
@thing('v_cure_couch', tris=2400, out=512)
def _(T):
    """The doctor's couch, and a patient who was told it would only take a moment. Forty cups; one can count the moments."""
    g = T.g; [T.add(cube((x, -.05, z), (.09, .5, .09), g, .005), T.st('beam#7a5a44')) for x in (-1.0, .95) for z in (-.32, .32)]; T.add(cube((0, .42, 0), (2.2, .14, .80), g, .006), T.st('hide#7a3a34')); T.add(put(cube((0, 0, 0), (.62, .14, .78), g, .006), (-1.08, .52, 0), (0, 0, -38)), T.st('hide#7a3a34')); S = T.st(SKIN_); T.add(tube([(-.75, .72, 0), (-.40, .70, 0), (.0, .68, 0), (.30, .67, 0)], [.10, .19, .165, .16], 9, flat=.72), S); T.add(lump((.115, .11, .092), g, (-1.0, .88, .02), .05, 1), S); T.add(tube([(-.72, .74, 0), (-.86, .81, .01), (-.98, .87, .02)], [.075, .058, .06], 7), S)
    for s in (-1, 1): T.add(tube([(.25, .66, s * .09), (.72, .72, s * .13), (1.12, .60, s * .12)], [.095, .072, .05], 6), S); T.add(lump((.05, .08, .04), g, (1.18, .64, s * .12), .1, 1), S); T.add(tube([(-.55, .70, s * .20), (-.25, .62, s * .40), (-.12, .40, s * .50)], [.06, .05, .035], 6), S)
    [cup(T, (x, .80 + .02 * (1 - abs(z) * 4), z), (0, 1, z * 2.2), g.uniform(.035, .05)) for x, z in ((-.62, -.09), (-.60, .08), (-.45, .0), (-.42, .15), (-.30, -.12), (-.25, .06), (-.10, -.04), (-.06, .13), (.10, -.09), (.12, .07), (.60, -.13), (.62, .13))]; T.spot((-.3, .82, 0), .35, BRUISE, .8, .4); T.spot((-.1, .5, .42), .14, GORE_, .95, .15, (-.05, .0, .55)); T.spot((-1.05, .86, .13), .03, (.04, .01, .01), 1, .4)
    T.add(lathe([(.30, 0), (.34, .04), (.05, .10), (.04, .62), (.24, .66), (.26, .70), (.001, .70)], 11), T.st(BRASS), at=(-.35, -.03, .85)); [cup(T, (-.35 + x, .68, .85 + z), (0, 1, 0), .045) for x, z in ((.10, .05), (-.08, .08), (.0, -.10))]
small('v_cure_jar', 'jar', 'c9967a 8e3a40 a88a64', many=2)
@thing('v_cure_jars', tris=900, out=384)
def _(T):
    """What the kitchen has sorted, put down where one can fall over it."""
    leechjar(T, (0, 0, 0), 1.7, 5); leechjar(T, (.42, 0, .18), 1.15, 3); leechjar(T, (-.34, 0, .28), 1.0, 3)
@thing('v_cure_pail', tris=800, out=384)
def _(T):
    """A steaming pail with a yoke's hook still in its handle."""
    T.add(lathe([(.21, 0), (.28, .44), (.25, .44), (.23, .33), (.001, .32)], 12), T.st('copper#b07a50')); [T.add(tube(ring((0, y, 0), r, 12), .014, 4), T.st('brass#7a5a34')) for y, r in ((.05, .222), (.40, .28))]; T.add(put(dome(.245, .01, 11, 1), (0, .34, 0)), T.st(WINE)); T.add(tube([(-.27, .42, 0), (-.20, .68, .02), (0, .78, .04), (.20, .68, .02), (.27, .42, 0)], .014, 4), T.st('blackiron')); [leech(T, (math.sin(a) * .27, .40, math.cos(a) * .27), (math.sin(a), .4, math.cos(a)), 1.3) for a in (.2, 1.1, 3.9)]; T.spot((.1, .40, .25), .07, GORE_, .9, .15, (.14, .02, .30)); T.add(wob(put(dome(.20, .06, 9, 1), (.42, 0, .2)), T.g, .06), T.st(TOWEL))
@thing('v_cure_stool', tris=850, out=384)
def _(T):
    """A wicker chair on which somebody waited for his turn; his slippers waited longer."""
    g = T.g; [T.add(tube([(x, -.02, z), (x * .9, .44, z * .9)], .026, 5), T.st(WICK)) for x in (-.26, .26) for z in (-.24, .24)]; T.add(put(tube(ring((0, 0, 0), .30, 12), .035, 5), (0, .44, 0)), T.st(WICK)); T.add(put(dome(.29, .03, 11, 1), (0, .43, 0)), T.st('wicker#c49e70')); P = [(math.cos(a) * .30, .46 + .52 * math.sin(max(0, -math.sin(a)) * math.pi / 2), math.sin(a) * .28) for a in np.linspace(math.pi, TAU, 11)]; T.add(tube(P, .030, 5), T.st(WICK)); [T.add(tube([(p[0] * .97, .45, p[2] * .97), p], .012, 3), T.st('wicker#7a5a3c')) for p in P[1:-1]]; [T.add(tube([(x, .02, .42), (x + .01, .03, .56), (x, .02, .64)], [.045, .05, .03], 6, flat=.5), T.st('wool#8a3a40')) for x in (-.09, .08)]; T.add(wob(put(dome(.20, .10, 8, 2), (.02, .46, .02)), g, .06), T.st(TOWEL)); T.spot((.03, .55, .05), .09, GORE_, .9, .3)

# ------------------------------------------------------------------------------------------------ light, and the way up
lamp('v_cure_lamp_a', 'jar', '#ff9a62', 'a87c3c 8e5848', on='stand', foot='hook', high=1.7, size=1.35)
lamp('v_cure_lamp_b', 'bowl', '#ff7a5a', 'c9967a e6c4a8', on='floor', size=1.15)
lamp('v_cure_lamp_c', 'jar', '#ff9a62', 'a87c3c 8e5848', on='wall', size=1.2)
@make
def v_cure_stair():
    """One goes up through the basins: every step holds a hand's breadth of it."""
    from quickparts import STAIR
    T = Quick('v_cure_stair', 'clay clay water', '', '', None, 2500, 512); g = T.g; T.s, T.kind, T.holes = 1, 'rock', []; X = np.linspace(-2, 2, 15)
    for i in range(8):
        y = .25 * (i + 1); z = Z(i) + .05 * np.abs(np.sin(X * 1.7 + i * 1.3)) - .06; V = np.array([(x, y - q, a + b) for q, b in ((.30, .06), (.12, .02), (.02, .02)) for x, a in zip(X, z)]); T.add((V, grid(None, 14, 2), None), T.st(CLAY if i % 2 else 'clay#bd866c')); T.add(tube(np.column_stack([X, np.full(15, y - .03), z]), .034, 5), T.st(PALE)); V = np.array([(x, y - .012, a) for k in (0, 1) for x, a in zip(X, z if k == 0 else np.full(15, Z(i) - .54))]); T.add((V, grid(None, 14, 1), None), T.st('clay#d8ac8e')); c = g.uniform(-1.3, 1.3); w = g.uniform(.45, .8); m = [(c + math.cos(a) * w, y - .006, Z(i) - .27 + math.sin(a) * .16) for a in np.linspace(0, TAU, 12)]; pond(T, np.array(m), y - .004)
        [(lambda x: T.add(tube([(x, y - .02, Z(i) + .02), (x, y - .14, Z(i) + .05), (x, y - .24, Z(i) + .05)], [.03, .04, .01], 4), T.st(PALE)))(g.uniform(-1.9, 1.9)) for _ in range(3)]
    for s in (-1, 1): Q = np.array([(s * 2.05, .30, 1.9), (s * 2.08, .85, 1.0), (s * 2.05, 1.35, 0), (s * 2.08, 1.85, -1.0), (s * 2.05, 2.30, -1.95)]); T.add(tube(spline(Q, 2), .17, 8), T.st(CLAY)); T.add((np.array([(s * 2.12, y, z) for y0, y1, z in ((-.1, .3, 1.95), (-.1, .8, 1.0), (-.1, 1.3, 0), (-.1, 1.8, -1.0), (-.1, 2.25, -1.98)) for y in (y0, y1)]), np.array([f for i in range(4) for f in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))]), None), T.st(DEEP))
    for p in T.P: p['V'][:, 2] = np.clip(p['V'][:, 2], -2.02, 2.14); p['V'][:, 0] = np.clip(p['V'][:, 0], -2.4, 2.4)
    T.sort = 'stair'; T.brk = None; return T

# ------------------------------------------------------------------------------------------------ those who take the cure
WET, WET2, WINE_ = ((.42, .245, .205), .42), ((.30, .16, .15), .40), ((.090, .018, .032), .22)
def flat(q):
    """A beast wants its colours in one row, a body takes (colour, roughness) too: this takes both."""
    return lambda x: q.stuff((*x[0], *x[1:]) if isinstance(x, tuple) and isinstance(x[0], tuple) else x)
def teethring(T, q, c, n, r, rows, st, bone, k=1.):
    n = unit(n); u = unit(np.cross(n, [0, 1, .1] if abs(n[1]) < .8 else [1., 0, 0])); v = np.cross(n, u)
    for j, (R, z, m, l) in enumerate(rows): [T.add(tube([c + (u * math.cos(a) + v * math.sin(a)) * R * r + n * z * r, c + (u * math.cos(a) + v * math.sin(a)) * (R - l * .75) * r + n * (z + l * .35) * r], [.055 * r, .006], 4), st, bone=bone) for a in (np.arange(m) + .5 * j) / m * TAU]
def leechon(T, q, n, st, where, k=1.):
    for p, d, b in where(n): leech(T, p, d, k, st, b)
@make
def v_cure_leechman():
    """The leech man: he took the cure until there was only one opening left in him, and it is round."""
    def more(T, at, q):
        k = q.k; g = T.g; N = at['neck'] + V3(0, -.02, 0); d = unit(V3(0, .62, 1.)); st = q.stuff(WET); c = N + d * .12 * k; R = towards([0, 1, 0], d); f = lambda m: (m[0] @ R.T + N, m[1], None); T.add(f(wob(lathe([(.150 * k, -.14 * k), (.158 * k, .0), (.150 * k, .12 * k), (.195 * k, .21 * k), (.205 * k, .25 * k), (.170 * k, .265 * k), (.125 * k, .20 * k), (.085 * k, .06 * k), (.001, -.02 * k)], 18), g, .012, 7)), st, bone='neck'); T.spot(N + d * .16 * k, .125 * k, (.16, .012, .016), 1, .12, N + d * .05 * k); teethring(T, q, N + d * .235 * k, d, .18 * k, ((.86, 0, 15, .42), (.66, -.30, 12, .40), (.46, -.62, 9, .34)), 'oldtooth', 'neck')
        [T.add(lump(np.array([.030, .022, .030]) * k, g, N + (R @ V3(math.cos(a) * .155, .10 + .03 * (i % 2), math.sin(a) * .155)) * k, .1, 1), q.stuff(WET2), bone='neck') for i, a in enumerate(np.arange(9) / 9 * TAU)]
        lc = q.stuff(WINE_)
        for i in range(9): x, y = g.uniform(-.17, .17), g.uniform(.95, 1.45); p = q(x, y, 0) + V3(0, 0, .0); h = q.ask(V3(p[0], p[1], .5 * k)); leech(T, h[0], h[1], 1.25 * k, lc, 'chest' if y > 1.25 else 'spine')
        for s in 'LR': A, B = at['fore' + s], at['hand' + s]; [leech(T, A + (B - A) * t + V3(0, .0, .042) * k, (0, .1, 1), 1.0 * k, lc, 'fore' + s) for t in (.25, .6)]
    return QB.body('v_cure_leechman', tall=1.98, wide=1.02, deep=1.15, gaunt=.35, belly=.75, bulk=.9, lean=10, neck=.8, arm=1.12, head='none', skin=WET, wears=[('skirt', ((.42, .36, .30), .9), dict(long=.52)), ('sash', ((.20, .035, .045), .8))], claws=.022, blood=.75, extra=more)
@make
def v_cure_cow():
    """The bloated cow: a barrel on four sticks, with a number on it. It is full. It would only take a pin."""
    def more(T, at, q):
        g = T.g; s = q.s; C = Clay(.012 * s); c = (at['hips'] + at['chest']) / 2 + V3(0, .02, .0) * s; C.egg(c, V3(.60, .56, .80) * s, None, .06, 1, 'spine' if 'spine' in at else 'hips'); C.egg(c + V3(0, .06, .42) * s, V3(.42, .42, .42) * s, None, .10, 1, 'chest'); C.egg(c + V3(.03, -.42, -.30) * s, V3(.24, .20, .24) * s, None, .08, 1, 'hips'); [C.cap(c + V3(x, -.55, z) * s, c + V3(x * 1.2, -.70, z) * s, .045 * s, .03 * s, .03 * s, 1, 'hips') for x in (-.08, .12) for z in (-.38, -.22)]; q.skin(C, 2000, flat(q)(((.46, .285, .235), .36)), soft=.05 * s, tag='bag'); b = 'spine' if 'spine' in at else 'hips'; O = V3(*c)
        for _ in range(7): a, e = g.uniform(0, TAU), g.uniform(-.5, 1.1); T.spot(O + V3(math.cos(a) * math.cos(e) * .58, math.sin(e) * .54, math.sin(a) * math.cos(e) * .78) * s, g.uniform(.12, .22) * s, (.12, .055, .045), .85, .5)
        for i in range(12): a = g.uniform(0, TAU); P = [O + V3(math.cos(a + .25 * j) * .605, .10 * math.sin(j * 1.7 + i) + g.uniform(-.2, .25) * (j == 0), math.sin(a + .25 * j) * .805) * s for j in range(4)]; T.add(tube(P, np.array([.004, .010, .008, .002]) * s, 4), flat(q)(((.20, .04, .075), .4)), bone=b)
        p = O + V3(.605, .06, -.05) * s; w = flat(q)(((.62, .58, .50), .9)); T.add(tube([p + V3(0, math.sin(a), math.cos(a)) * .15 * s for a in np.linspace(0, TAU, 12)], .012 * s, 4), w, bone=b); [T.add(tube([p + V3(.0, -.08, z) * s, p + V3(.0, .08, z + .02) * s], .011 * s, 4), w, bone=b) for z in (-.05, .0, .05)]
        for x, y, z in ((-.60, -.05, .15), (.58, -.18, .35), (-.57, -.2, -.35)): p = O + V3(x, y, z) * s; o = V3(np.sign(x), -.1, 0); T.add(tube([p - o * .04 * s, p + o * .09 * s, p + o * .12 * s - UP * .06 * s], [.026 * s, .022 * s, .014 * s], 6), flat(q)(((.30, .19, .07), .4, .6)), bone=b); T.spot(p - UP * .05 * s, .03 * s, GORE_, .95, .15, p - UP * .35 * s)
    return QT.beast('v_cure_cow', 'quad', like='bull', size=1.0, leg=1.20, bulk=1.05, long=.86, hide='bald', tone=(1.55, 1.12, .98), horns='bull', eyes='white', tail='rat', blood=.45, extra=more, neck=.8)
@make
def v_cure_ticklord():
    """The tick lord: a skin full of other people as high as a door, and buttoned in at the top of it a small gentleman who has never had to walk."""
    def more(T, at, q):
        g = T.g; s = q.s; O = V3(*at['hips']); R = .62 * s; top = O + UP * R * .93; coat, silk, sk, wt = flat(q)(((.050, .020, .030), .8)), flat(q)(((.025, .022, .028), .35)), flat(q)(((.52, .36, .30), .5)), flat(q)(((.60, .54, .46), .85))
        for i in range(14):                                                 # veins and folds that run together under his waistcoat
            a = i / 14 * TAU; P = [O + V3(math.cos(a + .06 * j) * math.sin(e), math.cos(e), math.sin(a + .06 * j) * math.sin(e)) * R * 1.0 for j, e in enumerate((.25, .6, 1.0, 1.5, 2.1))]; T.add(tube(P, np.array([.030, .024, .018, .012, .003]) * s, 4), flat(q)(((.24, .030, .050), .3)), bone='ball')
        for a in np.arange(8) / 8 * TAU: e = 1.35 + .25 * math.sin(a * 3); p = O + V3(math.cos(a) * math.sin(e), math.cos(e), math.sin(a) * math.sin(e)) * R; o = unit(p - O); T.add(tube([p, p + o * .16 * s + UP * .05 * s, p + o * .24 * s - UP * .10 * s], [.028 * s, .018 * s, .003], 5), flat(q)(((.10, .035, .030), .4)), bone='ball')
        T.add(lathe([(.30 * s, -.10 * s), (.27 * s, .02 * s), (.15 * s, .10 * s), (.12 * s, .22 * s), (.17 * s, .36 * s), (.10 * s, .44 * s), (.045 * s, .47 * s)], 14), coat, at=tuple(top), bone='hips'); T.add(lathe([(.045 * s, .45 * s), (.048 * s, .53 * s)], 8), wt, at=tuple(top), bone='hips'); [T.add(lump(.016 * s, g, top + V3(0, y, z) * s, 0, 1), flat(q)(((.45, .32, .10), .4, .6)), bone='hips') for y, z in ((.04, .245), (.12, .142), (.20, .125), (.28, .150))]
        h = top + V3(0, .60, .02) * s; T.add(lump(V3(.085, .105, .095) * s, g, h, .04, 1), sk, bone='hips'); T.add(tube([h + V3(0, .0, .08) * s, h + V3(0, -.02, .14) * s, h + V3(0, -.10, .17) * s], np.array([.020, .018, .003]) * s, 5), sk, bone='hips'); T.add(lathe([(.150 * s, .0), (.152 * s, .012 * s), (.085 * s, .02 * s), (.090 * s, .20 * s), (.001, .205 * s)], 13), silk, at=tuple(h + V3(0, .055, -.01) * s), rot=(-6, 0, 7), bone='hips'); [T.add(lump(.014 * s, g, h + V3(x * .034, .02, .088) * s, 0, 1), flat(q)(((.95, .55, .25), .3)), bone='hips') for x in (-1, 1)]; [T.add(tube([h + V3(0, -.045, .09) * s, h + V3(x * .05, -.035, .095) * s, h + V3(x * .09, .0, .07) * s], np.array([.010, .010, .002]) * s, 4), silk, bone='hips') for x in (-1, 1)]
        for x in (-1, 1): e = top + V3(x * .32, .22, .10) * s; hd = top + V3(x * (.36 if x > 0 else .18), .06 if x > 0 else .16, .30) * s; T.add(tube([top + V3(x * .15, .37, .0) * s, e, hd], np.array([.055, .044, .034]) * s, 7), coat, bone='hips'); T.add(lump(.036 * s, g, hd + V3(0, -.01, .03) * s, .1, 1), wt, bone='hips')
        c = top + V3(.36, .05, .33) * s; T.add(tube([c + V3(.0, .10, .0) * s, c + V3(.02, -.55, .10) * s], .012 * s, 5), silk, bone='hips'); T.add(lump(.028 * s, g, c + V3(0, .12, 0) * s, 0, 1), flat(q)(((.45, .32, .10), .35, .6)), bone='hips')
    return QT.beast('v_cure_ticklord', 'roller', like='ball', size=1.48, hide='wet', tone=(1.9, .42, .52), blood=.5, extra=more, height=2.75)
@make
def v_cure_glassback():
    """The glass back: his doctor was thorough. He walks bent under what has been put on him, takes one off with a small sound, and throws it."""
    def more(T, at, q):
        g = T.g; k = q.k; gl, dk = q.stuff(((.52, .40, .36), .10)), q.stuff(((.20, .022, .035), .22)); n = 0
        for y in np.linspace(.98, 1.60, 7):
            for x in np.linspace(-.20, .20, 5 if int(y * 10) % 2 else 4):
                p = q(x, y, 0); h = q.ask(V3(p[0], p[1], -.9 * k)); r = g.uniform(.042, .062) * k; b = 'chest' if y > 1.22 else 'spine'
                if g.uniform() < .9: d = unit(V3(*h[1]) + V3(0, .1, 0)); cup(T, V3(*h[0]) - d * .004, d, r, (gl, dk), b); T.spot(h[0], r * 1.5, BRUISE, .9, .4)
        for s in 'LR':
            for u, v, m in (('arm', 'fore', 3), ('fore', 'hand', 2)): A, B = at[u + s], at[v + s]; X = -1 if s == 'R' else 1; [cup(T, A + (B - A) * (i + .5) / m + V3(X * .045, .01, -.02) * k, V3(X, .35, -.45), .040 * k, (gl, dk), u + s) for i in range(m)]
        for a in (-.5, .1, .6): h = q.ask(q.p(a * .08, .10, -.5)); cup(T, h[0], h[1], .036 * k, (gl, dk), 'head')
    return QB.body('v_cure_glassback', tall=1.88, wide=1.06, gaunt=.80, hump=.95, lean=30, arm=1.20, head='bare+wraps', skin=((.44, .27, .23), .5), wears=[('breeches', ((.34, .29, .24), .9)), 'cord'], R=('jar', ((.50, .36, .32), .12)), blood=.55, extra=more)
@make
def v_cure_gadfly():
    """The gadfly: as big as a hen, and it comes in threes. Its belly is a lamp of somebody."""
    def more(T, at, q):
        s = q.s; b = 'tail2' if 'tail2' in at else 'tail1' if 'tail1' in at else 'hips'; p = V3(*at[b]); T.add(lump(V3(.105, .100, .155) * s, T.g, p + V3(0, -.03, -.05) * s, .04, 2), flat(q)(((.52, .030, .030), .16)), bone=b); T.r['glow'] = ((.55, .06, .05), .40, .7)
    return QT.beast('v_cure_gadfly', 'flyer', like='wasp', size=1.45, hide='chitin', tone=(1.3, .75, .7), eyes=(.42, .12, .05), blood=.5, extra=more)
@make
def v_cure_crown():
    """The Leech Crown. What one sees of it first is a ring of spikes ten paces across, all round oneself; that is the rim of its mouth. Then five metres of it lie down beside the basins and drink them dry."""
    def more(T, at, q):
        g = T.g; s = q.s; H = V3(*at['head']); tip = V3(*T.tips['head']); d = unit(tip - H); u = V3(1, 0, 0); v = np.cross(d, u); r = .20 * s; h = np.linalg.norm(tip - H); gd = flat(q)(((.52, .37, .15), .42, .5)); bn = flat(q)(((.62, .50, .36), .4))
        T.add(tube([H + d * h * .30 + (u * math.cos(a) + v * math.sin(a)) * r * 1.02 for a in np.linspace(0, TAU, 19)], .030 * s, 6), gd, bone='head')
        for i, a in enumerate(np.arange(13) / 13 * TAU): o = u * math.cos(a) + v * math.sin(a); l = (.30 if i % 2 else .20) * s; p = H + d * h * .32 + o * r; T.add(tube([p - d * .03 * s, p + (o * .55 + d * .75) * l * .5, p + (o * .55 + d * 1.0) * l], np.array([.034, .024, .003]) * s, 6), bn if i % 2 else gd, bone='head')
        lc = flat(q)(((.60, .30, .20), .25)); Bn = [b for b in ('tail9', 'tail8', 'tail7', 'tail6', 'tail5', 'tail4', 'tail3', 'tail2', 'tail1', 'hips', 'spine', 'chest', 'neck') if b in at]
        for i, (a, b) in enumerate(zip(Bn, Bn[1:])):                        # stripes down its sides, and in each somebody it has not finished with
            A, B = V3(*at[a]), V3(*at[b])
            for x in (-1, 1): p = q.ask((A + B) / 2 + V3(x * 1.2 * s, .06 * s, 0)); T.add(put(lump(V3(.05, .05, .09) * s, g, (0, 0, 0), .1, 1), tuple(V3(*p[0]))), lc, bone=b)
            if i % 3 == 1: p = q.ask((A + B) / 2 + V3(g.choice([-.5, .5]) * s, 1.5 * s, 0)); T.add(lump(V3(.055, .070, .050) * s, g, V3(*p[0]), .06, 1), flat(q)(((.40, .22, .17), .4)), bone=b); [T.spot(V3(*p[0]) + V3(x * .02, .045, .035) * s, .014 * s, (.05, .01, .015), 1, .3) for x in (-1, 1)]
    return QT.beast('v_cure_crown', 'worm', like='leech', size=3.05, hide='slime', tone=(1.55, .42, .50), head='maw', thick=1.12, long=1.02, headsize=1.18, eyes='none', guardian=True, blood=.6, extra=more, tris=5200)
