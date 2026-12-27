"""Floors out of few words, painted here and nowhere else: what lies there, in which colours, and how much of it. One line makes one floor; two lines with other words never make the same.

    ground('fen_a', 'leaves', '#1c1a14 #5a3a1e #7a5a2c #3c3a20', big=11, shape='oak', bare=.3, wet=.5)          # in the land's book, tools/blend/<land>.py (from quickplace import *)
    python tools/blend/quickground.py <book> [name ...] [--out DIR]          paints what the book asks for into assets/tex: <name>_c.webp (colour, height) and <name>_n.webp (creases, roughness, shade), 130 KB the two
    python tools/blend/quickground.py <book> --card OUT.jpg [name ...]       lays them side by side, lit, and each again nine times over: does one see where it repeats?
    python tools/blend/quickground.py kinds --card OUT.jpg [kind ...]        every kind once, as it is when nobody says anything
    python tools/blend/quickground.py words                                  the table below, from the code itself

THE KINDS. Colours in this order, as many as one likes to give: the rest follow them in hue. After them the dials with what they are when nobody turns them.
    leaves    soil, three of leaf             many=1 big=9 (cm) shape='beech|oak|willow|mixed' rot=.35 twigs=.5 bare=.15          a wood in autumn
    needles   soil, brown, pale, cone         many=1 long=6 drift=.6 cones=.5 bare=.2                                            under firs
    moss      soil, dark, pale, stone         cushion=26 (cm) thick=.8 stones=.25 stars=.5 bare=.15                               a floor that is alive
    roots     soil, bark, pale bark, moss     many=9 thick=11 (cm) fine=1 mossy=.2 leaves=.2                                     under great trees, inside a hill
    mud       dark, pale, water, splinter     tracks=.6 puddles=.3 stones=.3 slick=.5 ruts=0                                     where many have gone
    cracked   plate, pale, crack, in it       plate=34 (cm) curl=.6 gap=2.5 fine=.5 wholes=.2                                    a pond that has died
    grass     soil, dark, pale, flower        long=16 (cm) tufts=.6 bare=.2 flowers=.2 lie=.5 (combed one way) wind=0 (1: all of it leans the same way, no curls) many=1          meadow, heath, graves
    reeds     mud, reed, water, scum          water=.45 lying=1 long=38 scum=.3 stubs=.4                                         fen, flooded wood
    ripples   trough, crest, grain, pebble    waves=13 sharp=.5 cross=.35 pebbles=.25 wander=1                                   desert, sea floor
    salt      white, shade, brine, stain      plate=70 (cm) ridge=.8 crumbs=.6 brine=.3 stain=.3                                 a lake that has gone
    gravel    bed, three of stone             big=4 (cm) mixed=.6 sunk=.2 sort=.5                                                paths, river, ballast
    scree     bed, dark, pale, third          big=16 (cm) slabs=.4 bare=.2 lie=.3                                                broken rock, slate, rubble
    rock      dark, pale, seam, lichen        strata=.5 cracks=.6 lichen=.2 worn=.3 steps=.6                                    bare rock, cave
    cobble    joint, two of stone, moss       big=13 (cm) round=.7 rows=.5 mossy=.3 lost=.05                                     street, yard
    flags     joint, three of stone           big=60 (cm) pattern='courses|crazy|great' cracked=.25 lost=.02 worn=.5             temple, castle
    brick     mortar, two of brick, burnt     long=23 (cm) pattern='bond|herring|basket' burnt=.12 lost=.05 worn=.4              cellar, yard, works
    tiles     grout, field, second, figure    big=20 (cm) pattern='check|field|border|quarters' figure='none|ring|lozenge|leaf|eye|arcs' shape='square|hex|fish' lost=.05 glaze=.5
    planks    joint, two of wood, nail        wide=22 (cm) long=190 gap=1 warp=.4 grain=1 old=.5 holes=0 (0 to 1: boards gone, nothing below)
    deck      caulk, two of wood, stain       wide=15 (cm) long=420 trodden=.6 pegs=1 scars=.4 grates=0                          ships, piers, great carts
    ice       deep, pale, crack, snow         cracks=.6 bubbles=.5 snow=.3 clear=.5 ridges=.2                                    lake, glacier
    snow      shade, white, under, under      under='rock|grass|flags|...' shows=.2 drift=.6 prints=.4 crust=.4                  snow over anything
    ash       dark, pale, char, bone          drift=.6 char=.5 bones=.2 crust=.3 prints=.2                                       what is left
    cinders   crust, ash, glow, hot           big=17 (cm) heat=.5 ash=.4 flow=.3 rough=.7                                        lava, forge, hell
    bones     bed, two of bone, stain         many=1 long=26 (cm) small=1 set=0 (1: laid like cobbles) old=.5                    ossuary, pit
    shells    bed, three of shell             many=1 big=6 (cm) broken=.6 snails=.3 weed=.2                                      beach, sea floor
    coral     rock, two of coral, hollow      brain=.5 tubes=.6 fans=.3 big=22 (cm) dead=.4                                      reef
    plates    seam, two of iron, paint        big=110 (cm) tread='none|lozenge|bars' rivets=1 rust=.5 painted=.3 dents=.4        ship, works, engine
    grating   void, two of iron, dirt         bars=9 (cm) cross=2.4 frame=140 (cm) bent=.2 clogged=.2                            nothing below (kit.thru)
    carpet    field, figure, second, thread   figure='lozenge|vine|stripe|scale|eyes' big=46 (cm) worn=.4 moth=.2 border=0       halls, palace, train
    pages     two of paper, ink, stain        big=24 (cm) written=.7 burnt=.15 torn=.3 bare=.05                                  archive
    flesh     dark meat, meat, fat, vein      fibre=.6 fat=.35 veins=.6 pores=.3 lumps=.5                                        hell, inside something
    crystal   deep, middle, edge, vein        big=30 (cm) facets=.7 glow=.4 dust=.2 needles=.3                                   geode, salt mine, ice palace
    cloud     shade, white, rift, gold        puff=90 (cm) rifts=.25 wisps=.6 gild=.3 deep=.6                                    the sky as a floor
    moon      dust, pale, rock, glass         craters=1 stones=.4 prints=.1 glass=.2 fine=.5                                     tarmac of the moon
    marble    field, second, vein, metal      pattern='check|field|star8|rings|bands' big=100 (cm) veins=.6 metal=.6 cracked=.2 lost=.015
    hexes     joint, two of stone, lichen     big=38 (cm) step=.6 lost=.1 mossy=.2 rings=.4                                      basalt, columns from above
    litter    bed, three of thing             of='straw|coin|tooth|nail|hair|feather|petal|glass|page|scale|twig|bone|leaf' many=1 big=5 bare=.2 lie=.3
    hide      three of hide, thread           pieces=9 stitch=1 folds=.6 hair=.3 stain=.4                                        skins, shrouds, sails sewn together
    wax       two of wax, soot, below         pools=1 drips=.6 soot=.4 thick=.7                                                  what has run down for years
    weed      water or rock, two of weed, bell   long=60 (cm) flow=.7 bells=.3 bare=.3                                           sea weed, drowned grass

EVERY KIND TAKES THESE TOO.
    across=3.4      metres to a sheet: write the same number into the kit's `across`           light=1  lighter or darker than it came out          sat=1  more or less colour
    dirt=.3         in the joints and low places (dirtc='#2a2018')                            wet=0    how much of it shines, in patches           relief=1  how deep the light finds it
    over='sand'     what has come to lie on it, much=.35: sand snow ash salt dust mud moss blood water flour soot rust, or strewn: leaves needles straw petals bones pages feathers glass; overc='#...' its colour
    extra=lambda c, h, E: (c, h)      one's own hand at the end. c: colour (1024, 1024, 3), h: height 0 to 1; E has the tricks: E.n (noise from lo to hi waves), E.blot, E.cells, E.courses, E.strew, E.snakes, E.cm
Lightness is brought between .17 and .42 (snow, salt, cloud, wax, pages: .52) and colour is calmed by itself: nobody can stand out from a floor that shouts."""
import os, sys, zlib, math
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); S = 1024; TAU = 2 * math.pi; LUM = np.array([.3, .55, .15])
GROUNDS = {}
def ground(name, kind, colours='', seed=None, **dials):
    """A floor is wished for. Nothing is painted before somebody asks for it by the command above."""
    if kind not in KINDS: raise SystemExit(f'ground {name}: no kind called {kind}. There are: ' + ' '.join(sorted(KINDS)))
    GROUNDS[name] = dict(kind=kind, colours=colours, seed=seed, **dials); return name

# ------------------------------------------------------------------------------------------------ small words
hexes = lambda c: np.array([[int(q.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)] for q in (c.split() if isinstance(c, str) else c)], float).reshape(-1, 3)
st = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(a, np.float32) - lo) / (hi - lo), 0, 1))
mix = lambda a, b, w: a * (1 - np.asarray(w)[..., None]) + np.asarray(b, np.float32) * np.asarray(w)[..., None]
wrap = lambda d: (d + S / 2) % S - S / 2
def ramp(t, *C): t = np.clip(t, 0, 1); k = np.linspace(0, 1, len(C)); return np.dstack([np.interp(t, k, [c[i] for c in C]) for i in range(3)]).astype(np.float32)
def soft(a, s): from scipy import ndimage as nd; return nd.gaussian_filter(a, s if a.ndim == 2 else (s, s, 0), mode='wrap')
_MG = {}
def _mg(q):
    if q not in _MG: _MG[q] = np.mgrid[-q:q + 1, -q:q + 1].astype(np.float32)
    return _MG[q]

# ------------------------------------------------------------------------------------------------ what lies about, each from above: u along it, v across (both -1 to 1), k how much longer than wide, q a throw of the dice.
# Back comes how far inside a point is (in half widths), how high it is there (0 to 1), and how light
def _leaf(w, veins=1.):
    def f(u, v, k, q): W = w(u, q); e = W - np.abs(v); c = v / (np.abs(W) + .06); return e, .45 + .4 * np.abs(c) ** 1.4 * (1 if q > .4 else -.6) + .15 * u * (q - .5), 1 - .34 * np.exp(-(v / .09) ** 2) - veins * .11 * np.sin((np.abs(v) * 1.7 - u * 2.3) * 9.) + .10 * (1 if q > .4 else -1) * np.sign(v)
    return f
def _line(taper=.5): return lambda u, v, k, q: (np.minimum(1 - np.abs(v) - taper * np.clip(np.abs(u), 0, 1) ** 3, (1 - np.abs(u)) * k), np.sqrt(np.clip(1 - v * v, 0, 1)), .62 + .5 * np.sqrt(np.clip(1 - v * v, 0, 1)))
def _shard(n=5, flat=.75):
    def f(u, v, k, q):
        g = np.random.default_rng(int(q * 1e6)); a = np.sort((np.arange(n) + g.uniform(-.35, .35, n)) / n * TAU); d = g.uniform(.62, 1., n); e = np.min([d_ - (u * math.cos(a_) + v * math.sin(a_)) for a_, d_ in zip(a, d)], 0); s = g.normal(0, .22, 2); return e, np.clip(flat + s[0] * u + s[1] * v, .2, 1) * np.clip(.35 + e * 3.2, 0, 1), .86 + .5 * (s[0] * u + s[1] * v) + .22 * np.exp(-((e - .10) / .07) ** 2)
    return f
def _crumb(u, v, k, q): e = 1 - np.sqrt(u * u + (v * (1 + .3 * np.tanh(u * 2) * (q - .5) * 2)) ** 2); return e, np.sqrt(np.clip(1 - u * u - v * v, 0, 1)), .55 + .6 * np.sqrt(np.clip(1 - (u * u + v * v) * .9, 0, 1))
def _bone(u, v, k, q): a = np.abs(u); s = .40 - np.abs(v) * 1. - .10 * np.cos(u * 2.6); s = np.where(a < .9, s, -1); kn = np.maximum(.44 - np.hypot((a - .84) * k, np.abs(v) - .42), .36 - np.hypot((a - .80) * k, v)); e = np.maximum(s, kn); z = np.sqrt(np.clip(e / .42, 0, 1)); return e, z, .58 + .52 * z - .12 * (np.abs(np.sin(u * 9 + q * 9)) > .97)
def _tooth(u, v, k, q): w = np.interp(u, (-1, -.55, -.05, .1, .6, 1), (.10, .30, .52, .86, .92, .55)); e = np.minimum(w - np.abs(v), (1 - np.abs(u)) * k); z = np.sqrt(np.clip(e / .6, 0, 1)); return e, z, np.where(u > .05, 1.1, .74) * (.6 + .45 * z)
def _nail(u, v, k, q): r = np.hypot(u, v * .9); e = np.minimum(1 - r, np.hypot(u + .62 + .3 * q, v) - .98); return e, np.clip(.5 + e, 0, 1), .85 + .5 * np.clip(e * 3, 0, .5)
def _coin(u, v, k, q): r = np.hypot(u, v); a = np.arctan2(v, u); return 1 - r, .55 + .35 * ((r > .80) | ((r < .55) & (np.sin(a * 2 + q * 9) * np.cos(r * 9 + q * 5) > .1))), .74 + .42 * (r > .80) + .26 * (r < .55) * (np.sin(a * 3 + q * 9 + r * 4) > .2)
def _fan(u, v, k, q): x = u + 1; r = np.hypot(x, v) / 1.95; a = np.arctan2(v, x); e = np.minimum((1 - r - .03 * np.cos(a * 20)) * 1.9, (1.02 - np.abs(a)) * r * 1.6 + .04); return e, .35 + .5 * np.sqrt(np.clip(r * (1.1 - r) * 3.4, 0, 1)) + .16 * np.cos(a * 20), .74 + .24 * np.cos(a * 20) + .16 * np.sin(r * 21 + q * 5)
def _snail(u, v, k, q): r = np.hypot(u, v); a = np.arctan2(v, u); t = (np.log(r + .06) * 2.1 + a / TAU + q) % 1; return 1 - r - .05 * np.sin(a * 5), (.4 + .6 * np.sqrt(np.clip(1 - r * r, 0, 1))) * (.55 + .45 * np.sin(t * math.pi)), .55 + .6 * np.sin(t * math.pi)
def _page(u, v, k, q):
    e = np.minimum(1 - np.abs(v), (1 - np.abs(u)) * k); l = (v * .5 + .5) * 15; w = np.sin(np.floor(l) * 12.99 + np.floor(u * 11 + np.floor(l) * .37) * 78.2 + q * 40) * 43758.5; ink = (np.abs(l % 1 - .5) < .24) & (w - np.floor(w) > .22) & (np.abs(u) < .80) & (np.abs(v) < .82) & (q > .25); return e, .5 + .3 * np.sin(u * 2 + q * 7) * (.5 + .5 * v) + .2 * (np.abs(u) > .9), np.where(ink, -1., 1 - .16 * np.exp(-((v if q < .6 else u) / .02) ** 2) + .05 * u)
def _feather(u, v, k, q): w = np.where(u < -.45, .07, np.clip((1 - u * u), 0, 1) ** .55 * (.85 + .1 * np.sin(u * 5))); e = w - np.abs(v); return e, .4 + .4 * np.exp(-(v / .10) ** 2), .86 + .16 * np.sin((np.abs(v) * 1.5 - u * 2.4) * 17) + .45 * np.exp(-(v / .07) ** 2) - .2 * (u > .5) * q
def _scale(u, v, k, q): r = np.hypot(u, v); return np.minimum(1 - r, u + .72), .3 + .6 * np.sqrt(np.clip(1 - r * r, 0, 1)), .7 + .22 * np.sin(np.hypot(u - .9, v) * 16) + .25 * st(r, .75, .95)
def _cone(u, v, k, q): w = np.clip(1 - u * u, 0, 1) ** .6 * (1 - .22 * u); a = np.sin((u * k * 3.2 + v * 2.2) * 3) * np.sin((u * k * 3.2 - v * 2.2) * 3); return w - np.abs(v), np.sqrt(np.clip(1 - (v / (w + .01)) ** 2, 0, 1)) * (.7 + .3 * a), .62 + .5 * np.clip(a, -.6, 1)
beech = _leaf(lambda u, q: np.clip(1 - u * u, 0, 1) ** .72 * (1 - .28 * u))
SHAPES = dict(beech=beech, leaf=beech, oak=_leaf(lambda u, q: np.clip(1 - u * u, 0, 1) ** .6 * (.80 + .20 * u) * (1 + .30 * np.cos(u * 13 + q))), willow=_leaf(lambda u, q: np.clip(1 - u * u, 0, 1) ** .9, .3), petal=_leaf(lambda u, q: np.clip(1 - u * u, 0, 1) ** .5 * (.95 + .25 * u), .3), needle=_line(.3), straw=_line(.1), hair=_line(.6), twig=_line(.4), rib=_line(.7), shard=_shard(), slab=_shard(6, .85), glass=_shard(4, .7), crumb=_crumb, bone=_bone, tooth=_tooth, nail=_nail, coin=_coin, fan=_fan, snail=_snail, page=_page, feather=_feather, scale=_scale, cone=_cone)
LONG = dict(leaf=.52, oak=.62, willow=.24, petal=.72, needle=.05, straw=.045, hair=.012, twig=.07, rib=.13, shard=.78, slab=.75, glass=.62, crumb=.8, bone=.24, tooth=.52, nail=.9, coin=1., fan=1., snail=.95, page=.70, feather=.20, scale=.95, cone=.44, beech=.52)          # how wide each is for its length


class Cell: pass
class Easel:
    """A sheet without an edge, dice of its own, and the tricks."""
    def __init__(s, name, seed, across): s.r = np.random.default_rng(zlib.crc32(name.encode()) if seed is None else seed); s.cm = S / across / 100; s.across = across; s.Y, s.X = np.mgrid[0:S, 0:S].astype(np.float32); f = np.fft.fftfreq(S) * S; s.fy, s.fx = np.abs(f[:, None]), np.abs(np.fft.rfftfreq(S) * S)[None]; s.fq = np.hypot(s.fy, s.fx)
    def _back(s, w): z = np.fft.irfft2((s.r.normal(size=w.shape) + 1j * s.r.normal(size=w.shape)) * w, s=(S, S)); return ((z - z.mean()) / (z.std() + 1e-9)).astype(np.float32)
    def n(s, lo, hi, p=1.):
        """Noise with waves from lo to hi to a sheet, spread 1. p: how much more the long ones count."""
        return s._back(np.where((s.fq >= lo) & (s.fq <= hi), 1 / np.maximum(s.fq, 1) ** p, 0))
    def blot(s, many=4): return s.n(max(1, many * .5), many * 14, 1.75)          # patches with a frayed rim, about so many across
    def grain(s, fine=60, long=2.2, up=False): a, b = (s.fx, s.fy) if up else (s.fy, s.fx); return s._back(np.where((a > 2) & (a < fine * 3), 1 / np.maximum(a, 3) ** .55, 0) * np.exp(-(b / (long * 3)) ** 2))          # streaks that run on: wood, combed things
    def pick(s, i, C, tone=.10, w=None):
        """Each thing its own colour out of C and its own lightness. i: which thing."""
        m = int(i.max()) + 1; C = np.atleast_2d(C); k = s.r.choice(len(C), m, p=None if w is None else np.array(w) / np.sum(w)); T = C[k] * (1 + s.r.normal(0, tone, (m, 1))) * (1 + s.r.normal(0, tone * .11, (m, 3))); return T[i].astype(np.float32)
    def per(s, i, lo=0., hi=1.): return s.r.uniform(lo, hi, int(i.max()) + 1).astype(np.float32)[i]
    def cells(s, many, even=.4, big=.0, warp=0., wave=9, long=1.):
        """The sheet in pieces, about so many. even: 0 thrown, 1 set in rows; big: 0 all of a size, 1 large and small; warp: how far their edges wander (px); long: stretched along x. Gives i which, e how far from its edge, u v from its middle (px), size."""
        from scipy.spatial import cKDTree
        a = max(2, int(round(math.sqrt(many / long)))); a += a % 2; b = max(2, int(round(many / a))); d = math.sqrt(S * S / (a * b)); J, I = np.mgrid[0:a, 0:b]; P = np.column_stack([((I + .25 + .5 * (J % 2)) / b * S).ravel(), ((J + .5) / a * S).ravel()]) + s.r.uniform(-.5, .5, (a * b, 2)) * d * (1.25 - 1.15 * even); P %= S; z = s.r.uniform(0, 1, a * b) ** 1.5 * big * d * .75
        x, y = s.X, s.Y
        if warp: x = x + s.n(2, wave * 6, 1.8) * warp; y = y + s.n(2, wave * 6, 1.8) * warp
        q = np.array([1 / long, 1.]); D, K = cKDTree(np.column_stack([P * q, z]), boxsize=[S / long, S, 0]).query(np.column_stack([(x.ravel() % S) / long % (S / long), y.ravel() % S, np.zeros(S * S)]), k=4, workers=-1); p2 = D ** 2; c = P[K]; w = wrap(c[:, 1:] - c[:, :1]) * q; e = ((p2[:, 1:] - p2[:, :1]) / (2 * np.linalg.norm(w, axis=2) + 1e-3)).min(1); C = Cell(); f = lambda v: v.reshape(S, S).astype(np.float32); C.i = K[:, 0].reshape(S, S); C.e = f(e); C.u = f(wrap(x.ravel() - c[:, 0, 0])); C.v = f(wrap(y.ravel() - c[:, 0, 1])); C.size = d; C.m = a * b; C.x, C.y = P[C.i, 0], P[C.i, 1]; return C
    def courses(s, high, long, shift=.5, uneven=.12, vary=.25, warp=1.5, up=False):
        """Rows of long things: high and long in px. uneven: rows of different height; vary: lengths. Gives i, row, e, u v from the middle, L, H (px)."""
        n = max(2, int(round(S / high))); n += n % 2 if shift == .5 else 0; H = np.exp(s.r.normal(0, uneven, n)); y1 = np.cumsum(H / H.sum()) * S; y0 = np.r_[0, y1[:-1]]; x, y = (s.Y, s.X) if up else (s.X, s.Y)
        if warp: x = x + s.n(1, 14, 1.4) * warp; y = y + s.n(1, 14, 1.4) * warp
        x, y = x % S, y % S; j = np.minimum(np.searchsorted(y1, y.ravel(), 'right'), n - 1).reshape(S, S); m = max(1, int(round(S / long))); A0, A1, tab, o = [], [], [], 0
        for k in range(n):
            l = np.exp(s.r.normal(0, vary, m)); b = np.cumsum(l / l.sum()) * S; off = (k * shift % 1 + (s.r.uniform(-.2, .2) if vary else 0)) * S / m; a0 = np.r_[0, b[:-1]] + off; a1 = b + off; t = np.zeros(S, int)
            for i in range(m): t[np.arange(int(a0[i]), int(math.ceil(a1[i]))) % S] = o + i
            A0 += list(a0); A1 += list(a1); tab.append(t); o += m
        A0, A1, tab = np.array(A0), np.array(A1), np.array(tab); i = tab[j, np.minimum(x.astype(int), S - 1)]; L = A1[i] - A0[i]; u = (x - (A0[i] + A1[i]) / 2 + S / 2) % S - S / 2; v = y - (y0[j] + y1[j]) / 2; Hh = y1[j] - y0[j]; C = Cell(); C.i, C.row, C.L, C.H = i, j, L.astype(np.float32), Hh.astype(np.float32); C.u, C.v = u.astype(np.float32), v.astype(np.float32); C.e = np.minimum(L / 2 - np.abs(u), Hh / 2 - np.abs(v)).astype(np.float32); C.m = o; C.x, C.y = x, y; return C
    def strew(s, c, h, n, shape, long, cols, wide=None, lift=.30, base=.35, rise=.22, turn=None, loose=.35, bow=.10, where=None, tone=.16, dark=.45, k=1., w=None, vary=.35, ink=(.07, .06, .06), mark=None):
        """n things thrown down one after the other, each over the one before. long: half its length in px; turn: which way they lie (an angle, or a sheet of angles); where: 0 to 1, how likely one stays there; mark: a sheet that is set to 1 where one lies."""
        r = s.r; F = SHAPES[shape]; ratio = LONG.get(shape, .5) if wide is None else wide / long; cols = np.atleast_2d(cols); c, h = np.ascontiguousarray(c, np.float32), np.ascontiguousarray(h, np.float32); cc, hh = c.reshape(-1, 3), h.reshape(-1); P = r.uniform(0, S, (n, 2)); mm = None if mark is None else mark.reshape(-1); W_ = None if w is None else np.array(w) / np.sum(w); pickd = r.choice(len(cols), n, p=W_); Z = r.random((n, 5)); G = r.normal(size=(n, 3))
        for i in range(n):
            x, y = P[i]
            if where is not None and Z[i, 0] > where[int(y), int(x)]: continue
            l = long * (1 + vary * (Z[i, 1] * 2 - 1)); wd = max(.75, l * ratio * (.85 + .3 * Z[i, 2])); a = Z[i, 3] * TAU if turn is None else (turn if np.isscalar(turn) else turn[int(y), int(x)]) + G[i, 0] * loose + (math.pi if Z[i, 3] > .5 else 0); q = int(math.hypot(l, wd) * 1.06) + 4; yy, xx = _mg(q); co, si = math.cos(a), math.sin(a); u = (xx * co + yy * si) / l; v = (yy * co - xx * si) / wd
            if bow: v = v - G[i, 1] * bow * (1 - u * u) * l / wd
            e, z, t = F(u, v, l / wd, Z[i, 4]); d = e * wd; on = d > -4.
            if not on.any(): continue
            d = d[on]; m = np.clip(d / 1.3 + .5, 0, 1) * k; sh = 1 - np.clip(1 + d / 4, 0, 1) * (1 - np.clip(d / 1.3 + .5, 0, 1)) * dark; at = ((yy[on].astype(int) + int(y)) % S) * S + (xx[on].astype(int) + int(x)) % S; t = np.broadcast_to(t, on.shape)[on]; col = cols[pickd[i]] * max(.45, 1 + G[i, 2] * tone); K = np.where(t[:, None] < 0, np.array(ink), col * np.maximum(t, 0)[:, None]); m3 = m[:, None]; cc[at] = cc[at] * sh[:, None] * (1 - m3) + K * m3; top = base + rise * i / n; hh[at] = hh[at] * (1 - m) + (top + lift * np.broadcast_to(z, on.shape)[on]) * m
            if mm is not None: mm[at] = np.maximum(mm[at], m)
        return c, h
    def wander(s, n, long, bend=.06, turn=None, loose=.4, step=3., curl=0.):
        """n ways across the sheet, long in px, each a list of places. bend: how much each step turns from the last."""
        out = []
        for _ in range(n):
            m = max(3, int(long * s.r.uniform(.6, 1.3) / step)); a = (s.r.uniform(0, TAU) if turn is None else turn + s.r.normal(0, loose)); f = np.cumsum(s.r.normal(0, bend, m)); f = f - np.linspace(0, f[-1], m) * .6; w = a + f + curl * np.linspace(-1, 1, m); out.append(s.r.uniform(0, S, 2) + np.cumsum(np.column_stack([np.cos(w), np.sin(w)]) * step, 0))
        return out
    def snakes(s, paths, R, reach=1.):
        """Everything that runs along ways: roots, cracks, veins, cords, tracks. R: how thick, px (a number for each way, or a list along it). Gives m how far inside (1 middle, 0 edge, less than 0 outside), v across (-1 to 1), t how far along (px), i which."""
        from scipy.spatial import cKDTree
        P, T, L, W, I = [], [], [], [], []
        for i, p in enumerate(paths): d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; P.append(p); T.append(d); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; L.append(l); r = R[i] if isinstance(R, (list, tuple)) else R; W.append(np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, np.size(r)), np.atleast_1d(r))); I.append(np.full(len(p), i))
        P, T, L, W, I = map(np.concatenate, (P, T, L, W, I)); D, k = cKDTree(P % S, boxsize=S).query(np.column_stack([s.X.ravel(), s.Y.ravel()]), k=1, distance_upper_bound=float(W.max() * reach + 6), workers=-1); far = k == len(P); k = np.where(far, 0, k); w = W[k]; dx, dy = wrap(s.X.ravel() - P[k, 0] % S), wrap(s.Y.ravel() - P[k, 1] % S); v = (T[k, 0] * dy - T[k, 1] * dx) / w; D = np.where(far, D, np.hypot(v * w, np.maximum(np.abs(T[k, 0] * dx + T[k, 1] * dy) - 3.4, 0))); C = Cell(); f = lambda q: np.where(far, 0, q).reshape(S, S).astype(np.float32); C.m = np.where(far, -9, 1 - D / w).reshape(S, S).astype(np.float32); C.px = np.where(far, 99, D - w).reshape(S, S).astype(np.float32); C.v, C.t, C.w = f(v), f(L[k] + T[k, 0] * dx + T[k, 1] * dy), f(w); C.i = np.where(far, 0, I[k]).reshape(S, S); return C
    def cracks(s, n, long=260, w=1.6, bend=.22, twigs=1.):
        """Lines where something has broken, with side lines. 0 to 1."""
        A = s.wander(n, long, bend, step=4.); B = []
        for p in A:
            for _ in range(s.r.poisson(1.6 * twigs)): k = s.r.integers(0, len(p) - 1); q = s.wander(1, long * .35, bend, step=4.)[0]; B.append(q - q[0] + p[k])
        C = s.snakes(A + B, [[w, w * .9, .5]] * len(A) + [[w * .7, .4]] * len(B)) if A else None; return np.clip(.5 - C.px / 1.4, 0, 1) if A else np.zeros((S, S), np.float32)

# ------------------------------------------------------------------------------------------------ the kinds. Each gives the colour, the height and, where it matters, how rough it is
KINDS = {}
def kind(colours, across=3.4, relief=1., rough=.86, top=.42, sat=.30, thru=0):
    """colours: what it has when nobody gives any. top: how light its middle may be; sat: how colourful; thru: below this height there is nothing at all."""
    def d(f): KINDS[f.__name__.rstrip('_')] = (f, hexes(colours), dict(across=across, relief=relief, rough=rough, top=top, sat=sat, thru=thru)); return f
    return d
def earth(E, a, k=.30, stones=0, fine=1.):
    """Ground under things: clods, crumbs, light and dark patches."""
    b, n = E.n(3, 60, 1.3), E.n(30, 260, .5); h = .26 + .05 * b + .035 * n * fine; c = ramp(.5 + .20 * b + .17 * n, a * .55, a, a * 1.5)
    if stones: c, h = E.strew(c, h, int(stones), 'crumb', E.cm * 1.1, np.array([a * 1.5, a * 1.15, a * .9 + .05]), lift=.16, base=.30, rise=.05, vary=.6)
    return c, h
def timber(E, C, row, cols, tone=.13, grain=1., old=.5, up=False):
    """Boards: each its own tree. C: from courses. Grain that runs on, knots now and then, the middle worn hollow."""
    g = E.grain(70, 1.7, up); f = E.grain(190, 5, up); sh = (E.r.integers(0, S, C.m))[C.i]; X, Y = (E.Y, E.X) if up else (E.X, E.Y); a, b = ((X + sh) % S).astype(int), ((Y + sh * 7) % S).astype(int); g, f = (g[a, b], f[a, b]) if up else (g[b, a], f[b, a]); q = E.r.uniform(-.8, .8, (C.m, 2)); hu, hv = C.u / (C.L / 2), C.v / (C.H / 2); has = E.r.random(C.m)[C.i] < .45; d = np.hypot((hu - q[C.i, 0]) * C.L / C.H * .8, (hv - q[C.i, 1] * .7)) * 2.6; knot = np.exp(-(d * 1.3) ** 2) * has; ring = np.sin(d * 11) * np.exp(-d * .9) * has
    t = .30 * g * grain + .20 * f * grain * (.5 + old) + .5 * ring * grain; c = E.pick(C.i, cols, tone) * (1 + .42 * t)[..., None]; c = mix(c, cols[0] * .35, np.clip(knot * .8, 0, .85)); c = c * (1 - .16 * old * st(E.blot(5), .2, 1.6))[..., None]; return c, -.5 * np.abs(np.clip(t, -1, .1)) + .10 * f * old

@kind('#1d1912 #6a4322 #8a6a38 #46301e', 3.4, .9, .84)
def leaves(E, C, many=1., big=9., shape='beech', rot=.35, twigs=.5, bare=.15):
    c, h = earth(E, C[0]); b = E.blot(3); W = st(b, -2.2 + 3.2 * bare, -1.2 + 3.2 * bare); l = big * E.cm / 2; n = int(many * S * S / (l * l * 1.5)); old = np.array([C[3] * .55, C[1] * .42, C[0] * 1.5]); L = ['beech', 'oak', 'willow'] if shape == 'mixed' else [shape]
    c, h = E.strew(c, h, int(n * .8), L[0], l * .95, old, lift=.16, base=.30, rise=.10, where=W, tone=.2)
    if twigs: c, h = E.strew(c, h, int(26 * twigs), 'twig', 16 * E.cm, C[0] * 1.9 + .02, lift=.30, base=.42, rise=.02, bow=.12, wide=2.2, vary=.7)
    for s in L: c, h = E.strew(c, h, n // len(L), s, l, C[1:], lift=.30, base=.40, rise=.16, where=W * st(E.blot(5), -1.5, .3), tone=.22, dark=.5, vary=.4)
    return c * (1 - rot * .55 * st(E.n(20, 120, .7), .1, 1.4))[..., None], h
@kind('#1a1511 #5a3c24 #8a6840 #3c2a1c', 3.0, .75, .88)
def needles(E, C, many=1., long=6., drift=.6, cones=.5, bare=.2):
    c, h = earth(E, C[0]); W = st(E.blot(3), -2.2 + 3 * bare, -.6 + 3 * bare); turn = E.n(1, 4) * 1.4 * drift; m = st(E.n(50, 200, .4), -1, 1.4) * W; c = mix(c, C[1] * .6, m * .7); h = h + m * .10; l = long * E.cm / 2
    for k in (0, 1): c, h = E.strew(c, h, int(3800 * many), 'needle', l, C[1:3] * (.7 + .35 * k), wide=1.0, lift=.16, base=.34 + .12 * k, rise=.12, turn=turn if drift > .3 else None, loose=1.3 - drift, bow=.05, where=W, tone=.24, dark=.22, vary=.5)
    c, h = E.strew(c, h, int(24 * cones), 'cone', 4.2 * E.cm, [C[3] * 1.3, C[3] * 1.9], lift=.42, base=.55, rise=0); return E.strew(c, h, 10, 'twig', 15 * E.cm, C[0] * 2.2, wide=2., lift=.25, base=.5, rise=0, vary=.6)
@kind('#15160f #2c3519 #5c6a34 #55534a', 3.2, 1., .93, sat=.40)
def moss(E, C, cushion=26., thick=.8, stones=.25, stars=.5, bare=.15):
    c, h = earth(E, C[0], stones=260); K = E.cells((E.across * 100 / cushion) ** 2, .1, .9, warp=9, wave=12); d = np.sqrt(np.clip(1 - (1 - np.clip(K.e / (K.size * .42), 0, 1)) ** 2, 0, 1)); f, g = E.n(90, 330, .1), E.n(14, 60, .8); on = st(E.blot(4) + d * .6, -1.6 + 3 * bare, -.7 + 3 * bare) * st(K.e, 0, 5)
    q = ramp(.30 + .34 * d * E.per(K.i, .5, 1.3) + .14 * g + .12 * f, C[1] * .45, C[1], C[2], C[2] * 1.2); c = mix(c, q, on); h = h * (1 - on) + (.34 + (.40 * d + .05 * g + .035 * f) * thick) * on
    c, h = E.strew(c, h, int(130 * stones), 'slab', 8 * E.cm, [C[3], C[3] * .8, C[3] * 1.12], lift=.34, base=.50, rise=.1, vary=.7, dark=.6)
    m = st(E.blot(6), .2, .9) * stones; c = mix(c, C[1] * (.8 + .3 * f[..., None]), m * .8); return E.strew(c, h, int(900 * stars), 'crumb', 1.0 * E.cm, [C[2] * 1.25, C[2] * 1.05], lift=.08, base=.72, rise=0, where=on, tone=.2, dark=.25)
@kind('#17130f #42342a #705c4a #434a2a', 3.6, 1.15, .86)
def roots(E, C, many=9., thick=11., fine=1., mossy=.2, leaves=.2):
    c, h = earth(E, C[0], stones=300); hair = E.snakes(E.wander(int(60 * fine), 90 * E.cm, .10), .9 * E.cm); m = np.clip(.5 - hair.px, 0, 1) if fine else 0; c = mix(c, C[1] * .8, m * .85); h = h + m * .12; g = E.n(40, 200, .4)
    for q, R, N, up in ((0, .30, 2.6, 0), (1, .62, 1.3, .07), (2, 1., .8, .16)):
        r = thick * E.cm / 2 * R; W = E.wander(max(1, int(many * N)), 260 * E.cm, .10, step=5.); K = E.snakes(W, [[r * .15, r * .7, r, r * .95, r * .8, r * .5, r * .12] for _ in W]); on = np.clip(K.px * -1 / 1.4 + .5, 0, 1); z = np.sqrt(np.clip(1 - K.v ** 2, 0, 1)); bark = np.sin(K.v * 7 + E.n(3, 22) * 1.3) * .5 + .4 * np.sin(K.t * .11 + K.i) * (np.abs(K.v) < .8); sh = 1 - .5 * np.clip(1 - np.clip(K.px, 0, 99) / (r * .7 + 2), 0, 1) * (1 - on); c = c * sh[..., None]
        k = ramp(.10 + .62 * z + .15 * bark + .08 * g, C[1] * .4, C[1], C[2]); k = mix(k, C[3] * (.7 + .5 * z + .2 * g)[..., None], np.clip(mossy * 2.2 * st(E.blot(5) + z * .5, -.2, 1.2), 0, .9)); c = mix(c, k, on); h = h * (1 - on) + (.30 + up + (.18 + .30 * R) * z + .03 * bark) * on
    return E.strew(c, h, int(900 * leaves), 'beech', 4 * E.cm, [C[1] * 1.3, C[2] * .8, C[0] * 2.4], lift=.14, base=.5, rise=.1, tone=.25)
@kind('#1c1712 #4a3e30 #20242a #8a7a5c', 3.4, 1.05, .80)
def mud(E, C, tracks=.6, puddles=.3, stones=.3, slick=.5, ruts=0.):
    b, n = E.n(2, 30, 1.4), E.n(20, 200, .7); h = .50 + .12 * b + .016 * n
    if ruts: K = E.snakes([np.column_stack([np.linspace(0, S, 260), y + 26 * np.sin(np.linspace(0, TAU, 260) + p)]) for y, p in ((S * .30, 0), (S * .47, 0))], 9 * E.cm); h = h - ruts * .34 * np.clip(1 - K.v ** 2, 0, 1) * (K.m > 0) + ruts * .16 * np.exp(-((np.abs(K.px) - 4) / 9.) ** 2)
    for _ in range(int(34 * tracks)):                                      # boots: a sole, a heel, and what they pressed up beside them
        x, y, a = E.r.uniform(0, S), E.r.uniform(0, S), E.r.uniform(0, TAU); yy, xx = _mg(int(24 * E.cm)); L, W = 15 * E.cm, 5.6 * E.cm; u, v = (xx * math.cos(a) + yy * math.sin(a)) / L, (yy * math.cos(a) - xx * math.sin(a)) / W; d = np.minimum(1 - np.sqrt((u * .96) ** 2 + (v * (1.02 + .22 * np.cos(u * 4))) ** 2), .12 + np.abs(u + .32) * 3); p, q = (yy + y).astype(int) % S, (xx + x).astype(int) % S; k = E.r.uniform(.5, 1); h[p, q] += k * (-.30 * st(d, -.05, .16) * (1 + .22 * np.sin(u * 24) * (np.abs(v) < .8)) + .13 * np.exp(-((d + .14) / .10) ** 2))
    h = np.clip(h, 0, 1.2); c = ramp(.12 + .72 * h + .07 * n + .07 * E.blot(4), C[0] * .5, C[0], C[1], C[1] * 1.15); lo = np.quantile(h, .02 + .40 * puddles); w = st(lo - h, -.04, .03) if puddles else np.zeros((S, S)); c = mix(c, C[2] * (1 + .10 * E.n(1, 8))[..., None], w * .9); h = np.maximum(h, lo - .02)
    if stones: c, h = E.strew(c, h, int(300 * stones), 'crumb', 2.2 * E.cm, [C[1] * 1.3, C[3] * .7, C[0] * 1.6], lift=.20, base=.55, rise=.05, vary=.7); c, h = E.strew(c, h, int(120 * stones), 'straw', 7 * E.cm, C[3], wide=1.3, lift=.10, base=.6, rise=0)
    return c, h, .86 - .5 * w - slick * .30 * st(E.blot(5), -.4, 1.2)
@kind('#4a4034 #756753 #15110d #2a2018', 3.4, 1.05, .93)
def cracked(E, C, plate=34., curl=.6, gap=2.5, fine=.5, wholes=.2):
    K = E.cells((E.across * 100 / plate) ** 2, .3, .7, warp=9, wave=5); g = gap * E.cm / 2 * (1 + .5 * E.n(6, 40)); f = E.cells((E.across * 260 / plate) ** 2, .3, .5, warp=9, wave=20); r = np.clip(1 - f.e / (1.6 + 1.0 * E.n(4, 30)), 0, 1) * fine * (E.per(K.i) < .7); whole = st(E.blot(3), 1.9 - 3 * wholes, 2.5 - 3 * wholes); cr = (1 - st(K.e, g * .4, g + 1.6)) * (1 - whole); r = r * (1 - whole); up = np.clip(1 - np.abs(K.e - g - 5) / 13, 0, 1) * curl * (1 - whole); n, b = E.n(30, 240, .5), E.n(2, 14, 1.2)
    c = ramp(.42 + .13 * n + .12 * b + .30 * up, C[0] * .7, C[0], C[1]) * E.per(K.i, .80, 1.18)[..., None]; c = c * (1 - .55 * r)[..., None]; c = mix(c, C[2], np.clip(cr * 1.1, 0, 1)); fill = cr * st(E.blot(5), .2, 1.3); c = mix(c, C[3] * (1 + .2 * n)[..., None], fill * .7); return c, .52 + .22 * up + .05 * n + .05 * b - .5 * cr + .16 * fill - .18 * r
@kind('#1d1912 #37401f #7e7a45 #8a6a80', 3.2, .85, .94, sat=.42)
def grass(E, C, long=16., tufts=.6, bare=.2, flowers=.2, lie=.5, wind=0., many=1.):
    c, h = earth(E, C[0], stones=240); W = st(E.blot(5) * tufts + E.n(20, 80, .8) * .4, -1.7 + 3.2 * bare, -.6 + 3.2 * bare); T = E.n(1, 5) * 1.2 * (1 - .88 * wind) + .7 * wind; mat = E.n(60, 300, .3); c = mix(c, ramp(.4 + .25 * mat, C[1] * .4, C[1] * .9), W * .9); h = h + W * (.12 + .04 * mat); l = long * E.cm / 2; P = np.array([C[1], C[1] * .7 + C[2] * .3, C[2], C[2] * .8])
    for k in range(3): c, h = E.strew(c, h, int(2200 * many * (1 - .4 * bare)), 'needle', l * (1.1 - .15 * k), P[k:k + 2] * (.62 + .22 * k), wide=1.25, lift=.20, base=.34 + .12 * k, rise=.12, turn=T if lie > .15 else None, loose=1.35 - 1.1 * lie, bow=.16, where=W, tone=.22, dark=.30, vary=.5)
    return E.strew(c, h, int(420 * flowers), 'petal', 1.5 * E.cm, [C[3], C[3] * 1.25, C[2] * 1.3], lift=.1, base=.8, rise=0, where=st(E.blot(4), .2, 1.) * W, dark=.3) if flowers else (c, h)
@kind('#1f1a13 #8a7848 #141c1e #55602c', 3.4, .9, .80)
def reeds(E, C, water=.45, lying=1., long=38., scum=.3, stubs=.4):
    c, h = earth(E, C[0] * 1.1); b = E.blot(4); lo = np.quantile(b, water); w = st(lo - b, -.12, .10); rim = np.exp(-((b - lo - .16) / .13) ** 2); c = mix(c, C[0] * .55, rim * .6); c = mix(c, C[2] * (1 + .16 * E.n(1, 7))[..., None], w); h = h * (1 - w) + .20 * w; T = E.n(1, 3) * 1.1 + E.r.uniform(0, 3); D = np.clip(1.15 - .55 * w, 0, 1)
    if scum: s_ = w * st(E.blot(6), 1.4 - 2.6 * scum, 2. - 2.6 * scum); c, h = E.strew(c, h, 5200, 'crumb', .85 * E.cm, [C[3], C[3] * 1.35, C[3] * .75], lift=.03, base=.24, rise=0, where=s_, tone=.2, dark=.2)
    for k in (0, 1): c, h = E.strew(c, h, int(620 * lying), 'straw', long * E.cm / 2, [C[1] * (.55 + .35 * k), C[1] * (.8 + .25 * k), C[0] * 2.4], wide=2.0, lift=.20, base=.36 + .16 * k, rise=.14, turn=T, loose=.42 + .3 * k, bow=.05, where=D, tone=.2, dark=.4, vary=.5)
    if stubs: c, h = E.strew(c, h, int(300 * stubs), 'coin', 1.4 * E.cm, [C[1] * .8, C[1] * 1.1], lift=.45, base=.5, rise=0, where=st(E.blot(5), 0, .8), dark=.6)
    return c, h, .84 - .62 * w * (h < .3)
@kind('#7a6040 #ac8c60 #96794f #5a4a3a', 3.6, 1.05, .95)
def ripples(E, C, waves=13., sharp=.5, cross=.35, pebbles=.25, wander=1.):
    p = (E.Y / S * round(waves) + (E.n(1, 5, 1.1) * .30 + E.n(4, 14, 1.2) * .13) * wander) % 1; a = .72 + .16 * sharp; z = np.where(p < a, p / a, (1 - p) / (1 - a)); z = z ** (1 + sharp * .7); q = (E.X / S * round(waves * 1.9) + E.Y / S * 3 + E.n(1, 7, 1.2) * .5) % 1; z2 = np.abs(q * 2 - 1) ** 1.4; calm = st(E.blot(3), -1.7, .1); z = z * (.45 + .55 * calm) + cross * .40 * z2 * (1 - .7 * calm); g, b = E.n(120, 400, 0), E.n(2, 12, 1.2); c = ramp(.24 + .52 * z + .09 * g + .10 * b, C[0] * .72, C[0], C[1]); c = mix(c, C[2] * (1 + .2 * g)[..., None], st(1 - z, .7, 1.) * .5); h = .22 + .5 * z + .02 * g + .05 * b
    if pebbles: c, h = E.strew(c, h, int(420 * pebbles), 'crumb', 1.7 * E.cm, [C[3], C[3] * 1.5, C[2] * 1.2], lift=.16, base=.45, rise=0, where=st(E.blot(5), -.4, 1.4), vary=.8, tone=.25)
    return c, h
@kind('#b9b4a8 #857c72 #6e5a4c #a07a5a', 4.4, 1.25, .90, top=.52)
def salt(E, C, plate=70., ridge=.8, crumbs=.6, brine=.3, stain=.3):
    K = E.cells((E.across * 100 / plate) ** 2, .25, .5, warp=10, wave=14); f = E.cells((E.across * 300 / plate) ** 2, .25, .5, warp=8, wave=24); w = np.maximum(3.0 * E.cm * (1 + .35 * E.n(4, 40)), 2); r = np.exp(-(K.e / w) ** 2); r2 = np.exp(-(f.e / (w * .38)) ** 2) * .4 * st(E.blot(4), -.8, .8); n, g = E.n(8, 70, .9), E.n(70, 330, .2); top = np.clip(r * (.75 + .25 * g) + r2, 0, 1.2) * ridge; c = ramp(.30 + .09 * n + .07 * g + .62 * top, C[1] * .7, C[1], C[0] * .92, C[0] * 1.06); crack = np.clip(1 - K.e / 2.0, 0, 1) * st(E.n(6, 40), .1, .9); c = mix(c, C[2] * .6, crack * .75); h = .30 + .55 * top + .035 * n + .03 * g - .16 * crack
    m = st(E.blot(4), 1.8 - 2.6 * brine, 2.5 - 2.6 * brine) * (1 - np.clip(top * 1.3, 0, 1)); c = mix(c, C[2] * (1 + .1 * n)[..., None], m * .75); h = h - .08 * m; c = mix(c, C[3], stain * .55 * st(E.blot(3) + r * .4, .3, 1.8))
    if crumbs: c, h = E.strew(c, h, int(900 * crumbs), 'shard', 1.7 * E.cm, [C[0], C[0] * .9, C[1] * 1.2], lift=.18, base=.42, rise=.12, where=np.clip(r + .15, 0, 1), vary=.6, dark=.35)
    return c, h, .92 - .55 * m
@kind('#1e1a16 #6a6258 #857868 #4a4640', 2.6, 1.1, .88)
def gravel(E, C, big=4., mixed=.6, sunk=.2, sort=.5):
    c, h = earth(E, C[0]); P = np.array([C[1], C[2], C[3], C[1] * .8]); q = (E.across * 100 / big) ** 2
    for k, (m, lift) in enumerate(((2.1, .16), (1., .24))):
        K = E.cells(q * m, .12, .5 + .6 * mixed, warp=2.5, wave=30, long=1.18); r = K.size * .44; z = np.sqrt(np.clip(1 - (1 - np.clip(K.e / r, 0, 1)) ** 2, 0, 1)); keep = (E.per(K.i) > (.18 if k == 0 else .42 + .3 * sunk)) * st(K.e, .6, 2.2); keep = keep * (1 if k == 0 else st(E.blot(5)[K.y.astype(int) % S, K.x.astype(int) % S], -1.4 + sort, -.4 + sort)); a = E.per(K.i, 0, TAU); col = E.pick(K.i, P, .20) * (.42 + .60 * z + .05 * E.n(60, 300, .2) + .10 * (np.cos(a) * K.u + np.sin(a) * K.v) / K.size)[..., None]; c = mix(c, col, keep); h = h * (1 - keep) + (.30 + .20 * k + lift * z + E.per(K.i, -.05, .05)) * keep
    b, w = np.array([C[2] * 1.05, C[1], C[3]]), sunk * st(E.blot(4), -.2, 1.2); c, h = E.strew(c, h, int(130 * mixed), 'crumb', big * 1.05 * E.cm, b, lift=.34, base=.52, rise=.1, vary=.45, dark=.6); return mix(c, C[0] * 1.35 * (1 + .2 * E.n(40, 260, .4))[..., None], w * .85), h * (1 - w * .5) + .38 * w * .5
@kind('#191614 #4c4844 #7a746b #5e5046', 3.6, 1.2, .88)
def scree(E, C, big=16., slabs=.4, bare=.2, lie=.3):
    c, h = earth(E, C[0], stones=300); W = st(E.blot(3), -2.3 + 3 * bare, -1.1 + 3 * bare); P = np.array([C[1], C[2], C[3], C[1] * .75]); T = E.n(1, 4) if lie > .1 else None
    for k, (q, m, l) in enumerate(((.22, 2600, .18), (.5, 640, .24), (.85, 170, .32), (1.25, int(60 * slabs), .40))): c, h = E.strew(c, h, m, 'slab' if k > 1 else 'shard', big * q * E.cm / 2 * 1.25, P * (.80 + .09 * k), lift=l, base=.30 + .10 * k, rise=.10, turn=T, loose=2 * (1 - lie), where=W if k > 0 else np.clip(W + .3, 0, 1), vary=.5, tone=.17, dark=.6)
    return c * (1 + .09 * E.n(60, 320, .2))[..., None], h + .03 * E.n(30, 200, .4)
@kind('#33302c #736b60 #1a1614 #6c6e4c', 4.2, 1.9, .84)
def rock(E, C, strata=.5, cracks=.6, lichen=.2, worn=.3, steps=.6):
    b, f = E.n(3, 24, 1.3), E.n(40, 330, .5); a = np.zeros((S, S), np.float32); j = a.copy(); tone = a.copy()          # big faces, broken into smaller ones, broken again; each leans its own way and lies at its own height
    for m, w, long in ((16, .50, 1.9), (70, .30, 1.6), (300, .14, 1.4)): K = E.cells(m, .1, .9, warp=11, wave=7, long=1 + (long - 1) * strata * 2); q = E.per(K.i, 0, TAU); up = E.per(K.i, -1, 1); a += w * (.55 * up + .85 * (np.cos(q) * K.u + np.sin(q) * K.v) / K.size); j = np.maximum(j, np.clip(1 - K.e / (1.4 + 2.6 * w), 0, 1) * st(E.n(4, 30), -.9 - w, .4 - w)); tone += w * E.per(K.i, -1, 1)
    r = np.sin((E.Y / S * 9 + a * 1.6 + .22 * b) * TAU) * strata; h = .5 + (.42 * a * (.4 + steps * 1.2) + .06 * r) * (1.15 - .4 * worn) + .04 * b + .014 * f * (1.2 - worn); h = h * (1 - .3 * worn) + soft(h, 5) * .3 * worn; cr = E.cracks(int(16 * cracks), 330, 2.0, .25, 1.6) if cracks else 0; h = h - .22 * cr - .18 * j * steps
    c = ramp(.44 + .45 * (h - .5) + .045 * f + .05 * b + .34 * tone + .08 * r, C[0] * .65, C[0], C[1], C[1] * 1.12); c = mix(c, C[2], np.clip(cr * .8 + j * .55 * steps, 0, .9))
    if lichen: m = st(E.n(5, 60, 1.2) + .2 * E.n(40, 200, .4), 1.7 - 2.2 * lichen, 2.1 - 2.2 * lichen); c = mix(c, C[3] * (1 + .10 * E.n(50, 300, .3))[..., None], m * .5); h = h + .03 * m
    return c, h
@kind('#1a1712 #5a554c #79705f #4a5228', 2.6, 1.2, .74)
def cobble(E, C, big=13., round=.7, rows=.5, mossy=.3, lost=.05):
    K = E.cells((E.across * 100 / big) ** 2, .35 + .6 * rows, .35, warp=4, wave=22, long=1.12); r = K.size * (.22 + .34 * round); e = K.e - .7 * E.cm - .10 * K.size * round * np.clip(1 - K.e / (K.size * .3), 0, 1) * (np.hypot(K.u, K.v) / K.size); z = np.sqrt(np.clip(1 - (1 - np.clip(e / r, 0, 1)) ** 2, 0, 1)); f = E.n(50, 330, .3); gone = E.per(K.i) < lost; on = st(e, -.4, 1.6) * ~gone; j, jh = earth(E, C[0], fine=1.5); col = E.pick(K.i, [C[1], C[2], C[1] * .85 + .02], .15) * (.46 + .56 * z + .09 * f)[..., None]; col = col * (1 + .12 * st(z, .7, 1) * E.per(K.i, -1, 1))[..., None]; c = mix(j, col, on); h = jh * .75 * (1 - on) + (.30 + .52 * z + E.per(K.i, -.08, .08) + .02 * f) * on
    if mossy: m = st(E.blot(4) + (1 - z) * 1.6, 2.2 - 1.9 * mossy, 2.9 - 1.9 * mossy) * (1 - .8 * st(z, .85, 1)); c = mix(c, C[3] * (.75 + .3 * E.n(90, 330, .1))[..., None], m * .85); h = np.maximum(h, h * (1 - m) + (.36 + .05 * f) * m)
    return c, h
@kind('#1b1815 #5c564c #746b5c #4e4a44', 4.2, .9, .76)
def flags(E, C, big=60., pattern='courses', cracked=.25, lost=.02, worn=.5):
    px = big * E.cm
    if pattern == 'crazy': K = E.cells((S / px) ** 2 * 1.5, .2, .9, warp=9, wave=7); L = K.size
    else: K = E.courses(px * (1. if pattern == 'great' else .82), px * (1.3 if pattern == 'courses' else 1.05), .5, .16, .34 if pattern == 'courses' else .06, 2.2); L = px
    j = .55 * E.cm * (1 + .3 * E.n(5, 50)); e = K.e - j; on = st(e, -.5, 1.3); lip = np.clip(1 - e / (1.6 * E.cm), 0, 1); f, b = E.n(40, 330, .5), E.n(3, 30, 1.2); a = E.per(K.i, 0, TAU); tilt = (np.cos(a) * K.u + np.sin(a) * K.v) / L; cr = E.cracks(int(30 * cracked), 200, 1.6, .18, 1.2) * on; chip = st(E.n(8, 60, .6) + lip * 1.4, 1.5, 2.1); gone = E.per(K.i) < lost; g, gh = earth(E, C[0] * .7 + C[1] * .22, stones=200)
    c = E.pick(K.i, C[1:4], .10) * (1 + .11 * f + .10 * b + .10 * tilt - .18 * lip)[..., None]; c = c * (1 + .13 * worn * st(b, -.2, 1.6))[..., None]; c = mix(c, C[0], np.clip(cr * .8 + chip * .35, 0, .9)); keep = on * ~gone; c = mix(g, c, keep); h = gh * (1 - keep) + (.66 + .08 * tilt + E.per(K.i, -.07, .07) - .14 * lip ** 2 + .03 * f + .05 * b * worn - .20 * cr - .12 * chip) * keep; return c, h
@kind('#1f1b18 #6a4636 #7d5a44 #33282a', 2.8, 1., .88)
def brick(E, C, long=23., pattern='bond', burnt=.12, lost=.05, worn=.4):
    l = long * E.cm
    if pattern == 'bond': K = E.courses(l * .46, l, .5, .05, .05, 1.6); i, e, m, row = K.i, K.e, K.m, K.row
    else:
        N = max(4, int(round(S / (l / 2) / 4)) * 4); q = S / N; w1, w2 = E.n(1, 14, 1.3) * 1.5, E.n(1, 14, 1.3) * 1.5; x, y = (E.X + w1) % S / q, (E.Y + w2) % S / q; I, J = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = x - I, y - J
        if pattern == 'herring': k = (I - J) % 4; hor = k < 2; I0 = np.where(k == 1, I - 1, I) % N; J0 = np.where(k == 2, J - 1, J) % N; ex = np.where(k == 0, fx, np.where(k == 1, 1 - fx, np.minimum(fx, 1 - fx))); ey = np.where(k == 3, fy, np.where(k == 2, 1 - fy, np.minimum(fy, 1 - fy)))
        else: B = ((I // 2 + J // 2) % 2) == 0; hor = B; I0 = np.where(B, I - I % 2, I) % N; J0 = np.where(B, J, J - J % 2) % N; ex = np.where(B, np.where(I % 2 == 0, fx, 1 - fx), np.minimum(fx, 1 - fx)); ey = np.where(B, np.minimum(fy, 1 - fy), np.where(J % 2 == 0, fy, 1 - fy))
        i = (J0 * N + I0) * 2 + hor; m = N * N * 2; e = np.minimum(ex, ey) * q
    e = e - .55 * E.cm; on = st(e, -.4, 1.2); lip = np.clip(1 - e / (1.0 * E.cm), 0, 1); f, b = E.n(50, 330, .3), E.n(4, 40, 1.); dice = E.per(i); col = E.pick(i, [C[1], C[2], C[1] * .85 + C[2] * .1], .13); col = np.where((dice < burnt)[..., None], C[3] * (1 + .15 * f)[..., None], col); gone = (dice > 1 - lost); bite = st(E.n(12, 90, .5) + lip * (.6 + worn), 1.9 - .6 * worn, 2.5 - .6 * worn); g, gh = earth(E, C[0]); keep = on * ~gone * (1 - bite * .9)
    return mix(g, col * (1 + .13 * f + .08 * b - .16 * lip)[..., None], keep), gh * (1 - keep) + (.66 + E.per(i, -.08, .08) + .03 * f - .10 * lip ** 2) * keep
@kind('#1a1716 #7a7060 #4a2e2a #a08a5a', 3.2, .55, .50)
def tiles(E, C, big=20., pattern='check', figure='none', shape='square', lost=.05, glaze=.5):
    N = max(4, int(round(E.across * 100 / big / 2)) * 2); q = S / N; w = E.n(1, 10, 1.3) * 1.2
    if shape == 'square': x, y = (E.X + w) % S / q, (E.Y + w) % S / q; I, J = np.floor(x).astype(int), np.floor(y).astype(int); u, v = (x - I) * 2 - 1, (y - J) * 2 - 1; e = (1 - np.maximum(np.abs(u), np.abs(v))) * q / 2; i = J * N + I; two = (I + J) % 2
    elif shape == 'fish': a = E.X / q; b = E.Y / q * 2; R = np.floor(b).astype(int); best = np.full((S, S), -9.); i = np.zeros((S, S), int); u = np.zeros((S, S)); v = u.copy(); two = i.copy(); e = u.copy(); order = [2, 1, 0]            # scales: each row over the one behind it
    else: M = max(2, int(round(N * 1.1547 / 2)) * 2); hy = S / M; P = np.array([((ii + .5 * (jj % 2)) * q, (jj + .5) * hy) for jj in range(M) for ii in range(N)]); from scipy.spatial import cKDTree; D, K = cKDTree(P % S, boxsize=S).query(np.column_stack([(E.X + w).ravel() % S, (E.Y + w).ravel() % S]), k=2, workers=-1); i = K[:, 0].reshape(S, S); e = ((D[:, 1] ** 2 - D[:, 0] ** 2) / (2 * np.hypot(*wrap(P[K[:, 1]] - P[K[:, 0]]).T) + 1e-3)).reshape(S, S); u = wrap(E.X + w - P[i, 0]) / (q / 2); v = wrap(E.Y + w - P[i, 1]) / (q / 2); I, J = i % N, i // N; two = (I + (J % 3)) % 3 == 0
    if shape == 'fish':
        for k in order:                                                    # the ones further back first; the rim of the next lies over them
            jj = R - k; cx = (np.floor(a - .5 * (jj % 2)) + .5 + .5 * (jj % 2)); uu = (a - cx) * 2; vv = (b - jj) ; r = np.hypot(uu, vv * .98 - 0.) ; on_ = (r < 1.06) & (vv >= 0); jj2 = jj % (2 * N); ii = np.floor(cx).astype(int) % N
            e = np.where(on_, (1.06 - r) * q / 2, e); i = np.where(on_, jj2 * N + ii, i); u = np.where(on_, uu, u); v = np.where(on_, vv - .5, v); two = np.where(on_, (jj2 % 3) == 0, two)
        I, J = i % N, i // N
    e = e - .32 * E.cm; f, b = E.n(60, 330, .2), E.n(3, 40, 1.1)
    if pattern == 'border': two = ((J % 4) == 0) | ((I % 4) == 0)
    if pattern == 'quarters': two = (np.sign(u) * np.sign(v) > 0) ^ ((I + J) % 2 == 0)
    if pattern == 'field': two = E.per(i) < .10
    col = E.pick(i, [C[1], C[1] * .92, C[1] * 1.06], .08); col = np.where(np.asarray(two, bool)[..., None], E.pick(i, [C[2], C[2] * 1.12], .09), col); r = np.hypot(u, v); a = np.arctan2(v, u); turn = E.r.integers(0, 4, int(i.max()) + 1)[i] * math.pi / 2; F = None
    if figure == 'ring': F = np.abs(r - .58) < .11
    if figure == 'lozenge': d = np.abs(u) + np.abs(v); F = (np.abs(d - .82) < .10) | (d < .30)
    if figure == 'leaf': F = (r < .38 + .42 * np.abs(np.cos(2 * a)) ** 1.5) & (r > .12) & (np.abs(np.sin(2 * a)) > .07)
    if figure == 'eye': F = ((np.abs(v) < .52 * np.sqrt(np.clip(1 - (u / .86) ** 2, 0, 1))) & (np.abs(v) > .36 * np.sqrt(np.clip(1 - (u / .72) ** 2, 0, 1)))) | (r < .20)
    if figure == 'arcs': x, y = u * np.cos(turn) - v * np.sin(turn), u * np.sin(turn) + v * np.cos(turn); F = (np.abs(np.hypot(x + 1, y + 1) - 1) < .13) | (np.abs(np.hypot(x - 1, y - 1) - 1) < .13)
    if F is not None: fade = soft(F.astype(np.float32), .8) * (.86 - .6 * st(E.blot(5) + f * .3, .3, 1.5)); col = mix(col, C[3] * (1 + .1 * f)[..., None], fade)
    gone = E.per(i) > 1 - lost; crk = np.clip(1 - E.cells(420, .1, .6, warp=5).e / .9, 0, 1) * (E.per(i) < .22); keep = st(e, -.4, 1.) * ~gone; g, gh = earth(E, C[0] * .7 + C[1] * .15, stones=120); lip = np.clip(1 - e / (1.1 * E.cm), 0, 1); c = mix(g, col * (1 + .07 * f + .10 * b - .12 * lip - .5 * crk)[..., None], keep); return c, gh * (1 - keep) + (.66 + E.per(i, -.05, .05) - .10 * lip ** 2 - .14 * crk + .015 * f) * keep, .88 - glaze * .5 * keep * (1 - .6 * st(b, .3, 1.5))
@kind('#14110e #5a4632 #746049 #241d18', 3.0, .95, .84)
def planks(E, C, wide=22., long=190., gap=1., warp=.4, grain=1., old=.5, holes=0.):
    K = E.courses(wide * E.cm, long * E.cm, .37, .14, .3, .8 + 1.6 * warp); g = gap * E.cm / 2 * (1 + .35 * E.n(3, 30) * (.4 + old)); e = K.e - g; on = st(e, -.4, 1.2); c, z = timber(E, K, None, C[1:3], .15, grain, old); hv = K.v / (K.H / 2); cup = (hv ** 2 - .35) * .14 * E.per(K.i, -1, 1.4) * warp; tilt = hv * E.per(K.i, -.09, .09) * warp; h = .62 + z * .20 + cup + tilt + E.per(K.i, -.06, .06) * warp; lip = np.clip(1 - e / (.9 * E.cm), 0, 1); c = c * (1 - .30 * lip * (.5 + .5 * old))[..., None]
    for s_ in (-1, 1): d = np.hypot(np.abs(K.u) - K.L / 2 + 3.4 * E.cm, K.v - s_ * K.H * .27); m = d < 1.05 * E.cm; run = (np.abs(K.v - s_ * K.H * .27) < 1.4) & (np.abs(K.u) > K.L / 2 - 12 * E.cm); c = mix(c, C[3], run * .35 * old); c[m] = C[3] * 1.2; h[m] += .05
    if old > .3: split = np.clip(1 - np.abs(hv - E.per(K.i, -.5, .5) - .05 * E.n(2, 20)) * K.H / 2 / 1.3, 0, 1) * (E.per(K.i) < old * .55) * st(np.abs(K.u) / K.L * 2, .35, .8); c = mix(c, C[0], split * .85); h = h - .3 * split
    if holes: gone = (E.per(K.i) < holes * .22) | ((E.n(3, 18) + np.clip(1 - e / 12, 0, 1)) > 3.1 - 1.4 * holes); on = on * ~gone; void = np.array([.012, .012, .02]); c = mix(np.broadcast_to(void, c.shape).astype(np.float32), c, on); return c, np.where(on > .5, .34 + .66 * np.clip(h, 0, 1), np.where(gone, 0., .27))
    return mix(np.broadcast_to(C[0], c.shape), c, on), h * on + .16 * (1 - on)
@kind('#0f0e0f #7a6b55 #8c7c64 #3a302a', 3.2, .6, .70)
def deck(E, C, wide=15., long=420., trodden=.6, pegs=1., scars=.4, grates=0.):
    K = E.courses(wide * E.cm, long * E.cm, .31, .02, .12, .5); seam = .5 * E.cm; e = K.e - seam; on = st(e, -.3, .9); c, z = timber(E, K, None, C[1:3], .075, .7, .25); b = E.blot(3); way = st(b, -.3, 1.2) * trodden; c = c * (1 + .20 * way - .06)[..., None]; h = .60 + .10 * z - .06 * way + E.per(K.i, -.02, .02)
    if pegs: f = 46 * E.cm; pu = (K.u + K.L / 2 + E.per(K.row, 0, f)) % f - f / 2; d = np.hypot(pu, K.v - np.sign(E.per(K.i, -1, 1)) * K.H * .10); m = d < 1.15 * E.cm; ring = np.abs(d - 1.15 * E.cm) < .9; c = mix(c, C[1] * .72, m * .8); c = mix(c, C[3] * .6, ring * .7 * on)
    if scars: g_ = E.cracks(int(20 * scars), 120, 1.5, .05, .2); c = mix(c, C[2] * 1.12, g_ * .5 * on); h = h - .10 * g_; w = st(E.blot(5), 1.5 - scars, 2.2 - scars); c = mix(c, C[3], w * .5)
    tar = 1 - on; c = mix(c, C[0], tar); h = h * on + (.50 + .05 * E.n(5, 60)) * tar; ro = .74 - .30 * tar - .10 * way
    if grates: x, y = (E.X / S * 2) % 1 - .5, (E.Y / S * 2 + .25) % 1 - .5; d = np.maximum(np.abs(x), np.abs(y)) * S / 2; I = ((np.floor(E.X / S * 2) + 2 * np.floor(E.Y / S * 2 + .25)) % 4) < grates * 4 - .5; inn = (d < 34 * E.cm) & I; fr = (d < 39 * E.cm) & I; q = 6.2 * E.cm; hole = (np.abs((E.X / q) % 1 - .5) < .27) & (np.abs((E.Y / q) % 1 - .5) < .27) & inn; c = np.where(fr[..., None], C[1] * (.62 + .10 * E.n(40, 200, .4))[..., None], c); c = np.where(hole[..., None], C[0] * .5, c); h = np.where(fr, .74, h); h = np.where(hole, .10, h)
    return c, h, ro
@kind('#1c3448 #7fa0b0 #c4d6dc #a9b8c0', 4.4, .5, .24, top=.44, sat=.45)
def ice(E, C, cracks=.6, bubbles=.5, snow=.3, clear=.5, ridges=.2):
    b, d = E.n(1, 10, 1.6), E.n(3, 50, 1.4); t = .36 + .08 * b + .10 * d - .20 * (clear - .5); c = ramp(t, C[0] * .6, C[0], C[1] * .85, C[1]); K = E.cells(26, .1, .9, warp=10, wave=5); c = c * E.per(K.i, .86, 1.14)[..., None]; deep = np.clip(1 - K.e / 9, 0, 1) ** 2 * .3; c = mix(c, C[1], deep); h = .52 + .05 * b + E.per(K.i, -.03, .03)
    if cracks: a = E.cracks(int(20 * cracks), 420, 2.2, .10, 1.8); f = E.cracks(int(46 * cracks), 150, 1.2, .16, 1.); g_ = soft(a, 6) * 2.2; c = mix(c, C[2], np.clip(a * .85 + f * .55 + g_ * .30, 0, .95)); h = h - .16 * a - .05 * f
    if bubbles: c, _ = E.strew(c, h.copy(), int(620 * bubbles), 'coin', 1.3 * E.cm, [C[2] * .8, C[1]], lift=.0, k=.45, where=st(E.blot(4), 0, 1), vary=.8, dark=.05)
    if ridges: r = st(np.clip(1 - np.abs(K.e - 2) / 7, 0, 1) * st(E.n(3, 14), 1. - 2 * ridges, 1.8 - 2 * ridges), .1, .9); c = mix(c, C[2] * (1 + .1 * d)[..., None], r * .8); h = h + .34 * r * (1 + .3 * E.n(30, 160, .4))
    s_ = st(E.n(4, 60, 1.4) + .15 * E.n(30, 200, .5), 1.7 - 2.6 * snow, 2.6 - 2.6 * snow) if snow else np.zeros((S, S)); c = mix(c, C[3] * (1 + .06 * E.n(60, 330, .2))[..., None], s_ * .9); return c, h + s_ * .14, .20 + .72 * s_ + .1 * np.clip(d, 0, 1)
@kind('#6f7f92 #c2ccd6 #3a3833 #5a544a', 3.8, .7, .92, top=.52)
def snow(E, C, under='rock', shows=.2, drift=.6, prints=.4, crust=.4):
    b, w, f = E.n(1, 7, 1.5), E.n(3, 26, 1.4), E.n(60, 330, .2); rp = np.sin((E.Y / S * 11 + .45 * E.n(1, 6, 1.3) + .10 * w) * TAU) * .5 + .5; h = .60 + (.08 * b + .06 * w) * drift + .05 * rp * drift * st(E.blot(3), -.2, 1) + .012 * f
    if crust: K = E.cells(60, .1, .8, warp=16, wave=10); m = st(E.blot(3), .6 - crust, 1.6 - crust); h = h + .05 * m * E.per(K.i, -1, 1) - .05 * m * np.clip(1 - K.e / 3, 0, 1)
    P = np.zeros((S, S), np.float32)
    for p in E.wander(int(round(3 * prints)), 420 * E.cm, .03, step=34 * E.cm) if prints else ():
        for k, (x, y) in enumerate(p):                                     # somebody has gone here, one foot after the other
            d_ = p[min(k + 1, len(p) - 1)] - p[max(k - 1, 0)]; a = math.atan2(d_[1], d_[0]); x, y = x - math.sin(a) * 8 * E.cm * (k % 2 * 2 - 1), y + math.cos(a) * 8 * E.cm * (k % 2 * 2 - 1); yy, xx = _mg(int(20 * E.cm)); u, v = (xx * math.cos(a) + yy * math.sin(a)) / (14 * E.cm), (yy * math.cos(a) - xx * math.sin(a)) / (5.5 * E.cm); q = 1 - np.sqrt(u * u + v * v); o = np.ix_((np.arange(-yy.shape[0] // 2 + 1, yy.shape[0] // 2 + 1) + int(y)) % S, (np.arange(-yy.shape[0] // 2 + 1, yy.shape[0] // 2 + 1) + int(x)) % S); P[o] = np.maximum(P[o], st(q, -.05, .22)); h[o] += .05 * np.exp(-((q + .16) / .10) ** 2)
    h = h - .26 * P; c = ramp(.62 + .85 * (h - np.median(h)) / .5 + .04 * f, C[0] * .8, C[0], C[1], C[1] * 1.06); c = mix(c, C[0] * .75, P * .55)
    if shows: fn, C2, o = KINDS[under]; r = fn(E, np.array([C[2] * .6, C[2], C[3], C[3] * .8, C[2]])[:len(C2)]); m = st(E.n(5, 50, 1.1) + (r[1] - .5) * 2.2 - .3 * w, 2.3 - 2.9 * shows, 2.7 - 2.9 * shows); c = mix(c, r[0], m); h = h * (1 - m) + (r[1] * .7 - .02) * m
    return c, h
@kind('#2f2d2c #6c6966 #131211 #8a8478', 3.4, .75, .97)
def ash(E, C, drift=.6, char=.5, bones=.2, crust=.3, prints=.2):
    b, w, f = E.n(1, 9, 1.5), E.n(4, 40, 1.3), E.n(70, 330, .1); h = .42 + (.07 * b + .08 * w) * drift + .03 * f; c = ramp(.42 + .09 * b * drift + .13 * w + .10 * f, C[0] * .8, C[0], C[1], C[1] * 1.12)
    if crust: K = E.cells(150, .1, .8, warp=10, wave=14); m = st(E.blot(4), .9 - 1.4 * crust, 1.6 - 1.4 * crust); cr = np.clip(1 - K.e / 2.6, 0, 1) * m; c = mix(c, C[2] * 1.4, cr * .8); h = h + m * (.05 + .05 * np.exp(-((K.e - 5) / 4) ** 2)) - .2 * cr
    if prints: x = E.snakes(E.wander(int(5 * prints) + 1, 300 * E.cm, .05), 13 * E.cm); m = st(x.m, 0, .4); c = mix(c, C[0] * .9, m * .45); h = h - .09 * m
    c, h = E.strew(c, h, int(900 * char), 'shard', 1.5 * E.cm, [C[2], C[2] * 1.8, C[0] * .8], lift=.16, base=.46, rise=.08, vary=.7, where=st(E.blot(5), -.6, 1.2)); c, h = E.strew(c, h, int(90 * char), 'twig', 8 * E.cm, [C[2] * 1.2, C[2] * 2], wide=2.6, lift=.26, base=.5, rise=.05, vary=.6); return E.strew(c, h, int(120 * bones), 'bone', 6 * E.cm, [C[3], C[3] * .8], lift=.26, base=.52, rise=.05, vary=.6)
@kind('#17120f #4c4642 #e0521a #ffb648', 3.2, 1.15, .82, sat=.62)
def cinders(E, C, big=17., heat=.5, ash=.4, flow=.3, rough=.7):
    K = E.cells((E.across * 100 / big) ** 2, .12, .8, warp=9 + 22 * flow, wave=9, long=1 + flow); f, b = E.n(50, 330, .4), E.n(3, 40, 1.1); z = st(K.e, 0, K.size * .30); hot = st(E.blot(3) + E.per(K.i, -.5, .5), 1.4 - 2.6 * heat, 2.2 - 2.6 * heat); w = 1.1 * E.cm * (1 + .5 * E.n(6, 50)); g = np.exp(-(K.e / np.maximum(w, .8)) ** 2); fine = np.exp(-(E.cells(700, .1, .8, warp=9, wave=22).e / 1.3) ** 2) * .55 * st(E.n(4, 20), .1, 1.)
    c = ramp(.18 + .34 * z + .15 * f * rough + .12 * b, C[0] * .6, C[0], C[0] * 1.7 + .02, C[1]); c = mix(c, C[1] * (1 + .16 * f)[..., None], ash * .85 * st(E.blot(5) + z * .8, .5, 1.6)); glow = np.clip(np.maximum(g, fine) * hot, 0, 1); c = c * (1 - .5 * g)[..., None]; halo = np.clip(soft(glow, 7) * 1.5, 0, 1); c = c + halo[..., None] * C[2] * .16; c = mix(c, C[2] * .8, st(glow, .12, .45)); c = mix(c, C[3], st(glow, .55, .95) * .9); return c, .20 + .5 * z + E.per(K.i, -.08, .08) + .05 * f * rough - .2 * g, .84 - .3 * glow
@kind('#1c1712 #8a7a5c #a8987a #4a3828', 2.6, 1.1, .66)
def bones(E, C, many=1., long=26., small=1., set=0., old=.5):
    c, h = earth(E, C[0], stones=200); l = long * E.cm / 2; P = np.array([C[1], C[2], C[1] * .82, C[3] * 1.7])
    if set:                                                                # long bones laid side by side, ends to the eye here and there
        K = E.courses(4.6 * E.cm, long * E.cm, .5, .10, .12, 3); r = K.H / 2; v = K.v / r; z = np.sqrt(np.clip(1 - v * v, 0, 1)); kn = st(np.abs(K.u) / (K.L / 2), .74, .97); on = st(K.e, .2, 1.6); q = E.pick(K.i, P, .14) * (.45 + .60 * z + .12 * kn)[..., None]; c = mix(c, q, on * set); h = h * (1 - on) + (.42 + .34 * z + .10 * kn * z + E.per(K.i, -.05, .05)) * on
    m = many * (1 - .82 * set); c, h = E.strew(c, h, int(900 * small * m), 'crumb', 1.8 * E.cm, P, lift=.18, base=.32, rise=.08, vary=.6); c, h = E.strew(c, h, int(230 * m), 'rib', l * .8, P, wide=1.3 * E.cm, lift=.24, base=.38, rise=.14, bow=.42, tone=.18); c, h = E.strew(c, h, int(330 * m), 'bone', l, P, lift=.40, base=.42, rise=.18, vary=.4, tone=.16, dark=.65); c, h = E.strew(c, h, int(200 * small * m), 'bone', l * .34, P, lift=.24, base=.62, rise=.1, vary=.4); c, h = E.strew(c, h, int(130 * small * m), 'tooth', 1.6 * E.cm, P[:2] * 1.05, lift=.2, base=.7, rise=0)
    return mix(c, C[3] * (.7 + .3 * h)[..., None], old * .60 * st(E.blot(4) + E.n(30, 160, .5) * .35, .1, 1.7)), h
@kind('#5e5140 #b09a80 #8a6a5c #6a7278', 2.4, .95, .62)
def shells(E, C, many=1., big=6., broken=.6, snails=.3, weed=.2):
    c, h = earth(E, C[0], stones=500); P = np.array([C[1], C[2], C[3], C[1] * 1.12]); l = big * E.cm / 2; c, h = E.strew(c, h, int(3000 * broken * many), 'shard', l * .42, P * .92, lift=.16, base=.34, rise=.12, vary=.7, tone=.18, dark=.4); c, h = E.strew(c, h, int(900 * many), 'fan', l, P, lift=.30, base=.42, rise=.22, vary=.5, tone=.16, dark=.55, where=st(E.blot(4), -1.6, .1)); c, h = E.strew(c, h, int(420 * snails * many), 'snail', l * .72, P[[0, 3, 2]], lift=.36, base=.5, rise=.15, vary=.5); return E.strew(c, h, int(90 * weed), 'hair', 16 * E.cm, [C[3] * .5, C[0] * .6], wide=2.2, lift=.12, base=.66, rise=0, bow=.3, vary=.6) if weed else (c, h)
@kind('#4a4648 #a8685a #c09a84 #241c22', 3.0, 1.2, .80, sat=.42)
def coral(E, C, brain=.5, tubes=.6, fans=.3, big=22., dead=.4):
    f, b = E.n(50, 330, .3), E.n(2, 30, 1.3); c = ramp(.45 + .16 * f + .16 * b, C[0] * .6, C[0], C[0] * 1.4); h = .30 + .09 * b + .04 * f; P = np.array([C[1], C[2], C[1] * .75 + C[2] * .2]); K = E.cells((E.across * 100 / big) ** 2 * 1.2, .1, 1., warp=8, wave=9); q = E.per(K.i); d = np.sqrt(np.clip(1 - (1 - np.clip(K.e / (K.size * .46), 0, 1)) ** 2, 0, 1)); on = st(K.e, 1, 4); col = E.pick(K.i, P, .16); k = np.abs(E.n(22, 34, 0)) ; maze = 1 - st(k, .10, .55); m = on * (q < brain); c = mix(c, col * (.42 + .42 * d + .34 * (1 - maze))[..., None], m); h = h * (1 - m) + (.34 + .30 * d - .13 * maze) * m
    T = E.cells((E.across * 100 / 5.2) ** 2, .3, .5, warp=3); r = np.hypot(T.u, T.v) / (T.size * .42); u = on * ((q > brain) & (q < brain + tubes * .7)) * (r < 1.05) * (E.per(T.i) < .9); ring = np.exp(-((r - .72) / .22) ** 2); hole = st(.52 - r, 0, .2); c = mix(c, col * E.per(T.i, .8, 1.15)[..., None] * (.55 + .55 * ring)[..., None], u); c = mix(c, C[3], u * hole * .92); h = h * (1 - u) + (.44 + .30 * ring + .1 * d - .32 * hole + E.per(T.i, 0, .12)) * u
    if fans: c, h = E.strew(c, h, int(70 * fans), 'fan', big * .5 * E.cm, P * .95, lift=.16, base=.72, rise=.1, vary=.5, dark=.6)
    return mix(c, (c.mean(2, keepdims=True) * 1.15 + .02) * np.array([1.04, 1., .92]), dead * .8 * st(E.blot(3), -.3, 1.2)), h
@kind('#14110f #3a3b3c #5c5d5c #4a3a34', 3.4, .8, .56)
def plates(E, C, big=110., tread='none', rivets=1., rust=.5, painted=.3, dents=.4):
    px = big * E.cm; K = E.courses(px * .8, px * 1.15, .5, .08, .22, .8); j = .5 * E.cm; e = K.e - j; on = st(e, -.3, 1.); f, b, g = E.n(60, 330, .2), E.n(2, 20, 1.3), E.grain(120, 6); lap = np.clip(1 - np.abs(e - 5.5 * E.cm) / 1.6, 0, 1); a = E.per(K.i, 0, TAU); h = .60 + E.per(K.i, -.05, .05) + .05 * b * dents - .03 * lap; c = E.pick(K.i, [C[1], C[2] * .8 + C[1] * .2, C[1] * .85], .10) * (1 + .07 * f + .07 * g + .10 * b)[..., None]; P = st(E.per(K.i), 1 - painted - .02, 1 - painted) * st(E.n(4, 70, 1.) + .6 * st(e, 0, 20), -1.2, -.6) if painted else np.zeros((S, S)); c = mix(c, C[3] * (1 + .08 * f)[..., None], P * .85)
    if tread != 'none': q = 7.5 * E.cm; q = S / max(8, round(S / q)); x, y = E.X / q, E.Y / q; I = np.floor(x) + np.floor(y); u, v = x % 1 - .5, y % 1 - .5; s_ = np.where(I % 2 == 0, 1, -1); d = np.hypot((u + s_ * v) * .7071 / .34, (u - s_ * v) * .7071 / .085) if tread == 'lozenge' else np.abs((E.Y / q * 2) % 1 - .5) / .26; m = st(1.15 - d, 0, .25) * st(e, 7 * E.cm, 8 * E.cm); h = h + .13 * m; c = c * (1 + .24 * m * st(b, -1, .6))[..., None]
    if rivets: s_ = S / round(S / (11 * E.cm)); r = 1.15 * E.cm; du = np.abs((E.X % s_) - s_ / 2); dv = np.abs(K.H / 2 - np.abs(K.v) - 3.4 * E.cm); d1 = np.hypot(du, dv); du2 = np.abs((E.Y % s_) - s_ / 2); dv2 = np.abs(K.L / 2 - np.abs(K.u) - 3.4 * E.cm); d = np.minimum(d1, np.where(np.abs(K.v) < K.H / 2 - 6 * E.cm, np.hypot(du2, dv2), 99)); z = np.sqrt(np.clip(1 - (d / r) ** 2, 0, 1)); keep = z * on; h = h + .20 * keep; c = c * (1 + .28 * keep - .35 * np.clip(1 - np.abs(d - r - .8) / 1.6, 0, 1))[..., None]; wet = np.exp(-np.clip(d - r, 0, 99) / 6)
    else: wet = 0
    m = np.clip(rust * 1.6 * st(E.blot(5) + .5 * E.n(30, 200, .6) + 1.1 * np.exp(-np.clip(e, 0, 99) / 14) + .7 * wet, .3, 1.9), 0, .95); q = hexes('#5a3626')[0]; R = ramp(.5 + .25 * f + .2 * b, q * .5, q * .85, q * 1.3) if rust else c; c = mix(c, R, m); h = h + .03 * m * f; c = mix(np.broadcast_to(C[0], c.shape), c, on); return c, h * on + .22 * (1 - on), .46 + .42 * m + .1 * P + .3 * (1 - on)
@kind('#0a0a10 #3a3634 #5c5148 #2a1a12', 3.2, 1.1, .62, thru=1)
def grating(E, C, bars=9., cross=2.4, frame=140., bent=.2, clogged=.2):
    N = max(4, round(S / (bars * E.cm))); M = max(2, round(N / cross)); w = E.n(1, 6, 1.5) * 7 * bent; w2 = E.n(1, 6, 1.5) * 7 * bent; x, y = (E.X + w) % S, (E.Y + w2) % S; a = np.abs((y / S * N) % 1 - .5) * S / N; r = np.abs((x / S * M) % 1 - .5) * S / M; f, b = E.n(40, 330, .5), E.n(3, 40, 1.2); W1, W2 = bars * E.cm * .17, bars * E.cm * .12; col = ramp(.42 + .17 * f + .18 * b, C[3], C[1], C[2]); c = np.zeros((S, S, 3), np.float32) + C[0] * .6; h = np.zeros((S, S), np.float32)
    def lay(d, wd, base, twist=None): z = np.sqrt(np.clip(1 - (d / wd) ** 2, 0, 1)); t = 1 if twist is None else .72 + .28 * twist; m = np.clip(wd - d + .5, 0, 1); return m, col * (.55 + .55 * z * t)[..., None], base + .22 * z * t
    for m, k, z in (lay(r, W2, .42, np.sin(y / S * TAU * round(N * 2.2))), lay(a, W1, .58)): c = mix(c, k, m); h = np.where(m > .5, z, h)
    d = np.hypot(a, r); m = d < W1 * 1.5; c[m] = (col * 1.2)[m]; h[m] = .86; F = max(1, round(S / (frame * E.cm))); fr = np.minimum(np.abs((x / S * F) % 1 - .5), np.abs((y / S * F + .5) % 1 - .5)) * S / F; m, k, z = lay(fr, 4.2 * E.cm, .66); c = mix(c, k, m); h = np.where(m > .5, np.minimum(z, .82), h)
    if clogged: q = st(E.blot(5), 1.9 - 2.4 * clogged, 2.3 - 2.4 * clogged) * (h < .3); c = mix(c, C[3] * (1.3 + .4 * f)[..., None], q); h = np.where(q > .5, .36 + .03 * f, h)
    return c, h
@kind('#4a1c1e #a08050 #26303a #7a6a50', 3.2, .4, .96, sat=.52)
def carpet(E, C, figure='lozenge', big=46., worn=.4, moth=.2, border=0.):
    N = max(2, round(S / (big * E.cm))); N += N % 2; q = S / N; w = E.n(1, 5, 1.5) * 5; x, y = (E.X + w) / q, (E.Y + E.n(1, 5, 1.5) * 5) / q; I = np.floor(x) + np.floor(y); u, v = x % 1 * 2 - 1, y % 1 * 2 - 1; a, r = np.arctan2(v, u), np.hypot(u, v); d = np.abs(u) + np.abs(v); g = np.zeros((S, S), int)
    if figure == 'lozenge': g[np.abs(d - 1) < .10] = 1; g[np.abs(d - .72) < .055] = 2; g[(d < .40)] = 2; g[(d < .22)] = 1; g[(r < .30) & (np.minimum(np.abs(u), np.abs(v)) < .05)] = 1; g[(np.abs(d - 1.45) < .12)] = 2
    if figure == 'vine': m = np.abs(u - .55 * np.sin(y * math.pi * 1.)) ; g[m < .06] = 1; k = np.abs((y * 3) % 1 - .5); s_ = np.sign(np.sin(y * 3 * math.pi)); lx = u - .55 * np.sin(y * math.pi) - s_ * .24; g[(np.hypot(lx / .20, k / .30) < 1)] = 1; g[(np.hypot(lx / .11, k / .17) < 1)] = 2; z = np.hypot(np.abs(u) - 1, v); g[z < .22] = 2; g[z < .12] = 1; g[np.abs(z - .29) < .03] = 1
    if figure == 'stripe': k = (x * 2) % 1; g[(k < .16) | (k > .84)] = 1; g[np.abs(k - .5) < .11] = 2; g[(np.abs(k - .5) < .05) & ((y * 6) % 1 < .5)] = 1; g[(np.abs(k - .27) < .025) | (np.abs(k - .73) < .025)] = 2
    if figure == 'scale': jj = np.floor(y * 2); xx = (x + .5 * (jj % 2)) % 1 * 2 - 1; yy = (y * 2) % 1; r = np.hypot(xx, yy); g[np.abs(r - .93) < .09] = 1; g[np.abs(r - .62) < .05] = 2; g[(r < .30)] = 2; o = r > 1.02; g[o & (np.hypot(np.abs(xx) - 1, yy - 1.) < .42)] = 1
    if figure == 'eyes': e = np.abs(v) - .52 * np.sqrt(np.clip(1 - (u / .9) ** 2, 0, 1)); g[np.abs(e) < .07] = 1; g[r < .34] = 2; g[r < .15] = 1; g[(np.abs(e - .22) < .035)] = 2; z = np.hypot(np.abs(u) - 1, np.abs(v) - 1); g[z < .20] = 1
    if border: k = np.abs(E.X / S - .5) * 2; g = np.where(k > 1 - border * .3, np.where(((E.Y / S * N * 2) % 1 < .5) ^ (k > 1 - border * .15), 1, 2), g)
    T = 200; wv = .5 + .25 * np.sin(E.X / S * TAU * T) + .25 * np.sin(E.Y / S * TAU * T * 1.0) * np.sign(np.sin(E.X / S * TAU * T / 2)); f, b, l = E.n(60, 330, .2), E.n(2, 24, 1.3), E.grain(120, 7); c = np.array([C[0], C[1], C[2]])[g].astype(np.float32); c = soft(c, .7) * (.90 + .20 * wv + .07 * f + .06 * l + .08 * b)[..., None]; h = .55 + .10 * wv + .06 * (g > 0) + .10 * b * .5
    W = st(E.blot(3) + .4 * E.n(30, 150, .5), 1.3 - 1.9 * worn, 2.4 - 1.9 * worn) * .85; c = mix(c, C[3] * (.80 + .25 * wv + .1 * l)[..., None], W); h = h - .10 * W
    if moth: o = st(E.n(9, 60, .7) + W * .8, 2.6 - 1.2 * moth, 2.8 - 1.2 * moth); c = mix(c, C[0] * .25 + .02, o * .9); h = h - .3 * o
    return c, h
@kind('#a8997a #8f7f62 #2a221c #5a3c26', 2.6, .75, .92, top=.52)
def pages(E, C, big=24., written=.7, burnt=.15, torn=.3, bare=.05):
    c, h = earth(E, C[3] * .7); l = big * E.cm / 2; P = np.array([C[0], C[1], C[0] * .9 + .03, C[1] * .82]); ink = C[2]; W = st(E.blot(3), -2.6 + 2.6 * bare, -1.6 + 2.6 * bare); n = int(S * S / (l * l * 4 * .7) * 2.1)
    for k in (0, 1): c, h = E.strew(c, h, n, 'page', l * (1 + .1 * k), P * (.70 + .22 * k), lift=.10, base=.30 + .16 * k, rise=.18, bow=.02, where=W, tone=.10, dark=.55, vary=.35, ink=tuple(ink * (.8 + .5 * (1 - written)) + (1 - written) * .25))
    c, h = E.strew(c, h, int(420 * torn), 'glass', l * .34, P, lift=.10, base=.68, rise=.06, tone=.1, vary=.6, dark=.45); b = E.blot(4) + .25 * E.n(30, 150, .6)
    if burnt: m = st(b, 1.9 - 2.2 * burnt, 2.0 - 2.2 * burnt); rim = np.clip(1 - np.abs(b - 1.86 + 2.2 * burnt) / .22, 0, 1); c = mix(c, C[3] * .75, rim * .75); c = mix(c, np.array([.035, .03, .03]), m * .9); h = h - .12 * m
    return mix(c, C[3], .28 * st(E.blot(4), .3, 1.8)), h
@kind('#4a1512 #8a3430 #b08a6a #5a2038', 2.0, 1., .40, sat=.68)
def flesh(E, C, fibre=.6, fat=.35, veins=.6, pores=.3, lumps=.5):
    b, f = E.n(1, 12, 1.5), E.n(50, 330, .4); T = E.n(1, 4, 1.2); g = E.grain(110, 3); g2 = E.grain(110, 3, True); g = np.where(T > 0, g, g2); g = g * st(np.abs(T), .05, .5); K = E.cells(70, .1, 1., warp=20, wave=6, long=1.5); d = np.sqrt(np.clip(1 - (1 - np.clip(K.e / (K.size * .5), 0, 1)) ** 2, 0, 1)); h = .36 + .28 * d * lumps + .10 * b + .055 * g * fibre + .02 * f; c = ramp(.34 + .20 * d * lumps + .16 * b + .13 * g * fibre + .06 * f, C[0] * .7, C[0], C[1], C[1] * 1.18); sk = np.clip(1 - K.e / 6, 0, 1) * lumps; c = mix(c, C[2] * .85, sk * .45)
    if fat: q = E.blot(6) + .3 * E.n(20, 90, .6); m = st(q, 1.5 - 2.1 * fat, 1.8 - 2.1 * fat); k = E.cells(1500, .1, .6, warp=4); z = np.sqrt(np.clip(1 - (1 - np.clip(k.e / (k.size * .45), 0, 1)) ** 2, 0, 1)); c = mix(c, C[2] * (.62 + .42 * z)[..., None], m * .9); h = h * (1 - m) + (.50 + .16 * z + .08 * b) * m
    if veins: A = E.wander(int(13 * veins), 420, .16, step=4); B = [q - q[0] + p[E.r.integers(0, len(p))] for p in A for q in E.wander(3, 170, .2, step=4)]; v = E.snakes(A + B, [[6.5, 5, 2.4]] * len(A) + [[3.6, 1.4]] * len(B)); m = np.clip(.5 - v.px / 1.6, 0, 1); z = np.sqrt(np.clip(1 - v.v ** 2, 0, 1)); c = c * (1 - .35 * np.clip(1 - np.clip(v.px, 0, 99) / 7, 0, 1))[..., None]; c = mix(c, C[3] * (.65 + .6 * z)[..., None], m * .85); h = h + .13 * z * m
    if pores: k = E.cells(520, .1, .9); r = np.hypot(k.u, k.v) / k.size; m = (E.per(k.i) < pores) * st(E.blot(4), -.2, .8); o = st(.20 - r, 0, .07) * m; ring = np.exp(-((r - .27) / .07) ** 2) * m; c = mix(c, C[0] * .25, o * .9); c = c * (1 + .28 * ring)[..., None]; h = h + .12 * ring - .28 * o
    return c, h, .40 + .16 * st(E.blot(4), -.5, 1.2)
@kind('#1a1c34 #4a4a80 #a8b0d0 #7ad0e0', 3.4, 1.25, .30, sat=.5)
def crystal(E, C, big=30., facets=.7, glow=.4, dust=.2, needles=.3):
    K = E.cells((E.across * 100 / big) ** 2, .15, 1., warp=0); a = E.per(K.i, 0, TAU); n = 5; r = K.size * .62; u, v = K.u / r, K.v / r; P = np.stack([np.cos(a + k * TAU / n) * u + np.sin(a + k * TAU / n) * v for k in range(n)]); w = P.max(0); who = P.argmax(0); top = E.per(K.i, .15, .5); lean = (np.cos(a * 3) * u + np.sin(a * 3) * v) * .22; h = np.where(w < top, .80, .80 - (w - top) * .62) * facets + (1 - facets) * .6 + lean + E.per(K.i, -.10, .10); lite = E.r.uniform(.62, 1.35, (int(K.i.max()) + 1, n + 1))[K.i, np.where(w < top, n, who)]; f = E.n(3, 40, 1.2); g = E.grain(140, 3); edge = np.clip(1 - np.abs(w - top) / .05, 0, 1); q = np.sort(P, 0); edge = np.maximum(edge, np.clip(1 - (q[-1] - q[-2]) / .06, 0, 1) * (w > top)); c = ramp(.30 * lite + .10 * f + .04 * g, C[0] * .7, C[0], C[1], C[2]); c = c * (.6 + .4 * lite)[..., None]; c = mix(c, C[2], edge * .42); j = np.clip(1 - K.e / 2.4, 0, 1); c = mix(c, C[0] * .35, j * .8); h = h - .3 * j
    if needles: c, h = E.strew(c, h, int(240 * needles), 'needle', 8 * E.cm, [C[2] * .9, C[1] * 1.3], wide=2.6, lift=.26, base=.66, rise=.08, where=st(E.blot(4), .2, 1.2), tone=.2, vary=.6)
    if glow: V = E.cracks(int(26 * glow), 220, 2.0, .16, 1.4); hz = np.clip(soft(V, 7) * 3, 0, 1); c = c + hz[..., None] * C[3] * .16; c = mix(c, C[3] * 1.15, V * .8)
    if dust: m = st(E.blot(4), 1.6 - 2.2 * dust, 2.4 - 2.2 * dust) * st(h, .4, .8); c = mix(c, np.full(3, C[2].mean() * .62), m * .7); return c, h, .26 + .6 * m
    return c, h, .26
@kind('#7686a0 #d0d4da #35507a #d8b480', 5.0, .75, .97, top=.52)
def cloud(E, C, puff=90., rifts=.25, wisps=.6, gild=.3, deep=.6):
    h = np.zeros((S, S), np.float32); q = (E.across * 100 / puff) ** 2
    for k, w in ((1., .46), (3.2, .28), (10., .15), (32., .08)): K = E.cells(q * k * 1.6, .05, 1., warp=16 / k ** .4, wave=5 * k ** .5); h = h + w * np.sqrt(np.clip(1 - (1 - np.clip(K.e / (K.size * .55), 0, 1)) ** 2, 0, 1)) * E.per(K.i, .6, 1.)
    h = soft(h, 1.4); h = (h - h.mean()) / h.std(); f, b = E.n(12, 120, 1.), E.n(1, 6, 1.5); h = .52 + .15 * h * (.5 + deep) + .05 * b; o = st(E.blot(3) - (h - .5) * 2.6, 2. - 2.4 * rifts, 3. - 2.4 * rifts) if rifts else np.zeros((S, S)); t = np.clip((h - .2) / .6, 0, 1); c = ramp(t * .95 + .03 * f, C[0] * .80, C[0], C[1] * .93, C[1] * 1.05); c = mix(c, C[2] * (1 + .12 * f)[..., None], o * .85); h = h - .22 * o
    if wisps: K = E.snakes(E.wander(int(15 * wisps), 600, .02, turn=.3, step=6), [[2, 24, 30, 2]] * int(15 * wisps)); m = st(K.m + .22 * f, .05, .9) * .5; c = mix(c, C[1], m); h = h + .05 * m
    return mix(c, C[3], gild * .8 * st(t + .20 * b, .62, 1.1)), h
@kind('#454547 #888784 #5f5c5a #8a7a4a', 4.4, 1.3, .96)
def moon(E, C, craters=1., stones=.4, prints=.1, glass=.2, fine=.5):
    b, w, f = E.n(1, 10, 1.6), E.n(8, 80, .9), E.n(80, 380, 0); h = .50 + .06 * b + .03 * w + .012 * f * (.5 + fine); T = np.zeros((S, S), np.float32)
    for k, (n, R) in enumerate(((5, 34), (16, 17), (60, 8), (240, 3.6), (900, 1.7))):
        for _ in range(int(n * craters * (1 if k < 4 else fine * 1.6))):
            x, y, r = E.r.uniform(0, S), E.r.uniform(0, S), R * E.cm / 2 * E.r.uniform(.6, 1.35); q = int(r * 1.9) + 2; yy, xx = _mg(q); d = np.hypot(xx, yy) / r * (1 + .10 * np.sin(np.arctan2(yy, xx) * 3 + x)); k_ = E.r.uniform(.35, 1.); o = np.ix_((np.arange(-q, q + 1) + int(y)) % S, (np.arange(-q, q + 1) + int(x)) % S); amp = .42 * k_ * min(1, (R / 17) ** .55); h[o] += amp * (np.where(d < 1, -(1 - d * d) * .95 + .42 * d ** 6, .42 * np.exp(-((d - 1) / .26) ** 2)) - .0); T[o] += (.30 * np.exp(-((d - 1.05) / .20) ** 2) - .26 * np.clip(1 - d, 0, 1)) * k_
    c = ramp(.44 + .05 * b + .06 * w + .045 * f + 1.15 * T, C[0] * .72, C[0], C[1], C[1] * 1.08); c, h = E.strew(c, h, int(620 * stones), 'crumb', 2.2 * E.cm, [C[2], C[1] * .95, C[2] * .75], lift=.26, base=.50, rise=.05, vary=.85, tone=.18, dark=.55); c, h = E.strew(c, h, int(26 * stones), 'slab', 12 * E.cm, [C[2], C[2] * 1.2], lift=.40, base=.5, rise=0, vary=.5, dark=.6)
    if prints: K = E.snakes(E.wander(int(3 * prints + 1), 900, .02, step=4), 7 * E.cm); m = st(K.m, 0, .15); bar_ = np.abs((K.t / (4.6 * E.cm)) % 1 - .5) < .26; h = h - m * (.05 + .05 * bar_); c = c * (1 - .12 * m - .10 * m * bar_)[..., None]
    return E.strew(c, h, int(300 * glass), 'glass', 1.2 * E.cm, [C[3], C[3] * 1.4], lift=.12, base=.6, rise=0, where=st(E.blot(5), .3, 1.2)) if glass else (c, h)
@kind('#8a8680 #2e2c30 #4c4744 #8a6c34', 4.0, .4, .30)
def marble(E, C, pattern='check', big=100., veins=.6, metal=.6, cracked=.2, lost=.015):
    N = max(2, int(round(E.across * 100 / big / 2)) * 2); q = S / N; w = E.n(1, 6, 1.5) * .9; x, y = (E.X + w) % S / q, (E.Y + w) % S / q; I, J = np.minimum(np.floor(x), N - 1).astype(int), np.minimum(np.floor(y), N - 1).astype(int); u, v = x - I - .5, y - J - .5; e = (.5 - np.maximum(np.abs(u), np.abs(v))) * q; i = J * N + I; two = (I + J) % 2 == 0; line = np.full((S, S), 99., np.float32); r, a = np.hypot(u, v), np.arctan2(v, u)
    if pattern == 'field': two = E.per(i) < .12
    if pattern == 'star8': d1, d2 = np.maximum(np.abs(u), np.abs(v)), (np.abs(u) + np.abs(v)) * .7071; s_ = np.minimum(d1, d2) - .30; two = s_ < 0; line = np.abs(s_) * q; inn = np.maximum(d1, d2) - .19; line = np.minimum(line, np.abs(inn) * q); two = np.where(inn < 0, False, two); i = i * 2 + two; e = np.where(s_ < 0, 99, e)
    if pattern == 'rings': s_ = r - .43; two = (s_ < 0) & (r > .30); line = np.minimum(np.abs(s_), np.abs(r - .30)) * q; line = np.minimum(line, np.abs(r - .10) * q); two = two | (r < .10); i = i * 3 + (r < .43) + (r < .30); e = np.where(r < .43, 99, e)
    if pattern == 'bands': k = np.minimum(np.abs((E.X / S * N / 2) % 1 - .5), np.abs((E.Y / S * N / 2) % 1 - .5)) * q * 2; s_ = k - .13 * q; two = s_ < 0; line = np.abs(s_); e = np.where(two, 99, e)
    f = E.n(60, 330, .3); v1, v2, on1, on2 = np.abs(E.n(1, 26, 1.75)), np.abs(E.n(2, 60, 1.6)), st(E.n(1, 8), -1., .7), st(E.n(1, 8), -.6, 1.); V = np.clip(1 - v1 / .045, 0, 1) ** .7 * on1 + .30 * np.exp(-v1 / .16) * on1; V2 = np.clip(1 - v2 / .05, 0, 1) * on2; b = E.n(2, 16, 1.4); A = C[0] * (1 + .09 * b + .02 * f)[..., None]; A = mix(A, C[2], np.clip((V * 1.3 + V2 * .8) * veins, 0, .9)); B = C[1] * (1 + .14 * b + .04 * f)[..., None]; B = mix(B, C[0] * .85, np.clip((V2 * 1.0 + V * .8) * veins, 0, .75)); c = np.where(np.asarray(two, bool)[..., None], B, A) * E.per(i, .94, 1.06)[..., None]; j = np.clip(1.4 - e, 0, 1); gone = E.per(J * N + I) > 1 - lost; cr = E.cracks(int(18 * cracked), 330, 1.4, .16, 1.2); c = mix(c, C[1] * .35, np.clip(j * .8 + cr * .8, 0, .9)); h = .66 + E.per(J * N + I, -.02, .02) - .2 * j - .14 * cr; ro = .24 + .10 * np.abs(b) + .4 * cr
    if metal: m = np.clip(.42 * E.cm * 1.6 - line + .5, 0, 1) * (st(E.blot(5), -1.6, -1.2) if metal < .95 else 1); m = m if pattern not in ('check', 'field') else np.clip(.8 * E.cm - np.hypot(np.abs(u) - .5, np.abs(v) - .5) * q * .22 + .5, 0, 1); c = mix(c, C[3] * (1 + .10 * f)[..., None], m * .9); h = h + .03 * m
    g, gh = earth(E, C[1] * .8 + C[2] * .1, stones=120); d = st(E.blot(4), .6, 2.) * .4; c = mix(c, C[2] * .8, d); c = np.where(gone[..., None], g, c); return c, np.where(gone, gh, h), np.where(gone, .9, ro + .4 * d)
@kind('#15130f #4a4a4a #6a6864 #6c6a46', 3.4, 1.3, .80)
def hexes_(E, C, big=38., step=.6, lost=.1, mossy=.2, rings=.4):
    N = max(3, int(round(E.across * 100 / big))); M = max(2, int(round(N * 1.1547 / 2)) * 2); P = np.array([((i + .5 * (j % 2)) / N * S, (j + .5) / M * S) for j in range(M) for i in range(N)]) + E.r.normal(0, S / N * .055, (N * M, 2)); from scipy.spatial import cKDTree; D, k = cKDTree(P % S, boxsize=S).query(np.column_stack([E.X.ravel(), E.Y.ravel()]), k=4, workers=-1); w = np.linalg.norm(wrap(P[k[:, 1:]] - P[k[:, :1]]), axis=2); e = ((D[:, 1:] ** 2 - D[:, :1] ** 2) / (2 * w + 1e-3)).min(1).reshape(S, S).astype(np.float32); i = k[:, 0].reshape(S, S); u = wrap(E.X - P[i, 0]) / (S / N / 2); v = wrap(E.Y - P[i, 1]) / (S / N / 2)
    e = e - .5 * E.cm; on = st(e, -.4, 1.4); f, b = E.n(50, 330, .3), E.n(3, 30, 1.2); a = E.per(i, 0, TAU); tilt = (np.cos(a) * u + np.sin(a) * v) * E.per(i, .02, .10); lip = np.clip(1 - e / (1.5 * E.cm), 0, 1); low = (E.per(i) < lost) * .30; ring = np.sin(np.hypot(u, v) * 11 + a) * .02 * rings; g, gh = earth(E, C[0]); z = E.per(i, -.18, .18) * step - low; c = E.pick(i, C[1:3], .10) * (.94 + .10 * f + .09 * b + .8 * tilt - .20 * lip + .45 * z + 2.2 * ring)[..., None]; c = mix(g, c, on); h = gh * .6 * (1 - on) + (.60 + z + tilt + ring - .14 * lip ** 2 + .02 * f) * on
    if mossy: m = st(E.blot(5) + .3 * E.n(40, 200, .4) - z, 1.6 - 1.8 * mossy, 2.1 - 1.8 * mossy); c = mix(c, C[3] * (.85 + .25 * f)[..., None], m * .7)
    return c, h
@kind('#241d15 #8a7446 #a8905c #6a5636', 2.8, .85, .88)
def litter(E, C, of='straw', many=1., big=5., bare=.2, lie=.3):
    c, h = earth(E, C[0], stones=200); P = C[1:4]; W = st(E.blot(3), -2.2 + 3 * bare, -.9 + 3 * bare); l = big * E.cm / 2 * dict(straw=2.6, hair=6., feather=2.2, page=3., rib=3, bone=2.6, twig=3).get(of, 1.); r = max(.045, LONG.get(of, .5)); n = min(5200, int(many * S * S / (l * l * 4 * r) * dict(straw=.9, hair=.9).get(of, 1.5))); T = E.n(1, 4) * 1.3; k = dict(hair=1.1, straw=1.7, twig=2.4, rib=2.6).get(of)
    for q in (0, 1): c, h = E.strew(c, h, n // 2, of, l * (1.05 - .1 * q), P * (.66 + .30 * q), wide=k, lift=.24, base=.32 + .18 * q, rise=.18, turn=T if lie > .1 else None, loose=1.6 * (1 - lie), bow=dict(hair=.45, straw=.05, rib=.4).get(of, .02), where=W if q else np.clip(W + .35, 0, 1), tone=.18, dark=.45 if l > 6 else .3, vary=.45)
    return c, h
@kind('#7a6a54 #665440 #8a7a66 #b09a70', 3.6, .75, .86)
def hide(E, C, pieces=9., stitch=1., folds=.6, hair=.3, stain=.4):
    K = E.cells(pieces * 1.4, .15, .8, warp=18, wave=4); a = E.r.integers(0, 2, int(K.i.max()) + 1)[K.i]; f, b = E.n(40, 330, .5), E.n(2, 30, 1.3); g = np.where(a > 0, E.grain(120, 6), E.grain(120, 6, True)); q = np.abs(E.n(2, 16, 1.)); fold = np.clip(1 - q / .13, 0, 1) * folds; h = .50 + .10 * b * folds + .22 * fold + .035 * f + .05 * g * hair; c = E.pick(K.i, C[:3], .10) * (1 + .07 * f + .10 * b + .14 * fold + .16 * g * hair)[..., None]; sm = np.clip(1 - K.e / 2.2, 0, 1); lap = np.exp(-((K.e - 7) / 5) ** 2); c = c * (1 - .7 * sm)[..., None]; h = h - .25 * sm + .12 * lap
    if stitch: gx, gy = np.gradient(soft(K.e, 3.)); ang = np.arctan2(gx, gy); along = E.X * -np.sin(ang) + E.Y * np.cos(ang); m = (np.abs(((along / (4.2 * E.cm)) % 1) - .5) < .13) * (K.e < 3.4 * E.cm); m = np.clip(soft(m.astype(np.float32), .7) * 1.2, 0, 1); c = mix(c, C[3] * (1 + .1 * f)[..., None], m * .9); h = h + .20 * m; o = np.hypot(((along / (4.2 * E.cm)) % 1 - .5) * 4.2 * E.cm, K.e - 3.6 * E.cm) < 1.4; c[o] *= .4
    s_ = E.blot(4); c = mix(c, C[1] * .45, stain * .75 * st(s_, .3, 1.7)); return mix(c, C[1] * .35, stain * .5 * np.clip(1 - np.abs(s_ - .75) / .10, 0, 1)), h
@kind('#a08c62 #857044 #2a221a #3a3028', 2.6, .9, .42, top=.50, sat=.42)
def wax(E, C, pools=1., drips=.6, soot=.4, thick=.7):
    c, h = earth(E, C[3]); b, f = E.n(2, 24, 1.4), E.n(30, 200, .6)
    for k, (lo, hi, need) in enumerate(((2, 9, -1.3), (3, 13, -.5), (4, 18, .1), (6, 26, .55))): q = E.n(lo, hi, 1.1) - need - .45 * (1 - pools); gy, gx = np.gradient(q); e = q / (np.hypot(gx, gy) + .012); on = st(e, 0, 2.2); r = 15. - 2 * k; z = np.sqrt(np.clip(1 - (1 - np.clip(e / r, 0, 1)) ** 2, 0, 1)); rim = np.exp(-((e - r * .8) / (r * .5)) ** 2); c = c * (1 - .35 * np.clip(1 + e / 7, 0, 1) * (1 - on))[..., None]; c = mix(c, ramp(np.zeros((S, S)) + E.r.uniform(.1, .9), C[1], C[0]) * (.74 + .20 * z + .12 * rim + .04 * b + .03 * f)[..., None], on * .97); h = h * (1 - on) + on * (.24 + .14 * k + (.13 * z + .05 * rim + .02 * b) * (.4 + thick))
    if drips: c, h = E.strew(c, h, int(620 * drips), 'crumb', 1.7 * E.cm, [C[0] * 1.05, C[1] * 1.1], lift=.16, base=.60, rise=.05, tone=.08, dark=.3, vary=.6)
    m = st(E.blot(4) + .3 * f, .3, 2.) * soot; c = mix(c, C[2], m * .75); return c, h, .40 + .35 * m + .05 * b
@kind('#26302e #3a4a2c #6a7040 #7a6a4a', 3.6, .85, .60, sat=.42)
def weed(E, C, long=60., flow=.7, bells=.3, bare=.3):
    c, h = earth(E, C[0], stones=360); W = st(E.blot(4), -1.8 + 2.9 * bare, -.7 + 2.9 * bare); T = E.n(1, 4) * 1.2 + E.r.uniform(0, 3); P = np.array([C[1], C[2], C[1] * .7, C[1] * .5 + C[2] * .5])
    for k in range(3): c, h = E.strew(c, h, int(430 * (1 - .15 * k)), 'needle', long * E.cm / 2 * (1 - .12 * k), P * (.60 + .22 * k), wide=(5.2 - k) * 1.0, lift=.20, base=.32 + .12 * k, rise=.12, turn=T, loose=1.2 * (1 - flow) + .12, bow=.10, where=W, tone=.18, dark=.42, vary=.5)
    return E.strew(c, h, int(700 * bells), 'crumb', 1.5 * E.cm, [C[3], C[3] * 1.3], lift=.24, base=.66, rise=0, where=W, dark=.4) if bells else (c, h)

# ------------------------------------------------------------------------------------------------ what has come to lie on it, and the last hand: lightness, colour, light and shade, weight
OVER = dict(sand='#a8875a', snow='#b4bec8', ash='#6a6866', salt='#b4afa4', dust='#7a7060', mud='#2c2419', moss='#4a5a28', blood='#4a0c0a', water='#1c2428', flour='#a8a294', soot='#141314', rust='#6a3420', leaves='#6a4322 #8a6a38 #46301e', needles='#5a3c24 #8a6840', straw='#8a7446 #a8905c', petals='#8a5a62 #a88a8a', bones='#8a7a5c #a8987a', pages='#a8997a #8f7f62', feathers='#2a2a30 #8a8a88', glass='#6a8a8a #a0c0c0')
STREWN = dict(leaves=('beech', 9, 700), needles=('needle', 6, 1500), straw=('straw', 16, 800), petals=('petal', 3.4, 900), bones=('bone', 18, 90), pages=('page', 24, 60), feathers=('feather', 13, 220), glass=('glass', 4, 500))
def lay_over(E, c, h, ro, what, much, col):
    P = hexes(col or OVER[what])
    if what in STREWN: s, l, n = STREWN[what]; c, h = E.strew(c, h, int(n * much * 2.4), s, l * E.cm / 2, P, wide=dict(needle=1.1, straw=1.7).get(s), lift=.18, base=float(np.quantile(h, .75)), rise=.08, where=st(E.blot(4), 1. - 2.6 * much, 2. - 2.6 * much), tone=.2, vary=.5); return c, h, ro
    f = E.n(50, 330, .3); low = (np.quantile(h, .55) - h) / (h.std() + 1e-3); a = E.blot(4) + low * (.75 if what not in ('moss', 'rust', 'soot') else .4) + .22 * f; lo = float(np.quantile(a, 1 - np.clip(much, 0, .97))); w = st(a, lo - .22, lo + .30); lum = c @ LUM; q = P[0] * (1 + (.03 if what == 'water' else .10) * f)[..., None]
    if what in ('blood', 'water', 'soot', 'rust'): k = .9 if what in ('blood', 'water') else .72; c = mix(c, q * (1 if what in ('water', 'blood') else (.7 + .8 * lum / (lum.mean() + .02))[..., None]), w * k); return c, h * (1 - .10 * w), np.where(what in ('blood', 'water'), ro * (1 - w) + (.22 if what == 'water' else .40) * w, ro * (1 - w) + .9 * w)
    lvl = float(np.quantile(h, .62)); thick = np.clip((a - lo) / 1.5, 0, 1); hh = np.maximum(h, lvl + .02 * f + .10 * thick); return mix(c, q * (.90 + .16 * thick)[..., None], np.clip(w * 1.05, 0, 1) * .94), h * (1 - w) + hh * w, ro * (1 - w) + (.94 if what != 'mud' else .62) * w
def paint(name, w):
    """The whole of one floor: colour, height, roughness, and how deep the light finds it."""
    f, C0, o = KINDS[w['kind']]; k = {**o, **({'across': w['across']} if 'across' in w else {})}; E = Easel(name, w.get('seed'), k['across']); C = C0.copy(); G = hexes(w.get('colours') or [])
    if len(G): n = min(len(G), len(C)); C[:n] = G[:n]; t = (G / (G @ LUM + 1e-3)[:, None]).mean(0); C[n:] = np.clip(.45 * C0[n:] + .55 * (C0[n:] @ LUM)[:, None] * t, 0, 1)      # what was not said follows what was
    own = {a: b for a, b in w.items() if a not in ('kind', 'colours', 'seed', 'across', 'relief', 'light', 'sat', 'dirt', 'dirtc', 'wet', 'over', 'much', 'overc', 'extra', 'rough')}; r = f(E, C, **own); c, h = np.asarray(r[0], np.float32), np.asarray(r[1], np.float32); ro = np.zeros((S, S), np.float32) + (r[2] if len(r) > 2 else o['rough']) + w.get('rough', 0)
    hole = h < .04 if o['thru'] or w.get('holes') else None; lo, hi = np.quantile(h[~hole] if hole is not None else h, (.004, .996)); h = np.clip((h - lo) / (hi - lo + 1e-6), 0, 1) if hole is None else h
    if w.get('dirt', .3): d = st(.42 - h + .10 * E.n(6, 60, .9), .0, .40) * w.get('dirt', .3) * 1.5; c = mix(c, hexes(w['dirtc'])[0] if 'dirtc' in w else np.clip(C[0] * .55 + .01, 0, .25), np.clip(d, 0, .8) * (1 if hole is None else ~hole))
    for over, much, col in ([(w['over'], w.get('much', .35), w.get('overc'))] if isinstance(w.get('over'), str) else w.get('over') or []): c, h, ro = lay_over(E, c, h, ro, over, much, col)          # over=[('sand', .3, None), ('blood', .1, None)] lays more than one
    if w.get('wet'): p = st(E.blot(4) + (np.quantile(h, .5) - h) * 2.5, 1.4 - 2.4 * w['wet'], 2.2 - 2.4 * w['wet']); ro = ro * (1 - p) + .24 * p; c = c * (1 - .30 * p)[..., None]
    if w.get('extra'): c, h = w['extra'](c, h, E)
    c, h = np.clip(c, 0, 1), np.clip(h, 0, 1); on = np.ones((S, S), bool) if hole is None else ~hole; m = float((c @ LUM)[on].mean()); good = np.clip(m, .17, o['top']); k_ = good / m * w.get('light', 1.); c = np.clip(c * np.where(on, k_, 1.)[..., None], 0, 1); l = (c @ LUM)[..., None]; sat = float(((c.max(2) - c.min(2)) / (c.max(2) + .02))[on].mean()); lim = o['sat'] * 1.15; c = l + (c - l) * min(1, lim / (sat + 1e-6)) * w.get('sat', 1.); return np.clip(c, 0, 1), h, np.clip(ro, .12, 1), o['relief'] * w.get('relief', 1.), hole, dict(light=round(float((c @ LUM).mean()), 3), was=round(m, 3), sat=round(sat, 2), across=k['across'])
def finish(c, h, ro, relief, hole=None):
    """Creases and shade out of the real heights: what lies higher is higher, whatever colour it has."""
    hs = soft(h, .8); k = relief * 6.4; nx = -(np.roll(hs, -1, 1) - np.roll(hs, 1, 1)) * k; ny = (np.roll(hs, -1, 0) - np.roll(hs, 1, 0)) * k; q = 1 / np.sqrt(nx ** 2 + ny ** 2 + 1); ao = np.clip(1 - (np.clip(soft(h, 5) - h, -.2, 1) * 1.5 + np.clip(soft(h, 16) - h, -.2, 1) * .9) * relief, .25, 1); c = np.clip(c / (.55 + .45 * ao[..., None]), 0, 1); a = h if hole is None else np.where(hole, 0, .34 + .66 * h); return np.dstack([c, a]), np.dstack([nx * q * .5 + .5, ny * q * .5 + .5, ro, ao])
def write(name, A, N, where, sharp=False, budget=(90, 40)):
    """Two sheets, as light as they may be: the quality goes down until they are."""
    import io; from PIL import Image
    def im(a, step, k, blur):                                               # the fourth sheet is kept without loss and weighs more than the other three: so in blocks, and in few steps, unless it has holes
        a = np.dstack([soft(a[..., :3], blur) if blur else a[..., :3], a[..., 3]]); q = a[..., 3]
        if not sharp: q = soft(q, step * .4); n = q.shape[0] // step; q = np.kron(q.reshape(n, step, n, step).mean((1, 3)), np.ones((step, step)))
        a[..., 3] = np.round(q * k) / k; return Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
    small = N.reshape(S // 2, 2, S // 2, 2, 4).mean((1, 3)); out = []
    for t, a, kb in (('c', A, budget[0]), ('n', small, budget[1])):
        for q, k, blur in ((80, 26, 0), (70, 22, 0), (60, 18, 0), (50, 15, 0), (42, 13, .4), (36, 12, .55), (30, 11, .7), (26, 10, .85), (22, 9, 1.)):
            b = io.BytesIO(); im(a, 4, k, blur).save(b, 'WEBP', quality=q, alpha_quality=100, method=5, exact=True)
            if len(b.getvalue()) < kb * 1024: break
        os.makedirs(where, exist_ok=True); open(os.path.join(where, f'{name}_{t}.webp'), 'wb').write(b.getvalue()); out.append((len(b.getvalue()) // 1024, q))
    return out
def lit(A, N, size, crop=1., bright=1.5):
    """How it looks in the game, about: moonlight from the left behind, a little sky, and its shade."""
    from PIL import Image
    n = N[..., :2] * 2 - 1; nz = np.sqrt(np.clip(1 - (n ** 2).sum(2), .05, 1)); L = np.array([-.50, .38, .78]); d = np.clip(n[..., 0] * L[0] + n[..., 1] * L[1] + nz * L[2], 0, 1); ao = N[..., 3]; hv = np.clip(n[..., 0] * -.32 + n[..., 1] * .24 + nz * .92, 0, 1) ** (4 + 60 * (1 - N[..., 2]) ** 2) * (1 - N[..., 2]) ** 1.5; c = np.clip(A[..., :3], 0, 1) ** 2.2 * bright; x = c * (.42 * (.55 + .45 * ao) + 1.05 * d * (.55 + .45 * ao))[..., None] * np.array([.96, 1., 1.06]) + hv[..., None] * .22; x = np.clip(x * 1.35, 0, None); x = (x / (1 + x * .55)) ** (1 / 2.2); x = np.tile(x, (2, 2, 1))[:int(S * crop), :int(S * crop)] if crop > 1 else x[:int(S * crop), :int(S * crop)]; return Image.fromarray((np.clip(x, 0, 1) * 255).astype(np.uint8)).resize((size, size), Image.LANCZOS)
def one(job):
    import time; name, w, where, card = job; t = time.time(); c, h, ro, rel, hole, say = paint(name, w); A, N = finish(c, h, ro, rel, hole); size = write(name, A, N, where, hole is not None) if where else None; pic = None
    if card: a = lit(A, N, 460, .82); b = lit(A, N, 154); from PIL import Image; q = Image.new('RGB', (460 + 462, 462)); q.paste(a, (0, 0)); [q.paste(b, (462 + i * 154, j * 154)) for i in range(3) for j in range(3)]; pic = np.asarray(q)
    return name, w['kind'], say, size, pic, time.time() - t
def book(name):
    """A land's book, opened without Blender: only its floors are wanted."""
    import types, importlib
    class Any(types.ModuleType):
        __path__ = []
        def __getattr__(s, k): return type(k, (), {'__init__': lambda s, *a, **q: None}) if k[:1].isupper() else (lambda *a, **q: None)
    for m in ('bpy', 'bmesh', 'mathutils', 'mathutils.bvhtree', 'mathutils.kdtree', 'mathutils.geometry', 'mathutils.noise'): sys.modules.setdefault(m, Any(m))
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.modules['quickground'] = sys.modules[__name__]; importlib.import_module(name); return GROUNDS
if __name__ == '__main__':
    a = sys.argv[1:]; where = os.path.join(ROOT, 'assets', 'tex'); card = None; jobs = 5
    for k in ('--out', '--card', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; where, card, jobs = (v if k == '--out' else where), (v if k == '--card' else card), (int(v) if k == '--jobs' else jobs)
    if not a or a[0] == 'words': print(__doc__); print(' '.join(KINDS)); sys.exit()
    if a[0] == 'kinds': W = {k: dict(kind=k) for k in (a[1:] or KINDS)}; where = None if '--out' not in sys.argv else where
    else: W = dict(book(a[0])); W = {k: v for k, v in W.items() if len(a) < 2 or k in a[1:]}
    if len(a) > 1 and a[0] != 'kinds' and not W: sys.exit('no such floor in ' + a[0])
    from concurrent.futures import ThreadPoolExecutor
    L = [(k, v, where, bool(card)) for k, v in W.items()]; pics = []
    with ThreadPoolExecutor(jobs) as ex:
        for n, k, say, size, pic, t in ex.map(one, L):
            print(f'{n:14} {k:9} across {say["across"]} m, light {say["light"]}{"" if abs(say["was"] - say["light"]) < .01 else " (was " + str(say["was"]) + ")"}, colour {say["sat"]}, kit bright {min(1.8, max(1., 1.95 - 2. * say["light"])):.2f}' + (f', {size[0][0]} + {size[1][0]} KB (quality {size[0][1]}, {size[1][1]})' if size else '') + f', {t:.1f} s', flush=True); pics.append((n, k, pic))
    if card:
        from PIL import Image, ImageDraw
        w, h = 922, 484; c = 2 if len(pics) < 7 else 3; R = Image.new('RGB', (w * c, h * ((len(pics) + c - 1) // c)), (18, 18, 20)); d = ImageDraw.Draw(R)
        for i, (n, k, p) in enumerate(pics): x, y = i % c * w, i // c * h; R.paste(Image.fromarray(p), (x, y + 20)); d.text((x + 6, y + 4), f'{n}  {k}', fill=(230, 220, 200))
        R.save(card, quality=88); print('card', card)
