"""The rank and file of the Abandoned Barracks: who still falls in when the drum beats (barr_wear.py has what they are issued with, flesh.py who is in it)."""
from barr_wear import *
from barr_arms import *
import flesh as M
BOOK = {}
vec = np.array
def make(f): BOOK[f.__name__] = f; return f
def palm(at, q, k=1.):
    """The middle of a closed hand, and which way the thing in it lies: across the knuckles, forwards."""
    e, h = at['fore' + q], at['hand' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; return h + (d * .066 - u * .026) * k, f, d, u


@make
def rank_and_file():
    """He froze at attention, and he was told that nobody falls out until the roll has been called. His hands have grown on to the spear."""
    T = Thing('rank_and_file', 201, body=1, sat=.86, light=1.0, blood=.20, height=1.86, S=1024, out=1024, land=('hoar', .045), fingers=0); g = T.g; at = T.at = joints(1.86, 1.00, 1.04, 1.03, .50, -.02, neck=.90); k = at['neck'][1] / 1.56
    q = man(T, at, wide=.98, deep=.94, gaunt=.72, bulk=.96, tris=4200, stuff=SKIN, head=dict(mouth=.42, nose=.60, eyes=.75, gaunt=.95, ears=(1, 0), brow=1.15, jaw=1.05, long=1.06), hands=dict(L=dict(curl=1.55, splay=.02), R=dict(curl=1.5, splay=.02)), feet=None, claws=.002, seed=5)
    p, hk, m = q.head; teeth(T, p, hk, m, n=8, gone_=.35); cold(T, at, k); bare(T, shows(at, k, neck=.030, slim=.115))
    # from the skin outwards: hose, a quilted coat to the knee, a shirt of mail over it, and over all of it what is left of the house's tabard
    L = garb(T, at, 'barr_hose', trunk=(-.045, -.020, .020), legs=(.094, .072, .056), wide=.96, folds=.011, tris=1100, seed=12, rest=(1., .34)); S = garb(T, at, 'barr_quilt', arms=(.074, .060, .050), wide=.98, folds=.008, tris=900, seed=11, rest=(.96, 1.)); V, F = jacket(T, at, 'barr_mail', trunk=(.036, .030, .026), arms=(.084, .074, .060), wide=.98, deep=.98, folds=.005, tris=1900, seed=13, rest=(.03, 1.), stand=.020, neck=.074)
    sk = skirt(T, at, [(V, F), L], seed=13, long=.46, torn=.20, tris=1200); tb = tabard(T, at, [(V, F), *sk], seed=14, no='17', y_no=-.43, h=.095, wide=.158, long=.40, tris=1100); belt(T, at, [(V, F), *sk, *tb], seed=3); bracer(T, at, k=k); wound_legs(T, at, k, seed=14); greave(T, at, 'L', k); spaulder(T, at, 'R', k, 3)
    coif(T, p, hk, at, k, seed=4); kettle(T, p, hk, tilt=(-5, 0, 6), dent=(.9, 1.))
    o = on(V, F)(at['chest'] + vec([0, -.06, -.6]) * k)[0] + vec([.01, -.02, -.085]) * k; shield(T, o, (.0, .10, -1.), (.16, 1, 0), .60, .43, k, seed=5); baldric(T, V, F, at, 1)
    c, f, d, u = palm(at, 'R', k); spear(T, c - f * .50 * k, c + f * 1.34 * k, u, 'handR', k); T.coil(c, f, .026 * k, 3, .0065 * k, bone='handR', stuff='barr_wrap')
    # what killed him, long before the frost: a bolt through mail and coat, and he kept his place
    s, n = body_front(*tb[0], at['chest'][1] - .10 * k, .075 * k); T.add(tube([s - n * .03, s + n * .055 * k + vec([.010, .012, 0]) * k], .0075 * k, 5), 'barr_deal', bone='chest'); T.spot(s, .018 * k, (.012, .008, .008), 1, .9); bleed(T, s + n * .004, (0, -1, .1), .036 * k, .30 * k, 4); bleed(T, at['handR'] + d * .02, d, .03 * k, .10 * k, 3)
    # the hand that cannot let go: black with frost, and the ice has grown over fist, shaft and half the forearm
    c_, f_, d_, u_ = palm(at, 'R', k); e_ = at['foreR']; h_ = at['handR']; T.spot(c_, .075 * k, (.030, .026, .034), .96, .5, h_)
    for a_, r_ in ((h_ + (e_ - h_) * .34, .050), (h_ + (e_ - h_) * .16, .055), (h_, .058)): T.add(lump(vec([r_, .036, r_]) * k, g, a_, .22, 1), 'barr_ice', bone='foreR' if r_ < .058 else 'handR')
    for t_, r_, b_ in ((-.13, .030, .05), (-.085, .046, .06), (-.03, .054, .06), (.03, .055, .06), (.085, .046, .06), (.135, .028, .05)): T.add(lump(vec([r_, b_ * .62, r_]) * k, g, c_ + f_ * t_ * k, .26, 1), 'barr_ice', bone='handR')
    for i in range(6): p_ = c_ + f_ * (-.10 + .042 * i) * k + d_ * .030 * k; l_ = g.uniform(.05, .12) * k; T.add(tube([p_, p_ - UP * l_ * .5 + d_ * .004, p_ - UP * l_ + d_ * .006], vec([.012, .008, .001]) * k, 5), 'barr_ice', bone='handR')
    return T


# ------------------------------------------------------------------------------------------------ who would not stand in it any longer
def blade(T, a, d, n, w, l, bone, stuff='barr_rk_vane', th=.24):
    """The feathers of an arrow as one flat solid blade, a ridge along either face. Two leaves of cloth back to back vanish at the level of detail a phone draws; this does not."""
    n = unit(n - d * (n @ d)); s = np.cross(d, n); V = np.array([a + d * t + e * h for t, h in ((.010, .010), (.030, w), (l * .74, w * .88), (l, .008)) for e in (s, n * th, -s, -n * th)]); F = np.array([q for i in range(3) for j in range(4) for A in [(i * 4 + j, i * 4 + (j + 1) % 4, i * 4 + 4 + j, i * 4 + 4 + (j + 1) % 4)] for q in ((A[0], A[1], A[2]), (A[1], A[3], A[2]))] + [(0, 2, 1), (0, 3, 2)]); N = normals(V, F); F = F if N[5] @ n > 0 else F[:, ::-1]; T.add((V, F, None), stuff, bone=bone)


def arrow(T, a, b, bone, r=.0062, head=True, vanes=True, w=.030, l=.13, stuff='barr_deal'):
    """An arrow from its nock a to its point b: a shaft of ash, three feathers, a barbed head."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); T.add(tube([a, (a + b) / 2, b], r, 5), stuff, bone=bone); s = unit(np.cross(d, [.3, .8, .4])); u = np.cross(d, s)
    if vanes:
        for j in range(3): t = j / 3 * TAU + .4; n = s * math.cos(t) + u * math.sin(t); V = np.array([a + d * .018, a + d * .030 + n * w, a + d * (l * .72) + n * w * .86, a + d * l + n * .004, a + d * (l * .5)]); T.add(backed(V, np.array([(0, 1, 4), (1, 2, 4), (2, 3, 4)])), 'barr_rk_vane', bone=bone)
        T.add(tube([a + d * (l + .004), a + d * (l + .018)], r * 1.35, 5), 'barr_linen', bone=bone)
    if head: V = np.array([b + d * .062, b - d * .022 + s * .020, b - d * .022 - s * .020, b + u * .007, b - u * .007]); T.add((V, np.array([(0, 1, 3), (0, 3, 2), (0, 2, 4), (0, 4, 1), (1, 4, 3), (2, 3, 4)]), None), 'barr_steel', bone=bone)


def rags(T, p, d, n=6, l=.12, w=.030, bone=None, stuff='barr_drill', r=.05, open_=.5, droop=.5):
    """Where cloth was torn off: strips that hang."""
    V, F, U = blades(p, d, T.g, n, l, w, open_=open_, droop=droop, r=r, seg=2); T.add((V, F, U), stuff, bone=bone)


@make
def quiver_deserter():
    """Shot for running, by order, with the regiment's own bows because powder was short. He got up when they had gone, and he has been giving the arrows back since then."""
    T = Thing('quiver_deserter', 202, body=1, sat=.80, light=1.06, blood=.30, height=1.75, S=1024, out=1024, land=('hoar', .045), fingers=0); g = T.g; at = T.at = joints(1.75, .92, 1.10, .96, .46, .17, neck=.92, ahead=.10); k = at['neck'][1] / 1.56; J = {}
    def ribs(C, f):                                                        # his breast has been opened like a cupboard, and what they shot into him stands in it
        C.on('chest'); C.egg(f(.0, 1.335, .070), np.array([.074, .150, .082]) * k, f.R(1.33), .010 * k, -1); C.egg(f(.0, 1.215, .060), np.array([.060, .085, .060]) * k, f.R(1.2), .012 * k, -1)
        for s in (-1, 1):
            for i in range(6): y = 1.440 - .042 * i; o = .052 + .012 * i; C.path([f(s * .080, y + .004, .058), f(s * (.108 + .004 * i), y + .004, .098), f(s * (.112 + .006 * i), y - .002, .098 + o), f(s * (.090 + .006 * i), y - .010, .118 + o * 1.35)], [.0100, .0092, .0080, .0046], .006 * k, bone='chest', n=3)
        C.path([f(.0, 1.44, -.02), f(.004, 1.32, -.030), f(0, 1.20, -.022)], [.016, .017, .016], .010 * k, bone='chest'); J['f'] = f
    q = man(T, at, wide=.92, deep=1.02, gaunt=.92, bulk=.84, tris=7600, stuff=SKIN, hump=.35, head=dict(mouth=.62, nose=.85, eyes=.9, gaunt=.95, ears=(1, 1), brow=1.1, jaw=.95, crown=.98), hands=dict(L=dict(curl=1.6, splay=.02), R=dict(curl=1.65, splay=.02)), feet=dict(toes=1.1, claw=.1), claws=.004, extra=ribs, seed=21)
    p, hk, m = q.head; f = J['f']; teeth(T, p, hk, m, n=7, gone_=.45); livid(T, at, k, (.12, .11, .16), .75, (.070, .058, .050), (.095, .066, .050))
    for y in (1.40, 1.33, 1.26, 1.20): T.spot(f(0, y, .02), .066 * k, (.075, .010, .010), 1, .34)
    for s in (-1, 1): T.spot(f(s * .092, 1.40, .108), .030 * k, (.19, .018, .014), .8, .4, f(s * .098, 1.23, .118)); T.spot(f(s * .100, 1.40, .16), .020 * k, (.42, .37, .29), .8, .6, f(s * .12, 1.25, .20))
    bleed(T, f(.0, 1.15, .085), (0, -1, .1), .050 * k, .30 * k, 6); bleed(T, f(.05, 1.12, .080), (0, -1, 0), .025 * k, .34 * k, 3)
    # the arrows: a sheaf of them, nocks out and up past his chin, points somewhere in his bowels. They are what one sees of him first
    for i, (x, z, lean_, h, out_) in enumerate(((-.050, .040, -.30, .130, .19), (-.022, .050, -.12, .205, .16), (.012, .052, .05, .235, .18), (.040, .042, .22, .185, .15), (.060, .050, .38, .110, .21), (-.040, .020, -.46, .185, .09), (.030, .018, .50, .200, .08), (.000, .066, -.03, .120, .27))):
        b = f(x * .5, 1.10, z * .5 + .01); a = f(x + lean_ * .40, 1.52 + h, z + out_); arrow(T, a, b, 'chest', r=.0080, head=False, vanes=False); dv = unit(np.array(b) - np.array(a)); sv = unit(np.cross(dv, [.3, .8, .4])); [blade(T, np.array(a), dv, sv * math.cos(w_) + np.cross(dv, sv) * math.sin(w_), .030 * k, .150 * k, 'chest', stuff=('barr_goose', 'barr_goose2')[(i * 5) % 8 in (0, 5)]) for w_ in (.5, .5 + TAU / 3, .5 + TAU * 2 / 3)]; T.coil(np.array(a) + dv * .158 * k, dv, .0092, 2, .0045, bone='chest', stuff='barr_wrap'); T.spot(b + (a - b) * .42, .020 * k, (.17, .016, .012), .9, .45, b + (a - b) * .62)
    # what is left of the uniform: the coat, which they unbuttoned for him so as not to spoil it, and the breeches
    keep = shows(at, k, neck=-.03, hand=.16, foot=.23); O1, O2, Rf = f(0, 1.31, .20), f(0, 1.10, .17), f.R(1.3); hole = lambda V, g_: (np.linalg.norm(((V - O1) @ Rf.T) / (np.array([.118, .235, .178]) * k + g_), axis=1) < 1) | (np.linalg.norm(((V - O2) @ Rf.T) / (np.array([.100, .230, .150]) * k + g_), axis=1) < 1)
    bare(T, lambda V: (keep(V) & (((V - f(0, 1.47, -.06)) @ f.R(1.47)[2] > 0) | (np.linalg.norm(V - at['head'], axis=1) < .20 * k) | (np.abs(V[:, 0]) > at['armL'][0]) | (V[:, 1] < at['hips'][1]))) | hole(V, .045)); V, F = jacket(T, at, 'barr_quilt', trunk=(.030, .022, .016), arms=(.070, .057, .053), wide=.94, deep=1.04, folds=.010, tris=2300, seed=22, rest=(.80, 1.), stand=.020, extra=lambda C, q_: (C.on('chest'), C.egg(f(0, 1.44, -.070), np.array([.168, .150, .098]) * k, f.R(1.45), .075 * k), C.egg(f(0, 1.30, -.055), np.array([.140, .170, .075]) * k, f.R(1.3), .07 * k), C.egg(O1, np.array([.118, .235, .178]) * k, Rf, .012 * k, -1), C.on('spine'), C.egg(O2, np.array([.100, .230, .150]) * k, Rf, .012 * k, -1)))
    L = garb(T, at, 'barr_hose', trunk=(-.09, -.030, .014), legs=(.092, .070, .060), folds=.010, tris=1500, seed=23, rest=(1., .42)); n0 = len(T.P); tails(T, at, [(V, F), L], 'barr_quilt', 'barr_inside', seed=24, long=.42, gap=(.36, .47), torn=.62, flare=1.10, turned=.0, tris=1000); [P.update(hang=True) for P in T.P[n0:]]; belted(T, [T.P[n0 - 1]], at['hips'] + np.array([0, .060, 0]) * k, (0, 1, .12), w=.010 * k, turns=1.5, tight=.04, tail=.15 * k, stuff='barr_linen', bones=list(IN.TREE)); ask = on(V, F)
    for s in (-1, 1):                                                      # the laced edges of it, fallen open to either side of the hole
        P = [ask(f(s * x, y, z + .06))[0] for x, y, z in ((.098, 1.475, .085), (.128, 1.40, .105), (.140, 1.31, .105), (.132, 1.22, .100), (.112, 1.13, .095), (.098, 1.06, .09))]; band(T, V, F, P, .034 * k, .008 * k, 'barr_leather', off=.004 * k, k=3); [T.add(tube([np.array(P[i_]) + f.R(1.3)[2] * .014 * k, np.array(P[i_]) + f.R(1.3)[2] * .016 * k + np.array([-s * .034, -.008, .012]) * k, np.array(P[i_]) + np.array([-s * .046, -.052, .018]) * k], .0042 * k, 4), 'barr_wrap', bone='chest') for i_ in (1, 2, 3, 4)]
    gorget(T, at, k, .080, 'barr_quilt', n=2); hf, sf = at['footR'], at['shinR']; df = unit(sf - hf); T.add(tube([hf + df * .075 * k + (basis(df)[1] * math.cos(a_) + basis(df)[2] * math.sin(a_)) * .056 * k for a_ in np.linspace(0, TAU, 13)], .0115 * k, 5, False), 'barr_iron', bone='shinR'); links_(T, [hf + df * .070 * k + np.array([-.060, 0, -.02]) * k, hf + np.array([-.085, -.030, -.06]) * k, hf + np.array([-.075, -.070, -.13]) * k], bone='footR')          # the iron he was to stand in until they shot him
    for s in 'LR':
        e, h = at['fore' + s], at['hand' + s]; d = unit(h - e); a, b = at['shin' + s], at['foot' + s]; rags(T, a + (b - a) * .38, b - a, 6, .12 * k, .034 * k, 'shin' + s, 'barr_hose', .036 * k); T.coil(b + (a - b) * .22, a - b, .040 * k, 2.4, .010 * k, bone='shin' + s, stuff='barr_linen'); T.spot(at['foot' + s] + [0, -.02, .10], .05 * k, (.20, .03, .02), .7, .5)
    # a sack cloth round the head where the ear was; the eye under it went with it
    T.girdle([(q.V, q.F)], p(0, .052, 0), (.18, 1, -.10), 2.6, .017 * k, .35, bone='head', stuff='barr_linen', n=16, flat=.5, tail=.11 * k, start=2.6); T.spot(p(-.050, .040, .070), .032 * k, (.16, .014, .012), .95, .5); bleed(T, p(-.040, .020, .085), (0, -1, 0), .014 * k, .08 * k, 2)
    # the bow in the left hand, one of theirs; the arrow in the right, one of his
    c, w, d, u = palm(at, 'L', k); P = [c + w * t + (-d) * z * k for t, z in ((-.66, .185), (-.52, .085), (-.32, .020), (-.09, .0), (.09, .0), (.32, .020), (.52, .085), (.66, .185))]; T.add(tube(spline(P, 2), np.interp(np.linspace(0, 1, 15), [0, .3, .5, .7, 1], [.0075, .0155, .0195, .0155, .0075]) * k, 7, flat=.72), 'barr_rk_yew', bone='handL'); T.coil(c, w, .021 * k, 7, .0055 * k, bone='handL', stuff='barr_linen'); mid = (P[0] + P[-1]) / 2 - d * .012; T.more = {'hngstr': ('handL', tuple(mid)), 'hngarrow': ('handR', tuple(palm(at, 'R', k)[0]))}; sv, sf, *su = tube([P[0], mid, P[-1]], .0034, 4); sn = list(IN.TREE) + list(T.more); sw = np.zeros((len(sv), len(sn))); near = np.linalg.norm(sv - mid, axis=1) < .05 * k; sw[near, sn.index('hngstr')] = 1; sw[~near, sn.index('handL')] = 1; T.add((sv, sf, su[0] if su else None), 'barr_belt', bone='*', W=sw)          # the string has a bone of its own, or it stands straight while he draws
    c, w, d, u = palm(at, 'R', k); arrow(T, c - w * .035 * k, c + w * .69 * k, 'hngarrow', w=.030 * k, l=.14 * k); bleed(T, c + w * .22 * k, w, .020 * k, .10 * k, 2); bleed(T, at['handR'] + d * .05, d, .035 * k, .08 * k, 3); return T


def links_(T, P, r=.017, w=.0056, bone='hips', stuff='barr_iron'):
    """A few links of chain along P, every other one on its edge."""
    P = np.array(P, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; m = max(2, int(L[-1] / (r * 2.45))); z = lambda x: np.array([np.interp(x, L, P[:, i]) for i in range(3)])
    for i in range(m): a, b = z(L[-1] * i / m), z(L[-1] * (i + 1) / m); c = (a + b) / 2; d = unit(b - a); s = unit(np.cross(d, [.31, .1, .95])); s = s if i % 2 else unit(np.cross(d, s)); T.add(tube([c + d * math.cos(q) * r * 1.5 + s * math.sin(q) * r for q in np.linspace(0, TAU, 7)], w, 4, False), stuff, bone=bone)


@make
def pike_mutineer():
    """They hanged him for it, and the rope was as old as everything else here. The provost had threaded the pike through his arm so that he would never lay it down again; that part of the sentence was well made."""
    T = Thing('pike_mutineer', 203, body=1, sat=.82, light=1.0, blood=.28, height=2.15, S=1024, out=1024, land=('hoar', .045), fingers=0); g = T.g; at = T.at = joints(2.06, .84, 1.30, 1.10, .50, .07, neck=1.42, ahead=.02); k = at['neck'][1] / 1.56; e, h = at['foreR'], at['handR']; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; o = unit(f * .72 + u * .70); LF = np.linalg.norm(h - e)
    tilt = turn((8, 10, 24)).T
    def slit(C, q): C.on('foreR'); C.cap(e + d * .010 + o * .034 * k, h - d * .012 + o * .032 * k, .019 * k, .017 * k, .006 * k, -1); [C.cap(e + d * LF * .06 + o * .030 * k + w * .026 * k, h - d * LF * .05 + o * .026 * k + w * .022 * k, .0085 * k, .0070 * k, .006 * k) for w in (np.cross(d, o), -np.cross(d, o))]
    q = man(T, at, wide=.86, deep=.90, gaunt=.86, bulk=.98, tris=7200, stuff=SKIN, neck=.86, head=dict(mouth=1.0, nose=.9, eyes=1.25, gaunt=.8, ears=(1, 1), brow=.9, jaw=1.04, long=1.10, R=tilt), hands=dict(L=dict(curl=.90, splay=.04, long=1.10), R=dict(curl=.42, splay=.05, long=1.10)), feet=dict(L=dict(toes=1.0), R=None), claws=.004, extra=slit, seed=31)
    p, hk, m = q.head; teeth(T, p, hk, m, n=8, gone_=.25); livid(T, at, k, (.10, .08, .15), .8, (.070, .060, .054), (.095, .066, .050)); T.add(tube(spline([p(0, -.066, .060), p(.004, -.072, .098), p(.010, -.100, .112), p(.012, -.128, .104)], 3), np.linspace(.0125, .0085, 10) * hk, 7, flat=.62), 'barr_rk_tongue', bone='head')
    for s in (-1, 1): T.spot(p(s * .030, -.001, .072), .016 * hk, (.30, .06, .05), .75, .3)
    T.spot(p(0, -.02, .05), .10 * hk, (.115, .080, .135), .55, .6)
    # the rope, and what it did
    n = at['neck']; N = at['head'] - n; T.coil(n + N * .52 + np.array([0, .01, .006]), unit(N) + np.array([.10, 0, .05]), .050 * k, 2.3, .0125 * k, bone='neck', stuff='barr_rk_rope'); kn = n + N * .55 + np.array([.052, .012, -.020]) * k; T.coil(kn + UP * .035 * k, UP, .017 * k, 5, .0085 * k, bone='neck', stuff='barr_rk_rope'); T.rope([kn, kn + np.array([.060, .02, -.05]) * k, n + np.array([.130, .015, -.120]) * k, n + np.array([.122, -.06, -.170]) * k], .0125 * k, bone='chest', stuff='barr_rk_rope'); r1, r2 = n + np.array([.122, -.06, -.170]) * k, n + np.array([.105, -.32, -.178]) * k; T.more = {'hngrp1': ('chest', tuple(r1)), 'hngrp2': ('hngrp1', tuple(r2))}; T.rope([r1, n + np.array([.116, -.19, -.184]) * k, r2], .0125 * k, bone='hngrp1', stuff='barr_rk_rope'); T.rope([r2, n + np.array([.100, -.44, -.166]) * k, n + np.array([.110, -.56, -.150]) * k], .0125 * k, bone='hngrp2', stuff='barr_rk_rope'); T.straw(n + np.array([.110, -.55, -.150]) * k, (0, -1, 0), 9, .09 * k, .006, stuff='barr_rk_rope', bone='hngrp2', open_=.35, droop=.2, r=.006); T.spot(n + N * .46, .055 * k, (.20, .030, .030), .8, .5); T.spot(n + N * .60, .042 * k, (.085, .05, .10), .7, .6)
    # the coat inside out, so that everybody may see what he thinks of it: one sleeve is gone with the arm they needed
    bare(T, lambda V: shows(at, k, neck=-.005, hand=.09)(V) | ((V[:, 0] < at['armR'][0] * .86) & (V[:, 1] > at['hips'][1])) | ((V[:, 1] < at['shinL'][1] * .74) & (V[:, 0] > 0)))
    V, F = jacket(T, at, 'barr_lining', trunk=(.030, .026, .030), arms=(.068, .054, .050), wide=.86, deep=.94, folds=.010, tris=2300, seed=32, rest=(.90, 1.), sides='L', stand=.030); L = garb(T, at, 'barr_hose', trunk=(-.08, -.02, .016), legs=(.094, .068, .062), wide=.86, folds=.012, tris=1800, seed=33, rest=(1., .60)); nL = len(T.P) - 1; tails(T, at, [(V, F), L], 'barr_lining', 'barr_quilt2', seed=34, long=.62, gap=(.10, .24), torn=.50, flare=1.20, turned=.0); [P.update(hang=True) for P in T.P[nL + 1:]]; bracer(T, at, 'L', .050, k)
    # his name and what he was hanged for, on a board; the seams that should be inside
    w0, n0 = body_front(V, F, at["chest"][1] - .005 * k, .006); X = np.array([(x, y, z) for y in (-.5, .5) for z in (-.5, .5) for x in (-.5, .5)]) * np.array([.215, .145, .012]) * k; Rb = turn((-8, 0, -7)); T.add((X @ Rb.T + w0 + n0 * .020 * k, np.array([(0, 4, 1), (1, 4, 5), (3, 7, 2), (2, 7, 6), (2, 6, 0), (0, 6, 4), (1, 5, 3), (3, 5, 7), (4, 6, 5), (5, 6, 7), (1, 3, 0), (0, 3, 2)]), None), 'barr_deal', bone='chest'); lb = lambda x, y, z=.0075: (np.array([x, y, z]) * k) @ Rb.T + w0 + n0 * .020 * k; [T.add(tube([lb(-.085 + .19 * t0, .040 - .036 * j + .004 * math.sin(9 * t0 + j)), lb(-.085 + .19 * t0 + l_, .040 - .036 * j - .006 * math.sin(7 * t0 + j))], .0052 * k, 4), 'barr_ink', bone='chest') for j, t0, l_ in ((0, 0, .06), (0, .38, .035), (0, .62, .06), (1, .05, .04), (1, .32, .10), (2, 0, .03), (2, .22, .07), (2, .66, .05))]; [T.add(tube(spline([lb(s * .098, .066), w0 + np.array([s * .098, .16, -.030]) * k, at['neck'] + np.array([s * .072, .010, .012]) * k], 3), .0060 * k, 5), 'barr_rk_rope', bone='chest') for s in (-1, 1)]
    for s in (-1, 1): band(T, V, F, [at['neck'] + np.array([s * .10, -.02, .10]) * k, at['chest'] + np.array([s * .125, .0, .16]) * k, at['spine'] + np.array([s * .105, .02, .16]) * k, at['hips'] + np.array([s * .12, .09, .14]) * k], .014 * k, .0035 * k, 'barr_wrap', off=.002, k=4)
    a = at['armR']; rags(T, a + d * .035 * k - UP * .01, d - UP * .2, 8, .09 * k, .030 * k, 'armR', 'barr_lining', .030 * k); T.coil(a + d * .040 * k, d, .066 * k, 1.6, .010 * k, bone='armR', stuff='barr_linen'); belted(T, [T.P[nL]], (at['hips'] + at['spine']) / 2, (.05, 1, 0), w=.012 * k, turns=1.6, tail=.22 * k, stuff='barr_rk_rope', bones=list(IN.TREE))
    skullcap(T, p, hk * 1.02, tilt=(-8, 12, 14), ears=False); wound_legs(T, at, k, 'R', seed=35); b, s_ = at['footL'], at['shinL']; rags(T, s_ + (b - s_) * .60, b - s_, 6, .11 * k, .034 * k, 'shinL', 'barr_hose', .052 * k); T.coil(b + (s_ - b) * .20, s_ - b, .040 * k, 3, .010 * k, bone='shinL', stuff='barr_linen')
    # the pike. In at the elbow, out at the wrist; the tendons have grown round it since, and it is as much his arm as the bone is
    c = e + o * .035 * k; A, B = c - d * .72, c + d * 2.68; r = .0165 * k; T.add(tube([A, c - d * .2, c + d * .6, c + d * 1.5, B], np.array([.0155, .0170, .0170, .0160, .0140]) * k, 7), 'barr_shaft', bone='fingR'); x = unit(np.cross(d, o)); y = o
    V = np.array([B + d * .30, B + d * .10 + x * .034, B + d * .02 + x * .020, B + d * .10 - x * .034, B + d * .02 - x * .020, B + d * .10 + y * .010, B + d * .10 - y * .010, B - d * .01 + y * .012, B - d * .01 - y * .012]); T.add((V, np.array([(0, 1, 5), (0, 5, 3), (0, 6, 1), (0, 3, 6), (1, 2, 5), (2, 7, 5), (3, 5, 4), (4, 5, 7), (1, 6, 2), (2, 6, 8), (3, 4, 6), (4, 8, 6)]), None), 'barr_steel', bone='fingR'); T.add(tube([B - d * .20, B + d * .02], [.0185 * k, .0150 * k], 8), 'barr_iron', bone='fingR'); T.add(tube([B - d * .02 - x * .085, B - d * .012, B - d * .02 + x * .085], [.005, .010, .005], 6), 'barr_iron', bone='fingR'); T.add(tube([A + d * .02, A - d * .06, A - d * .14], [.019, .015, .002], 7), 'barr_iron', bone='fingR')
    # a strip of somebody's colours under the head of it, frozen as it blew
    G = []; m_ = 7
    for i in range(m_ + 1): t = i / m_; w = .075 * (1 - .35 * t); z = B - d * (.22 + .06 * t) + UP * -.05 * t * t + (-d * .10 + f * .0 - UP * .55 + x * .25 * math.sin(3 * t)) * t * .55; G += [z + d * w, z - d * w * (1 - .5 * (i == m_))]
    T.add(backed(np.array(G), grid(None, 1, m_)), 'barr_tabard', bone='fingR'); bleed(T, B + d * .12, -d, .030, .26, 5); T.spot(B + d * .05, .05, (.17, .016, .012), .9, .4, B - d * .20)
    for i, t in enumerate((.10, .27, .46, .66, .86)):                      # what holds it: sinew, over the shaft and back into the arm
        z = e + d * LF * t; w = .031 * k * (1.05 - .25 * t); T.add(tube([z - x * w * 1.05 + o * .010 * k, z - x * w * .75 + o * .048 * k, z + o * .062 * k + d * .006 * (-1) ** i, z + x * w * .75 + o * .048 * k, z + x * w * 1.05 + o * .010 * k], np.array([.010, .0070, .0058, .0070, .010]) * k, 6, flat=.8), 'barr_rk_raw', bone='foreR')
    for s in (-1, 1): T.add(tube(spline([e - d * .02 + x * s * .018 * k + o * .040 * k, e + d * LF * .5 + x * s * .019 * k + o * .048 * k, h + x * s * .015 * k + o * .040 * k, h + d * .10 * k + x * s * .012 * k + o * .030 * k], 3), .0045 * k, 5), 'barr_rk_raw', bone='foreR')
    T.spot(e + o * .03 * k, .042 * k, (.19, .018, .014), .95, .4, h + o * .03 * k); bleed(T, e + o * .02 - d * .01, (0, -1, 0), .034 * k, .20 * k, 4); bleed(T, h + o * .02, d, .030 * k, .16 * k, 4); return T



def bone_stick(T, a, b, bone, k=1.):
    """A thighbone: a shaft with a bend in it, a ball and a knob above, two knuckles below."""
    a, b = np.array(a, float), np.array(b, float); d = unit(b - a); s = unit(np.cross(d, [.2, 1, .3])); u = np.cross(s, d); L = np.linalg.norm(b - a); T.add(tube([a, a + d * L * .3 + u * .006, a + d * L * .7 + u * .008, b], np.array([.0165, .0125, .0130, .0185]) * k, 7), 'bone', bone=bone); [T.add(lump(np.array([.021, .018, .020]) * k, T.g, b + d * .004 + s * x * .017 * k, .06, 2), 'bone', bone=bone) for x in (-1, 1)]; T.add(lump(.022 * k, T.g, a - d * .010 * k + s * .024 * k, .05, 2), 'bone', bone=bone); T.add(lump(.015 * k, T.g, a - s * .014 * k, .1, 1), 'bone', bone=bone)
    T.spot(b, .034 * k, (.19, .018, .014), .95, .4, b - d * .08); T.spot((a + b) / 2, .03, (.10, .06, .04), .5, .8)


@make
def belly_drummer():
    """The drum was lost at the first ford. The drum major said that a regiment without a drum is a crowd, and had him fed until there was enough of him to stretch."""
    T = Thing('belly_drummer', 205, body=1, sat=.84, light=1.04, blood=.22, height=1.70, S=1024, out=1024, land=('hoar', .045), fingers=0); g = T.g; at = T.at = joints(1.70, 1.34, 1.02, .90, .52, -.02, neck=.70, ahead=.02); k = at['neck'][1] / 1.56; h, sp, ch = at['hips'], at['spine'], at['chest']
    A = unit([0, .34, 1.]); c0 = sp + np.array([0, .015, .165]) * k; r0 = .225 * k; Q = np.array([[1., 0, 0], np.cross(A, [1., 0, 0]), A]); on_ = lambda a, r, z: c0 + (Q[0] * math.sin(a) + Q[1] * math.cos(a)) * r + A * z          # the drum: its middle, how wide, which way it looks
    def gut(C, q): C.on('spine'); C.cap(c0 - A * .10 * k, c0 + A * .115 * k, r0 * .99, r0 * .97, .05 * k); C.egg(c0 + A * (.115 * k + r0 * .97 - .055 * k + .60), (.62, .62, .60), None, .004, -1); [C.egg(q(s * .15, 1.02, .02), np.array([.07, .10, .10]) * k, None, .06, bone='hips') for s in (-1, 1)]; C.on('neck'); C.egg(at['neck'] + np.array([0, .02, .045]) * k, np.array([.085, .050, .062]) * k, None, .03); C.on('head'); hc = at['head'] + np.array([0, .060, .022]) * k; [C.egg(hc + np.array([s * .050, -.046, .044]) * k, np.array([.030, .034, .032]) * k, None, .02) for s in (-1, 1)]; C.egg(hc + np.array([0, -.112, .030]) * k, np.array([.064, .034, .056]) * k, None, .025)
    q = man(T, at, wide=1.22, deep=1.24, gaunt=.0, bulk=1.24, belly=1.0, breast=.7, tris=5900, stuff=SKIN, neck=1.25, head=dict(mouth=.0, nose=.75, eyes=.62, gaunt=.0, ears=(1, 1), brow=.8, jaw=1.10, crown=.96, k=k * 1.06), hands=dict(L=dict(curl=1.0, splay=.02, thick=1.25), R=dict(curl=1.0, splay=.02, thick=1.25)), feet=None, claws=.002, seed=41, limb_=1.10)
    p, hk, m = q.head; livid(T, at, k, (.14, .11, .15), .5, (.075, .066, .062), (.095, .066, .050)); ask = on(q.V, q.F); T.stitches([p(-.030, -.066, .085), p(0, -.064, .096), p(.030, -.066, .085)], ask, 7, .026 * hk, .0032 * hk, bone='head', stuff='barr_ink'); T.spot(p(0, -.066, .09), .030 * hk, (.20, .03, .03), .8, .5)
    for s in (-1, 1): T.spot(p(s * .030, .0, .07), .024 * hk, (.10, .055, .075), .8, .5)
    # the skin of it: his own, drawn forwards over a hoop and pegged; where the sticks come down it has gone thin
    n = 28; R_ = [(.001, .006), (.10, .005), (.19, .003), (.212, .0), (.2255, -.012), (.2285, -.040)]; V, F, U = lathe([(r * k, y * k) for r, y in R_], n); V = np.column_stack([V[:, 0], V[:, 2], V[:, 1]]) @ Q + c0 + A * .150 * k; F = F if (normals(V, F) @ A).sum() > 0 else F[:, ::-1]; T.add((V, F, U), 'barr_rk_drum', bone='spine')
    side = [(.226, .148), (.240, .06), (.243, -.02), (.240, -.10)]; V, F, U = lathe([(r * k, y * k) for r, y in side], n); aa = np.arctan2(V[:, 0], V[:, 2]); V = V * np.array([1, 1, 1]) * (1 + .012 * np.sin(aa * 13))[:, None] ** np.array([1, 0, 1]); V = np.column_stack([V[:, 0], V[:, 2], V[:, 1]]) @ Q + c0; F = F if (normals(V, F) * (V - c0 - np.outer((V - c0) @ A, A))).sum() > 0 else F[:, ::-1]; T.add((V, F, U), 'barr_skin', bone='spine'); [T.spot(on_(a, .238 * k, -.05 * k), .016 * k, (.16, .03, .035), .8, .5, on_(a + .05, .238 * k, .10 * k)) for a in np.linspace(0, TAU, 14)[:-1]]
    for z, r, w in ((.146, .235, .0135), (-.060, .243, .0150)): T.add(tube([on_(a, r * k, z * k) for a in np.linspace(0, TAU, 29)], w * k, 6, False), 'barr_shaft', bone='spine')
    m_ = 13
    for i in range(m_): a, b = i / m_ * TAU, (i + .5) / m_ * TAU; e = (i + 1) / m_ * TAU; T.add(tube([on_(a, .249 * k, .140 * k), on_((a + b) / 2, .254 * k, .04 * k), on_(b, .254 * k, -.054 * k)], .0058 * k, 5), 'barr_rk_rope', bone='spine'); T.add(tube([on_(b, .254 * k, -.054 * k), on_((b + e) / 2, .254 * k, .04 * k), on_(e, .249 * k, .140 * k)], .0058 * k, 5), 'barr_rk_rope', bone='spine'); T.add(lump((.011 * k, .016 * k, .011 * k), g, on_(b, .256 * k, .010 * k), .1, 1), 'barr_tar', bone='spine')
    f0 = c0 + A * .156 * k; T.add(tube([f0 + (Q[0] * math.sin(a) + Q[1] * math.cos(a)) * .017 * k + A * .003 for a in np.linspace(0, TAU, 11)], .0072 * k, 5, False), 'barr_rk_drum', bone='spine'); T.add(lump(np.array([.011, .012, .006]) * k, g, f0 + A * .004, .2, 1), 'barr_rk_raw', bone='spine'); T.spot(f0, .024 * k, (.14, .05, .06), .8, .5); [T.spot(f0 + Q[0] * x0 * k + Q[1] * y0 * k, .0065 * k, (.20, .15, .24), .7, .5, f0 + Q[0] * x1 * k + Q[1] * y1 * k) for x0, y0, x1, y1 in ((.02, .03, .10, .12), (.10, .12, .13, .17), (-.02, .03, -.09, .11), (-.09, .11, -.16, .12), (-.03, -.02, -.14, -.09), (.03, -.03, .12, -.12), (.06, .075, .15, .07))]
    for x, y, rr, kk in ((-.062, -.045, .070, .9),): z = f0 + Q[0] * x * k + Q[1] * y * k; T.spot(z, rr * k * 1.5, (.24, .10, .12), kk * .5, .5); T.spot(z, rr * k * .75, (.20, .022, .020), kk, .38)          # where the right stick comes down; two of them were a pair of eyes
    bleed(T, f0 - Q[0] * .065 * k - Q[1] * .05 * k, (.1, -1, .1), .032 * k, .17 * k, 2); [T.spot(f0 + (Q[0] * math.sin(a) + Q[1] * math.cos(a)) * .175 * k, .012 * k, (.20, .12, .14), .55, .6, f0 + (Q[0] * math.sin(a + .1) + Q[1] * math.cos(a + .1)) * .215 * k) for a in np.linspace(0, TAU, 22)[:-1]]
    # the coat, let out as far as it goes, and then not far enough: laced like a drummer's
    bare(T, lambda V: shows(at, k, neck=.020, hand=.09, slim=.120)(V)); hole = lambda C, q_: (C.on('spine'), C.cap(c0 - A * .02 * k, c0 + A * .5 * k, r0 * .97, r0 * 1.02, .006, -1))
    V, F = jacket(T, at, 'barr_quilt2', trunk=(.055, .100, .070), arms=(.090, .078, .064), wide=1.20, deep=1.22, folds=.008, tris=2200, seed=42, rest=(.95, 1.), extra=hole, stand=.030, neck=.090); jp = len(T.P) - 1; L = garb(T, at, 'barr_hose', trunk=(-.02, .020, .052), legs=(.132, .096, .074), wide=1.20, deep=1.15, folds=.008, tris=1700, seed=43, rest=(1., .62)); n0 = len(T.P); tails(T, at, [(V, F), L], 'barr_quilt2', 'barr_inside', seed=44, long=.44, gap=(.30, .46), torn=.25, flare=1.06, turned=.0, tris=1000); [P.update(hang=True) for P in T.P[n0:]]; bracer(T, at, 'LR', .064, k)
    coif(T, p, hk, at, k, 'barr_hood', open_=(.066, .082), low=.060, wide=1.16, seed=46, tris=700); mantle(T, at, k, jp, 'barr_hood', low=.235, seed=47); ring_ = [at['neck'] + np.array([math.sin(a_) * .150, -.030 - .020 * math.cos(a_), math.cos(a_) * .135 + .012]) * k for a_ in np.linspace(0, TAU, 17)]; T.add(tube(ring_, .0085 * k, 4, False), 'barr_leather', bone='chest')          # a hood and the cape on it: somebody who stands in the rain so that others can walk in step
    P = [at['armR'] * [.60, 1, 1] + np.array([0, .10, -.03]) * k, at['neck'] * [0, 1, 1] + np.array([-.13, -.03, .10]) * k, ch + np.array([.02, .02, .22]) * k, c0 + Q[1] * .20 * k + Q[0] * .10 * k + A * .02 * k]; band(T, V, F, P, .070 * k, .006 * k, 'barr_leather', off=.005 * k, k=4); band(T, V, F, [at['armR'] * [.60, 1, 1] + np.array([0, .10, -.03]) * k, at['neck'] * [0, 1, 1] + np.array([-.12, -.04, -.16]) * k, sp + np.array([.06, .06, -.24]) * k, h + np.array([.22, .06, -.06]) * k], .070 * k, .006 * k, 'barr_leather', off=.005 * k, k=4)
    wound_legs(T, at, k, seed=45, r=(.098, .088, .068), toe=.056, boot=.066, turns=7)
    for s in 'LR': c, w, d, u = palm(at, s, k); bone_stick(T, c - w * .10 * k, c + w * .33 * k, 'hand' + s, k * 1.12)
    return T
