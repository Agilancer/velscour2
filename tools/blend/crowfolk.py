"""Who lives in Crowfield now, and who is getting married (atelier.py and folk.py have the words; crowfield.py has the Hired Man and what everything here is built out of)."""
from atelier import *
from folk import *
import crowfield as F
from crowfield import skull, plume, scythe, straw_limb, skirt_of, wheel, stalk, fork, candle, arm, nest, boot, dolly
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
def sleeves(T, at, stuff, r=(.088, .070, .088), folds=.045, cuff=True, hands='straw', over=(.08, 0)):
    """Two sleeves with straw coming out of them."""
    g = T.g
    for q in 'LR':
        P, R, sh = limb(at, 'arm' + q, 'fore' + q, r[0], r[1], g, over[0], folds=folds); T.add(tube(P, R, 10, shape=sh), stuff, bone='arm' + q); P, R, sh = limb(at, 'fore' + q, 'hand' + q, r[1] * 1.06, r[2], g, over[1], folds=folds); T.add(tube(P, R, 10, shape=sh), stuff, bone='fore' + q); d = unit(at['hand' + q] - at['fore' + q]); h = at['hand' + q]
        if cuff: T.coil(h - d * .055, d, r[2] * .62, 3, .010, bone='fore' + q)
        if hands == 'straw': T.straw(h - d * .02, d, 26, .22, .0085, bone='hand' + q, open_=.42, droop=.3, r=.022)
def hose(T, at, stuff, r=(.112, .090, .072), folds=.045, end='straw', which='LR'):
    g = T.g; out = []
    for q in which:
        P, R, sh = limb(at, 'thigh' + q, 'shin' + q, r[0], r[1], g, .05, folds=folds); m = tube(P, R, 11, shape=sh); out.append((m[0], m[1])); T.add(m, stuff, bone='thigh' + q); P, R, sh = limb(at, 'shin' + q, 'foot' + q, r[1] * 1.04, r[2], g, -.02, folds=folds); T.add(tube(P, R, 11, shape=sh), stuff, bone='shin' + q); b = at['foot' + q]
        if end == 'straw': T.coil(b + [0, .06, 0], (0, 1, 0), r[2] * .8, 2, .010, bone='shin' + q); T.straw(b + [0, .04, 0], (0, -1, .35), 26, .17, .009, bone='foot' + q, open_=.45, droop=.0, r=.03)
        if end == 'boot': bt, bf = meld([lump((.076, .10, .086), g, b + [0, .03, 0]), lump((.072, .056, .165), g, b + [0, -.044, .09], .08), lump((.070, .050, .080), g, b + [0, -.042, .21], .08)], .014, 3, 460, None, lambda V, N: .003 * nz(V, 40, 6)); T.add(bt, 'boots', bone='foot' + q, fine=bf)
    return out
def torso(T, at, stuff='burlap', wide=1., deep=1., belly=1., tris=800, seed=3, amp=.012, hump=0.):
    """Somebody's trunk, from the hips to the shoulders, on the joints given."""
    g = T.g; h, s, c, n = at['hips'], at['spine'], at['chest'], at['neck']; k = n[1] / 1.56; L = [lump((.172 * wide * k, .16 * k, .125 * deep * k), g, h + [0, .06 * k, 0]), lump((.158 * wide * belly * k, .17 * k, .12 * deep * belly * k), g, (s + c) / 2), lump((.208 * wide * k, .17 * k, .135 * deep * k), g, c + [0, .07 * k, 0]), lump((.15 * wide * k, .08 * k, .10 * k), g, (at['armL'] + n) / 2), lump((.15 * wide * k, .08 * k, .10 * k), g, (at['armR'] + n) / 2)]
    if hump: L.append(lump((.16 * wide * k, .15 * k, .13 * k), g, c + np.array([0, .16, -.10 - hump]) * k))
    m, f = meld(L, .022 * k, 5, tris, lambda V, N: amp * nz(V, 7, seed), lambda V, N: .008 * nz(V, 24, seed + 1)); T.add(m, stuff, bone='*', fine=f); return m
def meat(T, at, L, voxel=.02, tris=5000, stuff='flesh', shape=None, fine=None):
    """A body with nothing over it: lumps between the joints, melted together."""
    g = T.g; M = []
    for a, b, r0, r1, *o in L:
        a = np.array(at[a] if isinstance(a, str) else a, float); b = np.array(at[b] if isinstance(b, str) else b, float); fl = o[0] if o else 1.; n = max(2, int(np.linalg.norm(b - a) / (.6 * min(r0, r1))) + 1)
        for t in np.linspace(0, 1, n): r = r0 + (r1 - r0) * t; M.append(lump((r, r, r * fl), g, a + (b - a) * t, .06, 2))
    m, f = meld(M, voxel, 4, tris, shape, fine); T.add(m, stuff, bone='*', fine=f); return m
def bonnet(T, c, r=.13, stuff='cloth', long=.26, bone='head', brim=.05):
    """A sun-bonnet, in one piece: the crown behind, the brim out in front like a coal scuttle, a frill down the neck. One sees no face in it until one is close."""
    k = r / .13; c = np.array(c, float); Z = [(-.170, .012), (-.162, .070), (-.120, .128), (-.050, .152), (.020, .150), (.060, .142), (.090, .150), (.140, .176), (.205, .212)]; V, U = [], []; A = np.linspace(-2.42, 2.42, 23)
    for j, (z, q) in enumerate(Z):
        for a in A: p = 1 + .045 * math.sin(a * 11) * (1 if 2 <= j <= 4 else .25); V.append(c + np.array([math.sin(a) * q * p * (.96 if j < 6 else 1.06), math.cos(a) * q * p * 1.10 + .018, z + .03 * math.cos(a) * (j - 5) / 3 * (j > 5)]) * [k, k, k]); U.append((a * .14, z * 1.3))
    F = grid(None, 22, 8); V = np.array(V); T.add(backed(V, F[:, ::-1], np.array(U)), stuff, bone=bone); T.add(tube(V[-23:], .007 * k, 5), stuff, bone=bone); T.coil(c + np.array([0, .018, .040]) * k, (0, 0, 1), (.150 * k, .162 * k), 1.0, .009, bone=bone, stuff='blue', n=16)
    V, U = [], []; A = np.linspace(1.15, TAU - 1.15, 25)
    for j in range(5):
        t = j / 4
        for a in A: q = (.140 + .085 * t) * (1 + .09 * math.sin(a * 12) * t); V.append(c + np.array([math.sin(a) * q, -.045 - (long - .04) * t + .015 * math.sin(a * 5) * t, math.cos(a) * q - .03]) * k); U.append((a * .14, t * long))
    T.add(backed(np.array(V), grid(None, 24, 4), np.array(U)), stuff, bone=bone)


def wimple(T, c, r=.118, stuff='cloth', fall_=.36, wide=.27, bone='*'):
    """Linen round the head and down over the shoulders, in folds."""
    P = [(r * .80, .115), (r * 1.02, .06), (r * 1.06, -.02), (r * .98, -.09), (r * 1.10, -.15), (r * 1.55, -.20), (wide * .88, -.255), (wide, -.30), (wide * 1.03, -fall_)]; V, F, U = lathe(P, 26); a = np.arctan2(V[:, 0], V[:, 2]); y = V[:, 1]; k = sst(.02, -.22, y); V = V * [1, 1, .92] * (1 + (.075 * np.sin(a * 7 + y * 9) + .04 * np.sin(a * 13 + 2)) * k)[:, None]; V[-27:, 1] += .05 * np.sin(a[-27:] * 6); q = (np.abs(a) < .62) & (y > -.13); T.add(backed(*(lambda u, f: (V[u] + c, f, U[u]))(*hem(V, F, ~q))), stuff, bone=bone)
@make
def sheaf_binder():
    """The men cut, the women bind. She has gone on binding. It does not have to be corn."""
    T = Thing('sheaf_binder', 71, body=1, sat=0.65, light=1.08, blood=.5, height=1.84); g = T.g; at = T.at = joints(1.76, .92, 1.06, .98, .42, .05); m = torso(T, at, 'burlap', .92); sleeves(T, at, 'straw', (.066, .056, .064), .05, hands=''); 
    for q in 'LR':
        for a, b in (('arm', 'fore'), ('fore', 'hand')): d = at[b + q] - at[a + q]; [T.coil(at[a + q] + d * t, d, .068, 1.6, .010, bone=a + q) for t in (.2, .5, .8)]
        T.straw(at['hand' + q], at['hand' + q] - at['fore' + q], 22, .20, .009, bone='hand' + q, open_=.35, droop=.35, r=.02)
    twigs(T, at, 'L', .012, 4, .20, .5); skirt_of(T, at, 'blue', 3, 2400, long=.80, flare=2.0, torn=.3, bone='*', nu=30, nv=16)
    V, Fa = [], None                                                      # the apron, with what she wiped on it
    for j in range(9):
        for i in range(7): t, x = j / 8, i / 6 - .5; V.append(at['hips'] + [x * (.26 + .22 * t), .06 - .62 * t, .165 + .19 * t ** .8 - .30 * x * x + .012 * math.sin(i * 2.2 + t * 4)])
    T.add(backed(np.array(V), grid(None, 6, 8)[:, ::-1], np.array([(i * .06, j * .07) for j in range(9) for i in range(7)])), 'cloth', bone='*'); p = at['hips']; T.spot(p + [.05, -.12, .25], .13, (.20, .02, .015), .95, .5, p + [-.03, -.40, .34]); T.coil(at['spine'] - [0, .02, 0], (0, 1, .05), (.185, .150), 2.2, .012, bone='spine', n=14)
    # over her shoulder the bands she ties with, on her back what she has tied
    for i in range(3): c = at['chest'] + np.array([0, .0, .0]); P = [c + [math.sin(a) * (.205 + .010 * i), .02 + math.cos(a) * .25 - .05 * i, math.cos(a + .4) * .05 + (.15 if math.sin(a * .5) > 0 else .15) * math.sin(a + 1.5 + .15 * i)] for a in np.linspace(0, TAU, 14)]; T.add(tube(P, .017, 5), 'band', bone='chest')
    b = at['chest'] + np.array([-.12, -.22, -.21]); T.sheaf(b, b + [.20, .66, -.05], .115, bone='chest', ears=26, l=.26, ends=8, n=7); b = at['chest'] + np.array([.14, -.16, -.20]); T.sheaf(b, b + [-.02, .56, -.10], .09, bone='chest', ears=13, l=.24, ends=6, n=6)
    # the rake
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .05; d = unit([-.10, 1, .30]); a, b = h - d * .72, h + d * .86; T.add(tube([a, h + [0, 0, .01], b], [.017, .018, .015], 7), 'oak', bone='handR'); s = unit(np.cross(d, [0, .3, 1])); n = np.cross(s, d); T.beam(b - s * .30, b + s * .30, .042, .036, 'oak', 'handR', seg=.3, bow=0)
    for i in range(8): x = (i - 3.5) * .078; T.add(tube([b + s * x, b + s * x + n * .10, b + s * x + n * .165 - d * .02], [.011, .009, .002], 5), 'oak' if i % 3 else 'bone', bone='handR')
    c = at['head'] + [0, .075, .02]; sackhead(T, c, .108, 1.15, seed=8, eyes=((.040, .018), (-.038, .022)), hole=.026, ear=False, mouth=None, tris=800); T.straw(c + [0, -.05, .09], (0, -.6, 1), 26, .17, .008, bone='head', open_=.4, droop=.9, r=.022); bonnet(T, c, .122, 'cloth', .27); T.straw(at['neck'] + [0, .02, .01], (0, 1, .1), 20, .15, .008, bone='neck', open_=.85, droop=.7, r=.04); hose(T, at, 'burlap', (.08, .068, .058)); return T


@make
def crow_coat():
    """A good coat, a good hat, and nobody in between but them. They take turns with the arms."""
    T = Thing('crow_coat', 72, body=1, sat=0.61, light=1.12, blood=.25, height=2.12, fingers=0); g = T.g; at = T.at = joints(1.98, 1.04, 1.10, 1.02, .36, .03); L = [lump((.17, .20, .15), g, at['hips'] + [0, .05, 0], .16), lump((.17, .19, .15), g, at['spine'] + [0, .12, .02], .16), lump((.21, .18, .15), g, at['chest'] + [0, .06, .01], .16), lump((.10, .13, .10), g, at['neck'] + [0, .05, .01], .1), lump((.11, .12, .11), g, at['head'] + [0, .06, .02], .14)]; m, f = meld(L, .022, 3, 900, lambda V, N: .016 * nz(V, 9, 2), lambda V, N: .010 * nz(V, 26, 4)); T.add(m, 'feather', bone='*', fine=f)
    legs = []; [legs.append((lambda P, R, sh: tube(P, R, 9, shape=sh)[:2])(*limb(at, 'thigh' + q, 'shin' + q, .11, .08, g, .08, folds=.07))) for q in 'LR']; frock(T, at, [(m[0], m[1])] + legs, 'pitch', 11, front=(.36, .20, .24), long=.84, flare=1.55, torn=.55, wind=((-.5, 0, -.6), 1.6), tris=3400, folds=7, lining='dark', off=.030); sleeves(T, at, 'pitch', (.100, .082, .118), .05, cuff=False, hands='', over=(.08, .05))
    def bird(c, d, up, k=1., bone='chest', wings=.0, open_=.5):
        """One of them: head, beak, eye; out of the dark, looking your way."""
        c, d = np.array(c, float), unit(d); s = unit(np.cross(up, d)); u = np.cross(d, s); q = lambda x, y, z: c + (s * x + u * y + d * z) * k; T.add(lump((.052 * k, .048 * k, .060 * k), g, q(0, 0, 0), .05, 2), 'rook', bone=bone); T.add(tube([q(0, .008, .040), q(0, .010, .085), q(0, -.004, .145)], [.024 * k, .016 * k, .002], 6), 'quill', bone=bone); T.add(tube([q(0, -.014, .038), q(0, -.014 - .030 * open_, .080), q(0, -.012 - .058 * open_, .118)], [.017 * k, .011 * k, .002], 5), 'quill', bone=bone); T.add(tube([q(0, -.004, .045), q(0, -.012 * open_, .085)], [.011 * k, .004 * k], 5), 'gut', bone=bone)
        for x in (-1, 1): T.add(lump(.0105 * k, g, q(x * .040, .016, .026), 0, 1), 'corneye', bone=bone)
        for i in range(6): a = i * TAU / 6; plume(T, q(math.cos(a) * .035, math.sin(a) * .035, -.02), -d + (s * math.cos(a) + u * math.sin(a)) * .5, .13 * k, .034 * k, bone=bone, stuff='rook')
        for x in (-1, 1):
            if wings:
                for i in range(6): t = i / 5; plume(T, q(x * (.05 + .05 * t), .0, -.06 - .03 * t), unit(s * x * (.35 + .8 * t) + u * (.9 - .9 * t) - d * .35), wings * k * (1 - .25 * abs(t - .4)), .050 * k, bone=bone, stuff='rook')
    c = at['head'] + [0, .07, .03]
    for p, d, k in (((.0, .03, .06), (.05, -.05, 1), 1.75), ((.10, -.045, .01), (1, .0, .55), 1.45), ((-.10, -.03, .015), (-1, .0, .6), 1.5), ((-.02, .04, -.09), (-.2, .1, -1), 1.4)): bird(c + p, d, UP, k, 'head', open_=g.uniform(.1, 1.))
    for p, d in (((.055, .03, .17), (.35, .1, 1)), ((-.06, -.13, .17), (-.4, .0, 1)), ((.05, -.30, .17), (.3, -.15, 1))): bird(at['chest'] + p, d, UP, 1.7, 'chest' if p[1] > -.2 else 'spine', .20, g.uniform(.3, 1))
    for q, x in (('L', 1), ('R', -1)):
        d = unit(at['hand' + q] - at['fore' + q]); h = at['hand' + q]; [bird(h + d * (.05 + .03 * i) + np.array([0, .045 * (i - 1), .05 * (-1) ** i]), d + [0, .35 * (i - 1), .3 * (-1) ** i], UP, 1.45, 'hand' + q, .24 if i == 1 else 0, .3 + .35 * i) for i in range(2)]
    for i in range(20): a = i / 20 * TAU; r = .22; plume(T, at['hips'] + [math.sin(a) * r * .8, g.uniform(-.38, -.10), math.cos(a) * r * .6], (math.sin(a) * .25, -1, math.cos(a) * .25), .34, .05, bone='thigh' + ('L' if math.sin(a) > 0 else 'R'), stuff='rook')
    for q in 'LR':                                                         # it stands on a great many small feet
        for k in range(4): a = k * TAU / 4 + .4; b = at['foot' + q] + [math.sin(a) * .06, -.02, math.cos(a) * .07]; T.add(tube([at['shin' + q] + [math.sin(a) * .04, 0, math.cos(a) * .04], b + [0, .10, 0], b], [.030, .012, .009], 5), 'quill', bone='shin' + q); [T.add(tube([b, b + np.array([math.sin(z), -.45, math.cos(z)]) * .07, b + np.array([math.sin(z), -.75, math.cos(z)]) * .10], [.008, .006, .001], 4), 'quill', bone='foot' + q) for z in (-.6, .1, .8)]
        P, R, sh = limb(at, 'thigh' + q, 'shin' + q, .11, .08, g, .08, folds=.07); T.add(tube(P, R, 9, shape=sh), 'feather', bone='thigh' + q)
    P = [at['neck'] + np.array([math.sin(a) * .155, .015 + .085 * (1 - math.cos(a)) / 2, math.cos(a) * .13]) for a in np.linspace(.75, TAU - .75, 11)]; V = np.array([x for p in P for x in (p - [0, .07, 0], p + (p - at['neck']) * [.22, 0, .22] + [0, .085, 0])]); fc = [f for i in range(10) for f in ((2 * i, 2 * i + 1, 2 * i + 2), (2 * i + 1, 2 * i + 3, 2 * i + 2))]; T.add(backed(V, np.array(fc)), 'pitch', bone='chest'); hat(T, c + [0, .125, -.01], .29, .125, .19, .05, 'black', tilt=(-6, 0, -9), seed=9, torn=.3); T.straw(c + [.12, .16, .0], (.6, .7, -.2), 3, .28, .012, bone='head', open_=.15); plume(T, c + [.12, .16, 0], (.5, .9, -.3), .34, .05, bone='head', stuff='rook'); return T


@make
def plough_ghoul():
    """They had eaten the horse, so he put his brother in the traces. The field got done."""
    T = Thing('plough_ghoul', 73, body=1, sat=0.63, light=1.05, blood=.75, height=1.86); g = T.g; at = T.at = joints(1.92, 1.10, 1.12, .94, .50, .20, ahead=.09); at['head'] = at['head'] + [0, -.05, .05]
    m = meat(T, at, [('hips', 'spine', .135, .115, .8), ('spine', 'chest', .115, .16, .82), ('chest', 'neck', .165, .085), ('armL', 'armR', .085, .085), ('neck', 'head', .070, .072), ('armL', 'foreL', .068, .050), ('foreL', 'handL', .052, .036), ('armR', 'foreR', .078, .062), ('foreR', 'handR', .066, .058), ('thighL', 'shinL', .098, .062), ('shinL', 'footL', .066, .040), ('thighR', 'shinR', .098, .062), ('shinR', 'footR', .066, .040)], .019, 4600, 'flesh', lambda V, N: .006 * nz(V, 14, 2) - .010 * np.maximum(0, np.sin(V[:, 1] * 105)) * sst(1.10, 1.2, V[:, 1]) * sst(1.44, 1.36, V[:, 1]) * (np.abs(V[:, 0]) < .20) * (np.abs(V[:, 0]) > .03), lambda V, N: .004 * nz(V, 45, 3) + .003 * nz(V, 20, 6)); ask = on(m[0], m[1])
    # the collar, stuffed with straw, and what the straps have done
    c = at['neck'] + np.array([0, -.105, .0]); n = 22; A = np.linspace(0, TAU, n); P = [c + [math.sin(a) * .178, math.cos(a) * .185, -math.cos(a) * .135 + .035] for a in A]; T.add(tube(P, [.066 + .022 * (1 - math.cos(a)) / 2 for a in A], 11, shape=lambda a, i: 1 + .07 * math.cos(3 * a + i)), 'hide', bone='chest'); 
    for s in (-1, 1): T.add(tube(spline([c + [s * .05, .30, -.13], c + [s * .20, .19, -.10], c + [s * .255, 0, .05], c + [s * .175, -.165, .19], c + [s * .035, -.21, .225]], 3), .020, 6), 'rust', bone='chest'); T.straw(c + [s * .17, .10, -.05], (s, .6, -.2), 12, .15, .009, bone='chest', open_=.6)
    for y, r in ((1.08, .15), (.985, .165)): T.coil((0, y, .02), (0, 1, .1), (r * 1.06, r * .98), 1.05, .017, bone='spine' if y > 1 else 'hips', stuff='hide', n=16)
    for s in (-1, 1): T.add(tube(spline([c + [s * .24, .02, -.02], (s * .235, 1.15, -.08), (s * .22, .98, -.10), (s * .26, .72, -.28), (s * .20, .40, -.42)], 2), .026, 4, flat=.4), 'hide', bone='hips'); [T.add(tube([(s * .20, .40 - .055 * i, -.42 - .01 * i) + np.array([math.sin(a) * .014, math.cos(a) * .034, 0 if i % 2 else math.sin(a) * .014]) for a in np.linspace(0, TAU, 7)], .011, 3), 'rust', bone='hips') for i in range(4)]
    # the right arm is the plough: coulter in front, share under it, the board that turns the slab
    h, e = at['handR'], at['foreR']; d = unit(h - e); s = unit(np.cross(d, [0, 0, 1.])); u = np.array([0, 0, 1.]); u = unit(u - d * (u @ d)); T.beam(e + d * .04, h + d * .38, .080, .075, 'oak', 'foreR', split=.8, bow=0); [T.coil(e + d * t, d, .068, 2.5, .013, bone='foreR', stuff='rust' if t > .15 else 'rope') for t in (.08, .22)]; b = h + d * .02; q = lambda x, y, z: b + s * x + d * y + u * z
    V = np.array([q(0, .62, .10), q(-.02, -.02, .02), q(.13, .06, .06), q(.0, .20, .17), q(-.02, -.10, .12), q(.10, -.12, .23), q(-.015, .30, .02)]); T.add(backed(V, np.array([(0, 3, 6), (0, 2, 3), (0, 6, 2), (6, 1, 2), (3, 2, 5), (3, 5, 4), (6, 3, 4), (6, 4, 1), (4, 5, 1), (5, 2, 1)])), 'blade', bone='handR'); X = np.array([q(.02 + .24 * a * a2, .20 - .52 * a2, .05 + .24 * a) for a in np.linspace(0, 1, 5) for a2 in np.linspace(0, 1, 6)]); T.add(backed(X, grid(None, 5, 4)), 'rust', bone='handR'); T.beam(q(0, .40, -.10), q(0, .52, .34), .018, .075, 'blade', 'handR', seg=.2, twist=0)
    T.spot(q(0, .1, 0), .10, (.24, .03, .02), .9, .4, h); T.spot(e, .10, (.28, .03, .02), .9, .4)
    twigs(T, at, 'L', .014, 4, .15, .5, stuff='flesh'); T.add(lump((.040, .030, .046), g, at['handL'] + unit(at['handL'] - at['foreL']) * .035, .06), 'flesh', bone='handL')
    # the head: blinkers, a bit, and no reason to look round
    c = at['head'] + np.array([0, .055, .045]); r = .108; mm, ff = meld([lump((r * .82, r * 1.0, r * .95), g, c + [0, r * .25, -.01], .03, 3), lump((r * .58, r * .60, r * .62), g, c + [0, -r * .52, r * .34], .04, 2), lump((r * .2, r * .34, r * .26), g, c + [0, -r * .1, r * .92], .05, 1)], r * .10, 3, 900, lambda V, N: -.016 * np.exp(-(((np.abs(V[:, 0] - c[0]) - .036) / .02) ** 2 + ((V[:, 1] - c[1] - .012) / .018) ** 2)) * (V[:, 2] > c[2]), lambda V, N: .003 * nz(V, 40, 3)); T.add(mm, 'flesh', bone='head', fine=ff)
    for x in (-1, 1): V = np.array([c + [x * (.098 + .012 * a - .02 * b * b), .055 - .115 * b0, .015 + .115 * a] for a in np.linspace(0, 1, 4) for b0, b in ((0, -1), (.5, 0), (1, 1))]); T.add(backed(V, grid(None, 2, 3)), 'hide', bone='head'); T.spot(c + [x * .036, .012, .09], .022, (.03, .02, .02), 1, .8)
    for y, z in ((.05, -.0), (-.055, .02)): T.add(tube([c + [math.sin(a) * .103, y + .012 * math.cos(a), math.cos(a) * .112 + z] for a in np.linspace(0, TAU, 15)], .009, 5), 'hide', bone='head')
    T.add(tube([c + [-.10, -.055, .062], c + [0, -.060, .105], c + [.10, -.055, .062]], .010, 6), 'rust', bone='head'); T.spot(c + [0, -.065, .10], .05, (.22, .02, .015), .9, .4, c + [0, -.13, .07]); [T.straw(c + [0, .10, -.05 - .04 * i], (0, .7, -.8), 12, .16, .006, stuff='black', bone='head', open_=.35, droop=.9, r=.02) for i in range(3)]
    V, _, U = lathe([(.150, .02), (.175, -.07), (.20, -.20), (.23, -.36)], 18); a = np.arctan2(V[:, 0], V[:, 2]); V[-19:, 1] += .09 * np.sin(a[-19:] * 5) + .05 * np.sin(a[-19:] * 11); T.add(backed(V * [1, 1, .85] + at['hips'], grid(None, 18, 3), U), 'burlap', bone='*'); T.add(lump((.05, .045, .10), g, at['footL'] + [0, -.045, .05], .08), 'flesh', bone='footL'); T.add(lump((.05, .045, .10), g, at['footR'] + [0, -.045, .05], .08), 'flesh', bone='footR'); return T


@make
def rook_nurse():
    """She was the midwife. Now she sits on what the crows bring her, and it hatches."""
    T = Thing('rook_nurse', 74, body=1, sat=0.63, light=1.10, blood=.4, height=2.06); g = T.g; at = T.at = joints(1.80, .94, 1.16, .98, .52, .12, ahead=.05); m = torso(T, at, 'dun', .95, 1.12, 1.15); sleeves(T, at, 'dun', (.078, .064, .085), .05, cuff=False, hands=''); skirt_of(T, at, 'dun', 7, 2600, long=.88, flare=2.35, torn=.45, bone='*', nu=30, nv=16, r=.175)
    for q in 'LR': twigs(T, at, q, .013, 4, .30, .6); T.add(lump((.036, .036, .04), g, at['hand' + q] + unit(at['hand' + q] - at['fore' + q]) * .03, .1, 1), 'bark', bone='hand' + q)
    # a shawl of what they have moulted
    for j, (y, r, l) in enumerate(((.02, .16, .24), (-.06, .22, .27), (-.17, .255, .30), (-.29, .27, .32))):
        for i in range(15 + j): a = (i + .5 * (j % 2)) / (15 + j) * TAU; p = at['neck'] + [math.sin(a) * r, y - .02 * abs(math.sin(a)), math.cos(a) * r * .74 - .02 - .03 * j * (math.cos(a) > .5)]; plume(T, p, (math.sin(a) * .42, -1, math.cos(a) * .36), l * g.uniform(.85, 1.1), .058, n=(math.sin(a), .3, math.cos(a)), bone='chest', stuff='rook')
    # her apron, held up, with eggs in it
    b = at['spine'] + np.array([0, -.03, .20]); V = np.array([b + [x * .17 * (1 - .15 * t), -.02 - .14 * math.sin(t * math.pi) * (1 - .6 * x * x) + .05 * t, -.03 + .22 * t] for t in np.linspace(0, 1, 6) for x in np.linspace(-1, 1, 7)]); T.add(backed(V, grid(None, 6, 5)), 'cloth', bone='spine'); [T.add(lump((.040, .052, .040), g, b + [x, -.05 + .02 * (i % 2), z], .02, 2), 'eggs', bone='spine', rot=None or (0, 0, 0)) for i, (x, z) in enumerate(((-.08, .08), (0, .05), (.08, .09), (-.03, .14), (.05, .15)))]
    c = at['head'] + [0, .05, .03]; T.add(lump((.10, .125, .105), g, c + [0, .02, 0], .05, 3), 'burlap', bone='head'); mm, ff = meld([lump((.082, .080, .085), g, c + [0, .03, .045], .03, 2), lump((.042, .042, .07), g, c + [0, -.005, .13], .02, 2), lump((.026, .026, .08), g, c + [0, -.022, .21], .02, 2), lump((.013, .015, .06), g, c + [0, -.045, .29], .02, 2)], .011, 3, 700, lambda V, N: -.018 * np.exp(-(((np.abs(V[:, 0]) - .056) / .022) ** 2 + ((V[:, 1] - c[1] - .035) / .022) ** 2 + ((V[:, 2] - c[2] - .085) / .03) ** 2)), lambda V, N: .002 * nz(V, 50, 3)); T.add(mm, 'bone', bone='head', fine=ff); T.add(tube([c + [0, -.050, .12], c + [0, -.066, .20], c + [0, -.072, .27]], [.026, .018, .004], 6), 'bone', bone='head')
    for x in (-1, 1): T.spot(c + [x * .060, .038, .085], .026, (.03, .02, .02), 1, .9)
    T.spot(c + [0, -.03, .30], .05, (.22, .02, .015), .9, .4, c + [0, -.03, .22]); T.stitches([c + [0, .10, .08], c + [.08, .06, .07], c + [.095, -.03, .05]], on(mm[0], mm[1]), 5, .03, .004, bone='head'); wimple(T, c - [0, 0, .035])
    n0 = len(T.P); o = c + [0, .215, -.02]                                   # and the nest
    for i in range(54): a = g.uniform(0, TAU); r, y = g.uniform(.15, .27), g.uniform(-.09, .09); p = o + [math.cos(a) * r, y, math.sin(a) * r]; t = unit(np.array([-math.sin(a), g.normal(0, .30), math.cos(a)]) + g.normal(0, .22, 3)); l = g.uniform(.20, .46); T.add(tube([p - t * l / 2, p, p + t * l / 2 + g.normal(0, .02, 3)], [.004, .009, .004], 4, cap=False), 'bark' if i % 5 else 'bone', bone='head')
    V, Fz, U = lathe([(.001, -.09), (.16, -.07), (.235, .02), (.20, .055), (.09, .0), (.001, -.01)], 12); T.add((V + o, Fz, U), 'straw', bone='head')
    for i, (x, z) in enumerate(((-.08, .05), (.07, .07), (.0, -.06))): p = o + [x, .06, z]; T.add(lump((.050, .055, .050), g, p, .12, 2), 'gut', bone='head'); [T.add(tube([p + [0, .02, .01], p + np.array([(-.02 if k else .02), .075, .035 if k else -.03]), p + np.array([(-.03 if k else .03), .14, .05 if k else -.045])], [.034, .026, .002], 6), 'beak', bone='head') for k in (0, 1)]
    T.straw(o, (0, 1, 0), 14, .22, .009, bone='head', open_=.9, r=.12); hose(T, at, 'burlap', (.075, .062, .052)); return T


@make
def turnip_jack():
    """He lights the lanterns. He has begun to light the rest."""
    T = Thing('turnip_jack', 75, body=1, sat=0.68, light=1.08, blood=.25, height=2.36, glow=((1., .5, .13), .60, .9)); g = T.g; at = T.at = joints(2.14, .80, 1.22, 1.14, .46, .04); m = torso(T, at, 'burlap', .72, .78, .8, 600); sleeves(T, at, 'dark', (.066, .052, .078), .05, cuff=False, hands='')
    frock(T, at, [(m[0], m[1])] + [tube(*limb(at, 'thigh' + q, 'shin' + q, .100, .085, g, -.05)[:2], 10)[:2] for q in 'LR'], 'dark', 21, front=(.30, .16, .22), long=.72, flare=1.8, torn=.62, wind=((.4, 0, -.7), 2), tris=3000, folds=6, lining='brown', lapel='brown')
    for q in 'LR': twigs(T, at, q, .013, 4, .22, .5); T.add(lump((.032, .034, .036), g, at['hand' + q] + unit(at['hand' + q] - at['fore' + q]) * .03, .1, 1), 'bark', bone='hand' + q); P = [at['thigh' + q] + [0, .05, 0], (at['thigh' + q] + at['shin' + q]) / 2 + [0, 0, .02], at['shin' + q]]; T.add(tube(spline(P, 3), [.044, .040, .038, .036, .038, .042, .052], 7), 'bark', bone='thigh' + q); P = [at['shin' + q], (at['shin' + q] + at['foot' + q]) / 2 + [0, 0, -.015], at['foot' + q] + [0, -.02, 0]]; T.add(tube(spline(P, 3), [.050, .038, .034, .032, .032, .034, .040], 7), 'bark', bone='shin' + q); [T.add(tube([at['foot' + q] + [0, -.03, 0], at['foot' + q] + np.array([math.sin(z) * .11, -.075, math.cos(z) * .11]), at['foot' + q] + np.array([math.sin(z) * .20, -.09, math.cos(z) * .20])], [.032, .022, .006], 5), 'bark', bone='foot' + q) for z in (-.55, .05, .6, 3.0)]; T.coil(at['shin' + q] + [0, .02, 0], (0, 1, 0), .052, 3, .010, bone='shin' + q)
    P, R, sh = limb(at, 'thighL', 'shinL', .098, .085, g, -.25); T.add(tube(P, R, 10, shape=sh), 'blue', bone='thighL'); P, R, sh = limb(at, 'thighR', 'shinR', .098, .080, g, -.05); T.add(tube(P, R, 10, shape=sh), 'blue', bone='thighR')
    # the head he has on
    c = at['head'] + np.array([0, .13, .02]); H = [lump((.185, .170, .180), g, (0, 0, 0), .05, 3), lump((.055, .10, .055), g, (.01, -.17, 0), .1, 1)]; mm, ff = meld(H, .016, 3, 1300, lambda V, N: .009 * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 9) + .006 * nz(V, 8, 2), lambda V, N: .004 * nz(V, 30, 3)); V = mm[0].copy(); ask = on(mm[0], mm[1])
    for x, y, r in ((.078, .055, .034), (-.074, .040, .042), (.004, -.005, .016), (-.112, -.040, .019), (-.075, -.074, .024), (-.028, -.060, .019), (.020, -.086, .024), (.068, -.060, .021), (.108, -.036, .017)): p, n = ask((x, y, .3)); d = np.linalg.norm(V - p, axis=1); V -= (np.clip(1.25 - d / r, 0, 1) * .05)[:, None] * unit(p); T.spot(p + c, r * 1.12, (1., .50, .13), 1, .6, p + c - unit(p) * .05)
    T.add((V + c, mm[1], None), 'turnip', bone='head', fine=(ff[0] + c, ff[1])); T.straw(c + [0, .15, 0], (0, 1, -.1), 18, .30, .017, stuff='leaf', bone='head', open_=.5, droop=1.0, r=.03); T.add(tube([c + [0, .14, 0], c + [.02, .22, -.01], c + [.0, .28, -.03]], [.045, .030, .018], 6), 'turnip', bone='head'); T.coil(at['neck'] + [0, .05, .01], (0, 1, 0), .055, 4, .013, bone='neck'); T.straw(at['neck'], (0, 1, .1), 16, .15, .008, bone='neck', open_=.9, droop=.7, r=.04)
    # the next ones hang on his belt; the light he has in his hand
    for i, (a, k) in enumerate(((1.25, .62), (-1.35, .56), (2.4, .50))): p = at['hips'] + [math.sin(a) * .23, -.20 - .03 * i, math.cos(a) * .20]; T.rope([at['hips'] + [math.sin(a) * .15, .04, math.cos(a) * .13], p + [0, .10 * k + .02, 0]], .007, 'hips', n=5, k=1); T.add((mm[0] * k + p, mm[1], None), 'turnip', bone='hips')
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .05; d = unit([-.12, 1, .32]); T.add(tube([h - d * .34, h, h + d * .62], [.018, .020, .022], 7), 'bark', bone='handR'); T.straw(h + d * .52, d, 34, .30, .012, bone='handR', open_=.20, droop=0, r=.045); T.add(tube([h + d * .46, h + d * .60, h + d * .78, h + d * .88], [.035, .060, .055, .020], 9), 'straw', bone='handR'); [T.coil(h + d * t, d, .056, 2, .010, bone='handR', stuff='rust') for t in (.52, .66)]; T.spot(h + d * .84, .075, (1., .50, .13), .9, .6); T.spot(h + d * .70, .05, (.03, .02, .02), .8, .9); T.straw(at['chest'] + [.02, .02, .11], (.2, -.3, 1), 16, .16, .008, bone='chest', open_=.6, droop=.6, r=.04); return T


@make
def gleaner():
    """You may keep what the reapers leave. She went in after it, and the corn closed. That was three harvests ago."""
    T = Thing('gleaner', 76, body=1, sat=0.60, light=.86, blood=.45, height=1.72, fingers=0); g = T.g; at = T.at = joints(1.72, .92, 1.34, .92, .55, .26, ahead=.10); at['head'] = at['head'] + [0, -.06, .06]
    m = meat(T, at, [('hips', 'spine', .105, .085, .8), ('spine', 'chest', .085, .125, .8), ('chest', 'neck', .125, .060), ('armL', 'armR', .062, .062), ('neck', 'head', .048, .052), ('armL', 'foreL', .046, .038), ('foreL', 'handL', .042, .034), ('armR', 'foreR', .046, .038), ('foreR', 'handR', .042, .034), ('thighL', 'shinL', .072, .048), ('shinL', 'footL', .050, .034), ('thighR', 'shinR', .072, .048), ('shinR', 'footR', .050, .034)], .016, 3600, 'flesh', lambda V, N: .005 * nz(V, 16, 5) + .012 * (np.abs(V[:, 0]) < .03) * (V[:, 2] < .10) * np.sin(V[:, 1] * 95), lambda V, N: .004 * nz(V, 45, 3))
    for q in 'LR':                                                         # scythes for forearms, bound on
        h, e = at['hand' + q], at['fore' + q]; d = unit(h - e); s = 1 if q == 'L' else -1; b = h + d * .02; n = unit(np.cross(d, [s * .2, .3, 1.])); u = unit(np.cross(n, d)); u = u if u[2] > 0 else -u; V = []
        for t in np.linspace(0, 1, 11): c = b - d * .10 + d * (.98 * t) + u * (.24 * t * t + .02) - UP * .02 * t; y = unit(-u * .9 - d * .35 * t); w = .105 * (1 - t ** 2.6) + .004; V += [c + n * .007, c - n * .007, c + y * w]
        Fz = [f for i in range(10) for j in range(3) for f in ((i * 3 + j, i * 3 + (j + 1) % 3, i * 3 + j + 3), (i * 3 + (j + 1) % 3, i * 3 + (j + 1) % 3 + 3, i * 3 + j + 3))]; T.add(backed(np.array(V), np.array(Fz)), 'blade', bone='hand' + q); T.spot(b + d * .55 + u * .10, .10, (.24, .02, .015), .9, .35, b + d * .30); [T.coil(e + (h - e) * t, d, .050, 3, .011, bone='fore' + q, stuff='rope') for t in (.45, .72, .95)]; T.straw(e, -d + UP * .4, 14, .20, .010, bone='fore' + q, open_=.45)
    # the corn has taken root in her
    k = on(m[0], m[1]); 
    for i in range(62): t = g.uniform(0, 1); p, n = k(at['hips'] * (1 - t) + at['neck'] * t + [g.normal(0, .09), .05, -.35]); V, Fz, _ = stalk(g, p - n * .02, unit(n * .55 + UP * (.75 + .3 * t) + [g.normal(0, .16), 0, -.12]), g.uniform(.34, .70), .009, .66); T.add(backed(V, Fz), 'wheat', bone='chest' if t > .55 else 'spine' if t > .25 else 'hips')
    for q in 'LR':
        for t in (.1, .35, .6): p, n = k(at['arm' + q] * (1 - t) + at['fore' + q] * t + [0, .1, -.06]); [T.add(backed(*stalk(g, p, unit(UP + [g.normal(0, .25), 0, -.3]), g.uniform(.25, .42), .008, .6)[:2]), 'wheat', bone='arm' + q) for _ in range(3)]
        T.add(lump((.042, .038, .095), g, at['foot' + q] + [0, -.05, .05], .1), 'flesh', bone='foot' + q); T.coil(at['shin' + q], (0, 1, .1), .056, 3, .010, bone='shin' + q)
    V, _, U = lathe([(.115, .03), (.135, -.06), (.16, -.20), (.17, -.34)], 16); a = np.arctan2(V[:, 0], V[:, 2]); V[-17:, 1] += .10 * np.sin(a[-17:] * 4) + .05 * np.sin(a[-17:] * 9); T.add(backed(V * [1, 1, .9] + at['hips'], grid(None, 16, 3), U), 'blue', bone='*')
    c = at['head'] + np.array([0, .05, .035]); sackhead(T, c, .098, 1.1, seed=17, eyes=((.036, .018), (-.034, .020), (.012, .052), (-.018, -.002)), hole=.016, ear=False, mouth=(-.040, .09, -.018), tris=700); 
    for i in range(24): a = g.uniform(-2.2, 2.2) + math.pi; p = c + [math.sin(a) * .07, .08 + g.uniform(0, .05), math.cos(a) * .07]; T.add(backed(*stalk(g, p, unit([math.sin(a) * .5, .9, math.cos(a) * .8]), g.uniform(.28, .50), .008)[:2]), 'wheat', bone='head')
    T.straw(c + [0, -.09, .03], (0, -1, .3), 22, .22, .008, bone='head', open_=.35, droop=.5, r=.04); T.coil(at['neck'] + [0, .02, .01], (0, 1, .3), .055, 3, .010, bone='neck'); return T


@make
def walking_rick():
    """Last year's rick, never thatched. Those who slept in it for the warmth have learned to walk it."""
    T = Thing('walking_rick', 77, body=1, sat=0.68, light=1.1, blood=.4, height=2.95, fingers=0, skirt=0); g = T.g; at = T.at = joints(2.55, 1.75, .92, .82, .62, .06); at['head'] = at['chest'] + np.array([0, .62, .10]); at['neck'] = at['chest'] + np.array([0, .42, .04]); hp = at['hips'][1]
    P = [(.30, hp - .42), (.62, hp - .30), (.80, hp - .02), (.90, hp + .30), (.88, hp + .62), (.74, hp + .98), (.50, hp + 1.34), (.24, hp + 1.62), (.06, hp + 1.80), (.001, hp + 1.82)]; V, Fz, U = lathe(P, 22); a = np.arctan2(V[:, 0], V[:, 2]); q = nz(V, 1.6, 8); V = V * [1, 1, .84] + F.unitrows(V * [1, 0, 1]) * (.075 * q + .03 * np.cos(a * 11))[:, None]; V[22::23] = V[::23]; V = V + np.array([0, 0, .08]) * sst(hp, hp + 1.4, V[:, 1])[:, None]
    def w(V): y = V[:, 1]; k = np.column_stack([1 - sst(hp - .05, hp + .35, y), sst(hp - .05, hp + .35, y) * (1 - sst(hp + .35, hp + .75, y)), sst(hp + .35, hp + .75, y) * (1 - sst(hp + 1.1, hp + 1.5, y)), sst(hp + 1.1, hp + 1.5, y)]); return k
    import intake_names as IN; W = np.zeros((len(V), len(IN.TREE))); W[:, [IN.TREE.index(b) for b in ('hips', 'spine', 'chest', 'head')]] = w(V); T.add((V, Fz, U), 'thatch', bone='*', W=W); ask = on(V, Fz); near = lambda y: 'hips' if y < hp + .15 else 'spine' if y < hp + .55 else 'chest' if y < hp + 1.25 else 'head'
    for y, r in ((hp + .10, .86), (hp + .72, .84)): X = [ask((math.sin(x) * 1.3, y - .05 * math.sin(x * 3), math.cos(x) * 1.2))[0] for x in np.linspace(0, TAU, 21)]; T.add(tube([p + F.unitrows((p * [1, 0, 1])[None])[0] * .012 for p in X], .024, 5), 'rope', bone=near(y))
    for i in range(22): x = g.uniform(0, TAU); y = hp + g.uniform(-.35, 1.7); p, n = ask((math.sin(x) * 1.3, y, math.cos(x) * 1.2)); T.straw(p - n * .04, n + UP * (-.7 if y < hp + .5 else .1), 7, .34, .012, bone=near(p[1]), open_=.42, droop=.5, r=.10)
    for s in (-1, 1):
        Q = 'L' if s > 0 else 'R'; straw_b(T, at['thigh' + Q] + [0, .10, 0], at['shin' + Q], .27, .22, 'thigh' + Q); straw_b(T, at['shin' + Q] + [0, .04, 0], at['foot' + Q] + [0, -.06, .02], .23, .26, 'shin' + Q); T.straw(at['foot' + Q] + [0, .02, .04], (0, -.4, 1), 18, .26, .012, bone='foot' + Q, open_=.6, droop=.2, r=.10)
        straw_b(T, at['arm' + Q] - [s * .06, 0, 0], at['fore' + Q], .20, .16, 'arm' + Q); straw_b(T, at['fore' + Q], at['hand' + Q], .17, .15, 'fore' + Q); d = unit(at['hand' + Q] - at['fore' + Q])
        for i in range(4): e = unit(d + np.array([0, (i - 1.5) * .30, .25 * (-1) ** i])); arm(T, at['hand' + Q] + d * .02 + np.array([0, (i - 1.5) * .06, .05 * (-1) ** i]), e, g.uniform(-60, 60), .40, 'flesh', 'hand' + Q)
    for x, y, d, l in ((.6, .42, (.6, .1, 1), .55), (-.35, .30, (-.3, -.35, 1), .55), (.05, .95, (.1, .25, 1), .5), (-.75, .75, (-1, .3, .4), .55), (.72, 1.02, (1, .5, .1), .5), (-.2, 1.30, (-.3, .9, .6), .45)): p, n = ask((x * 1.4, hp + y, 1.1 if abs(x) < .7 else .3)); arm(T, p - n * .06, d, g.uniform(-80, 80), l, 'flesh', near(p[1])); T.spot(p, .15, (.20, .02, .015), .85, .5, p - [0, .22, 0])
    for x, y, r in ((.20, 1.12, (8, 14, -12)), (-.24, 1.02, (4, -16, 20)), (.02, .72, (14, 4, 4))): p, n = ask((x, hp + y, 1.3)); skull(T, p + n * .01, .125, r, near(p[1]), tris=300); T.spot(p + n * .1 - [0, .10, 0], .07, (.20, .02, .015), .7, .5)
    fork(T, ask((1.1, hp + .95, -.35))[0] + np.array([.62, .55, -.45]), ask((1.1, hp + .95, -.35))[0], bone='chest'); fork(T, ask((-.8, hp + 1.2, -.6))[0] + np.array([-.45, .85, -.55]), ask((-.8, hp + 1.2, -.6))[0], bone='chest'); T.straw((0, hp + 1.74, .10), (0, 1, 0), 22, .42, .013, bone='head', open_=.35, droop=.2, r=.06); return T
def straw_b(T, a, b, r0, r1, bone): n = len(T.P); straw_limb(T, a, b, r0, r1); [q.__setitem__('bone', bone) for q in T.P[n:]]


# ------------------------------------------------------------------------------------------------ the wedding
@make
def straw_groom():
    """He was the best mower in five parishes. The coat was lent for the day."""
    T = Thing('straw_groom', 78, body=1, sat=0.68, light=1.08, blood=.45, height=2.62, S=1024, out=1024); g = T.g; at = T.at = joints(2.34, 1.02, 1.08, 1.06, .40, .03); k = at['neck'][1] / 1.56; m = torso(T, at, 'white', .95); sleeves(T, at, 'madder', (.112, .090, .108), .05, hands='straw'); legs = hose(T, at, 'dark', (.120, .098, .084), .05, 'boot'); frock(T, at, [(m[0], m[1])] + legs, 'madder', 31, front=(.27, .13, .24), long=.80, flare=1.55, torn=.30, wind=((.4, 0, -.7), 1.5), tris=4200, folds=8, lapel='black', lining='dark')
    for i in range(5): T.add(lump(.017, g, at['spine'] + np.array([0, .05 + .10 * i, .155 + .008 * i]) * [1, 1, k], .02, 1), 'bone', bone='spine' if i < 3 else 'chest')
    p = at['chest'] + np.array([.13, .10, .19]); T.ears(p, (.1, 1, .5), 6, .24, .015, bone='chest'); [T.add((lambda L: (L[0] + g.normal(0, .004, L[0].shape), L[1], L[2]))(lathe([(.010, -.008), (.036, .010), (.048, .036), (.044, .048)], 7)), 'poppy', p + [x, y, .03], (50, z, 0), 1, 'chest') for x, y, z in ((0, .03, 0), (.045, -.01, 40), (-.04, -.005, -50))]
    twigs(T, at, 'L', .016, 4, .26, .5); T.add(lump((.05, .055, .05), g, at['handR'] + unit(at['handR'] - at['foreR']) * .05, .1), 'burlap', bone='handR'); h = at['handR'] + unit(at['handR'] - at['foreR']) * .08; d = unit([.05, 1, .16]); scythe(T, h - d * 1.12, h + d * 1.02, 1, 'handR', 1.15, up=(-.45, .0, .9)); T.spot(h + d * .95 + np.array([-.25, -.05, .5]), .16, (.24, .02, .015), .9, .35)
    c = at['head'] + np.array([0, .115, .03]); sackhead(T, c, .150, 1.18, seed=24, eyes=((.047, .026), (-.046, .024)), hole=.024, ear=False, mouth=(-.046, .125, -.020), tris=1300, tie=True); [T.spot(c + [x * .085, -.035, .13], .030, (.50, .06, .05), .75, .8) for x in (-1, 1)]; hat(T, c + [0, .150, -.02], .255, .150, .34, .03, 'dark', tilt=(-7, 0, 8), seed=14, torn=.35, tris=900); T.sheaf(c + np.array([.14, .20, .02]), c + np.array([.22, .50, -.02]), .022, bone='head', ears=13, l=.20, ends=0, n=5); T.straw(at['neck'] + [0, .03, .02], (0, 1, .1), 40, .20, .009, bone='neck', open_=.85, droop=.7, r=.05); scarf(T, at, 'white', r=.10, w=.034, tail=.26, side=1); T.straw(at['chest'] + [-.05, -.12, .13], (-.2, -.3, 1), 26, .20, .009, bone='chest', open_=.6, droop=.7, r=.06); return T
@make
def straw_bride():
    """She walked up the aisle by herself. Everything she has on was somebody's sheet."""
    T = Thing('straw_bride', 79, body=1, sat=0.65, light=1.05, blood=.5, height=2.46, S=1024, out=1024); g = T.g; at = T.at = joints(2.16, .92, 1.10, 1.04, .44, .04); k = at['neck'][1] / 1.56; m = torso(T, at, 'cloth', .90, .95, .86); sleeves(T, at, 'cloth', (.092, .066, .120), .05, cuff=True, hands='straw'); skirt_of(T, at, 'cloth', 15, 4200, long=.92, flare=2.7, torn=.35, bone='*', nu=40, nv=20, r=.165, wind=((.2, 0, -1), 3)); twigs(T, at, 'L', .013, 4, .26, .55); T.coil(at['spine'] + [0, -.02, 0], (0, 1, .03), (.195 * k, .150 * k), 3, .014, bone='spine', n=14); p = at['hips']; T.spot(p + [.02, -.30, .34], .22, (.24, .02, .016), .95, .45, p + [.06, -.85, .45]); T.spot(at['chest'] + [.03, .02, .15], .12, (.24, .02, .016), .9, .45, at['spine'] + [0, 0, .16])
    # what she carries instead of flowers
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .05; d = unit([-.15, .75, .75]); T.sheaf(h - d * .18, h + d * .34, .050, bone='handR', ears=26, l=.24, ends=10, n=6); [sickle(T, h + d * .26 + np.array([math.cos(a) * .05, math.sin(a) * .05, 0]), unit(d + np.array([math.cos(a) * .55, math.sin(a) * .55, 0])), (math.cos(a), math.sin(a), .2), .40, 'handR', .15, .055) for a in (.3, 1.5, 2.7, 4.2)]; [T.add(lathe([(.010, -.008), (.036, .010), (.048, .036), (.044, .048)], 7), 'poppy', h + d * .34 + np.array([x, y, .04]), (50, 0, 0), 1, 'handR') for x, y in ((0, 0), (.06, .04), (-.05, .05), (.01, .09))]
    c = at['head'] + np.array([0, .10, .03]); sackhead(T, c, .132, 1.18, stuff='cloth', seed=27, eyes=((.043, .022), (-.043, .020)), hole=.027, ear=False, mouth=(-.052, .050, .006), tris=1200); [T.spot(c + [x * .046, .0, .135], .012, (.05, .03, .03), .8, .8, c + [x * .056, -.13, .115]) for x in (-1, 1)]; T.straw(at['neck'] + [0, .03, .02], (0, 1, .1), 26, .17, .009, bone='neck', open_=.85, droop=.7, r=.04)
    for i in range(13): a = (i - 6) / 6 * 1.75; p = c + [math.sin(a) * .135, .125 - .02 * math.cos(a), math.cos(a) * .125]; T.ears(p, (math.sin(a) * .35, 1, math.cos(a) * .25), 2, .30, .012, bone='head', open_=.12)
    T.coil(c + [0, .125, 0], (0, 1, .08), (.140, .132), 2.5, .014, bone='head', stuff='band', n=14)
    # the veil: over the head, down the back, to the floor
    nu, nv = 20, 22; V, U = [], []
    for j in range(nv + 1):
        for i in range(nu + 1):
            t, a = j / nv, math.pi + (i / nu - .5) * 3.6 * (1 - .12 * j / nv); r = .150 + (.40 * t ** .9) if t > .12 else .150 * math.sin(t / .12 * 1.57) + .002; y = c[1] + .165 - (.05 * (1 - math.cos(min(1, t / .12) * 1.57)) + max(0, t - .12) * (c[1] + .02) / .88); V.append((math.sin(a) * r, y, c[2] - .02 + math.cos(a) * r * .95 - .20 * t)); U.append((i * .07, j * .10))
    V, U = np.array(V), np.array(U); Fz = grid(None, nu, nv); row = np.repeat(np.arange(nv + 1), nu + 1) / nv; W = fall(V, Fz, np.where(row < .16, 1., .30 - .24 * row), [(m[0], m[1])], 26, stiff=7, heavy=.2, bend=.15, wind=((-.3, 0, -.8), 5)); ii = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - .30 * (.4 + .6 * nz(np.column_stack([ii * 6, ii * 0, ii * 0 + 4]), 1.4, 4)) * (.4 + .6 * np.sin(ii * 33) ** 2); u, f = hem(W, Fz, row <= np.maximum(e, .5)); v = W[u]; bone_w(T, v, f, U[u], 'veil', 'head', 'chest', at, 1.0); return T
def bone_w(T, v, f, U, stuff, a, b, at, k):
    """A cloth that hangs from one bone and drags over the next: its hem is left to skirt() to swing."""
    T.add(backed(v, f, U), stuff, bone=None or '*', W=None if False else veil_w(np.vstack([v, v]) if __import__('atelier').SIDES > 1 else v, at))
def veil_w(V, at):
    import intake_names as IN; W = np.zeros((len(V), len(IN.TREE))); y = V[:, 1]; h, c, s, p = at['head'][1], at['chest'][1] + .1, at['spine'][1], at['hips'][1]; a = sst(c, h, y); b = sst(s, c, y) * (1 - a); d = sst(p, s, y) * (1 - a - b); W[:, IN.TREE.index('head')] = a; W[:, IN.TREE.index('chest')] = b; W[:, IN.TREE.index('spine')] = d; W[:, IN.TREE.index('hips')] = 1 - a - b - d; return W
@make
def straw_parson():
    """He had to be told twice what he was to read. He has not stopped since."""
    T = Thing('straw_parson', 80, body=1, sat=0.65, light=1.10, blood=.35, height=2.86, S=1024, out=1024); g = T.g; at = T.at = joints(2.30, .90, 1.14, 1.10, .46, .07); k = at['neck'][1] / 1.56; m = torso(T, at, 'weeds', .86, .9, .85); sleeves(T, at, 'weeds', (.094, .078, .150), .05, cuff=False, hands='straw', over=(.08, .02)); skirt_of(T, at, 'weeds', 19, 3600, long=.94, flare=1.95, torn=.30, bone='*', nu=36, nv=18, r=.172, top=.10)
    for s in (-1, 1):                                                      # the stole: straw, plaited flat, down to the knee
        V = np.array([(s * (.055 + .05 * sst(1.6 * k, 1.3 * k, y)) + x, y, z) for y, z in ((at['neck'][1] - .02, .13), (at['chest'][1] + .02, .19), (at['spine'][1], .20), (at['hips'][1], .235), (at['hips'][1] - .30, .31), (at['hips'][1] - .60, .37)) for x in (-.045, 0, .045)]); V[1::3, 2] += .012; T.add(backed(V, grid(None, 2, 5)[:, ::-1], np.array([(i % 3 * .05, i // 3 * .22) for i in range(18)])), 'straw', bone='*'); [T.stitches([(s * .10 - .04, at['hips'][1] - .1 - .16 * j, .26 + .055 * j), (s * .10 + .04, at['hips'][1] - .1 - .16 * j, .26 + .055 * j)], lambda p: (np.array(p), np.array([0, 0, 1.])), 3, .05, .005, bone='hips') for j in range(3)]; T.ears((s * .105, at['hips'][1] - .60, .375), (0, -1, .1), 7, .20, .03, bone='hips', open_=.3)
    # the book, chained to his left hand
    h = at['handL'] + unit(at['handL'] - at['foreL']) * .09; n = unit([-.25, .75, -.6]); u = unit(np.cross(n, [0, 0, 1.])); v = np.cross(u, n)
    for s in (-1, 1): X = np.array([h + v * (y * .19) + u * (s * x * .17) + n * (.05 * x * (1.4 - x) + .02) for y in (-1, 0, 1) for x in (0, .5, 1)]); T.add(backed(X, grid(None, 2, 2)), 'cloth', bone='handL'); T.add(board(h + u * s * .09 - v * .20 - n * .012, h + u * s * .09 + v * .20 - n * .012, .185, .014, g, n), 'hide', bone='handL'); T.spot(h + u * s * .08 + n * .04, .05, (.22, .02, .015), .8, .5, h + u * s * .10 + n * .04 - v * .1)
    # the crook, plaited
    h = at['handR'] + unit(at['handR'] - at['foreR']) * .06; d = unit([-.04, 1, .12]); T.add(tube([h - d * 1.10, h, h + d * .85], [.022, .024, .024], 8), 'oak', bone='handR'); b = h + d * .85; C = spline([b, b + d * .26 + [-.02, 0, 0], b + d * .42 + [.12, 0, .03], b + d * .32 + [.27, 0, .06], b + d * .10 + [.28, 0, .06], b + d * .04 + [.16, 0, .04]], 4); T.add(tube(C, np.linspace(.046, .026, len(C)), 8, shape=lambda a, i: 1 + .22 * math.cos(2 * a + i * 1.6)), 'straw', bone='handR'); [T.coil(b + d * t, d, .040, 3, .010, bone='handR', stuff='band') for t in (-.04, .10)]; T.rope([C[-1], C[-1] - [0, .10, 0]], .007, 'handR', n=5, k=1); skull(T, C[-1] - [0, .20, 0], .10, (12, 20, 8), 'handR', tris=300)
    # the mitre: they had no other pattern than the corn dolly's
    c = at['head'] + np.array([0, .10, .03]); sackhead(T, c, .132, 1.2, stuff='burlap', seed=33, eyes=((.041, .024), (-.041, .024)), hole=.018, ear=False, mouth=None, tris=1100); T.spot(c + [0, -.075, .13], .038, (.02, .012, .01), 1, .95); mm = lump((.036, .050, .02), g, c + [0, -.078, .128], .05, 2); T.add(mm, 'black', bone='head'); [T.stitches([c + [x * .050, -.02, .13], c + [x * .058, -.12, .11]], lambda p: (np.array(p), np.array([0, 0, 1.])), 4, .03, .004, bone='head') for x in (-1, 1)]
    prof = spline(np.array([(.150, .06, 0), (.170, .20, 0), (.155, .38, 0), (.095, .56, 0), (.035, .72, 0), (.02, .78, 0)]), 3); [T.add(tube([c + [math.sin(j * TAU / 6 + i * .32 * s) * p[0], p[1], math.cos(j * TAU / 6 + i * .32 * s) * p[0] * .92] for i, p in enumerate(prof)], .021, 5), 'straw' if s > 0 else 'husk', bone='head') for j in range(6) for s in (1, -1)]; T.add(lathe([(.135, .08), (.150, .20), (.135, .38), (.08, .55), (.001, .72)], 12), 'black', c, bone='head'); T.coil(c + [0, .075, 0], (0, 1, 0), (.158, .148), 3, .017, bone='head', stuff='band', n=14); T.ears(c + [0, .76, 0], (0, 1, 0), 12, .28, .015, bone='head', open_=.3); [candle(T, c + [x, .10, z], .020, .10) or [q.__setitem__('bone', 'head') for q in T.P[-5:]] for x, z in ((-.13, .11), (.13, .11))]; T.straw(at['neck'] + [0, .03, .02], (0, 1, .1), 26, .18, .009, bone='neck', open_=.85, droop=.7, r=.05); hose(T, at, 'weeds', (.10, .08, .066)); return T
