"""The Paladin: saint's-day processional guard of a sun cathedral. Velscour's armor_09 (the Reliquary Bearer) in the round.
Silver / navy and gold; dark skin, close-cropped hair, full beard; sunburst on the right shoulder, a lit reliquary on the chest."""
from ..parts import *
from ..forge import Model, bones, mirrored
from ..mats import *
from .. import mats as M

STEEL, GOLD, MAIL, LEATHER, SKIN, HAIR, EYE, GLASS, TABARD, CAPE, LIP, SKIRT, WHITE = range(13)

SK = mirrored({
    'hips': (None, (0, 1.00, 0), (0, 1.11, 0), .16, 'torso'), 'spine': ('hips', (0, 1.12, 0), 'chest', .15, 'torso'),
    'chest': ('spine', (0, 1.29, -.005), (0, 1.50, -.01), .18, 'torso'), 'neck': ('chest', (0, 1.53, -.015), 'head', .07, 'head'),
    'head': ('neck', (0, 1.612, .005), (0, 1.85, .01), .11, 'head'),
    'clavL': ('chest', (.05, 1.50, -.01), 'armL', .08, 'torso'), 'armL': ('clavL', (.225, 1.485, -.015), 'foreL', .07, 'armL'),
    'foreL': ('armL', (.395, 1.27, -.02), 'handL', .06, 'armL'), 'handL': ('foreL', (.53, 1.065, .03), (.60, .965, .055), .06, 'armL'),
    'pauldL': ('clavL', (.215, 1.50, -.012), (.30, 1.46, -.012), .12, 'armL'),
    'thighL': ('hips', (.105, .96, 0), 'shinL', .10, 'legL'), 'shinL': ('thighL', (.137, .52, .018), 'footL', .075, 'legL'),
    'footL': ('shinL', (.158, .105, -.015), (.175, .03, .16), .07, 'legL'),
    'skL1': ('hips', (.185, .98, .02), 'skL2', .1, 'legL'), 'skL2': ('skL1', (.235, .72, .02), 'skL3', .1, 'legL'), 'skL3': ('skL2', (.275, .46, .015), (.29, .22, .01), .1, 'legL'),
    'cpL1': ('chest', (.10, 1.47, -.17), 'cpL2', .1, 'torso'), 'cpL2': ('cpL1', (.13, 1.10, -.23), 'cpL3', .1, 'torso'), 'cpL3': ('cpL2', (.16, .74, -.27), 'cpL4', .1, 'torso'), 'cpL4': ('cpL3', (.19, .40, -.31), (.2, .12, -.33), .1, 'torso'),
    'tb1': ('hips', (0, .97, .17), 'tb2', .1, 'torso'), 'tb2': ('tb1', (0, .70, .205), 'tb3', .1, 'torso'), 'tb3': ('tb2', (0, .43, .215), (0, .2, .22), .1, 'torso'),
})


def stroke(pts, r, depth=.12, m=0):
    """A line drawn on the front of something: a tube stretched along z."""
    return union(*[fcone(pts[i], pts[i + 1], r, r, (0, 0, 1), depth / r, m) for i in range(len(pts) - 1)])


def lames(a, b, r0, r1, n, m, trim=None, flare=1.12, over=.35, squash=None, rd=.004, tr=.0055):
    """Overlapping lobster plates from a to b."""
    a, b = A(*a), A(*b); d = unit(b - a); L = np.linalg.norm(b - a) / n; R = aim(d); out = []
    for i in range(n):
        r = r0 + (r1 - r0) * i / max(1, n - 1); c = a + d * L * (i + .5)
        out.append(cyl(c + d * L * over * .5, L * (.5 + over * .5), r * .965, r * flare, R, rd, m))
        if trim is not None: out.append(torus(c + d * L * (.5 + over), r * flare - .003, tr, R, 180, 1, trim))
    return union(*out)


def sun(c, n, ro, ri, h, R, m, hub=.3, two=True):
    c = A(*c); R = np.asarray(R); z = R[:, 2]; R2 = R @ rot(0, 0, 180 / n)
    return union(star(c, n, ro, ri, h, R, m, .25), star(c - z * h * .15, n, ro * .74, ri, h, R2, m, .25) if two else None,
                 ell(c + z * h * .3, (ro * hub, ro * hub, h * 1.6), R, m), torus(c + z * h * .7, ro * hub * 1.12, ro * .035, R @ rot(90, 0, 0), 180, 1, m), k=.003)


# ---------------------------------------------------------------- body parts

def head_part():
    s = 1.15; f = head(SKIN, eye=EYE, hole=LIP, gaunt=.22, brow=1.5, nose=.62, cheek=.7, socket=.92)
    f = union(f, mirror(ell((.0125, -.022, .108), (.0125, .0095, .013), None, SKIN)), ell((0, -.019, .1165), (.0145, .0115, .0115), None, SKIN), mirror(ell((.032, .0275, .0880), (.021, .0060, .0105), (0, 0, -8), SKIN)), k=.010)   # broad nose, heavy lids
    f = union(f, mirror(tube([(.013, .0325, .1010), (.034, .0400, .0985), (.056, .0330, .0815)], [.0042, .0050, .0028], HAIR)), k=.004)       # brows
    scalp = inter(ell((0, .040, -.024), (.0865, .0935, .1075), None, HAIR), plane((0, -1, .72), .020, HAIR), k=.02)                       # close-cropped cap
    scalp = union(scalp, mirror(ell((.076, .012, .020), (.010, .040, .020), (0, 0, -4), HAIR)), k=.02)
    scalp = noise(scalp, .0055, 150, 2)
    beard = union(mirror(tube([(.074, -.005, .022), (.066, -.052, .034), (.045, -.092, .062), (0, -.114, .088)], [.011, .020, .026, .027], HAIR)),
                  mirror(tube([(.004, -.040, .108), (.026, -.050, .102), (.036, -.078, .088)], [.0085, .010, .011], HAIR)), ell((0, -.100, .092), (.030, .026, .023), None, HAIR), k=.018)
    beard = noise(beard, .0055, 140, 2)
    h = at(union(union(f, scalp, k=.006), beard, k=.006), (0, 1.700, .026), None, s)
    neck = union(cone((0, 1.48, -.018), (0, 1.63, .008), .072, .066, SKIN), mirror(cone((.055, 1.63, -.003), (.014, 1.50, .045), .017, .013, SKIN)), k=.02)
    return union(h, neck, k=.02)


def arch_(w, h): return [(-w, 0), (w, 0), (w, h * .62), (w * .82, h * .82), (w * .45, h * .95), (0, h), (-w * .45, h * .95), (-w * .82, h * .82), (-w, h * .62)]


def chest_part():
    core = union(ell((0, 1.345, -.004), (.222, .180, .156), None, STEEL), ell((0, 1.19, .0), (.160, .15, .124), None, STEEL), mirror(ell((.085, 1.365, .078), (.095, .085, .075), None, STEEL)), k=.05)
    core = union(core, fcone((0, 1.45, .115), (0, 1.12, .125), .022, .012, (1, 0, 0), .5, STEEL), k=.03)
    core = sub(core, cyl((0, 1.585, -.005), .09, .110, .125, None, .01, STEEL), k=.01)
    # gilt lines following the plate: a chevron under the breast, piping at the arms, engraving either side of the reliquary
    v = mirror(union(stroke([(0, 1.165, .1), (.10, 1.215, .1), (.19, 1.30, .05)], .0065), stroke([(.105, 1.255, .1), (.150, 1.33, .08), (.150, 1.43, .06)], .0042),
                     stroke(spline([(.078, 1.27, .1), (.118, 1.30, .1), (.112, 1.345, .1), (.085, 1.34, .1), (.092, 1.315, .1)], 4), .0032), stroke(spline([(.080, 1.44, .1), (.125, 1.42, .1), (.128, 1.385, .1), (.100, 1.375, .1), (.103, 1.398, .1)], 4), .0032)))
    core = emboss(core, inter(v, plane((0, 0, -1), 0)), .0045, GOLD, .003)
    back = mirror(union(stroke([(0, 1.17, -.1), (.12, 1.24, -.1), (.17, 1.38, -.1)], .006)))
    core = emboss(core, inter(back, plane((0, 0, 1), 0)), .004, GOLD, .003)
    core = paint(core, at(poly((0, .015, .0), arch_(.046, .155), .2, None, 0, GLASS), (0, 1.228, .152), (-3, 0, 0), 1.12), GLASS)
    plack = union(*[inter(ell((0, 1.17 - i * .010, .0), (.176 - i * .003, .17, .137 - i * .002), None, STEEL), box((0, 1.135 - i * .040, 0), (.3, .026, .3), (6, 0, 0), .003, STEEL), k=.004) for i in range(3)])
    plack = union(plack, *[torus((0, 1.111 - i * .040, .001), 1, .0042 / .17, np.diag([.1685 - i * .004, .17, .131 - i * .002]) @ rot(0, 0, 0), 180, 1, GOLD) if False else None for i in range(3)])
    gorget = at(lathe((0, 0, 0), [(.118, -.040), (.150, -.046), (.136, -.010), (.128, .022), (.136, .040), (.129, .045), (.114, .022), (.112, -.010)], None, .002, STEEL), (0, 1.522, -.012), (12, 0, 0))
    gorget = union(gorget, torus((0, 1.564, -.003), .133, .0068, (12, 0, 0), 180, 1, GOLD), torus((0, 1.480, -.021), .148, .0060, (12, 0, 0), 180, 1, GOLD))
    # the reliquary: a gilt shrine front, red glass, a saint's finger standing in it
    arch = lambda w, h: [(-w, 0), (w, 0), (w, h * .62), (w * .82, h * .82), (w * .45, h * .95), (0, h), (-w * .45, h * .95), (-w * .82, h * .82), (-w, h * .62)]
    fr = sub(poly((0, 0, 0), arch(.062, .185), .020, None, .003, GOLD), poly((0, .015, .020), arch(.044, .152), .022, None, .001, GLASS), m=GLASS)
    fr = union(fr, *[ell((x, y, .020), (.0095,) * 3, None, GOLD) for x, y in ((-.062, 0), (.062, 0), (-.062, .115), (.062, .115), (0, .190))],
               at(sun((0, .200, .010), 8, .034, .012, .008, np.eye(3), GOLD), (0, 0, 0)), torus((0, .017, .012), .030, .005, None, 180, 1, GOLD),
               lathe((0, .016, .012), [(0, 0), (.021, 0), (.021, .010), (.012, .018), (.010, .050), (.013, .058), (.011, .068), (.012, .098), (.0085, .112), (0, .118)], None, .001, GOLD),
               mirror(cyl((.052, .06, .016), .055, .006, .006, None, .001, GOLD)), k=.002)
    fr = at(fr, (0, 1.228, .152), (-3, 0, 0), 1.12)
    straps = mirror(union(ell((.128, 1.462, .066), (.021, .021, .014), (-30, 20, 0), GOLD)))
    return union(core, plack, gorget, fr, straps)


def belt_part():
    b = union(cyl((0, 1.005, .0), .034, .176, .170, None, .008, LEATHER))
    b = at(b, (0, 0, 0), np.diag([1, 1, .82]))
    b = union(b, at(torus((0, 1.036, 0), .173, .0052, None, 180, 1, GOLD), (0, 0, 0), np.diag([1, 1, .82])), at(torus((0, .974, 0), .178, .0052, None, 180, 1, GOLD), (0, 0, 0), np.diag([1, 1, .82])))
    med = lambda s: union(cyl((0, 0, 0), .010, s, s * .93, (90, 0, 0), .003, GOLD), torus((0, 0, .010), s * .86, s * .10, (90, 0, 0), 180, 1, GOLD), sun((0, 0, .012), 8, s * .66, s * .3, .010, np.eye(3), GOLD))
    b = union(b, at(med(.056), (0, 1.003, .147)), mirror(at(med(.040), (.122, 1.000, .108), (0, 46, 0))), mirror(at(med(.034), (.176, 1.0, -.012), (0, 92, 0))))
    fauld = mirror(at(lames((0, 0, 0), (.028, -.135, .0), .100, .108, 3, STEEL, GOLD, 1.06, .4, tr=.0045), (.098, .965, .004)))
    fauld = sub(fauld, plane((1, 0, 0), .030) if False else box((0, .85, 0), (.028, .3, .3)), k=.004)
    ch = [link_chain(bez((s * .125, .975, .115), (s * .16, .82, .150), (s * .185, .965, .03), 8), .0085, .0026, GOLD, 13) for s in (1, -1)]
    pouch = union(box((-.172, .915, -.060), (.030, .042, .050), (0, 16, 4), .014, LEATHER), box((-.176, .938, -.062), (.033, .020, .053), (0, 16, 4), .010, LEATHER), ell((-.207, .925, -.050), .008, None, GOLD))
    tas = union(*[union(ell((s * .062, .905, .163), .0125, None, GOLD), cone((s * .062, .895, .163), (s * .064, .835, .166), .010, .0165, GOLD), tube([(s * .06, .975, .15), (s * .062, .905, .163)], .0035, GOLD)) for s in (1, -1)])
    hips = union(ell((0, .955, 0), (.150, .085, .115), None, MAIL), mirror(ell((.095, .915, 0), (.085, .09, .09), None, MAIL)), k=.03)
    return union(b, fauld, *ch, pouch, tas, hips)


def pauldron_sun():
    """His right shoulder (built at +x, flipped after)."""
    d = unit(A(.62, .50, .60)); c = A(.268, 1.560, .030)
    dome = inter(ell((.238, 1.498, -.014), (.126, .116, .132), (0, 0, -20), STEEL), plane((-.55, -.83, 0), -1.340, STEEL), k=.01)
    lm = lames((.262, 1.470, -.015), (.340, 1.366, -.017), .112, .088, 3, STEEL, GOLD, 1.09, .45)
    R = aim(d, (0, 1, 0), 'z')
    rays = []
    for i in range(16):                 # blades of different length, bent a little back, like a burst frozen in gilt
        a = i / 16 * 2 * math.pi; L = (.300 if i % 2 == 0 else .205) * (1 + .13 * math.sin(i * 2.4)); u = R[:, 0] * math.cos(a) + R[:, 1] * math.sin(a); p = c + u * .050; tip = c + u * L - d * (.012 + .055 * (L / .3) ** 2)
        s = np.cross(d, u); rays.append(union(fcone(p, lerp(p, tip, .42), .0190, .0235, d, .40, GOLD), fcone(lerp(p, tip, .42), tip, .0235, .0012, d, .40, GOLD), k=.004))
        rays.append(cone(p + d * .006, lerp(p, tip, .92) + d * .004, .0062, .0015, GOLD))
    hub = union(ell(c + d * .012, (.066, .066, .042), R, GOLD), torus(c + d * .012, .072, .0095, R @ rot(90, 0, 0), 180, 1, GOLD), ell(c + d * .036, (.030, .030, .020), R, GOLD),
                *[ell(c + d * .018 + (R[:, 0] * math.cos(a) + R[:, 1] * math.sin(a)) * .072, .0080, None, GOLD) for a in np.linspace(0, 2 * math.pi, 12, endpoint=False)])
    rope = tube(spline([(.215, 1.47, .100), (.225, 1.40, .118), (.205, 1.33, .124), (.215, 1.25, .120)], 5), .0055, GOLD); tas = cone((.215, 1.25, .120), (.217, 1.185, .119), .008, .015, GOLD)
    return union(dome, lm, union(*rays), hub, noise(rope, .002, 160, 2), tas)


def pauldron_plate():
    dome = inter(ell((.242, 1.506, -.014), (.138, .126, .142), (0, 0, -22), STEEL), plane((-.55, -.83, 0), -1.352, STEEL), k=.012)
    rim = [torus((.238, 1.500, -.014), 1, .02, np.eye(3), 180, 1, GOLD)] if False else []
    lm = lames((.268, 1.470, -.015), (.346, 1.362, -.017), .120, .092, 3, STEEL, GOLD, 1.09, .45)
    ridge = tube(bez((.140, 1.575, -.014), (.268, 1.700, -.014), (.372, 1.525, -.014), 10), [.011, .015, .010], GOLD)
    guard = fcone(bez((.150, 1.55, .055), (.135, 1.64, .02), (.150, 1.555, -.09), 6)[0], (.146, 1.56, -.085), .018, .018, (0, 1, 0), 2.0, STEEL)
    d = unit(A(.62, .42, .66)); R = aim(d, (0, 1, 0), 'z'); c = A(.306, 1.566, .080)
    med = union(cyl(c, .010, .050, .046, R @ rot(90, 0, 0), .003, GOLD), torus(c + d * .008, .047, .006, R @ rot(90, 0, 0), 180, 1, GOLD), sun(c + d * .012, 8, .042, .018, .011, R, GOLD))
    return union(dome, lm, *rim, ridge, guard, med)


def arm_soft(): return union(upper_arm((.225, 1.485, -.015), (.395, 1.27, -.02), .060, MAIL, .1), forearm((.395, 1.27, -.02), (.53, 1.065, .03), .056, MAIL, .1), k=.03)


def arm_plate(): return lames((.318, 1.372, -.018), (.372, 1.300, -.02), .071, .070, 2, STEEL, None, 1.06, .4)


def fore_plate():
    e, w = A(.395, 1.27, -.02), A(.53, 1.065, .03); d = unit(w - e); R = aim(d); sd, _, f = frame(d, (0, 0, 1)); o = unit(A(.8, .5, -.1) - d * (d @ A(.8, .5, -.1)))
    cou = union(ell(e + o * .010, (.069, .064, .069), R, STEEL), at(sun((0, 0, 0), 8, .054, .022, .014, np.eye(3), GOLD, .42), e + o * .070, aim(o, (0, 1, 0), 'z')), fcone(e + o * .03 - f * .045, e + o * .03 + f * .05, .030, .030, o, .35, STEEL), k=.004)
    v = union(tube([lerp(e, w, .20), lerp(e, w, .42), lerp(e, w, .96)], [.070, .069, .053], STEEL, k=.01), fcone(lerp(e, w, .22) + o * .055, lerp(e, w, .95) + o * .042, .014, .009, np.cross(d, o), .5, STEEL), k=.012)
    v = union(v, torus(lerp(e, w, .20), .072, .0068, R, 180, 1, GOLD), torus(lerp(e, w, .93), .0565, .0066, R, 180, 1, GOLD), torus(lerp(e, w, .80), .0575, .0036, R, 180, 1, GOLD))
    v = sub(v, torus(lerp(e, w, .33), .074, .0035, R), torus(lerp(e, w, .37), .0735, .0030, R), k=.002)
    return union(cou, v)


def hand_part(thumb):
    e, w = A(.395, 1.27, -.02), A(.53, 1.065, .03); d = unit(w - e); pal = unit(A(-.75, -.45, 0) - d * (d @ A(-.75, -.45, 0)))
    f, c, sd = fist(w + d * .004, d, pal, .118, LEATHER, thumb, .017)
    R = np.column_stack([sd, d, -pal]); back = w + d * .055 - pal * .030
    pl = union(box(back, (.046, .036, .013), R, .010, STEEL), box(back + d * .044 - pal * -.002, (.046, .018, .012), R, .008, STEEL), box(back + d * .066 + pal * .010, (.046, .016, .012), R @ rot(-34, 0, 0), .008, STEEL),
               *[ell(back + d * .062 - pal * .006 + sd * x, (.0115, .012, .010), R, STEEL) for x in (-.035, -.012, .012, .035)], cyl(w - d * .006, .024, .060, .055, aim(d), .006, STEEL), torus(w - d * .028, .0615, .0055, aim(d), 180, 1, GOLD), k=.003)
    return union(f, pl), c, sd


def leg_soft(): return union(thigh((.105, .96, 0), (.137, .52, .018), .088, MAIL, .1), shin((.137, .52, .018), (.158, .105, -.015), .078, MAIL, .1), k=.03)


def thigh_plate():
    q = lames((.112, .860, .004), (.132, .590, .016), .101, .085, 5, STEEL, GOLD, 1.05, .35, tr=.0042)
    return q


def shin_plate():
    k, a = A(.137, .52, .018), A(.158, .105, -.015); d = unit(a - k); R = aim(d, (0, 0, 1))
    pol = union(ell(k + A(.002, .005, .012), (.080, .076, .082), None, STEEL), lames(k + A(-.001, .075, -.002), k + A(.0, .035, 0), .086, .083, 1, STEEL, GOLD, 1.04, .3), lames(k + A(.001, -.038, .002), k + A(.003, -.085, .0), .080, .076, 1, STEEL, GOLD, 1.05, .3))
    pol = union(pol, sun(k + A(.004, .008, .092), 8, .058, .024, .016, aim((.06, .12, 1), (0, 1, 0), 'z'), GOLD, .42), fcone(k + A(.078, .0, -.035), k + A(.086, .0, .025), .036, .036, (1, 0, 0), .32, STEEL), ell(k + A(.093, 0, -.004), (.008, .016, .016), None, GOLD))
    g = union(tube([lerp(k, a, .16), lerp(k, a, .42), lerp(k, a, .9)], [.077, .080, .056], STEEL, k=.015), fcone(lerp(k, a, .18) + A(0, 0, .062), lerp(k, a, .94) + A(0, 0, .042), .016, .010, (1, 0, 0), .55, STEEL), k=.014)
    g = union(g, torus(lerp(k, a, .93), .0595, .0065, R, 180, 1, GOLD), torus(lerp(k, a, .80), .0635, .0036, R, 180, 1, GOLD))
    orn = mirror(stroke(spline([(0, .0, 0), (.026, .03, 0), (.030, .065, 0), (.012, .085, 0), (.006, .062, 0)], 4), .0030, .10))
    g = emboss(g, inter(at(orn, (.146, .30, .06)), plane((0, 0, -1), -.02)), .0035, GOLD, .002)
    return union(pol, g)


def foot_plate():
    a = A(.158, .105, -.015); s = union(ell((.160, .070, -.030), (.052, .062, .066), None, STEEL), tube([(.160, .085, .0), (.168, .060, .075), (.176, .040, .150)], [.055, .052, .046], STEEL, k=.02), ell((.179, .036, .170), (.053, .036, .055), None, STEEL), k=.02)
    for i in range(4): s = sub(s, torus((.166 + i * .0035, .060 - i * .008, .040 + i * .032), .066, .0032, (64, 4, 0)), k=.002)
    s = inter(s, plane((0, -1, 0), -.012), k=.006)
    return union(s, inter(union(ell((.172, .012, .075), (.060, .020, .150), (0, 6, 0), LEATHER)), plane((0, -1, 0), 0)), torus((.158, .112, -.016), .055, .0062, (6, 0, 0), 180, 1, GOLD), ell((.180, .062, .172), (.014, .012, .020), None, GOLD))


# ---------------------------------------------------------------- cloth

def gold_thread(c, x, y, t=0.0):
    th = np.sin((x + y) * 1800) * .5 + .5; n = c.n(12, seed=4); return dict(col=ramp('gold', .60 + th * .14 + n * .14 + t + light(c, .2)), rough=.42 + th * .15, metal=.55)


def embroidered(W, L, point=.0, base='indigo', tone=.33, vine=True, sunny=True, tatter=.0, seed=0, emblem=None, fringe=True):
    """Navy cloth, gilt border, a climbing vine of thorns and suns. x across, y down, in metres."""
    def f(c):
        w = W if not callable(W) else W(c.sv); x = (c.su - .5) * w; y = c.sv * L; n = c.n(6, seed=seed); weave = np.sin(x * 2600) * np.sin(y * 2600)
        end = L - np.abs(x) / (w * .5) * point; de = np.minimum(w * .5 - np.abs(x), (end - y) * .92 - (.020 if fringe else .004))
        t = tone + n * .16 + light(c, .30) + weave * .035 + (1 - c.sv) * .05 - .05; out = dict(col=ramp(base, t), rough=np.full(len(x), .86), metal=np.zeros(len(x)), alpha=np.ones(len(x)), height=weave * .00015)
        g = np.zeros(len(x), bool); g |= de < .0135; g |= (de > .021) & (de < .0245)
        if vine:
            st = np.abs(x - .010 * np.sin(y * 34)); g |= (st < .0022) & (de > .03) & (y > .05)
            p = .062; k = np.round(y / p); yy = y - k * p; s = np.where(k % 2 == 0, 1, -1)
            for sg in (1, -1):
                u = x * sg - .024; q = (u * .80 + yy * .6) / .019; r = (-u * .6 + yy * .8) / .0068; g |= (q * q + r * r < 1) & (de > .029) & (y > .04)
            g |= (np.hypot(np.abs(x) - .050, yy - .018) < .0052) & (de > .03)
        if sunny:
            cy = L - point - .030 if point else L - .11; dx, dy = x, y - cy; rr = np.hypot(dx, dy); an = np.arctan2(dy, dx); ray = .020 + .017 * np.abs(((an / (2 * np.pi) * 12) % 1) * 2 - 1) ** 1.5
            clear = rr < .046; g = np.where(clear, (rr < ray) & ((rr < .013) | (rr > .017)), g) if not emblem else g
        if emblem:
            cx, cy, R0 = emblem; dx, dy = x - cx, y - cy; rr = np.hypot(dx, dy); an = np.arctan2(dy, dx); q = np.abs(((an / (2 * np.pi) * 16) % 1) * 2 - 1); ray = R0 * (.52 + .48 * q ** 1.6)
            g |= (rr < ray) & (rr > R0 * .40); g |= rr < R0 * .30; g |= (np.abs(rr - R0 * 1.12) < .004)
        gt = gold_thread(c, x, y)
        for k2 in ('col', 'rough', 'metal'): out[k2] = np.where(g[:, None] if k2 == 'col' else g, gt[k2], out[k2])
        out['height'] = np.where(g, .0011, out['height'])
        a = end - y
        if fringe: fr = a < .020; th = (np.sin(x * 900) > -.35); out['col'] = np.where(fr[:, None], gt['col'] * .85, out['col']); out['alpha'] = np.where(fr & ~th, 0, out['alpha'])
        out['alpha'] = np.where(a < 0, 0, out['alpha'])
        if tatter:
            nz = noise_points_xy(x, y, seed); lim = L - tatter * (np.clip(nz[0] + .35, 0, 1.4)) - np.clip(nz[1], 0, 1) * tatter * .5; out['alpha'] = np.where(y > lim, 0, out['alpha']); fray = (y > lim - .02) & (y <= lim); out['col'] = np.where(fray[:, None], out['col'] * .45, out['col'])
            hole = (nz[2] > .56) & (c.sv > .45); out['alpha'] = np.where(hole, 0, out['alpha'])
        dirt = sst(.25, 1.0, c.sv + n * .6) * .7; out['col'] = out['col'] * (1 - dirt[:, None]) + ramp('leather', .10 + n * .08) * dirt[:, None]; out['metal'] = out['metal'] * (1 - dirt * .6)
        return out
    return M.Mat(f)


def noise_points_xy(x, y, seed):
    from ..sdf import noise_points
    P = np.column_stack([x, y * .25, np.full_like(x, seed * 3.1)]); Q = np.column_stack([x, y, np.full_like(x, seed * 1.7)])
    return noise_points(P, 0, 22, seed, 4) * 1.6, noise_points(P, 0, 70, seed + 3, 3) * 2, noise_points(Q, 0, 14, seed + 5, 3) * 1.5


def living_skin(c):
    n = c.n(9, seed=1); fine = c.n(80, seed=2); t = .66 + n * .10 + fine * .06 + light(c, .10) + sst(0, .6, c.cvb) * .12 - sst(0, .5, -c.cvb) * .16
    col = ramp('skin_deep', t); warm = sst(0, .5, c.cv) * .3; col = col * (1 + warm[:, None] * np.array([.25, .06, .02])); scar = np.abs((c.P[:, 0] - .052) * .5 + (c.P[:, 1] - 1.707) * .25) < .0016
    scar &= (c.P[:, 1] > 1.665) & (c.P[:, 1] < 1.765) & (c.P[:, 2] > .05); col = np.where(scar[:, None], ramp('flesh', np.full(len(n), .72)), col)
    return dict(col=col, rough=np.clip(.50 + fine * .22 + n * .1, .3, .8), metal=0)


def eye_paint(c):
    s = np.sign(c.P[:, 0]); d = np.hypot(c.P[:, 0] - s * .0345, c.P[:, 1] - 1.7100); col = np.where((d < .0080)[:, None], np.array([.13, .065, .025]), np.array([.50, .45, .40])); col = np.where((d < .0035)[:, None], .01, col)
    return dict(col=col, rough=.12, metal=0)


def glass_paint(c):
    y = (c.P[:, 1] - 1.24) / .18; core = np.exp(-((c.P[:, 0] / .030) ** 2)) * np.clip(1.2 - np.abs(y - .45), 0, 1); n = c.n(30, seed=3)
    e = ramp('hellfire', .18 + core * .42 + n * .12); return dict(col=ramp('blood', .45 + core * .5), rough=.15, metal=0, emis=np.clip(e * (.35 + core * .9)[:, None], 0, 1))


MATS = [
    metal('steel', .80, .7, .8, .34, seed=1, micro=(3, .0007, 48)), metal('gold', .66, .8, .9, .32, seed=2, micro=(3, .0007, 60)), M.Mat(metal('steel', .52, .8, 1.0, .42, seed=3).paint, (5, .0024, 95)),
    leather(.42), M.Mat(living_skin, (1, .0007, 120)), hair('ink', .75, micro=(1, .0015, 130)), M.Mat(eye_paint), M.Mat(glass_paint),
    embroidered(.205, .74, .10, seed=1), embroidered(lambda v: .46 + .34 * v, 1.28, 0, seed=2, vine=False, sunny=False, tatter=.16, emblem=(0, .40, .150), fringe=False, tone=.34), dark(),
    embroidered(lambda v: .20 + .17 * v, .72, .08, seed=3, sunny=False, vine=True, tone=.31, tatter=.05), cloth('bone', .62)]


def finish(c):
    """Road dust to the knee, a little old blood: he has been walking a long time."""
    gore_finish(.16, 5, low=.35, skip=(EYE, GLASS, SKIN, HAIR))(c)
    n = noise_n(c.P, 5, 3); k = sst(.0, .42, (.20 - c.P[:, 1]) * 1.6 + n * .20) * .5; c.col[:] = c.col * (1 - k[:, None]) + ramp('wool', .28 + n * .2) * k[:, None]; c.rough[:] = c.rough * (1 - k) + .9 * k; c.metal[:] *= (1 - k * .8)


def noise_n(P, f, seed):
    from ..sdf import noise_points
    return noise_points(P, 0, f, seed, 4)


def paladin():
    m = Model('paladin', bones(SK), 2048, MATS, finish=finish, height=1.9)
    m.solid('head', head_part(), ['head', 'neck', 'chest'], 3000, .0032, 1.75, 4, region='head')
    m.solid('chest', chest_part(), ['chest', 'spine'], 3400, .0042, 1.15, 8)
    m.solid('belt', belt_part(), 'hips', 2600, .0042, 1.0)
    m.solid('pauldR', flip(pauldron_sun()), 'pauldR', 2700, .0036, 1.1)
    m.solid('pauldL', pauldron_plate(), 'pauldL', 1400, .0042, 1.1)
    for s, F in (('L', lambda n: n), ('R', flip)):
        m.solid('armsoft' + s, F(arm_soft()), ['arm' + s, 'fore' + s], 380, .007, .6, 8)
        m.solid('arm' + s, F(arm_plate()), 'arm' + s, 300, .005, .8); m.solid('fore' + s, F(fore_plate()), 'fore' + s, 900, .0042, 1.0)
        hp, c, sd = hand_part(1 if s == 'L' else 1); m.solid('hand' + s, F(hp), 'hand' + s, 1100, .0034, 1.0)
        m.point('hand' + s, 'hand' + s, c if s == 'L' else fx(c))
        m.solid('legsoft' + s, F(leg_soft()), ['thigh' + s, 'shin' + s], 420, .008, .55, 8)
        m.solid('thigh' + s, F(thigh_plate()), 'thigh' + s, 620, .005, .8); m.solid('shin' + s, F(shin_plate()), 'shin' + s, 1200, .0042, 1.0); m.solid('foot' + s, F(foot_plate()), 'foot' + s, 620, .0045, .9)
    m.sheet('tabard', rag(9, 14, lambda u: ((u - .5) * .205, .985 - .012 * (2 * u - 1) ** 2, .168 - .030 * (2 * u - 1) ** 2), .74, .10, .006, 1.5, 1, .02, lean=(0, 0, .035)), chain_w(['tb1', 'tb2', 'tb3']), TABARD, .007, 1.0, .45)
    for s, sg in (('L', 1), ('R', -1)):
        def top(u, sg=sg): a = math.radians(38 + 88 * u); return (sg * math.sin(a) * .196, .985, math.cos(a) * .160)
        m.sheet('skirt' + s, rag(11, 13, top, .72, .55, .014, 2.5, 3 + sg, .05, lean=(sg * .10, 0, -.02)), chain_w(['sk%s1' % s, 'sk%s2' % s, 'sk%s3' % s]), SKIRT, .007, .85, .45, region='leg' + s)

    def cw(u, v):
        t = v * 3; i = min(int(t), 2); q = t - i; r = 1 - u if True else u; r = r * r * (3 - 2 * r); o = {}
        for s, k in (('L', 1 - r), ('R', r)): o['cp%s%d' % (s, i + 1)] = k * (1 - q); o['cp%s%d' % (s, i + 2)] = k * q
        return o
    ctop = lambda u: ((u - .5) * .44, 1.475 - .035 * (2 * u - 1) ** 2, -.168 + .075 * (2 * u - 1) ** 2)
    m.sheet('cape', rag(17, 18, ctop, 1.28, .55, .024, 3.2, 8, .02, lean=(0, 0, -.13)), cw, CAPE, .008, .72, .45)
    m.point('head', 'head', (0, 1.98, 0)); m.point('chest', 'chest', (0, 1.34, .2)); m.point('back', 'chest', (0, 1.3, -.25))
    return m


def hammer():
    """Dawnbreaker: a shrine on a stick. Built upright, the grip at the origin, the head up +y."""
    ST, GO, LE, GL, IV = range(5)
    sh = union(cyl((0, .16, 0), .52, .0165, .0165, None, .003, ST), noise(cyl((0, .0, 0), .165, .0205, .0205, None, .004, LE), .003, 60, 2), *[torus((0, y, 0), .021, .0055, None, 180, 1, GO) for y in (-.17, .17, .40)], *[torus((0, -.15 + i * .032, 0), .0205, .0032, (12, 0, 0), 180, 1, LE) for i in range(10)],
               lathe((0, -.36, 0), [(0, -.075), (.012, -.05), (.030, -.025), (.030, .0), (.020, .015), (.024, .03), (0, .03)], None, .002, GO))
    y = .70
    blk = box((0, y, 0), (.078, .078, .150), None, .010, ST); arch = lambda w, h: [(-w, -h), (w, -h), (w, h * .2), (w * .5, h * .75), (0, h), (-w * .5, h * .75), (-w, h * .2)]
    win = union(*[poly((0, y - .004, z), arch(.026, .050), .10, (0, 90, 0), .001, GL) for z in (-.066, 0, .066)])
    blk = sub(blk, inter(win, mirror(plane((-1, 0, 0), -.060))), m=GL); blk = emboss(blk, sub(grow(win, .007), win), .006, GO, .003)
    cap = lambda s: union(box((0, y, s * .158), (.092, .092, .022), None, .008, GO), box((0, y, s * .190), (.084, .084, .026), None, .012, ST), polar(at(cone((0, 0, .100), (0, 0, .118), .008, .003, GO), (0, 0, 0)), 1) if False else None, *[ell((x * .074, y + q * .074, s * .212), .0125, None, GO) for x in (-1, 1) for q in (-1, 1)], sun((0, y, s * .213), 8, .060, .024, .012, np.eye(3) if s > 0 else rot(0, 180, 0), GO, .4))
    top = union(box((0, y + .086, 0), (.052, .014, .110), None, .005, GO), cone((0, y + .09, 0), (0, y + .235, 0), .030, .002, ST), torus((0, y + .105, 0), .032, .008, None, 180, 1, GO), *[cone((0, y + .09, z), (0, y + .150, z * 1.12), .013, .001, GO) for z in (-.085, .085)])
    neck = lathe((0, y - .165, 0), [(0, 0), (.024, 0), (.030, .02), (.024, .035), (.048, .078), (.048, .095), (0, .095)], None, .002, GO)
    m = Model('paladin_hammer', bones({'root': (None, (0, 0, 0), (0, 1, 0), 1, 'gear')}), 1024, [metal('steel', .74, 1.0, 1, .34, seed=5, micro=(3, .0010, 45)), metal('gold', .58, 1, 1, .30, seed=6), leather(.36), glow('holy', .72, 1.0), cloth('bone')], finish=gore_finish(.30, 9, high=.5, skip=(3,)), height=1.2)
    m.solid('hammer', union(sh, blk, cap(1), cap(-1), top, neck), 'root', 3400, .0036); return m


def shield():
    """The Processional: a tall sun shield. Front faces +z, the grip at the origin."""
    ST, GO, NV, LE, GL = range(5)
    out = [(-.29, .36), (-.16, .425), (0, .455), (.16, .425), (.29, .36), (.305, .10), (.265, -.18), (.15, -.40), (0, -.545), (-.15, -.40), (-.265, -.18), (-.305, .10)]
    out = [tuple(p) for p in spline(out + [out[0]], 4)[:-1, :]] if False else out
    R = 1.0; bow = lambda g: sdf_shell(R, g)
    face = inter(poly((0, 0, 0), out, .5, None, .012, NV), sub(ell((0, -.02, -.82), .905, None, NV), ell((0, -.02, -.82), .882, None, LE), m=LE))
    rim_ = inter(sub(poly((0, 0, 0), out, .5, None, .020, ST), poly((0, 0, 0), out, .6, None, -.022, ST)), sub(ell((0, -.02, -.82), .917, None, ST), ell((0, -.02, -.82), .874, None, ST)))
    bead = inter(sub(poly((0, 0, 0), out, .5, None, -.020, GO), poly((0, 0, 0), out, .6, None, -.032, GO)), sub(ell((0, -.02, -.82), .914, None, GO), ell((0, -.02, -.82), .88, None, GO)))
    c = A(0, .055, .078); rays = []
    for i in range(20):
        a = i / 20 * 2 * math.pi; L = (.250 if i % 2 == 0 else .172); L = L * (1.32 if i == 15 else 1.0); u = A(math.cos(a), math.sin(a), 0); e = c + u * L; e[2] = -.82 + math.sqrt(max(.01, .912 ** 2 - e[0] ** 2 - (e[1] + .02) ** 2)); p = c + u * .075; mid = lerp(p, e, .5); mid[2] = -.82 + math.sqrt(.914 ** 2 - mid[0] ** 2 - (mid[1] + .02) ** 2)
        rays.append(union(fcone(p, mid, .021, .017, (0, 0, 1), .75, GO), fcone(mid, e, .017, .002, (0, 0, 1), .75, GO)))
    boss = union(ell(c + A(0, 0, .008), (.088, .088, .050), None, GO), torus(c + A(0, 0, .012), .094, .011, (90, 0, 0), 180, 1, ST), ell(c + A(0, 0, .044), (.042, .042, .026), None, GL), torus(c + A(0, 0, .046), .043, .0085, (90, 0, 0), 180, 1, GO))
    riv = [ell((x, y2, -.82 + math.sqrt(.917 ** 2 - x * x - (y2 + .02) ** 2)), .0115, None, GO) for x, y2 in [(a * .965, b * .965) for a, b in out]]
    back = union(cyl((0, 0, .0), .075, .014, .014, (0, 0, 0), .003, LE), *[tube([(0, s * .075, .0), (0, s * .10, .045)], .012, ST) for s in (1, -1)], torus((0, -.17, .03), .062, .009, (0, 0, 90), 100, 1, LE) if False else None)
    m = Model('paladin_shield', bones({'root': (None, (0, 0, 0), (0, 1, 0), 1, 'gear')}), 1024, [metal('steel', .78, 1.0, 1, .32, seed=7, micro=(3, .0010, 40)), metal('gold', .60, 1, 1, .30, seed=8), M.Mat(lambda c: enamel(c), (3, .0005, 50)), leather(.34), glow('holy', .8, 1.0)], finish=gore_finish(.26, 4, low=.2, skip=(4,)), height=1.0)
    m.solid('shield', union(face, rim_, bead, union(*rays), boss, *riv, back), 'root', 3200, .0044); return m


def enamel(c):
    n = c.n(6, seed=3); f = c.n(50, seed=4); scr = sst(.74, .84, c.ns(16, (1, .25, 1), 1, 6, 3)); chip = sst(.24, .32, c.n(16, 0, 9) + c.cv * .4); t = .40 + n * .16 + light(c, .1) - (1 - c.ao) * .2
    col = ramp('indigo', t); bare = np.clip(scr * .8 + chip, 0, 1); col = mix(col, ramp('steel', .52 + f * .3), bare); return dict(col=col, rough=np.clip(.34 + n * .1 + bare * .1 + f * .1, .15, .9), metal=.25 + bare * .6)


BUILD = [paladin, hammer, shield]
