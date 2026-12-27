"""The Altar Beneath the Meat: those of its pilgrims that do not go on two legs any more. One has grown to the floor he knelt on, one is all the hands that ever touched the stone, one is what was left when somebody was taken out.

    blender -b --factory-startup -P tools/blend/run.py -- altarbeasts <where> [kneeler hand_of_hands veil_of_skin]"""
import flesh
from altarwords import *
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = worded(f); return f
MEATISH = dict(body=1, sat=.80, light=1.20, blood=.22, cloud=.08, grit=.8, look='own', hue=((1.02, .98, .97), .12), land=('dust', .03))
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


@make
def veil_of_skin():
    """Somebody was taken out of this, carefully, through the back, and nobody has told it. It still keeps the shape of a day when it was full; it has tried others since."""
    T = Thing('veil_of_skin', 251, height=1.60, scale=1.0, **{**MEATISH, 'light': 1.24, 'blood': .16}); g = T.g
    LINE = [(0, 1.335, .330), (0, 1.300, .060), (0, 1.120, -.250), (0, .820, -.480), (0, .500, -.680), (0, .200, -.980)]; ROW = np.array([0, .19, .41, .62, .82, 1.0]); MID = ['chest', 'loin', 'hips', 'tail', 'hem']
    Q = np.array(LINE, float); fine_ = np.array(spline(LINE, 12)); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(fine_, axis=0), axis=1))]; L /= L[-1]; mid = lambda v: np.array([np.interp(v, L, fine_[:, i]) for i in range(3)]).T
    ROW = np.array([L[12 * i] for i in range(6)])
    half = lambda v: np.interp(v, [0, .035, .10, .24, .50, .78, 1.0], [.10, .34, .58, .74, .80, .80, .74]); drop = lambda v: np.interp(v, [0, .05, .14, .4, .7, 1.0], [.02, .16, .36, .34, .20, .05])
    def S(u, v, lift=0.):
        """The skin itself: u from side to side, v from the neck to the hem."""
        u, v = np.asarray(u, float), np.asarray(v, float); c = mid(v); d = mid(np.minimum(v + .02, 1)) - mid(np.maximum(v - .02, 0)); d /= np.linalg.norm(d, axis=-1, keepdims=True); n = np.stack([0 * u, -d[..., 2], d[..., 1]], -1); n = n * np.sign(n[..., 1:2] + 1e-9)
        f = np.sin(u * 8.6 + 1.7 * v + .8 * np.sin(v * 5)) * .034 * v ** 1.2 + np.sin(u * 17 - v * 3.1 + 2) * .012 * v + .020 * np.exp(-(u / .11) ** 2) * (1 - v) - .016 * np.exp(-((np.abs(u) - .20) / .10) ** 2) * np.exp(-((v - .22) / .16) ** 2)
        P = c + np.stack([u * half(v) * (1 - .05 * u * u), -drop(v) * np.abs(u) ** 1.75, (.10 - .22 * v) * np.abs(u) ** 2 * (1 - v)], -1); return P + n * (f + lift)[..., None] if np.ndim(f) else P + n * (f + lift)
    at = dict(zip(MID, Q[:5])); kin = {b: (MID[i - 1] if i else None) for i, b in enumerate(MID)}; tips = {'hem': Q[5]}
    at['neck'] = V3(0, 1.345, .400); at['head'] = V3(0, 1.375, .520); at['jaw'] = V3(0, 1.335, .575); kin.update(neck='chest', head='neck', jaw='head'); tips['jaw'] = V3(0, 1.16, .66)
    for q, s in (('L', 1), ('R', -1)):
        for i, b in enumerate(('wa', 'wb', 'wc', 'wd', 'we')): v = (ROW[i] + ROW[i + 1]) / 2 if i < 4 else .93; at[b + q] = S(np.array(s * .42), np.array(v)); kin[b + q] = MID[i]; tips[b + q] = S(np.array(s * .98), np.array(v))
        A = S(np.array(s * .84), np.array(.085)); at['arm' + q], at['fore' + q], at['hand' + q] = A, A + V3(s * .175, -.180, .215), A + V3(s * .160, -.450, .400); kin.update({'arm' + q: 'wa' + q, 'fore' + q: 'arm' + q, 'hand' + q: 'fore' + q}); tips['hand' + q] = A + V3(s * .145, -.655, .500)
    T.at, T.kin, T.tips, T.rig = at, kins(kin), tips, 'veil_of_skin'; names = list(at)
    # whose each point of the sheet is: along the line from one bone to the next, and out to the side
    cen = np.r_[(ROW[:5] + ROW[1:]) / 2]
    def share(u, v):
        W = np.zeros((len(u), len(names))); k = np.clip((np.abs(u) - .22) / .46, 0, 1); k = k * k * (3 - 2 * k)
        for i in range(5):
            h = np.interp(v, cen, np.eye(5)[i])
            W[:, names.index(MID[i])] += h * (1 - k)
            for q, m in (('L', u > 0), ('R', u <= 0)): W[:, names.index(('wa', 'wb', 'wc', 'wd', 'we')[i] + q)] += h * k * m
        return W
    nu, nv = 40, 38; I, J = np.meshgrid(np.linspace(-1, 1, nu + 1), np.linspace(0, 1, nv + 1)); u, v = I.ravel(), J.ravel(); F = grid(None, nu, nv); V = S(u, v)
    # the edge is worn thin and has torn; and down the back is where they went in. It has been laced up again by somebody in a hurry
    edge = 1 - .15 * np.clip(.4 + nz(np.column_stack([u * 0 + np.sign(u) * 3, v * 7, v * 0]), 1.3, 5) * 1.5, 0, 1) - .05 * np.sin(v * 41 + np.sign(u)) ** 2; slit = .058 * np.sin(np.clip((v - .10) / .46, 0, 1) * math.pi) ** .7 * (1 + .55 * nz(np.column_stack([np.sign(u) * 4, v * 16, v * 0]), 1., 9)); hole = np.zeros(len(u), bool)
    for a, b, r in ((.55, .60, .085), (-.66, .74, .075), (-.38, .86, .06), (.30, .82, .05), (.72, .34, .06)): hole |= np.hypot((u - a) * .8, (v - b) * 1.5) < r * (1 + .3 * np.sin(8 * np.arctan2(v - b, u - a)))
    keep, f0 = hem(V, F, (np.abs(u) < edge) & (np.abs(u + .03 * np.sin(v * 9)) >= slit * .98 - (slit < .004)) & ~hole); V, u, v = V[keep], u[keep], v[keep]; n = normals(V, f0)
    if n[:, 1].sum() < 0: f0 = f0[:, ::-1]; n = -n
    E = np.sort(np.concatenate([f0[:, [0, 1]], f0[:, [1, 2]], f0[:, [2, 0]]]), 1); E, k = np.unique(E, axis=0, return_counts=True); E = E[k == 1]
    for _ in range(4):                                                # nothing tears along the threads of a grid
        X = np.zeros_like(V); k = np.zeros(len(V)); np.add.at(X, E[:, 0], V[E[:, 1]]); np.add.at(X, E[:, 1], V[E[:, 0]]); np.add.at(k, E.ravel(), 1); m = k > 0; V[m] = V[m] * .5 + X[m] / k[m, None] * .5
    W = share(u, v); Wf = lambda P: W[[int(((V - p) ** 2).sum(1).argmin()) for p in P]]; UV = np.column_stack([u * .8, v * 1.95])
    def cling(n0):
        for p in T.P[n0:]: p['bone'] = '*'; p['W'] = Wf(p['V'])
    n0 = len(T.P); face_up = lambda a, b, l=.006: S(np.array(float(a)), np.array(float(b)), l)
    for s in (-1, 1): T.rope([face_up(-.03 * math.sin(b * 9) + s * (.016 + .058 * math.sin(max(0, min(1, (b - .10) / .46)) * math.pi) ** .7), b, .010) for b in np.linspace(.085, .575, 12)], .0095, None, 'tanned', 5, 2)                  # the lips of it have rolled back
    for i, b in enumerate(np.linspace(.135, .53, 8)): w = .040 + .070 * math.sin((b - .10) / .46 * math.pi) ** .7 + g.uniform(0, .02); o = -.03 * math.sin(b * 9); T.add(tube([face_up(o - w, b, .010), face_up(o - w * .45, b + .012, .028), face_up(o + w * .45, b + .022, .028), face_up(o + w, b + .034, .010)], .0062, 5), 'twine'); i % 3 != 1 and T.add(tube([face_up(o + w, b, .012), face_up(o, b + .018, .034), face_up(o - w, b + .034, .012)], .0055, 5), 'twine')
    T.add(tube([face_up(.03, .565, .012), face_up(.05, .62, .02), face_up(.02, .68, .012), face_up(.045, .73, .015)], .006, 5), 'twine')
    # the hem is sewn over a cord, and fringed with what was over
    H = [face_up(a, .985, -.004) for a in np.linspace(-.86, .86, 25)]; T.add(tube(H, .0125, 6, shape=lambda a, i: 1 + .22 * math.cos(2 * a + i * 2.1)), 'tanned'); [T.add(tube([face_up(a - .010, .955, .008), face_up(a + .004, .985, .016), face_up(a + .014, 1.0, -.012)], .0042, 4), 'twine') for a in np.linspace(-.82, .82, 24)]
    for i, a in enumerate(np.linspace(-.83, .83, 15)):
        p = face_up(a, .99, -.006); l = g.uniform(.10, .20); w = g.uniform(.012, .024); e = V3(g.normal(0, .03), -.35 * l, -l); T.add(tube([p, p + e * .5 + [0, .012, 0], p + e], [w, w * .8, w * .25], 5, flat=.18), ('tanned', 'gum')[i % 3 == 1])
        if i % 4 == 2: tooth(T, p + e * .55, (0, -.6, -.8), .036, .018, stuff='molar', n=5)
    for s in (-1, 1):
        for b in np.linspace(.20, .90, 9): k = np.abs(u - s * .84) + np.abs(v - b) * 3; p = V[k.argmin()]; l = g.uniform(.07, .17); T.add(tube([p, p + V3(s * l * .5, -l * .55, -.02), p + V3(s * l * .62, -l, -.05)], [.017, .013, .004], 5, flat=.2), ('tanned', 'gum')[int(b * 10) % 3 == 0])
    cling(n0)
    # sleeves: arms with nobody's arms in them
    for q, s in (('L', 1), ('R', -1)):
        a, e, h = at['arm' + q], at['fore' + q], at['hand' + q]; P = spline([S(np.array(s * .46), np.array(.15), -.035), a + V3(-s * .015, .0, .0), a + (e - a) * .5 + V3(0, .012, 0), e, e + (h - e) * .5, h], 3); m = len(P); T.add(tube(P, np.interp(np.linspace(0, 1, m), [0, .15, .45, .62, .9, 1], [.045, .100, .074, .062, .042, .036]), 9, flat=.36, shape=lambda x, i: 1 + .10 * math.sin(2 * x + i * 1.7) + .07 * math.cos(5 * x + i * .9)), 'tanned', bone='*'); X = T.P[-1]; D = np.zeros((len(X['V']), len(names)))
        for b, A, B in (('wa' + q, S(np.array(s * .3), np.array(.13)), S(np.array(s * .62), np.array(.12))), ('arm' + q, a, e), ('fore' + q, e, h), ('hand' + q, h, h + (h - e) * .4)): D[:, names.index(b)] = 1 / (np.min([np.linalg.norm(X['V'] - (A + (B - A) * t), axis=1) for t in np.linspace(0, 1, 9)], 0) + .03) ** 5
        D[D < D.max(1, keepdims=True) * .06] = 0; X['W'] = D / D.sum(1, keepdims=True)
        d = unit(h - e); o = V3(s, 0, 0); T.add(tube([h - d * .02, h + d * .035, h + d * .085], [.036, .045, .040], 8, flat=.34), 'tanned', bone='hand' + q)
        for i, x in enumerate((-.034, -.012, .011, .032)): b = h + d * .075 + unit(np.cross(d, [0, .3, 1.])) * x; l = (.082, .100, .092, .070)[i]; T.add(tube([b, b + d * l * .45 + V3(0, 0, .010), b + d * l * .8 + V3(x * .5, 0, -.004), b + d * l + V3(x * .7, 0, -.016)], [.0125, .0118, .0105, .0045], 6, flat=.45), 'tanned', bone='hand' + q)
        b = h + d * .02 + V3(-s * .036, 0, .01); T.add(tube([b, b + d * .045 + V3(-s * .022, 0, .012), b + d * .085 + V3(-s * .026, 0, .004)], [.014, .012, .004], 6, flat=.45), 'tanned', bone='hand' + q); T.stitches([a + (e - a) * .02 + V3(0, .02, .0) + V3(math.cos(x) * .02, math.sin(x) * .10, math.sin(x) * .05) for x in np.linspace(0, TAU, 9)], lambda p: (np.array(p), V3(s, .2, .2)), 7)
        for p in T.P[-7:]: p['bone'] = 'arm' + q
    # the face came off with the rest. It hangs from the forehead, and it is longer than it was
    C = Clay(.0042); R = pitched(16); K = 1.22; p = face(C, at['head'] + [0, .015, .0], K, R, mouth=.66, nose=.75, eyes=.0, gaunt=1.0, brow=.55, jaw=.7, crown=.55, long=1.32); [C.egg(p(s * .031, .002, .086), (.020 * K, .023 * K, .022 * K), None, .014, -1, 'head') for s in (-1, 1)]; C.cap(p(0, .03, -.05), at['neck'] + [0, .0, .0], .062, .070, .05, bone='neck'); C.cap(at['neck'], (0, 1.322, .285), .070, .058, .05, bone='neck')
    Vh, Fh, Nh = C.skin(lambda V, N: .0022 * nz(V * [1, .35, 1], 24, 3) + .0010 * nz(V, 60, 4, 2)); mu = at['head'] + [0, .02, .02]; z = (Vh - mu) @ R[2]; z2 = np.where(z < .02, .02 + (z - .02) * .62, z); far = np.clip((Vh[:, 2] - .43) / .06, 0, 1); Vh = Vh + ((z2 - z) * far)[:, None] * R[2]; Vh = Vh + normals(Vh, Fh) * (.010 * nz(Vh * [1, .4, 1], 9, 7) * np.clip(-z / .05 + .6, 0, 1) * far)[:, None]; Wh = C.weights(Vh, .020, names); a_, b_ = fewer(Vh, Fh, 2700, np.clip((z + .01) / .05, 0, 1) * .6); T.add((a_, b_, None), 'tanned', bone='*', fine=(Vh, normals(Vh, Fh)), W=C.weights(a_, .020, names)); T.P[-1]['full'] = (Vh, Fh)
    for s in (-1, 1): [T.add(tube([p(s * (.031 + x * .012), .018 - abs(x) * .010, .094), p(s * (.031 + x * .008), .000, .098), p(s * (.031 + x * .014), -.018, .092)], .0024, 4), 'twine', bone='head') for x in (-1, 0, 1)]          # and those they have sewn up
    T.add(lump((.040, .054, .016), g, p(0, -.080, .030), 0, 1), 'pit', bone='jaw')
    sk = on(a_, b_); up_ = lambda q, h: (lambda c_, n_: c_ + n_ * h)(*sk(q))
    for i in range(19): x = -1.35 + 2.7 * i / 18 + g.normal(0, .05); y = .085 - .050 * abs(x) ** 1.5 + g.normal(0, .006); o = up_(p(math.sin(x) * .055, y + .02, .035 - .02 * abs(x)), .002); o1 = up_(p(math.sin(x) * .085, y - .02, -.015), .010); o2 = up_(p(math.sin(x) * .090, y - .085, -.020), .014); l = g.uniform(.10, .36); T.add(tube(spline([o, o1, o2, o2 + V3(math.sin(x) * .015, -l * .5, .005), o2 + V3(g.normal(0, .03), -l, .02 + g.normal(0, .02))], 3), np.interp(np.linspace(0, 1, 13), [0, .3, .6, 1], [.010, .015, .012, .003]), 4, flat=.45), 'pupil', bone='head')
    outward(T)
    # the sheet itself, last: outside it is somebody; inside it is dark, and has nothing in it at all
    m = len(V); k = V + n * (.006 * nz(V * [1, 1, .6], 7, 3) + .004 * nz(V, 19, 4) + .0018 * nz(V, 52, 6, 2))[:, None]; T.add((V, f0, UV), 'tanned', bone='*', fine=(k, normals(k, f0)), W=W); T.P[-1]['cloth'] = True; T.add((V - n * .007, f0[:, ::-1], UV), 'liver', bone='*', W=W)
    BR = [((0, .07), (0, .98), .030, .42), ((-.18, .16), (-.36, .50), .050, .35), ((.18, .16), (.36, .50), .050, .35)]                       # where the spine was, and the shoulder blades
    for (a, b), (c, d), r, kk in BR: T.spot(face_up(a, b), r, (.15, .098, .085), kk, .6, face_up(c, d))
    for a, b, r, c, kk in ((-.80, .62, .22, LIVID, .5), (.84, .56, .22, LIVID, .5), (.30, 1.02, .20, (.12, .088, .092), .6), (-.30, 1.02, .20, (.12, .088, .092), .6), (0, 1.04, .20, (.11, .082, .088), .6), (.76, 1.0, .22, SOOT, .6), (-.76, 1.0, .22, SOOT, .6), (.12, .30, .08, (.22, .05, .04), .6), (-.13, .38, .09, (.22, .05, .04), .6), (.55, .58, .10, (.18, .06, .05), .55), (-.66, .72, .09, (.18, .06, .05), .55)): T.spot(face_up(a, min(b, 1.)), r, c, kk, 1.)
    for q in 'LR': h = at['hand' + q]; T.spot(h, .10, LIVID, .7, .8, h + (at['fore' + q] - h) * .35); T.spot(tips['hand' + q], .10, SOOT, .7, .6)
    [T.spot(p(s * .031, .0, .085), .034, (.10, .050, .050), .75, .6) for s in (-1, 1)]; T.spot(p(0, -.092, .08), .046, (.12, .045, .042), .75, .6)
    T.r['points'] = {'head': ('head', tuple(p(0, 0, .09))), 'chest': ('chest', (0, 1.30, .2)), 'mouth': ('jaw', tuple(p(0, -.09, .10))), 'handL': ('handL', tuple(tips['handL'])), 'handR': ('handR', tuple(tips['handR']))}; return T
