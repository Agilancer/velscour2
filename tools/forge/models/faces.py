"""The heroes' heads. A real skull under real features: every number here is an anatomical landmark in metres,
with the origin between the eyes (eye line y = 0, ear holes near z = 0, face towards +z). See docs/BESTIARY.md, "Heroes"."""
from ..parts import *
from .. import mats as M
from ..mats import ramp, sst, light, mix
from ..sdf import noise_points

SKIN, HAIR, EYE, LIP, BROW, CLOTH, TIE = range(7)
C0, S = A(0, 1.716, .020), 1.13                      # where the head sits on the shared hero skeleton, and how heroic it is
sym = lambda pts: [(-x, y, z) for x, y, z in reversed(pts) if x > 1e-6] + pts        # half a curve -> the whole, left to right


def skull_face(jaw=1.0, nose=1.0, nlen=1.0, cheek=1.0, brow=1.0, lips=1.0, chin=1.0):
    f = union(ell((0, .040, -.018), (.0765, .083, .097), None, SKIN), ell((0, .043, .031), (.0625, .060, .0600), None, SKIN), ell((0, -.028, .030), (.0590, .070, .0590), None, SKIN),
              mirror(tube([(.066, -.020, .000), (.0600 * jaw, -.066, .013), (.0375 * jaw, -.097, .056), (0, -.106, .077)], [.0125, .0155, .0165, .0175], SKIN)), k=.026)
    f = union(f, ell((0, -.1015, .0815), (.0205 * chin, .0160, .0145), None, SKIN), ell((0, -.062, .0725), (.0300, .0215, .0235), None, SKIN), k=.014)
    f = union(f, mirror(ell((.0215, -.0330, .0700), (.0230, .0280, .0225), (0, 14, 0), SKIN)), mirror(ell((.0440, -.0230, .0585), (.0190, .0130, .0165 * cheek), (0, 32, -14), SKIN)), k=.022)
    f = sub(f, mirror(ell((.0560, -.0530, .0690), (.0080, .0200, .0085), (0, 0, 12), SKIN)), k=.030)                                                    # the hollow under the cheekbone
    b = sym([(0, .0165, .0905), (.012, .0165, .0935), (.031, .0195, .0880), (.052, .0140, .0670)]); f = union(f, tube(spline(b, 4), .0072 * brow, SKIN), k=.013)
    f = sub(f, mirror(ell((.0318, .0010, .1015), (.0178, .0108, .0170), (0, 8, 0), SKIN)), k=.011)                                                      # eye sockets
    n = union(tube([(0, .0135, .0885), (0, -.004, .0990), (0, -.0270 * nlen, .1105)], [.0068, .0074, .0088], SKIN), ell((0, -.0325 * nlen, .1108), (.0112 * nose, .0088, .0098), None, SKIN), k=.008)
    f = union(f, n, k=.008); f = union(f, mirror(ell((.0128 * nose, -.0355 * nlen, .1005), (.0066 * nose, .0070, .0096), (0, -14, 0), SKIN)), k=.0045)
    f = sub(f, mirror(ell((.0066 * nose, -.0432 * nlen, .1065), (.0040 * nose, .0032, .0055), (0, -12, 0), LIP)), k=.002, m=LIP)
    f = sub(f, tube([(0, -.0480, .1015), (0, -.0555, .1015)], .0022, SKIN), k=.003)                                                                     # philtrum
    e = A(.0318, -.0008, .0735); f = union(f, mirror(sub(ell(e, .0141, None, SKIN), ell((.0318, -.0010, .0900), (.0128, .0046, .0200), (0, 0, 5), SKIN), k=.0012)), k=.0030)        # lids with an almond cut in them
    up = sym([(0, -.0618, .1000), (.0035, -.0604, .1003), (.011, -.0618, .0975), (.0225, -.0668, .0880)]); lo = sym([(0, -.0716, .0990), (.010, -.0708, .0970), (.0205, -.0672, .0885)])
    f = union(f, tube(spline(up, 3), lambda u: (.0014 + .0019 * math.sin(math.pi * u) ** .6) * lips, LIP), tube(spline(lo, 3), lambda u: (.0014 + .0030 * math.sin(math.pi * u) ** .7) * lips, LIP), k=.0028)
    f = sub(f, tube(spline(sym([(0, -.0660, .1035), (.012, -.0658, .1010), (.0245, -.0676, .0910)]), 3), .0010, LIP), k=.0012)
    ear = union(ell((.0750, -.006, -.008), (.0050, .0290, .0170), (0, 22, 8), SKIN), tube(spline([(.0770, -.004, .0080), (.0825, .018, .0050), (.0860, .0225, -.0100), (.0850, .005, -.0230), (.0800, -.018, -.0160), (.0750, -.032, -.0030)], 4), .0034, SKIN), k=.004)
    f = union(f, mirror(sub(ear, ell((.0850, -.004, -.0050), (.0055, .0145, .0080), (0, 22, 0), SKIN), k=.004)), k=.004)
    return f, mirror(ell(e, .0124, None, EYE))


def brows(f, th=1.0, h=.0016, drop=.0): return emboss(f, mirror(tube(spline([(.0095, .0125 - drop, .0980), (.0270, .0195 - drop, .0940), (.0400, .0200 - drop, .0830), (.0510, .0135 - drop, .0720)], 4), lambda u: .0043 * th * (1 - .55 * u), BROW)), h, BROW, .0012)


def beard(f, h=.004, full=1.0, m=HAIR, high=0.0):
    r = mirror(union(tube([(.0720, .004, .000), (.0680, -.036 + high, .020), (.0520, -.074 + high * .6, .052), (.0240, -.1010, .086), (0, -.1040, .092)], [.0110, .0200 * full, .0265 * full, .0290 * full, .0270 * full], m),
                     ell((.0110, -.0535, .1000), (.0165, .0058, .0220), (0, 0, -13), m), ell((.0275, -.0660, .0900), (.0072, .0150, .0240), (0, 0, 8), m)))
    r = sub(r, ell((0, -.0672, .0990), (.0212, .0068, .0200), None, m), k=.0015); return emboss(f, r, h, m, .0035)


def neck(m=SKIN): return union(cone((0, 1.47, -.022), (0, 1.640, .004), .074, .064, m), mirror(cone((.058, 1.640, -.008), (.014, 1.500, .044), .016, .012, m)), ell((0, 1.575, .056), (.011, .013, .011), None, m), k=.022)


def cap(g=.007, line=.066, side=.052, nape=-.050):
    """The hair as a mass: the skull a little larger, less the face, the ears and the neck."""
    c = union(ell((0, .040, -.018), (.0765 + g, .083 + g, .097 + g), None, HAIR), ell((0, .043, .031), (.0625 + g, .060 + g, .0600 + g), None, HAIR), k=.026)
    c = sub(c, box((0, line - .105, .095), (side + .006, .105, .068), None, .026, HAIR), k=.005); c = sub(c, mirror(ell((.086, -.012, -.004), (.020, .034, .021), None, HAIR)), k=.006); return inter(c, plane((0, -1, .25), -nape), k=.014)


def lock(pts, r, tip=.12, q=.62): return tube(spline(pts, 4), lambda u: r * (.55 + .45 * math.sin(math.pi * min(1, u * 1.6 + .2))) * (1 if u < q else 1 - (1 - tip) * ((u - q) / (1 - q)) ** 1.3), HAIR)


def place(n): return at(n, tuple(C0), None, S)


def head_of(who):
    """-> [(solid name, node, bind, tris, vox, slot)]"""
    if who == 'paladin':
        f, e = skull_face(1.03, 1.30, .98, 1.05, 1.12, 1.22, 1.05); f = brows(beard(f, .0046, 1.0), 1.25, .0018, .0005)
        hr = cap(.0078, .072, .053); hr = noise(noise(hr, .0022, 260, 2, 0), .0022, 90)
        f = noise(f, .0006, 330, 2, 3) if False else f; hair_ = [('hair', place(hr), 'head', 1500, .0042)]
    elif who == 'dragoon':
        f, e = skull_face(.95, .90, 1.06, 1.15, 1.0, .92, .95); f = brows(beard(f, .0022, .90, high=-.004), 1.05, .0015, .0010); rs = np.random.RandomState(4)
        ls = [cap(.0065, .076, .056, -.040)]
        for i in range(17):                          # combed back from a widow's peak to the tie
            a = -1.18 + 2.36 * i / 16; x, z = math.sin(a), math.cos(a); ls.append(lock([(x * .060, .068 - .034 * x * x + .004 * rs.rand(), .012 + z * .078), (x * .080, .104 - .046 * x * x, -.005 + z * .038), (x * .078, .080 - .040 * x * x, -.072), (x * .030, .018, -.112), (0, -.002, -.126)], .0125 + .004 * rs.rand(), .5, .8))
        for s in (1, -1):                            # what will not stay tied
            ls += [lock([(s * .034, .072, .078), (s * .056, .062, .086), (s * .070, .026, .078), (s * .073, -.012, .066), (s * .066, -.040, .066)], .0046, .1), lock([(s * .058, .066, .052), (s * .080, .040, .050), (s * .084, -.004, .036), (s * .081, -.050, .022)], .0060, .1), lock([(s * .012, .076, .084), (s * .026, .070, .099), (s * .042, .042, .098), (s * .047, .020, .093)], .0036, .1), lock([(s * .046, .070, .070), (s * .066, .054, .074), (s * .076, .016, .064), (s * .075, -.026, .052)], .0044, .1), lock([(s * .066, .052, .030), (s * .086, .022, .026), (s * .086, -.026, .010), (s * .079, -.066, .000)], .0056, .1)]
        hr = noise(union(*ls, k=.0045), .0022, 60, 0, 2, (1, 1, .25)); hair_ = [('hair', place(hr), 'head', 3000, .0038)]
        tl = [lock([(0, .0, -.122), (.012 * math.sin(i * 2.4), .006, -.150), (.026 * math.sin(i * 2.4), -.040 - .01 * math.cos(i * 1.7), -.176 - .012 * math.cos(i * 2.4)), (.034 * math.sin(i * 2.4 + .4), -.120, -.180 - .02 * math.cos(i * 2.4)), (.030 * math.sin(i * 2.4 + .8), -.205 - .03 * math.sin(i * 3.1), -.168 - .016 * math.cos(i * 2.4))], .0135, .08) for i in range(9)]
        hair_ += [('tail', union(place(noise(union(*tl, k=.005), .002, 60, 0, 5, (1, .25, 1))), place(union(*[torus((0, .002, -.130 - .006 * i), .0165, .0052, (72, 0, 0), 180, 1, TIE) for i in range(3)]))), ['head', 'hr1', 'hr2', 'hr3'], 1300, .0045)]
    else:
        f, e = skull_face(1.12, 1.02, 1.0, .95, 1.22, .95, 1.18); f = brows(beard(f, .0024, .98, high=-.002), 1.35, .0018, .0014); rs = np.random.RandomState(9); ls = [cap(.0068, .074, .054, -.046)]
        for i in range(30):                          # short, thick, pushed back off the forehead by a gauntlet
            a = -1.25 + 2.5 * (i % 15) / 14; rw = i // 15; x, z = math.sin(a), math.cos(a); h = .012 + .008 * rs.rand(); ls.append(lock([(x * .062, .066 - .030 * x * x + rw * .030, .014 + z * .076 - rw * .040), (x * .070 + rs.uniform(-.006, .006), .080 - .034 * x * x + rw * .030 + h * .8, .006 + z * .062 - rw * .045), (x * .082, .088 - .046 * x * x + rw * .020, -.030 + z * .020 - rw * .045)], .0100, .15))
        hr = noise(union(*ls, k=.0050), .0020, 70, 0, 2, (1, 1, .3)); hair_ = [('hair', place(hr), 'head', 2600, .0038)]
    out = [('head', union(place(union(f, e)), neck(), k=.012), ['head', 'neck', 'chest'], 4200, .0027, 'head')]; return out + [(n, x, b, t, v, n) for n, x, b, t, v in hair_]


# ---------------------------------------------------------------- paint

def living(rname, base=.62, red=.16, scars=()):
    def f(c):
        p = (c.P - C0) / S; x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; n = c.n(9, seed=1); fine = c.n(150, seed=2); t = base + n * .06 + fine * .05 + light(c, .10) + sst(0, .6, c.cvb) * .08 - sst(0, .5, -c.cvb) * .14 - (1 - c.ao) * .10
        g = lambda cx, cy, cz, r: np.exp(-(((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) / r ** 2)); socket = g(.031, .002, .085, .015); t = t - socket * .10 - g(.0, .010, .095, .010) * .03
        col = ramp(rname, t); blush = np.clip(g(.046, -.024, .070, .022) * .8 + g(0, -.033, .112, .013) + g(.080, -.005, -.008, .020) * .7, 0, 1) * red; col = col * (1 + blush[:, None] * np.array([.9, .02, -.05]))
        shade = np.clip(sst(-.030, -.075, y) * sst(.10, .0, np.abs(z - .05)) * .0 + socket * .15, 0, 1); col = col * (1 - shade[:, None] * .5)
        for (ax, ay), (bx, by), w in scars:
            q = p[:, :2]; d = np.array([bx - ax, by - ay]); u = np.clip(((q - [ax, ay]) @ d) / (d @ d), 0, 1); dist = np.hypot(*(q - [ax, ay] - u[:, None] * d).T) + fine * .0006; k = sst(w, w * .35, dist) * (z > .05); col = mix(col, ramp(rname, np.full(len(n), base + .24)) * np.array([1.04, .90, .88]), k * .75)
        dirt = sst(.15, .6, c.n(6, seed=8) + (1 - c.ao) * .7) * .35; col = mix(col, ramp('leather', .22 + n * .1), dirt * .55); return dict(col=col, rough=np.clip(.52 + fine * .18 + n * .08 - blush * .3, .32, .8), metal=0)
    return M.Mat(f, (1, .00045, 230))


def hairs(rname, base=.45, grey=.0, curl=False):
    def f(c):
        s = c.n(330, 2, 5, 2) if curl else c.ns(210, (1, .18, .5), 0, 3, 3); t = base + s * .35 + light(c, .22) + c.cv * .16; col = ramp(rname, t); g = sst(.30, .5, c.n(120, seed=9)) * grey; col = mix(col, np.array([.36, .34, .32]) * np.ones((len(t), 3)), g); return dict(col=col, rough=np.clip(.72 + s * .2, .5, .95), metal=0)
    return M.Mat(f, (1, .0016, 420) if curl else (7, .0011, 150))


def eyes(iris):
    def f(c):
        p = (c.P - C0) / S; x = np.abs(p[:, 0]) - .0318; d = np.hypot(x, p[:, 1] + .0010); an = np.arctan2(p[:, 1], x); col = np.tile(np.array([.56, .52, .47]), (len(d), 1)); col = mix(col, np.tile(np.array([.45, .16, .13]), (len(d), 1)), sst(.007, .012, np.abs(x)) * .6)
        ir = np.array(iris) * (1 + .35 * np.sin(an * 23)[:, None] * .5 + .3); col = np.where((d < .0056)[:, None], ir, col); col = np.where(((d < .0056) & (d > .0047))[:, None], col * .35, col); col = np.where((d < .0024)[:, None], .008, col); lid = sst(.0018, .0046, p[:, 1]); col = col * (1 - lid[:, None] * .75); return dict(col=col, rough=.10, metal=0)
    return M.Mat(f)


LOOK = {'paladin': dict(skin='skin_deep', base=.60, red=.14, hair=('hair_black', .42, .10, True), iris=(.13, .065, .03), scars=[((.052, .040), (.030, -.030), .0022)], lip=('skin_deep', .50)),
        'dragoon': dict(skin='skin_mid', base=.66, red=.18, hair=('hair_black', .50, 0, False), iris=(.10, .14, .20), scars=[((-.060, -.010), (-.036, -.040), .0016)], lip=('skin_mid', .52)),
        'lancer': dict(skin='skin_light', base=.62, red=.22, hair=('hair_brown', .56, 0, False), iris=(.12, .20, .26), scars=[((.020, .048), (.034, .012), .0018)], lip=('skin_light', .50))}


def head_mats(who, tie='wine'):
    L = LOOK[who]; h = hairs(*L['hair'])
    lip = M.Mat(lambda c: dict(col=ramp(L['lip'][0], L['lip'][1] + c.n(60) * .1 + light(c, .1)) * np.array([1.02, .86, .84]), rough=.42, metal=0), (1, .0004, 160))
    return [living(L['skin'], L['base'], L['red'], L['scars']), h, eyes(L['iris']), lip, hairs(L['hair'][0], L['hair'][1] - .06), M.cloth(tie, .5), M.cloth(tie, .5)]
