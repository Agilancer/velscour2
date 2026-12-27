"""Crowfield's two that do not go on two legs: the farm dog, whom somebody stuffed with what there was, and the man who was broken on the wheel and has not been taken down.

    blender -b --factory-startup -P tools/blend/run.py -- crowbeasts <where> [straw_hound breaking_wheel]"""
from atelier import *
from folk import *
from crowfield import skull, wheel, ribcage
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
def four(trunk, nose, fore, hind, tail, jaw, names=('hips', 'spine', 'spine2', 'chest', 'neck', 'neck2', 'head')):
    """The skeleton of something on four legs, named and ordered as the animals' (tools/pets/bones.py), so that anim/beast.js can walk it. Heights and lengths of the trunk; the left legs, the right ones in the mirror."""
    at, kin, tips = {}, {}, {}
    for i, n in enumerate(names): at[n] = V3(0, *trunk[i]); kin[n] = names[i - 1] if i else None
    tips['head'] = V3(0, *nose); at['jaw'], tips['jaw'] = V3(*jaw[0]), V3(*jaw[1]); kin['jaw'] = 'head'
    for s, sg in (('L', 1), ('R', -1)):
        for limb_, L, root in ((('clav', 'arm', 'fore', 'hand', 'paw'), fore, 'chest'), (('thigh', 'shin', 'hock', 'foot'), hind, 'hips')):
            for k, n in enumerate(limb_): at[n + s] = V3(*L[k]) * [sg, 1, 1]; kin[n + s] = limb_[k - 1] + s if k else root
            tips[limb_[-1] + s] = V3(*L[-1]) * [sg, 1, 1]
    for k in range(len(tail) - 1): at[f'tail{k + 1}'] = V3(*tail[k]); kin[f'tail{k + 1}'] = f'tail{k}' if k else 'hips'
    tips[f'tail{len(tail) - 1}'] = V3(*tail[-1]); return at, kin, tips


@make
def straw_hound():
    """The farmer's dog. They gave it straw where it had lost the rest of itself, and somebody thought a dog of straw ought to have a fire in it."""
    T = Thing('straw_hound', 91, body=1, sat=.74, light=1.10, blood=.45, height=1.16, scale=.78, glow=((1., .34, .06), .50, .8), land=('mud', .05)); g = T.g
    T.at, T.kin, T.tips = at, kin, tips = four([(.74, -.36), (.77, -.18), (.78, .02), (.77, .24), (.84, .42), (.92, .55), (.96, .68)], (.84, 1.02), [(.07, .85, .27), (.12, .62, .40), (.13, .45, .29), (.13, .17, .37), (.13, .06, .41), (.14, .02, .53)], [(.09, .68, -.38), (.14, .45, -.25), (.15, .23, -.52), (.16, .06, -.47), (.17, .015, -.35)], [(0, .80, -.44), (0, .84, -.60), (0, .92, -.74), (0, 1.02, -.84), (0, 1.14, -.90)], ((0, .86, .74), (0, .77, .98))); T.rig = 'quad'
    # the trunk: a sheaf from the loins to the chest, bound; open under the ribs, where it burns
    P = V3(*[]).reshape(0) if False else None; spine_ = [at['hips'] + [0, -.05, -.12], at['hips'] + [0, -.05, 0], at['spine'] + [0, -.06, 0], at['spine2'] + [0, -.10, 0]]
    T.add(tube(spline(spine_, 3), [.06, .125, .135, .138, .130, .122, .118, .115, .112, .11], 14, shape=lambda x, i: 1 + .07 * math.cos(7 * x + i * .7) + .05 * math.cos(3 * x)), 'thatch', bone='*')
    for p, b, r in ((at['hips'] + [0, -.05, .02], 'hips', .128), (at['spine'] + [0, -.06, -.02], 'spine', .130), (at['spine'] + [0, -.07, .13], 'spine2', .118)): T.coil(p, (0, .05, 1), (r, r * 1.02), 2.2, .011, bone=b, n=14)
    # his own ribs, still round what he had for a heart: now it is coals
    B = spline([at['spine'] + [0, .03, .02], at['spine2'] + [0, .04, 0], at['chest'] + [0, .03, 0], at['neck'], at['neck2'], at['head'] - [0, .0, .04]], 4); T.add(tube(B, .021, 6, shape=lambda a, i: 1 + .45 * (i % 2)), 'bone', bone='*')
    for i in range(7):
        z = .00 + i * .052; y = .80 + .012 * i; w = .150 - .012 * abs(i - 4); b = 'spine2' if i < 4 else 'chest'
        for s in (-1, 1): T.add(tube(spline([(0, y, z), (s * w * .72, y - .02, z - .01), (s * w, y - .13, z + .01), (s * w * .72, y - .25, z + .05), (s * .02, y - .29, z + .07)], 3), [.013] * 9 + [.011] * 3 + [.008], 5), 'bone', bone=b)
    m, f = meld([lump((.085, .095, .13), g, (0, .66, .08), .3, 3), lump((.07, .08, .08), g, (0, .66, .22), .3, 2)], .018, 1, 420, lambda V, N: .02 * nz(V, 16, 5)); T.add(m, 'ember', bone='spine2', fine=f)
    for i in range(16): p = V3(g.uniform(-.09, .09), .66 + g.uniform(-.07, .09), .13 + g.uniform(-.14, .14)); T.add(lump(g.uniform(.022, .04), g, p, .35, 1), 'black' if i % 3 else 'ember', bone='spine2')
    T.straw((0, .58, .05), (0, -1, .1), 24, .16, .010, bone='spine2', open_=.5, r=.06, droop=.1)
    # the chest: hide that is left, stitched to straw
    m, f = meld([lump((.135, .15, .14), g, (0, .74, .30), .08, 3), lump((.10, .12, .13), g, (0, .82, .42), .08, 2), lump((.082, .095, .11), g, (0, .90, .53), .08, 2)], .022, 3, 700, lambda V, N: .012 * nz(V, 9, 3), lambda V, N: .008 * nz(V, 30, 4)); T.add(m, 'hide', bone='*', fine=f)
    # a mane: a collar of long straw that stands when he runs at you
    for a in np.linspace(-1.9, 1.9, 13): d = V3(math.sin(a), math.cos(a), -.55); T.straw(V3(0, .85, .40) + d * [.10, .12, .02], d, 9, .26, .011, bone='neck', open_=.28, droop=.25, r=.02)
    for a in np.linspace(-1.5, 1.5, 9): d = V3(math.sin(a), math.cos(a), -.7); T.straw(V3(0, .78, .22) + d * [.12, .10, .02], d, 7, .22, .011, bone='chest', open_=.3, droop=.2, r=.02)
    T.coil((0, .87, .46), (0, .5, 1), (.092, .10), 2.4, .013, bone='neck', n=13); T.add(tube([(.05, .78, .52), (.07, .66, .54), (.05, .58, .50)], .010, 5), 'rope', bone='neck')
    # the skull: his own, burnt brown, with all of its teeth
    H = at['head']; L = [lump((.070, .070, .085), g, H + [0, .02, .02], .03, 3), lump((.052, .048, .075), g, H + [0, -.015, .12], .03, 2), lump((.036, .034, .075), g, H + [0, -.050, .215], .03, 2), lump((.030, .028, .035), g, H + [0, -.072, .285], .04, 2), lump((.03, .018, .055), g, H + [.062, -.02, .05], .05, 1), lump((.03, .018, .055), g, H + [-.062, -.02, .05], .05, 1), lump((.014, .03, .06), g, H + [0, .085, -.03], .05, 1)]
    m, f = meld(L, .010, 2, 760, None, lambda V, N: .0025 * nz(V, 60, 6)); V = m[0].copy()
    for x in (-1, 1): d = np.linalg.norm((V - (H + [x * .050, .015, .085])) * [1, 1, .8], axis=1); V -= np.array([x * .6, 0, .3]) * (np.clip(1 - d / .034, 0, 1) ** .7 * .030)[:, None]
    T.add((V, m[1], None), 'bone', bone='head')
    for x in (-1, 1):
        e = H + [x * .042, .014, .088]; T.add(lump(.014, g, e, .1, 1), 'ember', bone='head'); T.spot(e, .030, (.02, .013, .01), .95, .9); T.spot(H + [x * .014, -.064, .31], .013, (.03, .02, .016), 1, .9)
        for k in range(7): t = k / 6; p = H + [x * (.040 - .016 * t), -.085 - .010 * t, .125 + .165 * t]; l = .046 if k == 5 else .024; T.add(tube([p, p + [x * .003, -l * .6, .002], p + [0, -l, .006]], [.0075, .0055, .0008], 5), 'husk', bone='head')
        T.straw(H + [x * .045, .07, -.03], (x * .7, 1, -.5), 12, .17, .012, bone='head', open_=.20, droop=.35, r=.012)                 # ears: what the fire left of two tufts
    J = at['jaw']; T.add(tube(spline([J + [.045, .02, -.03], J + [.036, -.028, .05], J + [.024, -.066, .16], J + [0, -.082, .215], J + [-.024, -.066, .16], J + [-.036, -.028, .05], J + [-.045, .02, -.03]], 3), .014, 6), 'bone', bone='jaw')
    for x in (-1, 1):
        for k in range(6): t = k / 5; p = J + [x * (.036 - .018 * t), -.022 - .046 * t, .05 + .135 * t]; l = .040 if k == 5 else .020; T.add(tube([p, p + [0, l * .6, .002], p + [0, l, .004]], [.0065, .005, .0008], 5), 'husk', bone='jaw')
    T.add(tube([J + [0, -.03, .02], J + [.004, -.035, .12], J + [.012, -.075, .22], J + [.014, -.13, .24]], [.020, .022, .018, .008], 6, flat=.4), 'gut', bone='jaw')
    # legs: straw where he was thin already, bone where he was thinner; cords at every joint, hooks for claws
    for s, sg in (('L', 1), ('R', -1)):
        for a, b, r0, r1 in (('clav', 'arm', .075, .066), ('arm', 'fore', .064, .046), ('thigh', 'shin', .096, .060), ('shin', 'hock', .056, .036)): A, C = at[a + s], at[b + s]; d = C - A; T.add(tube(A + d * np.linspace(-.05, 1.04, 7)[:, None], np.array([.8, 1.04, 1., .94, .92, .98, .86]) * np.linspace(r0, r1, 7), 10, shape=lambda x, i: 1 + .08 * math.cos(5 * x + i)), 'thatch', bone=a + s); T.coil(C - d * .10, d, r1 * 1.0, 2., .009, bone=a + s); T.straw(C - d * .04, d, 9, .10, .008, bone=a + s, open_=.55, r=r1 * .5)
        for a, b, r in (('fore', 'hand', .021), ('hock', 'foot', .021), ('hand', 'paw', .018)): A, C = at[a + s], at[b + s]; T.add(tube([A, A + (C - A) * .2 + [0, .0, .004], A + (C - A) * .8, C], [r * 1.35, r * .85, r * .85, r * 1.3], 7), 'bone', bone=a + s); T.coil(A + (C - A) * .3, C - A, r * 1.1, 2.4, .006, bone=a + s)
        for b in ('paw', 'foot'):
            A = at[b + s]; z = V3(0, 0, 1); T.add(lump((.030, .024, .036), g, A + [0, -.012, .02], .15, 1), 'hide', bone=b + s)
            for x in (-.026, 0, .026): T.add(tube(spline([A + [x, -.005, .03], A + [x * 1.3, .012, .075], A + [x * 1.5, -.012, .12], A + [x * 1.5, -.045 if b == 'paw' else -.040, .125]], 2), [.012, .012, .011, .009, .007, .005, .002], 5), 'rust', bone=b + s)
    # the tail: a rope's end, alight
    P = [V3(*p) for p in ((0, .78, -.42), (0, .84, -.60), (0, .92, -.74), (0, 1.02, -.84), (0, 1.14, -.90))]; T.add(tube(spline(P, 3), np.linspace(.034, .022, 13), 7, shape=lambda a, i: 1 + .18 * math.cos(2 * a + i * 1.6)), 'rope', bone='*'); T.straw(P[3], (0, .8, -.4), 20, .20, .012, bone='tail4', open_=.35, r=.02, droop=.0); T.straw(P[4] - [0, .05, 0], (0, 1, -.3), 16, .17, .014, stuff='ember', bone='tail4', open_=.30, r=.015, droop=-.1); T.add(lump((.035, .06, .035), g, P[4], .3, 1), 'ember', bone='tail4')
    T.spot((0, .60, .10), .10, (.03, .02, .015), .8, .9, (0, .60, .24)); T.spot(H + [0, -.06, .25], .05, (.20, .02, .015), .8, .4); T.r['points'] = {'head': ('head', tuple(H + [0, -.04, .16])), 'chest': ('chest', (0, .74, .30)), 'mouth': ('head', tuple(H + [0, -.09, .28]))}; return T


@make
def breaking_wheel():
    """They broke him on it for a sack of seed corn, and hoisted it up for the crows. In the spring the pole had gone. It has been rolling home ever since."""
    T = Thing('breaking_wheel', 92, body=1, sat=.70, light=1.10, blood=.85, height=2.35, scale=1.35); g = T.g; R0 = 1.02; c = V3(0, 1.06, 0)
    at = {'hips': c, 'axle': c + [0, .001, 0], 'chest': c + [.10, .10, 0], 'neck': c + [.13, .44, .03], 'head': c + [.16, .56, .05]}; kin = {'hips': None, 'axle': 'hips', 'chest': 'axle', 'neck': 'chest', 'head': 'neck'}; tips = {'head': c + [.20, .80, .08]}
    # the wheel stands in the plane of up and forward: it rolls to where he looks
    for s, q in ((1, 'L'), (-1, 'R')):
        a0, a1, a2 = c + [.11, .34, .20 * s], c + [.17, .46, .50 * s], c + [.15, .66, .78 * s]; at['arm' + q], at['fore' + q], at['hand' + q] = a0, a1, a2; kin['arm' + q], kin['fore' + q], kin['hand' + q] = 'chest', 'arm' + q, 'fore' + q; tips['hand' + q] = a2 + (a2 - a1) * .5
        l0, l1, l2 = c + [.11, -.16, .11 * s], c + [.19, -.50, .44 * s], c + [.14, -.84, .30 * s]; at['thigh' + q], at['shin' + q], at['foot' + q] = l0, l1, l2; kin['thigh' + q], kin['shin' + q], kin['foot' + q] = 'chest', 'thigh' + q, 'shin' + q; tips['foot' + q] = l2 + V3(.04, -.16, .02 * s)
    T.at, T.kin, T.tips, T.rig = at, kin, tips, 'wheel'
    n0 = len(T.P); wheel(T, c, R0, (0, 90, 0), 12, bone='axle', broken=(4,))
    for p in T.P[n0:]: p['bone'] = 'axle'
    # sickles on the rim, one to every spoke: they bite the ground and pull
    for k in range(12):
        a = (k + .5) * TAU / 12; r = V3(0, math.cos(a), math.sin(a)); t = V3(0, -math.sin(a), math.cos(a)); b = c + r * (R0 - .02); T.add(tube([b - r * .10, b + r * .05], .022, 6), 'rust', bone='axle'); V = []
        for u in np.linspace(0, 1, 8): q = b + r * (.05 + .17 * math.sin(u * 2.5)) + t * (.30 * u ** .9 - .02); w = .050 * (1 - u ** 2.2) + .003; i = r * (-.6 + .5 * u) + t * -.2; V += [q + [.006, 0, 0], q - [.006, 0, 0], q + unit(i) * w]
        F = [f for i in range(7) for j in range(3) for u, v in [(i * 3 + j, i * 3 + (j + 1) % 3)] for f in ((u, v, u + 3), (v, v + 3, u + 3))]; T.add((np.array(V), np.array(F), None), 'blade' if k % 3 else 'rust', bone='axle')
        if k % 4 == 1: T.spot(b + r * .12 + t * .1, .10, (.17, .015, .012), .9, .35)
    # the axle that was his pole, broken off short on both sides; what is left turns with nothing
    T.pole(c + [-.42, .01, 0], c + [.30, 0, 0], .060, .052, stuff='oak', bone='axle', bow=.01); T.coil(c + [-.17, 0, 0], (1, 0, 0), .075, 3, .015, bone='axle'); T.add(tube([c + [-.42, .01, 0], c + [-.52, .03, .01], c + [-.56, .02, .03]], [.05, .03, .004], 6), 'oak', bone='axle')
    # him: on his back across the spokes, arms and legs through them where they were broken
    L = [lump((.115, .15, .155), g, c + [.14, .25, 0], .06, 3), lump((.100, .15, .125), g, c + [.12, .06, 0], .06, 3), lump((.105, .11, .150), g, c + [.12, -.11, 0], .06, 3), lump((.07, .10, .075), g, c + [.13, .43, .01], .05, 2)]
    m, f = meld(L, .020, 4, 1500, lambda V, N: .012 * nz(V, 8, 3) - .012 * np.exp(-((V[:, 2]) / .03) ** 2) * (V[:, 1] > c[1]), lambda V, N: .007 * np.sin(V[:, 1] * 88) * np.clip((V[:, 1] - c[1] - .06) * 8, 0, 1) + .006 * nz(V, 26, 4)); T.add(m, 'flesh', bone='chest', fine=f)
    for i in range(6):
        y = .12 + i * .050
        for s in (-1, 1): T.add(tube(spline([c + [.18, y, s * .02], c + [.235, y - .01, s * .075], c + [.20, y - .025, s * .150]], 3), [.004, .008, .009, .009, .008, .006, .003], 5), 'bone', bone='chest')
    T.spot(c + [.24, .10, 0], .11, (.17, .012, .010), .95, .35, c + [.22, -.10, .03]); m, f = meld([lump((.05, .09, .07), g, c + [.20, -.02, .02], .3, 2), lump((.04, .06, .05), g, c + [.20, -.14, -.03], .3, 2)], .014, 1, 260, lambda V, N: .012 * nz(V, 22, 8)); T.add(m, 'gut', bone='chest', fine=f)
    P = [c + [.22, -.06, .03], c + [.30, -.20, .10], c + [.26, -.34, .02], c + [.31, -.46, -.08], c + [.24, -.54, .04]]; T.add(tube(spline(P, 4), .020, 6, shape=lambda a, i: 1 + .22 * math.sin(i * 1.4)), 'gut', bone='chest')
    for q, s in (('L', 1), ('R', -1)):
        for a, b, r0, r1 in (('arm', 'fore', .056, .042), ('fore', 'hand', .044, .030), ('thigh', 'shin', .082, .056), ('shin', 'foot', .054, .036)):
            A, C = at[a + q], at[b + q]; d = C - A; T.add(tube(A + d * np.linspace(-.04, 1.02, 8)[:, None] + g.normal(0, .004, (8, 3)), np.array([.9, 1.06, 1.1, 1., .92, .88, .9, .92]) * np.linspace(r0, r1, 8), 10), 'flesh', bone=a + q)
        for J, r in (('fore', .05), ('shin', .064)):                          # where the iron bar came down
            p = at[J + q]; T.spot(p, r * 1.9, (.19, .014, .012), .95, .35); d = V3(.5, .3, -.5 * s); T.add(tube([p - d * .05, p + d * .07, p + d * .12], [.017, .015, .002], 6), 'bone', bone=J + q); T.coil(p + (at[J + q] - c) * .02, V3(1, 0, 0), .11, 1.6, .012, bone='axle')
        h = at['hand' + q]; u = unit(h - at['fore' + q]); w = V3(1, 0, 0); v = np.cross(u, w); T.add(lump((.022, .045, .045), g, h + u * .03, .1, 1), 'flesh', bone='hand' + q)
        for k in range(5): o = (k - 2) * .017; e = unit(u + v * o * 9 + w * .25); T.add(tube(spline([h + u * .05 + v * o, h + u * .10 + v * o * 1.6 + w * .012, h + u * .14 + v * o * 2.2 - w * .004], 2), [.0085, .008, .007, .006, .003], 5), 'flesh', bone='hand' + q)
        f_ = at['foot' + q]; T.add(lump((.040, .085, .038), g, f_ + [.03, -.06, 0], .1, 2), 'flesh', bone='foot' + q); T.add(lump((.05, .035, .035), g, f_ + [.05, -.13, 0], .1, 1), 'flesh', bone='foot' + q)
        T.coil(at['hand' + q] - u * .05, u, .040, 3, .010, bone='fore' + q); T.coil(at['foot' + q], at['foot' + q] - at['shin' + q], .046, 3, .010, bone='shin' + q)
    T.straw(c + [.14, .35, .16], (.3, .2, 1), 10, .16, .009, bone='chest'); T.straw(c + [.14, -.18, -.12], (.4, -.6, -.6), 14, .20, .009, bone='chest')
    for y, r in ((.18, .20), (-.05, .18)): P = [c + [.0, y + .02 * math.sin(a * 2), 0] + V3(.115 + .13 * math.cos(a), 0, r * math.sin(a)) for a in np.linspace(0, TAU, 15)]; T.add(tube(P, .013, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), 'rope', bone='chest')
    # the head hangs where the neck lets it: jaw open, crows have been at the eyes, a board says what for
    H = at['head']; T.add(tube([at['neck'] - [0, .06, 0], at['neck'] + [0, .04, .01], H], [.05, .042, .046], 8), 'flesh', bone='neck>head'); L = [lump((.092, .110, .100), g, H + [.03, .09, .02], .03, 3), lump((.052, .055, .055), g, H + [.095, .03, .02], .04, 2), lump((.045, .035, .042), g, H + [.075, -.03, .02], .05, 2)]
    m, f = meld(L, .012, 3, 760, None, lambda V, N: .0035 * nz(V, 40, 5)); V = m[0].copy()
    for z in (-1, 1): d = np.linalg.norm(V - (H + [.115, .085, .02 + z * .036]), axis=1); V[:, 0] -= np.clip(1 - d / .034, 0, 1) ** .7 * .030
    T.add((V, m[1], None), 'flesh', bone='head')
    for z in (-1, 1): e = H + [.112, .085, .02 + z * .036]; T.spot(e, .026, (.035, .008, .008), 1, .5); T.spot(e, .014, (.22, .02, .015), .9, .4, e + [.0, -.09, z * .006])
    T.spot(H + [.135, .000, .02], .026, (.03, .008, .008), 1, .5)
    for k in range(26): a = g.uniform(-2.6, 2.6); r = V3(-.06 + .02 * math.cos(a), .12, .10 * math.sin(a)); p = H + [.03, .09, .02] + r * [1, .6, .9]; T.add(tube([p, p + r * .5 + [0, -.05, 0], p + r * .7 + [-.01, -.17, 0]], [.006, .005, .001], 4), 'black', bone='head')
    T.beam(H + [.10, -.20, -.13], H + [.12, -.20, .17], .10, .014, 'grey', bone='neck'); T.add(tube([H + [.10, -.16, -.12], H + [.04, .0, -.08]], .005, 4), 'twine', bone='neck'); T.add(tube([H + [.12, -.16, .16], H + [.04, .0, .11]], .005, 4), 'twine', bone='neck'); T.spot(H + [.12, -.20, -.06], .022, (.03, .02, .02), .9, .9, H + [.125, -.20, .10])
    T.r['points'] = {'head': ('head', tuple(H + [.08, .08, .02])), 'chest': ('chest', tuple(c + [.2, .2, 0])), 'mouth': ('head', tuple(H + [.13, 0, .02]))}; return T
