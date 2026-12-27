"""What quickplace.py builds from: a Thing that knows its stuffs by a word and a colour ('oak#4a3a2c'), and the few shapes walls and furniture are put together from. quickplace.py has the table of words; nobody needs to read this to use it."""
from atelier import *
import zlib, sys
A3 = lambda *p: np.array(p, float)
rgb = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4))
# a stuff by its word: picture (P2, TEX, OWN, LAID: whose shelf it lies on; none: plain colour), metres to a tile, roughness, metal, its colour when nobody says another, and how much it lies in folds
OF = dict(
    granite=('TEX:granite_1', 1.2, .90, 0, '#5a5e5f'), limestone=('TEX:limestone_1', 1.3, .90, 0, '#8c8470'), stone=('TEX:granite_1', .9, .86, 0, '#6a665c'), sandstone=('LAID:cliff', 2.4, .92, 0, '#9a7c50'), rock=('P2:granite_cliff', 2.2, .88, 0, '#565a58'), basalt=('TEX:basalt_1', 1.2, .82, 0, '#38363a'), slate=('OWN:slate', .9, .60, 0, '#3e444c'), obsidian=('P2:obsidian', 1.6, .16, 0, '#2a2634'),
    brick=('GAME:ph_soot_brick', 1.7, .92, 0, '#5c4436'), oldbrick=('LAID:bellwall', 2.6, .92, 0, '#5a4638'), ashlar=('P2:curtain_granite', 2.4, .86, 0, '#5a5e64'), marble=('P2:oxblood_marble', 2.2, .34, 0, '#a8a49a'), rubble=('TEX:rubble', 2.6, .90, 0, '#6e6654'), glaze=('P2:fishscale_slate', 1.1, .30, 0, '#3a6a68'), tilework=('LAID:mosaic', 1.8, .40, 0, '#6a6258'),
    plaster=('P2:sooty_plaster', 2.6, .92, 0, '#8a8270'), daub=('GAME:ph_daub', 1.6, .94, 0, '#74604a'), lime=('OWN:lime', 1.3, .92, 0, '#a8a498'), mud=('TEX:dirt_2', 1.2, .90, 0, '#4a3c2e'), sand=('LAID:sand', 2.4, .95, 0, '#a88c5c'), salt=('TEX:snow_1', 1.5, .72, 0, '#b8b0a4'), ash=('P2:ash_dust', 1.4, .97, 0, '#6a6664'), snow=('TEX:snow_1', 2.0, .82, 0, '#a8b4c2'), frost=('TEX:frost_1', 1.4, .60, 0, '#8ca4b8'), ice=('P2:obsidian', 1.7, .15, 0, '#6f9cb8'), coal=('P2:obsidian', .7, .60, 0, '#1c1a1c'),
    oak=('P2:oak_planks', 1.1, .88, 0, '#5a4a38'), beam=('P2:adzed_beam', 1.1, .88, 0, '#5c4632'), board=('P2:tar_boards', 1.3, .84, 0, '#5a5650'), char=('P2:char_planks', 1.4, .86, 0, '#2c2c2e'), panel=('P2:black_panelling', 1.6, .60, 0, '#3a2c24'), pole=('P2:oak_planks', .7, .90, 0, '#6e5c44'), bark=('TEX:bark_2', 1.1, .94, 0, '#54483a'), pinebark=('TEX:pine_bark', 1.1, .94, 0, '#6a4c3c'), root=('TEX:bark_3', .7, .92, 0, '#4e3e30'), twig=(None, 1, .92, 0, '#3c3026'), wicker=('OWN:plait', .34, .90, 0, '#7a6242'), shingle=('TEX:roof_1', 1.8, .92, 0, '#5e5248'), driftwood=('P2:adzed_beam', .9, .92, 0, '#8a8474'),
    moss=('TEX:moss_1', 1.1, .96, 0, '#4c5a30'), leaf=('TEX:leaves', .9, .74, 0, '#3e5630'), leafs=(None, 1, .80, 0, '#5a6236'), reed=(None, 1, .92, 0, '#8a7a4a'), straw=('OWN:straw', 1.2, .95, 0, '#9a8450'), thatch=('OWN:straw', 2.2, .95, 0, '#7e6c48'), grass=('P2:dead_grass', .9, .95, 0, '#6a6a3c'), weed=(None, 1, .40, 0, '#3a4a30'), fungus=('OWN:suet', .7, .62, 0, '#b8a88c'),
    iron=('P2:riveted_plate', 1.7, .56, .5, '#4a4e54'), blackiron=(None, 1, .55, .5, '#26262a'), rust=('P2:heavy_rust', .9, .84, .2, '#6a4030'), brass=('OWN:brass', .5, .46, .65, '#8a6c34'), bronze=('P2:bronze_plates', 1.5, .50, .5, '#6a5a3c'), copper=('P2:verdigris_roof', 1.5, .62, .2, '#5a8a78'), patina=('OWN:patina', 1.5, .60, .25, '#5c8272'), silver=(None, 1, .30, .85, '#a8acb4'), gold=(None, 1, .34, .85, '#b08a3c'), lead=(None, 1, .60, .4, '#4c5058'), steel=(None, 1, .38, .8, '#7c8088'),
    bone=('OWN:ivory', .7, .66, 0, '#a89a7c'), skulls=('P2:bone_wall', 1.9, .72, 0, '#8a7c60'), tooth=('OWN:ivory', .5, .36, 0, '#c0b08a'), horn=(None, 1, .46, 0, '#4a4034'), meat=('LAID:flesh', .9, .38, 0, '#7a3436'), skin=('OWN:skin', .85, .60, 0, '#9a7c68'), fat=('OWN:suet', .8, .50, 0, '#b8a070'), hide=('OWN:leather', .6, .74, 0, '#5c4030'), fur=('OWN:greatcoat', 1.0, .96, 0, '#4a4038'), feather=('OWN:feather', .30, .60, 0, '#3a3c48'), hair=('OWN:plait', .22, .80, 0, '#4c3c2c'), nail=(None, 1, .42, 0, '#a08464'),
    cloth=('OWN:linen', .8, .92, 0, '#7a7062', .5), linen=('OWN:linen', .7, .90, 0, '#a8a08c', .3), wool=('OWN:wool', .62, .95, 0, '#5a4c44', .7), canvas=('P2:hessian', .7, .94, 0, '#8c7c5e', .6), sack=('P2:hessian', .6, .95, 0, '#8a7450', .6), stripes=('P2:awning_canvas', 1.6, .92, 0, '#8a6a58', .3), brocade=('P2:thorn_brocade', .5, .82, 0, '#6a2c30', .4), silk=(None, 1, .40, 0, '#7a7488'), tapestry=('P2:tapestry_hunt', 2.9, .94, 0, '#4a4430'), war=('P2:tapestry_war', 2.9, .94, 0, '#5a3a32'), carpet=('P2:thorn_brocade', .8, .96, 0, '#5a2a2c'),
    paper=('OWN:vellum', .9, .88, 0, '#a89878'), script=('OWN:script', .62, .86, 0, '#a09070'), books=('P2:book_spines', 1.35, .78, 0, '#5a4434'), glass=('P2:leaded_glass', 1.2, .22, 0, '#4a6460'), clear=(None, 1, .10, 0, '#5c7470'), wax=('OWN:suet', .6, .42, 0, '#b8a478'), rope=('P2:hessian', .16, .95, 0, '#8a7654'), twine=(None, 1, .95, 0, '#3c3022'), coral=('OWN:rugae', .55, .70, 0, '#a8584c'), shell=('OWN:ivory', .6, .40, 0, '#a89c94'), barnacle=(None, 1, .90, 0, '#8a8878'), clay=('TEX:dirt_2', 1.3, .80, 0, '#8a5638'), pot=('OWN:suet', .9, .62, 0, '#7a4e34'), tar=(None, 1, .40, 0, '#1a181a'), water=(None, 1, .08, 0, '#1c262a'), slime=(None, 1, .20, 0, '#4a5a30'),
    pit=(None, 1, 1., 0, '#0a090a'), shade=(None, 1, .95, 0, '#17151a'), glow=(None, 1, .50, 0, '#ffb050'))
LIVELY = {'tapestry', 'war', 'books', 'stripes', 'tilework', 'glass', 'carpet', 'brocade', 'script', 'copper', 'rust', 'meat'}          # whose own colours are what one wants to see
UPRIGHT = {'oak', 'char', 'panel', 'board_'}                               # the picture's grain stands: boards want it lying
OVER = dict(salt=('#c8bfb0', .90), snow=('#c4ccd8', .84), sand=('#a88c5c', .96), soot=('#1e1c1c', .92), rust=('#5e3422', .92), blood=('#4a100c', .34), chalk=('#c0bcb0', .95), meal=('#b8a888', .97), soil=('#3a2e22', .94), leaves=('#5e4426', .90))
def lies(name, over):
    """over='salt .4': what lies on whatever looks up, and how much of it (0 to 1); a word, or '#hex .4'."""
    if not over: return {}
    w, k = (over.split() + ['.4'])[:2]
    if w in ('moss', 'frost', 'ash', 'ember', 'wax', 'dust', 'spore', 'web', 'mud'): return dict(land=(w, float(k)))
    c, ro = (w, .92) if w[0] == '#' else OVER.get(w) or exit(f'{name}: nothing lies there called {w}. There are: moss frost ash ember wax dust spore web mud ' + ' '.join(OVER) + ", or '#hex'"); return dict(land=('dust', float(k)), lies=(rgb(c), ro))
class Quick(Thing):
    """A thing that is told what it is made of by words. s.c(0), s.c(1) ...: the stuffs of its kind in their order; s.st('oak#4a3a2c'): any other."""
    def __init__(s, name, slots='', colours='', of='', seed=None, tris=900, out=384, body=0, over='', blood=.10, light=1., **more):
        n = zlib.crc32(name.encode()); super().__init__(name, (seed or n) % 99991 + 1, S=1024, out=out, true=.86, sat=1.0, blood=blood, web=74, mix={}, light=light, body=body, relief=.9, **lies(name, over)); s.r.pop('body') if not body else None; s.r['two'] = 1; global SIDES; import atelier; atelier.SIDES = 1
        s.g = np.random.default_rng((seed or n) % 2 ** 31); s.most = tris; s.d = more; s.burns, s.wick, s.reach, s.brk = None, [], None, None; w = of.split() if isinstance(of, str) else list(of); c = colours.split() if isinstance(colours, str) else list(colours); d = slots.split(); s.slots = []
        for i in range(max(len(d), len(w))):
            a = (w[i] if i < len(w) and w[i] != '.' else d[i]); b, _, h = a.partition('#'); dh = d[i].partition('#')[2] if i < len(d) and b == d[i].partition('#')[0] else ''; k = h or (c[i].lstrip('#') if i < len(c) and c[i] != '.' else '') or dh; s.slots.append((b, k))
        s.told = bool(c)
    def st(s, w, shine=None, rough=None, metal=None, tile=None):
        """'oak', 'oak#4a3a2c': gives back the name it has in this thing's own list."""
        b, _, h = w.partition('#')
        if b not in OF: raise SystemExit(f'{s.name}: no stuff called {b}. There are: ' + ' '.join(sorted(OF)))
        f = OF[b]; h = h or f[4].lstrip('#'); n = 'q_' + b + '_' + h + (f'_{shine}' if shine else '') + (f'_{rough}' if rough is not None else ''); s.r['mix'].setdefault(n, dict(pic=f[0], c=rgb(h), tile=tile or f[1], rough=f[2] if rough is None else rough, metal=f[3] if metal is None else metal, cloth=f[5] if len(f) > 5 else 0, up=b in UPRIGHT, quiet=0 if b in LIVELY else .8, shine=shine or (1. if b == 'glow' else 0))); return n
    def c(s, i, other=None):
        """The stuff in this place of the kind's list; other: one more like it, in another shade (1: as it is)."""
        b, h = s.slots[min(i, len(s.slots) - 1)]; h = h or OF[b][4].lstrip('#')
        if not s.told and other is None: other = 1 + (zlib.crc32((s.name + str(i)).encode()) % 100 / 100 - .5) * .22
        if other not in (None, 1): q = np.clip(np.array(rgb(h)) * other, 0, 1); h = ''.join(f'{int(round(v * 255)):02x}' for v in q)
        return s.st(b + '#' + h)
    def word(s, i): return s.slots[min(i, len(s.slots) - 1)][0]
    def dial(s, k, default): return s.d.get(k, default)
    def mark(s): return len(s.P)
    def shift(s, a, at=(0, 0, 0), rot=(0, 0, 0), k=1., b=None):
        """Everything added since a is put somewhere else."""
        R = turn(rot); at = np.array(at, float)
        for p in s.P[a:b]: p['V'] = (p['V'] * k) @ R.T + at; p['fine'] and p.update(fine=((p['fine'][0] * k) @ R.T + at, p['fine'][1] @ R.T))
        return s
    def lit(s, p, colour='#ffb050', power=0, flame=0, k=1.):
        """Here it gives light; flame: how high a real flame burns there (metres), 0 for a glow that is only in the paint."""
        s.burns = s.burns or [round(float(p[1]), 2), colour, power, round(float(p[0]), 2), round(float(p[2]), 2)]; flame and s.wick.append([round(float(x), 3) for x in p] + [k]) and s.r.update(high=flame); return s
    def ends(s): L = [p['V'] for p in s.P if len(p['V'])]; return np.min([v.min(0) for v in L], 0), np.max([v.max(0) for v in L], 0)
    def tris(s): return sum(len(p['F']) for p in s.P)
    def front(s):
        """Asks the wall as it stands so far: how far out is it at x, y? None where there is nothing."""
        V, F, _ = many([(p['V'], p['F'], None) for p in s.P]); T = on(V, F).tree
        def z(x, y, miss=0.): h = T.ray_cast(Vector((x, y, 4.)), Vector((0, 0, -1.)))[0]; return float(h[2]) if h else miss
        z.ask = on(V, F); return z
    def fit(s):
        """No heavier than its kind may be: the parts with most triangles give first."""
        n = s.tris()
        for _ in range(4):
            if s.tris() <= s.most: break
            over_ = s.tris() - s.most; L = sorted((p for p in s.P if len(p['F']) > (60 if _ < 2 else 30) and p['U'] is None and not p.get('like')), key=lambda p: -len(p['F'])); tot = sum(len(p['F']) for p in L)
            if not tot: break
            k = max(.45, 1 - over_ / tot * 1.05)
            for p in L: p['V'], p['F'] = thin(p['V'], p['F'], max(24, int(len(p['F']) * k)))
        return s
    def save(s, where):
        lo, hi = s.ends(); s.fit(); foot = np.concatenate([p['V'][p['V'][:, 1] < max(.5, lo[1] + .4 * (hi[1] - lo[1]))][:, [0, 2]] for p in s.P]); q = np.hypot(foot[:, 0], foot[:, 1]) if len(foot) else np.array([.5])
        s.r['says'] = dict(r=round(float(np.quantile(q, .985)), 2), h=round(float(hi[1]), 2), sort=getattr(s, 'said', None), **({'light': s.lightword} if getattr(s, 'lightword', None) else {}), **({'lamp': s.burns} if s.burns else {}), **({'wick': s.wick[:9]} if s.wick else {}), **({'high': s.r.pop('high')} if 'high' in s.r else {}), **({'brk': s.brk} if s.brk else {})); s.tris() > s.most * 1.12 and print('HEAVY', s.name, s.tris(), 'triangles, may have', s.most); return super().save(where)

    def loose(s, near=None):
        """What hangs in the air: a piece, or several that hold only on to each other, near neither the ground nor the rest."""
        near = near or .035 * s.r.get('scale', 1.) ** 2; V, F, _ = many([(p['V'], p['F'], None) for p in s.P]); own = np.concatenate([np.full(len(p['F']), i) for i, p in enumerate(s.P)]); T = on(V, F).tree; up = list(range(len(s.P)))
        def top(i):
            while up[i] != i: up[i] = up[up[i]]; i = up[i]
            return i
        for i, p in enumerate(s.P):
            f = p['F']; m = np.concatenate([p['V'], p['V'][f].mean(1)]); m = m[:: max(1, len(m) // 70)]
            for x in m:
                for _, _, j, _ in T.find_nearest_range(Vector(x), near): own[j] != i and up.__setitem__(top(int(own[j])), top(i))
        C = {}; [C.setdefault(top(i), []).append(i) for i in up]; C = {top(i): [j for j in range(len(up)) if top(j) == top(i)] for i in range(len(up))}; big = max(C, key=lambda k: sum(len(s.P[i]['F']) for i in C[k])); lo = V[:, 1].min(); return [(len(L), 'pieces', s.P[L[0]]['stuff'], 'hang in the air at', np.round(np.concatenate([s.P[i]['V'] for i in L]).mean(0), 2).tolist()) for k, L in C.items() if k != big and min(s.P[i]['V'][:, 1].min() for i in L) > lo + .12 * s.r.get('scale', 1.)]

# ------------------------------------------------------------------------------------------------ shapes
def ring(c, r, n=12): a = np.arange(n + 1) / n * TAU; return np.column_stack([np.cos(a) * r, a * 0, np.sin(a) * r]) + np.array(c, float)
def blades(P, D, g, n=30, l=.3, w=.010, seg=2, droop=.18):
    """Grass, reeds, leaves, straw: one for every place in P, along D. l: one length or one each. From five centimetres on it is a leaf: broad in the middle."""
    P = np.asarray(P, float).reshape(-1, 3); n = max(n, len(P)) if len(P) > 1 else n; P = np.broadcast_to(P, (n, 3)) if len(P) == 1 else P; n = len(P); D = unit3(np.broadcast_to(np.asarray(D, float), (n, 3)) + (g.normal(0, .3, (n, 3)) if np.ndim(D) == 1 else 0)); L = np.broadcast_to(l, (n,)) * g.uniform(.6, 1.12, n); S = unit3(np.cross(D, g.normal(0, 1, (n, 3)))); W = w * g.uniform(.7, 1.3, n); c = g.normal(0, .15, (n, 3)); leaf = w > .045; seg = 2 if leaf else seg; prof = (.12, 1., .05) if leaf else np.linspace(1, .12, seg + 1); V = []
    for i in range(seg + 1): t = i / seg; p = P + D * (L * t)[:, None] + (c - np.array([0, droop, 0])) * (L * t * t)[:, None]; k = (W * prof[i])[:, None]; V += [p - S * k, p + S * k]
    V = np.stack(V, 1).reshape(-1, 3); m = 2 * (seg + 1); F = np.array([f for i in range(seg) for a in [2 * i] for f in ((a, a + 1, a + 2), (a + 1, a + 3, a + 2))]); return V, (F[None] + np.arange(n)[:, None, None] * m).reshape(-1, 3), None
def slab(c, s_, rot=(0, 0, 0)):
    """A plain box, twelve triangles: books, tiles. c: the middle of its foot."""
    x, y, z = np.array(s_, float) / 2; V = np.array([(a * x, b * y + y, d * z) for b in (-1, 1) for a, d in ((-1, -1), (1, -1), (1, 1), (-1, 1))]); F = [(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6)] + [f for k in range(4) for a, e in [(k, (k + 1) % 4)] for f in ((a, a + 4, e), (e, a + 4, e + 4))]; return V @ turn(rot).T + np.array(c, float), np.array(F), None
def block(x0, x1, y0, y1, z0, z1, g, nick=.012, b=.03, full=False):
    """A dressed block that looks along z: its face, its knocked edges and what one sees of its sides. 18 triangles."""
    b = min(b, (x1 - x0) * .3, (y1 - y0) * .3); q = lambda i, z: [(x0 + i, y0 + i, z), (x1 - i, y0 + i, z), (x1 - i, y1 - i, z), (x0 + i, y1 - i, z)]; V = np.array(q(b, z1) + q(0, z1 - b * .8) + q(0, z0)); V[:8] += g.normal(0, nick, (8, 3)); F = [(0, 1, 2), (0, 2, 3)]
    for i in (0, 4):
        for k in range(4): a, c = i + k, i + (k + 1) % 4; F += [(a + 4, c + 4, c), (a + 4, c, a)]
    if full: F += [(8, 10, 9), (8, 11, 10)]
    return V, np.array(F), None
def cube(c, s_, g, nick=.010, b=.02, rot=(0, 0, 0)):
    """A box with its edges off, all six sides: c the middle of its foot, s_ its three measures. 44 triangles."""
    x, y, z = np.array(s_, float) / 2; b = min(b, x * .5, y * .5, z * .5); P = []
    for h, i in ((-y, b), (-y + b, 0), (y - b, 0), (y, b)): P += [(-x + i, h, -z + i), (x - i, h, -z + i), (x - i, h, z - i), (-x + i, h, z - i)]
    V = np.array(P) + g.normal(0, nick, (16, 3)); F = [(0, 1, 2), (0, 2, 3), (12, 14, 13), (12, 15, 14)]
    for i in (0, 4, 8):
        for k in range(4): a, e = i + k, i + (k + 1) % 4; F += [(a, a + 4, e), (e, a + 4, e + 4)]
    return (V + (0, y, 0)) @ turn(rot).T + np.array(c, float), np.array(F), None
def sheet(f, x0, x1, y0, y1, nu, nv, back=-.22, top=None, sides=True):
    """A face of a wall: z = f(points), with its two ends and its top closed. top(x): how high it goes there."""
    X = np.linspace(x0, x1, nu + 1); Y = np.linspace(0, 1, nv + 1); X = np.r_[X[0], X, X[-1]] if sides else X; Y = np.r_[Y, 1.] if sides else Y; m, n = len(X), len(Y); gx, gy = np.meshgrid(X, Y); t = np.full_like(gx, y1) if top is None else np.array([top(x) for x in X])[None] * np.ones((n, 1)); V = np.column_stack([gx.ravel(), (y0 + (t - y0) * gy).ravel(), np.zeros(m * n)]); V[:, 2] = f(V)
    if sides: e = np.zeros((n, m), bool); e[:, 0] = e[:, -1] = True; e[-1] = True; V[e.ravel(), 2] = back
    return V, grid(None, m - 1, n - 1), None
def plank(a, b, w, t, g, n=(0, 0, 1), ragged=0., bow=.01, seg=2, nick=.006, u=None):
    """A board from a to b that looks along n: face, two edges, both ends. Cheap: 10 triangles and 6 for every joint more."""
    a, b, n = A3(*a), A3(*b), unit(n); L = np.linalg.norm(b - a); d = (b - a) / L; s = unit(np.cross(d, n)); n = np.cross(s, d); V, U = [], []; ph = g.uniform(0, 6); e0, e1 = g.uniform(0, ragged, 2), g.uniform(0, ragged, 2); r = g.uniform(0, 9)
    for i in range(seg + 1):
        q = i / seg
        for j, (x, z) in enumerate(((-.5, -.5), (-.5, .5), (.5, .5), (.5, -.5))): k = int(x > 0); y = e0[k] + (L - e0[k] - e1[k]) * q; V.append(a + d * y + s * x * w * (1 + .03 * math.sin(q * 5 + ph)) + n * (z * t + math.sin(q * 3 + ph) * bow * L) + g.normal(0, nick, 3)); U.append((y, x * w + r + z * t))
    F = []
    for i in range(seg):
        o = i * 4
        for j in range(3): p, q = o + j, o + j + 1; F += [(p, q, q + 4), (p, q + 4, p + 4)]
    e = seg * 4; F += [(0, 2, 1), (0, 3, 2), (e, e + 1, e + 2), (e, e + 2, e + 3)]; F = np.array(F); V = np.array(V); f = F[2]; m = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]); return V, F if m @ n > 0 else F[:, ::-1], np.array(U)
def rough(p, r, g, sub=1, k=.16, f=2.):
    """A stone nobody has touched. r: one radius or three."""
    return lump(r, g, p, k, sub, f)
def dome(r, h, n=12, m=4, y0=0.):
    """Half a ball, flat below: heaps, cushions, caps."""
    return lathe([(r * math.cos(t * math.pi / 2), y0 + h * math.sin(t * math.pi / 2)) for t in np.linspace(0, .999, m + 1)], n)
def wob(m, g, k=.06, f=2.): V = np.asarray(m[0], float); s = np.ptp(V, axis=0).max() + 1e-6; return V + nz(V, f / s, int(g.integers(1, 900)))[:, None] * k * s * unit3(V - V.mean(0)), m[1], None
unit3 = lambda V: V / (np.linalg.norm(V, axis=1, keepdims=True) + 1e-9)
def prism(p, d, r, L, g, n=6, tip=.5, twist=0.):
    """A crystal: n sides, a point that is not in the middle. p its root, d which way."""
    M = towards([0, 1, 0], d); a = np.arange(n + 1) / n * TAU + g.uniform(0, 1); k = r * np.r_[(j := g.uniform(.78, 1.15, n)), j[:1]]; e = A3(g.uniform(-.4, .4) * r, L, g.uniform(-.4, .4) * r); V = [A3(math.cos(x) * q * w, y, math.sin(x) * q * w) for y, w in ((-.05 * L, .9), (L * (1 - tip), 1.)) for x, q in zip(a, k)]; V = np.array(V + [e]); F = []
    for i in range(n): F += [(i, i + n + 1, i + 1), (i + 1, i + n + 1, i + n + 2), (i + n + 1, 2 * n + 2, i + n + 2)]
    return V @ M.T + np.array(p, float), np.array(F), None
def thorn(p, d, L, r, n=4): M = towards([0, 1, 0], d); a = np.arange(n) / n * TAU; V = np.vstack([np.column_stack([np.cos(a) * r, a * 0 - r * .3, np.sin(a) * r]), [0, L, 0]]); return V @ M.T + np.array(p, float), np.array([(i, n, (i + 1) % n) for i in range(n)]), None
def snake(g, a, b, n=6, wander=.2, sag=0.):
    """A way from a to b that takes its time."""
    a, b = A3(*a), A3(*b); t = np.linspace(0, 1, n)[:, None]; L = np.linalg.norm(b - a); w = np.cumsum(g.normal(0, 1, (n, 3)), 0); w = (w - w[0]) - t * (w[-1] - w[0]); return a + (b - a) * t + w * wander * L / n - A3(0, 1, 0) * sag * np.sin(t * math.pi)
def limb(T, P, r0, r1, stuff, n=6, k=3, knots=.12):
    """A branch, a root, a tentacle: thick where it begins."""
    P = spline(P, k) if k > 1 else np.array(P, float); m = len(P); R = (np.linspace(r0, r1, m)) * (1 + T.g.normal(0, knots, m)); T.add(tube(P, np.maximum(R, .004), n), stuff); return P
def links(T, P, r=.05, stuff=None, thick=.35):
    """A chain along P: flat links, every other one turned."""
    stuff = stuff or T.st('blackiron'); P = spline(P, 6); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(2, int(L[-1] / (r * 1.75))); M = []
    for i in range(n):
        x = (i + .5) / n * L[-1]; j = min(len(P) - 2, int(np.searchsorted(L, x, 'right')) - 1); c = P[j] + (P[j + 1] - P[j]) * ((x - L[j]) / (L[j + 1] - L[j] + 1e-9)); d = unit(P[j + 1] - P[j]); s = unit(np.cross(d, [.2, .1, 1.] if abs(d[2]) < .9 else [1., .1, 0])); s = s if i % 2 else np.cross(d, s); u = np.cross(d, s); h = r * thick; o = [(0, -1.15), (.62, -.6), (.62, .6), (0, 1.15), (-.62, .6), (-.62, -.6)]; V = []
        for a, b in o:
            for q in (1., .45): V += [c + s * a * r * q + d * b * r * (q if q == 1 else .62) + u * h * .5 * (.6 if q == 1 else 1.), ]
        V = np.array(V); F = []
        for k in range(6): a, b = 2 * k, 2 * ((k + 1) % 6); F += [(a, b, b + 1), (a, b + 1, a + 1), (b, a, b + 1), (b + 1, a, a + 1)]
        M.append((V, np.array(F), None))
    T.add(many(M)[:2] + (None,), stuff)
def drape(T, a, b, h, stuff, lining=None, folds=5, deep=.07, torn=.0, nu=12, nv=5, n=(0, 0, 1), sway=.0, narrow=0.):
    """Cloth that hangs from a to b, h long, in folds; torn: how ragged its hem is. Both sides."""
    a, b, n = A3(*a), A3(*b), unit(n); s = b - a; g = T.g; ph = g.uniform(0, 6); H = h * (1 - torn * np.abs(nz(np.column_stack([np.linspace(0, 5, nu + 1), np.zeros(nu + 1) + ph, np.zeros(nu + 1)]), 1.3, int(ph * 9))) * 1.6); V = []; U = []
    for j in range(nv + 1):
        t = j / nv
        for i in range(nu + 1): q = i / nu; w = 1 - narrow * t; V.append(a + s * (.5 + (q - .5) * w) - A3(0, 1, 0) * H[i] * t + n * (deep * math.sin(q * folds * TAU + ph + t * .8) * (.35 + .65 * t) + sway * t * t * h)); U.append((q * np.linalg.norm(s), t * h))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv)[:, ::-1]; m = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]); F = F if m @ n > 0 else F[:, ::-1]; T.add((V, F, U), stuff); T.add((V - n * .012, F[:, ::-1], U), lining or stuff); return V
def person(T, at=(0, 0, 0), h=1.8, stuff=None, face=None, yaw=0., bow=.0, arms='folded', n=10, base=0., wings=False, head=True, robe=1.):
    """Somebody in a long coat, as stone or wood or wax has him: from the hem up, shoulders, bowed head. 200 triangles. arms: folded, praying, open, down, sword."""
    bow = min(bow / 40, 1.) if bow > 1 else bow          # 0 to 1, or degrees
    k = h / 1.8; m = T.mark(); P = [(.30 * robe, 0), (.27 * robe, .10), (.215, .62), (.185, .98), (.205, 1.20), (.235, 1.40), (.13, 1.50), (.065, 1.55)]; g = T.g; V, F, U = lathe(P, n); a = np.arctan2(V[:, 0], V[:, 2]); V = V * np.column_stack([1 + .0 * a, a * 0 + 1, a * 0 + 1]); f = 1 + .11 * np.sin(a * 5 + g.uniform(0, 6)) * np.clip(1.1 - V[:, 1], 0, 1); V = V * np.column_stack([f * np.where(V[:, 1] > 1.1, 1.08, 1.), f * 0 + 1, f * np.where(V[:, 1] > 1.1, .66, .86)]); V[:, 2] += bow * np.clip(V[:, 1] - .8, 0, 1) ** 1.5; T.add((V, F, None), stuff)
    c = A3(0, 1.665, .035 + bow * .8)
    if head: T.add(lump((.092, .125, .108), g, c, .05, 1), face or stuff); T.add(put(dome(.125, .17, 8, 2), c + (0, -.03, -.035), (-12, 0, 0)), stuff)
    for s in (-1, 1):
        sh = A3(s * .215, 1.40, bow * .45); q = dict(folded=[sh, A3(s * .27, 1.12, .10), A3(-s * .02, 1.14, .20)], praying=[sh, A3(s * .22, 1.10, .16), A3(s * .02, 1.32, .27)], open=[sh, A3(s * .42, 1.20, .12), A3(s * .62, 1.42, .30)], down=[sh, A3(s * .28, 1.08, .02), A3(s * .26, .80, .08)], sword=[sh, A3(s * .25, 1.10, .14), A3(s * .02, 1.02, .24)])[arms]; T.add(tube([q[0], q[1], q[2]], [.085, .078, .050], 5), stuff)
        if wings: W = [A3(s * .10, 1.38, -.12), A3(s * .55, 1.95, -.26), A3(s * .70, 1.25, -.30), A3(s * .42, .45, -.24)]; V = np.array(W + [w - A3(0, 0, .05) for w in W]); T.add((V, np.array([(0, 1, 2), (0, 2, 3), (4, 6, 5), (4, 7, 6), (1, 5, 2), (5, 6, 2), (2, 6, 3), (6, 7, 3), (0, 2, 1), (0, 3, 2)]), None), stuff)
    if arms == 'sword': T.add(cube((0, .02, .27), (.05, 1.02, .02), g, .002, .006), T.st('steel')); T.add(cube((0, .98, .27), (.26, .04, .035), g, .002, .008), T.st('steel'))
    return T.shift(m, at, (0, yaw, 0), k)
def skull(T, at, r=.11, stuff=None, yaw=0., tilt=0., jaw=True):
    """A skull that one knows from above on a phone: brow, two holes, teeth. 80 triangles, 60 without its jaw."""
    m = T.mark(); stuff = stuff or T.st('bone'); pit = T.st('pit'); T.add(tube([(0, .05, -1.02), (0, .16, -.62), (0, .18, -.05), (0, -.02, .50), (0, -.10, .72)], [.40, .84, .88, .72, .56], 7, shape=lambda a, i: 1 + .05 * math.cos(2 * a)), stuff); T.add(slab((0, -.86, .36), (.86, .56, .66)), stuff)
    for s in (-1, 1): T.add((np.array([(s * x, y, z) for x, y, z in ((.10, .02, .80), (.24, .20, .77), (.48, .12, .68), (.46, -.14, .68), (.20, -.18, .79))]), np.array([(0, 1, 2), (0, 2, 3), (0, 3, 4)]), None), pit)
    T.add((np.array([(-.10, -.42, .80), (.10, -.42, .80), (0, -.18, .82)]), np.array([(0, 1, 2)]), None), pit); T.add((np.array([(-.34, -.66, .70), (.34, -.66, .70), (.34, -.60, .70), (-.34, -.60, .70)]), np.array([(0, 1, 2), (0, 2, 3)]), None), pit); jaw and T.add(slab((0, -1.14, .30), (.72, .24, .60), (6, 0, 0)), stuff); return T.shift(m, at, (tilt, yaw, 0), r)
