"""Rings and amulets. Each was something else before somebody wore it: a coffin nail, a knuckle, a gaoler's key, a noose, a little bell.
They lie on the floor a third of a metre high, so that a phone shows them; the grip of a ring is its hole, an amulet hangs from its loop."""
from ..parts import *
from ..forge import Model, bones
from ..mats import *
from .. import mats as M
from ..marks import Glb, swap
import io
from PIL import Image

ROOT = lambda: bones({'root': (None, (0, 0, 0), (0, 1, 0), 1, 'gear')})
C, R = A(0, .105, 0), .080                                              # the hole of a ring: its middle and how wide it is
on = lambda a, r=R, z=0: C + A(math.sin(math.radians(a)) * r, math.cos(math.radians(a)) * r, z)   # a point of the hoop, 0 on top, clockwise
hoop = lambda r, w, m, flat=1.0, z=0: torus(C + A(0, 0, z), r, w, (90, 0, 0), 180, flat, m)


class Jewel(Model):
    """The same as any model of the Forge, only packed small: a dozen of them may lie on one floor."""
    def build(self):
        super().build(); G = Glb(self.name); new = {}
        for i in G.g['images']:
            n = i['name']; im = Image.open(io.BytesIO(G.raw(i['bufferView']))).convert('RGB'); z, q = dict(base=(512, 84), normal=(512, 80), orm=(256, 80), emissive=(256, 80))[n]; f = io.BytesIO(); (im if im.width == z else im.resize((z, z), Image.LANCZOS)).save(f, 'WEBP', quality=q, method=6); new[n] = f.getvalue()
        swap(G, new)


def old(m, c=(.80, .72, .60)): return M.Mat(lambda q: (lambda d: {**d, 'col': d['col'] * np.array(c)})(m.paint(q)), m.micro)


def make(name, mats, node, tris=3000, height=.32, blood=.22, skip=(), seed=1, vox=.0021):
    m = Jewel('l_' + name, ROOT(), 512, mats, finish=gore_finish(blood, seed, low=.25, skip=skip), height=height, ao_dist=.10)
    m.extras = dict(kind='l_loot'); m.solid(name, node, 'root', tris, vox); return m


def chain(pts, w, m, link=.030):
    """Links along a line, every second one turned."""
    p = np.array(pts, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(2, int(s[-1] / (link * .72))); out = []
    for i in range(n + 1):
        t = s[-1] * i / n; c = A(*[np.interp(t, s, p[:, k]) for k in range(3)]); e = A(*[np.interp(min(s[-1], t + .004), s, p[:, k]) - np.interp(max(0, t - .004), s, p[:, k]) for k in range(3)])
        X = aim(unit(e), (0, 0, 1)); X = X @ rot(0, 90 * (i % 2), 0) @ rot(90, 0, 0); out.append(at(torus((0, 0, 0), link * .36, w, None, 180, 1, m), c, X @ np.diag([1, 1, 1.0]) if True else None))
    return out


def loop(y0, y1, w, n=14):
    """Where a cord runs: up from the pendant and round, a little crooked."""
    h = (y1 - y0) / 2; return [A(math.sin(t) * w * (1 + .10 * math.sin(3 * t)), y0 + h - math.cos(t) * h, .010 * math.sin(2 * t + .5)) for t in np.linspace(0, 2 * math.pi, n + 1)]


# ---------------------------------------------------------------- rings

def coffin_nail():
    """It came out of the lid from the inside. Bent once round the finger, the point laid over the head."""
    I, B = range(2); T = np.linspace(8, 392, 40); q = lambda a: (a - 8) / 384; z = lambda a: -.019 + .040 * q(a) ** 1.5; body = tube([on(a, R + .002 + .010 * max(0, q(a) - .9) * 10, z(a)) for a in T], lambda t: .0165 - .0150 * max(0, t - .62) / .38, I)
    h = on(4, R + .004, z(8)); neck = [h, h + A(-.004, .020, -.001), h + A(-.012, .044, -.003)]; d = unit(neck[2] - neck[1]); X = aim(d) @ rot(0, 24, 0); shank = tube(neck, [.0165, .0175, .0185], I)
    head = at(union(box((0, .006, 0), (.041, .0085, .038), None, .0035, I), box((0, .017, 0), (.026, .0070, .024), None, .005, I), *[box((x * .034, .008, w * .030), (.004, .010, .003), rot(0, 30 * x * w, 12), .001, I) for x in (1, -1) for w in (1, -1)], k=.004), neck[2], X)
    facet = [box(on(a, R + .0145, z(a) + .012), (.009, .0022, .006), rot(0, 0, -a), .001, I) for a in range(40, 250, 26)]; chips = [fcone(on(a, R + .010, w), on(a + 13, R + .036, w + .008), .0085, .0012, (0, 0, 1), .5, B) for a, w in ((112, -.006), (196, .002), (258, .010))]       # hammer marks; splinters of the lid
    return make('coffin_nail', [metal('steel', .36, 1.2, .9, .44, rust=.55, seed=3, micro=(1, .0010, 60)), wood(.58, 2)], union(union(body, shank, head, *facet, k=.004), *chips), 2800, .34, seed=2)


def knucklebone():
    """Carved from the one who said no. The wire keeps it from splitting further."""
    BO, W, G = range(3); band = noise(union(hoop(R, .017, BO, 1.15), ell(on(0, R + .010), (.040, .024, .030), None, BO), k=.02), .0016, 40, 0, 2)
    kn = union(ell(on(-22, R + .032), (.030, .027, .030), None, BO), ell(on(22, R + .032), (.030, .027, .030), None, BO), ell(on(0, R + .016), (.032, .022, .025), None, BO), k=.012); kn = sub(kn, ell(on(0, R + .056), (.011, .022, .05), None, BO), k=.010)
    kn = sub(kn, tube([on(-30, R + .062, .012), on(-20, R + .040, .030), on(-14, R + .020, .029), on(-20, R, .022)], .0032, G), m=G)
    wire = [at(torus((0, 0, 0), .023, .0042, (90, 0, 0), 180, 1, W), on(a, R + .001), rot(0, 0, -a) @ rot(0, 90, 0)) for a in (-58, -52.5, -47, 47, 52.5, 58, 62)]
    end = tube([on(62, R + .022, .008), on(68, R + .034, .014), on(74, R + .030, .020), on(78, R + .038, .016)], .0036, W)
    return make('knucklebone', [old(bone(.50, 1.0, 1)), metal('copper', .55, 1, .9, .36, seed=2), dark()], union(union(band, kn, k=.010), *wire, end), 3200, seed=3)


def beggars_teeth():
    """Eleven of them. None are from the same mouth."""
    LE, T, W, G = range(4); band = union(hoop(R - .001, .017, LE, 1.5), *[torus(C + A(0, 0, z), R + .013, .0045, (90, 0, 0), 180, 1, W) for z in (-.017, .017)]); out = [band]; rs = np.random.RandomState(5)
    for i in range(11):
        a = -75 + i * 15; k = 1 - .30 * abs(i - 5) / 5; X = rot(0, 0, -a) @ rot(rs.uniform(-9, 9), rs.uniform(-25, 25), rs.uniform(-7, 7)); h = .047 * k * rs.uniform(.86, 1.12)
        crown = union(box((0, h * .72, 0), (.0135 * k, h * .34, .0125 * k), None, .0075 * k, T), *[ell((x * .0072 * k, h * 1.04, z * .0068 * k), (.0072 * k, .0075, .0070 * k), None, T) for x in (1, -1) for z in (1, -1)], k=.004); crown = sub(crown, ell((0, h * 1.12, 0), (.0045, .008, .0045), None, G), k=.003)
        root = union(cone((.004, h * .5, 0), (.006, -.002, 0), .0085 * k, .006, T), cone((-.004, h * .5, 0), (-.006, -.002, 0), .0085 * k, .006, T)); out.append(at(union(crown, root, k=.006), on(a, R + .010), X)); out.append(at(torus((0, 0, 0), .0125 * k, .0036, None, 180, 1, W), on(a, R + .017), X))
    return make('beggars_teeth', [leather(.36, seed=2), old(bone(.56, 1.0, 6, (8, .0009, 55)), (.86, .76, .58)), metal('gold', .50, .8, 1.2, .38, seed=3), dark()], union(*out), 3800, seed=5, blood=.30)


def gaolers_key():
    """Bent round the finger that turned it. The door it fits is still shut."""
    I, G = range(2); T = np.linspace(-6, 306, 30); shaft = tube([on(a, R + .002, .013 - .026 * (a + 6) / 312) for a in T], .0150, I); X = rot(0, 0, 6); b = on(-6, R + .008, .013)
    bow = [at(union(torus((x, y, 0), .0270, .0100, (90, 0, 0), 180, 1, I), torus((x, y, .004), .0270, .0050, (90, 0, 0), 180, 1, I)), b, X) for x, y in ((0, .096), (-.041, .050), (.041, .050))]; stem = at(union(cone((0, -.012, 0), (0, .066, 0), .0165, .012, I), ell((0, .062, 0), (.018, .018, .016), None, I), *[torus((0, y, 0), .0165, .0062, None, 180, 1, I) for y in (.004, .020)]), b, X)
    e = lambda a, r: on(a, r, -.012); bit = [union(cone(e(a, R + .008), e(a, R + q), .0098, .0092, I), box(e(a, R + q), (.0092, .0100, .0150), rot(0, 0, -a), .0015, I)) for a, q in ((304, .056), (289, .040), (274, .054))]
    seal = at(union(cyl((0, 0, 0), .0055, .030, .027, None, .003, G), torus((0, .005, 0), .021, .0030, None, 180, 1, G), box((0, .006, .004), (.0035, .003, .013), None, .001, G), box((0, .006, -.001), (.010, .003, .0035), None, .001, G)), on(158, R + .020, .0), rot(0, 0, -158))
    return make('gaolers_key', [metal('steel', .46, 1.3, 1.1, .38, rust=.34, seed=6, micro=(1, .0009, 70)), metal('gold', .52, 1, 1, .34, seed=4)], union(union(shaft, stem, *bow, *bit, k=.005), seal), 3600, seed=7)


def eye_paint(iris='hellfire', at_=(0, 0, 0), r=.03):
    """A glass eye that looks along +z: white with veins, a ring of colour, a slit."""
    def f(c):
        p = (c.P - np.array(at_)) / r; q = np.hypot(p[:, 0], p[:, 1]); front = p[:, 2] > 0; an = np.arctan2(p[:, 1], p[:, 0]); n = c.n(60, seed=2); fib = np.sin(an * 23 + n * 9) * .5 + .5
        t = .80 + n * .14 - (1 - c.ao) * .3; col = ramp('enamel', t); v = sst(.70, .84, c.n(44, 1, 5, 3)) * sst(.45, .8, q); col = mix(col, ramp('blood', .72), v * .85); i = (1 - sst(.50, .55, q)) * front
        ir = ramp(iris, .30 + .42 * fib * sst(.05, .4, q)); col = mix(col, ir, i); rim = np.exp(-((q - .53) / .05) ** 2) * front; col = mix(col, ramp('ink', .2), rim * .9); s = (1 - sst(.8, 1.15, np.abs(p[:, 0]) / np.maximum(.01, .15 * (1 - p[:, 1] ** 2 / .23)))) * (np.abs(p[:, 1]) < .48) * front; col = mix(col, np.tile([.006, .003, .004], (len(q), 1)), s)
        return dict(col=col, rough=np.full(len(q), .10), metal=0, emis=(ir * .55 * (i * (1 - s) * (1 - rim))[:, None]))
    return M.Mat(f)


def widows_eye():
    """It was his. She had it set so that it would have to look at her. The nail came later."""
    S, E, G, I = range(4); c = on(0, R + .048, .010); r = .041; band = union(hoop(R, .0150, S, 1.35), *[torus(C + A(0, 0, z), R + .010, .0042, (90, 0, 0), 180, 1, G) for z in (-.013, .013)])
    cup = sub(ell(c - A(0, .006, .006), (.056, .050, .044), None, S), ell(c + A(0, 0, .010), (.0425, .0425, .060), None, S)); lid = lambda s: tube([c + A(x * .058, s * .036 * (1 - x * x) ** .8 * (1.05 if s > 0 else .85), .030 - .022 * x * x) for x in np.linspace(-1, 1, 11)], lambda t: .0055 + .0055 * math.sin(math.pi * t), S)
    lash = [cone(c + A(x * .050, .036 * (1 - x * x) ** .8, .028), c + A(x * .078, .036 + .040 * (1 - .4 * abs(x)), .020), .0062, .0010, S) for x in (-.8, -.4, 0, .4, .8)]; drop = [ell(c + A(x, -.046 - d, .024), (.0052, .0085, .0052), None, G) for x, d in ((-.022, .006), (.020, 0))]
    sh = [union(fcone(on(s * 26, R + .010), on(s * 60, R + .006), .019, .012, (0, 0, 1), .8, S), *[cone(on(s * a, R + .012, z), on(s * (a + 12), R + .028, z * 1.4), .006, .001, S) for a, z in ((34, .008), (48, -.006), (62, .006))]) for s in (1, -1)]
    a, b = c + A(-.052, .058, .050), c + A(.030, -.034, .016); d = unit(b - a); nail = union(cone(a, b, .0068, .0040, I), at(union(cyl((0, 0, 0), .0042, .0165, None, None, .002, I)), a, aim(d)), k=.003)
    return make('widows_eye', [metal('steel', .56, 1.2, 1.2, .32, seed=8, micro=(1, .0007, 60)), eye_paint('hellfire', tuple(c), r), metal('gold', .58, 1, 1, .28, seed=5), metal('black_steel', .5, 1.1, 1, .44, rust=.5, seed=2)], union(union(band, cup, lid(1), lid(-1), *lash, *sh, k=.004), ell(c, r, None, E), *drop, nail), 4600, blood=.26, skip=(1,), seed=6, vox=.0019)


def wyrm_mouth():
    """Two heads, one stone, and neither lets go. The ember has not gone out since the first owner."""
    B, T, G, F = range(4); c = on(0, R + .052, .0); body = noise(tube([on(a, R + .004) for a in np.linspace(46, 314, 40)], lambda t: .0215 - .0085 * math.sin(math.pi * t), B), .0016, 70, 2, 3); out = [body]; gem = noise(ell(c, (.029, .036, .027), None, G), .0030, 60, 2, 7); heads = []; bits = []
    for s in (1, -1):
        a0, a1, a2 = on(s * 46, R + .004), c + A(s * .118, -.030, 0), c + A(s * .108, .014, 0); neck = tube(spline([on(s * 60, R + .004), a0, a1, a2, c + A(s * .082, .022, 0)], 4), [.0205, .0215, .0240, .0270, .0250], B, .004); hd = c + A(s * .072, .012, 0); v = lambda x, y, z=0: hd + A(-s * x, y, z)
        up = union(fcone(v(-.012, .016), v(.048, .044), .0250, .0115, (0, 0, 1), 1.05, B), ell(v(.052, .040), (.0130, .0095, .0135), None, B), *[cone(v(.002, .034, w * .018), v(.034, .046, w * .013), .0072, .0050, B) for w in (1, -1)], k=.008); lo = fcone(v(-.012, -.004), v(.044, -.036), .0210, .0085, (0, 0, 1), 1.15, B)
        heads.append(union(neck, up, lo, k=.012)); bits += [cone(v(x, y, w * z), v(x + .004, y - h, w * z * .9), .0056, .0007, T) for x, y, z, h in ((.052, .032, .010, .026), (.036, .027, .016, .017), (.022, .019, .019, .013)) for w in (1, -1)] + [cone(v(x, y, w * z), v(x + .005, y + h, w * z * .9), .0050, .0007, T) for x, y, z, h in ((.043, -.029, .008, .021), (.028, -.020, .013, .014)) for w in (1, -1)]
        bits += [ell(v(.012, .030, w * .0225), (.0085, .0062, .0052), None, F) for w in (1, -1)] + [tube([v(-.014, .030, w * .016), v(-.040, .054, w * .024), v(-.050, .086, w * .022)], [.0100, .0066, .0010], T) for w in (1, -1)] + [cone(on(s * a, R + .018), on(s * (a + 9), R + .036), .0062, .0010, T) for a in range(66, 176, 17)]
    return make('wyrm_mouth', [metal('steel', .34, 1.5, 1.1, .32, seed=9, micro=(2, .0011, 95)), bone(.56, .8, 2), glow('hellfire', .60, 1.0, 3, .16, 40), glow('hellfire', .85, 1.0)], union(*out, *heads, *bits, gem), 5400, .34, .18, skip=(2, 3), seed=9, vox=.0020)


# ---------------------------------------------------------------- amulets

def hangmans_knot():
    """Cut down with him still in it, and worn since, for luck."""
    H, L = range(2); up = tube([p + A(0, 0, 0) for p in loop(.205, .400, .062)], .0085, H); coil = [torus((0, .150 + i * .0135, 0), .0175, .0088, (4 - i % 2 * 8, 0, 3), 180, 1, H) for i in range(6)]; core = cyl((0, .184, 0), .045, .016, None, None, .004, H)
    nz = tube([A(math.sin(t) * .050, .078 - math.cos(t) * .064, .006 * math.sin(2 * t)) for t in np.linspace(math.pi * 1.06, math.pi * 2.94, 26)], .0110, H); tail = [tube([(.006 + .004 * i, .142, .004 * i - .004), (.022 + .008 * i, .118, .010 * i - .01), (.030 + .010 * i, .098, .016 * i - .014)], [.006, .0045, .0025], H) for i in range(3)]
    ro = noise(union(up, nz, core, *coil, k=.002), .0022, 90, 1, 3, (1, .5, 1)); lead = at(union(cyl((0, 0, 0), .0048, .022, .021, None, .003, L), torus((0, .003, 0), .016, .0030, None, 180, 1, L), box((0, .005, 0), (.0025, .003, .011), None, 0, L), box((0, .005, .003), (.007, .003, .0025), None, 0, L)), (-.034, .052, .016), rot(78, 0, 20))
    return make('hangmans_knot', [M.Mat(lambda c: (lambda s, n: dict(col=ramp('wool', .46 + s * .34 + n * .24 + light(c, .2) - (1 - c.ao) * .3), rough=.92 + n * .05, metal=0))(np.sin((c.P[:, 1] * 1.3 + c.P[:, 0] + c.P[:, 2]) * 620) * .5, c.n(24, seed=2)), (4, .0010, 150)), metal('slate', .50, 1, 1, .52, seed=2)], union(ro, *tail, lead), 3800, .40, .34, seed=4)


def wolf_fangs():
    """Five fangs of the one that came into the nursery garden. The sixth is still in the gatepost."""
    L, T, W, B = range(4); cord = tube(loop(.150, .400, .085), .0072, L); out = [cord]
    for i, (x, h, a) in enumerate(((-.066, .078, -30), (-.036, .104, -15), (0, .128, 0), (.036, .100, 14), (.066, .074, 31))):
        X = rot(0, 0, a) @ rot(0, 12 * (i - 2), 0); y = .176 + .10 * abs(x) * 2; f = tube([(0, .004, 0), (0, -h * .35, .008), (0, -h * .72, .006), (0, -h, -.010)], [.0155 * (.7 + h * 2.6), .0165 * (.7 + h * 2.6), .0100, .0014], T, .004); cap = union(cyl((0, .000, 0), .012, .0172 * (.72 + h * 2.5), .0125, None, .003, W), *[torus((0, q, 0), .0172 * (.72 + h * 2.5), .0032, None, 180, 1, W) for q in (-.010, -.003)], torus((0, .019, 0), .0088, .0040, (90, 0, 0), 180, 1, W))
        out += [at(noise(f, .0010, 50, 0, i), (x, y, .004 * i % .008), X), at(cap, (x, y, .004 * i % .008), X)]
    out += [ell((x, .207 + .14 * abs(x) * 2, .002), (.0125, .0105, .0125), None, B) for x in (-.051, -.018, .018, .051)]
    return make('wolf_fangs', [leather(.30, seed=5), old(bone(.52, 1.0, 3)), metal('verdigris', .50, 1, 1, .46, seed=3), glow('blood', .62, .0, 2, .3)], union(*out), 4200, .40, .40, seed=11)


def ninth_bell():
    """The smallest of nine. The other eight are under the lake, and it knows when they ring."""
    V, B, I, G = range(4); prof = [(0, .172), (.020, .172), (.030, .160), (.034, .138), (.040, .100), (.050, .066), (.066, .036), (.071, .022), (.062, .020), (.052, .036), (.040, .064), (.030, .100), (.024, .140), (0, .150)]
    bell = lathe((0, 0, 0), prof, None, .0022, V); rings = [torus((0, y, 0), r, .0036, None, 180, 1, V) for y, r in ((.044, .0635), (.052, .0590), (.126, .0375))]; bell = union(bell, *rings, k=.002); crack = tube([(.030, .014, .066), (.024, .044, .060), (.034, .066, .046), (.024, .088, .044), (.029, .106, .032)], [.0052, .0042, .0034, .0026, .0012], G); bell = sub(bell, crack, m=G)
    bell = emboss(bell, polar(box((0, .088, .042), (.0040, .016, .02), None, .002, V), 7), .0026, -1, .002); clap = union(tube([(0, .150, 0), (.004, .070, .004), (.006, .044, .004)], .0062, B), ell((.006, .044, .004), (.0095, .008, .0095), None, B), tube([(.006, .040, .004), (.008, .016, .005), (.006, -.002, .010)], [.0072, .0062, .0052], B), ell((.006, -.004, .011), (.0082, .0085, .0080), None, B), k=.005)
    ear = [torus((0, .186, 0), .015, .0066, (90, 0, 0), 180, 1, V), torus((0, .186, 0), .0125, .0052, (90, 90, 0), 180, 1, V)]; ch = chain(loop(.196, .396, .070), .0046, I, .027)
    return make('ninth_bell', [metal('verdigris', .52, 1.2, 1.1, .44, seed=7, micro=(5, .0011, 70)), old(bone(.56, .9, 4)), metal('steel', .40, 1, 1, .42, rust=.3, seed=4), dark()], union(noise(bell, .0010, 40, 0, 3), clap, *ear, *ch), 5000, .40, .24, seed=8, vox=.0022)


def saints_finger():
    """It still points. On feast days it points somewhere else."""
    O, B, G, L, N = range(5); y0, y1, r = .030, .178, .034; cap = lambda y, s: union(cyl((0, y, 0), .007, r + .007, None, None, .003, O), torus((0, y + s * .008, 0), r, .0055, None, 180, 1, O), *([cone((0, y, 0), (0, y + s * .036, 0), .026, .0070, O), ell((0, y + s * .040, 0), (.0092, .0092, .0092), None, O)]), k=.003)
    bars = polar(tube([(0, y0, r + .001), (0, (y0 + y1) / 2, r + .010), (0, y1, r + .001)], .0044, O), 4, 45); arch = polar(torus((0, y1 - .030, r + .004), .017, .0032, (90, 0, 0), 180, 1, O), 4); j = [A(.000, .036, 0), A(.004, .090, -.004), A(-.002, .130, .002), A(.002, .163, .010)]
    fi = union(*[tube([j[i], lerp(j[i], j[i + 1], .5), j[i + 1]], [q, q * .72, q * .95], B) for i, q in enumerate((.0195, .0168, .0142))], *[ell(p, (q, q * .85, q), None, B) for p, q in zip(j, (.0205, .0195, .0170, .0125))], k=.005); nail = ell(j[3] + A(0, .002, .0095), (.0086, .0120, .0045), None, N)
    band = union(torus((0, .070, -.001), .0215, .0052, None, 180, 1, L), ell((0, .070, .0225), (.0062, .0062, .0045), None, L)); ch = chain(loop(.222, .400, .060), .0044, O, .025); foot = polar(cone((0, y0 - .004, r), (0, y0 - .022, r + .006), .0055, .0014, O), 5)
    return make('saints_finger', [metal('gold', .60, 1, 1, .28, seed=9), noise_bone(), dark(), glow('holy', .72, 1.0), M.Mat(lambda c: dict(col=ramp('pallor', .34 + c.n(60, seed=1) * .3), rough=np.full(len(c.P), .35), metal=0))], union(cap(y0, -1), cap(y1, 1), bars, arch, foot, noise(fi, .0012, 60, 0, 2), nail, band, *ch), 5200, .40, .16, skip=(3,), seed=12, vox=.0020)


def noise_bone(): return bone(.62, .55, 8, (8, .0010, 60))


def small_coffin():
    """No one has asked aloud who fits in it. The lid has moved since yesterday."""
    I, W, F, B, G = range(5); out = [(-.026, .200), (.026, .200), (.050, .146), (.030, .016), (-.030, .016), (-.050, .146)]; k = lambda s: [(x * s, .11 + (y - .11) * (1 - (1 - s) * .55)) for x, y in out]
    box_ = sub(poly((0, 0, -.006), out, .022, None, .003, W), poly((0, 0, .010), k(.80), .024, None, .002, F), m=F); rim = sub(poly((0, 0, .012), k(1.07), .0055, None, .0025, I), poly((0, 0, .012), k(.84), .02, None, .001, I))
    lid = at(union(poly((0, 0, 0), k(1.02), .0060, None, .003, W), sub(poly((0, 0, .004), k(1.05), .0050, None, .002, I), poly((0, 0, .004), k(.86), .02, None, .001, I)), box((0, .112, .008), (.0060, .058, .0040), None, .0015, I), box((0, .136, .008), (.024, .0060, .0040), None, .0015, I), *[ell((x * .86, .11 + (y - .11) * .95, .010), .0052, None, I) for x, y in out]), (.016, -.004, .034), rot(0, 20, -7))
    fingers = [tube([(-.036 + .0, .150 - i * .0145, .016), (-.040, .150 - i * .0145, .036), (-.030, .147 - i * .0145, .050), (-.018, .144 - i * .0145, .051)], [.0062, .0060, .0054, .0036], B) for i in range(4)]; band = [box((0, y, -.006), (w, .0060, .0265), None, .002, I) for y, w in ((.060, .0425), (.168, .0445))]
    ring_ = torus((0, .214, -.004), .013, .0052, (90, 0, 0), 180, 1, I); ch = chain(loop(.222, .400, .066), .0050, I, .029)
    return make('small_coffin', [metal('black_steel', .56, 1.2, 1, .40, rust=.25, seed=5), wood(.30, 4), glow('hellfire', .52, .9, 5, .5, 30), noise_bone(), dark()], union(box_, rim, lid, *fingers, *band, ring_, *ch), 5200, .40, .24, skip=(2,), seed=13, vox=.0021)


def black_heart():
    """It beats, slowly, in time with nobody."""
    H, T, F, O = range(4); body = union(ell((-.026, .128, 0), (.046, .050, .040), (0, 0, 24), H), ell((.028, .124, .002), (.042, .046, .038), (0, 0, -26), H), cone((0, .100, 0), (.012, .034, .006), .050, .013, H), k=.030)
    pipe = [sub(tube(p, q, H, .004), cone(p[-1], A(*p[-1]) + unit(A(*p[-1]) - A(*p[-2])) * .02, q[-1] * .62, None, H)) for p, q in (([(-.010, .150, 0), (-.016, .186, .002), (-.004, .210, .004)], [.021, .018, .0165]), ([(.022, .150, -.004), (.034, .182, -.004), (.056, .192, 0)], [.016, .013, .0125]), ([(-.040, .150, -.004), (-.054, .178, 0)], [.014, .0120]))]
    vein = [tube(spline(p, 5), [.0062, .0050, .0026], H) for p in ([(-.004, .176, .022), (.004, .142, .044), (-.006, .108, .046), (.008, .066, .034)], [(.030, .160, .022), (.046, .128, .034), (.040, .096, .034)], [(-.036, .158, .024), (-.054, .124, .026), (-.040, .090, .030)])]
    crack = [tube(p, [.0046, .0036, .0010], F) for p in ([(.016, .146, .050), (.024, .118, .050), (.014, .096, .050), (.022, .072, .044)], [(-.026, .132, .050), (-.016, .112, .054), (-.026, .092, .050)], [(.024, .118, .050), (.044, .108, .042)])]
    h = noise(union(body, *pipe, *vein, k=.007), .0022, 55, 0, 5); h = sub(h, *crack, m=F); w = lambda t, ph: A(math.sin(t) * (.062 - .10 * (max(0, .10 - (.108 + .030 * math.sin(t + ph)))) * 4), .108 + .030 * math.sin(t + ph), math.cos(t) * .050); wires = [tube([w(t, ph) for t in np.linspace(0, 2 * math.pi, 26)], .0044, T) for ph in (.4, 2.7)]
    th = [cone(w(t, ph), w(t + .16, ph) * A(1.32, 1, 1.32) + A(0, .010 * (-1) ** i, 0), .0050, .0008, T) for ph in (.4, 2.7) for i, t in enumerate(np.linspace(.2, 6.1, 13))]; bail = torus((-.002, .222, .004), .014, .0052, (90, 0, 0), 180, 1, O); ch = chain(loop(.230, .400, .064), .0048, O, .028)
    return make('black_heart', [flesh_dark(), metal('black_steel', .55, 1.2, 1, .38, rust=.4, seed=3), glow('hellfire', .66, 1.0, 5, .4, 50), metal('steel', .46, 1, 1, .36, seed=2)], union(h, *wires, *th, bail, *ch), 5400, .40, .26, skip=(2,), seed=14, vox=.0021)


def flesh_dark():
    b = flesh(.34, .9, 3, .22); return M.Mat(lambda c: (lambda d: {**d, 'col': d['col'] * np.array([.62, .50, .60])})(b.paint(c)), b.micro)


BUILD = [coffin_nail, knucklebone, beggars_teeth, gaolers_key, widows_eye, wyrm_mouth, hangmans_knot, wolf_fangs, ninth_bell, saints_finger, small_coffin, black_heart]
for f in BUILD: f.model_name = 'l_' + f.__name__
