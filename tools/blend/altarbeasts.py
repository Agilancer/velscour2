"""The Altar Beneath the Meat: those of its pilgrims that do not go on two legs any more. One has grown to the floor he knelt on, one is all the hands that ever touched the stone, one is what was left when somebody was taken out.

    blender -b --factory-startup -P tools/blend/run.py -- altarbeasts <where> [kneeler hand_of_hands veil_of_skin]"""
import flesh
from altarwords import *
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
MEATISH = dict(body=1, sat=.46, light=1.20, blood=.22, hue=((1.02, 1., .84), .30), land=('dust', .03))
OCHRE, LIVID, SOOT = (.255, .205, .150), (.115, .082, .098), (.060, .050, .046)
def kins(kin):
    """Clay shares a point only between bones that are neighbours: tell it who is."""
    flesh.KID.update(kin); return kin
def called(C, f, names):
    """Whatever f presses on belongs to other bones than it thinks: names, old to new; None: that piece is taken off again."""
    n = len(C.L); r = f(); L = []
    for q in C.L[n:]:
        b = names.get(q[7], q[7])
        if b: L.append((*q[:7], b, *q[8:]))
    C.L[n:] = L; return r
def aimed(C, at, q, a, e, h, out, lead, names, **k):
    """hand() of flesh.py at h, whatever the arm above it does: its palm lies flat, its fingers point out and ahead (lead)."""
    d = unit(lead); return called(C, lambda: hand(C, {'fore' + q: np.array(h) - d * .3, 'hand' + q: np.array(h)}, q, **k), names)
def stretch(C, a, b, bone, r=.034, belly=.4, side=None, cords=3, seed=0, bones=2):
    """A length of arm that has been pulled: two bones with a hollow between them, what muscle there is gathered at one end (belly: where), cords standing out along all of it."""
    a, b = np.array(a, float), np.array(b, float); d, f, u = basis(b - a, (0, -1, .2) if side is None else side); L = np.linalg.norm(b - a); C.on(bone); C.cap(a, b, r * .66, r * .52, .02)
    for i in range(bones): x = (i - (bones - 1) / 2) * r * 1.05; C.cap(a + d * r * .5 + u * x * 1.25, b - d * r * .4 + u * x * .95, r * .46, r * .42, r * .30)                                      # what one sees through the skin
    C.egg(a + d * L * belly + f * r * .42, (L * .24, r * .80, r * .92), (d, f, u), r * .7); C.egg(a + d * L * (belly + .10) - f * r * .46 + u * r * .2, (L * .30, r * .66, r * .78), (d, f, u), r * .7)
    for i in range(cords): x = (i - (cords - 1) / 2) / max(1, cords - 1); C.path([a + d * L * .30 + f * r * .8 + u * x * r * .9, a + d * L * .62 + f * r * (.98 - .1 * abs(x)) + u * x * r * 1.1, b - d * L * .03 + f * r * .62 + u * x * r * .8], [r * .13, r * .17, r * .14], r * .18, n=3)
    for e, k in ((a, 1.), (b, .9)): C.egg(e - f * r * .50, (r * .62, r * .60, r * .58), (d, f, u), r * .4); [C.egg(e + u * y * r * .80, (r * .56, r * .60, r * .50), (d, f, u), r * .4) for y in (-1, 1)]     # the heads of the bones
def worn(T, C, a, e, h, bone, r=.026, w=.050):
    """An elbow that has been bent further and oftener than an elbow is made for: the skin has split over it, and the roll of the joint looks out."""
    a, e, h = (np.array(p, float) for p in (a, e, h)); o = unit(unit(e - a) - unit(h - e)); n = unit(np.cross(e - a, h - e)); C.cap(e - n * w * .5, e + n * w * .5, r * .8, r * .8, .02, bone=bone)
    p = e + o * r * 1.02; t = np.cross(o, n); C.egg(p + o * r * .35, (w * 1.02, r * .52, r * .80), (n, o, t), .012, -1, bone); w *= 1.12
    T.add(tube([p - n * w, p - n * w * .62, p - n * w * .1, p + n * w * .1, p + n * w * .62, p + n * w], np.array([.55, 1.10, .74, .74, 1.05, .5]) * r * .92, 8), 'oldbone', bone=bone); T.spot(p, w * 1.25, (.20, .040, .030), .85, .6)
def pitched(a):
    """The rows of a face that looks up by so many degrees."""
    a = math.radians(a); return np.array([(1, 0, 0), (0, math.cos(a), -math.sin(a)), (0, math.sin(a), math.cos(a))])


@make
def kneeler():
    """He knelt down to wait his turn. That was before the floor was laid; it was laid round him, and then it grew in. His arms have been at it ever since: whatever he wants is further away than an arm."""
    T = Thing('kneeler', 191, height=1.50, scale=.95, **MEATISH); g = T.g
    at = {'hips': V3(0, .05, -.24), 'loin': V3(0, .37, -.27), 'spine': V3(0, .485, -.235), 'chest': V3(0, .69, -.10), 'neck': V3(0, .83, .075), 'head': V3(0, .865, .195), 'jaw': V3(0, .845, .225)}; kin = {'hips': None, 'loin': 'hips', 'spine': 'loin', 'chest': 'spine', 'neck': 'chest', 'head': 'neck', 'jaw': 'head'}; tips = {'jaw': V3(0, .80, .30)}
    for q, s in (('L', 1), ('R', -1)):
        P = [(.045, .775, .03), (.185, .775, .00), (.50, 1.40, .16), (.70, 1.02, .92), (.53, .090, 1.40), (.575, .035, 1.525)]
        for n, p, k in zip(('clav', 'arm', 'fore', 'hand', 'paw', 'fing'), P, ('chest', 'clav', 'arm', 'fore', 'hand', 'paw')): at[n + q] = V3(*p) * [s, 1, 1]; kin[n + q] = k if k == 'chest' else k + q
        tips['fing' + q] = V3(.63, .012, 1.68) * [s, 1, 1]
    T.at, T.kin, T.tips, T.rig = at, kins(kin), tips, 'kneeler'; names = list(at); C = Clay(.0052)
    # the man: what is left between the shoulders and the floor
    Q = trunk(C, {**at, 'hips': at['loin']}, .98, 1.0, .85, 0, .95, 0, .25, 1.05); C.L = [(*q[:7], {'hips': 'loin'}.get(q[7], q[7]), *q[8:]) for q in C.L]
    for q, s in (('L', 1), ('R', -1)):
        a, e, h, w = (at[n + q] for n in ('arm', 'fore', 'hand', 'paw')); fake = lambda x, y, z: {'arm' + q: x, 'fore' + q: y, 'hand' + q: z}
        C.egg(a + unit(e - a) * .05, (.062, .056, .060), None, .04, bone='arm' + q); stretch(C, a, e, 'arm' + q, .050, .34, (s, .2, .3), 2, bones=1); stretch(C, e, h, 'fore' + q, .043, .26, (0, -1, .5)); stretch(C, h, w, 'hand' + q, .038, .22, (s * .3, 0, 1), 4)
        for i in range(3): m0 = a + (e - a) * (.22 + .22 * i); C.egg(m0 + V3(-s * .012, -.052, -.012), (.060, .046 - .008 * i, .014), (unit(e - a), *basis(e - a, (0, -1, 0))[1:]), .03, bone='arm' + q)                          # the skin of it did not grow back when the arm grew out: it hangs
        worn(T, C, a, e, h, 'fore' + q, .030, .052); worn(T, C, e, h, w, 'hand' + q, .026, .046)
        N = aimed(C, at, q, a, h, w, 0, (s * .30, -.10, 1), {'hand' + q: 'paw' + q}, k=1.50, curl=.16, splay=.30, long=1.30, thick=.95, claw=.5)
        nn = len(C.L)
        for i in range(nn - 60 if nn > 60 else 0, nn):                      # the fingers are a bone of their own: they feel about
            t = C.L[i]
            if t[7] == 'paw' + q and min(t[1][2], (t[2] if t[0] == 'c' else t[1])[2]) > w[2] + .118: C.L[i] = (*t[:7], 'fing' + q, *t[8:])
        nails(T, N, 'fing' + q, .010, 'nail', 1.4)
        # thighs under him; from the knee down he is floor
        k0, k1, k2 = at['loin'] + [s * .085, -.03, .0], V3(s * .155, .155, .115), V3(s * .135, .075, -.34); C.cap(k0, k1, .066, .046, .03, bone='loin'); C.egg((k0 + k1) / 2 + [0, .012, 0], (.058, .050, .15), None, .03, bone='loin'); C.egg(k1 + [0, .015, .012], (.052, .048, .05), None, .02, bone='hips'); C.cap(k1, k2, .046, .038, .03, bone='hips'); C.egg(k2 + [0, .02, -.06], (.040, .035, .075), None, .02, bone='hips')
    F = pitched(20); p = face(C, at['head'] + [0, .035, .045], 1.06, F, mouth=.50, nose=.6, eyes=.9, gaunt=.85, brow=1.1, long=1.06); V, Fs, n = C.skin(lambda V, N: .0018 * nz(V, 16, 3) + .0011 * nz(V, 48, 4, 2)); W = C.weights(V, .018, names); ix = [names.index(b) for b in ('head', 'pawL', 'pawR', 'fingL', 'fingR')]
    knots = np.min([np.linalg.norm(V - at[n + q], axis=1) for n in ('fore', 'hand') for q in 'LR'], 0) < .085; v, f = fewer(V, Fs, 7100, np.clip(W[:, ix].sum(1) * .8 + knots * .5, 0, 1)); T.add((v, f, None), 'tanned', bone='*', fine=(V, n), W=C.weights(v, .018, names)); T.P[-1]['full'] = (V, Fs); teeth(T, p, 1.06, .50, 'head', 7, 'molar', .15, 1.35)
    for s in (-1, 1): e = p(s * .030, -.002, .072); T.add(lump(.0135, g, e, 0, 1), 'eyewhite', bone='head'); T.add(lump((.0062, .0062, .004), g, p(s * .030, .001, .0845), 0, 1), 'iris', bone='head')
    # what he kneels on: three flags, broken over the hump of it, and the gum that holds knee and stone together. It goes flat behind him, like a snail's foot
    for c, z, r in (((-.27, .062, .02), (.46, .115, .56), (3, 5, -5)), ((.24, .064, -.02), (.50, .12, .52), (2, -7, 6)), ((-.05, .058, -.52), (.72, .105, .44), (-4, 3, 2))): block(T, c, z, r, 'flagstone', .030, .012, 'hips')
    G = Clay(.012); [G.egg(c, r, None, .05, bone='hips') for c, r in (((0, .10, -.10), (.33, .085, .38)), ((.15, .125, .12), (.115, .075, .12)), ((-.15, .125, .12), (.115, .075, .12)), ((0, .055, -.62), (.36, .060, .36)), ((.05, .035, -.98), (.26, .036, .26)), ((-.10, .024, -1.22), (.13, .022, .16)), ((0, .045, .28), (.30, .045, .15)))]
    for a in np.linspace(.4, TAU - .4, 13): r = V3(math.sin(a) * .36, 0, math.cos(a) * .36 - .16); G.cap(r * [.5, 1, .5] + [0, .100, -.08], r + [0, .095 - .05 * (r[2] < -.35), 0], .050, .030, .05, bone='hips')      # it has run out over the stone in tongues
    gv, gf = skinned(T, G, 'gum', 1500, meaty(7, .010, .004, 3.4), bone='hips')
    for s in (-1, 1): [vessel(T, gv, gf, [(s * .12, .22, .03 - .1 * k), (s * (.26 + .05 * k), .15, -.10 - .14 * k), (s * .34, .09, -.30 - .18 * k), (s * .30, .06, -.52 - .2 * k)], .014, bone='hips', k=4) for k in range(2)]
    # a pilgrim still: the short cape, the hat on his back with the shell on it, the string of what he had meant to give
    u, fb = hem(v, f, C.weights(v, .018, names)[:, [names.index(n + q) for n in ('arm', 'fore', 'hand', 'paw') for q in 'LR']].sum(1) < .35)
    def back(P): w = np.zeros((len(P), len(names))); k = np.clip((P[:, 1] - .50) / .16, 0, 1); w[:, names.index('chest')] = k; w[:, names.index('spine')] = 1 - k; return w
    cl = shawl(T, at, 'weeds', 5, front=.10, back=.52, over=[(v[u], fb)], tris=1500, torn=.40, neck=.095, k=1., bone='*', W=back)
    sk = shawl(T, {**at, 'neck': at['spine'] + [0, -.075, .0]}, 'dun', 8, front=.30, back=.40, over=[(v, f), (gv, gf)], tris=1500, torn=.55, neck=.118, k=1., bone='*'); T.girdle([(v, f)], at['spine'] + [0, -.02, 0], (0, 1, .2), 1.5, .010, bone='spine', tail=.22, start=.6)
    c = V3(0, .80, -.36); d = unit((0, .72, -.62)); R = towards([0, 1, 0], d); P = [(.002, .105), (.070, .100), (.098, .070), (.104, .018), (.150, .004), (.205, -.010), (.232, .008)]; H = lathe(P, 20); T.add((H[0] @ R.T * [1.0, 1, 1.] + c, H[1], None), 'dark', bone='chest'); T.add((H[0] @ R.T + c - d * .012, H[1][:, ::-1], None), 'pit', bone='chest')
    o = c + R @ V3(0, .035, -.108); [T.add(tube([o + R @ V3(0, -.03, 0), o + R @ V3(math.sin(x) * .038, .012, -.014), o + R @ V3(math.sin(x) * .062, .050 * math.cos(x) + .006, -.004)], [.005, .010, .004], 5, flat=.5), 'oldbone', bone='chest') for x in np.linspace(-1.1, 1.1, 7)]
    for s in (-1, 1): T.add(tube(spline([c + V3(s * .10, .02, .05), V3(s * .13, .86, -.10), V3(s * .075, .845, .09), V3(s * .02, .70, .12)], 4), .006, 5), 'twine', bone='chest')
    livid(T, {**{k: at[k] for k in at}, 'shinL': at['loin'], 'shinR': at['loin'], 'footL': V3(.13, .09, -.3), 'footR': V3(-.13, .09, -.3)}, 1.1, LIVID, .0, SOOT)
    for q in 'LR':
        w, h = at['paw' + q], at['hand' + q]; T.spot(w, .10, LIVID, .75, .6, w + (h - w) * .22); T.spot(w + [0, 0, .06], .10, LIVID, .85, .55, at['fing' + q] * [1, .6, 1] + [0, 0, .16]); [T.spot(at[n + q], .055, (.24, .125, .09), .5, .6) for n in ('fore', 'hand')]
    for s in (-1, 1): T.spot((s * .15, .17, .12), .09, (.19, .095, .085), .6, .5)
    T.spot((0, .37, -.27), .16, (.15, .105, .115), .55, .6, (0, .22, -.2)); T.spot(p(0, -.066, .075), .035, (.045, .020, .022), .9, .5); T.spot(at['fingR'] + [0, 0, .08], .05, (.22, .018, .014), .75, .4); [T.spot(p(s * .03, 0, .075), .024, (.07, .045, .05), .7, .5) for s in (-1, 1)]
    outward(T); T.r['points'] = {'head': ('head', tuple(at['head'] + [0, .06, .10])), 'chest': ('chest', (0, .70, -.02)), 'mouth': ('head', tuple(p(0, -.066, .10))), 'handL': ('pawL', tuple(at['pawL'] + [0, 0, .08])), 'handR': ('pawR', tuple(at['pawR'] + [0, 0, .08]))}; return T


# five fingers, each of them an arm: (its bones, where it leaves the palm, its elbow, its wrist, the way its hand points)
FIVE = (('arm', 'fore', 'paw', 'L', (.185, .715, .235), (.395, .940, .475), (.505, .085, .640), (.35, 0, 1)),
        ('armM', 'foreM', 'pawM', '', (.045, .745, .285), (.100, .985, .640), (.120, .085, .860), (.05, 0, 1)),
        ('arm', 'fore', 'paw', 'R', (-.115, .730, .270), (-.240, .955, .600), (-.300, .085, .795), (-.25, 0, 1)),
        ('thigh', 'shin', 'foot', 'R', (-.245, .680, .110), (-.535, .900, .200), (-.660, .085, .300), (-.85, 0, .55)),
        ('thigh', 'shin', 'foot', 'L', (.240, .630, -.150), (.535, .840, -.208), (.660, .085, -.285), (1, 0, -.10)))
@make
def hand_of_hands():
    """Everybody who came laid a hand on the stone. It has kept them, and they have found each other. It runs on its fingers, and what it wants is to be held."""
    T = Thing('hand_of_hands', 223, height=1.10, scale=.98, **MEATISH); g = T.g; at = {'hips': V3(0, .64, .02), 'wrist': V3(0, .67, -.27), 'stump': V3(.01, .79, -.46), 'eye': V3(-.02, .795, .13)}; kin = {'hips': None, 'wrist': 'hips', 'stump': 'wrist', 'eye': 'hips'}; tips = {'stump': V3(.02, .97, -.68), 'eye': V3(-.02, .87, .17)}
    for a, f, p, q, A, E, H, D in FIVE: at[a + q], at[f + q], at[p + q] = V3(*A), V3(*E), V3(*H); kin[a + q], kin[f + q], kin[p + q] = 'hips', a + q, f + q; tips[p + q] = V3(*H) * [1, .15, 1] + unit(D) * .20
    T.at, T.kin, T.tips, T.rig = at, kins(kin), tips, 'hand_of_hands'; names = list(at); C = Clay(.0056); NL = []
    # the palm: a cushion of meat; what one sees of it is what has been laid on it
    C.egg((0, .640, .06), (.255, .082, .235), None, .05, bone='hips'); C.egg((0, .645, -.14), (.205, .092, .200), None, .06, bone='hips'); C.egg((.165, .610, -.08), (.115, .080, .170), None, .05, bone='hips'); C.egg((-.170, .620, -.02), (.090, .078, .190), None, .05, bone='hips')
    [C.cap(at['wrist'] + [s * .055, -.02, .06], at['stump'] + [s * .030, 0, 0], .105, .088, .06, bone='wrist') for s in (-1, 1)]; [C.cap(at['stump'] + [s * .03, -.03, .035], (.015 + s * .034, .895, -.595), .086, .074, .05, bone='stump') for s in (-1, 1)]
    for i, (a, f, p, q, A, E, H, D) in enumerate(FIVE):
        A, E, H = V3(*A), V3(*E), V3(*H); n = {'armL': a + q, 'foreL': f + q, 'handL': p + q}; called(C, lambda: armof(C, {'armL': A, 'foreL': E, 'handL': H}, 'L', .45, 1.18, (1.42, 1.46, 1.44, 1.36, 1.50)[i]), n); C.cap(A * [.72, 1, .72] + [0, -.012, .0], A + (E - A) * .16, .074, .062, .045, bone='hips'); C.egg(A + (E - A) * .10, (.074, .066, .072), None, .035, bone=a + q); C.cap(A, A + (E - A) * .62, .056, .038, .03, bone=a + q)
        NL += [(aimed(C, at, 'LRLRL'[i], A, E, H, 0, V3(*D) + [0, -.16, 0], {'handL': p + q, 'handR': p + q}, k=1.42, curl=(.30, .18, .26, .34, .22)[i], splay=.26, long=(1.12, 1.18, 1.1, 1.05, 1.1)[i], claw=.35), p + q)]
        worn(T, C, A, E, H, f + q, .027, .046)
    for A in (FIVE[0], FIVE[1], FIVE[2], FIVE[3]): A = V3(*A[4]); C.path([(A[0] * .30, .742, -.20), (A[0] * .62, .738, .0), A + [0, .024, -.04]], [.012, .015, .026], .024, bone='hips')                         # the long bones, as on anybody's hand
    # the back of it: hand over hand over hand, each holding on to the next
    top = lambda x, z: .640 + .088 * math.sqrt(max(.02, 1 - (x / .30) ** 2 - ((z - .02) / .36) ** 2))
    LAID = [((.240, .160), (-1, -.02), 1.80, .34, .16), ((-.245, .060), (1, .06), 1.86, .36, .14), ((.225, -.060), (-1, .04), 1.80, .38, .12), ((-.215, -.150), (1, .02), 1.76, .36, .16), ((.050, -.335), (-.22, 1), 1.55, .26, .20)]
    for j, ((x, z), (dx, dz), k, cu, sp) in enumerate(LAID):
        d = unit((dx, 0, dz)); h = V3(x, top(x * .82, z) + (.040 if j % 2 else .024) + (.045 if j == 4 else 0), z); m = h + d * .16; dy = (top(m[0], m[2]) - top(x * .82, z)) / .16; NL += [(called(C, lambda: hand(C, {'foreL': h - unit(V3(d[0], dy * .5 + .10, d[2])) * .3, 'handL': h}, 'L', k=k, curl=cu, splay=sp, long=1.1, thick=1.05), {'handL': 'hips' if j < 4 else 'wrist'}), 'hips' if j < 4 else 'wrist')]
        r = h - d * .075 - UP * .070; C.cap(h, r, .031, .034, .035, bone='hips' if j < 4 else 'wrist')
    for x, z, dx, dz, k in ((.10, .315, .3, .95, 1.1), (-.20, .285, -.55, .8, 1.05), (.285, .055, 1, .35, 1.1)): d = unit((dx, -.9, dz)); h = V3(x, .665, z); C.cap(h + d * .035, V3(x * .75, .660, z * .72), .028, .042, .03, bone='hips'); NL += [(called(C, lambda: hand(C, {'foreL': h - d * .3, 'handL': h}, 'L', k=k * 1.1, curl=.5, splay=.14, long=1.1), {'handL': 'hips'}), 'hips')]          # some have not found one yet
    # what a palm has in it here is a mouth
    R = np.array([(1., 0, 0), (0, .10, .995), (0, -.995, .10)]); c = V3(0, .558, -.01); maw(C, c, R, .30, .22, .10, .024, bone='hips')
    P = at['eye'] + [0, .000, .010]; C.egg(P, (.082, .044, .070), None, .02, bone='hips'); C.egg(P + [0, .034, .012], (.052, .035, .042), None, .010, -1, 'hips')
    V, F, N = C.skin(lambda V, N: .0016 * nz(V, 18, 3) + .0011 * nz(V, 50, 4, 2)); W = C.weights(V, .016, names); paws = W[:, [names.index(p + q) for _, _, p, q, *_ in FIVE]].sum(1); knots = np.min([np.linalg.norm(V - at[b + q], axis=1) for _, b, _, q, *_ in FIVE], 0) < .06; up_ = np.maximum(np.clip((V[:, 1] - .66) / .05, 0, 1) * (W[:, 0] > .5), knots * .8)
    v, f = fewer(V, F, 9100, np.clip(paws * .70 + up_ * .75, 0, 1)); T.add((v, f, None), 'tanned', bone='*', fine=(V, N), W=C.weights(v, .016, names)); T.P[-1]['full'] = (V, F)
    for L, b in NL: nails(T, L, b, .004, 'nail', 1.35)
    bite(T, c, R, .30, .22, 8, .074, bone='hips', stuff='molar', deep=-.006, gone=.06, blunt=.9, tongue=True, lick=.34); eye(T, P + [0, .018, .010], unit((-.05, .86, .50)), .052, .95, 'eye', lids='gum', pupil=.40)
    # the wrist: cut a long time ago, and dressed since as one dresses a relic
    e = V3(.015, .905, -.607); d = unit(e - at['stump']); u = unit(np.cross(d, [1., 0, 0])); m = lump((.090, .030, .086), g, (0, 0, 0), .10, 2); T.add((m[0] @ towards([0, 1, 0], d).T + e + d * .004, m[1], None), 'shed', bone='stump'); [T.add(tube([e + s * V3(.040, 0, 0) - d * .10, e + s * V3(.038, 0, 0) + d * .06, e + s * V3(.036, .008, 0) + d * (.150 - .045 * s), e + s * V3(.030, .02, 0) + d * (.175 - .05 * s)], [.027, .022, .024, .006], 7), 'oldbone', bone='stump') for s in (-1, 1)]
    for i, x in enumerate(np.linspace(0, TAU, 9)[:-1]): o = V3(math.cos(x), 0, 0) * .095 + u * math.sin(x) * .080; l = g.uniform(.05, .14); T.add(tube([e + o * 1.0 - d * .05, e + o * 1.10 + d * l * .35, e + o * (1.35 + l) + d * l * .55 - UP * l * .3, e + o * (1.45 + l) + d * l * .3 - UP * l * .9], [.030, .028, .020, .005], 6, flat=.35), ('tanned', 'gum')[i % 2], bone='stump')      # where it was torn off, not cut
    for t, w, stuff, r in ((.30, .017, 'gilt', .121), (.52, .012, 'gilt', .117), (.86, .020, 'rust', .112)): p = at['wrist'] + (at['stump'] - at['wrist']) * t + V3(0, .0, .0); dd = unit(at['stump'] - at['wrist']); Q = towards([0, 1, 0], dd); a = np.linspace(0, TAU, 19); T.add(tube([p + Q @ V3(math.cos(x) * r * 1.04, .012 * math.sin(2 * x + t * 9), math.sin(x) * r * 1.02) for x in a], w, 6, flat=.7), stuff, bone='wrist')
    T.coil(at['stump'] + d * .055, d, (.107, .104), 3.3, .017, 'stump', 'dun', flat=.45); [T.add(tube(spline([at['stump'] + V3(s * .09, .02, .02), at['stump'] + V3(s * .15, -.06, -.02), at['stump'] + V3(s * .14, -.20 - .06 * s, -.05), at['stump'] + V3(s * .16, -.30 - .10 * s, -.03)], 4), .022, 5, flat=.22), 'dun', bone='stump') for s in (-1, 1)]
    for a, _, _, q, A, E, H, D in FIVE:          # where each arm has been sewn in
        A, E = V3(*A), V3(*E); dd = unit(E - A); Q = towards([0, 1, 0], dd); T.stitches([A + dd * .055 + Q @ V3(math.cos(x) * .085, 0, math.sin(x) * .085) for x in np.linspace(0, TAU, 16)], on(v, f), 11)
    for (a, _, p, q, A, E, H, D), tone in zip(FIVE, ((.27, .215, .155), (.20, .165, .135), (.285, .235, .175), (.185, .150, .140), (.245, .20, .15))):
        A, E, H = V3(*A), V3(*E), V3(*H); T.spot((A + E) / 2, .15, tone, .8, .5, E + (H - E) * .3); T.spot(H, .13, tuple(np.array(LIVID) * 1.5), .5, .9, H + (E - H) * .42); T.spot(H, .10, tuple(np.array(LIVID) * 1.3), .6, .8, H + (E - H) * .18); T.spot(H + unit(D) * .13 - [0, .03, 0], .09, SOOT, .45, .6); T.spot(A, .075, (.20, .070, .055), .6, .7)
    for j, ((x, z), (dx, dz), *_) in enumerate(LAID): T.spot((x, .73, z), .09, ((.30, .25, .18), (.19, .155, .145), (.26, .20, .15), (.29, .235, .185), (.21, .165, .125), (.27, .22, .17), (.23, .185, .15))[j], .7, .5, (x + dx * .13, .74, z + dz * .13)); T.spot((x + dx * .19, .745, z + dz * .19), .04, LIVID, .55, .5)
    T.spot(c, .17, (.20, .075, .070), .7, .5); T.spot(e, .10, (.13, .030, .025), .8, .5); T.spot(P, .075, (.17, .075, .070), .75, .5)
    outward(T); T.r['points'] = {'head': ('hips', tuple(P + [0, .05, .03])), 'chest': ('hips', (0, .64, 0)), 'mouth': ('hips', tuple(c)), 'handL': ('pawL', tuple(tips['pawL'])), 'handR': ('pawR', tuple(tips['pawR']))}; return T
