"""The Bandit Stockade: everything of it. A hill of raw pine, cut last month and still sweating resin, sharpened at every end; red rags on it so that one knows whose it is. For once you are the one breaking in."""
from quickparts import *
from quickwalls import wall_, post_, beyond_
from quicksmall import lamp_, small_piece
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}; V3_ = lambda *p: np.array(p, float)
def make(f): BOOK[f.__name__] = f; return f
PINE, RAW, OLD, BARK, RED, WINE, STEEL = '#a07c42', '#bd9654', '#7a6038', '#5e4630', '#8c2a20', '#5a1c1a', '#5c5e60'
LOG, CUT, PLANK, ROPE, IRON, SKIN, GORE_ = 'pole' + PINE, 'pole' + RAW, 'oak#a8844a', 'rope#8a7654', 'blackiron', 'skin#8e7058', (.20, .016, .014)

# ------------------------------------------------------------------------------------------------ what one goes on: a yard a hundred boots have churned, what the axes left, and boards where he did not want to get his shoes dirty
ground('tom_a', 'mud', '#2c2016 #5e4830 #1c1610 #b4905a', tracks=.95, puddles=.35, stones=.12, slick=.5, ruts=.5, across=3.6)
ground('tom_b', 'scree', '#4a3622 #8c6a3a #bf9856 #6a4a2c', big=6, slabs=.95, bare=.35, lie=.2, across=3.0)
ground('tom_c', 'planks', '#1e150d #8f6e3e #a8854c #33302c', wide=27, long=330, gap=1.3, warp=.7, old=.35, across=3.4)
ground('tom_d', 'planks', '#1c130b #96713c #b08c50 #5a4024', wide=34, long=460, gap=.5, warp=.2, old=.4, across=3.6)

# ------------------------------------------------------------------------------------------------ logs, points, rags, and the ones who came before
def stake(T, x, z, h, r=.15, y0=-.1, lean=(0, 0), st=LOG, tip=.42, n=7):
    """A trunk with a point on it, white where the axe went."""
    a, b = A3(x, y0, z), A3(x + lean[0], h - tip, z + lean[1]); T.add(tube([a, (a + b) / 2, b], [r * 1.06, r, r * .96], n, False), T.st(st)); T.add(put(lathe([(r * .97, 0), (r * .55, tip * .55), (.012, tip)], n), b), T.st(CUT))
def wh(T, x, y, z, r, k=6): T.wheel((x, y - r, z), r, 'oak#8a6a3a', IRON, k, yaw=90)
def rag(T, p, w, h, st='cloth' + RED, n=(0, 0, 1), torn=.7): p = A3(*p); s = unit(np.cross(UP, n)); drape(T, p - s * w / 2, p + s * w / 2, h, T.st(st), folds=2, deep=.05, torn=torn, nu=6, nv=4, n=n)
def lash(T, a, r, n=2, d=(0, 1, 0), w=.018): T.coil(A3(*a), d, (r, r), n, w, stuff=T.st(ROPE), n=7)
def spike(T, a, d, l=.26, r=.024): T.add(tube([A3(*a) - unit(d) * l * .5, A3(*a) + unit(d) * l * .5], [r, r * .8], 4), T.st(IRON)); T.add(lump(r * 1.9, T.g, A3(*a) + unit(d) * l * .5, 0, 1), T.st(IRON))
def arrow(T, p, d, l=.62):
    p, d = A3(*p), unit(d); T.add(tube([p - d * .16, p, p + d * l * .5, p + d * l], .013, 3), T.st('pole#8a7450')); s = unit(np.cross(d, (.3, 1, .2)))
    for q in (s, np.cross(d, s)): T.add((np.array([p + d * l * .74, p + d * l * .78 + q * .055, p + d * l + q * .05, p + d * l]), np.array([(0, 1, 2), (0, 2, 3), (2, 1, 0), (3, 2, 0)]), None), T.st('feather#a8a08c'))
def man(T, at, J, k=1., yaw=0., shirt='cloth#6a5a44', hose='wool#3a332c', skin=SKIN, hair='fur#2c211a', boots=True, head=True, gut=False, old=0):
    """Somebody who has tried. J: where his joints are, y up from between his feet: hip chest neck head, and el er hl hr kl kr fl fr. old=1: he has been here longer."""
    m = T.mark(); g = T.g; J = {q: A3(*v) for q, v in J.items()}; s_ = 'bone' if old else skin; w = .72 if old else 1.
    T.add(wob(tube([J['hip'] - (0, .06, 0), J['hip'], J['hip'] * .5 + J['chest'] * .5, J['chest'], J['chest'] * .4 + J['neck'] * .6, J['neck']], np.array([.13, .15, .15, .19, .13, .07]) * w, 8), g, .05), T.st(shirt)); T.add(tube([J['neck'] - (0, .05, 0), (J['neck'] + J['head']) / 2], [.055 * w, .05 * w], 6), T.st(s_))
    if not head: T.add(lump((.06, .02, .06), g, J['neck'] + (0, .02, 0), .2, 1), T.st('meat#6a2420'))
    elif old: skull(T, J['head'], .115, T.st('bone#8a7c62'), 0, 25)
    else: T.add(lump((.088, .118, .105), g, J['head'], .06, 1), T.st(skin)); T.add(lump((.10, .085, .105), g, J['head'] + (0, .06, -.03), .15, 1), T.st(hair)); T.add(lump((.03, .035, .02), g, J['head'] + (0, -.055, .095), 0, 1), T.st('pit')); [T.add(lump((.018, .014, .014), g, J['head'] + (x, .02, .095), 0, 1), T.st('pit')) for x in (-.035, .035)]
    for s, e, h_, kn, ft in ((-1, 'el', 'hl', 'kl', 'fl'), (1, 'er', 'hr', 'kr', 'fr')):
        sh = J['chest'] + (s * .17 * w, .07, 0); mid = J[e] * .5 + J[h_] * .5; T.add(tube([sh, J[e], mid], [.075 * w, .055 * w, .05 * w], 6), T.st(shirt)); T.add(tube([mid, J[h_]], [.038 * w, .028 * w], 5), T.st(s_)); T.add(lump((.035, .055, .03), g, J[h_] + unit(J[h_] - J[e]) * .05, .2, 1), T.st(s_))
        hp = J['hip'] + (s * .085, -.05, 0); T.add(tube([hp, J[kn], J[ft]], [.09 * w, .065 * w, .045 * w], 6), T.st(hose)); T.add(put(lump((.05, .045, .11), g, (0, 0, 0), .06, 1), J[ft] + (0, -.03, .05), (35 if J[ft][1] > .12 else 0, 0, 0)), T.st('hide#3a2a20' if boots else s_))
    if gut: T.add(tube(spline([J['hip'] + (0, .14, .12), J['hip'] + (.05, -.02, .20), J['hip'] + (-.04, -.25, .17), J['hip'] + (.03, -.52, .14)], 3), .028, 5), T.st('meat#7a2c28')); T.spot(J['hip'] + (0, .14, .12), .16, GORE_, 1., .3)
    return place(T, m, at, yaw, k)
HUNG = dict(hip=(0, .95, 0), chest=(0, 1.36, 0), neck=(0, 1.53, .02), head=(.03, 1.60, .12), el=(-.42, 1.52, 0), er=(.42, 1.52, 0), hl=(-.70, 1.72, 0), hr=(.70, 1.72, 0), kl=(-.12, .52, .05), kr=(.10, .50, .07), fl=(-.09, .10, 0), fr=(.07, .09, .02))
def but(**k): return {**HUNG, **k}

# ------------------------------------------------------------------------------------------------ walls
def walkway(T, x0=-2.3, x1=2.3, y=2.55, ladder=1.3):
    """The way they go round on: boards on struts, a rail, and a ladder with a rung that is new."""
    g = T.g; [T.add(plank((x0, y, z), (x1, y, z), .24, .06, g, (0, 1, 0), seg=1), T.st(PLANK if i % 2 else 'oak#967440')) for i, z in enumerate((.30, .55, .80))]
    for x in np.linspace(x0 + .3, x1 - .3, 3): T.pole((x, -.1, .92), (x, y + .95, .92), .065, .055, T.st(LOG), k=2); T.beam((x, y - .10, .0), (x, y - .10, .98), .09, .10, T.st('beam' + OLD)); lash(T, (x, y - .08, .92), .09)
    T.pole((x0, y + .80, .92), (x1, y + .80, .92), .04, .035, T.st(CUT), k=2)
    if ladder is not None: [T.pole((ladder + s * .22, -.05, 1.42), (ladder + s * .20, y + .55, .98), .035, .03, T.st(CUT), k=2) for s in (-1, 1)]; [T.add(tube([(ladder - .24, h, 1.42 - .44 * h / (y + .5)), (ladder + .24, h, 1.42 - .44 * h / (y + .5))], .022, 5), T.st('pole' + RAW if i == 4 else LOG)) for i, h in enumerate(np.arange(.30, y + .4, .34))]
@make
def v_tom_wall_a():
    def f(T, *_): walkway(T); [arrow(T, (x, y, .13), (.15 * s, .25, 1)) for x, y, s in ((-1.7, 1.4, 1), (-.4, 1.9, -1), (.5, .9, 1))]
    return wall_('v_tom_wall_a', 'palisade', f'{PINE} #8a7654 {OLD}', high=4.5, seed=11, thick=.50, tris=2500, extra=f)
@make
def v_tom_wall_b():
    def f(T, *_):
        g = T.g; rag(T, (-1.35, 3.5, .24), .95, 2.0); rag(T, (1.55, 3.3, .24), .6, 1.3, 'cloth' + WINE)
        for x, y, r, st in ((.0, 2.35, .42, 'iron#5a5450'), (.72, 1.55, .34, 'oak#6a3024'), (-.55, 1.35, .32, 'oak#4a5a5c')): T.add(put(lathe([(0, .10), (r * .3, .09), (r * .32, .05), (r * .9, .03), (r, .0), (r, -.04)], 12), (x, y, .20), (90, 0, g.uniform(-10, 10))), T.st(st)); T.add(put(tube(ring((0, 0, 0), r, 12), .025, 4, False), (x, y, .20), (90, 0, 0)), T.st(IRON))
    return wall_('v_tom_wall_b', 'palisade', f'{PINE} #8a7654 {OLD}', high=4.8, seed=23, thick=.46, tris=2500, extra=f)
@make
def v_tom_wall_c():
    """where they sleep: a long house of logs with its bark still on"""
    def f(T, *_):
        T.at = None; rag(T, (-1.6, 3.2, .34), .5, 1.0); T.add(put(lump((.12, .14, .16), T.g, (0, 0, 0), .05, 1), (1.75, 3.0, .36)), T.st('bone'))
        for s in (-1, 1): P = spline([(1.75 + s * .08, 3.08, .38), (1.75 + s * .30, 3.22, .42), (1.75 + s * .42, 3.55, .40)], 2); T.add(tube(P, np.linspace(.035, .008, len(P)), 5), T.st('horn'))
    return wall_('v_tom_wall_c', 'logs', f'{BARK} #6a6a3a {PINE}', 'door window', crown='eaves', high=4.3, seed=31, tris=2500, lit=1, roof='shingle#8a6c40', extra=f)
@make
def v_tom_post():
    """three trunks bound into one, higher than the wall; somebody's head"""
    def f(T, **_): [stake(T, .30 * math.cos(a), .30 * math.sin(a), h, .24, st='pinebark#6e5034' if i == 1 else LOG, tip=.62, n=8) for i, (a, h) in enumerate(((.5, 5.4), (2.6, 5.9), (4.7, 5.1)))]; [T.add(put(tube(ring((0, 0, 0), .55, 10), .045, 5, False), (0, y, 0)), T.st(IRON if y > 2 else ROPE)) for y in (.8, 2.6, 4.2)]; rag(T, (0, 4.1, .58), .7, 1.5); skull(T, (.05, 3.1, .60), .13, T.st('bone'), 10)
    return thing_('v_tom_post', f, seed=5, tris=2200)
@make
def v_tom_stub():
    """what is left where they burnt their own wall last time"""
    def f(T, **_):
        g = T.g
        for i, x in enumerate(np.linspace(-.8, .8, 5)): h = (1.7, .9, 2.3, 1.2, .6)[i]; T.add(tube([(x, -.1, 0), (x * 1.02, h * .6, .02), (x * 1.05, h, .05)], [.19, .18, .15], 7), T.st(LOG if i in (0, 3) else 'char#3a332c')); [T.add(thorn((x * 1.05 + g.normal(0, .06), h - .05, .05 + g.normal(0, .06)), (g.normal(0, .2), 1, g.normal(0, .2)), g.uniform(.15, .4), .035), T.st(CUT if i in (0, 3) else 'char')) for _ in range(5)]
        T.pole((-1.0, .62, .20), (.9, .55, .22), .05, .045, T.st(LOG)); lash(T, (-.8, .60, .1), .24)
    return thing_('v_tom_stub', f, seed=7, tris=1500)
def fir(T, x, z, h, r=.42, n=8, dark='leafs#2a3622'):
    g = T.g; T.add(tube([(x, -2, z), (x + .1, h * .5, z), (x + .2, h, z)], [r * 1.3, r * .8, .06], 7), T.st('pinebark#5a4434'))
    for i in range(n):
        t = i / (n - 1); y = h * (.34 + .62 * t); R = h * .155 * (1.12 - t) + .25; k = 11; a = np.arange(k * 2) / (k * 2) * TAU + g.uniform(0, 1); rr = np.where(np.arange(k * 2) % 2, R * .55, R * g.uniform(.8, 1.12, k * 2)); V = np.vstack([np.column_stack([np.cos(a) * rr, -R * .42 * rr / R, np.sin(a) * rr]), [(0, R * .55, 0)]]) + (x + .2 * t, y, z); F = np.array([(j, 2 * k, (j + 1) % (2 * k)) for j in range(2 * k)]); T.add((V, np.vstack([F, F[:, ::-1]]), None), T.st(dark))
@make
def v_tom_far():
    """the wood they have not cut yet"""
    def f(T, **_): [fir(T, *p) for p in ((-3.4, 0, 15, .5), (.6, -2.0, 19, .6, 9), (3.8, .8, 13, .42, 7))]
    T = thing_('v_tom_far', f, seed=3, tris=2500); T.r['scale'] = 2.4; return T
@make
def v_tom_field():
    """the wood they have: stumps, still yellow; an axe in one of them"""
    def f(T, **_):
        g = T.g
        for x, z in ((-2.6, .4), (-.9, -1.6), (.8, .9), (2.6, -.6), (-.4, 2.6), (2.2, 2.4), (-2.9, 2.6)): r = g.uniform(.38, .62); h = g.uniform(.45, .95); T.add(wob(tube([(x, -.8, z), (x, .0, z), (x, h, z)], [r * 1.6, r * 1.15, r], 9, False), g, .05), T.st('pinebark#5e4634')); T.add(put(lathe([(r, 0), (r * .98, .03), (0, .05)], 9), (x, h, z)), T.st('oak#c8a262'))
        T.add(tube([(-3.6, .1, -.6), (0, .35, .2), (3.4, .2, 1.4)], [.32, .30, .24], 8), T.st('pinebark#5e4634')); T.add(put(lathe([(.24, 0), (0, .02)], 8), (3.4, .2, 1.4), (0, 0, -90)), T.st('oak#c8a262')); T.pole((.8, .75, .9), (1.5, 1.45, 1.1), .03, .03, T.st(CUT)); T.add(cube((.8, .86, .9), (.10, .26, .30), g), T.st('steel' + STEEL))
    T = thing_('v_tom_field', f, seed=9, tris=1500); T.r['scale'] = 1.6; return T
@make
def v_tom_stair(): return stair_piece('v_tom_stair', 'planks', f'#a8844a {OLD} .', seed=41, tris=2500)

# ------------------------------------------------------------------------------------------------ what gives light
@make
def v_tom_lamp_a():
    """a basket of fire on three stakes that lean together"""
    def f(T, **_):
        g = T.g; [T.pole((.42 * math.cos(a), -.05, .42 * math.sin(a)), (-.12 * math.cos(a), 1.75, -.12 * math.sin(a)), .045, .035, T.st(LOG if i else CUT), k=2) for i, a in enumerate((.4, 2.5, 4.6))]; lash(T, (0, 1.36, 0), .10, 3)
        [T.add(tube([(.10 * math.cos(a), 1.40, .10 * math.sin(a)), (.26 * math.cos(a), 1.62, .26 * math.sin(a)), (.28 * math.cos(a), 1.88, .28 * math.sin(a))], .016, 4), T.st(IRON)) for a in np.arange(8) / 8 * TAU]; [T.add(put(tube(ring((0, 0, 0), r, 9), .018, 4, False), (0, y, 0)), T.st(IRON)) for y, r in ((1.62, .26), (1.86, .285))]; [T.add(rough((g.normal(0, .10), 1.60 + .05 * (i % 4), g.normal(0, .10)), .09, g, 1, .3), T.st('glow#ff7a20' if i % 3 else 'coal')) for i in range(10)]; rag(T, (.0, 1.40, .24), .22, .55)
    return thing_('v_tom_lamp_a', f, seed=13, tris=900, out=384)
@make
def v_tom_lamp_b():
    """a torch jammed between two stakes, and what it has done to them"""
    def f(T, **_): g = T.g; T.pole((0, -.42, .06), (0, .22, .30), .035, .045, T.st(CUT)); T.add(lump((.085, .13, .085), g, (0, .27, .32), .2, 1), T.st('sack#3a2a1c')); T.add(lump((.06, .10, .06), g, (0, .36, .34), .25, 1), T.st('glow#ff8a2a')); T.beam((-.22, -.18, .05), (.22, -.18, .05), .07, .06, T.st('beam' + OLD)); lash(T, (0, -.20, .13), .06, 2)
    return thing_('v_tom_lamp_b', f, seed=15, tris=600, out=256)
@make
def v_tom_lamp_c():
    """a fire on the ground with a stick over it, and boots drying"""
    def f(T, **_):
        g = T.g; [T.add(rough((.46 * math.cos(a), .06, .46 * math.sin(a)), (.12, .09, .10), g, 1, .2), T.st('rock#5a5652')) for a in np.arange(9) / 9 * TAU + .2]; [T.add(tube([(.36 * math.cos(a), .06, .36 * math.sin(a)), (-.04 * math.cos(a), .26, -.04 * math.sin(a))], [.055, .04], 5), T.st('char#2e2824')) for a in (.3, 1.6, 2.8, 4.1, 5.3)]; [T.add(rough((g.normal(0, .12), .08, g.normal(0, .12)), .08, g, 1, .3), T.st('glow#ff7a20')) for _ in range(6)]
        [T.pole((s * .62, -.05, 0), (s * .56, .92, 0), .025, .02, T.st(LOG)) for s in (-1, 1)]; T.pole((-.64, .88, 0), (.64, .88, 0), .02, .02, T.st(CUT)); T.add(tube([(.25, .88, 0), (.25, .68, 0)], .01, 4), T.st(ROPE)); T.add(put(lump((.05, .13, .06), g, (0, 0, 0), .05, 1), (.25, .58, 0)), T.st('hide#4a3424')); T.add(put(lump((.05, .045, .12), g, (0, 0, 0), .05, 1), (.25, .47, .05)), T.st('hide#4a3424'))
    return thing_('v_tom_lamp_c', f, seed=17, tris=900, out=384)

# ------------------------------------------------------------------------------------------------ the great thing: everybody who tried before
@make
def v_tom_great():
    """The gate. It has been knocked at. He had everybody who came nailed to the inside, the first of them highest, and had it taken off its hinges and brought up here so that he can count them at supper."""
    def f(T, **_):
        g = T.g; W = 2.55; H = 4.25
        for s in (-1, 1):
            for i in range(7): x = s * (.12 + i * .37 + .10); T.add(plank((x, .05, g.normal(0, .02)), (x + g.normal(0, .02), H - .10 * abs(i - 3) + g.normal(0, .06), g.normal(0, .02)), .355, .20, g, seg=2), T.st(('oak#98763e', 'oak#a8844a', 'oak#8a6a38')[i % 3]))
            [T.beam((s * .10, y, .17), (s * (W + .06), y, .17), .22, .12, T.st('beam' + OLD)) for y in (.62, 2.15, 3.62)]; T.beam((s * .22, .75, .15), (s * (W - .1), 2.05, .15), .20, .10, T.st('beam' + OLD)); [T.add(plank((s * (W + .1), y, .26), (s * 1.2, y, .26), .13, .03, g, seg=1), T.st(IRON)) for y in (.62, 3.62)]
            stake(T, s * (W + .32), -.05, 4.85, .27, st='pinebark#6e5034', tip=.60, n=9); T.pole((s * (W + .30), 2.6, -.2), (s * (W + .2), -.1, -1.7), .14, .15, T.st(LOG)); rag(T, (s * (W + .32), 4.1, .24), .55, 1.4)
        T.beam((-1.5, 1.42, .32), (1.7, 1.30, .32), .24, .20, T.st('beam#6a4c2c')); T.spot((.2, 1.4, .4), .9, GORE_, .8, .4, (.6, .3, .3))
        # the seven of them, each as he came
        man(T, (-1.42, 2.12, .32), but(head=(-.06, 1.58, .13), hl=(-.66, 1.88, 0), el=(-.36, 1.62, 0)), .98, shirt='cloth#8a7a5a', old=1); man(T, (1.35, 2.06, .32), but(hr=(.62, 2.02, 0), er=(.36, 1.74, 0), head=(.10, 1.56, .12), kr=(.24, .56, .10), fr=(.10, .22, .02)), 1., shirt='cloth#4a5a68', gut=True)
        man(T, (-.02, 2.46, .34), but(hl=(-.40, 2.06, 0), el=(-.30, 1.74, 0), hr=(.40, 2.06, 0), er=(.30, 1.74, 0), head=(0, 1.58, .13)), .94, shirt='canvas#8a6c44', hose='wool#5a2420', hair='fur#8a6a3a'); man(T, (-1.75, .12, .34), but(el=(-.40, 1.42, 0), hl=(-.52, 1.70, 0), er=(.44, 1.40, 0), hr=(.74, 1.30, 0)), .96, shirt='wool#3a4a34', head=False)
        man(T, (1.85, .10, .34), but(head=(-.08, 1.58, .12), hr=(.50, 1.80, 0), er=(.36, 1.60, 0), kl=(-.20, .55, .10)), .97, shirt='cloth#7a3a2c', hair='fur#5a4a3a'); man(T, (.62, .10, .44), but(hl=(-.50, 1.05, .05), el=(-.38, 1.22, .05), hr=(.46, 1.92, 0), er=(.36, 1.68, 0), head=(.05, 1.57, .13)), .92, shirt='iron#4e5256', gut=True)
        man(T, (-.62, .55, .40), but(hip=(0, .85, 0), hl=(-.35, .55, .1), el=(-.33, .95, .06), hr=(.33, .50, .1), er=(.33, .92, .06), head=(0, 1.50, .16), kl=(-.1, .45, .02), kr=(.1, .44, .02), fl=(-.08, .02, 0), fr=(.08, .0, 0)), .9, yaw=6, shirt='linen#9a9078', hair='fur#3a3a3a')          # the priest: he came to talk
        for x, y in ((-2.06, 3.96), (-.76, 3.80), (.73, 3.76), (1.96, 4.08), (-.40, 4.39), (.36, 4.39), (-2.25, 1.75), (-1.04, 1.37), (2.33, 1.85), (1.33, 1.5), (.16, 1.08), (1.04, 1.86)): spike(T, (x, y, .40), (g.normal(0, .15), .1, 1)); T.spot((x, y, .3), .10, GORE_, 1., .3, (x + g.normal(0, .03), y - g.uniform(.3, .8), .3))
        [arrow(T, (x, y, .12), (g.normal(0, .25), g.uniform(.05, .4), 1)) for x, y in ((-2.3, 2.6), (-.9, 1.9), (.9, 3.2), (2.2, 3.0), (.1, 2.2), (1.5, .8), (-1.2, 3.4))]
        for i in range(7): x, z, h = -2.1 + i * .7, .85 + .1 * (i % 2), .18 + .05 * (i % 3); T.add(put(lump((.10, .03, .10), g, (0, 0, 0), .1, 1), (x, .0, z)), T.st('wax')); T.add(tube([(x, .01, z), (x, h, z)], .032, 6), T.st('wax')); T.add(lump((.018, .04, .018), g, (x, h + .03, z), 0, 1), T.st('glow#ffb050'))
        T.spot((0, .05, .6), 1.6, GORE_, .7, .5, (.6, .05, .7))
    return thing_('v_tom_great', f, great=True, seed=77, tris=7000)

# ------------------------------------------------------------------------------------------------ what stands in the yards: things of a siege, and what men do who are bored in one
@make
def v_tom_ram():
    """the ram with its roof of wet hides; the horns on it were a real ram's once"""
    def f(T, **_):
        g = T.g; [T.beam((s * .62, .52, -1.7), (s * .62, .52, 1.6), .16, .18, T.st('beam' + OLD)) for s in (-1, 1)]; [T.beam((-.75, .52, z), (.75, .52, z), .13, .14, T.st('beam' + OLD)) for z in (-1.5, 0, 1.4)]
        for s in (-1, 1):
            for z in (-1.15, 1.05): wh(T, s * .86, .42, z, .42)
            [T.pole((s * .66, .5, z), (0, 2.10, z), .06, .055, T.st(LOG), k=2) for z in (-1.5, 0, 1.4)]; n = 9
            P = np.array([[(s * (.10 + .92 * v) * (1 + .02 * math.sin(u * 19)), 2.16 - 1.45 * v + .06 * math.sin(u * 14 + v * 5) - .10 * math.sin(v * 3.1), -1.85 + 3.55 * u) for u in np.linspace(0, 1, n)] for v in np.linspace(0, 1, 5)]); V = P.reshape(-1, 3); Q = np.array([(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(4) for i in range(8)]); F = np.vstack([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]]); T.add((np.vstack([V, V * (.96, .985, 1)]), np.vstack([F, F[:, ::-1] + len(V)] if s < 0 else [F[:, ::-1], F + len(V)]), None), T.st('hide#6a4a30' if s > 0 else 'hide#5a3c28'))
        T.add(tube([(0, .98, -1.9), (0, 1.0, .4), (0, 1.0, 2.2)], [.19, .21, .20], 9), T.st('pinebark#6e5034')); T.add(put(lump((.22, .25, .30), g, (0, 0, 0), .05, 2), (0, 1.0, 2.36)), T.st('iron#4c4844')); [T.rope([(.10, 1.98, z), (.22, 1.4, z), (0, .80, z), (-.22, 1.4, z), (-.10, 1.98, z)], .022, stuff=T.st(ROPE), k=2) for z in (-1.0, 1.0)]
        for s in (-1, 1): P = spline([(s * .16, 1.14, 2.3), (s * .40, 1.26, 2.12), (s * .52, 1.0, 2.05), (s * .44, .80, 2.24), (s * .33, .86, 2.40)], 3); T.add(tube(P, np.linspace(.085, .02, len(P)), 6), T.st('horn#6a5c48'))
        [arrow(T, (x, y, z), (math.copysign(.8, x), .8, .1)) for x, y, z in ((.5, 1.55, .3), (.8, 1.05, -.8), (-.5, 1.55, 1.0), (-.75, 1.1, -.3), (.35, 1.8, 1.2))]; T.spot((0, 1.0, 2.5), .35, GORE_, 1., .3); T.spot((.3, .3, 2.2), .6, GORE_, .6, .4)
    return thing_('v_tom_ram', f, seed=21, tris=3600)
@make
def v_tom_table():
    """the card table. The one who is lying on it was asked how he came by the fifth ace"""
    def f(T, **_):
        g = T.g; T.add(put(lathe([(.30, 0), (.36, .2), (.37, .42), (.30, .66)], 10), (0, 0, 0)), T.st('oak#8a6838')); [T.add(put(tube(ring((0, 0, 0), .365, 10), .02, 4, False), (0, y, 0)), T.st(IRON)) for y in (.16, .50)]; T.add(put(lathe([(0, .65), (.98, .65), (1.0, .70), (.98, .74), (0, .74)], 12), (0, 0, 0)), T.st('oak#a8844a'))
        for a, up in ((.2, 1), (1.7, 1), (4.3, 0)): x, z = 1.45 * math.sin(a), 1.45 * math.cos(a); m = T.mark(); T.add(put(lathe([(0, .40), (.24, .40), (.24, .46), (0, .46)], 9), (0, 0, 0)), T.st(PLANK)); [T.add(tube([(.10 * math.cos(b), .42, .10 * math.sin(b)), (.22 * math.cos(b), 0, .22 * math.sin(b))], .028, 5), T.st(LOG)) for b in (0, 2.1, 4.2)]; place(T, m, (x, 0 if up else .24, z), 0, 1., (0, 0) if up else (90, 0))
        J = dict(hip=(0, .62, -.98), chest=(.02, .90, -.52), neck=(.02, .90, -.32), head=(.05, .86, -.18), el=(-.42, .82, -.30), hl=(-.46, .80, .06), er=(.40, .82, -.32), hr=(.34, .79, .12), kl=(-.16, .50, -1.35), kr=(.18, .48, -1.30), fl=(-.16, .06, -1.25), fr=(.24, .06, -1.10)); man(T, (0, 0, 0), J, 1., shirt='linen#8a7e64', hair='fur#6a3c20'); T.add(cube((0, .22, -1.05), (.42, .44, .36), g), T.st('oak#8a6838'))
        T.add(tube([(.36, .72, .16), (.38, 1.02, .14)], [.012, .018], 5), T.st('steel')); T.add(tube([(.38, .98, .14), (.39, 1.12, .13)], .022, 5), T.st('hide#3a2018')); T.spot((.36, .77, .15), .22, GORE_, 1., .3); T.spot((.05, .76, -.1), .30, GORE_, 1., .3, (.2, .76, .3))
        for i in range(15): a, r = g.uniform(0, 6.3), g.uniform(.15, .8); m = T.mark(); T.add(slab((0, 0, 0), (.085, .006, .125)), T.st('paper#c8b890' if i % 4 else 'paper#9a3a2c')); place(T, m, (r * math.sin(a), .744 + .0012 * i, abs(r * math.cos(a)) * .8 + .05), g.uniform(0, 360))
        [T.add(put(lathe([(0, 0), (.055, 0), (.06, .12), (.05, .13), (.045, .03), (0, .03)], 7), (x, .738, z)), T.st('iron#6a6660')) for x, z in ((-.55, .35), (.62, -.15), (-.2, .72))]; [T.add(put(lathe([(.028, 0), (.028, .008), (0, .010)], 7), (g.normal(0, .10), .74 + .01 * (i % 5), .42 + g.normal(0, .08))), T.st('gold')) for i in range(12)]; T.add(tube([(-.10, .73, .1), (-.10, .92, .1)], .035, 6), T.st('wax')); T.add(lump((.018, .04, .018), g, (-.10, .95, .1), 0, 1), T.st('glow#ffb050'))
    return thing_('v_tom_table', f, seed=25, tris=3000)
@make
def v_tom_seat():
    """a bishop's chair on a wagon with the bishop's things. The bishop is not needed any more"""
    def f(T, **_):
        g = T.g; [T.add(plank((x, .74, -1.35), (x, .74, 1.35), .30, .07, g, (0, 1, 0), seg=1), T.st(PLANK if i % 2 else 'oak#8a6a3a')) for i, x in enumerate((-.62, -.31, 0, .31, .62))]; [T.beam((-.85, .62, z), (.85, .62, z), .12, .16, T.st('beam' + OLD)) for z in (-.95, .95)]; [wh(T, s * .92, .50, z, .50, 8) for s in (-1, 1) for z in (-.95, .95)]; [T.pole((s * .32, .68, .8), (s * .22, .18, 2.7), .045, .035, T.st(LOG), k=2) for s in (-1, 1)]
        T.throne((0, .78, -.62), 2.35, 'panel#5a3a24', 'brocade#7a2428', 5, 0, 1, False)
        drape(T, (-.78, .80, .72), (.72, .80, .72), .72, T.st('brocade#8a2c2c'), folds=3, deep=.07, torn=.4, nu=10, nv=4)
        for x, z, h in ((-.55, .35, .85), (.58, .55, .62), (.62, -.15, 1.0)): T.add(put(lathe([(.12, 0), (.12, .03), (.03, .08), (.045, h * .4), (.025, h * .5), (.045, h * .85), (.085, h), (0, h)], 8), (x, .77, z)), T.st('gold#a8803a')); T.add(tube([(x, .76 + h, z), (x, .92 + h, z)], .03, 6), T.st('wax'))
        T.small('chest', (-.42, .77, .85), 24, .62, open=1); T.small('sack', (.30, .77, 1.0), 40, .55); T.add(put(lathe([(.17, 0), (.15, .06), (.10, .22), (.05, .27), (0, .27)], 10), (.02, .77, .35), (0, 0, 8)), T.st('bronze'))
    return thing_('v_tom_seat', f, seed=27, tris=3600)
@make
def v_tom_spit():
    """what the cook has on. He says it is boar; boars wear no boots"""
    def f(T, **_):
        g = T.g; [T.add(rough((x, .08, z), (.17, .12, .14), g, 1, .2), T.st('rock#5a5652')) for x, z in [(x, s * .52) for x in np.linspace(-1.0, 1.0, 6) for s in (-1, 1)]]; [T.add(tube([(x, .08, -.35), (x + g.normal(0, .15), .24, 0), (x, .10, .38)], [.07, .08, .06], 6), T.st('char#2e2824')) for x in np.linspace(-.85, .85, 6)]; [T.add(rough((g.uniform(-.9, .9), .10, g.normal(0, .14)), .10, g, 1, .3), T.st('glow#ff7a20')) for _ in range(12)]
        for s in (-1, 1): T.pole((s * 1.42 - .16, -.05, -.18), (s * 1.42 + .04, 1.42, .03), .05, .04, T.st(LOG)); T.pole((s * 1.42 + .16, -.05, .18), (s * 1.42 - .04, 1.42, -.03), .05, .04, T.st(LOG)); lash(T, (s * 1.42, 1.18, 0), .08, 3)
        T.add(tube([(-1.75, 1.24, 0), (1.62, 1.24, 0)], .028, 6), T.st(IRON)); T.add(tube([(1.62, 1.24, 0), (1.62, 1.0, 0), (1.85, 1.0, 0)], .022, 5), T.st(IRON))
        J = dict(hip=(0, .90, 0), chest=(0, 1.36, 0), neck=(0, 1.55, 0), head=(0, 1.68, .02), el=(-.20, 1.14, .13), er=(.20, 1.14, .13), hl=(-.08, .92, .20), hr=(.08, .92, .20), kl=(-.10, .50, .03), kr=(.10, .50, .03), fl=(-.06, .12, 0), fr=(.06, .12, 0)); m = T.mark(); man(T, (0, 0, 0), J, 1., shirt='meat#6a3420', hose='meat#5a2c1c', skin='meat#5a3018', hair='char#2a2018'); T.shift(m, (.82, 1.24, 0), (0, 0, 90)); [lash(T, (x, 1.24, 0), .19, 2, (1, 0, 0), .014) for x in (-.55, -.05, .35)]
        T.small('pot', (-.2, 0, 1.25), 0, 1.05); T.small('barrel', (1.35, 0, -.95), 0, .9)
    return thing_('v_tom_spit', f, seed=29, tris=3400)
@make
def v_tom_bell():
    """the alarm: a church bell between two stakes, with a rope that anybody can reach"""
    def f(T, **_):
        g = T.g; [stake(T, s * .72, 0, 2.75, .13, lean=(-s * .06, 0)) for s in (-1, 1)]; [T.pole((s * .74, 1.3, 0), (s * .80, -.05, z), .05, .05, T.st(LOG)) for s in (-1, 1) for z in (-.7, .7)]; T.beam((-.98, 2.22, 0), (.98, 2.22, 0), .16, .18, T.st('beam' + OLD)); lash(T, (-.68, 2.22, 0), .16, 3); lash(T, (.68, 2.22, 0), .16, 3)
        T.add(put(lathe([(.40, 0), (.41, .04), (.35, .10), (.28, .26), (.24, .46), (.20, .60), (.10, .68), (0, .69)], 14), (0, 1.36, 0)), T.st('bronze#8a6c3a')); T.add(put(lump((.39, .03, .39), g, (0, 0, 0), 0, 1), (0, 1.39, 0)), T.st('pit')); T.add(tube([(0, 2.0, 0), (0, 2.2, 0)], .05, 6), T.st(IRON)); T.add(tube([(0, 1.42, 0), (.02, 1.30, 0)], .018, 5), T.st(IRON)); T.add(lump(.07, g, (.02, 1.28, 0), .05, 1), T.st(IRON)); T.rope([(.02, 1.24, 0), (.05, .9, .04), (.02, .55, .02)], .018, stuff=T.st(ROPE), k=2); T.add(lump((.035, .06, .035), g, (.02, .52, .02), .1, 1), T.st(ROPE)); rag(T, (0, 2.14, .11), .5, .7)
    return thing_('v_tom_bell', f, seed=33, tris=1800)
@make
def v_tom_mantlet():
    """a shield for four men, on wheels, that has done its work"""
    def f(T, **_):
        g = T.g; [T.add(plank((x, .12, .10), (x + g.normal(0, .02), 1.95 + g.uniform(-.18, .12), -.22), .30, .08, g, (0, .16, 1), seg=1), T.st(('oak#98763e', PLANK, 'oak#7e6034')[i % 3])) for i, x in enumerate(np.linspace(-.92, .92, 7))]; [T.beam((-1.08, y, .12 - y * .165), (1.08, y, .12 - y * .165), .13, .09, T.st('beam' + OLD)) for y in (.5, 1.45)]
        [T.pole((s * .8, 1.4, -.12), (s * .8, .28, -1.15), .055, .055, T.st(LOG)) for s in (-1, 1)]; T.beam((-.95, .30, -1.1), (.95, .30, -1.1), .10, .10, T.st('beam' + OLD)); [wh(T, s * 1.08, .32, -.35, .32, 5) for s in (-1, 1)]; T.beam((-1.05, .32, -.35), (1.05, .32, -.35), .09, .09, T.st('beam' + OLD)); [T.pole((s * .8, .36, .06), (s * .8, .30, -1.1), .05, .05, T.st(LOG)) for s in (-1, 1)]
        for _ in range(9): y = g.uniform(.5, 1.8); arrow(T, (g.uniform(-.9, .9), y, .19 - y * .165), (g.normal(0, .25), g.uniform(.1, .5), 1))
        T.spot((.3, .9, .1), .5, GORE_, .8, .4, (.35, .3, .1)); T.add(slab((-.35, 1.2, -.03), (.34, .34, .02), (-9, 0, 6)), T.st('cloth' + RED))
    return thing_('v_tom_mantlet', f, seed=35, tris=2000)
@make
def v_tom_horse():
    """a log on legs that is all spikes, and who ran into it"""
    def f(T, **_):
        g = T.g; T.add(tube([(-1.35, .72, 0), (0, .76, 0), (1.35, .72, 0)], [.13, .14, .13], 8), T.st('pinebark#6e5034'))
        for i, x in enumerate(np.linspace(-1.15, 1.15, 8)):
            a = (.75, -.75)[i % 2] + g.normal(0, .06); d = A3(0, math.cos(a), math.sin(a)); p = A3(x, .74, 0); T.add(tube([p - d * .98, p, p + d * .62], [.05, .055, .05], 6), T.st(LOG)); T.add(put(lathe([(.05, 0), (.008, .36)], 6), p + d * .62, (math.degrees(a), 0, 0)), T.st(CUT))
        J = dict(hip=(.42, .92, .28), chest=(.02, .98, .22), neck=(-.18, .92, .24), head=(-.30, .82, .28), el=(-.15, .72, .38), hl=(-.22, .42, .40), er=(.05, .70, .05), hr=(-.05, .38, .02), kl=(.72, .62, .42), kr=(.75, .66, .12), fl=(.88, .18, .46), fr=(.98, .22, .05)); man(T, (0, 0, 0), J, 1., shirt='iron#565450', hose='wool#4a3028'); T.spot((.1, 1.0, .25), .25, GORE_, 1., .3, (.1, .3, .3)); T.add(put(lump((.5, .02, .38), g, (0, 0, 0), .2, 1), (0, .0, .35)), T.st('meat#3a100e'))
    return thing_('v_tom_horse', f, seed=37, tris=2200)
@make
def v_tom_tent():
    """a tent sewn out of flags of everybody they have beaten"""
    def f(T, **_): T.tent((0, 0, 0), 2.7, 2.1, 2.9, 'ridge', 'canvas#8a4030', 'stripes#b09058', 0, .35); T.small('bundle', (.35, 0, 1.75), 30, .8); T.pole((0, 1.2, 1.4), (0, 2.75, 1.4), .025, .02, T.st(CUT)); rag(T, (.20, 2.7, 1.4), .36, .3)
    return thing_('v_tom_tent', f, seed=39, tris=2400)
@make
def v_tom_gibbet():
    """a cage on a stake, and in it the one who wanted to leave"""
    def f(T, **_):
        g = T.g; stake(T, 0, 0, 3.9, .16); T.beam((-.1, 3.3, 0), (1.15, 3.3, 0), .14, .14, T.st('beam' + OLD)); T.pole((.05, 2.5, 0), (.8, 3.25, 0), .05, .05, T.st(LOG)); T.add(tube([(1.0, 3.3, 0), (1.0, 2.93, 0)], .025, 5), T.st(IRON)); [T.add(tube([(1.0 + .03 * math.cos(a), 2.95, .03 * math.sin(a)), (1.0 + .30 * math.cos(a), 2.65, .30 * math.sin(a)), (1.0 + .30 * math.cos(a), 1.35, .30 * math.sin(a)), (1.0 + .22 * math.cos(a), 1.26, .22 * math.sin(a))], .018, 4), T.st(IRON)) for a in np.arange(8) / 8 * TAU]; [T.add(put(tube(ring((0, 0, 0), .30, 9), .018, 4, False), (1.0, y, 0)), T.st(IRON)) for y in (2.6, 2.0, 1.4)]; T.add(put(lathe([(0, 0), (.24, 0), (.24, .03), (0, .03)], 8), (1.0, 1.25, 0)), T.st('rust'))
        J = dict(hip=(0, .12, -.02), chest=(0, .52, 0), neck=(0, .68, .02), head=(.04, .80, .06), el=(-.20, .35, .08), er=(.20, .40, .08), hl=(-.26, .62, .16), hr=(.32, .10, .20), kl=(-.13, .30, .20), kr=(.14, .05, .24), fl=(-.12, .06, .14), fr=(.18, -.35, .30)); man(T, (1.0, 1.26, 0), J, .92, shirt='cloth#4a4438', old=1); rag(T, (0, 3.0, .18), .4, .9)
    return thing_('v_tom_gibbet', f, seed=43, tris=2000)

# ------------------------------------------------------------------------------------------------ what breaks
@make
def v_tom_keg():
    """powder. Whoever stacked it here also smokes here"""
    def f(T, **_):
        g = T.g
        for x, y, z, r in ((-.21, 0, 0, 1), (.21, 0, .06, 1), (.0, .41, .02, .95)): T.add(put(lathe([(0, 0), (.15, 0), (.20, .10), (.215, .21), (.20, .32), (.15, .42), (0, .42)], 10), (x, y, z), (0, g.uniform(0, 90), 0), r), T.st('oak#8e3a28' if y else PLANK)); [T.add(put(tube(ring((0, 0, 0), .205, 10), .014, 4, False), (x, y + h * r, z), (0, 0, 0), r), T.st(IRON)) for h in (.09, .33)]
        T.rope([(.0, .80, .02), (.14, .92, .10), (.30, .74, .24), (.34, .02, .36)], .012, stuff=T.st(ROPE), k=2)
    return thing_('v_tom_keg', f, seed=51, tris=800, out=384)
@make
def v_tom_crate(): return small_piece('v_tom_crate', 'crate', '#a8844a #7a6038 .', seed=53, size=1.15, lid=0)
@make
def v_tom_sack(): return small_piece('v_tom_sack', 'sack', '#a08a5c #8a7654 #7a3026', seed=55)
@make
def v_tom_arms(): return small_piece('v_tom_arms', 'weapons', '#a07c42 . .', seed=57)
@make
def v_tom_logs(): return small_piece('v_tom_logs', 'logs', '#6e5034 #c8a262 .', seed=59)
@make
def v_tom_weed(): return tuft_('v_tom_weed', 'grass', '#7a6e3a', n=40, h=.36, r=.42, seed=61, extra=lambda T, *_: [T.add(slab((x, .015, z), (.14, .02, .05), (0, T.g.uniform(0, 180), 0)), T.st('oak#c8a262')) for x, z in T.g.normal(0, .24, (7, 2))])

# ------------------------------------------------------------------------------------------------ who lives here: living people, every one of them in a good temper
dun = lambda *c: ('dun', c)
def ink(q, h, r=.86, m=None): c = tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)); return q.stuff((c, r) if m is None else (c, r, m))
@make
def v_tom_cut():
    """Merry Wat and his brothers. The red cloth is not a uniform; it was a curtain"""
    def f(T, at, q):
        k = q.k; g = T.g; red = ink(q, '#a8281c'); b = q.p(-.02, .02, -.12)
        for s in (-1, 1): P = spline([b, b + V3_(s * .10, .05, -.16) * k, b + V3_(s * .20, -.08, -.34) * k, b + V3_(s * .22, -.30, -.42) * k], 3); T.add(tube(P, np.linspace(.035, .055, len(P)) * k, 5, flat=.25), red, bone='head')
        T.add(tube(ring((0, 0, 0), .028 * k, 8)[:8] @ turn((0, 90, 0)).T + q.p(.105, -.05, .0), .007 * k, 4), ink(q, '#c89a3a', .35, .8), bone='head'); [T.add(lump((.016 * k, .012 * k, .010 * k), g, q.p(x, -.075, .118), 0, 1), ink(q, '#d8b050' if i == 1 else '#b8ac90', .4), bone='head') for i, x in enumerate((-.03, 0., .03))]
        P = spline([q(-.17, 1.38, .16), q(.0, 1.20, .21), q(.17, 1.0, .20)], 2); T.add(tube(P, .03 * k, 5, flat=.4), ink(q, '#4a3222'), bone='chest'); [T.add(tube([p + V3_(0, .05, .035) * k, p + V3_(.02, -.10, .045) * k], V3_(.012, .010) * k, 4), ink(q, '#7a7c80', .4, .6), bone='chest') for p in P[1:-1:1]]
    return QB.body('v_tom_cut', tall=1.80, wide=1.0, gaunt=.35, lean=14, arm=1.08, head='toothy+wraps', skin=((.60, .43, .33), .6), wears=[('breeches', dun(.30, .24, .15)), 'boots', ('shirt', dun(.58, .50, .36)), ('sash', dun(.55, .10, .07)), 'bracers'], R='cleaver', L='cleaver', blood=.45, tilt=(-6, 0, 8), extra=f)
@make
def v_tom_dog():
    """Bishop. That is his name; he had it before the seat came"""
    def f(T, at, q):
        s = q.s; h = at['neck'] if 'neck' in at else at['head']; g = T.g; o = at['head'] * .45 + h * .55; d = unit(at['head'] - at['chest']); M = towards(UP, d); T.add(put(tube(ring((0, 0, 0), .165 * s, 12), .040 * s, 6, False), (0, 0, 0))[:2] + (None,), q.stuff((.36, .07, .05)), bone='neck'); m = T.P[-1]; m['V'] = m['V'] @ M.T + o
        for a in np.arange(9) / 9 * TAU: n = M @ np.array([math.cos(a), 0, math.sin(a)]); T.add(tube([o + n * .17 * s, o + n * .30 * s], V3_(.024, .003) * s, 5), q.stuff((.42, .40, .38, .4, .6)), bone='neck')
    return QT.beast('v_tom_dog', 'quad', like='hound', size=1.32, hide='fur', tone=(.46, .30, .17), bulk=1.45, leg=.92, head='natural', headsize=1.28, ears='round', tail='stump', eyes='ember', hump=.05, gape=1.2, blood=.45, extra=f)
@make
def v_tom_bow():
    """he carries the vestry door on his back. When he turns round one may knock"""
    def f(T, at, q):
        k = q.k; g = T.g; [T.add(tube([p := q(x, y, -.17), p + V3_(g.normal(0, .12), g.uniform(.0, .3), -.55) * k], .009 * k, 3), ink(q, '#9a8250'), bone='chest') for x, y in ((-.2, 1.5), (.14, 1.2), (.05, .8), (-.12, .95))]; c = q(0, 1.42, .14); T.add(lump(V3_(.06, .075, .03) * k, g, c, .05, 1), ink(q, '#a8281c'), bone='chest')
        [T.add(tube([q(-.24, .92, .02 + .05 * i), q(-.25, 1.18, -.02 + .05 * i)], .010 * k, 4), ink(q, '#9a8250'), bone='hips') for i in range(-2, 3)]
    return QB.body('v_tom_bow', tall=1.84, wide=1.0, gaunt=.3, lean=8, head='long+kettle', skin=((.56, .42, .33), .6), wears=[('breeches', dun(.17, .13, .10)), 'boots', ('coat', dun(.52, .38, .16), dict(long=.42)), 'belt', 'bracers'], R='crossbow', back='door', blood=.35, extra=f)
@make
def v_tom_fire():
    """Barty Kegg, who has nine fingers and is cheerful about it. The lights in his beard are fuses"""
    def f(T, at, q):
        k = q.k; g = T.g; dark = ink(q, '#241812')
        for i, a in enumerate(np.linspace(-1.15, 1.15, 9)): p = q.p(math.sin(a) * .085, -.075, math.cos(a) * .085); e = p + V3_(math.sin(a) * .17, -.24 - .04 * (i % 3), math.cos(a) * .12 + .03) * k; T.add(tube([p, (p + e) / 2 + V3_(0, 0, .03) * k, e], V3_(.034, .030, .012) * k, 5), dark, bone='head'); i % 2 == 0 and (T.add(lump(.022 * k, g, e, 0, 1), q.stuff(((1., .42, .10), .5)), bone='head'), T.spot(e, .05 * k, (1., .45, .12), 1., .5))
        for s in (-1, 1): P = spline([q(s * .16, 1.42, -.12), q(s * .19, 1.50, .02), q(s * .17, 1.25, .17), q(s * .15, 1.0, .10)], 2); T.add(tube(P, .024 * k, 5, flat=.4), ink(q, '#4a3222'), bone='chest')
    return QB.body('v_tom_fire', tall=1.60, wide=1.28, belly=.75, bulk=1.1, lean=12, head='brute+wraps', skin=((.44, .31, .24), .6), wears=[('breeches', dun(.15, .12, .11)), 'boots', ('shirt', dun(.36, .30, .23)), ('apron', dun(.26, .15, .09)), 'bracers'], R='torch', back='barrel', blood=.3, extra=f)
@make
def v_tom_cook():
    """Sister Agnes said grace before she cut anybody up. He does not even do that"""
    def f(T, at, q):
        k = q.k; g = T.g; c = q(0, .98, .52); iron = ink(q, '#2c2a2c', .6, .4); T.add(put(lathe([(.02, 0), (.20, .03), (.29, .16), (.30, .30), (.26, .40), (.285, .44), (.25, .43), (.24, .37), (.0, .36)], 12), c - V3_(0, .24, 0) * k, (0, 0, 0), k), iron, bone='chest'); T.add(put(lathe([(.0, .02), (.245, .0)], 12), c + V3_(0, .13, 0) * k, (0, 0, 0), k), ink(q, '#8a3a1c', .25), bone='chest')
        [T.add(lump(V3_(.05, .035, .05) * k * z, g, c + V3_(x, .15, y) * k, .2, 1), ink(q, h, .4), bone='chest') for x, y, z, h in ((.08, .05, 1, '#a87850'), (-.10, .08, .8, '#7a2c20'), (.0, -.10, .9, '#b89a70'), (-.05, .13, .7, '#a87850'))]; [T.add(tube([c + V3_(.03 + .03 * i, .14, .12) * k, c + V3_(.05 + .035 * i, .24 - .02 * i, .17) * k], .013 * k, 4), ink(q, '#a07458', .5), bone='chest') for i in range(3)]
        for s in (-1, 1): T.rope([c + V3_(s * .27, .16, 0) * k, q(s * .24, 1.36, .20), q(s * .13, 1.53, .02), q(0, 1.56, -.10)], .016 * k, stuff=iron, bone='chest', k=2)
        T.add(put(lathe([(.135, 0), (.14, .03), (.128, .04), (.125, .22), (.02, .24)], 11), q.p(0, .045, -.01), (-6, 0, 7), k), ink(q, '#6a4a34', .5, .5), bone='head'); T.add(tube([q.p(.12, .13, 0), q.p(.36, .16, -.03)], V3_(.018, .016) * k, 5), iron, bone='head')
    return QB.body('v_tom_cook', tall=2.02, wide=1.42, deep=1.3, belly=.8, breast=.4, lean=2, head='fat', skin=((.66, .46, .38), .55), wears=[('breeches', dun(.22, .19, .17)), 'clogs', ('apron', dun(.62, .54, .44)), 'bracers'], R='ladle', L='cleaver', blood=.85, extra=f)
@make
def v_tom_black():
    """Black Tom. The cope is from the cathedral at Vael, the mitre too; the bishop was in both. He is so glad that you have come"""
    def f(T, at, q):
        k = q.k; g = T.g; beard = ink(q, '#17100e', .8); gold = q.stuff((.62, .42, .14, .34, .75))
        for i, a in enumerate(np.linspace(-1.35, 1.35, 13)): p = q.p(math.sin(a) * .090, -.055 - .02 * math.cos(a), math.cos(a) * .088); e = p + V3_(math.sin(a) * .15, -.25 - .09 * math.cos(a * 1.2), math.cos(a) * .10 + .03) * k; T.add(tube([p, (p + e) / 2 + V3_(0, .0, .035) * k, e], V3_(.036, .036, .008) * k, 5), beard, bone='head')
        for s in (-1, 1): P = spline([q.p(s * .01, -.042, .118), q.p(s * .06, -.035, .135), q.p(s * .125, .00, .115), q.p(s * .15, .055, .10)], 2); T.add(tube(P, np.linspace(.020, .005, len(P)) * k, 5), beard, bone='head')
        [T.add(lump(V3_(.014, .013, .008) * k, g, q.p(x, -.078, .122), 0, 1), gold if i in (1, 4) else ink(q, '#c8bc9c', .4), bone='head') for i, x in enumerate(np.linspace(-.05, .05, 6))]
        c = q(0, 1.18, .24); [T.add(tube(ring((0, 0, 0), r * k, 7)[:7] @ turn((80, 0, 0)).T + q(x, y, z), .012 * k, 4), gold, bone='chest') for x, y, z, r in ((-.10, 1.12, .20, .05), (.02, 1.05, .22, .05), (.12, 1.13, .20, .05))]; T.add(cube((0, 0, 0), V3_(.05, .26, .03) * k, g, .003, .006)[:2] + (None,), gold, at=c, bone='chest'); T.add(cube((0, 0, 0), V3_(.17, .05, .03) * k, g, .003, .006)[:2] + (None,), gold, at=c + V3_(0, .05, 0) * k, bone='chest'); T.rope([c + V3_(0, .13, 0) * k, q(-.15, 1.42, .17), q(0, 1.55, -.08), q(.15, 1.42, .17), c + V3_(0, .13, 0) * k], .012 * k, stuff=gold, bone='chest', k=2)
        for i, (s, y) in enumerate(((-1, .93), (1, .90), (-.4, .90))): T.add(lump(V3_(.075, .10, .06) * k, g, q(s * .19, y - .06, .16 - .05 * abs(s)), .12, 1), ink(q, ('#6a4a2c', '#7a2a20', '#4a3a28')[i]), bone='hips')
    return QB.body('v_tom_black', tall=2.62, wide=1.34, deep=1.2, belly=.55, bulk=1.25, lean=-3, head='bare+mitre', skin=((.60, .42, .32), .55), wears=[('breeches', dun(.42, .08, .06)), 'boots', ('shirt', dun(.70, .64, .52)), ('sash', dun(.10, .08, .09)), ('cloak', ('oxblood', (1.45, 1.05, .42))), ('stole', dun(.62, .10, .08)), 'bracers', 'keys'], R='crook', L='censer', boss=True, tilt=(-4, 0, 10), blood=.4, extra=f)
