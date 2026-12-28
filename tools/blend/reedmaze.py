"""The Reedmaze: everything of it. White morning fog over ankle-deep water, and dead reed twice as high as a man, so that everything is an outline before it is anything else. Pewter and dead sedge; one pale lamp now and then. Nobody here is seen before the reed has opened."""
from flesh import *
from quickthing import *
from quickplace import *                                                    # wall post stub low lamp small stair weed thing make
from quickparts import tuft_, Z
from quicksmall import lamp_
from atelier import backed
import quickbody as QB, quickbeast as QT
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
DEAD, PALE, DARK, HEART = 'reed#a09468', 'reed#c8bd92', 'reed#746b45', 'thatch#6e6544'          # the reed: as it is, bleached, wet, and what one sees between
PLUME, CAT, BOARD, RIB, WICK = 'reed#8d8476', 'reed#33261a', 'board#7d7868', 'beam#454036', 'wicker#8c7c56'
FOG, MUD_, GORE_ = '#9aa6a4', (.060, .058, .046), (.15, .016, .012)

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('punt_a', 'reeds', '#5a5c4e #8f8663 #8f9a98 #747a68', water=.62, lying=.75, scum=.12, stubs=.5, across=3.6, light=1.05)
ground('punt_b', 'planks', '#34382f #858070 #6d6858 #a09a88', wide=30, long=170, gap=5, warp=.7, old=.9, over='mud', much=.18, overc='#4c4b3e', across=3.2)
ground('punt_c', 'mud', '#4b4a3d #77725c #8f9a98 #9a916c', tracks=.7, puddles=.65, stones=.05, slick=.8, ruts=.3, across=3.6, light=1.05)

# ------------------------------------------------------------------------------------------------ reed, and what floats in it
def reed(T, x, z, h, stuff=DEAD, w=.036, lean=.10, away=0., droop=.05, seg=2):
    """One stalk or leaf for every x, z. away: how far they lean from the middle of the bed."""
    g = T.g; n = len(x); r = np.maximum(np.hypot(x, z), .2)[:, None]; D = np.column_stack([x, np.zeros(n), z]) / r * away + g.normal(0, lean, (n, 3)) + (0, 1, 0); T.add(blades(np.column_stack([x, np.full(n, -.04), z]), D, g, n, h, w, seg, droop), T.st(stuff))
def heads(T, x, z, h, kind='plume', lean=.08, away=.05):
    """The stalks that stand out of it: with a grey plume that hangs to one side, or with a cat's tail."""
    g = T.g
    for X, Y, H in zip(x, z, h):
        r = max(math.hypot(X, Y), .2); d = unit(V3(X / r * away + g.normal(0, lean), 1, Y / r * away + g.normal(0, lean))); p = V3(X, -.03, Y); e = p + d * H; T.add(tube([p, e], [.017, .009], 3), T.st(DARK))
        if kind == 'plume': s = unit(V3(.8, .35, .25) + g.normal(0, .15, 3)); T.add(blades(np.array([e - d * .10 * i for i in range(4)] + [e, e - d * .05]), s * .8 + UP * .7, g, 6, .40, .062, 2, .40), T.st(PLUME))
        else: T.add(tube([e - d * .04, e, e + d * .26, e + d * .30], [.012, .044, .040, .008], 6), T.st(CAT)); T.add(tube([e + d * .28, e + d * .44], [.008, .003], 3), T.st(PALE))
def sheaves(T, x, z, h, r=.26, lean=.10):
    """What a bed is made of when one stands in it: bunch behind bunch, each running out into its own points. So it has no top one could sit on."""
    g = T.g
    for i, (X, Y, H) in enumerate(zip(x, z, h)):
        k = r * g.uniform(.75, 1.2); d = V3(g.normal(0, lean), 1, g.normal(0, lean)); p = V3(X, -.05, Y); T.add(tube([p, p + d * H * .45, p + d * H * .8, p + d * H], [k * .8, k, k * .55, k * .06], 6, cap=False), T.st(('thatch#6e6544', 'thatch#8d8259', 'thatch#a89c70')[i % 3]))
def bed(T, wx, wz, h, n=230, k=(1., 1., 1.), core=.62, top=None):
    """An island of it: dark and close within, ragged at the edge. wx, wz: half its width and depth."""
    g = T.g; a_ = np.arange(13) * 2.4; r_ = np.sqrt((np.arange(13) + .5) / 13) * .80; sheaves(T, np.cos(a_) * r_ * wx, np.sin(a_) * r_ * wz, h * (1.12 - .42 * r_) * g.uniform(.72, .98, 13) * (core / .62), .30 * min(wx, wz)); T.add(wob(put(dome(1, .16, 12, 1), (0, -.06, 0), (0, 0, 0), (wx * 1.12, 1.2, wz * 1.12)), g, .02, 5), T.st('mud#4e4c3c'))
    for part, st, r0, r1, a, w in ((.25, DARK, .15, .85, .05, .050), (.45, DEAD, .35, 1.0, .12, .050), (.30, PALE, .60, 1.08, .26, .044)):
        m = int(n * part); q = g.uniform(0, TAU, m); r = np.sqrt(g.uniform(r0 ** 2, r1 ** 2, m)); reed(T, np.cos(q) * r * wx, np.sin(q) * r * wz, h * g.uniform(.72, 1.05, m) * (1 if st != PALE else .72), st, w, .09, a)
def hang(T, at, k=1.): m = lamp_(T.name + '_light', 'lantern', '#f0e0a0', '4a463a', on='floor', many=1); type(T).borrow(T, m, at, 0, k)          # its foot at `at`
def soft(T, a=62): T.r['press'] = (a, 56, 50); return T
@thing('v_punt_reeds_a', tris=2300, out=512)
def _(T):
    """Reed as it stands everywhere: twice a man's height, grey plumes over it, all of them combed one way."""
    g = T.g; bed(T, 1.15, .95, 2.85, 250); q, r = g.uniform(0, TAU, 21), np.sqrt(g.uniform(.05, .9, 21)); heads(T, np.cos(q) * r * 1.1, np.sin(q) * r * .9, g.uniform(2.75, 3.55, 21)); soft(T)
@thing('v_punt_reeds_b', tris=2300, out=512)
def _(T):
    """Cat's tails, and something has gone through here on its belly not long ago."""
    g = T.g; bed(T, 1.0, .90, 2.35, 230); q, r = g.uniform(0, TAU, 19), np.sqrt(g.uniform(.1, 1., 19)); heads(T, np.cos(q) * r * 1.0, np.sin(q) * r * .9, g.uniform(2.1, 3.0, 19), 'cat', .10, .10); n = 34; x = g.uniform(-1.3, 1.3, n); T.add(blades(np.column_stack([x, np.full(n, .05), g.uniform(.85, 1.3, n)]), np.column_stack([np.sign(x) * .9, np.full(n, .10), g.uniform(.1, .6, n)]), g, n, .9, .036, 2, .02), T.st(PALE)); soft(T)
@thing('v_punt_reeds_c', tris=2400, out=512)
def _(T):
    """A pollard willow that has been dead for longer than anybody has been cutting it, up to its waist in the reed."""
    g = T.g; bed(T, 1.05, .85, 1.75, 150, core=.5); b = 'bark#4b483e'; P = limb(T, [(0, -.1, 0), (.12, .9, .02), (.02, 1.8, -.05), (.10, 2.5, 0)], .40, .30, T.st(b), 9, 3, .10); T.add(rough((.10, 2.6, 0), (.50, .38, .46), g, 1, .24), T.st(b))
    for i in range(11): a = i / 11 * TAU + g.uniform(-.2, .2); e = g.uniform(.25, .75); d = V3(math.cos(a) * e, 1, math.sin(a) * e); L = g.uniform(1.0, 1.9); limb(T, [V3(.1, 2.6, 0) + d * V3(.5, .15, .5), V3(.1, 2.6, 0) + d * L * .55 + V3(math.cos(a), 0, math.sin(a)) * .12, V3(.1, 2.6, 0) + d * L], .050, .010, T.st('bark#5a5648'), 4, 2)
    T.spot((.05, 1.7, .3), .22, (.02, .02, .016), .9, .9); n = 26; q = g.uniform(0, TAU, n); T.add(blades(np.column_stack([.1 + np.cos(q) * .42, g.uniform(2.35, 2.8, n), np.sin(q) * .40]), (0, -1, 0), g, n, .85, .030, 2, .2), T.st(DARK)); soft(T)
@thing('v_punt_sedge', tris=2100, out=512)
def _(T):
    """A length of the maze: sedge as high as a man's hat and as thick as a man is wide. One can not see over it, only that it moves."""
    g = T.g; X = np.linspace(-1.55, 1.55, 9); n = 17; x = np.linspace(-1.52, 1.52, n); sheaves(T, x, .15 * np.where(np.arange(n) % 2, 1, -1) + g.normal(0, .03, n), g.uniform(1.45, 1.95, n), .25, .06)
    for n, st, h, w, zz, a in ((60, DARK, 2.05, .050, .20, .0), (110, DEAD, 1.95, .050, .32, .08), (80, PALE, 1.45, .044, .44, .30)):
        x = g.uniform(-1.66, 1.66, n); z = g.uniform(-zz, zz, n); D = np.column_stack([g.normal(0, .09, n), np.ones(n), np.sign(z) * a + g.normal(0, .07, n)]); T.add(blades(np.column_stack([x, np.full(n, -.04), z]), D, g, n, h * g.uniform(.85, 1.06, n), w, 2, .05), T.st(st))
    x = g.uniform(-1.5, 1.5, 9); heads(T, x, g.uniform(-.2, .2, 9), g.uniform(1.75, 2.25, 9), 'plume', .07, 0); soft(T)
@thing('v_punt_low', tris=850, out=384)
def _(T):
    """A bank of mud and the stubble of last year's cutting; what is left of a rope one was to hold on to."""
    g = T.g; X = np.linspace(-1., 1., 9); m = tube([(x, .10, 0) for x in X], [.34, .42, .40, .46, .42, .44, .40, .43, .34], 9, flat=.52); T.add(wob(m, g, .02, 7), T.st('mud#4e4c3c')); n = 8; sheaves(T, np.linspace(-.9, .9, n), g.normal(-.06, .05, n), g.uniform(.75, 1.2, n), .17, .10); n = 54; x = g.uniform(-1, 1, n); T.add(blades(np.column_stack([x, np.full(n, .10), g.uniform(-.22, .22, n)]), (0, 1, .05), g, n, 1.15, .046, 2, .08), T.st(DEAD)); n = 34; T.add(blades(np.column_stack([g.uniform(-1, 1, n), np.full(n, .10), g.uniform(-.25, .25, n)]), (0, 1, .2), g, n, 1.35, .042, 2, .16), T.st(PALE))
    [T.pole((s, -.05, 0), (s + g.normal(0, .04), .98, .02), .042, .034, T.st(RIB), k=3) for s in (-.72, .74)]; T.rope([(-.72, .84, .02), (0, .58, .06), (.74, .82, .02)], .018, stuff=T.st('rope#7c7258'), n=4, k=3)
weed('v_punt_tuft', DEAD, '', n=54, h=.85, w=.042, r=.30, lean=.45)
@thing('v_punt_mat', tris=420, out=256)
def _(T):
    """Reed that has lain down in the water, and three leaves of last summer's lilies, brown as liver."""
    g = T.g; n = 46; a = .5; P = np.column_stack([g.normal(0, .42, n), g.uniform(.02, .07, n), g.normal(0, .30, n)]); T.add(blades(P, np.column_stack([np.full(n, math.cos(a)), np.full(n, .02), np.full(n, math.sin(a))]) + g.normal(0, .22, (n, 3)) * (1, .06, 1), g, n, .95, .034, 2, 0), T.st(PALE)); [T.add(put((lambda m: (m[0], m[1], None))(dome(.20, .02, 9, 1)), (x, .035, z), (g.normal(0, 4), 0, g.normal(0, 4))), T.st('leafs#5a4a36')) for x, z in ((-.35, .3), (.3, .36), (.05, -.42))]
def punt(T, at=(0, 0, 0), L=5., w=.98, h=.36, yaw=0., rot=(0, 0, 0), k=1., st=None, bone=None, thwarts=2, deck=True, stoved=False, cut=None, own=None):
    """The boat of this country: flat below, square at both ends, tarred when it was new. cut: (from, to) in shares of its length, if only a piece of it is left."""
    g = T.g; m = T.mark() if hasattr(T, 'mark') else len(T.P); a, b, c = own or (T.st(BOARD), T.st('board#4d4a3f'), T.st(RIB)); z0, z1 = cut or (0, 1); t = np.linspace(z0, z1, 6); u = np.abs(t - .5) * 2; Y = np.interp(u, [0, .5, .78, 1], [0, 0, .06, .30]) * (h / .36); W = np.interp(u, [0, .5, .78, 1], [1, .98, .90, .64]) * w / 2; H = h + np.interp(u, [0, .7, 1], [0, .02, .14]); z = (t - .5) * L; add = lambda x, s: T.add(x, s, bone=bone)
    S = lambda i, q=1., up=0.: [(-W[i] * q, H[i], z[i]), (-W[i] * .80 * q, Y[i] + up, z[i]), (W[i] * .80 * q, Y[i] + up, z[i]), (W[i] * q, H[i], z[i])]; O = np.array([p for i in range(6) for p in S(i)]); I = np.array([p for i in range(6) for p in S(i, .955, .035)]); F = grid(None, 3, 5); F = F if normals(O, F)[5][1] < 0 else F[:, ::-1]; N = np.delete(F, [14, 15], 0) if stoved else F
    add((O, N, None), a); add((I, N[:, ::-1], None), b)
    for i in ([0] if not cut or z0 == 0 else []) + ([5] if not cut or z1 == 1 else []): V = np.array(S(i, 1.)); f = np.array([(0, 1, 2), (0, 2, 3)]); add((np.vstack([V, V]), np.vstack([f, f[:, ::-1] + 4]), None), a)
    for s in (-1, 1): add(tube([(s * W[i], H[i] + .005, z[i]) for i in range(6)], .034, 4), c)
    for i in ([0] if not cut or z0 == 0 else []) + ([5] if not cut or z1 == 1 else []): add(slab((0, H[i] - .03, z[i]), (W[i] * 2.1, .07, .10)), c)
    if deck and z0 == 0: add(slab((0, H[1] - .01, (z[0] + z[1]) / 2), (W[1] * 1.7, .03, abs(z[1] - z[0]) * .95), (4, 0, 0)), a)
    for q in np.linspace(.30, .74, thwarts) if not cut else (): add(slab((0, h * .62, (q - .5) * L), (w * .92, .04, .20)), a)
    for q in (.22, .42, .60, .80): (not cut or z0 < q < z1) and add(slab((0, .035, (q - .5) * L), (w * .78, .03, .07)), c)
    R = turn((0, yaw, 0)) @ turn(rot)
    for p in T.P[m:]: p['V'] = (p['V'] * k) @ R.T + V3(*at)
    return lambda x, y, z_: R @ (V3(x, y, z_) * k) + V3(*at)
def chalk(T, p, n, r=.16, tally=3, st='lime#e6e2d2'):
    """A number in a chalk circle: on everything in this country that somebody has counted."""
    n = unit(n); u = unit(np.cross([0, 1, .02] if abs(n[1]) < .9 else [0, 0, 1.], n)); v = np.cross(n, u); p = V3(*p) + n * .012; C = [p + (u * math.cos(a) + v * math.sin(a)) * r for a in np.linspace(0, TAU, 10)]; T.add(tube(C, .012, 3), T.st(st)); [T.add(tube([p + u * x * r - v * r * .5, p + u * (x + .06) * r + v * r * .5], .011, 3), T.st(st)) for x in np.linspace(-.4, .4, tally)]
def eeltrap(T, at, d, L=1.1, r=.22, st=WICK, hoops=3):
    """A basket one can swim into. at: its mouth, d: where it narrows to."""
    d = unit(d); R = towards([0, 1, 0], d); P = [(r * 1.08, 0), (r * .92, .07 * L), (r, .30 * L), (r * .84, .58 * L), (r * .40, .84 * L), (r * .30, L)]; V, F, U = lathe(P, 11); a = np.arctan2(V[:, 0], V[:, 2]); V = V * np.column_stack([1 + .035 * np.cos(a * 11), a * 0 + 1, 1 + .035 * np.cos(a * 11)]); T.add((V @ R.T + V3(*at), F, None), T.st(st)); [T.add((lambda m: (m[0] @ R.T + V3(*at), m[1], None))(tube(ring((0, y * L, 0), q * r, 10), .018, 4)), T.st('wicker#5c5038')) for y, q in ((.0, 1.10), (.30, 1.03), (.60, .84))[:hoops]]; T.add((lambda m: (m[0] @ R.T + V3(*at), m[1], None))(put(dome(r * .95, .02, 10, 1), (0, .10 * L, 0), (180, 0, 0))), T.st('pit'))
def hand_(T, p, d, k=1., stuff='skin#9aa296'):
    """A hand that nobody comes with."""
    d = unit(d); s = unit(np.cross(d, UP + V3(.1, 0, .1))); p = V3(*p); T.add(tube([p - d * .42 * k, p - d * .2 * k, p], np.array([.055, .042, .032]) * k, 6), T.st(stuff)); T.add(lump(V3(.045, .055, .032) * k, T.g, p + d * .04 * k, .08, 1), T.st(stuff)); [T.add(tube([p + (d * .08 + s * x) * k, p + (d * .13 + s * x * 1.25 - UP * .012) * k, p + (d * .175 + s * x * 1.3 - UP * .045) * k], np.array([.014, .012, .007]) * k, 4), T.st(stuff)) for x in (-.036, -.012, .012, .036)]
def eel(T, P, r=.034, st='slime#2c3026', bone=None): n = (len(P) - 1) * 3 + 1; T.add(tube(spline([V3(*p) for p in P], 3), np.interp(np.linspace(0, 1, n), [0, .06, .2, .7, 1], [.55, 1, 1.1, .8, .12]) * r, 6), T.st(st) if hasattr(T, 'st') else st, bone=bone)
def drowned(T, at, yaw=0., k=1., sit=True, coat='wool#3c4240', skin='skin#8f988c'):
    """Somebody who has been waiting in the wet for a while."""
    m = T.mark(); g = T.g; C, S = T.st(coat), T.st(skin); T.add(tube([(0, .34, -.05), (0, .62, -.06), (.02, .92, .02), (.03, 1.02, .06)], [.17, .19, .20, .09], 9, flat=.75), C); T.add(lump((.085, .115, .10), g, (.05, 1.13, .13), .06, 1), S); T.add(put(dome(.20, .03, 10, 1), (.05, 1.17, .12), (20, 0, -8)), T.st('cloth#2c2a26')); T.add(put(dome(.115, .13, 9, 2), (.05, 1.18, .12), (20, 0, -8)), T.st('cloth#2c2a26'))
    for s in (-1, 1): T.add(tube(spline([(s * .10, .38, .02), (s * .15, .46, .46), (s * .15, .10, .60), (s * .14, .04, .74)], 2), [.10, .095, .08, .075, .065, .06, .05], 6), C); T.add(tube(spline([(s * .20, .88, .02), (s * .27, .62, .16), (s * .12, .48, .40)], 2), [.075, .07, .06, .055, .04], 6), C); T.add(lump((.045, .035, .055), g, (s * .11, .47, .43), .1, 1), S)
    T.spot((.05, 1.10, .22), .05, (.02, .02, .02), 1, .6); T.spot((0, .7, .12), .16, GORE_, .7, .5, (0, .35, .2)); return T.shift(m, at, (0, yaw, 0), k)

# ------------------------------------------------------------------------------------------------ the great thing, and what stands in the rooms
@thing('v_punt_great', great=True, light='#f0e0a0')
def _(T):
    """The Ferry Willow. The water was up there once, one night, and eleven punts have been lying in its crown ever since. Nobody has asked whether they are empty."""
    g = T.g; b = 'bark#46433a'; T.st(b); limb(T, [(0, -.2, 0), (.25, 1.2, .05), (-.05, 2.6, -.05), (.10, 3.9, .05)], .92, .58, T.st(b), 13, 4, .09); T.add(rough((.1, 4.0, .05), (.86, .62, .80), g, 1, .24), T.st(b))
    for i in range(8): a = i / 8 * TAU + g.uniform(-.2, .2); c = V3(math.cos(a), 0, math.sin(a)); limb(T, [c * .55 + UP * .75, c * 1.05 + UP * .30, c * 1.75 + V3(-c[2], 0, c[0]) * g.normal(0, .3) + UP * -.05], .26, .07, T.st(b), 6, 2)
    for i in range(9):
        a = i / 9 * TAU + g.uniform(-.2, .2); c = V3(math.cos(a), 0, math.sin(a)); L = g.uniform(2.6, 3.8); P = limb(T, [V3(.1, 4.0, .05) + c * .4, V3(.1, 4.7, .05) + c * L * .38, V3(.1, 5.6, .05) + c * L * .72 + UP * g.uniform(-.2, .5), V3(.1, 6.1 + g.uniform(0, 1.3), .05) + c * L], .24, .045, T.st(b), 6, 3)
        for j in (4, 6, 8, 9): e = P[min(j, len(P) - 1)]; q = unit(c * g.uniform(.2, 1) + UP * g.uniform(.3, 1) + g.normal(0, .45, 3)); limb(T, [e, e + q * .7, e + q * g.uniform(1.1, 1.9) + UP * .1], .060, .008, T.st('bark#54503f'), 4, 2)
        k = 14; T.add(blades(P[g.integers(5, len(P), k)] + g.normal(0, .15, (k, 3)), (0, -1, 0), g, k, g.uniform(.9, 1.9), .030, 2, .15), T.st(DARK))
    for i in range(11):
        a = i * 2.399 + .4; r = (1.0, 2.2, 2.6, 1.5, 2.4, .3, 2.3, 1.6, 2.6, .8, 2.0)[i]; y = (4.9, 5.2, 4.8, 6.1, 5.7, 6.3, 6.4, 6.9, 6.1, 7.3, 6.9)[i]; tilt = [(12, 0, 24), (170, 0, 14), (-18, 0, -38), (8, 0, 190), (24, 0, 12), (-64, 0, 10), (6, 0, -30), (-30, 0, 160), (66, 0, 0), (-14, 0, 22), (10, 0, 120)][i]
        f = punt(T, (math.cos(a) * r, y, math.sin(a) * r), 3.7, .95, .36, g.uniform(0, 360), tilt, 1., thwarts=1, deck=i % 2 == 0, stoved=i in (3, 7)); i in (1, 3, 7) and chalk(T, f(0, -.005, .5), f(0, -1, .5) - f(0, 0, .5), .24, 2 + i % 3)
        if i in (0, 2, 6): hand_(T, f(.55, .30, -.4), V3(math.cos(a), -1.2, math.sin(a)), 1.15)
    T.rope([(1.2, 5.6, 1.6), (1.35, 3.6, 1.9), (1.3, 1.6, 1.85)], .024, stuff=T.st('rope#6c6450'), n=5, k=3); hang(T, (1.3, 1.25, 1.85), 1.7); T.spot((.3, 1.5, .8), .5, (.35, .36, .30), .5, .8); T.r['web'] = 60
@thing('v_punt_pipe', tris=2500, out=512)
def _(T):
    """A decoy pipe: hoops of willow with a net over them, wide enough for a man where it begins, and at its end not wide enough for a duck. Something followed the ducks in."""
    g = T.g; n = 8; H = []; L = T.st('pole#6a6250'); N_ = T.st('rope#8e8468')
    for i in range(n): t = i / (n - 1); z = 2.2 - 4.4 * t; r = 1.15 * (1 - t) ** .9 + .26; x = .8 * t * t; A = np.linspace(-.12, math.pi + .12, 10); P = np.array([(x + math.cos(a) * r, max(-.05, math.sin(a) * r * 1.35), z) for a in A]); H.append(P); T.add(tube(P, .034 if i else .05, 5), L)
    H = np.array(H)
    for j in range(1, 9): T.add(tube([p[j] for p in H], .009, 3), N_)
    for i in range(n - 1):
        for j in range(0, 9): T.add(tube([H[i][j], H[i + 1][j + 1]], .007, 3), N_) if (i + j) % 2 else T.add(tube([H[i][j + 1], H[i + 1][j]], .007, 3), N_)
    c = H[-1].mean(0); T.add(wob(tube([c + (-.25, .0, .55), c + (-.10, .05, .1), c + (.02, 0, -.35)], [.13, .30, .10], 8), g, .06), T.st('wool#3a403e')); T.add(lump((.10, .13, .11), g, c + (-.3, .10, .75), .06, 1), T.st('skin#8f988c')); hand_(T, c + (-.2, .55, .5), (-.1, .9, .5), .95); T.spot(c + (-.1, .1, .1), .3, GORE_, .9, .3, c + (-.3, 0, .9)); n = 60; x = g.choice([-1, 1], n) * g.uniform(1.2, 1.7, n); reed(T, x, g.uniform(-1.6, 2.2, n), g.uniform(.9, 1.7, n), DEAD); duck(T, (-.35, .06, 2.0), 20, 1.0); duck(T, (.45, .06, 1.5), -30, .95)
def duck(T, at=(0, 0, 0), yaw=0., k=1., head='#3a4a3e', body='#7c7462', bone=None):
    """A wooden duck: paint on it once, a ring to tie it by, and its eye is a nail."""
    m = T.mark(); g = T.g; T.add(put(tube([(0, .10, -.24), (0, .10, -.16), (0, .10, .02), (0, .12, .15), (0, .14, .21)], [.03, .10, .125, .10, .04], 8), (0, 0, 0)), T.st('board' + body)); T.add(tube([(0, .16, .13), (0, .27, .17), (0, .31, .20)], [.055, .045, .055], 6), T.st('board' + head)); T.add(lump((.052, .055, .075), g, (0, .32, .21), .04, 1), T.st('board' + head)); T.add(tube([(0, .31, .27), (0, .30, .36)], [.035, .022], 5, flat=.45), T.st('horn#a08a4c')); T.add(blades(np.array([(0, .13, -.22)]), (0, .5, -1), g, 4, .14, .04), T.st('board' + body)); [T.spot((s * .048, .335, .235), .012, (.6, .58, .5), 1, .3) for s in (-1, 1)]; return T.shift(m, at, (0, yaw, 0), k)
@thing('v_punt_traps', tris=2500, out=512)
def _(T):
    """Eel traps, stacked as high as one can reach. Whoever sorts them was not finished with this one."""
    g = T.g
    for x, y, z, a, d in ((-1.0, .24, .2, 1.0, .0), (-.45, .24, .35, 1.15, .1), (.12, .24, .3, 1.1, -.1), (.68, .24, .25, 1.0, .05), (-.75, .63, .1, 1.05, -.1), (-.2, .64, .2, 1.1, .1), (.38, .63, .15, 1.0, 0), (-.45, 1.02, .05, 1.0, .1), (.1, 1.03, .1, 1.05, -.1), (-.18, 1.40, .0, .95, 0)): eeltrap(T, (x, y, z + .45), (d + .1, .02, -1), a, .225, WICK if g.uniform() < .6 else 'wicker#73684a', 2)
    eeltrap(T, (1.15, .05, .55), (-.15, 1, -.25), 1.25, .27, 'wicker#9a8a60', 3); hand_(T, (.14, 1.05, .82), (.1, -.35, 1), 1.1); [eel(T, P) for P in ([(-.45, .28, .9), (-.45, .16, 1.15), (-.25, .05, 1.35), (-.5, .04, 1.6)], [(.7, .26, .75), (.75, .1, 1.0), (1.0, .04, 1.2), (.85, .04, 1.45)], [(-.18, 1.42, .5), (-.2, 1.2, .62), (-.12, .95, .72)])]; T.spot((.14, .9, .9), .16, GORE_, .9, .3, (.15, .1, 1.0)); reed(T, g.uniform(-1.4, 1.4, 40), g.uniform(-.9, -.5, 40), g.uniform(1.0, 1.9, 40), DEAD)
@thing('v_punt_ferry', tris=2500, out=512, light='#f0e0a0')
def _(T):
    """The ferryman, in his punt, at his post. One rings, and he does not turn round."""
    g = T.g; f = punt(T, (0, -.02, 0), 4.6, 1.0, .38, 90, (0, 0, 2)); drowned(T, f(0, .05, -.7), 78, 1.05); T.pole((1.7, -.1, -.62), (1.62, 2.55, -.66), .075, .06, T.st(RIB), k=4); T.add(slab((1.64, 2.42, -.45), (.09, .09, .62)), T.st(RIB)); hang(T, (1.64, 1.98, -.18), 1.25); T.coil((1.68, .75, -.64), (0, 1, 0), .085, 3, .022, stuff=T.st('rope#7c7258'), n=8); T.rope([(1.68, .72, -.6), (1.5, .3, -.3), tuple(f(0, .42, 2.2))], .018, stuff=T.st('rope#7c7258'), n=4, k=3); T.pole(tuple(f(.35, .1, .9)), tuple(f(1.0, 2.9, -.4)), .030, .024, T.st('pole#77705c'), k=4); chalk(T, f(.485, .2, -1.2), f(1, -.1, -1.2) - f(0, 0, -1.2), .12, 3)
    for x, z in ((.2, .1), (.35, -.1)): duck(T, tuple(f(x - .25, .04, 1.0 + z)), 40 + x * 200, .9)
    n = 40; reed(T, g.uniform(-2.2, 1.2, n), g.uniform(-.95, -.62, n), g.uniform(.9, 1.8, n), DEAD)
@thing('v_punt_hull', tris=900, out=384)
def _(T):
    """Drawn up, turned over and counted. What is under it has been counted too."""
    g = T.g; [T.add(slab((0, -.02, z), (1.25, .30, .16)), T.st(RIB)) for z in (-.9, .9)]; f = punt(T, (0, .72, 0), 3.5, .98, .40, 0, (0, 0, 180 + g.normal(0, 2)), thwarts=1, deck=False); chalk(T, f(.0, -.005, .55), (0, 1, 0), .22, 4); [T.spot(f(g.uniform(-.3, .3), 0, z), .20, (.055, .070, .040), .8, .9) for z in (-1.2, -.3, 1.2)]; T.add(tube([(.42, .16, .5), (.62, .05, .75), (.66, .03, .95)], [.045, .04, .03], 6), T.st('skin#8f988c')); T.add(lump((.05, .03, .07), g, (.67, .03, 1.02), .1, 1), T.st('skin#8f988c')); T.spot((.6, .04, .8), .16, GORE_, .8, .3)
@thing('v_punt_bell', tris=2300, out=512)
def _(T):
    """The fog bell, on three poles over a landing. It was to be rung until everybody was home, and somebody has tied himself to the rope so as not to stop."""
    g = T.g; W_ = T.st('board#7d7868'); [T.add(plank((-1.05, .22, z), (1.05, .22, z), .27, .05, g, (0, 1, 0), .05), W_) for z in np.arange(-.9, 1.0, .30)]; [T.pole((x, -.2, z), (x, .20, z), .07, .07, T.st(RIB), k=2) for x in (-.9, .9) for z in (-.8, .8)]; top = V3(0, 3.35, -.15)
    for x, z in ((-1.05, -.75), (1.0, -.85), (.05, .95)): T.pole((x, .1, z), tuple(top + (x * -.12, .15, z * -.12)), .075, .055, T.st('pole#5c5646'), k=4)
    T.coil(top, (0, 1, 0), .13, 4, .026, stuff=T.st('rope#7c7258'), n=9); m = lathe([(.001, .50), (.10, .49), (.17, .42), (.21, .22), (.27, .06), (.34, .0), (.31, .0), (.20, .16), (.001, .36)], 14); T.add(put(m, (0, 2.42, -.15), (6, 0, 4)), T.st('bronze#5e7466')); T.rope([(0, 3.2, -.15), (0, 2.9, -.15)], .03, stuff=T.st('rope#7c7258'), n=5, k=1); T.add(lump((.06, .10, .06), g, (.02, 2.36, -.13), .05, 1), T.st('blackiron')); T.rope([(.02, 2.3, -.13), (.06, 1.9, .05), (.05, 1.52, .20)], .018, stuff=T.st('rope#8e8468'), n=4, k=2); m = T.mark(); drowned(T, (0, .20, .10), 8, 1.05, coat='wool#4a4436')
    T.add(tube(spline([(.16, 1.12, .20), (.20, 1.38, .28), (.06, 1.58, .22)], 2), [.075, .06, .055, .045, .035], 6), T.st('wool#4a4436')); T.coil((.06, 1.55, .21), (0, 1, 0), .05, 3, .016, stuff=T.st('rope#8e8468'), n=7); chalk(T, (.0, 2.62, .11), (0, .12, 1), .10, 3)

# ------------------------------------------------------------------------------------------------ small things
@thing('v_punt_ducks', tris=900, out=384, brk=['wood', 12, {'fill': ['flies']}])
def _(T):
    """Wooden ducks on their line. They all look the same way, and it changes."""
    T.sort = 'small'; [duck(T, *q) for q in (((-.28, -.01, .05), 15, 1.25, '#2f4436', '#7c7462'), ((.24, -.01, .20), -12, 1.15, '#4a3a2c', '#8a7c5e'), ((.06, -.01, -.30), 4, 1.3, '#2f4436', '#6c685a'))]; T.rope([(-.3, .03, .3), (0, .02, .5), (.25, .03, .45)], .012, stuff=T.st('rope#7c7258'), n=4, k=2)
@thing('v_punt_creel', tris=900, out=384, brk=['straw', 11, {'fill': ['maggots']}])
def _(T):
    """One eel trap, upright, and full: it leans because they are all on one side."""
    g = T.g; eeltrap(T, (0, 0, 0), (.10, 1, .02), 1.05, .30, WICK, 3); [eel(T, P, .036) for P in ([(.05, .9, .1), (.24, .98, .24), (.42, .70, .30), (.40, .42, .36)], [(.02, 1.0, 0), (-.16, 1.12, .12), (-.28, .92, .22), (-.24, .7, .3)], [(.26, .04, .3), (.45, .03, .5), (.3, .03, .7), (.5, .03, .85)])]
@thing('v_punt_moor', tris=700, out=384, brk=['wood', 11, {'along': 'y'}])
def _(T):
    """A mooring post, worn thin by the rope in one place. The rope is new."""
    g = T.g; T.add(wob(tube([(0, -.1, 0), (0, .35, 0), (.01, .55, 0), (.02, .75, 0), (.02, 1.02, 0)], [.17, .155, .115, .15, .16], 9), g, .01, 9), T.st('beam#5c5646')); T.add(put(dome(.165, .03, 9, 1), (.02, 1.01, 0)), T.st('oak#6e6650')); T.coil((.01, .55, 0), (0, 1, 0), .13, 4, .026, stuff=T.st('rope#a09470'), n=9); T.rope([(.13, .52, 0), (.35, .2, .2), (.55, .03, .5), (.3, .02, .75), (.0, .02, .62)], .024, stuff=T.st('rope#a09470'), n=5, k=3); chalk(T, (.02, .84, .155), (0, 0, 1), .09, 2); T.spot((0, .1, 0), .3, (.055, .070, .040), .8, .9, (0, .3, 0))
@thing('v_punt_pail', tris=800, out=384, brk=['wood', 11, {'fill': ['maggots'], 'along': 'y'}])
def _(T):
    """A pail of eels. Two more beside it that were not quick enough."""
    g = T.g; P = [(.19, 0), (.24, .20), (.28, .42), (.25, .42), (.22, .30)]; T.add(lathe(P, 12), T.st('board#7a7460')); [T.add(tube(ring((0, y, 0), r, 12), .014, 4), T.st('rust')) for y, r in ((.08, .215), (.33, .27))]; T.add(put(dome(.24, .02, 11, 1), (0, .32, 0)), T.st('water#2a302a')); [eel(T, [(math.cos(a) * .15, .33, math.sin(a) * .15), (math.cos(a + .8) * .12, .42 + q, math.sin(a + .8) * .12), (math.cos(a + 1.6) * .20, .40, math.sin(a + 1.6) * .20), (math.cos(a + 2) * .33, .30 - q, math.sin(a + 2) * .33)], .030, 'slime#30342a') for a, q in ((.3, .05), (2.0, .10), (3.8, .02), (5.2, .07))]; [eel(T, [(x, .04, z), (x + .15, .03, z + .1), (x + .2, .03, z + .28), (x + .05, .03, z + .4)], .032) for x, z in ((.35, .1), (-.55, .15))]; T.spot((.3, 0, .2), .2, GORE_, .6, .3)

# ------------------------------------------------------------------------------------------------ light, and the way up
lamp('v_punt_lamp_a', 'lantern', '#f0e0a0', '4a463a', on='stand', foot='hook', high=1.75, size=1.25)
@make
def v_punt_lamp_b():
    """A lantern that went down with somebody and has not gone out."""
    T = lamp_('v_punt_lamp_b', 'lantern', '#dfe8a8', '3c4238', on='floor', size=1.35, many=1); g = T.g; m = 20; T.shift(0, (0, .03, 0), (0, 0, 24)); q = g.uniform(0, TAU, m); T.add(blades(np.column_stack([np.cos(q) * .3, np.full(m, 0), np.sin(q) * .3]), (0, 1, 0), g, m, .55, .03, 2, .3), T.st(DEAD)); return T
stair('v_punt_stair', 'planks', '7d7868 454036 5a5a50', litter='blood', extra=lambda T, *_: (
    [T.pole((s * 1.98, .0, 1.5), (s * 2.02, 1.25, 1.45), .05, .04, T.st('pole#5c5646'), k=3) for s in (-1, 1)], [T.pole((s * 1.98, 1.2, -1.5), (s * 2.02, 2.75, -1.55), .05, .04, T.st('pole#5c5646'), k=3) for s in (-1, 1)], [T.rope([(s * 2.0, 1.15, 1.45), (s * 2.0, 1.60, 0), (s * 2.0, 2.65, -1.52)], .022, stuff=T.st('rope#7c7258'), n=4, k=3) for s in (-1, 1)],
    [T.add(blades(np.column_stack([s * T.g.uniform(2.05, 2.35, 26), (lambda z: np.clip((1.9 - z) * .5, 0, 2) - .1)(q := T.g.uniform(-1.9, 1.9, 26)), q]), (0, 1, 0), T.g, 26, 1.0, .036, 2, .1), T.st(DEAD)) for s in (-1, 1)]))

# ------------------------------------------------------------------------------------------------ those who live in it
SEDGE, SEDGE2, SEDGE3, WATERSKIN = ((.235, .190, .085), .92), ((.120, .098, .046), .92), ((.40, .345, .19), .92), (.270, .300, .265)
def flat(q):
    """A beast wants its colours in one row, a body takes (colour, roughness) too: this takes both."""
    return lambda x: q.stuff((*x[0], *x[1:]) if isinstance(x, tuple) and isinstance(x[0], tuple) else x)
def spikes_(T, st, P, D, l, w, bone, droop=.05, seg=2): P = np.atleast_2d(P); T.add(backed(*blades(P, D, T.g, len(P), l, w, seg, droop)), st, bone=bone)
@make
def v_punt_reedman():
    """The reed man: somebody bound himself into a sheaf so as not to be found, and was not. Cut him through and there are two."""
    def more(T, at, q):
        g = T.g; k = q.k; a, b, c = (q.stuff(x) for x in (SEDGE, SEDGE2, SEDGE3)); H = at['head'] + V3(0, .02, 0)
        for n, st, r, l, w, y in ((26, b, .10, .85, .030, .02), (34, a, .13, .72, .028, -.06), (16, c, .15, .55, .024, -.10)): t = g.uniform(0, TAU, n); P = H + np.column_stack([np.cos(t) * r, np.full(n, y), np.sin(t) * r]) * k; spikes_(T, st, P, np.column_stack([np.cos(t) * .16, np.ones(n), np.sin(t) * .16]) + g.normal(0, .05, (n, 3)), l * k, w * k, 'head')
        for n, st, y, r, l, bone in ((30, a, 1.50, .17, .66, 'chest'), (26, b, 1.22, .15, .66, 'spine'), (30, a, 1.02, .16, .80, 'hips'), (14, c, 1.30, .18, .60, 'chest')): t = g.uniform(0, TAU, n); P = np.array([q(math.cos(x) * r * .9, y, math.sin(x) * r * .75) for x in t]); spikes_(T, st, P, np.column_stack([np.cos(t) * .28, -np.ones(n), np.sin(t) * .28]), l * k, .030 * k, bone, .0)
        for s in 'LR':
            for u, v, n in (('arm', 'fore', 12), ('fore', 'hand', 14)): A, B = at[u + s], at[v + s]; d = unit(B - A); P = A + (B - A) * g.uniform(.0, .7, n)[:, None] + g.normal(0, .035 * k, (n, 3)); spikes_(T, a if g.uniform() < .6 else c, P, d + g.normal(0, .14, (n, 3)), .50 * k, .026 * k, u + s, .02)
        for y, r, bone in ((1.54, .125, 'neck'), (1.08, .165, 'spine')): p = q(0, y, 0); T.coil(p, UP, r * k, 3, .012 * k, bone=bone, stuff='cord', n=11)
        for x in (-.034, .034): T.add(lump(.013 * k, g, q.p(x, .005, .10), 0, 1), q.stuff(((.85, .88, .80), .2)), bone='head')
    return QB.body('v_punt_reedman', tall=2.20, wide=.80, gaunt=.95, bulk=.6, lean=4, neck=1.3, arm=1.26, leg=1.08, head='gape', skin=WATERSKIN, wears=[('loin', SEDGE2)], claws=.03, blood=.35, extra=more, tilt=(4, 10, -12))
@make
def v_punt_crawler():
    """The fen crawler: long, flat, and the bank is on his back. One moors at him."""
    def more(T, at, q):
        g = T.g; s = q.s; sod = flat(q)(((.075, .068, .040), .95)); a, c = flat(q)(SEDGE), flat(q)(SEDGE3)
        for p, n, b in q.places('back', 15): p = V3(*p); T.add(lump(V3(.17, .075, .15) * s, g, p + V3(0, .02, 0) * s, .30, 1), sod, bone=b); m = 11; spikes_(T, a if g.uniform() < .7 else c, p + g.normal(0, .06, (m, 3)) * (1, 0, 1) * s + V3(0, .05, 0) * s, unit(V3(*n) * .4 + UP) + g.normal(0, .16, (m, 3)), g.uniform(.35, .62) * s, .022 * s, b)
    return QT.beast('v_punt_crawler', 'quad', like='lizard', size=1.75, hide='mud', tone=(.95, 1.02, .92), long=1.22, bulk=1.12, eyes='cold', tail='club', grows=[('moss', 'flanks', 7, 1.2), ('barnacle', 'neck', 6)], blood=.35, extra=more, gape=.45)
@make
def v_punt_poleman():
    """The poleman, who has stood in his punt for so long that they have grown together. It stands up behind him like a pulpit."""
    def more(T, at, q):
        k = q.k; g = T.g; c = at['chest'] + V3(0, -.10, -.27) * k; own = tuple(q.stuff(x) for x in (((.205, .195, .160), .92), ((.075, .070, .055), .94), ((.085, .076, .060), .9))); f = punt(T, tuple(c), 4.7, .98, .34, 0, (-90, 0, 0), k, bone='chest', cut=(.43, 1.), own=own, deck=False)          # its end over his head, its broken side at his knees; hollow towards us
        n = 16; X = np.linspace(-.40, .40, n); spikes_(T, own[0], np.array([f(x, .02 + .3 * abs(x), -.33 * 1) for x in X]), np.array([f(0, 0, -1.) - f(0, 0, 0)] * n) / k + g.normal(0, .12, (n, 3)), .30 * k, .06 * k, 'chest', 0)                                            # splintered
        for z in (.35, 1.0, 1.55): [T.add(tube([f(x * .30, .03, z), f(x * .16, .16, z - .05), q(x * .12, 1.40 - .25 * (1.55 - z), -.05)], np.array([.045, .035, .05]) * k, 5), q.stuff(((.20, .10, .085), .5)), bone='chest') for x in (-1, 1)]
        t = g.uniform(-.4, .4, 18); spikes_(T, q.stuff(SEDGE2), np.array([f(x, .34, 2.1) for x in t]), np.array([(0, -1, .25)] * 18), .55 * k, .03 * k, 'chest', .1); p = f(0, .30, 2.05); T.add(tube([p, p + V3(0, -.10, .10) * k], .008 * k, 4), 'rust', bone='chest'); QB_lantern(T, q, p + V3(0, -.24, .12) * k, .85 * k, 'chest')
    return QB.body('v_punt_poleman', tall=2.15, wide=1.18, deep=1.12, bulk=1.45, gaunt=.35, belly=.35, hump=.45, lean=12, arm=1.16, head=('fat+hat'), skin=WATERSKIN, wears=[('breeches', ((.055, .060, .052), .9)), ('coat', ((.085, .090, .075), .9)), ('greaves', 'hide'), 'cord'], R=('oar', ((.20, .185, .145), .9)), swell='shoulderR', blood=.5, extra=more)
def QB_lantern(T, q, p, k, bone):
    """A light that hangs where it will be seen from far away."""
    ir = 'blackiron'; [T.add(put(lathe([(.001, y - .02), (r, y - .015), (r, y + .015), (.001, y + .03)], 7), p, (0, 0, 0), k), ir, bone=bone) for y, r in ((-.13, .085), (.12, .075))]; [T.add(tube([p + V3(math.cos(a) * .075, -.13, math.sin(a) * .075) * k, p + V3(math.cos(a) * .065, .12, math.sin(a) * .065) * k], .008 * k, 3), ir, bone=bone) for a in np.arange(5) / 5 * TAU]; T.add(lump(V3(.050, .075, .050) * k, T.g, p, .04, 1), q.stuff(((.95, .85, .50), .5)), bone=bone); T.r['glow'] = ((.95, .85, .50), .42, 1.5); T.add(tube([p + V3(0, .13, 0) * k, p + V3(0, .20, 0) * k], [.03 * k, .01 * k], 5), ir, bone=bone)
@make
def v_punt_trap():
    """The trap man: an eel trap as high as a door, on the bare legs of whoever swam in. He wants it on you."""
    def more(T, at, q):
        k = q.k; g = T.g; w, w2, core = q.stuff(((.250, .195, .105), .92)), q.stuff(((.115, .090, .052), .92)), 'pit'; prof = [(.60, .50), (.45, .60), (.43, .85), (.40, 1.15), (.41, 1.40), (.33, 1.66), (.19, 1.88), (.14, 2.05), (.21, 2.20)]; bn = lambda y: 'hips' if y < 1.0 else 'spine' if y < 1.3 else 'chest'; R = np.array([p[0] for p in prof]); Y = np.array([p[1] for p in prof])
        def W(V): y = np.asarray(V)[:, 1] / k; a, b = sst(.85, 1.1, y), sst(1.2, 1.45, y); return a, b
        n = 22
        for i in range(n):
            a = i / n * TAU; P = np.array([(math.sin(a + .10 * y) * r, y, math.cos(a + .10 * y) * r) for r, y in prof]) * k; T.add(tube(P, .017 * k, 3), w if i % 3 else w2, bone='chest')
        for y in (.51, .62, .80, .98, 1.16, 1.34, 1.52, 1.70, 1.90, 2.06, 2.19): r = np.interp(y, Y, R) + .008; T.add(tube([(math.sin(a) * r * k, (y + .010 * math.sin(a * 3 + y * 9)) * k, math.cos(a) * r * k) for a in np.linspace(0, TAU, 17)], (.018 if y not in (.51, 2.19) else .034) * k, 4), w2 if y in (.51, 2.19, 1.34) else w, bone='chest')
        T.add((lambda m: (m[0] * k, m[1], None))(lathe([(r * .86, y) for r, y in prof[1:-1]], 12)), core, bone='chest'); fl = q.stuff((WATERSKIN, .5))
        for x, y in ((-.18, 1.38), (.16, 1.22)): c = V3(x, y, .36) * k; T.add(tube([c - V3(0, .02, .10) * k, c + V3(.0, 0, .06) * k, c + V3(.02, -.03, .13) * k], np.array([.036, .032, .036]) * k, 6), fl, bone='chest'); [T.add(tube([c + V3(.02 + u, -.03, .13) * k, c + V3(.02 + u * 1.5, -.06, .20) * k, c + V3(.02 + u * 1.5, -.13, .22) * k], np.array([.013, .011, .007]) * k, 4), fl, bone='chest') for u in (-.03, 0, .03)]
        e = q.stuff(((.050, .056, .042), .25)); [eel(T, [V3(math.sin(a) * r, y, math.cos(a) * r) * k for a, r, y in L], .036 * k, e, 'chest') for L in ([(.3, .15, 2.18), (.5, .30, 2.26), (.7, .40, 2.02), (.9, .42, 1.70), (.7, .47, 1.45)], [(2.4, .15, 2.18), (2.6, .30, 2.22), (2.8, .36, 1.95)], [(-.6, .44, .56), (-.5, .52, .40), (-.8, .50, .22), (-.6, .58, .08)], [(1.4, .42, .58), (1.5, .52, .34), (1.3, .56, .14)], [(4.2, .42, .56), (4.1, .50, .30)])]
        for a in (-.35, .30): T.add(lump(.026 * k, g, V3(math.sin(a) * .30, 1.62, math.cos(a) * .30) * k, 0, 1), q.stuff(((.90, .92, .80), .2)), bone='chest')
    return QB.body('v_punt_trap', tall=1.85, wide=.80, gaunt=.95, bulk=.6, arms='', head='none', skin=WATERSKIN, wears=[('loin', ((.06, .06, .05), .9))], blood=.4, lean=2, extra=more, feet='bare', height=2.35)
@make
def v_punt_boomer():
    """The boomer: beak straight up, and so it is a reed among reeds. It has a sack at its throat for one note."""
    def more(T, at, q):
        g = T.g; k = q.k; a, b, c = q.stuff(((.200, .135, .062), .85)), q.stuff(((.070, .048, .028), .85)), q.stuff(((.40, .32, .18), .85)); N = at['neck']; H = at['head']; sack = q.stuff(((.42, .235, .145), .42))
        T.add(wob(put(lathe([(.001, -.30), (.11, -.27), (.19, -.14), (.21, .0), (.17, .15), (.08, .26), (.001, .30)], 13), (0, 0, 0), (16, 0, 0), k), g, .02, 6)[:2] + (None,), sack, at=tuple(N + V3(0, .06, .17) * k), bone='neck'); [T.add(tube([N + V3(x, .24, .26) * k, N + V3(x * 1.7, .06, .385) * k, N + V3(x * 1.2, -.14, .33) * k], np.array([.006, .010, .005]) * k, 4), q.stuff(((.25, .05, .045), .4)), bone='neck') for x in (-.09, -.03, .035, .095)]
        for y, r, n, l, bone in ((1.60, .10, 16, .30, 'neck'), (1.50, .19, 22, .40, 'chest'), (1.36, .21, 22, .42, 'chest'), (1.20, .20, 22, .44, 'spine'), (1.04, .20, 20, .50, 'hips')):
            t = g.uniform(.7, TAU - .7, n) if y > 1.4 else g.uniform(0, TAU, n); P = np.array([q(math.sin(x) * r * .92, y, math.cos(x) * r * .72) for x in t]); st = [a, b, c]; [spikes_(T, st[j], P[j::3], np.column_stack([np.sin(t), -np.full(n, 1.5), np.cos(t)])[j::3], l * k, .058 * k, bone, .0) for j in range(3)]
        for s in 'LR':
            X = -1 if s == 'R' else 1
            for u, v, m, l in (('arm', 'fore', 8, .50), ('fore', 'hand', 11, .74)):
                A, B = at[u + s], at[v + s]
                for i in range(m): p = A + (B - A) * (i + .3) / m; spikes_(T, (a, b, c)[i % 3], p, V3(X * .12, -1, -.55), (l * (.7 + .5 * i / m)) * k, .062 * k, u + s, .0)
        n = 14; t = g.uniform(-1, 1, n); spikes_(T, b, H + np.column_stack([t * .05, np.full(n, .02), np.full(n, -.07)]) * k, np.column_stack([t * .4, np.full(n, .1), np.full(n, -1)]), .30 * k, .04 * k, 'head', .3)
    return QB.body('v_punt_boomer', tall=2.02, wide=.94, deep=1.15, gaunt=.55, bulk=.8, belly=.45, breast=0, hump=.30, lean=10, neck=1.65, arm=1.05, leg=1.05, tilt=(-58, 4, 0), head=('heron', ((.215, .165, .080), .7)), skin=((.215, .200, .110), .7), claws=.05, blood=.3, extra=more)
@make
def v_punt_trident():
    """The Fen Trident. Three necks in three channels pass for three animals; under them is one, no bigger than a cow, and it has not eaten since the punts went up into the willow."""
    def more(T, at, q):
        g = T.g; s = q.s; sod = flat(q)(((.075, .068, .040), .95)); a, c = flat(q)(SEDGE), flat(q)(SEDGE3)
        for m, (who, st, h) in enumerate((('bird', ((.235, .215, .150), .6), .40), ('boar', ((.150, .165, .115), .45), .36))):
            L = [at[f'lash{m + 1}{x}'] for x in 'abcd'] + [T.tips[f'lash{m + 1}d']]; C = Clay(.0088 * s); hide = flat(q)(st); r = np.array([.150, .115, .088, .080, .090]) * s; b = [f'lash{m + 1}{x}' for x in 'abcd']
            for i in range(4): C.cap(L[i], L[i + 1], r[i], r[i + 1], .03 * s, 1, b[i]); [C.egg(L[i] + (L[i + 1] - L[i]) * t, np.full(3, np.interp(i + t, range(5), r) * 1.10), None, .010 * s, 1, b[i]) for t in (.25, .7)]
            d = unit(L[4] - L[3]); d = unit(V3(d[0], min(d[1], -.05) * .4 + .12, d[2])); q2 = q.head_; p = QT.head_(q, C, L[4], d, h * s, who, False, .8, b[3], b[3]); q.skin(C, 1700, hide, soft=.02 * s, tag=f'neck{m}'); QT.face_up(q, p, False, 1.6); q.head_ = q2
            for i in (0, 1, 2): n = 9; P = L[i] + (L[i + 1] - L[i]) * g.uniform(0, 1, n)[:, None] + UP * r[i] * .8; spikes_(T, c if i % 2 else a, P, UP * .6 - (L[i + 1] - L[i]) * .4 + g.normal(0, .2, (n, 3)), .34 * s, .022 * s, b[i], .2)
        # what they all belong to: a back like a ridge, every rib, and the bank it has been lying under
        C = Clay(.0098 * s); C.egg(V3(0, .26, -.30) * s, V3(.34, .25, .56) * s, None, .05 * s, 1, 'hips'); [C.cap(V3(0, .50, -.30 - .11 * i) * s, V3(0, .47, -.38 - .11 * i) * s, .040 * s, .030 * s, .02 * s, 1, 'hips') for i in range(5)]
        for x in (-1, 1): [C.path([V3(0, .46, -.10 - .13 * i) * s, V3(x * .26, .40, -.08 - .13 * i) * s, V3(x * .355, .20, -.05 - .13 * i) * s], np.array([.022, .028, .022]) * s, .012 * s, 1, 'hips') for i in range(5)]; C.path([V3(x * .24, .30, .06) * s, V3(x * .50, .36, .16) * s, V3(x * .60, .02, .34) * s], np.array([.11, .070, .055]) * s, .03 * s, 1, 'hips'); [C.cap(V3(x * .60, .03, .34) * s, V3(x * .60 + j * .10, .0, .52) * s, .034 * s, .012 * s, .01 * s, 1, 'hips') for j in (-1, 0, 1)]; C.path([V3(x * .22, .28, -.66) * s, V3(x * .50, .34, -.62) * s, V3(x * .58, .02, -.50) * s], np.array([.12, .075, .055]) * s, .03 * s, 1, 'hips')
        q.skin(C, 2400, flat(q)(((.165, .170, .125), .5)), soft=.02 * s, tag='trunk')
        for _ in range(14): x, z = g.uniform(-.24, .24), g.uniform(-.80, -.05); p = V3(x, .47 - 1.6 * x * x, z) * s; T.add(lump(V3(.085, .035, .075) * s, g, p, .30, 1), sod, bone='hips'); n = 8; spikes_(T, a if g.uniform() < .7 else c, p + g.normal(0, .035, (n, 3)) * (1, 0, 1) * s, UP + g.normal(0, .2, (n, 3)), g.uniform(.22, .42) * s, .013 * s, 'hips')
    return QT.beast('v_punt_trident', 'rooted', like='worm', size=2.15, hide='wet', tone=(1.35, 1.45, 1.05), head='eel', lashes=2, tall=1.0, thick=.95, headsize=1.15, eyes='cold', guardian=True, blood=.55, grows=[('barnacle', 'flanks', 8, 1.3), ('tuft', 'flanks', 10, 1.2)], extra=more, gape=.8, tris=3300)
