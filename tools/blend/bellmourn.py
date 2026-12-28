"""Bellmourn, the town under the bells: its houses (quickhouse.py) and what stands about in its snow. Tarred timber, one roof riding on another as on the old churches of the mountains, snow on every ledge that has not just slid off, felt on every door, and on every gable a wooden bell that cannot ring.
    blender -b --factory-startup -P tools/blend/run.py -- bellmourn <out> [name ...]        then tools/blend/bake.py, then tools/blend/quickhouse.py sizes <out> src/lands/bellmourn/houses.js"""
from quickhouse import *
from quickhouse import make, BOOK, OF
OF.update(snow=('TEX:snow_1', .85, .86, 0, '#96a3b4'), ice=('P2:obsidian', 1.7, .15, 0, '#7f9fb4'), wool=('OWN:wool', .40, .95, 0, '#6e2a24', .7), plaster=('OWN:lime', 1.0, .92, 0, '#8a8270'), bronze=('OWN:brass', 1.9, .50, .62, '#4a3a22'), wax=('OWN:wax', .5, .46, 0, '#a8946a'), paper=('OWN:vellum', .9, .88, 0, '#a89c84'), script=('OWN:script', .62, .86, 0, '#a89c84'), wicker=('OWN:plait', .34, .90, 0, '#6a563c'), amber=(None, 1, .16, 0, '#5a3010'), fur=('OWN:greatcoat', 1., .96, 0, '#4a4038'), bark=('TEX:pine_bark', 1.1, .94, 0, '#4a3a30'), coal=('P2:obsidian', .7, .60, 0, '#1c1a1c'))
TAR, OAK, GREY, SNOW, RED, BRONZE, DOOR, OLD, WASH, SEEN = '#282522', '#40372e', '#5e584e', 'snow', 'wool#6e2a24', 'bronze#4a3a22', '#6e5a40', 'beam#2e2822', 'plaster#7e786c', 'R'
all_ = dict(trim=OLD, glow='#ffae52', signs='#b8aa86', moss=0., porch='none', cover='shingle#2f2d2f', windows='1 2', lit=.8, crooked=.35, sag=.10, eaves=.34, pitch=58, axis='z', roof='gable', chimney='pipe', tris=4600, out=1024, web=60)

# ------------------------------------------------------------------------------------------------ what every roof of this town has: snow that is about to go, icicles, a skirt, a second roof on the first, a wooden bell
def sheet(T, P, stuff, out):
    """A flat piece with corners P, turned to look towards out."""
    P = np.array(P, float); F = np.array([(0, i, i + 1) for i in range(1, len(P) - 1)]); n = np.cross(P[1] - P[0], P[2] - P[0]); T.add((P, F if n @ A3(*out) > 0 else F[:, ::-1], None), stuff)
def snow(T, e0, e1, r0, r1, t=.17, a=0., b=1., sink=0., nu=None, stuff=SNOW, ends=(1, 1)):
    """Snow on a slope that goes from its eave (e0 to e1) to its ridge (r0 to r1): a body as thick as a hand is long, with a rolled lip that hangs over the eave or stands where the rest has slid off, and ends that stop short of the wood. a: how much of it has slid off already, from below; b: how far up it reaches; ends: 0 where it goes round a corner."""
    e0, e1, r0, r1 = (A3(*x) for x in (e0, e1, r0, r1)); L = np.linalg.norm((r0 + r1 - e0 - e1) / 2); w = np.linalg.norm(e1 - e0); nn = unit(np.cross(e1 - e0, (r0 + r1 - e0 - e1) / 2)); nn = nn if nn[1] > 0 else -nn; nu = nu or max(4, int(w / .70)); ph = T.g.uniform(0, 9); g = T.g; lip = a < .05
    rows = [(a * L + .10, -.01, 0), (a * L - .05, .10 if lip else .0, .05), (a * L - .15, .46, .09), (a * L - .12, .92, .05), (a * L + .10, 1.22, .01), (L * (a + (b - a) * .55), 1.06, 0), (L * b, .72, 0)]; V = []; J = [[g.uniform(.09, .20) if e else -.02 for _ in rows] for e in ends]; mid = np.linspace(0, 1, nu + 1)
    for j, (m, h, drop) in enumerate(rows):
        wr = np.linalg.norm((e1 - e0) * (1 - m / L) + (r1 - r0) * m / L) + 1e-6; q0, q1 = min(.45, J[0][j] / wr), min(.45, J[1][j] / wr); s_ = min(.05, .055 / wr); X = [q0, q0 + s_] + [q0 + (1 - q0 - q1) * x for x in mid[1:-1]] + [1 - q1 - s_, 1 - q1]
        for i, x in enumerate(X):
            v = m / L; wob = .10 * math.sin(x * w * 1.7 + ph) + .06 * math.sin(x * w * 4.1 + ph * 2); v = v + (wob * (.45 if lip else 1.5) / L if m < a * L + .3 else 0); k = (.06 if ends[0 if i == 0 else 1] else 1.) if i in (0, len(X) - 1) else (.86 if i in (1, len(X) - 2) else 1.); V.append((e0 + (e1 - e0) * x) * (1 - v) + (r0 + (r1 - r0) * x) * v - A3(0, sink * 4 * x * (1 - x) * (.35 + .65 * max(0, v)) + (drop * (1 + .6 * math.sin(x * w * 2.9 + ph)) if lip else 0), 0) + nn * (h * t * k * (1 + .20 * math.sin(x * w * 2.3 + ph + m)) + .045))
    V = np.array(V); nx = nu + 2; F = grid(None, nx, len(rows) - 1); up = sum((np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]) @ nn) for f in F[len(F) // 2:]); T.add((V, F if up > 0 else F[:, ::-1], None), T.st(stuff))
def pillow(T, a, b, w, h, sunk=.04, n=None, stuff=SNOW, side=6):
    """Snow along a beam: as wide as it (w: half of that), rounded, thin at both ends, its rim sunk into the wood."""
    a, b = A3(*a), A3(*b); l = np.linalg.norm(b - a); n = n or max(4, int(l / .42)); d = unit(b - a); z = unit(np.cross(d, (0, 1, 0))); ph = T.g.uniform(0, 6); V = []; q0 = .03 / l
    for i in range(n + 1):
        x = i / n; e = min(1., .18 + 4.2 * min(x, 1 - x)); e = math.sqrt(e) if e < 1 else 1.; wob = 1 + .16 * math.sin(x * l * 3.1 + ph) + .10 * math.sin(x * l * 7.3 + ph * 2)
        for j in range(side + 1): t = math.pi * j / side; V.append(a + (b - a) * (q0 + (1 - 2 * q0) * x) + z * math.cos(t) * w * (.80 + .20 * e) * (1.0 + .10 * math.sin(x * l * 5 + ph)) + A3(0, math.sin(t) ** .8 * h * e * wob - sunk if 0 < j < side else -sunk, 0))
    V = np.array(V); F = grid(None, side, n); c = V[F[side * (n // 2) + side // 2]]; T.add((V, F if np.cross(c[1] - c[0], c[2] - c[0])[1] > 0 else F[:, ::-1], None), T.st(stuff))
def heap(T, c, r, h, n=9, k=3, stuff=SNOW, flat=1.):
    """Snow that lies: a low soft hill, its rim a hand's breadth under the ground."""
    n = int(n * 1.5); k = max(3, k); V = [(c[0], c[1] + h, c[2])]; F = []; ph = T.g.uniform(0, 6); low = min(.05, h * .35)
    for j in range(1, k + 1):
        q = j / k
        for i in range(n): a = TAU * i / n; R = r * q * (1 + .14 * math.sin(a * 2 + ph) + .08 * math.sin(a * 3 + ph * 2) + .03 * math.sin(a * 7 + ph)); V.append((c[0] + math.sin(a) * R, c[1] + h * (.5 + .5 * math.cos(q ** 1.25 * math.pi)) * (1 + .10 * math.sin(a * 3 + q * 5 + ph)) - low * (j == k), c[2] + math.cos(a) * R * flat))
    F += [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    for j in range(k - 1):
        for i in range(n): a, b = 1 + j * n + i, 1 + j * n + (i + 1) % n; F += [(a, a + n, b), (b, a + n, b + n)]
    T.add((np.array(V), np.array(F), None), T.st(stuff))
def ice(T, a, b, n=7, l=.55):
    """Icicles from a to b."""
    a, b = A3(*a), A3(*b); g = T.g
    for i in range(n): p = a + (b - a) * ((i + g.uniform(.2, .8)) / n); h = l * g.uniform(.35, 1.); V = np.array([p + (.035, 0, 0), p + (-.02, 0, .03), p + (-.02, 0, -.03), p - (0, h, 0)]); T.add((V, np.array([(0, 3, 1), (1, 3, 2), (2, 3, 0)]), None), T.st('ice'))
BELL = [(-.36, -.34), (-.40, -.26), (-.27, -.08), (-.22, .20), (-.12, .34), (.12, .34), (.22, .20), (.27, -.08), (.40, -.26), (.36, -.34)]
def finial(T, p, k=.62, ax='z'):
    """Two crossed boards and, sawn out of a plank between them, a bell that cannot ring."""
    p = A3(*p); R = (0, 0, 0) if ax == 'z' else (0, 90, 0); m = lambda x, y, z=0: p + turn(R) @ A3(x, y, z); n = turn(R) @ A3(0, 0, 1)
    for e in (-1, 1): T.add(plank(m(-e * .24, -.34, e * .035), m(e * .34, .56, e * .035), .13, .05, T.g, n), T.st(OLD))
    T.add(cut(np.array(BELL) * k, .06), T.st('oak#6a5c46'), at=m(0, .34, .10), rot=R)
def skirt(T, q, y, o=.60, h=.62, t=.13, sides='FRL', slid=None, k=0, gap=.42):
    """A second, smaller roof round the foot of the walls, as those old churches have it: whoever walks along the house walks dry. gap: how far it keeps from the door on both sides."""
    W, D, B = q.w + .02, q.f[k] + .02, -q.d; S = dict(F=((-W - o, y, D + o), (W + o, y, D + o), (-W, y + h, D), (W, y + h, D)), R=((W + o, y, D + o), (W + o, y, B), (W, y + h, D), (W, y + h, B)), L=((-W - o, y, B), (-W - o, y, D + o), (-W, y + h, B), (-W, y + h, D)))
    x, w = q.door[0], q.door[1] / 2 + gap; L = [(s, S[s]) for s in sides if s != 'F'] + ([('F', ((a - (o if a < x - w - .5 and a == -W else 0), y, D + o), (b + (o if b == W else 0), y, D + o), (a, y + h, D), (b, y + h, D))) for a, b in ((-W, x - w), (x + w, W)) if b - a > .5] if 'F' in sides else [])
    has = {s for s, _ in L}; turns = {e for e, s in ((1, 'R'), (-1, 'L')) if s in has and any(s2 == 'F' and abs(P[1 if e > 0 else 0][0] - e * (W + o)) < .02 for s2, P in L)}
    for s, P in L: q.slope(*P, rows=2); snow(T, *P, t=t, a=(slid or {}).get(s, 0.), nu=None if s != 'F' else 5, ends=(not (P[0][0] < -W and -1 in turns), not (P[1][0] > W and 1 in turns)) if s == 'F' else (1 not in turns, 1) if s == 'R' else (1, -1 not in turns))
    for e in turns: A, B_ = A3(e * (W + o + .05), y - .02, D + o + .05), A3(e * W, y + h, D); n = unit((B_ - A) * (1, 0, 1)) * -1 + A3(0, .8, 0); T.add(tube([A - (0, .05, 0) + n * .01, A + (B_ - A) * .10 + n * .05, A + (B_ - A) * .5 + n * .06, B_ + n * .04], [.05, .16, .15, .10], 8), T.st(SNOW))          # where two slopes meet it lies thickest
    for x in (-W - o + .1, W + o - .1): T.add(plank((x, y - .02, D + .05), (x, y - .02, D + o), .10, .12, T.g, (0, 1, 0)), T.st(OLD)); T.add(plank((x * .985, y - .8, D + .03), (x * .985, y - .04, D + o * .7), .09, .08, T.g, (1, 0, 0)), T.st(OLD))
    [ice(T, (P[0][0] + .2, y - .04, D + o), (P[1][0] - .2, y - .04, D + o), 4, .42) for s, P in L if s == 'F']
def rider(T, q, axis, ridge, tp, b=.95, rise=.42, z0=None, z1=None, panes=2, pitch2=58, t=.15, glow='#ffae52', slid=(0., .3), wall='board' + TAR, bell=True, front=True):
    """The roof that rides on the roof: a narrow second storey for nobody, with light in it. b: half its width; it runs from z0 to z1 along the ridge."""
    M = (lambda a, y, s: (a, y, s)) if axis == 'z' else (lambda a, y, s: (s, y, (q.f[-1] - q.d) / 2 + a)); D = lambda a, y, s: (a, y, s) if axis == 'z' else (s, y, a); yb, yt = ridge - b * tp - .05, ridge + rise; h = b * math.tan(math.radians(pitch2)); w, gl = T.st(wall), T.st('glow' + glow); o = .24
    for e in (-1, 1):
        sheet(T, [M(e * b, yb, z0), M(e * b, yb, z1), M(e * b, yt, z1), M(e * b, yt, z0)], w, D(e, 0, 0))
        for i in range(panes): s = z0 + (z1 - z0) * (i + .5) / panes; m = min(.28, (z1 - z0) / panes * .3); y0 = yt - .52; sheet(T, [M(e * (b + .02), y0, s - m), M(e * (b + .02), y0, s + m), M(e * (b + .02), y0 + .36, s + m), M(e * (b + .02), y0 + .36, s - m)], gl, D(e, 0, 0)); T.add(plank(M(e * (b + .04), y0 - .03, s - m - .06), M(e * (b + .04), y0 - .03, s + m + .06), .07, .05, T.g, D(e, 0, 0)), T.st(OLD)); T.add(plank(M(e * (b + .04), y0, s), M(e * (b + .04), y0 + .36, s), .035, .03, T.g, D(e, 0, 0)), T.st(OLD))
        S = (M(e * (b + o), yt - o * h / b, z1 + .22), M(e * (b + o), yt - o * h / b, z0 - .1), M(0, yt + h, z1 + .22), M(0, yt + h, z0 - .1)); q.slope(*S, rows=3); snow(T, *S, t=t, a=slid[0] if e > 0 else slid[1])
    for s, d in ((z1, 1), (z0, -1)): sheet(T, [M(-b, yb, s), M(b, yb, s), M(b, yt, s), M(0, yt + h, s), M(-b, yt, s)], w, D(0, 0, d))
    if front: r = .24; sheet(T, [M(math.cos(a) * r, yt + .05 + math.sin(a) * r, z1 + .03) for a in np.linspace(0, TAU, 9)[:-1]], gl, D(0, 0, 1)); T.add(plank(M(0, yt - .2, z1 + .05), M(0, yt + .3, z1 + .05), .04, .03, T.g, D(0, 0, 1)), T.st(OLD))
    for e in (-1, 1): T.add(plank(M(e * (b + o), yt - o * h / b, z1 + .24), M(0, yt + h + .02, z1 + .24), .16, .05, T.g, D(0, 0, 1)), T.st(OLD))
    bell and finial(T, M(0, yt + h, z1 + .26), .5, axis); return yt + h
def quilt(T, q, colour='wool#8c7e64', nx=3, ny=5):
    """The door is stuffed: felt, buttoned down with nails, so that the sixty stay outside."""
    x, w, h = q.door; z = q.f[0] + .075; V = []; NX, NY = nx * 2, ny * 2; w *= .92; y0 = q.y[0]
    for j in range(NY + 1):
        for i in range(NX + 1): V.append((x - w / 2 + w * i / NX, y0 + .04 + (h - .06) * j / NY, z + .09 * abs(math.sin(i * math.pi / 2)) * abs(math.sin(j * math.pi / 2)) + .02 * (0 < i < NX)))
    T.add((np.array(V), grid(None, NX, NY), None), T.st(colour)); st = T.st('iron'); g = T.g
    for y in (.24, .76): T.add(plank((x - w * .50, y0 + h * y, z + .085), (x + w * .40, y0 + h * y, z + .085), .085, .025, g, (0, 0, 1)), st); [T.add(lump(.022, g, (x - w * .42 + w * .19 * i, y0 + h * y, z + .105), .0, 0), T.st('iron#4a4a50')) for i in range(5)]
    for i in range(1, nx): T.add(plank((x - w / 2 + w * i / nx, y0 + .05, z + .014), (x - w / 2 + w * i / nx, y0 + h - .04, z + .014), .028, .012, g, (0, 0, 1)), T.st('pit'))
    T.add(tube([(x + w * .34 + math.cos(a) * .075, y0 + h * .48 + math.sin(a) * .075, z + .12) for a in np.linspace(0, TAU, 10)], .015, 5, cap=False), st); T.add(lump(.035, g, (x + w * .34, y0 + h * .48 + .075, z + .09), .0, 1), st)
def home(name, slid=(0., .34), skirts=None, ride=None, own=None, door=(0, DOOR), felt='wool#5e4c38', bell=True, ices=8, thick=.18, **k):
    """A house of Bellmourn: quickhouse's, and on it what the mountain and the bells have done to it."""
    w = {**all_, **k}
    def extra(T, q):
        tp, ev, sag = math.tan(math.radians(w['pitch'])), w['eaves'], w['sag']; fx = q.w + (w.get('jut') or 0) * .5 * (len(q.f) - 1) + .02; fz, bz = q.f[-1] + .02, -q.d - .02; top, ridge = q.top, q.ridge
        if w['roof'] == 'gable' and w['axis'] == 'z':
            z0, z1 = bz - .12, fz + ev; [snow(T, (e * (fx + ev), top - ev * tp, z1), (e * (fx + ev), top - ev * tp, z0), (0, ridge, z1), (0, ridge, z0), t=thick, a=slid[0] if e > 0 else slid[1], sink=sag) for e in (-1, 1)]
            [ice(T, (e * (fx + ev), top - ev * tp - .05, z1 - .1), (e * (fx + ev), top - ev * tp - .05, z0 + .4), ices // 2) for e in (-1, 1)]; bell and not ride and finial(T, (0, ridge + .05, z1 + .05))
        elif w['roof'] == 'gable':
            mz = (fz + bz) / 2; x0 = fx + ev * .7; [snow(T, (-x0, top - ev * tp, mz + e * ((fz - bz) / 2 + ev)), (x0, top - ev * tp, mz + e * ((fz - bz) / 2 + ev)), (-x0, ridge, mz), (x0, ridge, mz), t=thick, a=slid[0] if e > 0 else 0, sink=sag) for e in (1, -1)]
            ice(T, (-x0 + .2, top - ev * tp - .05, fz + ev), (x0 - .2, top - ev * tp - .05, fz + ev), ices); bell and not ride and [finial(T, (e * (x0 + .04), ridge + .05, mz), .62, 'x') for e in (-1, 1)]
        elif w['roof'] in ('hip', 'tent'):
            mz, hz = (fz + bz) / 2, (fz - bz) / 2; a, b = fx + ev, hz + ev; m = min(a, b); y = top - ev * tp; a1, b1 = (0, 0) if w['roof'] == 'tent' else (a - m, b - m); [snow(T, *s, t=thick, a=slid[i % 2], b=.94, ends=(0, 0)) for i, s in enumerate((((-a, y, mz + b), (a, y, mz + b), (-a1, ridge, mz + b1), (a1, ridge, mz + b1)), ((a, y, mz + b), (a, y, mz - b), (a1, ridge, mz + b1), (a1, ridge, mz - b1)), ((-a, y, mz - b), (-a, y, mz + b), (-a1, ridge, mz - b1), (-a1, ridge, mz + b1))))]; ice(T, (-a + .2, y - .05, mz + b), (a - .2, y - .05, mz + b), ices)
        if ride: r = dict(z0=-q.d * .62, z1=fz + ev * .55) if w['axis'] == 'z' else dict(z0=-fx * .62, z1=fx * .62); rider(T, q, w['axis'], ridge, tp, **{**r, 'glow': w['glow'], **ride})
        if skirts: skirt(T, q, **skirts)
        felt and quilt(T, q, felt); x = q.door[0]; heap(T, (-q.w * .8 if x > 0 else q.w * .8, -.04, q.d + .2), 1.0, .26, 10, 3, flat=.55); heap(T, (q.w + .1, -.04, -q.d * .2), .8, .34, 10, 3, flat=1.7); heap(T, (-q.w - .1, -.04, -q.d * .1), .8, .30, 9, 2, flat=1.6); own and own(T, q)
    return house(name, door=door, extra=extra, **w)
def tolls(T, q, side, k, rows, x0=None, x1=None, y0=.5, dy=.44, stuff='paint#a89e88', h=.26):
    """One stroke for each name, five to a bundle."""
    s = q.w if side == 'F' else q.d; x0, x1 = -s + .22 if x0 is None else x0, s - .22 if x1 is None else x1; g = T.g; m = T.st(stuff); look = dict(F=(0, 0, 1), R=(1, 0, 0), L=(-1, 0, 0))[side]
    for r in range(rows):
        y = q.y[k] + y0 + r * dy; x = x0 + g.uniform(0, .1)
        while x < x1 - .34:
            if not (side == 'F' and k == 0 and abs(x + .17 - q.door[0]) < q.door[1] / 2 + .34):
                for i in range(4): a = g.uniform(-.015, .015); sheet(T, [q.P(side, k, x + i * .075 + a, y, .045), q.P(side, k, x + i * .075 + a + .026, y, .045), q.P(side, k, x + i * .075 - a + .026, y + h, .045), q.P(side, k, x + i * .075 - a, y + h, .045)], m, look)
                sheet(T, [q.P(side, k, x - .05, y + .05, .05), q.P(side, k, x - .04, y + .02, .05), q.P(side, k, x + .29, y + h - .05, .05), q.P(side, k, x + .28, y + h - .02, .05)], m, look)
            x += .44
def clapper(T, p, l=.9, r=.12, stuff='iron', n=5): p = A3(*p); T.add(tube([p, p - (0, l * .8, 0)], [r * .30, r * .42], n), T.st(stuff)); T.add(lump(r, T.g, p - (0, l * .86, 0), .05, 1 if r > .16 else 0), T.st(stuff)); T.add(tube([p - (0, l * .9, 0), p - (0, l * 1.06, 0)], [r * .45, r * .3], n), T.st(stuff))
def bellshape(T, c, r, stuff=BRONZE, n=12, rot=(0, 0, 0), inside=True, lip=True):
    """A bell with its mouth at c, r across half the mouth."""
    T.add(lathe([(r * 1.0, 0), (r * .97, .10 * r), (r * .76, .46 * r), (r * .62, 1.02 * r), (r * .58, 1.36 * r), (r * .40, 1.52 * r), (.001, 1.56 * r)][:: 1 if n > 8 else 1], n), T.st(stuff), at=c, rot=rot)
    if inside: V, F, U = lathe([(r * .93, .0), (r * .60, .55 * r), (.001, .9 * r)], n); T.add((V, F[:, ::-1], U), T.st('pit'), at=c, rot=rot)
def cask(T, a, b, r, w='oak#4a3e32', n=8): a, b = A3(*a), A3(*b); T.add(tube([a, a + (b - a) * .5, b], [r * .86, r, r * .86], n), T.st(w)); [T.add(tube([a + (b - a) * t, a + (b - a) * (t + .07)], r * 1.02, n, cap=False), T.st('iron')) for t in (.12, .78)]
def trunk(T, c, s, yaw=0, w='hide#4a3424', g=None):
    """Somebody's trunk: straps, corners, a label that is still legible."""
    g = T.g; m = [cube((0, 0, 0), s, g, .006, .03)]; T.add(m[0], T.st(w), at=c, rot=(0, yaw, 0)); R = turn((0, yaw, 0)); X, Y, Z = s
    for x in (-X * .28, X * .28): T.add(plank((x, .01, Z / 2 + .012), (x, Y - .01, Z / 2 + .012), .06, .02, g), T.st('hide#2a2018'), at=c, rot=(0, yaw, 0)); T.add(plank((x, Y + .008, -Z / 2), (x, Y + .008, Z / 2), .06, .02, g, (0, 1, 0)), T.st('hide#2a2018'), at=c, rot=(0, yaw, 0))
    T.add(plank((0, Y * .52, Z / 2 + .012), (0, Y * .80, Z / 2 + .012), .10, .02, g), T.st('brass'), at=c, rot=(0, yaw, 0)); sheet(T, [A3(*c) + R @ A3(*p) for p in ((X * .33, Y * .30, Z / 2 + .02), (X * .47, Y * .30, Z / 2 + .02), (X * .47, Y * .62, Z / 2 + .02), (X * .33, Y * .62, Z / 2 + .02))], T.st('paper'), R @ A3(0, 0, 1))

# ------------------------------------------------------------------------------------------------ the houses of those who keep a trade
@make
def v_bellm_count():
    """The count house of the Bell-Warden: three roofs on one another, and on its walls one stroke of lime for each name that has been rung. The strokes have reached the second floor."""
    def own(T, q):
        [tolls(T, q, 'F', 0, 4), tolls(T, q, SEEN, 0, 4, y0=.45)]; y = q.top + .75; b, h = q.w * .60, 1.35; g = T.g      # the third storey, standing in the roof
        for s, d in ((((-b, y, b), (b, y, b), (b, y + h, b), (-b, y + h, b)), (0, 0, 1)), (((b, y, b), (b, y, -b), (b, y + h, -b), (b, y + h, b)), (1, 0, 0)), (((-b, y, b), (-b, y, -b), (-b, y + h, -b), (-b, y + h, b)), (-1, 0, 0))): sheet(T, s, T.st('board' + TAR), d); c = np.mean(s, 0) + A3(*d) * .03; u = A3(d[2], 0, -d[0]); [sheet(T, [c + u * (o - .17) + (0, .02, 0), c + u * (o + .17) + (0, .02, 0), c + u * (o + .17) + (0, .54, 0), c + u * (o - .17) + (0, .54, 0)], T.st('glow#ffae52'), d) for o in (-.42, .42)]
        e, r = b + .42, y + h + 3.3; C = [(-e, y + h - .3, e), (e, y + h - .3, e), (e, y + h - .3, -e), (-e, y + h - .3, -e)]
        for i in range(4): s = (C[i], C[(i + 1) % 4], (0, r, 0), (0, r, 0)); q.slope(*s, rows=3); i < 2 and snow(T, *s, t=.15, a=(.28, .5)[i], b=.93, ends=(0, 0))
        snow(T, C[3], C[0], (0, r, 0), (0, r, 0), t=.15, b=.93, ends=(0, 0)); finial(T, (0, r + .02, .05), .55); [T.add(plank((x, q.y[0] + 2.62, q.d + .1), (x, q.y[0] + 2.62, q.d + 1.0), .1, .12, g, (0, 1, 0)), T.st(OLD)) for x in (1.2, 1.8)]; bellshape(T, (1.5, 1.9, q.d + .8), .28, n=8); T.add(tube([(1.5, 2.62, q.d + .8), (1.5, 2.3, q.d + .8)], .03, 4), T.st('iron')); T.add(plank((1.0, 2.68, q.d + .8), (2.0, 2.68, q.d + .8), .1, .1, g, (0, 1, 0)), T.st(OLD))
    return home('v_bellm_count', wide=4.8, deep=4.6, storeys=(2.8, 1.5), jut=0., walls='boards', of='board' + TAR, roof='tent', pitch=48, door=(-.9, DOOR), windows='0 2', lit=1., chimney='none', skirts=dict(y=2.86, o=.50, h=.5, sides='F' + SEEN), slid=(.34, .0), own=own, crooked=.25)
@make
def v_bellm_found():
    """The bell foundry: stone, because three have burnt. Its door is as wide as a bell, its chimney as broad as a room, and the snow does not stay on it."""
    def own(T, q):
        g = T.g; x0, x1, z = -2.35, -.35, q.f[0]; T.add(cube(((x0 + x1) / 2, -.05, z - .28), (2.0, 2.35, .7), g, .0, .01), T.st('pit')); Q = [(x0 - .12, -.05, z + .1), (x0 - .12, 1.6, z + .1), (x0 + .25, 2.2, z + .1), ((x0 + x1) / 2, 2.45, z + .1), (x1 - .25, 2.2, z + .1), (x1 + .12, 1.6, z + .1), (x1 + .12, -.05, z + .1)]; T.add(tube(Q, .20, 5), T.st('stone#5a564e'))
        sheet(T, [(x0 + .1, .02, z + .09), (x1 - .1, .02, z + .09), (x1 - .35, 1.0, z + .09), (x0 + .35, 1.0, z + .09)], T.st('glow#ff7a2a'), (0, 0, 1)); bellshape(T, ((x0 + x1) / 2, .12, z + .30), .62, 'pit', 9, inside=False); T.add(tube([((x0 + x1) / 2 - .72, .1, z + .12), ((x0 + x1) / 2 + .72, .1, z + .12)], .06, 5), T.st('glow#ff5a1a'))
        c = (.9, q.top + .2, -.9); T.add(tube([(c[0], c[1] - .8, c[2]), (c[0], c[1] + 2.4, c[2]), (c[0], c[1] + 3.6, c[2])], [1.05, .78, .66], 4, twist=0), T.st('brick#4c3a30'), rot=(0, 0, 0)); T.add(tube([(c[0], c[1] + 3.5, c[2]), (c[0], c[1] + 3.8, c[2])], [.82, .80], 4), T.st('brick#3c2e28')); T.add(tube([(c[0], c[1] + 3.72, c[2]), (c[0], c[1] + 3.84, c[2])], [.56, .50], 4), T.st('glow#ff6a22'))
        [T.add(plank((x, 2.3, z + .1), (x, 3.0, z + 1.5), .16, .18, g, (1, 0, 0)), T.st(OLD)) for x in (2.2,)]; T.add(plank((2.2, 3.02, z - .1), (2.2, 3.02, z + 1.7), .18, .18, g, (0, 1, 0)), T.st(OLD)); bellshape(T, (2.2, 1.75, z + 1.25), .56, n=12); T.add(tube([(2.2, 3.0, z + 1.25), (2.2, 2.6, z + 1.25)], .05, 5), T.st('iron')); q.says['lamps'].append([round_((x0 + x1) / 2), .9, round_(z + .9), '#ff7a2a', 34, 9])
    return home('v_bellm_found', wide=6.2, deep=5.0, storeys=(3.1,), walls='stone', of='rubble#54504a', roof='hip', cover='slate#30343a', pitch=40, door=(1.1, DOOR), windows='0', lit=.9, chimney='none', slid=(.52, .60), own=own, crooked=.1, ices=10)
@make
def v_bellm_tongue():
    """The tongue wright: narrow and high, and under its eaves hang the tongues of sixty bells, to dry, to cool, or because he cannot part with them."""
    def own(T, q):
        z = q.f[1] + .16; g = T.g; T.add(plank((-q.w - .3, q.y[1] + .34, z), (q.w + .3, q.y[1] + .34, z), .14, .12, g), T.st(OLD))
        for i in range(7): clapper(T, (-q.w + .1 + i * q.w * 2 / 6.4, q.y[1] + .30, z + .02), (.62, .9, .5, .8, .55, .95, .6)[i], (.09, .12, .08, .11, .085, .13, .09)[i])
        x = 1.45; T.add(plank((x, 2.7, q.d - .1), (x, 2.7, q.d + 1.35), .16, .16, g, (0, 1, 0)), T.st(OLD)); clapper(T, (x, 2.62, q.d + 1.1), 1.75, .27, 'bronze#6a5a34', 8); T.add(tube([(x, 2.72, q.d + 1.1), (x, 2.5, q.d + 1.1)], .10, 6), T.st('hide#2a2018'))
    return home('v_bellm_tongue', wide=4.3, deep=4.4, storeys=(2.6, 2.1), jut=.34, walls='lap boards', of='oak#7e7868 board#32383c', pitch=60, door=(-.8, DOOR), windows='1 1', lit=1., chimney='stone', ride=dict(b=.72, panes=1), slid=(.34, .0), own=own, crooked=.5)
@make
def v_bellm_felt():
    """The felt maker's: the whole house wears a coat. Madder, undyed and grey, hung out of the upper windows until they are dry, and they never are."""
    def own(T, q):
        g = T.g
        def hang(side, k, u0, u1, y0, y1, w, o=.13):
            n, m = max(3, int((u1 - u0) / .28)), 4; V = [q.P(side, k, u0 + (u1 - u0) * i / n, y1 + (y0 - y1) * (j / m) * (1 + .05 * math.sin(i * 1.9 + u0)), o + .06 * math.sin(i * 1.7 + u0 * 3) * (.4 + j / m) + (.10 if j == 0 else 0) * 0) for j in range(m + 1) for i in range(n + 1)]; V = np.array(V); F = grid(None, n, m); d = dict(F=(0, 0, 1), R=(1, 0, 0), L=(-1, 0, 0))[side]; v = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ A3(*d); T.add((V, F if v > 0 else F[:, ::-1], None), T.st(w))
            T.add(tube([q.P(side, k, u0 - .1, y1, o - .01), q.P(side, k, u1 + .1, y1, o - .01)], .035, 5), T.st(OLD))
        y = q.y[1]; hang('F', 1, -2.5, -1.2, y - .95, y + .72, RED); hang('F', 1, -.55, .55, y - .35, y + .75, 'wool#8c7e64'); hang('F', 1, 1.15, 2.45, y - .80, y + .72, RED); hang('R', 1, -1.8, -.5, y - .9, y + 1.2, 'wool#5a5e66'); hang('R', 1, .3, 1.7, y - 1.4, y + 1.2, RED); hang('L', 1, -1.7, -.3, y - 1.2, y + 1.2, RED)
        for i, (x, yy, w) in enumerate(((-1.75, .18, RED), (-1.35, .18, 'wool#8c7e64'), (-2.15, .18, 'wool#5a5e66'), (-1.55, .52, 'wool#8c7e64'), (-1.95, .52, RED))): T.add(tube([(x, yy, q.d + .15), (x, yy, q.d + 1.15)], .19, 8), T.st(w)); T.add(tube([(x, yy, q.d + 1.14), (x, yy, q.d + 1.165)], [.13, .05], 7), T.st('pit'))
    return home('v_bellm_felt', wide=5.8, deep=4.6, storeys=(2.6, 2.1), jut=.26, walls='boards frame', of=f'board{TAR} {WASH}', axis='x', pitch=54, door=(.6, DOOR), windows='1 3', lit=.9, chimney='stone', slid=(.36, 0), own=own, crooked=.3)
@make
def v_bellm_wax():
    """The candle maker, who keeps the time: her corner is a candle of six metres, a mark for every hour, and it is always lit. Those who cannot hear a clock look up here."""
    def own(T, q):
        g = T.g; c = (q.w - .1, q.d - .1); T.add(tube([(c[0], -.1, c[1]), (c[0], .25, c[1]), (c[0], .7, c[1]), (c[0], 6.3, c[1]), (c[0], 6.9, c[1])], [1.12, 1.0, .85, .80, .84], 14), T.st('wax#4c1916')); T.add(tube([(c[0], 5.7, c[1]), (c[0], 6.35, c[1]), (c[0], 6.86, c[1])], [.802, .815, .835], 14, cap=False), T.st('wax#6e2a20')); T.add(tube([(c[0], 6.40, c[1]), (c[0], 6.88, c[1])], [.822, .85], 14, cap=False), T.st('glow#7a2c16')); T.add(lathe([(.88, -.04), (.90, .05), (.80, .09), (.52, -.10), (.001, -.16)], 14), T.st('wax#2c1412'), at=(c[0], 6.9, c[1])); T.add(tube([(math.sin(a) * .90 + c[0], 6.94 + .03 * math.sin(a * 5), math.cos(a) * .90 + c[1]) for a in np.linspace(0, TAU, 17)], .055, 5, cap=False), T.st('wax#8a5444'))
        for i, (a, l) in enumerate(((.3, 1.6), (.62, .8), (1.0, 2.7), (1.7, 1.1), (2.3, 2.1), (-.5, 2.4), (-.15, 3.6), (-1.1, 1.2), (.8, 4.4))): X = lambda r: (c[0] + math.sin(a) * r, c[1] + math.cos(a) * r); T.add(tube([(X(o)[0], y, X(o)[1]) for o, y in ((.80, 6.99), (.88, 6.95), (.85, 6.9 - l * .3), (.82, 6.9 - l * .75), (.83, 6.9 - l + .10), (.84, 6.9 - l - .04), (.80, 6.9 - l - .17))], [.06, .13, .105, .075, .085, .12, .02], 7), T.st('wax#5e221c' if i % 3 else 'wax#7a4034'))
        for i in range(5): T.add(tube([(c[0], 1.3 + i * 1.0, c[1]), (c[0], 1.37 + i * 1.0, c[1])], .845 + .012 * (i < 1), 14, cap=False), T.st('paint#a08468'))
        T.add(tube([(c[0], 6.75, c[1]), (c[0], 7.15, c[1])], .05, 5), T.st('pit')); T.add(tube([(c[0], 7.02, c[1]), (c[0], 7.3, c[1]), (c[0], 7.62, c[1]), (c[0], 8.0, c[1])], [.06, .20, .13, .01], 7), T.st('glow#ffc86a'))
        for a in np.linspace(0, TAU, 5)[:-1]: x, z = c[0] + math.sin(a + .78) * .72, c[1] + math.cos(a + .78) * .72; T.add(tube([(x, 6.9, z), (x, 8.2, z)], .035, 4), T.st('iron'))
        T.add(lathe([(1.02, 0), (.62, .30), (.05, .85)], 10), T.st('lead#3a3e46'), at=(c[0], 8.15, c[1])); T.add(lathe([(.66, .0), (.50, .20), (.10, .50), (.001, .55)], 9), T.st(SNOW), at=(c[0], 8.46, c[1])); q.says['lamps'].append([round_(c[0]), 7.4, round_(c[1]), '#ffc86a', 30, 11])
    return home('v_bellm_wax', wide=4.6, deep=4.4, storeys=(2.6, 1.9), jut=0., walls='frame', of=WASH, pitch=56, door=(-.9, DOOR), windows='0 1', lit=1., chimney='brick', ride=dict(b=.75, panes=2), slid=(.30, 0.), own=own, crooked=.2)
@make
def v_bellm_ear():
    """Brother Hush's chapel. Three roofs and a needle; and over the door a brass ear as long as a man, turned to the square. He says that he hears everything with it. He hears nothing."""
    def own(T, q):
        g = T.g; y = 3.25; P = spline([(0, y + .75, q.d - .2), (0, y + .72, q.d + .5), (.0, y + .35, q.d + 1.0), (.0, y + .15, q.d + 1.75)], 4); T.add(tube(P, np.interp(np.linspace(0, 1, len(P)), (0, .5, .8, 1), (.10, .17, .36, .66)), 12, cap=False), T.st('brass#8a6c34')); T.add(tube([P[-1] - (P[-1] - P[-2]) * .55, P[-1] - (P[-1] - P[-2]) * .5], [.52, .52], 12), T.st('pit')); T.add(tube([(math.cos(a) * .66, y + .15 + math.sin(a) * .66 * .95, q.d + 1.75 + math.sin(a) * .20) for a in np.linspace(0, TAU, 13)], .045, 4, cap=False), T.st('brass#a0824a'))
        [T.add(tube([(x, y + 1.35, q.d + .05), (x * .4, y + .55, q.d + 1.1)], .025, 4), T.st('iron')) for x in (-.8, .8)]; r = q.crown; b = .46; [sheet(T, [(s[0] * b - s[2] * b, r - .9, s[2] * b - s[0] * b), (s[0] * b + s[2] * b, r - .9, s[2] * b + s[0] * b), (s[0] * b + s[2] * b, r + .35, s[2] * b + s[0] * b), (s[0] * b - s[2] * b, r + .35, s[2] * b - s[0] * b)], T.st('board' + TAR), s) for s in ((0, 0, 1), (1, 0, 0), (-1, 0, 0), (0, 0, -1))]
        e = b + .2; C = [(-e, r + .25, e), (e, r + .25, e), (e, r + .25, -e), (-e, r + .25, -e)]; [q.slope(C[i], C[(i + 1) % 4], (0, r + 2.9, 0), (0, r + 2.9, 0), rows=4) for i in range(4)]; [snow(T, C[i], C[(i + 1) % 4], (0, r + 2.9, 0), (0, r + 2.9, 0), t=.10, a=.1, b=.7, nu=4, ends=(0, 0)) for i in (0, 1)]; T.add(tube([(0, r + 2.8, 0), (0, r + 3.6, 0)], [.05, .015], 5), T.st('iron'))
    def go(T, q): own(T, q)
    def ride_first(T, q): q.crown = q.ridge + .42 + .85 * math.tan(math.radians(60)); go(T, q)
    return home('v_bellm_ear', wide=4.8, deep=5.0, storeys=(3.0,), walls='boards', of='board#4c5650', pitch=60, door=(0, DOOR), windows='2', lit=1., chimney='none', skirts=dict(y=2.55, o=.66, h=.58), ride=dict(b=.85, panes=3, pitch2=60, bell=False), slid=(.22, .4), own=ride_first, crooked=.15, sag=.04)
@make
def v_bellm_inn():
    """The inn: broad, low under its snow, a second row of windows riding along its back like people on a bench. Everybody in there is talking with his hands."""
    def own(T, q):
        g = T.g; [cask(T, (x, .02, q.d + .55), (x, .78, q.d + .55), .32) for x in (2.65, 3.25)]; heap(T, (2.65, .76, q.d + .55), .32, .14, 8, 2); T.add(tube([(-2.9, 2.9, q.d + .02), (-2.9, 2.9, q.d + 1.25)], .04, 5), T.st('iron')); T.add(tube([(-2.9, 2.02, q.d + .95), (-2.9, 2.62, q.d + .95)], [.26, .22], 9), T.st('oak#8a6c44')); T.add(tube([(-2.9, 2.62, q.d + .95), (-2.9, 2.72, q.d + .95)], [.25, .16], 9), T.st(SNOW)); [T.add(tube([(-2.9, y, q.d + .95), (-2.9, y + .06, q.d + .95)], .27, 9, cap=False), T.st('iron')) for y in (2.1, 2.46)]; T.add(tube([(-2.9, 2.5, q.d + .68), (-2.9, 2.4, q.d + .52), (-2.9, 2.2, q.d + .52), (-2.9, 2.12, q.d + .68)], .035, 5), T.st('iron')); [T.add(tube([(-2.9, 2.9, q.d + .95 + o), (-2.9, 2.68, q.d + .95 + o)], .012, 3), T.st('iron')) for o in (-.12, .12)]
    return home('v_bellm_inn', wide=7.4, deep=4.8, storeys=(2.7, 1.9), jut=.0, walls='lap boards', of=f'oak{OAK} board{TAR}', axis='x', pitch=52, door=(.2, DOOR), windows='3 5', lit=1., chimney='stone', skirts=dict(y=2.62, o=.62, h=.6, sides='F' + SEEN), ride=dict(b=.72, rise=.5, panes=4, front=False), slid=(.30, 0), own=own, crooked=.2)
@make
def v_bellm_trunk():
    """Unclaimed luggage: the last cart that came out of Phobos, grown fast where it stopped. Its walls are trunks, its roof is its tilt, and somebody has cut a door into it."""
    def own(T, q):
        g, W, D, top = T.g, q.w, q.d, q.top; n = 8; Z = (-D - .25, -D * .35, D * .35, D + .45); ring = lambda z, k=0.: [(math.cos(a) * (W + .28 + k), top - .45 + math.sin(a) ** .82 * (2.15 + k) if math.sin(a) > 1e-6 else top - .45, z) for a in np.linspace(0, math.pi, n + 1)]; V, U = [], []
        for j, z in enumerate(np.linspace(Z[0], Z[-1], 7)): dip = .10 if j % 2 else 0; V += [(x, y - dip * (y > top), zz) for x, y, zz in ring(z)]
        V = np.array(V); F = grid(None, n, 6); c = V.mean(0); up = np.cross(V[F[20, 1]] - V[F[20, 0]], V[F[20, 2]] - V[F[20, 0]]) @ (V[F[20, 0]] - c); F = F if up > 0 else F[:, ::-1]; T.add((V, F, None), T.st('canvas#6e6450')); T.add((V - (0, .03, 0), F[:, ::-1], None), T.st('canvas#3c362c')); [T.add(tube(ring(z, .02), .05, 4, cap=False), T.st(OLD)) for z in np.linspace(Z[0], Z[-1], 4)]
        P = np.array(ring(D + .02)); sheet(T, P[::1], T.st('board' + TAR), (0, 0, 1)); sheet(T, [(math.cos(a) * .32, top + .75 + math.sin(a) * .32, D + .05) for a in np.linspace(0, TAU, 9)[:-1]], T.st('glow#ffae52'), (0, 0, 1)); [T.add(plank((-.34, top + .75, D + .07), (.34, top + .75, D + .07), .04, .03, g), T.st(OLD))]
        A = np.linspace(.62, math.pi - .5, 7); V = np.array([(math.cos(a) * (W + .28 + h), top - .45 + math.sin(a) ** .82 * (2.15 + h), z) for z, k in zip(np.linspace(Z[0] + .1, Z[-1] - .05, 5), (.5, 1., .9, 1.1, .5)) for a, h in zip(A, np.array((.04, .16, .24, .26, .22, .15, .04)) * k)]); F = grid(None, 6, 4); up = np.cross(V[F[20, 1]] - V[F[20, 0]], V[F[20, 2]] - V[F[20, 0]]) @ (V[F[20, 0]] - V.mean(0) + (0, 1, 0)); T.add((V, F if up > 0 else F[:, ::-1], None), T.st(SNOW))
        for z in (-D * .62, D * .62):                                       # its wheels, sunk to the axle
            for i in range(6): a = i * TAU / 12; T.add(plank((W + .20, .42 + math.sin(a) * -.78, z + math.cos(a) * -.78), (W + .20, .42 + math.sin(a) * .78, z + math.cos(a) * .78), .07, .06, g, (1, 0, 0)), T.st('oak' + GREY))
            T.add(tube([(W + .20, .42 + math.sin(a) * .82, z + math.cos(a) * .82) for a in np.linspace(0, TAU, 13)], .075, 5, cap=False), T.st(OLD)); T.add(tube([(W + .02, .42, z), (W + .38, .42, z)], [.17, .12], 7), T.st(OLD))
        for i, (x, y, s, w) in enumerate(((-1.85, 0, (.95, .55, .5), 'hide#4a3424'), (-1.80, .56, (.80, .42, .45), 'canvas#5c5240'), (-1.9, .99, (.6, .36, .4), 'hide#5a2c26'), (1.55, 0, (1.0, .50, .52), 'canvas#4c5058'), (1.65, .51, (.86, .52, .46), 'hide#3a2c22'), (1.50, 1.04, (.62, .34, .40), 'hide#6a5030'))): trunk(T, (x, y - .02, D + .32), s, g.uniform(-8, 8), w)
        heap(T, (1.5, 1.36, D + .32), .3, .12, 7, 2)
    return home('v_bellm_trunk', wide=5.0, deep=4.6, storeys=(2.1,), walls='boards', of='board#6a5638', roof='none', door=(-.35, DOOR, 1.0, 1.95), windows='0', lit=.8, chimney='pipe', own=own, crooked=.15, sag=0.)
@make
def v_bellm_drops():
    """The woman with the ear drops: three narrow floors leaning over whoever waits, and in the window brown bottles, every one with a light behind it."""
    def own(T, q):
        g = T.g; z = q.f[0]; x0, x1 = .15, 1.75; T.add(cube(((x0 + x1) / 2, .85, z + .14), (x1 - x0 + .2, .12, .5), g), T.st(OLD)); sheet(T, [(x0, .97, z + .05), (x1, .97, z + .05), (x1, 2.15, z + .05), (x0, 2.15, z + .05)], T.st('glow#ffae52'), (0, 0, 1)); T.add(plank((x0 - .1, 2.2, z + .16), (x1 + .1, 2.2, z + .16), .12, .36, g), T.st(OLD)); T.add(plank((x0 - .06, 1.56, z + .16), (x1 + .06, 1.56, z + .16), .05, .28, g), T.st(OLD)); [T.add(plank((x, .97, z + .30), (x, 2.2, z + .30), .06, .05, g), T.st(OLD)) for x in (x0 - .05, (x0 + x1) / 2, x1 + .05)]
        for r, y in enumerate((.97, 1.60)):
            for i in range(5): x = x0 + .16 + i * (x1 - x0 - .3) / 4; h = g.uniform(.26, .36); T.add(tube([(x, y, z + .18), (x, y + h * .62, z + .18), (x, y + h * .72, z + .18), (x, y + h, z + .18)], [.085, .085, .03, .03], 5), T.st('amber' if (i + r) % 3 else 'glassy#20303a'))
        T.add(tube([(-1.45, 3.0, q.f[1] - .05), (-1.45, 3.0, q.f[1] + 1.1)], .035, 5), T.st('iron')); T.add(tube([(-1.45, 1.75, q.f[1] + .8), (-1.45, 2.38, q.f[1] + .8), (-1.45, 2.52, q.f[1] + .8), (-1.45, 2.82, q.f[1] + .8)], [.26, .26, .09, .09], 9), T.st('amber#7a4210')); T.add(tube([(-1.45, 2.80, q.f[1] + .8), (-1.45, 2.92, q.f[1] + .8)], .12, 7), T.st('oak#8a7a5c')); sheet(T, [(-1.45 + .27, 1.85, q.f[1] + .62), (-1.45 + .27, 1.85, q.f[1] + .98), (-1.45 + .27, 2.25, q.f[1] + .98), (-1.45 + .27, 2.25, q.f[1] + .62)], T.st('paper'), (1, 0, 0)); T.add(plank((-1.45 - .16, 2.05, q.f[1] + 1.07), (-1.45 + .16, 2.05, q.f[1] + 1.07), .36, .015, g), T.st('paper'))
    return home('v_bellm_drops', wide=4.2, deep=4.0, storeys=(2.5, 2.0, 1.8), jut=.26, walls='lime frame frame', of=f'{WASH} {WASH} plaster#6e6a60', pitch=62, door=(-.85, DOOR), windows='0 2 1', lit=1., chimney='pipe', slid=(.46, .2), own=own, crooked=.6)
@make
def v_bellm_bake():
    """The bakery: an oven with a house round it. It is the one roof in town that never has any snow, and all the cats know."""
    def own(T, q):
        g = T.g; c = (-1.45, q.d + .15); T.add(lathe([(1.35, 0), (1.42, .55), (1.25, 1.25), (.85, 1.80), (.35, 2.08), (.001, 2.12)], 12), T.st('daub#6a5442'), at=(c[0], -.05, c[1])); V, F, U = lathe([(1.40, 1.30), (1.02, 1.78), (.45, 2.16), (.001, 2.22)], 11); T.add((V, F, U), T.st(SNOW), at=(c[0] - .05, .02, c[1] - .12))
        z = c[1] + 1.38; sheet(T, [(c[0] - .44, .55, z), (c[0] + .44, .55, z), (c[0] + .44, .90, z), (c[0] + .28, 1.15, z), (c[0], 1.24, z), (c[0] - .28, 1.15, z), (c[0] - .44, .90, z)], T.st('glow#ff8a34'), (0, 0, 1)); T.add(tube([(c[0] - .52, .50, z - .04), (c[0] - .52, .92, z - .04), (c[0] - .32, 1.24, z - .06), (c[0], 1.35, z - .08), (c[0] + .32, 1.24, z - .06), (c[0] + .52, .92, z - .04), (c[0] + .52, .50, z - .04)], .10, 5), T.st('brick#5c4032')); T.add(cube((c[0], .36, z + .10), (1.3, .13, .55), g), T.st('stone#6a645a')); [T.add(lump((.17, .10, .13), g, (c[0] + x, .54, z + .16), .1, 1), T.st('oak#8a6236')) for x in (-.38, .0, .38)]
        T.add(tube([(c[0] - .1, 1.9, c[1] - .5), (c[0] - .1, 5.6, c[1] - .75)], [.42, .30], 4), T.st('brick#4c3a30')); q.says['smoke'].append([round_(c[0] - .1), 5.9, round_(c[1] - .75)]); q.says['lamps'].append([round_(c[0]), .9, round_(z + .7), '#ff8a34', 34, 9]); [T.add(plank((.55, 1.0 + i * .42, q.d + .22), (2.2, 1.0 + i * .42, q.d + .22), .34, .05, g, (0, 1, 0)), T.st('oak#6a5842')) for i in range(2)]; [T.add(lump((.13, .10, .12), g, (.72 + i * .27, 1.10 + (i % 2) * .42, q.d + .24), .1, 0), T.st('oak#8a6236' if i % 3 else 'oak#5c3c20')) for i in range(6)]
    return home('v_bellm_bake', wide=5.6, deep=4.4, storeys=(2.8,), walls='stone', of='rubble#58524a', axis='x', pitch=52, cover='slate#33353a', door=(1.55, DOOR, 1.0, 2.0), windows='0', lit=1., chimney='brick', slid=(.62, 0), own=own, crooked=.25, ices=12)
# ---- where the others live
@make
def v_bellm_cota():
    """A log house whose roof has come down to have a look at who is at the door."""
    return home('v_bellm_cota', wide=4.8, deep=4.0, storeys=(2.4,), walls='logs', of='beam#6e5a40', axis='x', pitch=50, eaves=.40, wing='front', door=(-.7, DOOR), windows='1', lit=1., chimney='stone', slid=(.16, 0.), thick=.26, crooked=.25, ices=10)
@make
def v_bellm_cotb():
    """A narrow one: a skirt, a roof, and a roof on that."""
    return home('v_bellm_cotb', wide=4.0, deep=4.0, storeys=(2.6, 1.7), jut=.0, walls='boards', of=f'board{TAR} board#38322c', pitch=58, door=(.6, DOOR), windows='1 1', lit=1., chimney='pipe', skirts=dict(y=2.62, o=.58, h=.5, sides='FR'), ride=dict(b=.62, panes=2), slid=(.32, 0.), crooked=.45)
@make
def v_bellm_coat():
    """Where coats are mended. One hangs on the door. It is always the same one."""
    def own(T, q):
        g = T.g; x = q.door[0] + 1.18; z = q.f[0] + .16; T.add(plank((x - .55, 2.02, z - .06), (x + .55, 2.02, z - .06), .09, .06, g), T.st(OLD))
        def coat(x, w, l, c):
            P = [(-.12, 0), (.12, 0), (.32, -.12), (.46, -.62), (.34, -.68), (.24, -.34), (.27, -.80), (.36, -l), (-.36, -l), (-.27, -.80), (-.24, -.34), (-.34, -.68), (-.46, -.62), (-.32, -.12)]; T.add(cut(np.array(P) * (w, 1), .11), T.st(c), at=(x, 1.98, z + .05)); T.add(plank((x, 1.9, z + .12), (x, 1.98 - l * .96, z + .12), .025, .02, g), T.st('pit')); T.add(tube([(x - .13, 1.97, z + .10), (x, 1.90, z + .15), (x + .13, 1.97, z + .10)], .05, 5), T.st('fur#6a5e50'))
        coat(x, 1.05, 1.45, 'cloth#3c4c62'); [T.add(tube([(q.w + .08, 1.7, zz), (q.w + .30, 1.75, zz)], .02, 4), T.st('iron')) for zz in (-.9, 0., .9)]
        for i, c in enumerate(('cloth#5a3a34', 'cloth#54503c', 'wool#7e4038')): P = np.array([(-.26, 0), (.26, 0), (.33, -1.15), (-.33, -1.15)]); T.add(cut(P, .14), T.st(c), at=(q.w + .20, 1.68, -.9 + i * .9), rot=(0, 90, 0))
    return home('v_bellm_coat', wide=4.2, deep=4.0, storeys=(2.7,), walls='lap', of='oak#66727c', pitch=60, door=(-.75, DOOR), windows='0', lit=1., chimney='brick', ride=dict(b=.8, panes=1), slid=(.26, .5), own=own, crooked=.35)

# ------------------------------------------------------------------------------------------------ what stands about. thing(): the same list of stuffs, no house round it
def thing(name, out=384, **k): return House(name, out=out, blood=k.pop('blood', .06), **k)
def pole(T, a, b, r=.12, r2=None, w=OLD, n=7): return T.add(tube([a, tuple((np.array(a) + np.array(b)) / 2 + T.g.normal(0, r * .12, 3)), b], [r, r * .97, r2 or r * .92], n), T.st(w))
def lash(T, c, r, k=3, d=.045, w='rope'): [T.add(tube([(c[0] + math.cos(t) * r, c[1] + i * d, c[2] + math.sin(t) * r) for t in np.linspace(0, TAU, 7)], d * .52, 4, cap=False), T.st(w)) for i in range(k)]
def cone(T, c, r, h, n=6, stuff='glow#ffc86a'): T.add(tube([c, (c[0], c[1] + h * .4, c[2]), (c[0], c[1] + h, c[2])], [r * .7, r, .004], n), T.st(stuff))
@make
def v_bellm_frame():
    """The Long Frame. Sixty bells: fifty-six hang here in two walls of beams, the four great ones have bodies of their own (v_bellm_bell). Under it five places to stand. The fifth rope goes up through the roof, and it is not fastened to anything that belongs to the town. Eight metres long; its face to +z."""
    T = thing('v_bellm_frame', 1024); g = T.g; W, H = 3.7, 8.5; tar, oak = T.st('beam' + TAR), T.st('beam' + OAK)
    for x in (-W, W):
        for z in (-1.45, 1.45): T.add(beam((x * 1.06, -.4, z * 1.28), (x, H, z), .40, .40, g, seg=2.8, bow=.003), oak); T.add(cube((x * 1.055, -.15, z * 1.27), (.86, .55, .86), g, .03, .05), T.st('stone#54504a'))
        T.add(plank((x * 1.05, .3, -1.75), (x * 1.01, 4.2, 1.5), .24, .14, g, (1, 0, 0)), tar); T.add(plank((x * 1.05, .3, 1.75), (x * 1.01, 4.2, -1.5), .24, .14, g, (1, 0, 0)), tar); [T.add(plank((x, y, -1.7), (x, y, 1.7), .30, .24, g, (1, 0, 0)), oak) for y in (4.4, 6.1, H)]
    for z in (-1.45, 1.45):
        T.add(beam((-W - .7, 6.1, z), (W + .7, 6.1, z), .34, .30, g, seg=2.6), oak); T.add(beam((-W - .5, H, z), (W + .5, H, z), .34, .30, g, seg=3), oak); [T.add(plank((e * (W - .05), 4.3, z), (e * (W - 1.5), 6.0, z), .26, .2, g), tar) for e in (-1, 1)]
        for k, y in enumerate((6.72, 7.42, 8.12)):                              # the fifty-six: nine and ten to a beam, the small ones on top
            n = (9, 10, 9)[k]; T.add(plank((-W + .1, y + .16, z), (W - .1, y + .16, z), .12, .14, g), tar)
            for i in range(n): r = (.23, .205, .18)[k] * g.uniform(.86, 1.1); x = -W + .5 + (2 * W - 1.) * i / (n - 1); V, F, U = lathe([(r, 0), (r * .66, r * .75), (r * .56, r * 1.35), (.01, r * 1.55)], 7); T.add((V, F, U), T.st(BRONZE if (i * 7 + k) % 5 else ('bronze#42503c' if i % 2 else 'bronze#6a552c')), at=(x, y - .20 - r * .3, z)); T.add((np.array([(x + math.cos(a) * r * .92, y - .19 - r * .3, z + math.sin(a) * r * .92) for a in np.linspace(0, TAU, 7)[:-1]]), np.array([(0, i, i + 1) for i in range(1, 5)]), None), T.st('pit'))
    T.add(beam((-W - .4, 5.72, .15), (W + .4, 5.72, .15), .34, .36, g, seg=2.6), oak); [T.add(plank((x, 5.72, -1.5), (x, 5.72, 1.5), .22, .2, g, (0, 1, 0)), tar) for x in (-2.95, -.75, .75, 2.95)]                              # what carries the great ones
    q = type('Q', (), dict(slope=slope_of(T)));  y0, y1, d = H + .15, H + 2.5, 1.75; S = [((-W - .8, y0, e * d), (W + .8, y0, e * d), (-W - .4, y1, 0), (W + .4, y1, 0)) for e in (1, -1)]                              # its roof: narrow, steep, and over the middle a hood with nothing under it but a rope
    for i, s in enumerate(S): q.slope(*s, rows=5); snow(T, *s, t=.18, a=(.40, .0)[i], nu=7)
    for e in (-1, 1): sheet(T, [(e * (W + .45), y0, 1.45), (e * (W + .45), y0, -1.45), (e * (W + .30), y1 - .1, 0)], T.st('board' + TAR), (e, 0, 0)); finial(T, (e * (W + .55), y1 - .05, 0), .9, 'x'); [T.add(plank((e * (W + .85), y0 - .05, f * d), (e * (W + .45), y1 + .05, 0), .20, .06, g, (e, 0, 0)), T.st(OLD)) for f in (-1, 1)]
    ice(T, (-W - .5, y0 - .05, d), (W + .5, y0 - .05, d), 16, .8)
    for a in ((-.62, .62), (.62, .62), (.62, -.62), (-.62, -.62)): T.add(plank((a[0], y1 - 1.0, a[1]), (a[0], y1 + 1.35, a[1]), .16, .16, g), T.st('beam' + OAK))
    C = [(-.95, y1 + 1.2, .95), (.95, y1 + 1.2, .95), (.95, y1 + 1.2, -.95), (-.95, y1 + 1.2, -.95)]; k = .15
    for i in range(4): a, b = A3(*C[i]), A3(*C[(i + 1) % 4]); s = (a, b, (a[0] * k, y1 + 3.3, a[2] * k), (b[0] * k, y1 + 3.3, b[2] * k)); q.slope(*s, rows=4); i != 2 and snow(T, *s, t=.13, a=(.25, .5, 0, .1)[i], b=.92, nu=4, ends=(0, 0))
    T.add(tube([(math.cos(a) * .18, y1 + 3.34, math.sin(a) * .18) for a in np.linspace(0, TAU, 9)], .06, 4, cap=False), T.st('iron')); T.add(tube([(0, y1 + 3.2, 0), (0, y1 + 3.33, 0)], .15, 8), T.st('pit'))
    for x in (-2.4, -1.2, 1.2, 2.4):                                        # where they stand: boards worn hollow, a brazier's width apart, a peg with a hat on it for whoever comes next
        T.add(plank((x - .42, .03, -.55), (x + .42, .03, -.55), .86, .07, g, (0, 1, 0)), T.st('oak' + GREY))
    T.add(plank((-.42, .035, -.55), (.42, .035, -.55), .86, .08, g, (0, 1, 0)), T.st('oak#8a7c62')); T.add(beam((-W, 1.15, -1.55), (W, 1.15, -1.55), .14, .12, g, seg=3), T.st(OLD)); [T.add(tube([(x, 1.16, -1.5), (x, 1.22, -1.32)], .02, 4), T.st('oak' + GREY)) for x in np.linspace(-3.2, 3.2, 9)]
    for x, c in ((-2.9, RED), (-1.7, 'wool#5a5e66'), (.6, 'wool#8c7e64'), (2.0, RED)): T.add(tube([(x, 1.24, -1.34), (x + .03, .95, -1.30), (x - .02, .55, -1.32)], [.05, .085, .10], 6), T.st(c))
    heap(T, (-W - .1, -.05, -1.5), 1.1, .42, 10, 3); heap(T, (W + .3, -.05, -1.2), 1.2, .5, 10, 3); return T
def slope_of(T):
    """quickhouse's courses of shingle, for what is not a house."""
    def slope(e0, e1, r0, r1, sink=0., rows=4, under=.06, cs='shingle#2f2d2f'):
        e0, e1, r0, r1 = (A3(*x) for x in (e0, e1, r0, r1)); g = T.g; w = np.linalg.norm(e1 - e0); L = np.linalg.norm((r0 + r1 - e0 - e1) / 2); nu = max(2, int(w / 1.1)); nn = unit(np.cross(e1 - e0, (r0 + r1 - e0 - e1) / 2)); nn = nn if nn[1] > 0 else -nn; X = np.linspace(0, 1, nu + 1); P = lambda x, v: (e0 + (e1 - e0) * x) * (1 - v) + (r0 + (r1 - r0) * x) * v
        for i in range(rows):
            v0, v1 = i / rows, min(1., (i + 1.25) / rows); a = [P(x, v0) + nn * (.06 + g.normal(0, .01)) - unit(r0 + r1 - e0 - e1) * g.uniform(-.02, .08) for x in X]; b = [P(x, v1) + nn * .004 for x in X]; c = [p - nn * (.055 + .1 * (i == 0)) for p in a]; V = np.array(a + b + c); k = nu + 1; F = np.array([f for j in range(nu) for f in ((j, j + 1, k + j + 1), (j, k + j + 1, k + j), (2 * k + j, 2 * k + j + 1, j + 1), (2 * k + j, j + 1, j))]); F = F if np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ nn > 0 else F[:, ::-1]; T.add((V, F, np.array([(v0 * L, x * w) for x in X] + [(v1 * L, x * w) for x in X] + [(v0 * L - .1, x * w) for x in X])), T.st(cs, .9 if i % 2 else 1.))
        V = np.array([P(x, v) - nn * under for v in (0, 1) for x in (0, 1)]); F = np.array([(0, 1, 2), (1, 3, 2)]); T.add((V, F if np.cross(V[1] - V[0], V[2] - V[0]) @ nn < 0 else F[:, ::-1], None), T.st(OLD))
    return slope
@make
def v_bellm_bell():
    """One of the four great ones, on its yoke, with its half wheel. y 0 is the axle it swings on, along x; its mouth hangs a metre and a half below."""
    T = thing('v_bellm_bell', 512); r = .66; bellshape(T, (0, -1.55, 0), r, n=14); g = T.g
    for y, k in ((-1.47, .985), (-1.12, .775), (-.90, .69), (-.70, .635)): T.add(tube([(math.cos(a) * r * k, y, math.sin(a) * r * k) for a in np.linspace(0, TAU, 15)], .022, 4, cap=False), T.st('bronze#8c7644'))
    T.add(cube((0, -.55, 0), (.44, .46, .30), g), T.st('beam' + OAK)); T.add(plank((-.86, -.06, 0), (.86, -.06, 0), .34, .26, g), T.st('beam' + OAK)); [T.add(plank((x, -.62, .16), (x, .10, .16), .07, .03, g), T.st('iron')) for x in (-.15, .15)]; [T.add(plank((x, -.62, -.16), (x, .10, -.16), .07, .03, g), T.st('iron')) for x in (-.15, .15)]; [T.add(tube([(e * .84, 0, 0), (e * 1.0, 0, 0)], .06, 6), T.st('iron')) for e in (-1, 1)]
    T.add(tube([(0, -.95, 0), (0, -1.52, 0)], [.04, .055], 6), T.st('iron')); T.add(lump(.12, g, (0, -1.60, 0), .03, 1), T.st('iron')); x = .74; T.add(tube([(x, math.sin(a) * .72, math.cos(a) * .72) for a in np.linspace(-.35, math.pi + .35, 12)], .045, 5), T.st('oak' + GREY)); [T.add(plank((x, 0, 0), (x, math.sin(a) * .72, math.cos(a) * .72), .07, .05, g, (1, 0, 0)), T.st('oak' + GREY)) for a in (.1, 1.57, 3.04)]; return T
@make
def v_bellm_rope():
    """A ringer's rope: up to the wheel, with its sally of madder wool where the hands go. y 0 is the floor. It keeps its roundness at every distance."""
    T = thing('v_bellm_rope', 256, whole=[0, 1, 2, 3]); T.add(tube([(0, 6.2, 0), (0, 2.1, 0), (0, .9, 0), (.02, .62, .02), (.10, .47, .05), (.16, .60, .04), (.09, .76, .02)], .030, 6), T.st('rope#7a6c50')); T.add(tube([(0, 2.32, 0), (0, 2.22, 0), (0, 1.55, 0), (0, .92, 0), (0, .80, 0)], [.030, .058, .052, .060, .030], 8, shape=lambda a, i: 1 + .08 * math.sin(3 * a + i * 2)), T.st(RED)); [T.add(tube([(0, y, 0), (0, y + .08, 0)], .061, 8, cap=False), T.st('wool#7c6e56')) for y in (1.16, 1.86)]; return T
@make
def v_bellm_fifth():
    """The fifth. Its wool was never dyed, and no hand has made it dirty. As round as the others at every distance; its end was cut, and has frayed."""
    T = thing('v_bellm_fifth', 256, whole=list(range(9))); g = T.g; P = [(0, y, 0) for y in (26, 14, 5, 2.2, .8)] + [(.02, .40, .03), (.12, .14, .08), (.26, .045, .02), (.18, .035, -.16), (-.06, .035, -.14)]; T.add(tube(P, .034, 7), T.st('rope#b0a68c')); T.add(tube([(0, 2.32, 0), (0, 2.22, 0), (0, 1.55, 0), (0, .92, 0), (0, .80, 0)], [.034, .060, .054, .062, .034], 8, shape=lambda a, i: 1 + .08 * math.sin(3 * a + i * 2)), T.st('wool#b0a898'))
    T.add(tube([(-.055, .035, -.142), (-.075, .035, -.138)], .042, 7), T.st('rope#8a7a5c')); [T.add(tube([(-.07, .035, -.14), (-.12, .03 + .01 * i, -.14 + g.uniform(-.05, .05)), (-.17, .012, -.14 + g.uniform(-.09, .09))], [.013, .010, .003], 4), T.st('rope#b8ae94')) for i in range(5)]; return T
@make
def v_bellm_stair():
    """Up from street to street: eight sleepers, ash on them so that nobody slips, and a rope to hold on to. Four metres wide, four deep, two up; its foot at +z."""
    T = thing('v_bellm_stair', 512); g = T.g
    for i in range(8):
        z = 1.75 - i * .5; y = .25 * (i + 1); T.add(plank((-1.96, y - .11, z + .20), (1.96, y - .11, z + .20), .22, .20, g, (0, 0, 1), seg=2), T.st('beam' + (OAK if i % 2 else TAR))); T.add((np.array([(x, y + .01 * math.sin(x * 3 + i), z + d) for d in (.12, -.31) for x in np.linspace(-1.94, 1.94, 6)]), grid(None, 5, 1), None), T.st('rubble#4c4a48' if i % 3 else 'rubble#565452'))
        for e in (-1, 1): w = g.uniform(.35, .75); V = [(e * 1.95, y + .13, z + .16), (e * 1.95, y + .15, z - .30), (e * (1.95 - w), y + .012, z - .30), (e * (1.95 - w * .8), y + .012, z + .24), (e * 1.95, y - .02, z + .34), (e * (1.95 - w * .6), y - .06, z + .32)]; T.add((np.array(V), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 5), (0, 5, 4)] if e < 0 else [(0, 2, 1), (0, 3, 2), (0, 5, 3), (0, 4, 5)]), None), T.st(SNOW))
    for x in (-1.95, 1.95):
        T.add((np.array([(x, -.1, 2), (x, -.1, -2), (x, 1.95, -2), (x, .2, 2)]), np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('board' + TAR))
        for z, y in ((1.85, .1), (-1.85, 1.95)): T.add(tube([(x, y - .2, z), (x, y + 1.05, z)], [.10, .085], 6), T.st('beam' + OAK)); heap(T, (x, y + 1.03, z), .13, .11, 6, 2)
        T.add(tube(spline([(x, 1.0, 1.85), (x, 1.68, 0), (x, 2.85, -1.85)], 4), .035, 4), T.st('rope#8a7a5c')); T.add(tube([(x, 1.50, .55), (x, 1.05, .62), (x, .92, .60)], [.05, .06, .03], 5), T.st(RED))
    T.add((np.array([(-2, 0, -2), (2, 0, -2), (2, 2, -2), (-2, 2, -2)]), np.array([(0, 2, 1), (0, 3, 2)]), None), T.st('pit')); return T
@make
def v_bellm_rail():
    """What goes round every edge: the winter's firewood between posts, sorted by size, a pillow of snow on it. Four metres."""
    T = thing('v_bellm_rail', 512); g = T.g; [T.add(plank((x, -.3, 0), (x, 1.06, 0), .14, .14, g), T.st(OLD)) for x in (-1.98, .0, 1.98)]; T.add(cube((0, -.05, 0), (3.9, .86, .36), g, .0, .01), T.st('bark#2a221c')); [T.add(tube([(-1.9, y, -.20), (1.9, y + .01, -.19)], .13, 6), T.st('bark')) for y in (.12, .39, .66)]
    for r in range(3):
        n = 11 - r % 2
        for i in range(n):
            x = -1.82 + 3.64 * (i + .5) / n + g.uniform(-.02, .02); R = g.uniform(.135, .175); y = .14 + r * .27 + g.uniform(-.015, .015); l = g.uniform(.27, .36)
            if abs(x) < .11: continue
            for e in (1,): p = np.array([(x + math.cos(a + r) * R, y + math.sin(a + r) * R, e * l) for a in np.linspace(0, TAU, 7)[:-1]]); b = p * (1, 1, .55); V = np.vstack([p, b]); F = [(0, k, k + 1) for k in range(1, 5)] + [f for k in range(6) for f in ((k, k + 6, (k + 1) % 6), ((k + 1) % 6, k + 6, (k + 1) % 6 + 6))]; F = np.array(F); T.add((V[:6], F[:4] if e > 0 else F[:4, ::-1], None), T.st('oak#8a7450' if (i + r) % 3 else 'oak#6e5a3e')); T.add((V, F[4:] if e > 0 else F[4:, ::-1], None), T.st('bark'))
    [pillow(T, (a, .82, 0), (b, .82, 0), .36, .19, .05, 5) for a, b in ((-1.94, -.06), (.06, 1.94))]; [pillow(T, (x - .10, 1.06, 0), (x + .10, 1.06, 0), .10, .09, .03, 4) for x in (-1.98, 0, 1.98)]; return T
@make
def v_bellm_back():
    """Behind the houses, where none stands: a wall of tarred boards as high as a man can reach, felt nailed over its joints. Four metres."""
    T = thing('v_bellm_back', 384); g = T.g
    for i in range(7): x = -2 + 4 * (i + .5) / 7; h = g.uniform(2.35, 2.7); T.add(plank((x, -.3, 0), (x, h, 0), .56, .07, g, seg=1, nick=.012), T.st('board' + (TAR if i % 3 else '#38322c')))
    [T.add(plank((-2, y, .07), (2, y, .07), .16, .09, g), T.st(OLD)) for y in (.6, 1.95)]; T.add(plank((.55, .2, .06), (.6, 2.3, .06), .22, .03, g), T.st('wool#5a5e66')); T.add(plank((-1.2, .4, .06), (-1.18, 2.2, .06), .20, .03, g), T.st('wool#8c7e64')); [T.add(plank((x, -.3, .02), (x, 2.86, .02), .20, .20, g), T.st(OLD)) for x in (-1.94, 1.94)]; pillow(T, (-1.86, 2.60, .0), (1.86, 2.60, .0), .15, .17, .09); [pillow(T, (x - .13, 2.86, .02), (x + .13, 2.86, .02), .13, .11, .03, 4) for x in (-1.94, 1.94)]; X = np.linspace(-2, 2, 10); V = np.array([(x, -.05 + h * (.62 + .22 * math.sin(x * 1.9 + 1)) * (1 - .35 * (abs(x) / 2) ** 4), z + .05 * math.sin(x * 4.1 + z * 3)) for z, h in ((.03, 1.02), (.16, 1.), (.40, .74), (.72, .28), (1.05, .0)) for x in X]); T.add((V, grid(None, 9, 4)[:, ::-1], None), T.st(SNOW)); ice(T, (-1.9, 2.42, .16), (1.9, 2.42, .16), 6, .4); return T
@make
def v_bellm_under():
    """What one sees under the front edge of a street: a crib of logs with stones in it, icicles as long as an arm. Four metres; its face to +z, the street's edge is y 0."""
    T = thing('v_bellm_under', 512); g = T.g; T.add((np.array([(-2.02, -3.2, -.16), (2.02, -3.2, -.16), (2.02, -.1, -.10), (-2.02, -.1, -.10)]), grid(None, 1, 1) * 0 + np.array([(0, 1, 2), (0, 2, 3)]), None), T.st('rubble#46433e'))
    for i in range(8): y = -.18 - i * .38; T.add(tube([(-2.1, y, .06 - .02 * (i % 2)), (2.1, y + g.uniform(-.03, .03), .06)], .175, 6), T.st('beam' + (OAK if i % 2 else TAR)))
    for x in (-1.55, 0, 1.55):
        for i in range(4): y = -.36 - i * .76; T.add(tube([(x + g.uniform(-.04, .04), y, -.1), (x, y, .36)], .155, 6), T.st('beam' + GREY))
    X = np.linspace(-2.02, 2.02, 10); V = np.array([(x, y + .035 * math.sin(x * 3.1) * (y < .05), z + .03 * math.sin(x * 4.7)) for y, z in ((.0, -.30), (.07, -.08), (.09, .14), (.03, .32), (-.10, .38), (-.24, .33), (-.27, .18)) for x in X]); T.add((V, grid(None, 9, 6)[:, ::-1], None), T.st(SNOW)); ice(T, (-1.95, -.2, .27), (1.95, -.2, .27), 11, .95); return T
@make
def v_bellm_lamp():
    """A bell hung on a post with a candle where its tongue should be. The only ones that are never rung."""
    T = thing('v_bellm_lamp', 384); g = T.g; pole(T, (0, -.3, 0), (.02, 3.05, 0), .10, .085, 'beam' + OAK, 7); T.add(plank((-.12, 2.95, 0), (.92, 2.95, 0), .12, .11, g), T.st('beam' + OAK)); T.add(plank((.03, 2.35, 0), (.55, 2.90, 0), .09, .08, g), T.st('beam' + OAK)); T.add(tube([(.70, 2.90, 0), (.70, 2.72, 0)], .022, 4), T.st('iron')); T.add(lathe([(.31, 0), (.295, .05)], 10), T.st(BRONZE), at=(.70, 2.14, 0)); T.add(lathe([(.285, .05), (.215, .36)], 10), T.st('glow#ffae52'), at=(.70, 2.14, 0)); T.add(lathe([(.235, .36), (.225, .41), (.15, .52), (.001, .56)], 10), T.st(BRONZE), at=(.70, 2.14, 0)); [T.add(plank((.70 + c * .30, 2.19, z * .30), (.70 + c * .225, 2.50, z * .225), .05, .03, g, (c, 0, z)), T.st(BRONZE)) for c, z in [(math.sin(a), math.cos(a)) for a in np.linspace(0, TAU, 6)[:-1]]]
    T.add(tube([(.70, 1.98, 0), (.70, 2.18, 0)], .055, 6), T.st('wax')); cone(T, (.70, 2.17, 0), .045, .17); T.add(tube([(.70 + math.cos(a) * .13, 1.97, math.sin(a) * .13) for a in np.linspace(0, TAU, 7)], .018, 4), T.st('iron')); [T.add(tube([(.70 + c * .13, 1.97, s * .13), (.70 + c * .25, 2.22, s * .25)], .012, 3), T.st('iron')) for c, s in ((1, 0), (-.5, .87), (-.5, -.87))]; pillow(T, (-.14, 3.01, 0), (.90, 3.01, 0), .070, .075, .02, 5); heap(T, (.70, 2.68, 0), .17, .06, 7, 3); heap(T, (0, -.04, 0), .55, .22, 8, 2); return T
@make
def v_bellm_gate():
    """Where one comes in: two trees and a beam, hung with the ends of worn-out ropes, one for each year. Six metres, across z 0."""
    T = thing('v_bellm_gate', 512); g = T.g
    for x in (-2.7, 2.7): T.add(beam((x * 1.05, -.4, 0), (x, 4.3, 0), .38, .38, g, seg=2.2), T.st('beam' + OAK)); T.add(plank((x * .96, 2.9, 0), (x * .60, 4.0, 0), .22, .2, g), T.st('beam' + TAR)); heap(T, (x * 1.05, -.05, 0), .9, .4, 9, 3)
    T.add(beam((-3.5, 4.2, 0), (3.5, 4.2, 0), .36, .34, g, seg=2.4), T.st('beam' + OAK)); q = slope_of(T); S = [((-3.6, 4.35, e * .62), (3.6, 4.35, e * .62), (-3.5, 4.95, 0), (3.5, 4.95, 0)) for e in (1, -1)]; [q(*s, rows=2) for s in S]; [snow(T, *s, t=.13, a=.1 * i, nu=6) for i, s in enumerate(S)]
    for i in range(11): x = -2.2 + i * .44; l = g.uniform(.5, 1.1); T.add(tube([(x, 4.05, .02), (x + .01, 4.05 - l * .6, .03), (x + g.uniform(-.03, .03), 4.05 - l, .02)], [.02, .022, .05], 5), T.st('rope#8a7a5c' if i % 3 else RED))
    T.add(plank((-1.1, 4.22, .22), (1.1, 4.22, .22), .44, .06, g), T.st('oak#6a5c46')); [T.add(plank((x, 4.13, .26), (x + .02, 4.32, .26), .035, .01, g), T.st('paint#b0a68e')) for x in np.linspace(-.9, .9, 14) if g.random() > .15]; return T
@make
def v_bellm_bar():
    """The gate to Phobos, from the side that is afraid. Two leaves of black oak, three bars, and in every joint felt. Five and a half metres; its face to +z."""
    T = thing('v_bellm_bar', 512); g = T.g; [T.add(beam((x, -.4, 0), (x * .98, 4.9, 0), .50, .50, g, seg=2.4), T.st('beam' + OAK)) for x in (-2.55, 2.55)]; T.add(beam((-3.0, 4.75, 0), (3.0, 4.75, 0), .44, .46, g, seg=2.2), T.st('beam' + OAK)); sheet(T, [(-2.4, 0, -.12), (2.4, 0, -.12), (2.4, 4.6, -.12), (-2.4, 4.6, -.12)], T.st('glow#6f9fd0'), (0, 0, 1))
    for i in range(8): x = -2.28 + i * .605 + (.05 if i > 3 else 0); T.add(plank((x, -.1, 0), (x, 4.55 - g.uniform(0, .08), 0), .575 if i not in (3, 4) else .55, .14, g, seg=1), T.st('board' + (TAR if i % 2 else '#322d29')))
    for x in (-2.0, -1.39, .83, 1.44): T.add(plank((x, .3, .09), (x + .02, 4.3, .09), .16, .04, g), T.st('wool#5a5e66' if x < 0 else 'wool#8c7e64'))
    for y, t in ((1.0, .02), (2.25, -.03), (3.5, .02)): T.add(beam((-2.9, y - t, .30), (2.9, y + t, .30), .30, .26, g, seg=2.2), T.st('oak#6a5842' if y > 1.5 else 'oak#8c7854')); [T.add(plank((x, y - .30, .30), (x, y + .26, .34), .12, .30, g, (1, 0, 0)), T.st('iron')) for x in (-2.0, 2.0)]
    for a, b in (((-1.0, .02, 1.9), (-.7, 2.1, .32)), ((1.3, .02, 1.8), (1.1, 2.1, .32))): T.add(beam(a, b, .22, .22, g, seg=1.6), T.st('beam' + OAK))
    q = slope_of(T); S = ((-3.1, 4.9, .75), (3.1, 4.9, .75), (-3.0, 5.7, -.1), (3.0, 5.7, -.1)); q(*S, rows=2); snow(T, *S, t=.16, nu=6); ice(T, (-2.9, 4.85, .75), (2.9, 4.85, .75), 10, .7); heap(T, (-1.9, -.05, .3), 1.5, .75, 11, 3, flat=.7); heap(T, (2.0, -.05, .3), 1.2, .55, 10, 3, flat=.7); return T
@make
def v_bellm_bench():
    """Half a tree, a felt on it, and the one place where the snow has been sat away."""
    T = thing('v_bellm_bench', 256); g = T.g; T.add(tube([(-.92, .33, 0), (.92, .35, 0)], .20, 8, flat=.75), T.st('bark')); T.add(plank((-.9, .46, 0), (.9, .47, 0), .42, .05, g, (0, 1, 0), seg=2), T.st('oak' + GREY)); [T.add(tube([(x, -.05, 0), (x, .28, 0)], [.17, .15], 7), T.st('beam' + TAR)) for x in (-.6, .6)]; X = np.linspace(-.46, .52, 9); V = np.array([(x + .015 * math.sin(k * 3 + x * 9), .505 - d * (1 + .22 * math.sin(x * 11 + z * 4) + .10 * math.sin(x * 23)), z + (.022 * math.sin(x * 15) if d else 0)) for k, (z, d) in enumerate(((-.265, .20), (-.24, .09), (-.20, .0), (.20, .0), (.24, .10), (.27, .24))) for x in X]); T.add((V, grid(None, 8, 5)[:, ::-1], None), T.st(RED)); pillow(T, (.58, .49, 0), (.93, .49, 0), .19, .13, .03, 4); pillow(T, (-.92, .48, 0), (-.54, .48, 0), .19, .11, .03, 4); return T
@make
def v_bellm_rack():
    """Wool, dyed in madder and hung out. It drips red into the snow; strangers have been known to turn round and go home."""
    T = thing('v_bellm_rack'); g = T.g; [pole(T, (x, -.1, 0), (x * 1.02, 1.95, 0), .06, .05, 'beam' + OAK, 6) for x in (-1.2, 1.2)]
    for y, z in ((1.90, .0), (1.45, .22)): T.add(tube([(-1.4, y, z), (1.4, y, z)], .035, 5), T.st('oak' + GREY))
    for i in range(12):
        y, z = ((1.90, 0), (1.45, .22))[i % 2]; x = -1.08 + i * .196; l = g.uniform(.55, .85); c = RED if i % 4 != 1 else ('wool#8c7e64' if i % 3 else 'wool#5a5e66'); T.add(tube([(x, y + .05, z), (x + .01, y - l * .3, z + .04), (x, y - l * .8, z + .03), (x, y - l, z + .02)], [.05, .075, .085, .04], 6, flat=.6), T.st(c))
    T.add(cube((.0, .02, .75), (.62, .42, .5), g), T.st('oak' + GREY)); T.add(cube((.0, .40, .75), (.50, .06, .38), g, .0), T.st('wool#6e2a26')); heap(T, (-1.15, -.05, 0), .5, .2, 8, 2); T.spot((0, .0, .1), .9, (.16, .02, .015), .8, .3); return T
@make
def v_bellm_cakes():
    """Funeral cakes, a penny; and beside them a bowl for the pennies with a lid that is chained to the table."""
    T = thing('v_bellm_cakes'); g = T.g; T.add(plank((-.95, .84, 0), (.95, .84, 0), .74, .06, g, (0, 1, 0)), T.st('oak' + GREY)); [T.add(plank((x, -.05, z), (x, .82, z), .08, .08, g), T.st(OLD)) for x in (-.85, .85) for z in (-.28, .28)]; V = np.array([(x, .88 - (.30 + .03 * math.sin(x * 9)) * (z > .35), z + .02 * math.sin(x * 7) * (z > .35)) for z in (-.36, .36, .39) for x in np.linspace(-.92, .92, 8)]); T.add((V, grid(None, 7, 2)[:, ::-1], None), T.st('cloth#8a8474'))
    for i in range(11): x, z = -.72 + (i % 5) * .27 + .1 * (i > 4), -.16 + .28 * (i // 5) - (.12 if i > 9 else 0); T.add(lathe([(.11, 0), (.125, .035), (.10, .075), (.001, .09)], 8), T.st('oak#6e4824' if i % 3 else 'oak#4e3018'), at=(x, .88, z)); T.add(plank((x - .06, .975, z), (x + .06, .975, z), .02, .01, g, (0, 1, 0)), T.st('paint#a89e88'))
    T.add(lathe([(.07, 0), (.14, .10), (.13, .12)], 8), T.st('bronze'), at=(.74, .88, .12)); T.add(lathe([(.14, 0), (.001, .06)], 8), T.st('bronze#5c5030'), at=(.74, 1.0, .12)); [T.add(tube([(.60, 1.1 + 0 * i, -.2), (.60, 1.1, -.2)], .01, 3), T.st('iron')) for i in range(0)]; T.add(tube([(-.88, .88, -.24), (-.88, 1.10, -.24)], .04, 6), T.st('wax')); cone(T, (-.88, 1.10, -.24), .035, .13); heap(T, (.6, .02, -.05), .5, .22, 8, 2); return T
@make
def v_bellm_lect():
    """The reader's desk. What is still to be read lies on it. What has been read runs down over its edge and along the snow, and somebody has trodden on Candle Street."""
    T = thing('v_bellm_lect'); g = T.g; T.add(plank((-.0, -.1, 0), (0, 1.05, 0), .20, .20, g), T.st('beam' + OAK)); T.add(cube((0, -.05, 0), (.62, .14, .55), g), T.st('beam' + OAK)); R = (28, 0, 0); m = plank((-.42, 0, 0), (.42, 0, 0), .60, .06, g, (0, 1, 0)); T.add(m, T.st('oak' + GREY), at=(0, 1.16, .02), rot=R); T.add(tube([(-.34, 0, 0), (.34, 0, 0)], .12, 9), T.st('script'), at=(0, 1.38, -.20)); [T.add(tube([(e * .34, 0, 0), (e * .44, 0, 0)], .035, 6), T.st('oak' + GREY), at=(0, 1.38, -.20)) for e in (-1, 1)]
    P = [(1.48, -.24), (1.36, -.05), (1.22, .14), (1.06, .33), (.88, .40), (.40, .42), (.06, .52), (.035, .85), (.06, 1.2), (.03, 1.55), (.05, 1.9), (.03, 2.2)]; V = [(x + .10 * math.sin(i * .9) * (i > 6) * (i - 6) * .4, y, z) for i, (y, z) in enumerate(P) for x in (-.30, 0, .30)]; T.add((np.array(V), grid(None, 2, len(P) - 1)[:, ::-1], np.array([(i * .33, x) for i in range(len(P)) for x in (0, .3, .6)])), T.st('script')); T.add(tube([(-.40, 1.42, -.12), (-.40, 1.62, -.12)], .04, 6), T.st('wax')); cone(T, (-.40, 1.62, -.12), .035, .14); T.add(lump((.07, .04, .05), g, (.36, 1.22, .12), .1, 0), T.st('oak#8a6236')); heap(T, (-.2, -.05, -.3), .6, .24, 8, 2); return T
@make
def v_bellm_trunks():
    """A lady's trunks. Eleven years; the straps have never been undone."""
    T = thing('v_bellm_trunks'); g = T.g; L = [((-.42, 0, 0), (1.05, .52, .62), 6, 'hide#5a2c26'), ((.62, 0, .06), (.80, .62, .60), -9, 'hide#3a2c22'), ((-.36, .53, -.02), (.84, .40, .52), -7, 'canvas#4c5058'), ((.62, .63, .03), (.56, .30, .42), 14, 'hide#5a2c26'), ((-.36, .94, -.02), (.44, .22, .34), 22, 'hide#6a5030')]; [trunk(T, *q) for q in L]; T.add(lathe([(.17, 0), (.17, .20), (.18, .21), (.18, .25), (.001, .27)], 10), T.st('hide#2a2430'), at=(.66, .94, .02)); T.add(tube([(.0, .54, .42), (.35, .56, .44)], .02, 4), T.st('oak' + GREY)); heap(T, (-1.0, -.05, .1), .45, .2, 8, 2); heap(T, (.9, .62, .02), .2, .08, 6, 2); return T
@make
def v_bellm_sledge():
    """What goes up: a dog sledge, corded down. What comes down again is lighter."""
    T = thing('v_bellm_sledge'); g = T.g
    for x in (-.36, .36): T.add(tube(spline([(x, .30, 1.35), (x, .10, 1.15), (x, .03, .8), (x, .03, -1.2)], 3), .035, 5), T.st('oak' + GREY)); [T.add(tube([(x, .03, z), (x * .9, .34, z)], .03, 4), T.st('oak' + GREY)) for z in (.7, 0, -.7)]; T.add(tube([(x * .9, .34, -.7), (x * .85, 1.0, -1.15)], .03, 5), T.st('oak' + GREY))
    [T.add(plank((x, .36, -1.0), (x, .36, .95), .15, .04, g, (0, 1, 0)), T.st('oak' + GREY)) for x in (-.26, -.09, .09, .26)]; T.add(tube([(-.32, 1.0, -1.15), (.32, 1.0, -1.15)], .035, 5), T.st('oak' + GREY)); T.add(lump((.33, .24, .62), g, (0, .58, .1), .16, 2), T.st('canvas#6a5e48')); T.add(lump((.25, .18, .30), g, (.03, .86, -.35), .2, 1), T.st('fur#5a5044')); [T.add(tube([(-.34, .38, z), (-.24, .80 + k, z), (0, .88 + k, z), (.24, .80 + k, z), (.34, .38, z)], .016, 4), T.st('rope')) for z, k in ((.4, -.06), (.0, 0), (-.35, .14))]; T.add(tube(spline([(0, .12, 1.3), (.1, .04, 1.7), (-.1, .03, 2.1), (.05, .03, 2.4)], 3), .018, 4), T.st('rope')); heap(T, (0, .80, .2), .3, .1, 7, 2); return T
@make
def v_bellm_logs():
    """Stacked logs, sorted by size. It is a language, if one looks."""
    T = thing('v_bellm_logs', 256); g = T.g
    for r, n in enumerate((4, 3, 2)):
        for i in range(n): x = (i - (n - 1) / 2) * .27; y = .12 + r * .225; T.add(tube([(x, y, -.34), (x + g.uniform(-.01, .01), y, .34)], .13 - .012 * r, 7, cap=False), T.st('bark')); [T.add(tube([(x, y, e * .335), (x, y, e * .345)], .128 - .012 * r, 7), T.st('oak#8a7450' if i % 2 else 'oak#6e5a3e')) for e in (-1, 1)]
    heap(T, (0, .66, 0), .24, .10, 7, 2, flat=1.3); return T
@make
def v_bellm_can():
    """A milk can. What is in it rang when it froze."""
    T = thing('v_bellm_can', 256); R = [(.17, 0), (.19, .05), (.19, .36), (.11, .47), (.105, .56), (.13, .58), (.12, .62)]; n = 12; V = np.array([(math.sin(a) * r, y, math.cos(a) * r) for r, y in R for a in np.arange(n) * TAU / n] + [(0, .62, 0)]); F = np.array([f for k in range(len(R) - 1) for i in range(n) for f in ((k * n + i, k * n + (i + 1) % n, k * n + n + i), (k * n + (i + 1) % n, k * n + n + (i + 1) % n, k * n + n + i))] + [((len(R) - 1) * n + i, (len(R) - 1) * n + (i + 1) % n, len(R) * n) for i in range(n)]); T.add((V, F, None), T.st('lead#6a6e72')); [T.add(tube([(e * .11, .50, 0), (e * .20, .47, 0), (e * .20, .32, 0)], .016, 5), T.st('iron')) for e in (-1, 1)]; T.add(tube([(0, .05, 0), (0, .09, 0)], .197, 12, cap=False), T.st('iron')); heap(T, (0, .60, 0), .13, .08, 7, 2); return T
@make
def v_bellm_mould():
    """Beside the foundry: a bell that cracked in its first winter, and the sand it came out of. It lies on two timbers, its mouth to the street, and one can put a hand into the crack."""
    T = thing('v_bellm_mould'); g = T.g; r = .60; rot = (78, 0, 0); at = (.12, .66, .30)
    def split(m, open_=1.):                                                   # the wall of the bell parts at one side, widest at the lip
        V, F, U = m; V = V.copy(); a = np.arctan2(V[:, 0], V[:, 2]); n = len(np.unique(np.round(V[:, 1], 4))); k = len(V) // n
        for j in range(n):
            for i in range(k): q = V[j * k + i]; R_ = math.hypot(q[0], q[2]); gap = .16 * max(0., 1 - q[1] / (1.15 * r)) ** 1.3 * open_; t = 2.35 + gap + (TAU - 2 * gap) * i / (k - 1) + .035 * (1 if i in (0, k - 1) else 0) * math.sin(j * 2.7); V[j * k + i] = (math.sin(t) * R_, q[1], math.cos(t) * R_)
        return V, F, U
    T.add(split(lathe([(r, 0), (r * .985, .07 * r), (r * .84, .30 * r), (r * .72, .58 * r), (r * .62, 1.02 * r), (r * .58, 1.36 * r), (r * .40, 1.52 * r), (.001, 1.56 * r)], 16)), T.st('bronze#574a2c'), at=at, rot=rot); V, F, U = split(lathe([(r * .92, .0), (r * .76, .34 * r), (r * .58, .72 * r), (r * .52, 1.3 * r), (.001, 1.4 * r)], 16), .8); T.add((V, F[:, ::-1], U), T.st('pit'), at=at, rot=rot); T.add(lathe([(r * .92, .0), (r * 1.0, .0)], 16), T.st('bronze#8a7040'), at=at, rot=rot)
    [T.add(plank((-.62, .07, z), (.86, .07, z), .20, .16, g, (0, 1, 0)), T.st('beam' + OAK)) for z in (.12, -.38)]; [T.add(cube((x, .14, -.02), (.12, .13, .40), g, .0, .02), T.st('oak' + GREY)) for x in (-.36, .60)]; T.add(lathe([(.34, 0), (.42, .30), (.40, .46), (.33, .42), (.001, .40)], 11), T.st('daub#5a4438'), at=(-1.05, -.02, .15)); T.add(tube([(-1.05, .36, .15), (-1.05, .40, .15)], .33, 11), T.st('glow#ff8a34')); T.add(tube([(-1.5, .42, .6), (-.8, .52, .0)], .025, 5), T.st('iron')); pillow(T, (.12, 1.13, .16), (.12, 1.06, -.42), .30, .13, .05, 5); heap(T, (.95, -.05, -.15), .6, .22, 8, 3); return T
@make
def v_bellm_tongues():
    """A trestle of tongues, each with a ticket on it that says whose."""
    T = thing('v_bellm_tongues'); g = T.g; [[T.add(plank((x, -.05, z), (x, 1.5, z * .15), .09, .08, g), T.st(OLD)) for z in (-.42, .42)] for x in (-1.05, 1.05)]; T.add(tube([(-1.25, 1.5, 0), (1.25, 1.5, 0)], .055, 6), T.st('beam' + OAK))
    for i in range(7): x = -.9 + i * .30; l = (.8, .55, 1.05, .7, .95, .5, .75)[i]; clapper(T, (x, 1.47, 0), l, (.10, .075, .13, .09, .12, .07, .10)[i], 'iron' if i % 3 else 'rust', 5); T.add(plank((x + .06, 1.40 - l * .3, .05), (x + .06, 1.28 - l * .3, .05), .07, .006, g), T.st('paper'))
    heap(T, (-.9, -.05, 0), .6, .24, 8, 2); return T
@make
def v_bellm_dips():
    """Candles, dipped and hung from an iron ring, a wheel of them over the vat."""
    T = thing('v_bellm_dips', 512); g = T.g; pole(T, (0, -.1, 0), (0, 1.98, 0), .07, .06, 'beam' + OAK, 7); [T.add(plank((math.cos(a) * .80, 1.80, math.sin(a) * .80), (-math.cos(a) * .80, 1.80, -math.sin(a) * .80), .06, .05, g, (0, 1, 0)), T.st('oak' + GREY)) for a in (.3, 1.35, 2.4)]; [T.add(tube([(math.cos(a) * R, 1.755, math.sin(a) * R) for a in np.linspace(0, TAU, 19)], .013, 5, cap=False), T.st('iron')) for R in (.74, .50)]
    for i in range(12): a = .3 + i * TAU / 12; r = .74 if i % 2 else .50; x, z = math.cos(a) * r, math.sin(a) * r; l = g.uniform(.30, .42); T.add(tube([(x, 1.775, z), (x + .022, 1.75, z), (x + .012, 1.715, z), (x, 1.70, z)], .006, 4), T.st('iron')); T.add(tube([(x, 1.705, z), (x, 1.615, z)], .006, 4), T.st('rope#8a7a5c')); T.add(tube([(x, 1.63, z), (x, 1.60, z), (x, 1.60 - l * .55, z), (x, 1.60 - l, z), (x, 1.57 - l, z)], [.012, .030, .036, .044, .020], 7), T.st('wax#7c6e52' if i % 4 else 'wax#5e2a22'))
    c = A3(0, .06, .64); T.add(lathe([(.36, 0), (.44, .12), (.44, .52), (.41, .55), (.39, .50)], 14), T.st('copper#3e3a34'), at=c); n = 14; V = np.array([(0, .505, 0)] + [(math.sin(a) * R, .505 + h, math.cos(a) * R) for R, h in ((.20, .006), (.36, -.004), (.40, .012)) for a in np.arange(n) * TAU / n]); F = np.array([(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [f for k in range(2) for i in range(n) for f in ((1 + k * n + i, 1 + k * n + n + i, 1 + k * n + (i + 1) % n), (1 + k * n + (i + 1) % n, 1 + k * n + n + i, 1 + k * n + n + (i + 1) % n))]); T.add((V + c, F, V[:, [0, 2]]), T.st('wax#5a2620'))
    for a, l in ((.2, .30), (.9, .16), (1.7, .36), (2.9, .20), (4.4, .28), (5.5, .14)): d = A3(math.sin(a), 0, math.cos(a)); T.add(tube([c + d * .37 + (0, .515, 0), c + d * .425 + (0, .555, 0), c + d * .450 + (0, .50, 0), c + d * .452 + (0, .52 - l, 0), c + d * .445 + (0, .50 - l, 0)], [.018, .024, .022, .030, .008], 6), T.st('wax#6a2e26'))
    T.add(tube([c - (0, .08, 0), c + (0, .05, 0)], [.30, .26], 9), T.st('glow#ff8a34')); [T.add(cube((-.75 + i * .1, .0, -.35), (.3, .22, .2), g, rot=(0, 20 * i, 0)), T.st('wax#7c6e52')) for i in range(2)]; heap(T, (.7, -.05, -.3), .5, .2, 8, 3); return T
@make
def v_bellm_heap():
    """What has come off a roof, with the shovel that was looking for it, and somebody's hat. It came down in lumps, and the lumps lie on it."""
    T = thing('v_bellm_heap', 512); g = T.g; heap(T, (0, 0, 0), 1.05, .82, 14, 6); heap(T, (.62, 0, .30), .72, .46, 11, 4); [T.add(put(lump((R, R * .7, R * .85), g, rough=.22, sub=1), (math.cos(a) * r, h, math.sin(a) * r), (0, a * 60, 0)), T.st(SNOW)) for a, r, h, R in ((.3, 1.15, .06, .17), (1.2, 1.05, .10, .13), (2.0, 1.12, .05, .19), (4.1, .95, .10, .14), (1.6, .62, .46, .20), (2.6, .50, .52, .17), (.7, .72, .34, .14), (5.2, .60, .40, .16))]
    a, b = A3(-.30, .42, .62), A3(-.58, 1.72, .74); d = unit(b - a); T.add(tube([a, b], .024, 6), T.st('oak' + GREY)); T.add(tube([b - (.09, 0, -.02), b + (.09, .02, -.02)], .022, 5), T.st('oak' + GREY)); T.add(plank(a - d * .12, a + d * .26, .30, .035, g, (0, .2, 1)), T.st('oak#6a5c46')); T.add(plank(a - d * .12, a - d * .07, .305, .042, g, (0, .2, 1)), T.st('iron')); n = 18; T.add(lathe([(.21, .0), (.19, .022), (.115, .030), (.110, .13), (.07, .155), (.001, .15)], n), T.st(RED), at=(.18, .80, .22), rot=(16, 0, -14)); T.add(tube([(math.sin(q) * .117, .045, math.cos(q) * .117) for q in np.linspace(0, TAU, n)], .008, 4, cap=False), T.st('hide#2a2018'), at=(.18, .80, .22), rot=(16, 0, -14)); return T
@make
def v_bellm_ropes():
    """Rope by the metre: coils on a trestle, a measuring stick, and one empty hook."""
    T = thing('v_bellm_ropes'); g = T.g; [pole(T, (x, -.1, 0), (x, 1.75, 0), .065, .055, 'beam' + OAK, 6) for x in (-.95, .95)]; T.add(tube([(-1.15, 1.68, 0), (1.15, 1.70, 0)], .05, 6), T.st('beam' + OAK))
    for i, (x, r, c) in enumerate(((-.68, .30, 'rope#8a7a5c'), (-.22, .26, 'rope#6e6048'), (.66, .32, 'rope#9a8a68'))): [T.add(tube([(x + .04 * k - .06, 1.66 - r * 1.25 + math.sin(a) * r * 1.25, .06 + math.cos(a) * r * .55 * (1 if k % 2 else .85)) for a in np.linspace(0, TAU, 11)], .032, 4, cap=False), T.st(c)) for k in range(4)]; T.add(tube([(x - .1, 1.62, .08), (x + .12, 1.62, .08)], .06, 5), T.st(c))
    T.add(tube([(.22, 1.66, 0), (.22, 1.45, .02), (.25, 1.38, .08), (.22, 1.42, .13)], .018, 4), T.st('iron')); T.add(plank((-1.1, .06, .35), (1.1, .06, .35), .10, .04, g, (0, 1, 0)), T.st('oak#8a7c62')); [T.add(plank((x, .085, .31), (x, .085, .39), .02, .01, g, (0, 1, 0)), T.st('paint#26211e')) for x in np.linspace(-1, 1, 9)]; heap(T, (.95, -.05, 0), .5, .22, 8, 2); return T
@make
def v_bellm_ladder():
    """The roof shoveller's ladder. It is always against the wrong house. It leans on an eave at two metres sixty and ends two rungs above it."""
    T = thing('v_bellm_ladder', 256); g = T.g; [T.add(tube([(x, -.05, .78), (x * .94, 1.6, .26), (x * .86, 3.2, -.26)], .038, 6), T.st('oak' + GREY)) for x in (-.24, .24)]; [T.add(tube([(-.25, y, .765 - y * .325), (.25, y, .765 - y * .325)], .022, 5), T.st('oak#6a5c46')) for y in np.arange(.30, 3.1, .34)]; return T
@make
def v_bellm_ears():
    """What the whole town wears: two pads of felt and the band that holds them. 0 is the middle of the head at the height of the ears; src/lands/bellmourn/only.js puts a pair on everybody and gives it its colour."""
    T = thing('v_bellm_ears', 128); g = T.g; st = T.st('wool#c8c0b2')
    for e in (-1, 1): V, F, U = lathe([(.001, -.034), (.046, -.030), (.060, -.008), (.058, .014), (.040, .030), (.001, .034)], 9); T.add((np.stack([V[:, 1] * e + e * .092, V[:, 0], V[:, 2]], 1), F if e > 0 else F[:, ::-1], U), st)
    T.add(tube([(math.sin(a) * .106, math.cos(a) * .150 + .010, -.004) for a in np.linspace(-1.5, 1.5, 11)], .012, 5), T.st('wool#8c8272')); return T
@make
def v_bellm_shovel():
    """Anders's shovel: one piece of ash with an iron edge. It stands in the snow by itself, and he on it. 0 is the ground."""
    T = thing('v_bellm_shovel', 256); g = T.g; T.add(tube([(0, .30, 0), (.006, .80, .0), (0, 1.16, 0)], .019, 7), T.st('oak' + GREY)); T.add(tube([(-.075, 1.17, 0), (.075, 1.17, 0)], .019, 6), T.st('oak' + GREY)); P = [(-.13, .02), (-.05, .0), (.05, .0), (.13, .02), (.145, .34), (.07, .42), (-.07, .42), (-.145, .34)]; T.add(cut(np.array(P), .028), T.st('oak#6a5c46')); T.add(plank((-.135, .02, 0), (.135, .02, 0), .07, .034, g, (0, 0, 1)), T.st('iron')); heap(T, (0, -.02, .02), .24, .12, 9, 3); return T
@make
def v_bellm_crook():
    """Gudrun's crook, with a wooden bell on it. It is for the goats; mostly she leans. 0 is the ground."""
    T = thing('v_bellm_crook', 256); P = [(0, -.02, 0), (.008, .6, 0), (-.006, 1.2, 0), (0, 1.52, 0)] + [(.085 - math.cos(a) * .085, 1.56 + math.sin(a) * .10, 0) for a in np.linspace(.2, math.pi + .7, 7)]; T.add(tube(P, [.017] * 4 + [.016, .015, .014, .013, .012, .011, .010], 7), T.st('oak#6a5640')); T.add(tube([(0, 1.44, 0), (0, 1.50, 0)], .024, 7), T.st('hide#3a2c22')); T.add(tube([(.018, 1.46, .02), (.034, 1.40, .03), (.034, 1.36, .03)], .004, 4), T.st('rope')); T.add(cut(np.array([(-.030, -.05), (-.022, .05), (.022, .05), (.030, -.05)]), .045), T.st('oak#8a7450'), at=(.034, 1.31, .03)); heap(T, (0, -.02, 0), .12, .05, 7, 3); return T
# ------------------------------------------------------------------------------------------------ what one walks on: painted by quickground.py (bellmourn), not by Blender
from quickground import ground
ground('bellsnow', 'snow', '#76808c #9aa2ac #6c6a68 #5a5856', seed=11, under='rock', shows=0, drift=.28, prints=.0, crust=.55)                         # where everybody goes
ground('belldeep', 'snow', '#707b8a #a0a8b2 #5e6064 #4c4e54', seed=12, under='rock', shows=0, drift=.42, prints=.0, crust=.65)                        # where nobody goes
ground('bellway', 'cobble', '#5c626a #403e40 #524c48 #868e98', seed=13, big=17, round=.8, rows=.35, mossy=.62, lost=.10)                                # cobbles, and the snow that has been trodden in between them
