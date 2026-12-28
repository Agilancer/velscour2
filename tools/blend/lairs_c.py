"""Two more for docs/LAIRS.md: the willow that walks in other people's boots, and the silence that was paid for and never used; and what stands about where they are fought.

    bash tools/blend/make.sh clay|build lairs_c lair_boot lair_boot_a ...
"""
from lairs_b import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


class Bag:
    """Many small things of one stuff on one bone become one part: four hundred boots would otherwise be four hundred sheets."""
    def __init__(s, T): s.T, s.D = T, {}
    def add(s, m, stuff, bone=None): V, F, *U = m; s.D.setdefault((stuff, bone), []).append((np.asarray(V, float), np.asarray(F, int), None)); return s
    def out(s): [s.T.add(many(L), k, bone=b) for (k, b), L in s.D.items()]; s.D = {}
def frame(fwd, up=UP):
    """Columns: to the left, up, ahead."""
    z = unit(np.array(fwd, float)); x = unit(np.cross(up, z)); return np.column_stack([x, np.cross(z, x), z])


# ------------------------------------------------------------------------------------------------ boots, never two of a pair
BOOTS = dict(boot1=('OWN:leather', (.135, .085, .052), .5, .62), boot2=('OWN:leather', (.052, .045, .043), .5, .50), boot3=('OWN:leather', (.120, .048, .042), .5, .5), boot4=('OWN:leather', (.200, .155, .098), .5, .70), boot5=('OWN:leather', (.100, .108, .078), .5, .75), clog=('P2:oak_planks', (.300, .235, .150), .6, .85), sole=(None, (.100, .068, .045), 1, .8), lace=(None, (.420, .350, .230), 1, .9), nail=(None, (.36, .35, .33), 1, .4, .7), within=(None, (.022, .015, .013), 1, 1.), bone_=('OWN:ivory', (.62, .55, .42), .5, .55), raw=('LAID:flesh', (.26, .040, .036), .5, .32), sock=('OWN:wool', (.40, .36, .28), .5, .95))
KIND = ('low', 'high', 'low', 'clog', 'high', 'shoe', 'burst')
def boot(B, p, R, k=1., kind='low', stuff='boot1', bone=None, full=False, n=7, flop=0., lite=False):
    """One boot, sole at p, toe along the third column of R. flop: how far the shaft has sunk over (metres). full: somebody is still in it."""
    P = lambda x, y, z: np.array([x, y, z], float); put_ = lambda m, s: B.add(((np.asarray(m[0], float) * k) @ np.asarray(R).T + p, m[1]), s, bone); top = dict(low=.27, high=.46, burst=.24, shoe=.13, clog=.12)[kind]; o = 1.10 if kind == 'high' else 1.
    if lite:                                                                 # one of four hundred: its outline, its mouth, its sole
        put_(tube([P(0, .075, -.085), P(0, .080, -.03), P(0, .068, .09), P(0, .048, .205)], np.array([.030, .056, .056, .022]) * o, 5, flat=.92), 'clog' if kind == 'clog' else stuff); put_(tube([P(0, .070, -.036), P(flop, top, -.046 - flop)], np.array([.050, .064]) * o, 5, cap=False), 'clog' if kind == 'clog' else stuff); a = np.arange(5) * TAU / 5 + .5; q = np.array([P(flop + math.sin(t) * .064 * o, top - .012, -.046 - flop + math.cos(t) * .064 * o) for t in a]); put_((q, np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)])), 'raw' if full else 'within'); V = np.array([P(x * o, y, z) for y in (-.004, .026) for x, z in ((-.036, -.085), (.036, -.085), (.056, .11), (.0, .222), (-.056, .11))]); F = [(i, j, i + 5) for i in range(5) for j in [(i + 1) % 5]] + [(j, j + 5, i + 5) for i in range(5) for j in [(i + 1) % 5]]; F = np.array(F); F = F if (normals(V, F)[:, [0, 2]] * (V[:, [0, 2]] - [0, .05])).sum() > 0 else F[:, ::-1]; put_((V, F), 'sole')
    elif kind == 'clog':
        put_(tube([P(0, .055, -.095), P(0, .060, -.05), P(0, .062, .05), P(0, .058, .13), P(0, .085, .20), P(0, .115, .235)], [.030, .056, .064, .058, .034, .008], n, flat=.86), 'clog'); put_(tube([P(0, .070, -.04), P(0, .122, -.035)], [.045, .047], n), 'within'); put_(board(P(0, .012, -.085), P(0, .012, -.015), .085, .03, B.T.g, UP, 0, 0), 'clog')
    else:
        put_(tube([P(0, .070, -.082), P(0, .070, -.045), P(0, .078, .03), P(0, .064, .10), P(0, .052, .165), P(0, .046, .205)], np.array([.022, .048, .053, .054, .049, .020]) * o, n, flat=.92), stuff); m = tube([P(0, .065, -.035), P(0, .13, -.036), P(flop * .3, top * .72, -.045 - flop * .5), P(flop, top, -.050 - flop)], np.array([.050, .047, .058, .066]) * o, n, cap=False); put_(m, stuff); put_(tube([P(flop * .9, top - .020, -.048 - flop * .9), P(flop, top - .010, -.050 - flop)], np.array([.050, .0630]) * o, n), 'within' if not full else 'raw')
        put_(tube([P(0, .010, -.078), P(0, .010, -.03), P(0, .010, .08), P(0, .010, .165), P(0, .012, .212)], np.array([.030, .046, .050, .056, .020]) * o, 6, flat=.26), 'sole'); put_(board(P(0, .004, -.080), P(0, .004, -.012), .078, .026, B.T.g, UP, 0, 0), 'sole')
        if kind != 'shoe': [put_(tube([P(-.030, y, z), P(0, y + .010, z + .012), P(.030, y, z)], .0055, 3), 'lace') for y, z in ((.128, .028), (.118, .062))]
        else: put_(board(P(-.022, .124, .05), P(.022, .124, .05), .04, .012, B.T.g, UP, 0, 0), 'nail')
        if kind == 'burst': put_(tube([P(0, .030, .13), P(0, .022, .225)], [.040, .036], 6, flat=.4), 'raw'); [put_(tube([P(x, .030, .17), P(x * 1.1, .034, .232)], [.012, .009], 4), 'bone_') for x in (-.026, -.009, .009, .026)]
    if full and lite: put_(tube([P(flop, top - .02, -.05 - flop), P(flop + .014, top + .11, -.06 - flop)], [.030, .030], 4), 'bone_')
    elif full: put_(tube([P(flop, top - .02, -.05 - flop), P(flop + .01, top + .075, -.055 - flop), P(flop + .016, top + .115, -.06 - flop)], [.030, .021, .032], 6), 'bone_'); put_(lump((.050, .022, .050), B.T.g, (flop, top + .005, -.05 - flop), .4, 1, 9), 'raw')
def some(g, i): return dict(kind=KIND[i % 7], stuff=f'boot{1 + (i * 3 + i // 5) % 5}', full=i % 9 == 4, flop=float(g.uniform(0, .05)))
def hung(B, p, L, i, k, bone, g):
    """Hung up by its lace: L metres of it, and it turns as it likes."""
    a = g.uniform(0, TAU); q = p - UP * L; z = unit(V3(math.sin(a) * .8, -.75, math.cos(a) * .8)); R = frame(z); o = some(g, i); B.add(tube([p, q], .012, 3), 'lace', bone); boot(B, q - R @ V3(0, (.25 if o['kind'] in ('low', 'burst') else .40 if o['kind'] == 'high' else .10) * k, -.03 * k), R, k, bone=bone, lite=bone is not None, **o)


WILLOW = dict(bark=('TEX:bark', (.205, .165, .115), 1.5, .92), burl=('TEX:bark_2', (.255, .205, .140), 1.1, .92), rod=(None, (.46, .30, .085), 1, .62), rod2=(None, (.33, .21, .075), 1, .7), heart=('OWN:rugae', (.330, .115, .080), .7, .42), pit_=(None, (.020, .013, .011), 1, 1.), wisp=(None, (.55, 1., .62), 1, .6, 0, 0, 1.3), glassy=(None, (.80, .95, .60), 1, .4, 0, 0, 1.15), ironwork=('P2:heavy_rust', (.150, .120, .100), .8, .6, .4), brass_=(None, (.62, .44, .16), 1, .38, .8), mossy=('LAID:fen', (.195, .225, .075), .6, .97))
LEGS = 8
@make
def lair_boot():
    """The Boot Tree: a pollard willow that has got up. It has eight roots to walk on and a great many boots to do it in, no two of them a pair; the rest hang in its hair by their laces. Before its face, on a long rod, hangs the light they followed."""
    T = Thing('lair_boot', 871, body=1, sat=.94, cloud=.10, light=1.10, grit=.55, blood=.22, land=('mud', .16), height=5.4, scale=1.6, sheet=2048); g = T.g; dye(T, **BOOTS, **WILLOW); B = Bag(T)
    at, kin, tips = {}, {}, {}
    def bone(b, k, p, tip=None): at[b] = V3(*p); kin[b] = k; tips.update({b: V3(*tip)} if tip is not None else {})
    X = [V3(0, 1.30, 0), V3(.03, 1.95, .03), V3(-.03, 2.70, .02), V3(.02, 3.52, .06)]; bone('hips', None, X[0]); bone('spine', 'hips', X[1]); bone('chest', 'spine', X[2]); bone('head', 'chest', X[3], X[3] + V3(0, .7, 0)); bone('jaw', 'chest', (0, 2.28, .30), (0, 2.02, .98))
    for q, s in (('L', 1), ('R', -1)): bone('arm' + q, 'chest', (s * .42, 3.02, .06)); bone('fore' + q, 'arm' + q, (s * 1.42, 3.42, .28)); bone('hand' + q, 'fore' + q, (s * 2.10, 2.62, 1.00), (s * 2.35, 1.95, 1.45)); bone('eye' + q, 'chest', (s * .27, 2.99, .47), (s * .27, 2.99, .66))
    LR = [V3(0, 4.05, .34), V3(.05, 5.00, .95), V3(.05, 5.10, 1.85), V3(.0, 4.35, 2.45)]; [bone(f'lure{i + 1}', 'head' if not i else f'lure{i}', p) for i, p in enumerate(LR)]; bone('lamp', 'lure4', (0, 3.72, 2.62), (0, 3.1, 2.62))
    for i in range(LEGS): a = (i + .5) / LEGS * TAU; d = V3(math.sin(a), 0, math.cos(a)); bone(f'leg{i}', 'hips', d * .40 + UP * 1.36); bone(f'shin{i}', f'leg{i}', d * 1.32 + UP * 1.62); bone(f'foot{i}', f'shin{i}', d * 1.98 + UP * .36, d * 2.4 + UP * .1)
    WI = [a for a in np.linspace(0, TAU, 13)[:-1] + .26 if abs(math.atan2(math.sin(a), math.cos(a))) > .55]; n = len(WI)
    for i, a in enumerate(WI):
        d = V3(math.sin(a), 0, math.cos(a)); r = 1 + .16 * math.sin(i * 2.4); Q = [d * .42 + UP * 4.05, d * 1.05 * r + UP * (4.95 + .16 * math.cos(i * 1.7)), d * 1.95 * r + UP * 4.62, d * 2.42 * r + UP * 3.45, d * 2.55 * r + UP * (2.15 + .25 * math.sin(i * 1.3))]; [bone(f'w{i}{"abcd"[j]}', 'head' if not j else f'w{i}{"abcd"[j - 1]}', Q[j], Q[4] if j == 3 else None) for j in range(4)]
    names = bones(T, at, kin, tips, 'lair_boot')
    # the trunk: hollow, split in front like an old boot, and there it speaks
    C = Clay(.026); C.path([V3(0, 1.02, 0), X[0], X[1], X[2], V3(0, 3.35, .04)], [.50, .56, .50, .52, .50], .10, bone='spine'); C.L = [(*q[:7], ('hips' if q[1][1] < 1.6 else 'spine' if q[1][1] < 2.35 else 'chest'), q[8]) for q in C.L]
    for i in range(LEGS): a = (i + .5) / LEGS * TAU; d = V3(math.sin(a), 0, math.cos(a)); C.path([d * .22 + UP * 1.9, d * .46 + UP * 1.42, d * .74 + UP * 1.47], [.12, .22, .20], .12, bone='hips')
    C.egg(V3(.02, 3.72, .04), (.80, .50, .76), None, .16, bone='head'); [C.egg(V3(math.sin(a) * .62, 3.70 + .16 * math.sin(a * 3), math.cos(a) * .60), (.26, .25, .26), None, .08, bone='head') for a in np.arange(9) * .7]; [C.path([V3(s * .30, 2.9, .04), V3(s * .62, 3.06, .08), V3(s * 1.0, 3.25, .16)], [.34, .27, .22], .12, bone='chest') for s in (-1, 1)]
    C.path([V3(-.42, 3.16, .40), V3(-.22, 3.24, .56), V3(0, 3.10, .60), V3(.22, 3.24, .56), V3(.42, 3.16, .40)], [.10, .125, .10, .125, .10], .06, bone='chest'); C.path([V3(0, 3.1, .52), V3(.02, 2.86, .72), V3(.0, 2.76, .66)], [.09, .115, .07], .05, bone='chest')
    [C.egg(V3(s * .27, 2.99, .58), (.155, .125, .22), None, .03, -1, 'chest') for s in (-1, 1)]; C.path([V3(-.44, 2.52, .36), V3(-.24, 2.42, .56), V3(0, 2.40, .62), V3(.24, 2.42, .56), V3(.44, 2.52, .36)], .18, .05, -1, 'chest', n=2); C.egg(V3(0, 2.40, .30), (.30, .20, .34), None, .04, -1, 'chest')
    rough = lambda V, N: (.030 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 15 + 2.5 * nz(V * [1, .45, 1], 1.4, 3)) + .022 * nz(V * [1, .3, 1], 5, 6)) * sst(4.0, 3.2, V[:, 1]) + .055 * nz(V, 3.6, 5) * sst(3.2, 3.8, V[:, 1])
    V, F, N = C.skin(rough); v, f = fewer(V, F, 2250); W = C.weights(v, .07, names); T.add((v, f, None), 'bark', bone='*', fine=(V, N), W=W); T.P[-1]['full'] = (V, F); skin = on(v, f)
    # the lower lip is a sole that has come off, with its nails in it; the tongue is a boot's
    J = [V3(0, 2.27, .34), V3(0, 2.20, .60), V3(0, 2.12, .84), V3(0, 2.10, 1.02)]; T.add(tube(spline(J, 3), np.interp(np.linspace(0, 1, 10), [0, .5, .85, 1], [.36, .44, .38, .15]), 12, flat=.22), 'bark', bone='jaw'); T.add(tube([p + UP * .055 for p in spline(J, 3)], np.interp(np.linspace(0, 1, 10), [0, .5, .85, 1], [.30, .37, .30, .10]), 10, flat=.14), 'heart', bone='jaw')
    for i in range(11): a = -1.25 + 2.5 * i / 10; p = V3(math.sin(a) * .36, 2.185 + .02 * abs(a), .62 + math.cos(a) * .36); B.add(tube([p, p + V3(math.sin(a) * .02, .15, .02)], [.036, .006], 5), 'nail', 'jaw')
    for i in range(10): a = -1.15 + 2.3 * i / 9; p = V3(math.sin(a) * .42, 2.60 - .02 * abs(a), .30 + math.cos(a) * .27); B.add(tube([p, p + V3(0, -.15, .02)], [.036, .006], 5), 'nail', 'chest')
    T.add(tube(spline([V3(0, 2.26, .40), V3(0, 2.32, .70), V3(.02, 2.30, .98), V3(.03, 2.16, 1.16)], 3), [.10, .13, .15, .16, .165, .165, .15, .13, .11, .06], 8, flat=.30), 'boot3', bone='jaw'); [T.add(lump(.135, g, at['eye' + q] + V3(0, 0, .02), 0, 2), 'wisp', bone='eye' + q) for q in 'LR']; [T.add(lump(.052, g, at['eye' + q] + V3(0, -.005, .138), 0, 1), 'pit_', bone='eye' + q) for q in 'LR']
    # laces across the cheeks, as if one could do it up again
    for s in (-1, 1):
        for j in range(4): y = 2.30 + j * .13; a, na = skin(V3(s * .42, y, .42)); b, nb = skin(V3(s * .54, y + .09, .20)); T.rope([a + na * .02, (a + b) / 2 + (na + nb) * .035, b + nb * .02], .016, bone='chest', stuff='lace'); [B.add(put(lump((.034, .034, .034), g, (0, 0, 0), 0, 0), p + m * .012), 'brass_', 'chest') for p, m in ((a, na), (b, nb))]
    # the roots it walks on, each of several, wound round each other; at the end of every one a crowd of boots
    for i in range(LEGS):
        L = [f'leg{i}', f'shin{i}', f'foot{i}']; P = [at[b] for b in L]; d = unit(P[2] * [1, 0, 1]); s = np.cross(UP, d); Q = spline([P[0], (P[0] + P[1]) / 2 + UP * .10, P[1], (P[1] + P[2]) / 2 + d * .12, P[2], P[2] + V3(0, -.22, 0) + d * .06], 3); m = len(Q)
        for j in range(2): ph = j * TAU / 2 + i; q = np.array([c + (s * math.cos(ph + t * 5.5) + UP * math.sin(ph + t * 5.5)) * .115 * (1 - .45 * t) for c, t in zip(Q, np.linspace(0, 1, m))]); M = tube(q, np.linspace(.21, .085, m) * (1 - .12 * j), 5, shape=lambda a, k: 1 + .10 * math.sin(3 * a + k * .6)); T.add(M, 'bark' if j else 'burl', bone='*', W=along(names, L, P + [P[2] + V3(0, -.3, 0) + d * .1], M[0]))
        for j in range(6):
            a = j * TAU / 5 + i * .4 if j < 5 else 0; r = .30 if j < 5 else 0; c = P[2] * [1, 0, 1] + (d * math.cos(a) + s * math.sin(a)) * r; z = unit(d * (1.1 + math.cos(a)) + s * math.sin(a) * 1.1); k = g.uniform(1.45, 1.75); o = some(g, i * 7 + j); boot(B, c, frame(z), k, bone=f'foot{i}', lite=True, **{**o, 'full': False, 'flop': 0}); T.add(tube([P[2] + V3(0, .16, 0), (P[2] + c) / 2 + UP * .28, c - z * .05 * k + UP * .16 * k], [.075, .058, .050], 4), 'burl', bone=f'foot{i}')
    # its hair: rods as thin as a finger, yellow, and on every one what somebody walked in
    for i in range(n):
        L = [f'w{i}{x}' for x in 'abcd']; P = [at[b] for b in L] + [tips[L[-1]]]; S = spline(P, 2); d = unit(P[3] * [1, 0, 1]); s = np.cross(UP, d)
        for j in range(5):
            sp = np.linspace(0, 1, len(S)) ** .8; o = (j - 2) / 2; e = g.uniform(-.25, .35); q = np.array([c + s * o * .62 * t + d * e * t + UP * g.normal(0, .02) for c, t in zip(S, sp)]); q[1:, 1] += .16 * math.cos(o * 2) * np.sin(sp[1:] * 3); cut = len(q) - int(g.integers(0, 3)); q = q[:cut]; M = tube(q, np.linspace(.046, .014, len(q)), 3); T.add(M, 'rod' if j % 3 else 'rod2', bone='*', W=along(names, L, P, M[0]))
            if j % 2 == 0:
                t = int(cut * (.62 + .09 * (j % 4))); t = min(t, cut - 1); b = L[min(3, int(t / len(S) * 4))]; hung(B, q[t], g.uniform(.12, .5), i * 5 + j, g.uniform(1.35, 1.7), b, g)
            if j in (1, 3): B.add(lump((.05, .066, .05), g, q[-1] - UP * .03, 0, 0), 'wisp', L[3])
    # two boughs that still know how to point the way; their fingers are rods
    for q, s in (('L', 1), ('R', -1)):
        L = ['arm' + q, 'fore' + q, 'hand' + q]; P = [at[b] for b in L]; S = spline([P[0], (P[0] + P[1]) / 2 + UP * .08, P[1], (P[1] + P[2]) / 2 + UP * .06, P[2]], 4); M = tube(S, np.interp(np.linspace(0, 1, len(S)), [0, .3, .5, .6, 1], [.27, .21, .22, .17, .12]), 9, shape=lambda a, k: 1 + .10 * math.sin(3 * a + k * .5)); T.add(M, 'bark', bone='*', W=along(names, L, P + [tips[L[-1]]], M[0])); d = unit(tips['hand' + q] - P[2])
        for j in range(6): e = unit(d + g.normal(0, .36, 3)); a = P[2] - d * .05; Q = spline([a, a + e * .45, a + e * .85 - UP * .12, a + e * 1.15 - UP * .42], 3); T.add(tube(Q, np.linspace(.050, .012, len(Q)), 4), 'rod' if j % 3 else 'rod2', bone='hand' + q); (j % 2 == 0) and hung(B, Q[-2], .12, j + 3 * (s > 0), 1.4, 'hand' + q, g)
        for t in (.35, .7): p = P[0] + (P[1] - P[0]) * t; hung(B, p - UP * .12, .16, int(t * 10) + (s > 0) * 4, 1.6, 'arm' + q, g)
    # and the light: a lantern of iron and horn on a rod as long as a cart
    L = [f'lure{i + 1}' for i in range(4)]; P = LR + [at['lamp']]; S = spline(P, 5); M = tube(S, np.linspace(.095, .028, len(S)), 6); T.add(M, 'burl', bone='*', W=along(names, L, P, M[0])); c = at['lamp']
    T.add(put(ring3(.10, .014), c - UP * .06, (90, 0, 0)), 'ironwork', bone='lamp'); T.add(put(lathe([(.0, .16), (.05, .15), (.20, .02), (.21, -.01), (.0, .0)], 8), c - UP * .30), 'ironwork', bone='lamp'); T.add(put(lathe([(.0, .0), (.155, .0), (.17, -.18), (.155, -.36), (.0, -.36)], 8), c - UP * .30), 'glassy', bone='lamp'); T.add(put(lathe([(.0, .0), (.20, .0), (.20, -.05), (.0, -.05)], 8), c - UP * .66), 'ironwork', bone='lamp'); [T.add(beam(c + V3(math.sin(a) * .165, -.30, math.cos(a) * .165), c + V3(math.sin(a) * .165, -.68, math.cos(a) * .165), .024, .024, g), 'ironwork', bone='lamp') for a in np.arange(4) * TAU / 4 + .4]
    # what it has nailed to itself, moss, and stubs where it was cut
    for i, (a, y) in enumerate(((1.1, 1.75), (-1.0, 2.05), (2.0, 2.5), (-2.1, 1.8), (.55, 1.60), (-.5, 1.62), (3.0, 2.3))):
        p, m = skin(V3(math.sin(a) * .7, y, math.cos(a) * .7)); o = some(g, i * 4 + 2); z = unit(np.cross(m, V3(1, .2, 0)) if abs(m[1]) < .5 else V3(0, -1, 0)); z = -UP + m * .25; boot(B, p + m * .02 + UP * .1, frame(z, m), 1.6, bone='hips' if y < 1.7 else 'spine' if y < 2.35 else 'chest', lite=True, **o); B.add(lump(.035, g, p + m * .16, 0, 0), 'nail', 'hips' if y < 1.7 else 'spine' if y < 2.35 else 'chest')
    moss(T, v, f, 14, 'mossy', (.07, .17), W=W, up=.45, where=lambda V: V[:, 1] > 1.5)
    for i in range(12): a = i * 2.4; r = .55 + .2 * (i % 3) / 2; p = V3(math.sin(a) * r, 4.0, math.cos(a) * r); T.add(tube([p - UP * .12, p + UP * g.uniform(.10, .3)], [.085, .070], 7), 'burl', bone='head')
    B.out(); T.r['points'] = {'head': ('chest', (0, 3.0, .5)), 'chest': ('spine', (0, 2.1, .5)), 'mouth': ('jaw', (0, 2.25, .8)), 'handL': ('handL', tuple(tips['handL'])), 'handR': ('handR', tuple(tips['handR'])), 'lamp': ('lamp', (0, 3.24, 2.62))}; return T
def ring3(r, w, n=14): return tube([(math.sin(a) * r, 0, math.cos(a) * r) for a in np.linspace(0, TAU, n)], w, 5, cap=False)


# ------------------------------------------------------------------------------------------------ what stands about in the bog
def one(name, seed, tris_=None, out=256, **r): T = Thing(name, seed, sat=.95, light=1.12, two=2, out=out, land=('mud', .20), **r); dye(T, **BOOTS, **WILLOW); return T, Bag(T)
def alone(name, seed, k=1.7, **o):
    T, B = one(name, seed, blood=.25); boot(B, V3(0, 0, 0), np.eye(3), k, n=9, **o); B.out(); return T
@make
def lair_boot_a(): """A soldier's, left. It goes on by itself."""; return alone('lair_boot_a', 881, kind='high', stuff='boot2')
@make
def lair_boot_b(): """A drover's, left."""; return alone('lair_boot_b', 882, kind='low', stuff='boot4', flop=.05)
@make
def lair_boot_c(): """A clog. It is left too, as far as one can tell with a clog."""; return alone('lair_boot_c', 883, kind='clog')
@make
def lair_boot_d(): """Left, and not empty."""; return alone('lair_boot_d', 884, kind='low', stuff='boot3', full=True)
@make
def lair_boot_found():
    """R. Goodbody's left boot, that a player has carried here: good leather, well greased, a strap over it, and a paper label sewn on, asking not to be troubled."""
    T, B = one('lair_boot_found', 885, blood=.05); T.r['light'] = 1.3; k = 2.3; dye(T, good=('OWN:leather', (.480, .270, .095), .5, .45), label=('OWN:vellum', (.80, .73, .55), .6, .9), ink=(None, (.05, .04, .04), 1, .9)); boot(B, V3(0, 0, 0), np.eye(3), k, kind='low', stuff='good', n=11); B.out(); g = T.g
    T.add(put(ring3(.064 * k, .011 * k, 18), (0, .205 * k, -.042 * k)), 'boot2'); T.add(lump((.013 * k, .017 * k, .010 * k), g, (0, .205 * k, .027 * k), 0, 1), 'brass_'); T.add(put(board((-.052 * k, 0, 0), (.052 * k, 0, 0), .062 * k, .008, g, (0, 0, 1)), (.066 * k, .165 * k, -.04 * k), (0, 82, 4)), 'label'); [T.add(put(board((-.036 * k, 0, 0), (.036 * k, 0, 0), .006 * k, .006, g, (0, 0, 1)), (.0715 * k, (.182 - .017 * j) * k, -.040 * k), (0, 82, 4)), 'ink') for j in range(3)]; return T
@make
def lair_boot_heap():
    """What it is not wearing today: a bank of left boots, trodden down, with mud between."""
    T, B = one('lair_boot_heap', 886, out=512, blood=.3); g = T.g; V, F = heap_(g, 1.5, .62, .75); T.add((V, F, None), 'mudbank'); dye(T, mudbank=('LAID:mud', (.120, .088, .060), 1.2, .8)); ask = on(V, F)
    for i in range(34): a, r = i * 2.4, 1.42 * ((i + .5) / 34) ** .5; p, m = ask(V3(math.sin(a) * r, .6 - .3 * r, math.cos(a) * r * .56)); z = unit(np.cross(m, g.normal(size=3))); boot(B, p + m * g.uniform(-.02, .12), frame(z, unit(m + g.normal(0, .55, 3))), 1.6, lite=i % 4 > 0, **some(g, i))
    B.out(); return T
def heap_(g, a, h, b, n=16, m=5):
    V = [V3(0, h, 0)]; [V.append(V3(math.sin(t) * a * r * (1 + .1 * math.sin(3 * t)), h * (1 - r ** 2) - .06 * (r > .95) + g.normal(0, .03), math.cos(t) * b * r)) for r in np.linspace(1 / m, 1, m) for t in np.arange(n) * TAU / n]; F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for j in range(m - 1):
        for i in range(n): q, w = 1 + j * n, 1 + (j + 1) * n; k = (i + 1) % n; F += [(q + i, w + i, q + k), (q + k, w + i, w + k)]
    V, F = np.array(V), np.array(F); return V, F if normals(V, F)[:, 1].sum() > 0 else F[:, ::-1]
@make
def lair_boot_feet():
    """Where a boot came from. He is still under there, the other way up."""
    T, B = one('lair_boot_feet', 887, blood=.35, out=512); g = T.g; dye(T, foot_=('OWN:skin', (.46, .40, .30), .6, .55), nail_=(None, (.42, .36, .20), 1, .5), mudbank=('LAID:mud', (.120, .088, .060), 1.2, .6), hose=('OWN:wool', (.22, .19, .15), .5, .95)); V, F = heap_(g, .62, .14, .55, 14, 4); T.add((V, F, None), 'mudbank'); C = Clay(.016)
    for s, tilt, y in ((1, .16, 1.02), (-1, -.30, .78)):
        a = V3(s * .17, -.05, 0); h = a + V3(math.sin(tilt), 1, -.05) * y; C.path([a, (a + h) / 2 + V3(0, 0, -.05), h - UP * .16], [.115, .125, .072], .03, bone='hips'); d = unit(V3(s * .30, .30, 1)); x = unit(np.cross(UP, d)); C.egg(h - d * .03, (.075, .085, .085), None, .04); C.path([h, h + d * .16 + UP * .015, h + d * .30], [.070, .072, .078], .03, flat=(np.cross(d, x), .55), bone='hips')
        for j in range(5): e = h + d * (.33 - .016 * j) + x * s * (-.070 + .036 * j); C.cap(e, e + d * (.10 - .012 * j) + UP * (.045 if j % 2 else .0), .030 - .003 * j, .026 - .003 * j, .012)
        T.spot(h + d * .3, .12, (.20, .11, .06), .5, .8); T.add(tube([a - UP * .02, a + (h - a) * .42], [.15, .145], 9, cap=False), 'hose')
    V, F, N = C.skin(lambda V, N: .006 * nz(V, 11, 3)); v, f = fewer(V, F, 1500); T.add((v, f, None), 'foot_', fine=(V, N)); return T
@make
def lair_boot_post():
    """THIS WAY. A post with an arm on it, a lantern, and three boots by their laces. The arm has been turned so often that it is worn thin."""
    T, B = one('lair_boot_post', 888, out=512, blood=.12); g = T.g; dye(T, post=('P2:adzed_beam', (.30, .24, .17), .9, .9), plank=('P2:tar_boards', (.40, .32, .22), .9, .9), paint_=(None, (.075, .06, .055), 1, .8)); T.add(beam((0, -.3, 0), (.10, 2.75, .02), .20, .18, g, .03, .02), 'post'); T.add(board((-.35, 2.25, .13), (1.15, 2.36, .13), .34, .06, g, (0, 0, 1), .02), 'plank'); T.add(put(board((-.13, 0, 0), (.13, 0, 0), .25, .055, g, (0, 0, 1)), (1.16, 2.36, .13), (0, 0, 49)), 'plank')
    x = -.18
    for w in (.05, .05, .018, .05, .02, .05, .05, .05): T.add(put(board((0, -.075, 0), (0, .075, 0), w, .012, g, (0, 0, 1)), (x, 2.275 + x * .07, .168)), 'paint_'); x += .13
    T.add(beam((.08, 2.6, 0), (-.62, 2.72, .05), .09, .09, g), 'post'); p = V3(-.55, 2.66, .05); T.rope([p, p - UP * .22], .012, stuff='lace'); c = p - UP * .22; T.add(put(lathe([(0, .10), (.12, 0), (0, 0)], 7), c), 'ironwork'); T.add(put(lathe([(0, 0), (.09, 0), (.10, -.12), (.09, -.24), (0, -.24)], 7), c), 'glassy'); T.add(put(lathe([(0, 0), (.12, 0), (.12, -.04), (0, -.04)], 7), c - UP * .24), 'ironwork')
    [hung(B, V3(.35 + .30 * i, 2.18 + .02 * i, .16), .10 + .14 * (i % 2), i * 2 + 1, 1.5, None, g) for i in range(3)]; V, F = heap_(g, .6, .2, .5); T.add((V, F, None), 'mossy'); B.out(); return T
@make
def lair_boot_last():
    """His right one. It is still full."""
    T, B = one('lair_boot_last', 889, blood=.7); g = T.g; dye(T, good=('OWN:leather', (.480, .270, .095), .5, .45)); k = 2.3; boot(B, V3(0, 0, 0), np.eye(3), k, kind='low', stuff='good', n=11, full=True); B.out(); T.spot((0, .5, -.1), .25, (.30, .02, .015), .9, .3); [T.add(lump((g.uniform(.02, .05),) * 3, g, (g.uniform(-.09, .09), .615, -.11 + g.uniform(-.08, .08)), .4, 1), 'raw') for _ in range(7)]; return T


# ================================================================================================ the quiet room: what was paid for and never said
HUSH = dict(hush=('OWN:skin', (.420, .375, .365), 1.6, .62), lip=('OWN:rugae', (.340, .105, .110), .8, .34), lip2=('OWN:rugae', (.250, .085, .110), .8, .36), gum=('LAID:flesh', (.230, .050, .055), .6, .3), gape=(None, (.030, .010, .012), 1, 1.), teeth=('OWN:ivory', (.60, .54, .42), .5, .35), felt=('OWN:wool', (.175, .165, .205), 1.6, .97, 0, .8), felt2=('OWN:wool', (.260, .235, .255), 1.4, .97, 0, .8), button=(None, (.40, .34, .24), 1, .5, .4), tonguey=('LAID:flesh', (.42, .110, .120), 1., .3), silver_=(None, (.60, .60, .58), 1, .34, .75), oldwood=('P2:black_panelling', (.170, .120, .090), 1.6, .65), stonew=('TEX:granite_1', (.250, .245, .250), 1.6, .92), iron_=('P2:heavy_rust', (.110, .100, .095), .9, .6, .4), candle_=('OWN:wax', (.62, .54, .38), .5, .5), flame_=(None, (1., .66, .26), 1, .6, 0, 0, 1.4), chalk=(None, (.62, .61, .56), 1, .95))
def lips(T, c, out, up, k, bone, low, big=False, stuff='lip', teeth=True):
    """A mouth, shut. The upper half belongs to `bone`, the lower to `low`, and between them hangs the dark, folded up: whoever draws `low` away opens it. k: how wide from corner to corner."""
    z = unit(out); x = unit(np.cross(up, z)); y = np.cross(z, x); P = lambda a, b, d: c + (x * a + y * b + z * d) * k; n = 13 if big else 8; X = np.linspace(-.5, .5, n); e = np.sqrt(np.clip(1 - (X * 2) ** 2, 0, 1)); m = 8 if big else 5; bow = .040 * np.exp(-((np.abs(X) - .10) / .07) ** 2) - .014 * np.exp(-(X / .05) ** 2)
    U = [P(a, .070 * q + .5 * b, .075 * q + .02) for a, q, b in zip(X, e, bow)]; L = [P(a, -.076 * q, .072 * q + .02) for a, q in zip(X, e)]; T.add(tube(U, (.028 + .066 * e + bow * .5) * k, m, flat=1.1), stuff, bone=bone); T.add(tube(L, (.028 + .076 * e) * k, m, flat=1.1), stuff, bone=low)
    # what one sees when it is open
    r = 3; V = np.array([P(a * .94, .07 * q * (1 - 2 * j / r) , -.012 + .020 * q) for j in range(r + 1) for a, q in zip(X, e)]); F = grid(None, n - 1, r); F = F if (normals(V, F) @ z).sum() > 0 else F[:, ::-1]; W = np.zeros((len(V), len(T.at))); names = list(T.at); w = np.repeat(np.arange(r + 1) / r, n) * np.tile(e, r + 1) ** .35; W[:, names.index(low)] = w; W[:, names.index(bone)] = 1 - w; T.add((V, F, None), 'gape', bone='*', W=W)
    if teeth:
        q = 9 if big else 4
        for s, b in ((1, bone), (-1, low)):
            for i in range(q): a = (-.36 + .72 * i / (q - 1)); h = math.sqrt(1 - (a * 2) ** 2); T.add(beam(P(a, s * .055 * h, .010 + .03 * h), P(a, s * (.055 * h - (.10 if s > 0 else .085)), .014 + .03 * h), .062 * k * (1.0 if big else 1.6), .03 * k, T.g, 0, 0, 1, 0), 'teeth', bone=b)
    return y
@make
def lair_quiet():
    """All the silence that was ever paid for in this cellar and not used. It has the shape of somebody who listens, it is dressed in what the doors are padded with, and wherever another would have skin it has mouths. All of them are shut."""
    K = 3.35; DOWN = 2.95; T = Thing('lair_quiet', 901, body=1, sat=.90, cloud=.08, light=1.12, grit=.40, blood=.06, land=('dust', .06), height=5.0, scale=1.5, sheet=2048); g = T.g; dye(T, **HUSH)
    a0 = joints(1.95 * K, 1.20, 1.24, 1., .60, .08, 1.0, .08)
    for q, s in (('L', 1), ('R', -1)): a0['fore' + q] = a0['arm' + q] + V3(s * .230, -.225, .07) * K; a0['hand' + q] = a0['fore' + q] + V3(s * .085, -.170, .250) * K
    HK, LK = 1.70, 1.75
    def egg(C, q):                                                             # no eyes, no ears, no nose: all of it has gone to mouth
        p, k, _ = q.head; e = lambda v, r, s=.02: C.egg(p(*v), np.array(r) * k, None, s * k, 1, 'head'); e((0, .012, -.004), (.083, .118, .100), .01); e((0, -.050, .030), (.074, .070, .076), .03); e((0, .045, .020), (.078, .080, .086), .03); [e((s * .060, -.045, .020), (.034, .045, .046), .03) for s in (-1, 1)]; C.cap(q(0, 1.44, .02), q(0, 1.62, .03), .115 * K, .095 * K, .06 * K, bone='neck')
        for i in range(1): C.path([p(-.075, -.112 - .020 * i, .020), p(0, -.122 - .022 * i, .070), p(.075, -.112 - .020 * i, .020)], [.012 * k, .019 * k, .012 * k], .014 * k, bone='neck')
    M = man(T, a0, 1.22, 1.26, .0, 1.30, belly=.20, breast=.25, tris=3400, stuff='hush', head=dict(mouth=.05, nose=0, eyes=0, gaunt=0, brow=0, jaw=1.0, ears=(0, 0), k=K * HK, up=.085, ahead=.055), hands=dict(curl=.34, splay=.26, long=1.12, thick=1.10, claw=0), legs='', claws=.005, cell=.018, seed=8, neck=1.6, rough=1.6, limb_=LK, extra=egg); p, hk, mo = M.head; ib = len(T.P)
    V0, F0 = T.P[0]['V'], T.P[0]['F']; skin = on(V0, F0); W0 = T.P[0]['W']
    at = {b: a0[b] for b in ('hips', 'spine', 'chest', 'neck', 'head')}; kin = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck'); tips = {'head': p(0, .12, 0)}
    for q, s in (('L', 1), ('R', -1)):
        at['arm' + q], at['fore' + q], at['hand' + q] = (a0[b + q] for b in ('arm', 'fore', 'hand')); kin['arm' + q], kin['fore' + q], kin['hand' + q] = 'chest', 'arm' + q, 'fore' + q; P, th, _ = knuckles(a0, q, K * LK, .34, 1.12); at['fing' + q], at['fin2' + q], at['thum' + q] = P[0], P[1], th[0]; kin['fing' + q], kin['fin2' + q], kin['thum' + q] = 'hand' + q, 'fing' + q, 'hand' + q; tips['fin2' + q], tips['thum' + q] = P[3], th[1]
    # the robe first, because the mouths come through it
    garb(T, a0, 'felt', trunk=(.060, .075, .10), arms=(.120 * K, .112 * K, .118 * K), wide=1.22, deep=1.26, folds=.012, cell=.024, tris=1500, seed=4, rest=(.10, 1), hollow=.05 * K, wall=.014 * K, soft=.05, extra=lambda C, q: [C.path([q(0, y, .02) for y in (1.40, 1.22, 1.06, .92, .82)], np.array([.165, .190, .215, .250, .29]) * K, .06 * K, bone='spine', flat=((0, 0, 1), .88)), C.path([q(s * .09, 1.52, .0) for s in (-1, 0, 1)], .070 * K, .04 * K, bone='chest')]); gi = len(T.P) - 1; gv, gf = T.P[gi]['V'], T.P[gi]['F']; ask = on(gv, gf)
    # where they sit: which bone, from where one looks for the surface, how wide
    f = V3(0, 0, 1); SPOTS = [('head', p(0, -.052, .12), p(0, -.052, 0), .122 * hk, 0, 1), ('head', p(.046, .030, .12), p(.032, .028, 0), .076 * hk, 12, 0), ('head', p(-.046, .030, .12), p(-.032, .028, 0), .076 * hk, -12, 0), ('head', p(.0, .092, .10), p(0, .066, 0), .070 * hk, 4, 0), ('head', p(.12, -.005, .02), p(0, -.01, 0), .074 * hk, 70, 0), ('head', p(-.12, -.005, .02), p(0, -.01, 0), .074 * hk, -70, 0)]
    q_ = M; SPOTS += [('chest', q_(x, y, .6), q_(x * .8, y, 0), w * K, r, b) for x, y, w, r, b in ((.0, 1.31, .215, 0, 1), (.17, 1.39, .135, 24, 0), (-.17, 1.40, .140, -22, 0), (.13, 1.19, .130, 8, 0), (-.14, 1.20, .125, -6, 0))] + [('spine', q_(x, y, .6), q_(x * .8, y, 0), w * K, r, b) for x, y, w, r, b in ((.0, 1.10, .150, 5, 0), (.18, 1.06, .125, -8, 0), (-.19, 1.07, .130, 10, 0), (.07, .99, .130, -5, 0), (-.10, .98, .120, 8, 0))]
    for q, s in (('L', 1), ('R', -1)): h, e = at['hand' + q], at['fore' + q]; d, fw, u = basis(h - e); u = u if u[1] > 0 else -u; SPOTS += [('hand' + q, h + d * .05 * K * LK + u * .3, h + d * .05 * K * LK, .080 * K * LK, 90 * s, 0), ('fore' + q, (h + e) / 2 + u * .6, (h + e) / 2, .095 * K, 80 * s, 0), ('arm' + q, (e + at['arm' + q]) / 2 + V3(s * .3, .3, .5), (e + at['arm' + q]) / 2, .130 * K, 30 * s, 0)]
    MM = []
    for i, (b, a, c, w, r, big) in enumerate(SPOTS):
        best = None
        for A in (skin, ask):
            hit = A.tree.ray_cast(Vector(a), Vector(unit(c - a)), 3.)
            if hit[0] is not None and (best is None or hit[3] < best[2]): best = (np.array(hit[0]), np.array(hit[1]), hit[3])
        if best is None: best = (c, unit(a - c), 0)
        o, nn, _ = best; nn = unit(nn + unit(a - c) * .8); t = unit(UP - nn * (UP @ nn)) if abs(nn[1]) < .9 else unit(np.cross(nn, V3(1, 0, 0))); ro = math.radians(r); t = t * math.cos(ro) + np.cross(nn, t) * math.sin(ro); n = f'm{i}'; at[n] = o; kin[n] = b; tips[n] = o - t * w * .5; MM.append((o, nn, t, w, b, n, big))
    for i in range(5): at[f'tg{i}'] = p(0, -.052, .075) + f * i * .42; kin[f'tg{i}'] = 'head' if not i else f'tg{i - 1}'
    tips['tg4'] = at['tg4'] + f * .42; names = bones(T, at, kin, tips, 'lair_quiet'); mine(T, names); [grip(T, a0, names, q, K * LK, .34, 1.12, V3(0, 0, 0), T.P[:ib]) for q in 'LR']
    for i, (o, nn, t, w, b, n, big) in enumerate(MM): lips(T, o + nn * w * .015, nn, t, w, b, n, big, 'lip' if i % 3 else 'lip2')
    # quilted as a door is: a button in every hollow, and a seam from one to the next
    N = normals(gv, gf); B = Bag(T); gW = T.P[gi]['W']
    for j in range(5):
        for i in range(15):
            a = (i + .5 * (j % 2)) / 15 * TAU; y = 1.36 - j * .115; o = q_(math.sin(a) * .5, y, math.cos(a) * .5); c = q_(0, y, 0); h = ask.tree.ray_cast(Vector(o), Vector(unit(c - o)), 4.)
            if h[0] is None: continue
            o, nn = np.array(h[0]), np.array(h[1])
            if min(np.linalg.norm(o - m[0]) / m[3] for m in MM) < .72: continue
            b = names[int(gW[h[2] and int(gf[h[2]][0])].argmax())]; B.add(put(lump((.060, .060, .060), g, (0, 0, 0), 0, 0), o + nn * .006), 'button', b)
    B.out(); [T.spot(o, w * .62, (.30, .15, .16), .35, .6) for o, nn, t, w, b, n, big in MM]
    # the tongue: long enough for a cellar
    TP = [at[f'tg{i}'] for i in range(5)] + [tips['tg4']]; S = spline(TP, 4); m = tube(S, np.interp(np.linspace(0, 1, len(S)), [0, .2, .7, .9, 1], [.20, .24, .27, .22, .06]), 10, flat=.42, shape=lambda a, i: 1 - .12 * math.exp(-((a - TAU / 4) / .35) ** 2)); T.add(m, 'tonguey', bone='*', W=along(names, [f'tg{i}' for i in range(5)], TP, m[0]))
    shift(T, V3(0, -DOWN, 0)); T.r['points'] = {'head': ('head', tuple(at_ - V3(0, DOWN, 0)) if False else tuple(p(0, 0, .05) - V3(0, DOWN, 0))), 'chest': ('chest', tuple(q_(0, 1.3, .2) - V3(0, DOWN, 0))), 'mouth': ('head', tuple(p(0, -.052, .12) - V3(0, DOWN, 0))), 'handL': ('handL', tuple(a0['handL'] - V3(0, DOWN, 0))), 'handR': ('handR', tuple(a0['handR'] - V3(0, DOWN, 0))), **{n: (b, tuple(o - t * w - V3(0, DOWN, 0))) for o, nn, t, w, b, n, big in MM}}
    if abs(T.at['hips'][1] - a0['hips'][1]) < 1e-6: T.at = {b: v - V3(0, DOWN, 0) for b, v in T.at.items()}; T.tips = {b: v - V3(0, DOWN, 0) for b, v in T.tips.items()}
    return T
def cellar(name, seed, out=256, **r): T = Thing(name, seed, sat=.92, light=1.10, two=2, out=out, land=('dust', .16), **r); dye(T, **HUSH); return T, Bag(T)
def quilt(T, a, b, w, h, z, stuff, bone=None):
    """Felt with something under it, buttoned down: from x a to a+w, y b to b+h, its face at z."""
    n, m = max(4, round(w / .13)), max(4, round(h / .13)); X = np.linspace(0, 1, n + 1); Y = np.linspace(0, 1, m + 1); V = np.array([(a + w * x, b + h * y, z + .075 * (abs(math.sin(x * w / .5 * math.pi + y * h / .5 * math.pi)) * abs(math.sin(x * w / .5 * math.pi - y * h / .5 * math.pi))) ** .5 * min(1, 9 * min(x, 1 - x, y, 1 - y))) for y in Y for x in X]); F = grid(None, n, m); F = F if normals(V, F)[:, 2].sum() > 0 else F[:, ::-1]; T.add((V, F, None), stuff, bone=bone)
    B = Bag(T); [B.add(put(lump((.026, .026, .018), T.g, (0, 0, 0), 0, 0), (a + (i + .5 * ((i + j) % 2 * 0) + .0) * .5 + (.25 if j % 2 else 0), b + j * .25, z + .012)), 'button', bone) for j in range(1, int(h / .25)) for i in range(int(w / .5) + 1) if .06 < (i * .5 + (.25 if j % 2 else 0)) < w - .06]; B.out()
@make
def lair_quiet_door():
    """One of the seven: the wall it is in, padded as high as a man can scream, and the frame. The leaf hangs by itself."""
    T, B = cellar('lair_quiet_door', 902, 512); g = T.g; w = 3.7
    for s in (-1, 1): T.add(board((s * 1.31, -.1, -.10), (s * 1.31, 3.9, -.10), 1.09, .46, g, (0, 0, 1), .01), 'stonew'); quilt(T, -1.82 if s < 0 else .80, .06, 1.02, 2.62, .13, 'felt'); T.add(beam((s * .72, -.05, .10), (s * .72, 2.52, .10), .17, .22, g), 'oldwood')
    T.add(board((-w / 2, 3.35, -.10), (w / 2, 3.35, -.10), 1.12, .46, g, (0, 0, 1), .01), 'stonew'); T.add(beam((-.86, 2.58, .11), (.86, 2.58, .11), .20, .24, g), 'oldwood'); T.add(beam((-w / 2, 2.78, .16), (w / 2, 2.78, .16), .12, .14, g), 'oldwood'); T.add(beam((-w / 2, 3.92, -.06), (w / 2, 3.92, -.06), .16, .56, g), 'stonew'); T.add(board((-.66, 1.2, -.22), (.66, 1.2, -.22), 2.7, .06, g, (0, 0, 1)), 'gape'); B.out(); return T
@make
def lair_quiet_leaf():
    """The leaf: felt on both sides, a hole to look through with a flap over it, a handle on the outside only. It turns about x = 0."""
    T, B = cellar('lair_quiet_leaf', 903, 256); g = T.g; T.add(board((.64, 0.03, 0), (.64, 2.46, 0), 1.26, .09, g, (0, 0, 1), 0), 'oldwood'); quilt(T, .06, .10, 1.16, 2.28, .055, 'felt2'); T.add(board((.44, 1.72, .15), (.84, 1.72, .15), .26, .03, g, (0, 0, 1)), 'iron_'); [T.add(board((.0, y, .06), (.46, y, .11), .09, .03, g, (0, 0, 1)), 'iron_') for y in (.45, 2.05)]; T.add(tube([(1.12, 1.02, .06), (1.12, 1.03, .17), (1.12, 1.19, .17), (1.12, 1.20, .06)], .018, 5), 'silver_'); return T
@make
def lair_quiet_pad():
    """A piece of the side wall, padded."""
    T, B = cellar('lair_quiet_pad', 904, 512); g = T.g; T.add(board((-1.75, 1.35, -.14), (1.75, 1.35, -.14), 2.9, .40, g, (0, 0, 1), .01), 'stonew'); quilt(T, -1.72, .08, 1.70, 2.35, .08, 'felt'); quilt(T, .02, .08, 1.70, 2.35, .08, 'felt'); T.add(beam((-1.78, 2.50, .10), (1.78, 2.50, .10), .13, .16, g), 'oldwood'); T.add(beam((-1.78, 2.84, -.10), (1.78, 2.84, -.10), .14, .50, g), 'stonew'); lip9(T, (.92, 1.45, .20)); return T
def lip9(T, c): return None
@make
def lair_quiet_chair():
    """Where one sat. It has been paid for: a small table with an hour-glass on it, which has run out, and somebody's silver."""
    T, B = cellar('lair_quiet_chair', 905, 512, blood=.04); g = T.g; i0 = len(T.P)
    for x in (-.24, .24): [T.add(beam((x, 0, z), (x, .48 if z > 0 else 1.18, z - (.0 if z > 0 else .06)), .055, .055, g), 'oldwood') for z in (-.22, .22)]
    T.add(board((-.27, .48, 0), (.27, .48, 0), .52, .05, g, UP), 'oldwood'); [T.add(board((-.25, y, -.265), (.25, y, -.265), .10, .03, g, (0, 0, 1)), 'oldwood') for y in (.74, .92, 1.10)]; T.add(put(lump((.25, .07, .24), g, sub=2, rough=.04), (0, .53, 0)), 'felt2'); T.add(put(lathe([(.36, .0), (.37, .04), (0, .05)], 14), (.78, .70, .05)), 'oldwood'); T.add(tube([(.78, 0, .05), (.78, .35, .05), (.78, .70, .05)], [.05, .035, .06], 7), 'oldwood'); [T.add(tube([(.78, .10, .05), (.78 + .26 * math.sin(a), 0.02, .05 + .26 * math.cos(a))], [.035, .025], 5), 'oldwood') for a in (0, 2.1, 4.2)]
    c = V3(.78, .75, .12); T.add(put(lathe([(.0, .0), (.085, 0), (.085, .025), (0, .025)], 9), c), 'iron_'); T.add(put(lathe([(.0, .27), (.085, .27), (.085, .295), (0, .295)], 9), c), 'iron_'); T.add(put(lathe([(.065, .03), (.06, .09), (.012, .145), (.06, .20), (.065, .265)], 9), c), 'glassy2'); dye(T, glassy2=(None, (.55, .62, .60), 1, .12), sandy=(None, (.60, .48, .26), 1, .9)); T.add(put(lathe([(.058, .03), (.050, .075), (0, .10)], 8), c), 'sandy'); [T.add(tube([c + V3(math.sin(a) * .075, .02, math.cos(a) * .075), c + V3(math.sin(a) * .075, .28, math.cos(a) * .075)], .009, 4), 'iron_') for a in (0, 2.1, 4.2)]
    [T.add(put(lathe([(0, 0), (.042, 0), (.042, .012 * n), (0, .012 * n)], 10), (.78 + x, .75, .05 + z)), 'silver_') for x, z, n in ((-.17, .02, 5), (-.12, -.14, 7), (.10, -.18, 3), (-.20, .13, 2))]; return T
@make
def lair_quiet_bell():
    """There are no bells here. This one has a sock in it."""
    T, B = cellar('lair_quiet_bell', 906, 256); g = T.g; dye(T, bellmetal=('OWN:brass', (.36, .27, .115), .5, .42, .6), sock_=('OWN:wool', (.42, .16, .12), .3, .95)); [T.add(beam((x, 0, 0), (x * .82, 1.95, 0), .12, .13, g), 'oldwood') for x in (-.52, .52)]; T.add(beam((-.62, 1.92, 0), (.62, 1.92, 0), .15, .15, g), 'oldwood'); [T.add(beam((x, .04, -.36), (x, .04, .36), .13, .10, g), 'oldwood') for x in (-.52, .52)]
    T.add(put(lathe([(.03, .62), (.10, .61), (.17, .54), (.20, .36), (.25, .16), (.34, .0), (.31, .0), (.22, .16), (.15, .5)], 16), (0, 1.18, 0)), 'bellmetal'); T.add(tube([(0, 1.78, 0), (0, 1.86, 0)], .05, 7), 'iron_'); T.add(tube(spline([(0, 1.50, 0), (.02, 1.18, .02), (.0, 1.00, .06), (.03, .84, .05), (.12, .74, .10)], 3), [.16, .22, .24, .19, .15, .12, .10, .09, .085, .08, .075, .07, .04], 8), 'sock_'); return T
@make
def lair_quiet_silver():
    """What it was given, and what it gave for more of the same: silver, in heaps."""
    T, B = cellar('lair_quiet_silver', 907, 256); g = T.g; V, F = heap_(g, .72, .26, .6, 12, 4); T.add((V, F, None), 'silver_'); ask = on(V, F)
    for i in range(26): a, r = i * 2.4, .72 * ((i + .5) / 26) ** .5; p, m = ask(V3(math.sin(a) * r, .3, math.cos(a) * r)); R = frame(np.cross(m, V3(.3, .1, 1)), unit(m + g.normal(0, .5, 3))); v = lathe([(0, 0), (.062, 0), (.062, .013), (0, .013)], 8); B.add((v[0] @ R.T + p + m * .012, v[1]), 'silver_')
    for x, z, n in ((.5, .3, 9), (-.42, .34, 6), (.1, .5, 12)): [B.add(put(lathe([(0, 0), (.06, 0), (.06, .014), (0, .014)], 8), (x + g.normal(0, .006), .015 * j, z + g.normal(0, .006))), 'silver_') for j in range(n)]
    B.out(); return T
@make
def lair_quiet_mouth():
    """One of them, by itself, open. It has not finished."""
    T, B = cellar('lair_quiet_mouth', 908, 256, blood=.5); g = T.g; T.at = {'a': V3(0, 0, 0), 'b': V3(0, 0, 0)}; k = 1.; X = np.linspace(-.5, .5, 13); e = np.sqrt(np.clip(1 - (X * 2) ** 2, 0, 1)); y = .26
    T.add(tube([(a, y + .17 * q, .05 * q) for a, q in zip(X, e)], .03 + .05 * e, 8), 'lip'); T.add(tube([(a, y - .17 * q, .06 * q) for a, q in zip(X, e)], .03 + .055 * e, 8), 'lip'); V = np.array([(a * .92, y + .16 * q * (1 - 2 * j / 4), -.05 - .16 * math.sin(j / 4 * math.pi) * q) for j in range(5) for a, q in zip(X, e)]); F = grid(None, 12, 4); T.add((V, F, None), 'gape'); T.add((V - [0, 0, .02], F[:, ::-1], None), 'gum')
    for s in (1, -1): [T.add(beam((a, y + s * .15 * math.sqrt(1 - 4 * a * a), .03), (a, y + s * (.15 * math.sqrt(1 - 4 * a * a) - .075), .035), .062, .03, g, 0, 0, 1, 0), 'teeth') for a in np.linspace(-.34, .34, 8)]
    T.add(tube(spline([(0, y - .08, -.12), (.01, y - .05, .02), (.03, y - .09, .16)], 3), [.09, .10, .11, .11, .10, .08, .03], 8, flat=.45), 'tonguey'); T.add(put(lump((.40, .22, .14), g, sub=2, rough=.12), (0, y, -.18)), 'gum'); T.at = None; return T
