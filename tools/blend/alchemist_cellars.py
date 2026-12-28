"""The Alchemists' Cellars: everything of it. White tile, still copper, cobalt glass with a flame behind it; clean in all the places that should not be."""
from quickparts import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(retort_tile=((.70, .69, .63), 1, one, .22, 0), retort_china=((.80, .78, .72), 1, one, .14, 0), retort_cobalt=((.035, .095, .36), 1, one, .10, 0), retort_copper=((.42, .185, .085), 1, one, .36, .72), retort_brown=((.24, .095, .022), 1, one, .10, 0), retort_clear=((.50, .60, .62), 1, one, .08, 0), retort_lead=((.155, .165, .18), 1, one, .58, .35), retort_apron=(OWN + 'linen_c.webp', .8, (.98, .96, .90), .85, 0), retort_coat=(OWN + 'broadcloth_c.webp', 1, (.10, .11, .16), .90, 0), retort_brick=(LAID + 'bellwall_c.webp', 1.5, (.82, .50, .40), .92, 0), retort_new=(LAID + 'bellwall_c.webp', .9, (1.0, .82, .62), .92, 0), retort_skin=(OWN + 'skin_c.webp', .9, (1.0, 1.02, 1.0), .58, 0), retort_iron=((.060, .062, .070), 1, one, .52, .6), retort_wood=(P2 + 'adzed_beam_c.webp', 1.1, (.74, .66, .56), .86, 0)) if 'LAID' in globals() else {}
WHITE, COB, COP, DARK, BROWN, PALE = '#dcd8cb', '#2f55a8', '#b8694a', '#1c2130', '#6a3512', '#b9cdd2'
GORE_, SOOT, STAIN = (.17, .016, .012), (.020, .018, .020), (.20, .09, .025)

# ------------------------------------------------------------------------------------------------ what one walks on: white tile that is scrubbed every night, the same where nobody scrubbed, and the drain
ground('retort_a', 'tiles', '#6d767c #dedbd0 #d2d0c6 #2f55a8', big=57, pattern='field', figure='none', shape='square', lost=.0, glaze=.95, across=3.4, wet=.3)
ground('retort_b', 'tiles', '#33231d #c2b196 #a58d6e #6a2a20', big=27, pattern='field', figure='none', shape='hex', lost=.10, glaze=.45, across=3.2, wet=.4)
ground('retort_c', 'grating', '#05070f #9a5636 #c98258 #14223f', across=2.4, bars=15., frame=120., bent=.05, clogged=.02)

# ------------------------------------------------------------------------------------------------ hands
DIG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'gfabcd'}
SEG = dict(a=((-1, 2), (1, 2)), b=((1, 2), (1, 0)), c=((1, 0), (1, -2)), d=((-1, -2), (1, -2)), e=((-1, 0), (-1, -2)), f=((-1, 2), (-1, 0)), g=((-1, 0), (1, 0)))
def number(T, p, r, n, X=(1, 0, 0), Y=(0, 1, 0), w=.03, c=(.04, .10, .34)):
    """A number in a ring, burnt into the glaze: the doctors keep count here as well."""
    p, X, Y = V3(*p), V3(*X), V3(*Y); A = np.linspace(0, TAU, 17); [T.spot(p + X * math.cos(a) * r + Y * math.sin(a) * r, w, c, .95, .2, p + X * math.cos(b) * r + Y * math.sin(b) * r) for a, b in zip(A, A[1:])]; s = str(n); d = r * .24
    for i, k in enumerate(s): o = p + X * (i - (len(s) - 1) / 2) * d * 2.9; [T.spot(o + X * a[0] * d * .8 + Y * a[1] * d, w * .85, c, .95, .2, o + X * b[0] * d * .8 + Y * b[1] * d) for q in DIG[k] for a, b in [SEG[q]]]
def bow(P, k=4): return spline([V3(*p) for p in P], k)
def flask(T, p, r=.12, colour=COB, k=1., cork=True, shine=.35, neck=.9, full=.6):
    """A round flask and what is in it: the liquid gives a little light, so that one knows it from afar."""
    p = V3(*p); c = p + (0, r, 0); T.add(put(lathe([(.001, -r * .98), (r * .62, -r * .78), (r, 0), (r * .97, r * .2), (r * .86, r * .5)][:4 if full < .9 else 5] + [(.001, r * .25)], 9), c), T.st('clear' + colour, shine=shine)); T.add(put(lathe([(r * .97, r * .2), (r * .66, r * .75), (r * .30, r * 1.0), (r * .25, r * (1.0 + neck)), (r * .33, r * (1.06 + neck))], 9), c), T.st('clear#9fb6c4', shine=.10)); cork and T.add(put(lathe([(r * .24, 0), (r * .28, r * .34), (.001, r * .36)], 6), c + (0, r * (1.0 + neck), 0)), T.st('oak#8a6a42')); return c
def flame(T, p, h=.18): p = V3(*p); T.add(put(lathe([(.10, 0), (.11, .10), (.05, .14), (.03, .17)], 8), p), T.st('copper' + COP)); T.lit(p + (0, .20, 0), '#7fb0ff', flame=h); T.r.setdefault('tips', []).append([round(float(q), 2) for q in p + (0, .19, 0)])
def pipe(T, P, r=.07, k=4, stuff=None, collars=True):
    P = bow(P, k); s = stuff or T.st('copper' + COP); T.add(tube(P, [r] * len(P), 7), s); collars and [T.add(tube([P[i] - unit(P[i + 1] - P[i]) * .03, P[i] + unit(P[i + 1] - P[i]) * .03], r * 1.45, 8), T.st('brass#8a6430')) for i in range(k, len(P) - 1, k * 2)]
def tiles(T, x0, x1, y0, y1, z, w=.44, h=.30, stuff=None, miss=.02, dep=.10, skip=None):
    """Glazed tile in courses, each a little askew; behind them mortar."""
    g = T.g; nx, ny = max(1, round((x1 - x0) / w)), max(1, round((y1 - y0) / h)); w, h = (x1 - x0) / nx, (y1 - y0) / ny
    for j in range(ny):
        for i in range(-(j % 2), nx):
            a, b = max(x0, x0 + (i + (j % 2) * .5) * w), min(x1, x0 + (i + 1 + (j % 2) * .5) * w); m = ((a + b) / 2, y0 + (j + .5) * h)
            if b - a < .04 or (skip and skip(*m)) or g.random() < miss: continue
            T.add(cube((m[0], y0 + j * h + .006, z - dep / 2 + g.normal(0, .004)), (b - a - .014, h - .012, dep), g, .002, .018), stuff(j, ny) if callable(stuff) else stuff)
def tilewall(name, f=None, skip=None, **k):
    """White tile to the height of a man, a course of cobalt, white again; a pipe runs along above it."""
    def g_(T, _, q):
        T.P.clear(); W = [T.st('shell' + c, rough=.24) for c in (WHITE, '#d2cfc4', '#e2dfd4', '#cdc9b8')]; B = T.st('shell#2f55a8', rough=.16); S = T.st('shade#30343c'); H = 3.5
        T.add(cube((0, -.05, -.22), (4.70, H - .05, .26), T.g, .004, .02), S); tiles(T, -2.35, 2.35, 0, H, .0, .47, .29, lambda j, n: B if j in (6, 7) and (j == 6 or T.g.random() < .0) else W[int(T.g.integers(0, 4))], skip=skip)
        T.add(cube((0, H - .04, -.10), (4.72, .20, .46), T.g, .004, .03), B); T.add(cube((0, -.05, .06), (4.72, .20, .22), T.g, .004, .03), T.st('stone#6d747c')); [T.spot((x, y, .02), r, c, .7, .5, (x + T.g.uniform(-.05, .05), max(.05, y - l), .03)) for x, y, r, c, l in zip(T.g.uniform(-2.1, 2.1, 5), T.g.uniform(.6, 1.6, 5), T.g.uniform(.03, .09, 5), (STAIN, GORE_, STAIN, GORE_, SOOT), T.g.uniform(.3, 1.1, 5))]
        f and f(T)
    return wall_(name, 'brick', WHITE + ' ' + COB, high=3.5, crown='none', foot='none', piers=0, tris=2500, extra=g_, **k)

# ------------------------------------------------------------------------------------------------ the vaults
@make
def v_retort_wall_a():
    def f(T): pipe(T, [(-2.36, 2.72, .16), (-.6, 2.72, .16), (-.45, 2.72, .16), (-.35, 2.55, .16), (-.35, 1.2, .16), (-.35, .5, .16), (-.3, .28, .34), (-.3, .05, .42)], .075, 3); pipe(T, [(-.36, 2.95, .15), (.8, 2.95, .15), (2.36, 2.95, .15)], .05, 2)
    return tilewall('v_retort_wall_a', f)
@make
def v_retort_wall_b():
    """A door that has a number. The number is that of the patient, not of the room."""
    def f(T):
        g = T.g; T.add(cube((-.6, 0, .02), (1.30, 2.42, .10), g, .003, .03), T.st('steel#aab2b8', rough=.4)); [T.add(cube((-.6 + s * .74, 0, .06), (.18, 2.60, .22), g, .003, .03), T.st('copper' + COP)) for s in (-1, 1)]; T.add(cube((-.6, 2.44, .06), (1.66, .20, .22), g, .003, .03), T.st('copper' + COP)); T.add(put(dome(.20, .05, 14, 2), (-.6, 1.72, .06), (90, 0, 0)), T.st('clear#4f86ff', shine=1.1)); T.add(tube(put((np.array(ring((0, 0, 0), .22, 16)), np.zeros((0, 3)), None), (-.6, 1.72, .08), (90, 0, 0))[0], .03, 5, cap=False), T.st('brass#8a6430')); [T.add(lump(.035, g, (-.6 + s * .56, y, .08), 0, 1), T.st('brass#8a6430')) for s in (-1, 1) for y in (.3, 1.2, 2.1)]; T.add(tube([(-.12, .95, .12), (-.12, 1.3, .12)], .022, 5), T.st('brass#8a6430')); number(T, (-.6, .95, .075), .20, 40); T.spot((-.5, .5, .08), .12, GORE_, .9, .3, (-.45, .02, .12)); pipe(T, [(.4, 3.5, .14), (.4, 2.0, .14), (.5, 1.75, .14), (1.4, 1.75, .14), (2.36, 1.75, .14)], .08, 3); T.lit((-.6, 1.72, .1), '#6a9cff')
    return tilewall('v_retort_wall_b', f)
@make
def v_retort_tankwall():
    """All the water of this place stands behind glass along the walls. Not all of it is water."""
    def f(T):
        g = T.g; b = T.st('glow#1f4fc4', shine=.62); b2 = T.st('glow#5f97ff', shine=.95); cu = T.st('copper' + COP); x0 = 1.12; V = np.array([(-x0, .42, .02), (x0, .42, .02), (x0, 2.62, .02), (-x0, 2.62, .02)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3)]), None), b)
        [T.add(lump(r, g, (x, y, .05), 0, 1), b2) for x, y, r in zip(g.uniform(-1, 1, 13), g.uniform(.6, 2.5, 13), g.uniform(.02, .055, 13))]; [T.add(cube((s * (x0 + .09), .24, .10), (.20, 2.56, .30), g, .003, .03), cu) for s in (-1, 1)]; [T.add(cube((0, y, .10), (2.62, h, .34), g, .003, .03), cu) for y, h in ((.20, .24), (2.60, .26))]; [T.add(lump(.045, g, (s * (x0 + .09), y, .27), 0, 1), T.st('brass#8a6430')) for s in (-1, 1) for y in (.5, 1.0, 1.5, 2.0, 2.5)]
        d = T.st('shade#0c1330'); C = V3(-.10, .60, .10); limb(T, [C + (0, 1.30, 0), C + (.02, .95, .03), C + (0, .62, 0)], .15, .12, d, 7, 3); T.add(lump((.115, .15, .12), g, C + (.03, 1.62, .04), .04, 2), d); T.add(tube([C + (.02, 1.36, .0), C + (.02, 1.50, .02)], .05, 6), d); [limb(T, [C + (s * .15, 1.32, 0), C + (s * .36, 1.52 + s * .1, .03), C + (s * .46, 1.86 + s * .12, .02)], .05, .03, d, 6, 2) for s in (-1, 1)]; [limb(T, [C + (s * .07, .66, 0), C + (s * .13, .34, .05), C + (s * .06, .0, .0)], .075, .035, d, 6, 2) for s in (-1, 1)]; [limb(T, [C + (.03 + a, 1.72, .02), C + (.05 + a * 2, 1.95, .02), C + (.02 + a * 3, 2.05, .02)], .02, .004, d, 4, 2) for a in (-.05, 0, .05)]
        pipe(T, [(-1.6, 3.5, .14), (-1.6, 3.1, .14), (-1.1, 2.98, .18), (-.7, 2.82, .16)], .07, 3); number(T, (1.75, 1.75, .03), .20, 212); T.lit((0, 1.5, .3), '#5f97ff')
    return tilewall('v_retort_tankwall', f, skip=lambda x, y: abs(x) < 1.0 and .5 < y < 2.5)
@make
def v_retort_shelfwall():
    """Three liquids, always the same. The labels say who, not what."""
    def f(T):
        g = T.g; o = T.st('copper' + COP); [T.add(cube((0, y, .20), (4.3, .06, .42), g, .003, .015), o) for y in (.62, 1.36, 2.30)]; [T.add(cube((x, .0, .20), (.07, 2.9, .40), g, .003, .015), o) for x in (-2.1, 0, 2.1)]; L = [COB, BROWN, PALE, COB, PALE, BROWN]; n = 0
        for y in (.68, 1.42, 2.36):
            for x in np.linspace(-1.85, 1.85, 9 if y < 2 else 8):
                if abs(x) < .12 or g.random() < .12: continue
                n += 1; c = L[int(g.integers(0, 6))]; r = g.uniform(.13, .185); h = g.uniform(.34, .56); T.add(put(lathe([(r * .9, 0), (r, .04), (r, h * .72), (r * .55, h * .9), (r * .5, h), (.001, h + .01)], 7), (x, y, .20)), T.st('clear' + c, shine=.42 if c != BROWN else .22))
        T.lit((0, 1.4, .5), '#6a9cff')
    return tilewall('v_retort_shelfwall', f)
@make
def v_retort_post_a():
    def f(T, _, q):
        T.P.clear(); g = T.g; w = T.st('shell' + WHITE, rough=.24); b = T.st('shell#2f55a8', rough=.16); cu = T.st('copper' + COP); T.add(cube((0, -.05, 0), (1.22, .45, 1.22), g, .004, .05), b)
        for j in range(12): y = .40 + j * .345; T.add(cube((0, y, 0), (.98 - .02 * (j % 2), .335, .98 - .02 * (j % 2)), g, .003, .03, (0, g.normal(0, .5), 0)), b if j == 5 else w)
        T.add(cube((0, 4.52, 0), (1.24, .26, 1.24), g, .004, .05), b); pipe(T, [(.62, 0, .3), (.62, 2.0, .3), (.62, 4.5, .3)], .07, 3); pipe(T, [(.3, 0, .62), (.3, 1.2, .62), (.1, 1.5, .64), (-.25, 1.5, .64), (-.35, 1.8, .62), (-.35, 4.5, .62)], .055, 3)
    return post_('v_retort_post_a', 'brick', WHITE + ' ' + COB, form='pier', high=4.6, thick=1.0, extra=f)
@make
def v_retort_post_b():
    """A column of glass in copper hoops: something goes up in it, slowly, and never comes down."""
    def f(T, _, q):
        T.P.clear(); g = T.g; cu = T.st('copper' + COP); T.add(cube((0, -.05, 0), (1.20, .40, 1.20), g, .004, .05), T.st('shell' + WHITE, rough=.24)); T.add(lathe([(.62, .34), (.60, .60), (.50, .72)], 14), cu); T.add(lathe([(.46, .70), (.47, 2.0), (.46, 3.9)], 14), T.st('clear#2f62d8', shine=.60)); [T.add(tube(ring((0, y, 0), .485, 16), .05, 5, cap=False), cu) for y in (1.5, 2.3, 3.1)]; T.add(lathe([(.50, 3.86), (.60, 4.0), (.62, 4.4), (.001, 4.75)], 14), cu); [T.add(tube([(math.sin(a) * .52, .7, math.cos(a) * .52), (math.sin(a) * .52, 3.9, math.cos(a) * .52)], .025, 5), T.st('brass#8a6430')) for a in (.2, 1.77, 3.34, 4.9)]; [T.add(lump(r, g, (math.sin(a) * .46, y, math.cos(a) * .46), 0, 1), T.st('glow#8fb8ff', shine=1.)) for a, y, r in zip(g.uniform(-.8, 2.2, 11), g.uniform(.9, 3.7, 11), g.uniform(.03, .07, 11))]
    return post_('v_retort_post_b', 'brick', WHITE + ' ' + COB, form='pier', high=4.6, thick=1.0, extra=f)
@make
def v_retort_stub(): return post_('v_retort_stub', 'brick', '#cfcabb #44536e', of='shell shell', form='pier', torn=1, tris=1500)
@make
def v_retort_beyond(): return beyond_('v_retort_beyond', 'brick', '#39404e #5a3a2c', form='arches')
@make
def v_retort_stair():
    def f(T, _, q):
        g = T.g; b, w = T.st('shell#2f55a8', rough=.16), T.st('shell' + WHITE, rough=.24); [T.add(cube((x, .25 * i + .13, 1.90 - .5 * i), (1.30, .145, .22), g, .003, .02), b) for i in range(8) for x in (-1.32, 0, 1.32)]; [T.add(cube((x, .25 * i + .20, 1.62 - .5 * i), (1.30, .075, .36), g, .003, .02), w) for i in range(8) for x in (-1.32, 0, 1.32)]; [T.spot((g.uniform(-.4, .4), .25 * (i + 1) + .03, 1.75 - .5 * i), g.uniform(.14, .26), GORE_, .9, .3, (g.uniform(-.4, .4), .25 * i + .05, 2.0 - .5 * i)) for i in (2, 3, 4, 6)]
    return stair_piece('v_retort_stair', 'blocks', '#8c9298', of='limestone', tris=2900, extra=f)

# ------------------------------------------------------------------------------------------------ light: spirit, burning behind blue glass
def globe(T, p, r=.22, k=1.):
    p = V3(*p); T.add(put(lathe([(r * .50, -r * .9), (r * .95, -r * .3), (r, .05), (r * .75, r * .75), (r * .42, r * 1.1)], 10), p), T.st('clear#3f78f0', shine=1.0)); T.add(put(lathe([(r * .60, -r * 1.15), (r * .56, -r * .85), (.001, -r * .85)], 10), p), T.st('copper' + COP)); T.add(put(lathe([(r * .55, r * 1.05), (r * .62, r * 1.25), (r * .20, r * 1.6), (.001, r * 1.9)], 10), p), T.st('copper' + COP)); [T.add(tube([p + V3(math.sin(a) * r * .62, -r, math.cos(a) * r * .62), p + V3(math.sin(a) * r * 1.10, .05, math.cos(a) * r * 1.10), p + V3(math.sin(a) * r * .55, r * 1.15, math.cos(a) * r * .55)], .014, 4), T.st('brass#8a6430')) for a in np.arange(4) * TAU / 4]; T.lit(p, '#6fa2ff')
@make
def v_retort_lamp_a():
    def f(T, _, q): T.P.clear(); cu = T.st('copper' + COP); [T.add(tube(bow([(math.sin(a) * .42, 0, math.cos(a) * .42), (math.sin(a) * .16, .45, math.cos(a) * .16), (0, .85, 0)], 2), [.03, .028, .026, .024, .024], 5), cu) for a in (0, TAU / 3, TAU * 2 / 3)]; T.add(tube([(0, .8, 0), (0, 1.62, 0)], .034, 6), cu); T.add(tube(bow([(-.42, 1.55, 0), (-.30, 1.36, 0), (0, 1.44, 0), (.30, 1.36, 0), (.42, 1.62, 0)], 3), .024, 5), cu); globe(T, (0, 1.98, 0), .27); globe(T, (-.42, 1.74, 0), .155); globe(T, (.42, 1.81, 0), .155); T.lit((0, 1.98, 0), '#6fa2ff')
    return lamp_('v_retort_lamp_a', 'lantern', '#6fa2ff', COP + ' ' + COB, foot='tripod', high=1.5, tris=1400, extra=f)
@make
def v_retort_lamp_b():
    def f(T, _, q): T.P.clear(); T.add(cube((0, .16, -.30), (.24, .44, .10), T.g, .003, .02), T.st('copper' + COP)); T.add(tube(bow([(0, .50, -.28), (0, .72, -.12), (0, .66, .10), (0, .52, .12)], 3), .024, 5), T.st('copper' + COP)); globe(T, (0, .24, .12), .19)
    return lamp_('v_retort_lamp_b', 'lantern', '#6fa2ff', COP + ' ' + COB, on='wall', extra=f)
@make
def v_retort_lamp_c():
    """Burners, put down in a hurry."""
    def f(T, _, q): T.P.clear(); [flame(T, p, .22) for p in ((0, 0, .1), (.30, 0, -.12), (-.28, 0, -.08))]; flask(T, (.05, .0, -.34), .13, COB, shine=.8); flask(T, (-.34, 0, .26), .09, BROWN)
    return lamp_('v_retort_lamp_c', 'jar', '#6fa2ff', COP + ' ' + COB, on='floor', extra=f)

# ------------------------------------------------------------------------------------------------ the Great Still: nine metres of copper worm, and it ends over a thimble
@make
def v_retort_great():
    def f(T):
        g = T.g; cu, br, w, b, dk = T.st('copper' + COP), T.st('brass#8a6430'), T.st('shell' + WHITE, rough=.24), T.st('shell#2f55a8', rough=.16), T.st('blackiron#20222a'); n = 14
        for j in range(4): [T.add(cube((0, 0, 0), (.80, .36, .40), g, .003, .02), (b if j == 3 else w), (math.sin(a) * 1.72 - .7, j * .37, math.cos(a) * 1.72), (0, math.degrees(a), 0)) for a in (np.arange(n) + (j % 2) * .5) / n * TAU]
        T.add(put(lathe([(.001, 0), (1.55, 0)], 16), (-.7, 1.46, 0)), dk); T.add(put(lathe([(1.45, 1.40), (1.66, 1.75), (1.74, 2.5), (1.58, 3.3), (1.16, 3.95), (.80, 4.2), (.74, 4.5), (.80, 4.62)], 22), (-.7, 0, 0)), cu); [T.add(put(tube(ring((0, y, 0), r, 24), .06, 5, cap=False), (-.7, 0, 0)), br) for y, r in ((1.78, 1.70), (2.6, 1.76), (3.3, 1.62))]; [T.add(lump(.055, g, (math.sin(a) * 1.75 - .7, 2.42, math.cos(a) * 1.75), 0, 1), br) for a in np.arange(20) / 20 * TAU]
        # the fire door, and spirit under the belly
        T.add(put(dome(.42, .06, 12, 2), (-.7, .72, 1.93), (90, 0, 0), (1.1, 1, .8)), dk); T.add(put(lathe([(.001, 0), (.30, .02)], 12), (-.7, .72, 1.98), (90, 0, 0)), T.st('glow#7fb0ff', shine=1.5)); [T.lit((-.7 + x, 1.40, 1.72 - abs(x) * .32), '#7fb0ff', flame=.30) for x in (-1.0, -.5, 0, .5, 1.0)]; [T.r.setdefault('tips', []).append([round(float(-.7 + x), 2), 1.42, round(float(1.78 - x * x * .42), 2)]) for x in np.linspace(-1.35, 1.35, 9)]
        # a glass in the belly: one can see how far along he is
        T.add(put(lathe([(.001, .06), (.40, .02), (.46, -.02)], 16), (-.7, 2.45, 1.72), (90, 0, 0)), T.st('clear#3f78f0', shine=1.0)); T.add(tube(put((np.array(ring((0, 0, 0), .48, 18)), np.zeros((0, 3)), None), (-.7, 2.45, 1.73), (90, 0, 0))[0], .06, 6, cap=False), br); [T.spot((-.7 + x, 2.42, 1.80), .05, (.01, .02, .08), 1, .2) for x in (-.10, .10)]; T.spot((-.7, 2.22, 1.80), .09, (.01, .02, .08), 1, .2, (-.62, 2.24, 1.80))
        # the helmet, the swan neck, and the worm
        P = bow([(-.7, 4.55, 0), (-.7, 5.6, 0), (-.68, 6.9, 0), (-.2, 7.9, .05), (.75, 8.1, .1), (1.45, 7.5, .15), (1.62, 6.8, .15)], 4); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), [0, .2, .5, 1], [.72, .50, .34, .20]), 12), cu); [T.add(tube([P[i], P[i] + unit(P[i + 1] - P[i]) * .12], float(np.interp(i / len(P), [0, .2, .5, 1], [.72, .50, .34, .20])) * 1.16, 12), br) for i in (5, 10, 15, 20)]
        c = V3(1.62, 0, .15); A = np.linspace(0, TAU * 7.5, 118); R = .20 + .62 * np.clip(A / 4, 0, 1); T.add(tube([c + V3(math.sin(a) * r, 6.8 - 5.3 * a / A[-1], math.cos(a) * r) for a, r in zip(A, R)], np.linspace(.135, .075, 118), 6), cu); T.add(put(lathe([(.42, 1.2), (.44, 3.5), (.42, 6.3)], 12), c), T.st('clear#2456c8', shine=.75)); [T.add(put(lathe([(.50, y), (.54, y + .14), (.001, y + .16)], 12), c), br) for y in (1.05, 6.25)]
        [T.add(tube([c + V3(math.sin(a) * 1.02, 0, math.cos(a) * 1.02), c + V3(math.sin(a) * 1.0, 6.5, math.cos(a) * 1.0)], .055, 5), dk) for a in (.5, 2.6, 4.7)]; [T.add(tube(put((np.array(ring((0, y, 0), 1.01, 18)), np.zeros((0, 3)), None), c)[0], .04, 4, cap=False), dk) for y in (2.4, 4.6)]
        # and there it ends: a small table, a cloth, a thimble
        e = c + V3(math.sin(A[-1]) * .82, 1.5, math.cos(A[-1]) * .82); pipe(T, [e, e + (0, -.12, .25), e + (0, -.22, .62), e + (0, -.36, .70)], .05, 3); q = e + V3(0, 0, .70); T.add(cube((q[0], 0, q[2]), (.10, .78, .10), g, .004, .02), T.st('oak#6a5038')); T.add(put(lathe([(.001, .82), (.40, .82), (.40, .76)], 14), (q[0], 0, q[2])), T.st('linen#d8d2c2')); T.add(put(lathe([(.045, .82), (.055, .84), (.04, .92), (.001, .92)], 8), (q[0], 0, q[2])), T.st('gold#c89a3c')); T.lit((q[0], 1.0, q[2]), '#8fc0ff')
        # who watches it: a chair, and somebody in it who has been watching for some time
        m = T.mark(); T.add(cube((0, .42, 0), (.52, .07, .50), g, .003, .02), T.st('oak#5a4632')); T.add(cube((0, .45, -.24), (.52, .85, .06), g, .003, .02), T.st('oak#5a4632')); [T.add(tube([(x, 0, z), (x, .44, z)], .03, 5), T.st('oak#5a4632')) for x in (-.22, .22) for z in (-.2, .2)]; limb(T, [(0, .5, -.08), (0, .85, -.12), (0, 1.12, -.02)], .15, .10, T.st('linen#cfc8b4'), 7, 3); skull(T, (0, 1.24, .06), .13, T.st('bone#c8bc9a'), 0, 24); [limb(T, [(s * .10, .52, .0), (s * .13, .50, .36), (s * .13, .06, .42)], .055, .035, T.st('linen#cfc8b4'), 5, 2) for s in (-1, 1)]; T.shift(m, (.55, 0, 2.35), (0, 62, 0))
        [T.spot((x, .5, z), .3, GORE_, .7, .4) for x, z in ((-1.9, 1.35), (.3, 1.4))]; number(T, (-.7, 3.1, 1.66), .22, 1, w=.04, c=(.80, .78, .70))
    return thing_('v_retort_great', f, great=True, out=768, light='#6fa2ff')

# ------------------------------------------------------------------------------------------------ what stands in the rooms
@make
def v_retort_lab():
    """A bench. He was called away in the middle of it, and it has gone on by itself."""
    def f(T):
        g = T.g; w, b, cu = T.st('shell' + WHITE, rough=.24), T.st('shell#2f55a8', rough=.16), T.st('copper' + COP); [tiles(T, x - .28, x + .28, 0, .84, .42, .28, .21, w, 0) for x in (-1.0, 1.0)]; T.add(cube((0, .84, 0), (2.75, .09, .96), g, .003, .03), b); [T.add(cube((x, 0, -.05), (.56, .84, .80), g, .003, .02), w) for x in (-1.0, 1.0)]
        T.add(put(lathe([(.20, 0), (.30, .10), (.31, .26), (.20, .42), (.10, .48), (.12, .54), (.001, .66)], 12), (-.95, 1.06, -.05)), cu); [T.add(tube([(-.95 + x, .93, z - .05), (-.95 + x * .8, 1.10, z * .8 - .05)], .018, 4), T.st('blackiron')) for x, z in ((.2, .16), (-.2, .16), (0, -.22))]; flame(T, (-.95, .92, -.05), .20); pipe(T, [(-.95, 1.66, -.05), (-.75, 1.80, -.05), (-.35, 1.62, 0), (-.05, 1.36, .02)], .05, 3)
        flask(T, (.02, .98, .02), .16, COB, shine=.7); flask(T, (.40, .92, .18), .11, BROWN, shine=.25); flask(T, (.36, .92, -.24), .12, PALE, shine=.25); T.add(tube(bow([(.02, 1.40, .02), (.12, 1.62, .0), (.55, 1.60, -.05), (.92, 1.28, -.05)], 3), .022, 5), T.st('clear#8fb0c4', shine=.1)); T.add(put(lathe([(.16, 0), (.17, .30), (.001, .31)], 9), (.95, .93, -.05)), T.st('clear#2f62d8', shine=.8)); [limb(T, [(.95 + x, .98, -.05 + z), (.95 + x * 1.2, 1.12, -.02 + z), (.95 + x * 1.1, 1.20, z)], .018, .010, T.st('shade#0c1330'), 4, 2) for x, z in ((-.05, .1), (0, .12), (.05, .1))]
        T.add(put(board((-.2, 0, 0), (.2, 0, 0), .28, .02, g), (.55, .945, .28), (-88, 14, 0)), T.st('script#cbbf9a')); T.spot((-.2, .94, .3), .16, GORE_, .95, .3, (-.15, .5, .5)); T.spot((-.4, .94, .1), .10, STAIN, .9, .3); T.small('bucket', (1.62, 0, .3), 0, .7); number(T, (-1.0, .45, .43), .15, 12)
    return thing_('v_retort_lab', f, light='#6fa2ff')
@make
def v_retort_slab():
    """The lecture. Everybody has gone home but the subject."""
    def f(T):
        g = T.g; w, b, sk, cu = T.st('marble#c9ccc8', rough=.2), T.st('shell#2f55a8', rough=.16), T.st('skin#b0a498'), T.st('copper' + COP); T.add(cube((0, 0, 0), (.62, .80, .50), g, .003, .04), b); T.add(cube((0, .80, 0), (2.35, .14, .98), g, .003, .04), w); T.spot((.1, .95, .1), .42, GORE_, .95, .2, (.9, .95, .3)); [T.spot((x, .94, .46), .07, GORE_, .95, .2, (x, .3, .52)) for x in (.2, .45, .8)]
        P = [(-.78, 1.06, 0), (-.45, 1.10, 0), (-.1, 1.08, 0), (.2, 1.05, 0), (.55, 1.03, .0), (.98, 1.0, .02)]; limb(T, P[:4], .17, .15, sk, 8, 3); T.add(lump((.13, .12, .11), g, (-1.0, 1.08, .0), .05, 2), sk); [T.spot((-1.0, 1.185, z), .025, (.03, .02, .02), 1) for z in (-.045, .045)]; [limb(T, [(.18, 1.04, s * .09), (.6, 1.08, s * .13), (1.05, 1.0, s * .12)], .085, .045, sk, 6, 3) for s in (-1, 1)]; limb(T, [(-.62, 1.08, .18), (-.35, 1.0, .48), (-.20, .72, .56)], .055, .035, sk, 6, 2); limb(T, [(-.62, 1.08, -.18), (-.3, 1.0, -.36), (.0, .96, -.36)], .055, .035, sk, 6, 2)
        T.add(put(dome(.20, .05, 10, 2), (-.22, 1.17, 0), (0, 0, 0), (1.4, 1, .75)), T.st('meat#8a1d18')); [T.add(tube([(-.44 + i * .12, 1.12, s * .10), (-.45 + i * .12, 1.30, s * .19), (-.46 + i * .12, 1.36, s * .28)], [.018, .016, .006], 4), T.st('bone#d8cda8')) for i in range(5) for s in (-1, 1)]; T.add(lump(.075, g, (-.30, 1.24, .02), .12, 2), T.st('meat#b02a22')); flask(T, (.35, .94, -.36), .09, COB, shine=.6)
        T.add(tube(bow([(1.15, 0, -.62), (1.15, 1.8, -.62), (.9, 2.35, -.4), (.2, 2.30, 0)], 3), .035, 6), cu); globe(T, (.1, 2.05, .02), .20); T.small('bucket', (.35, 0, .78), 0, .75); [T.add(tube([(-.95 + i * .11, .955, .36), (-.93 + i * .11, .955, .46)], .012, 4), T.st('steel')) for i in range(4)]; number(T, (0, .45, .26), .14, 39, c=(.80, .78, .70))
    return thing_('v_retort_slab', f, light='#6fa2ff')
@make
def v_retort_tank():
    """One of the forty. The label says he volunteered."""
    def f(T):
        g = T.g; cu, br, d = T.st('copper' + COP), T.st('brass#8a6430'), T.st('shade#0a1230'); T.add(lathe([(.95, 0), (.98, .12), (.84, .20), (.80, .44), (.86, .52)], 18), cu); T.add(lathe([(.72, .50), (.74, 1.5), (.72, 2.62)], 16), T.st('glow#1d49b4', shine=.55)); T.add(lathe([(.84, 2.58), (.86, 2.72), (.80, 2.86), (.40, 3.10), (.18, 3.14), (.16, 3.32), (.001, 3.34)], 18), cu); [T.add(tube([(math.sin(a) * .79, .5, math.cos(a) * .79), (math.sin(a) * .79, 2.62, math.cos(a) * .79)], .035, 5), br) for a in np.arange(6) / 6 * TAU + .5]
        # he floats against the glass, on the side one comes from
        O = V3(0, .72, .70); limb(T, [O + (0, 1.18, .04), O + (.02, .85, .07), O + (0, .55, .04)], .16, .12, d, 7, 3); T.add(lump((.12, .15, .11), g, O + (-.03, 1.45, .06), .04, 2), d); [T.spot(O + V3(-.03 + x, 1.47, .17), .022, (.55, .70, 1.0), 1, .2) for x in (-.045, .045)]; [limb(T, [O + (s * .16, 1.18, .02), O + (s * .33, .98, .05), O + (s * .30, 1.30, .09)], .05, .035, d, 5, 2) for s in (-1, 1)]; [T.add(lump((.05, .065, .02), g, O + (s * .30, 1.36, .10), 0, 1), T.st('skin#8fa4c4')) for s in (-1, 1)]; [limb(T, [O + (s * .07, .56, .04), O + (s * .15, .30, .08), O + (s * .06, .02, .02)], .07, .03, d, 5, 2) for s in (-1, 1)]
        [T.add(lump(r, g, (math.sin(a) * .73, y, math.cos(a) * .73), 0, 1), T.st('glow#7fb0ff', shine=1.)) for a, y, r in zip(g.uniform(-1.3, 1.6, 12), g.uniform(.7, 2.5, 12), g.uniform(.02, .05, 12))]; pipe(T, [(.0, 3.3, 0), (.1, 3.55, 0), (.6, 3.5, -.1), (1.0, 2.9, -.2), (1.05, 1.5, -.2), (1.05, .1, -.2)], .06, 3); T.add(tube(put((np.array(ring((0, 0, 0), .16, 12)), np.zeros((0, 3)), None), (1.05, 1.25, -.08), (90, 0, 0))[0], .022, 4, cap=False), T.st('iron#8a2a22')); number(T, (0, .32, .86), .13, 212, c=(.80, .78, .70)); T.lit((0, 1.6, 1.0), '#5f97ff')
    return thing_('v_retort_tank', f, light='#5f97ff')
@make
def v_retort_drawers():
    """The cold store. Alphabetical, until they ran out of letters."""
    def f(T):
        g = T.g; w, b, cu, fr = T.st('shell' + WHITE, rough=.24), T.st('shell#2f55a8', rough=.16), T.st('copper' + COP), T.st('frost#c8dcec'); T.add(cube((0, 0, -.10), (3.0, 2.42, .84), g, .003, .02), w); T.add(cube((0, 2.40, -.08), (3.12, .14, .98), g, .003, .03), b); T.add(cube((0, -.02, -.06), (3.08, .20, .96), g, .003, .03), b); n = 210
        for j in range(3):
            for i in range(3):
                x, y = -1.0 + i, .22 + j * .73; n += 1
                if (i, j) == (1, 1): T.add(cube((x, y, .30), (.90, .64, .06), g, .002, .01), T.st('pit')); continue
                T.add(cube((x, y, .33), (.92, .66, .07), g, .003, .025), T.st('steel#b4bcc2', rough=.35)); T.add(tube([(x - .16, y + .24, .38), (x - .16, y + .24, .45), (x + .16, y + .24, .45), (x + .16, y + .24, .38)], .018, 5), cu); number(T, (x, y + .46, .375), .10, n, w=.018); T.spot((x + g.uniform(-.3, .3), y + .02, .37), .09, (.62, .72, .80), .8, .8, (x + g.uniform(-.3, .3), y - .05, .38))
        # the one in the middle is out, and he has cold feet
        T.add(cube((0, .93, .85), (.86, .07, 1.35), g, .003, .02), T.st('steel#b4bcc2', rough=.35)); T.add(cube((0, .95, 1.55), (.92, .62, .06), g, .003, .02), T.st('steel#b4bcc2', rough=.35)); T.add(tube([(0, 1.14, .1), (0, 1.16, .55), (0, 1.15, .95), (0, 1.12, 1.18)], [.24, .26, .19, .15], 8), T.st('linen#cdd2cf')); [limb(T, [(s * .10, 1.10, 1.12), (s * .11, 1.10, 1.32), (s * .12, 1.24, 1.38)], .05, .035, T.st('skin#8c98a8'), 6, 2) for s in (-1, 1)]; T.rope([(.12, 1.26, 1.38), (.18, 1.10, 1.44), (.17, 1.02, 1.46)], .008); T.add(put(board((-.06, 0, 0), (.06, 0, 0), .10, .01, g), (.17, .98, 1.47)), T.st('paper#d8cfae'))
        for x in np.linspace(-1.45, 1.45, 17): l = g.uniform(.08, .30); T.add(tube([(x, 2.42, .42), (x, 2.42 - l, .42)], [.028, .003], 4), fr)
        T.add(put(dome(.55, .10, 10, 2), (-1.1, 0, .55), (0, 0, 0), (1.2, 1, .6)), fr); T.add(put(dome(.4, .07, 10, 2), (1.2, 0, .5), (0, 0, 0), (1.2, 1, .6)), fr); limb(T, [(-1.0, 1.95, .34), (-1.02, 1.80, .52), (-1.0, 1.58, .54)], .045, .03, T.st('skin#8c98a8'), 6, 2)
    return thing_('v_retort_drawers', f)
@make
def v_retort_chute():
    """Where results are thrown away."""
    def f(T):
        g = T.g; w, b, cu = T.st('shell' + WHITE, rough=.24), T.st('shell#2f55a8', rough=.16), T.st('copper' + COP); T.add(cube((0, 0, -.75), (2.3, 2.5, .5), g, .003, .03), w); tiles(T, -1.15, 1.15, .1, 2.4, -.46, .46, .30, w, .04, .08, skip=lambda x, y: abs(x) < .5 and y > 1.05); T.add(cube((0, 2.45, -.70), (2.45, .18, .70), g, .003, .03), b); T.add(put(tube([(0, 0, -.2), (0, 0, .5)], .56, 14, cap=False), (0, 1.62, -.62), (24, 0, 0)), cu); T.add(put(tube(ring((0, 0, 0), .58, 16), .07, 5, cap=False), (0, 1.41, -.16), (114, 0, 0)), T.st('brass#8a6430')); T.add(put(dome(.54, .02, 12, 1), (0, 1.60, -.50), (108, 0, 0)), T.st('pit'))
        T.add(wob(put(dome(1.25, .55, 14, 4), (0, 0, .10), (0, 0, 0), (1, 1, .85)), g, .10), T.st('meat#4a1f1a')); sk, ch = T.st('skin#9a8f86'), T.st('shell#e4dfd2', rough=.15)
        for i in range(11): a = g.uniform(-1.6, 1.6); r = g.uniform(.2, 1.05); p = V3(math.sin(a) * r, .55 * (1 - (r / 1.3) ** 2) + .08, math.cos(a) * r * .85 + .10); d = unit(g.normal(0, 1, 3) * [1, .5, 1] + [0, .35, .3]); limb(T, [p - d * .1, p + d * .22 + (0, .06, 0), p + d * .42], .055, .035, ch if i % 3 == 0 else sk, 5, 2)
        [T.add(lump((.12, .14, .12), g, p, .05, 2), s) for p, s in (((-.45, .52, .45), sk), ((.35, .58, .3), ch), ((.75, .30, .65), sk))]; [T.spot(V3(*p) + (x, .03, .12), .025, (.02, .02, .03), 1) for p in ((-.45, .52, .45), (.35, .58, .3), (.75, .30, .65)) for x in (-.045, .045)]; [flask(T, p, r, c, cork=False, shine=.4) for p, r, c in (((-.95, .05, .85), .11, COB), ((1.15, .02, .55), .13, BROWN), ((.1, .48, .75), .09, PALE))]; T.add(blades((0, .3, .5), (0, .5, .8), g, 16, .30, .03, r=.7), T.st('clear#6f8fae', shine=.15)); [T.spot((x, .8, -.42), .10, GORE_, .9, .3, (x + .03, .2, -.40)) for x in (-.3, .05, .35)]
    return thing_('v_retort_chute', f)

# ------------------------------------------------------------------------------------------------ what breaks: the three liquids stand about in vessels as high as a knee
def carboy(name, colour, shine):
    def f(T, _, q):
        T.P.clear(); g = T.g; T.add(lathe([(.30, .02), (.36, .12), (.37, .42), (.30, .60)], 11), T.st('clear' + colour, shine=shine)); T.add(lathe([(.30, .60), (.12, .74), (.09, .92), (.12, .95)], 11), T.st('clear#8fa6b4', shine=.1)); T.add(put(lathe([(.09, 0), (.10, .10), (.001, .11)], 7), (0, .93, 0)), T.st('oak#8a6a42')); [T.add(tube(ring((0, y, 0), r, 13), .022, 4, cap=False), T.st('copper' + COP)) for y, r in ((.12, .375), (.44, .385))]; [T.add(tube([(math.sin(a) * .38, .02, math.cos(a) * .38), (math.sin(a) * .385, .44, math.cos(a) * .385)], .016, 4), T.st('copper' + COP)) for a in np.arange(5) / 5 * TAU]; T.add(put(lathe([(.10, .2), (.11, .24), (.001, .25)], 5), (.05, .3, .30), (80, 0, 0)), T.st('paper#d8cfae'))
    return small_piece(name, 'jar', colour, brk=['glass', 14, dict(spill='water')], extra=f)
@make
def v_retort_blue(): return carboy('v_retort_blue', COB, .75)
@make
def v_retort_brown(): return carboy('v_retort_brown', BROWN, .38)
@make
def v_retort_clear(): return carboy('v_retort_clear', PALE, .40)
@make
def v_retort_crate(): return small_piece('v_retort_crate', 'crate', '#8a7a62', lid=0)
@make
def v_retort_rack(): return small_piece('v_retort_rack', 'bottles', '#7a6448 #2f55a8 #6a3512')
@make
def v_retort_mortar(): return small_piece('v_retort_mortar', 'pot', COP)

# ------------------------------------------------------------------------------------------------ who works here
@make
def v_retort_distiller():
    """Porcelain distiller: they gave him a china jaw, and glass from one shoulder to the other over his head, so that he can taste what he breathes out."""
    def f(T, at, q):
        k = q.k; h = at['head']; g = T.g; T.add(put(dome(.082 * k, .075 * k, 12, 3), h + V3(0, .005, .052) * k, (152, 0, 0), (1.05, 1, .95)), 'retort_china', bone='head'); [T.add(tube([h + V3(s * .085, .02, .02) * k, h + V3(s * .092, .07, -.02) * k], .014 * k, 5), 'retort_copper', bone='head') for s in (-1, 1)]; [T.spot(h + V3(x, -.035, .125) * k, .010 * k, (.05, .08, .25), 1, .2, h + V3(x, -.06, .115) * k) for x in (-.03, -.01, .01, .03)]
        A = np.linspace(-1.28, 1.28, 17); c = at['chest'] + V3(0, .30, -.10) * k; P = [c + V3(math.sin(a) * .47, math.cos(a) * .62 - .10, -.02) * k for a in A]; T.add(tube(P, .052 * k, 8), 'retort_cobalt', bone='chest'); [T.add(tube([P[i], P[i + 1]], .066 * k, 8), 'retort_copper', bone='chest') for i in (0, 4, 11, 15)]; [T.add(tube([P[i], (P[i] + P[j]) / 2 + V3(0, -.02, -.04), at['chest'] + V3(s * .20, .12, -.06) * k], .030 * k, 6), 'retort_copper', bone='chest') for i, j, s in ((0, 2, -1), (16, 14, 1))]; [T.spot(p + V3(0, .02, .05) * k, .016 * k, (.55, .72, 1.0), 1, .1) for p in P[2:15:2]]
        T.add(put(lathe([(.001, 0), (.14, .02), (.17, .12), (.15, .24), (.001, .27)], 10), at['chest'] + V3(0, -.06, -.30) * k, (0, 0, 0), k), 'retort_copper', bone='chest'); [T.spot(q(x, y, .16), r, STAIN, .85, .5, q(x + .02, y - .14, .17)) for x, y, r in ((-.08, 1.05, .05), (.10, .90, .06), (.0, .75, .07))]
    return QB.body('v_retort_distiller', sheet=640, tall=1.88, wide=1.02, gaunt=.5, lean=7, arm=1.08, head='noseless', skin='retort_skin', wears=['breeches', ('shirt', 'retort_coat'), ('apron', 'retort_apron', dict(long=.75)), 'boots'], R='ladle', L='claws', claws=.02, blood=.45, extra=f)
@make
def v_retort_beggar():
    """Sealed-flask beggar: a corked flask for a head, and a hand held out. What he asks for is the corkscrew."""
    def f(T, at, q):
        k = q.k; h = at['head'] + V3(0, .10, .03) * k; g = T.g; r = .205 * k; T.add(put(lathe([(.001, -r), (r * .62, -r * .80), (r * .98, -r * .1), (r * .99, r * .12), (.001, r * .14)], 14), h), 'retort_brown', bone='head'); T.add(put(lathe([(r * .99, r * .12), (r * .80, r * .62), (r * .36, r * 1.0), (r * .30, r * 1.75), (r * .42, r * 1.86), (r * .40, r * 1.95)], 14), h), 'retort_clear', bone='head'); T.add(put(lathe([(r * .30, 0), (r * .38, r * .55), (.001, r * .60)], 8), h + V3(0, r * 1.86, 0)), 'retort_wood', bone='head'); T.add(tube([V3(math.sin(a) * r * .36, r * 1.72, math.cos(a) * r * .36) + h for a in np.arange(9) / 8 * TAU], .012 * k, 4), 'retort_copper', bone='head')
        [(T.add(lump(.048 * k, g, h + V3(s * .42, .10, .90) * r, .0, 2), 'retort_china', bone='head'), T.spot(h + V3(s * .44, .10, 1.12) * r, .020 * k, (.02, .04, .16), 1, .1)) for s in (-1, 1)]; [T.spot(h + V3(x, -.42, .92) * r, .018 * k, (.04, .012, .004), 1, .1) for x in (-.22, -.1, 0, .1, .22)]; T.spot(h + V3(-.45, .55, .62) * r, .03 * k, (.95, .98, 1.), .9, .05, h + V3(-.62, .2, .70) * r); T.add(tube([h - V3(0, r * 1.02, 0), h - V3(0, r * 1.35, .02)], [.10 * k, .07 * k], 9), 'retort_copper', bone='head')
    return QB.body('v_retort_beggar', sheet=640, tall=1.52, wide=.9, gaunt=1., lean=24, hump=.5, arm=1.16, head='none', skin='retort_skin', wears=[('loin', ('dun', (.20, .19, .20))), ('rags', ('dun', (.26, .25, .24))), ('shawl', ('dun', (.11, .13, .20)))], claws=.02, blood=.35, extra=f)
@make
def v_retort_broker():
    """Uncorked-eye broker: he carries his stock on his back. Every one of them still works, and he knows which is looking at you."""
    def f(T, at, q):
        k = q.k; g = T.g; o = at['chest'] + V3(0, .02, -.34) * k; W, H = .74, 1.16; wd = 'retort_wood'; [T.add(cube(o + V3(x * W, -.42, 0) * k, V3(.05, H, .22) * k, g, .003, .01), wd, bone='chest') for x in (-1, 1)]; ys = (-.42, -.04, .34, .70); [T.add(cube(o + V3(0, y, 0) * k, V3(W * 2, .045, .24) * k, g, .003, .01), wd, bone='chest') for y in ys]; T.add(cube(o + V3(0, -.42, -.10) * k, V3(W * 2, H, .02) * k, g, .003, .01), 'retort_coat', bone='chest'); n = 0
        for y in ys[:3]:
            for x in np.linspace(-.60, .60, 5):
                n += 1; p = o + V3(x, y + .05, .02) * k; lit = n % 3; T.add(put(lathe([(.095, 0), (.105, .03), (.105, .20), (.07, .25), (.001, .26)], 8), p, (0, 0, 0), k), ['retort_cobalt', 'retort_clear', 'retort_brown'][lit], bone='chest'); e = p + V3(0, .13, .075) * k; T.add(lump(.068 * k, g, e, 0, 2), 'retort_china', bone='chest'); T.spot(e + V3(g.uniform(-.02, .02), g.uniform(-.015, .015), .07) * k, .034 * k, [(.06, .16, .50), (.36, .12, .02), (.05, .25, .10)][(n + 1) % 3], 1, .1); T.spot(e + V3(0, 0, .074) * k, .016 * k, (.005, .005, .01), 1, .05)
        [T.add(tube([o + V3(s * .50, .30, .06) * k, at['chest'] + V3(s * .19, .28, .06) * k, at['chest'] + V3(s * .17, .0, .15) * k], .022 * k, 4), 'hide', bone='chest') for s in (-1, 1)]; h = at['head']; [T.spot(h + V3(s * .036, .045, .10) * k, .024 * k, (.05, .008, .006), 1, .4, h + V3(s * .037, -.02, .10) * k) for s in (-1, 1)]
    return QB.body('v_retort_broker', sheet=640, tall=2.10, wide=1.02, gaunt=.6, lean=11, arm=1.08, head='eyeless+tallhat', skin='retort_skin', wears=['breeches', ('greatcoat', 'retort_coat'), 'boots'], R='jar', L='claws', claws=.03, blood=.25, extra=f)
@make
def v_retort_carrier():
    """Lead carrier: bent under the vat since he was small. Where he sets it down nothing gets through, and it leaks."""
    def f(T, at, q):
        k = q.k; g = T.g; o = at['chest'] + V3(0, .42, -.20) * k; R = turn((-14, 0, 5)); m = lambda P, n=16: put(lathe(P, n), o, (-14, 0, 5), k); T.add(m([(.001, -.42), (.44, -.42), (.50, -.36), (.52, .0), (.50, .40), (.56, .46), (.55, .52), (.47, .50)]), 'retort_lead', bone='chest'); T.add(m([(.001, .40), (.48, .41)]), 'retort_cobalt', bone='chest'); [T.add(put(tube(ring((0, y, 0), .525, 18), .028, 4, cap=False), o, (-14, 0, 5), k), 'retort_iron', bone='chest') for y in (-.22, .22)]; [T.spot(o + V3(math.sin(a) * .5, .45, math.cos(a) * .5) @ R.T * k, .07 * k, (.05, .13, .50), .95, .1, o + V3(math.sin(a) * .52, -.35, math.cos(a) * .52) @ R.T * k) for a in (-.9, .1, .6, 1.7)]; [T.add(tube([o + V3(s * .36, -.30, .34) @ R.T * k, at['chest'] + V3(s * .20, .20, .16) * k, at['chest'] + V3(s * .18, -.12, .16) * k], .026 * k, 5), 'hide', bone='chest') for s in (-1, 1)]; number(T, o + V3(0, .02, .53) @ R.T * k, .15 * k, 82, X=V3(1, 0, 0) @ R.T, Y=V3(0, 1, 0) @ R.T, w=.02, c=(.72, .72, .68))
    return QB.body('v_retort_carrier', sheet=640, tall=1.62, wide=1.22, bulk=.9, lean=34, hump=.9, arm=1.12, leg=.92, neck=.8, head='brute+blindfold', skin='retort_skin', wears=['breeches', ('apron', 'hide'), ('bracers', 'retort_lead'), 'boots'], R='claws', L='claws', claws=.02, blood=.4, extra=f)
@make
def v_retort_walker():
    """The walking bench: nobody has put the lids on, and it can not stand still."""
    def f(T, at, q):
        g = T.g; V = np.concatenate([p['V'] for p in T.P]); top = float(V[:, 1].max()); X = V[V[:, 1] > top - .12]; x0, x1, z0, z1 = X[:, 0].min(), X[:, 0].max(), X[:, 2].min(), X[:, 2].max(); bn = 'chest' if 'chest' in at else 'hips'; c = V3((x0 + x1) / 2, top, (z0 + z1) / 2); w, d = (x1 - x0) / 2, (z1 - z0) / 2; T.add(cube(c - V3(0, .01, 0), (w * 2.12, .07, d * 2.10), g, .003, .02), 'retort_tile', bone=bn); T.add(cube(c + V3(0, -.09, 0), (w * 2.04, .08, d * 2.02), g, .003, .02), 'retort_cobalt', bone=bn); y = top + .06
        def bulb(x, z, r, s, n=.8): p = V3(c[0] + x * w, y + r, c[2] + z * d); T.add(put(lathe([(.001, -r), (r * .7, -r * .7), (r, 0), (r * .82, r * .55)], 10), p), s, bone=bn); T.add(put(lathe([(r * .82, r * .55), (r * .34, r), (r * .28, r * (1 + n)), (r * .40, r * (1.1 + n))], 10), p), 'retort_clear', bone=bn); return p
        a = bulb(-.55, -.35, .20, 'retort_cobalt'); b = bulb(.55, .45, .17, 'retort_brown'); e = bulb(.45, -.55, .15, 'retort_cobalt', 1.2); bulb(-.6, .55, .12, 'retort_clear'); T.add(put(lathe([(.18, 0), (.24, .10), (.20, .30), (.08, .38), (.09, .46), (.001, .52)], 11), V3(c[0], y, c[2] + .05 * d)), 'retort_copper', bone=bn); T.add(tube(bow([V3(c[0], y + .48, c[2]), V3(c[0] - .10, y + .72, c[2] - .1), (a + V3(0, .60, 0)), a + V3(0, .36, 0)], 3), .032, 6), 'retort_copper', bone=bn); T.add(tube(bow([V3(c[0] + .1, y + .34, c[2]), V3(c[0] + .3, y + .62, c[2] + .1), b + V3(0, .52, 0), b + V3(0, .30, 0)], 3), .024, 6), 'retort_copper', bone=bn); [T.spot(c + V3(xx * w, .03, zz * d), .10, col, .95, .1, c + V3(xx * w * 1.1, -.25, zz * d * 1.06)) for xx, zz, col in ((-.9, .3, (.04, .10, .42)), (.9, -.2, (.22, .08, .02)), (.2, .98, GORE_), (-.3, .98, (.04, .10, .42)))]; T.add(cube((c[0] - .1 * w, top - .33, z1 - .02), (w * .9, .20, .06), g, .003, .01), 'retort_wood', bone=bn); T.add(lump(.03, g, (c[0] - .1 * w, top - .23, z1 + .03), 0, 1), 'retort_copper', bone=bn)
    return QT.beast('v_retort_walker', 'crawler', like='table', size=1.05, hide='wood', tone=(1.05, .92, .78), blood=.25, tris=3000, extra=f)
@make
def v_retort_kiln():
    """The Kiln Without a Door: a brick oven with a man's limbs, a mended place where a door would be, and in it a pane of blue glass. Somebody looks out."""
    def f(T, at, q):
        k = q.k; g = T.g; b0 = (at['hips'] + V3(0, -.10, 0)); y0, y1 = b0[1], at['neck'][1] + .22 * k; H = y1 - y0; R = .62 * k; c = V3(at['chest'][0], 0, at['chest'][2] - .02 * k); P = [(R * .80, y0 - .05), (R * 1.0, y0 + H * .12), (R * 1.10, y0 + H * .45), (R * 1.04, y0 + H * .70), (R * .78, y0 + H * .90), (R * .44, y0 + H * 1.02), (R * .36, y0 + H * 1.06)]; A = lambda V: V + c * [1, 0, 1]; M = lathe(P, 22, 1.0); T.add((A(M[0]), M[1], M[2]), 'retort_brick', bone='chest'); r_ = lambda y: float(np.interp(y, [p[1] for p in P], [p[0] for p in P]))
        for y, rr in ((y0 + H * .10, 1.), (y0 + H * .42, 1.), (y0 + H * .74, 1.)): T.add(tube(A(np.array(ring((0, y, 0), r_(y) + .01, 24))), .042 * k, 5, cap=False), 'retort_iron', bone='chest'); [T.add(lump(.040 * k, g, c * [1, 0, 1] + V3(math.sin(a) * (r_(y) + .045 * k), y, math.cos(a) * (r_(y) + .045 * k)), 0, 1), 'retort_copper', bone='chest') for a in np.arange(12) / 12 * TAU]
        # the chimney is where a head would be, and leans
        T.add(tube([c + V3(0, y1 - .06, 0), c + V3(-.03, y1 + .30 * k, .02), c + V3(-.09, y1 + .62 * k, .03)], [R * .40, R * .33, R * .30], 12), 'retort_brick', bone='head'); T.add(tube([c + V3(-.09, y1 + .60 * k, .03), c + V3(-.10, y1 + .72 * k, .03)], [R * .40, R * .42], 12), 'retort_iron', bone='head'); T.add(put(dome(R * .32, .02, 10, 1), c + V3(-.10, y1 + .715 * k, .03)), 'cinder', bone='head'); [T.spot(c + V3(-.10 + math.sin(a) * R * .3, y1 + .72 * k, .03 + math.cos(a) * R * .3), .10 * k, (1.0, .36, .06), 1, .5) for a in np.arange(6)]
        # the mended place, and the pane
        zf = lambda x, y: c[2] + math.sqrt(max(.01, r_(y) ** 2 - (x - c[0]) ** 2)); ym = y0 + H * .20
        for j in range(8):
            for i in range(3): x = c[0] + (i - 1 + (j % 2) * .28 - .14) * .20 * k; y = ym + j * .105 * k; T.add(cube((x, y, zf(x, y) + .015 * k), (.185 * k, .092 * k, .09 * k), g, .006, .012, (0, math.degrees(math.asin(np.clip((x - c[0]) / r_(y), -1, 1))), g.normal(0, 2.5))), 'retort_new', bone='chest')
        yp = ym + .50 * k; zp = zf(c[0], yp) + .075 * k; T.add(put(lathe([(.001, .03), (.12, .012), (.145, -.02)], 14), V3(c[0], yp, zp), (90, 0, 0), k), 'retort_cobalt', bone='chest'); T.add(tube(put((np.array(ring((0, 0, 0), .15 * k, 16)), np.zeros((0, 3)), None), V3(c[0], yp, zp), (90, 0, 0))[0], .026 * k, 5, cap=False), 'retort_copper', bone='chest'); T.spot(V3(c[0], yp - .005, zp + .03 * k), .085 * k, (.52, .46, .44), .9, .2); [T.spot(V3(c[0] + s * .030 * k, yp + .02 * k, zp + .035 * k), .016 * k, (.01, .01, .03), 1, .1) for s in (-1, 1)]; T.spot(V3(c[0], yp - .035 * k, zp + .035 * k), .018 * k, (.12, .02, .02), 1, .1, V3(c[0] + .012 * k, yp - .035 * k, zp + .035 * k)); number(T, V3(c[0] + .34 * k, y0 + H * .62, zf(c[0] + .34 * k, y0 + H * .62) + .02), .12 * k, 1, X=unit(V3(.85, 0, -.5)), w=.02 * k, c=(.75, .73, .66))
        # draught holes round the foot, and joints that glow
        for a in np.arange(-3, 4) * .42: p = c * [1, 0, 1] + V3(math.sin(a) * r_(y0 + H * .05), y0 + H * .045, math.cos(a) * r_(y0 + H * .05)); T.add(put(dome(.062 * k, .02, 8, 1), p, (90, math.degrees(a), 0), (1, 1, 1.4)), 'cinder', bone='chest'); T.spot(p, .06 * k, (1.0, .40, .07), 1, .5)
        for a, b in (('armL', 'foreL'), ('foreL', 'handL'), ('armR', 'foreR'), ('foreR', 'handR'), ('legL', 'shinL'), ('legR', 'shinR'), ('shinL', 'footL'), ('shinR', 'footR')):
            if a not in at or b not in at: continue
            u, v = at[a], at[b]; L = np.linalg.norm(v - u); d = unit(v - u); r = (.150 if a[:3] == 'arm' else .135 if a[:3] == 'for' else .19 if a[:3] == 'leg' else .16) * k
            for t in (.24, .50, .76): T.add(tube([u + d * L * (t - .115), u + d * L * (t + .105)], [r * g.uniform(.92, 1.08), r * g.uniform(.88, 1.02)], 9), 'retort_brick', bone=a)
            [T.spot(u + d * L * t, r * 1.05, (1.0, .34, .05), .95, .5) for t in (.375, .63, .885)]; T.add(lump(r * .92, g, v, .04, 1), 'cinder', bone=b); T.spot(v, r * 1.1, (1.0, .38, .06), .9, .5)
        for s in 'LR':
            h = at['hand' + s]; T.add(lump(V3(.15, .17, .15) * k, g, h - V3(0, .10, 0) * k, .06, 2), 'retort_brick', bone='hand' + s); [T.add(cube(h + V3(x, -.40, .03 + z) * k, V3(.075, .22, .085) * k, g, .004, .012), 'retort_brick', bone='hand' + s) for x, z in ((-.09, 0), (0, .03), (.09, 0))]; e = at.get('foot' + s); e is not None and T.add(cube((e[0], .0, e[2] + .06 * k), V3(.30, .20, .46) * k, g, .006, .03), 'retort_brick', bone='foot' + s)
        [T.spot(c * [1, 0, 1] + V3(math.sin(a) * R * 1.02, y0 + H * .3, math.cos(a) * R * 1.02), .20 * k, SOOT, .7, .95) for a in (.9, 2.4, 3.6, 5.2)]
    return QB.body('v_retort_kiln', sheet=768, tall=2.95, wide=1.55, bulk=1., belly=.5, arm=1.22, leg=.92, neck=.6, lean=4, head='none', skin='retort_brick', wears=[], feet='none', boss=True, blood=.2, extra=f)
