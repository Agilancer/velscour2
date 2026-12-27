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
        for m0, b, k in ((e, 'fore', .050), (h, 'hand', .043)): d0 = unit(m0 - (a if b == 'fore' else e)); d1 = unit((h if b == 'fore' else w) - m0); C.egg(m0 + unit(d0 - d1) * .012, (k, k * .96, k * .9), None, .022, bone=b + q); C.egg(m0 + unit(d0 - d1) * k * .72, (k * .5, k * .5, k * .5), None, .016, bone=b + q)      # each elbow a knot, with the point of it outside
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
    T.r['points'] = {'head': ('head', tuple(at['head'] + [0, .06, .10])), 'chest': ('chest', (0, .70, -.02)), 'mouth': ('head', tuple(p(0, -.066, .10))), 'handL': ('pawL', tuple(at['pawL'] + [0, 0, .08])), 'handR': ('pawR', tuple(at['pawR'] + [0, 0, .08]))}; return T
