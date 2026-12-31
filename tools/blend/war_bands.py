"""What the war bands carry about with them: goblins, kobolds, goat-men. Most of it was somebody else's last week. The bodies: tools/borrow/bandbook.py; the props go to tools/borrow/props/."""
from quickplace import *
from atelier import *
C, S_ = np.cos, np.sin; TURN = 2 * math.pi
def hoop(r, y, w, n=20, k=5, z=1.): return tube([(r * S_(a), y, r * z * C(a)) for a in np.linspace(0, TURN, n + 1)], w, k, cap=False)
def rod(a, b, w, k=6): return tube([a, b], w, k)
def box(q): x, y, z = (v / 2 for v in q); V = np.array([(i, j, k) for i in (-x, x) for j in (-y, y) for k in (-z, z)]); return V, np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)])

@thing('band_loot')
def _(g):
    """A sack as big as the thief. The farm is in it."""
    K = g.st('sack#4d412c'); M = g.st('brass#8a6a30'); P = g.st('blackiron#2c2c30'); R = g.st('rope#8a744c'); W = g.st('oak#5a4228')
    g.add(tube([(0, .02, 0), (0, .06, 0), (.01, .22, -.01), (0, .42, 0), (.01, .56, .01), (0, .64, 0), (.02, .72, .01)], [.12, .25, .33, .29, .19, .10, .15], 20, shape=lambda a, i: 1 + (.035 * S_(3 * a + i) + .03 * S_(7 * a + 1) if i < 4 else .10 * C(9 * a))), K); g.add(hoop(.105, .64, .016), R)
    for x, y, z, l in ((.13, .60, .05, .30), (-.10, .62, .06, .24)): g.add(tube([(x * .5, y, z), (x, y + l * .7, z), (x * 1.05, y + l, z)], [.014, .012, .010], 6), M); g.add(hoop(.045, 0, .010, 8), M, at=(x * 1.05, y + l, z))          # two candlesticks out of the chapel
    g.add(tube([(-.05, .66, -.10), (-.16, .88, -.14)], [.012, .012], 5), P); g.add(tube([(-.16, .88, -.14), (-.165, .90, -.15), (-.18, .93, -.165)], [.02, .10, .115], 12), P)                                            # and the pan
    g.add(tube([(.05, .62, -.10), (.09, .96, -.16)], [.018, .016], 5), W); g.add(tube([(.09, .96, -.16), (.10, 1.02, -.17), (.11, 1.06, -.175)], [.03, .055, .02], 7), W)                                             # and the spoon
    g.add(tube([(.27, .30, .10), (.33, .32, .13), (.36, .22, .14)], [.03, .05, .02], 6), K)

@thing('band_door')
def _(g):
    """A house door. The knocker still works."""
    W = g.st('board#463828'); D = g.st('beam#33271a'); K = g.st('blackiron#34343a'); R = g.st('rust#6e3a1c'); r0 = np.random.default_rng(6)
    for i, x in enumerate((-.30, -.18, -.06, .06, .18, .30)): a, b = r0.random() * .05, 1.22 - r0.random() * .09 - (.12 if i == 5 else 0); g.add(box((.112, b - a, .040)), W, at=(x, (a + b) / 2, r0.random() * .008))
    for y in (.24, .62, .98): g.add(box((.70, .085, .030)), D, at=(0, y, -.036))
    for y in (.24, .98): g.add(box((.52, .055, .014)), K, at=(-.09, y, .028)); g.add(tube([(.17, y, .03), (.24, y, .03), (.27, y + .03, .03)], [.028, .02, .004], 6), K)
    g.add(tube([(0, .70, .03), (0, .70, .055)], [.055, .04], 9), R); g.add(tube([(.07 * S_(a), .63 + .07 * C(a), .065) for a in np.linspace(0, TURN, 13)], .013, 5, cap=False), R)                                              # knock, knock
    for x, y in ((-.24, .24), (-.05, .24), (.11, .24), (-.24, .98), (-.05, .98), (.11, .98)): g.add(tube([(x, y, .03), (x, y, .046)], [.018, .008], 6), K)
    g.add(tube([(-.12, .62, -.05), (-.12, .66, -.10), (.0, .67, -.115), (.12, .66, -.10), (.12, .62, -.05)], .016, 5), g.st('hide#4a3220'))

@thing('band_hatch')
def _(g):
    """A cellar door, with what was behind it still on it."""
    W = g.st('board#3c3d34'); D = g.st('beam#2b2a22'); K = g.st('blackiron#34343a'); R = g.st('rust#6e3a1c'); r0 = np.random.default_rng(6)
    for i, x in enumerate((-.30, -.18, -.06, .06, .18, .30)): a, b = r0.random() * .05, 1.22 - r0.random() * .09 - (.12 if i == 5 else 0); g.add(box((.112, b - a, .040)), W, at=(x, (a + b) / 2, r0.random() * .008))
    for y in (.24, .62, .98): g.add(box((.70, .085, .030)), D, at=(0, y, -.036))
    for sg in (-1, 1): g.add(tube([(sg * .31, .16, .034), (0, .61, .036), (-sg * .31, 1.06, .034)], [.034, .034, .034], 4, flat=.4), K)
    for y in (.24, .98): g.add(box((.52, .055, .014)), K, at=(-.09, y, .028)); g.add(tube([(.17, y, .03), (.24, y, .03), (.27, y + .03, .03)], [.028, .02, .004], 6), K)
    g.add(tube([(0, .70, .03), (0, .70, .055)], [.055, .04], 9), R); g.add(tube([(.07 * S_(a), .63 + .07 * C(a), .065) for a in np.linspace(0, TURN, 13)], .013, 5, cap=False), R)                                              # knock, knock
    for x, y in ((-.24, .24), (-.05, .24), (.11, .24), (-.24, .98), (-.05, .98), (.11, .98)): g.add(tube([(x, y, .03), (x, y, .046)], [.018, .008], 6), K)
    g.add(tube([(-.12, .62, -.05), (-.12, .66, -.10), (.0, .67, -.115), (.12, .66, -.10), (.12, .62, -.05)], .016, 5), g.st('hide#4a3220'))

@thing('band_banner')
def _(g):
    """A pole, a bedsheet, and what they have painted on it."""
    A = g.st('pole#5e4a30'); K = g.st('cloth#5c1d16'); B = g.st('bone#b9ab8c'); R = g.st('rope#8a744c'); n = 9
    g.add(tube([(0, 0, 0), (.02, .8, 0), (0, 1.6, .01), (.01, 2.05, 0)], [.024, .024, .021, .017], 7), A); g.add(rod((-.36, 1.86, .02), (.36, 1.90, .02), .016), A); g.add(hoop(.03, 1.88, .012, 8), R)
    ys = [1.86, 1.66, 1.42, 1.20, 1.02]; P, F = [], []
    for sgn in (1, -1):
        o = len(P)
        for j, y in enumerate(ys):
            for i in range(n): u = i / (n - 1) - .5; cut = 0 if j < 4 else (.13 if i % 2 else -.06) + .10 * abs(u); P.append((u * (.66 - .04 * j), y + .02 * u + cut, .035 + .035 * math.sin(u * 9 + j * .9) * (j / 4) + sgn * .004))
        for j in range(4):
            for i in range(n - 1): a, b, c, d = o + j * n + i, o + j * n + i + 1, o + (j + 1) * n + i, o + (j + 1) * n + i + 1; F += [(a, c, d), (a, d, b)] if sgn > 0 else [(a, d, c), (a, b, d)]
    g.add((np.array(P), np.array(F)), K)
    for sg in (-1, 1): g.add(tube([(sg * .05, 2.08, .02), (sg * .15, 2.12, .02), (sg * .23, 2.22, .0), (sg * .21, 2.33, -.02)], [.034, .030, .020, .004], 7), B)
    g.add(tube([(0, 2.14, .0), (0, 2.10, .05), (0, 2.02, .11), (0, 1.97, .15)], [.05, .07, .052, .030], 8), B); [g.add(tube([(sg * .032, 2.09, .085), (sg * .034, 2.09, .106)], [.020, .016], 6), g.st('pit#0a0806')) for sg in (-1, 1)]

@thing('band_ram')
def _(g):
    """A tree trunk with an iron sheep at the front. Goblins call it the key."""
    W = g.st('bark#4c3a26'); O = g.st('beam#6a5234'); K = g.st('blackiron#33343a'); R = g.st('rope#5f5340')
    g.add(tube([(0, 0, -.82), (.01, .0, -.4), (0, .01, .1), (0, 0, .52)], [.105, .115, .12, .115], 11), W); g.add(tube([(0, 0, -.82), (0, 0, -.835)], [.10, .02], 11), O)
    g.add(tube([(0, 0, .46), (0, 0, .50), (0, 0, .62), (0, -.03, .74), (0, -.06, .82)], [.13, .135, .125, .09, .055], 11), K)
    for sg in (-1, 1): g.add(tube([(sg * .08, .07, .58), (sg * .17, .12, .54), (sg * .23, .05, .50), (sg * .21, -.06, .54), (sg * .15, -.08, .62), (sg * .14, -.02, .68)], [.045, .045, .038, .030, .020, .006], 7), K); g.add(tube([(sg * .06, .035, .70), (sg * .068, .035, .715)], [.018, .010], 6), g.st('pit#0a0806'))
    for z in (-.55, -.05, .30): g.add(tube([(.122 * S_(a), .122 * C(a), z) for a in np.linspace(0, TURN, 19)], .013, 5, cap=False), R if z < .2 else K)

@thing('band_keg')
def _(g):
    """Powder. The fuse has been shortened to save rope."""
    W = g.st('oak#5e4228'); K = g.st('blackiron#303036'); R = g.st('rope#a08a5a'); n = 14
    g.add(tube([(0, 0, 0), (0, .02, 0), (0, .28, 0), (0, .54, 0), (0, .56, 0)], [.19, .205, .25, .205, .19], n), W)
    for y, r in ((.07, .218), (.18, .243), (.38, .243), (.49, .218)): g.add(hoop(r, y, .013, 18, 4), K)
    g.add(tube([(.05, .55, .03), (.06, .64, .04), (.12, .70, .02), (.14, .78, -.03), (.10, .84, -.05)], [.015, .013, .013, .012, .010], 5), R); g.add(tube([(.10, .84, -.05), (.10, .87, -.05), (.10, .90, -.05)], [.022, .026, .004], 6), g.st('glow#ff8a30'))
    g.add(tube([(.16 * S_(a) * .55, .28 + .10 * C(a), .243) for a in np.linspace(0, TURN, 9)], .010, 4, cap=False), g.st('bone#c2b698'))

@thing('band_crown')
def _(g):
    """Tin. He made it himself, and everybody has said how well it suits him."""
    T = g.st('iron#77746a'); K = g.st('rust#6a3a1e')
    for i in range(9):
        a = i / 9 * TURN; h = (.20, .13, .17)[i % 3]; x, z = S_(a), C(a); g.add(tube([(.15 * x, .02, .165 * z), (.158 * x, .07, .174 * z), (.175 * x, h, .19 * z)], [.054, .042, .006], 5, flat=.42), T if i % 4 else K)
    g.add(hoop(.152, .02, .016, 18, 5, 1.1), K)

@thing('band_torch')
def _(g):
    """Pitch, rags and a chair leg."""
    W = g.st('pole#4e3a24'); R = g.st('cloth#2a2018'); g.add(tube([(0, 0, 0), (.008, .4, 0), (0, .80, 0)], [.020, .023, .026], 7), W); g.add(tube([(0, .74, 0), (0, .80, 0), (0, .94, 0), (0, 1.0, 0)], [.036, .062, .066, .040], 9), R)
    for y in (.79, .86, .93): g.add(hoop(.066, y, .012, 10, 4), g.st('rope#5a4830'))
    for i, (x, z, h) in enumerate(((0, 0, .34), (.035, .02, .22), (-.03, .025, .25), (.005, -.035, .20), (-.02, -.02, .15))): g.add(tube([(x * .8, .95, z * .8), (x * 1.3, .95 + h * .35, z * 1.3), (x * .9 + .012, .95 + h * .7, z), (x * .3 + .02, .95 + h, z * .3)], [.034, .040, .022, .002], 6), g.st('glow#ff9a3c' if i % 2 else 'glow#ffc060'))

@thing('band_teeth')
def _(g):
    """A necklace of teeth. She can read them."""
    B = g.st('tooth#c9bb98'); R = g.st('rope#4a3826'); g.add(hoop(.165, 0, .009, 22, 4, .92), R); r0 = np.random.default_rng(3)
    for i in range(17):
        a = (i - 8) / 8 * 1.9; x, z = .168 * S_(a), .155 * C(a); l = .055 + .05 * r0.random() * (1 if i % 2 else .5) + (.05 if i == 8 else 0); g.add(tube([(x, .006, z), (x * 1.06, -l * .5, z * 1.08), (x * 1.02, -l, z * 1.03)], [.012, .015, .003], 5), B)

@thing('band_javelins')
def _(g):
    """Eleven short spears in a stovepipe."""
    P = g.st('rust#5a3420'); W = g.st('pole#6a5434'); K = g.st('iron#6a6a6c'); F = g.st('feather#5a1c18'); r0 = np.random.default_rng(8)
    g.add(tube([(0, 0, 0), (0, .02, 0), (0, .48, 0), (0, .50, 0)], [.06, .082, .090, .096], 10), P); g.add(hoop(.092, .47, .010, 12, 4), K); g.add(hoop(.085, .10, .010, 12, 4), K)
    for i in range(7):
        a, q = i * 2.4, .052 * math.sqrt((i + .4) / 7); x, z = q * S_(a), q * C(a); t = 1 + 3.2 * r0.random() * .5; h = .98 + .22 * r0.random(); g.add(tube([(x, .30, z), (x * t, h, z * t)], [.010, .009], 5), W); g.add(tube([(x * t, h - .02, z * t), (x * t * 1.04, h + .04, z * t * 1.04), (x * t * 1.1, h + .15, z * t * 1.1)], [.012, .026, .001], 5, flat=.35), K)

@thing('band_candles')
def _(g):
    """What a kobold wears in the dark. The wax never gets as far as his eyes, mostly."""
    W = g.st('wax#b3a27a'); K = g.st('hide#33241a'); r0 = np.random.default_rng(12); g.add(tube([(0, -.02, 0), (0, .02, 0), (0, .05, 0)], [.13, .135, .10], 12), K)
    for i, (x, z, h) in enumerate(((0, .02, .20), (.075, .03, .13), (-.07, .04, .15), (.04, -.06, .11), (-.055, -.05, .09), (.10, -.03, .06))):
        g.add(tube([(x, .02, z), (x, .05, z), (x * 1.02, h, z), (x * 1.02, h + .012, z)], [.040, .027, .024, .016], 7), W); g.add(tube([(x * 1.02, h + .005, z), (x * 1.02, h + .035, z), (x * 1.02, h + .075, z)], [.009, .015, .001], 5), g.st('glow#ffc46a'))
        for j in range(3): a = r0.random() * TURN; g.add(tube([(x + .025 * S_(a), h * .9, z + .025 * C(a)), (x + .030 * S_(a), h * (.3 + .4 * r0.random()), z + .030 * C(a))], [.007, .011], 4), W)

@thing('band_cage')
def _(g):
    """A birdcage on a chain, with a light in it that used to be somebody."""
    K = g.st('blackiron#3a3630'); g.add(hoop(.12, .02, .012, 14), K); g.add(hoop(.13, .18, .010, 14), K); g.add(tube([(0, .0, 0), (0, .02, 0)], [.115, .115], 12), K)
    for i in range(8): a = i / 8 * TURN; x, z = S_(a), C(a); g.add(tube([(.12 * x, .02, .12 * z), (.135 * x, .16, .135 * z), (.10 * x, .28, .10 * z), (.02 * x, .35, .02 * z)], .008, 4), K)
    g.add(tube([(0, .34, 0), (0, .37, 0), (0, .60, 0)], [.03, .012, .010], 6), K); g.add(tube([(0, .07, 0), (0, .10, 0), (0, .17, 0), (0, .24, 0), (0, .29, .0)], [.01, .045, .060, .035, .002], 8), g.st('glow#8cffb4'))

@thing('band_censer')
def _(g):
    """It smells of thyme, and then of what the thyme was for."""
    K = g.st('brass#5c4a26'); I_ = g.st('blackiron#34343a'); g.add(hoop(.040, .97, .010, 10), I_)
    for k in range(11): y = .94 - k * .055; g.add(tube([(.020 * S_(a) * (k % 2), y + .034 * C(a), .020 * S_(a) * (1 - k % 2)) for a in np.linspace(0, TURN, 8)], .0085, 4, cap=False), I_)
    g.add(tube([(0, 0, 0), (0, .02, 0), (0, .09, 0), (0, .16, 0), (0, .19, 0), (0, .25, 0), (0, .32, 0), (0, .36, 0)], [.05, .09, .155, .165, .150, .11, .05, .015], 12, shape=lambda a, i: 1 + .05 * C(6 * a)), K); g.add(hoop(.166, .165, .014, 14), I_)
    for i in range(6): a = i / 6 * TURN; g.add(tube([(.150 * S_(a), .215, .150 * C(a)), (.115 * S_(a), .27, .115 * C(a))], [.018, .012], 5), g.st('glow#ff7a30'))
