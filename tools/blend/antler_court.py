"""The Antler Court, everything of it: a hunting palace of which the wood has kept the manners. Moss for carpets, antlers for vaults, candles on both, and a long table laid with hooves."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT, quickthing as K
from quickground import ground
BOOK = {}
from quickplace import wall, post, stub, low, beyond, lamp, small, stair, thing, weed
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(court_horn=((.50, .42, .27), 1, one, .52, 0), court_wax=((.72, .64, .44), 1, one, .40, 0), court_flame=((1., .84, .46), 1, one, .6, 0), court_moss=(TEX + 'moss_1_c.webp', .8, (.92, 1.14, .74), .96, 0), court_velvet=(TEX + 'moss_1_c.webp', .5, (.60, .84, .54), .92, 0),
    court_wine=((.150, .026, .034), 1, one, .74, 0), court_lace=((.62, .57, .46), 1, one, .88, 0), court_black=((.036, .032, .036), 1, one, .70, 0), court_veil=((.52, .50, .44), 1, one, .80, 0), court_plate=((.34, .32, .27), 1, one, .42, .5), court_gland=((.40, .090, .075), 1, one, .28, 0), court_hoof=((.055, .045, .038), 1, one, .42, 0), court_white=((.64, .60, .50), 1, one, .82, 0)) if 'TEX' in globals() else {}
IV, IVL, IVD, MB, MO, MD, WAX, FLAME, HOOF = 'bone#b8a67c', 'bone#ccbc94', 'bone#83724e', 'limestone#b6a680', 'moss#4a6632', 'moss#2f431e', 'tooth#d8c898', 'glow#ffdc92', 'horn#2e2620'
GORE_, SOIL = (.15, .016, .012), (.060, .058, .036)

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('court_a', 'marble', '#a8976c #57593a #6e5e3c #8a7440', pattern='star8', big=170, veins=.5, metal=.30, cracked=.45, lost=.03, across=3.4, over='moss', much=.30, overc='#465022', light=.86, sat=.72, dirt=.4)
ground('court_b', 'grass', '#1c1f0e #3b4a20 #566a30 #c8b890', long=6, tufts=.75, bare=.12, flowers=.10, lie=.1, across=3.4, light=.9, sat=.75)
ground('court_c', 'carpet', '#36421e #a89a6c #434e26 #c0b080', figure='vine', big=70, worn=.18, moth=.10, across=2.8, light=.80, sat=.72)

# ------------------------------------------------------------------------------------------------ antlers, candles, heads
def antler(T, a, s, k, stuff, rot=(0, 0, 0), tines=3, bone=None, n=5, spread=1., steps=2, big=1.):
    """One side of a crown, from its root a. s: which side; k: how big (1: eighty centimetres high). Gives back where its points end."""
    g = T.g; R = turn(rot) if len(np.shape(rot)) == 1 else np.asarray(rot, float); a = np.asarray(a, float); f = lambda x, y, z: a + R @ (V3(s * x * spread, y, z) * k); P = spline([f(0, 0, 0), f(.11, .16, -.05), f(.28, .32, -.08), f(.38, .56, .0), f(.28, .82, .13)], steps); m = len(P)
    T.add(tube(P, np.interp(np.linspace(0, 1, m), [0, .1, .5, 1], [.042, .029, .022, .004]) * k * big, n, shape=lambda x, i: 1 + .10 * math.sin(x * 3 + i)), stuff, bone=bone); tips = [P[-1]]
    for i in range(tines): q = P[min(m - 2, 1 + int((i + .3) * (m - 2) / tines))]; l = (.30 - .03 * i) * k * g.uniform(.85, 1.15); d = R @ unit(V3(s * (-.22 if i % 2 else .20), .80, .85 - .5 * i / max(1, tines - 1))); e = q + d * l + R @ V3(0, .05 * k, 0); T.add(tube([q, q + d * l * .52 - R @ V3(0, .025 * k, 0), e], V3(.019, .013, .0015) * k * big, max(4, n - 1)), stuff, bone=bone); tips.append(e)
    return tips
def light_(T, p, h, r, wax=WAX, flame=FLAME, bone=None, n=5):
    """A candle that burns. For what is made of words, and for what is made of names."""
    st = (lambda w: T.st(w)) if hasattr(T, 'st') and '#' in wax else (lambda w: w); p = np.asarray(p, float); T.add(tube([p - UP * .01, p + UP * h], [r * 1.15, r * .92], n), st(wax), bone=bone); f = lump((r * .75, r * 2.6, r * .75), T.g, p + UP * (h + r * 2.4), .0, 0); T.add((f[0], f[1], None), st(flame), bone=bone)
def head(T, c, k=1., yaw=0., pitch=0., skin='skin#8f7a62', horns=1., eyes='pit', sprig=False, tied=True):
    """Somebody's head, looking ahead along z, antlers bound to it: there was no other prey."""
    m = T.mark(); g = T.g; T.add(lump((.098, .128, .118), g, (0, .02, 0), .04, 1), T.st(skin)); T.add(lump((.066, .060, .070), g, (0, -.085, .045), .05, 0), T.st(skin)); T.add(tube([(0, .02, .10), (0, -.03, .142), (0, -.045, .10)], [.012, .022, .012], 4), T.st(skin)); T.add(lump((.106, .100, .118), g, (0, .075, -.035), .16, 1), T.st('hair#2c241c')); [T.add(lump((.024, .018, .02), g, (s * .040, .012, .102), .05, 0), T.st(eyes)) for s in (-1, 1)]; T.add(lump((.030, .020, .02), g, (0, -.085, .108), .05, 0), T.st('pit'))
    if horns: [antler(T, (s * .055, .11, -.01), s, .52 * horns, T.st(IV), tines=2, n=4) for s in (-1, 1)]; tied and T.add(tube([(math.sin(a) * .112, .075 + .02 * math.cos(a), math.cos(a) * .125) for a in np.arange(9) / 8 * TAU], .011, 4, cap=False), T.st('rope'))
    if sprig: T.add(K.blades(np.repeat([[0, -.085, .12]], 7, 0), (.5, .1, .5), g, 7, .20, .05), T.st('leafs#4a6632'))
    T.spots and None; return T.shift(m, c, (pitch, yaw, 0), k)
def shield(T, c, r, w='panel#3c2c20'):
    """The board a head is nailed to, flat against a wall."""
    P = np.array([(-.72, .75), (0, .95), (.72, .75), (.80, .1), (.48, -.62), (0, -1.05), (-.48, -.62), (-.80, .1)]) * r; n = len(P); V = np.array([(x, y, 0) for x, y in P] + [(x * .88, y * .88, .06) for x, y in P] + [(0, 0, .065)]); F = [f for i in range(n) for j in [(i + 1) % n] for f in ((i, i + n, j), (j, i + n, j + n), (i + n, 2 * n, j + n))]; V = V + np.asarray(c, float); F = np.array(F); m = np.cross(V[F[2, 1]] - V[F[2, 0]], V[F[2, 2]] - V[F[2, 0]]); T.add((V, F if m[2] > 0 else F[:, ::-1], None), T.st(w))
def trophy(T, x, y, k=1., who='head', z=None, yaw=0.):
    z = T.front()(x, y) if z is None else z; shield(T, (x, y, z), .30 * k)
    if who == 'skull': K.skull(T, (x, y + .06 * k, z + .15 * k), .105 * k, T.st(IVL), yaw, 8); [antler(T, (x + s * .05 * k, y + .13 * k, z + .13 * k), s, .62 * k, T.st(IV), (14, yaw, 0), tines=2, n=4) for s in (-1, 1)]
    else: head(T, (x, y + .06 * k, z + .17 * k), 1.05 * k, yaw, 8, ('skin#8f7a62', 'skin#6e6250', 'skin#a08a70')[int(T.g.integers(0, 3))], 1.15)
    T.spot((x, y - .1 * k, z + .1), .10 * k, GORE_, .8, .4, (x + .02, y - .7 * k, z + .02))
def tuft(T, p, r, stuff=MO, h=.42):
    g = T.g; p = np.asarray(p, float); m = K.wob(put(K.dome(r, r * h, 9, 2), p, (0, g.uniform(0, 90), 0), (1, 1, .86)), g, .10); T.add(m, T.st(stuff) if '#' in stuff else stuff); a = np.arange(10) / 10 * TAU + g.uniform(0, 1); d = np.column_stack([np.sin(a), a * 0, np.cos(a) * .86]); T.add(K.blades(p + d * r * .86 + UP * .03 * (h > .3), d + UP * .35, g, 10, r * .62, max(.052, r * .15), droop=.6), T.st('leafs#5c7436'))
def beard(T, a, b, h, stuff=MO, nu=7, nv=3): K.drape(T, a, b, h, T.st(stuff), None, 2, .05, .45, nu, nv, narrow=.35)
def hoof(T, p, k=1., yaw=0., lie=0., stump=True):
    m = T.mark(); [T.add(tube([(s * .020, 0, .030), (s * .017, .045, .022), (s * .014, .085, .0)], [.030, .026, .022], 4), T.st(HOOF)) for s in (-1, 1)]; T.add(tube([(0, .075, .0), (0, .13, -.012), (0, .235, -.004)], [.034, .026, .034], 5), T.st('hide#6a5236')); stump and T.add(lump((.030, .012, .030), T.g, (0, .24, -.004), .1, 0), T.st('meat#7a2a26')); return T.shift(m, p, (lie, yaw, 0), k)

# ------------------------------------------------------------------------------------------------ walls: the heads of those who were hunted, the hunt as a picture, and windows the wood looks in at
def heads(T, at, q): [trophy(T, x, y, k, w) for x, y, k, w in ((-1.55, 2.75, 1.35, 'head'), (.05, 3.05, 1.6, 'skull'), (1.55, 2.70, 1.35, 'head'))]; [tuft(T, (x, .10, .26), r) for x, r in ((-1.9, .42), (.8, .34), (2.0, .3))]
def grown(T, at, q): [tuft(T, (x, .10, .34), r) for x, r in ((-1.7, .46), (.2, .34), (1.8, .44))]; [beard(T, (x - w, T.h - .15, .32), (x + w, T.h - .15, .32), l) for x, w, l in ((-1.75, .45, 1.5), (.4, .35, .9), (1.8, .4, 1.9))]
def hung(T, at, q): trophy(T, 0, 4.05, 1.5, 'skull', z=.24); [tuft(T, (x, .10, .28), r) for x, r in ((-2.0, .40), (-.6, .3), (1.4, .46))]
wall('v_court_wall_a', 'panel', '#8c7c58 #b8a67c #8a6c34', bays=3, extra=heads, seed=5, tris=2500)
wall('v_court_wall_b', 'tapestry', '#7c7050 #6a7448 #8c7c58', extra=hung, seed=8, tris=2500)
wall('v_court_wall_c', 'glass', '#a89870 #6f8c5a #6e5e3c', lit=.5, extra=grown, seed=11, tris=2500)
def crown_of(T, h, r, k, n=4, a0=.4, lit=0):
    """Antlers that grow out of a column at height h, all round it: a tree of bone."""
    for i in range(n):
        a = a0 + i / n * TAU; d = V3(math.sin(a), 0, math.cos(a)); t = antler(T, d * r + UP * h, 1, k * T.g.uniform(.9, 1.1), T.st(IV if i % 2 else IVL), (24, math.degrees(a), 0), tines=3, n=5, big=1.5)
        if i < lit: light_(T, t[1], .14, .034)
def pillar(T, at, q): crown_of(T, 2.55, .34, 2.0, 5, .3); T.add(tube([(math.sin(a) * .375, .5 + a * .235, math.cos(a) * .375) for a in np.linspace(0, 9.4, 24)], .055, 5, shape=lambda x, i: 1 + .3 * math.sin(i * 1.7)), T.st(MO)); [tuft(T, (math.sin(a) * .62, .12, math.cos(a) * .62), .36) for a in (.4, 2.3, 4.2)]
def pillar2(T, at, q): crown_of(T, 2.1, .30, 1.35, 4, .9); crown_of(T, 3.5, .30, 1.9, 4, .2); [beard(T, (math.cos(a) * .3 + math.sin(a) * .55, 2.5, -math.sin(a) * .3 + math.cos(a) * .55), (-math.cos(a) * .3 + math.sin(a) * .55, 2.5, math.sin(a) * .3 + math.cos(a) * .55), .9) for a in (.6, 3.4)]; [tuft(T, (math.sin(a) * .60, .12, math.cos(a) * .60), .40) for a in (1.0, 3.0, 5.1)]
post('v_court_post_a', 'marble', '#b8a880 #8c7c58 #8a6c34', of='limestone limestone gold', form='column', thick=.92, extra=pillar, seed=3)
post('v_court_post_b', 'marble', '#a89870 #7c7050 #8a6c34', of='limestone limestone gold', form='column', thick=.80, extra=pillar2, seed=4)
stub('v_court_stub', 'marble', '#b0a078 #8c7c58 #8a6c34', of='limestone limestone gold', form='column', thick=.92, seed=5, extra=lambda T, at, q: ([tuft(T, (math.sin(a) * .5, .12, math.cos(a) * .5), .40) for a in (.4, 2.3, 4.2)], tuft(T, (0, T.top(0) - .1 if False else 1.55, 0), .34)))
low('v_court_low', 'marble', '#b8a880 #8c7c58 #8a6c34', of='limestone limestone gold', form='balusters', high=.92, seed=6, extra=lambda T, at, q: ([tuft(T, (x, .86, .02), r, h=.3) for x, r in ((-.7, .26), (.45, .34))], [tuft(T, (x, .05, .22), .24) for x in (-.4, .8)]))
beyond('v_court_beyond_a', 'marble', '#6c6448 #4a4a32 #5a4a2c', of='limestone limestone gold', form='arches', seed=9)

# ------------------------------------------------------------------------------------------------ the way up: ivory, moss down the middle, antlers for a balustrade
def runner(T, at, q):
    P = [(2.03, .012)]
    for i in range(8): z, y = K_Z(i), .25 * (i + 1); P += [(z + .022, y - .02), (z - .01, y + .020), (K_Z(i + 1) + .03, y + .020)]
    g = T.g; X = np.linspace(-1, 1, 5); V = np.array([(x * .86 + (g.normal(0, .035) if abs(x) == 1 else 0), y - (.028 if abs(x) == 1 else 0) + g.normal(0, .004), z) for z, y in P for x in X]); F = grid(None, 4, len(P) - 1); m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); m2 = np.cross(V[F[16, 1]] - V[F[16, 0]], V[F[16, 2]] - V[F[16, 0]]); T.add((V, F if m2[1] + m2[2] + m[1] + m[2] > 0 else F[:, ::-1], np.column_stack([V[:, 0], V[:, 1] - V[:, 2]])), T.st('moss#48642f'))
    for i in (0, 3, 6):
        for s in (-1, 1): t = antler(T, (s * 1.84, .25 * (i + 1) - .02, K_Z(i) - .22), s, .82, T.st(IV), (0, 90 if s > 0 else -90, 0), tines=2, n=4, spread=.6, big=1.4); light_(T, t[1], .10, .026)
    [tuft(T, (s * 1.62, .25 * (i + 1), K_Z(i) - .34), .20, h=.34) for s, i in ((-1, 1), (1, 2), (-1, 5), (1, 5), (1, 7))]; T.spot((.3, .75, .4), .30, GORE_, .8, .4, (.2, .25, 1.4))
K_Z = lambda i: 2 - i * .5
stair('v_court_stair', 'limestone', '#b8a880', extra=runner, seed=7)

# ------------------------------------------------------------------------------------------------ light: a crown on a pole, and a pair that holds it out of the wall
@thing('v_court_lamp_a', tris=900, out=384)
def _(g):
    [g.add(tube([(0, .50, 0), (math.sin(a) * .16, .20, math.cos(a) * .16), (math.sin(a) * .36, .0, math.cos(a) * .36)], [.032, .036, .016], 5), g.st(IVD)) for a in (0, 2.1, 4.2)]; g.add(tube([(0, .36, 0), (.015, 1.0, 0), (0, 1.62, 0)], [.040, .030, .036], 6), g.st(IV)); tuft(g, (0, .06, 0), .26); T0 = []
    for i in range(5): a = i / 5 * TAU + .3; T0 += antler(g, (math.sin(a) * .05, 1.56, math.cos(a) * .05), 1, .62, g.st(IV), (30, math.degrees(a), 0), tines=1, n=4, spread=.7, big=1.25)[:2]
    [light_(g, p, .11, .026) for p in T0]; g.lit((0, 2.12, 0), '#ffdf9c', 20)
@thing('v_court_lamp_b', tris=900, out=256)
def _(g):
    shield(g, (0, .20, -.34), .24); K.skull(g, (0, .24, -.18), .095, g.st(IVL), 0, 6)
    for s in (-1, 1): t = antler(g, (s * .05, .28, -.22), s, .62, g.st(IV), (34, 0, 0), tines=3, n=5, big=1.3); [light_(g, p, .10, .024) for p in t]
    g.lit((0, .62, .14), '#ffdf9c', 14)

# ------------------------------------------------------------------------------------------------ the high seat: an empty throne that is not empty, and four hundred antlers over it
@thing('v_court_great', great=True, seed=17, out=768)
def _(g):
    r = g.g; g.steps(w=5.8, n=3, rise=.22, tread=.50, stuff=MB, round_=True); y0 = .64
    V = np.array([(x * (.72 + .10 * (z > 1)), y + .022, z) for z, y in ((3.05, 0), (2.92, .02), (2.90, .22), (2.42, .22), (2.40, .44), (1.92, .44), (1.90, .66), (.3, .66)) for x in (-1, -.3, .3, 1)]); F = grid(None, 3, 7); m = np.cross(V[F[-1, 1]] - V[F[-1, 0]], V[F[-1, 2]] - V[F[-1, 0]]); g.add((V, F if m[1] > 0 else F[:, ::-1], np.column_stack([V[:, 0], V[:, 1] - V[:, 2]])), g.st(MO))
    m0 = g.mark(); s0 = len(g.spots); g.throne(at=(0, y0, -.55), h=3.1, stuff=IV, cushion='brocade#4a1a20', spikes=5, steps=0, skulls=False)
    # who sits in it: a mantle of moss with nobody inside
    C = Clay(.034); y = y0 + .56; C.path([V3(0, y + .10, -.70), V3(0, y + .55, -.74), V3(0, y + .98, -.72), V3(0, y + 1.16, -.70)], V3(.26, .25, .30, .17), .10, n=2)
    for s in (-1, 1): C.path([V3(s * .15, y + .14, -.68), V3(s * .23, y + .17, -.18), V3(s * .25, y - .10, .02), V3(s * .30, y - .60, .16)], V3(.17, .17, .16, .22), .08, n=2); C.path([V3(s * .30, y + .98, -.70), V3(s * .50, y + .62, -.58), V3(s * .56, y + .36, -.10)], V3(.15, .13, .10), .06, n=2)
    v, f, N = C.skin(lambda V, N: .022 * np.sin(V[:, 0] * 26 + 3 * nz(V, 3, 5)) * np.clip(1.6 - V[:, 1] + y0, .15, 1)); w, h = fewer(v, f, 900); g.add((w, h, None), g.st('moss#3d5a28'), fine=(v, N)); [g.add(tube([(s * .10, y + 1.22, -.55), (s * .11, y + .7, -.47), (s * .13, y + .36, -.38), (s * .16, y + .24, -.02), (s * .18, y - .2, .20), (s * .20, y - .66, .36)], .058, 5), g.st('fur#b8b094')) for s in (-1, 1)]
    g.add(tube([(math.sin(a) * .19, y + 1.24 + .05 * math.cos(a), -.70 - math.cos(a) * -.17) for a in np.arange(13) / 12 * TAU], .062, 6, cap=False), g.st('fur#b8b094')); g.add(lump((.145, .03, .13), r, (0, y + 1.25, -.69), .0, 1), g.st('pit')); [g.add(lump(.024, r, (s * .055, y + 1.47, -.60), 0, 0), g.st('glow#d8ffb0')) for s in (-1, 1)]
    for i in range(7): a = i / 7 * TAU; antler(g, (math.sin(a) * .16, y + 1.66, -.70 + math.cos(a) * .16), 1, .34, g.st('gold#b08a3c'), (16, math.degrees(a), 0), tines=1, n=4, steps=1, big=1.5)
    g.add(tube([(math.sin(a) * .165, y + 1.66, -.70 + math.cos(a) * .165) for a in np.arange(11) / 10 * TAU], .026, 4, cap=False), g.st('gold#b08a3c')); [hoof(g, (s * .30, y0 + .02, .34), 1.5, s * 12, stump=False) for s in (-1, 1)]
    g.shift(m0, (0, y0 * -.32, .55 * .32), k=1.32)
    # the two it all hangs from
    ends = []
    for s in (-1, 1):
        P = spline([V3(s * 1.05, .2, -1.45), V3(s * 1.9, 1.7, -1.9), V3(s * 2.7, 3.5, -1.65), V3(s * 2.55, 5.1, -.7), V3(s * 1.35, 6.45, .65)], 3); n = len(P); g.add(tube(P, np.interp(np.linspace(0, 1, n), [0, .15, .6, 1], [.34, .24, .17, .05]), 8, shape=lambda x, i: 1 + .10 * math.sin(x * 3 + i)), g.st(IV)); ends.append(P[-1])
        for j, (i, l, d) in enumerate(((3, 1.25, (.7, .8, .8)), (5, 1.5, (1., .7, .3)), (7, 1.35, (.9, .9, .6)), (9, 1.2, (.35, 1., -.2)), (10, .9, (-.3, 1., .4)))): q = P[i]; d = unit(V3(s * d[0], d[1], d[2])); e = q + d * l + UP * .22; g.add(tube(spline([q, q + d * l * .5 - UP * .08, e], 2), [.12, .10, .08, .05, .008], 6), g.st(IVL)); light_(g, e - UP * .06, .20, .05)
        for a, b, l in ((3, 5, 1.0), (6, 8, 1.6), (9, 11, 1.1)): beard(g, P[a] - UP * .12, P[b] - UP * .12, l, MO if a != 6 else MD, 5, 3)
    # the chandelier
    c = V3(0, 4.85, 1.0); [g.add(tube([c + V3(math.sin(a) * R, y_, math.cos(a) * R) for a in np.arange(13) / 12 * TAU], t, 5, cap=False), g.st(IVD)) for R, y_, t in ((.95, 0, .06), (.48, .62, .045))]
    for i in range(13): a = i / 13 * TAU; t = antler(g, c + V3(math.sin(a) * .92, 0, math.cos(a) * .92), 1, .95, g.st(IV if i % 3 else IVL), (52, math.degrees(a), 0), tines=2, n=4, steps=1, big=1.5); light_(g, t[2], .16, .038, n=4)
    for i in range(7): a = i / 7 * TAU + .2; t = antler(g, c + V3(math.sin(a) * .46, .62, math.cos(a) * .46), 1, .75, g.st(IVL), (40, math.degrees(a), 0), tines=1, n=4, steps=1, big=1.5); light_(g, t[1], .14, .034, n=4)
    [g.add(tube([e, (e + c + V3(s * .3, .9, 0)) / 2 - UP * .05, c + V3(s * .42, .62, 0)], .030, 4), g.st('blackiron')) for e, s in zip(ends, (-1, 1))]; [g.add(tube([c + V3(math.sin(a) * .47, .62, math.cos(a) * .47), c + V3(math.sin(a) * .93, .03, math.cos(a) * .93)], .022, 4), g.st('blackiron')) for a in (.5, 2.6, 4.7)]; K.skull(g, c + V3(0, -.22, .0), .22, g.st(IVL), 0, 10)
    [(K.skull(g, (math.sin(a) * 2.72, .30, math.cos(a) * 2.72), .17, g.st(IVL), math.degrees(a), 4), [antler(g, (math.sin(a) * 2.68 + s * .07 * math.cos(a), .44, math.cos(a) * 2.68 - s * .07 * math.sin(a)), s, .62, g.st(IV), (8, math.degrees(a), 0), tines=1, n=4, steps=1, big=1.3) for s in (-1, 1)]) for a in (-1.05, -.62, .62, 1.05)]
    [tuft(g, p, q) for p, q in (((-1.9, .62, .4), .5), ((1.9, .62, .5), .46), ((-1.3, .66, -1.2), .7), ((1.3, .66, -1.2), .7), ((-2.6, .15, .4), .5), ((2.6, .15, .2), .55))]; g.spot((.2, y0 + .05, .9), .5, GORE_, .85, .35, (.1, .3, 2.4)); g.lit((0, 4.3, 1.5), '#ffdf9c', 30)

# ------------------------------------------------------------------------------------------------ what stands in the rooms
@thing('v_court_table', tris=2500, out=512, seed=21)
def _(g):
    r = g.g; W = 1.75; g.add(K.cube((0, .86, 0), (W * 2, .09, 1.15), r, .004, .02), g.st('panel#4a3828')); g.add(K.cube((0, .945, 0), (W * 2.02, .025, 1.02), r, .003, .01), g.st('moss#48642f')); [K.drape(g, (-W, .95, s * .55), (W, .95, s * .55), .52, g.st('moss#48642f' if s > 0 else MD), None, 7, .035, .3, 16, 3, n=(0, 0, s)) for s in (-1, 1)]
    [antler(g, (x, .0, 0), s, 1.05, g.st(IV), (0, 90, 0), tines=1, n=5, big=2.0) for x in (-1.3, 1.3) for s in (-1, 1)]
    for x in (-1.35, -.55, 1.35):
        for s in (-1, 1):
            z = s * .33; g.add(put(lathe([(.001, .0), (.10, .0), (.155, .022), (.150, .030), (.001, .012)], 8), (x, .955, z)), g.st(IVL)); hoof(g, (x, .965, z), 1.05, r.uniform(-40, 40) + (0 if s > 0 else 180), stump=True); g.spot((x, .97, z), .12, GORE_, .8, .3)
    g.add(put(lathe([(.001, .0), (.30, .0), (.42, .03), (.40, .05), (.25, .02), (.001, .02)], 12), (0, .955, .05), (0, 0, 0)), g.st('gold#a08040')); head(g, (0, 1.13, .08), 1.15, 0, 4, 'skin#a08a70', 1.35, sprig=True); g.add(K.blades([(math.sin(a) * .3, .99, .05 + math.cos(a) * .28) for a in np.arange(12) / 12 * TAU], UP * .3 + V3(.3, 0, .2), r, 12, .16, .05), g.st('leafs#4a6632'))
    for x in (-.98, .98): t = [p for s in (-1, 1) for p in antler(g, (x, .95, -.05), s, .50, g.st(IV), (0, 0, 0), tines=1, n=4, steps=1, big=1.5)]; [light_(g, p, .13, .030, n=4) for p in t]
    [g.add(put(lathe([(.045, 0), (.012, .02), (.012, .09), (.048, .12), (.052, .20), (.040, .20), (.001, .13)], 7), (x, .955, z)), g.st(IVD)) for x, z in ((-1.02, .38), (.30, -.40), (1.05, -.36))]; g.add(put(lathe([(.045, 0), (.012, .02), (.012, .09), (.048, .12), (.052, .20), (.001, .20)], 7), (.62, .99, .40), (90, 40, 0)), g.st(IVD)); g.spot((.66, .97, .46), .16, (.09, .010, .014), .9, .2, (.72, .55, .58)); g.lit((0, 1.75, 0), '#ffdf9c', 17)
@thing('v_court_vault', tris=2500, out=512, seed=23)
def _(g):
    """Two antlers as high as a house, crossed over the way: one walks in under them."""
    r = g.g
    for s in (-1, 1):
        g.add(K.cube((s * 2.1, -.05, 0), (1.05, .30, 1.05), r, .006, .04), g.st('limestone#8c7c58')); g.add(K.cube((s * 2.1, .24, 0), (.84, .62, .84), r, .006, .05), g.st(MB)); P = spline([V3(s * 2.1, .7, 0), V3(s * 2.55, 2.0, -.10), V3(s * 2.2, 3.35, .05), V3(s * 1.05, 4.30, .12), V3(-s * .20, 4.75, .10 * s)], 3); n = len(P); g.add(tube(P, np.interp(np.linspace(0, 1, n), [0, .15, .6, 1], [.27, .20, .14, .03]), 8, shape=lambda x, i: 1 + .10 * math.sin(x * 3 + i)), g.st(IV)); [tuft(g, (s * 2.1 + x, .84, z), .30) for x, z in ((.1, .25), (-.15, -.2))]
        for i, l, d in ((3, .85, (.9, .5, .7)), (5, 1.1, (1., .8, .2)), (7, 1.0, (.7, 1., .5)), (9, .8, (.2, 1., -.3)), (4, .6, (-.7, .7, .5))): q = P[i]; d = unit(V3(s * d[0], d[1], d[2])); e = q + d * l + UP * .16; g.add(tube(spline([q, q + d * l * .5 - UP * .06, e], 2), [.085, .07, .055, .035, .006], 5), g.st(IVL)); light_(g, e - UP * .05, .17, .042)
        beard(g, P[6] - UP * .1, P[8] - UP * .1, 1.2, MO); beard(g, P[9] - UP * .08, P[11] - UP * .08, .7, MD); trophy(g, s * 2.1, .50, .9, 'skull', z=.42)
    g.add(tube([(0, 4.55, .1), (0, 3.85, .1)], .02, 4), g.st('blackiron')); T0 = [p for i in range(5) for p in antler(g, (math.sin(i / 5 * TAU) * .10, 3.62, .1 + math.cos(i / 5 * TAU) * .10), 1 if i % 2 else -1, .55, g.st(IVL), (50, i * 72, 0), tines=1, n=4, steps=1, big=1.6)[1:]]; [light_(g, p, .12, .030) for p in T0]; g.add(lump(.13, r, (0, 3.68, .1), .1, 1), g.st(IVD)); g.lit((0, 3.5, .5), '#ffdf9c', 20)
@thing('v_court_bag', tris=2500, out=512, seed=29)
def _(g):
    """What the day brought: three, hung by the feet as deer are hung, and antlers bound to them so that the count is right."""
    r = g.g
    for s in (-1, 1): g.add(tube(spline([(s * 1.62, -.05, 0), (s * 1.55, 1.2, .03), (s * 1.50, 2.15, 0)], 2), [.095, .080, .072, .070, .066], 7), g.st(IVD)); [g.add(tube(spline([(s * 1.50, 2.05, 0), (s * (1.50 + .22 * q), 2.36, .02), (s * (1.50 + .20 * q), 2.75, .05)], 2), [.055, .05, .042, .03, .006], 5), g.st(IV)) for q in (-1, 1)]; tuft(g, (s * 1.62, .05, 0), .42)
    g.add(tube([(-1.95, 2.30, 0), (0, 2.24, .02), (1.95, 2.32, 0)], [.050, .062, .048], 7), g.st('pole#6a5a40'))
    for i, (x, cloth_, sk, l) in enumerate(((-.92, 'cloth#5a4a38', 'skin#8a7862', 1.0), (.02, 'cloth#6e2a24', 'skin#9a8468', 1.08), (.95, 'cloth#54563e', 'skin#7c6c58', .94))):
        C = Clay(.030); H = 2.18; z = .10; k = l; q = lambda dx, y, dz=0.: V3(x + dx * k, H - y * k, z + dz)
        for s in (-1, 1): C.path([q(s * .03, .0), q(s * .07, .42, .02), q(s * .09, .86)], V3(.036, .056, .080), .02, n=2); C.path([q(s * .17, 1.36), q(s * .22, 1.62, .05), q(s * (.16 + .05 * i), 1.90, .06)], V3(.052, .044, .030), .02, n=2)
        C.path([q(0, .84), q(0, 1.08, .02), q(0, 1.34)], V3(.135, .125, .155), .05, n=2); C.path([q(0, 1.40), q(0, 1.50)], V3(.055, .052), .02, n=1); v, f, N = C.skin(lambda V, N: .008 * nz(V * [1, .5, 1], 9, 3)); w, h = fewer(v, f, 330); up_ = w[h].mean(1)[:, 1] > H - .62 * k; low_ = w[h].mean(1)[:, 1] < H - 1.38 * k; own = up_ | low_; g.add((w, h[own], None), g.st(sk), fine=(v, N)); g.add((w, h[~own], None), g.st(cloth_), fine=(v, N))
        m = g.mark(); head(g, (0, 0, 0), 1.0, 0, 0, sk, 1.1); g.shift(m, q(0, 1.63, .03), (12, (-24, 10, 30)[i], 180)); g.add(tube([q(-.05, .05), q(.0, -.05, .02), q(.05, .05)], .020, 5), g.st('rope')); g.spot(q(0, 1.42, .06), .12, GORE_, .95, .3); g.spot(q(.03, 1.0, .12), .12, GORE_, .8, .35, q(.02, 1.4, .14)); g.add(put(lathe([(.001, .02), (.10, .0), (.22, .09), (.20, .10), (.10, .05), (.001, .05)], 10), (x, 0, .14)), g.st(IVD)); g.add(put(K.dome(.18, .004, 9, 1), (x, .075, .14)), g.st('water#4a0c0a')); g.spot((x + .1, .0, .3), .35, GORE_, .9, .3)
    g.add(K.blades([(r.uniform(-1.5, 1.5), .03, r.uniform(-.5, .7)) for _ in range(70)], V3(.2, .1, .5), r, 70, .30, .055, droop=.1), g.st('leafs#33482a'))
@thing('v_court_hedge', tris=2500, out=512, seed=31)
def _(g):
    """A hart cut out of moss, with real antlers: the court's idea of a garden."""
    r = g.g; g.add(K.cube((0, -.05, 0), (1.25, .28, 2.0), r, .006, .04), g.st('limestone#8c7c58')); g.add(K.cube((0, .22, 0), (1.05, .42, 1.8), r, .006, .05), g.st(MB)); C = Clay(.034); C.egg(V3(0, 1.74, -.08), V3(.20, .235, .46), None, .1); C.egg(V3(0, 1.72, .34), V3(.225, .31, .27), None, .12); C.egg(V3(0, 1.76, -.50), V3(.225, .26, .25), None, .12)
    C.path([V3(0, 1.88, .48), V3(0, 2.28, .70), V3(0, 2.66, .80)], V3(.175, .115, .095), .1, n=2); C.path([V3(0, 2.72, .77), V3(0, 2.64, 1.02), V3(0, 2.50, 1.27)], V3(.105, .085, .052), .05, n=2); [C.path([V3(s * .08, 2.76, .72), V3(s * .30, 2.84, .62)], V3(.045, .016), .02, n=1) for s in (-1, 1)]; C.path([V3(0, 1.90, -.68), V3(0, 2.00, -.84)], V3(.07, .03), .04, n=1)
    for x, z, k in ((-.14, -.54, 0), (.14, -.60, 0), (-.13, .42, 0), (.13, .48, 1)): C.path([V3(x, 1.62, z), V3(x, 1.30, z + (.10 if z < 0 else 0)), V3(x, 1.02, z + (-.13 if z < 0 else .02)), V3(x, .60, z - (.04 if z < 0 else 0))] if not k else [V3(x, 1.62, z), V3(x, 1.38, z + .36), V3(x, 1.02, z + .26), V3(x, .92, z + .16)], V3(.13, .085, .050, .052), .05, n=2)
    v, f, N = C.skin(lambda V, N: .016 * nz(V, 9, 4, 2)); w, h = fewer(v, f, 1050); g.add((w, h, None), g.st(MO), fine=(v, N)); i = r.integers(0, len(h), 80); c = w[h[i]].mean(1); n = K.unit3(np.cross(w[h[i, 1]] - w[h[i, 0]], w[h[i, 2]] - w[h[i, 0]])); g.add(K.blades(c, n * .8 + UP * .2, r, 80, .14, .05), g.st('leafs#5c7a3a')); T0 = [p for s in (-1, 1) for p in antler(g, (s * .06, 2.80, .74), s, 1.25, g.st(IVL), (-6, 0, 0), tines=3, n=5, big=1.35)]; [light_(g, p, .12, .030) for p in T0[::2]]; [g.add(lump(.026, r, (s * .095, 2.70, .92), 0, 0), g.st('glow#d8ffb0')) for s in (-1, 1)]; [tuft(g, (x, .10, z), .36) for x, z in ((-.6, .7), (.6, -.5), (.1, 1.05))]; g.spot((0, 2.46, 1.28), .10, GORE_, .9, .4, (0, 1.9, .8))

# ------------------------------------------------------------------------------------------------ what breaks
@thing('v_court_chair', tris=900, out=256, brk=['wood', 11, dict(along='y', mix='bone')])
def _(g):
    r = g.g; [g.add(tube([(x, .46, z), (x * 1.15, .22, z * 1.1), (x * 1.05, .0, z * 1.25)], [.030, .024, .028], 5), g.st('panel#4a3828')) for x in (-.24, .24) for z in (-.22, .22)]; g.add(K.cube((0, .42, 0), (.58, .07, .54), r, .004, .015), g.st('panel#4a3828')); g.add(put(K.dome(.27, .10, 9, 2), (0, .48, .0)), g.st('brocade#5a1c24')); g.add(K.cube((0, .48, -.25), (.50, .52, .06), r, .004, .015), g.st('panel#4a3828')); g.add(K.cube((0, .54, -.215), (.38, .40, .03), r, .004, .01), g.st('brocade#5a1c24')); [antler(g, (s * .20, .95, -.25), s, .66, g.st(IV), (-8, 0, 0), tines=2, n=5, spread=.7, big=1.3) for s in (-1, 1)]; tuft(g, (.05, .98, -.25), .20)
small('v_court_urn', 'urn', '#b8a880 #8c7c58', size=1.15, seed=3, extra=lambda T, at, q: (lambda y: (tuft(T, (0, y - .02, 0), .24, h=.6), [antler(T, (s * .05, y + .05, 0), s, .55, T.st(IVL), (0, 30, 0), tines=2, n=4, big=1.2) for s in (-1, 1)]))(T.ends()[1][1]))
@thing('v_court_hooves', tris=900, out=256, brk=['straw', 10, dict(goods='bone', mix='bone')])
def _(g): r = g.g; g.add(tube([(0, 0, 0), (0, .16, 0), (0, .34, 0), (0, .38, 0)], [.24, .31, .33, .36], 12, cap=False, shape=lambda a, i: 1 + .03 * math.sin(a * 12 + i * 3.1)), g.st('wicker')); g.add(tube([(0, .24, 0), (0, .26, 0)], [.30, .28], 10), g.st('meat#5a1c1a')); [hoof(g, (math.sin(a) * q, .24 + .05 * j, math.cos(a) * q), 1.25, math.degrees(a), 24 + 30 * (j % 3), True) for j, (a, q) in enumerate(zip(np.arange(7) * 2.4, (.0, .14, .17, .16, .19, .12, .20)))]; g.spot((0, .3, .3), .16, GORE_, .9, .3, (.05, .0, .36))
@thing('v_court_horns', tris=900, out=256, brk=['bone', 12, dict(along='y', mix='wood')])
def _(g):
    r = g.g; g.add(tube([(0, .0, 0), (0, .10, 0), (0, .14, 0)], [.24, .20, .06], 9), g.st('limestone#8c7c58')); g.add(tube([(0, .1, 0), (0, 1.22, 0)], [.038, .030], 6), g.st(IVD)); t = [antler(g, (0, 1.12, 0), s, .50, g.st(IV), (0, 0, 0), tines=2, n=5, big=1.4) for s in (-1, 1)]
    for s, y, k, a0 in ((-1, .80, 1., 0), (1, .84, .9, 20), (1, .40, .8, -10)): P = [V3(s * (.05 + .30 * k * (1 - math.cos(q))) , y + .20 * k * math.sin(q * 1.0) - .0, .06 + .10 * q * k) for q in np.linspace(0, 4.4, 10)]; g.add(tube(P, np.linspace(.016, .085, 10) * k, 7), g.st('horn#7a6038' if s < 0 else 'horn#a89468')); d = unit(P[-1] - P[-2]); g.add(tube([P[-1] - d * .01, P[-1] + d * .03], [.080 * k, .100 * k], 8), g.st('gold#a08040'))
@thing('v_court_stool', tris=900, out=256, brk=['wood', 9, dict(goods='coin', rich=[1.6, 1, 1.8])])
def _(g): r = g.g; [antler(g, (math.sin(a) * .06, .02, math.cos(a) * .06), 1 if i % 2 else -1, .55, g.st(IVD), (30, math.degrees(a), 0), tines=0, n=5, big=2.) for i, a in enumerate((0, 1.57, 3.14, 4.71))]; g.add(K.cube((0, .40, 0), (.48, .05, .48), r, .004, .015), g.st('panel#4a3828')); g.add(put(K.dome(.30, .15, 10, 3), (0, .44, 0)), g.st('brocade#5a1c24')); [g.add(lump(.035, r, (sx * .24, .45, sz * .24), 0, 0), g.st('gold#a08040')) for sx in (-1, 1) for sz in (-1, 1)]; g.add(tube([(math.sin(a) * .13, .60, math.cos(a) * .13) for a in np.arange(10) / 9 * TAU], .020, 5, cap=False), g.st('gold#b08a3c')); [antler(g, (math.sin(a) * .13, .60, math.cos(a) * .13), 1 if i % 2 else -1, .26, g.st('gold#b08a3c'), (14, math.degrees(a), 0), tines=1, n=4, steps=1, big=1.5) for i, a in enumerate(np.arange(5) / 5 * TAU)]
@thing('v_court_shoot', tris=420, out=256)
def _(g): r = g.g; tuft(g, (0, .0, 0), .36, h=.34); [antler(g, (x, .04, z), s, k, g.st(IVL if k > .7 else IV), (0, a, 0), tines=2, n=4, steps=1, big=1.3) for x, z, s, k, a in ((-.10, .02, -1, .95, 20), (.12, -.05, 1, .75, -30), (.02, .16, 1, .50, 80))]; g.add(K.blades([(math.sin(a) * .22, .05, math.cos(a) * .2) for a in np.arange(12)], UP, r, 12, .22, .05, droop=.5), g.st('leafs#5c7a3a'))

# ------------------------------------------------------------------------------------------------ who lives there
def crown(T, p, k, bone='head', stuff='court_horn', tines=3, rot=(0, 0, 0), wide=.05, candles=0, big=1.2, spread=1., n=5, steps=2):
    """A pair on somebody's head. Every one of its first points can carry a candle."""
    o = []
    for s in (-1, 1): t = antler(T, np.asarray(p, float) + V3(s * wide, 0, 0), s, k, stuff, rot, tines, bone, n, spread, steps, big); [light_(T, q, .055 * k + .03, .016 * k + .006, 'court_wax', 'court_flame', bone, 4) for q in t[:candles]]; o += t[:candles]
    return o
@make
def v_court_courtier():
    """Bone Courtier: thin as a rapier, a wig of moss on a skull, a ruff as wide as a wheel. He bows. Then he has you."""
    def fine(T, at, q):
        g = T.g; c = q(0, 1.565, .015); n = 26
        for r, y, th in ((.305, .0, .030), (.275, .045, .026)):                                       # the ruff: two wheels of lace, in pleats
            V = np.array([c + V3(math.sin(a) * R, y + (.030 * math.cos(i * math.pi) if R > .1 else 0) + (R - .07) * -.10, math.cos(a) * R * .94) for R in (.060, r * .72, r) for i, a in enumerate(np.arange(n * 2) / (n * 2) * TAU)]); m = n * 2; F = np.array([f for j in range(2) for i in range(m) for f in ((j * m + i, (j + 1) * m + i, j * m + (i + 1) % m), (j * m + (i + 1) % m, (j + 1) * m + i, (j + 1) * m + (i + 1) % m))]); T.add(backed(V, F), 'court_lace', bone='neck')
        for p, r in (((0, .120, -.02), .100), ((-.085, .06, -.02), .062), ((.085, .06, -.02), .062), ((-.10, -.03, -.02), .055), ((.10, -.03, -.02), .055), ((0, .02, -.095), .085), ((-.055, .175, -.02), .055), ((.055, .175, -.02), .055), ((0, -.07, -.10), .065)): m = lump((r, r * .9, r), g, q.p(*p), .22, 1, 1.6); T.add((m[0], m[1], None), 'court_moss', bone='head')
        crown(T, q.p(0, .20, -.01), .30, tines=2, wide=.045); T.add(tube([at['handL'] + V3(0, -.02, .02), at['handL'] + V3(0, -.12, .03), at['handL'] + V3(.01, -.30, .02)], [.012, .05, .115], 7), 'court_lace', bone='handL')
    return QB.body('v_court_courtier', tall=1.98, wide=.84, gaunt=1., lean=3, neck=1.35, arm=1.10, leg=1.06, head='skull', skin='obone', wears=[('breeches', 'court_black'), 'boots', ('coat', 'court_wine', dict(long=.9)), ('sash', 'court_moss')], R='sword', grows=[('moss', 'shoulders', 4)], blood=.55, extra=fine)
@make
def v_court_knight():
    """Stag Knight: plate, a hart's skull for a helm, and under the tabard a hart's hind legs."""
    def legs(T, at, q):
        g = T.g; k = q.k; [T.spots.append(x) for x in ()]
        for s in 'LR':
            h, f, sg = at['shin' + s], at['foot' + s], QB.side(s); m = (h + f) / 2; T.add(tube(spline([h + V3(0, .02, .05), h + V3(0, -.16, -.10) * k, m + V3(0, -.10, -.20) * k, f + V3(0, .02, -.03) * k], 2), np.array([.105, .10, .085, .070, .062, .050, .046]) * k, 7), 'badger' if 'badger' in globals() else 'dun', bone='shin' + s); T.add(lump((.060, .075, .070) * np.array(k), g, m + V3(0, -.10, -.23) * k, .1, 1), 'dun', bone='shin' + s)
            [T.add(tube([f + V3(x, .05, .0) * k, f + V3(x, -.03, .06) * k, f + V3(x * 1.2, -.085, .12) * k], np.array([.045, .058, .050]) * k, 6), 'court_hoof', bone='foot' + s) for x in (-.034, .034)]
        crown(T, q.p(0, .15, -.01), 1.10, tines=4, wide=.06, big=1.35, n=6)
    return QB.body('v_court_knight', tall=2.34, wide=1.22, bulk=1.25, gaunt=.4, lean=8, arm=1.12, leg=1.04, neck=1.1, head='stag', skin='hide', feet='none', wears=[('breeches', 'dun'), ('mail', 'iron'), ('plate', 'court_plate'), ('pauldrons', 'court_plate'), ('tabard', 'court_moss'), 'bracers', 'belt'], R='halberd', blood=.6, extra=legs)
@make
def v_court_lady():
    """The Lady of the Scent: a skirt as wide as a door, hair as high as a chimney, and a nosegay of what deer smell with."""
    def dress(T, at, q):
        g = T.g; k = q.k; h = at['hips']; n = 36; V, F = [], []
        for j, (y, rx, rz) in enumerate(((.10, .17, .14), (.09, .52, .24), (.05, .70, .30), (-.18, .76, .36), (-.55, .82, .46), (-1.0 * h[1] / 1.02 + .07, .88, .54))):
            for i in range(n): a = i / n * TAU; w = 1 + (.035 + .02 * j) * math.cos(a * 12) * (j > 1); V.append(h + V3(math.sin(a) * rx * w, y, math.cos(a) * rz * w - .02) * k)
        F = np.array([f for j in range(5) for i in range(n) for f in ((j * n + i, (j + 1) * n + i, j * n + (i + 1) % n), (j * n + (i + 1) % n, (j + 1) * n + i, (j + 1) * n + (i + 1) % n))]); V = np.array(V); T.add(backed(V, F), 'court_black', bone='hips'); r = V[5 * n:]; T.add(tube([*r[::2], r[0]], .030 * k, 4, cap=False), 'court_lace', bone='hips'); r = V[3 * n:4 * n]; T.add(tube([*r[::2] * [1.01, 1, 1.01], r[0]], .022 * k, 4, cap=False), 'court_lace', bone='hips')
        for a in (-.55, .55, 0): i = int(round(a / TAU * n)) % n; P = [V[j * n + i] * [1, 1, 1] + V3(math.sin(a), 0, math.cos(a)) * .015 for j in range(1, 6)]; T.add(tube(P, .024 * k, 4), 'court_lace', bone='hips')
        for y, r_, b in ((.12, .115, 0), (.22, .110, .01), (.33, .095, .0), (.43, .080, -.01), (.52, .060, 0)): m = lump((r_, r_ * .72, r_), g, q.p(b, y, -.03), .16, 1, 2.); T.add((m[0], m[1], None), 'court_lace' if y != .33 else 'court_moss', bone='head')
        crown(T, q.p(0, .50, -.03), .42, tines=2, wide=.03, candles=2, big=1.2, n=4); hd = at['handL'] + V3(.0, -.02, .10) * k
        for i in range(9): a = i * 2.4; p = hd + V3(math.sin(a) * .05 * (i > 0) * (1 + i * .06), .03 + .02 * math.cos(i), math.cos(a) * .05 * (i > 0)) * 1.5; m = lump((.036, .044, .034), g, p, .2, 1); T.add((m[0], m[1], None), 'court_gland', bone='handL')
        T.add(blades(hd - UP * .02, V3(0, .5, .5), g, 14, .20, .030, open_=1.2), 'court_moss', bone='handL'); [T.add(tube([hd, hd + V3(x, -.16, .02), hd + V3(x * 1.4, -.34, .03)], .010, 4), 'court_gland', bone='handL') for x in (-.03, .035)]
    return QB.body('v_court_lady', tall=1.80, wide=.80, gaunt=.85, breast=.3, lean=-2, neck=1.45, arm=1.05, head='noseless', skin='pallor', wears=[('gown', 'court_black', dict(long=.5)), ('stole', 'court_lace')], L=None, R=None, claws=.035, blood=.35, tilt=(-6, 0, 5), extra=dress)
@make
def v_court_dance():
    """The Dancing Couple: he stopped long ago, she will not. One foe, two bodies, grown together where they held each other."""
    def her(T, at, q):
        g = T.g; k = q.k; z = .40 * k; h = at['hips'] + V3(0, .02, z); n = 30; V = []
        for j, (y, r) in enumerate(((.12, .105), (.02, .19), (-.25, .34), (-.60, .47), (-h[1] / k + .08, .60))):
            for i in range(n): a = i / n * TAU; V.append(h + V3(math.sin(a), 0, math.cos(a)) * r * k * (1 + .05 * j * math.cos(a * 9)) * [1, 1, .92] + UP * y * k + V3(0, 0, .035 * j * k))
        F = np.array([f for j in range(4) for i in range(n) for f in ((j * n + i, (j + 1) * n + i, j * n + (i + 1) % n), (j * n + (i + 1) % n, (j + 1) * n + i, (j + 1) * n + (i + 1) % n))]); V = np.array(V); T.add(backed(V, F), 'court_white', bone='hips'); T.add(tube([*V[4 * n::2], V[4 * n]], .026 * k, 4, cap=False), 'court_moss', bone='hips'); T.spot(h + V3(.1, -.2, .3), .16, GORE_, .8, .4, h + V3(.14, -.9, .5))
        c = at['chest'] + V3(0, -.02, z * .92); C = Clay(.014); C.path([h + UP * .10 * k, h + V3(0, .26, -.01) * k, c + V3(0, .06, 0), c + V3(0, .17, -.02) * k], V3(.085, .080, .115, .055) * k, .04, n=2); [C.path([c + V3(s * .13, .10, 0) * k, c + V3(s * .30, .08, -.12) * k, c + V3(s * .22, .17, -.36) * k], V3(.040, .032, .024) * k, .02, n=2) for s in (-1, 1)]; v, f, N = C.skin(); w, h2 = fewer(v, f, 640); T.add((w, h2, None), 'pallor', bone='chest', fine=(v, N)); [T.add(tube([c + V3(s * .08, y, .10 - .0) * k, c + V3(s * .02, y - .02, .125) * k], .010 * k, 4), 'obone', bone='chest') for s in (-1, 1) for y in (.06, .0, -.06)]
        p = c + V3(.03, .30, -.03) * k; QB.skullet(q.b, p, V3(.25, .15, -1), .105 * k, 'chest'); T.add(tube([c + V3(0, .15, -.01) * k, p - UP * .06 * k], .030 * k, 5), 'obone', bone='chest'); m = lump((.115, .12, .115), g, p + V3(0, .05, .05), .2, 1, 1.6); T.add((m[0], m[1], None), 'court_moss', bone='chest'); [T.add(tube(spline([p + V3(x, .02, .10), p + V3(x * 1.4, -.22, .20), p + V3(x * 1.2, -.50, .24)], 2), [.035, .03, .028, .02, .006], 5), 'court_moss', bone='chest') for x in (-.05, .05, .0)]; antler(T, p + V3(.05, .10, .02), 1, .42, 'court_horn', (0, 180, 0), 2, 'chest', 4, big=1.2); antler(T, p + V3(-.05, .10, .02), -1, .42, 'court_horn', (0, 180, 0), 2, 'chest', 4, big=1.2)
        crown(T, q.p(0, .13, -.01), .46, tines=2, wide=.05, big=1.2, n=4)
    return QB.body('v_court_dance', tall=2.02, wide=.94, gaunt=1., lean=2, neck=1.1, arm=1.12, head='gape', skin='ashskin' if False else 'pallor', wears=[('breeches', 'court_black'), 'boots', ('coat', 'court_moss', dict(long=.75)), ('ribs', 'obone')], blood=.6, claws=.02, tris=5000, extra=her)
@make
def v_court_hound():
    """The Veiled Hound: a greyhound under a bride's veil, so that it need not see what it brings."""
    def veil(T, at, q):
        g = T.g; from mathutils import Vector; tree = q.ask.tree; X = np.linspace(-1, 1, 15); A = q.main['V']; z0, z1 = A[:, 2].min() + .02, A[:, 2].max() - .05; Z = np.linspace(z0 - .10, z1 + .02, 17); V = []
        for j, z in enumerate(Z):
            u = (z - Z[0]) / (Z[-1] - Z[0]); near = np.abs(A[:, 2] - np.clip(z, z0, z1)) < .06; top = A[near][:, 1].max() if near.any() else .5; w = .10 + .10 * math.sin(min(1, u * 1.15) * math.pi); foot = .10 + .10 * abs(math.sin(j * 1.9)) + .22 * max(0, u - .72) / .28
            for i, x in enumerate(X): t = abs(x); y = top + .035 - (top - foot) * max(0, (t - .22) / .78) ** 1.25; V.append((math.copysign(min(t / .30, 1.) * w + max(0, t - .30) * .17 * (1 + .30 * math.cos(j * 1.7 + (3 if x > 0 else 0))), x), y, z + .015 * math.sin(i * 1.3 + j)))
        V = np.array(V); F = grid(None, 14, 16); m = np.cross(V[F[F.shape[0] // 2, 1]] - V[F[F.shape[0] // 2, 0]], V[F[F.shape[0] // 2, 2]] - V[F[F.shape[0] // 2, 0]]); F = F if m[1] > 0 else F[:, ::-1]; r = np.array([not (g.uniform() < .10 and V[f][:, 1].mean() < .45) for f in F]); T.add(backed(V, F[r]), 'court_veil', bone='*'); T.spot(V3(0, .60, z1 - .05), .13, GORE_, .9, .4, V3(0, .25, z1)); T.spot(V3(.12, .4, 0), .10, GORE_, .7, .4)
        crown(T, q.head(0, .10, 0), .42, tines=3, wide=.035, rot=(-52, 0, 0), big=1.25)
    return QT.beast('v_court_hound', 'quad', like='hound', size=1.22, hide='bald', tone=(1.9, 1.85, 1.7), eyes='white', ears='none', tail='bone', blood=.5, gaunt=1., bulk=.72, leg=1.22, long=1.12, neck=1.2, extra=veil)
@make
def v_court_hart():
    """The Hart in the High Seat: white, crowned, robed. It has learned to sit like a king, and has forgotten why it should not eat meat."""
    def robe(T, at, q):
        g = T.g; tree = q.ask.tree; A = q.main['V']; s = q.s; hd = lambda *p: q.head(*p)
        tips = crown(T, hd(0, .16, -.02), 1.75 * s / 1.5, tines=5, wide=.07 * s, candles=6, big=1.15, spread=1.10, n=6)
        # the mantle: from the withers over both flanks, moss with a border of white fur, and it trails
        zf = at['chest'][2] + .10 * s if 'chest' in at else .4 * s; zr = A[:, 2].min() + .02; Z = np.linspace(zr - .30 * s, zf, 13); X = np.linspace(-1, 1, 15); V = []; mid = A[np.abs(A[:, 0]) < .12 * s]
        for j, z in enumerate(Z):
            near = np.abs(mid[:, 2] - np.clip(z, zr + .05, zf)) < .10 * s; top = mid[near][:, 1].max() if near.any() else 1.4 * s; top = top - .5 * s * max(0, (zr + .06 * s - z) / (.36 * s)) ** 1.3; w = .24 * s; foot = .42 * s + .08 * s * math.sin(j * 1.8) - .24 * s * max(0, 1 - j / 4)
            for i, x in enumerate(X): t = abs(x); y = top + .045 * s - max(0, top - foot) * max(0, (t - .25) / .75) ** 1.35; V.append((math.copysign(min(t / .34, 1.) * w + max(0, t - .34) * .20 * s * (1 + .25 * math.cos(j * 1.6 + (3 if x > 0 else 0))), x) if t > .01 else 0., y, z))
        V = np.array(V); F = grid(None, 14, 12); h = F.shape[0] // 2; m = np.cross(V[F[h, 1]] - V[F[h, 0]], V[F[h, 2]] - V[F[h, 0]]); F = F if m[1] > 0 else F[:, ::-1]; T.add(backed(V, F), 'court_velvet', bone='*'); E = [*V[:: 15], *V[12 * 15:], *V[::-15][:13]]; T.add(tube(V[12 * 15:13 * 15], .060 * s, 6), 'court_white', bone='*'); [T.add(tube(V[e::15], .042 * s, 5), 'court_white', bone='*') for e in (0, 14)]; T.add(tube(V[0:15], .042 * s, 5), 'court_white', bone='*')
        c = V3(0, V[12 * 15 + 7][1] - .28 * s, zf + .10 * s); ch = [q.ask(c + V3(x, abs(x) * 1.1, .3) * s)[0] for x in np.linspace(-.22, .22, 9)]; T.add(tube([p + V3(0, 0, .03 * s) for p in ch], .024 * s, 5), 'gold' if 'gold' in globals() else 'brass', bone='*')
        a = hd(0, .20, -.02); [T.add(tube([a + V3(math.sin(b) * .085, 0, math.cos(b) * .10 - .0) * s, a + V3(math.sin(b) * .11, .10 + .05 * (i % 2), math.cos(b) * .125) * s], [.022 * s, .006 * s], 4), 'oldgilt', bone='head') for i, b in enumerate(np.arange(9) / 9 * TAU)]; T.add(tube([a + V3(math.sin(b) * .09, .0, math.cos(b) * .105) * s for b in np.arange(13) / 12 * TAU], .020 * s, 5, cap=False), 'oldgilt', bone='head')
        T.spot(hd(0, -.05, .30), .14 * s, GORE_, .95, .3, hd(0, -.25, .2)); T.add(blades(hd(0, -.08, .12), V3(0, -1, .1), g, 16, .26 * s, .012 * s), 'court_white', bone='head')
    return QT.beast('v_court_hart', 'quad', like='stag', size=1.62, hide='fur', tone=(1.75, 1.68, 1.48), horns='none', eyes='bile', ears='hang', tail='tuft', blood=.4, guardian=True, bulk=1.05, neck=1.15, extra=robe)
