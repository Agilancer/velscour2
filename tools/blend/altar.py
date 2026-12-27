"""The Altar Beneath the Meat: a chapel that has been grown over and then swallowed. Walls, posts, lamps, and what lies about and breaks. (altarwords.py has the words.)"""
from altarwords import *
from wear import shoe
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
WALL = dict(sat=.62, light=1.16, grit=.55, blood=.10, S=1024, out=1024, two=0, keeps=(.60, .28))
POST = {**WALL, 'S': 1024, 'out': 512}
ITEM = {**WALL, 'S': 1024, 'out': 512, 'scale': .8, 'keeps': (.5, .22)}


def stones(T, x0, x1, y0, y1, z=0., h=.40, l=.74, keep=None, stuff='ashlar', jut=.016, back=True, deep=.34, tilt=1.):
    """Ashlar as one sees it: faces and knocked edges only, set into a bed of what holds them now. z: how far ahead, a number or z(x, y); keep(x, y): how much of the stone there is left. 18 triangles a stone."""
    g = T.g; n = max(1, round((y1 - y0) / h)); H = (y1 - y0) / n; at = z if callable(z) else lambda x, y: z; F = [(8, 9, 10), (8, 10, 11)] + [f for i in range(4) for j in [(i + 1) % 4] for f in ((i, j, 4 + j), (i, 4 + j, 4 + i), (4 + i, 4 + j, 8 + j), (4 + i, 8 + j, 8 + i))]
    if back: zz = np.mean([at(x, y) for x in np.linspace(x0, x1, 5) for y in np.linspace(y0, y1, 5)]) if not callable(back) else back(0, 0); T.add(box((x0 + .02, y0, zz - deep), (x1 - .02, y1 - .02, zz - .085)), 'maw')
    for j in range(n):
        x = x0 - (l * .5 if j % 2 else 0)
        while x < x1 - .02:
            w = l * g.uniform(.80, 1.20); a, b = max(x, x0), min(x + w, x1); x += w
            if b - a < .14: continue
            c = ((a + b) / 2, y0 + H * (j + .5)); s = 1. if keep is None else float(keep(*c))
            if g.uniform() > s: continue
            u, v = (b - a) / 2 - .008, H / 2 - .008; e = .030; f = at(*c) + g.normal(0, jut); Q = np.array([[sx * (u - q), sy * (v - q), d] for q, d in ((0, -.20), (0, -.026), (e, 0)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]); Q[8:] += g.normal(0, .007, (4, 3)); T.add((Q @ turn(g.normal(0, tilt + 2.5 * (1 - s), 3)).T + (c[0], c[1], f), np.array(F), None), stuff)
def box(a, b):
    """A plain one, for what nobody looks at."""
    a, b = np.array(a, float), np.array(b, float); V = np.array([[(a, b)[i][0], (a, b)[j][1], (a, b)[k][2]] for i in (0, 1) for j in (0, 1) for k in (0, 1)]); return V, np.array([(0, 1, 3), (0, 3, 2), (4, 6, 7), (4, 7, 5), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (0, 2, 6), (0, 6, 4), (1, 5, 7), (1, 7, 3)]), None
def coping(T, y=4.62, z=.04, stuff='capstone'):
    """The long flat stones on top: the one straight line that is left, and what one sees most of from above."""
    T.add(box((-2.33, y - .03, z - .24), (2.33, y + .22, z + .22)), 'maw'); [block(T, (x, y + .16, z), (.785, .26, .58), T.g.normal(0, 1.0, 3), stuff, .03) for x in np.arange(-1.95, 2.2, .78)]
def vein(T, v, f, P, r=.03): return vessel(T, v, f, P, r * 1.35, 'bluevein', k=3, n=5, sink=.28)
def foot(C, n=9, z=.13, high=.20, seed=0, gaps=()):
    """Along the foot of every wall the same thing has come up out of the floor: at both ends as high as at every other wall's, so that they run into each other."""
    X = np.linspace(-2.6, 2.6, n + 2); e = np.clip((2.35 - np.abs(X)) / .8, 0, 1); q = np.sin(X * 2.7 + seed) * .5 + np.sin(X * 5.1 + seed * 2) * .5; C.path([(x, .05 + .05 * a * b, z + .07 * a * b) for x, a, b in zip(X, e, q)], np.array([high + .09 * a * b - (.07 if any(abs(x - g) < .3 for g in gaps) else 0) for x, a, b in zip(X, e, q)]), .14, n=1); return C
def flesh(T, C, stuff, tris, rough=None, keep=None):
    """skinned(), and cut off square where the next wall begins."""
    n = len(T.P); v, f = skinned(T, C, stuff, tris, rough, keep=keep); p = T.P[n]; q = p['V'].copy(); q[:, 0] = np.clip(q[:, 0], -2.36, 2.36); q[:, 1] = np.maximum(q[:, 1], -.02); p['V'] = q; return q, f
def arch(T, w, y0, y1, z, n=9, size=(.24, .30), stuff='capstone', x=0.):
    """A pointed arch of wedge stones, w wide, springing at y0, its point at y1; gives back x half-width at a height."""
    H = y1 - y0; R = (H * H + (w / 2) ** 2) / w; c = w / 2 - R; a1 = math.atan2(H, -c)
    for s in (-1, 1):
        for i in range(n // 2 + 1): a = a1 * (i + .5) / (n // 2 + 1); p = V3(x + s * (c + (R + size[0] * .35) * math.cos(a)), y0 + (R + size[0] * .35) * math.sin(a), z); block(T, p, (size[0], R * a1 / (n // 2 + 1) * 1.13, size[1]), (T.g.normal(0, 1), 0, s * math.degrees(a)), stuff, .03, .006)
    return lambda y: w / 2 if y < y0 else max(0., c + math.sqrt(max(0, R * R - (y - y0) ** 2)))


# ------------------------------------------------------------------------------------------------ walls: 4.7 m wide, 5 m high, z ahead is the room
@make
def v_altar_flank():
    """The chapel wall gave way in the middle, and what leaned on it from outside leaned in. Its ribs are where the blind arches were."""
    T = Thing('v_altar_flank', 11, **WALL); g = T.g; edge = lambda x, y: float(sst(.45, .95, abs(x) / 2.2 * .75 + abs(y - 2.3) / 2.6 * .75 + .16 * math.sin(x * 3 + y * 1.7)))
    stones(T, -2.35, 2.35, .0, 4.62, .07, .42, .74, edge); coping(T)
    C = Clay(.030); C.egg((.05, 2.15, -.18), (2.05, 2.05, .54), None, .1); C.egg((-.9, 1.0, .0), (1.15, 1.05, .52), None, .2); C.egg((1.0, 1.15, .0), (1.0, 1.15, .54), None, .2); C.egg((.2, 3.5, -.12), (1.2, .85, .40), None, .2); foot(C, seed=1)
    R = [[(x * .30, 4.35, .06), (x * .62, 3.75, .30), (x * .98, 2.75, .47), (x * 1.06, 1.75, .50), (x * .86, .85, .48), (x * .55, .22, .36)] for x in (-1.95, -1.05, -.1, .95, 1.9)]; [C.path(p, [.10, .13, .13, .13, .11], .10, n=4) for p in R]
    v, f = flesh(T, C, 'flank', 1900, meaty(3, .035, .013, 1.5, .014))
    for i, p in enumerate(R): q = spline(p, 4); a, b = [(5, 15), (3, 13), (6, 17), (4, 12), (6, 15)][i]; rib(T, [x + V3(0, 0, .085) for x in q[a:b:3]], .15, .095, k=2, n=6, tip=.5, head=.7)      # the ribs have worn through where it leans hardest
    for a, b in (((-1.5, 3.6, .5), (-1.3, .6, .5)), ((.45, 4.0, .4), (.35, .9, .5)), ((1.45, 3.3, .5), (1.6, .5, .45))): Q = vein(T, v, f, wander(g, a, b, 6, .3), .036); vein(T, v, f, wander(g, Q[len(Q) // 3], Q[len(Q) // 3] + V3(g.choice([-1, 1]) * .55, -.6, 0), 4, .3), .022)
    for x, y, z in ((-2.0, 1.3, .22), (-1.90, 3.45, .16), (1.98, 2.3, .22), (1.72, 3.9, .14)): block(T, (x, y, z), (.50, .34, .34), g.normal(0, 9, 3), 'ashlar', .05)       # stones on their way in
    T.spot((0, .15, .3), .5, (.075, .050, .065), .8, .6, (1.2, .1, .3)); T.spot((-1.2, .15, .3), .45, (.075, .050, .065), .8, .6); return T
@make
def v_altar_teeth():
    """The mason set his courses true. They have loosened since, and something has set them again, in gum, the way it wanted them."""
    T = Thing('v_altar_teeth', 12, **WALL); g = T.g; stones(T, -2.35, 2.35, 3.40, 4.62, .05, .40, .72); stones(T, -2.35, 2.35, 0, .62, .14, .31, .8); coping(T, z=.02)
    C = Clay(.028); up = lambda x: 3.02 - .30 * math.cos(x * 1.25) - .06 * math.sin(x * 5); lo = lambda x: 1.18 + .26 * math.cos(x * 1.1) + .05 * math.sin(x * 4 + 1)
    C.egg((0, 2.1, -.30), (2.5, 1.7, .34), None, .1); xs = np.linspace(-2.25, 2.25, 13); C.path([(x, up(x) + .28, .10) for x in xs], .36, .12, n=1); C.path([(x, lo(x) - .34, .14) for x in xs], .36, .12, n=1); C.path([(x, up(x) + .02, .20) for x in xs], .17, .10, n=1); C.path([(x, lo(x) - .02, .24) for x in xs], .18, .10, n=1); foot(C, seed=2)
    n = 9
    for i in range(n): x = -2.05 + 4.1 * i / (n - 1); C.egg((x, up(x) + .10, .24), (.21, .24, .17), None, .05); C.egg((x + .22, lo(x + .22) - .10, .28), (.22, .23, .17), None, .05)
    v, f = flesh(T, C, 'gum', 2000, meaty(5, .018, .008, 2.4))
    for i in range(n):                                                      # the stones, as teeth: the upper ones hang, the lower ones stand
        x = -2.05 + 4.1 * i / (n - 1); a = up(x); b = lo(x + .22)
        if i != 6: block(T, (x, a - .16 - .04 * (i % 3), .24), (.40, .80, .30), (g.normal(4, 3), g.normal(0, 5), g.normal(0, 4)), 'ashlar' if i % 4 else 'capstone', .085, .016)
        if i != 2 and x + .22 < 2.3: block(T, (x + .22, b + .17 + .05 * (i % 2), .30), (.41, .76, .30), (g.normal(-4, 3), g.normal(0, 5), g.normal(0, 5)), 'ashlar' if i % 3 else 'capstone', .085, .016)
    x = -2.05 + 4.1 * 6 / 8; tooth(T, (x, up(x) + .10, .22), (0.05, -1, .1), .56, .34, .26, blunt=.8); x = -2.05 + 4.1 * 2 / 8 + .22; T.spot((x, lo(x) + .02, .42), .15, (.30, .02, .02), .95, .25, (x + .04, lo(x) - .45, .42))
    for x in (-1.6, -.2, 1.3): vein(T, v, f, wander(g, (x, 3.6, .5), (x + g.normal(0, .3), up(x) + .1, .5), 4), .026); vein(T, v, f, wander(g, (x + .4, .55, .5), (x + .5, lo(x) - .1, .5), 4), .026)
    T.spot((-1.4, 2.05, .02), .55, (.045, .022, .030), .95, .6, (1.4, 2.05, .02)); T.spot((-1.2, .2, .4), .4, (.075, .05, .065), .7, .6, (1.4, .15, .4)); return T
@make
def v_altar_ashlar():
    """Still a wall. A blind arch, a string course, and in the joints something that was not there last year."""
    T = Thing('v_altar_ashlar', 13, **{**WALL, 'blood': .06}); g = T.g; w = 1.9; inn = arch(T, w, 1.9, 3.75, .13, 11, (.27, .30)); hole = lambda x, y: y > .5 and abs(x) < inn(y) - .02
    stones(T, -2.35, 2.35, .0, 4.62, lambda x, y: -.10 if hole(x, y) else .06, .42, .70, back=lambda *_: -.08); coping(T)
    for s in (-1, 1): [block(T, (s * (w / 2 + .10), .55 + .34 * i, .13), (.26, .33, .30), g.normal(0, 1, 3), 'capstone', .03, .006) for i in range(5)]
    block(T, (0, .42, .12), (2.3, .18, .34), (0, 0, .5), 'capstone', .04); block(T, (.62, .60, .02), (.44, .22, .30), (4, 14, 5), 'ashlar')
    C = Clay(.026); foot(C, high=.13, z=.10, seed=3, gaps=(-.6, .3)); C.egg((1.75, .20, .10), (.72, .30, .22), None, .15); C.egg((-1.9, .16, .08), (.55, .24, .20), None, .15)
    J = [[(1.70, .3, .14), (1.62, .84, .11), (2.02, .88, .10), (2.06, 1.28, .09), (1.70, 1.31, .09), (1.66, 1.70, .08), (2.04, 1.74, .07)], [(1.95, .2, .14), (2.16, .62, .12), (1.98, 1.28, .09), (2.26, 1.70, .08), (2.24, 2.4, .06)], [(1.60, .3, .14), (1.32, .46, .20), (1.30, .86, .20), (1.24, 1.30, .18)], [(-1.9, .2, .12), (-1.98, .82, .10), (-1.62, .86, .09), (-1.58, 1.26, .08), (-1.92, 1.30, .07), (-1.9, 1.66, .06)], [(-1.7, .16, .12), (-1.30, .44, .20), (-1.26, .80, .17)], [(-1.2, .06, .12), (-.4, .08, .16), (.3, .05, .16), (1.0, .07, .16)]]; [C.path(p, np.linspace(.10, .024, 6), .05, n=3) for p in J]
    v, f = flesh(T, C, 'gum', 1250, meaty(7, .016, .007, 2.6))
    for a, b in (((1.8, .1, .5), (1.9, .9, .3)), ((-2.0, .1, .4), (-1.8, .8, .3))): vein(T, v, f, wander(g, a, b, 4), .022)
    for x, y in ((1.42, .22), (1.72, .30), (2.02, .24), (-1.78, .18)): tooth(T, (x, y, .24), (g.normal(0, .3), .6, 1), .20, .15, .13, blunt=.7)          # the first ones, coming through
    T.spot((-.9, 4.2, .2), .22, (.10, .075, .085), .55, .6, (-.75, 3.3, .1)); T.spot((1.4, 2.1, .1), .35, (.085, .058, .072), .6, .6, (1.8, 3.0, .1)); T.spot((-1.6, .3, .2), .6, (.085, .058, .072), .7, .6, (1.8, .3, .2)); return T
def lid(T, c, w, h, bulge, look=(0, .3, 1), stuff='gum', seam=True):
    """A pane that is an eyelid, shut: almond, full in the middle, with the crease a third from the foot. 64 triangles."""
    d = unit(look); x = unit(np.cross(UP, d)); u = np.cross(d, x); V = []
    for j in range(5):
        for i in range(9): a = i / 8 * 2 - 1; b = j / 4 * 2 - 1; hh = math.sqrt(max(0, 1 - a * a)) ** .8; r = max(0, 1 - a * a) * (1 - (abs(b)) ** 2.4); V.append(np.array(c, float) + x * a * w / 2 + u * (b * hh * h / 2 - .02 * h) + d * (bulge * r - (.055 * h if j == 1 and seam and 0 < i < 8 else 0)))
    T.add((np.array(V), grid(None, 8, 4), None), stuff); y = -.5; P = [np.array(c, float) + x * a * w / 2 + u * (y * math.sqrt(max(0, 1 - a * a)) ** .8 * h / 2 - .02 * h) + d * (bulge * max(0, 1 - a * a) * .81 + .004) for a in np.linspace(-.96, .96, 7)]; T.add(tube(P[::2], h * np.array([.02, .065, .065, .02]), 3), 'vein'); return T
@make
def v_altar_lids():
    """The window. The leads carry blood now, and the glass has learnt to close itself. Not all of it is asleep."""
    T = Thing('v_altar_lids', 14, **WALL); g = T.g; w = 1.96; inn = arch(T, w, 2.55, 4.42, .15, 11, (.26, .34)); y0 = 1.30; hole = lambda x, y: y0 - .1 < y < 4.5 and abs(x) < inn(y) - .10
    stones(T, -2.35, 2.35, .0, 4.62, .06, .42, .70, lambda x, y: 0. if hole(x, y) else 1.); coping(T); [block(T, (s * (w / 2 + .10), y0 + .16 + .41 * i, .15), (.26, .40, .34), g.normal(0, 1, 3), 'capstone', .03, .006) for s in (-1, 1) for i in range(4)]; block(T, (0, y0 - .10, .20), (2.5, .22, .46), (3, 0, .4), 'capstone', .05)
    C = Clay(.030); C.egg((0, 2.8, -.20), (1.02, 1.75, .27), None, .1); foot(C, seed=5); C.egg((-.5, .60, .10), (.95, .62, .30), None, .16); C.egg((1.0, .5, .08), (.8, .5, .30), None, .16); C.path([(-1.0, .9, .22), (-1.25, 1.6, .20), (-1.22, 2.6, .16), (-1.05, 3.4, .16)], [.20, .12, .10, .05], .10); C.path([(1.1, .8, .22), (1.28, 1.5, .20), (1.25, 2.2, .16)], [.20, .12, .05], .10)
    for x in (-.55, .1, .62): C.path([(x, 1.35, .20), (x + .05, 1.05, .40), (x, .7, .42)], [.10, .11, .16], .10)                       # what has run over the sill
    v, f = flesh(T, C, 'gum', 1200, meaty(9, .020, .008, 2.2)); rows = [(1.66, 3), (2.16, 4), (2.66, 3), (3.14, 2), (3.60, 1), (4.0, 1)]; wake = {(0, 1), (1, 3), (2, 0), (3, 1)}; look = (.05, .42, 1)
    for j, (y, n) in enumerate(rows):
        for i in range(n):
            ww = min(.62, 2 * inn(y) * .96 / n) if n > 1 else [0, 0, 0, 0, .62, .46][j]; x = (i - (n - 1) / 2) * ww * .98
            if (j, i) in wake: eye(T, (x, y + .01, .045), look, .185, .95 if j != 2 else .55, look=(-.1 + .2 * (i % 2), -.05), pupil=.36)
            else: lid(T, (x, y, .05), ww * .94, .50 if j < 4 else .42, .12, look)
    for s in (-1, 1):
        for x0 in np.arange(-2.4, 2.5, .62):                               # the leads: they cross as leads do, and swell where they cross
            P = [(x0 + s * (y - 1.4) * .62 / 1.0, y) for y in np.arange(1.38, 4.4, .25)]; P = [(x, y, .13 + .02 * math.sin(y * 9)) for x, y in P if abs(x) < inn(y) - .02]
            if len(P) > 2: T.add(tube(P[::2] + ([P[-1]] if len(P) % 2 == 0 else []), .036, 4), 'vein')
    for a, b in (((-1.25, 3.0, .4), (-1.1, .5, .5)), ((1.3, 2.0, .4), (1.0, .4, .5))): vein(T, v, f, wander(g, a, b, 5), .03)
    T.spot((0, 1.35, .3), .3, (.085, .058, .072), .8, .5, (0, .5, .4)); T.spot((-1.7, .2, .3), .4, (.075, .05, .065), .7, .6, (1.7, .15, .3)); return T
def rag(T, rows, nu, stuff, tris=None, ragged=.05, seed=1):
    """A skin that hangs: rows of points from the top down (each a line of any number of points), every row laid out evenly, its foot torn. Gives back (points, triangles)."""
    V = []
    for j, q in enumerate(rows): q = spline(q, 4) if len(q) > 2 else np.array(q, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; t = np.linspace(0, L[-1], nu + 1); V.append(np.column_stack([np.interp(t, L, q[:, i]) for i in range(3)]))
    V = np.array(V); k = len(rows) - 1; e = nz(np.column_stack([np.arange(nu + 1) * .9 + seed * 7, np.zeros(nu + 1), np.zeros(nu + 1)]), 1., seed); V[-1, :, 1] += ragged * 2.4 * e; V[-2, :, 1] += ragged * e; V = V.reshape(-1, 3); F = grid(None, nu, k); T.add((V, F, None), stuff); return V, F
def drape(x, top, h, w0, w1, z, folds=4, deep=.09, seed=0., n=9, lean=0., flare=.22, prof=None):
    """Rows for a skin gathered at the top (w0 wide) and wider below (w1), in folds that begin at the peg and deepen."""
    R = []
    for j in range(n + 1): t = j / n; w = (np.interp(t, *prof) if prof else w0 + (w1 - w0) * t ** .7) / 2; a = np.linspace(-1, 1, folds * 6 + 1); R.append(np.column_stack([x + lean * t + a * w, np.full(len(a), top - h * t) - .10 * (1 - np.cos(a * 1.2)) * (1 - t), z + flare * t * t + deep * (.30 + .8 * t) * np.sin(a * folds * math.pi + seed + t * 1.1) + .05 * np.sin(a * 2.2 + seed)]))
    return R
@make
def v_altar_hides():
    """The vestry kept its vestments on pegs. There are more pegs now."""
    T = Thing('v_altar_hides', 15, **{**WALL, 'blood': .16, 'light': .96, 'sat': .46, 'two': 1}); g = T.g; stones(T, -2.35, 2.35, .0, 4.62, .02, .42, .74); coping(T); T.beam((-2.3, 4.02, .12), (2.3, 4.06, .12), .20, .14, 'pew')
    peg = lambda x, y, z=.20: T.add(tube([(x, y - .04, z - .20), (x, y, z), (x, y + .10, z + .07)], [.04, .036, .045], 6), 'oldbone')
    # one spread out by its arms, to dry, with the head fallen forward
    V, F = rag(T, drape(.05, 3.86, 3.05, 1.0, 1.2, .30, 3, .075, 1.2, 11, .05, .42, ([0, .10, .30, .48, .66, .84, 1.], [1.30, 1.22, .92, .84, 1.08, 1.02, .84])), 24, 'tanned', ragged=.09, seed=3)
    for s in (-1, 1): e = V3(.05 + s * .56, 3.70, .22); P = [e + V3(-s * .20, -.06, .02), e + V3(s * .15, .02, .05), e + V3(s * .42, .16, .04), e + V3(s * .62, .30, .03), e + V3(s * .78, .30, .06), e + V3(s * .86, .12, .12)]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 16), [0, .3, .62, .75, .9, 1], [.20, .16, .10, .07, .11, .03]), 7, flat=.34, shape=lambda a, i: 1 + .10 * math.cos(3 * a + i)), 'tanned'); peg(*(e + V3(s * .62, .30, 0))[:2])
    n0 = len(T.P); C = Clay(.012); face(C, (.08, 3.62, .36), 1.75, turn((26, 4, 7)).T, .9, .7, 0, .9, (0, 0)); C.egg((.07, 3.70, .22), (.16, .20, .10), None, .05); C.cap((.05, 3.52, .24), (.05, 3.30, .22), .16, .20, .05, flat=((0, 0, 1), .5)); skinned(T, C, 'tanned', 620, lambda V, N: .006 * nz(V, 14, 3)); c = T.P[n0]['V']; q = lambda x, y, z: V3(.08, 3.62, .36) + (np.array([x, y, z]) * 1.75) @ turn((26, 4, 7)).T
    for s in (-1, 1): T.spot(q(s * .031, .000, .078), .030, (.030, .015, .016), 1., .5)
    T.spot(q(-.02, -.075, .085), .034, (.030, .013, .014), 1., .5, q(.02, -.075, .085))
    ask = on(V, F); T.stitches([(.06 + .05 * math.sin(y * 4), y, .62) for y in np.linspace(3.1, 1.4, 5)], ask, 10, .15, .012, stuff='twine', slant=.3)
    # one that has been hung up by the scruff, like a coat
    V2, _ = rag(T, drape(-1.56, 4.10, 2.75, .16, 1.25, .28, 4, .15, .4, 10, -.04, .48), 24, 'pale', ragged=.10, seed=5); peg(-1.56, 4.10)
    for x, l in ((-1.88, 1.7), (-1.26, 2.0)): P = [(x + .12, 3.62, .30), (x, 3.0, .42), (x + .03, 4.0 - l, .46), (x - .02, 3.7 - l, .56)]; T.add(tube(spline(P, 3), np.interp(np.linspace(0, 1, 10), [0, .5, .8, .92, 1], [.06, .085, .055, .085, .03]), 6, flat=.4, shape=lambda a, i: 1 + .12 * math.cos(3 * a + i)), 'pale')
    # and one folded over the rail
    V3_, _ = rag(T, [[(1.0, 4.10, .10), (1.5, 4.12, .10), (2.12, 4.10, .10)]] + drape(1.56, 4.12, 1.9, 1.12, 1.05, .30, 3, .07, 2.2, 8, .02, .30), 20, 'tanned', ragged=.12, seed=8); rag(T, drape(1.62, 4.05, 2.55, .92, .90, .22, 3, .07, 3.9, 8, .02, .34), 16, 'pale', ragged=.14, seed=9)
    for x, w, c in ((-1.56, .5, (.13, .066, .060)), (.1, .4, (.11, .055, .052)), (1.55, .5, (.13, .07, .062))): T.spot((x - w, 1.25, .4), .26, c, .75, .55, (x + w, 1.2, .4))
    C = Clay(.028); foot(C, high=.20, z=.16, seed=6); C.egg((-1.1, .30, .28), (.80, .26, .30), None, .06); C.egg((.8, .26, .30), (.9, .24, .32), None, .06); C.egg((-.55, .50, .26), (.62, .14, .24), None, .04); C.egg((1.35, .46, .24), (.55, .15, .24), None, .04)
    v, f = flesh(T, C, 'tanned', 900, lambda V, N: .028 * np.sin(V[:, 1] * 34 + 5 * nz(V * [1, .3, 1], 1.4, 4)) * sst(.10, .25, V[:, 1]) + .03 * nz(V, 4, 2)); T.spot((-1.2, .2, .5), .5, (.12, .070, .070), .6, .6, (1.4, .15, .5)); return T
@make
def v_altar_mouths():
    """The stalls of the choir. They had been told to keep their mouths shut while the reading was on."""
    T = Thing('v_altar_mouths', 16, **WALL); g = T.g; X = (-1.52, 0, 1.52); hole = lambda x, y: 1.0 < y < 3.35 and min(abs(x - q) for q in X) < .58
    stones(T, -2.35, 2.35, .0, 4.62, .04, .42, .70, lambda x, y: 0. if hole(x, y) else (1. if y > .9 else .7)); coping(T)
    for q in X: arch(T, 1.22, 2.66, 3.62, .19, 7, (.20, .38), 'capstone', q)
    for x in (-2.24, -.76, .76, 2.24): [block(T, (x, 1.18 + .52 * i, .17), (.24, .50, .34), g.normal(0, 1.2, 3), 'capstone', .045, .008) for i in range(3)]; block(T, (x, 2.62, .20), (.34, .16, .42), (0, 0, 0), 'capstone', .05, .008)
    R = [V3(1, 0, 0), unit((0, 1, -.42)), unit((0, .42, 1))]; C = Clay(.026); foot(C, high=.22, seed=7); mouths = []
    for i, q in enumerate(X):
        C.egg((q, 2.15, -.08), (.66, 1.30, .28), None, .08); C.egg((q, 2.30, .10), (.46, .40, .24), None, .10); C.path([(q, 1.75, .16), (q + .06, 1.2, .24), (q - .05, .6, .26), (q, .2, .24)], [.26, .20, .22, .28], .12)
        C.path([(q - .16, 1.7, .30), (q - .10, 1.1, .38), (q - .2, .45, .40)], [.05, .06, .07], .06); C.path([(q + .15, 1.65, .30), (q + .17, 1.1, .38), (q + .16, .5, .40)], [.05, .06, .07], .06)
        c = V3(q, 2.30, .29)
        if i != 1: maw(C, c, R, .76, .52 if i == 0 else .38, .26, .085); mouths.append((c, .76, .52 if i == 0 else .38))
        else: C.path([c + R[0] * a * .34 - R[2] * .10 * a * a + R[1] * .045 for a in np.linspace(-1, 1, 7)], [.05, .075, .085, .075, .05], .02, n=2); C.path([c + R[0] * a * .34 - R[2] * .10 * a * a - R[1] * .060 for a in np.linspace(-1, 1, 7)], [.05, .08, .095, .08, .05], .02, n=2)
    v, f = flesh(T, C, 'gum', 1700, meaty(12, .018, .007, 2.4), keep=lambda V: np.exp(-(np.min([np.hypot(V[:, 0] - q, V[:, 1] - 2.3) for q in X], 0) / .45) ** 2) * .7)
    for c, w, h in mouths: bite(T, c, R, w, h, 6, .15, stuff='molar', deep=.02, gone=.16, blunt=.55, lick=.36)
    c = V3(0, 2.29, .36); ask = on(v, f); T.stitches([c + R[0] * a * .32 for a in (-1, -.5, 0, .5, 1)], ask, 8, .26, .012, stuff='twine', slant=.35)
    for x in (-1.9, -.4, 1.15): vein(T, v, f, wander(g, (x, 2.7, .5), (x + .2, .6, .5), 5), .026)
    T.spot((-1.52, 2.05, .5), .10, (.30, .022, .018), .9, .25, (-1.50, 1.45, .5)); T.spot((-1.7, .2, .4), .4, (.075, .05, .065), .75, .6, (1.7, .15, .4)); return T
@make
def v_altar_guts():
    """Whoever broke through here was looking for the way out."""
    T = Thing('v_altar_guts', 17, **{**WALL, 'blood': .14}); g = T.g; rim = lambda x, y: math.hypot(x / 1.62, (y - 1.75) / 1.75) + .10 * math.sin(math.atan2(y - 1.75, x) * 5 + 1) ; stones(T, -2.35, 2.35, .0, 4.62, .06, .40, .66, lambda x, y: float(rim(x, y) > .98), tilt=1.6); coping(T)
    for k in range(9): a = -.25 + (math.pi + .5) * k / 8; q = 1.06; p = (1.62 * q * math.cos(a), 1.75 + 1.75 * q * math.sin(a), .14); block(T, p, (.44, .32, .34), g.normal(0, 13, 3), 'ashlar', .06, .018)
    for x, z, s in ((-1.75, .52, .20), (1.62, .56, .22), (2.0, .34, .24)): block(T, (x, s * .42, z), (s * 1.5, s, s * 1.1), g.normal(0, 12, 3), 'ashlar', .05)
    C = Clay(.030); C.egg((0, 1.7, -.20), (1.68, 1.78, .22), None, .1); foot(C, high=.17, seed=4); v, f = flesh(T, C, 'liver', 600, meaty(4, .03, .01, 1.8))
    P = []                                                                   # the small one, folded as it is in anybody; and round it the great one, which has come loose
    for j in range(7): x = -1.12 + .37 * j; hi = 1.70 + 1.15 * math.sqrt(max(0, 1 - (x / 1.4) ** 2)); lo = .55 + .25 * math.sin(j * 2.1); L = [(x - .06, lo), (x + .10, lo + .30 * (hi - lo)), (x - .10, lo + .62 * (hi - lo)), (x + .04, hi)]; P += [(a + g.normal(0, .05), b + g.normal(0, .06), .20 + .14 * math.sin(b * 3 + j) + .12 * (1 - (x / 1.3) ** 2)) for a, b in (L if j % 2 else L[::-1])]
    T.add(tube(spline(P, 3), .150 * (1 + .13 * np.sin(np.arange(len(P) * 3 - 2) * 1.9)), 7, shape=lambda a, i: 1 + .05 * math.cos(2 * a + i)), 'gum')
    q = [(-1.30, 1.15, .22), (-1.38, 1.9, .26), (-1.02, 2.62, .30), (-.35, 2.72, .42), (.25, 2.45, .50), (.85, 2.62, .42), (1.28, 2.15, .40), (1.18, 1.45, .52), (1.32, .85, .60), (1.02, .34, .78), (.45, .20, .92), (-.15, .30, .86), (-.75, .20, .84), (-1.35, .22, .62)]; T.add(tube(spline(q, 4), .19 * (.80 + .34 * np.abs(np.sin(np.arange(len(q) * 4 - 3) * .95)) ** .7), 8, shape=lambda a, i: 1 + .07 * math.cos(3 * a)), 'gum')
    gut(T, [(-.2, 1.4, .46), (-.42, .9, .62), (-.30, .35, .84), (.2, .13, .92), (.55, .50, 1.0), (.95, .13, 1.06)], .105, k=3, n=7, seed=2); gut(T, [(.6, 1.9, .40), (.80, 1.35, .60), (.66, .8, .68), (.80, .55, .86), (.55, .10, 1.12)], .10, k=3, n=7, seed=4)
    for a, b in (((-1.2, 2.6, .5), (.5, 2.2, .5)), ((-.6, 1.6, .6), (1.0, 1.2, .6)), ((1.0, 2.8, .5), (-.2, 3.0, .5))): q = T.P[-4]; vein(T, q['V'], q['F'], wander(g, a, b, 5), .022)
    T.spot((-.8, .1, .6), .4, (.075, .05, .065), .7, .5, (1.0, .1, .6)); T.spot((.2, 1.1, .4), .16, (.28, .022, .018), .85, .25, (.3, .5, .5)); return T


# ------------------------------------------------------------------------------------------------ posts, where two walls meet: about 5 m high, a metre wide
def drum(T, y, w, h, stuff='ashlar', bev=.10, turn_=0., x=0., z=0., nick=.012):
    """One course of a pier: a square stone with its corners taken off."""
    a = np.array([(1, 1 - 2 * bev / w), (1 - 2 * bev / w, 1), (-1 + 2 * bev / w, 1), (-1, 1 - 2 * bev / w), (-1, -1 + 2 * bev / w), (-1 + 2 * bev / w, -1), (1 - 2 * bev / w, -1), (1, -1 + 2 * bev / w)]) * w / 2; e = .022; V = []
    for yy, k in ((0, 1 - e * 2 / w), (e, 1), (h - e, 1), (h, 1 - e * 2 / w)): V += [(p[0] * k, yy, p[1] * k) for p in a]
    V = np.array(V) + T.g.normal(0, nick, (32, 3)); V = np.vstack([V, [(0, h, 0)]]); F = [f for i in range(3) for j in range(8) for b in [(j + 1) % 8] for f in ((i * 8 + j, i * 8 + 8 + b, i * 8 + b), (i * 8 + j, i * 8 + 8 + j, i * 8 + 8 + b))] + [(24 + j, 32, 24 + (j + 1) % 8) for j in range(8)]
    return T.add((V @ turn((T.g.normal(0, .5), turn_, T.g.normal(0, .5))).T + (x, y, z), np.array(F), None), stuff)
def pier(T, top=4.7, w=.78, skip=(), lean=0.):
    y = .0; drum(T, 0, w * 1.28, .30, 'capstone', .12); y = .29; i = 0
    while y < top - .3: h = T.g.uniform(.40, .52); h = min(h, top - .28 - y); (i in skip) or drum(T, y, w * T.g.uniform(.97, 1.03), h - .006, 'ashlar', .11, T.g.normal(0, 1.2)); y += h; i += 1
    return y
@make
def v_altar_pier():
    """It still carries what it was built to carry. It has been given help."""
    T = Thing('v_altar_pier', 21, **POST); g = T.g; y = pier(T); drum(T, y, 1.0, .20, 'capstone', .14); drum(T, y + .19, 1.12, .14, 'capstone', .14)
    C = Clay(.024); C.egg((0, .10, 0), (.66, .26, .66), None, .1)
    W = []
    for k, (a0, turns, r) in enumerate(((.3, 1.15, .085), (2.5, 1.0, .070), (4.4, -.9, .060))): P = [(math.cos(a0 + turns * TAU * t) * (.50 + .20 * (1 - t) ** 6 - .03 * math.sin(t * 9)), .05 + 4.3 * t, math.sin(a0 + turns * TAU * t) * (.50 + .20 * (1 - t) ** 6 - .03 * math.sin(t * 9))) for t in np.linspace(0, 1, 13)]; C.path(P, r * np.linspace(1.5, .5, 13), .05, n=2); W.append(P)
    for k, i in ((0, 4), (0, 7), (1, 5), (2, 3)): p = np.array(W[k][i]); C.egg(p * [.92, 1, .92], (.15, .22, .15), None, .10)
    v, f = skinned(T, C, 'gum', 1500, meaty(3, .012, .006, 3.)); [vessel(T, v, f, [(math.cos(a) * .7, y0, math.sin(a) * .7), (math.cos(a + .3) * .7, y0 + .5, math.sin(a + .3) * .7), (math.cos(a + .1) * .7, y0 + 1.0, math.sin(a + .1) * .7)], .022, 'bluevein', k=2, n=5) for a, y0 in ((1.2, .1), (4.2, .15))]
    T.spot((0, .1, .0), .75, (.085, .058, .072), .6, .6); T.spot((.4, 3.9, .3), .2, (.10, .075, .085), .5, .6, (.42, 2.8, .32)); return T
@make
def v_altar_vertebra():
    """A pillar had stood here. Then there was a gap, and then there was this, and nobody had to order it."""
    T = Thing('v_altar_vertebra', 22, **POST); g = T.g; drum(T, 0, 1.0, .34, 'capstone', .14); y = .36; n = 11; k = 0; back = unit((.7, 0, .72)); X = lambda y: V3(.05 * math.sin(y * 1.3), 0, .05 * math.cos(y * 1.1))
    P = []
    while y < 4.45: t = y / 4.6; h = .47 - .08 * t; r = .37 - .06 * t; c = X(y) + V3(0, y + h / 2, 0); vertebra(T, c, unit(X(y + h) - X(y) + V3(0, h, 0)), r, turn((0, k * 5., 0)) @ back, h * .84, wings=1.05, spike=.8); P.append(c); T.add(tube([c + UP * h * .36, c + UP * h * .5, c + UP * h * .66], np.array([.93, 1.0, .93]) * r, 8), 'cartilage'); y += h; k += 1
    drum(T, y - .02, .86, .18, 'capstone', .12); drum(T, y + .14, 1.02, .16, 'capstone', .14)
    C = Clay(.026); C.egg((0, .30, 0), (.58, .20, .58), None, .1)
    for a, r in ((.6, .085), (2.6, .070), (4.6, .080)): C.path([(math.cos(a) * .55, .22, math.sin(a) * .55)] + [tuple(V3(math.cos(a + .16 * math.sin(i)) * .36, 0, math.sin(a + .16 * math.sin(i)) * .36) + p) for i, p in enumerate(P[1::2])] + [(math.cos(a) * .34, 4.5, math.sin(a) * .34)], np.linspace(r * 1.7, r * .6, 9), .05, n=2)
    skinned(T, C, 'flank', 900, meaty(6, .010, .005, 3.4)); T.spot((0, .2, 0), .7, (.085, .058, .072), .6, .6); return T
@make
def v_altar_ribpost():
    """It opens a hand's breadth when the place draws breath. One can put one's arm in."""
    T = Thing('v_altar_ribpost', 23, **POST); g = T.g; drum(T, 0, 1.02, .28, 'capstone', .14); C = Clay(.026); C.path([(0, .1, 0), (.04, 1.4, .02), (-.03, 2.8, .03), (0, 4.6, 0)], [.36, .22, .24, .20], .1); C.egg((0, .26, 0), (.55, .22, .55), None, .1); C.egg((.02, 2.2, 0), (.27, .62, .27), None, .14); C.egg((0, 3.5, .02), (.25, .42, .25), None, .14); C.egg((0, 4.62, 0), (.36, .16, .36), None, .1)
    v, f = skinned(T, C, 'flank', 900, meaty(5, .022, .008, 2.2)); n = 9
    for i in range(n):
        a = i / n * TAU + g.normal(0, .05); b = a + .30; d = lambda a: V3(math.cos(a), 0, math.sin(a)); q = g.uniform(.94, 1.06); P = [d(a) * .40 + UP * .20, d(a) * .50 * q + UP * .95, d(a + .10) * .50 * q + UP * 2.0, d(a + .18) * .45 * q + UP * 3.1, d(b) * .36 + UP * 4.05, d(b) * .20 + UP * 4.68]; rib(T, P, .20, .09, k=3, n=6, tip=.6, head=1.2)
    for y, r in ((1.35, .50), (2.75, .47)): T.add(tube([(math.cos(a) * (r + .025 * math.sin(a * n)), y + .06 * math.sin(a * 2), math.sin(a) * (r + .025 * math.sin(a * n))) for a in np.linspace(0, TAU, 19)], .032, 5), 'sinew')
    drum(T, 4.62, 1.0, .24, 'capstone', .14); T.spot((0, 2.2, 0), .4, (.075, .045, .062), .55, .5, (0, 1.2, 0)); T.spot((0, .15, 0), .7, (.085, .058, .072), .6, .6); return T
@make
def v_altar_waxpost():
    """Where there is no more room on the altar they put their candle here, on top of what was left of the last one."""
    T = Thing('v_altar_waxpost', 24, **{**POST, 'blood': .05}); g = T.g; y = pier(T, w=.70); drum(T, y, .94, .20, 'capstone', .14); drum(T, y + .19, 1.06, .14, 'capstone', .14); C = Clay(.022); L = []
    for a, y0, r in ((.8, 1.05, .36), (2.7, 1.55, .33), (-.6, 1.95, .34), (4.4, 1.15, .32), (1.6, 2.55, .29), (3.9, 2.45, .27)):
        d = V3(math.cos(a), 0, math.sin(a)); c = d * .43 + UP * y0; C.egg(c, (r, .085, r), None, .08); C.egg(c - UP * .12 - d * .05, (r * .72, .20, r * .72), None, .10)
        for j in range(4): e = turn((0, -62 + 41 * j, 0)) @ d; p = c + e * r * .86; C.path([p, p - UP * g.uniform(.12, .3) - d * .02, p - UP * g.uniform(.35, .75) - d * .10], [.055, .042, .022], .05, n=1)
        L.append((c, d, r))
    C.egg((.1, .28, .1), (.60, .16, .58), None, .1); C.path([(.44, 1.0, .40), (.46, .6, .42), (.44, .3, .44)], [.10, .08, .12], .06); v, f = skinned(T, C, 'tallow', 1250, lambda V, N: .010 * nz(V * [1.6, .5, 1.6], 7, 3))
    for c, d, r in L:
        for j in range(4): e = turn((0, -80 + 50 * j, 0)) @ d; taper(T, c + e * r * (.35 + .35 * (j % 2)) + UP * .05, g.uniform(.038, .054), g.uniform(.14, .42), drip=0)
    T.spot((0, .1, 0), .7, (.10, .080, .060), .5, .7); T.spot((.4, 2.9, .3), .3, (.12, .10, .08), .5, .7, (.4, 3.6, .3)); return T
@make
def v_altar_pier_b():
    """The one it did not help."""
    T = Thing('v_altar_pier_b', 25, **POST); g = T.g; pier(T, 1.95, skip=()); drum(T, 1.66, .74, .34, 'ashlar', .13, 9, .05, -.03, .035); block(T, (-.10, 2.08, .06), (.46, .30, .40), (8, 24, -11), 'ashlar', .08, .03)
    block(T, (.62, .16, .34), (.52, .34, .40), (14, 30, 12), 'ashlar', .08, .03); block(T, (-.52, .14, .54), (.40, .28, .34), (-9, 60, 8), 'ashlar', .07, .03)
    C = Clay(.024); C.egg((0, .08, 0), (.70, .20, .68), None, .1); C.path([(.60, .05, -.3), (.48, .5, -.35), (.52, 1.0, .05), (.44, 1.45, .30), (.2, 1.85, .40), (-.1, 2.02, .28)], [.13, .09, .08, .07, .055, .035], .05, n=2); C.path([(-.6, .05, .3), (-.5, .45, .28), (-.42, .9, .36), (-.5, 1.3, .1)], [.12, .08, .06, .025], .05, n=2)
    skinned(T, C, 'gum', 800, meaty(8, .012, .006, 3.)); T.spot((0, .1, 0), .75, (.085, .058, .072), .6, .6); return T
@make
def v_altar_vertebra_b():
    """Somebody has been counting them, and got to five."""
    T = Thing('v_altar_vertebra_b', 26, **POST); g = T.g; drum(T, 0, 1.0, .34, 'capstone', .14); y = .36; c = V3(0, .36, 0); d = V3(0, 1, 0); back = unit((.7, 0, .72))
    for i in range(5): h = .36; d = unit(d + V3(.05 * i, 0, .035 * i)); q = c + d * h * .5; vertebra(T, q, d, .30 - .008 * i, turn((0, i * 6., 0)) @ back, h * .84, wings=1.05, spike=.8); i < 4 and T.add(tube([q + d * h * .36, q + d * h * .5, q + d * h * .66], np.array([.93, 1.0, .93]) * .29, 9), 'cartilage'); c = c + d * h
    vertebra(T, (.66, .20, .42), unit((.3, .25, 1)), .27, (.3, 1, -.2), .30, wings=1.05, spike=.8); vertebra(T, (-.48, .17, .62), unit((1, .1, .4)), .24, (0, .4, 1), .27, wings=1.05, spike=.8)
    C = Clay(.024); C.egg((0, .26, 0), (.60, .20, .60), None, .1); C.egg((.55, .06, .45), (.45, .10, .36), None, .1); C.path([(.45, .2, -.3), (.34, .8, -.2), (.42, 1.3, -.05), (.62, 1.75, .12), (.80, 1.80, .30)], [.12, .075, .06, .045, .018], .05, n=2); C.path([(-.45, .2, .35), (-.26, .8, .36), (-.16, 1.4, .42), (.02, 1.78, .46)], [.12, .07, .05, .022], .05, n=2)
    skinned(T, C, 'flank', 750, meaty(9, .012, .006, 3.)); T.spot((.3, .1, .3), .8, (.085, .058, .072), .6, .6); return T


# ------------------------------------------------------------------------------------------------ lamps
@make
def v_altar_hand():
    """Somebody has been asked to hold the light for a moment."""
    T = Thing('v_altar_hand', 31, **{**ITEM, 'out': 512, 'keeps': (.5, .22)}); g = T.g; C = Clay(.0085); C.egg((0, .02, -.30), (.17, .19, .10), None, .06); C.path([(-.05, .05, -.30), (-.16, .22, -.33), (-.13, .42, -.36)], [.075, .055, .02], .05, n=2); C.path([(.06, .0, -.30), (.17, -.14, -.33), (.14, -.32, -.36)], [.075, .055, .02], .05, n=2)
    C.path([(0, .02, -.26), (.02, -.05, -.10), (.02, -.04, .08), (0, .10, .20), (0, .22, .245)], [.095, .070, .066, .050, .042], .03); C.egg((.02, -.075, .06), (.060, .062, .075), None, .03); C.egg((.02, -.02, -.10), (.076, .070, .10), None, .03); c = V3(0, .30, .285); C.egg(c + V3(0, -.02, -.055), (.062, .080, .040), None, .02)      # forearm, wrist, the palm behind the candle
    N = []
    for i in range(4):                                                      # four fingers round it, one above the other, and the thumb across
        y = .062 - .040 * i; P = [c + V3(math.sin(a) * .066, y - .010 * k, -math.cos(a) * .066) for k, a in enumerate(np.radians([-50, -100, -150, -205, -245]))]; C.path(P, [.021, .022, .019, .017, .013], .006, n=2); N.append((P[-1], unit(P[-1] - P[-2])))
    P = [c + V3(math.sin(a) * .070, y, -math.cos(a) * .070) for a, y in ((.75, -.02), (1.5, .045), (2.3, .085), (2.9, .095))]; C.path(P, [.028, .024, .021, .015], .008, n=2); N.append((P[-1], unit(P[-1] - P[-2])))
    v, f = skinned(T, C, 'gum', 1500, meaty(3, .006, .003, 6.)); [T.add(lump(.014, g, p + d * .004, .1, 1), 'nail') for p, d in N]
    taper(T, c - UP * .16, .046, .74, drip=4)
    for a, b in (((-.03, .05, -.2), (.03, .08, .16)), ((.05, .0, -.2), (.06, .02, .10))): vessel(T, v, f, [a, (np.array(a) + b) / 2 + V3(.02, .03, 0), b], .010, 'bluevein', k=3, n=5)
    T.spot(c + V3(0, .09, 0), .05, (.56, .47, .33), .8, .5, c + V3(.02, -.05, .06)); T.spot((0, .1, -.34), .28, (.085, .058, .072), .6, .6); return T
@make
def v_altar_tapers():
    """All of it is fat. It is better not to ask of what, because somebody will tell you."""
    T = Thing('v_altar_tapers', 32, **{**ITEM, 'S': 1024, 'keeps': (.5, .22), 'blood': .04}); g = T.g; C = Clay(.018); C.egg((0, .12, 0), (.52, .20, .46), None, .08); C.egg((-.06, .42, -.05), (.33, .32, .29), None, .10); C.egg((.14, .30, .14), (.26, .22, .22), None, .08); L = [(-.06, .68, -.06, .055, .56)]
    for i in range(6): a = i * TAU / 6 + .3; L.append((-.05 + math.cos(a) * .20, .60, -.05 + math.sin(a) * .18, g.uniform(.040, .050), g.uniform(.22, .44)))
    for i in range(8): a = i * TAU / 8; L.append((math.cos(a) * .38, .22 + .06 * math.sin(i * 2.3), math.sin(a) * .34, g.uniform(.036, .048), g.uniform(.14, .38)))
    for i in range(13): a = i * TAU / 13 + g.normal(0, .1); d = V3(math.cos(a), 0, math.sin(a)); r0 = .26 + .05 * (i % 2); C.path([d * r0 + V3(-.04, .60, -.04), d * (r0 + .06) + UP * .42, d * (r0 + .16) + UP * .22, d * (r0 + .22) + UP * .04], [.030, .036, .040, .050], .035, n=2)
    for x, y, z, r, h in L: C.egg((x, y - .01, z), (r * 1.7, r * 1.1, r * 1.7), None, .03)
    skinned(T, C, 'tallow', 1700, lambda V, N: .008 * nz(V * [1.6, .5, 1.6], 8, 3)); [taper(T, (x, y, z), r, h, drip=1) for x, y, z, r, h in L]
    for x, z, a in ((.40, .22, .5), (-.36, .30, -.7)):                      # what it has run over
        n0 = len(T.P); T.add(lump(.105, g, (x, .13, z), .10, 2, 3.), 'oldbone'); c = V3(x, .13, z); d = V3(math.sin(a), .1, math.cos(a)); s_ = V3(math.cos(a), 0, -math.sin(a)); [T.add(lump(.030, g, c + d * .070 + s_ * q * .040 + UP * .012, .1, 1), 'maw') for q in (-1, 1)]; T.add(lump(.018, g, c + d * .086 - UP * .028, .1, 1), 'maw')
    T.spot((0, .02, 0), .6, (.14, .11, .075), .6, .7); return T
@make
def v_altar_eyelamp():
    """It is not a lamp. It only happens to be looking, and one can see by that."""
    T = Thing('v_altar_eyelamp', 33, **{**ITEM, 'S': 1024, 'keeps': (.5, .22)}); g = T.g; C = Clay(.014); P = [(0, .13, 0), (.05, .40, -.06), (-.06, .85, -.10), (.02, 1.30, -.06), (.02, 1.62, .0), (.0, 1.76, .0)]; C.path(P, [.13, .085, .070, .062, .072, .10], .03, n=4); C.path([(-.02, .30, -.10), (.13, .75, -.03), (-.02, 1.2, .08), (-.12, 1.6, -.02), (-.06, 1.78, -.02)], [.05, .034, .028, .030, .045], .02, n=3); C.egg((.10, 1.02, .02), (.075, .085, .075), None, .03)
    for i in range(6): a = i * TAU / 6 + .4; d = V3(math.cos(a), 0, math.sin(a)); C.path([d * .05 + UP * .16, d * .20 + UP * .07, d * (.36 + .06 * (i % 3)) + UP * .015], [.070, .050, .022], .04, n=3)
    for t in np.linspace(.12, .88, 8): q = spline(P, 6); p = q[int(t * (len(q) - 1))]; C.egg(p, (.092, .030, .092), None, .02)          # it is ringed, like a windpipe
    top = V3(.0, 1.83, .0); C.egg(top - UP * .03, (.13, .13, .13), None, .04); E = []                                      # it has three, so that nobody can stand behind it
    for a, r_, up_, op, look_ in ((.3, .128, .42, .95, (.05, -.05)), (2.45, .112, .30, .85, (-.15, 0.)), (4.35, .120, .50, .95, (.12, .05))): d = unit(V3(math.sin(a), up_, math.cos(a))); p = top + d * .105; E.append((p, d, r_, op, look_)); C.egg(p - d * .02, r_ * 1.06, None, .03)
    for p, d, r_, op, l_ in E: C.egg(p + d * r_ * .98, r_ * .76, None, .02, -1)
    v, f = skinned(T, C, 'gum', 1500, meaty(4, .008, .004, 5.)); [eye(T, p, d, r_, op, look=l_, pupil=.34) for p, d, r_, op, l_ in E]
    for a, b in (((.1, .1, .1), (-.05, 1.0, .05)), ((-.1, .3, .1), (.08, 1.5, .1)), ((.0, .9, -.2), (.05, 1.55, -.1))): vessel(T, v, f, wander(g, a, b, 6, .2), .016, 'bluevein', k=3, n=5)
    T.spot((0, .02, 0), .4, (.085, .058, .072), .7, .5); return T
@make
def v_altar_prickets():
    """The only thing in the room that was made by a smith, and it has caught something."""
    T = Thing('v_altar_prickets', 34, **{**ITEM, 'S': 1024, 'keeps': (.5, .24), 'light': 1.0, 'blood': .05}); g = T.g; st = 'rust'
    T.add(lathe([(.030, .20), (.052, .24), (.026, .30), (.022, .60), (.044, .64), (.044, .68), (.022, .72), (.020, 1.06), (.040, 1.10), (.016, 1.16), (.014, 1.44)], 9), st)
    for i in range(3): a = i * TAU / 3 + .5; d = V3(math.cos(a), 0, math.sin(a)); T.add(tube(spline([d * .02 + UP * .30, d * .16 + UP * .26, d * .26 + UP * .06, d * .34 + UP * .03, d * .36 + UP * .08], 3), .020, 6), st)
    L = [(V3(0, 1.44, 0), .040, .24)]
    for y, R, n, o in ((1.18, .20, 4, .2), (.86, .34, 6, .5)):
        T.add(tube([(math.cos(a) * R, y, math.sin(a) * R) for a in np.linspace(0, TAU, 17)], .014, 5, flat=.6), st)
        for i in range(n):
            a = o + i * TAU / n; d = V3(math.cos(a), 0, math.sin(a)); q = d * R + UP * y; i % 2 == 0 and T.add(tube([d * .015 + UP * (y - .10), d * R * .6 + UP * (y - .05), q], .012, 5), st); T.add(lathe([(.012, 0), (.055, .018), (.066, .040), (.056, .036), (.0, .030)], 8), st, q)
            if (i, n) not in ((2, 6), (1, 4)): L.append((q + UP * .025, g.uniform(.028, .036), g.uniform(.10, .26)))
    [taper(T, p, r, h, drip=2) for p, r, h in L]; C = Clay(.014); C.egg((0, .03, 0), (.17, .06, .16), None, .04); C.path([(.10, .04, .02), (.05, .18, .05), (-.03, .36, .04), (-.05, .56, -.01), (.0, .72, -.04), (.04, .80, .01)], [.055, .040, .034, .028, .020, .010], .03, n=3); C.path([(-.1, .03, -.06), (-.04, .20, -.05), (.03, .40, -.04)], [.045, .03, .012], .03, n=3); skinned(T, C, 'gum', 420, meaty(6, .006, .003, 6.))
    for i in (0, 3): a = .5 + i * TAU / 6; d = V3(math.cos(a), 0, math.sin(a)); T.add(tube([d * .36 + UP * .88, d * .37 + UP * .80, d * .36 + UP * .70], [.020, .017, .004], 5), 'taper')
    return T


# ------------------------------------------------------------------------------------------------ what lies about, and breaks
@make
def v_altar_jar():
    """One for what was taken out first. Tied down, because it did not agree."""
    T = Thing('v_altar_jar', 41, **ITEM); g = T.g; T.add(lathe([(.0, .0), (.17, .0), (.19, .03), (.27, .22), (.29, .38), (.25, .52), (.19, .58), (.20, .62), (.215, .64)], 13), 'jarclay'); C = Clay(.013); C.egg((0, .645, 0), (.215, .085, .215), None, .03); C.cap((-.05, .72, .02), (.03, .73, .0), .040, .030, .03)
    for a in (.4, 1.7, 2.9, 4.3, 5.4): d = V3(math.cos(a), 0, math.sin(a)); C.path([d * .19 + UP * .64, d * .245 + UP * .58, d * (.25 + .02 * math.sin(a * 3)) + UP * (.50 + .03 * math.cos(a * 5))], [.035, .026, .012], .03, n=2)
    skinned(T, C, 'gum', 420, lambda V, N: .006 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 9) + .004 * nz(V, 14, 2)); T.coil((0, .595, 0), UP, .218, 2.2, .012, stuff='twine')
    gut(T, [(.15, .63, .12), (.25, .60, .20), (.29, .45, .26), (.25, .28, .30), (.30, .10, .32), (.22, .035, .40), (.05, .04, .44)], .034, k=3, n=6, seed=1); T.spot((.27, .4, .24), .07, (.20, .025, .02), .8, .3, (.28, .05, .30))
    [T.spot((0, y, 0), .36, (.11, .10, .085), k, .8) for y, k in ((.02, .75), (.12, .45), (.22, .2))]; T.spot((-.1, .60, .24), .05, (.16, .05, .04), .7, .5, (-.12, .30, .27))
    return T
@make
def v_altar_limbs():
    """A leg for a leg, a hand for a hand, in wax. It took them at their word."""
    T = Thing('v_altar_limbs', 42, **{**ITEM, 'S': 1024, 'blood': .05}); g = T.g; C = Clay(.0095)
    def arm(p, d, l, k=1.5, curl=.25, q='L'):                               # cast as they are cast: hollow at the cut, standing on it
        p = np.array(p, float); d = unit(d); h = p + d * l * .72; at = {'fore' + q: p, 'hand' + q: h}; C.path([p, p + d * l * .3, h + d * .02], [.056, .064, .036], .015, n=2); hand(C, at, q, k, curl, .14, thick=1.15)
    arm((-.20, .06, .02), (-.10, 1, .05), .56); arm((.10, .06, -.16), (.12, 1, -.10), .50, curl=.55, q='R'); arm((.22, .10, .20), (.9, .12, .5), .46, curl=.15)
    C.path([(.27, .03, -.04), (.28, .20, -.05), (.26, .38, -.03), (.255, .46, .0)], [.072, .066, .044, .040], .02, n=3); C.egg((.255, .47, -.035), (.038, .040, .040), None, .02); C.path([(.255, .485, .01), (.262, .50, .08), (.272, .475, .155)], [.044, .042, .034], .03, n=2); [C.path([(.272 + .021 * (i - 1.6), .474, .165), (.274 + .023 * (i - 1.6), .470 - .008 * i, .215 - .012 * i)], [.0175 - .0018 * i, .0150 - .0018 * i], .008, n=1) for i in range(5)]      # a foot, sole down on nothing
    face(C, (-.06, .20, .25), 1.25, turn((-22, -14, 4)).T, .15, 1, .3, .5); C.cap((-.05, .02, .22), (-.05, .12, .22), .075, .07, .03); C.egg((.0, .03, .05), (.40, .055, .36), None, .05)
    skinned(T, C, 'waxwork', 2100, lambda V, N: .0025 * nz(V, 14, 3))
    T.add(tube([(-.33, .04, -.14), (-.10, .055, -.19), (.12, .05, -.24)], .018, 6), 'rust'); [T.coil(p, d, r_, 1.6, .010, stuff='twine') for p, d, r_ in (((-.205, .20, .025), (-.10, 1, .05), .066), ((.12, .22, -.176), (.12, 1, -.10), .066))]
    T.spot((0, .02, 0), .42, (.20, .15, .10), .6, .7); T.spot((-.06, .24, .36), .05, (.24, .18, .12), .5, .6); return T
@make
def v_altar_cyst():
    """It is not full yet."""
    T = Thing('v_altar_cyst', 43, **ITEM); g = T.g; C = Clay(.015); C.egg((0, .30, 0), (.34, .34, .32), None, .06); C.egg((.20, .20, .16), (.20, .20, .19), None, .05); C.egg((-.20, .17, .14), (.18, .17, .18), None, .05); C.egg((.02, .54, -.02), (.17, .13, .16), None, .05); C.egg((0, .04, 0), (.46, .07, .44), None, .08)
    for i in range(6): a = i * TAU / 6 + .2; d = V3(math.cos(a), 0, math.sin(a)); C.path([d * .28 + UP * .10, d * .44 + UP * .04, d * .54 + UP * .01], [.06, .035, .012], .05, n=2)
    C.egg((.03, .665, .03), (.055, .05, .05), None, .02, -1); v, f = skinned(T, C, 'gum', 1150, meaty(3, .012, .004, 4.)); T.add(lump(.052, g, (.03, .625, .03), .1, 1), 'bile')
    for a in (.5, 1.6, 2.5, 3.7, 4.6, 5.6): d = V3(math.cos(a), 0, math.sin(a)); e = V3(math.cos(a + .35), 0, math.sin(a + .35)); vessel(T, v, f, [d * .5 + UP * .06, e * .42 + UP * .26, d * .34 + UP * .46, e * .14 + UP * .62], .015, 'bluevein', k=3, n=5)
    T.spot((.02, .62, .02), .13, (.30, .30, .10), .7, .3); T.spot((.22, .30, .30), .09, (.40, .36, .22), .6, .35); T.spot((-.22, .26, .28), .08, (.40, .36, .22), .6, .35); T.spot((0, .02, 0), .5, (.085, .058, .072), .6, .5); return T
def old_shoe(T, at, yaw, tip=0., roll=0., k=1., tall=.10, stuff='boots', toe=1.):
    """A shoe that has been walked in for longer than it was made for. 170 triangles."""
    R = turn((tip, yaw, roll)); q = lambda P: np.array(P) @ R.T * k + np.array(at, float); n = len(T.P); T.add(tube(spline([(0, .045, -.085), (0, .045, -.03), (.004, .038, .06), (.010, .030, .14 * toe), (.012, .036, .185 * toe)], 2), np.array([.034, .045, .044, .044, .043, .046, .042, .034, .014]), 8, flat=.86), stuff); T.pipe([(0, .055, -.045), (0, .085, -.050), (.012 * tall / .1, .092 + tall * .5, -.050 - tall * .25), (-.010, .092 + tall * .85, -.040 - tall * .10)], [.044, .040, .048, .050], 8, stuff=stuff, deep=.06); T.add(tube([(0, .008, -.115), (0, .008, .02), (.008, .008, .12), (.012, .016, .18 * toe)], [.036, .034, .046, .026], 7, flat=.26), 'hide')
    for p in T.P[n:]: p['V'] = q(p['V'])
@make
def v_altar_shoes():
    """They took them off at the door. It had promised that they would not need them any more."""
    T = Thing('v_altar_shoes', 44, **{**ITEM, 'S': 1024, 'light': 1.35, 'sat': .8}); g = T.g; K = [((-.30, .0, .22), 20, 0, 0), ((-.16, .0, .30), 34, 0, 0), ((.18, .0, .28), -30, 0, 0), ((.36, .0, .10), 70, 0, 88), ((-.38, .0, -.10), 110, 0, 0), ((.0, .0, .02), 160, 0, 0), ((.18, .0, -.22), 205, 0, 0), ((-.12, .13, .06), 60, 12, 0), ((.13, .13, .05), -50, -8, 8), ((.02, .24, -.02), 10, 24, -6), ((.03, .12, -.17), 130, -10, 0)]
    for i, (p, yaw, tip, roll) in enumerate(K): old_shoe(T, V3(*p) + UP * (.05 if roll > 60 else 0), yaw + g.normal(0, 6), tip, roll, 1.28 * g.uniform(.92, 1.05), [.03, .03, .10, .05, .02, .08, .03, .06, .03, .09, .02, .04][i], ['boots', 'hide', 'boots', 'dark', 'boots'][i % 5])
    T.add(tube(spline([(.40, .02, .34), (.10, .05, .40), (-.18, .025, .44), (-.36, .02, .36)], 3), .009, 5), 'twine'); C = Clay(.014); C.path([(-.5, .01, -.2), (-.25, .05, -.16), (.05, .06, -.02), (.3, .05, .10), (.5, .01, .16)], [.02, .055, .065, .05, .02], .03, n=3); C.path([(.05, .05, -.02), (.0, .16, .08), (-.06, .26, .06), (-.02, .32, -.02)], [.045, .032, .025, .010], .03, n=3); skinned(T, C, 'gum', 380, meaty(5, .008, .004, 6.)); T.spot((0, .0, 0), .55, (.075, .055, .055), .6, .8); return T
@make
def v_altar_casket():
    """A finger of somebody holy. It is knocking."""
    T = Thing('v_altar_casket', 45, **{**ITEM, 'S': 1024, 'light': 1.05, 'sat': .8, 'keeps': (.6, .3)}); g = T.g; w, d, h = .56, .34, .30; V, F, _ = box((-w / 2, .05, -d / 2), (w / 2, h, d / 2)); T.add((V, F, None), 'cope'); roof = np.array([(-w / 2 - .02, h, -d / 2 - .02), (w / 2 + .02, h, -d / 2 - .02), (w / 2 + .02, h, d / 2 + .02), (-w / 2 - .02, h, d / 2 + .02), (-w / 2 + .05, h + .20, 0), (w / 2 - .05, h + .20, 0)]); T.add((roof, np.array([(3, 2, 5), (3, 5, 4), (1, 0, 4), (1, 4, 5), (0, 3, 4), (2, 1, 5), (0, 1, 2), (0, 2, 3)]), None), 'gilt')
    for x in (-1, 1):
        for z in (-1, 1): p = V3(x * w / 2, 0, z * d / 2); T.add(tube([p + UP * .0, p + UP * .05, p + UP * .06, p + UP * (h - .02), p + UP * h, p + UP * (h + .05)], [.034, .034, .024, .024, .032, .006], 6), 'gilt')
    for y in (.065, h - .02): [T.add(tube([(-w / 2, y, z * d / 2), (w / 2, y, z * d / 2)], .016, 4), 'gilt') for z in (-1, 1)]; [T.add(tube([(x * w / 2, y, -d / 2), (x * w / 2, y, d / 2)], .016, 4), 'gilt') for x in (-1, 1)]
    T.add(tube([(-w / 2 + .03, h + .205, 0), (0, h + .215, 0), (w / 2 - .03, h + .205, 0)], .015, 5), 'gilt'); [T.add(lump(.028, g, (x, h + .235, 0), .08, 1), 'gilt') for x in (-.2, 0, .2)]
    a = np.linspace(0, TAU, 11)[:-1]; T.add((np.vstack([np.column_stack([np.cos(a) * .085, .185 + np.sin(a) * .085, np.full(10, d / 2 + .004)]), [(0, .185, d / 2 + .004)]]), np.array([(i, (i + 1) % 10, 10) for i in range(10)]), None), 'maw'); T.add(tube([(math.cos(q) * .092, .185 + math.sin(q) * .092, d / 2 + .008) for q in np.linspace(0, TAU, 13)], .014, 4), 'gilt')
    for k, x in enumerate((-.045, -.012, .022)): T.add(tube(spline([(x, .155, d / 2 - .03), (x * 1.05, .175 + .006 * k, d / 2 + .020), (x * 1.1, .150 + .010 * k, d / 2 + .048), (x * 1.1, .112 + .012 * k, d / 2 + .040)], 2), [.016, .0165, .015, .0155, .0135, .0125, .006], 6), 'gum'); T.add(lump(.0085, g, (x * 1.1, .120 + .012 * k, d / 2 + .050), .1, 1), 'nail')      # it has been out before
    for x in (-.17, .17): T.add(lump(.026, g, (x, .19, d / 2 + .004), .06, 1), 'bile' if x > 0 else 'eyewhite')
    C = Clay(.012); C.path([(-.32, .01, .10), (-.30, .05, -.02), (-.27, .14, -.10), (-.22, .28, -.19), (-.08, .40, -.13)], [.05, .05, .035, .026, .010], .03, n=3); C.egg((-.27, .02, .03), (.12, .035, .14), None, .04); skinned(T, C, 'gum', 280, meaty(4, .005, .003, 7.)); T.spot((0, .185, d / 2 + .02), .07, (.16, .03, .028), .6, .4, (0, .06, d / 2 + .02)); return T
@make
def v_altar_ampoules():
    """Oil for the living, oil for the sick, and the third one."""
    T = Thing('v_altar_ampoules', 46, **{**ITEM, 'S': 1024, 'light': 1.1, 'sat': .85, 'blood': .04, 'keeps': (.6, .3)}); g = T.g; [T.add(m, 'pew') for m in (box((-.28, .03, -.14), (.28, .075, .14)), box((-.28, .19, -.125), (.28, .215, .125)))]
    for x in (-.29, .29): T.beam((x, .0, -.12), (x, .34, -.10), .045, .035, 'pew'); T.beam((x, .0, .12), (x, .34, .10), .045, .035, 'pew'); T.beam((x, .335, -.13), (x, .335, .13), .045, .035, 'pew')
    for i, (x, z, r_, h, st) in enumerate(((-.19, .05, .062, .36, 'phial'), (-.03, -.04, .070, .42, 'lead'), (.13, .05, .058, .33, 'phial'), (.21, -.06, .050, .40, 'bile'), (-.13, -.07, .048, .38, 'phial'))):
        T.add(lathe([(.0, .0), (r_ * .8, .0), (r_, .05), (r_ * 1.02, .10), (r_ * .7, h * .45), (r_ * .34, h * .56), (r_ * .32, h * .84), (r_ * .5, h * .88), (r_ * .5, h * .93), (.0, h * .94)], 9), st, (x, .076, z), (g.normal(0, 3), 0, g.normal(0, 3))); T.add(tube([(x, .076 + h * .90, z), (x, .076 + h * 1.0, z)], [r_ * .40, r_ * .46], 6), 'taper'); T.add(tube([(x + r_ * .4, .076 + h * .92, z), (x + r_ * .6, .076 + h * .8, z + .01), (x + r_ * .5, .076 + h * .70, z + .015)], [.010, .009, .004], 4), 'taper')
    T.add(lathe([(.0, .0), (.045, .0), (.058, .05), (.058, .09), (.038, .17), (.019, .21), (.018, .28), (.0, .28)], 9), 'phial', (.05, .050, .25), (90, 48, 0)); T.add(lathe([(.0, .0), (.12, .003), (.16, .0)], 11), 'bile', (.19, .006, .32), (0, 0, 0)); T.spot((.2, .0, .30), .10, (.22, .22, .06), .6, .2); return T
@make
def v_altar_bonebox():
    """Everybody is in there. Everybody is trying the lid."""
    T = Thing('v_altar_bonebox', 47, **{**ITEM, 'S': 1024, 'light': 1.12, 'keeps': (.6, .3)}); g = T.g; w, d, h = .78, .44, .40
    for a, b in (((-w / 2, 0, d / 2 - .05), (w / 2, h, d / 2)), ((-w / 2, 0, -d / 2), (w / 2, h, -d / 2 + .05)), ((-w / 2, 0, -d / 2 + .04), (-w / 2 + .05, h, d / 2 - .04)), ((w / 2 - .05, 0, -d / 2 + .04), (w / 2, h, d / 2 - .04)), ((-w / 2 + .03, 0, -d / 2 + .03), (w / 2 - .03, h - .06, d / 2 - .03))): m = box(a, b); T.add(m, 'maw' if b[1] < h else 'jarclay')
    for x in np.linspace(-.30, .30, 5): T.add(tube([(x, .06, d / 2 + .004), (x, .20, d / 2 + .010), (x, .30, d / 2 + .004)], [.020, .024, .020], 5, flat=.5), 'jarclay'); T.add(lump(.026, g, (x, .335, d / 2 + .006), .06, 1), 'jarclay')
    block(T, (.03, h + .085, -.05), (w + .06, .075, d + .05), (-9, 7, 3), 'jarclay', .022, .006)
    long = lambda a, b, r_: (T.add(tube(spline([a, (np.array(a) + b) / 2 + V3(0, .015, 0), b], 3), np.array([1.5, 1.2, .9, .85, .9, 1.25, 1.6]) * r_, 6), 'oldbone'), [T.add(lump(r_ * 1.35, g, np.array(p) + o, .1, 1), 'oldbone') for p in (a, b) for o in ((r_ * .8, 0, 0), (-r_ * .8, 0, .01))])
    long((-.30, h - .04, .10), (-.46, h + .20, .30), .020); long((-.02, h - .03, .12), (.10, h + .06, .36), .019); long((.24, h - .05, .08), (.44, h + .14, .28), .017); long((.10, .02, .34), (-.30, .02, .40), .020)
    c = V3(-.14, h + .035, .20); T.add(lump(.088, g, c, .08, 2, 3.), 'oldbone'); [T.add(lump(.024, g, c + V3(q * .032, .006, .070), .1, 1), 'maw') for q in (-1, 1)]; T.add(lump(.014, g, c + V3(0, -.026, .080), .1, 1), 'maw'); [T.add(tube([c + V3(q, -.062, .070), c + V3(q, -.082, .072)], [.008, .006], 4), 'molar') for q in (-.03, -.012, .008, .027)]
    for a in (-.5, .1, .7): T.add(tube(spline([c + V3(.38 + a * .06, -.02, -.05), c + V3(.42 + a * .10, .03, .08), c + V3(.40 + a * .18, -.06, .17)], 2), [.014, .014, .013, .012, .008], 5), 'oldbone')          # and the fingers of somebody under the lid
    [T.spot((-.3, y, 0), .42, (.10, .088, .076), k, .8, (.3, y, 0)) for y, k in ((-.1, .8), (.0, .4))]; return T
