"""The Widow's Canopy: everything of it. Silk the colour of an old pearl over trunks black as plums, up and up; whoever is wrapped here has kept his face. She has buried eleven husbands and kept every one."""
from atelier import *
from flesh import *
import quickbody as QB, quickbeast as QT
from quickground import ground
from quickplace import wall, post, stub, beyond, small, weed
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
V3 = lambda *p: np.array(p, float)
STUFFS = dict(silk_sheet=(OWN + 'linen_c.webp', 1.1, (1.00, .95, .86), .52, 0), silk_thread=((.60, .565, .50), 1, one, .42, 0), silk_lace=(OWN + 'linen_c.webp', .30, (1.12, 1.06, .95), .60, 0), silk_old=(OWN + 'linen_c.webp', .9, (.60, .53, .52), .74, 0), silk_plum=(OWN + 'wool_c.webp', .62, (.60, .22, .52), .80, 0), silk_dark=(OWN + 'wool_c.webp', .62, (.24, .12, .23), .84, 0),
    silk_bark=(TEX + 'bark_3_c.webp', 1.0, (.42, .34, .43), .88, 0), silk_twig=((.075, .055, .075), 1, one, .85, 0), silk_soil=(TEX + 'dirt_2_c.webp', 1.0, (.34, .27, .33), .95, 0), silk_lit=((1., .66, .30), 1, one, .6, 0), silk_egg=((.86, .50, 1.), 1, one, .35, 0), silk_leaf=((.165, .062, .130), 1, one, .80, 0), silk_face=(OWN + 'ivory_c.webp', .7, (.86, .80, .74), .46, 0),
    silk_steel=((.34, .33, .35), 1, one, .42, .5), silk_jet=((.030, .018, .030), 1, one, .25, 0), silk_meat=((.30, .055, .050), 1, one, .38, 0), silk_wood=(P2 + 'adzed_beam_c.webp', .9, (.46, .32, .38), .72, 0)) if 'TEX' in globals() else {}
BLACK, GORE_, PLUM_, LIT_ = (.006, .005, .008), (.16, .014, .014), (.13, .035, .11), (1., .62, .26)

# ------------------------------------------------------------------------------------------------ what one goes on: dark wood and plum leaves, and over it a road of silk that somebody has laid
ground('silk_a', 'roots', '#130e14 #2c2029 #3b2c36 #4a3a48', many=11, thick=15, fine=.6, mossy=.1, leaves=.35, over='feathers', much=.16, overc='#8f897f', across=3.8)
ground('silk_b', 'leaves', '#140d15 #4a2042 #371630 #241a28', big=9, shape='willow', rot=.5, twigs=.8, many=1.2, bare=.2, sat=.5, across=3.4)
ground('silk_c', 'grass', '#6f675f #958c80 #bcb2a2 #6a4a62', long=42, tufts=.15, bare=0, flowers=0, lie=1., light=.95, relief=.7, across=3.6)

# ------------------------------------------------------------------------------------------------ threads, webs, cocoons, wrapped trunks
def shrink(T, k):
    """The whole of it k times as large: drawn as large as one likes, then made to fit under the top of the picture."""
    for p in T.P: p['V'] = np.asarray(p['V'], float) * k; p.get('fine') and p.update(fine=(p['fine'][0] * k, p['fine'][1]))
    T.spots = [[*(np.array(q[:6], float) * k).tolist(), q[6] * k, *q[7:]] for q in T.spots]; return T
def threads(T, L, st='silk_thread', bone=None): return T.add(many(L)[:2] + (None,), st, bone=bone) if L else None
def web(T, c, X, Y, R, n=11, rings=6, r=.017, hole=.12, st='silk_thread', torn=.10, sag=.15, bone=None, belly=0., both=False):
    """An orb web between things: c its middle, X and Y its plane, R how far (a number, or how far that way round). belly: how it bellies out."""
    g = T.g; X, Y = unit(X), unit(Y); N = np.cross(X, Y); A = (np.arange(n) + g.uniform(-.25, .25, n)) / n * TAU; l = np.array([R(a) for a in A]) if callable(R) else R * g.uniform(.88, 1.06, n); c = np.asarray(c, float); q = lambda i, t: c + (X * math.cos(A[i]) + Y * math.sin(A[i])) * l[i] * t + N * belly * (1 - t * t); L = [tube([q(i, 0), q(i, .5), q(i, 1)], [r, r * 1.1, r * 1.7], 3, False) for i in range(n)]
    for k in range(rings):
        t = hole + (.96 - hole) * (k + .5) / rings
        for i in range(n):
            if g.uniform() < torn: continue
            a, b = q(i, t + g.normal(0, .010)), q((i + 1) % n, t + g.normal(0, .010)); m = (a + b) / 2; L.append(tube([a, m + (c - m) * sag * g.uniform(.5, 1.3), b], r * .80, 3, False))
    threads(T, L, st, bone); return q
def sheet(T, P, nu, st='silk_sheet', bone=None, holes=0, sag=0., ruck=.02, seed=1, fringe=0.):
    """A cloth of silk through rows of points (from above downwards), with rucks along it, holes, and a hem that has torn to threads."""
    g = T.g; P = [spline(np.array(p, float), 3) if len(p) > 2 else np.array(p, float) for p in P]; t = np.linspace(0, 1, nu + 1); R = [np.column_stack([np.interp(t, np.linspace(0, 1, len(p)), p[:, i]) for i in range(3)]) for p in P]; V = np.concatenate(R); nv = len(R) - 1; F = grid(None, nu, nv); V = V + np.column_stack([nz(V * [3, .5, 3], 1.7, seed + i, 2) * ruck for i in range(3)]) - UP * sag
    if holes: c = V[F].mean(1); F = F[~np.any([np.linalg.norm((c - V[g.integers(nu, len(V) - nu)]) * [1, .55, 1], axis=1) < g.uniform(.10, .26) for _ in range(holes)], 0)]
    T.add(backed(V, F), st, bone=bone)
    if fringe: threads(T, [tube([p, p - UP * l * .5 + g.normal(0, .02, 3), p - UP * l + g.normal(0, .04, 3)], [.016, .011, .004], 3) for p in R[-1][::1] for l in [fringe * g.uniform(.4, 1.3)]], bone=bone)
    return V, F
def bole(T, c=(0, 0, 0), R=.5, H=5., seed=1, lean=(0, 0), flare=.7, top=.78, roots=5, nu=13, nv=12, bands=3, st='silk_bark', dark=4.4, cover='silk_sheet'):
    """A trunk, black, wrapped here and there as one bandages a leg. Gives back how thick it is at an angle and a height."""
    g = np.random.default_rng(seed); w = [(i / roots * TAU + g.uniform(-.3, .3), g.uniform(.6, 1.2)) for i in range(roots)]; bend = g.normal(0, .10, 2) * R * 2; ph = g.uniform(0, 6)
    def at(a, y, more=0.):
        a, y = np.broadcast_arrays(np.asarray(a, float), np.asarray(y, float)); q = y / H; r = R * (top + (1 - top) * np.exp(-y / (H * .4))) * (1 + .10 * np.cos(3 * a + ph + y * .5) + .06 * np.cos(7 * a + y * 1.1)); r = r + R * flare * sum(np.clip(np.cos(a - b), 0, 1) ** 9 * k for b, k in w) * np.exp(-y / (R * 1.1)) + more; return np.stack([c[0] + lean[0] * y + bend[0] * np.sin(q * 3.) + np.sin(a) * r, c[1] + y - .06, c[2] + lean[1] * y + bend[1] * np.sin(q * 2.6) + np.cos(a) * r], -1)
    A = np.arange(nu) / nu * TAU; Y = np.linspace(0, 1, nv + 1) ** 1.25 * H; a, y = np.meshgrid(A, Y); V = at(a, y).reshape(-1, 3); V += np.column_stack([nz(V * [2, .3, 2], 1.4, seed + i, 2) * .05 * R * 2 for i in range(3)]) * [1, 0, 1]; i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]); m = len(V); V = np.vstack([V, V[-nu:].mean(0)]); F = np.vstack([F, [(nv * nu + k, nv * nu + (k + 1) % nu, m) for k in range(nu)]]); T.add((V, F, None), st)
    for b in range(bands):
        y0 = H * (b + g.uniform(.10, .35)) / bands; y1 = y0 + H / bands * g.uniform(.45, .85); sl = g.uniform(-.5, .5) * R * 2; f = g.uniform(0, 6); n = 4; rows = []
        for k in range(n + 1): u = k / n; e = np.sin(A * 3 + f + 5 * u) * .05 + sl * np.sin(A + f) * .5; rows.append(at(A, np.clip(y0 + (y1 - y0) * u + e, .1, H), .018 + .030 * math.sin(math.pi * u) + .012 * (k % 2)))
        v = np.concatenate(rows); i, j = np.meshgrid(np.arange(n), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); T.add((v, np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]), None), cover)
        q = np.linspace(0, TAU * 1.6, 15); threads(T, [tube(at(q + f, np.clip(y1 + (q / TAU) * .20 - .1, .1, H), .012), .014, 3, False)])
    for e in np.arange(dark, H + .5, .7): T.spot(V3(c[0] + lean[0] * e, c[1] + e, c[2] + lean[1] * e), R * 2.4, BLACK, min(.9, .12 + .25 * (e - dark)), .95)
    T.spot(V3(c[0], c[1] - .1, c[2]), R * 1.8, (.045, .032, .044), .5, .95); return at
def cocoon(T, c, h=1.75, r=.30, seed=1, tris=620, face=True, head=1., yaw=0., lean=(0, 0), bone=None, st='silk_sheet', arms=True, down=False, cell=.020, foot=.55, coil=5):
    """Somebody, wrapped from head to foot; his face has come through the silk as through a wet cloth. down: hangs with his head downwards."""
    g = np.random.default_rng(seed); C = Clay(cell); k = h / 1.75; tw = g.normal(0, .05, 2)
    C.path([V3(0, .06, .02), V3(tw[0], .45, 0), V3(-tw[0], .92, .0), V3(tw[1] * .5, 1.28, -.02), V3(0, 1.50, .0)], V3(r * foot, r * .78, r * .94, r * 1.05, r * .52), .06, n=2); [C.egg(V3(s * r * .74, 1.33 + s * tw[1], -.02), V3(.13, .13, .13), None, .07) for s in (-1, 1)]; [C.egg(V3(s * .08, .52 + .04 * s, .13), .10, None, .07) for s in (-1, 1)]; C.egg(V3(0, .04, .16), V3(.13, .08, .16), None, .06)
    if arms: C.path([V3(-r * .8, 1.22, .10), V3(-.10, 1.02, r * .86), V3(.12, 1.16, r * .90)], V3(.075, .068, .072), .03); C.path([V3(r * .8, 1.20, .10), V3(.12, .94, r * .90), V3(-.08, 1.08, r * .98)], V3(.075, .068, .072), .03)
    H = V3(tw[0], 1.62, .02); C.egg(H, V3(.125, .165, .145) * head, None, .05)
    if face: R_ = turn((g.uniform(-22, -4), g.normal(0, 12), g.normal(0, 8))); f = lambda x, y, z: H + R_ @ (V3(x, y, z) * head); [C.egg(f(s * .048, .025, .150), V3(.034, .027, .035) * head, None, .014, -1) for s in (-1, 1)]; C.egg(f(0, -.095, .118), V3(.036, .056, .05) * head, None, .014, -1); C.path([f(0, .05, .135), f(0, -.012, .166)], V3(.014, .020) * head, .012, n=1); C.path([f(-.07, .062, .118), f(0, .055, .136), f(.07, .062, .118)], .016 * head, .012)
    rough = lambda V, N: .0075 * np.abs(np.sin(V[:, 1] * 21 + np.arctan2(V[:, 0], V[:, 2]) * 2 + nz(V, 2., seed) * 2.5)) + .012 * nz(V * [1, .6, 1], 5, seed, 2); V, F, N = C.skin(rough); v, f_ = fewer(V, F, tris, np.clip((V[:, 1] - 1.45) * 4, 0, 1) * (V[:, 2] > .02) * .9 if face else None); M = turn((0, 0, 180)) if down else np.eye(3); M = turn((lean[0], yaw, lean[1])) @ M; o = V3(0, 1.80 if down else 0, 0); pl = lambda P: (np.asarray(P, float) @ (turn((0, 0, 180)) if down else np.eye(3)).T + o) * k @ turn((lean[0], yaw, lean[1])).T + np.asarray(c, float)
    T.add((pl(v), f_, None), st, bone=bone, fine=(pl(V), N @ M.T))
    if face: [T.spot(pl(f(s * .048, .022, .125)), .030 * head * k, (.05, .03, .04), .8, .8) for s in (-1, 1)]; T.spot(pl(f(0, -.095, .112)), .038 * head * k, (.05, .02, .03), .85, .8); T.spot(pl(f(0, -.13, .12)), .05 * k, GORE_, .55, .5, pl(f(0, -.40, .16)))
    for i in range(coil): y = .25 + 1.15 * (i + .5) / max(1, coil); a = g.uniform(-14, 14); R0 = np.interp(y, [.06, .45, .92, 1.28, 1.5], [r * foot, r * .80, r * .97, r * 1.12, r * .7]) + .018; q = np.linspace(0, TAU, 11); P = np.column_stack([np.sin(q) * R0 * 1.02, y + np.sin(q + i) * math.tan(math.radians(a)) * R0, np.cos(q) * R0]); threads(T, [tube(pl(P), .011 * k, 3, False)], bone=bone)
    return pl
def eggs(T, c, n=7, r=.12, spread_=.22, st='silk_egg', seed=1, bone=None, tris=1):
    """A clutch: what is in them moves."""
    g = np.random.default_rng(seed); c = np.asarray(c, float); out = []
    for i in range(n): a = i * 2.4; d = spread_ * math.sqrt(i / max(1, n)); q = r * g.uniform(.72, 1.2); p = c + V3(math.sin(a) * d, q * .8 + (.6 * r if i < n * .3 else 0), math.cos(a) * d); T.add(lump((q * .82, q, q * .82), g, p, .04, tris), st, bone=bone); T.spot(p - UP * q * .8, q * .8, (.20, .06, .22), .7, .5); T.spot(p + V3(g.normal(0, .3), .3, .8) * q * .8, q * .28, (.10, .02, .12), .75, .4); out.append(p)
    return out
def bough(T, P, r, st='silk_bark', n=6, bone=None): g = T.g; P = spline([V3(*p) for p in P], 3); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)), n, shape=lambda a, i: 1 + .13 * math.sin(a * 2 + i * 1.3)), st, bone=bone); return P
def twig(T, a, d, l, r, n=3, st='silk_twig', bone=None):
    g = T.g; d = unit(d); b = a + d * l; P = spline([a, (a + b) / 2 + g.normal(0, .08, 3) * l, b], 2); T.add(tube(P, np.linspace(r, r * .15, len(P)), 4), st, bone=bone)
    for i in range(n): p = P[1 + i % (len(P) - 1)]; e = unit(d + g.normal(0, .7, 3)); T.add(tube([p, p + e * l * .22, p + e * l * .42 + UP * .02], [r * .45, r * .3, r * .06], 3), st, bone=bone)
def leafs(T, P, l=.12, st='silk_leaf', bone=None):
    g = T.g; V, F, k = [], [], 0
    for p in P: d = unit(g.normal(0, 1, 3)); n = unit(np.cross(d, g.normal(0, 1, 3))); s = np.cross(n, d) * l * .22; e = l * g.uniform(.7, 1.3); p = np.asarray(p, float); V += [p, p + d * e * .45 + s, p + d * e * .45 - s, p + d * e - UP * .02]; F += [(k, k + 1, k + 2), (k + 1, k + 3, k + 2)]; k += 4
    T.add(backed(np.array(V), np.array(F)), st, bone=bone)
def band(T, c, d, r, w, st='silk_thread', bone=None): R = towards(UP, d); T.add(tube([np.asarray(c, float) + R @ V3(math.sin(a) * r, .3 * w * math.sin(a * 2), math.cos(a) * r) for a in np.linspace(0, TAU, 9)], w, 4, False), st, bone=bone)
box_ = lambda w, h: (lambda a: min(w / max(1e-3, abs(math.cos(a))), h / max(1e-3, abs(math.sin(a)))))

# ------------------------------------------------------------------------------------------------ walls: what one sees through, what one does not, and who is in it
R_ = dict(out=512, S=1024, web=80, light=1.06, relief=1.)
@make
def v_silk_wall_a():
    """Two trunks, and between them the best room: a web as large as a gate, with a man in the middle of it. One sees the deep through it."""
    T = Thing('v_silk_wall_a', 3, blood=.12, **R_); g = T.g; bole(T, (-1.86, 0, -.30), .46, 5.6, 5, (.02, 0), bands=3); bole(T, (1.90, 0, -.34), .40, 5.3, 9, (-.03, 0), bands=3, roots=4); c = V3(.05, 2.55, -.18); web(T, c, (1, 0, 0), UP, box_(1.62, 2.4), 13, 7, .019, belly=.10)
    cocoon(T, (.02, 1.72, .02), 1.45, .27, 21, 520, down=False, lean=(4, 6), coil=4); threads(T, [tube([V3(.05, 3.1, .02), V3(-.1, 4.3, -.1), V3(-.5, 5.2, -.25)], .016, 3), tube([V3(.05, 3.05, .02), V3(.6, 4.2, -.1), V3(1.5, 5.0, -.3)], .016, 3)]); bough(T, [(-1.7, 4.4, -.3), (-.6, 5.0, -.35), (.6, 4.8, -.3), (1.8, 4.5, -.3)], V3(.16, .12, .10, .14)); T.spot(c + V3(0, -.9, .2), .16, GORE_, .7, .4, c + V3(.02, -1.6, .2)); return T
@make
def v_silk_wall_b():
    """A curtain, drawn. Three stand behind it who were not asked to."""
    T = Thing('v_silk_wall_b', 7, blood=.15, **R_); g = T.g; bole(T, (-2.05, 0, -.38), .34, 5.3, 15, bands=2, roots=4); bole(T, (2.05, 0, -.40), .36, 5.5, 19, bands=2, roots=4); X = np.linspace(-2.2, 2.2, 5)
    f = lambda y, d, w=.10: [V3(x, y + .22 * abs(math.sin(x * 1.5)) * (y > 4), d + w * math.sin(x * 3.3 + 1)) for x in X]; V, F = sheet(T, [f(4.75, -.28, .05), f(3.8, -.20, .10), f(2.9, -.12, .15), f(2.0, -.06, .17), f(1.1, -.02, .20), f(.3, .06, .22), f(-.04, .16, .22)], 30, ruck=.07, seed=3)
    for x, h, s, l in ((-1.20, 1.80, 31, 4), (.06, 1.95, 37, -5), (1.24, 1.66, 41, 3)): cocoon(T, (x, .02, -.02), h, .30, s, 430, arms=True, coil=0, lean=(0, l), cell=.024)
    bough(T, [(-2.2, 4.75, -.3), (-.7, 5.02, -.34), (.9, 4.90, -.32), (2.2, 4.70, -.3)], V3(.14, .12, .12, .14)); threads(T, [tube([V3(x, 4.9, -.22), V3(x + g.normal(0, .15), 3.6, .02), V3(x + g.normal(0, .3), 2.2 + g.uniform(-.8, .6), .10)], .014, 3) for x in np.linspace(-1.9, 1.9, 9)]); [T.spot((x, .0, .3), .5, (.10, .05, .09), .6, .9) for x in (-1.6, 0, 1.6)]; T.spot((.1, 1.4, .3), .10, GORE_, .8, .4, (.14, .4, .32)); return T
@make
def v_silk_wall_c():
    """One old trunk, broad as a cupboard, with a door in it. Somebody is at home; all the eggs are."""
    T = Thing('v_silk_wall_c', 11, blood=.10, **R_); g = T.g; at_ = bole(T, (-.30, 0, -.75), 1.05, 5.4, 25, (.02, .0), flare=.45, roots=7, nu=20, nv=14, bands=3); bole(T, (1.95, 0, -.35), .30, 5.2, 27, (-.02, 0), bands=2, roots=4)
    c = V3(-.25, 1.55, .20); T.add(put(lump((.52, .95, .16), g, (0, 0, 0), .03, 2), c), 'pit'); A = np.linspace(0, TAU, 19); T.add(tube([c + V3(math.sin(a) * .56, math.cos(a) * 1.0, .08) for a in A], [.10 + .025 * math.sin(i * 2.1) for i in range(19)], 6, False), 'silk_sheet'); eggs(T, c + V3(0, -.80, .10), 6, .15, .28, seed=5); eggs(T, c + V3(.05, -.35, .02), 4, .12, .20, seed=9); web(T, c + V3(0, .1, .14), (1, 0, 0), UP, lambda a: .50 + .42 * abs(math.sin(a)), 9, 4, .012, torn=.35)
    web(T, (1.15, 3.2, -.20), (1, 0, -.1), UP, box_(.72, 1.7), 11, 6, .016, torn=.2); [twig(T, V3(-1.1, y, -.3), (-.6, .5, .5), .9, .05, 4) for y in (3.2, 4.1)]; leafs(T, [V3(-1.5 + g.normal(0, .3), 3.9 + g.normal(0, .5), .1 + g.normal(0, .2)) for _ in range(14)]); T.lights = [(*(c + V3(0, -.5, .35)), 1.5, .55)]; return T
@make
def v_silk_post():
    """A trunk that goes up out of the light. The higher, the more is hung on it."""
    T = Thing('v_silk_post', 13, blood=.08, **R_); g = T.g; bole(T, (0, 0, 0), .50, 6.0, 31, (.01, .01), bands=4, nu=14, nv=14); cocoon(T, (.28, 3.0, .52), 1.10, .27, 51, 380, down=True, lean=(-6, 8), coil=3, cell=.022); threads(T, [tube([V3(.24, 4.1, .5), V3(.1, 4.7, .4), V3(0, 5.2, .3)], .018, 3)]); twig(T, V3(-.3, 4.2, .2), (-.8, .5, .4), 1.1, .06, 5); twig(T, V3(.3, 3.7, -.2), (.8, .5, -.2), 1.0, .05, 4); leafs(T, [V3(-.9 + g.normal(0, .3), 4.7 + g.normal(0, .25), .5 + g.normal(0, .3)) for _ in range(12)]); return T
@make
def v_silk_stub():
    """Broken off at a man's height, and bandaged. It did not help."""
    T = Thing('v_silk_stub', 17, blood=.10, **{**R_, 'out': 384}); g = T.g; at_ = bole(T, (0, 0, 0), .50, 1.7, 33, (.03, .02), flare=.8, top=.95, bands=1, nu=16, nv=7, dark=9); [T.add(tube([at_(a, 1.55, -.10), at_(a, 1.75, -.12), at_(a, 1.62 + h, -.14)], [.11, .08, .01], 4), 'silk_wood') for a, h in zip(np.arange(9) / 9 * TAU, g.uniform(.2, .75, 9))]; web(T, (.50, .62, .50), (1, 0, -1), (-.35, 1, -.35), .62, 9, 4, .012, torn=.3, belly=-.08); threads(T, [tube([at_(.78 + s * .5, 1.35), V3(.50 + s * .30, .80, .50 - s * .30), V3(.62 + s * .55, 0, .62 - s * .55)], .016, 3) for s in (-1, 0, 1)]); eggs(T, (.55, 0, .45), 4, .10, .16, seed=3); return T
@make
def v_silk_far():
    """What the whole of it is spun between: trunks as wide as houses that come up out of the deep, and go on. On the far one hangs a town."""
    T = Thing('v_silk_far', 19, out=512, S=1024, web=30, light=.95, relief=1., blood=0); g = T.g; A0 = bole(T, (0, 0, 0), 2.2, 26, 41, (.01, 0), flare=.8, roots=7, nu=16, nv=16, bands=5, dark=19); A1 = bole(T, (8.6, 0, -3.5), 1.5, 24, 43, (-.02, 0), flare=.8, roots=5, nu=13, nv=14, bands=4, dark=18)
    web(T, (4.6, 13.0, -1.8), (1, 0, -.4), UP, box_(3.4, 5.6), 12, 7, .085, belly=.5); [cocoon(T, p, h, .36, s, 160, face=False, arms=False, down=True, coil=0, cell=.05) for p, h, s in (((-2.4, 11, 1.8), 3.2, 3), ((2.2, 9., 2.2), 2.6, 5), ((3.4, 15, -.8), 3.0, 7), ((-1.6, 15.5, 2.4), 2.4, 9))]; [threads(T, [tube([V3(*p) + UP * h * .90, V3(p[0] * .9, p[1] + h + 1, p[2] * .9), V3(p[0] * .3, p[1] + h + 5, p[2] * .3)], .06, 3)]) for p, h in (((-2.4, 11, 1.8), 3.2), ((2.2, 9., 2.2), 2.6), ((3.4, 15, -.8), 3.0), ((-1.6, 15.5, 2.4), 2.4))]
    [bough(T, [(0, y, 0), (s * 3, y + 1.2, 1), (s * 5.5, y + 1.0, 1.6)], V3(.7, .4, .1)) for y, s in ((16.5, -1), (12., -1), (19, 1))]; [T.add(lump((.20, .30, .20), g, A(a, y, .04), 0, 1), 'silk_lit') for A, a, y in ((A0, .3, 8.2), (A0, -.4, 9.4), (A0, .1, 13.4), (A0, .9, 11.6), (A1, 0, 11), (A1, .4, 12.6))]; T.spot((0, 0, 0), 5.0, (.02, .012, .02), .9, .95, (0, 1.5, 0)); T.spot((8.6, 0, -3.5), 4, (.02, .012, .02), .9, .95, (8.6, 1.5, -3.5)); return T

# ------------------------------------------------------------------------------------------------ the way up
@make
def v_silk_stair():
    """Boughs lashed one above the other; down their middle lies a train as a bride drags behind her, and it is still wet. Ropes of silk to hold on to: they hold on as well. Four wide, four deep, two up."""
    T = Thing('v_silk_stair', 91, out=512, S=1024, web=80, blood=.12, light=1.08, relief=1.); g = T.g
    P = [(2.0, -.10)] + [q for k in range(8) for q in ((2 - .5 * k - (.02 if k else 0), .25 * (k + 1) - .03), (2 - .5 * (k + 1), .25 * (k + 1) - .01))] + [(-2.0, -.10)]; n = len(P); nu = 6; X = np.linspace(-1.98, 1.98, nu + 1); V = np.array([(x, y, z) for x in X for z, y in P]); F = [q for j in range(nu) for i in range(n - 1) for a in [j * n + i] for q in ((a, a + n, a + 1), (a + 1, a + n, a + n + 1))]
    for j, o in ((0, 1), (nu, -1)): b = len(V); V = np.vstack([V, [(X[j], -.10, z) for z, _ in P]]); F += [q[::o] for i in range(n - 1) for a, c in [(j * n + i, b + i)] for q in ((a, a + 1, c), (a + 1, c + 1, c))]
    T.add((V, np.array(F), None), 'silk_soil')
    for k in range(8):
        z, y = 2 - .5 * k - .13, .25 * (k + 1) - .12; T.add(tube([V3(-2.06 - g.uniform(0, .16), y, z + g.normal(0, .02)), V3(-.7, y + g.uniform(-.01, .02), z), V3(.7, y + g.uniform(-.01, .02), z), V3(2.06 + g.uniform(0, .16), y, z + g.normal(0, .02))], [.12, .14, .13, .12], 8, shape=lambda t, i: 1 + .06 * math.sin(t * 3 + i)), 'silk_bark'); T.add(tube([V3(-2.0, y + .02, z - .24), V3(0, y + .04, z - .23), V3(2.0, y + .02, z - .24)], [.10, .105, .10], 6), 'silk_bark')
        [band(T, (x, y, z), (1, 0, 0), .150, .030) for x in (-1.55 + g.normal(0, .08), 1.55 + g.normal(0, .08))]
    W = [];                                                                                         # the train: down over the edge of every step, narrow above, wide below
    for z, y in P[1:-1]: t = (z + 2) / 4; w = .62 + .42 * t; o = .10 * math.sin(z * 1.7); W.append([V3(o + x * w, y + .052 + .020 * math.sin(x * 9 + z * 5) + (.03 if abs(x) > .9 else 0), z + .035) for x in np.linspace(-1, 1, 5)])
    W.insert(0, [V3(.05 + x * 1.15, .03 + .02 * math.sin(x * 8), 2.28 + .10 * math.cos(x * 2.4)) for x in np.linspace(-1, 1, 5)]); sheet(T, W, 12, ruck=.018, seed=5)
    for s in (-1, 1):
        for k in (0, 3, 6): x, z, y = s * 1.86, 2 - .5 * k - .16, .25 * (k + 1); T.pole((x, y - .2, z), (x + s * .05, y + .98, z), .055, .042, 'silk_bark', n=5, k=3); band(T, (x + s * .04, y + .86, z), UP, .056, .034)
        P_ = [V3(s * 1.90, .25 * (k + 1) + .86 - (.16 if k % 3 == 1 else .12 if k % 3 == 2 else 0), 2 - .5 * k - .16) for k in range(7)]; T.rope([V3(s * 1.95, .1, 2.5)] + P_ + [V3(s * 1.90, 2.6, -1.9)], .034, stuff='silk_sheet', n=5, k=2)
        web(T, V3(s * 1.93, 1.05, .95), (0, .5, -1), UP, .50, 9, 4, .010, torn=.25)
    [T.spot((g.uniform(-.4, .4), .25 * (k + 1) + .05, 2 - .5 * k - .28), .11, GORE_, .7, .35, (g.uniform(-.4, .4), .25 * (k + 1) + .05, 2 - .5 * k - .1)) for k in (0, 1, 3, 6)]; leafs(T, [V3(g.uniform(-1.8, 1.8), .25 * (k + 1) + .04, 2 - .5 * k - g.uniform(.2, .45)) for k in range(8) for _ in range(5)], .13); return T

# ------------------------------------------------------------------------------------------------ her lamps
@make
def v_silk_lamp_a():
    """A bent bough, and on it a lamp of silk. Whoever is in it holds the candle."""
    T = Thing('v_silk_lamp_a', 92, out=384, S=768, web=80, blood=.05, light=1.12, relief=1.); g = T.g; bough(T, [(0, -.05, 0), (-.10, .8, .0), (-.06, 1.6, 0), (.12, 2.15, .06), (.44, 2.22, .16), (.56, 2.05, .20)], V3(.085, .060, .050, .040, .030, .016)); [bough(T, [(0, .12, 0), (math.sin(a) * .22, .10, math.cos(a) * .22), (math.sin(a) * .5, -.04, math.cos(a) * .5)], V3(.055, .040, .010), n=5) for a in (.4, 2.3, 4.3)]
    c = V3(.56, 1.52, .20); T.add(put(lathe([(.001, -.36), (.07, -.32), (.17, -.14), (.185, .04), (.13, .24), (.05, .36), (.022, .52)], 12), c), 'silk_lit'); [T.coil(c + UP * y, (0, 1, g.normal(0, .15)), r, 1.4, .012, stuff='silk_sheet', n=9) for y, r in ((-.22, .135), (-.06, .186), (.10, .182), (.25, .13))]; web(T, V3(.24, 1.85, .10), (1, 0, .3), UP, .30, 8, 3, .009, torn=.2)
    T.spot(c + V3(.02, .06, .17), .035, (.10, .02, .01), .95, .8, c + V3(.015, -.12, .17)); T.spot(c + V3(.02, .13, .15), .034, (.10, .02, .01), .95, .8); [T.spot(c + V3(s * .03, .03, .17), .012, (.10, .02, .01), .95, .8, c + V3(s * .10, -.04 + s * .05, .15)) for s in (-1, 1)]; threads(T, [tube([c - UP * .34, c - UP * .55 + V3(.02, 0, .01), c - UP * .8], [.014, .010, .004], 3)]); T.lights = [(*c, 1.3, .8)]; return T
@make
def v_silk_lamp_b():
    """A hand out of the wall holds three candles. One has to put them somewhere."""
    T = Thing('v_silk_lamp_b', 93, out=384, S=768, web=80, blood=.15, light=1.12, relief=1.); g = T.g; T.add(put(lump((.26, .32, .07), g, (0, 0, 0), .12, 2), (0, 0, .02)), 'silk_sheet'); web(T, (0, .02, .07), (1, 0, 0), UP, .42, 10, 4, .011); T.add(tube(spline([V3(0, -.08, .02), V3(.0, -.12, .24), V3(.02, -.02, .42)], 3), V3(.062, .055, .048, .044, .040, .038, .040), 7), 'silk_face'); T.coil((0, -.11, .20), (0, -.1, 1), .056, 3, .016, stuff='silk_sheet', n=8); [T.add(tube([V3(x, .0, .42), V3(x * 1.6, .06, .50), V3(x * 1.2, .13, .47)], [.015, .013, .006], 4), 'silk_face') for x in (-.05, -.018, .018, .05)]
    for x, h in ((-.075, .17), (.02, .25), (.10, .14)): p = V3(x, .06, .43); T.add(tube([p, p + UP * h], [.026, .021], 6), 'silk_face'); T.add(lump((.018, .046, .018), g, p + UP * (h + .04), 0, 1), 'silk_lit')
    T.spot((0, -.12, .30), .07, GORE_, .8, .4, (0, -.2, .1)); T.lights = [(.02, .34, .45, 1.1, .7)]; return T
@make
def v_silk_lamp_c():
    """A clutch that shines. What lies in it turns round when one goes by."""
    T = Thing('v_silk_lamp_c', 94, out=384, S=768, web=80, blood=0, light=1.10, relief=1.); g = T.g; T.add(lump((.50, .09, .46), g, (0, 0, 0), .2, 2), 'silk_sheet'); P = eggs(T, (0, .03, 0), 9, .145, .30, seed=7); L = []
    for i in range(12): a = i / 12 * TAU + g.uniform(-.2, .2); L.append(tube(spline([V3(math.sin(a) * .62, .0, math.cos(a) * .62), V3(math.sin(a) * .40, .22, math.cos(a) * .40), V3(math.sin(a + 1.2) * .12, .40, math.cos(a + 1.2) * .12)], 2), .012, 3))
    threads(T, L); T.lights = [(0, .35, 0, 1.0, .7)]; return T

# ------------------------------------------------------------------------------------------------ the nest
@make
def v_silk_great():
    """The nest: a bell of silk as high as a house front, hung from what is above. Lights go up and down in it, and what carries them has many elbows. She has left it open."""
    T = Thing('v_silk_great', 77, out=768, S=1536, web=60, blood=.12, light=1.08, relief=1.1); g = T.g; nu, nv = 52, 24; prof = np.array([(0.10, 3.05), (.5, 2.72), (1.2, 2.45), (2.4, 2.30), (3.6, 2.22), (4.8, 1.98), (5.9, 1.52), (6.9, .98), (7.8, .52), (8.7, .26), (9.6, .16)]); Y = np.linspace(.10, 9.6, nv + 1); A = np.arange(nu) / nu * TAU
    def at_(a, y): r = np.interp(y, prof[:, 0], prof[:, 1]); k = np.clip(1 - y / 9.6, 0, 1); r = r * (1 + (.035 + .085 * k ** 2) * np.sin(a * 13 + .9 * np.sin(y * .8)) + .05 * np.sin(a * 3 + y * .7)) + .06 * np.sin(y * 7 + a * 2) * k; return np.stack([np.sin(a) * r, np.broadcast_to(y, np.shape(a)) + .10 * np.sin(a * 5) * (y < .3), np.cos(a) * r * .94], -1)
    a, y = np.meshgrid(A, Y); V = at_(a, y).reshape(-1, 3); V += np.column_stack([nz(V, 1.3, 3 + i, 2) * .09 for i in range(3)]); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]); aw = np.angle(np.exp(1j * np.arctan2(V[:, 0], V[:, 2]))); gate = (np.abs(aw) < .50 * np.sqrt(np.clip(1 - (V[:, 1] / 3.5) ** 2, 0, 1))) & (V[:, 2] > 0); F = F[~gate[F].any(1)]; T.add((V, F, None), 'silk_sheet')
    # its mouth: a lip twisted out of a hundred threads, and what hangs from it
    lip = [at_(np.array(x), np.array(h)) for x, h in [(-.56, .1), (-.55, 1.0), (-.50, 2.0), (-.36, 2.9), (-.16, 3.45), (0, 3.58), (.16, 3.45), (.36, 2.9), (.50, 2.0), (.55, 1.0), (.56, .1)]]; T.rope([p + V3(0, 0, .06) for p in lip], .13, stuff='silk_thread', n=8, k=3); T.add(tube(spline([p + V3(0, .06, .13) for p in lip[1:-1]], 3), .055, 5), 'silk_plum'); threads(T, [tube([p, p - UP * l * .5 + V3(g.normal(0, .05), 0, .05), p - UP * l], [.022, .015, .004], 3) for p in spline(lip[2:-2], 3) for l in [g.uniform(.3, 1.1)]])
    # inside: dark, and a hearth of eggs
    T.add(put(lump((1.9, 3.3, 1.5), g, (0, 0, 0), .05, 2), (0, 1.4, -.35)), 'silk_dark'); eggs(T, (0, .02, 1.45), 12, .24, .80, seed=11); T.add(put(lump((.55, 1.0, .10), g, (0, 0, 0), .05, 2), (0, 1.95, 1.05)), 'silk_lit')
    # the lights that go up and down in it, and what carries them: shadows on silk
    for a, h, r in ((-1.05, 2.3, .42), (-.72, 4.55, .36), (.85, 1.9, .34), (.62, 4.0, .46), (1.45, 3.3, .40), (-1.75, 3.6, .40), (.05, 5.3, .36), (-.15, 4.4, .22), (2.4, 2.6, .4), (-2.6, 2.8, .4), (3.1, 4.2, .4)): p = at_(np.array(a), np.array(h)); T.spot(p, r * 1.5, (.85, .52, .26), .65, .6); T.spot(p, r * .72, LIT_, 1., .6)
    for a, h, k in ((-.62, 3.35, 1.), (.78, 2.95, .9), (1.2, 4.35, .8), (-1.35, 4.5, .85)):
        c = at_(np.array(a), np.array(h)); u = unit(V3(math.cos(a), 0, -math.sin(a))); q = lambda x, y_: c + u * x * k + UP * y_ * k; T.spot(q(0, .15), .16 * k, (.045, .018, .035), .95, .8, q(0, -.25)); T.spot(q(0, .42), .11 * k, (.045, .018, .035), .95, .8)
        for s in (-1, 1): [(T.spot(q(0, .12 - .16 * m), .035 * k, (.045, .018, .035), .92, .8, q(s * (.42 + .06 * m), .52 - .26 * m)), T.spot(q(s * (.42 + .06 * m), .52 - .26 * m), .030 * k, (.045, .018, .035), .92, .8, q(s * (.62 + .05 * m), -.10 - .28 * m))) for m in range(3)]
    for h, w in ((1.3, .05), (2.9, .06), (4.6, .07), (6.1, .06), (7.3, .05)): Q = [at_(np.array(x), np.array(h + .12 * math.sin(x * 2 + h))) * [1.02, 1, 1.02] for x in np.linspace(.62, TAU - .62, 34)] if h < 3.4 else [at_(np.array(x), np.array(h + .12 * math.sin(x * 2 + h))) * [1.03, 1, 1.03] for x in np.linspace(0, TAU, 38)]; T.add(tube(Q, w, 4, False), 'silk_thread')
    for a_ in np.arange(9) / 9 * TAU + .35: d = V3(math.sin(a_), 0, math.cos(a_)); p = at_(np.array(a_), np.array(5.2)); T.add(tube([p, p * [1.5, 0, 1.5] + UP * 2.4, d * 4.1 + UP * .0], [.045, .040, .05], 4), 'silk_thread'); T.add(tube([d * 4.05 - UP * .1, d * 4.12 + UP * .42], [.07, .05], 5), 'bone')
    T.add(tube([V3(0, 9.3, 0), V3(.1, 11, 0)], [.17, .13], 7), 'silk_thread'); [T.spot((0, e, 0), 2.6, BLACK, min(1, .3 + .4 * (e - 8.8)), .95) for e in np.arange(8.8, 11.2, .5)]
    cocoon(T, (-2.55, .02, 1.75), 1.8, .32, 61, 420, yaw=-28, coil=3); cocoon(T, (2.62, .02, 1.70), 1.65, .33, 67, 420, yaw=30, coil=3); sheet(T, [[V3(-.75, .10, 2.35), V3(0, .10, 2.5), V3(.75, .10, 2.35)], [V3(-.95, .05, 3.2), V3(.05, .06, 3.3), V3(.95, .05, 3.2)], [V3(-1.2, .03, 4.1), V3(0, .04, 4.25), V3(1.2, .03, 4.1)]], 10, ruck=.03); T.spot((0, .1, 3.2), .30, GORE_, .8, .35, (.1, .1, 4.0)); T.lights = [(0, 1.6, 1.6, 3.2, .8)]; return shrink(T, .56)

# ------------------------------------------------------------------------------------------------ what she keeps
@make
def v_silk_larder():
    """The larder. Four hang in it, by size; the second from the left has been opened, and is not finished."""
    T = Thing('v_silk_larder', 21, blood=.45, light=1.08, out=512, S=1024, web=80, relief=1.); g = T.g; [bough(T, [(s * 1.95, -.05, 0), (s * 2.02, 1.3, .06), (s * 1.75, 2.6, 0), (s * .9, 3.15, -.05), (s * -.2, 3.2 + .1 * s, .05)], V3(.20, .15, .12, .10, .07), n=7) for s in (-1, 1)]; [bough(T, [(s * 1.95, .2, 0), (s * 2.4, .08, d * .5), (s * 2.7, -.05, d * .8)], V3(.13, .09, .03), n=5) for s in (-1, 1) for d in (-1, 1)]
    for x, h, r, s, t in ((-1.25, 1.55, .30, 71, 1), (.42, 1.35, .27, 73, 1), (1.22, .95, .26, 79, 0)): top = 2.95 - .10 * abs(x); y = top - h - .28; cocoon(T, (x, y, .04), h, r, s, 520, down=bool(t), face=bool(t), lean=(g.normal(0, 4), g.normal(0, 4)), coil=4); threads(T, [tube([V3(x, top - .30, .04), V3(x + g.normal(0, .04), top + .1, 0)], .024, 4)])
    # the opened one: a husk, ribs, and what ran out
    x = -.42; C = Clay(.022); C.path([V3(x, 2.55, 0), V3(x, 2.1, 0), V3(x, 1.55, -.02), V3(x, 1.15, 0)], V3(.12, .28, .30, .20), .05); C.egg(V3(x, 1.75, .30), V3(.20, .52, .30), None, .05, -1); V, F, N = C.skin(lambda V, N: .012 * nz(V, 6, 3)); v, f = fewer(V, F, 620); T.add((v, f, None), 'silk_sheet', fine=(V, N)); T.spot((x, 1.75, .05), .27, (.10, .012, .016), .95, .3, (x, 1.4, .05)); [T.add(tube(spline([V3(x + s * .03, 1.98 - .13 * i, -.02), V3(x + s * .17, 1.94 - .13 * i, .10), V3(x + s * .12, 1.88 - .13 * i, .27)], 2), [.020, .019, .017, .013, .006], 5), 'bone') for i in range(4) for s in (-1, 1)]; T.add(tube(spline([V3(x, 1.45, .10), V3(x + .08, 1.15, .22), V3(x - .04, .85, .16), V3(x + .06, .55, .20)], 3), .045, 6, shape=lambda a, i: 1 + .25 * math.sin(i * 2.4)), 'silk_meat'); T.add(lump((.10, .13, .11), g, (x, 1.02, .06), .06, 2), 'pallor'); [T.spot((x + s * .04, 1.0, .16), .030, BLACK, .9, .8) for s in (-1, 1)]; threads(T, [tube([V3(x, 2.6, 0), V3(x, 3.1, 0)], .024, 4)])
    T.add(put(lump((.75, .03, .55), g, (0, 0, 0), .15, 2), (x, .0, .15)), 'silk_meat'); T.spot((x, 0, .2), .75, GORE_, 1., .2); web(T, (1.55, 2.4, 0), (1, 0, 0), UP, .55, 9, 4, .012, torn=.2); return T
@make
def v_silk_loom():
    """The wheel. She does not spin wool. He sits quite still; there is less of him with every turn."""
    T = Thing('v_silk_loom', 27, blood=.40, light=1.08, out=512, S=1024, web=80, relief=1.); g = T.g; c = V3(.85, 1.22, 0); W = 'silk_wood'; ring_ = lambda r, w: T.add(tube([c + V3(math.sin(a) * r, math.cos(a) * r, 0) for a in np.linspace(0, TAU, 31)], w, 6, False), W); ring_(1.05, .062); ring_(.92, .026)
    for i in range(10): a = i / 10 * TAU; d = V3(math.sin(a), math.cos(a), 0); T.add(tube([c + d * .10, c + d * .32, c + d * .55, c + d * .78, c + d * 1.02], [.022, .038, .022, .036, .022], 6), W)
    T.add(tube([c - V3(0, 0, .22), c + V3(0, 0, .22)], .085, 9), W); [T.pole((c[0] + s * .42, -.02, z), (c[0], 1.30, z), .055, .042, W, n=6) for s in (-1, 1) for z in (-.20, .20)]; T.beam((-.75, .52, 0), (1.75, .40, 0), .34, .08, W); [T.pole((x, -.02, z), (x, .5, z * .6), .045, .040, W, n=6) for x in (-.6, 1.6) for z in (-.22, .22)]; T.pole((-.55, .5, 0), (-.55, 1.35, 0), .034, .026, W, n=6); T.add(put(lathe([(.02, 0), (.13, .05), (.17, .20), (.12, .36), (.02, .44)], 11), (-.55, .92, 0)), 'silk_sheet')
    # he: from the hips up; below that he is thread
    o = V3(-1.45, .52, .05); K = Clay(.018); K.path([o + V3(0, .02, 0), o + V3(.02, .28, -.02), o + V3(.05, .52, .02)], V3(.15, .16, .15), .05); [K.egg(o + V3(s * .17 + .04, .50, .0), .085, None, .05) for s in (-1, 1)]; K.path([o + V3(.20, .50, 0), o + V3(.36, .32, .10), o + V3(.62, .42, .06)], V3(.052, .046, .034), .03); K.path([o + V3(-.13, .50, 0), o + V3(-.22, .24, .12), o + V3(-.02, .10, .20)], V3(.052, .046, .034), .03); h = o + V3(.10, .74, .05); K.cap(o + V3(.05, .52, .02), h, .062, .055, .03); face(K, h + V3(0, .03, 0), 1.02, turn((8, 62, 6)), mouth=.7, gaunt=.95, bone='hips'); V, F, N = K.skin(lambda V, N: .005 * nz(V * [1, .4, 1], 11, 3)); v, f = fewer(V, F, 780, np.clip((V[:, 1] - h[1] + .10) * 8, 0, 1)); T.add((v, f, None), 'pallor', fine=(V, N)); T.spot(o + V3(0, .02, 0), .20, GORE_, 1, .3); [T.spot(o + V3(.05 * i, .10 + .13 * i, .12), .05, (.22, .02, .02), .8, .4, o + V3(-.12, .06 + .13 * i, .1)) for i in range(4)]
    T.add(lump((.34, .22, .30), g, o - UP * .24, .10, 2), 'silk_dark'); L = [tube(spline([o + V3(g.normal(0, .08), .0, .10), o + V3(.3, -.18 + g.normal(0, .06), .18), V3(-.75, .75, .06), V3(-.55, 1.12, .02)], 3), .012, 3) for _ in range(6)]; L += [tube(spline([V3(-.55, 1.12, .03 * s), V3(.0, 1.7, .03 * s), c + V3(-.55, .92, .03 * s)], 3), .012, 3) for s in (-1, 0, 1)]; threads(T, L); T.add(put(lump((.62, .03, .50), g, (0, 0, 0), .2, 2), (-1.4, 0, .15)), 'silk_meat'); T.spot((-1.4, 0, .1), .65, GORE_, 1, .25); [T.add(put(lump((.12, .11, .12), g, (0, 0, 0), .05, 1), p), 'silk_sheet') for p in ((.1, .10, .5), (.36, .10, .62), (.2, .10, .82))]; return T
@make
def v_silk_bed():
    """The marriage bed, with its curtains. He is in it, in his cap, on the side by the window. The other side is for what hatches."""
    T = Thing('v_silk_bed', 33, blood=.25, light=1.08, out=512, S=1024, web=80, relief=1.); g = T.g; W = 'silk_wood'; X, Z = .95, 1.20
    for x in (-X, X):
        for z in (-Z, Z): T.add(put(lathe([(.09, 0), (.09, .10), (.06, .14), (.075, .5), (.05, .62), (.075, .74), (.05, .84), (.055, 1.5), (.075, 1.6), (.045, 1.7), (.045, 2.35), (.09, 2.42), (.05, 2.55), (.001, 2.62)], 7), (x, 0, z)), W)
    [T.beam((-X, .40, z), (X, .40, z), .07, .26, W) for z in (-Z, Z)]; [T.beam((x, .40, -Z), (x, .40, Z), .07, .26, W) for x in (-X, X)]; T.beam((-X, 1.12, -Z), (X, 1.12, -Z), .06, 1.0, W); [T.beam((-X, 2.38, z), (X, 2.38, z), .07, .08, W) for z in (-Z, Z)]; [T.beam((x, 2.38, -Z), (x, 2.38, Z), .07, .08, W) for x in (-X, X)]; T.add(put(lump((X * .98, .17, Z * .98), g, (0, 0, 0), .05, 3), (0, .58, 0)), 'silk_old')
    sheet(T, [[V3(-1.0, 2.42, -1.25), V3(0, 2.40, -1.3), V3(1.0, 2.42, -1.25)], [V3(-1.0, 2.30, -.4), V3(0, 2.02, -.4), V3(1.0, 2.30, -.4)], [V3(-1.0, 2.32, .5), V3(0, 2.05, .5), V3(1.0, 2.32, .5)], [V3(-1.02, 2.44, 1.25), V3(0, 2.38, 1.28), V3(1.02, 2.44, 1.25)], [V3(-1.02, 2.05, 1.28), V3(0, 2.22, 1.32), V3(1.02, 2.05, 1.28)]], 12, ruck=.05, fringe=.25); [sheet(T, [[V3(s * 1.0, 2.40, -1.2), V3(s * 1.02, 2.36, -.6), V3(s * 1.0, 2.40, -.2)], [V3(s * 1.05, 1.5, -1.2), V3(s * 1.12, 1.45, -.8), V3(s * 1.05, 1.5, -.55)], [V3(s * 1.0, 1.25, -1.2), V3(s * 1.06, 1.22, -1.0), V3(s * 1.0, 1.25, -.85)], [V3(s * 1.05, .2, -1.25), V3(s * 1.2, .15, -.9), V3(s * 1.05, .2, -.5)]], 8, ruck=.05, seed=4 + s) for s in (-1, 1)]
    # he
    h = V3(-.44, .84, -.86); T.add(put(lump((.30, .12, .20), g, (0, 0, 0), .08, 2), (-.44, .74, -.90)), 'silk_lace'); V, F, _ = many([lump((.095, .105, .115), g, h, .05), lump((.058, .05, .06), g, h + V3(0, -.03, .11), .05)]); m, _u = meld([(V, F)], .014, 3, 260); T.add(m, 'bone'); [T.add(lump((.024, .028, .02), g, h + V3(s * .042, .03, .095), 0, 1), 'pit') for s in (-1, 1)]; T.add(put(lathe([(.125, 0), (.12, .06), (.075, .20), (.03, .34), (.001, .40)], 9), h + V3(0, .05, -.03), (-50, 0, 26)), 'silk_plum'); T.add(lump(.05, g, h + V3(-.20, .30, -.24), .1, 1), 'silk_thread')
    sheet(T, [[V3(-.86, .80, -.58), V3(-.44, .98, -.58), V3(-.04, .82, -.58)], [V3(-.88, .80, .0), V3(-.44, .96, .0), V3(-.02, .80, .0)], [V3(-.90, .78, .7), V3(-.44, .90, .8), V3(-.0, .78, .7)], [V3(-.98, .70, 1.16), V3(-.44, .76, 1.22), V3(.02, .72, 1.16)], [V3(-1.0, .3, 1.30), V3(-.4, .26, 1.34), V3(.04, .3, 1.30)]], 9, 'silk_plum', ruck=.03); [T.add(tube([V3(-.44 + s * .16, .97, -.42), V3(-.44 + s * .10, 1.0, -.24), V3(-.44 - s * .02, 1.0, -.18)], [.022, .018, .014], 5), 'bone') for s in (-1, 1)]
    eggs(T, (.46, .70, -.45), 10, .17, .36, seed=13); eggs(T, (.42, .70, .45), 9, .15, .34, seed=17); eggs(T, (.6, .0, 1.6), 5, .13, .22, seed=19); threads(T, [tube(spline([V3(.1 + g.uniform(0, .2), .72, z), V3(.45, .96, z + .1), V3(.94, .56, z + .2)], 2), .012, 3) for z in (-.8, -.4, 0, .4, .8)]); T.spot((-.35, .9, -.5), .14, GORE_, .7, .4, (-.3, .85, .1)); T.lights = [(.45, 1.1, 0, 1.4, .6)]; return T
@make
def v_silk_pod():
    """One of the eleven. He was a tall man, and afraid of heights."""
    T = Thing('v_silk_pod', 41, blood=.20, light=1.08, out=384, S=1024, web=80, relief=1.); g = T.g; cocoon(T, (0, .03, 0), 1.95, .33, 83, 1150, lean=(-3, 4), coil=7, cell=.017); L = []
    for i in range(9): a = i / 9 * TAU + g.uniform(-.2, .2); y = g.uniform(.5, 1.5); d = V3(math.sin(a), 0, math.cos(a)); L.append(tube([d * .27 + UP * y, d * .55 + UP * y * .42, d * g.uniform(.7, 1.0)], [.014, .012, .022], 3))
    threads(T, L); T.add(lump((.52, .05, .50), g, (0, 0, 0), .25, 2), 'silk_sheet'); return T
@make
def v_silk_form():
    """A dressmaker's form, with a cage for a skirt. The cage is let."""
    T = Thing('v_silk_form', 45, blood=.12, light=1.10, out=384, S=1024, web=80, relief=1.); g = T.g; T.add(put(lathe([(.03, .92), (.20, .96), (.165, 1.08), (.145, 1.18), (.20, 1.36), (.225, 1.48), (.17, 1.60), (.065, 1.68), (.055, 1.76), (.001, 1.78)], 14), (0, 0, 0), (0, 0, 0), (1, 1, .82)), 'silk_plum'); T.add(tube([V3(0, -.0, 0), V3(0, .95, 0)], [.032, .026], 6), 'silk_wood'); T.add(put(lathe([(.045, 0), (.03, .05), (.04, .09), (.001, .12)], 7), (0, 1.77, 0)), 'silk_wood'); H = [(.20, .98), (.40, .86), (.54, .66), (.63, .42), (.69, .16)]
    for r, y in H[1:]: T.add(tube([V3(math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 21)], .013, 4, False), 'silk_thread')
    [T.add(tube(spline([V3(math.sin(a) * r, y, math.cos(a) * r) for r, y in H], 2), .012, 4), 'silk_thread') for a in np.arange(8) / 8 * TAU]; eggs(T, (0, .0, 0), 8, .14, .30, seed=23); sheet(T, [[V3(math.sin(a) * r * 1.03, y, math.cos(a) * r * 1.03) for a in np.linspace(1.5, 4.9, 6)] for r, y in H], 16, 'silk_old', ruck=.03, holes=2, fringe=.12); [T.spot((x, 1.34, .16), .012, (.5, .47, .42), .9, .4) for x in (0,)]; T.add(tube(spline([V3(-.21, 1.44, .02), V3(-.02, 1.28, .20), V3(.19, 1.10, .06)], 2), .022, 4), 'silk_lace'); [T.add(tube([V3(x, y, .15), V3(x * 1.3, y + .02, .30)], [.006, .012], 4), 'silk_steel') for x, y in ((.06, 1.46), (-.08, 1.40), (.1, 1.33))]; T.spot((.05, 1.42, .17), .07, GORE_, .9, .4, (.04, 1.1, .16)); return T
@make
def v_silk_clutch():
    """Eggs, in the way. One steps over them, as a rule."""
    T = Thing('v_silk_clutch', 47, blood=0, light=1.08, out=256, S=768, web=80, relief=1.); g = T.g; T.add(lump((.60, .10, .54), g, (0, 0, 0), .22, 2), 'silk_sheet'); eggs(T, (0, .04, 0), 11, .16, .40, 'silk_face', seed=29); threads(T, [tube(spline([V3(math.sin(a) * .72, 0, math.cos(a) * .72), V3(math.sin(a) * .42, .30, math.cos(a) * .42), V3(math.sin(a + 1.8) * .3, .30, math.cos(a + 1.8) * .3)], 2), .013, 3) for a in np.arange(9) / 9 * TAU]); return T

# ------------------------------------------------------------------------------------------------ small things that break
S_ = dict(out=256, S=512, web=80, light=1.10, relief=1.)
@make
def v_silk_hatbox():
    """Two hatboxes. She has only the one hat."""
    T = Thing('v_silk_hatbox', 95, blood=.12, **S_); g = T.g; T.add(lathe([(.001, 0), (.33, 0), (.34, .02), (.34, .30), (.001, .30)], 18), 'silk_plum'); T.add(put(lathe([(.355, 0), (.36, .09), (.345, .105), (.001, .115)], 18), (0, .27, 0), (0, 0, 0)), 'silk_lace'); T.add(put(lathe([(.001, 0), (.25, 0), (.255, .22), (.001, .22)], 16), (.05, .38, .02)), 'silk_old'); T.add(put(lathe([(.268, 0), (.272, .07), (.26, .08), (.001, .09)], 16), (.12, .64, .05), (10, 0, -16)), 'silk_plum'); [T.add(tube([V3(math.sin(a) * .345, .0, math.cos(a) * .345), V3(math.sin(a) * .365, .28, math.cos(a) * .365), V3(math.sin(a) * .18, .392, math.cos(a) * .18), V3(0, .40, 0)], .020, 4, flat=.4), 'silk_lace') for a in (0, 1.57, 3.14, 4.71)]
    [T.add(tube([V3(-.12 + k * .034, .56, .20), V3(-.13 + k * .036, .66, .25), V3(-.13 + k * .036, .60, .33)], [.014, .013, .007], 4), 'pallor') for k in range(4)]; T.spot((-.08, .58, .26), .10, GORE_, .9, .4, (-.08, .32, .36)); return T
@make
def v_silk_yarn():
    """A basket with her work in it, and the needles. The wool is warm, and has a parting."""
    T = Thing('v_silk_yarn', 96, blood=.10, **S_); g = T.g; T.add(tube([V3(0, 0, 0), V3(0, .14, 0), V3(0, .27, 0), V3(0, .30, 0)], [.24, .31, .33, .35], 14, cap=False, shape=lambda a, i: 1 + .035 * math.sin(a * 14 + i * 3.1)), 'wicker' if 'wicker' in globals().get('STUFF', {}) else 'rope'); T.add(tube([V3(0, .16, 0), V3(0, .18, 0)], [.31, .28], 12), 'silk_dark')
    for (x, y, z), r, s in (((-.12, .30, .04), .155, 'silk_plum'), ((.14, .29, .08), .140, 'silk_sheet'), ((.02, .30, -.15), .150, 'silk_old'), ((.03, .46, .02), .130, 'silk_plum')): T.add(lump(r, g, (x, y, z), .02, 2), s); [band(T, V3(x, y, z), g.normal(0, 1, 3), r * 1.0, .013, s) for _ in range(3)]
    [T.add(tube([V3(x, .34, .0), V3(x + dx, .92, dz)], [.007, .012], 5), 'silk_steel') for x, dx, dz in ((-.04, -.22, .08), (.08, .20, .05))]; [T.add(lump(.024, g, p, 0, 1), 'silk_jet') for p in ((-.26, .93, .08), (.28, .93, .05))]; T.rope([(.2, .30, .16), (.42, .10, .28), (.50, .015, .1), (.62, .015, .34)], .011, stuff='silk_plum', n=4); return T
@make
def v_silk_bundle():
    """Too small for a man. It is a dog; one can see the collar."""
    T = Thing('v_silk_bundle', 97, blood=.12, **S_); g = T.g; C = Clay(.020); C.path([V3(-.36, .17, 0), V3(-.05, .20, .03), V3(.26, .18, 0)], V3(.13, .17, .13), .05); C.egg(V3(.44, .23, .02), V3(.12, .10, .10), None, .05); C.cap(V3(.50, .20, .04), V3(.62, .16, .06), .058, .040, .03); [C.path([V3(x, .15, .12), V3(x + .08, .10, .26)], V3(.045, .035), .04, n=1) for x in (-.22, .16)]; V, F, N = C.skin(lambda V, N: .008 * np.abs(np.sin(V[:, 0] * 26 + V[:, 1] * 9)) + .008 * nz(V, 6, 3)); v, f = fewer(V, F, 520); T.add((v, f, None), 'silk_sheet', fine=(V, N)); T.coil((.33, .20, .01), (1, .1, 0), .118, 1.3, .017, stuff='silk_plum', n=10); [T.coil((x, .19, .01), (1, g.normal(0, .3), 0), .168, 1.2, .011, stuff='silk_thread', n=10) for x in (-.24, -.05, .12)]; [T.add(put(lathe([(.001, .10), (.022, .06), (.034, 0)], 6), (.42, .31, .02 + s * .06), (s * 18, 0, -20)), 'silk_sheet') for s in (-1, 1)]; T.spot((.60, .15, .08), .05, GORE_, .9, .4, (.62, .02, .12)); T.spot((.47, .26, .09), .02, BLACK, .8, .8); return T
small('v_silk_urn', 'urn', '#3a1f36 #a89f90', size=1.05)
@make
def v_silk_weed():
    """What grows on boughs this high: twigs with three leaves, and somebody has spun them together."""
    T = Thing('v_silk_weed', 99, blood=0, out=256, S=512, web=60, light=1.08); g = T.g
    for i in range(5): a = i / 5 * TAU + g.uniform(-.4, .4); twig(T, V3(math.sin(a) * .1, -.04, math.cos(a) * .1), (math.sin(a) * .5, 1, math.cos(a) * .5), g.uniform(.45, .8), .020, 3)
    leafs(T, [V3(g.normal(0, .2), g.uniform(.25, .65), g.normal(0, .2)) for _ in range(12)], .12); web(T, (.02, .38, .02), (1, 0, .4), (0, 1, .2), .30, 8, 3, .008, torn=.2); return T

# ------------------------------------------------------------------------------------------------ her household
def frill(T, c, d, r, w, st='silk_lace', bone=None, n=22, folds=9, both=True):
    """A cuff or a collar of lace, standing out from c round the way d."""
    d = unit(d); R = towards(UP, d); A = np.linspace(0, TAU, n * 2 + 1); V = np.concatenate([[c + R @ V3(math.sin(a) * q, h + e * math.sin(a * folds) * w * .28, math.cos(a) * q) for a in A] for q, h, e in ((r, 0, 0), (r + w * .5, w * .30, .5), (r + w, w * .42, 1.))]); T.add(backed(V, grid(None, n * 2, 2)), st, bone=bone)
@make
def v_silk_glove():
    """A mourning glove, plum, kid, size six and a half. It has put on the left hand of nobody. Pearl buttons; a wedding ring over the leather."""
    def cuff(T, at, q):
        s = q.s; h = at['hips']; b = h + V3(0, .055, -.30) * s; d = unit(V3(0, .30, -1)); frill(T, b, d, .092 * s, .17 * s, bone='hips'); frill(T, b + d * .05 * s, d, .086 * s, .11 * s, bone='hips'); T.add(put(lathe([(.001, .0), (.075, .004), (.088, -.01)], 11), (0, 0, 0), (0, 0, 0), s)[:2] + (None,), 'silk_meat', bone='hips'); m = T.P[-1]; m['V'] = m['V'] @ towards(UP, d).T + b + d * .075 * s; T.add(tube([b + d * .06 * s, b + d * .14 * s], [.030 * s, .026 * s], 6), 'bone', bone='hips')
        for i in range(4): p, n = q.ask(h + V3(.0, .3, -.24 + .075 * i) * s)[:2]; T.add(lump(.019 * s, T.g, p + n * .006, 0, 1), 'silk_face', bone='hips')
        P = [k for k in at if k[:3] in ('leg', 'arm', 'tib', 'fem', 'coa', 'sho', 'kne')]
        for i in range(3): p, n = q.ask(h + V3((-.07 + .07 * i), .3, .06) * s)[:2]; T.add(tube([p, p + V3((-.02 + .02 * i), .005, .13) * s, p + V3((-.03 + .03 * i), -.02, .24) * s], .008 * s, 3), 'silk_dark', bone='hips')
        T.spot(h + V3(.05, -.02, .2) * s, .07 * s, GORE_, .8, .4)
    return QT.beast('v_silk_glove', 'crawler', like='hand', size=1.35, hide='skin', tone=(.42, .13, .34), blood=.3, extra=cuff)
@make
def v_silk_husk():
    """The third husband, empty. He is worn: the sleeve comes out between his shoulders, and the fingers out of his mouth."""
    def worn(T, at, q):
        k = q.k; h = at['head']; g = T.g; a = q(0, 1.46, -.09); b = a + V3(.02, .16, -.17) * k; c = b + V3(.03, .27, -.13) * k; T.add(tube(spline([a - V3(0, .04, -.03) * k, b, c], 3), V3(.055, .070, .078, .082, .080, .078, .082) * k, 9, shape=lambda x, i: 1 + .05 * math.sin(x * 3 + i * 1.7)), 'silk_plum', bone='chest'); d = unit(c - b); frill(T, c, d, .085 * k, .20 * k, bone='chest'); frill(T, c - d * .04 * k, d, .088 * k, .13 * k, bone='chest'); T.add(lathe([(.001, 0), (.072 * k, .002)], 10)[:2] + (None,), 'silk_meat', bone='chest'); T.P[-1]['V'] = T.P[-1]['V'] @ towards(UP, d).T + c + d * .02 * k; T.spot(a, .10 * k, GORE_, .9, .4, a - UP * .3 * k)
        for i in range(4): x = -.036 + .024 * i; p = q.p(x * .7, -.052, .055); T.add(tube([p, p + V3(x * .5, -.012, .058) * k, p + V3(x * 1.2, -.040 - .006 * (i % 2), .088) * k, p + V3(x * 1.3, -.078, .078) * k], V3(.0125, .0135, .0125, .006) * k, 5), 'silk_plum', bone='head')
        T.spot(q.p(0, -.055, .085), .042 * k, (.03, .008, .012), .95, .6); [T.spot(q.p(s * .033, .022, .085), .022 * k, (.012, .008, .012), .98, .9) for s in (-1, 1)]
        for s in (-1, 1): p = q(s * .07, 1.30, .14); T.spot(p, .045 * k, (.04, .015, .03), .85, .8, q(s * .05, 1.05, .14))
        T.add(tube(spline([q(.0, 1.38, .13), q(.02, 1.2, .16), q(-.01, 1.02, .15)], 2), .010 * k, 4), 'silk_thread', bone='chest'); [T.add(tube([q(-.05, y, .145), q(.05, y - .02, .150)], .007 * k, 3), 'silk_thread', bone='chest') for y in (1.34, 1.27, 1.19)]
    return QB.body('v_silk_husk', tall=1.88, wide=.96, deep=.70, gaunt=1., lean=8, arm=1.12, head='bare', skin=((.60, .53, .45), .62), wears=[('breeches', ('dun', (.105, .055, .095))), ('coat', ('dun', (.36, .335, .30)), dict(long=.7))], claws=.012, blood=.45, tilt=(-14, 0, 10), extra=worn)
@make
def v_silk_parasol():
    """Miss Emmeline comes to tea. She has let herself down from above on her parasol; it is not she who holds it."""
    def sail(T, at, q):
        k = q.k; g = T.g; c = q(0, 1.45, -.02) + V3(0, 1.02, -.10) * k; R0, H = .98 * k, .40 * k; n = 8; rim = lambda a, t: c + V3(math.sin(a) * R0 * t, H * (1 - t ** 2.1) + (0 if t < .99 else .07 * k * abs(math.sin(a * n / 2))), math.cos(a) * R0 * t); M = turn((-14, 0, 5)); tl = lambda P: (np.asarray(P) - c) @ M.T + c; A = np.linspace(0, TAU, n * 4 + 1); V = tl(np.concatenate([[rim(a, t) for a in A] for t in (.02, .35, .68, .90, 1.)])); F = grid(None, n * 4, 4); T.add(backed(V, F), 'silk_sheet', bone='chest'); V3_ = tl(np.concatenate([[rim(a, t) - UP * o * k for a in A] for t, o in ((1., 0), (1.03, .09))])); T.add(backed(V3_, grid(None, n * 4, 1)), 'silk_plum', bone='chest')
        for i in range(n): a = i / n * TAU; T.add(tube(tl([rim(a, .04) + UP * .01, rim(a, .4) + UP * .012, rim(a, .75) + UP * .012, rim(a, 1.) + UP * .01, rim(a, 1.09) - UP * .02]), V3(.012, .012, .010, .010, .003) * k, 4), 'silk_jet', bone='chest'); e = tl([rim(a, 1.)])[0]; T.add(tube([e, (e + q(math.sin(a) * .16, 1.25, math.cos(a) * .12)) / 2 + V3(math.sin(a), 0, math.cos(a)) * .10 * k, q(math.sin(a) * .15, 1.30, math.cos(a) * .11)], .0075 * k, 3), 'silk_thread', bone='chest')
        T.add(tube(tl([c + UP * (H - .02), c + UP * (H + .20 * k)]), V3(.020, .004) * k, 5), 'silk_steel', bone='chest'); [T.spot(tl([rim(a, t)])[0], r * k, GORE_, .75, .45, tl([rim(a + .1, t + .2)])[0]) for a, t, r in ((.5, .55, .10), (1.1, .7, .07), (5.3, .5, .09), (3.2, .5, .1))]
        T.girdle([(p['V'], p['F']) for p in T.P[:1]], q(0, 1.32, 0), UP, 1.4, .013 * k, bone='chest', stuff='silk_thread')
    return QB.body('v_silk_parasol', tall=1.70, wide=.84, gaunt=.85, lean=2, arm=1.10, neck=1.15, head='gape+bonnet+veil', skin=((.52, .49, .45), .6), wears=[('gown', ('dun', (.155, .050, .135)), dict(long=.96)), ('shawl', ('dun', (.42, .39, .35)))], R='claws', L='claws', claws=.05, feet='bare', blood=.5, tilt=(6, 0, -12), extra=sail)
@QB.hold('needle')
def w_needle(b, st, o):
    """A knitting needle a yard and a half long."""
    k = b.k; b.T.add(tube([V3(0, -.30, 0) * k, V3(0, .1, .004) * k, V3(0, .75, 0) * k, V3(0, 1.02, 0) * k], V3(.013, .013, .011, .002) * k, 6), st); b.T.add(lump(.036 * k, b.g, V3(0, -.32, 0) * k, 0, 1), 'silk_jet'); b.T.coil(V3(0, .30, 0) * k, UP, .020 * k, 5, .012 * k, stuff='silk_plum', n=7); bl = V3(0, .85, 0) * k; b.T.spot(bl, .06 * k, GORE_, .9, .3, V3(0, .6, 0) * k)
@make
def v_silk_spinner():
    """The one who knits. Four hands, two needles, one gentleman: he is done down to the waist."""
    def work(T, at, q):
        k = q.k; g = T.g; H = at['head']; T.add(lump((.115, .10, .105) * V3(1, 1, 1) * k, g, H + V3(0, .235, -.055) * k, .05, 2), 'silk_dark', bone='head'); [T.add(tube([H + V3(s * .20, .30 + .04 * s, .02) * k, H + V3(-s * .17, .19, -.10) * k], V3(.010, .003) * k, 4), 'silk_steel', bone='head') for s in (-1, 1)]; [T.add(lump(.018 * k, g, H + V3(s * .205, .302 + .04 * s, .02) * k, 0, 1), 'silk_jet', bone='head') for s in (-1, 1)]
        # what is on the needles: a front of a waistcoat, with somebody's face knitted into it
        X = np.linspace(-.17, .17, 7); rows = [(1.02, .24, 1.), (.90, .30, 1.), (.76, .33, 1.02), (.62, .34, .98), (.48, .33, 1.05), (.36, .31, .9)]; P = [q(0, 1.0, 0) * [1, 0, 1] + V3(x * w, y + .02 * math.sin(x * 20), z + .025 * math.cos(x * 12)) * k for y, z, w in rows for x in X]; T.add(backed(np.array(P), grid(None, 6, 5)), 'silk_sheet', bone='hips'); c = V3(0, .70, .36) * k; T.add(put(lump((.085, .115, .045), g, (0, 0, 0), .04, 2), c), 'silk_face', bone='hips'); [T.spot(c + V3(s * .034, .025, .04) * k, .022 * k, (.02, .01, .02), .95, .8) for s in (-1, 1)]; T.spot(c + V3(0, -.05, .04) * k, .026 * k, (.03, .01, .02), .95, .8); threads(T, [tube([p, p - UP * .10 * k, p - UP * g.uniform(.15, .3) * k + g.normal(0, .02, 3)], [.009, .007, .003], 3) for p in P[-7:]], bone='hips'); T.spot(c - UP * .16 * k, .09 * k, GORE_, .8, .4, c - UP * .36 * k)
        m = q(-.24, 1.02, -.05); T.add(lump(.12 * k, g, m, .03, 2), 'silk_plum', bone='hips'); [T.coil(m, g.normal(0, 1, 3), .122 * k, 1., .010 * k, bone='hips', stuff='silk_thread', n=10) for _ in range(3)]
        for x, y in ((-.045, .075), (.045, .075), (-.062, .030), (.062, .030), (-.022, .095), (.022, .095)): p = q.p(x * .8, y - .02, .092); T.add(lump(.0135 * k, g, p, 0, 1), 'silk_jet', bone='head')
    return QB.body('v_silk_spinner', tall=2.26, wide=.86, gaunt=1., hump=.35, lean=14, arm=1.30, neck=1.35, second='up', head='toothy', skin=((.56, .52, .47), .6), wears=[('gown', ('dun', (.20, .062, .170)), dict(long=1.)), ('shawl', ('dun', (.40, .375, .34)))], R=('needle', 'silk_steel'), L=('needle', 'silk_steel'), claws=.05, blood=.4, tilt=(6, 0, 8), extra=work)
@make
def v_silk_knight():
    """The fifth husband was a soldier. He has got one arm out, and the sword; the rest of him is still being digested."""
    def shell(T, at, q):
        k = q.k; g = T.g; C = Clay(.020); C.path([V3(.0, .16, .02) * k, V3(.01, .55, .03) * k, V3(0, .95, .02) * k, q(0, 1.22, .0), q(.03, 1.46, -.03)], V3(.24, .35, .41, .40, .27) * k, .07, n=2); C.egg(q(.17, 1.36, .02), V3(.20, .18, .22) * k, None, .08); C.egg(q(-.30, 1.42, .06), V3(.23, .27, .27) * k, None, .05, -1); C.egg(at['head'] + V3(0, .06, .05) * k, V3(.20, .20, .24) * k, None, .05, -1); C.egg(q(-.12, 1.14, .34), V3(.10, .20, .16) * k, None, .04, -1)
        V, F, N = C.skin(lambda V, N: .010 * np.abs(np.sin(V[:, 1] * 19 + np.arctan2(V[:, 0], V[:, 2]) * 2 + nz(V, 2., 3) * 2.5)) + .016 * nz(V * [1, .6, 1], 4, 5, 2)); v, f = fewer(V, F, 1500); T.add((v, f, None), 'silk_sheet', bone='spine', fine=(V, N))
        for i in range(8): y = .30 + .13 * i; R0 = np.interp(y, [.16, .55, .95, 1.22], [.25, .36, .42, .41]) + .012; a = np.linspace(0, TAU, 19); t = g.uniform(-.25, .25); T.add(tube(np.column_stack([np.sin(a) * R0, y + np.sin(a + i) * t * R0, np.cos(a) * R0 + .02]) * k, .012 * k, 3, False), 'silk_thread', bone='spine')
        threads(T, [tube([q(-.2 + g.normal(0, .06), 1.5, .1), q(-.42, 1.45 + g.normal(0, .1), .16), q(-.55, 1.15 + g.normal(0, .15), .2)], [.012, .010, .004], 3) for _ in range(7)], bone='chest'); T.spot(q(-.12, 1.10, .36), .10 * k, GORE_, .95, .35, q(-.10, .7, .42)); T.spot(q(-.18, 1.36, .22), .12 * k, (.03, .015, .02), .8, .8)
        for x, y, r in ((.24, .55, .07), (-.22, .42, .06), (.10, .34, .065)): T.add(lump(r * k, g, V3(x, y, .30) * k, .06, 1), 'silk_egg', bone='spine')
    return QB.body('v_silk_knight', tall=2.02, wide=1.14, bulk=1.25, gaunt=.4, lean=5, arms='R', head='helm', skin=((.50, .46, .42), .6), wears=['breeches', 'boots', ('plate', ('iron', (.26, .245, .25), .46)), ('pauldrons', ('iron', (.28, .26, .265), .44))], R='greatsword', claws=0, blood=.5, extra=shell)

# ------------------------------------------------------------------------------------------------ herself
@make
def v_silk_duchess():
    """The Brood Duchess: a gown for the court, plum and pearl, with a train. What holds the hoop out so wide are eight legs; what sits in it bows very well."""
    def gown(T, at, q):
        g, s = T.g, q.s; h = at['hips'].copy(); w0 = h + UP * .20 * s; at['head'] = w0.copy(); at['jaw'] = w0 + UP * .34 * s; P = lambda x, y, z: w0 + V3(x, y, z) * s; b = 'head'; T.tips.update(head=P(0, .9, 0), jaw=P(0, .30, .30))
        # the hoop: a cage of steel and thread from the waist down, over it an open skirt, pearl in front of plum
        H = [(.085, .16), (.24, .10), (.36, -.01), (.44, -.16), (.49, -.33), (.52, -.50)]; hy = lambda r, y, a, k=1.: h + V3(math.sin(a) * r * k, y + .015 * math.sin(a * 5), math.cos(a) * r * k * 1.02) * s
        for r, y in H[2:]: T.add(tube([hy(r, y, a) for a in np.linspace(0, TAU, 25)], .0085 * s, 4, False), 'silk_steel', bone='hips')
        [T.add(tube(spline([hy(r, y, a) for r, y in H], 2), .0075 * s, 4), 'silk_steel', bone='hips') for a in np.arange(9) / 9 * TAU + .35]
        def skirt(a0, a1, L, st, k, n, ruf=.10, seed=1, hem_=True):
            A = np.linspace(a0, a1, n + 1); V = np.concatenate([[hy(r * (1 + ruf * (r / .5) ** 2 * math.sin(a * 11 + seed)), y - .02 * math.sin(a * 3) * (r / .5), a, k) for a in A] for r, y in L]); F = grid(None, n, len(L) - 1); T.add(backed(V, F), st, bone='hips'); E = V[-(n + 1):]
            if hem_: T.add(backed(np.concatenate([E, E + (E - h) * [.10, 0, .10] - UP * .07 * s]), grid(None, n, 1)), 'silk_lace', bone='hips')
        skirt(.62, TAU - .62, H, 'silk_plum', 1.035, 40, seed=2); skirt(.95, TAU - .95, [(.09, .165), (.25, .125), (.38, .02), (.47, -.14)], 'silk_sheet', 1.10, 34, .14, 5)
        eggs(T, h + V3(0, -.44, .12) * s, 12, .085 * s, .30 * s, seed=31, bone='hips'); T.add(put(lump((.30 * s, .30 * s, .28 * s), g, (0, 0, 0), .05, 2), h + V3(0, -.14, -.05) * s), 'silk_dark', bone='hips'); T.lights = [(*(h + V3(0, -.35, .35) * s), 1.6, .7)]
        for i in range(5): a = -.55 + .275 * i; T.spot(hy(.42, -.25, a), .05 * s, GORE_, .6, .4, hy(.5, -.5, a))
        # herself, from the waist up: laced until there is nothing left in the middle
        C = Clay(.0068 * s); C.path([P(0, -.03, 0), P(0, .06, 0), P(0, .17, .005), P(0, .28, .0), P(0, .35, -.01)], V3(.088, .052, .070, .092, .070) * s, .02 * s, bone=b, flat=((0, 0, 1.), .80)); [C.egg(P(x * .042, .245, .058), V3(.046, .042, .040) * s, None, .02 * s, bone=b) for x in (-1, 1)]; [C.egg(P(x * .095, .335, -.01), V3(.045, .038, .042) * s, None, .03 * s, bone=b) for x in (-1, 1)]; V, F, N = C.skin(lambda V, N: .0016 * s * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 16)); v, f = fewer(V, F, 700); T.add((v, f, None), 'silk_plum', bone=b, fine=(V, N)); [T.add(tube([P(-.022, .02 + .036 * i, .066 + .004 * i), P(.022, .034 + .036 * i, .066 + .004 * i)], .0045 * s, 3), 'silk_thread', bone=b) for i in range(5)]; T.add(tube([P(math.sin(a) * .058, .055, math.cos(a) * .050) for a in np.linspace(0, TAU, 13)], .010 * s, 5, False), 'silk_lace', bone=b)
        neck = [P(0, .34, -.01), P(.004, .42, .008), P(0, .505, .030)]; K = Clay(.0052 * s); K.path(neck, V3(.034, .026, .026) * s, .02 * s, bone=b); K.egg(P(0, .335, .02), V3(.080, .030, .050) * s, None, .03 * s, bone=b); hd = P(0, .575, .046); face(K, hd, 1.02 * s / 1.9, turn((6, 0, 0)), mouth=.15, gaunt=.75, bone=b, ears=(0, 0), long=1.12); V, F, N = K.skin(); v, f = fewer(V, F, 1300, np.clip((V[:, 2] - hd[2]) * 6, 0, 1)); T.add((v, f, None), 'silk_face', bone=b, fine=(V, N)); u = s / 1.9; fp = lambda x, y, z: hd + V3(x, y, z) * u
        for x, y, z, r in ((-.036, .020, .098, .0150), (.036, .020, .098, .0150), (-.058, .052, .080, .011), (.058, .052, .080, .011), (-.022, .066, .100, .010), (.022, .066, .100, .010), (-.046, .088, .078, .008), (.046, .088, .078, .008)): T.add(lump(r * u * 1.25, g, fp(x, y, z), 0, 1), 'silk_jet', bone=b); T.spot(fp(x, y - .01, z), r * 2.0 * u, (.16, .03, .12), .6, .5)
        T.spot(fp(0, -.062, .10), .024 * u, (.32, .02, .04), .95, .35); T.spot(fp(0, -.07, .10), .018 * u, GORE_, .9, .3, fp(.012, -.17, .07)); [T.add(tube(spline([fp(x * .030, -.055, .085), fp(x * .070, -.085, .125), fp(x * .022, -.135, .130)], 2), V3(.013, .013, .011, .007, .001) * u, 5), 'silk_jet', bone='jaw') for x in (-1, 1)]
        # hair: a tower of grey, a comb of finger bones, a veil from it
        T.add(put(lathe([(.086, .0), (.118, .05), (.112, .12), (.128, .20), (.120, .29), (.085, .37), (.001, .41)], 14), (0, 0, 0), (-12, 0, 0), u), 'silk_old', at=fp(0, .050, -.022), bone=b); [T.add(tube(spline([fp(x * .10, .08 + .09 * i, -.02), fp(x * .165, .10 + .09 * i, -.04), fp(x * .125, .045 + .09 * i, -.01)], 3), .022 * u, 5), 'silk_old', bone=b) for x in (-1, 1) for i in range(3)]; [T.add(tube([fp(x * .032, .36, -.09), fp(x * .055, .50 - .02 * abs(x), -.10), fp(x * .070, .60 - .03 * abs(x), -.08)], V3(.012, .011, .005) * u, 5), 'bone', bone=b) for x in (-2, -1, 0, 1, 2)]; web(T, fp(0, .42, -.12), (1, 0, 0), UP, .24 * u, 9, 3, .006 * u, bone=b); veil = [[fp(x * .16, .42 - .05 * x * x, -.12 - .02 * abs(x)) for x in (-1, 0, 1)], [fp(x * .26, .10, -.24) for x in (-1, 0, 1)], [fp(x * .36, -.30, -.34) for x in (-1, 0, 1)], [fp(x * .46, -.72, -.52) for x in (-1, 0, 1)]]; sheet(T, veil, 10, 'silk_lace', b, ruck=.03, fringe=.12)
        frill(T, P(0, .385, -.004), UP, .040 * s, .110 * s, bone=b, folds=13, n=26)
        # sleeves like bells, long gloves, a fan of ribs
        for x, el, ha in ((-1, (-.215, .185, .105), (-.150, .245, .270)), (1, (.235, .165, .075), (.215, .035, .245))):
            a = P(x * .108, .325, -.005); e, m = P(*el), P(*ha); T.add(tube(spline([a, (a + e) / 2 + V3(x * .03, .02, 0) * s, e], 3), V3(.034, .062, .070, .064, .052, .044, .036) * s, 9, shape=lambda t, i: 1 + .08 * math.sin(t * 5 + i)), 'silk_plum', bone='jaw'); T.add(tube(spline([e, (e + m) / 2, m], 2), V3(.028, .026, .022, .019, .017) * s, 7), 'silk_jet', bone='jaw'); frill(T, e, unit(m - e), .034 * s, .070 * s, bone='jaw', n=14, folds=7); dr = unit(m - e); [T.add(tube([m, m + (dr * .035 + V3(j * .012, .006, 0)) * s, m + (dr * .066 + V3(j * .018, -.012, .004)) * s], V3(.0075, .0065, .003) * s, 4), 'silk_jet', bone='jaw') for j in (-1.5, -.5, .5, 1.5)]
            if x < 0:
                o = m + dr * .03 * s; A = np.linspace(-1.15, 1.15, 11); R_ = [o + V3(math.sin(a_) * .26, math.cos(a_) * .26, .03 * (i % 2)) * s for i, a_ in enumerate(A)]; N_ = [o + V3(math.sin(a_) * .10, math.cos(a_) * .10, .012 * (i % 2)) * s for i, a_ in enumerate(A)]; T.add(backed(np.array(N_ + R_), grid(None, 10, 1)), 'silk_lace', bone='jaw'); [T.add(tube([o, p + (p - o) * .06], V3(.006, .004) * s, 4), 'bone', bone='jaw') for p in R_]
        # the train, over her hinder part, and down
        bk = at['tail1']; rows = [[h + V3(x * .20, .16, -.10) * s for x in (-1, 0, 1)], [bk + V3(x * .30, .22 - .05 * abs(x), -.12) * s for x in (-1, 0, 1)], [bk + V3(x * .34, .25 - .12 * abs(x), -.36) * s for x in (-1, 0, 1)], [bk + V3(x * .33, .08 - .10 * abs(x), -.62) * s for x in (-1, 0, 1)], [bk + V3(x * .36, -.25, -.74) * s for x in (-1, 0, 1)], [bk + V3(x * .44, -.52, -.92) * s for x in (-1, 0, 1)]]; sheet(T, rows, 16, 'silk_sheet', 'tail1', ruck=.05, fringe=.16); [T.add(lump((.045, .040, .045) * V3(1, 1, 1) * s, g, bk + V3(x * .20, .22 - .04 * abs(x), z) * s, .2, 1), 'silk_plum', bone='tail1') for x, z in ((-1, -.12), (0, -.20), (1, -.12), (-.8, -.42), (.8, -.42))]
    return QT.beast('v_silk_duchess', 'crawler', like='spider', size=1.95, hide='chitin', tone=(.60, .30, .56), legs=8, high=2.35, spread=1.28, knee=.86, thick=1.05, belly=1.25, head='none', guardian=True, blood=.35, extra=gown)
