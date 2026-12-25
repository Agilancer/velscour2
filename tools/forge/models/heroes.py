"""The heroes: one shared skeleton, three bodies, fifteen armour sets. Every set is six pieces (helm, shoulders, chest, gloves, legs, boots) and any
piece goes with any other of its class: a set is one file, and the game shows only the slots being worn. Sets follow Velscour's class cards.

A set is a list of materials in fixed places plus a choice of parts:"""
from .paladin import *
from .paladin import SK as SK0
from . import faces as FC

PL, TR, ML, LT, CA, CB, P2, GL, TB, CP, DK, SR, ST2 = range(13)
# plate, trim, mail, leather, cloth, second cloth, second plate, glow/glass, tabard, cape/banner, dark, skirts, strips

SKH = {**SK0, **mirrored({
    'hr1': ('head', (0, 1.718, -.128), 'hr2', .03, 'head'), 'hr2': ('hr1', (0, 1.640, -.180), 'hr3', .03, 'head'), 'hr3': ('hr2', (0, 1.560, -.180), (0, 1.48, -.17), .03, 'head'),
    'rb1': ('chest', (-.20, 1.47, -.14), 'rb2', .1, 'torso'), 'rb2': ('rb1', (-.27, 1.18, -.24), 'rb3', .1, 'torso'), 'rb3': ('rb2', (-.33, .88, -.30), (-.38, .6, -.34), .1, 'torso')})}
HERO = dict(paladin='The Paladin', dragoon='The Dragoon', lancer='The Lancer')


# ---------------------------------------------------------------- cloth painters that are not sheets

def quilt(rname, base=.42, thread=None, cell=.052, seed=0):
    def f(c):
        u = np.arctan2(c.P[:, 0], c.P[:, 2]) * .165; v = c.P[:, 1]; a = np.abs(((u + v) / cell) % 1 - .5); b = np.abs(((u - v) / cell) % 1 - .5); d = np.minimum(a, b) * 2; puff = sst(0, .5, d); n = c.n(8, seed=seed); fine = c.n(90, seed=seed + 2)
        t = base + puff * .16 - .10 + n * .16 + fine * .08 + light(c, .24); col = ramp(rname, t); s = d < .07; col = np.where(s[:, None], ramp(thread or rname, np.full(len(t), .62 if thread else base - .22)), col); g = np.clip(sst(.1, .6, c.n(3, seed=seed + 5) + (.45 - c.h) * .8 + (1 - c.ao) * .7), 0, 1) * .6
        return dict(col=mix(col, ramp('leather', .14 + n * .1), g), rough=.88 + fine * .06, metal=0)
    return M.Mat(f, (4, .0009, 230))


def rough_cloth(rname, base=.5, seed=0): return M.Mat(M.cloth(rname, base, seed=seed, dirt=.9).paint, (4, .0011, 200))


def lacquer(rname, base=.5, edge='gold', seed=0):
    """Coat on coat of varnish over wood and iron: deep colour, chipped to metal at the edges."""
    def f(c):
        n = c.n(7, seed=seed); fine = c.n(80, seed=seed + 1); chip = sst(.22, .42, c.cv + fine * .3 + n * .1); t = base + n * .10 + light(c, .24) + sst(0, .5, c.cv) * .14 - sst(0, .5, -c.cv) * .3; col = mix(ramp(rname, t), ramp(edge, .5 + fine * .3), chip * .8)
        d = np.clip(sst(.2, .8, 1 - c.ao) + sst(.1, .6, c.n(4, seed=seed + 7) - .1) * .5, 0, 1); return dict(col=mix(col, ramp('ink', .7) + .01, d * .6), rough=np.clip(.26 + n * .14 + d * .4 + chip * .2 + fine * .08, .12, .9), metal=chip * .8)
    return M.Mat(f, (3, .0006, 50))


def dawn(tint=(1.0, .95, .88), seed=0):
    """Opaline dawn-glass: it cannot decide which colour it is."""
    def f(c):
        n = c.n(5, seed=seed); m = c.n(16, 1, seed + 3); q = (n * .8 + c.P[:, 1] * 1.4 + c.cv * .3) * 6.28; col = .66 + .10 * np.column_stack([np.sin(q), np.sin(q + 2.1), np.sin(q + 4.2)]); col = col * np.array(tint) * (.62 + light(c, .4) + m[:, None].ravel() * .2)[:, None]; return dict(col=np.clip(col, 0, 1), rough=np.clip(.16 + m * .2, .08, .5), metal=.25, emis=np.clip(col - .60, 0, 1) * .2)
    return M.Mat(f, (3, .0008, 40))


# ---------------------------------------------------------------- parts, all built on the hero's left (+x)

def disc(r, m=TR, n=8): return union(cyl((0, 0, 0), .009, r, r * .93, (90, 0, 0), .003, m), torus((0, 0, .008), r * .88, r * .11, (90, 0, 0), 180, 1, m), sun((0, 0, .010), n, r * .66, r * .28, .010, np.eye(3), m))
def on(n, c, d, up=(0, 1, 0), s=1.0): return at(n, c, aim(d, up, 'z'), s)
def crossed(r, m=TR): return union(torus((0, 0, .004), r, r * .14, (90, 0, 0), 180, 1, m), box((0, 0, .004), (r * .92, r * .13, .008), None, .002, m), box((0, 0, .004), (r * .13, r * .92, .008), None, .002, m), cyl((0, 0, .002), .006, r * .98, r * .98, (90, 0, 0), .002, PL))


def cuirass(m=PL, tm=TR, lines=True):
    c = union(ell((0, 1.350, -.004), (.224, .176, .150), None, m), ell((0, 1.190, .0), (.178, .150, .132), None, m), mirror(ell((.080, 1.385, .058), (.105, .075, .080), None, m)), k=.06); c = union(c, fcone((0, 1.45, .115), (0, 1.12, .128), .020, .012, (1, 0, 0), .5, m), k=.03); c = sub(c, cyl((0, 1.585, -.005), .09, .110, .125, None, .01, m), k=.01)
    if lines:
        v = mirror(union(stroke([(0, 1.165, .1), (.10, 1.215, .1), (.19, 1.30, .05)], .0065), stroke([(.105, 1.255, .1), (.150, 1.33, .08), (.150, 1.43, .06)], .0042))); c = emboss(c, inter(v, plane((0, 0, -1), 0)), .0045, tm, .003); c = emboss(c, inter(mirror(stroke([(0, 1.17, -.1), (.12, 1.24, -.1), (.17, 1.38, -.1)], .006)), plane((0, 0, 1), 0)), .004, tm, .003)
    return union(c, plackart(m), waist())


def plackart(m=PL): return union(*[inter(ell((0, 1.16 - i * .012, .0), (.187 - i * .004, .18, .143 - i * .002), None, m), box((0, 1.135 - i * .040, 0), (.3, .026, .3), (6, 0, 0), .003, m), k=.004) for i in range(3)])
def waist(m=ML): return ell((0, 1.03, 0), (.166, .110, .134), None, m)
def jack(m=CA): return union(waist(m), ell((0, 1.345, -.004), (.212, .185, .148), None, m), ell((0, 1.15, .0), (.168, .17, .130), None, m), mirror(ell((.165, 1.455, -.012), (.085, .070, .085), None, m)), mirror(ell((.08, 1.36, .07), (.09, .09, .07), None, m)), k=.05)
def gorget(m=PL, tm=TR): return union(at(lathe((0, 0, 0), [(.120, -.045), (.158, -.056), (.142, -.012), (.126, .030), (.123, .066), (.135, .088), (.128, .093), (.110, .068), (.110, -.010)], None, .002, m), (0, 1.522, -.012), (9, 0, 0)), torus((0, 1.611, .002), .134, .0066, (9, 0, 0), 180, 1, tm), torus((0, 1.470, -.021), .156, .0060, (9, 0, 0), 180, 1, tm))


def funnel(m=P2, tm=TR):
    """The cantor's collar: it stands open at the throat and rises behind the head."""
    c = at(lathe((0, 0, 0), [(.128, -.050), (.142, -.046), (.150, .050), (.176, .150), (.170, .152), (.140, .052), (.126, -.030)], None, .002, m), (0, 1.520, -.030), (-6, 0, 0)); c = sub(c, fcone((0, 1.50, .16), (0, 1.74, .20), .035, .150, (0, 0, 1), 3, m), k=.004); return union(c, torus((0, 1.474, -.026), .146, .0065, (-6, 0, 0), 180, 1, tm))


def scarf(m=CB, seed=0):
    rs = np.random.RandomState(seed); return noise(union(*[torus((0, 1.500 + i * .026, -.004 + .006 * i), .142 - .010 * i, .030 - .003 * i, (14 + rs.uniform(-8, 8), 0, rs.uniform(-8, 8)), 180, .9, m) for i in range(4)], fcone((-.06, 1.50, .13), (-.10, 1.36, .155), .034, .020, (0, 0, 1), .5, m), k=.012), .007, 26, 1, seed, (1, 2.2, 1))


def sun_collar(): return union(gorget(), *[on(fcone((0, .02, 0), (0, .115 if i % 2 else .080, .010), .0175, .002, (0, 0, 1), .5, TR), (math.sin(a) * .148, 1.500 - .035 * math.cos(a), math.cos(a) * .132 - .01), (math.sin(a), .35, math.cos(a)), (math.sin(a) * .8, -.9, math.cos(a) * .8)) for i, a in enumerate(np.radians(np.linspace(-120, 120, 19)))])


def bandolier(m=LT, side=1): return union(tube(spline([(side * .175, 1.500, .055), (side * .08, 1.42, .150), (-side * .06, 1.28, .160), (-side * .150, 1.13, .066), (-side * .13, 1.12, -.08), (side * .05, 1.33, -.165), (side * .175, 1.500, -.055)], 5), .017, m), *[on(crossed(.026), (side * .072, 1.412, .172), (side * .2, .1, 1))])
def portcullis(x0=.095, y0=1.215, y1=1.440, n=4, m=TR):
    """A gate let down over the heart: bars, rails, spikes."""
    zf = lambda x, y: .120 + .032 * math.cos(x * 7) - .20 * max(0, y - 1.40) - .10 * max(0, 1.27 - y); xs = np.linspace(-x0, x0, n); o = [tube([(x, y1, zf(x, y1)), (x, (y0 + y1) / 2, zf(x, (y0 + y1) / 2) + .006), (x, y0, zf(x, y0))], .0082, m) for x in xs]; o += [tube([(x, y, zf(x, y) + .008) for x in np.linspace(-x0 - .012, x0 + .012, 6)], .0068, m) for y in np.linspace(y0 + .03, y1, 4)]
    return union(*o, *[cone((x, y0 + .004, zf(x, y0)), (x, y0 - .038, zf(x, y0) - .004), .0105, .0010, m) for x in xs])


def lamp(m=TR, h=1.0, y=1.225):
    """A gothic window with a fire lit behind it."""
    ar = lambda w, q: [(-w, 0), (w, 0), (w, q * .62), (w * .82, q * .82), (w * .45, q * .95), (0, q), (-w * .45, q * .95), (-w * .82, q * .82), (-w, q * .62)]; f = sub(poly((0, 0, 0), ar(.062, .185 * h), .022, None, .003, m), poly((0, .015, .020), ar(.044, .152 * h), .024, None, .001, GL), m=GL); return at(union(f, *[tube([(x, .012, .020), (x, .15 * h, .020)], .0042, m) for x in (-.018, .018)], tube([(-.044, .075 * h, .021), (.044, .075 * h, .021)], .0042, m), torus((0, .192 * h, .010), .013, .0045, (90, 0, 0), 180, 1, m)), (0, y, .152), (-3, 0, 0), 1.08)


def gem(y=1.355, r=.034, m=TR): return union(on(union(torus((0, 0, 0), r * 1.25, r * .24, (90, 0, 0), 180, 1, m), ell((0, 0, .004), (r, r * 1.35, r * .7), None, GL), *[cone((math.sin(a) * r * 1.3, math.cos(a) * r * 1.3, 0), (math.sin(a) * r * 2.1, math.cos(a) * r * 2.1, -.004), .0075, .001, m) for a in np.linspace(0, 6.283, 8, endpoint=False)]), (0, y, .160), (0, .08, 1)))


def dome(c, r, tilt, cutn, cutd, m, tm):
    """A solid cap of plate with a rolled edge that follows its own cut."""
    e = ell(c, r, (0, 0, tilt), m); n = unit(A(*cutn)); return union(inter(e, plane(tuple(n), cutd, m), k=.006), inter(grow(ell(c, r, (0, 0, tilt), tm), .0055), plane(tuple(n), cutd + .003, tm), plane(tuple(-n), -(cutd - .011), tm), k=.004))


def spaulder(m=PL, tm=TR, size=1.0, n=3, point=0.0, up=0.0):
    """A shoulder cap and the lapped plates under it. point > 0 draws them into angular blades, as the Dragoon wears them."""
    c = A(.242, 1.506 + up, -.014); o = [dome(c, tuple(A(.138, .122, .142) * size), -22, (-.55, -.83, 0), -1.345 - up * .83 + .02 * (size - 1), m, tm), lames((.268, 1.470, -.015), (.346, 1.372 - .012 * n + .036, -.017), .120 * size, .094, n, m, tm, 1.09, .45), tube(bez((.145, 1.578 + up, -.014), (.268, 1.700 + up + .11 * (size - 1), -.014), (.372 + .10 * (size - 1), 1.525, -.014), 10), [.008, .012, .008], tm)]
    if point:
        for i in range(n): q = i / max(1, n - 1); b = A(.285 + .040 * q, 1.565 - .105 * q, -.014); e = b + A(.150 - .02 * q, .085 + .10 * point * (1 - q) - .070 * q, -.045) * (.7 + .5 * point) * size; o.append(union(fcone(b, e, .072 * size, .003, (0, .35, 1), .75, m), tube([b + A(.02, .045, 0) * size, e], [.008, .002], tm)))
    return union(*o)


def feather_wing(n=8, m=PL, tm=TR, s=1.0):
    """Wing-edged pauldron: broad silver feathers in three courses, sweeping up and back."""
    o = []; D = lambda a, row: A(.70 + .30 * math.sin(a), .95 * math.cos(a) + .10 - .10 * row, -.60 + .55 * math.sin(a) * .4 + .16 * row)
    for row in range(3):
        for i in range(n - row):
            q = i / (n - 1 - row); a = math.radians(-34 + 118 * q); L = (.300 - .070 * row) * s * (.70 + .42 * math.sin(math.pi * (.22 + q * .62))); d = unit(D(a, row)); f = unit(np.cross(d, unit(D(a + .1, row)) - d)); b = A(.232 + .014 * row, 1.565 - .030 * row - .035 * q, -.030 + .012 * row); e = b + d * L; mid = lerp(b, e, .62); f = f * (1 if f[2] > 0 else -1); mid = mid + f * .008
            o.append(union(fcone(b, mid, .016 * s, .0300 * s, f, .22, m), fcone(mid, e, .0300 * s, .004, f, .22, m), k=.004)); o.append(tube([b + f * .004, mid + f * .0075, e], [.0045, .0034, .001], tm))
    return union(*o)


def tower(m=PL, tm=TR, s=1.0, glow=False):
    """Fortress-tower pauldron: a keep in small, battlements, loops and all."""
    c = A(.262, 1.505, -.014); R = rot(0, 0, -16); r = .118 * s; b = [cyl((0, .028, 0), .072 * s, r * 1.02, r * .96, None, .006, m), cyl((0, .108 * s, 0), .016, r * 1.14, r * 1.10, None, .003, tm), cyl((0, -.044, 0), .010, r * 1.08, r * 1.08, None, .003, tm)]
    b.append(polar(box((0, .150 * s, r * 1.02), (.022 * s, .030 * s, .015), None, .003, m), 9)); b.append(polar(box((0, .182 * s, r * 1.02), (.024 * s, .005, .018), None, .002, tm), 9)); k = sub(union(*b), polar(box((0, .040, r), (.009, .032, .030), None, .003, GL if glow else DK), 7), k=.002, m=GL if glow else DK); k = sub(k, cyl((0, .170 * s, 0), .060 * s, r * .92, r * .92, None, .002, DK), m=DK)
    return union(at(k, tuple(c), R), lames((.300, 1.440, -.015), (.350, 1.352, -.017), .110, .092, 2, m, tm, 1.09, .45))


def crystals(seed=0, m=GL, s=1.0):
    rs = np.random.RandomState(seed); o = []
    for i in range(6): a = rs.uniform(-1.0, 1.0); d = unit(A(.62 + .2 * a, .85, -.55 * abs(a) + .25 * a)); b = A(.225 + .06 * rs.rand(), 1.575 - .02 * i / 6, -.05 + .10 * rs.rand()); L = rs.uniform(.09, .20) * s; o.append(union(fcone(b, b + d * L * .5, .014, .020, (0, 0, 1), .8, m), fcone(b + d * L * .5, b + d * L, .020, .001, (0, 0, 1), .8, m)))
    return union(*o)


def mantle_sheet(m, drop=.20, seed=0, slot='shoulders'):
    top = lambda s: (lambda u: None)
    return drape(33, 9, (0, 1.455, -.012), (.262, .105, .185), 14, 346, drop, .40, .50, .018, 9, seed, .06)


# forearms
EW = (A(.395, 1.27, -.02), A(.53, 1.065, .03))
def fore_base(m=PL, tm=TR, cop=None):
    e, w = EW; d = unit(w - e); R = aim(d); o = unit(A(.8, .5, -.1) - d * (d @ A(.8, .5, -.1))); v = union(tube([lerp(e, w, .20), lerp(e, w, .42), lerp(e, w, .96)], [.070, .069, .053], m, k=.01), fcone(lerp(e, w, .22) + o * .055, lerp(e, w, .95) + o * .042, .014, .009, np.cross(d, o), .5, m), k=.012); v = union(v, *[torus(lerp(e, w, q), r, .0062, R, 180, 1, tm) for q, r in ((.20, .072), (.93, .0565))]); return union(v, ell(e + o * .010, (.069, .064, .069), R, m), on(cop or disc(.044), e + o * .074, o))
def fore_wrap(m=CB, tm=LT):
    e, w = EW; d = unit(w - e); R = aim(d); rs = np.random.RandomState(3); return union(tube([lerp(e, w, .12), lerp(e, w, .45), lerp(e, w, .98)], [.058, .058, .044], LT), *[torus(lerp(e, w, .18 + i * .085), .0585 - .0016 * i, .0085, R @ rot(rs.uniform(-12, 12), 0, rs.uniform(-12, 12)), 180, .8, m) for i in range(9)], *[torus(lerp(e, w, q), .060 - q * .008, .0060, R, 180, 1, TR) for q in (.12, .96)])
def fore_wing(m=PL, tm=TR):
    e, w = EW; d = unit(w - e); o = unit(A(.8, .5, -.1) - d * (d @ A(.8, .5, -.1))); n = np.cross(d, o); return union(fore_base(m, tm, crossed(.034)), *[fcone(lerp(e, w, .85 - .20 * i) + o * .050, lerp(e, w, .85 - .20 * i) + o * (.115 - .012 * i) - d * (.125 - .01 * i), .024, .002, n, .35, m) for i in range(3)])
def fore_gate(m=PL, tm=TR):
    e, w = EW; d = unit(w - e); R = aim(d, (.8, .5, -.1)); v = union(box(lerp(e, w, .58), (.062, .096, .062), R, .018, m), *[box(lerp(e, w, q), (.069, .0085, .069), R, .010, tm) for q in (.18, .58, .96)]); o = R[:, 2]; return union(v, *[tube([lerp(e, w, .2) + o * .064 + R[:, 0] * x, lerp(e, w, .94) + o * .064 + R[:, 0] * x], .0062, tm) for x in (-.036, 0, .036)], ell(e + o * .012, (.074, .070, .074), R, m), on(crossed(.036), e + o * .078, o))


# shins
KA = (A(.137, .52, .018), A(.158, .105, -.015))
def knee(m=PL, tm=TR, emblem=None, tall=0.0):
    k = KA[0]; return union(ell(k + A(.002, .005, .012), (.080, .076, .082), None, m), lames(k + A(-.001, .075, -.002), k + A(0, .035, 0), .086, .083, 1, m, tm, 1.04, .3), lames(k + A(.001, -.038, .002), k + A(.003, -.085, 0), .080, .076, 1, m, tm, 1.05, .3), on(emblem or disc(.040), k + A(.004, .008, .092), (.06, .12, 1)), fcone(k + A(0, .02, .078), k + A(-.002, .06 + tall, .100 + tall * .25), .034, .003, (1, 0, 0), .8, m) if tall else None)
def greave(m=PL, tm=TR):
    k, a = KA; R = aim(unit(a - k), (0, 0, 1)); return union(union(tube([lerp(k, a, .16), lerp(k, a, .42), lerp(k, a, .9)], [.077, .080, .056], m, k=.015), fcone(lerp(k, a, .18) + A(0, 0, .062), lerp(k, a, .94) + A(0, 0, .042), .016, .010, (1, 0, 0), .55, m), k=.014), torus(lerp(k, a, .93), .0595, .0065, R, 180, 1, tm), torus(lerp(k, a, .22), .0825, .0055, R, 180, 1, tm))
def shin_wrap(m=CB):
    k, a = KA; R = aim(unit(a - k), (0, 0, 1)); rs = np.random.RandomState(5); return union(tube([lerp(k, a, .14), lerp(k, a, .42), lerp(k, a, .98)], [.068, .072, .054], LT), *[torus(lerp(k, a, .20 + i * .076), .0725 - .0017 * i, .0095, R @ rot(rs.uniform(-13, 13), 0, rs.uniform(-13, 13)), 180, .8, m) for i in range(10)], *[torus(lerp(k, a, q), .073 - q * .010, .0065, R, 180, 1.5, LT) for q in (.30, .62, .93)], on(crossed(.022), lerp(k, a, .62) + A(.066, 0, .012), (1, 0, .2)))
def shin_wing(m=PL, tm=TR):
    k, a = KA; return union(greave(m, tm), *[fcone(lerp(k, a, .90 - .17 * i) + A(.040, 0, -.030), lerp(k, a, .72 - .20 * i) + A(.105 - .010 * i, .055, -.105), .026, .002, (.6, 0, .8), .35, m) for i in range(3)])
def shin_tower(m=PL, tm=TR):
    k, a = KA; R = aim(unit(a - k), (0, 0, 1)); c = lerp(k, a, .56); return union(box(c, (.078, .165, .078), R, .024, m), *[box(lerp(k, a, q), (.086, .010, .086), R, .014, tm) for q in (.20, .56, .92)], *[tube([lerp(k, a, .22) + R[:, 2] * .080 + R[:, 0] * x, lerp(k, a, .90) + R[:, 2] * .080 + R[:, 0] * x], .0070, tm) for x in (-.044, 0, .044)])


# ---------------------------------------------------------------- helms. HC is the middle of the skull.
HC = A(0, 1.757, .003)
def shellhelm(m=PL, rx=.108, ry=.128, rz=.134, low=-.150, vis=True, slit=-.040, open_=False):
    """A close helm round the head: skull, visor, sight and breaths."""
    o = union(ell(HC, (rx, ry, rz), None, m), cyl(HC + A(0, low * .5, .004), -low * .5, rx * .98, rx * .90, np.diag([1, 1, 1]), .02, m), k=.03); o = inter(o, plane((0, -1, 0), -(HC[1] + low), m), k=.004)
    if vis: face_ = fcone(HC + A(0, slit - .012, .085), HC + A(0, low + .020, .098), .068, .046, (0, 0, 1), .85, m); o = union(o, face_, k=.016); o = sub(o, box(HC + A(0, slit, .14), (.082, .0062, .070), None, .002, DK), k=.002, m=DK); o = sub(o, *[cyl(HC + A(x * sg, -.080 - .016 * r, .14), .06, .0036, .0036, (90, 0, 0), 0, DK) for sg in (1, -1) for r in range(3) for x in (.016, .029, .042)], m=DK)
    if open_: o = sub(o, box(HC + A(0, -.105, .110), (.058, .088, .080), None, .020, DK), k=.004, m=DK); o = sub(o, ell(HC + A(0, -.05, .008), (rx - .010, ry - .012, rz - .010), None, DK), m=DK)
    return o
def aventail(m=ML): return union(tube([(0, 1.655, -.008), (0, 1.560, -.014)], [.112, .138], m), k=.01)
def brow(m=TR, y=-.022, r=1.0): return at(torus((0, 0, 0), .1, .0068 / 1.0, None, 180, 1.3, m), HC + A(0, y, 0), np.diag([1.12 * r, 1, 1.36 * r]))
def ridge(m=TR, h=.0, y=0.0): return tube([HC + A(0, math.sin(a) * (.130 + h) + y, math.cos(a) * (.136 + h * .6)) for a in np.radians(np.linspace(8, 168, 13))], .0088, m)
def nasal(m=TR): return union(box(HC + A(0, -.055, .150), (.0080, .078, .010), (6, 0, 0), .003, m), box(HC + A(0, -.040, .122), (.058, .0055, .034), None, .003, m))


def helm_sun(): return union(shellhelm(), brow(), nasal(), ridge(), aventail(), on(sun((0, 0, 0), 16, .125, .046, .016, np.eye(3), TR, .34), HC + A(0, .070, .122), (0, .42, 1)), *[fcone(HC + A(0, .10, .02), HC + A(math.sin(a) * .235, .085 + math.cos(a) * .205, -.035), .016, .002, (0, 0, 1), .45, TR) for a in np.radians(np.linspace(-84, 84, 11))])
def helm_halo(): return union(shellhelm(rx=.106), brow(), ridge(), nasal(PL), aventail(), at(union(torus((0, 0, 0), .172, .0095, (90, 0, 0), 180, 1, TR), torus((0, 0, 0), .142, .0050, (90, 0, 0), 180, 1, TR), at(polar(cone((0, 0, .172), (0, 0, .206), .0095, .0015, TR), 13), (0, 0, 0), (90, 0, 0))), HC + A(0, .055, -.075), (-8, 0, 0)))
def helm_mitre(): return union(shellhelm(rx=.104), brow(), nasal(), aventail(), union(fcone(HC + A(0, .03, .030), HC + A(0, .260, -.012), .112, .010, (0, 0, 1), .62, P2), fcone(HC + A(0, .03, -.040), HC + A(0, .245, -.055), .108, .010, (0, 0, 1), .55, P2), k=.01), tube([HC + A(0, .06, .102), HC + A(0, .16, .068), HC + A(0, .262, -.008)], .0075, TR), on(crossed(.034), HC + A(0, .120, .086), (0, .35, 1)), *[tube([HC + A(s * .108, .03, .02), HC + A(s * .062, .16, .005), HC + A(0, .262, -.010)], .0062, TR) for s in (1, -1)])
def helm_glass(): return union(shellhelm(m=PL), brow(), ridge(TR), aventail(), *[union(poly((0, 0, 0), [(-.020, -.052), (.026, -.040), (.030, .020), (-.012, .034)], .010, None, .002, GL), k=0) if False else on(union(poly((0, 0, 0), [(-.022, -.050), (.024, -.040), (.026, .026), (-.016, .034)], .012, None, .002, GL), torus((0, -.008, 0), .001, .001, None, 180, 1, TR)), HC + A(s * .066, .055 + .02 * j, .092 - .06 * j), (s * .62, .35, .72 - .5 * j)) for s in (1, -1) for j in (0, 1)], nasal(), on(gem(0, .018), HC + A(0, .055, -.032), (0, .3, 1)), *[fcone(HC + A(s * .100, -.01, -.02), HC + A(s * .168, .150, -.100), .030, .003, (.3 * s, 0, 1), .4, TR) for s in (1, -1)])
def helm_coif(): return union(at(union(ell((0, .040, -.018), (.092, .100, .113), None, ML), ell((0, .043, .031), (.078, .076, .072), None, ML), k=.026), tuple(FC.C0), None, FC.S) if False else sub(union(ell(HC + A(0, .004, -.006), (.106, .124, .130), None, ML), tube([(0, 1.690, -.012), (0, 1.560, -.016)], [.104, .140], ML), k=.02), box(HC + A(0, -.060, .115), (.060, .104, .085), None, .035, DK), k=.006, m=ML), at(sub(ell((0, 0, 0), (.112, .108, .138), None, PL), plane((0, 1, 0), .012), m=DK), HC + A(0, .034, -.004)), brow(TR, .046, 1.01), on(disc(.026), HC + A(0, .060, .136), (0, .2, 1)))
def helm_circlet(): return union(brow(TR, .030, .99), brow(PL, .046, .98), on(union(poly((0, 0, 0), [(0, -.034), (.021, 0), (0, .046), (-.021, 0)], .010, None, .002, TR), ell((0, .004, .008), (.010, .016, .008), None, GL)), HC + A(0, .044, .136), (0, .1, 1)), *[fcone(HC + A(s * .104, .038, .045 - .03 * i), HC + A(s * (.128 + .012 * i), .105 + .02 * i, -.03 - .055 * i), .013, .002, (1, 0, 0), .4, PL) for s in (1, -1) for i in range(3)])
def helm_sallet(): return union(sub(union(ell(HC, (.112, .130, .138), None, PL), fcone(HC + A(0, -.045, -.06), HC + A(0, -.095, -.225), .098, .040, (0, 1, 0), .5, PL), k=.03), plane((0, 1, .18), HC[1] - .068), m=DK), brow(TR, -.030, 1.03), ridge(P2, .014), sub(box(HC + A(0, -.026, .128), (.092, .032, .034), (4, 0, 0), .014, PL), box(HC + A(0, -.018, .16), (.080, .0060, .05), None, .001, DK), m=DK), *[fcone(HC + A(0, .10 + .03 * math.sin(i * .8), .07 - .032 * i), HC + A(0, .215 + .022 * math.sin(i * .9), -.015 - .052 * i), .020, .003, (0, 0, 1), 1.0, CB) for i in range(6)], aventail())
def helm_mask(): return union(shellhelm(m=P2, rx=.106), brow(TR, -.004), ridge(TR), aventail(), mirror(union(fcone(HC + A(.036, -.020, .128), HC + A(.085, .012, .098), .012, .006, (0, 0, 1), .6, TR), fcone(HC + A(.026, -.095, .132), HC + A(.066, -.070, .110), .011, .004, (0, 0, 1), .6, TR), fcone(HC + A(.080, .05, .075), HC + A(.150, .190, .020), .026, .002, (0, 0, 1), .45, P2))), fcone(HC + A(0, -.035, .145), HC + A(0, -.078, .168), .012, .016, (0, 0, 1), .8, P2), *[cone(HC + A(x, -.102, .134 - abs(x) * .4), HC + A(x, -.120, .137 - abs(x) * .4), .0048, .001, TR) for x in np.linspace(-.036, .036, 7)])
def helm_wing(): return union(shellhelm(rx=.105), brow(), ridge(), nasal(TR), aventail(), mirror(union(*[union(fcone(HC + A(.100, -.012 + .014 * i, .010), HC + A(.128 + .008 * i, .060 + .030 * i, -.075 - .010 * i), .010, .0185, (1, 0, .3), .3, PL), fcone(HC + A(.128 + .008 * i, .060 + .030 * i, -.075 - .010 * i), HC + A(.140 + .012 * i, .118 + .048 * i, -.165 - .004 * i), .0185, .002, (1, 0, .3), .3, PL)) for i in range(5)], on(crossed(.028), HC + A(.108, -.016, .016), (1, 0, .1)))))
def helm_wyrm(): return union(shellhelm(rx=.106, slit=-.030), brow(TR, -.010), aventail(), fcone(HC + A(0, .03, .110), HC + A(0, -.062, .235), .058, .010, (0, 1, 0), .8, PL), tube([HC + A(0, .12, .03), HC + A(0, .055, .130), HC + A(0, -.055, .240)], [.010, .010, .004], TR), mirror(union(tube(spline([HC + A(.070, .065, .02), HC + A(.120, .135, -.06), HC + A(.130, .150, -.17), HC + A(.108, .215, -.260)], 5), lambda u: .024 * (1 - u) + .002, P2), tube(spline([HC + A(.085, .010, .0), HC + A(.140, .030, -.07), HC + A(.150, .020, -.16)], 5), lambda u: .017 * (1 - u) + .0015, P2), ell(HC + A(.038, -.030, .132), (.024, .0068, .016), (0, 0, 16), GL), *[fcone(HC + A(.030 + .012 * i, .105 - .012 * i, -.02 - .05 * i), HC + A(.036 + .016 * i, .165 - .010 * i, -.075 - .06 * i), .014, .001, (1, 0, 0), .5, GL) for i in range(3)])))
def helm_kettle(): return union(at(sub(ell((0, 0, 0), (.112, .118, .134), None, PL), plane((0, 1, 0), 0), m=DK), HC + A(0, .022, -.004)), at(lathe((0, 0, 0), [(.104, .008), (.196, -.022), (.200, -.016), (.108, .020)], None, .002, PL), HC + A(0, .022, -.004), np.diag([1, 1, 1.12])), at(torus((0, -.019, 0), .198, .0062, None, 180, 1, TR), HC + A(0, .022, -.004), np.diag([1, 1, 1.12])), ridge(TR, -.004, .012), helm_coif_only())
def helm_coif_only(): return sub(union(ell(HC + A(0, .000, -.006), (.103, .118, .126), None, ML), tube([(0, 1.690, -.012), (0, 1.560, -.016)], [.102, .140], ML), k=.02), box(HC + A(0, -.060, .115), (.060, .104, .085), None, .035, DK), k=.006, m=ML)
def helm_gate(): return union(shellhelm(vis=False, open_=True), brow(TR, .000), ridge(TR), aventail(), *[tube([HC + A(x, .000, .132 - x * x * 5), HC + A(x, -.075, .146 - x * x * 5), HC + A(x, -.140, .130 - x * x * 5)], .0072, TR) for x in (-.054, -.027, 0, .027, .054)], *[tube([HC + A(x, y, .148 - x * x * 7.5) for x in np.linspace(-.075, .075, 7)], .0062, TR) for y in (-.045, -.092)], *[cone(HC + A(x, -.138, .130 - x * x * 5), HC + A(x, -.166, .128 - x * x * 5), .0088, .001, TR) for x in (-.054, -.027, 0, .027, .054)], ell(HC + A(0, -.055, .035), (.080, .085, .070), None, DK))
def helm_tower(lit=False):
    c = HC + A(0, -.018, .002); t = union(cyl(c, .130, .116, .112, None, .008, PL), cyl(c + A(0, .118, 0), .015, .134, .128, None, .004, TR), cyl(c + A(0, -.120, 0), .010, .124, .124, None, .004, TR), at(polar(box((0, .152, .120), (.021, .026, .014), None, .003, PL), 10), tuple(c)), at(polar(box((0, .181, .120), (.023, .005, .017), None, .002, TR), 10), tuple(c))); g = GL if lit else DK; t = sub(t, box(c + A(0, .002, .13), (.074, .0068, .06), None, .002, g), *[box(c + A(x, -.062, .13), (.0045, .030, .06), None, .001, g) for x in (-.045, -.022, .022, .045)], k=.002, m=g); t = sub(t, cyl(c + A(0, .165, 0), .038, .106, .106, None, 0, DK), m=DK); return union(t, box(c + A(0, -.030, .117), (.0085, .092, .008), None, .003, TR), box(c + A(0, .022, .112), (.080, .006, .014), None, .003, TR), aventail())
def helm_plume(): return union(shellhelm(m=P2, rx=.106), brow(), nasal(TR), ridge(TR), aventail(), noise(union(*[tube(spline([HC + A(0, .125, -.01), HC + A(.012 * math.sin(i), .235 + .015 * math.cos(i * 2), -.05 - .012 * i), HC + A(.03 * math.sin(i * 1.7), .215 - .02 * i, -.17 - .008 * i), HC + A(.036 * math.sin(i * 1.3), .06 - .03 * i, -.225 - .010 * i)], 5), lambda u: .021 * math.sin(math.pi * min(1, u * .8 + .16)) + .003, CB) for i in range(7)], k=.006), .005, 55, 1, 0, (1, .4, 1)))


# ---------------------------------------------------------------- the back

def bell_house():
    """The hump of the bell-ringer: a timber belfry strapped to his spine, the bell still in it."""
    c = A(0, 1.60, -.290); post = [box(c + A(x, 0, z), (.012, .150, .012), None, .003, PL) for x in (-.095, .095) for z in (-.062, .062)]; roof = union(fcone(c + A(-.0, .150, 0), c + A(0, .300, 0), .150, .006, (0, 0, 1), .75, P2), box(c + A(0, .152, 0), (.125, .012, .090), None, .004, TR), cone(c + A(0, .29, 0), c + A(0, .372, 0), .008, .001, TR), torus(c + A(0, .335, 0), .014, .004, (90, 0, 0), 180, 1, TR)); return union(*post, roof, box(c + A(0, -.150, 0), (.120, .016, .086), None, .004, PL), bell(tuple(c + A(0, -.105, 0)), .185, .072, TR, DK), box(c + A(0, .128, 0), (.100, .010, .012), None, .003, LT), mirror(tube(spline([(.10, 1.46, -.23), (.150, 1.555, -.10), (.150, 1.50, .06), (.10, 1.36, .150)], 4), .013, LT)))
def banner_pole():
    c = A(-.15, 1.40, -.205); return union(tube([c + A(0, -.30, .02), c + A(0, .80, -.02)], .0115, LT), tube([c + A(-.17, .72, -.018), c + A(.17, .72, -.018)], .0085, TR), *[ell(c + A(s * .175, .72, -.018), .015, None, TR) for s in (1, -1)], on(sun((0, 0, 0), 12, .078, .032, .014, np.eye(3), TR, .4), c + A(0, .86, -.02), (0, 0, 1)), *[torus(c + A(0, y, .01), .019, .0055, None, 180, 1, TR) for y in (-.05, .12, .60)])


# ---------------------------------------------------------------- putting a set together

def hands(m, slot, plated=True):
    for s, F in (('L', lambda n: n), ('R', flip)):
        hp, c, sd = hand_part(1); f = fist(EW[1] + unit(EW[1] - EW[0]) * .004, unit(EW[1] - EW[0]), unit(A(-.75, -.45, 0) - unit(EW[1] - EW[0]) * (unit(EW[1] - EW[0]) @ A(-.75, -.45, 0))), .118 if plated else .110, 3 if plated else 0, 1, .017)[0]; m.solid('hand' + s, F(hp if plated else f), 'hand' + s, 950, .0036, 1.0, slot=slot); yield s, F, c


def body(who):
    """Head, hair and the under-layer: what is left when he is wearing nothing worth stealing."""
    under = dict(paladin=('indigo', .36), dragoon=('slate', .42), lancer=('wool', .44))[who]; mats = FC.head_mats(who, 'wine') + [M.Mat(metal('steel', .52, .8, 1.0, .42, seed=3).paint, (5, .0024, 95)), quilt(*under, seed=2), leather(.36), rough_cloth('wool', .30)]; sk = FC.living(FC.LOOK[who]['skin'], FC.LOOK[who]['base'], .1)
    m = Model(f'{who}_body', bones(SKH), 1024, mats, height=1.9); MA, QU, LE, TRW = 7, 8, 9, 10
    for n, x, b, t, v, sl in FC.head_of(who): m.solid(n, x, b, t, v, 1.5 if sl == 'head' else 1.0, 4, region='head', slot=sl)
    m.solid('torso', union(ell((0, 1.345, -.004), (.200, .175, .138), None, QU), ell((0, 1.13, 0), (.150, .17, .114), None, QU), mirror(ell((.160, 1.45, -.012), (.080, .066, .080), None, QU)), ell((0, .965, 0), (.158, .095, .122), None, TRW), cyl((0, 1.025, 0), .022, .160, .160, np.diag([1, 1, .80]), .006, LE), k=.04), ['chest', 'spine', 'hips'], 1300, .0065, .7, 8, slot='torso')
    for s, F, c in hands(m, 'hands', False): m.point('hand' + s, 'hand' + s, c if s == 'L' else fx(c))
    for s, F in (('L', lambda n: n), ('R', flip)):
        m.solid('arm' + s, F(union(upper_arm((.225, 1.485, -.015), (.395, 1.27, -.02), .058, MA, .1), forearm((.395, 1.27, -.02), (.53, 1.065, .03), .053, QU, .1), k=.02)), ['arm' + s, 'fore' + s], 420, .007, .6, 8, slot='arms')
        m.solid('leg' + s, F(union(thigh((.105, .96, 0), (.137, .52, .018), .086, TRW, .1), shin((.137, .52, .018), (.158, .105, -.015), .074, TRW, .1), k=.03)), ['thigh' + s, 'shin' + s], 460, .008, .55, 8, slot='thighs')
        m.solid('foot' + s, F(inter(union(tube([(.156, .20, -.012), (.158, .10, -.015)], [.056, .054], LE), tube([(.160, .070, -.03), (.168, .052, .075), (.177, .038, .160)], [.052, .048, .042], LE, k=.02), torus((.157, .195, -.012), .058, .007, None, 180, 1, LE), k=.015), plane((0, -1, 0), 0))), ['foot' + s, 'shin' + s], 420, .006, .7, 4, slot='feet')
    m.point('head', 'head', (0, 1.98, 0)); m.point('chest', 'chest', (0, 1.34, .2)); m.point('back', 'chest', (0, 1.3, -.25)); return m


def cape_weights(u, v):
    t = v * 3; i = min(int(t), 2); q = t - i; r = 1 - u; r = r * r * (3 - 2 * r); o = {}
    for s, k in (('L', 1 - r), ('R', r)): o['cp%s%d' % (s, i + 1)] = k * (1 - q); o['cp%s%d' % (s, i + 2)] = k * q
    return o


def gear(who, key, mats, helm, shoulders, chest, fore, legs, shins, back=None, hides=('hair',), light_=None, wear=.14, look=None):
    """One set. shoulders/chest/fore/shins are functions returning nodes; legs is a dict for belt, tabard, skirts and tassets."""
    m = Model(f'{who}_{key}', bones(SKH), 2048, mats, finish=gore_finish(wear, 5, low=.3, skip=(GL, DK)), height=1.9); fl = (('L', lambda n: n), ('R', flip))
    m.solid('helm', helm(), 'head', 2600, .0036, 1.15, region='head', slot='helm')
    for s, F in fl:
        n = shoulders(s)
        if n is not None: m.solid('pauld' + s, F(n), 'pauld' + s, 2300, .0038, 1.05, slot='shoulders')
    c = chest(); hard, soft = c if isinstance(c, tuple) else (c, None); m.solid('chest', hard, ['chest', 'spine'], 4200, .0042, 1.1, 8, slot='chest')
    if soft is not None: m.solid('soft', soft, ['chest', 'neck'], 1300, .0055, .8, 8, slot='chest')
    for s, F in fl: m.solid('sleeve' + s, F(arm_soft()), ['arm' + s, 'fore' + s], 380, .007, .6, 8, slot='chest'); m.solid('reb' + s, F(arm_plate()), 'arm' + s, 260, .005, .7, slot='chest')
    for s, F, _ in hands(m, 'gloves'): m.solid('fore' + s, F(fore()), 'fore' + s, 1000, .0040, 1.0, slot='gloves')
    L = legs; b = union(at(cyl((0, 1.005, 0), .034, .176, .170, None, .008, LT), (0, 0, 0), np.diag([1, 1, .82])), *[at(torus((0, y, 0), r, .0052, None, 180, 1, TR), (0, 0, 0), np.diag([1, 1, .82])) for y, r in ((1.036, .173), (.974, .178))], on(L.get('buckle') or disc(.056), (0, 1.003, .147), (0, 0, 1)), mirror(on(disc(.034), (.122, 1.0, .108), (.72, 0, .7))), union(ell((0, .955, 0), (.150, .085, .115), None, ML), mirror(ell((.095, .915, 0), (.085, .09, .09), None, ML)), k=.03))
    if L.get('fauld', True): b = union(b, sub(mirror(at(lames((0, 0, 0), (.028, -.135, 0), .100, .108, 3, PL, TR, 1.06, .4, tr=.0045), (.098, .965, .004))), box((0, .85, 0), (.028, .3, .3)), k=.004))
    if L.get('extra'): b = union(b, L['extra']())
    m.solid('belt', b, 'hips', 2500, .0043, .95, slot='legs')
    for s, F in fl:
        m.solid('chausse' + s, F(leg_soft()), ['thigh' + s, 'shin' + s], 420, .008, .55, 8, slot='legs')
        if L.get('cuisse', True): m.solid('thigh' + s, F(lames((.112, .860, .004), (.132, .590, .016), .101, .085, L.get('n', 4), PL, TR, 1.05, .35, tr=.0042)), 'thigh' + s, 560, .005, .8, slot='legs')
        m.solid('shin' + s, F(shins()), 'shin' + s, 1250, .0042, 1.0, slot='boots'); m.solid('foot' + s, F(foot_plate()), 'foot' + s, 560, .0045, .85, slot='boots')
    tw, tl, tp = L.get('tab', (.205, .74, .10)); m.sheet('tabard', rag(9, 14, lambda u: ((u - .5) * tw, .985 - .012 * (2 * u - 1) ** 2, .168 - .030 * (2 * u - 1) ** 2), tl, .10, .006, 1.5, 1, .02, lean=(0, 0, .035)), chain_w(['tb1', 'tb2', 'tb3']), TB, .007, 1.0, .45, slot='legs')
    sl = L.get('skirt', .72)
    for s, sg in (('L', 1), ('R', -1)):
        top = lambda u, sg=sg: (sg * math.sin(math.radians(38 + 88 * u)) * .196, .985, math.cos(math.radians(38 + 88 * u)) * .160); m.sheet('skirt' + s, rag(11, 13, top, sl * (1.12 if s == 'R' and L.get('skew') else 1), .55, .014, 2.5, 3 + sg, .05, lean=(sg * .10, 0, -.02)), chain_w(['sk%s1' % s, 'sk%s2' % s, 'sk%s3' % s]), SR, .007, .85, .45, region='leg' + s, slot='legs')
    if back == 'cape': m.sheet('cape', rag(17, 18, lambda u: ((u - .5) * .44, 1.475 - .035 * (2 * u - 1) ** 2, -.168 + .075 * (2 * u - 1) ** 2), 1.28, .55, .024, 3.2, 8, .02, lean=(0, 0, -.13)), cape_weights, CP, .008, .72, .45, slot='chest')
    if back == 'ribbons':                              # prayer flags streaming off one shoulder
        for i in range(5):
            g = rag(4, 15, lambda u, i=i: (-.13 - .035 * i + (u - .5) * .075, 1.50 - .012 * i, -.120 + .012 * i), .86 + .14 * math.sin(i * 2.3), .05, .016, .8, 40 + i, .02, lean=(-.10 - .04 * i, 0, -.10)); m.sheet(f'rib{i}', g, chain_w(['rb1', 'rb2', 'rb3']), CP if i % 2 else ST2, .006, .7, .3, slot='chest')
    if back == 'banner':
        m.solid('pole', banner_pole(), 'chest', 900, .0042, .8, region='extra', slot='chest'); m.sheet('banner', rag(9, 16, lambda u: (-.15 + (u - .5) * .32, 2.115, -.232), 1.05, .04, .016, 1.4, 21, .02, lean=(0, 0, -.05)), chain_w(['chest', 'cpR1', 'cpR2', 'cpR3']), CP, .007, .85, .45, region='extra', slot='chest')
    if back == 'belfry': m.solid('belfry', bell_house(), 'chest', 1700, .0046, .9, region='extra', slot='chest')
    if look == 'mantle': m.sheet('mantle', mantle_sheet(ST2, seed=12), lambda u, v: {'chest': 1 - .55 * v, 'pauld' + ('L' if u < .5 else 'R'): .55 * v}, ST2, .009, .85, .4, slot='shoulders')
    if look == 'strips':
        for i, (x, y, z, l) in enumerate(((-.105, 1.44, .146, .20), (-.050, 1.36, .166, .22), (.020, 1.27, .164, .26), (.090, 1.45, .150, .17))): m.sheet(f'strip{i}', rag(4, 7, lambda u, x=x, y=y, z=z: (x + (u - .5) * .042, y, z), l, .02, .004, .7, 60 + i), lambda u, v: {'chest': 1 - .6 * v, 'spine': .6 * v}, ST2, .005, .7, .3, slot='chest')
    m.extras['hides'] = list(hides); return m


em = lambda w, l, p=.10, base='indigo', **k: embroidered(w, l, p, base=base, **k)
SKW, CPW = (lambda v: .20 + .17 * v), (lambda v: .46 + .34 * v)
mail = lambda t=.50, r='steel': M.Mat(metal(r, t, .8, 1.0, .42, seed=3).paint, (5, .0024, 95))
def kit(pl, tr, ca, cb, p2, gl, tab, cap, skirt, strip, lt=.40): return [pl, tr, mail(), leather(lt), ca, cb, p2, gl, tab, cap, dark(), skirt, strip]


def _mantle_clasps(): return mirror(union(on(disc(.036), (.150, 1.470, .128), (.35, .15, 1))))
SETS = {
    # ------------------------------------------------ the Paladin: silver, navy, gold, the sun
    'paladin_pilgrim': lambda: gear('paladin', 'pilgrim', kit(metal('steel', .66, .9, 1.4, .46, .35, 1), metal('gold', .50, .8, 1.3, .42, .2, 2), quilt('indigo', .36, seed=1), rough_cloth('linen', .55, 2), metal('steel', .7), dark(), rotten_sheet('linen', .60, .205, .74, 1), rotten_sheet('indigo', .36, .5, 1.2, 2), rotten_sheet('linen', .52, .3, .72, 3), rotten_sheet('linen', .62, .8, .4, 4, prayers=True)),
        helm_coif, lambda s: None, lambda: (union(jack(), bandolier(), _mantle_clasps()), scarf(CB, 1)), lambda: fore_base(PL, TR), dict(fauld=False, cuisse=False), lambda: union(knee(), greave()), look='mantle', wear=.22),
    'paladin_bellwarden': lambda: gear('paladin', 'bellwarden', kit(metal('steel', .78, .8, 1, .36, 0, 3), metal('copper', .60, .9, 1.2, .36, .1, 4), quilt('indigo', .36, seed=1), rough_cloth('indigo', .40, 2), metal('copper', .56), dark(), em(.205, .74, seed=1), em(CPW, 1.28, 0, seed=2, vine=False, sunny=False, tatter=.1, fringe=False), em(SKW, .72, .08, seed=3, sunny=False, tatter=.1), rough_cloth('linen')),
        helm_halo, lambda s: spaulder(n=3), lambda: union(cuirass(), sun_collar()), lambda: fore_base(), dict(), lambda: union(knee(), greave()), hides=('hair', 'head')),
    'paladin_cantor': lambda: gear('paladin', 'cantor', kit(metal('steel', .82, .7, .8, .32, 0, 5), metal('gold', .62, .8, .9, .32, 0, 6), quilt('indigo', .42, 'gold', .046, 7), rough_cloth('linen', .62, 2), rough_cloth('linen', .70, 8), dark(), em(.215, .84, .12, 'linen', tone=.62, seed=5), em(CPW, 1.28, 0, 'indigo', seed=6, vine=False, sunny=False, tatter=.06, fringe=False, emblem=(0, .40, .13)), em(SKW, .80, .08, 'indigo', seed=7, sunny=False, tone=.36), rough_cloth('linen')),
        helm_mitre, lambda s: union(spaulder(n=4, size=.98), on(disc(.040), (.196, 1.560, .110), (.4, .5, 1))), lambda: union(jack(), gorget(), plackart(PL), on(sun((0, 0, 0), 12, .072, .03, .014, np.eye(3), TR, .4), (0, 1.375, .158), (0, .1, 1)), mirror(tube([(.150, 1.50, .07), (.105, 1.36, .150), (.075, 1.17, .138)], .010, TR))), lambda: fore_base(), dict(tab=(.215, .84, .12), skirt=.80), lambda: union(knee(), greave()), back='cape', hides=('hair', 'head')),
    'paladin_processional': lambda: gear('paladin', 'processional', kit(metal('steel', .86, .6, .7, .28, 0, 9), metal('gold', .68, .8, .8, .28, 0, 10), quilt('indigo', .4, seed=1), rough_cloth('linen', .64, 2), metal('gold', .64), stained(1), em(.215, .80, .12, 'linen', tone=.66, seed=8, emblem=None), em(.32, 1.05, .10, 'indigo', seed=9, tone=.40), em(SKW, .76, .08, 'linen', seed=10, sunny=False, tone=.60), rough_cloth('linen')),
        helm_glass, lambda s: union(spaulder(n=3, size=1.06), *[on(poly((0, 0, 0), [(-.026, -.040), (.026, -.040), (.030, .020), (0, .052), (-.030, .020)], .014, None, .002, GL), (.262 + .045 * q, 1.585 - .035 * abs(q) , .035 - .075 * q + .05), (.55, .75, .35 - .5 * q)) for q in (-1, 0, 1)]), lambda: union(cuirass(), gorget(), on(union(poly((0, 0, 0), [(-.060, -.075), (.060, -.075), (.066, .030), (0, .092), (-.066, .030)], .020, None, .002, GL), sun((0, 0, .010), 12, .070, .012, .012, np.eye(3), TR, .32)), (0, 1.350, .150), (0, .08, 1), s=1.05)), lambda: fore_base(), dict(tab=(.215, .80, .12), skirt=.76), lambda: union(knee(), greave()), back='banner', hides=('hair', 'head'), wear=.08),
    'paladin_reliquary': lambda: gear('paladin', 'reliquary', MATS[:4] + [quilt('indigo', .36, seed=1), rough_cloth('indigo', .4, 2), metal('gold', .62)] + MATS[7:10] + [dark()] + MATS[11:], helm_sun, lambda s: pauldron_sun() if s == 'R' else pauldron_plate(), chest_part, fore_plate, dict(n=5, extra=reliquary_belt), shin_plate, back='cape', hides=('hair', 'head'), wear=.12),
    'paladin_dawnglass': lambda: gear('paladin', 'dawnglass', kit(metal('enamel', .74, .5, .6, .26, 0, 11), metal('gold', .74, .7, .6, .24, 0, 12), quilt('enamel', .5, 'gold', seed=1), rough_cloth('enamel', .6, 2), dawn(seed=3), glow('holy', .72, 1.0, 5, .2), em(.215, .84, .14, 'slate', tone=.66, seed=11), em(CPW, 1.28, 0, 'enamel', seed=12, tone=.62, vine=False, sunny=False, tatter=.03, emblem=(0, .40, .16)), em(SKW, .82, .10, 'enamel', seed=13, sunny=False, tone=.66), rough_cloth('enamel')),
        lambda: union(helm_halo(), *[fcone(HC + A(0, .10, 0), HC + A(math.sin(a) * .20, .09 + math.cos(a) * .20, -.05), .013, .002, (0, 0, 1), .5, P2) for a in np.radians((-66, -33, 0, 33, 66))]), lambda s: union(spaulder(P2, n=2, size=1.0), feather_wing(8, P2, TR, 1.12)), lambda: union(cuirass(), gorget(), gem(1.350, .044), *[mirror(tube(spline([(.05, 1.36, .162), (.11, 1.40, .150), (.17, 1.36 - .05 * i, .10)], 4), .006, TR)) for i in range(3)]), lambda: fore_wing(P2, TR), dict(tab=(.215, .84, .14), skirt=.82), lambda: union(knee(tall=.05), greave(P2)), back='cape', hides=('hair', 'head'), wear=.03),
    # ------------------------------------------------ the Dragoon: slate, burgundy, silver, wings
    'dragoon_cliffporter': lambda: gear('dragoon', 'cliffporter', kit(metal('steel', .60, .9, 1.4, .46, .3, 1), metal('gold', .46, .8, 1.4, .44, .2, 2), quilt('slate', .46, seed=2), rough_cloth('wine', .50, 3), metal('steel', .6), dark(), rotten_sheet('slate', .50, .205, .70, 5, border='linen'), rotten_sheet('wine', .52, .09, .9, 6), rotten_sheet('linen', .54, .3, .66, 7), rotten_sheet('linen', .62, .09, .9, 8, prayers=True), .34),
        helm_circlet, lambda s: union(spaulder(LT, TR, .94, 2), on(crossed(.036), (.160, 1.500, .122), (.35, .2, 1))), lambda: (union(jack(), bandolier(LT, 1), bandolier(LT, -1)), scarf(CB, 2)), lambda: fore_wrap(), dict(fauld=False, cuisse=False, tab=(.19, .70, .02), skirt=.66, buckle=crossed(.050)), lambda: union(knee(emblem=crossed(.030)), shin_wrap()), back='ribbons', hides=(), wear=.2),
    'dragoon_bellringer': lambda: gear('dragoon', 'bellringer', kit(metal('copper', .54, 1, 1.2, .36, .15, 3), metal('gold', .56, .8, 1.1, .36, 0, 4), quilt('slate', .40, seed=2), rough_cloth('wine', .52, 3), lacquer('lacquer', .46, 'copper', 5), dark(), em(.205, .76, .10, 'wine', tone=.44, seed=21), em(CPW, 1.2, 0, 'wine', seed=22), em(SKW, .70, .10, 'wine', seed=23, sunny=False, tone=.40, tatter=.1), rough_cloth('wine')),
        helm_sallet, lambda s: spaulder(n=3, point=.45), lambda: (union(cuirass(), gem(1.36, .026)), scarf(CB, 4)), lambda: fore_wing(), dict(n=3, tab=(.205, .76, .10), skirt=.70, buckle=crossed(.052)), lambda: union(knee(tall=.06, emblem=crossed(.030)), shin_wing()), hides=('hair', 'tail')),
    'dragoon_cantor': lambda: gear('dragoon', 'cantor', kit(metal('steel', .72, .8, 1, .34, 0, 6), metal('gold', .62, .8, .9, .32, 0, 7), quilt('ink', .42, seed=2), rough_cloth('wine', .52, 3), lacquer('lacquer', .50, 'gold', 8), dark(), em(.215, .88, .12, 'linen', tone=.60, seed=24), em(CPW, 1.2, 0, 'wine', seed=25), em(SKW, .86, .10, 'wine', seed=26, sunny=False, tone=.42), rough_cloth('linen')),
        helm_mask, lambda s: spaulder(P2, TR, 1.06, 4, .55), lambda: union(cuirass(P2, TR), funnel(), mirror(tube([(.115, 1.50, .10), (.050, 1.36, .162), (.030, 1.14, .142)], .013, TR))), lambda: fore_wing(P2, TR), dict(tab=(.215, .88, .12), skirt=.86, buckle=crossed(.052)), lambda: union(knee(P2, TR, crossed(.030), .06), shin_wing(P2, TR)), hides=('hair', 'head', 'tail'), wear=.1),
    'dragoon_falconer': lambda: gear('dragoon', 'falconer', kit(metal('steel', .84, .7, .8, .28, 0, 9), metal('gold', .56, .8, 1, .34, 0, 10), quilt('slate', .34, seed=2), rough_cloth('wine', .50, 3), metal('steel', .9), glow('arcane', .7, .8, 4, .2), em(.19, .78, .12, 'wine', tone=.46, seed=27), em(.09, .9, .06, 'slate', seed=28, tone=.46, vine=False, sunny=False), em(SKW, .74, .12, 'slate', seed=29, sunny=False, tone=.40), em(.09, .9, .06, 'wine', seed=30, tone=.48, vine=False, sunny=False)),
        helm_wing, lambda s: union(spaulder(n=2, size=.98), feather_wing(9 if s == 'R' else 7, PL, TR, 1.18 if s == 'R' else .92)), lambda: union(cuirass(), gorget(), mirror(union(*[fcone((.018, 1.405 - .035 * i, .160), (.105 - .008 * i, 1.445 - .038 * i, .135), .012, .003, (0, 0, 1), .5, TR) for i in range(4)]))), lambda: fore_wing(), dict(n=3, tab=(.19, .78, .12), skirt=.74, skew=True), lambda: union(knee(tall=.09, emblem=crossed(.030)), shin_wing()), back='ribbons', hides=('hair', 'head'), wear=.08),
    'dragoon_bloodwyrm': lambda: gear('dragoon', 'bloodwyrm', kit(metal('black_steel', .66, 1.1, .8, .30, 0, 11), metal('black_steel', .92, .8, .8, .26, 0, 12), quilt('ink', .5, seed=2), rough_cloth('wine', .40, 3), lacquer('lacquer', .34, 'black_steel', 13), glow('blood', .80, .9, 6, .16), em(.21, .86, .16, 'lacquer', tone=.42, seed=31, tatter=.05), em(CPW, 1.28, 0, 'wine', seed=32, vine=False, sunny=False, tatter=.22, fringe=False, tone=.40), em(SKW, .84, .16, 'lacquer', seed=33, sunny=False, tone=.36, tatter=.14), rough_cloth('wine')),
        helm_wyrm, lambda s: union(spaulder(PL, TR, 1.10, 4, 1.0, .01), crystals(3 if s == 'L' else 8, s=1.2)), lambda: union(cuirass(), gorget(), gem(1.352, .040), *[mirror(fcone((.05 + .02 * i, 1.36 - .05 * i, .155), (.15 + .012 * i, 1.42 - .055 * i, .125), .016, .002, (0, 0, 1), .5, P2)) for i in range(4)]), lambda: union(fore_wing(), ), dict(n=5, tab=(.21, .86, .16), skirt=.84, skew=True), lambda: union(knee(tall=.12, emblem=gem(0, .016)) if False else knee(tall=.12), shin_wing()), back='cape', hides=('hair', 'head', 'tail'), wear=.12),
    # ------------------------------------------------ the Lancer: iron, ochre, the gate and the tower
    'lancer_saltminer': lambda: gear('lancer', 'saltminer', kit(metal('steel', .54, .9, 1.4, .46, .4, 1), metal('gold', .46, .8, 1.4, .44, .2, 2), quilt('wool', .44, seed=3), rough_cloth('ochre', .58, 3), metal('steel', .6), dark(), rotten_sheet('ochre', .56, .22, .62, 11), rotten_sheet('wool', .4, .5, 1.2, 12), rotten_sheet('ochre', .48, .3, .60, 13), rough_cloth('ochre')),
        helm_kettle, lambda s: spaulder(PL, TR, 1.02, 4), lambda: (union(jack(), bandolier(LT, 1), plackart()), scarf(CB, 6)), lambda: fore_base(PL, TR, crossed(.036)), dict(fauld=False, n=2, tab=(.22, .62, .0), skirt=.60, buckle=crossed(.052), extra=rope_braids), lambda: union(knee(emblem=crossed(.030)), greave()), wear=.22),
    'lancer_tollgate': lambda: gear('lancer', 'tollgate', kit(metal('copper', .46, 1, 1.3, .38, .25, 3), metal('copper', .66, .9, 1.1, .34, 0, 4), quilt('ink', .5, seed=3), rough_cloth('ochre', .5, 3), metal('steel', .5), dark(), gate_cloth('ochre', .46, .22, .72, 1, 'copper'), rough_cloth('ochre'), em(SKW, .66, .06, 'ochre', seed=41, sunny=False, vine=False, tone=.38, tatter=.1), rough_cloth('ochre')),
        helm_gate, lambda s: spaulder(PL, TR, 1.08, 4), lambda: union(cuirass(lines=False), gorget(), portcullis()), lambda: fore_gate(), dict(tab=(.22, .72, .0), skirt=.66, buckle=crossed(.054), extra=gate_tassets), lambda: union(knee(emblem=crossed(.032)), shin_tower()), hides=('hair', 'head')),
    'lancer_siegewright': lambda: gear('lancer', 'siegewright', kit(metal('steel', .58, .9, 1.1, .38, .1, 5), metal('gold', .58, .8, 1, .34, 0, 6), quilt('ink', .5, seed=3), rough_cloth('ochre', .5, 3), wood(.44, 3), dark(), em(.23, .76, .10, 'ochre', tone=.52, seed=42, vine=False, sunny=False), rough_cloth('ochre'), em(SKW, .70, .06, 'wool', seed=43, sunny=False, vine=False, tone=.36), rough_cloth('ochre')),
        helm_tower, lambda s: tower(s=1.0 if s == 'L' else 1.14), lambda: union(cuirass(), gorget(), on(crossed(.052), (0, 1.36, .158), (0, .1, 1))), lambda: fore_gate(), dict(n=5, tab=(.23, .76, .10), skirt=.70, buckle=crossed(.054), extra=gate_tassets), lambda: union(knee(emblem=crossed(.032)), shin_tower()), hides=('hair', 'head')),
    'lancer_oathguard': lambda: gear('lancer', 'oathguard', kit(metal('enamel', .70, .7, .9, .30, 0, 7), metal('gold', .66, .8, .8, .28, 0, 8), quilt('ink', .5, seed=3), rough_cloth('ochre', .62, 3), metal('enamel', .74, .6, .8, .28, 0, 9), dark(), em(.25, .88, .04, 'enamel', tone=.66, seed=44), em(CPW, 1.28, 0, 'ochre', seed=45, tone=.46, vine=False, sunny=False, emblem=(0, .4, .15)), em(SKW, .84, .04, 'enamel', seed=46, sunny=False, tone=.62), rough_cloth('ochre')),
        helm_plume, lambda s: union(spaulder(P2, TR, 1.14, 3), on(crossed(.046), (.268, 1.575, .078), (.6, .5, .62))), lambda: union(cuirass(P2), gorget(P2), on(crossed(.058), (0, 1.36, .158), (0, .1, 1)), mirror(tube(spline([(.030, 1.23, .160), (.085, 1.29, .155), (.075, 1.36, .160), (.115, 1.42, .140)], 4), .0052, TR))), lambda: fore_base(P2, TR, crossed(.038)), dict(tab=(.25, .88, .04), skirt=.84, buckle=crossed(.054)), lambda: union(knee(P2, TR, crossed(.032)), greave(P2)), back='cape', hides=('hair', 'head'), wear=.06),
    'lancer_bellkeep': lambda: gear('lancer', 'bellkeep', kit(metal('black_steel', .80, .9, .9, .32, 0, 10), metal('gold', .60, .8, .9, .30, 0, 11), quilt('ink', .5, seed=3), rough_cloth('ochre', .5, 3), metal('verdigris', .5, 1, 1, .45, .3, 12), glow('hellfire', .78, 1.0, 4, .25), gate_cloth('ochre', .44, .23, .80, 3, 'gold'), rough_cloth('ochre'), em(SKW, .78, .08, 'ink', seed=48, sunny=False, vine=True, tone=.7), rough_cloth('ochre')),
        lambda: helm_tower(True), lambda s: tower(s=1.12, glow=True), lambda: union(cuirass(), gorget(), lamp()), lambda: fore_gate(), dict(n=5, tab=(.23, .80, .0), skirt=.78, buckle=crossed(.054), extra=gate_tassets), lambda: union(knee(emblem=crossed(.032)), shin_tower()), back='belfry', hides=('hair', 'head'), wear=.1),
}


def rotten_sheet(rname, tone, W, L, seed, border='gold', prayers=False):
    from .common import rotten
    base = rotten(rname, tone, W if not callable(W) else .4, L, .22, .35, .22, border if not prayers else None, None, seed).paint
    def f(c):
        o = base(c)
        if prayers:                                   # lines of red script nobody living can read
            y = c.sv * L; x = (c.su - .5) * W; row = np.abs(((y / .030) % 1) - .5) < .22; ink = (noise_points(np.column_stack([x, y * .4, np.full_like(x, seed)]), 0, 160, seed, 2) > .02) & row & (np.abs(c.su - .5) < .40) & (c.sv > .10) & (c.sv < .82); o['col'] = np.where(ink[:, None], ramp('blood', np.full(len(x), .55)) * .8, o['col'])
        return o
    return M.Mat(f)


def gate_cloth(rname, tone, W, L, seed, trim):
    def f(c):
        o = embroidered(W, L, .0, rname, tone, False, False, .05, seed, fringe=True).paint(c); x = (c.su - .5) * W; y = c.sv * L; g = ((np.abs(((x / .044) % 1) - .5) > .40) | (np.abs(((y / .062) % 1) - .5) > .43)) & (np.abs(x) < W * .40) & (y > .06) & (y < L - .07); gt = gold_thread(c, x, y); col = ramp(trim, .58 + c.n(20) * .3); o['col'] = np.where(g[:, None], col, o['col']); o['metal'] = np.where(g, .6, o['metal']); o['rough'] = np.where(g, .42, o['rough']); o['height'] = np.where(g, .0022, o['height']); return o
    return M.Mat(f)


def stained(seed=0):
    """Saint's-day glass: shards in lead, a little light always behind them."""
    pal = np.array([[.07, .13, .55], [.10, .36, .70], [.62, .06, .08], [.80, .50, .10], [.16, .45, .30], [.40, .12, .50], [.75, .78, .85]])
    def f(c):
        q = np.floor(c.P * 34 + .35 * np.sin(c.P[:, [1, 2, 0]] * 55)); h = np.abs(np.sin(q @ np.array([12.99, 78.23, 37.72])) * 43758.5) % 1; col = pal[(h * len(pal)).astype(int) % len(pal)]; e = np.abs(((c.P * 34 + .35 * np.sin(c.P[:, [1, 2, 0]] * 55)) % 1) - .5).max(1) > .455; col = np.where(e[:, None], .05, col); return dict(col=col, rough=np.where(e, .5, .10), metal=np.where(e, .8, 0), emis=np.where(e[:, None], 0, col ** 1.3 * .55))
    return M.Mat(f)


def reliquary_belt(): return union(*[link_chain(bez((s * .125, .975, .115), (s * .16, .82, .150), (s * .185, .965, .03), 8), .0085, .0026, TR, 13) for s in (1, -1)], *[union(ell((s * .062, .905, .163), .0125, None, TR), cone((s * .062, .895, .163), (s * .064, .835, .166), .010, .0165, TR)) for s in (1, -1)])
def rope_braids(): return noise(union(*[tube(spline([(s * x, 1.00, .14 - x * .3), (s * (x + .02), .88, .175 - x * .3), (s * (x + .015), .70 + .05 * i, .165 - x * .3)], 5), [.014, .013, .010], CB) for i, (s, x) in enumerate(((1, .07), (-1, .06), (-1, .10), (1, .12)))]), .0045, 70, 1, 2, (1, 1.6, 1))
def gate_tassets():
    t = lambda x, y, z, a, h: at(union(box((0, -h, 0), (.062, h, .010), None, .006, PL), *[tube([(q, 0, .012), (q, -2 * h, .012)], .0055, TR) for q in (-.040, 0, .040)], *[tube([(-.058, -2 * h * v, .012), (.058, -2 * h * v, .012)], .0050, TR) for v in (.08, .5, .92)]), (x, y, z), (-9, a, 0)); return mirror(union(t(.128, .965, .110, 42, .105), t(.182, .965, .0, 88, .100)))


def _named(k, f): f.__name__ = k; return f
BUILD = [_named(f'{w}_body', (lambda w: lambda: body(w))(w)) for w in HERO] + [_named(k, f) for k, f in SETS.items()]
