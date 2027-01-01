"""The Abandoned Barracks: what the garrison was housed in, what it was kept in order with, and what it has done with the time. (atelier.py has the words, flesh.py and wear.py the bodies.)
Everything here is straight, numbered, whitewashed once a year, and edged with hoar frost (land=('hoar', how much))."""
from atelier import *
from folk import joints
from flesh import *
from wear import *
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
FROST = ('hoar', .16); Z = np.array([0, 0, 1.]); INK = (.050, .052, .062); RED = (.16, .030, .024)


# ------------------------------------------------------------------------------------------------ words of this land
def box(T, c, s, stuff, j=.0, rot=(0, 0, 0), tip=0., bone=None):
    """A squared block with its corners knocked. tip: how much narrower its top is."""
    g = T.g; V = np.array([(x, y, z) for y in (-.5, .5) for z in (-.5, .5) for x in (-.5, .5)], float); V[4:, [0, 2]] *= 1 - tip; V = V * np.array(s, float) + g.normal(0, 1, (8, 3)) * j; F = [(0, 1, 4), (1, 5, 4), (3, 2, 7), (2, 6, 7), (2, 0, 6), (0, 4, 6), (1, 3, 5), (3, 7, 5), (4, 5, 6), (5, 7, 6), (1, 0, 3), (0, 2, 3)]
    return T.add((V @ turn(rot).T + np.array(c, float), np.array(F)[:, ::-1], None), stuff, bone=bone)
def lap(T, x0, x1, y0, y1, z, step=.29, stuff='barr_lime', t=.034, tar=0, gone=(), n=1):
    """Weatherboards: each lies on the one below it. tar: how many from the bottom are tarred; gone: which have come off, and how far (number, from, to)."""
    g = T.g; m = max(1, round((y1 - y0) / step)); w = (y1 - y0) / m
    for i in range(m):
        y = y0 + w * (i + .5); P = [(x0, x1)]
        for k, a, b in gone:
            if k == i: P = [(x0, a), (b, x1)]
        for a, b in P:
            if b - a > .12: T.add((clap if (a, b) == (x0, x1) or b - a > 1.4 else board)((a, y + g.normal(0, .004), z + .012), (b, y + g.normal(0, .006), z + .012), w * 1.16, t, g, n=(0, .16, n), warp=.005, ragged=.0 if (a, b) == (x0, x1) else .05), 'barr_tar' if i < tar else stuff)
def clap(a, b, w, t, g, n=(0, .16, 1), warp=.005, ragged=0.):
    """board() for a wall: its face, its lower edge and its ends. Nobody sees the back of a weatherboard, and it is a third of the wall."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; n = unit(n); s = unit(np.cross(n, d)); n = np.cross(d, s); m = max(2, int(L / 1.5)); ph = g.uniform(0, 6); V, U = [], []; e = g.uniform(0, 1, 2) * ragged
    for i in range(m + 1):
        for x, f in ((-.5, -1), (-.5, 1), (.5, 1), (.5, -1)): y = e[0] + (L - e[0] - e[1]) * i / m; V.append(a + d * y + s * x * w + n * (f * t / 2 + math.sin(y * 2.2 + ph) * warp + warp * 2 * x * math.sin(ph))); U.append((y, x * w + ph + (f - 1) * .02))
    V = np.array(V); F = grid(None, 3, m); z = m * 4; F = np.vstack([F, [(0, 1, 2), (0, 2, 3), (z, z + 2, z + 1), (z, z + 3, z + 2)]]); q = F[2]; F = F if np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]]) @ n > 0 else F[:, ::-1]; F[-4:] = F[-4:] if np.cross(V[F[-4, 1]] - V[F[-4, 0]], V[F[-4, 2]] - V[F[-4, 0]]) @ d < 0 else F[-4:, ::-1]; return V, F, np.array(U)
def slates(T, x0, x1, y0, z0, y1, z1, rows=5, w=.30, gone=.05, t=.016, stuff='barr_slate'):
    """A pent of slate from its eave (y0, z0) up to (y1, z1): every row lies on the one below, one in twenty has gone."""
    g = T.g; n = round((x1 - x0) / w); w = (x1 - x0) / n; a, b = np.array([0, y0, z0]), np.array([0, y1, z1]); d = b - a; L = np.linalg.norm(d); d = d / L; up = unit(np.cross(d, [1., 0, 0])); up = up if up[1] > 0 else -up; h = L / rows; V, F, U, o = [], [], [], 0
    for r in range(rows):
        for i in range(n + r % 2):
            if g.uniform() < gone: continue
            c = x0 + (i + (.5 if r % 2 == 0 else 0)) * w; l, rr = max(x0, c - w * .49), min(x1, c + w * .49)
            if rr - l < .05: continue
            p = a + d * (h * r - .02 + g.normal(0, .007)) + up * .030; q = a + d * h * (r + 1.45) + up * .004; e = np.array([1., 0, 0]); s = g.normal(0, .010); v = [p + e * (l + .008), p + e * (rr - .008) + d * s, q + e * (rr - .008), q + e * (l + .008)]; v += [x - up * t for x in v]; V += v; F += [(o + i_, o + j_, o + k_) for i_, j_, k_ in ((0, 1, 2), (0, 2, 3), (4, 5, 1), (4, 1, 0), (5, 6, 2), (5, 2, 1), (7, 4, 0), (7, 0, 3))]; u = g.uniform(0, 3); U += [(l + u, 0), (rr + u, 0), (rr + u, h), (l + u, h)] * 2; o += 8
    V, F = np.array(V), np.array(F); c = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if c @ up > 0 else F[:, ::-1]; return T.add((V, F, np.array(U)), stuff)
def icicles(T, a, b, n=12, l=.30, r=.020, stuff='barr_ice'):
    """What the eaves have wept."""
    g = T.g; a, b = np.array(a, float), np.array(b, float)
    for x in np.sort(g.uniform(0, 1, n)): p = a + (b - a) * x; L = l * g.uniform(.25, 1.2) ** 1.4; k = r * (.6 + L / l * .5); T.add(tube([p + UP * .02, p - UP * L * .42, p - UP * L], [k, k * .68, .001], 4, False), stuff)
DRY, WET = (.105, .040, .026), (.150, .018, .014)
def gore(T, p, k=1., runs=3, L=.30, n=(0, 0, 1), down=(0, -1, 0), spat=7, wet=.42):
    """Blood on something that stands: a core that has gone dark, a brown rim round it, thin runs that end in a drop, and what flew. n: the way the surface looks."""
    g = T.g; p = np.array(p, float); n, down = unit(n), unit(down); s = unit(np.cross(n, down)); q = lambda a, b: p + s * a + down * b; T.spot(p, .070 * k, DRY, .62, .8, q(g.normal(0, .02) * k, .05 * k)); T.spot(q(.010 * k, .012 * k), .046 * k, WET, .92, wet, q(-.012 * k, .040 * k)); T.spot(q(.038 * k * g.choice((-1, 1)), -.012 * k), .030 * k, WET, .88, wet)
    for _ in range(runs): x = g.uniform(-.055, .055) * k; l = L * g.uniform(.45, 1.1); m = q(x + g.normal(0, .010) * k, l * .5); e = q(x + g.normal(0, .014) * k, l); T.spot(q(x, 0), .0125 * max(.7, k), WET, .86, wet, m); T.spot(m, .0095 * max(.7, k), WET, .82, wet, e); T.spot(e, .0145 * max(.7, k), WET, .9, wet)
    for _ in range(spat): a = g.uniform(0, TAU); r = g.uniform(.09, .24) * k; T.spot(q(math.cos(a) * r, math.sin(a) * r), g.uniform(.007, .017) * k ** .5, WET, .85, wet)
def bow_(cx, cy, rx, ry, a0, a1, n=5): a = np.radians(np.linspace(a0, a1, n + 1)); return [(cx + rx * math.cos(t), cy + ry * math.sin(t)) for t in a]
# army stencil: round letters cut out of a tin, so that each has its bridges. Every stroke is a line of points in a box one wide and one high
SEG = {'0': [bow_(.5, .5, .48, .5, 104, 256, 7), bow_(.5, .5, .48, .5, -76, 76, 7)], '1': [[(.20, .76), (.52, .98)], [(.56, .90), (.56, .10)], [(.28, .02), (.84, .02)]], '2': [bow_(.48, .72, .44, .28, 168, -28, 6) + [(.52, .34)], [(.40, .22), (.10, .03)], [(.24, .02), (.96, .02)]], '3': [bow_(.45, .75, .44, .25, 150, -62, 6), bow_(.45, .27, .49, .27, 62, -150, 7)], '4': [[(.62, .98), (.06, .34)], [(.10, .27), (.58, .27)], [(.72, .98), (.72, .38)], [(.72, .18), (.72, .02)], [(.86, .27), (.98, .27)]], '5': [[(.20, .98), (.92, .98)], [(.16, .90), (.12, .58)], bow_(.44, .32, .50, .30, 112, -142, 7)], '6': [bow_(.86, .34, .80, .64, 96, 172, 4), bow_(.50, .29, .44, .29, 168, 280, 5), bow_(.50, .29, .44, .29, -58, 140, 6)], '7': [[(.06, .98), (.96, .98)], [(.90, .86), (.58, .44), (.42, .02)]],
    '8': [bow_(.5, .75, .38, .24, 106, 254, 5), bow_(.5, .75, .38, .24, -74, 74, 5), bow_(.5, .26, .47, .26, 106, 254, 5), bow_(.5, .26, .47, .26, -74, 74, 5)], '9': [bow_(.14, .66, .80, .64, -84, -8, 4), bow_(.50, .71, .44, .29, -12, 100, 5), bow_(.50, .71, .44, .29, 122, 320, 6)], '-': [[(.15, .5), (.85, .5)]],
    'L': [[(.10, .98), (.10, .02)], [(.10, .02), (.90, .02)]], 'C': [bow_(.56, .5, .50, .5, 48, 312, 8)], 'D': [[(.10, .98), (.10, .02)], bow_(.10, .5, .84, .48, -90, 90, 7)], 'M': [[(.02, .02), (.12, .98)], [(.12, .98), (.50, .20)], [(.50, .20), (.88, .98)], [(.88, .98), (.98, .02)]],
    'X': [[(.04, .98), (.96, .02)], [(.96, .98), (.04, .02)]], 'V': [[(.02, .98), (.50, .02)], [(.98, .98), (.50, .02)]], 'I': [[(.18, .98), (.18, .02)]]}
class Roman(dict):
    """This garrison cuts its number with a knife; nobody in this world writes the other kind. ROMAN.get('17') is XVII, '3-31' is III-XXXI."""
    def get(s, k, other=None):
        import re
        def cut(m):
            n, o = int(m[0]), ''
            for v, l in ((1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')):
                while n >= v: o += l; n -= v
            return o or 'I'
        return re.sub(r'[0-9]+', cut, k)
ROMAN = Roman()
def number(T, s, at, h=.6, col=INK, r=None, x=(1, 0, 0), y=(0, 1, 0), k=.93, sewn=None):
    """A stencil and a brush. at: the middle; x, y: which way the writing runs, which way is up. Paint is thin where the brush began and runs where it stopped. sewn: in stitches this long, across the line."""
    was = len(s); s = ROMAN.get(s, s); x, y = unit(x), unit(y); long_ = sum(.56 * (.36 if c == 'I' else 1) for c in s) + .17 * (len(s) - 1); room = (.86 * was + .10) * 1.18 if was > 1 or len(s) > 2 else long_; h *= min(1., room / long_); w = h * .56; gap = h * .17; r = r or h * .072; wide = [w * (.36 if c == 'I' else 1) for c in s]; at_x = np.r_[0, np.cumsum(np.array(wide) + gap)]; L = at_x[-1] - gap; g = np.random.default_rng(len(T.spots) + 5)
    for i, ch in enumerate(s):
        o = np.array(at, float) + x * (at_x[i] - L / 2) - y * h / 2; p = lambda q: o + x * q[0] * w + y * q[1] * h
        for S in SEG.get(ch, ()):
            if sewn:
                for a, b in zip(S[:-1], S[1:]):
                    a, b = p(a), p(b); l = np.linalg.norm(b - a); d = (b - a) / l; e = unit(np.cross(np.cross(x, y), d))
                    for t in np.arange(sewn * .3, l, sewn * .62): c = a + d * t; T.spot(c - e * sewn * .5 + d * sewn * .2, r * .42, col, .95, .9, c + e * sewn * .5 - d * sewn * .2)
                continue
            for a, b in zip(S[:-1], S[1:]): T.spot(p(a), r, col, k * g.uniform(.86, 1.), .92, p(b))
            q = min(S, key=lambda q: q[1])
            if h > .2 and g.uniform() < .4: c = p(q) + x * g.uniform(-.3, .3) * r; T.spot(c, r * .34, col, k * .8, .9, c - y * h * g.uniform(.10, .22))
def plinth(T, x0, x1, y1, z, d, n=6, stuff='barr_stone'):
    g = T.g; e = np.linspace(x0, x1, n + 1); e[1:-1] += g.normal(0, .05, n - 1)
    for a, b in zip(e[:-1], e[1:]): box(T, ((a + b) / 2, y1 / 2 - .02, z), (b - a - .012, y1 + .04 + g.normal(0, .012), d + g.normal(0, .012)), stuff, .008)
def lantern(T, c, k=1., pane='barr_pane', post=None):
    """Four panes, a lid, a ring; a man's whole duty is that it does not go out."""
    c = np.array(c, float); box(T, c + UP * -.17 * k, (.26 * k, .035 * k, .26 * k), 'barr_iron'); box(T, c, (.175 * k, .30 * k, .175 * k), pane, tip=-.18)
    for x in (-1, 1):
        for z in (-1, 1): T.add(tube([c + np.array([x * .100, -.16, z * .100]) * k, c + np.array([x * .122, .16, z * .122]) * k], .013 * k, 4), 'barr_iron')
    for y in (-.02,): [T.add(tube([c + np.array([a, y, b]) * k, c + np.array([a2, y, b2]) * k], .007 * k, 4), 'barr_iron') for a, b, a2, b2 in ((-.112, .112, .112, .112), (-.112, -.112, .112, -.112), (.112, -.112, .112, .112), (-.112, -.112, -.112, .112))]
    V, F, U = lathe([(.19, .15), (.175, .175), (.07, .27), (.05, .29), (.055, .34), (.001, .36)], 4); T.add((V @ turn((0, 45, 0)).T * k + c, F, U), 'barr_iron'); a = np.linspace(0, TAU, 11); T.add(tube(np.column_stack([np.cos(a) * .05, .40 + np.sin(a) * .05, a * 0]) * k + c, .009 * k, 5, False), 'barr_iron')
def button(T, p, n=(0, 0, 1), r=.014): p, n = np.array(p, float), unit(n); c = tube([p - n * .004, p + n * .012], [r, .001], 5, False); return T.add(c, 'barr_brass')
def trooper(T, k=1., seed=1, coat='barr_quilt', legs='barr_hose', head=dict(mouth=.6, gaunt=.8, eyes=.0), drop=1.42, tris=(1100, 900, 500, 260), hang=0., lean=0., hands=True, boots=True, cap=False, stuff='pallor', number_=None, bend=None, skirt=.50, belts=True, brass=None, cell=.0068):
    """One of the garrison as a thing among things: at attention, arms down his sides. bend(at): what has been done to his joints. Gives back the numbers of his parts, for again()."""
    n0, s0 = len(T.P), len(T.spots); at = joints(1.80, 1., 1.02, 1., drop, lean)
    for q in 'LR': at['foot' + q] = at['foot' + q] * [.55, 1, 1]; at['shin' + q] = at['shin' + q] * [.78, 1, 1]
    if hang: at['head'] = at['neck'] + unit([hang, .62, .55]) * .13; [at.__setitem__('foot' + q, at['foot' + q] + np.array([0, -.03, .03])) for q in 'LR']
    if bend: bend(at)
    lift = 1.80 / 1.9 * 1.56 - at['neck'][1] if bend else 0.; [at.__setitem__(b, at[b] + UP * lift) for b in at]          # flesh.man takes his size from how high his neck is: whoever sits or rides is made standing-high and put down afterwards
    from barr_wear import garb, bare                                        # the regiment's tailor (that book reads this one first)
    m = len(T.P); man(T, at, gaunt=.75, head=head, hands=dict(curl=.35) if hands else None, feet=None, tris=tris[0], stuff=stuff, seed=seed, cell=cell, claws=.0); coat and bare(T, seen(at), m)
    if tris[2]: garb(T, at, legs, legs=(.108, .085, .078), seed=seed + 1, tris=tris[2], cell=.009, folds=.014)
    else: [T.add(tube([at['shin' + q], (at['shin' + q] + at['foot' + q]) / 2, at['foot' + q]], [.080, .080, .078], 7, False), legs) for q in 'LR']          # under a skirt that comes down to his boots
    v, f = garb(T, at, coat, trunk=(.036, .050, .062), arms=(.082, .072, .062), seed=seed + 2, tris=tris[1], cell=.009, folds=.014, extra=lambda C, q: [C.on('hips'), C.path([q(0, 1.05, .01), q(0, .80, .01), q(0, .62, .02)], [.165, .185, .205], .04) if 0 else C.cap(q(0, 1.02, .0), q(0, skirt + .06, .01), .148, .186, .05) if skirt else None])
    if skirt and coat:                                                      # it falls straight, in folds, and ends in an edge
        hy, Hy = at['hips'][1] - (.98 - skirt) * .93, at['hips'][1]; hx = at['hips'][[0, 2]]
        for p in (T.P[-1],):
            for V in [p['V']] + ([p['fine'][0]] if p.get('fine') is not None else []) + ([p['full'][0]] if 'full' in p else []):
                m = (V[:, 1] < Hy) & (np.abs(V[:, 0] - hx[0]) < .225); t = np.clip((Hy - V[m, 1]) / (Hy - hy), 0, 1); a = np.arctan2(V[m, 0] - hx[0], V[m, 2] - hx[1]); wd = 1 + t * (.06 + .055 * np.sin(a * 7 + seed)); V[m, 0] = hx[0] + (V[m, 0] - hx[0]) * wd; V[m, 2] = hx[1] + (V[m, 2] - hx[1]) * wd * (1 + .16 * t); V[m, 1] = np.maximum(V[m, 1], hy + .012 * np.sin(a * 5))
        v = T.P[-1]['V']
    if coat:
        c, u = at['neck'], unit(at['head'] - at['neck']); c = c - u * .035; T.add(tube([c - u * .010 + Z * .008, c + u * .022 + Z * .006, c + u * .058 + Z * .004], [.076, .070, .067], 9, False), legs)
        if belts: ask = on(v, f); F0 = at['neck'][1] / 1.56; [band(T, v, f, [np.array([s * .115, 1.50 * F0, .16 + at['chest'][2]]), np.array([s * .075, 1.38 * F0, .24 + at['chest'][2]]), np.array([.0, 1.24 * F0, .24 + at['chest'][2]]), np.array([-s * .070, 1.12 * F0, .24 + at['spine'][2]]), np.array([-s * .130, 1.00 * F0, .20 + at['spine'][2]])], w=.050, t=.010, stuff='barr_leather', off=.024, k=2) for s in (1,)]
    if boots:
        for q in 'LR': m = len(T.P); up = UP * (at['foot' + q][1] - .095) if bend else UP * 0; shoe(T, {b: v - up for b, v in at.items()}, q, tris=tris[3], tall=.26, r=.066); move(T, m, len(T.P), up)
    if lift: move(T, n0, len(T.P), UP * -lift); T.spots[s0:] = [[*(np.array(z[:3]) - UP * lift), *(np.array(z[3:6]) - UP * lift), *z[6:]] for z in T.spots[s0:]]; [at.__setitem__(b, at[b] - UP * lift) for b in at]
    return n0, len(T.P), at
def seen(at):
    """For bare(): what is left of somebody in a greatcoat, however he sits: his head, his neck, his hands."""
    k = at['neck'][1] / 1.56; n, u = at['neck'], unit(at['head'] - at['neck'])
    def f(V):
        m = ((V - n) @ u > -.012 * k) & (np.linalg.norm(V - at['head'] - u * .05 * k, axis=1) < .26 * k)
        for q in 'LR': h = at['hand' + q]; d = unit(h - at['fore' + q]); m |= ((V - h) @ d > -.07 * k) & (np.linalg.norm(V - h - d * .08 * k, axis=1) < .19 * k)
        return m
    return f
def move(T, a, b, at=(0, 0, 0), rot=(0, 0, 0), about=(0, 0, 0)):
    """Takes parts from where they were made to where they belong."""
    R = turn(rot); c = np.array(about, float)
    for i in range(a, b):
        q = T.P[i]; q['V'] = (q['V'] - c) @ R.T + c + np.array(at, float)
        if q.get('fine') is not None: q['fine'] = ((q['fine'][0] - c) @ R.T + c + np.array(at, float), q['fine'][1] @ R.T)
        if 'full' in q: q['full'] = ((q['full'][0] - c) @ R.T + c + np.array(at, float), q['full'][1])
    return R


# ------------------------------------------------------------------------------------------------ walls and piers
def footrime(T, x0, x1, y, z, h=.30):
    """Rime on the lowest hand's breadths of the paint, thick at the bottom and gone in tongues at the top."""
    g = T.g
    for x in np.arange(x0 + .06, x1, .13): l = h * g.uniform(.15, 1.) ** 1.5; r = g.uniform(.05, .09); T.spot((x + g.normal(0, .03), y - .02, z), r, (.44, .46, .50), .62, .92, (x + g.normal(0, .04), y + l - r, z))
def drift(T, x0, x1, z, n=3):
    """What the wind has put down in the lee of a wall."""
    g = T.g; L = (x1 - x0) / n; m, _ = meld([lump((L * g.uniform(.42, .58), g.uniform(.045, .085), g.uniform(.12, .22)), g, (x0 + L * (i + .5) + g.normal(0, .1), .02, z + g.normal(0, .03)), .25, 2) for i in range(n)], .04, 1, 110); T.add(m, 'barr_snow')
def house(T, W=4.62, eave=3.72, top=4.86, base=.52, no='', gone=(), tar=3, x=(None, None), slate=.05, ice=16):
    """One bay of the long barracks: stone foot, tarred dado, whitewashed boards, an eave of slate. x: the opening that is left free, from and to."""
    h = W / 2; plinth(T, -h, h, base, -.02, .40); box(T, (0, (base + eave) / 2, -.17), (W - .04, eave - base, .16), 'pit')
    if x[0] is None: lap(T, -h, h, base, eave, .02, tar=tar, gone=gone)
    else: lap(T, -h, x[0], base, eave, .02, tar=tar); lap(T, x[1], h, base, eave, .02, tar=tar)
    for q in (-1, 1): T.beam((q * (h - .07), base - .02, .05), (q * (h - .07), eave + .04, .05), .15, .13, 'barr_lime', bow=.002, nick=.005)
    T.beam((-h, eave + .04, .06), (h, eave + .04, .06), .15, .16, 'barr_deal', bow=.002, nick=.006)
    for i in range(5): a = -h + .30 + i * (W - .6) / 4; T.beam((a, eave - .06, .62), (a, eave + .62, -.05), .085, .11, 'barr_deal', bow=.0, nick=.005, seg=.8); T.beam((a, eave - .44, .06), (a, eave - .02, .44), .07, .08, 'barr_deal', bow=0, nick=.004, seg=.9)
    slates(T, -h, h, eave + .02, .68, top, -.12, 6, gone=slate); T.beam((-h, top + .03, -.14), (h, top + .03, -.14), .17, .13, 'barr_slate', bow=0, nick=.006); box(T, (0, (eave + top) / 2, -.26), (W, top - eave + .1, .10), 'barr_lime'); T.add(tube([(-h, eave - .03, .705), (h, eave - .03, .705)], .055, 7, shape=lambda a, i: 1), 'barr_iron'); icicles(T, (-h + .05, eave - .06, .71), (h - .05, eave - .06, .71), ice, .42, .021)
    if no: number(T, no, (0, 2.55, .06), .72)
    for a, b in ((-h, h),) if x[0] is None else ((-h, x[0]), (x[1], h)): footrime(T, a, b, base, .05)
    if x[0] is None: drift(T, -h, h, .24)
@make
def v_barr_wall():
    """One bay of the long barracks. They are numbered so that nobody can say he did not know where he belonged."""
    T = Thing('v_barr_wall', 501, sat=.95, light=1.55, blood=.10, land=FROST, S=1024, out=1024, scale=1.7); g = T.g; house(T, no='17', gone=((7, 1.1, 1.75), (4, -1.9, -1.45)))
    T.add(tube([(-1.62, 3.68, .70), (-1.62, 3.52, .50), (-1.62, 3.30, .12), (-1.62, .30, .11)], .050, 7), 'barr_iron'); [T.coil((-1.62, y, .11), UP, .056, 1, .012, stuff='barr_iron') for y in (3.1, 2.0, .9)]; m, f = meld([lump((.15, .30, .10), g, (-1.62, .12, .22), .15, 2), lump((.26, .10, .22), g, (-1.60, .03, .32), .15, 2), lump((.08, .5, .06), g, (-1.62, .5, .17), .1, 2)], .03, 2, 260, None, lambda V, N: .01 * nz(V, 14, 3)); T.add(m, 'barr_ice', fine=f)          # what ran out of the pipe on the last night it was above freezing
    gore(T, (1.35, 1.66, .06), 1.5, 4, .75)
    T.add(tube([(1.30, 1.72, .02), (1.30, 1.70, .16), (1.30, 1.78, .18)], .014, 5), 'barr_iron'); return T
@make
def v_barr_wall_window():
    """A window of the quarters. The candle is regulation. So is whoever stands behind it."""
    T = Thing('v_barr_wall_window', 502, sat=.95, light=1.55, blood=.06, land=FROST, S=1024, out=1024, scale=1.7, glow=((1., .52, .15), .42, 1.15)); g = T.g; w, a, b = .62, 1.28, 3.12; house(T, x=(-w - .10, w + .10)); lap(T, -w - .1, w + .1, .52, a - .08, .02, tar=3); lap(T, -w - .1, w + .1, b + .10, 3.72, .02)
    box(T, (0, (a + b) / 2, -.055), (w * 2 + .06, b - a + .06, .03), 'barr_pane')
    for x in (-w - .06, w + .06): T.beam((x, a - .10, .06), (x, b + .10, .06), .12, .12, 'barr_lime', bow=0, nick=.004)
    T.beam((-w - .16, b + .08, .08), (w + .16, b + .08, .08), .13, .13, 'barr_lime', bow=0, nick=.004); T.beam((-w - .20, a - .08, .13), (w + .20, a - .08, .13), .09, .26, 'barr_lime', bow=0, nick=.004); T.beam((-w, (a + b) / 2, .03), (w, (a + b) / 2, .03), .07, .07, 'barr_lime', bow=0, nick=.003)
    for x in (-w / 3, w / 3): T.add(board((x, a, .005), (x, b, .005), .040, .03, g, Z, 0, 0), 'barr_lime')
    for y in (a + (b - a) * .25, a + (b - a) * .75): T.add(board((-w, y, .005), (w, y, .005), .040, .03, g, Z, 0, 0), 'barr_lime')
    # him: an iron pot, a head, two shoulders, exactly in the middle
    n = lathe([(.30, 0), (.30, .55), (.24, .68), (.09, .74), (.075, .80), (.105, .86), (.11, .95), (.10, .985), (.190, .975), (.185, .995), (.112, 1.03), (.090, 1.12), (.050, 1.16), (.001, 1.17)], 12); T.add((n[0] * [1, 1, .06] + np.array([.03, a, -.020]), n[1], n[2]), 'barr_ink')
    for x, y, r in ((-w, a, .24), (w, a, .20), (-w, b, .16), (w, b, .22), (-w, 2.2, .10), (w, 1.9, .13)): T.spot((x, y, -.04), r, (.60, .68, .78), .92, .9)
    for q in (-1, 1):                                                       # shutters, regimental, their numbers on them
        c = q * (w + .52); T.add(board((c - .19, a - .06, .085), (c - .19, b + .06, .085), .36, .035, g, Z, 0, .003), 'barr_door'); T.add(board((c + .19, a - .06, .085), (c + .19, b + .06, .085), .36, .035, g, Z, 0, .003), 'barr_door'); [T.add(board((c - .37, y, .115), (c + .37, y, .115), .12, .03, g, Z, 0, 0), 'barr_door') for y in (a + .2, b - .2)]; [box(T, (c - q * .36, y, .135), (.30, .04, .02), 'barr_iron') for y in (a + .2, b - .2)]; number(T, '4' if q > 0 else '0', (c, 2.2, .11), .42, (.58, .59, .60))
    icicles(T, (-w - .1, a - .12, .25), (w + .1, a - .12, .25), 8, .22, .014); m, _ = meld([lump((w * .9, .05, .10), g, (0, a - .03, .17), .2, 2)], .025, 2, 120); T.add(m, 'barr_snow'); return T
@make
def v_barr_wall_door():
    """Company door. The bar is on the outside."""
    T = Thing('v_barr_wall_door', 503, sat=.95, light=1.50, blood=.22, land=FROST, S=1024, out=1024, scale=1.7, glow=((1., .52, .15), .42, 1.6)); g = T.g; w, b = 1.10, 3.02; house(T, x=(-w - .14, w + .14), ice=12); lap(T, -w - .14, w + .14, b + .16, 3.72, .02); box(T, (0, 1.6, .0), (w * 2, 3.0, .02), 'pit')
    for q in (-1, 1):
        T.beam((q * (w + .10), .0, .08), (q * (w + .10), b + .10, .08), .19, .17, 'barr_deal', bow=0, nick=.006)
        for i in range(4): x = q * (.14 + i * .265); T.add(board((x, .10, .03), (x, b, .03), .258, .05, g, Z, .01, .003), 'barr_door')
        for y in (.55, 1.55, 2.62): T.beam((q * .05, y, .085), (q * (w - .02), y, .085), .17, .05, 'barr_door', bow=0, nick=.004)
        T.beam((q * .12, .64, .080), (q * (w - .10), 1.46, .080), .13, .04, 'barr_door', bow=0, nick=.004); T.beam((q * .12, 1.66, .080), (q * (w - .10), 2.52, .080), .13, .04, 'barr_door', bow=0, nick=.004)
        for y in (.75, 2.42): box(T, (q * (w - .32), y, .13), (.62, .075, .022), 'barr_iron', .004); T.add(lump((.05, .06, .05), g, (q * (w - .02), y, .13), .05, 1), 'barr_iron')
        T.beam((q * .55, 1.18, .10), (q * .55, 1.40, .10), .10, .16, 'barr_iron', bow=0, nick=.003)
        for y in (1.02, 1.72): gore(T, (q * g.uniform(.25, .7), y, .07), .75, 3, .35)       # they have knocked
    T.beam((-w - .22, b + .10, .10), (w + .22, b + .10, .10), .22, .20, 'barr_deal', bow=0, nick=.006); T.beam((-1.02, 1.30, .185), (1.05, 1.27, .185), .15, .10, 'barr_deal', bow=.004, nick=.008); box(T, (0, .05, .42), (2.7, .14, .72), 'barr_stone', .01); box(T, (0, -.02, .78), (3.0, .14, .5), 'barr_stone', .01)
    box(T, (0, b + .38, .075), (.78, .34, .025), 'barr_brass', .003); number(T, '3', (0, b + .38, .10), .24, INK); T.add(tube([(1.62, 2.72, .05), (1.62, 2.78, .30), (1.62, 2.70, .44)], .018, 6), 'barr_iron'); T.add(tube([(1.62, 2.45, .05), (1.62, 2.72, .28)], .013, 5), 'barr_iron'); lantern(T, (1.62, 2.27, .44), .95); number(T, '30', (-1.72, 2.35, .06), .40); return T
def washed(T, y, w, h, at=(0, 0), ph=0., stuff='barr_wash', j=.004):
    """A course of a pier with its whitewash drawn round it like a sleeve: laid on each side for itself the picture would meet its own mirror at every corner."""
    q = w / 2; C = [(-q, q), (q, q), (q, -q), (-q, -q), (-q, q)]; V, U = [], []
    for y_ in (y, y + h):
        for i, (a, b) in enumerate(C): V.append((a + at[0], y_, b + at[1])); U.append((i * w + ph, -y_ + ph * .7))
    V = np.array(V) + T.g.normal(0, 1, (10, 3)) * j; V[[4, 9]] = V[[0, 5]]; F = np.array([(i, i + 1, i + 6) for i in range(4)] + [(i, i + 6, i + 5) for i in range(4)]); return T.add((V, F, np.array(U)), stuff)
def damp(T, y0, y1, w, n=(9, 5)):
    """Wet comes up from the foot and down from under the roof, brown and grey, and takes the paint with it. No two sides the same."""
    g = T.g; WETS = ((.185, .165, .145), (.215, .198, .178), (.165, .150, .135))
    for a in range(4):
        d = turn((0, 90 * a, 0)); more = g.uniform(.5, 1.4)
        for k in range(int(n[0] * more)): x = g.uniform(-.5, .5) * w; h = g.exponential(.20); T.spot(d @ np.array([x, y0 + h * .5, w / 2]), g.uniform(.05, .13), WETS[k % 3], g.uniform(.45, .80), .75, d @ np.array([x + g.normal(0, .05), y0 + h * g.uniform(.6, 1.6), w / 2]))
        for k in range(int(n[1] * more)): x = g.uniform(-.5, .5) * w; h = g.exponential(.22); T.spot(d @ np.array([x, y1, w / 2]), g.uniform(.035, .09), WETS[(k + 1) % 3], g.uniform(.40, .70), .75, d @ np.array([x + g.normal(0, .02), y1 - .1 - h, w / 2]))
@make
def v_barr_post():
    """The pier between two bays: dressed stone, forty coats of whitewash, a cap of slate."""
    T = Thing('v_barr_post', 504, sat=.9, light=1.50, blood=.10, land=FROST, scale=1.7, out=1024); g = T.g; box(T, (0, .22, 0), (1.16, .52, 1.16), 'barr_stone', .012); box(T, (0, .54, 0), (1.06, .14, 1.06), 'barr_stone', .008, tip=.10); y = .60
    y0 = y
    for i in range(6): h = .66 + g.normal(0, .02); washed(T, y, .90, h - .006, ph=i * .02); y += h
    damp(T, y0, y, .90)
    box(T, (0, y + .05, 0), (1.04, .12, 1.04), 'barr_stone', .008); box(T, (0, y + .16, 0), (1.18, .11, 1.18), 'barr_stone', .010); y += .22
    for r in range(4):
        n = len(T.P); slates(T, -.60 + 0, .60, y, .62, y + .70, .06, 4, w=.24, gone=.03) if r == 0 else T.again(a0, a1, rot=(0, 90 * r, 0)); a0, a1 = (n, len(T.P)) if r == 0 else (a0, a1)
    box(T, (0, y + .34, 0), (1.05, .66, 1.05), 'barr_slate', tip=.86); box(T, (0, y + .74, 0), (.22, .10, .22), 'barr_stone', .004); T.add(lump(.11, g, (0, y + .87, 0), .02, 2), 'barr_stone')
    for q in (0, 1): d = np.array([math.sin(q * 1.5708), 0, math.cos(q * 1.5708)]); s = np.array([d[2], 0, -d[0]]); c = d * .47 + UP * 3.35; T.add(tube([c + s * .20 + UP * .24, c + s * .05 + UP * .06, c - s * .05 - UP * .06, c - s * .20 - UP * .24], .026, 5), 'barr_iron'); T.add(tube([c - s * .20 + UP * .24, c + s * .20 - UP * .24], .026, 5), 'barr_iron'); T.add(lump(.055, g, c + d * .02, .05, 1), 'barr_iron')
    a = np.linspace(0, TAU, 13); T.add(tube(np.column_stack([np.cos(a) * .10, 1.50 + np.sin(a) * .10, .49 + a * 0]), .014, 5, False), 'barr_iron'); T.add(tube([(0, 1.62, .42), (0, 1.60, .50)], .02, 5), 'barr_iron'); number(T, '9', (0, 2.45, .46), .46); icicles(T, (-.55, y - .02, .60), (.55, y - .02, .60), 7, .30, .018); icicles(T, (.60, y - .02, -.55), (.60, y - .02, .55), 6, .26, .018); return T
@make
def v_barr_post_flue():
    """The chimney of the guardroom. There is no smoke; there has been no smoke."""
    T = Thing('v_barr_post_flue', 505, sat=.85, light=1.10, blood=.06, land=FROST, scale=1.7, out=1024); g = T.g; box(T, (0, .25, 0), (1.18, .58, 1.12), 'barr_stone', .014); y = .52
    for w, d, h in ((1.02, .94, .62), (1.00, .92, .62), (.99, .91, .62)): box(T, (0, y + h / 2, 0), (w, h - .008, d), 'barr_brick', .010); y += h
    box(T, (0, y + .16, 0), (1.0, .34, .92), 'barr_brick', .008, tip=.22); y += .32
    for i in range(4): h = .60; box(T, (g.normal(0, .006), y + h / 2, 0), (.76, h - .008, .70), 'barr_brick', .008); y += h
    for w in (.86, .96, .88): box(T, (0, y + .045, 0), (w, .095, w * .93), 'barr_brick', .006); y += .09
    for x in (-.19, .19): V, F, U = lathe([(.13, 0), (.145, .06), (.115, .12), (.105, .42), (.135, .46), (.135, .52), (.10, .52), (.09, .30)], 10); T.add((V + [x, y, 0], F, U), 'barr_brick'); T.add(lump((.09, .02, .09), g, (x, y + .36, 0), .1, 1), 'pit')
    [T.beam((-.41, yy, .37), (.41, yy, .37), .06, .03, 'barr_iron', bow=0, nick=.002) or T.beam((.40, yy, -.37), (.40, yy, .37), .06, .03, 'barr_iron', bow=0, nick=.002) for yy in (3.3, 4.5)]
    T.beam((-.30, 1.55, .47), (.30, 1.55, .47), .20, .05, 'barr_stone', bow=0); box(T, (0, 1.05, .45), (.46, .72, .06), 'barr_iron', .004); box(T, (.12, 1.05, .485), (.05, .10, .04), 'barr_brass', .002); icicles(T, (-.42, y - .27, .42), (.42, y - .27, .42), 6, .36, .02); m, f = meld([lump((.42, .09, .38), g, (0, y + .02, 0), .2, 2)], .035, 2, 160); T.add(m, 'barr_snow'); return T
@make
def v_barr_post_broken():
    """A pier that a recruit was ordered to straighten."""
    T = Thing('v_barr_post_broken', 506, sat=.9, light=1.45, blood=.25, land=FROST, scale=1.7, out=256); g = T.g; box(T, (0, .22, 0), (1.16, .52, 1.16), 'barr_stone', .014); box(T, (0, .54, 0), (1.06, .14, 1.06), 'barr_stone', .010, tip=.10); y = .60
    for i in range(3): h = .64; washed(T, y, .88, h - .014, g.normal(0, .02, 2), i * .02, j=.010 + i * .012); y += h
    damp(T, .60, y, .88, (12, 0))
    m, f = meld([lump((.40, .22, .36), g, (-.05, y - .02, -.05), .35, 3, 3), lump((.20, .22, .20), g, (-.18, y + .16, -.12), .35, 2, 3)], .035, 1, 420, None, lambda V, N: .02 * nz(V, 12, 3)); T.add(m, 'barr_stone', fine=f)
    for x, z, s, r in ((.72, .50, .46, 25), (-.62, .80, .36, 60), (.30, .98, .28, 10), (.98, -.10, .32, 40)): box(T, (x, s * .36, z), (s * 1.25, s * .8, s), 'barr_wash' if s > .3 else 'barr_stone', .03, (g.normal(0, 14), r, g.normal(0, 16)))
    number(T, '1', (0, 1.6, .46), .5); gore(T, (.2, 1.15, .45), 1.6, 4, .7); return T
@make
def v_barr_chimney():
    """The roofs of the lower garrison, seen from above. Nobody has lit a fire there since the order came to wait."""
    T = Thing('v_barr_chimney', 507, sat=.8, light=.95, blood=.0, land=('hoar', .30), scale=2.4, keeps=(.5, .25), out=256); g = T.g; box(T, (0, 2.0, 0), (2.7, 4.0, 1.8), 'barr_lime', .02); y = 4.0
    for q in (0, 1): n = len(T.P); slates(T, -1.5, 1.5, y - .1, 1.12, y + 1.0, .0, 6, w=.26, gone=.06) if q == 0 else T.again(a0, a1, rot=(0, 180, 0)); a0, a1 = (n, len(T.P)) if q == 0 else (a0, a1)
    V = np.array([(-1.42, y - .1, 1.0), (-1.42, y - .1, -1.0), (-1.42, y + .92, 0), (1.42, y - .1, 1.0), (1.42, y - .1, -1.0), (1.42, y + .92, 0)]); T.add((V, np.array([(0, 2, 1), (3, 4, 5), (0, 3, 2), (3, 5, 2), (1, 2, 4), (4, 2, 5)]), None), 'barr_lime'); T.beam((-1.5, y + 1.02, 0), (1.5, y + 1.02, 0), .16, .12, 'barr_slate', bow=0)
    for x, h in ((-.95, 1.6), (.8, 2.2)): box(T, (x, y + h / 2, .1), (.62, h + .6, .50), 'barr_brick', .012); box(T, (x, y + h + .32, .1), (.76, .12, .64), 'barr_brick', .008); [T.add(tube([(x + s, y + h + .36, .1), (x + s, y + h + .80, .1)], [.11, .09], 8, False), 'barr_brick') for s in (-.15, .15)]; m, _ = meld([lump((.36, .08, .30), g, (x, y + h + .38, .1), .2, 2)], .04, 2, 60); T.add(m, 'barr_snow')
    for x in (-.7, .7): box(T, (x, 3.0, .905), (.50, .80, .02), 'barr_ink'); [box(T, (x + a, 3.0 + b, .95), (w, h, .12), 'barr_deal') for a, b, w, h in ((-.29, 0, .08, .92), (.29, 0, .08, .92), (0, .43, .5, .08), (0, -.44, .66, .09))]
    box(T, (.70, 3.0, .965), (.48, .76, .05), 'barr_door'); [box(T, (.70, y_, 1.0), (.50, .07, .03), 'barr_iron') for y_ in (2.78, 3.22)]; box(T, (-.70, 3.0, .93), (.04, .8, .04), 'barr_deal'); box(T, (-.70, 3.05, .93), (.5, .04, .04), 'barr_deal')
    return T


# ------------------------------------------------------------------------------------------------ light, and the colours
@make
def v_barr_lantern():
    """A sentry's post: the lantern, the number, the hook for his orders."""
    T = Thing('v_barr_lantern', 510, sat=.95, light=1.15, blood=.08, land=FROST, glow=((1., .52, .15), .42, 1.7)); g = T.g; box(T, (0, .10, 0), (.62, .34, .62), 'barr_stone', .014, tip=.12); T.beam((0, .05, 0), (0, 2.96, 0), .17, .17, 'barr_deal', bow=.002, nick=.006); T.beam((0, 2.72, 0), (.72, 2.76, 0), .10, .11, 'barr_deal', bow=0, nick=.005, up=Z); T.beam((.04, 2.16, 0), (.52, 2.70, 0), .075, .08, 'barr_deal', bow=0, nick=.004, up=Z); box(T, (0, 3.00, 0), (.27, .08, .27), 'barr_slate', .005, tip=.3)
    T.add(tube([(.60, 2.72, 0), (.60, 2.62, 0), (.60, 2.565, .0)], .012, 5), 'barr_iron'); lantern(T, (.60, 2.15, 0), 1.05)
    for y in (1.0, 2.3): box(T, (0, y, 0), (.195, .05, .195), 'barr_iron', .003)
    T.add(board((-.17, 1.62, .105), (.17, 1.62, .105), .36, .025, g, Z, 0, 0), 'barr_lime'); number(T, '7', (0, 1.62, .12), .24); T.add(tube([(0, 1.36, .08), (0, 1.34, .16), (0, 1.38, .18)], .010, 5), 'barr_iron'); T.add(board((.00, 1.35, .165), (.01, 1.12, .150), .16, .006, g, Z, .02, .004), 'barr_paper'); T.add(board((-.01, 1.35, .158), (-.03, 1.09, .140), .17, .006, g, Z, .02, .004), 'barr_paper'); icicles(T, (.08, 2.68, .05), (.66, 2.71, .05), 5, .20, .012); m, _ = meld([lump((.34, .06, .05), g, (.40, 2.825, 0), .2, 2), lump((.14, .05, .14), g, (0, 3.05, 0), .2, 2)], .02, 2, 120); T.add(m, 'barr_snow'); return T
@make
def v_barr_colours():
    """The regiment's colours: thirty-one skins, each with the number it answered to, sewn as a flag is sewn; and under them, on the yard, at one pace's distance, those who asked when they could go home."""
    T = Thing('v_barr_colours', 511, sat=.92, light=1.22, blood=.40, land=('hoar', .12), S=1024, out=1024, scale=2.2, keeps=(.55, .28)); g = T.g
    for i, (w, h) in enumerate(((2.7, .30), (2.0, .30), (1.35, .34))):
        y = i * .30; s = w / 2
        for a in range(4): d = turn((0, 90 * a, 0)); c = d @ np.array([.25 * s, y + h / 2 - .02, s * .62]); box(T, c, (s * 1.5, h, s * .74), 'barr_stone', .014, (0, 90 * a, 0))
    T.add(tube([(0, .6, 0), (0, 3.2, 0), (0, 6.0, 0), (0, 9.15, 0)], [.17, .155, .125, .075], 10), 'barr_lime')
    for y, r in ((1.0, .185), (1.3, .182), (3.2, .165), (6.05, .135), (6.45, .13), (8.95, .085)): T.add(tube([(0, y - .05, 0), (0, y + .05, 0)], r, 10), 'barr_iron')
    T.add(lump((.15, .15, .15), g, (0, 9.28, 0), .0, 2), 'barr_brass'); T.add(tube([(0, 9.38, 0), (0, 9.62, 0)], [.03, .004], 6), 'barr_brass')
    # the yard, and who hangs from it
    yard = 5.95; T.beam((-2.75, yard, .06), (2.75, yard, .06), .17, .17, 'barr_deal', bow=.0, nick=.008)
    for q in (-1, 1): T.add(tube([(q * .12, 7.1, .05), (q * 2.35, yard + .08, .06)], .018, 5), 'barr_iron'); T.beam((q * .10, yard - .85, .06), (q * .85, yard - .08, .06), .10, .10, 'barr_deal', bow=0, nick=.006)
    X = (-2.35, -1.25, 1.25, 2.35)
    for j, (no_, sd, hg, hd) in enumerate((('6', 21, .35, dict(mouth=.7, gaunt=.9, eyes=0)), ('11', 27, -.42, dict(mouth=1., gaunt=.6, eyes=0, nose=.4)))):
        s0 = len(T.spots); a, b, at = trooper(T, seed=sd, hang=hg, tris=(760, 540, 210, 84), head=hd, brass=(1.40, 1.12), cell=.0074); top = at['neck'][1] + .05; T.coil((0, top, .01), UP, .075, 2, .016, n=7); T.rope([(.05, top + .02, -.05), (.03, top + .3, -.02), (0, top + 1.0, 0)], .016, k=1, n=4); T.add(board((-.15, 1.18, .235), (.15, 1.18, .235), .20, .018, g, Z, 0, 0), 'barr_lime'); [T.add(tube([(q * .13, 1.27, .22), (q * .06, top - .04, .10)], .006, 3, False), 'rope') for q in (-1, 1)]; c = len(T.P); number(T, no_, (0, 1.18, .25), .14, r=.014); gore(T, at['head'] + [0, -.07, .10], .7, 3, .30)
        d = np.array([X[j], yard - .08 - (top + 1.0), .06]); move(T, a, c, d); T.spots[s0:] = [[*(np.array(s[:3]) + d), *(np.array(s[3:6]) + d), *s[6:]] for s in T.spots[s0:]]; T.again(a, c, (X[j + 2] - X[j], 0, 0), (0, (-9, 11)[j], 0), about=(X[j], 0, .06))
    # the flag: skins of all sizes, sewn as they came off, stiff with frost, in the shape the last wind gave it
    x0, y0, WW, HH = .15, 8.88, 3.75, 2.45; F_ = lambda u, v: np.array([x0 + u * (1 - .012 * v), y0 - v - .034 * max(u, 0) ** 1.7 - .03 * math.sin(u * 2.6) * v, .05 + (.10 + .12 * u) * math.sin(u * 2.45 + v * .5) + .05 * v * math.cos(u * 3.4)]); face_ = lambda u, v: unit(np.cross(F_(u + .05, v) - F_(u - .05, v), F_(u, v - .05) - F_(u, v + .05)))
    grid_ = {}; ends = [3.75, 3.62, 3.70, 3.35, 2.55]; cols = [0, .46, 1.12, 1.62, 2.34, 2.90, 3.75]; rows = [0, .52, 1.16, 1.72, 2.45]
    for j, v in enumerate(rows):
        for i, u in enumerate(cols): grid_[i, j] = np.array([min(u + (g.normal(0, .075) if 0 < i < 6 else 0), ends[j]), v + (g.normal(0, .075) if 0 < j < 4 else 0) + (.10 * math.sin(u * 5.1) if j == 4 else 0)])
    n = 0; no_ = ('3', '17', '9', '204', '88', '61', '12', '305', '40', '7', '112', '56', '93', '5', '270', '31', '64', '18', '77', '20', '146', '2', '39')
    for j in range(4):
        for i in range(6):
            a, b, c, e = grid_[i, j], grid_[i + 1, j], grid_[i + 1, j + 1], grid_[i, j + 1]
            if abs(b[0] - a[0]) < .06 or (i, j) in ((4, 3), (5, 3)): continue
            m = 4; lift = .010 * ((i + 2 * j) % 3) - .010; bow = g.normal(0, .035, 4); P, U = [], []
            for y in range(m + 1):
                for x in range(m + 1):
                    s_, t_ = x / m, y / m; q = (a * (1 - s_) + b * s_) * (1 - t_) + (e * (1 - s_) + c * s_) * t_; q = q + np.array([bow[0] * math.sin(t_ * 3.14) * (1 - s_) + bow[1] * math.sin(t_ * 3.14) * s_, bow[2] * math.sin(s_ * 3.14) * (1 - t_) + bow[3] * math.sin(s_ * 3.14) * t_]) * (0 < i or s_ > 0); q = np.array([q[0] * 1.0, q[1]]) + (np.array([s_, t_]) - .5) * .035; P.append(F_(*q) + face_(*q) * lift + g.normal(0, .003, 3)); U.append((q[0], q[1]))
            f = grid(None, m, m)
            if j == 3 or (j == 2 and i == 5): f = f[[k for k in range(len(f)) if not (k % (m * m) >= m * (m - 1) and g.uniform() < .34)]]       # torn at the fly and at the foot
            T.add(cloth(np.array(P), f, np.array(U), .010), ('pallor', 'flesh', 'hide', 'pallor', 'flesh', 'pallor', 'hide', 'flesh', 'pallor')[(i * 4 + j * 7 + i * j) % 9]); mid = (a + b + c + e) / 4; d = .05; p = F_(*mid); dx = unit(F_(mid[0] + d, mid[1]) - F_(mid[0] - d, mid[1])); dy = -unit(F_(mid[0], mid[1] + d) - F_(mid[0], mid[1] - d)); h = min(.30, .9 * abs(e[1] - a[1]) * .55); number(T, no_[n % len(no_)], p, h * (.8 if len(no_[n % len(no_)]) > 2 else 1), (.040, .052, .105), .021, dx, dy, .96); T.spot(F_(*(a * .7 + c * .3)), .10, (.30, .15, .12), .4, .8); n += 1
    for j in range(5):                                                      # the thread
        for i in range(7):
            for (di, dj) in ((1, 0), (0, 1)):
                if (i + di, j + dj) not in grid_ or (di and j in (0, 4)) or (dj and i in (0, 6)) or (j == 3 and di and i > 3) or (j == 3 and dj and i > 4): continue
                a, b = grid_[i, j], grid_[i + di, j + dj]; L = np.linalg.norm(b - a); w = np.array([b[1] - a[1], a[0] - b[0]]) / (L + 1e-6) * .045
                for t in np.arange(.06, L, .125): q = a + (b - a) * (t + g.normal(0, .015)) / max(L, .01); e1, e2 = q - w + (b - a) * .10 / max(L, .2) * .2, q + w; T.spot(F_(*e1), .010, (.060, .042, .034), .9, .9, F_(*e2)); T.spot(F_(*q), .020, (.26, .10, .075), .5, .8, F_(*(q + (b - a) / max(L, .01) * .12)))
    def arm(u, v, d, L, stuff):                                              # one was sewn in with his sleeves on
        p = F_(u, v); d = unit(d); s = unit(np.cross(d, Z)); T.add(tube([p - d * .05, p + d * L * .30 + Z * .02, p + d * L * .62 - Z * .02, p + d * L], [.062, .046, .036, .024], 7, flat=.22), stuff); [T.add(tube([p + d * L * .96 + s * k_ * .010, p + d * (L + .07) + s * k_ * .020, p + d * (L + .115 - abs(k_) * .012) + s * k_ * .026 + Z * g.normal(0, .012)], [.0095, .0085, .004], 4), stuff) for k_ in (-1.5, -.5, .5, 1.5)]; T.add(tube([p + d * L * .90 + s * .02, p + d * L * 1.02 + s * .055], [.011, .006], 4), stuff)
    for u, v, d, L, st in ((.35, 2.42, (-.10, -1, 0), .52, 'flesh'), (.98, 2.50, (.12, -1, 0), .56, 'flesh'), (1.62, 2.38, (.05, -1, 0), .40, 'pallor'), (2.22, 2.40, (.25, -1, 0), .46, 'pallor'), (3.70, .30, (1, -.30, .1), .50, 'flesh'), (3.60, 1.10, (1, -.55, 0), .44, 'pallor')): arm(u, v, d, L, st)
    p = F_(1.36, .84); fn = face_(1.36, .84); s_ = 1 if fn[2] > 0 else -1; fn = fn * s_; dx = unit(F_(1.46, .84) - F_(1.26, .84)); dy = np.cross(fn, dx) * s_; dy = dy if dy[1] > 0 else -dy          # and one with his face
    fc, _ = meld([lump((.105, .145, .028), g, (0, 0, 0), .05, 3), lump((.024, .050, .030), g, (0, .005, .022), .05, 2), lump((.095, .018, .022), g, (0, .050, .016), .1, 2)], .012, 2, 260); R_ = np.array([dx, dy, fn]); T.add((np.asarray(fc[0]) @ R_ + p + fn * .012, fc[1], None), 'flesh')
    for x, y, r in ((-.042, .022, .020), (.042, .022, .020), (-.012, -.075, .020), (.014, -.080, .022)): T.spot(p + dx * x + dy * y + fn * .03, r, (.030, .016, .016), 1, .9)
    T.rope([(.10, 8.98, .0), (.16, 8.88, .05), (.15, 7.6, .06), (.14, 6.42, .05)], .016, k=1); T.rope([(-.06, 9.0, .06), (-.17, 5.0, .10), (-.18, 1.35, .14)], .013, k=1); T.coil((-.17, 1.5, .12), UP, .05, 4, .013)
    box(T, (0, 1.12, .52), (.86, .50, .04), 'barr_brass', .003, (-14, 0, 0)); number(T, '31', (0, 1.12, .55), .26, INK); [gore(T, (x_, .93, .30), 1.3, 0, .1, (0, 1, 0), (.2, 0, 1), 9) for x_ in (-.35, .3)]; [icicles(T, (q * 2.7, yard - .07, .06), (q * .3, yard - .07, .06), 8, .34, .017) for q in (-1, 1)]; return T
