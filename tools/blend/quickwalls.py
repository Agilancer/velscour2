"""Walls, posts, stubs, low walls and what stands beyond the edge, for quickplace.py, which has the table of words. Each style is one small function that builds between T.x0 and T.x1 up to T.top(x), face at z 0 looking at +z, and leaves alone what T.holes says (windows, doors, niches)."""
from quickthing import *
WALL, HAS, CROWN, FOOT, POST, LOW, FAR = {}, {}, {}, {}, {}, {}, {}
def style(slots, crown='none', foot='none', post='pier', low='parapet', far='crags', **d):
    def f(q): WALL[q.__name__[2:]] = dict(slots=slots, crown=crown, foot=foot, post=post, low=low, far=far, build=q, dials=d); return q
    return f
def into(D): return lambda f: D.setdefault(f.__name__[2:], f)
SHADES = (.84, .94, 1.0, 1.06, 1.16)
def stones(T, L, i, spread_=1.):
    """Many small solids of one stuff in five shades: no wall is one colour."""
    if not L: return
    q = T.g.integers(0, 5, len(L))
    for k in range(5):
        M = [m for m, a in zip(L, q) if a == k]
        if M: T.add(many([(m[0], m[1], None) for m in M])[:2] + (None,), T.c(i, 1 + (SHADES[k] - 1) * spread_))
def free(T, a, b, y0, y1):
    """The stretches of a row that no window takes."""
    R = [(a, b)]
    for h in T.holes:
        if y1 < h[2] + .04 or y0 > h[3] - .04: continue
        R = [q for r in R for q in ((r[0], min(r[1], h[0])), (max(r[0], h[1]), r[1])) if q[1] - q[0] > .10]
    return R
def lumpy(T, k, a=.12): s = T.s; return lambda x: T.top(x) * (k + a * nz(A3(x * 1.1, 7, s)[None], 1., s)[0])          # the upper edge of something that grows
def dent(T, V, deep=.20):
    z = np.zeros(len(V))
    for h in T.holes: m = (V[:, 0] > h[0] - .02) & (V[:, 0] < h[1] + .02) & (V[:, 1] > h[2] - .02) & (V[:, 1] < h[3] + .02); z[m] = -deep
    return z
def face(T, i, f=None, nu=16, nv=14, back=-.24, y0=-.06, top=None):
    """The body of the wall in one skin. f(V): how far out it is."""
    g = lambda V: np.where(dent(T, V) < 0, dent(T, V) - .02, 0 if f is None else f(V)); m = sheet(g, T.x0, T.x1, y0, T.h, nu, nv, back, top or T.top); T.add(m, T.c(i) if isinstance(i, int) else i); return m
def backing(T, stuff, z=-.16, less=.05): X = np.linspace(T.x0, T.x1, 9); V = np.array([(x, y, z) for y in (0, 1) for x in X]); V[:, 1] = np.where(V[:, 1] > 0, [T.top(x) - less for x in V[:, 0]], -.06); T.add((V, grid(None, 8, 1), None), stuff)
def courses(T, i, row=.46, wide=.85, jut=.02, nick=.012, bevel=.035, gone=0., z=0., y0=-.04, y1=None, deep=.2, gap=.012, vary=.25, half=True):
    """Blocks in rows between the ends of the wall, whole round every window, up to its top."""
    g, y, k, L = T.g, y0, 0, []; y1 = y1 or T.h + 1
    while y < y1 - .04:
        r = min(row * g.uniform(1 - vary, 1 + vary), y1 - y); 
        for a, b in free(T, T.x0, T.x1, y, y + r):
            x = a - (wide * .5 * (k % 2) if half else 0)
            while x < b - .02:
                w = wide * g.uniform(1 - vary, 1 + vary); c, d = max(a, x), min(b, x + w); d = b if b - d < wide * .3 else d; x += w if d < b else 9
                if d - c < .05 or y + r * .6 > T.top((c + d) / 2) or g.uniform() < gone: continue
                j = g.normal(0, jut); L.append(block(c + gap, d - gap, y + gap, y + r - gap, z - deep, z + j, g, nick, bevel))
        y += r; k += 1
    stones(T, L, i)
def cells(T, i, w=.6, h=.42, jut=.05, joint=.02, y0=-.04, y1=None, z=0., jit=.24, dome_=.03, gone=0.):
    """Stones that fit each other as they came: a honeycomb pulled out of true."""
    g = T.g; y1 = y1 or T.h + .3; nx, ny = max(1, round((T.x1 - T.x0) / w)), int((y1 - y0) / h) + 1; w = (T.x1 - T.x0) / nx; P, L = {}, []
    def pt(a, b):
        if (a, b) not in P: x = T.x0 + a * w / 2; P[a, b] = A3(np.clip(x + (g.normal(0, jit * w * .5) if 0 < a < 2 * nx else 0), T.x0, T.x1), y0 + b * h / 3 + (g.normal(0, jit * h * .4) if b > 0 else 0), 0)
        return P[a, b]
    for r in range(ny):
        for c in range(-1, nx + 1):
            a = 2 * c + r % 2; K = [(a, 3 * r), (a + 1, 3 * r - 1), (a + 2, 3 * r), (a + 2, 3 * r + 2), (a + 1, 3 * r + 3), (a, 3 * r + 2)]; K = [(min(max(q[0], 0), 2 * nx), max(q[1], 0)) for q in K]; K = list(dict.fromkeys(K))
            if len(K) < 3: continue
            V = np.array([pt(*q) for q in K]); m = V.mean(0)
            if np.ptp(V[:, 0]) < .08 or m[1] > T.top(m[0]) - h * .2 or g.uniform() < gone or any(q[0] - .05 < m[0] < q[1] + .05 and q[2] - .05 < m[1] < q[3] + .05 for q in T.holes): continue
            u = V - m; u = u * (1 - joint / np.maximum(np.linalg.norm(u, axis=1, keepdims=True), .05)); n = len(V); j = z + g.normal(0, jut); A = m + u * .80 + (0, 0, j) + g.normal(0, .006, (n, 3)); B = m + u + (0, 0, j - .055); C = m + u + (0, 0, z - .2); V = np.vstack([A, B, C, m + (0, 0, j + dome_)]); F = [(k, (k + 1) % n, 3 * n) for k in range(n)] + [f for o in (0, n) for k in range(n) for f in ((o + n + k, o + n + (k + 1) % n, o + (k + 1) % n), (o + n + k, o + (k + 1) % n, o + k))]; L.append((V, np.array(F), None))
    stones(T, L, i)
def heap(T, i, x0, x1, n=9, r=.2, z=(.12, .5), y=0., k=.16):
    """What has come down and lies at the foot."""
    g = T.g; [T.add(rough((x := g.uniform(x0, x1), y + (q := r * g.uniform(.5, 1.25)) * .35, g.uniform(*z)), np.array([1.2, .8, 1.]) * q, g, 0 if n > 10 or q < r else 1, k), T.c(i, g.uniform(.85, 1.12))) for _ in range(int(n))]
def drift(T, stuff, h=.5, deep=.7, k=.5, seed=None):
    """Sand, snow, earth, blown or slid against it."""
    s = seed or int(T.g.integers(1, 99)); X, Z = np.linspace(T.x0, T.x1, 15), np.linspace(0, 1, 5); gx, gz = np.meshgrid(X, Z); H = h * (1 + 1.1 * k * nz(np.column_stack([X * .8, X * 0 + s, X * 0]), 1., s)); H = np.maximum(H, .05); D = deep * (.65 + .5 * H / h); V = np.column_stack([gx.ravel(), (H[None] * (1 - gz) ** 1.7).ravel() - .04, (gz * D[None]).ravel() - .02]); V[:, 1] += nz(V, 2.2, s) * .04; T.add((V, grid(None, 14, 4)[:, ::-1], None), stuff)
def tufts(T, stuff, n=60, l=.4, z=(.05, .5), w=.02, y=0.): g = T.g; P = np.column_stack([g.uniform(T.x0, T.x1, int(n)), np.full(int(n), y), g.uniform(*z, int(n))]); T.add(blades(P, g.normal(0, .35, (int(n), 3)) + (0, 1, .2), g, int(n), l, w), stuff)
def row(T, step_, jit=.15): n = max(1, round((T.x1 - T.x0) / step_)); w = (T.x1 - T.x0) / n; return [(T.x0 + w * (k + .5) + T.g.normal(0, jit * w * .4), w) for k in range(n)]
def bar(T, a, b, w, d, i, **k): T.add(plank(a, b, w, d, T.g, **k), T.c(i, T.g.uniform(.88, 1.12)) if isinstance(i, int) else i)

# ------------------------------------------------------------------------------------------------ styles
@style('brick stone shade#17151a', 'coping', 'plinth', piers=None, panel=None, loose=26)
def w_brick(T):
    """brick in lying courses, piers and sunk panels, some bricks out"""
    g = T.g; n = T.dial('piers', None); n = int(g.integers(1, 4)) if n is None else n; X = [q[0] for q in row(T, (T.x1 - T.x0) / max(n, 1), 0)] if n else []; w = .30; f = lambda V: .02 * nz(V, 1.1, T.s) + .12 * np.max([np.zeros(len(V))] + [(np.abs(V[:, 0] - x) < w).astype(float) for x in X], 0); face(T, 0, f, 20, 8)
    for x in X: T.add(block(x - w, x + w, -.05, T.top(x) - .1, -.05, .17, g, .008, .03), T.c(0, 1.06)); T.add(block(x - w - .07, x + w + .07, T.top(x) - .42, T.top(x) - .24, -.05, .25, g), T.c(1))
    L = []
    for _ in range(int(T.dial('loose', 26))):
        x, y = g.uniform(T.x0 + .2, T.x1 - .2), g.uniform(.2, T.h - .4); y = round(y / .13) * .13
        if y < T.top(x) - .15 and free(T, x - .15, x + .15, y, y + .1) == [(x - .15, x + .15)]: z = .02 + (.13 if any(abs(x - q) < w for q in X) else 0); L.append(block(x - .14, x + .14, y, y + .11, z - .03, z + g.uniform(.03, .10), g, .006, .015))
    stones(T, L, 0, 1.6)
@style('ashlar mortar_', 'coping', 'plinth', far='tower')
def w_ashlar(T):
    """dressed blocks in courses, some proud, some gone"""
    backing(T, T.st('shade')); d = T.dial('size', T.g.uniform(.75, 1.2)); courses(T, 0, .46 * d, .92 * d, .022, .010, .045, T.dial('gone', .02))
@style('stone mud', 'torn', 'rubble', post='crag', low='drystone', far='crags')
def w_rubble(T):
    """stones as they came, in much mortar"""
    backing(T, T.c(1), -.07); d = T.dial('size', T.g.uniform(1.15, 1.6)); cells(T, 0, .56 * d, .42 * d, .045, .035)
@style('slate', 'torn', 'rubble', post='crag', low='drystone', far='crags')
def w_drystone(T):
    """flat stones laid without mortar, dark between them"""
    backing(T, T.st('pit')); courses(T, 0, .27, .82, .05, .022, .02, .03, gap=.006, vary=.45)
@style('plaster brick beam', 'beam', 'plinth', far='roofs')
def w_plaster(T):
    """plaster that has come off in sheets, brick under it"""
    g = T.g; s = T.s; n = int(T.dial('bare', 3)); C = [(g.uniform(T.x0 + .4, T.x1 - .4), g.uniform(.3, T.h - .6), g.uniform(.45, .85), g.uniform(.3, .75)) for _ in range(n)]; bare = lambda x, y: min([((x - c[0]) / c[2]) ** 2 + ((y - c[1]) / c[3]) ** 2 for c in C] + [9]) ** .5 + .35 * nz(A3(x * 2, y * 2, 0)[None], 1.6, s)[0]; f = lambda V: .02 * nz(V, .8, s) - .07 * np.array([bare(x, y) < 1 for x, y in V[:, :2]]); face(T, 0, f, 26, 24); L = []
    for j in range(int(T.h / .15)):
        y = j * .15
        for k in range(int((T.x1 - T.x0) / .32) + 1):
            x = T.x0 + k * .32 + .16 * (j % 2)
            if x + .3 < T.x1 and bare(x + .15, y + .07) < .93 and y + .15 < T.top(x) and free(T, x, x + .3, y, y + .13) == [(x, x + .3)]: L.append(block(x, x + .295, y, y + .135, -.09, -.02 + g.normal(0, .012), g, .005, .012))
    stones(T, L[:60], 1, 1.4)
@style('plaster beam brick', 'eaves', 'plinth', post='timber', low='fence', far='roofs')
def w_timber(T):
    """a house of beams with plaster between them, its upper floor further out"""
    g = T.g; j = T.dial('jetty', .22 if T.h > 4 else 0); m = T.h * .5; f = lambda V: .012 * nz(V, 1., T.s) + np.where(V[:, 1] > m, j, 0); face(T, 0, f, 12, 22); w = .17; z = .07
    for y, q, e in ((.12, 0, .2), (m - .10, 0, .2), (m + .12, j, .24), (T.h - .1, j, .2)): [bar(T, (a, y, q + z - .02), (b, y, q + z - .02), e, .16, 1) for a, b in free(T, T.x0, T.x1, y - .1, y + .1)]
    for y0, y1, q in ((.2, m - .2, 0), (m + .22, T.h - .2, j)):
        X = [T.x0 + .09] + [r[0] for r in row(T, .95, .4)][1:-1] + [T.x1 - .09]
        for x in X: free(T, x - .1, x + .1, y0 + .3, y1 - .3) == [(x - .1, x + .1)] and bar(T, (x, y0, q + z), (x + g.normal(0, .02), y1, q + z), w, .15, 1, bow=.008)
        for a, b in zip(X, X[1:]): b - a > .5 and g.uniform() < .55 and free(T, a, b, y0, y1) == [(a, b)] and bar(T, (a + .06, y0 + .02, q + z - .02), (b - .06, y1 - .02, q + z - .02) if g.uniform() < .7 else (b - .06, (y0 + y1) / 2, q + z - .02), .13, .12, 1)
    if j: [bar(T, (x, m - .02, .0), (x, m - .02, j + .13), .15, .16, 1, n=(0, 1, 0), seg=1) for x, _ in row(T, .62, .2)]
@style('oak beam blackiron', 'ragged', 'none', post='timber', low='fence', far='roofs')
def w_planks(T):
    """upright boards of every width, battens across, nails, one missing"""
    g = T.g; backing(T, T.st('pit'), -.09, .4); x = T.x0; L = []
    while x < T.x1 - .05:
        w = min(g.uniform(.20, .38), T.x1 - x); c = x + w / 2; t = T.top(c) + g.uniform(-.22, .06); x += w
        if g.uniform() < T.dial('gone', .06): t = g.uniform(.6, 1.6)
        for a, b in ([(-.04, t)] if free(T, c - .1, c + .1, .4, T.h - .4) == [(c - .1, c + .1)] else [r for h in T.holes[:3] if h[0] - .1 < c < h[1] + .1 for r in ((-.04, h[2]), (h[3], t))]): b - a > .15 and bar(T, (c, a, g.normal(0, .012)), (c + g.normal(0, .012), b, g.normal(0, .02)), w - .014, .05, 0, ragged=.09, bow=.006)
    for y in (T.h * .14, T.h * .5, T.h * .84):
        for a, b in free(T, T.x0, T.x1, y - .1, y + .1): b - a > .4 and (bar(T, (a, y + g.normal(0, .03), .06), (b, y + g.normal(0, .03), .06), .19, .07, 1), [T.add(lump(.028, g, (u, y + g.normal(0, .04), .10), 0, 0), T.c(2)) for u in np.arange(a + .15, b, .42)])
@style('bark moss pole', 'none', 'grass', post='timber', low='logs', far='trees')
def w_logs(T):
    """a house of logs, moss between them, ends that cross"""
    g = T.g; r = T.dial('thick', .19); y = r * .8; backing(T, T.c(1), -.04)
    while y < T.h + .1:
        q = r * g.uniform(.86, 1.1)
        for a, b in free(T, T.x0, T.x1, y - r * .6, y + r * .6):
            if y < T.top((a + b) / 2) + .1: P = np.linspace((a, y, -.05), (b, y, -.05), 4) + g.normal(0, .014, (4, 3)); P[:, 0] = np.linspace(a, b, 4); T.add(tube(P, q, 7), T.c(0, g.uniform(.86, 1.14)))
        y += q * 1.82
    [T.add(tube([(x, -.05, -.02), (x, T.top(x) + .02, -.02)], .15, 7), T.c(2)) for x in ((T.x0 + .16, T.x1 - .16) if T.x1 - T.x0 > 3 else ())]
@style('pole rope twig', 'none', 'grass', post='timber', low='palisade', far='trees', points=True)
def w_palisade(T):
    """stakes side by side, sharpened, lashed"""
    g = T.g; backing(T, T.st('pit'), -.14, .85)
    for x, w in row(T, T.dial('thick', .36), .2):
        t = T.top(x) + g.uniform(-.35, .1); q = w * .54; hit = [h for h in T.holes if h[0] < x < h[1]]
        for a, b, tip in ([(-.05, t, 1)] if not hit else [(-.05, hit[0][2], 0), (hit[0][3], t, 1)]):
            if b - a > .3: P = [(x, a, 0), (x + g.normal(0, .03), (a + b) / 2, g.normal(0, .03)), (x, b - .42 * tip, 0)] + ([(x, b, 0)] if tip else []); T.add(tube(P, [q, q * .96, q * .9] + ([.02] if tip else []), 7), T.c(0, g.uniform(.82, 1.12)))
    for y in (T.h * .26, T.h * .70): [bar(T, (a, y, .17), (b, y + g.normal(0, .05), .17), .13, .10, 0) for a, b in free(T, T.x0, T.x1, y - .1, y + .1)]; [T.coil((x, y, .10), (.7, .7, 0), (.10, .17), 1.6, .022, stuff=T.c(1), n=7) for x, _ in row(T, .9, .4)]
@style('bark leafs moss', 'none', 'roots', post='trunk', low='logs', far='trees')
def w_trunks(T):
    """a wood that has closed: trunks shoulder to shoulder, roots that hold on to each other"""
    g = T.g; X = row(T, T.dial('thick', .86), .5); face(T, T.st('shade#1a1c16'), lambda V: -.2 + .1 * nz(V, 1.2, T.s), 8, 5, -.4, top=lumpy(T, .72))
    for k, (x, w) in enumerate(X):
        r = w * g.uniform(.40, .60); z = -.12 + (.16 if k % 2 else -.10); lean = g.normal(0, .10); t = T.top(x) + g.uniform(-.3, .2); P = [(x + lean * q, y, z + g.normal(0, .03)) for q, y in ((0, -.06), (.05, .35), (.3, 1.4), (.7, 3.), (1., t))]; R = r * np.array([1.45, 1.06, .92, .84, .80]); m = tube(P, R, 9, shape=lambda a, i: 1 + .12 * np.cos(5 * a + k) * (1.6 if i < 2 else .7)); T.add(m, T.c(0, g.uniform(.80, 1.12)))
        for s in (-1, 1): limb(T, [(x + s * r * .5, .42, z + r * .6), (x + s * r * 1.1, .14, z + r * 1.2), (x + s * r * g.uniform(1.5, 2.2), .02, z + r * g.uniform(1.2, 1.9))], r * .30, .05, T.c(0, .92), 5, 2)
        if g.uniform() < .5: y = g.uniform(1.2, 3.4); a = g.uniform(-.8, .8); limb(T, [(x + lean * .4, y, z + r * .6), (x + a * .5, y + .3, z + r + .20), (x + a, y + .75, z + r + .30)], r * .26, .03, T.c(0), 5, 2)
@style('twig pole daub', 'none', 'grass', post='timber', low='wattle', far='trees')
def w_wattle(T):
    """withies woven round stakes, clay thrown on, fallen off again"""
    g = T.g; X = [q[0] for q in row(T, .72, .1)]; X = [T.x0 + .06, *X, T.x1 - .06]; h = T.dial('band', .27); y = h * .4; k = 0; backing(T, T.st('pit'), -.12)
    [T.add(tube([(x, -.05, 0), (x + g.normal(0, .03), T.top(x) + g.uniform(0, .25), 0)], .052, 5), T.c(1)) for x in X]
    while y < T.h:
        for a, b in free(T, T.x0, T.x1, y - .05, y + .05):
            Q = sorted([a, b] + [x for x in X if a + .05 < x < b - .05]); P = [(x, y + g.normal(0, .02), .075 * (1 if (i + k) % 2 else -1)) for i, x in enumerate(Q)]; y < T.top((a + b) / 2) and len(P) > 1 and T.add(tube(P, h * .42, 4, flat=.36), T.c(0, g.uniform(.75, 1.25)))
        y += h * .92; k += 1
    for _ in range(int(T.dial('daub', 3))): x, y = g.uniform(T.x0 + .6, T.x1 - .6), g.uniform(.5, T.h - .7); not any(q[0] - .5 < x < q[1] + .5 for q in T.holes) and T.add(wob(put(dome(1, .15, 11, 2), (x, y, .05), (90, 0, 0), (g.uniform(.4, .8), g.uniform(.3, .6), 1)), g, .07, 5), T.c(2))
@style('leaf leafs twig glow_#a83040', 'none', 'grass', post='bush', low='hedge', far='trees', flowers=0)
def w_hedge(T):
    """a hedge, clipped once and grown out"""
    g = T.g; s = T.s; k = T.dial('wild', g.uniform(.5, 1.2)); f = lambda V: .10 + .22 * k * nz(V, .9, s) + .10 * nz(V, 2.8, s + 1); m = face(T, 0, f, 18, 16, -.45); at = m[0][g.integers(0, len(m[0]), 170)]; at = at[at[:, 2] > -.3]; T.add(blades(at, g.normal(0, .8, (len(at), 3)) + (0, .5, 1.), g, len(at), .24, .10), T.c(1)); [limb(T, [(x, -.05, .1), (x + g.normal(0, .1), .4, .22), (x + g.normal(0, .3), .9, .14)], .07, .02, T.c(2), 5, 2) for x, _ in row(T, .8, .5)]
    if T.dial('flowers', 0): [T.add(lump((.07, .07, .05), g, p + (0, 0, .06), .2, 0), T.c(3)) for p in at[:int(T.d['flowers'])]]
@style('twig#4a3a30 shade nail', 'none', 'none', post='thorn', low='thorn', far='trees')
def w_thorn(T):
    """briars as thick as an arm, thorns as long as a hand"""
    g = T.g; face(T, T.st('root#2a221c'), lambda V: -.16 + .22 * nz(V, 1.1, T.s), 12, 8, -.4, top=lumpy(T, .70, .2)); W = []; n = int(T.dial('many', 22) * (T.x1 - T.x0) / 4.68 + 1)
    for _ in range(n): x = g.uniform(T.x0, T.x1); d = g.choice([-1, 1]) * g.uniform(.8, 2.4); y = g.uniform(.7, 1.05) * T.h; P = [(x, -.05, g.uniform(-.1, .3)), (x + d * .15, y * .55, g.uniform(0, .45)), (x + d * .45, y * .95, g.uniform(0, .5)), (x + d * .8, y * .8, g.uniform(0, .45)), (x + d, y * .42, g.uniform(-.1, .3))]; r = g.uniform(.045, .10); W.append(limb(T, np.clip(P, (T.x0, -.1, -.3), (T.x1, 9, .6)), r, r * .4, T.c(0, g.uniform(.7, 1.3)), 4, 2))
    L = [thorn(p, g.normal(0, 1, 3) * (1, .7, .6) + (0, .2, .7), g.uniform(.16, .34), .030, 3) for P in W for p in P[g.integers(1, len(P) - 1, 10)]]; T.add(many(L)[:2] + (None,), T.c(2))
@style('mud root moss stone', 'turf', 'roots', post='trunk', low='roots', far='trees')
def w_roots(T):
    """a bank of earth, held by the roots of something above it"""
    g = T.g; s = T.s; m = face(T, 0, lambda V: .10 * nz(V, .8, s) + .05 * nz(V, 2.4, s + 1) + .12 * (1 - V[:, 1] / T.h), 14, 12, -.35)
    for x, w in row(T, .66, .9):
        r = g.uniform(.06, .19); y = T.top(x); P = [(x, y + .05, .0), (x + g.normal(0, .12), y * .78, .16 + r), (x + g.normal(0, .3), y * .5, .18 + r), (x + g.normal(0, .45), y * .22, .22 + r), (x + g.normal(0, .6), -.03, g.uniform(.25, .75))]; Q = limb(T, np.clip(P, (T.x0 + r, -.1, -1), (T.x1 - r, 9, 1)), r, r * .35, T.c(1, g.uniform(.8, 1.2)), 5, 2)
        for p in Q[g.integers(2, 7, 2 if r > .1 else 1)]: d = g.normal(0, .4); limb(T, [p, p + (d * .5, -.3, .05), p + (d, -.7 * g.uniform(.6, 1.2), .0)], r * .5, .012, T.c(1), 4, 1)
    heap(T, 3, T.x0 + .2, T.x1 - .2, 4, .22, (.1, .4)); T.add(rough((g.uniform(T.x0 + .6, T.x1 - .6), T.h * g.uniform(.35, .7), .05), (.42, .30, .2), g, 1), T.c(3))
@style('rock rock#3e4240', 'none', 'rubble', post='crag', low='boulders', far='crags')
def w_rock(T):
    """living rock: buttresses, ledges, clefts"""
    s = T.s; k = T.dial('wild', T.g.uniform(.8, 1.35)); f = lambda V: k * (.42 * np.abs(nz(V * [1, .35, 1], .55, s)) + .24 * nz(V * [1.2, .5, 1], 1.3, s + 1) + .10 * nz(V, 3., s + 2)) + .22 * (1 - V[:, 1] / T.h) - .10; v, F, _ = face(T, 0, f, 20, 20, -.4); q = [i for i in range(len(v)) if .6 < v[i, 1] < T.h - .4]; [T.add(rough(v[i] + (0, 0, -.05), (.34, .15, .22), T.g, 0, .2), T.c(0, 1.1)) for i in T.g.choice(q, 5)] if len(q) > 5 else None
@style('sandstone sandstone#6e5236 sand', 'none', 'drift', post='crag', low='boulders', far='crags', drift='sand')
def w_strata(T):
    """soft rock in layers, the hard ones standing out"""
    g = T.g; s = T.s; n = 14; Y = np.linspace(0, 1, 60); lay = np.repeat(g.uniform(-.14, .22, n), 5)[:60]; f = lambda V: np.interp(V[:, 1] / T.h + .02 * nz(V, .6, s), Y, lay) + .18 * nz(V * [1, .3, 1], .6, s) + .05 * nz(V, 2.4, s + 3); face(T, 0, f, 14, 34, -.4); [T.add(cube((g.uniform(T.x0 + .4, T.x1 - .4), T.h * q, .02), (g.uniform(.6, 1.3), .14, .5), g, .03, .04), T.c(1)) for q in g.uniform(.2, .9, 5)]
def hexes(T, i, x, z, r, y, stuff=None, n=6, drums=(1, 4), tilt=.02):
    g = T.g; k = int(g.integers(*drums)); Y = np.r_[-.06, np.sort(g.uniform(.3, max(.5, y - .3), k - 1)), y]; a0 = g.normal(0, .06)
    for a, b in zip(Y, Y[1:]):
        o = g.normal(0, tilt, 2); A = np.arange(n) / n * TAU + a0; q = r * g.uniform(.96, 1.03); ring_ = lambda y, e: np.column_stack([x + o[0] + np.sin(A) * q * e, np.full(n, y) + (g.normal(0, .02, n) if e < 1 else 0), z + o[1] + np.cos(A) * q * e]); V = np.vstack([ring_(a, 1.), ring_(b - .05, 1.), ring_(b, .90), [x + o[0], b + .01, z + o[1]]]); F = [f for q in (0, n) for j in range(n) for f in ((q + j, q + (j + 1) % n, q + n + (j + 1) % n), (q + j, q + n + (j + 1) % n, q + n + j))] + [(2 * n + j, 2 * n + (j + 1) % n, 3 * n) for j in range(n)]; T.add((V, np.array(F), None), T.c(i, g.uniform(.80, 1.18)))
@style('basalt moss', 'none', 'none', post='prisms', low='prisms', far='stacks')
def w_basalt(T):
    """six-sided columns, broken off at every height"""
    r = T.dial('thick', .27); k = 0
    for z, o, q in ((-.18, 0, 1.), (.12, .5, .80), (.42, 0, .30)):
        for x in np.arange(T.x0 + r * .87, T.x1 - r * .80, r * 1.78):
            x += r * .89 * (o * 2); t = T.top(x) * (q * T.g.uniform(.86, 1.06) if q > .5 else T.g.uniform(.06, .5))
            if x < T.x1 - r * .5 and not any(h[0] - .1 < x < h[1] + .1 and z > -.1 for h in T.holes) and (q > .5 or T.g.uniform() < .5): hexes(T, 0, x, z, r, t)
@style('ice snow', 'icicles', 'drift', post='shards', low='snow', far='bergs', drift='snow')
def w_ice(T):
    """ice in slabs, broken faces, water that has frozen on its way down"""
    g = T.g; s = T.s; m = sheet(lambda V: np.where(dent(T, V) < 0, -.22, .10 * g.normal(0, 1, len(V)) + .30 * nz(V * [1, .4, 1], .6, s) + .1), T.x0, T.x1, -.06, T.h, 9, 9, -.35, T.top); v = m[0][m[1]].reshape(-1, 3); T.add((v, np.arange(len(v)).reshape(-1, 3), None), T.c(0))
    for _ in range(int(9 * (T.x1 - T.x0) / 4.7)): x = g.uniform(T.x0 + .3, T.x1 - .3); not any(q[0] - .3 < x < q[1] + .3 for q in T.holes) and T.add(prism((x, -.05, g.uniform(.05, .3)), (g.normal(0, .12), 1, g.normal(.05, .1)), g.uniform(.14, .32), g.uniform(.5, .62 * T.h), g, 5, .25), T.c(0, g.uniform(.85, 1.35)))
@style('snow rock', 'none', 'none', post='crag', low='snow', far='crags', post_over='snow')
def w_snow(T):
    """a bank of snow with a lip, rock showing through"""
    g = T.g; s = T.s; f = lambda V: .30 * nz(V * [1, .6, 1], .5, s) + .06 * nz(V, 2., s + 1) + .5 * (1 - V[:, 1] / T.h) ** 2 + .34 * np.exp(-((V[:, 1] / T.h - .93) / .07) ** 2) - .05; v, _, _ = face(T, 0, f, 18, 18, -.4); [T.add(rough((x := g.uniform(T.x0 + .5, T.x1 - .5), y := g.uniform(.3, .8) * T.h, f(A3(x, y, 0)[None])[0] - .06), (g.uniform(.3, .6), g.uniform(.2, .4), .28), g, 1, .22), T.c(1)) for _ in range(5)]
@style('sand sand bone', 'none', 'none', post='crag', low='sand', far='dunes')
def w_dune(T):
    """a dune that has come this far, ripples, whatever it has buried"""
    g = T.g; s = T.s; nu, nv = 24, 22; X, Q = np.linspace(T.x0, T.x1, nu + 1), np.linspace(0, 1, nv + 1); gx, gq = np.meshgrid(X, Q); H = np.array([T.top(x) for x in X]) * (.82 + .16 * np.sin(X * 1.1 + s)); V = np.column_stack([gx.ravel(), (H[None] * np.sin(gq * math.pi / 2) ** 1.15).ravel() - .05, (.95 - 1.9 * gq ** 1.25).ravel()]); V[:, 2] += .16 * nz(V, .6, s); rip = .022 * np.sin(V[:, 1] * 17 + 2.4 * nz(V, .8, s + 2) + V[:, 0] * .7); V += np.column_stack([rip * 0, rip * .7, rip]); T.add((V, grid(None, nu, nv), None), T.c(0))
    x = g.uniform(T.x0 + 1.3, T.x1 - 1.6); [T.add(tube(spline([(x + k * .42, .2, .55), (x + k * .42 + .03, 1.5 - k * .16, .78), (x + k * .42 + .1, 2.3 - k * .25, .34)], 3), np.linspace(.085, .03, 7), 6), T.c(2)) for k in range(4)] if T.dial('buried', 'ribs') == 'ribs' else None
@style('reed reed#5c5a34 bark#3a2c20', 'none', 'none', post='reeds', low='reeds', far='trees')
def w_reeds(T):
    """reeds higher than a man, cattails, dark behind them"""
    g = T.g; k = (T.x1 - T.x0) / 4.68; face(T, T.st('grass#34341e'), lambda V: -.3 + .1 * nz(V, 1., T.s), 8, 4, -.5, top=lumpy(T, .52, .12))
    for i, n, z, h in ((1, 170, (-.35, .0), 1.0), (0, 170, (-.1, .5), .86)):
        n = int(n * k); x = g.uniform(T.x0, T.x1, n); P = np.column_stack([x, np.full(n, -.05), g.uniform(*z, n)]); H = np.array([T.top(v) for v in x]) * h; q = blades(P, g.normal(0, .06, (n, 3)) + (0, 1, .04), g, n, H, .044, 2, .04); V = q[0]; V[:, 0] = np.clip(V[:, 0], T.x0, T.x1); T.add((V, q[1], None), T.c(i))
    for _ in range(int(11 * k)): x = g.uniform(T.x0 + .1, T.x1 - .1); t = T.top(x) * g.uniform(.6, .95); z = g.uniform(0, .45); d = g.normal(0, .12); T.add(tube([(x, 0, z), (x + d, t, z)], [.014, .010], 3), T.c(1)); T.add(tube([(x + d, t - .02, z), (x + d * 1.05, t + .06, z), (x + d * 1.1, t + .30, z), (x + d * 1.1, t + .34, z)], [.02, .045, .045, .01], 6), T.c(2))
@style('board beam blackiron tar', 'gunwale', 'none', post='mast', low='gunwale', far='masts')
def w_hull(T):
    """a ship's side: strakes one over the other, wales, bolts"""
    g = T.g; out_ = lambda y: .30 * math.sin(min(1, y / T.h) * math.pi * .72) ** .8 - .12; n = 13; H = T.h / n; backing(T, T.c(3), -.16)
    for j in range(n):
        y = j * H; d = .018 * (j % 2); wale = j in (int(n * .45), int(n * .86)); t = .10 if wale else .045
        for a, b in free(T, T.x0, T.x1, y + .02, y + H - .02):
            cut_ = [a, *(c for c in (g.uniform(T.x0 + .6, T.x1 - .6),) if a + .4 < c < b - .4), b]
            for p, q in zip(cut_, cut_[1:]): z0, z1 = out_(y), out_(y + H); bar(T, (p, y + H / 2, (z0 + z1) / 2 + .02 + (.05 if wale else 0)), (q, y + H / 2, (z0 + z1) / 2 + .02 + (.05 if wale else 0)), H * 1.16, t, 1 if wale else 0, n=(0, -(z1 - z0) - .035, H), seg=3, bow=.002)
    [T.add(lump(.030, g, (x + s * .1, (j + .5) * H, out_((j + .5) * H) + (.13 if j in (int(n * .45), int(n * .86)) else .065)), 0, 0), T.c(2)) for x, _ in row(T, 1.15, .05) for j in range(0, n, 2) for s in (-1, 1) if free(T, x - .15, x + .15, j * H, j * H + H) == [(x - .15, x + .15)]]
@style('oak beam rope', 'deck', 'none', post='mast', low='gunwale', far='masts')
def w_ribs(T):
    """the inside of a ship: planks, and its ribs bending over whoever is in there"""
    g = T.g; n = 11; H = T.h / n; [bar(T, (a, (j + .5) * H, -.05), (b, (j + .5) * H, -.05), H * .97, .05, 0, seg=2) for j in range(n) for a, b in free(T, T.x0, T.x1, j * H, j * H + H)]
    for x, _ in row(T, 1.0, .02):
        if free(T, x - .12, x + .12, .5, T.h - .5) != [(x - .12, x + .12)]: continue
        P = spline([(x, -.05, .30), (x, T.h * .22, .12), (x, T.h * .6, .10), (x, T.h * .86, .30), (x, T.h * .99, .62)], 2)
        for a, b in zip(P, P[1:]): bar(T, a, b + (b - a) * .06, .17, .20, 1, n=(0, .1, 1), seg=1)
        T.add(plank((x, T.h * .72, .16), (x, T.h * .96, .60), .12, .13, g, (0, -1, 1)), T.c(1))
    [bar(T, (T.x0, y, .24), (T.x1, y, .24), .16, .10, 1) for y in (T.h * .36,) if free(T, T.x0, T.x1, y - .1, y + .1) == [(T.x0, T.x1)]]
@style('coral#8c6a5c coral coral#c8a05c shell', 'none', 'none', post='coral', low='coral', far='coral')
def w_coral(T):
    """a reef: brain and horn and fan, holes where something lives"""
    g = T.g; s = T.s; f = lambda V: .34 * nz(V, .75, s) + .16 * np.abs(nz(V, 2.1, s + 1)) - .22 * (nz(V, 1.6, s + 5) > .30); m = face(T, 0, f, 17, 17, -.4); v = m[0]; ok = [i for i in range(len(v)) if .3 < v[i, 1] < T.h - .5 and abs(v[i, 0]) < T.x1 - .35]; pick = lambda k: [v[i] for i in g.choice(ok, k)] if ok else []; k = (T.x1 - T.x0) / 4.7
    [T.add(put(dome(1, .7, 9, 3), p, (90 - g.uniform(0, 40), 0, 0), g.uniform(.2, .42)), T.c(2, g.uniform(.85, 1.1))) for p in pick(int(5 * k) + 1)]; [staghorn(T, p, unit(g.normal(0, .4, 3) + (0, .5, 1)), g.uniform(.35, .7), T.c(1, g.uniform(.85, 1.15))) for p in pick(int(4 * k) + 1)]
    for p in pick(int(4 * k)): [T.add(tube([p + (d := A3(g.normal(0, .12), g.normal(0, .1), 0)) * .5, p + d + (0, .08, .22), p + d + (0, .22, .34)], [.05, .06, .075], 6), T.c(3)) for _ in range(3)]
def staghorn(T, p, d, l, stuff, r=.05, deep=2):
    g = T.g; p = np.array(p, float); q = p + d * l; T.add(tube([p, (p + q) / 2 + g.normal(0, .04, 3) * l, q], [r, r * .8, r * .55], 5), stuff)
    if deep: [staghorn(T, p + d * l * t, unit(d + g.normal(0, .65, 3)), l * .6, stuff, r * .62, deep - 1) for t in ((.55, .8, 1.) if deep > 1 else (.5, 1.))]
@style('canvas pole rope stripes', 'none', 'none', post='tentpole', low='rope', far='tents')
def w_canvas(T):
    """sailcloth stretched between poles, laced, patched, breathing"""
    g = T.g; n = int(T.dial('panels', g.integers(2, 4))); X = np.linspace(T.x0 + .08, T.x1 - .08, n + 1); 
    for k, (a, b) in enumerate(zip(X, X[1:])):
        nu, nv = 9, 9; V = []; ph = g.uniform(0, 6)
        for j in range(nv + 1):
            for i in range(nu + 1): u, v = i / nu, j / nv; t = T.top(a + (b - a) * u) - .12 - .34 * math.sin(u * math.pi) * v ** 3; y = .05 + (t - .05) * v; V.append((a + (b - a) * u, y, -.06 - .26 * math.sin(u * math.pi) * math.sin(v * math.pi) ** .7 + .04 * math.sin(u * 9 + v * 6 + ph)))
        V = np.array(V); U = V[:, :2].copy(); T.add((V, grid(None, nu, nv), U), T.c(3 if k % 2 and T.dial('striped', g.uniform() < .5) else 0, g.uniform(.86, 1.1))); [T.add((V[[q, q + 1, q + nu + 1, q + nu + 2]] * (1, 1, 1) + (0, 0, .03), np.array([(0, 1, 3), (0, 3, 2)]), None), T.c(0, .75)) for q in [(nu + 1) * int(g.integers(1, 7)) + int(g.integers(1, 7))]]
    for x in X: T.pole((x, -.05, .02), (x + g.normal(0, .03), T.h + g.uniform(.05, .25), .0), .065, .05, T.c(1), k=4); [T.coil((x, T.h * q, .02), (0, 1, 0), .075, 1.6, .018, stuff=T.c(2), n=6) for q in (.2, .55, .92)]
    T.rope([(a, T.h - .02 - .25 * (i % 2), .05) for i, a in enumerate(np.linspace(T.x0, T.x1, 2 * n + 1))], .020, stuff=T.c(2), n=4); [T.rope([(x, T.h * .95, .04), (x + g.normal(0, .15), .02, .75)], .014, stuff=T.c(2), n=4, k=1) for x in X[1:-1]]
@style('ashlar tapestry brass', 'corbel', 'plinth', post='pier', far='tower')
def w_tapestry(T):
    """a wall somebody hung with pictures"""
    backing(T, T.st('shade')); courses(T, 0, .62, 1.2, .012, .008, .05); g = T.g; n = int(T.dial('many', g.integers(1, 3))); W = (T.x1 - T.x0) / n
    for k in range(n): x = T.x0 + W * (k + .5); w = min(W * .84, 3.0) / 2; y = T.h - .7; T.add(tube([(x - w - .12, y, .16), (x + w + .12, y, .16)], .04, 6), T.c(2)); [T.add(lump(.075, g, (x + s * (w + .14), y, .16), 0, 0), T.c(2)) for s in (-1, 1)]; drape(T, (x - w, y, .13), (x + w, y, .13), T.h * T.dial('long', .66), T.c(1) if k % 2 == 0 or T.word(1) != 'tapestry' else T.st('war'), T.st('sack'), 3, .045, .05, 12, 7)
@style('panel panel#2a201c brass', 'cornice', 'skirting', post='timber', low='parapet', far='tower')
def w_panel(T):
    """wainscot: frames, sunk boards, a frieze, pilasters"""
    g = T.g; face(T, 0, lambda V: V[:, 0] * 0 - .04, 6, 4); n = int(T.dial('bays', g.integers(3, 6))); X = np.linspace(T.x0, T.x1, n + 1); Y = [.32, T.h * .42, T.h * .46, T.h - .55]
    for a, b in zip(X, X[1:]):
        for y0, y1 in ((Y[0], Y[1]), (Y[2], Y[3])):
            if free(T, a, b, y0, y1) != [(a, b)]: continue
            T.add(block(a + .17, b - .17, y0 + .10, y1 - .10, -.05, .035, g, .003, .07), T.c(1, g.uniform(.9, 1.15)))
    [bar(T, (a, y, .03), (b, y, .03), w, .09, 0) for y, w in ((Y[0] - .06, .16), ((Y[1] + Y[2]) / 2, .14), (Y[3] + .06, .16)) for a, b in free(T, T.x0, T.x1, y - .05, y + .05)]; [free(T, x - .06, x + .06, 1, T.h - 1) == [(x - .06, x + .06)] and (bar(T, (x, .26, .05), (x, Y[3] + .1, .05), .17, .12, 0), T.add(lump((.07, .07, .05), g, (x, Y[3] + .06, .12), .1, 0), T.c(2))) for x in np.clip(X, T.x0 + .09, T.x1 - .09)]
def case(T, i, bays, rows, deep=.34, y0=.18, y1=None):
    """Shelves: back, uprights, boards. Gives the hole of every shelf."""
    g = T.g; y1 = y1 or T.h - .30; T.add((A3(T.x0, -.05, -deep, T.x1, -.05, -deep, T.x1, y1, -deep, T.x0, y1, -deep).reshape(4, 3), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); X, Y = np.linspace(T.x0 + .05, T.x1 - .05, bays + 1), np.linspace(y0, y1, rows + 1); [bar(T, (x, -.05, -deep / 2 + .02), (x, y1 + .05, -deep / 2 + .02), .10, deep + .06, i, seg=1) for x in X]; [bar(T, (T.x0, y, -deep / 2), (T.x1, y, -deep / 2), .06, deep, i, seg=2, bow=.006) for y in Y]; T.add(block(T.x0, T.x1, y1, y1 + .24, -deep, .08, g, .004), T.c(i)); T.add(block(T.x0, T.x1, -.05, y0, -deep, .05, g, .004), T.c(i)); return [(a + .06, b - .06, c + .035, d - .035) for c, d in zip(Y, Y[1:]) for a, b in zip(X, X[1:])]
@style('panel books paper brass', 'cornice', 'none', post='stack', low='stack', far='stacks')
def w_books(T):
    """bookshelves to the ceiling, gaps where something was taken"""
    g = T.g; k = max(1, round((T.x1 - T.x0) / 1.5)); W = case(T, 0, k, 7 if T.h > 4 else 3)
    for a, b, c, d in W:
        if free(T, a, b, c, d) != [(a, b)]: continue
        q = g.uniform(.62, .95) if g.uniform() < .7 else g.uniform(.2, .5); h = (d - c); T.add((A3(a, c, -.12, a + (b - a) * q, c, -.12, a + (b - a) * q, c + h * .84, -.12, a, c + h * .84, -.12).reshape(4, 3), np.array([(0, 1, 2), (0, 2, 3)]), np.array([(o := g.uniform(0, 3)) + a, .04 + .45 * (r := g.integers(0, 2)), o + a + (b - a) * q, .04 + .45 * r, o + a + (b - a) * q, .40 + .45 * r, o + a, .40 + .45 * r]).reshape(4, 2)), T.c(1)); x = a + g.uniform(0, .3)
        while x < a + (b - a) * q - .1: w = g.uniform(.05, .10); t = h * g.uniform(.66, .92); T.add(block(x, x + w, c, c + t, -.2, g.uniform(-.09, -.01), g, .002, .008), T.st(g.choice(['hide#4c2c22', 'hide#2e3428', 'hide#5a4a34', 'hide#26262e', 'hide#6a3a2a']))); x += w + g.uniform(.05, .45)
        if g.uniform() < .35: x = b - .18; [T.add(slab((x, c + .05 * j, -.14), (.22, .046, .17), (0, g.uniform(-14, 14), 0)), T.st(g.choice(['hide#5a4030', 'paper', 'hide#30343a']))) for j in range(int(g.integers(2, 5)))]
    if T.dial('ladder', g.uniform() < .5): x = g.uniform(T.x0 + .8, T.x1 - .8); [bar(T, (x + s * .2, 0, .55), (x + s * .17, T.h * .84, .08), .05, .05, 0, seg=1) for s in (-1, 1)]; [bar(T, (x - .2, y, .55 - .56 * y / T.h), (x + .2, y, .55 - .56 * y / T.h), .04, .04, 0, seg=1) for y in np.arange(.4, T.h * .8, .45)]
GOODS = {}
def good(T, w, p, s_):
    """Something on a shelf: jar, skull, box, scroll, bottle, urn, candle, book. s_: how much room it has."""
    g = T.g; x, y, z = p; q = s_ * g.uniform(.75, 1.)
    if w in ('jar', 'bottle', 'urn'): R = dict(jar=[(.30, 0), (.34, .4), (.30, .64), (.20, .72), (.24, .90), (0, .92)], bottle=[(.24, 0), (.25, .45), (.09, .62), (.09, .95), (0, .96)], urn=[(.17, 0), (.12, .10), (.34, .44), (.28, .68), (.14, .76), (.20, .84), (0, .98)])[w]; T.add(put(lathe(R, 6), p, (0, 0, 0), q), T.st(g.choice(['clear#4e6a58', 'clear#6a5a34', 'clear#5a4a5e', 'pot'] if w == 'jar' else ['clear#2e4a38', 'clear#4a3020', 'clear#3c4a5a'] if w == 'bottle' else ['pot#6a4a38', 'patina', 'bronze'])))
    elif w == 'skull': skull(T, (x, y + q * .30, z), q * .36, None, g.uniform(-30, 30), jaw=False)
    elif w == 'box': T.add(cube(p, (q * .7, q * .5, q * .6), g, .004, .012, (0, g.uniform(-15, 15), 0)), T.st(g.choice(['oak', 'beam#4a3426', 'iron'])))
    elif w == 'scroll': [T.add(tube([(x + d, y + .05 * q + e, z - .1), (x + d, y + .05 * q + e, z + .16)], .06 * q * 1.4, 6), T.st('paper', None)) for d, e in ((-.1 * q, 0), (.08 * q, 0), (0, .14 * q))]
    elif w == 'candle': T.add(tube([(x, y, z), (x, y + q * .7, z)], .06 * q * 1.3, 6), T.st('wax')); T.add(lump((.03, .06, .03), g, (x, y + q * .78, z), 0, 0), T.st('glow'))
    elif w == 'book': [T.add(slab((x, y + .055 * j, z), (.26, .05, .19), (0, g.uniform(-20, 20), 0)), T.st(g.choice(['hide#5a3428', 'hide#2e3a34', 'hide#4a4238']))) for j in range(3)]
@style('oak beam', 'none', 'none', post='stack', low='stack', far='stacks', goods='jar bottle skull box')
def w_shelves(T):
    """shelves with whatever is kept there: goods='jar bottle urn skull box scroll candle book'"""
    g = T.g; W = case(T, 0, max(1, round((T.x1 - T.x0) / 1.55)), 5 if T.h > 4 else 2); G = T.dial('goods', 'jar bottle skull box').split(); n = 0
    for a, b, c, d in W:
        if free(T, a, b, c, d) != [(a, b)]: continue
        x = a + .2; w = G[int(g.integers(0, len(G)))]; s_ = min(.52, (d - c) * .86)
        while x < b - .1: (g.uniform() < .82) and good(T, w if g.uniform() < .75 else g.choice(G), (x, c, g.uniform(-.17, -.08)), s_); x += s_ * g.uniform(.62, .95)
@style('iron blackiron rust brass', 'rail', 'none', post='girder', low='railing', far='chimneys')
def w_iron(T):
    """plates and rivets, girders, rust running from every seam"""
    g = T.g; backing(T, T.c(1), -.06); courses(T, 0, T.dial('size', g.uniform(.8, 1.25)), 1.35, .016, .003, .02, .0, deep=.1, gap=.006, vary=.2); X = [q[0] for q in row(T, 1.56, 0)]
    for x in X:
        if free(T, x - .14, x + .14, .5, T.h - .5) != [(x - .14, x + .14)]: continue
        [bar(T, (x, -.05, z), (x, T.top(x), z), w, .05, 1, seg=1, bow=0, nick=.002) for z, w in ((.19, .26), (.06, .26))]; bar(T, (x, -.05, .12), (x, T.top(x), .12), .06, .16, 1, seg=1, bow=0, nick=.002); T.add(many([lump(.028, g, (x + s * .09, y, .22), 0, 0) for s in (-1, 1) for y in np.arange(.2, T.h - .1, .42)])[:2] + (None,), T.c(3 if T.dial('gilt', 0) else 0, 1.25)); T.spot((x, T.h * .7, .1), .16, rgb('#4a2816'), .55, .9, (x + .06, T.h * .2, .1))
    [T.spot((x, y, .02), g.uniform(.10, .22), rgb('#54301c'), .55, .92, (x + g.normal(0, .05), y - g.uniform(.4, 1.3), .02)) for x, y in zip(g.uniform(T.x0, T.x1, 9), g.uniform(1.4, T.h, 9))]
@style('iron#3c4046 brass#6a5432 copper#4c6e62 blackiron', 'none', 'none', post='pipes', low='railing', far='chimneys')
def w_pipes(T):
    """pipes, flanges, valves, a gauge that has stopped"""
    g = T.g; face(T, 0, lambda V: V[:, 0] * 0 - .08, 5, 4)
    for x, w in row(T, .52, .3):
        if any(h[0] - .15 < x < h[1] + .15 for h in T.holes): continue
        r = g.uniform(.07, .19); i = int(g.choice([0, 1, 2, 2])); z = r + g.uniform(-.02, .1); y = T.top(x) * (1 if g.uniform() < .7 else g.uniform(.5, .8)); P = [(x, -.05, z), (x, y, z)] if y > T.h * .9 else [(x, -.05, z), (x, y - r * 2, z), (x, y, z - r * 1.2), (x, y, -.15)]; T.add(tube(P, r, 8), T.c(i, g.uniform(.85, 1.1))); [T.add(tube([(x, q, z), (x, q + .07, z)], r * 1.35, 8), T.c(3)) for q in np.sort(g.uniform(.2, y - .5, 2))]
    for y in g.uniform(.25, .85, 2) * T.h: free(T, T.x0, T.x1, y - .1, y + .1) == [(T.x0, T.x1)] and T.add(tube([(T.x0, y, .42), (T.x1, y, .42)], .075, 7), T.c(1)); 
    x, y = g.uniform(T.x0 + .8, T.x1 - .8), T.h * .42; T.add(put(tube(ring((0, 0, 0), .24, 11), .028, 5, False), (x, y, .52), (90, 0, 0)), T.c(3, 1.4)); [T.add(tube([(x, y, .5), (x + .24 * math.sin(a), y + .24 * math.cos(a), .52)], .02, 4), T.c(3, 1.4)) for a in (0, TAU / 3, 2 * TAU / 3)]; T.add(tube([(x, y, .2), (x, y, .54)], .04, 5), T.c(1))
@style('blackiron stone bone', 'none', 'none', post='pier', low='railing', far='tower')
def w_bars(T):
    """a cage the whole width of the wall, and what is left in it"""
    g = T.g; T.add(block(T.x0, T.x1, -.05, .28, -.9, .12, g), T.c(1)); T.add(block(T.x0, T.x1, T.h - .4, T.h, -.9, .14, g), T.c(1)); V = A3(T.x0, 0, -.9, T.x1, 0, -.9, T.x1, T.h, -.9, T.x0, T.h, -.9).reshape(4, 3); T.add((V, np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); X = np.linspace(T.x0 + .1, T.x1 - .1, int(T.dial('bars', 17))); bent = g.integers(3, len(X) - 3)
    for i, x in enumerate(X): d = (.17 if i == bent else -.17 if i == bent + 1 else 0); T.add(tube([(x, .2, 0), (x + d, T.h * .32, 0), (x, T.h - .35, 0)] if d else [(x, .2, 0), (x, T.h - .35, 0)], .034, 5), T.c(0))
    [T.add(tube([(T.x0, y, .02), (T.x1, y, .02)], .045, 5, flat=.6), T.c(0)) for y in (T.h * .30, T.h * .62)]; [skull(T, (g.uniform(T.x0 + .5, T.x1 - .5), .38, -.35), .12, T.c(2), g.uniform(-60, 60)) for _ in range(3)]; [T.add(tube([(x := g.uniform(T.x0 + .5, T.x1 - .5), .31, g.uniform(-.7, -.2)), (x + g.normal(0, .4), .33, -.3)], .03, 5), T.c(2)) for _ in range(5)]; links(T, [(x := g.uniform(-1, 1), T.h - .4, -.3), (x + .05, T.h * .45, -.28)], .06)
@style('skulls bone shade', 'skulls', 'bones', post='spine', low='bones', far='ribs')
def w_bone(T):
    """an ossuary wall: skulls in rows, long bones in stacks between them"""
    g = T.g; face(T, 0, lambda V: .02 * nz(V, 2, T.s), 10, 8); 
    for y in (T.h * .30, T.h * .62) if T.h > 2 else (T.h * .5,): [skull(T, (x, y, .02), .19, T.c(1, g.uniform(.8, 1.15)), g.uniform(-14, 14), jaw=False) for x, _ in row(T, .98, .1) if free(T, x - .1, x + .1, y - .1, y + .1) == [(x - .1, x + .1)]]
    for x in (T.x0 + .2, T.x1 - .2) if T.x1 - T.x0 > 3 else (): [T.add(tube([(x + d, a, .10), (x + d, a + .08, .10), (x + d, b - .08, .10), (x + d, b, .10)], [.10, .055, .052, .09], 5), T.c(1, g.uniform(.85, 1.1))) for a, b in ((.0, T.h * .46), (T.h * .50, T.h * .95)) for d in (-.09, .09)]
@style('meat#6a3638 fat#8a7258 bone tooth', 'none', 'none', post='meat', low='flesh', far='ribs')
def w_flesh(T):
    """meat that has grown over the wall, ribs in it, mouths"""
    g = T.g; s = T.s; f = lambda V: .26 * nz(V * [1, .6, 1], .7, s) + .14 * (1 - 2 * np.abs(nz(V * [.7, 1.3, 1], 1.5, s + 1))) + .05 * nz(V, 4., s + 2); face(T, 0, f, 20, 19, -.35)
    for x, w in row(T, .95, .3): t = T.top(x) * g.uniform(.72, .98); a = g.uniform(.05, .3) * T.h; free(T, x - .2, x + .2, a, t) == [(x - .2, x + .2)] and T.add(tube(spline([(x - .1, a, -.05), (x + .10, a + (t - a) * .4, .34), (x + .04, a + (t - a) * .8, .30), (x - .16, t, -.05)], 3), np.interp(np.linspace(0, 1, 10), [0, .5, 1], [.06, .09, .05]), 6), T.c(2, g.uniform(.8, 1.1)))
    for _ in range(int(T.dial('mouths', 2))):
        x, y = g.uniform(T.x0 + .7, T.x1 - .7), g.uniform(.28, .75) * T.h; w = g.uniform(.22, .4)
        if any(q[0] - .4 < x < q[1] + .4 for q in T.holes): continue
        T.add(put(lump((w, w * .52, .12), g, (0, 0, 0), .05, 1), (x, y, .22)), T.st('pit')); T.add(tube([(x + math.cos(a) * w, y + math.sin(a) * w * .55, .27) for a in np.linspace(0, TAU, 13)], .065, 6), T.c(1)); T.add(many([thorn((x + math.cos(a) * w * .9, y + math.sin(a) * w * .48, .30), (-math.cos(a) * .6, -math.sin(a), .35), g.uniform(.12, .22), .035, 4) for a in np.linspace(.3, TAU + .3, 12)[:-1]])[:2] + (None,), T.c(3))
    [limb(T, np.array(snake(g, (x := g.uniform(T.x0 + .3, T.x1 - .3), T.h * .95, .22), (x + g.normal(0, .5), T.h * .1, .28), 6, .5)), .035, .015, T.st('meat#4a2438'), 4, 2) for _ in range(5)]
@style('rock#4a4852 glow#7ab8e8 clear', 'none', 'none', post='shards', low='shards', far='bergs', shine=.35)
def w_crystal(T):
    """a cave wall with crystals the size of men in it"""
    g = T.g; s = T.s; m = face(T, 0, lambda V: .30 * np.abs(nz(V, .7, s)) + .1 * nz(V, 2.2, s + 1) - .05, 14, 13, -.35); n = int(T.dial('many', 8) * (T.x1 - T.x0) / 4.7 + .7); b, h = T.slots[1]; q = [T.st((b if b != 'glow' else 'clear') + '#' + (h or '7ab8e8'), shine=T.dial('shine', .35) * k, rough=.12) for k in (.6, 1.4)]
    for _ in range(n):
        c = A3(g.uniform(T.x0 + .5, T.x1 - .5), g.uniform(.05, .85) * T.h, .05)
        if any(k[0] - .5 < c[0] < k[1] + .5 for k in T.holes): continue
        for j in range(int(g.integers(4, 8))): T.add(prism(c + g.normal(0, .16, 3) * (1, 1, .1), (g.normal(0, .7), g.normal(.25, .6), g.uniform(.5, 1.1)), g.uniform(.07, .24), g.uniform(.5, 1.5), g, 6, .3), q[int(g.integers(0, 2))])
@style('stone glass lead', 'coping', 'plinth', post='pier', low='parapet', far='tower', lit=0)
def w_glass(T):
    """three tall windows with stone between them: glass='leaded', lit=1 when there is light behind"""
    g = T.g; n = int(T.dial('lights', 3)); W = (T.x1 - T.x0) / n; lit_ = T.dial('lit', 0); b, h = T.slots[1]; stuff = T.st(b + ('#' + h if h else '#b87038' if lit_ else ''), shine=lit_ * .8 or None); courses(T, 0, .42, 1.1, .01, .008, .03, y1=.62); 
    for k in range(n + 1): x = np.clip(T.x0 + W * k, T.x0 + .13, T.x1 - .13); T.add(block(x - .13, x + .13, .6, T.h - .05, -.24, .13, g, .006, .05), T.c(0)); T.add(block(x - .18, x + .18, T.h * .62, T.h * .62 + .14, -.1, .19, g), T.c(0, 1.1))
    for k in range(n):
        a, b = T.x0 + W * k + .12, T.x0 + W * (k + 1) - .12; m = (a + b) / 2; r = (b - a) / 2; y = T.h * .66; X = np.linspace(-1, 1, 9); arc = [(m + r * x, y + (T.h * .24) * (1 - abs(x) ** 1.7)) for x in X]; V = np.array([(a, .6, -.14), (b, .6, -.14)] + [(p[0], p[1], -.14) for p in arc[::-1]] + [(m, y * .7, -.14)]); q = len(V) - 1; T.add((V, np.array([(i, (i + 1) % q, q) for i in range(q)]), None), stuff)
        T.add(tube([(p[0], p[1], .0) for p in arc], .085, 5), T.c(0, 1.08)); sp = [(p[0], p[1]) for p in arc]; V = np.array([(p[0], p[1], .02) for p in sp] + [(p[0], T.h - .02, .02) for p in sp]); T.add((V, grid(None, 8, 1), None), T.c(0)); T.add(tube([(m, .6, -.05), (m, y + T.h * .20, -.05)], .045, 5), T.c(0)); [T.add(tube([(a, q, -.10), (b, q, -.10)], .022, 4), T.c(2)) for q in np.linspace(.6, y, 5)[1:]]
    T.add(block(T.x0, T.x1, T.h - .18, T.h, -.24, .10, g), T.c(0)); T.add(block(T.x0, T.x1, .56, .70, -.1, .24, g), T.c(0, 1.08))
@style('blackiron stone gold', 'none', 'none', post='pier', low='railing', far='tower')
def w_railing(T):
    """iron railings on a plinth, spear points, scrolls"""
    g = T.g; courses(T, 1, .34, 1.1, .01, .01, .04, y1=.66, z=.14, deep=.4); t = T.dial('tall', T.h * .8)
    for x, w in row(T, .20, .0): q = t * (1.06 if int(x * 5) % 4 == 0 else 1.); T.add(tube([(x, .62, 0), (x, q, 0)], .022, 4), T.c(0)); T.add(prism((x, q - .02, 0), (0, 1, 0), .05, .24, g, 4, .7), T.c(2 if int(x * 5) % 4 == 0 else 0))
    [bar(T, (T.x0, y, 0), (T.x1, y, 0), .07, .05, 0, seg=1, bow=0) for y in (.86, t * .56, t - .22)]; [T.add(put(tube(ring((0, 0, 0), .105, 9), .017, 4, False), (x, t - .10, 0), (90, 0, 0)), T.c(0)) for x, _ in row(T, .40, 0)]
@style('stone stone#4a463e oak bone', 'coping', 'none', post='pier', low='parapet', far='tower', rest='coffin urn skulls empty')
def w_crypt(T):
    """shelves for the dead: coffins, urns, who lies there without either"""
    g = T.g; k = max(1, round((T.x1 - T.x0) / 2.3)); n = 4 if T.h > 4 else 1; W = (T.x1 - T.x0) / k; H = (T.h - .3) / n; T.add((A3(T.x0, 0, -.55, T.x1, 0, -.55, T.x1, T.h, -.55, T.x0, T.h, -.55).reshape(4, 3), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); R = T.dial('rest', 'coffin urn skulls empty body').split()
    for j in range(n + 1): T.add(block(T.x0, T.x1, max(-.05, j * H - .12), j * H + .14, -.55, .06 + g.normal(0, .01), g, .008), T.c(0, g.uniform(.9, 1.1)))
    for i in range(k + 1): x = np.clip(T.x0 + W * i, T.x0 + .15, T.x1 - .15); [T.add(block(x - .16, x + .16, j * H + .12, (j + 1) * H - .10, -.55, .02, g, .01, .04), T.c(0, g.uniform(.86, 1.12))) for j in range(n)]
    for j in range(n):
        for i in range(k):
            c = A3(T.x0 + W * (i + .5), j * H + .14, -.26); w = R[int(g.integers(0, len(R)))]
            if free(T, c[0] - .5, c[0] + .5, c[1], c[1] + .5) != [(c[0] - .5, c[0] + .5)]: continue
            if w == 'coffin': T.add(cube(c, (W * .74, .34, .40), g, .006, .03, (0, g.normal(0, 2), 0)), T.c(2, g.uniform(.8, 1.15))); T.add(cube(c + (g.normal(0, .06), .35, .04), (W * .76, .07, .44), g, .006, .02, (0, g.normal(0, 5), 0)), T.c(2, 1.2))
            elif w == 'urn': [good(T, 'urn', c + (d, 0, .06), .55) for d in (-.5, 0, .5)]
            elif w == 'skulls': [skull(T, c + (d, .12 + (.2 if abs(d) < .3 else 0), .1), .13, T.c(3, g.uniform(.8, 1.1)), g.uniform(-25, 25), jaw=False) for d in (-.6, -.3, -.15, .15, .3, .6)]
            elif w == 'body': T.add(tube([c + (-.8, .12, .1), c + (-.55, .16, .1), c + (.1, .16, .1), c + (.75, .10, .1)], [.10, .17, .15, .07], 7), T.st('linen#8a8270')); skull(T, c + (-.92, .14, .1), .11, T.c(3), 70)
            elif w == 'slab' or (w == 'empty' and g.uniform() < .4): T.add(block(c[0] - W * .36, c[0] + W * .36, c[1], c[1] + H - .28, -.2, -.02, g), T.c(1))
@style('limestone', 'none', 'none', post='drip', low='boulders', far='crags')
def w_dripstone(T):
    """stone that ran down like wax (or wax, ice, slime, by its stuff)"""
    g = T.g; s = T.s; X = [q[0] for q in row(T, .42, .6)]; A_ = g.uniform(.10, .34, len(X)); W = g.uniform(.13, .26, len(X)); L = g.uniform(.0, .55, len(X)) * (g.uniform(0, 1, len(X)) < .6); f = lambda V: np.max([a * np.sqrt(np.clip(1 - ((V[:, 0] - x - .04 * np.sin(V[:, 1] * 2 + s)) / w) ** 2, 0, 1)) * np.clip((V[:, 1] / T.h - l) / .12, 0, 1) * (1 + .25 * np.sin(V[:, 1] * 3.1 + x * 5)) for x, a, w, l in zip(X, A_, W, L)], 0) + .05 * nz(V, 1., s) - .04 + .26 * np.clip(1 - V[:, 1] / T.h * 4, 0, 1) ** 2; face(T, 0, f, 34, 16, -.35)
    for x, a, w, l in zip(X, A_, W, L): l > .12 and T.add(tube([(x, l * T.h + .5, a * .4), (x, l * T.h + .1, a * .45), (x, l * T.h - .35, a * .45)], [w * .9, w * .62, .012], 7), T.c(0, 1.08)); g.uniform() < .35 and T.add(tube([(x, -.05, a + .25), (x, .3, a + .25), (x + .02, g.uniform(.6, 1.2), a + .24)], [.18, .11, .015], 7), T.c(0, 1.05))
@style('brocade gold panel', 'none', 'none', post='column', low='rope', far='tower')
def w_curtain(T):
    """heavy curtains from the ceiling to the floor, drawn aside a little"""
    g = T.g; face(T, T.st('shade'), lambda V: V[:, 0] * 0 - .18, 3, 2, top=lambda x: T.h - .3); T.add(tube([(T.x0, T.h - .16, .12), (T.x1, T.h - .16, .12)], .055, 7), T.c(1)); n = int(T.dial('drops', 2)); W = (T.x1 - T.x0) / n
    for k in range(n):
        a, b = T.x0 + W * k, T.x0 + W * (k + 1); s = -1 if k % 2 == 0 else 1; m = T.h - .2; nu, nv = 26, 9; V, U = [], []
        for j in range(nv + 1):
            v = j / nv; tie = math.exp(-((v - .62) / .16) ** 2) * T.dial('drawn', .55); c0, c1 = a + (0 if s < 0 else (b - a) * tie), b - (0 if s > 0 else (b - a) * tie)
            for i in range(nu + 1): u = i / nu; V.append((c0 + (c1 - c0) * u, m - m * v + .0, .06 + .085 * math.sin(u * 7 * TAU + k) * (1 - .5 * tie) + .10 * tie)); U.append((u * W, v * m))
        V = np.array(V); T.add((V, grid(None, nu, nv)[:, ::-1], np.array(U)), T.c(0, g.uniform(.92, 1.08))); x = a + .12 if s < 0 else b - .12; T.add(tube([(x - .22, m * .38, .02), (x, m * .36, .30), (x + .3, m * .41, .30), (x + .5, m * .43, .05)], .035, 5), T.c(1)); T.add(put(lathe([(.0, .3), (.03, .28), (.05, .2), (.07, 0)], 7), (x + .1, m * .36 - .34, .3)), T.c(1))
    drape(T, (T.x0, T.h - .02, .2), (T.x1, T.h - .02, .2), .62, T.c(0, .85), None, 9, .05, .0, 30, 2)
@style('marble marble#4a3a3c gold', 'cornice', 'plinth', post='column', low='balusters', far='tower')
def w_marble(T):
    """slabs of marble, half columns, a gilded line"""
    g = T.g; courses(T, 0, 1.5, 1.2, .004, .003, .02, gap=.004, vary=.0, half=False); X = [q[0] for q in row(T, T.dial('every', 1.56), 0)]
    for x in X:
        if free(T, x - .2, x + .2, .5, T.h - .5) != [(x - .2, x + .2)]: continue
        T.add(put(lathe([(.24, 0), (.24, .10), (.19, .16), (.17, .3), (.15, T.h - .95), (.17, T.h - .9), (.25, T.h - .68), (.25, T.h - .6)], 10), (x, .12, .06)), T.c(1)); T.add(cube((x, -.04, .1), (.56, .18, .5), g, .004), T.c(0, .9)); T.add(put(tube(ring((0, 0, 0), .17, 10), .025, 4, False), (x, T.h - .82, .06)), T.c(2))
    [bar(T, (a, y, .03), (b, y, .03), .06, .05, 2, seg=1, bow=0) for y in (T.h * .24, T.h - .42) for a, b in free(T, T.x0, T.x1, y - .05, y + .05)]
@style('oak beam sack rope blackiron', 'none', 'none', post='stack', low='stack', far='masts')
def w_cargo(T):
    """crates, barrels and sacks, as high as somebody could throw them"""
    g = T.g; backing(T, T.st('shade'), -.4, 1.1); y = 0
    while y < T.h - .5:
        h = g.uniform(.85, 1.25); x = T.x0
        while x < T.x1 - .3:
            w = min(g.uniform(.8, 1.4), T.x1 - x); w = T.x1 - x if T.x1 - x - w < .4 else w; c = x + w / 2; x += w; z = g.uniform(-.10, .12)
            if y + h * .6 > T.top(c) or free(T, c - .2, c + .2, y, y + h) != [(c - .2, c + .2)]: continue
            q = g.uniform()
            if q < .55: k = g.uniform(.82, .97); box_(T, (c, y, z - .22), (w * .95, h * k, .8), 0, 1, front=True)
            elif q < .8: r = min(w * .47, .46); T.add(put(lathe([(r * .82, 0), (r * .98, h * .25), (r, h * .5), (r * .98, h * .72), (r * .82, h * .95), (0, h * .94)], 11), (c, y, z - .15)), T.c(0, g.uniform(.8, 1.1))); [T.add(put(tube(ring((0, 0, 0), r * k, 11), .022, 4, False), (c, y + h * j, z - .15)), T.c(4)) for j, k in ((.16, .94), (.80, .95))]
            else: [T.add(wob(put(dome(1, 1, 9, 3), (c + g.normal(0, .05), y + h * .42 * j, z - .1), (0, 0, 0), (w * .5, h * .56, .42)), g, .05), T.c(2, g.uniform(.85, 1.1))) for j in range(2)]
        y += h
def box_(T, c, s_, i, j, front=False):
    """A crate: boards, a frame, a diagonal. About 170 triangles."""
    g = T.g; c = A3(*c); w, h, d = s_; T.add(cube(c + (0, .02, 0), (w * .94, h * .96, d * .94), g, .004, .01), T.c(i, g.uniform(.82, 1.1)))
    for s, n in (((0, 1), (0, 0, 1)), ((1, 0), (1, 0, 0)))[:1 if front else 2]:
        o = A3(s[0] * w / 2, 0, s[1] * d / 2); u = A3(s[1], 0, -s[0]) * (w if s[1] else d) / 2; e = .05
        for y in (.06, h - .06): bar(T, c + o - u + (0, y, 0), c + o + u + (0, y, 0), .10, e, j, n=n, seg=1)
        for q in (-1, 1): bar(T, c + o + u * q * .90 + (0, .05, 0), c + o + u * q * .90 + (0, h - .05, 0), .10, e, j, n=n, seg=1)
        bar(T, c + o - u * .85 + (0, .10, 0), c + o + u * .85 + (0, h - .10, 0), .09, e * .8, j, n=n, seg=1)
@style('rock mud grass root', 'turf', 'none', post='crag', low='boulders', far='crags')
def w_cliff(T):
    """the edge of the land as one sees it from the air: turf that hangs over, earth, rock; with down=True under the floor"""
    s = T.s; g = T.g; f = lambda V: .55 * np.abs(nz(V * [1, .4, 1], .6, s)) + .16 * nz(V, 1.6, s + 1) - .5 * (1 - V[:, 1] / T.h) ** 1.4 + .12; m = sheet(f, T.x0, T.x1, -.06, T.h, 20, 18, -.5, T.top); T.add(m, T.c(0)); X = np.linspace(T.x0, T.x1, 21); V = np.array([(x, T.top(x) - y, f(A3(x, T.top(x) - y, 0)[None])[0] + .05) for y in (.55, .28, .02) for x in X]); V[:21, 1] += .16 * nz(V[:21], 2., s); T.add((V, grid(None, 20, 2), None), T.c(1))
    for x in g.uniform(T.x0 + .2, T.x1 - .2, 9): z = f(A3(x, T.h * .85, 0)[None])[0] + .1; limb(T, [(x, T.h - .1, z), (x + g.normal(0, .1), T.h - .6, z + .14), (x + g.normal(0, .2), T.h - g.uniform(1., 2.2), z + .02)], .045, .010, T.c(3), 4, 2)

# ------------------------------------------------------------------------------------------------ what a wall has
@into(HAS)
def h_window(T, x, lit=0, w=None, h=None):
    """a window with a frame (lit: with light behind it)"""
    g = T.g; q = T.holes[T.now]; a, b, y0, y1 = q[:4]; k = T.dial('window', g.choice(['arch', 'square', 'bars', 'cross'])); p = T.st('glow#d8883c', shine=.75) if lit else T.st('shade#101216', rough=.2); F = T.d.get('frame'); F = T.st(F) if F else T.st('beam#4a3626') if T.word(0) in ('plaster', 'oak', 'board', 'bark', 'pole', 'twig', 'daub', 'canvas') else T.c(0, 1.22); z = .02 + T.out(x, (y0 + y1) / 2); m = (a + b) / 2; r = (b - a) / 2
    if k in ('arch', 'bars'): X = np.linspace(-1, 1, 7); arc = [(m + r * u, y1 - r * .9 + r * .9 * math.sqrt(max(0, 1 - u * u))) for u in X]
    else: arc = [(a, y1), (b, y1)]
    V = np.array([(a, y0, -.12), (b, y0, -.12)] + [(*u, -.12) for u in arc[::-1]] + [(m, (y0 + y1) / 2, -.12)]); n = len(V) - 1; T.add((V, np.array([(i, (i + 1) % n, n) for i in range(n)]), None), p); e = .15
    if k in ('arch', 'bars'):
        for i in range(6): u, v = A3(*arc[i], z), A3(*arc[i + 1], z); d = unit((u + v) / 2 - A3(m, y1 - r * .9, z)); bar(T, u + d * e / 2, v + d * e / 2 + (v - u) * .02, e * 1.15, .26, F, seg=1, bow=0); V = np.array([(u[0], u[1], z), (v[0], v[1], z), (v[0], y1 + .02, z - .06), (u[0], y1 + .02, z - .06)]); T.add((V, np.array([(0, 1, 2), (0, 2, 3)]), None), T.c(0))
        y2 = y1 - r * .9
    else: bar(T, (a - e, y1 + e / 2, z), (b + e, y1 + e / 2, z), e * 1.2, .28, F, seg=1, bow=0); y2 = y1
    [bar(T, (m + s * (r + e / 2), y0 - .02, z), (m + s * (r + e / 2), y2, z), e, .26, F, seg=1, bow=0) for s in (-1, 1)]; bar(T, (a - e * 1.5, y0 - .06, z + .05), (b + e * 1.5, y0 - .06, z + .05), .13, .36, F, seg=1, bow=0); I_ = T.st('blackiron')
    if k == 'bars': [T.add(tube([(u, y0, -.03), (u, y1 - .06, -.03)], .022, 4), I_) for u in np.linspace(a, b, 6)[1:-1]]; T.add(tube([(a, (y0 + y1) / 2, -.03), (b, (y0 + y1) / 2, -.03)], .022, 4), I_)
    else: T.add(tube([(m, y0, -.05), (m, y1, -.05)], .032, 4), F); T.add(tube([(a, y0 + (y2 - y0) * .62, -.05), (b, y0 + (y2 - y0) * .62, -.05)], .028, 4), F)
    if lit: T.lit((m, (y0 + y1) / 2, .3), '#d8883c')
    if k == 'square' and g.uniform() < .7: s = g.choice([-1, 1]); [bar(T, (m + s * (r + .20 + j * .17), y0, z + .05 + .03 * j), (m + s * (r + .20 + j * .17), y1, z + .05 + .03 * j), .16, .04, F) for j in range(2)]
@into(HAS)
def h_door(T, x):
    """a door that is shut, its step, its hinges, its ring"""
    g = T.g; a, b, y0, y1 = T.holes[T.now][:4]; m, r = (a + b) / 2, (b - a) / 2; w = T.st(T.d.get('door', 'oak#4a3828')); F = T.c(0, 1.2) if T.word(0) not in ('plaster', 'oak', 'canvas') else T.st('beam#4a3626'); I_ = T.st('blackiron'); n = 5; T.add((A3(a, y0, -.13, b, y0, -.13, b, y1 + .02, -.13, a, y1 + .02, -.13).reshape(4, 3), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('pit')); z = T.out(x, y1 * .5)
    for j in range(n): u = a + (j + .5) * 2 * r / n; bar(T, (u, .02, -.07), (u, y1 - r * .55 * (1 - math.sqrt(max(0, 1 - ((u - m) / r) ** 2 * .9))), -.07), 2 * r / n - .012, .06, w, bow=0)
    [bar(T, (a + .02, y, -.02), (b - .14, y, -.02), .09, .03, I_, seg=1, bow=0) for y in (y1 * .25, y1 * .74)]; T.add(put(tube(ring((0, 0, 0), .085, 8), .016, 4, False), (b - .22, y1 * .48, .0), (90, 0, 0)), I_); [bar(T, (m + s * (r + .10), -.04, z + .02), (m + s * (r + .10), y1 - r * .4, z + .02), .22, .34, F, seg=1, bow=.0) for s in (-1, 1)]
    X = np.linspace(-1.12, 1.12, 8); A_ = [(m + (r + .10) * u, y1 - r * .4 + (r * .52) * math.sqrt(max(0, 1 - (u / 1.12) ** 2))) for u in X]; [bar(T, (*p, z + .03), (*q, z + .03), .22, .36, F, seg=1, bow=0) for p, q in zip(A_, A_[1:])]; T.add(block(a - .2, b + .2, -.05, .10, -.1, z + .52, g, .01, .04), T.c(0, 1.1))
@into(HAS)
def h_niche(T, x):
    """a niche and who stands in it: saint= 'person', 'skull', 'urn', 'candles', 'empty'"""
    g = T.g; a, b, y0, y1 = T.holes[T.now][:4]; m, r = (a + b) / 2, (b - a) / 2; F = T.c(0, 1.18); z = T.out(x, (y0 + y1) / 2) + .02; T.add((A3(a, y0, -.18, b, y0, -.18, b, y1, -.18, a, y1, -.18).reshape(4, 3), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('shade')); X = np.linspace(-1, 1, 7); arc = [(m + r * u, y1 - r + r * math.sqrt(max(0, 1 - u * u))) for u in X]
    for i in range(6): u, v = A3(*arc[i], z), A3(*arc[i + 1], z); d = unit((u + v) / 2 - A3(m, y1 - r, z)); bar(T, u + d * .07, v + d * .07, .16, .28, F, seg=1, bow=0); T.add((np.array([(u[0], u[1], z), (v[0], v[1], z), (v[0], y1 + .02, z - .05), (u[0], y1 + .02, z - .05)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.c(0))
    [bar(T, (m + s * (r + .07), y0, z), (m + s * (r + .07), y1 - r, z), .15, .26, F, seg=1, bow=0) for s in (-1, 1)]; T.add(block(a - .18, b + .18, y0 - .18, y0 + .03, -.15, z + .30, g, .008, .05), F); w = T.d.get('saint', g.choice(['person', 'skull', 'urn', 'candles'])); p = A3(m, y0 + .03, z - .02)
    if w == 'person': person(T, p, (y1 - y0) * .84, T.c(0, 1.32), arms=str(g.choice(['folded', 'praying', 'down'])), n=8)
    elif w == 'skull': skull(T, p + (0, .2, .04), .19, None, g.uniform(-15, 15))
    elif w == 'urn': good(T, 'urn', p, (y1 - y0) * .7)
    elif w == 'candles': [good(T, 'candle', p + (d, 0, e), .5) for d, e in ((-.16, 0), (.02, .1), (.18, -.02))]; T.lit(p + (0, .5, .1))
@into(HAS)
def h_shelf(T, x):
    """a board on brackets with something on it"""
    g = T.g; y = T.h * g.uniform(.34, .46); z = T.out(x, y); w = .62; bar(T, (x - w, y, z + .15), (x + w, y, z + .15), .34, .05, T.st('beam#4a3828'), n=(0, 1, 0)); [T.add(plank((x + s * w * .7, y - .3, z), (x + s * w * .7, y - .02, z + .26), .06, .06, g), T.st('beam#4a3828')) for s in (-1, 1)]; G = T.dial('goods', 'jar bottle skull candle').split(); [good(T, str(g.choice(G)), (x + d, y + .03, z + .15), .36) for d in np.arange(-w + .15, w, .30)]
@into(HAS)
def h_crack(T, x):
    """a crack from the top to the foot, stones fallen out of it"""
    g = T.g; P = snake(g, (x - .3, T.h * .98, 0), (x + .4, T.h * g.uniform(.05, .35), 0), 8, .8); r = np.interp(np.linspace(0, 1, 8), [0, .3, 1], [.17, .10, .02]); L, R_ = [], []
    for p, q in zip(P, r): z = T.out(p[0], p[1]) + .025; L.append((p[0] - q, p[1], z)); R_.append((p[0] + q * .8, p[1], z))
    V = np.clip(np.array(L + R_), (T.x0 + .02, 0, -1), (T.x1 - .02, 9, 2)); T.add((V, np.array([f for i in range(7) for f in ((i, i + 1, i + 9), (i, i + 9, i + 8))]), None), T.st('pit')); [T.add(m, T.c(0, 1.1)) for m in [rough((p[0] + g.choice([-1, 1]) * (q + .05), p[1], T.out(p[0], p[1])), .09, g, 0, .3) for p, q in zip(P, r)]]
@into(HAS)
def h_banner(T, x):
    """a long banner on a bar: banner='brocade#6a2428'"""
    g = T.g; w = g.uniform(.34, .5); y = T.h * .86; z = T.out(x, T.h * .6) + .13; q = T.d.get('banner', g.choice(['brocade', 'wool#4a2c30', 'cloth#3a4048', 'silk#5a4a2c'])); T.add(tube([(x - w - .12, y, z), (x + w + .12, y, z)], .032, 5), T.st('blackiron')); drape(T, (x - w, y, z), (x + w, y, z), T.h * g.uniform(.44, .60), T.st(q), None, 2.5, .05, .22, 10, 7); [T.add(lump(.05, g, (x + s * (w + .13), y, z), 0, 0), T.st('brass')) for s in (-1, 1)]; T.add(put(tube(ring((0, 0, 0), w * .42, 11), .035, 4, False, flat=.4), (x, y - T.h * .22, z + .045), (90, 0, 0)), T.st('gold#a08040')); T.add(cube((x, y - T.h * .22 - w * .7, z + .05), (.05, w * 1.4, .02), g, .003, .006), T.st('gold#a08040'))
@into(HAS)
def h_pipe(T, x):
    """a pipe down the wall that drips"""
    g = T.g; r = .085; z = T.out(x, T.h * .5) + r + .06; T.add(tube([(x, T.h * .94, -.1), (x, T.h * .94, z), (x, T.h * .86, z), (x, .55, z), (x, .38, z + .16)], r, 7), T.st('patina')); [T.add(tube([(x, y, z), (x, y + .08, z)], r * 1.4, 7), T.st('blackiron')) for y in (T.h * .3, T.h * .62)]; T.spot((x, .2, z + .1), .4, rgb('#23261c'), .7, .25); T.spot((x + .02, .5, .02), .2, rgb('#2c3020'), .6, .3, (x, 0, .1))
@into(HAS)
def h_roots(T, x):
    """roots that have come through and over it"""
    g = T.g; q = T.st(T.d.get('root', 'root'))
    for _ in range(4):
        d = g.normal(0, .5); y = T.h; P = [(x + d * .3, y * 1.0, -.08)]
        for t in (.8, .55, .3, .08): u = np.clip(x + d * (1.3 - t) + g.normal(0, .14), T.x0 + .1, T.x1 - .1); P.append((u, y * t, T.out(u, y * t) + .06))
        r = g.uniform(.05, .13); Q = limb(T, P, r, .022, q, 5, 3); p = Q[7]; limb(T, [p, p + (g.normal(0, .3), -.35, .04), p + (g.normal(0, .5), -.8, .0)], r * .5, .01, q, 4, 2)
@into(HAS)
def h_ivy(T, x):
    """something climbing up it: ivy='leafs#46562c'"""
    g = T.g; P = []; s = T.st('twig')
    for _ in range(4):
        d = g.normal(0, .45); Q = [(np.clip(x + d * t + .15 * math.sin(t * 6 + d), T.x0 + .1, T.x1 - .1), T.h * t * g.uniform(.8, 1.)) for t in np.linspace(0, .92, 6)]; Q = [(a, b, T.out(a, b) + .03) for a, b in Q]; T.add(tube(spline(Q, 2), .016, 3), s); P += [A3(*q) + g.normal(0, .15, 3) * (1, 1, .1) for q in spline(Q, 4) for _ in range(5)]
    P = np.array(P)[:150]; T.add(blades(P, g.normal(0, .5, (len(P), 3)) + (0, -.6, 1), g, len(P), .19, .10), T.st(T.d.get('ivy', 'leafs#48562c')))
@into(HAS)
def h_snow(T, x):
    """snow on everything that will hold it"""
    q = T.st(T.d.get('snow', 'snow')); topped(T, q, .16); drift(T, q, .42, .8)
@into(HAS)
def h_moss(T, x):
    """moss on it, thickest below"""
    g = T.g; q = T.st(T.d.get('moss', 'moss')); [T.spot((a := g.uniform(T.x0, T.x1), b, T.out(a, b)), g.uniform(.25, .7), rgb(T.d.get('moss', '#46522c').split('#')[-1] if '#' in T.d.get('moss', '') else '#46522c'), .8, .95) for b in T.h * g.uniform(0, 1, 14) ** 1.8]
    for _ in range(6): a, b = g.uniform(T.x0 + .4, T.x1 - .4), T.h * g.uniform(0, 1) ** 1.6 * .9; T.add(wob(put(dome(1, .16, 8, 2), (a, b, T.out(a, b) - .02), (80, 0, 0), (g.uniform(.2, .5), g.uniform(.15, .35), .8)), g, .08, 5), q)
@into(HAS)
def h_skulls(T, x):
    """a row of skulls set into it"""
    g = T.g; y = T.h * g.uniform(.45, .62); [skull(T, (x + d, y + g.normal(0, .02), T.out(x + d, y) + .02), .125, T.st(T.d.get('skull', 'bone')), g.uniform(-12, 12), jaw=False) for d in (-.6, -.3, 0, .3, .6) if T.x0 + .1 < x + d < T.x1 - .1]
@into(HAS)
def h_water(T, x):
    """water running down it into a basin of wet stone: water='#5c7478'"""
    g = T.g; c = T.d.get('water', '#5c7478'); w = g.uniform(.22, .34); Y = np.linspace(T.h * .96, .06, 12); V = []; [V.extend([(x + s * w * (.7 + .5 * (1 - y / T.h)) + .03 * math.sin(y * 3), y, T.out(x, y) + .07 + (.05 if s == 0 else 0)) for s in (-1, -.35, .35, 1)]) for y in Y]; T.add((np.array(V), grid(None, 3, 11)[:, ::-1], None), T.st('water' + c, rough=.06)); T.spot((x, T.h * .5, .1), w * 2.1, tuple(np.array(rgb(c)) * .30), .75, .12, (x, 0, .2)); [T.add(rough((x + g.normal(0, .5), .07, T.out(x, .2) + g.uniform(.2, .6)), g.uniform(.1, .2), g, 0), T.c(0, .7)) for _ in range(6)]
@into(HAS)
def h_chains(T, x):
    """chains with hooks, and what hangs on one: hung='meat', 'cage', 'nothing'"""
    g = T.g; w = T.d.get('hung', g.choice(['meat', 'cage', 'nothing']))
    for d in (-.45, 0, .42):
        a = np.clip(x + d, T.x0 + .15, T.x1 - .15); y = T.h * (.62 - .2 * abs(d) + g.uniform(-.1, .05)); z = T.out(a, T.h * .8) + .18; links(T, [(a, T.h * .95, z - .1), (a, y, z)], .055); T.add(tube([(a, y + .02, z), (a, y - .10, z), (a + .07, y - .15, z), (a + .12, y - .08, z)], [.022, .022, .02, .006], 4), T.st('steel'))
        if d == 0 and w == 'meat': T.add(wob(tube([(a, y - .08, z), (a, y - .3, z + .02), (a, y - .8, z + .04), (a, y - 1.15, z)], [.05, .17, .22, .06], 8), g, .05, 5), T.st('meat')); T.add(tube([(a + .1, y - .3, z + .14), (a + .16, y - .6, z + .19), (a + .1, y - .9, z + .16)], .03, 5), T.st('fat'))
        if d == 0 and w == 'cage': [T.add(tube([(a, y - .1, z), (a + .24 * math.cos(t), y - .28, z + .24 * math.sin(t)), (a + .24 * math.cos(t), y - 1.1, z + .24 * math.sin(t))], .014, 3), T.st('blackiron')) for t in np.arange(8) / 8 * TAU]; [T.add(put(tube(ring((0, 0, 0), .25, 9), .02, 4, False), (a, y - q, z)), T.st('blackiron')) for q in (.3, 1.1)]; skull(T, (a, y - .98, z), .11)
@into(HAS)
def h_arms(T, x):
    """weapons and a shield hung up crosswise"""
    g = T.g; y = T.h * .56; z = T.out(x, y) + .06; T.add(put(dome(.36, .10, 12, 2), (x, y, z), (90, 0, 0)), T.st(T.d.get('shield', 'oak#5a2c28'))); T.add(put(tube(ring((0, 0, 0), .36, 13), .030, 5, False), (x, y, z + .01), (90, 0, 0)), T.st('iron')); T.add(put(dome(.09, .07, 8, 2), (x, y, z + .09), (90, 0, 0)), T.st('iron')); [bar(T, (x - s * .75, y - .75, z - .02), (x + s * .7, y + .7, z - .02), .055, .02, T.st('steel'), seg=1, bow=0) for s in (-1, 1)]; [bar(T, (x + s * .42 - .1, y + .54 + s * 0, z), (x + s * .62 + .1, y + .40, z), .05, .05, T.st('brass'), seg=1, bow=0) for s in (-1, 1)]
@into(HAS)
def h_net(T, x):
    """a net hung up, floats and shells in it"""
    g = T.g; w = .85; y = T.h * .84; q = T.st('rope#6a5c40'); a, b = max(T.x0 + .1, x - w), min(T.x1 - .1, x + w); P = lambda u, v: A3(a + (b - a) * u, y - T.h * .48 * v - .30 * math.sin(u * math.pi) * (1 - v), T.out(a + (b - a) * u, T.h * .5) + .07 + .12 * math.sin(v * math.pi)); [T.add(tube([P(u + k * v, v) for v in np.linspace(0, 1, 5) if 0 <= u + k * v <= 1], .011, 3), q) for u in np.linspace(-.8, 1.6, 13) for k in (-.8, .8) if sum(0 <= u + k * v <= 1 for v in np.linspace(0, 1, 5)) > 1]; [T.add(lump(.07, g, P(u, v) + (0, 0, .05), .05, 1), T.st(c)) for u, v, c in ((.1, .02, 'driftwood'), (.5, .02, 'driftwood'), (.9, .02, 'driftwood'), (.35, .8, 'shell'), (.62, .9, 'clear#3c6a5c'))]
@into(HAS)
def h_mask(T, x):
    """a great face of stone or bronze, its mouth open: mask='bronze'"""
    g = T.g; y = T.h * .60; z = T.out(x, y); q = T.st(T.d['mask']) if 'mask' in T.d else T.c(0, 1.25); p = T.st('pit'); m = T.mark(); T.add(lump((.52, .66, .30), g, (0, 0, 0), .04, 2), q); T.add(tube([(0, .30, .24), (0, .06, .42), (0, -.02, .36)], [.07, .11, .10], 6), q); [T.add(lump((.13, .085, .08), g, (s * .20, .14, .24), 0, 1), p) for s in (-1, 1)]; [T.add(tube([(s * .06, .27, .28), (s * .22, .31, .27), (s * .38, .20, .19)], .055, 5), q) for s in (-1, 1)]; T.add(lump((.21, .15, .10), g, (0, -.33, .22), 0, 1), p); T.add(tube([(math.cos(a) * .24, -.33 + math.sin(a) * .17, .24) for a in np.linspace(0, TAU, 11)], .05, 5), q)
    for a in np.linspace(-1.9, 1.9, 9): T.add(tube([(math.sin(a) * .46, .05 + math.cos(a) * .6, .02), (math.sin(a) * .72, .05 + math.cos(a) * .88, .06), (math.sin(a + .2) * .92, .05 + math.cos(a + .2) * 1.05, .02)], [.12, .08, .02], 5), q)
    T.shift(m, (x, y, z), k=.82)
@into(HAS)
def h_vent(T, x):
    """a round grate low down, dark and wet"""
    y = T.h * .16; z = T.out(x, y); T.add(put((np.array([(math.cos(a) * .36, math.sin(a) * .36, 0) for a in np.arange(12) / 12 * TAU] + [(0, 0, 0)]), np.array([(i, (i + 1) % 12, 12) for i in range(12)]), None), (x, y, z + .02)), T.st('pit')); T.add(put(tube(ring((0, 0, 0), .38, 12), .06, 5, False), (x, y, z + .04), (90, 0, 0)), T.c(0, 1.2)); [T.add(tube([(x + d, y - .35 * math.sqrt(1 - (d / .38) ** 2), z + .05), (x + d, y + .35 * math.sqrt(1 - (d / .38) ** 2), z + .05)], .02, 4), T.st('blackiron')) for d in (-.22, -.07, .08, .23)]; T.spot((x, y - .3, .05), .4, rgb('#1c2018'), .8, .2, (x, 0, .2))
@into(HAS)
def h_mushrooms(T, x):
    """shelf fungus in steps up the wall: fungus='#b8a070'"""
    g = T.g; q = T.d.get('fungus', '#a8906a')
    for k in range(9): a, y = np.clip(x + g.normal(0, .5), T.x0 + .2, T.x1 - .2), T.h * g.uniform(.08, .72); r = g.uniform(.10, .30); T.add(put(lathe([(0, .0), (r * .7, .01), (r, .06), (r * .8, .11), (0, .16)], 9), (a, y, T.out(a, y) - .02), (g.uniform(-8, 14), 0, 0), (1, 1, .8)), T.st('fungus' + q))
ALIAS = dict(lit=('window', dict(lit=1)), saint=('niche', {}))
TAKES = dict(window=(.52, 1.15, .40), door=(.62, 2.35, 0), niche=(.40, 1.25, .30))          # half how wide a hole, how high, how high up it begins (parts of the wall)

# ------------------------------------------------------------------------------------------------ its upper edge, its foot
def topped(T, stuff, h=.16, z0=None, z1=None, seg=14):
    """Something that lies along the upper edge: snow, turf, a coping of one piece."""
    X = np.linspace(T.x0, T.x1, seg + 1); lo, hi = T.ends(); z0 = lo[2] if z0 is None else z0; R = []
    for x in X: f = T.out(x, T.top(x) - .12, 0) + .08 if z1 is None else z1; R.append([(x, T.top(x) - h * .5 + T.g.normal(0, h * .12), f), (x, T.top(x) + h * .45, f - .03), (x, T.top(x) + h, (f + z0) / 2), (x, T.top(x), z0)])
    V = np.array(R).transpose(1, 0, 2).reshape(-1, 3); T.add((V, grid(None, seg, 3), None), stuff)
@into(CROWN)
def c_none(T): pass
@into(CROWN)
def c_torn(T): L = []; [L.append(rough((x, T.top(x) - .02, -.1 + T.g.normal(0, .05)), (.24, .15, .16), T.g, 0, .25)) for x, _ in row(T, .42, .5)]; stones(T, L, 0)
@into(CROWN)
def c_coping(T):
    g = T.g; x = T.x0
    while x < T.x1 - .02: w = min(g.uniform(.6, 1.0), T.x1 - x); w = T.x1 - x if T.x1 - x - w < .25 else w; y = T.top(x + w / 2); m = block(x + .008, x + w - .008, y - .10, y + .13, -.30, .16 + g.normal(0, .012), g, .010, .04); x += w; T.add(m, T.c(min(1, len(T.slots) - 1) if T.word(1) in ('stone', 'marble', 'granite') else 0, g.uniform(1.0, 1.25))); V = np.array([(m[0][i][0], y + .13, z) for i in (3, 2) for z in (.12, -.30)]); T.add((V, np.array([(0, 2, 1), (1, 2, 3)]), None), T.c(0, 1.15))
@into(CROWN)
def c_battlement(T): g = T.g; c_coping(T); [T.add(cube((x, T.top(x) + .1, -.08), (w * .58, .62, .36), g, .012, .04), T.c(0, g.uniform(.95, 1.2))) for x, w in row(T, .94, .0)]
@into(CROWN)
def c_beam(T): [bar(T, (T.x0, T.h - .05, .04), (T.x1, T.h - .05, .04), .24, .3, T.st('beam#4a3626'), bow=.002)]; [bar(T, (x, T.h + .06, -.22), (x, T.h + .06, .42), .14, .15, T.st('beam#4a3626'), n=(0, 1, 0), seg=1) for x, _ in row(T, .8, .05)]
@into(CROWN)
def c_eaves(T):
    """the edge of a roof: roof='shingle', 'thatch', 'slate', 'copper'"""
    g = T.g; r = T.st(T.d.get('roof', 'shingle')); z = .62; j = T.out(0, T.h - .2); [bar(T, (x, T.h + .30, -.2), (x, T.h - .06, j + .48), .09, .11, T.st('beam#4a3626'), n=(0, 1, .4), seg=1) for x, _ in row(T, .75, 0)]; n = 3
    if 'thatch' in T.d.get('roof', ''): V = np.array([(x, y + g.normal(0, .02), w + g.normal(0, .03)) for y, w in ((T.h - .22, j + .56), (T.h + .06, j + .62), (T.h + .62, -.24)) for x in np.linspace(T.x0, T.x1, 13)]); T.add((V, grid(None, 12, 2), None), r); tuft = np.column_stack([g.uniform(T.x0, T.x1, 90), np.full(90, T.h - .1), np.full(90, j + .56)]); T.add(blades(tuft, (0, -.8, .3), g, 90, .2, .02), r); return
    for k in range(n):
        for x, w in row(T, .34, 0): a, b = k / n, (k + 1.25) / n; T.add(plank((x, T.h - .12 + .62 * a, j + .6 - (.6 + j + .24) * a), (x, T.h - .12 + .62 * b, j + .6 - (.6 + j + .24) * b), w * .96, .035, g, (0, 1, .7), .03, .0, 1), r)
@into(CROWN)
def c_ragged(T): pass
@into(CROWN)
def c_spikes(T): [T.add(prism((x, T.top(x) - .05, -.05), (T.g.normal(0, .12), 1, T.g.normal(.1, .1)), .035, T.g.uniform(.3, .6), T.g, 4, .6), T.st('blackiron')) for x, _ in row(T, .24, .3)]
@into(CROWN)
def c_icicles(T):
    g = T.g; topped(T, T.c(min(1, len(T.slots) - 1)), .22); L = [thorn((x := g.uniform(T.x0 + .05, T.x1 - .05), T.top(x) - .05, T.out(x, T.top(x) - .2) + .10), (0, -1, 0), g.uniform(.25, 1.1), .055, 4) for _ in range(int(20 * (T.x1 - T.x0) / 4.7))]; T.add(many(L)[:2] + (None,), T.c(0, 1.5))
@into(CROWN)
def c_turf(T): topped(T, T.st('grass'), .20); g = T.g; n = int(70 * (T.x1 - T.x0) / 4.7); X = g.uniform(T.x0, T.x1, n); T.add(blades(np.array([(x, T.top(x) + .02, T.out(x, T.top(x) - .15) + g.uniform(-.2, .08)) for x in X]), g.normal(0, .5, (n, 3)) + (0, .3, .8), g, n, .34, .025), T.st('grass#7c7a48'))
@into(CROWN)
def c_corbel(T): g = T.g; T.add(block(T.x0, T.x1, T.h - .16, T.h + .12, -.3, .30, g), T.c(0, 1.12)); [T.add(cube((x, T.h - .42, .08), (.2, .28, .3), g, .008, .04), T.c(0, 1.2)) for x, _ in row(T, .52, 0)]
@into(CROWN)
def c_cornice(T): [T.add(block(T.x0, T.x1, T.h - a, T.h - b, -.25, z, T.g, .003, .03), T.c(0, k)) for a, b, z, k in ((.46, .30, .10, 1.), (.31, .12, .20, 1.15), (.13, 0, .30, 1.05))]
@into(CROWN)
def c_gunwale(T): bar(T, (T.x0, T.h + .02, .02), (T.x1, T.h + .02, .02), .12, .46, 1, seg=2, bow=0); [T.add(tube([(x, T.h + .06, .02), (x, T.h + .30, .02)], .035, 5), T.c(1)) for x, _ in row(T, .55, .02)]; bar(T, (T.x0, T.h + .34, .02), (T.x1, T.h + .34, .02), .09, .20, 1, seg=2, bow=0)
@into(CROWN)
def c_deck(T): [bar(T, (x, T.h, -.2), (x, T.h, .80), .20, .22, 1, n=(0, 1, 0), seg=1) for x, _ in row(T, 1.0, .02)]; [bar(T, (T.x0, T.h + .13, z), (T.x1, T.h + .13, z), .24, .05, 0, n=(0, 1, 0)) for z in (-.1, .15, .4, .65)]
@into(CROWN)
def c_rail(T): bar(T, (T.x0, T.h, .02), (T.x1, T.h, .02), .16, .34, 1, seg=1, bow=0); [T.add(tube([(x, T.h, .02), (x, T.h + .62, .02)], .028, 5), T.c(1)) for x, _ in row(T, .9, 0)]; [T.add(tube([(T.x0, T.h + q, .02), (T.x1, T.h + q, .02)], .028, 5), T.c(1)) for q in (.34, .62)]
@into(CROWN)
def c_skulls(T): T.add(block(T.x0, T.x1, T.h - .22, T.h, -.3, .12, T.g), T.c(1, .8)); [skull(T, (x, T.h + .14, -.02), .15, T.c(1, T.g.uniform(.8, 1.15)), T.g.uniform(-20, 20)) for x, _ in row(T, .84, .15)]
@into(CROWN)
def c_snow(T): topped(T, T.st('snow'), .24)
@into(FOOT)
def f_none(T): pass
@into(FOOT)
def f_plinth(T): g = T.g; x = T.x0; i = 1 if T.word(1) in ('stone', 'marble', 'granite') else 0; [T.add(block(a + .01, min(b, c1) - .01, -.05, .36, -.1, .17 + g.normal(0, .012), g, .012, .06), T.c(i, g.uniform(.80, 1.05))) for a0, c1 in free(T, T.x0, T.x1, .0, .3) for a in np.arange(a0, c1 - .12, .82) for b in [a + .82 if c1 - a > 1.0 else c1]]
@into(FOOT)
def f_rubble(T): heap(T, 0, T.x0 + .15, T.x1 - .15, 11 * (T.x1 - T.x0) / 4.7, .21)
@into(FOOT)
def f_drift(T): drift(T, T.st(T.d.get('drift', WALL[T.kind]['dials'].get('drift', 'mud'))), .5, .85)
@into(FOOT)
def f_roots(T): g = T.g; [limb(T, [(x := g.uniform(T.x0 + .2, T.x1 - .2), .25, .1), (x + (d := g.normal(0, .5)) * .5, .10, .4), (np.clip(x + d, T.x0, T.x1), .02, g.uniform(.6, .95))], .08, .03, T.st(T.d.get('root', 'root')), 5, 2) for _ in range(7)]
@into(FOOT)
def f_grass(T): tufts(T, T.st(T.d.get('grass', 'grass')), 80 * (T.x1 - T.x0) / 4.7, .42, (.05, .5), .022)
@into(FOOT)
def f_bones(T): g = T.g; [T.add(tube([(p := A3(g.uniform(T.x0 + .3, T.x1 - .3), .05, g.uniform(.2, .6))), p + (d := g.normal(0, .3, 3) * (1, .1, 1)), p + d * 1.15], [.045, .03, .05], 5), T.st('bone')) for _ in range(9)]; [skull(T, (g.uniform(T.x0 + .4, T.x1 - .4), .13, g.uniform(.25, .5)), .12, None, g.uniform(-50, 50)) for _ in range(3)]
@into(FOOT)
def f_skirting(T): T.add(block(T.x0, T.x1, -.05, .26, -.1, .10, T.g, .003), T.c(0, .85))

# ------------------------------------------------------------------------------------------------ the pieces
def edge_of(T, h, torn):
    """How high the wall is at x: level, or bitten off."""
    s = T.s; T.h = h
    if not torn: T.top = lambda x: h; return
    c, w = T.g.uniform(-.6, .6) * T.x1, T.g.uniform(.7, 1.3); d = h * min(1., torn) * T.g.uniform(.35, .6); T.top = lambda x: h - d * math.exp(-((x - c) / w) ** 2) - h * .06 * (1 + nz(A3(x * 1.7, 3, s)[None], 1.3, s)[0]) - (h * .03 * math.floor(3 * abs(math.sin(x * 2.3 + s))))
def grime(T, k):
    """Damp from below, soot and rain from above."""
    g = T.g; [T.spot((g.uniform(T.x0, T.x1), g.uniform(-.1, .25), .1), g.uniform(.3, .7), rgb('#1c1a16'), .5 * k, .8) for _ in range(int(9 * k))]; [T.spot((x := g.uniform(T.x0, T.x1), T.h, .05), g.uniform(.06, .20), rgb('#1a1816'), .45 * k, .8, (x + g.normal(0, .06), T.h * g.uniform(.35, .85), .05)) for _ in range(int(9 * k))]
def ready(T, kind, x0, x1, h, torn=0):
    T.kind, T.x0, T.x1, T.holes, T.s = kind, x0, x1, [], int(T.g.integers(1, 900)); edge_of(T, h, torn); T._z = None
    def out_(x, y, miss=0.):
        if T._z is None or T._n != len(T.P): T._z, T._n = T.front(), len(T.P)
        return T._z(float(x), float(y), miss)
    T.out = out_; return T
def wall_(name, kind, colours='', has='', of='', high=None, torn=None, crown=None, foot=None, seed=None, tris=2500, out=512, over='', down=False, extra=None, **dials):
    if kind not in WALL: raise SystemExit(f'{name}: no wall called {kind}. There are: ' + ' '.join(WALL))
    W = WALL[kind]; T = Quick(name, W['slots'].replace('mortar_', 'shade').replace('glow_', 'silk'), colours, of, seed, tris, out, over=over, **{**W['dials'], **dials}); g = T.g; h = high or g.uniform(4.5, 4.95); crown = crown or W['crown']; torn = (.7 if crown == 'torn' else 0) if torn is None else torn; ready(T, kind, -2.34, 2.34, h, torn); L = []
    for w in has.split(): n, _, x = w.partition(':'); m, more = ALIAS.get(n, (n, {})); m in HAS or exit(f'{name}: a wall can not have {n}. It can have: ' + ' '.join([*HAS, *ALIAS])); L.append([m, float(x) if x else None, more])
    big = [q for q in L if q[0] in TAKES]; Q = list(np.linspace(T.x0, T.x1, len(L) * 2 + 1)[1::2]); g.shuffle(Q)
    for i, q in enumerate(L): q[1] = Q[i] + g.normal(0, .12) if q[1] is None else q[1]
    for q in big: r, t, y = TAKES[q[0]]; r *= dials.get('wide', 1.); q[1] = float(np.clip(q[1], T.x0 + r + .26, T.x1 - r - .26)); y0 = y * h if q[0] != 'door' else 0; q.append(len(T.holes)); T.holes.append((q[1] - r, q[1] + r, y0, min(y0 + t * dials.get('tall_', 1.), h - .5), q[0]))
    W['build'](T); FOOT[foot or W['foot']](T)
    for q in L: T.now = q[3] if len(q) > 3 else 0; HAS[q[0]](T, q[1], **q[2])
    CROWN[crown](T); extra and extra(T, None, T); grime(T, dials.get('grime', g.uniform(.5, 1.)))
    for p in T.P: p['V'][:, 0] = np.clip(p['V'][:, 0], -2.36, 2.36); p['V'][:, 2] = np.clip(p['V'][:, 2], -1.4, 1.05)
    if down: T.shift(0, (0, -h, 0))
    return T

# ------------------------------------------------------------------------------------------------ posts: a corner, seen from all sides, 1.2 m square
def post(f): POST[f.__name__[2:]] = f; return f
@post
def p_pier(T, h, r, torn):
    """blocks round a square pier, a base, a cap"""
    g = T.g; y = 0; L = []; T.add(cube((0, -.05, 0), (r * 2.25, .42, r * 2.25), g, .012, .05), T.c(0, .92)); y = .36
    while y < h - (.05 if torn else .5):
        q = g.uniform(.34, .60); q = min(q, h - y); k = 1 if len(L) % 2 else .94; L.append(cube((g.normal(0, .012), y, g.normal(0, .012)), (r * 1.72 * k, q - .02, r * 1.72 * (1.94 - k)), g, .014, .05, (0, g.normal(0, 1.2), 0))); y += q
    stones(T, L, 0, 1.3)
    if torn: [T.add(rough((g.normal(0, r * .5), y + .02, g.normal(0, r * .5)), r * .42, g, 0, .3), T.c(0)) for _ in range(4)]; heap(T, 0, -r * 1.6, r * 1.6, 6, .2, (r * .9, r * 1.6)); return
    [T.add(cube((0, h - a, 0), (r * 2 * w, b, r * 2 * w), g, .008, .05), T.c(0, k)) for a, b, w, k in ((.5, .16, 1.0, 1.1), (.34, .20, 1.16, 1.2), (.14, .14, .98, 1.05))]; w = T.dial('top', g.choice(['ball', 'spire', 'flat', 'skull', 'urn']))
    if w == 'ball': T.add(lump(r * .55, g, (0, h + r * .45, 0), .03, 1), T.c(0, 1.15))
    elif w == 'spire': T.add(tube([(0, h, 0), (0, h + .12, 0), (0, h + 1.0, 0)], [r * 1.05, r * .8, .02], 4), T.c(0, 1.05))
    elif w == 'skull': skull(T, (0, h + .22, 0), .24, None, 45)
    elif w == 'urn': good(T, 'urn', (0, h, 0), .9)
@post
def p_column(T, h, r, torn):
    """a round column, fluted, with a capital"""
    g = T.g; n = 14; H = h - (0 if torn else .7); T.add(cube((0, -.05, 0), (r * 2.3, .3, r * 2.3), g, .006, .04), T.c(0, .9)); fl = lambda a, i: 1 + .05 * np.cos(7 * a); T.add(tube([(0, .24, 0), (0, .34, 0), (0, .42, 0), (0, H * .5, 0), (0, H, 0)], [r * 1.0, r * .95, r * .78, r * .76, r * .68], n, shape=fl), T.c(0)); i = min(2, len(T.slots) - 1)
    if torn: [T.add(rough((g.normal(0, r * .4), H, g.normal(0, r * .4)), r * .4, g, 0, .3), T.c(0)) for _ in range(4)]; T.add(tube([(r * .9, r * .5, r * .9), (r * 2.1, r * .5, r * 1.1)], r * .68, n, shape=fl), T.c(0)); return
    T.add(put(tube(ring((0, 0, 0), r * .74, n), .045, 5, False), (0, H - .02, 0)), T.c(i)); T.add(lathe([(r * .68, H), (r * .80, H + .22), (r * 1.10, H + .44), (r * 1.12, H + .5)], n), T.c(0, 1.1)); [T.add(tube([(math.cos(a) * r * .74, H + .08, math.sin(a) * r * .74), (math.cos(a) * r * 1.0, H + .32, math.sin(a) * r * 1.0), (math.cos(a) * r * 1.16, H + .28, math.sin(a) * r * 1.16)], [.10, .08, .03], 5), T.c(i)) for a in np.arange(8) / 8 * TAU]; T.add(cube((0, H + .48, 0), (r * 2.2, .24, r * 2.2), g, .006, .04), T.c(0))
@post
def p_timber(T, h, r, torn):
    """a great beam on a stone, struts, iron bands"""
    g = T.g; T.add(cube((0, -.05, 0), (r * 2.0, .40, r * 2.0), g, .02, .06), T.st('stone')); w = r * 1.0; H = h - (0 if torn else .1); q = 1 if T.word(1) in ('beam', 'pole', 'oak') else 0; T.add(tube([(0, .3, 0), (g.normal(0, .02), h * .5, g.normal(0, .02)), (0, H, 0)], w * .74, 4 if T.word(0) not in ('bark', 'pole', 'twig') else 8, twist=0), T.c(q)); I_ = T.st('blackiron'); [T.add(cube((0, y, 0), (w * 1.16, .10, w * 1.16), g, .003, .01), I_) for y in ((.7, h * .5, h - .7) if not torn else (.7,))]
    if torn: T.add(blades(np.tile((0, H - .05, 0), (22, 1)) + g.normal(0, w * .25, (22, 3)) * (1, .2, 1), g.normal(0, .15, (22, 3)) + (0, 1, 0), g, 22, .5, .09), T.c(q, 1.25)); return
    for a in np.arange(4) * TAU / 4: d = A3(math.sin(a), 0, math.cos(a)); T.add(plank(d * w * .4 + (0, h - 1.5, 0), d * r * 1.15 + (0, h - .25, 0), .16, .15, g, np.cross(d, (0, 1, 0)), seg=1), T.c(q, 1.1))
    [T.add(cube((0, h - .24 + k * .2, 0), (r * 2.3, .2, .24) if k else (.24, .2, r * 2.3), g, .008, .03), T.c(q, 1.05)) for k in (0, 1)]; T.dial('lashed', g.uniform() < .5) and T.coil((0, h * .32, 0), (0, 1, 0), w * .60, 4, .03, stuff=T.st('rope'), n=9)
@post
def p_trunk(T, h, r, torn):
    """a tree that has stood here longer than the wall"""
    g = T.g; k = g.uniform(0, 6); i = 0 if T.word(0) in ('bark', 'pinebark', 'root') else 1 if len(T.slots) > 1 and T.word(1) in ('root', 'bark') else 0; P = [(0, -.06, 0), (.02, .3, 0), (.05, 1.2, .03), (g.normal(0, .1), h * .6, g.normal(0, .1)), (g.normal(0, .15), h, g.normal(0, .15))]; T.add(tube(P, r * np.array([1.35, 1.0, .82, .76, .82 if not torn else .8]), 11, shape=lambda a, j: 1 + .13 * np.cos(5 * a + k) * (1.7 if j < 2 else .7)), T.c(i))
    for a in np.arange(6) / 6 * TAU + k: d = A3(math.cos(a), 0, math.sin(a)); limb(T, [d * r * .6 + (0, .5, 0), d * r * 1.3 + (0, .16, 0), d * r * g.uniform(1.7, 2.1) + (0, .01, 0)], r * .28, .03, T.c(i, .92), 5, 2)
    if torn: T.add(blades(np.array([(math.cos(a) * r * .6, h - .1, math.sin(a) * r * .6) for a in g.uniform(0, 6.3, 30)]), g.normal(0, .15, (30, 3)) + (0, 1, 0), g, 30, .5, .10), T.c(i, 1.35)); return
    [T.add(prism((math.cos(a) * r * .42, h - .25, math.sin(a) * r * .42), (math.cos(a) * .12, 1, math.sin(a) * .12), r * g.uniform(.22, .36), g.uniform(.5, 1.25), g, 4, .75), T.c(i, g.uniform(.9, 1.3))) for a in np.arange(5) * 1.26 + k]          # it broke, nobody sawed it: from above one sees splinters, not a table
    for a in np.arange(5) / 5 * TAU + k * 2: d = A3(math.cos(a), 0, math.sin(a)); y = h * g.uniform(.72, .98); P = [d * r * .4 + (0, y, 0), d * 1.0 + (0, y + .5, 0), d * g.uniform(1.4, 2.0) + (g.normal(0, .2), y + g.uniform(.6, 1.3), g.normal(0, .2))]; limb(T, P, r * .30, .04, T.c(i), 5, 2); g.uniform() < .8 and limb(T, [P[1], P[1] + d * .3 + (0, .5, .1), P[1] + d * .4 + (0, 1.0, .3)], r * .14, .02, T.c(i), 4, 2)
@post
def p_crag(T, h, r, torn):
    """a needle of rock"""
    s = T.s; m = tube([(0, y, 0) for y in np.linspace(-.06, h, 12)], np.interp(np.linspace(0, 1, 12), [0, .15, .6, .95, 1.], [1.25, 1.05, .82, .60 if not torn else .8, .30]) * r, 12); V = m[0]; q = V * (1, 0, 1); V = V + unit3(q) * (.42 * r * nz(V * [1, .5, 1], 1.4, s) + .18 * r * nz(V, 4, s + 1))[:, None]; T.add((V, m[1], None), T.c(0)); heap(T, 0, -r * 1.5, r * 1.5, 6, .22, (r * .8, r * 1.4)); T.dial('post_over', '') and T.add(put(dome(r * .5, .22, 9, 2), (0, h - .18, 0)), T.st('snow'))
@post
def p_prisms(T, h, r, torn):
    """six-sided columns in a bundle"""
    q = r * .42; [hexes(T, 0, x * q * 1.78, z * q * 1.54, q, h * k * T.g.uniform(.9, 1.05), drums=(1, 4)) for x, z, k in ((0, 0, 1.), (.5, 1, .72), (-.5, 1, .5), (1, 0, .85), (-1, 0, .9), (.5, -1, .8), (-.5, -1, .95), (1.5, 1, .2), (-1.5, 1, .14))]
@post
def p_shards(T, h, r, torn):
    """crystals or ice, one taller than the others"""
    g = T.g; i = 1 if len(T.slots) > 1 and T.word(1) in ('glow', 'clear') else 0; b, k = T.slots[i]; q = [T.st('clear#' + (k or '7ab8e8'), shine=T.dial('shine', .35) * z, rough=.12) for z in (.5, 1.3)] if i else [T.c(0, .9), T.c(0, 1.3)]; T.add(prism((0, -.05, 0), (g.normal(0, .05), 1, g.normal(0, .05)), r * .62, h, g, 6, .3), q[0])
    for a in np.arange(9) / 9 * TAU: d = A3(math.cos(a), 0, math.sin(a)); T.add(prism(d * r * .45 + (0, -.05, 0), d * g.uniform(.15, .6) + (0, 1, 0), r * g.uniform(.18, .36), h * g.uniform(.14, .62), g, 6, .3), q[int(g.integers(0, 2))])
    heap(T, 0, -r * 1.4, r * 1.4, 5, .2, (-r * 1.3, r * 1.3))
@post
def p_mast(T, h, r, torn):
    """a mast: bands, pins, coils of rope, a yard"""
    g = T.g; w = 1 if len(T.slots) > 1 else 0; q = T.st('rope'); T.add(tube([(0, -.05, 0), (0, h * .5, 0), (0, h, 0)], [r * .52, r * .48, r * .40], 10), T.c(w)); [T.add(tube([(0, y, 0), (0, y + .12, 0)], r * .57, 10), T.st('blackiron')) for y in np.arange(.5, h - .3, 1.3)]; T.add(tube([(0, -.05, 0), (0, .25, 0)], r * .95, 8), T.c(w, .85)); T.add(tube([(math.cos(a) * r * .95, 1.05, math.sin(a) * r * .95) for a in np.arange(9) / 8 * TAU], .06, 5), T.c(w, 1.15)); [T.coil((math.cos(a) * r * .98, .78, math.sin(a) * r * .98), (math.cos(a), 0, math.sin(a)), (.05, .17), 3, .022, stuff=q, n=8) for a in (.4, 2.2, 4.6)]
    if torn: T.add(blades(np.tile((0, h - .05, 0), (20, 1)) + g.normal(0, .1, (20, 3)) * (1, .2, 1), g.normal(0, .15, (20, 3)) + (0, 1, 0), g, 20, .5, .07), T.c(w, 1.3)); return
    T.add(tube([(-1.5, h - .6, .28), (0, h - .55, .30), (1.5, h - .6, .28)], [.05, .10, .05], 7), T.c(w, 1.1)); T.coil((0, h - .56, .14), (1, 0, 0), (.24, .30), 3, .025, stuff=q, n=8); T.add(tube([(-1.2, h - .72, .30), (-.4, h - .84, .34), (.5, h - .80, .34), (1.2, h - .72, .30)], [.06, .15, .16, .06], 7), T.st('canvas')); [T.rope([(s * 1.45, h - .6, .28), (s * .3, h + .1, 0)], .014, stuff=q, n=3, k=1) for s in (-1, 1)]
@post
def p_coral(T, h, r, torn):
    """a pillar of reef"""
    p_crag(T, h * .8, r * .85, torn); g = T.g; q = min(2, len(T.slots) - 1); T.P[0]['stuff'] = T.c(0); [T.add(put(dome(1, .75, 9, 3), (math.cos(a) * r * .7, y, math.sin(a) * r * .7), (90 * math.sin(a) * .7, 0, -90 * math.cos(a) * .7), g.uniform(.2, .4)), T.c(q)) for a, y in zip(g.uniform(0, 6.3, 6), g.uniform(.2, .75, 6) * h)]; [staghorn(T, (math.cos(a) * r * .3, h * .76, math.sin(a) * r * .3), unit((math.cos(a) * .7, 1, math.sin(a) * .7)), g.uniform(.5, .9), T.c(1), .08) for a in (0, 1.6, 3.2, 4.8)]
@post
def p_stack(T, h, r, torn):
    """books, crates or coffins piled to the ceiling"""
    g = T.g; y = 0; b = T.word(1) == 'books' or T.word(0) == 'panel'
    while y < h - .1:
        q = g.uniform(.09, .17) if b else g.uniform(.45, .8); w = r * 1.5 * g.uniform(.8, 1.1); c = (g.normal(0, .05), y, g.normal(0, .05)); a = (0, g.normal(0, 14), 0)
        if b: s_ = T.st(g.choice(['hide#4c2c22', 'hide#2e3428', 'hide#5a4a34', 'hide#26262e', 'hide#6a3a2a'])); [T.add(slab((c[0], y + e, c[2]), (w * k, t, w * .76 * k), a), z) for e, t, k, z in ((0, .02, 1., s_), (.02, q - .04, .94, T.st('paper')), (q - .02, .02, 1., s_))]
        else: m = T.mark(); box_(T, (0, 0, 0), (w, q, w * .9), 0, min(1, len(T.slots) - 1)); T.shift(m, c, a)
        y += q
        if torn and y > h * .8: break
@post
def p_girder(T, h, r, torn):
    """an iron column, riveted, with a foot and brackets"""
    g = T.g; w = r * .9; T.add(cube((0, -.05, 0), (r * 2.1, .24, r * 2.1), g, .003, .03), T.c(1)); [T.add(cube((x * w * .62, .15, z * w * .62), (w * (.18 if x else 1.36), h - .15, w * (.18 if z else 1.36)), g, .003, .01), T.c(0)) for x, z in ((1, 0), (-1, 0), (0, 1), (0, -1))]; [T.add(cube((0, y, 0), (w * 1.55, .14, w * 1.55), g, .003, .02), T.c(1, 1.2)) for y in np.arange(.9, h - .2, 1.2)]
    T.add(many([lump(.032, g, (x * w * .72, y, z * w * .72), 0, 0) for y in np.arange(.35, h - .1, .6) for x, z in ((1, .5), (1, -.5), (-.5, 1), (.5, 1), (-1, .5), (.5, -1))])[:2] + (None,), T.c(0, 1.4)); not torn and T.add(cube((0, h - .1, 0), (r * 2.2, .2, r * 2.2), g, .003, .03), T.c(1)); [T.spot((math.cos(a) * w * .7, h * .7, math.sin(a) * w * .7), .15, rgb('#54301c'), .6, .9, (math.cos(a) * w * .7, h * .1, math.sin(a) * w * .7)) for a in (.8, 2.4, 4)]
@post
def p_pipes(T, h, r, torn):
    """a bundle of pipes with flanges"""
    g = T.g; T.add(cube((0, -.05, 0), (r * 2.0, .3, r * 2.0), g, .004, .03), T.c(3))
    for k, a in enumerate(np.arange(5) / 5 * TAU): q = r * g.uniform(.22, .42); x, z = math.cos(a) * r * .55, math.sin(a) * r * .55; y = h * g.uniform(.7, 1.); T.add(tube([(x, .2, z), (x, y, z)], q, 8), T.c(k % 3)); [T.add(tube([(x, e, z), (x, e + .08, z)], q * 1.35, 8), T.c(3)) for e in g.uniform(.6, y - .3, 2)]; T.add(put(dome(q, q * .8, 8, 2), (x, y, z)), T.c(k % 3))
@post
def p_spine(T, h, r, torn):
    """a pillar of bones: a spine as thick as a man, skulls round its foot"""
    g = T.g; y = .3
    while y < h - .2: q = r * g.uniform(.44, .54); a = g.normal(0, 5); m = T.mark(); T.add(tube([(0, -.02, 0), (0, .06, 0), (0, .26, 0), (0, .34, 0)], [q * .9, q * 1.05, q * .86, q], 7), T.c(1, g.uniform(.85, 1.1))); T.add(tube([(0, .20, -q * .8), (0, .10, -q * 2.0), (0, -.05, -q * 2.5)], [.11, .08, .03], 5), T.c(1)); [T.add(tube([(s * q * .8, .16, -q * .2), (s * q * 1.9, .22, -q * .5)], [.10, .05], 5), T.c(1)) for s in (-1, 1)]; T.shift(m, (.06 * math.sin(y), y, .06 * math.cos(y * 1.3)), (0, a, 0)); y += .47
    [skull(T, (math.cos(a) * r * .9, .16 + (.24 if k % 2 else 0), math.sin(a) * r * .9), .17, T.c(1, g.uniform(.8, 1.1)), 90 - math.degrees(a)) for k, a in enumerate(np.arange(7) / 7 * TAU)]; T.add(put(dome(r * .95, .35, 10, 2)), T.c(0)); not torn and skull(T, (0, h + .05, .1), .32, T.c(1), 45)
@post
def p_meat(T, h, r, torn):
    """a stalk of flesh, ribs round it"""
    s = T.s; g = T.g; m = tube([(.12 * math.sin(y * 1.1), y, .12 * math.cos(y)) for y in np.linspace(-.06, h, 13)], np.interp(np.linspace(0, 1, 13), [0, .12, .5, .85, 1.], [1.3, .9, .62, .8, .5]) * r, 11); V = m[0]; V = V + unit3(V * (1, 0, 1)) * (.35 * r * nz(V * [1, .6, 1], 1.3, s) + .12 * r * nz(V, 4, s))[:, None]; T.add((V, m[1], None), T.c(0)); [T.add(tube(spline([(math.cos(a) * r * .5, y, math.sin(a) * r * .5), (math.cos(a + .6) * r * 1.0, y + .15, math.sin(a + .6) * r * 1.0), (math.cos(a + 1.3) * r * 1.02, y + .35, math.sin(a + 1.3) * r * 1.02), (math.cos(a + 2) * r * .75, y + .5, math.sin(a + 2) * r * .75)], 2), [.06, .07, .07, .06, .05, .04, .02], 5), T.c(2)) for y in np.arange(.8, h - .9, .7) for a in (g.uniform(0, 1), 3.1 + g.uniform(0, 1))]
@post
def p_bush(T, h, r, torn):
    """a clipped tree: ball, cone or spiral"""
    g = T.g; s = T.s; w = T.dial('clip', g.choice(['balls', 'cone', 'column'])); H = h * .8; B = [(.9, .9), (H * .52, .72), (H * .86, .52)] if w == 'balls' else []; T.add(tube([(0, -.05, 0), (0, H * .9, 0)], .10, 6), T.c(2))
    for y, q in B: T.add(wob(lump(r * q * 1.2, g, (0, y, 0), .05, 2), g, .04, 5), T.c(0))
    if not B: m = tube([(0, y, 0) for y in np.linspace(.2, H, 9)], np.interp(np.linspace(0, 1, 9), [0, .1, .9, 1.], [.7, 1.1, .16 if w == 'cone' else 1., .05]) * r, 11); T.add(wob(m, g, .015, 12), T.c(0))
    at = np.concatenate([p['V'] for p in T.P[1:]]); at = at[g.integers(0, len(at), 130)]; T.add(blades(at, unit3(at * (1, .2, 1)) + g.normal(0, .5, (130, 3)), g, 130, .22, .10), T.c(1))
@post
def p_thorn(T, h, r, torn):
    """briars wound into a pillar"""
    g = T.g; W = [limb(T, [(math.cos(a + t * d) * r * q * (1 - .4 * t), h * t - .05, math.sin(a + t * d) * r * q * (1 - .4 * t)) for t in np.linspace(0, 1, 7)], g.uniform(.07, .14), .03, T.c(0, g.uniform(.8, 1.3)), 5, 2) for a, d, q in zip(np.arange(7) / 7 * TAU, g.uniform(2, 5, 7) * g.choice([-1, 1], 7), g.uniform(.5, 1.1, 7))]; T.add(many([thorn(p, unit3((p * (1, 0, 1))[None])[0] + g.normal(0, .5, 3), g.uniform(.14, .3), .026, 3) for P in W for p in P[g.integers(1, len(P) - 1, 9)]])[:2] + (None,), T.c(2))
@post
def p_reeds(T, h, r, torn):
    """a clump of reeds on a hummock"""
    g = T.g; h = h * .62; T.add(put(dome(r * 1.1, .3, 10, 2)), T.st('mud')); n = 170; P = g.normal(0, r * .4, (n, 3)) * (1, 0, 1); T.add(blades(P, g.normal(0, .10, (n, 3)) + (0, 1, 0), g, n, h * g.uniform(.6, 1., n), .036, 3, .05), T.c(0)); [(T.add(tube([(x, .1, z), (x * 1.6, t, z * 1.6)], .012, 3), T.c(1)), T.add(tube([(x * 1.6, t, z * 1.6), (x * 1.62, t + .3, z * 1.62)], .045, 6), T.c(2))) for x, z, t in zip(g.normal(0, .25, 8), g.normal(0, .25, 8), h * g.uniform(.7, 1, 8))]
@post
def p_tentpole(T, h, r, torn):
    """a pole with ropes, rags and a lashed foot"""
    g = T.g; T.pole((0, -.05, 0), (.04, h, .02), .11, .08, T.c(1)); [T.pole((math.cos(a) * r, -.05, math.sin(a) * r), (0, 1.5, 0), .06, .05, T.c(1), k=3) for a in (.5, 2.6, 4.7)]; T.coil((0, 1.45, 0), (0, 1, 0), .15, 4, .025, stuff=T.c(2), n=8); [T.rope([(0, h - .2, 0), (math.cos(a) * r * 1.4, .05, math.sin(a) * r * 1.4)], .016, stuff=T.c(2), n=3, k=1) for a in (0, 1.6, 3.2, 4.8)]; not torn and [drape(T, (0, h - .1 - k * .3, .03), (math.cos(k) * 1.1, h - .35 - k * .3, math.sin(k) * 1.1), .7, T.c(3 if k % 2 else 0), None, 2, .06, .5, 7, 4) for k in range(3)]
@post
def p_drip(T, h, r, torn):
    """a dripstone pillar, drawn thin in the middle"""
    m = tube([(0, y, 0) for y in np.linspace(-.06, h, 12)], np.interp(np.linspace(0, 1, 12), [0, .2, .5, .8, 1.], [1.25, .8, .42, .7, 1.1]) * r, 14, shape=lambda a, i: 1 + .14 * np.cos(7 * a + i * .3) + .07 * np.cos(3 * a)); T.add(wob(m, T.g, .01, 8), T.c(0)); [T.add(tube([(math.cos(a) * r, -.05, math.sin(a) * r), (math.cos(a) * r, T.g.uniform(.3, 1.1), math.sin(a) * r)], [.17, .02], 6), T.c(0, 1.08)) for a in T.g.uniform(0, 6.3, 6)]
HOME = dict(post=dict(trunk='trunks', crag='rock', stack='books', timber='planks', pier='brick', column='marble', mast='hull', shards='ice'), low=dict(parapet='ashlar', boulders='rock', stack='cargo', rope='canvas', shards='ice', fence='planks', logs='logs', gunwale='hull', railing='railing'), far=dict(roofs='timber', tower='ashlar', crags='rock', trees='trunks', masts='hull', stacks='basalt', ribs='bone', bergs='ice', arches='ashlar', chimneys='iron'))
def whose(name, kind, form, what, D):
    """kind: a word of its own (pier, fence, roofs), then the stuffs come from the wall it goes with; or a wall's word, then its own post, low wall, view."""
    f = form or (kind if kind in D else WALL[kind][what] if kind in WALL else exit(f'{name}: nothing here is called {kind}. There are: ' + ' '.join(D) + '; or a wall: ' + ' '.join(WALL))); f in D or exit(f'{name}: nothing here is called {f}. There are: ' + ' '.join(D))
    k = kind if kind in WALL and not (kind in HOME[what] and kind == f) else HOME[what].get(f) or next((q for q in WALL if WALL[q][what] == f), 'rock'); return WALL[k], f, k
def post_(name, kind, colours='', of='', form=None, high=None, thick=None, torn=0, seed=None, tris=2200, out=512, over='', extra=None, **dials):
    W, f, kind = whose(name, kind, form, 'post', POST); T = Quick(name, W['slots'].replace('mortar_', 'shade').replace('glow_', 'silk'), colours, of, seed, tris, out, over=over, **{**W['dials'], **dials}); h = high or (T.g.uniform(5.4, 5.9) if not torn else T.g.uniform(1.5, 2.5)); r = (thick or 1.12) / 2; ready(T, kind, -r, r, h, 0); T.top = lambda x: h; POST[f](T, h, r, torn); up = T.ends()[1][1]
    if not torn and not high and up > 6: [p['V'].__imul__((1, 5.9 / up, 1)) for p in T.P]          # with its cap it is no higher than the walls want it
    extra and extra(T, None, T); [T.spot((math.cos(a) * r, .1, math.sin(a) * r), .35, rgb('#1c1a16'), .5, .8) for a in np.arange(5)]; return T

# ------------------------------------------------------------------------------------------------ low walls, 2 m long, seen from both sides
def low_(f): LOW[f.__name__[2:]] = f; return f
def twice(T, m=0):
    """The same once more, turned round: a wall with two faces."""
    for p in list(T.P[m:]): V = p['V'] * (-1, 1, -1) - (0, 0, .24 * 0); T.add((V, p['F'], p['U']), p['stuff'])
@low_
def l_parapet(T):
    """blocks and a coping"""
    g = T.g; w = T.x1 - T.x0; n = max(1, round(w / .7)); [T.add(cube((T.x0 + (k + .5) * w / n, -.05, 0), (w / n - .012, T.h * .52, .34), g, .012, .04), T.c(0, g.uniform(.86, 1.1))) for k in range(n)]; [T.add(cube((T.x0 + k * w / n + (w / n / 2 if 0 < k < n else w / n / 4 * (1 if k == 0 else -1)) * (1 if k in (0, n) else 0), T.h * .47, 0), ((w / n if 0 < k < n else w / n / 2) - .012, T.h * .34, .32), g, .012, .04), T.c(0, g.uniform(.86, 1.15))) for k in range(n + 1)]; [T.add(cube((T.x0 + (k + .5) * w / 2, T.h * .81, 0), (w / 2 - .01, T.h * .19, .46), g, .010, .04), T.c(0, 1.2)) for k in range(2)]
@low_
@into(LOW)
def l_drystone(T):
    """flat stones on one another, a row on edge on top"""
    g = T.g; y = -.03; L = []
    while y < T.h * .78:
        h = g.uniform(.12, .22); x = T.x0
        while x < T.x1 - .06: w = min(g.uniform(.3, .62), T.x1 - x); w = T.x1 - x if T.x1 - x - w < .15 else w; L.append(cube((x + w / 2, y, g.normal(0, .025)), (w - .01, h - .008, .42 * g.uniform(.8, 1.05) * (1.1 - .3 * y)), g, .02, .035, (0, g.normal(0, 3), 0))); x += w
        y += h
    [L.append(cube((x, y - .02, 0), (.10, T.h * .24, .36), g, .02, .03, (0, 0, g.normal(8, 5)))) for x, _ in row(T, .15, .1)]; stones(T, L, 0, 1.3)
@low_
def l_fence(T):
    """two posts, rails, boards, one gone"""
    g = T.g; i = 1 if len(T.slots) > 1 and T.word(1) in ('beam', 'pole', 'oak') else 0; [T.add(cube((x, -.05, 0), (.14, T.h * 1.08, .14), g, .008, .015), T.c(i)) for x in (T.x0 + .08, 0)]; [bar(T, (T.x0, y, .07), (T.x1, y + g.normal(0, .03), .07), .13, .06, i) for y in (T.h * .32, T.h * .80)]; w = T.dial('fence', g.choice(['boards', 'rails', 'cross']))
    if w == 'boards': [g.uniform() < .88 and bar(T, (x, .04, .12), (x + g.normal(0, .02), T.h * g.uniform(.86, 1.12), .12), q * .8, .035, 0 if i else i, ragged=.06) for x, q in row(T, .22, .1)]
    elif w == 'cross': [bar(T, (a + .1, T.h * .30, .10), (a + .95, T.h * .82, .10), .10, .05, i) for a in (T.x0, 0)]; [bar(T, (a + .95, T.h * .30, .13), (a + .1, T.h * .82, .13), .10, .05, i) for a in (T.x0, 0)]
@low_
def l_logs(T): g = T.g; y = .14; [(T.add(tube([(T.x0, y_ := .15 + k * .27, z), (0, y_ + g.normal(0, .02), z), (T.x1, y_, z)], .145 * g.uniform(.9, 1.1), 7), T.c(0, g.uniform(.85, 1.1)))) for k, z in ((0, .05), (1, -.02), (2, .03))]; [T.pole((x, -.05, z), (x, T.h, z), .055, .05, T.c(0, .8), k=2) for x in (T.x0 + .3, T.x1 - .3) for z in (-.18, .20)]
@low_
def l_palisade(T): g = T.g; [T.add(tube([(x, -.05, 0), (x + g.normal(0, .02), T.h * g.uniform(.72, .9), 0), (x, T.h * g.uniform(1.0, 1.2), 0)], [.09, .085, .01], 6), T.c(0, g.uniform(.82, 1.12))) for x, _ in row(T, .19, .1)]; bar(T, (T.x0, T.h * .55, .11), (T.x1, T.h * .55, .11), .10, .07, 0); T.coil((0, T.h * .55, .06), (.6, .8, 0), (.07, .13), 2, .02, stuff=T.c(1), n=7)
@low_
def l_wattle(T): X = np.linspace(T.x0 + .1, T.x1 - .1, 4); g = T.g; [T.add(tube([(x, -.05, 0), (x, T.h * 1.1, 0)], .045, 5), T.c(1)) for x in X]; [T.add(tube([(T.x0, y, .06 * k), *[(x, y + g.normal(0, .01), .07 * k * (-1) ** i) for i, x in enumerate(X)], (T.x1, y, .06 * k)], .085, 4, flat=.4), T.c(0, g.uniform(.75, 1.3))) for y, k in zip(np.arange(.10, T.h, .155), [1, -1] * 9)]
@low_
def l_hedge(T): g = T.g; m = tube([(T.x0, T.h * .5, 0), (T.x0 * .5, T.h * .52, .02), (0, T.h * .5, 0), (T.x1 * .5, T.h * .5, .02), (T.x1, T.h * .5, 0)], T.h * .5, 10, flat=.62); T.add(wob(m, g, .02, 6), T.c(0)); at = m[0][g.integers(0, len(m[0]), 90)]; T.add(blades(at, (at - (0, T.h * .5, 0)) * (.1, 1, 1) + g.normal(0, .2, (90, 3)), g, 90, .22, .09), T.c(1))
@low_
def l_thorn(T): g = T.g; W = [limb(T, [(x, -.05, g.normal(0, .15)), (x + d * .3, T.h * g.uniform(.8, 1.1), g.normal(0, .12)), (x + d * .7, T.h * g.uniform(.6, .9), g.normal(0, .12)), (np.clip(x + d, T.x0, T.x1), .0, g.normal(0, .15))], .055, .02, T.c(0, g.uniform(.8, 1.3)), 4, 2) for x, d in zip(g.uniform(T.x0 + .1, T.x1 - .1, 9), g.uniform(.5, 1.2, 9) * g.choice([-1, 1], 9))]; T.add(many([thorn(p, g.normal(0, 1, 3) + (0, .5, 0), .16, .02, 3) for P in W for p in P[1:-1:1]])[:2] + (None,), T.c(2))
@low_
def l_roots(T): g = T.g; i = 1 if len(T.slots) > 1 else 0; [limb(T, [(x - .5, -.05, g.normal(0, .2)), (x - .2, T.h * q, g.normal(0, .12)), (x + .25, T.h * q * .9, g.normal(0, .12)), (np.clip(x + .7, T.x0, T.x1), -.05, g.normal(0, .25))], r, r * .5, T.c(i, g.uniform(.8, 1.2)), 6, 3) for x, q, r in zip(np.linspace(T.x0 + .5, T.x1 - .5, 6), g.uniform(.4, 1., 6), g.uniform(.06, .13, 6))]
@low_
def l_boulders(T): g = T.g; [T.add(rough((x, T.h * q * .42, g.normal(0, .08)), (w * .66, T.h * q * .62, .34), g, 1, .2, 1.6), T.c(0, g.uniform(.85, 1.12))) for (x, w), q in zip(row(T, .58, .2), g.uniform(.6, 1.05, 9))]; heap(T, 0, T.x0 + .1, T.x1 - .1, 5, .13, (-.45, .45))
@low_
def l_prisms(T): [hexes(T, 0, x + .13 * k, z, .155, T.h * T.g.uniform(.45, 1.1), drums=(1, 2)) for k, z in ((0, -.12), (1, .15)) for x in np.arange(T.x0 + .14, T.x1 - .1, .27)]
@low_
def l_snow(T): bank(T, 0); T.add(rough((T.g.uniform(-.5, .5), T.h * .4, .1), (.36, .30, .35), T.g, 1, .2), T.c(min(1, len(T.slots) - 1)) if T.word(1) == 'rock' else T.st('rock'))
@low_
def l_sand(T): bank(T, 0, .8); [T.add(tube([(x, .1, .1), (x + .05, T.h * 1.1, .05)], .03, 4), T.st('driftwood')) for x in (T.x0 + .4, T.x1 - .5)]
def bank(T, i, k=1.): X = np.linspace(T.x0, T.x1, 11); s = T.s; R = [(-1.1, 0), (-.7, .55), (-.28, .95), (.1, 1.), (.5, .7), (1.05, 0)]; V = np.array([(x, max(-.05, T.h * k * y * (1 + .28 * nz(A3(x * 1.4, s, 0)[None], 1., s)[0]) - .04), z * .55) for z, y in R for x in X]); T.add((V, grid(None, 10, 5)[:, ::-1], None), T.c(i))
@low_
def l_reeds(T): g = T.g; n = 80; P = np.column_stack([g.uniform(T.x0, T.x1, n), np.full(n, -.05), g.normal(0, .12, n)]); T.add(blades(P, g.normal(0, .2, (n, 3)) + (0, 1, 0), g, n, T.h * 1.25, .035), T.c(0)); P[:, 0] = g.uniform(T.x0, T.x1, n); T.add(blades(P, g.normal(0, .3, (n, 3)) + (0, 1, 0), g, n, T.h * .9, .035), T.c(1))
@low_
def l_gunwale(T): g = T.g; [bar(T, (T.x0, y, .02), (T.x1, y, .02), .24, .05, 0, seg=2) for y in (.10, .34, .58)]; [T.add(cube((x, -.05, -.07), (.13, T.h * .82, .16), g, .004, .015), T.c(1)) for x in (T.x0 + .25, 0, T.x1 - .25)]; bar(T, (T.x0, T.h * .84, -.01), (T.x1, T.h * .84, -.01), .34, .09, 1, n=(0, 1, 0)); T.coil((.5, T.h * .55, .10), (0, 0, 1), (.05, .16), 3, .02, stuff=T.st('rope'), n=8)
@low_
def l_rope(T): g = T.g; i = 1 if len(T.slots) > 1 and T.word(1) == 'pole' else 0; [(T.pole((x, -.05, 0), (x + g.normal(0, .03), T.h, 0), .065, .05, T.c(i) if i else T.st('pole'), k=3), T.coil((x, T.h * .86, 0), (0, 1, 0), .075, 2.4, .02, stuff=T.st('rope'), n=7)) for x in (T.x0 + .06, T.x1 - .06)]; [T.rope([(T.x0, T.h * q, .06), (0, T.h * q - .16, .07), (T.x1, T.h * q, .06)], .024, stuff=T.st('rope'), n=5, k=4) for q in (.86, .50)]
@low_
def l_railing(T): g = T.g; T.add(cube((0, -.05, 0), (T.x1 - T.x0, .20, .26), g, .004, .03), T.c(min(1, len(T.slots) - 1))); [T.add(tube([(x, .12, 0), (x, T.h * .98, 0)], .02, 4), T.c(0)) for x, _ in row(T, .2, 0)]; [bar(T, (T.x0, y, 0), (T.x1, y, 0), .06, .06, 0, seg=1, bow=0) for y in (.3, T.h * .84)]; [T.add(prism((x, T.h * .97, 0), (0, 1, 0), .04, .16, g, 4, .7), T.c(0, 1.3)) for x, _ in row(T, .2, 0)]
@low_
def l_bones(T): g = T.g; [T.add(tube([(T.x0 + .05 + g.uniform(0, .1), y, z), (T.x0 + .2, y, z), (T.x1 - .2, y, z), (T.x1 - .05, y, z)], [.075, .045, .045, .075], 5), T.c(1, g.uniform(.8, 1.1))) for y in np.arange(.10, T.h * .55, .19) for z in (-.1, .1)]; [skull(T, (x, T.h * .68, 0), .16, T.c(1, g.uniform(.8, 1.15)), g.uniform(-25, 25) + (180 if k % 2 else 0)) for k, (x, _) in enumerate(row(T, .4, .1))]
@low_
def l_flesh(T): g = T.g; m = tube([(x, T.h * .36, .05 * math.sin(x * 3)) for x in np.linspace(T.x0, T.x1, 9)], [T.h * .40 * q for q in g.uniform(.8, 1.15, 9)], 10); T.add(wob(m, g, .03, 5), T.c(0)); [T.add(tube(spline([(x, .0, .36), (x + .05, T.h * .7, .34), (x + .08, T.h * 1.05, .05)], 2), [.05, .06, .055, .045, .02], 5), T.c(2)) for x, _ in row(T, .36, .2)]
@low_
def l_shards(T): g = T.g; p_ = T.word(1) in ('glow', 'clear') and len(T.slots) > 1; q = T.st('clear#' + (T.slots[1][1] or '7ab8e8'), shine=T.dial('shine', .35), rough=.12) if p_ else T.c(0, 1.2); [T.add(prism((x, -.05, g.normal(0, .1)), (g.normal(0, .35), 1, g.normal(0, .3)), g.uniform(.07, .16), T.h * g.uniform(.4, 1.15), g, 6, .3), q) for x, _ in row(T, .17, .3)]; heap(T, 0, T.x0 + .1, T.x1 - .1, 5, .18, (-.3, .3))
@low_
def l_coral(T): g = T.g; l_boulders(T); [staghorn(T, (x, T.h * .4, 0), unit((g.normal(0, .4), 1, g.normal(0, .4))), .5, T.c(1, g.uniform(.85, 1.15)), .06, 1) for x, _ in row(T, .5, .3)]
@low_
def l_balusters(T): g = T.g; T.add(cube((0, -.05, 0), (T.x1 - T.x0, .20, .36), g, .004, .03), T.c(0)); [T.add(put(lathe([(.075, 0), (.05, .06), (.10, T.h * .24), (.045, T.h * .5), (.075, T.h * .62)], 7), (x, .14, 0)), T.c(0, 1.05)) for x, _ in row(T, .25, 0)]; T.add(cube((0, T.h * .74, 0), (T.x1 - T.x0, .16, .40), g, .004, .04), T.c(0, 1.1))
@low_
def l_stack(T): g = T.g; x = T.x0; [(box_(T, (x_, 0, g.normal(0, .06)), (w * .92, T.h * q, .55), 0, min(1, len(T.slots) - 1)) if g.uniform() < .7 else T.add(wob(put(dome(1, 1, 9, 3), (x_, 0, 0), (0, 0, 0), (w * .5, T.h * .55, .36)), g, .05), T.st('sack'))) for (x_, w), q in zip(row(T, .7, .0), g.uniform(.55, .95, 5))]
def low_piece(name, kind, colours='', of='', form=None, high=None, long=2., torn=0, seed=None, tris=850, out=384, over='', extra=None, **dials):
    W, f, kind = whose(name, kind, form, 'low', LOW); T = Quick(name, W['slots'].replace('mortar_', 'shade').replace('glow_', 'silk'), colours, of, seed, tris, out, over=over, **{**W['dials'], **dials}); h = high or T.g.uniform(.85, 1.05); n = max(1, round(long / 2)); L = long / n; ready(T, kind, -L / 2, L / 2, h, torn); LOW[f](T)
    if n > 1: P = list(T.P); [p['V'].__iadd__((-(n - 1) * L / 2, 0, 0)) for p in P]; [T.add((p['V'] + (k * L, 0, 0), p['F'], p['U']), p['stuff']) for k in range(1, n) for p in P]
    for p in T.P: p['V'][:, 0] = np.clip(p['V'][:, 0], -long / 2 - .01, long / 2 + .01)
    extra and extra(T, None, T); return T

# ------------------------------------------------------------------------------------------------ what stands beyond the edge: great, simple, dark; nobody ever stands beside it
def far_(f): FAR[f.__name__[2:]] = f; return f
def ring_wall(T, i, r, y0, y1, n=12, taper=.94, at=(0, 0), rough_=.02): m = tube([(at[0], y, at[1]) for y in np.linspace(y0, y1, 6)], np.linspace(r, r * taper, 6), n); T.add(wob(m, T.g, rough_ * .4, 6), T.c(i))
def eyes(T, L, w=.5, h=1., lit=.4):
    """Small windows, some with a light in them. L: (where, which way it looks)."""
    a, b = T.st('glow#d88a40', shine=.9), T.st('pit'); [T.add((np.array([p + s * w / 2 * x + A3(0, y * h / 2, 0) + n * .06 for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]), np.array([(0, 1, 2), (0, 2, 3)]) , None), a if T.g.uniform() < lit else b) for p, n in L for p, n in [(A3(*p), unit(n))] for s in [np.cross((0, 1, 0), n)]]
@far_
def b_roofs(T):
    """roofs of a town below: gables, chimneys, a light"""
    g = T.g; r = T.st(T.d.get('roof', 'slate')); E = []
    for k in range(int(T.dial('many', 5))):
        w, d, h, p = g.uniform(3, 4.6), g.uniform(4, 6.5), g.uniform(3.5, 7.5), g.uniform(2, 3.4); c = A3((k - 2) * 3.1 + g.normal(0, .4), 0, g.uniform(-2, 1.6)); a = g.choice([0, 90]) + g.normal(0, 6); m = T.mark(); T.add(cube((0, 0, 0), (w, h, d), g, .04, .05), T.c(0, g.uniform(.8, 1.1))); V = A3(-w * .6, h - .3, -d * .56, 0, h + p, -d * .56, w * .6, h - .3, -d * .56, -w * .6, h - .3, d * .56, 0, h + p, d * .56, w * .6, h - .3, d * .56).reshape(6, 3); T.add((V, np.array([(0, 3, 4), (0, 4, 1), (1, 4, 5), (1, 5, 2)]), None), r); T.add((np.vstack([V[3:] * (.86, 1, .99), V[:3] * (.86, 1, .99)]), np.array([(0, 2, 1), (3, 4, 5)]), None), T.c(0)); T.add(cube((w * .22, h + p * .3, g.uniform(-d * .3, d * .3)), (.7, p * .9 + .8, .7), g, .03, .04), T.c(0, .85)); eyes(T, [((x, y, d / 2), (0, 0, 1)) for x in (-w * .25, w * .25) for y in np.arange(1.6, h, 2.2)], .6, 1., .4); T.shift(m, c, (0, a, 0))
@far_
def b_tower(T):
    """a tower with windows and a roof (top='spire', 'crown', 'dome', 'broken')"""
    g = T.g; h = T.dial('tall', g.uniform(12, 16)); r = T.dial('wide', g.uniform(2., 3.)); n = int(T.dial('sides', g.choice([4, 8, 12]))); ring_wall(T, 0, r, 0, h, n, .86); [T.add(tube([(0, y, 0), (0, y + .35, 0)], r * k, n), T.c(0, 1.2)) for y, k in ((h * .33, 1.05), (h * .66, 1.0), (h - .2, 1.02))]; w = T.dial('top', g.choice(['spire', 'crown', 'dome', 'broken'])); q = T.st(T.d.get('roof', 'slate'))
    if w == 'spire': T.add(tube([(0, h, 0), (0, h + .3, 0), (0, h + r * 2.6, 0)], [r * 1.1, r, .05], n), q)
    elif w == 'dome': T.add(put(dome(r * .98, r * 1.1, 12, 4), (0, h, 0)), q); T.add(tube([(0, h + r, 0), (0, h + r * 1.9, 0)], [.18, .02], 5), q)
    elif w == 'crown': [T.add(cube((math.cos(a) * r * .84, h, math.sin(a) * r * .84), (.9, 1.3, .9), g, .03, .06, (0, -math.degrees(a), 0)), T.c(0, 1.1)) for a in np.arange(8) / 8 * TAU]
    else: [T.add(rough((math.cos(a) * r * .7, h + g.uniform(0, 1.6), math.sin(a) * r * .7), g.uniform(.6, 1.2), g, 1, .3), T.c(0)) for a in np.arange(6) / 6 * TAU]
    eyes(T, [((math.sin(a) * r * .94 * (1 - .13 * y / h), y, math.cos(a) * r * .94 * (1 - .13 * y / h)), (math.sin(a), 0, math.cos(a))) for y in np.arange(2.4, h - 1, 2.6) for a in (0, 1.57)], .6, 1.4, .35)
@far_
def b_crags(T):
    """needles of rock"""
    g = T.g; [crag(T, (x, 0, z), r, h) for x, z, r, h in zip((-3.6, 0, 3.2, 1.2), g.uniform(-1.6, 1.6, 4), g.uniform(1.4, 2.6, 4), g.uniform(7, 15, 4))]
def crag(T, c, r, h, i=0, n=11):
    s = int(T.g.integers(1, 900)); m = tube([(0, y, 0) for y in np.linspace(0, h, 11)], np.interp(np.linspace(0, 1, 11), [0, .3, .8, 1.], [1.2, .85, .42, .06]) * r, n); V = m[0]; T.add((V + unit3(V * (1, 0, 1)) * (.55 * r * nz(V * [1, .4, 1], .35, s) + .2 * r * nz(V, 1.1, s + 1))[:, None] + c, m[1], None), T.c(i, T.g.uniform(.85, 1.1)))
@far_
def b_stacks(T): 
    """columns of basalt, or towers of books, by its stuff"""
    g = T.g; r = .95; [hexes(T, 0, x * r * 1.78 + (z % 2) * r * .89, z * r * 1.54, r, max(1.5, 13 - 1.9 * (x * x + z * z) ** .5 * g.uniform(.6, 1.4)), drums=(2, 5), tilt=.06) for x in range(-3, 4) for z in range(-1, 2)]
@far_
def b_trees(T):
    """dead trees as high as a church; leaves=1: with crowns"""
    g = T.g; i = next((k for k in range(len(T.slots)) if T.word(k) in ('bark', 'pinebark', 'root', 'twig', 'pole')), 0)
    for x, z in ((-3.4, .5), (.3, -1.2), (3.3, .8)): tree_(T, (x, 0, z), g.uniform(9, 14), g.uniform(.5, .85), T.c(i, g.uniform(.8, 1.05)), T.dial('leaves', 0) and T.st(T.d.get('crown', 'leaf')), 5)
def tree_(T, at, h, r, bark, leaf=None, n=6, spread_=.40, lean=.05, twigs=True, roots=5, bare=.35, hang=0):
    """A tree: trunk, roots, boughs that fork; leaf: a stuff for its crown in cushions; hang: moss that long."""
    g = T.g; at = A3(*at); k = g.uniform(0, 6); P = [at + (0, -.06, 0), at + (0, h * .05, 0), at + (g.normal(0, lean) * h * .3, h * .3, g.normal(0, lean) * h * .3), at + (g.normal(0, lean) * h, h * .62, g.normal(0, lean) * h), at + (g.normal(0, lean) * h * 1.4, h, g.normal(0, lean) * h * 1.4)]; Q = spline(P, 2); T.add(tube(Q, np.interp(np.linspace(0, 1, len(Q)), [0, .1, .5, 1.], [1.4, 1., .72, .12]) * r, 9, shape=lambda a, i: 1 + .12 * np.cos(4 * a + k)), bark); tips = []
    [limb(T, [at + (math.cos(a) * r * .6, r * .7, math.sin(a) * r * .6), at + (math.cos(a) * r * 1.5, r * .2, math.sin(a) * r * 1.5), at + (math.cos(a) * r * 2.6, -.04, math.sin(a) * r * 2.6)], r * .34, r * .06, bark, 5, 2) for a in np.arange(roots) / max(roots, 1) * TAU + k]
    for j in range(n):
        t = bare + (1 - bare) * (j + .5) / n * .95; p = np.array([np.interp(t, np.linspace(0, 1, len(Q)), Q[:, c]) for c in range(3)]); a = j * 2.4 + k; l = h * spread_ * (1.15 - .6 * t) * g.uniform(.8, 1.2); d = A3(math.cos(a), .45, math.sin(a)); e = p + d * l; m = p + d * l * .5 + (0, -.05 * l, 0); limb(T, [p, m, e], r * .40 * (1.2 - t), r * .07, bark, 5, 2); tips.append(e)
        if twigs: [limb(T, [m + (e - m) * u, m + (e - m) * u + A3(math.cos(a + s), .5, math.sin(a + s)) * l * .3, m + (e - m) * u + A3(math.cos(a + s * 1.3), .8, math.sin(a + s * 1.3)) * l * .5], r * .14, r * .03, bark, 4, 1) for u, s in ((.1, .9), (.55, -.9))]
        if hang: [drape(T, m + (e - m) * u, m + (e - m) * (u + .35), hang * g.uniform(.5, 1.2), T.st(T.d.get('hangs', 'moss#4a5034')), None, 1.5, .05, .7, 5, 3, (d[2], 0, -d[0])) for u in (.05, .55)]
    if leaf:          # cushions, flatter than high, torn at their edge by single leaves: no balls on sticks
        for p in [*tips, *[(q + Q[-2]) / 2 for q in tips[1::2]], Q[-1]]:
            k_ = h * g.uniform(.085, .14); m = wob(lump((k_ * 1.35, k_ * .72, k_ * 1.2), g, p + (g.normal(0, .1) * k_, k_ * .2, g.normal(0, .1) * k_), .22, 1), g, .10 * k_, 5 / k_ * .3); T.add(m, leaf); at_ = m[0][g.integers(0, len(m[0]), 24)]; T.add(blades(at_, (at_ - p) * (1, .5, 1) / k_ + (0, -.35, 0) + g.normal(0, .25, (24, 3)), g, 24, k_ * .7, k_ * .15), leaf)
    return Q, tips
@far_
def b_masts(T):
    """masts and yards of ships that lie below"""
    g = T.g; w = T.st('beam#4a3e34'); q = T.st('rope#5a5040'); c = T.st('canvas#7a7060')
    for x, h in ((-3.2, g.uniform(9, 12)), (.4, g.uniform(12, 15)), (3.6, g.uniform(8, 11))):
        z = g.uniform(-.8, .8); T.add(tube([(x, 0, z), (x, h, z)], [.24, .09], 7), w)
        for y, l in ((h * .42, 2.8), (h * .72, 2.0)): T.add(tube([(x - l, y, z + .2), (x, y + .05, z + .2), (x + l, y, z + .2)], [.05, .11, .05], 6), w); drape(T, (x - l * .92, y, z + .25), (x + l * .92, y, z + .25), h * g.uniform(.14, .26), c, None, 3, .25, .35, 9, 4) if g.uniform() < .75 else T.add(tube([(x - l * .8, y - .12, z + .22), (x, y - .22, z + .25), (x + l * .8, y - .12, z + .22)], [.08, .2, .08], 6), c); [T.add(tube([(x + s * l, y, z + .2), (x, min(h, y + h * .26), z)], .025, 3), q) for s in (-1, 1)]
        [T.add(tube([(x + s * 2.0, 0, z), (x, h * .7, z)], .03, 3), q) for s in (-1, 1)]
@far_
def b_arches(T):
    """an aqueduct or bridge on tall legs, one arch gone"""
    g = T.g; h = g.uniform(8, 12); [T.add(cube((x, 0, 0), (1.5, h, 1.8), g, .05, .1), T.c(0, g.uniform(.85, 1.1))) for x in (-7.2, -2.4, 2.4, 7.2)]; [T.add(cube((x + 1.65 * math.cos(a), h - .2 + 1.65 * math.sin(a), 0), (.75, .75, 1.7), g, .03, .06, (0, 0, math.degrees(a))), T.c(0, 1.1)) for x in (-4.8, 0) for a in np.linspace(.2, math.pi - .2, 7)]; T.add(cube((-2.4, h + 1.9, 0), (11.4, 1.0, 1.9), g, .05, .08), T.c(0)); [T.add(rough((3.6 + g.uniform(-.3, .8), h + g.uniform(-.2, 2.2), 0), g.uniform(.4, .8), g, 0, .3), T.c(0)) for _ in range(6)]
@far_
def b_ribs(T):
    """the ribs of something that died before there was a world"""
    g = T.g; h = g.uniform(8, 11); i = next((k for k in range(len(T.slots)) if T.word(k) == 'bone'), 0); T.add(tube([(-6, .4, 0), (-2, .9, .2), (3, .7, 0), (6.5, .2, -.3)], [.4, .7, .6, .2], 8), T.c(i)); [T.add(tube(spline([(x, .6, s * .3), (x + .3, h * .4 * k, s * 2.9), (x + .6, h * .85 * k, s * 2.7), (x + 1.0, h * k, s * .9)], 3), np.interp(np.linspace(0, 1, 10), [0, .5, 1], [.42, .34, .06]), 6), T.c(i, g.uniform(.8, 1.05))) for x, k in ((-4.6, .7), (-2.4, .95), (0, 1.), (2.4, .85), (4.6, .55)) for s in (-1, 1) if g.uniform() < .9]
@far_
def b_bergs(T): 
    """ice or crystal, higher than houses"""
    g = T.g; i = 1 if len(T.slots) > 1 and T.word(1) in ('glow', 'clear') else 0; q = T.st('clear#' + (T.slots[1][1] or '7ab8e8'), shine=T.dial('shine', .35), rough=.12) if i else None; [T.add(prism((x, -.1, z), (g.normal(0, .18), 1, g.normal(0, .15)), r, h, g, 6, .35), q or T.c(0, g.uniform(.85, 1.3))) for x, z, r, h in zip(np.linspace(-5, 5, 11), g.normal(0, 1.4, 11), g.uniform(.6, 1.9, 11), g.uniform(3, 14, 11) * np.interp(np.linspace(-1, 1, 11), [-1, 0, 1], [.5, 1, .5]))]
@far_
def b_dunes(T): 
    """dunes one behind the other"""
    for k, z in enumerate((2.5, 0, -2.6)): s = T.s + k; X = np.linspace(-7.5, 7.5, 21); V = np.array([(x, (2.2 + 1.6 * k) * q * (1 + .5 * math.sin(x * .45 + s)) * math.cos(x / 7.5 * 1.3), z + d) for d, q in ((1.9, 0), (.9, .55), (0, 1.), (-.8, .0)) for x in X]); T.add((V, grid(None, 20, 3)[:, ::-1], None), T.c(0, 1 - .08 * k))
@far_
def b_coral(T): g = T.g; b_crags(T); [staghorn(T, (x, g.uniform(4, 8), z), unit((g.normal(0, .5), 1, .4)), g.uniform(2, 3.4), T.c(1), .3) for x, z in zip(g.uniform(-4, 4, 5), g.uniform(-1, 1.5, 5))]
@far_
def b_chimneys(T):
    """chimneys and tanks of a works, one with fire on it"""
    g = T.g; q = T.st('glow#b04818', shine=.45)
    for k, (x, h, r) in enumerate(((-4, g.uniform(9, 13), .8), (-1, g.uniform(12, 16), 1.0), (3.6, g.uniform(7, 10), .7))): z = g.uniform(-1, 1); ring_wall(T, 0, r * 1.25, 0, h, 10, .66, (x, z)); T.add(put(lathe([(r * .9, h - .1), (r * 1.06, h + .1), (r * 1.06, h + .5), (r * .76, h + .5), (r * .68, h)], 12), (x, 0, z)), T.c(1)); T.add(put(dome(r * .72, .01, 12, 1), (x, h + .06, z)), T.st('pit')); [T.add(tube([(x, y, z), (x, y + .2, z)], r * 1.3 * (1 - .34 * y / h), 10), T.c(1)) for y in np.arange(2, h, 2.6)]; k == 1 and T.add(put(dome(r * .42, .08, 9, 2), (x, h + .06, z)), q)          # fire far down: from above a bright lid would be a yellow plate
    T.add(put(dome(2.4, 1.6, 12, 3), (1.2, 4.2, .6)), T.c(0, 1.1)); T.add(tube([(1.2, 0, .6), (1.2, 4.3, .6)], 2.4, 12), T.c(0)); T.add(tube([(1.2, 5.2, .6), (1.2, 7, .6), (-1, 7.4, 0)], .3, 6), T.c(1))
@far_
def b_tents(T):
    """a camp on the other side: pointed tents, pennants, fires"""
    g = T.g; [(T.add(tube([(x, 0, z), (x, h * .35, z), (x, h, z)], [w, w * .86, .05], 9, shape=lambda a, i: 1 + .07 * np.cos(9 * a)), T.c(0 if k % 2 else min(3, len(T.slots) - 1), g.uniform(.85, 1.1))), T.add(tube([(x, h - .1, z), (x, h + 1.4, z)], .05, 4), T.st('pole')), drape(T, (x, h + 1.35, z), (x + 1.3, h + 1.2, z), .5, T.st('cloth#7a2c28'), None, 1.5, .1, .5, 5, 2)) for k, (x, z, w, h) in enumerate(zip((-5, -1.6, 1.8, 5), g.uniform(-1.2, 1.2, 4), g.uniform(1.6, 2.4, 4), g.uniform(4, 7, 4)))]
def beyond_(name, kind, colours='', of='', form=None, seed=None, tris=2500, out=512, over='', size=1., extra=None, **dials):
    W, f, kind = whose(name, kind, form, 'far', FAR); T = Quick(name, W['slots'].replace('mortar_', 'shade').replace('glow_', 'silk'), colours, of, seed, tris, out, over=over, scale=2.4, **{**W['dials'], **dials}); T.r['scale'] = 2.4; ready(T, kind, -5, 5, 10); FAR[f](T); extra and extra(T, None, T); size != 1 and T.shift(0, k=size); return T
