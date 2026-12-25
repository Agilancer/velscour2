"""Ruined Temple, first half of the choir. Each is one of Velscour's Dungeon Horrors in the round (docs/BESTIARY.md)."""
from .common import *


def hymn_husk():
    """dh_04_03 Hymn Husk: flayed mid-verse. Ribs open like a hymnal, head thrown back, still singing."""
    FL, BO, DK, TE, RG, HT, CL = range(7)
    L = LM(hips=(0, .90, -.02), spine=(0, 1.02, .02), chest=(0, 1.20, .08), neck=(0, 1.43, .09), head=(0, 1.57, .10), top=(0, 1.77, .02), clav=(.05, 1.39, .07), sh=(.195, 1.38, .06), el=(.36, 1.17, -.10), wr=(.50, .97, .04), fin=(.57, .82, .12),
           hip=(.09, .88, -.02), kn=(.14, .50, .13), an=(.15, .09, -.05), toe=(.18, .02, .13))
    m = Model('hymn_husk', L.skeleton({'jaw': ('head', (0, 1.585, .115), (0, 1.60, .20), .05, 'head')}, arm=.045, leg=.065, trunk=.13), 1024,
              [flesh(.56, .8, 1), bone(.66, .75, 2), dark(), bone(.74, .5, 3), rotten('wool', .42, .3, .42, .4, .6, .8, seed=4), glow('hellfire', .34, .75, 5), M.Mat(bone(.30, .9, 6).paint, (7, .002, 30))], finish=gore_finish(.30, 7, high=.1, skip=(2, 5)), height=1.8)
    t = torso(L['hips'], L['chest'], .20, FL, .85, .66, k=.05); t = union(t, mirror(tube([(.02, 1.37, .16), (.10, 1.405, .13), (.19, 1.395, .06)], [.013, .012, .015], BO)), mirror(fcone((.05, 1.36, .10), (.17, 1.37, .05), .055, .05, (0, 1, 0), .7, FL)), k=.02)
    t = sub(t, ell((0, 1.22, .205), (.108, .150, .105), (-6, 0, 0), DK), k=.02, m=DK); t = sub(t, ell((0, 1.035, .14), (.060, .06, .07), None, DK), k=.02, m=DK)
    rb = ribs((0, 1.215, .070), .158, .30, .135, 7, .0098, BO, 20, 34, (-8, 0, 0), sternum=False); ends = mirror(union(*[cone((.050 + .010 * i, 1.33 - .036 * i, .222 - .004 * i), (.026 + .012 * i, 1.336 - .036 * i, .272 - .010 * i), .0085, .0025, BO) for i in range(6)]))
    guts = tube(spline([(.02, 1.07, .13), (.055, 1.02, .165), (-.03, .985, .170), (-.055, 1.02, .155), (.02, 1.045, .175), (.03, .96, .165), (.045, .86, .155), (.02, .79, .165)], 5), .0165, FL)
    st = drips((-.09, 1.27, .16), (.09, 1.27, .16), 9, .10, .006, FL, 3)
    m.solid('trunk', union(t, rb, ends, guts, st, ell((.012, 1.215, .110), (.040, .052, .036), (0, 0, 18), HT), spine([(0, 1.40, -.045), (0, 1.22, -.060), (0, 1.02, -.085), (0, .90, -.095)], .022, BO, 10, .7)), ['hips', 'spine', 'chest', 'neck'], 3000, .005, 1.15, 10)
    h = at(head(FL, hole=DK, teeth=TE, gaunt=1, nose=0, ears=False, eyes='sunk', socket=1.2, brow=.8, lips=False, jaw=0, cheek=1), (0, 1.635, .080), (-58, 0, 0), 1.0)
    h = sub(h, at(ell((0, -.075, .10), (.034, .024, .07), None, DK), (0, 1.635, .080), (-58, 0, 0)), k=.004, m=DK)
    nk = union(tube([(0, 1.40, .07), (0, 1.50, .10), (0, 1.585, .085)], [.048, .036, .040], FL), mirror(tube([(.055, 1.395, .10), (.040, 1.50, .135), (.050, 1.60, .10)], [.012, .010, .011], FL)), *[torus((0, 1.44 + i * .022, .108 + i * .004), .022, .0055, (-14, 0, 0), 180, 1, BO) for i in range(5)], k=.012)
    tt = at(union(*[cone((x, -.052, .100 - x * x * 14), (x, -.068, .101 - x * x * 14), .0055, .003, TE) for x in np.linspace(-.027, .027, 9)]), (0, 1.635, .080), (-58, 0, 0))
    m.solid('head', union(h, nk, tt), ['head', 'neck', 'chest'], 2000, .0038, 1.5, 6, region='head')
    # the jaw hangs a hand's breadth open, held on by tendon
    J = lambda n: at(n, (0, 1.635, .080), (-58, 0, 0)); jw = union(mirror(tube([(.054, -.035, .010), (.047, -.120, .020), (.024, -.160, .085), (0, -.166, .100)], [.012, .013, .013, .015], FL)), *[cone((x, -.158 + x * x * 12, .098 - x * x * 16), (x, -.141 + x * x * 12, .100 - x * x * 16), .0052, .0028, TE) for x in np.linspace(-.025, .025, 8)],
                                                                 mirror(tube([(.056, .0, .045), (.052, -.07, .050), (.040, -.135, .055)], [.006, .004, .006], FL)), ell((0, -.140, .060), (.020, .010, .040), (-20, 0, 0), FL), k=.010)
    m.solid('jaw', J(jw), 'jaw', 620, .0034, 1.4, region='head')
    dec = lambda a, e, w: tube([lerp(e, w, .15), lerp(e, w, .6), w], [.012, .010, .012], BO)
    for s in 'LR': arm(m, L, s, FL, .046, .85, .105, CL, .55, 1.6, .95, 1.35, deco=dec, seed=3); leg(m, L, s, FL, .070, .75, .235, CL)
    skirt(m, L, RG, .93, .135, .115, .42, ((-34, 30), (110, 250)), .30, 3, .7, cz=-.02)
    m.point('mouth', 'head', (0, 1.72, .19)); return m


def black_tongue():
    """dh_04_05 Black-Tongue Chorister: a crown hammered down over the eyes, and the black thing it sings with."""
    SK, IR, TG, CL, DK, TE, ST = range(7)
    L = LM(hips=(0, .90, -.10), spine=(0, 1.02, -.05), chest=(0, 1.19, .06), neck=(0, 1.36, .20), head=(0, 1.42, .29), top=(0, 1.62, .36), clav=(.05, 1.33, .13), sh=(.185, 1.32, .12), el=(.30, 1.06, .02), wr=(.34, .80, .13), fin=(.35, .63, .18),
           hip=(.09, .88, -.10), kn=(.15, .52, .08), an=(.15, .09, -.12), toe=(.18, .02, .06), wrR=(-.36, .84, .20), finR=(-.36, .67, .27))
    T = spline([(0, 1.375, .37), (0, 1.33, .50), (.01, 1.16, .585), (.0, .94, .56), (-.03, .74, .585), (.01, .60, .69), (.07, .585, .80), (.10, .66, .87)], 5); tb = T[::5]
    ex = {'jaw': ('head', (0, 1.42, .315), (0, 1.28, .40), .05, 'head')}
    for i in range(6): ex[f'tng{i + 1}'] = (f'tng{i}' if i else 'jaw', tuple(tb[i]), tuple(tb[i + 1]), .045, 'head')
    m = Model('black_tongue', L.skeleton(ex, arm=.045, leg=.065, trunk=.13), 1024,
              [skin('pallor', .60, .7, .55, .1, 1), metal('black_steel', .72, 1.2, 1, .42, .45, 2), M.Mat(tongue_paint, (2, .003, 30)), rotten('bone', .56, .5, .75, .35, .5, .55, border=None, stripe='blood', seed=3), dark(), bone(.60, .9, 4), rotten('blood', .50, .2, .8, .3, .3, .5, border='gold', seed=6)], finish=ink_run, height=1.7)
    t = torso(L['hips'], L['chest'], .195, SK, .8, .68, k=.055); t = union(t, at(ribs((0, 0, 0), .150, .28, .128, 7, .0085, SK, 22, 40, sternum=False), (0, 1.18, .055), (28, 0, 0)), mirror(tube([(.02, 1.325, .215), (.10, 1.345, .18), (.18, 1.33, .125)], .013, SK)), k=.018)
    m.solid('trunk', union(t, spine([(0, 1.36, .115), (0, 1.27, -.015), (0, 1.10, -.135), (0, .93, -.215)], .021, SK, 11, 1.0), k=.012), ['hips', 'spine', 'chest', 'neck'], 1900, .0055, 1.0, 10)
    hr = (26, 0, 0); hc = (0, 1.475, .335); h = head(SK, hole=DK, teeth=TE, gaunt=.95, nose=.7, eyes='none', socket=1.0, brow=.3, lips=False, jaw=0); h = sub(h, ell((0, -.088, .088), (.037, .032, .075), None, DK), box((0, -.13, .06), (.08, .045, .08), None, .01, SK), k=.006, m=DK)
    band = union(sub(cyl((0, .036, -.012), .026, .103, .108, None, .003, IR), cyl((0, .036, -.012), .05, .094, .099, None, 0, IR)), *[ell((math.sin(a) * .105, .036, math.cos(a) * .105 - .012), .009, None, IR) for a in np.linspace(0, 6.283, 12, endpoint=False)])
    spk = at(polar(union(tube([(0, 0, .104), (0, .06, .112), (0, .150, .096)], [.010, .008, .0012], IR), cone((0, .045, .108), (0, .062, .135), .006, .001, IR)), 9), (0, .050, -.012))
    nails = mirror(union(cone((.030, .020, .150), (.030, .014, .085), .0055, .0045, IR), ell((.030, .021, .152), (.012, .012, .006), None, IR)))     # through the eyes
    up = union(*[cone((x, -.050, .100 - x * x * 14), (x * 1.02, -.072, .103 - x * x * 14), .0060, .0018, TE) for x in np.linspace(-.029, .029, 9)])
    nk = union(tube([(0, 1.30, .10), (0, 1.38, .21), (0, 1.43, .29)], [.062, .050, .052], SK), mirror(cone((.05, 1.31, .15), (.045, 1.43, .29), .013, .012, SK)), k=.02)
    m.solid('head', union(at(union(h, band, spk, nails, up), hc, hr), nk), ['head', 'neck', 'chest'], 2700, .0038, 1.45, 5, region='head')
    jw = at(union(mirror(tube([(.058, -.030, .006), (.056, -.105, .024), (.030, -.150, .085), (0, -.158, .102)], [.015, .015, .015, .017], SK)), fcone((0, -.130, .03), (0, -.146, .075), .045, .028, (0, 1, 0), .4, SK), *[cone((x, -.148 + x * x * 12, .100 - x * x * 16), (x, -.122 + x * x * 12, .104 - x * x * 16), .0056, .0016, TE) for x in np.linspace(-.027, .027, 8)],
                  mirror(tube([(.060, -.01, .046), (.060, -.07, .052), (.048, -.125, .055)], [.010, .005, .008], SK)), k=.010), hc, hr); m.solid('jaw', jw, 'jaw', 700, .0036, 1.4, region='head')
    tg = union(tube(T, lambda u: .046 * (1 - .55 * u) * (1 + .18 * math.sin(u * 40)) + .004, TG, k=.02), *[ell(T[i] + A(.022 * (1 if i % 2 else -1), 0, .030) * (1 - i / 45), .011 * (1 - i / 60), None, TG) for i in range(4, 32, 2)], k=.012); tip = T[-1]; tg = union(tg, tube([tip, tip + A(.03, .035, .05), tip + A(.075, .06, .06)], [.02, .012, .002], TG), tube([tip, tip + A(.0, .05, .045), tip + A(-.03, .10, .06)], [.02, .012, .002], TG), drips(T[8], T[18], 7, .11, .0055, TG, 2), k=.01)
    m.solid('tongue', tg, ['jaw'] + [f'tng{i + 1}' for i in range(6)], 1500, .0055, 1.1, 7, region='head')
    for s in 'LR': arm(m, L, s, SK, .043, .95, .105, TE, .6, 1.3, .55, 1.3, seed=5); leg(m, L, s, SK, .066, .9, .23, None)
    skirt(m, L, CL, .96, .150, .130, .62, ((-60, -8), (8, 60), (66, 130), (-130, -66), (136, 224)), .30, 5, .8, cz=-.08, ny=11)
    m.sheet('cowl', drape(25, 9, (0, 1.36, .10), (.205, .090, .155), 24, 336, .20, .52, .45, .020, 6, 9, .10), lambda u, v: {'chest': 1 - v * .5, 'arm' + ('L' if u < .5 else 'R'): v * .5}, CL, .007, .9, .4)
    m.sheet('stole', rag(5, 12, lambda u: ((u - .5) * .10, 1.27, .222), .78, .1, .008, 1, 4, lean=(0, 0, -.10)), lambda u, v: {'chest': max(0, 1 - v * 2.2), 'hips': min(1, v * 2.2)}, ST, .006, .9, .4)
    m.point('mouth', 'jaw', (0, 1.36, .42)); m.point('tip', 'tng6', tuple(tip)); return m


def tongue_paint(c):
    n = c.n(14, seed=2); f = c.n(70, seed=3); t = .30 + n * .3 + light(c, .3) + c.cv * .2; col = ramp('ink', t + .2) * 1.1; v = sst(.55, .75, c.n(16, 1, 4)); col = mix(col, ramp('arcane', .22) * .6 + ramp('blood', .3) * .5, v * .6); return dict(col=col, rough=np.clip(.16 + f * .2 + n * .08, .06, .6), metal=0)


def ink_run(c):
    """Whatever the tongue is, it leaks: black down the chin, the chest, the hands."""
    gore_finish(.24, 3, skip=(2, 4))(c); n = noise_points(c.P * [1, .16, 1], 0, 16, 4, 4); d = np.linalg.norm((c.P - [0, 1.22, .30]) * [1.5, .75, 1], axis=1); k = sst(.10, .34, n * .9 + .62 - d * 1.7) * np.where(np.isin(c.mat, (1, 2, 4)), 0, 1)
    c.col[:] = c.col * (1 - .93 * k[:, None]) + np.array([.018, .012, .026]) * .93 * k[:, None]; c.rough[:] = c.rough * (1 - k) + np.where(np.isin(c.mat, (3, 6)), .55, .16) * k


def mandible_chanter():
    """dh_01_03 Mandible Chanter: the choir took his head and left the part that carries. Bells at the belt, a trap for a throat."""
    SK, BO, FL, DK, BR, CL, TH, LE = range(8)
    L = LM(hips=(0, .96, -.03), spine=(0, 1.08, -.02), chest=(0, 1.27, -.01), neck=(0, 1.50, .02), head=(0, 1.62, .0), top=(0, 2.02, .10), clav=(.05, 1.44, 0), sh=(.205, 1.43, -.01), el=(.36, 1.22, .05), wr=(.47, 1.12, .26), fin=(.51, 1.12, .42),
           hip=(.095, .93, -.03), kn=(.14, .52, .06), an=(.15, .09, -.05), toe=(.18, .02, .13), elR=(-.35, 1.17, -.05), wrR=(-.44, .94, .06), finR=(-.47, .78, .10))
    ex = {'jaw': ('neck', (0, 1.60, -.02), (0, 1.60, .28), .08, 'head')}
    for i, a in enumerate((-52, -18, 18, 52)): p = (math.sin(math.radians(a)) * .175, .955, math.cos(math.radians(a)) * .145 - .03); ex[f'bell{i + 1}'] = ('hips', p, (p[0], .80, p[2]), .05, 'torso')
    m = Model('mandible_chanter', L.skeleton(ex, arm=.05, leg=.07, trunk=.14, headr=.16), 1024,
              [skin('pallor', .58, .6, .6, .1, 1), bone(.64, .8, 2), flesh(.54, .95, 3, .2), dark(), metal('verdigris', .55, 1.1, 1, .45, .4, 4), rotten('wool', .40, .5, .8, .3, .5, .7, stripe=None, border='blood', seed=5), glow('hellfire', .40, .9, 6, .4), leather(.36)], finish=gore_finish(.34, 8, high=.45, skip=(3, 6)), height=2.0)
    t = torso(L['hips'], L['chest'], .205, SK, .6, .66, k=.055); t = union(t, ribs((0, 1.25, -.005), .152, .28, .128, 7, .0085, SK, 22, 40, sternum=False), k=.016)
    collar = union(*[tube(spline([(math.sin(a) * .06, 1.56, math.cos(a) * .06), (math.sin(a) * .12, 1.47, math.cos(a) * .10), (math.sin(a) * (.19 + .03 * math.sin(a * 5)), 1.39 - .03 * math.cos(a * 3), math.cos(a) * .14)], 4), [.020, .013, .003], FL) for a in np.linspace(0, 6.283, 14, endpoint=False)], k=.02)
    m.solid('trunk', union(t, collar, spine([(0, 1.46, -.10), (0, 1.27, -.145), (0, 1.06, -.13), (0, .95, -.13)], .021, BO, 9, 1.1)), ['hips', 'spine', 'chest', 'neck'], 2300, .0055, 1.0, 10)

    def half(up, n=15):
        """One jaw of the trap: a horseshoe of bone in the xz plane (hinge at the back), fangs along it."""
        w, d = .165, .30; arc = [(math.sin(a) * w, 0, math.cos(a) * d * .55 + .10) for a in np.radians(np.linspace(-128, 128, 19))]; sg = 1 if up else -1
        b = tube(spline(arc, 2), lambda u: .026 + .010 * math.sin(u * math.pi), BO, k=.01); fl = tube(spline([(x * .90, sg * .016, z * .96) for x, _, z in arc], 2), .021, FL)
        out = [b, fl]; rs = np.random.RandomState(3 + up)
        for i in range(n):
            a = math.radians(-112 + 224 * i / (n - 1)); p = A(math.sin(a) * w * .97, 0, math.cos(a) * d * .55 + .10); l = (.115 if i % 2 == up % 2 else .070) * rs.uniform(.8, 1.2); o = A(math.sin(a), 0, math.cos(a)); q = p - A(0, sg * l * .55, 0) + o * .006; e = p - A(0, sg * l, 0) - o * .020; out.append(tube([p + A(0, sg * .01, 0), p, q, e], [.012, .0135, .0095, .0012], BO, k=.004))
        ridge = [tube([A(math.sin(a) * w * 1.02, sg * .012, math.cos(a) * d * .56 + .10), A(math.sin(a) * w * 1.12, sg * .07, math.cos(a) * d * .62 + .10), A(math.sin(a) * w * 1.05, sg * .125, math.cos(a) * d * .60 + .08)], [.017, .011, .002], BO) for a in np.radians(np.linspace(-95, 95, 8))] if up else []
        pal = sub(ell((0, sg * .012, .10), (w * .98, .115 if up else .060, d * .56), None, FL), ell((0, -sg * .018, .11), (w * .84, .100 if up else .048, d * .47), None, FL), k=.01); pal = inter(pal, plane((0, -sg, 0), .012), k=.01)
        if up: pal = sub(pal, *[torus((0, .02, z), w * .80, .006, (90, 0, 0), 180, 1, FL) for z in (.0, .05, .10, .15, .20)], k=.008)
        return union(union(b, fl, pal, k=.02), *out[2:], *ridge, k=.006)
    up = at(half(1), (0, 1.625, -.05), (-54, 0, 0), 1.24); lo = at(half(0), (0, 1.595, -.04), (14, 0, 0), 1.24)
    hinge = mirror(union(ell((.180, 1.63, -.050), (.036, .054, .048), None, BO), torus((.186, 1.63, -.050), .026, .008, (0, 0, 90), 180, 1, BO))); throat = union(ell((0, 1.60, .03), (.085, .055, .085), None, TH), tube([(0, 1.42, .0), (0, 1.55, .0), (0, 1.62, .01)], [.085, .070, .090], FL), k=.02)
    str_ = mirror(union(*[tube(spline([(.10 - i * .03, 1.86 - i * .03, .06 + i * .05), (.11 - i * .03, 1.76, .12 + i * .05), (.10 - i * .035, 1.61, .14 + i * .05)], 4), [.007, .0028, .006], FL) for i in range(3)]))
    m.solid('upper', union(up, hinge, throat), ['head', 'neck'], 3200, .0045, 1.35, 5, region='head'); m.solid('lower', lo, 'jaw', 1900, .0045, 1.3, region='head'); m.solid('spit', str_, ['head', 'jaw'], 360, .0036, .7, 14, region='head')
    belt = at(union(cyl((0, 0, 0), .024, .160, .160, None, .008, LE), *[torus((math.sin(a) * .162, -.012, math.cos(a) * .162), .012, .0035, (0, math.degrees(a), 0), 180, 1, BR) for a in np.radians((-52, -18, 18, 52))]), (0, .975, -.03), np.diag([1, 1, .82])); m.solid('belt', belt, 'hips', 420, .005, .7)
    for i in range(4): p = A(*ex[f'bell{i + 1}'][1]); b = union(bell(p - A(0, .150, 0), .105, .047, BR, DK), tube([p, p - A(0, .045, 0)], .0035, LE)); m.solid(f'bell{i + 1}', b, f'bell{i + 1}', 420, .0036, .9)
    for s in 'LR': arm(m, L, s, SK, .048, .7, .110, BO, .30 if s == 'L' else .55, 1.5, .5, 1.25, palm=(0, 1, .1) if s == 'L' else None, seed=7); leg(m, L, s, SK, .070, .7, .24, None)
    skirt(m, L, CL, 1.0, .165, .140, .74, ((-24, 24), (30, 84), (-84, -30), (90, 178), (-178, -90)), .30, 11, .8, ny=11, cz=-.03); m.point('mouth', 'head', (0, 1.70, .18)); return m


def wax_priest():
    """dh_04_04 Wax-Vestment Priest: he has been the candle at this altar for a very long time."""
    WX, FM, CL, GO, DK, BR, HW = range(7)
    L = LM(hips=(0, .62, -.05), spine=(0, .80, -.04), chest=(0, 1.02, .02), neck=(0, 1.20, .17), head=(0, 1.24, .26), top=(0, 1.42, .36), clav=(.08, 1.14, .08), sh=(.24, 1.12, .08), el=(.37, .92, .18), wr=(.32, .80, .40), fin=(.28, .78, .54),
           hip=(.12, .55, -.05), kn=(.15, .32, .04), an=(.16, .08, -.05), toe=(.18, .02, .10), elR=(-.42, .98, .16), wrR=(-.44, .96, .38), finR=(-.43, .97, .50))
    C = [((.00, 1.24, -.04), .20, .036), ((.11, 1.20, -.02), .13, .030), ((-.12, 1.21, .00), .16, .032), ((.05, 1.13, -.18), .13, .028), ((-.07, 1.11, -.19), .17, .030), ((.20, 1.10, -.05), .11, .026), ((-.21, 1.10, -.04), .09, .026), ((.01, .98, -.28), .10, .026), ((.15, .98, -.20), .09, .023), ((-.16, .97, -.21), .12, .024), ((.0, 1.33, .19), .075, .020), ((.055, 1.315, .20), .05, .017), ((-.05, 1.32, .21), .045, .016)]
    m = Model('wax_priest', L.skeleton({'jaw': ('head', (0, 1.245, .29), (0, 1.18, .35), .05, 'head'), 'hem': ('hips', (0, .40, -.02), (0, .05, 0), .3, 'torso')}, arm=.07, leg=.08, trunk=.22), 1024,
              [M.Mat(wax_paint, (9, .0045, 22)), glow('hellfire', .86, 1.0, 1), brocade(), metal('gold', .50, 1, 1.2, .38, .3, 2), dark(), metal('verdigris', .5, 1.1, 1, .45, .4, 3), wax(4, .0)], finish=gore_finish(.12, 5, low=.4, skip=(1, 4)), height=1.55)
    mound = union(ell((0, .98, -.03), (.265, .24, .235), None, WX), ell((0, 1.10, -.02), (.21, .15, .17), None, WX), ell((0, .74, -.05), (.27, .26, .25), None, WX), mirror(ell((.19, 1.08, .04), (.12, .10, .12), None, WX)), ell((0, 1.13, .12), (.12, .10, .12), None, WX), ell((.05, .90, .10), (.22, .22, .16), None, WX), ell((-.08, .80, .12), (.17, .20, .15), None, WX), k=.12)
    mound = noise(union(mound, *[drips((math.sin(a) * .20, 1.17, math.cos(a) * .17 - .02), (math.sin(a + .5) * .21, 1.15, math.cos(a + .5) * .18 - .02), 3, .55, .034, WX, int(a * 13) + 40) for a in np.linspace(-1.9, 1.9, 9)], k=.03), .030, 5.5)
    dr = union(*[drips((math.sin(a) * .235, 1.02 + .06 * math.sin(a * 3), math.cos(a) * .215 - .03), (math.sin(a + .42) * .235, 1.02 + .06 * math.sin(a * 3 + 1.2), math.cos(a + .42) * .215 - .03), 4, .42, .019, WX, int(a * 10)) for a in np.linspace(0, 6.283, 15, endpoint=False)], k=.02)
    pool = [union(tube([(0, h - .012, 0), (0, h + .002, 0)], [r * 1.25, r * 1.05], WX), k=0) for _, h, r in C]
    cn = [candle(p, h, r, WX, DK, (math.sin(i * 2.1) * .018, math.cos(i * 1.7) * .014)) for i, (p, h, r) in enumerate(C)]
    fl = [union(ell(A(*tp) + A(0, r * .85, 0), (r * .42, r * 1.05, r * .42), None, FM), cone(A(*tp) + A(0, r * 1.2, 0), A(*tp) + A(.002, r * 2.9, 0), r * .30, r * .04, FM), k=.01) for (_, tp), (_, _, r) in zip(cn, C)]
    cd = union(*[c for c, _ in cn[:10]], *[drips(A(*p) + A(-r, h * .9, r * .5), A(*p) + A(r, h * .9, r * .8), 3, h * .8, r * .26, WX, i) for i, (p, h, r) in enumerate(C[:10])], k=.02)
    m.solid('mound', union(mound, dr, cd, k=.02), ['hips', 'spine', 'chest'], 3600, .0065, 1.0, 14); m.solid('flames', union(*fl[:10]), 'chest', 900, .0045, .6, ao=False); m.solid('brow', union(*fl[10:]), 'head', 240, .0036, .6, ao=False, region='head')
    f = head(WX, hole=DK, teeth=WX, gaunt=.9, nose=.7, eyes='sunk', socket=1.35, brow=.2, ears=False, lips=False, jaw=22); hood = union(ell((0, .035, -.045), (.120, .125, .125), None, WX), drips((-.09, .06, .070), (.09, .06, .070), 8, .15, .011, WX, 5), drips((-.04, .045, .105), (.04, .045, .105), 4, .09, .008, WX, 9), k=.025)
    m.solid('head', union(at(union(f, hood, k=.022), (0, 1.275, .285), (22, 0, 0), 1.05), tube([(0, 1.12, .10), (0, 1.22, .22)], [.11, .09], WX), *[c for c, _ in cn[10:]], k=.02), ['head', 'neck'], 2300, .0042, 1.4, 5, region='head')
    for s in 'LR': arm(m, L, s, WX, .066, .35, .115, None, .35 if s == 'L' else 1.25, 1.2, .5, 1.1, palm=(0, .4, -1) if False else ((-.3, .8, .2) if s == 'L' else (1, 0, 0)), seed=9, k=.05, deco=lambda a, e, w: union(drips(lerp(a, e, .1) - A(0, .03, 0), lerp(e, w, .9) - A(0, .02, 0), 11, .24, .013, WX, 4)), tris=(1000, 700))
    # the vestment under the wax, and the pool it stands in
    bell_ = lathe((0, 0, -.03), [(0, .02), (.36, .02), (.345, .10), (.30, .30), (.27, .55), (.24, .75), (0, .75)], None, .006, CL); bell_ = sub(bell_, *[fcone((math.sin(a) * .385, .0, math.cos(a) * .385 - .03), (math.sin(a) * .29, .70, math.cos(a) * .29 - .03), .034, .010, (math.cos(a), 0, -math.sin(a)), .6, CL) for a in np.linspace(.2, 6.48, 15, endpoint=False)], k=.03)
    bell_ = union(bell_, torus((0, .055, -.03), .352, .012, None, 180, 1, GO), torus((0, .10, -.03), .343, .006, None, 180, 1, GO)); pud = noise(ell((0, .005, -.02), (.46, .030, .43), None, HW), .03, 4.5); pud = inter(pud, plane((0, -1, 0), 0), k=.004)
    low = union(*[drips((math.sin(a) * .262, .74, math.cos(a) * .262 - .03), (math.sin(a + .5) * .262, .73, math.cos(a + .5) * .262 - .03), 4, .34, .026, WX, int(a * 7) + 3) for a in (-.4, .5, 1.5, 2.6, 3.7, 4.7)], k=.02); m.solid('robe', union(bell_, union(pud, low, k=.03)), ['hips', 'hem'], 2600, .0075, .9, 12)
    g = L.g('wr', 'R') + A(.02, 0, .085); sx = g[0]; sz = g[2]; stf = union(cyl((sx, .86, sz), .83, .014, .014, None, .002, BR), noise(cyl((sx, .95, sz), .12, .019, .019, None, .003, DK), .002, 60), torus((sx, 1.86, sz), .115, .0115, (90, 90, 0), 180, 1, GO), torus((sx, 1.86, sz), .070, .006, (90, 90, 0), 180, 1, GO), box((sx, 1.86, sz), (.008, .160, .010), None, .002, GO), box((sx, 1.86, sz), (.008, .010, .160), None, .002, GO), *[ell((sx, 1.86 + math.sin(a) * .16, sz + math.cos(a) * .16), .017, None, GO) for a in (0, 1.571, 3.142, 4.712)], lathe((sx, 1.66, sz), [(0, 0), (.018, 0), (.032, .03), (.020, .06), (0, .06)], None, .002, GO), ell((sx, 1.86, sz), (.030, .038, .030), None, FM))
    m.solid('staff', stf, 'handR', 1700, .0045, .9, region='gear'); m.point('mouth', 'head', (0, 1.25, .42)); m.point('staff', 'handR', (sx, 1.86, sz)); m.point('candles', 'chest', (0, 1.42, -.05)); return m


def wax_paint(c):
    n = c.n(9, seed=1); t = .60 + n * .18 + light(c, .30) + c.cvb * .16 - (1 - c.ao) * .34; col = ramp('wax', t); soot = sst(.18, .5, c.n(7, 0, 4) + (.75 - c.h) * .5 - .1); col = mix(col, ramp('leather', .26 + n * .1), soot * .55)
    b = sst(.62, .95, c.P[:, 1] / 1.55 + n * .1) * sst(.2, .8, c.ao); return dict(col=col, rough=np.clip(.34 + n * .2 + soot * .3, .12, .9), metal=0, emis=ramp('hellfire', .52) * (b * .20)[:, None])


def brocade():
    def f(c):
        a = np.arctan2(c.P[:, 0], c.P[:, 2] + .03) * .34; y = c.P[:, 1]; p = .085; u = ((a / p + .5 * (np.round(y / p) % 2)) % 1) - .5; v = ((y / p) % 1) - .5; r = np.hypot(u, v); th = np.arctan2(v, u); q = r < .30 + .10 * np.cos(th * 4); q &= ~((r > .15) & (r < .19)); n = c.n(7, seed=2); t = .36 + n * .25 + light(c, .2) - (1 - c.ao) * .3
        col = np.where(q[:, None], ramp('gold', t + .08), ramp('verdigris', t)); d = sst(.0, .5, .3 - y + n * .3); return dict(col=mix(col, ramp('ink', .9), d * .6), rough=.8 - q * .25, metal=q * .35 * (1 - d))
    return M.Mat(f, (4, .0008, 180))


def bell_acolyte():
    """dh_04_06 Bell-Rib Acolyte: they needed a belfry and he had ribs to spare."""
    SK, BO, BR, HR, CL, DK, WD, IR, FL = range(9)
    L = LM(hips=(0, .92, -.20), spine=(0, 1.04, -.12), chest=(0, 1.16, .06), neck=(0, 1.13, .29), head=(0, 1.08, .37), top=(0, 1.04, .57), clav=(.06, 1.16, .17), sh=(.205, 1.13, .17), el=(.30, .86, .16), wr=(.24, .64, .33), fin=(.20, .52, .43),
           hip=(.10, .89, -.20), kn=(.17, .52, .04), an=(.17, .09, -.16), toe=(.20, .02, .02), elR=(-.31, .88, .20), wrR=(-.20, .72, .42), finR=(-.14, .63, .54))
    hang = [(-.21, 1.47, .02), (.21, 1.47, .02), (-.215, 1.42, -.15), (.215, 1.42, -.15), (0, 1.60, .06), (0, 1.53, -.17)]; size = [(.185, .090), (.185, .090), (.150, .076), (.150, .076), (.250, .125), (.190, .094)]
    ex = {f'bell{i + 1}': ('chest', p, (p[0], p[1] - .15, p[2]), .06, 'torso') for i, p in enumerate(hang)}; ex['hair1'] = ('head', (0, 1.12, .46), (0, .90, .50), .06, 'head'); ex['hair2'] = ('hair1', (0, .88, .50), (0, .62, .50), .06, 'head')
    m = Model('bell_acolyte', L.skeleton(ex, arm=.052, leg=.075, trunk=.15), 1024,
              [skin('pallor', .56, .6, .7, .1, 1), bone(.62, .8, 2), metal('verdigris', .62, 1.2, .9, .40, .35, 3), hairsheet(5), rotten('wool', .44, .5, .55, .35, .6, .7, border='blood', seed=6), dark(), wood(.42, 7), metal('black_steel', .7, 1.2, 1, .42, .5, 8), flesh(.52, .8, 9)], finish=gore_finish(.36, 10, high=.2, skip=(5,)), height=1.65)
    t = torso((0, .92, -.20), (0, 1.15, .06), .20, SK, .7, .66, k=.055); t = union(t, mirror(fcone((.08, 1.19, .12), (.19, 1.14, .16), .07, .065, (0, 1, 0), .8, SK)), k=.04); wound = union(ell((0, 1.275, .03), (.075, .045, .20), (-14, 0, 0), FL)); t = sub(t, ell((0, 1.30, .02), (.055, .05, .19), (-14, 0, 0), FL), k=.02, m=FL)
    arches = []
    for i, z in enumerate((.13, .02, -.08, -.18)):
        w = (.235, .255, .245, .20)[i]; yb = 1.24 - i * .030; h = (.33, .36, .32, .25)[i]
        arches.append(mirror(tube(spline([(.03, yb, z), (w * .75, yb + h * .30, z - .02), (w, yb + h * .72, z - .035), (w * .55, yb + h * 1.03, z - .045), (.0, yb + h * 1.12, z - .05)], 4), lambda u: .0165 - .004 * u, BO, k=.006))); arches.append(union(ell((0, yb + h * 1.13, z - .05), (.026, .020, .022), None, BO), cone((0, yb + h * 1.13, z - .05), (0, yb + h * 1.30, z - .085), .015, .002, BO)))
    beam = tube([(0, 1.62, .10), (0, 1.63, .0), (0, 1.555, -.12), (0, 1.47, -.25)], .013, BO); rag_ = union(*[torus(A(*p) + A(0, .010, 0), .012, .004, (90, 0, 0), 180, 1, IR) for p in hang], *[tube([A(*p) + A(0, .02, 0), A(p[0] * .97, p[1] + .055, p[2])], .004, IR) for p in hang[:4]])
    m.solid('trunk', union(t, wound, union(*arches, beam), rag_, spine([(0, 1.235, .20), (0, 1.27, .06), (0, 1.19, -.12), (0, 1.02, -.29)], .023, BO, 11, .5)), ['hips', 'spine', 'chest'], 3900, .0055, 1.05, 10)
    for i, (p, (h, r)) in enumerate(zip(hang, size)): m.solid(f'bell{i + 1}', bell(A(*p) - A(0, h * 1.18, 0), h, r, BR, DK), f'bell{i + 1}', 560, .0042, 1.0)
    f = at(head(SK, hole=DK, teeth=BO, gaunt=.9, nose=.9, eyes='sunk', socket=1.1, jaw=26, lips=False), (0, 1.075, .43), (62, 0, 0), 1.04); nk = union(tube([(0, 1.17, .16), (0, 1.13, .28), (0, 1.09, .38)], [.070, .056, .056], SK), *[ell((0, 1.215 - .028 * i, .20 + .045 * i), .019, None, SK) for i in range(4)], k=.02); cap = at(ell((0, .042, -.024), (.084, .090, .106), None, HR), (0, 1.075, .43), (62, 0, 0), 1.04)
    m.solid('head', union(union(f, inter(cap, plane((0, 0, 1), .50), k=.01), k=.008), nk), ['head', 'neck', 'chest'], 1900, .004, 1.3, 5, region='head')
    for i, a in enumerate((-70, -25, 20, 65)):
        top = lambda u, a=a: (math.sin(math.radians(a + (u - .5) * 52)) * .088, 1.13, .475 + math.cos(math.radians(a + (u - .5) * 52)) * .085); m.sheet(f'hair{i}', rag(5, 10, top, .50 + .08 * math.sin(i * 3), .10, .012, 1.5, 20 + i, .0, lean=(0, 0, -.03)), chain_w(['head', 'hair1', 'hair2']), HR, .004, .8, .5, region='head')
    for s in 'LR': arm(m, L, s, SK, .052, .65, .108, BO, 1.2, 1.0, .3, 1.05, palm=(-.35, -.3, .35) if s == 'L' else (.5, .3, .1), seed=11); leg(m, L, s, SK, .076, .65, .245, None)
    skirt(m, L, CL, .97, .165, .150, .52, ((-40, 34), (44, 120), (-120, -50), (128, 232)), .30, 13, .8, cz=-.19)
    a, b = A(-.42, .92, .33), A(.10, .36, .60); d = unit(b - a); R = aim(d); hd = b + d * .02; mal = union(noise(tube([a - d * .1, b], .017, WD), .002, 40), cyl(hd, .155, .088, .088, aim(np.cross(d, (1, .2, .5))), .012, WD), *[torus(hd + unit(np.cross(d, (1, .2, .5))) * q, .089, .011, aim(np.cross(d, (1, .2, .5))), 180, 1, IR) for q in (-.12, .12)], *[torus(lerp(a, b, q), .019, .005, R, 180, 1, IR) for q in (.05, .8, .9)])
    m.solid('mallet', mal, 'handR', 900, .0055, .8, region='gear'); m.point('mallet', 'handR', tuple(hd)); m.point('bells', 'chest', (0, 1.45, -.05)); return m


def hairsheet(seed=0, W=.09, L=.5):
    """Wet black hair: strands to the scalp, parted into rats' tails at the ends."""
    def f(c):
        P = np.column_stack([c.su * 9 + seed * 3, c.sv * .55, np.full_like(c.su, seed * 1.3)]); s = noise_points(P, 0, 5.5, seed, 3) * 1.4; q = noise_points(P, 0, 1.6, seed + 2, 2) * 1.6; th = -.42 + c.sv ** 1.2 * .80 + np.abs(c.su - .5) * (.25 + c.sv) * .9; sheet = (c.su != 0) | (c.sv != 0)
        return dict(col=ramp('ink', .55 + s * .5 + light(c, .2)) * 1.25, rough=np.clip(.36 + s * .3, .2, .8), metal=0, alpha=np.where(sheet & (s * .55 + q * .6 < th), 0, 1), height=s * .002)
    return M.Mat(f, (7, .004, 60))


BUILD = [hymn_husk, black_tongue, mandible_chanter, wax_priest, bell_acolyte]
