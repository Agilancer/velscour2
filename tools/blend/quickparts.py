"""The stair, trees, set pieces and the parts great things are made of, for quickplace.py, which has the table of words. Each PART adds itself to a Thing: g.tree(...), g.arch(...). Sizes in metres; at: where its foot stands; yaw: which way it is turned; stuffs by word ('oak#4a3a2c')."""
from quicksmall import *
from quickwalls import tree_, crag
STAIR, PART, SET = {}, {}, {}
def stair_(f): STAIR[f.__name__[3:]] = f; return f
def part(f): PART[f.__name__[2:]] = f; return f
def place(T, m, at, yaw=0., k=1., tilt=(0, 0)): return T.shift(m, at, (tilt[0], yaw, tilt[1]), k)

# ------------------------------------------------------------------------------------------------ the stair: x -2 to 2, foot at z +2, top at z -2, eight steps of 25 cm; the middle of step i lies at z 1.75 - i / 2, y .25 (i + 1)
Z = lambda i: 2 - i * .5
@stair_
def st_blocks(T):
    """dressed blocks, worn hollow, some cracked; a course of the wall on either side"""
    g = T.g
    for i in range(8):
        x = -2.; y = .25 * (i + 1); T.add(slab((0, y - .12, Z(i) - .26), (3.96, .06, .48)), T.c(0, .45)); worn_ = lambda u: -.035 * math.exp(-(u / .8) ** 2) - .012 * abs(math.sin(u * 3 + i))
        while x < 1.99:
            w = min(g.uniform(.75, 1.4), 2 - x); w = 2 - x if 2 - x - w < .35 else w; j = g.normal(0, .008); z0, z1 = Z(i + 1) - .03, Z(i) + g.normal(0, .012); X = [x + .008, x + w / 2, x + w - .008]; top = [y + j + worn_(u) for u in X]; q = lambda z, d: [(u, t + d, z) for u, t in zip(X, top)]; V = np.array(q(z0, 0) + q(z1 - .045, 0) + q(z1, -.05) + [(u, y - .29, z1 - .012) for u in X]); V[3:9] += g.normal(0, .007, (6, 3)); T.add((V, grid(None, 2, 3)[:, ::-1], None), T.c(0, g.uniform(.82, 1.16))); x += w
        if g.uniform() < .5: u = g.uniform(-1.6, 1.6); T.add(rough((u, y - .02, Z(i) - .03), (.12, .05, .05), g, 0, .3), T.c(0, .8))
    for s in (-1, 1): side(T, s, 0)
def side(T, s, i, full=True):
    """What closes a flight at its side, so that a single one has cheeks; between two that stand together nobody sees it."""
    V = [(s * 1.985, -.05, 2 - .02)]; [V.extend([(s * 1.985, .25 * (j + 1) - .03, Z(j) - .02), (s * 1.985, .25 * (j + 1) - .03, Z(j + 1) - .02)]) for j in range(8)]; V.append((s * 1.985, -.05, -2)); n = len(V); c = (s * 1.985, .3, -1.4); F = [(k, (k + 1) % n, n) for k in range(n)]; T.add((np.array(V + [c]), np.array(F), None), T.c(i, .8) if isinstance(i, int) else i)
def halves(g): c = g.uniform(-.6, .6); return ((-2, 2),) if g.uniform() < .5 else ((-2, c), (c + .02, 2))          # one log across, or two that meet
@stair_
def st_logs(T):
    """logs held by stakes, trodden earth behind each"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); c = g.uniform(-.6, .6); [T.add(tube([(a, y - .11, Z(i) - .10), ((a + b) / 2, y - .10 + g.normal(0, .012), Z(i) - .10 + g.normal(0, .02)), (b, y - .11, Z(i) - .10)], [.115, .12, .11], 8), T.c(0, g.uniform(.8, 1.15))) for a, b in (((-2, 2),) if g.uniform() < .5 else ((-2, c), (c + .02, 2)))]; X = np.linspace(-2, 2, 7); V = np.array([(x, y - .012 + g.normal(0, .010) - .02 * math.exp(-(x / .8) ** 2), z) for z in (Z(i) - .16, Z(i) - .34, Z(i + 1) - .02) for x in X]); T.add((V, grid(None, 6, 2)[:, ::-1], None), T.c(1, g.uniform(.9, 1.1))); V = np.array([(x, h, Z(i) - .14) for h in (y - .28, y - .08) for x in (-2, 2)]); T.add((V, grid(None, 1, 1), None), T.c(1, .7)); [T.add(tube([(x, y - .3, Z(i) + .03), (x + .01, y + g.uniform(.0, .05), Z(i) + .02)], .035, 5), T.c(2)) for x in (-1.7 + g.normal(0, .1), g.normal(0, .3), 1.7 + g.normal(0, .1))]
    [side(T, s, 1) for s in (-1, 1)]; T.add(blades(np.array([(g.uniform(-1.95, 1.95), .25 * (i + 1) - .02, Z(i + 1) + .03) for i in range(8) for _ in range(7)]), (0, 1, .2), g, 56, .15, .012), T.st(T.d.get('grass', 'grass')))
@stair_
def st_planks(T):
    """planks on stringers, open under them, one board new"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); new = g.integers(0, 16); b = .235
        for k in range(2): T.add(plank((-2, y - .028 + g.normal(0, .005), Z(i) - .135 - k * .25), (2, y - .028 + g.normal(0, .005), Z(i) - .135 - k * .25), b, .055, g, (0, 1, 0), .03, .002), T.c(0, 1.3 if new == k else g.uniform(.8, 1.12)))
        T.add(plank((-2, y - .15, Z(i) - .06), (2, y - .15, Z(i) - .06), .21, .03, g, (0, 0, 1), .0, .002), T.c(0, g.uniform(.6, .8)))
    for x in (-1.72, 0, 1.72): T.add(plank((x, -.15, 2.0), (x, 1.76, -1.98), .24, .12, g, (0, 1, .5), seg=1, bow=0), T.c(1))
    for x in (-1.9, 1.9): [T.add(cube((x, -.05, z), (.14, h, .14), g, .008, .02), T.c(1)) for z, h in ((-1.9, 1.98), (0, .98))]
    [T.add(lump(.020, g, (x, .25 * (i + 1) + .002, Z(i) - .13 - k * .25), 0, 0), T.c(2)) for i in range(8) for k in (0, 1) for x in (-1.72, 1.72)]
@stair_
def st_roots(T):
    """roots that have grown across the slope, earth and leaves between them"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); P = [(x, y - .075 + g.normal(0, .02), Z(i) - .08 + .05 * math.sin(x * 2 + i * 2.1)) for x in np.linspace(-2, 2, 8)]; Q = spline(P, 2); T.add(tube(Q, .085 * (1 + .25 * np.sin(np.arange(len(Q)) * 1.3 + i)), 5), T.c(1, g.uniform(.8, 1.2))); X = np.linspace(-2, 2, 9); V = np.array([(x, h + g.normal(0, .012), z) for z, h in ((Z(i) - .10, y - .02), (Z(i) - .28, y - .005), (Z(i + 1) - .04, y + .01)) for x in X]); T.add((V, grid(None, 8, 2)[:, ::-1], None), T.c(0, g.uniform(.85, 1.15))); V = np.array([(x, h, Z(i) - .07) for h in (y - .28, y - .04) for x in (-2, 2)]); T.add((V, grid(None, 1, 1), None), T.c(0, .6))
        for _ in range(2): x = g.uniform(-1.8, 1.8); limb(T, [(x, y - .02, Z(i) - .12), (x + g.normal(0, .1), y - .12, Z(i) + .03), (x + g.normal(0, .3), y - .23, Z(i) + .10)], .045, .015, T.c(1), 4, 2)
    [side(T, s, 0) for s in (-1, 1)]; P = np.array([(g.uniform(-1.9, 1.9), .25 * (i + 1) + .01, Z(i) - g.uniform(.1, .45)) for i in range(8) for _ in range(6)]); T.add(blades(P, g.normal(0, 1, (48, 3)) * (1, .15, 1), g, 48, .13, .05, droop=0), T.st(T.d.get('leaf', 'leafs#5e4a2a')))
@stair_
def st_bone(T):
    """long bones side by side, held by jaws and skulls in the risers"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); [T.add(tube([(a, y - .045, z), (a + .12, y - .055, z), (b - .12, y - .055, z), (b, y - .045, z)], [.075, .055, .055, .075], 5), T.c(0, g.uniform(.75, 1.15))) for z in (Z(i) - .06, Z(i) - .21, Z(i) - .37) for a, b in ((-2, 2),)]; V = np.array([(x, h, Z(i) - .05) for h in (y - .28, y - .03) for x in (-2, 2)]); T.add((V, grid(None, 1, 1), None), T.c(1)); V = np.array([(x, y - .048, z) for z in (Z(i) - .02, Z(i + 1)) for x in (-2, 2)]); T.add((V, grid(None, 1, 1)[:, ::-1], None), T.c(1, .6))
        if i % 2: [skull(T, (x, y - .135, Z(i) - .02), .085, T.c(0, g.uniform(.8, 1.1)), g.uniform(-20, 20), jaw=False) for x in np.linspace(-1.5, 1.5, 3) + g.normal(0, .2, 3)]
    [side(T, s, 1) for s in (-1, 1)]
@stair_
def st_ice(T):
    """steps hacked out of ice, snow lying on them"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); X = np.r_[-2, np.sort(g.uniform(-1.8, 1.8, 7)), 2]; fz = g.normal(0, .035, 9); V = np.array([(x, h + (g.normal(0, .014) if h > y - .1 else 0), z + (f if z > Z(i) - .1 else 0)) for h, z in ((y - .28, Z(i) + .02), (y - .05, Z(i)), (y, Z(i) - .06), (y - .005, Z(i + 1) - .03)) for x, f in zip(X, fz)]); q = grid(None, 8, 3); v = V[q].reshape(-1, 3); T.add((v, np.arange(len(v)).reshape(-1, 3), None), T.c(0, g.uniform(.85, 1.2))); a = g.uniform(-1.6, .6); w = g.uniform(.6, 1.3); S = np.array([(x, y + h, z) for z, h in ((Z(i) - .16 + g.normal(0, .04), .0), (Z(i) - .30, .035), (Z(i + 1) - .02, .055)) for x in np.linspace(a, min(2, a + w * 1.6), 5)]); T.add((S, grid(None, 4, 2)[:, ::-1], None), T.c(1))
    [side(T, s, 0) for s in (-1, 1)]; [T.add(prism((s * 1.9, .25 * i - .05, Z(i) - .2), (s * .1, 1, .1), .10, g.uniform(.3, .6), g, 5, .4), T.c(0, 1.2)) for i in (1, 4, 6) for s in (-1, 1)]
@stair_
def st_iron(T):
    """treads of iron grating between two girders, risers of plate"""
    g = T.g
    for i in range(8):
        y = .25 * (i + 1); [T.add(slab((0, y - .035, Z(i) - .03 - k * .072), (3.94, .034, .022)), T.c(0, g.uniform(.85, 1.2))) for k in range(7)]; [T.add(slab((x, y - .045, Z(i) - .25), (.03, .03, .47)), T.c(0, .8)) for x in np.linspace(-1.9, 1.9, 9)]; T.add(slab((0, y - .06, Z(i) - .012), (4., .062, .03)), T.c(1, 1.3)); V = np.array([(x, h, Z(i) - .035) for h in (y - .27, y - .04) for x in (-2, 2)]); T.add((V, grid(None, 1, 1), None), T.c(0, .7)); V = np.array([(x, y - .075, z) for z in (Z(i) - .02, Z(i + 1)) for x in (-2, 2)]); T.add((V, grid(None, 1, 1)[:, ::-1], None), T.st('pit')); T.spot((g.uniform(-1.6, 1.6), y, Z(i) - .2), .22, rgb('#5a2f1c'), .7, .9)
    [T.add(plank((s * 1.94, -.08, 2.02), (s * 1.94, 1.92, -1.98), .34, .10, g, (s, 0, 0), seg=1, bow=0, nick=.002), T.c(1)) for s in (-1, 1)]; T.add(many([lump(.024, g, (s * 2.0, .25 * i + .02, Z(i) - .02), 0, 0) for s in (-1, 1) for i in range(1, 8)])[:2] + (None,), T.c(0, 1.5))
@stair_
def st_rock(T):
    """slabs of living rock, each as it broke"""
    g = T.g; s_ = T.s
    for i in range(8):
        y = .25 * (i + 1); X = np.linspace(-2, 2, 10); fz = .07 * nz(np.column_stack([X * 1.4, X * 0 + i * 3, X * 0]), 1., s_); fy = .028 * nz(np.column_stack([X * 1.1, X * 0 + i * 5, X * 0]), 1., s_ + 1); fz[[0, -1]] = 0; V = np.array([(x, y + h + (b if h > -.1 else 0), z + (a if z > Z(i) - .3 else 0)) for h, z in ((-.29, Z(i) + .045), (-.10, Z(i) + .01), (-.015, Z(i) - .03), (.0, Z(i) - .22), (.008, Z(i + 1) - .06)) for x, a, b in zip(X, fz, fy)]); T.add((V, grid(None, 9, 4), None), T.c(0, g.uniform(.86, 1.12)))
        if g.uniform() < .6: T.add(rough((g.choice([-1, 1]) * g.uniform(1.1, 1.85), y + .02, Z(i + 1) + .10), (.14, .07, .09), g, 0, .25), T.c(0, 1.1))
    [side(T, s, 0) for s in (-1, 1)]; len(T.slots) > 1 and [T.add(wob(put(dome(.18, .035, 8, 2), (g.uniform(-1.8, 1.8), .25 * (i + 1) - .01, Z(i + 1) + .12)), g, .06), T.c(1)) for i in range(8)]
STAIR_OF = dict(blocks=('stone', 'granite ashlar limestone marble stone salt brick oldbrick rubble slate sandstone tilework glaze plaster lime'), logs=('bark mud pole', 'bark pinebark mud'), planks=('oak beam blackiron', 'oak beam board char panel driftwood'), roots=('mud root', 'root twig leaf'), bone=('bone bone#463a2a', 'bone skulls ivory tooth'), ice=('ice snow', 'ice snow frost'), iron=('iron blackiron', 'iron blackiron rust brass copper'), rock=('rock moss', 'rock basalt sand coral obsidian meat'))
def stair_piece(name, kind='blocks', colours='', of='', litter='', seed=None, tris=2500, out=512, over='', extra=None, **dials):
    k = kind if kind in STAIR else next((q for q, (_, w) in STAIR_OF.items() if kind in w.split()), None)
    if not k: raise SystemExit(f'{name}: no stair of {kind}. There are: ' + ' '.join(STAIR))
    T = Quick(name, STAIR_OF[k][0], colours, of or (kind if kind not in STAIR else ''), seed, tris, out, over=over, **dials); g = T.g; T.s = int(g.integers(1, 900)); T.kind, T.holes = k, []; STAIR[k](T)
    for w in litter.split():
        for _ in range(4):
            i = int(g.integers(0, 8)); p = A3(g.uniform(-1.8, 1.8), .25 * (i + 1), Z(i) - g.uniform(.15, .38))
            if w == 'bones': d = unit((g.normal(), 0, g.normal() * .4)); T.add(tube([p - d * .16 + (0, .02, 0), p - d * .11 + (0, .02, 0), p + d * .11 + (0, .02, 0), p + d * .16 + (0, .02, 0)], [.03, .018, .018, .03], 5), T.st('bone'))
            elif w == 'candles': T.add(tube([(np.sign(p[0]) * g.uniform(1.72, 1.92), p[1] - .02, p[2]), (np.sign(p[0]) * g.uniform(1.72, 1.92), p[1] + .02, p[2])], .05, 6), T.st('wax'))
            elif w == 'stones': T.add(rough(p + (0, .015, 0), (.06, .035, .05), g, 0, .3), T.c(0, 1.1))
            elif w == 'leaves': T.add(blades(p + g.normal(0, .15, (6, 3)) * (1, 0, .3), g.normal(0, 1, (6, 3)) * (1, .1, 1), g, 6, .12, .05, droop=0), T.st('leafs#5e4a2a'))
            elif w == 'blood': T.spot(p, g.uniform(.15, .35), rgb('#3a0e0a'), .85, .35, p + (g.normal(0, .3), -.25, .4))
            elif w == 'moss': T.spot(p, g.uniform(.15, .35), rgb('#46522c'), .8, .95)
            elif w == 'snow': T.spot(p, g.uniform(.2, .4), rgb('#a8b4c2'), .85, .8)
            else: raise SystemExit(f'{name}: litter is bones candles stones leaves blood moss snow, not {w}')
    extra and extra(T, None, T)
    for p in T.P: p['V'][:, 2] = np.clip(p['V'][:, 2], -2.02, 2.14); p['V'][:, 0] = np.clip(p['V'][:, 0], -2.4, 2.4)
    T.sort = 'stair'; bad = treads(T); bad and print(f'{name}: steps that are more than 6 cm out: {bad}'); return T
def treads(T):
    """How high the flight is in the middle of every step, over its whole width: what comes out of the promise (6 cm)."""
    V, F, _ = many([(p['V'], p['F'], None) for p in T.P]); t = on(V, F).tree; bad = []
    for i in range(8):
        h = [t.ray_cast(Vector((x, 5, 1.69 - i * .5)), Vector((0, -1, 0)))[0] for x in np.linspace(-1.5, 1.5, 25)]; d = [abs(q[1] - .25 * (i + 1)) if q else 9 for q in h]; max(d) > .064 and bad.append((i, round(max(d), 3)))
    return bad

# ------------------------------------------------------------------------------------------------ parts: every one stands on `at`
@part
def o_person(T, at=(0, 0, 0), h=1.9, stuff='stone', yaw=0., arms=None, bow=.0, wings=False, plinth=0., head=True):
    """a statue: arms folded praying open down sword; plinth: how high it stands; head=False: it has lost it"""
    g = T.g; q = T.st(stuff); at = A3(*at); plinth and [T.add(cube(at + (0, y, 0), (w * h / 1.9, d, w * h / 1.9), g, .012, .04, (0, yaw, 0)), q) for y, w, d in ((-.03, .95, plinth * .25), (plinth * .20, .74, plinth * .62), (plinth * .80, .90, plinth * .22))]; person(T, at + (0, plinth, 0), h, q, yaw=yaw, bow=bow, arms=arms or str(g.choice(['folded', 'praying', 'open', 'down', 'sword'])), wings=wings, head=head); return T
@part
def o_arch(T, at=(0, 0, 0), w=2.6, h=3.6, thick=.6, stuff='stone', yaw=0., broken=0., pointed=False, feet=True, n=11):
    """an arch one can go through: w clear, h to its crown; broken: how much of its right side is gone (0 to 1)"""
    g = T.g; m = T.mark(); q = T.st(stuff); r = w / 2 + thick / 2; s0 = h - r; L = []
    for s in (-1, 1):
        y = 0; top = s0 * (1 - .55 * broken if s > 0 else 1)
        while y < top - .05: b = min(g.uniform(.38, .62), top - y); L.append(cube((s * r + g.normal(0, .012), y, g.normal(0, .012)), (thick * g.uniform(.94, 1.06), b - .015, thick * 1.1), g, .015, .05)); y += b
        feet and L.append(cube((s * r, -.03, 0), (thick * 1.35, .28, thick * 1.45), g, .012, .05))
    for k in range(n):
        a = math.pi * (k + .5) / n
        if (1 - math.cos(a)) / 2 > 1 - broken * .8: continue
        x, y = -math.cos(a) * r, math.sin(a) * r * (1.25 if pointed else 1.); L.append(cube((x, s0 + y - .0, 0), (math.pi * r / n * 1.02, thick * (1.2 if k == n // 2 else 1.), thick * 1.1), g, .012, .04, (0, 0, math.degrees(math.pi / 2 - a) * 1.)))
    [T.add(l, q) for l in L[::3]]; T.add(many(L[1::3])[:2] + (None,), T.st(shade_(stuff, 1.12))); T.add(many(L[2::3])[:2] + (None,), T.st(shade_(stuff, .9))); broken and [T.add(rough((r + g.normal(0, .5), .15, g.uniform(-.8, .8)), thick * g.uniform(.3, .55), g, 0, .25), q) for _ in range(5)]; return place(T, m, at, yaw)
def shade_(w, k): b, _, h = w.partition('#'); h = h or OF[b][4].lstrip('#'); return b + dimmed('#' + h, k)
@part
def o_dome(T, at=(0, 0, 0), r=2.4, h=None, stuff='copper', on=2.2, columns=8, wall='stone', yaw=0., broken=0., lantern=True):
    """a dome on columns (columns=0: on a round wall), on: how high it begins"""
    g = T.g; m = T.mark(); h = h or r * .9; q, w = T.st(stuff), T.st(wall); P = [(r * math.cos(t), on + .3 + h * math.sin(t)) for t in np.linspace(0, math.pi / 2 * .985, 6)]; V, F, U = lathe(P, 18); 
    if broken: c = V[F].mean(1); a = np.arctan2(c[:, 0], c[:, 2]); F = F[~((np.abs(a - .6) < broken * 1.6) & (c[:, 1] > on + .3 + h * (.15 + .25 * np.abs(np.sin(a * 7)))))]
    T.add((V, F, U), q); [T.add(tube([(r * 1.01 * math.sin(a) * math.cos(t), on + .3 + h * 1.01 * math.sin(t), r * 1.01 * math.cos(a) * math.cos(t)) for t in np.linspace(0, 1.45, 6)], .05, 4), T.st(shade_(stuff, .8))) for a in np.arange(8) / 8 * TAU if not (broken and abs((a - .6 + math.pi) % TAU - math.pi) < broken * 1.6)]; T.add(put(lathe([(r * .90, on + .32), (r * .90, on), (r * 1.06, on), (r * 1.06, on + .30)], 18)), w); T.add(put(lathe([(r * 1.04, on + .28), (r * 1.13, on + .30), (r * 1.13, on + .40), (r * .96, on + .42)], 18)), T.st(shade_(wall, 1.15)))
    if columns: [(T.add(tube([(math.sin(a) * r * .94, 0, math.cos(a) * r * .94), (math.sin(a) * r * .94, .15, math.cos(a) * r * .94), (math.sin(a) * r * .94, on, math.cos(a) * r * .94)], [r * .10, r * .07, r * .06], 8), w)) for a in (np.arange(columns) + .5) / columns * TAU]
    else: T.add(tube([(0, -.05, 0), (0, on, 0)], r, 16, cap=False), w)
    lantern and T.add(tube([(0, on + .3 + h * .98, 0), (0, on + .3 + h * 1.12, 0), (0, on + .3 + h * 1.35, 0)], [r * .12, r * .09, .01], 7), T.st(shade_(stuff, 1.2))); return place(T, m, at, yaw)
@part
def o_steps(T, at=(0, 0, 0), w=3., n=4, rise=.18, tread=.32, stuff='stone', yaw=0., round_=False):
    """a few steps up to something (n * rise high); round_: rings one stands on. The way it climbs is -z"""
    g = T.g; m = T.mark(); q = [T.st(shade_(stuff, k)) for k in (.92, 1.04, 1.14)]
    if round_: [T.add(put(tube([(0, i * rise - .03, 0), (0, (i + 1) * rise - .02, 0), (0, (i + 1) * rise, 0)], [w / 2 - i * tread, w / 2 - i * tread, w / 2 - i * tread - .02], 18)), q[i % 3]) for i in range(n)]
    else: [T.add(cube((x, i * rise - .03, -i * tread - (n - i) * tread / 2 + n * tread / 2), (w / 2 - .01, rise + .02, (n - i) * tread), g, .010, .025), q[int(g.integers(0, 3))]) for i in range(n) for x in (-w / 4, w / 4)]
    return place(T, m, at, yaw)
@part
def o_wheel(T, at=(0, 0, 0), r=1.6, stuff='beam', iron='blackiron', spokes=8, paddles=False, yaw=0., tilt=0.):
    """a wheel, upright, its middle r over `at`; paddles: a mill's"""
    m = T.mark(); g = T.g; q, i = T.st(stuff), T.st(iron); D = .28 if paddles else .0
    for z in ((-.5, .5) if paddles else (0,)): T.add(put(tube(ring((0, 0, 0), r * .93, 18), r * .05, 4, False), (0, 0, z), (90, 0, 0)), q); T.add(put(tube(ring((0, 0, 0), r * .985, 18), r * .02, 4, False), (0, 0, z), (90, 0, 0), (1, 2.6, 1)), i); [T.add(tube([(0, 0, z), (math.cos(a) * r * .9, math.sin(a) * r * .9, z)], r * .035, 4), q) for a in np.arange(spokes) / spokes * TAU]
    paddles and [T.add(plank((math.cos(a) * r * .92, math.sin(a) * r * .92, -.62), (math.cos(a) * r * .92, math.sin(a) * r * .92, .62), .36, .05, g, (-math.sin(a), math.cos(a), 0), .06, seg=1), T.st(shade_(stuff, g.uniform(.8, 1.15)))) for a in np.arange(spokes * 2) / spokes / 2 * TAU]; T.add(tube([(0, 0, -.75 if paddles else -.25), (0, 0, .75 if paddles else .25)], r * .09, 9), q); return place(T, m, A3(*at) + (0, r * math.cos(math.radians(tilt)), 0), yaw, 1., (tilt, 0))
@part
def o_tree(T, at=(0, 0, 0), h=6., r=.35, bark='bark', leaf='', boughs=6, spread=.40, roots=5, hang=0., bare=.35, lean=.05, twigs=True):
    """a tree: leaf='leaf' or '' for a dead one, hang: how long the moss on it is"""
    tree_(T, at, h, r, T.st(bark), T.st(leaf) if leaf else None, boughs, spread, lean, twigs, roots, bare, hang); return T
@part
def o_tent(T, at=(0, 0, 0), w=2.6, h=2.2, long=3., kind=None, stuff='canvas', trim='stripes', yaw=0., torn=0.):
    """kind: 'ridge' (open in front), 'bell' (round, pointed), 'lean' (an awning on four poles)"""
    g = T.g; m = T.mark(); k = kind or str(g.choice(['ridge', 'bell', 'lean'])); q = T.st(stuff); P = T.st('pole'); R = T.st('rope')
    if k == 'bell': n = 12; T.add(tube([(0, 0, 0), (0, h * .42, 0), (0, h * .46, 0), (0, h, 0)], [w * .5, w * .47, w * .54, .05], n, cap=False, shape=lambda a, i: 1 - .05 * (abs(math.cos(a * n / 2)) if i in (1, 3) else 0)), q); T.add(tube([(0, h * .36, 0), (0, h * .46, 0)], w * .545, n, cap=False), T.st(trim)); T.add(tube([(0, 0, 0), (0, h + .5, 0)], .04, 5), P); T.add((np.array([(-.38, 0, w * .515), (.38, 0, w * .515), (0, h * .42, w * .492)]), np.array([(0, 1, 2)]), None), T.st('pit')); [T.rope([(math.sin(a) * w * .52, h * .44, math.cos(a) * w * .52), (math.sin(a) * w * .85, 0, math.cos(a) * w * .85)], .012, stuff=R, n=3, k=1) for a in np.arange(6) / 6 * TAU + .5]
    elif k == 'ridge':
        for s in (-1, 1): nu, nv = 6, 4; V = np.array([(s * w / 2 * v + 0, h - h * v ** .92 + .05 - .10 * math.sin(v * math.pi) * (1 + .3 * math.sin(u * 9)), -long / 2 + long * u) for v in np.linspace(0, 1, nv + 1) for u in np.linspace(0, 1, nu + 1)]); T.add((V, grid(None, nu, nv), None), q)
        T.add((A3(-w / 2, .03, -long / 2, w / 2, .03, -long / 2, 0, h, -long / 2).reshape(3, 3), np.array([(0, 1, 2)]), None), T.st(shade_(stuff, .7))); [T.pole((0, -.05, z), (0, h + .15, z), .045, .04, P, k=2) for z in (-long / 2, long / 2)]; T.add(tube([(0, h, -long / 2 - .1), (0, h, long / 2 + .1)], .035, 5), P); [T.add((np.array([(s * w / 2, .02, long / 2), (s * w * .22, .02, long / 2 + .30), (0, h, long / 2)]), np.array([(0, 1, 2)]), None), T.st(trim)) for s in (-1, 1)]; [T.rope([(s * w * .4, h * .28, z), (s * w * .85, 0, z)], .012, stuff=R, n=3, k=1) for s in (-1, 1) for z in (-long * .4, long * .4)]
    else:          # an awning: high in front, low behind, so that from above one sees cloth and before it what lies under it
        nu, nv = 7, 5; f = lambda u, v: (-w / 2 + w * u, h * (1 - .52 * v) + .03 - .13 * math.sin(u * math.pi) - .10 * math.sin(v * math.pi) + .02 * math.sin(u * 13), long * (.40 - .85 * v)); V = np.array([f(u, v) for v in np.linspace(0, 1, nv + 1) for u in np.linspace(0, 1, nu + 1)]); T.add((V, grid(None, nu, nv), None), q); [T.pole((s * w / 2, -.05, long * z), (s * w / 2, h * y + .12, long * z), .045, .04, P, k=2) for s in (-1, 1) for z, y in ((.40, 1.), (-.45, .48))]; drape(T, (-w / 2, h * .98, long * .41), (w / 2, h * .98, long * .41), .26, T.st(trim if trim.partition('#')[0] != stuff.partition('#')[0] else shade_(stuff, .8)), None, 3, .04, .3, 10, 2); [T.rope([(s * w / 2, h, long * .40), (s * w * .62, 0, long * .80)], .012, stuff=R, n=3, k=1) for s in (-1, 1)]
    return place(T, m, at, yaw)
@part
def o_boat(T, at=(0, 0, 0), long=4., w=1.3, h=.7, stuff='board', rib='beam', yaw=0., tilt=0., hole=False, thwarts=2, bow=.45):
    """a boat: tilt: how far it lies over, hole: stove in, bow: how high its ends rise"""
    g = T.g; m = T.mark(); n = 9; q = [T.st(shade_(stuff, k)) for k in (.85, 1., 1.14)]; t = np.linspace(-1, 1, n); half = lambda u: w / 2 * (1 - abs(u) ** 2.4) + .02; top = lambda u: h * (1 + bow * abs(u) ** 2.2)
    for s in (-1, 1):
        for j, (a, b) in enumerate(((0, .36), (.33, .70), (.67, 1.))):
            f = lambda u, v: (s * half(u) * math.sin(v * math.pi / 2 * .94) ** .8, (top(u) - .06) * v ** 1.35 + .06, u * long / 2); V = np.array([f(u, v) for v in (a, b) for u in t]); V[:n, 0] += s * .012; F = grid(None, n - 1, 1); F = F[[i for i in range(len(F)) if not (hole and s > 0 and j == 1 and i // 1 in (6, 7, 8, 9, 14, 15))]] if hole else F; T.add((V, F, None), q[j])
        T.add(tube([(s * half(u) * 1.0, top(u), u * long / 2) for u in t], .038, 5), T.st(rib))
    T.add(tube([(0, top(1) + .18, long / 2 + .02), (0, .2, long / 2 * .97), (0, .04, long * .3), (0, .04, -long * .3), (0, .2, -long / 2 * .97), (0, top(1) + .1, -long / 2 - .02)], .05, 5), T.st(rib)); [T.add(tube([(half(u) * math.sin(a) * .97, (top(u) - .06) * (1 - math.cos(a)) ** .9 + .07, u * long / 2) for a in np.linspace(-1.45, 1.45, 7)], .028, 4), T.st(rib)) for u in (-.6, -.3, 0, .3, .6)]; [T.add(slab((0, h * .62, u * long / 2), (half(u) * 1.8, .04, .22)), q[1]) for u in np.linspace(-.42, .42, thwarts)]; return place(T, m, A3(*at) + (0, .10 * w * abs(math.sin(math.radians(tilt))) * 2, 0), yaw, 1., (0, tilt))
@part
def o_tower(T, at=(0, 0, 0), r=1.4, h=6., stuff='stone', roof='slate', sides=8, top=None, yaw=0., lit=.4, bands=2, door=True):
    """a tower: top 'spire' 'crown' 'dome' 'broken' 'flat'"""
    g = T.g; m = T.mark(); q = T.st(stuff); w = top or str(g.choice(['spire', 'crown', 'dome', 'broken'])); o = T.st(roof); b = T.st(shade_(stuff, 1.18)); T.add(wob(tube([(0, y, 0) for y in np.linspace(-.05, h, 5)], np.linspace(r * 1.06, r * .9, 5), sides), g, .004, 6), q); [T.add(put(lathe([(r * .7, h * k), (r * (1.16 - .16 * k), h * k + .02), (r * (1.16 - .16 * k), h * k + .15), (r * .7, h * k + .17)], sides)), b) for k in np.linspace(0, 1, bands + 2)[1:]]
    if w == 'spire': T.add(tube([(0, h + .1, 0), (0, h + .25, 0), (0, h + r * 2.4, 0)], [r * 1.12, r * 1.05, .02], sides), o)
    elif w == 'dome': T.add(put(dome(r * .98, r * 1.05, 12, 4), (0, h + .1, 0)), o); T.add(tube([(0, h + r, 0), (0, h + r * 1.8, 0)], [.1, .01], 5), o)
    elif w == 'crown': [T.add(cube((math.cos(a) * r * .86, h + .1, math.sin(a) * r * .86), (r * .40, r * .52, r * .34), g, .012, .04, (0, -math.degrees(a) + 90, 0)), b) for a in np.arange(sides) / sides * TAU]
    elif w == 'broken': [T.add(rough((math.cos(a) * r * .72, h + g.uniform(-.1, .5) * r, math.sin(a) * r * .72), r * g.uniform(.3, .5), g, 0, .3), q) for a in np.arange(7) / 7 * TAU]; [T.add(rough((math.cos(a) * r * 1.5, .12, math.sin(a) * r * 1.5), r * g.uniform(.15, .3), g, 0, .3), q) for a in g.uniform(0, 6.3, 6)]
    eyes(T, [((math.sin(a) * r * (1.03 - .14 * y / h) * math.cos(math.pi / sides), y, math.cos(a) * r * (1.03 - .14 * y / h) * math.cos(math.pi / sides)), (math.sin(a), 0, math.cos(a))) for y in np.arange(h * .42, h * .95, h * .26) for a in np.arange(4) * TAU / 4 + (math.pi / sides if sides % 4 else 0)], r * .22, r * .5, lit); door and T.add((np.array([(-r * .28, 0, r * 1.075), (r * .28, 0, r * 1.075), (r * .28, r * .95, r * 1.06), (0, r * 1.25, r * 1.055), (-r * .28, r * .95, r * 1.06)]), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]), None), T.st('pit')); return place(T, m, at, yaw)
@part
def o_altar(T, at=(0, 0, 0), w=2.2, h=1.05, d=1., stuff='stone', top=None, cloth='', candles=5, blood=True, yaw=0., on_='skull', flame=.13):
    """an altar: a block, a table on legs or a trunk; cloth= over it, candles, what lies on it: skull bowl book body nothing"""
    g = T.g; m = T.mark(); q = T.st(stuff); T.add(cube((0, -.04, 0), (w * .96, .16, d * 1.0), g, .01, .03), q); k = g.choice(['block', 'legs']); [T.add(cube((x, .1, 0), (w * (.76 if k == 'block' else .2), h - .22, d * .68), g, .012, .04), T.st(shade_(stuff, .88))) for x in ((0,) if k == 'block' else (-w * .34, w * .34))]; T.add(cube((0, h - .14, 0), (w, .16, d), g, .010, .035), T.st(top or shade_(stuff, 1.15)))
    if cloth: drape(T, (-w * .24, h + .03, d * .52), (w * .24, h + .03, d * .52), h * .72, T.st(cloth), None, 2, .03, .12, 8, 5); T.add(slab((0, h + .015, 0), (w * .48, .018, d * 1.02)), T.st(cloth))
    for x in np.linspace(-w * .42, w * .42, candles) if candles else (): z = g.uniform(-.3, -.1) * d; q_ = g.uniform(.12, .36); T.add(tube([(x, h, z), (x, h + .03, z), (x, h + q_, z)], [.06, .036, .032], 6), T.st('wax')); p = turn((0, yaw, 0)) @ A3(x, h + q_ + .02, z) + A3(*at); T.lit(p, getattr(T, 'light', '#ffb05c'), flame=flame)
    if on_ == 'skull': skull(T, (0, h + .19, .05), .17, None, g.uniform(-12, 12))
    elif on_ == 'bowl': T.add(put(lathe([(.10, 0), (.22, .10), (.26, .17), (.22, .16), (.1, .08)], 11), (0, h, .05)), T.st('bronze')); T.add(put(dome(.21, .005, 10, 1), (0, h + .14, .05)), T.st('pot#4a0c0a', rough=.1))
    elif on_ == 'book': X = np.linspace(-1, 1, 7); V = np.array([(u * .34, h + .02 + .08 * (1 - (abs(u) - .45) ** 2 * 3.2) * (abs(u) > .02), s * .22) for s in (-1, 1) for u in X]); T.add((V, grid(None, 6, 1), None), T.st('script'))
    elif on_ == 'body': T.add(wob(tube([(-w * .36, h + .10, 0), (-w * .22, h + .14, 0), (0, h + .15, 0), (w * .2, h + .11, 0), (w * .4, h + .09, 0)], [.09, .16, .17, .12, .06], 9), g, .02), T.st('linen#8a7c68')); T.add(tube([(-w * .15, h + .12, .14), (-w * .1, h + .02, .34), (-w * .08, h - .3, d * .56)], [.05, .042, .025], 5), T.st('skin'))
    if blood: [T.spot(turn((0, yaw, 0)) @ A3(x, h, d * .5) + A3(*at), .16, rgb('#4a0e0a'), .85, .4, turn((0, yaw, 0)) @ A3(x + .02, h * .2, d * .42) + A3(*at)) for x in (-w * .2, w * .06)]
    return place(T, m, at, yaw)
@part
def o_throne(T, at=(0, 0, 0), h=3., stuff='stone', cushion='brocade', spikes=5, yaw=0., steps=2, skulls=True):
    """a seat with a high back, arms, a crest"""
    g = T.g; m = T.mark(); k = h / 3; q, l, dk = T.st(stuff), T.st(shade_(stuff, 1.15)), T.st(shade_(stuff, .85)); y = steps * .18; [T.add(cube((0, i * .18 - .03, .1 * i), (2.0 * k - i * .3 + .3, .20, 1.7 * k - i * .25 + .3), g, .010, .03), l if i % 2 else dk) for i in range(steps)]; T.add(cube((0, y, 0), (1.05 * k, .55 * k, .85 * k), g, .010, .03), dk); T.add(cube((0, y, -.40 * k), (1.15 * k, h - y - .35 * k, .22 * k), g, .010, .05), q); T.add(cube((0, y + .55 * k, .03), (.78 * k, .10, .70 * k), g, .010, .04), T.st(cushion)); [(T.add(cube((s * .52 * k, y, .0), (.18 * k, .86 * k, .86 * k), g, .010, .03), q), T.add(cube((s * .52 * k, y + .84 * k, .02), (.24 * k, .10 * k, .96 * k), g, .008, .03), l), skulls and skull(T, (s * .52 * k, y + 1.03 * k, .40 * k), .11 * k)) for s in (-1, 1)]; T.add(cube((0, y + .85 * k, -.27 * k), (.70 * k, h - y - 1.5 * k, .05), g, .006, .03), T.st(cushion))
    for i, x in enumerate(np.linspace(-1, 1, spikes)): T.add(prism((x * .52 * k, h - .42 * k, -.40 * k), (x * .35, 1, 0), .085 * k, (.45 + .55 * (1 - abs(x))) * k, g, 5, .55), l)
    return place(T, m, at, yaw)
@part
def o_well(T, at=(0, 0, 0), r=.8, h=.85, stuff='stone', roof='shingle', water='water', yaw=0., frame=True, bucket=True):
    """a well: a ring of stones, a frame with a winch, a roof"""
    g = T.g; m = T.mark(); n = 11
    for j in range(3): [T.add(cube((math.sin(a) * r, j * h / 3 - .02, math.cos(a) * r), (TAU * r / n * .97, h / 3 - .01, .26), g, .014, .04, (0, math.degrees(a), 0)), T.st(shade_(stuff, (.86, 1., 1.12)[int(g.integers(0, 3))]))) for a in (np.arange(n) + .5 * (j % 2)) / n * TAU]
    T.add(tube([(0, h * .15, 0), (0, h * .6, 0)], r * .88, 12, cap=False), T.st('pit')); T.add(put(dome(r * .88, .001, 12, 1), (0, h * .45, 0)), T.st(water, rough=.06))
    if frame: [T.add(cube((s * r * 1.02, h - .1, 0), (.13, 1.35, .13), g, .008, .02), T.st('beam')) for s in (-1, 1)]; T.add(tube([(-r * 1.2, h + .75, 0), (r * 1.2, h + .75, 0)], .07, 8), T.st('pole')); T.coil((0, h + .75, 0), (1, 0, 0), .09, 5, .018, stuff=T.st('rope'), n=8); T.rope([(.05, h + .68, .08), (.05, h + .1, .08)], .013, stuff=T.st('rope'), n=4, k=1); [T.add(plank((-r * 1.35, h + 1.18 + .40 * k, s * (.62 - .52 * k)), (r * 1.35, h + 1.18 + .40 * k, s * (.62 - .52 * k)), .30, .035, g, (0, 1, s * .8), .05), T.st(roof + ('' if '#' in roof else dimmed('#5e5248', 1 + .1 * k)))) for s in (-1, 1) for k in (0, .5, 1.)]
    if bucket and frame: T.add(put(tube([(0, 0, 0), (0, .24, 0)], [.11, .14], 9, cap=False), (.05, h - .14, .08)), T.st('oak'))
    return place(T, m, at, yaw)
@part
def o_bridge(T, at=(0, 0, 0), long=5., w=2., kind=None, stuff=None, yaw=0., rise=.35, broken=False):
    """a bridge along z: kind 'planks' (with rope rails), 'stone' (humped, parapets), 'log'"""
    g = T.g; m = T.mark(); k = kind or str(g.choice(['planks', 'stone', 'log'])); f = lambda z: rise * math.cos(z / long * math.pi) * (1 if k == 'stone' else -.6 if k == 'planks' else .3) + (.6 * rise if k == 'planks' else .0)
    if k == 'planks': n = int(long / .27); [g.uniform() < (.72 if broken else .95) and T.add(plank((-w / 2, f(z), z), (w / 2, f(z), z), .24, .05, g, (0, 1, 0), .05, seg=1), T.st(shade_(stuff or 'oak', (.8, .95, 1.1)[int(g.integers(0, 3))]))) for z in (np.arange(n) + .5) * long / n - long / 2]; [T.rope([(s * w / 2, f(z) + h - (.0), z) for z in np.linspace(-long / 2, long / 2, 7)], .024, stuff=T.st('rope'), n=5, k=2) for s in (-1, 1) for h in (0, .85)]; [T.pole((s * w / 2, -.4, z), (s * w / 2, 1.15 + f(z), z), .07, .06, T.st('pole'), k=2) for s in (-1, 1) for z in (-long / 2, long / 2)]; [T.rope([(s * w / 2, f(z), z), (s * w / 2, f(z) + .85, z)], .012, stuff=T.st('rope'), n=3, k=1) for s in (-1, 1) for z in np.linspace(-long / 2, long / 2, 7)[1:-1]]
    elif k == 'log': [T.add(tube([(x, -.02, -long / 2), (x, f(0) + .05, 0), (x, -.02, long / 2)], .24, 8), T.st(stuff or 'bark')) for x in (-.24, .24)]; [T.add(plank((-.55, f(z) + .27, z), (.55, f(z) + .27, z), .2, .05, g, (0, 1, 0), .05, seg=1), T.st('oak')) for z in np.arange(-long / 2 + .2, long / 2, .46)]
    else: n = 9; Q = np.linspace(-long / 2, long / 2, n + 1); s_ = stuff or 'stone'; [T.add(cube((x, (f(a) + f(b)) / 2 - .32, (a + b) / 2), (w / 2 - .01, .34, b - a - .012), g, .010, .03), T.st(shade_(s_, (.86, 1., 1.12)[int(g.integers(0, 3))]))) for a, b in zip(Q, Q[1:]) for x in (-w / 4, w / 4)]; [T.add(cube((s * w / 2, (f(a) + f(b)) / 2 - .34, (a + b) / 2), (.26, .92, b - a - .012), g, .012, .04), T.st(shade_(s_, (.9, 1.06, 1.16)[int(g.integers(0, 3))]))) for a, b in zip(Q, Q[1:]) for s in (-1, 1) if not (broken and s > 0 and abs(a) < long * .2)]
    return place(T, m, at, yaw)
@part
def o_pool(T, at=(0, 0, 0), r=1.4, h=.4, stuff='stone', water='water', n=12, yaw=0.):
    """a basin: a rim of stones with something standing in it"""
    g = T.g; m = T.mark(); [T.add(cube((math.sin(a) * r, -.03, math.cos(a) * r), (TAU * r / n * .97, h, .3), g, .014, .05, (0, math.degrees(a), 0)), T.st(shade_(stuff, (.86, 1., 1.14)[int(g.integers(0, 3))]))) for a in np.arange(n) / n * TAU]; T.add(put(dome(r * .92, .01, 14, 1), (0, h * .7, 0)), T.st(water, rough=.06)); return place(T, m, at, yaw)
@part
def o_house(T, at=(0, 0, 0), w=3.2, d=3., h=2.4, wall='plaster', roof='thatch', beam='beam', yaw=0., lit=True, broken=False):
    """a hut: walls, beams, a gable, a door, a window"""
    g = T.g; m = T.mark(); T.add(cube((0, -.05, 0), (w, h + .05, d), g, .02, .03), T.st(wall)); p = w * .62; V = A3(-w * .60, h - .22, -d * .60, 0, h + p, -d * .60, w * .60, h - .22, -d * .60, -w * .60, h - .22, d * .60, 0, h + p, d * .60, w * .60, h - .22, d * .60).reshape(6, 3); V = np.vstack([V, V + (0, .20, 0)]); R = T.st(roof); T.add((V, np.array([(6, 9, 10), (6, 10, 7), (7, 10, 11), (7, 11, 8), (3, 4, 10), (3, 10, 9), (4, 5, 11), (4, 11, 10), (0, 3, 9), (0, 9, 6), (2, 8, 11), (2, 11, 5)]), None), R); [T.add((np.array([(-w / 2, h - .02, z), (w / 2, h - .02, z), (0, h + p * .84, z)]), np.array([(0, 1, 2)]), None), T.st(wall)) for z in (-d / 2, d / 2)]
    B = T.st(beam); [T.add(cube((sx * w / 2, -.05, sz * d / 2), (.17, h + .05, .17), g, .008, .02), B) for sx in (-1, 1) for sz in (-1, 1)]; [T.add(plank((-w / 2, y, d / 2 + .03), (w / 2, y, d / 2 + .03), .16, .08, g, seg=1), B) for y in (h - .08, h * .5)]; T.add(slab((-w * .2, -.02, d / 2 + .03), (.78, 1.75, .07)), T.st('oak#4a3828')); eyes(T, [((w * .24, h * .72, d / 2 + .02), (0, 0, 1)), ((w / 2 + .01, h * .6, 0), (1, 0, 0))], .5, .55, 1. if lit else 0.); [T.add(tube([(0, h + p + .1, -d * .62), (0, h + p + .1, d * .62)], .10, 6), R)]; return place(T, m, at, yaw)
@part
def o_stones(T, at=(0, 0, 0), r=1.6, n=7, h=1.8, stuff='rock', yaw=0., lean=8, runes=''):
    """standing stones in a ring; runes='#colour': signs on them that glow"""
    g = T.g; m = T.mark()
    for a in np.arange(n) / n * TAU: k = g.uniform(.7, 1.1); c = A3(math.sin(a) * r, 0, math.cos(a) * r); q = T.mark(); T.add(wob(cube((0, -.08, 0), (.5 * h / 1.8, h * k, .32 * h / 1.8), g, .03, .10), g, .02, 3), T.st(shade_(stuff, (.88, 1., 1.12)[int(g.integers(0, 3))]))); runes and [T.add(slab((g.normal(0, .04), h * k * (.35 + .16 * j), .17 * h / 1.8), (.16, .035, .02), (0, 0, g.choice([-40, 0, 40]))), T.st('glow' + runes, shine=.9)) for j in range(3)]; T.shift(q, c, (g.normal(0, lean), math.degrees(a) + 180, g.normal(0, lean)))
    return place(T, m, at, yaw)
@part
def o_gallows(T, at=(0, 0, 0), h=3.2, stuff='beam', hung='body', yaw=0.):
    """a gallows with what hangs on it: body cage noose"""
    g = T.g; m = T.mark(); q = T.st(stuff); T.add(tube([(0, -.05, 0), (0, h, 0)], .11, 4), q); T.add(plank((-.25, h - .12, 0), (1.35, h - .12, 0), .16, .16, g, (0, 1, 0), seg=1), q); T.add(plank((0, h - .85, 0), (.62, h - .2, 0), .11, .11, g, (0, 0, 1), seg=1), q); [T.add(plank((0, .5, 0), (math.cos(a) * .7, 0, math.sin(a) * .7), .10, .10, g, (0, 1, .1), seg=1), q) for a in np.arange(4) * TAU / 4 + .4]; x = 1.1; T.rope([(x, h - .05, 0), (x, h - .85, 0)], .018, stuff=T.st('rope'), n=5, k=1)
    if hung == 'body': c = T.st('cloth#4a4238'); T.add(wob(tube([(x, h - .95, 0), (x, h - 1.08, 0), (x, h - 1.4, .02), (x, h - 1.75, .02), (x + .02, h - 2.25, .04)], [.07, .19, .18, .15, .20], 8), g, .02), c); T.add(lump((.10, .13, .11), g, (x + .04, h - .88, .05), .04, 1), T.st('sack')); [T.add(tube([(x + s * .17, h - 1.10, 0), (x + s * .22, h - 1.45, .03), (x + s * .19, h - 1.75, .05)], [.055, .045, .03], 5), c) for s in (-1, 1)]; [T.add(tube([(x + s * .07, h - 2.2, .03), (x + s * .08, h - 2.55, .02), (x + s * .08, h - 2.62, .12)], [.05, .04, .03], 5), T.st('skin#6a6458')) for s in (-1, 1)]
    elif hung == 'cage': [T.add(tube([(x, h - .82, 0), (x + .3 * math.cos(a), h - 1.05, .3 * math.sin(a)), (x + .3 * math.cos(a), h - 2.2, .3 * math.sin(a)), (x + .1 * math.cos(a), h - 2.4, .1 * math.sin(a))], .018, 4), T.st('blackiron')) for a in np.arange(8) / 8 * TAU]; [T.add(put(tube(ring((0, 0, 0), .31, 10), .024, 4, False), (x, h - y, 0)), T.st('blackiron')) for y in (1.1, 1.65, 2.2)]; skull(T, (x + .04, h - 1.35, .04), .12, None, 30, 20); [T.add(tube([(x + .1 * s, h - 1.6, .02), (x + .12 * s, h - 2.15, .05)], .03, 5), T.st('bone')) for s in (-1, 1)]
    else: T.add(put(tube(ring((0, 0, 0), .14, 10), .018, 5, False), (x, h - .98, 0), (90, 0, 0)), T.st('rope'))
    return place(T, m, at, yaw)
@part
def o_table(T, at=(0, 0, 0), w=2., d=.9, h=.8, stuff='oak', yaw=0., on_='meal', benches=False):
    """a table: on_ meal tools maps bones books nothing"""
    g = T.g; m = T.mark(); [T.add(plank((-w / 2, h - .03, z), (w / 2, h - .03, z), d / 3 - .01, .06, g, (0, 1, 0), .03, seg=1), T.st(shade_(stuff, (.86, 1., 1.12)[int(g.integers(0, 3))]))) for z in (-d / 3, 0, d / 3)]; [T.add(plank((x, 0, s * d * .36), (x, h - .06, s * d * .22), .12, .09, g, (1, 0, 0), seg=1), T.st(stuff)) for x in (-w * .36, w * .36) for s in (-1, 1)]; T.add(plank((-w * .36, h * .35, 0), (w * .36, h * .35, 0), .10, .05, g, seg=1), T.st(stuff))
    if benches: [(T.add(slab((0, .40, s * d * .82), (w * .9, .06, .26)), T.st(stuff)), [T.add(slab((x, 0, s * d * .82), (.06, .42, .24)), T.st(stuff)) for x in (-w * .34, w * .34)]) for s in (-1, 1)]
    G = dict(meal='bowl bread jug candle bowl', tools='slab blade jar skull blade', maps='paper paper candle paper', bones='skull bone bone skull', books='book book candle paper', nothing='').get(on_, on_).split()
    for j, k in enumerate(G):
        p = A3(-w * .40 + w * .8 * (j + .5) / len(G) + g.normal(0, .05), h, g.uniform(-.25, .25) * d)
        if k == 'bowl': T.add(put(lathe([(.06, 0), (.14, .07), (.12, .06), (.04, .03)], 9), p), T.st('pot#5a4634'))
        elif k == 'bread': T.add(lump((.13, .07, .09), g, p + (0, .05, 0), .08, 1), T.st('fat#8a6238'))
        elif k == 'jug': good(T, 'urn', p, .34)
        elif k == 'candle': T.add(tube([p, p + (0, .2, 0)], [.045, .03], 6), T.st('wax')); T.lit(place_(at, yaw, p + (0, .22, 0)), getattr(T, 'light', '#ffb05c'), flame=.12)
        elif k == 'blade': T.add(slab(p, (.34, .014, .06), (0, g.uniform(-40, 40), 0)), T.st('steel')); T.add(slab(p + (-.2, 0, 0), (.12, .03, .03), (0, g.uniform(-40, 40), 0)), T.st('hide'))
        elif k == 'jar': good(T, 'jar', p, .34)
        elif k == 'skull': skull(T, p + (0, .11, 0), .11, None, g.uniform(-60, 60))
        elif k == 'bone': T.add(tube([p + (-.14, .03, 0), p + (-.1, .03, 0), p + (.1, .03, .05), p + (.14, .03, .05)], [.03, .018, .018, .03], 5), T.st('bone'))
        elif k == 'book': good(T, 'book', p, .3)
        elif k == 'paper': T.add(slab(p, (.34, .006, .26), (0, g.uniform(-25, 25), 0)), T.st('script'))
        elif k == 'slab': T.add(slab(p, (.3, .03, .24)), T.st('fat#6a5038')); T.add(lump((.10, .05, .08), g, p + (0, .06, 0), .1, 1), T.st('meat'))
    return place(T, m, at, yaw)
def place_(at, yaw, p): return turn((0, yaw, 0)) @ A3(*p) + A3(*at)
class Great(Quick):
    """What thing() hands to its maker: every part as a method, every small thing, every lamp's head, and all of atelier.Thing."""
    def __getattr__(s, k):
        if k.startswith('_') or k in ('P', 'r', 'g'): raise AttributeError(k)
        if k in PART: return lambda *a, **q: PART[k](s, *a, **q)
        raise AttributeError(f'{k}: a great thing has the parts ' + ' '.join(PART))
    def small(s, kind, at=(0, 0, 0), yaw=0., size=1., colours='', of='', **d):
        """one of the small things, put down here"""
        return s.borrow(small_piece(f'{s.name}_{kind}_{len(s.P)}', kind, colours, of, **d), at, yaw, size)
    def lamp(s, form, at=(0, 0, 0), light='FIRE', yaw=0., size=1., colours='', of='', **d): return s.borrow(lamp_(f'{s.name}_{form}_{len(s.P)}', form, light, colours, of, **d), at, yaw, size)
    def wall(s, kind, at=(0, 0, 0), yaw=0., size=.5, colours='', has='', of='', **d): return s.borrow(wall_(f'{s.name}_{kind}_{len(s.P)}', kind, colours, has, of, **d), at, yaw, size)
    def post(s, kind, at=(0, 0, 0), yaw=0., size=1., colours='', of='', **d): return s.borrow(post_(f'{s.name}_{kind}_{len(s.P)}', kind, colours, of, **d), at, yaw, size)
    def borrow(s, o, at, yaw, size):
        m = s.mark(); s.P += o.P; s.r['mix'].update(o.r['mix']); s.shift(m, at, (0, yaw, 0), size); R = turn((0, yaw, 0)); f = lambda p: R @ (A3(*p) * size) + A3(*at); s.spots += [[*f(q[:3]), *f(q[3:6]), q[6] * size, *q[7:]] for q in o.spots]; s.wick += [[*np.round(f(w[:3]), 3).tolist(), w[3]] for w in o.wick]; 'high' in o.r and s.r.update(high=o.r['high'] * size)
        if o.burns and not s.burns: p = f((o.burns[3], o.burns[0], o.burns[4])); s.burns = [round(float(p[1]), 2), o.burns[1], o.burns[2], round(float(p[0]), 2), round(float(p[2]), 2)]
        return s
SET.update(tree=lambda T, **k: T.tree(**k), tent=lambda T, **k: T.tent(**k), boat=lambda T, **k: T.boat(**k))
def thing_(name, f, great=False, colours='', of='', seed=None, tris=None, out=None, over='', light='CANDLE', size=1., brk=None, **dials):
    """f: a function that is given the thing, or the name of one part ('altar'), which then takes the dials."""
    T = Great(name, '', colours, of, seed, tris or (7000 if great else 2500), out or (1024 if great else 512), over=over); T.light = hexed(light); T.lightword = light if light in LIGHTS else None; T.s = int(T.g.integers(1, 900)); T.kind, T.holes = 'thing', []
    if isinstance(f, str): f in PART or exit(f'{name}: no part called {f}. There are: ' + ' '.join(PART)); PART[f](T, **dials)
    else: f(T, **dials)
    size != 1 and T.shift(0, k=size); T.sort = 'thing'; T.brk = brk; return T
def tuft_(name, stuff='grass', colours='', of='', n=60, h=.5, w=.018, r=.32, lean=.35, seed=None, tris=420, out=256, over='', extra=None, stalks='', **dials):
    """Weeds: what grows between: grass, ferns, nettles, seaweed. stalks: something that stands out of it ('fungus', 'coral')."""
    T = Quick(name, stuff, colours, of, seed, tris, out, over=over, blood=.05); g = T.g; T.kind, T.holes, T.s = 'tuft', [], 1; a, q = g.uniform(0, 6.3, n), g.uniform(0, 1, n) ** .6 * r; P = np.column_stack([np.cos(a) * q, a * 0 - .02, np.sin(a) * q]); [T.add(blades(P[k::3], np.column_stack([np.cos(a) * lean * q / r, a * 0 + 1, np.sin(a) * lean * q / r])[k::3] + g.normal(0, .12, (len(P[k::3]), 3)), g, len(P[k::3]), h, w), T.c(0, (.8, 1., 1.25)[k])) for k in range(3)]
    if stalks: [T.add(tube([(x, -.02, z), (x * 1.2, h * .7, z * 1.2), (x * 1.3, h * 1.1, z * 1.3)], [.03, .022, .05], 5), T.st(stalks)) for x, z in g.normal(0, r * .5, (4, 2))]
    extra and extra(T, None, T); T.sort = 'weed'; T.brk = None; return T
