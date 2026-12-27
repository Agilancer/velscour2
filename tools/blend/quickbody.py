"""Whoever goes on two legs, from a short description. One call gives the finished Thing for a book: built, dressed, armed, stained, with levels of detail, inside the weight of docs/briefs/quick_land.md.

    from quickbody import *
    @make
    def v_ash_widow(): return body('v_ash_widow', tall=1.80, wide=.9, gaunt=.9, hump=.3, lean=14, head='toothy+veil', wears=[('gown', 'ashwool'), ('shawl', 'mourning'), 'cord'], R='sickle', L='censer', back='sticks', grows=[('candle', 'shoulders', 7)], blood=.6)

THE WORDS (anything not said is chosen by the name, so that no two are alike; everything can be said together with everything else)
 build    tall (metres, to the top of the head) wide deep (1 = a man) gaunt (0 fed, 1 starved) bulk (muscle) belly breast hump (0 to 1) lean (degrees forward; below 0 back) neck arm leg (1 = a man) tilt (of the head: pitch, yaw, roll)
          arms='LR' | 'L' | 'R' | '' (what is missing ends in a stump)   second='up' | 'down' | 'wide' (two more arms, on bones hngA1 to 3 and hngB1 to 3)   swell='armL' 'legR' 'shoulderR' 'belly' 'neck' 'back' (one or several, with '+')   claws (metres of nail)   feet='bare' | 'none'   boss=True (twelve thousand triangles and a sheet of 1024)
 head     who it is, and with '+' what it wears.
          who:   bare gape noseless eyeless toothy old fat brute long jawless split skull | stag ram goat ox boar wolf horse crow heron fish (bones; with a skin: ('goat', 'hide')) | bundle lantern cage bell candle stump none
          wears: hood cowl veil sack wraps blindfold helm kettle hat tallhat beak crown spikes thorns mask bonnet mitre hair horns antlers halo bucket   overgrown by: coral fungus roots
 wears    from the inside out: breeches shirt boots clogs greaves gown robe skirt coat greatcoat frock apron tabard rags loin wraps bracers shawl cape cloak furs straw leaves kelp mail plate pauldrons ribs chains belt cord sash baldric stole keys skulls hooks
 R, L     axe greataxe spear trident pitchfork sickle scythe sword broken greatsword mace flail hammer maul pick hook staff crook lantern torch censer book bow crossbow net oar shovel saw cleaver knife club banner bell bucket skull chain candle stake ladle halberd rake broom anchor candelabra jar key femur whip head scales | wheel door round tower (on the forearm) | claws
 back     (one, or a list of them) pack sticks stakes barrel cage coffin branches wings skinwings quiver banner candles roots hive bell door wheel corpse spears furnace basket gravestone skulls
 grows    (what, where, how many[, how big]): fungus crystal barnacle thorn root candle nail feather arrow icicle spur moss coral boil eye tooth shard   where: head shoulders back chest arms hands belly legs all
 skin     a stuff, or a colour. blood 0 to 1. (What cloth is not named is one of three or four quiet ones, by the name; weathered wood and iron are dark by themselves.) Anything else a Thing's recipe knows (land, light, sat, glow ...) goes straight through.
 STUFFS   wherever a stuff is named: a name of bake.py ('ashwool'), a colour of its own ((.12, .05, .04)), a colour and how rough it is (((.12, .05, .04), .8)), or like which stuff in what colour (('oxblood', (.05, .09, .08))). ('gown', stuff, dict(long=.7)) gives a garment its own numbers.
 extra    lambda T, at, q: ...   own handiwork before it is painted. q(x, y, z): a place on the trunk of a man of 1.90; q.p(x, y, z): one on the head; q.k: his size; q.ask(p): the nearest place on what he has on so far, and which way it looks; q.stuff(x): a stuff given on the spot; q.hung: what is in his hands is made standing up, see held()
What a hand holds is made upright (y towards its business end, z its edge, 0 where the hand is) and laid across the palm; the game closes the fist (src/anim/quickfolk.js says so by itself when told `holds`)."""
import zlib
from atelier import *
from folk import joints
from flesh import *
from wear import garb, belted, shoe, shawl, wing, plume, crowhead
from folk import coat, frock, hat
TREE, V3 = list(IN.TREE), lambda *p: np.array(p, float)
GORE, DRY, SOOT, SOIL, HOT = (.15, .016, .012), (.075, .016, .012), (.03, .027, .024), (.085, .062, .045), (1., .62, .20)
GREY, STEEL = ('grey', (.200, .172, .140), .93), ('iron', (.165, .158, .150), .52)                                         # weathered wood and beaten iron, dark enough to let a face be the light spot
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f
side = lambda q: 1 if q == 'L' else -1
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))


# ------------------------------------------------------------------------------------------------ whoever is being made, while he is being made
class Who:
    def __init__(s, T, at, k, fat): s.T, s.at, s.k, s.fat, s.g, s.layers, s.p, s.head, s.own, s._ask, s.sleeves = T, at, k, fat, T.g, [], None, None, {}, (0, None), {}
    def n(s, tris): return int(tris * s.fat)
    def stuff(s, x, base='dun'):
        """A stuff of bake.py by its name, or one made on the spot."""
        if isinstance(base, list): base = base[(zlib.crc32(s.T.name.encode()) + len(s.T.P)) % len(base)]                    # one of several, by his name
        if x is None: return base if isinstance(base, str) else s.stuff(base)
        base = base if isinstance(base, str) else base[0]
        if isinstance(x, str): return x
        x = list(x); c = ro = None
        if isinstance(x[0], str): base = x.pop(0)
        if x and not isinstance(x[0], (int, float)): c = tuple(float(v) for v in x.pop(0)); ro = float(x[0]) if x else None
        elif len(x) == 3: c = tuple(float(v) for v in x)
        elif len(x) == 4: c, ro = tuple(float(v) for v in x[:3]), float(x[3])
        key = (base, c, ro); S = s.T.r.setdefault('stuffs', {}); n = next((a for a, b in S.items() if b == key), None)
        if n is None: n = f'q_{len(S)}'; S[n] = key
        return n
    def lay(s, v, f, skin=False): s.layers.append((np.asarray(v), np.asarray(f), len(s.T.P) - 1, skin)); return v, f
    def over(s, last=9): return [(v, f) for v, f, *_ in s.layers[-last:]]
    def trunk(s, last=9):
        """What he has on, without the arms: what falls from him is cut to that."""
        L = []
        for v, f in s.over(last):
            out = np.zeros(len(v), bool)
            for q in 'LR': a, d = s.at['arm' + q], unit(s.at['hand' + q] - s.at['arm' + q]); t = (v - a) @ d; out |= (t > .03 * s.k) & (np.linalg.norm(v - a - t[:, None] * d, axis=1) < .15 * s.k)
            L.append((v, f[~out[f].any(1)]))
        return [(v, f) for v, f in L if len(f)]
    @property
    def ask(s):
        """The nearest place on all he has on."""
        if s._ask[0] != len(s.layers): s._ask = (len(s.layers), on(*many([(v, f, None) for v, f in s.over()])[:2]))
        return s._ask[1]
    def hit(s, o, d, far_=2.):
        """What one meets first who comes from outside towards o along -d: the place, and which way it looks. None: nothing there."""
        d = unit(d); o = np.asarray(o, float); h = s.ask.tree.ray_cast(Vector(o + d * far_), Vector(-d), far_ * 1.2); return (np.array(h[0]), np.array(h[1])) if h[0] else (None, None)
    def flank(s, y, d):
        """The trunk seen from the side; an arm that hangs before it is not meant."""
        c = s.q(0, y, 0); d = unit(d); h, n = s.hit(c, d); return (h, n) if h is not None and np.linalg.norm(h - c) < (.215 * s.wide + .12 * s.belly + .06 * max(0, s.bulk - 1)) * s.k else s.ask(c + d * .14 * s.wide * s.k)
    def back(s, x, y): p = s.q(x, y, 0); h, n = s.hit(p, (0, .1, -1)); return h if h is not None else s.q(x, y, -.13)
    def front(s, x, y): p = s.q(x, y, 0); h, n = s.hit(p, (0, 0, 1)); return h if h is not None else s.q(x, y, .13)


def weigh(V, first, *L):
    """How much of every point belongs to which bone; the rest goes to the first."""
    W = np.zeros((len(V), len(TREE))); [np.add.at(W[:, TREE.index(b)], slice(None), np.clip(w, 0, 1)) for b, w in L]; s = W.sum(1); W[s > 1] /= s[s > 1][:, None]; W[:, TREE.index(first)] += 1 - W.sum(1); return W
def by_height(b, lo, hi): return lambda V: (lambda y: weigh(V, 'chest', ('head', sst(lo, hi, y)), ('neck', sst(lo - .10 * b.k, lo, y) * (1 - sst(lo, hi, y)))))(np.asarray(V)[:, 1])
def finder(c, k, R=None): R = np.eye(3) if R is None else np.asarray(R, float); return lambda x, y, z: np.asarray(c, float) + (V3(x, y, z) * k) @ R
def clayed(b, C, stuff, tris, bone=None, rough=None, W=None):
    V, F, N = C.skin(rough); v, f = fewer(V, F, b.n(tris)); b.T.add((v, f, None), stuff, bone=bone or '*', fine=(V, N), W=None if bone else C.weights(v) if W is None else W(v)); return v, f
def tubes(b, L, r, stuff, bone=None, n=5, k=2, flat=None, shape=None): m = tube(spline(L, k) if k > 1 else L, np.interp(np.linspace(0, 1, (len(L) - 1) * k + 1 if k > 1 else len(L)), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)), n, flat=flat, shape=shape); b.T.add(m, stuff, bone=bone); return m
def plate(P, t=.012, o=(0, 0, 0), x=(0, 0, 1), y=(0, 1, 0), mid=None):
    """Something cut out of a sheet, thick in the middle and sharp at its edge: P its outline (across, up)."""
    P = np.array(P, float); x, y = unit(x), unit(y); z = np.cross(x, y); V = np.asarray(o, float) + P[:, :1] * x + P[:, 1:] * y; c = V.mean(0) if mid is None else np.asarray(o, float) + mid[0] * x + mid[1] * y; n = len(V); V = np.vstack([V, V, c + z * t / 2, c - z * t / 2]); F = [f for i in range(n) for j in [(i + 1) % n] for f in ((i, j, 2 * n), (n + j, n + i, 2 * n + 1))]; F = np.array(F); a = np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ z; return V, F if (P[:, 0] * np.roll(P[:, 1], -1) - P[:, 1] * np.roll(P[:, 0], -1)).sum() * 1 > 0 and a > 0 else F[:, ::-1] if a < 0 else F, None
def outline(a, wid, n=8): return [(x + w / 2, y) for x, y, w in a] + [(x - w / 2, y) for x, y, w in a[::-1]]
def ring(b, c, d, w, stuff, n=14, off=.004, t=.005, bone='*', a0=0, a1=360, reach=.7, W=None, slack=0., over=None):
    """A strap or a bandage that lies on whatever is there: once round c, across d (or from a0 to a1 degrees)."""
    A = on(*many([(v, f, None) for v, f in over])[:2]).tree if over else b.ask.tree; d = unit(d); R = towards([0, 1, 0], d); c = np.asarray(c, float); X, last, RR = [], .1, []
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n); e = R @ V3(math.sin(a), 0, math.cos(a)); L = []
        for y in (-.5, 0, .5): h = A.ray_cast(Vector(c + d * y * w + e * reach), Vector(-e), reach)[0]; L.append(reach - (Vector(c + d * y * w + e * reach) - h).length if h else np.nan)
        last = np.nanmax(L) if not np.all(np.isnan(L)) else last; RR.append(last)
    far_ = 1.75 * np.median(RR) if abs(a1 - a0) >= 360 else 9.                                    # what is twice as far away as the rest is an arm that hangs beside him
    for i, r in enumerate(RR):
        r = min(r, far_); a = math.radians(a0 + (a1 - a0) * i / n); e = R @ V3(math.sin(a), 0, math.cos(a)); [X.append(c + d * y * w * (1 + .10 * math.sin(i * 2.1 + y)) + e * (r + off + z) - UP * slack * .5 * (1 + math.cos(a))) for y, z in ((-.5, -.003), (-.36, t), (.36, t), (.5, -.003))]
    X = np.array(X); full = abs(a1 - a0) >= 360
    if full: X[-4:] = X[:4]
    r = X.reshape(n + 1, 4, 3); q = r.copy(); q[1:-1] = r[1:-1] * .6 + (r[:-2] + r[2:]) * .2; X = q.reshape(-1, 3); F = grid(None, 3, n); F = F if (normals(X, F) * (X - c)).sum() > 0 else F[:, ::-1]; U = np.array([(i / n * TAU * .15, y * w) for i in range(n + 1) for y in (0, .1, .9, 1)]); m = (X, F, U) if full else backed(X, F, U); b.T.add(m, stuff, bone=bone, W=None if W is None else W(m[0])); return X


# ------------------------------------------------------------------------------------------------ heads: who it is
FACE = {'bare': dict(mouth=.35), 'gape': dict(mouth=1.5, jaw=1.02), 'noseless': dict(mouth=.6, nose=0), 'eyeless': dict(mouth=.8, eyes=0), 'toothy': dict(mouth=.9, nose=.3), 'old': dict(mouth=.25, nose=1.2, gaunt=1., jaw=.94), 'fat': dict(mouth=.2, nose=1., gaunt=0, jaw=1.12, crown=.95), 'brute': dict(mouth=.4, brow=1.5, jaw=1.22, crown=.92, nose=.7), 'long': dict(mouth=.7, long=1.24, nose=1.1), 'jawless': dict(mouth=.2), 'split': dict(mouth=.7), 'eaten': dict(mouth=1.1, nose=0, gaunt=1.)}
WHO, WORN = {}, {}
def who(f): WHO[f.__name__[2:]] = f; return f
def worn(f): WORN[f.__name__[2:]] = f; return f

def face_of(b, kind, stuff, o):
    """A head of flesh. It is made for itself, finer than the rest, with the neck it stands on."""
    T, at, k, g = b.T, b.at, b.k, b.g; kk = k * o.get('size', 1.); C = Clay(.0044 * kk); C.on('head'); c = at['head'] + V3(0, .060, .022) * k; h = {**dict(gaunt=b.gaunt, brow=g.uniform(.9, 1.2), jaw=g.uniform(.95, 1.08), nose=g.uniform(.7, 1.2), ears=(int(g.random() > .15), int(g.random() > .15))), **FACE[kind], **{a: v for a, v in o.items() if a in ('mouth', 'nose', 'eyes', 'gaunt', 'ears', 'brow', 'jaw', 'crown', 'long')}}
    p = b.p = face(C, c, kk, b.tilt, **h); m = h['mouth']; j = m * .034; C.cap(p(0, -.045, -.022), at['neck'] - UP * .035 * k, .046 * kk, .050 * k * b.neck, .03, bone='neck'); C.cap(p(0, -.055, .02), at['neck'] + V3(0, -.02, .02) * k, .022 * k, .026 * k, .03, bone='neck')
    if kind in ('gape', 'eyeless', 'toothy', 'eaten'): C.egg(p(0, -.066 - j * .5, .066), V3(.034, .010 + j * .5, .052) * kk, None, .005 * k, -1); C.egg(p(0, -.060 - j * .4, .02), V3(.028, .014 + j * .35, .04) * kk, None, .008 * k, -1); [C.path([p(s * .052, -.030, .050), p(s * .0535, -.060 - j * .4, .050), p(s * .049, -.088 - j * .85, .052)], V3(.010, .006, .010) * kk, .006 * k, n=2) for s in (-1, 1) if g.random() > .25]
    if kind == 'jawless': C.egg(p(0, -.098, .055), V3(.062, .048, .064) * kk, None, .006, -1); C.path([p(0, -.050, .03), p(.004, -.075, .062), p(.010, -.125, .070), p(.016, -.165, .062)], V3(.014, .016, .013, .006) * kk, .008)
    if kind == 'split': C.egg(p(o.get('lean', .012), .085, .015), V3(.026, .085, .13) * kk, turn((0, 0, 14)) @ (np.eye(3) if b.tilt is None else b.tilt), .006, -1); [C.egg(p(s * .034 + .01, .105, .0), V3(.030, .038, .075) * kk, None, .02) for s in (-1, 1)]
    C.on('head'); v, f = clayed(b, C, stuff, o.get('tris', 760), rough=lambda V, N: kk * (.0016 * nz(V, 17, b.seed) + .0011 * nz(V, 50, b.seed + 1, 2) - .0012 * np.abs(nz(V * [1, 2.2, 1], 26, b.seed + 2)))); b.lay(v, f, True); b.head = (v, f)
    m > .3 and teeth(T, p, kk, m, n=7 if m < .8 else 8, gone_=.25, long=1.7 if kind in ('toothy', 'gape', 'eaten') else 1.1); [T.spot(p(s * .031, -.001, .078), .0165 * kk, (.045, .030, .026), .92, .7) for s in (-1, 1) if h.get('eyes', 1)]; T.spot(p(0, -.064 - j * .5, .070), (.013 + j * .5) * kk, (.05, .014, .012), .9, .5); [T.spot(p(s * .031, -.004, .070), .0075 * kk, (.62, .58, .40), .95, .25) for s in (-1, 1) if h.get('eyes', 1) and kind not in ('eaten',)]
    if kind == 'jawless': T.spot(p(0, -.075, .04), .05 * kk, GORE, .95, .35, p(0, -.16, .03)); T.spot(at['neck'] + V3(0, 0, .05) * k, .06 * k, GORE, .8, .4, at['chest'] + V3(0, .02, .12) * k)
    if kind == 'split': T.spot(p(.012, .075, .03), .05 * kk, GORE, .95, .35, p(.02, .06, -.05)); T.spot(p(.02, .03, .09), .018 * kk, GORE, .9, .4, p(.03, -.09, .09)); [tubes(b, [p(.01 + s * .020, .055, z), p(.01 + s * .026, .11, z), p(.01 + s * .014, .135, z + .01)], [.007 * kk, .006 * kk, .0006], 'tooth', 'head', 4) for s in (-1, 1) for z in (-.03, -.005, .02, .045)]
    if kind in ('eaten', 'noseless'): T.spot(p(0, -.02, .085), .035 * kk, GORE, .7, .5, p(0, -.05, .085))
    T.spot(p(0, .03, .06), .06 * kk, (.10, .050, .050), .22, .7); b.kk = kk

def horn(b, P, r, stuff='horn', bone='head', n=6, k=3, rings=.13): return tubes(b, P, r, stuff, bone, n, k, shape=lambda a, i: 1 + rings * (i % 2) + .05 * math.sin(a * 2 + i))
def antler(b, a, s, k, stuff='bone', big=1., tines=4):
    """One side of what a stag wears, from the root a."""
    g = b.g; P = [a, a + V3(s * .09, .10, -.03) * k * big, a + V3(s * .21, .20, -.05) * k * big, a + V3(s * .27, .36, .02) * k * big, a + V3(s * .22, .50, .10) * k * big]; horn(b, P, V3(.020, .017, .014, .010, .003) * k, stuff, rings=.05); Q = spline(P, 4)
    for i in range(tines): q = Q[2 + int(i * 11 / tines)]; l = g.uniform(.10, .19) * k * big; d = unit(V3(s * g.uniform(-.5, .35), g.uniform(.5, 1), g.uniform(.3, 1.))); tubes(b, [q, q + d * l * .55, q + d * l + UP * .03 * k], V3(.011, .008, .001) * k, stuff, 'head', 4)
BEAST = {  # how long the snout is, how deep at its root and its end, how far it drops, how wide the skull, where the eyes are, horns
    'stag': (.17, .046, .024, .05, .060, (.052, .024, .035), 'antlers'), 'ram': (.13, .050, .028, .055, .066, (.055, .020, .035), 'curl'), 'goat': (.15, .044, .022, .05, .056, (.050, .024, .035), 'sabre'), 'ox': (.17, .058, .038, .05, .078, (.066, .020, .035), 'wide'), 'boar': (.18, .054, .032, .045, .062, (.050, .028, .045), 'tusks'), 'wolf': (.13, .046, .026, .02, .062, (.044, .020, .055), None), 'horse': (.24, .054, .030, .10, .056, (.052, .020, .040), None), 'crow': (.20, .036, .005, .045, .054, (.046, .016, .035), None), 'heron': (.34, .026, .003, .05, .046, (.040, .014, .035), None), 'fish': (.09, .070, .040, .005, .056, (.056, .030, .040), 'fins')}
def beast(b, kind, stuff, o):
    """The skull of an animal where a man had his own; or, given a skin, its head."""
    T, at, k, g = b.T, b.at, b.k, b.g; kk = k * o.get('size', 1.12); L, r0, r1, drop_, w, eye, hn = BEAST[kind]; bare = stuff in ('skullbone', 'bone', 'obone', 'oldbone') or o.get('bare'); p = b.p = finder(at['head'] + V3(0, .055, .020) * k, kk, b.tilt); b.kk = kk; C = Clay(.0046 * kk); C.on('head'); gap = o.get('mouth', .5) * .06
    C.egg(p(0, .030, -.015), V3(w, .056, .078) * kk, b.tilt, .02); C.path([p(0, .012, .035), p(0, .004 - drop_ * .3, .05 + L * .5), p(0, -.008 - drop_, .05 + L)], V3(r0, (r0 + r1) / 2, r1) * kk, .02, flat=None if kind not in ('fish',) else ((1, 0, 0), .55)); [C.cap(p(s * eye[0] * 1.02, eye[1] + .018, eye[2] - .018), p(s * eye[0] * .72, eye[1] + .010, eye[2] + .040), .010 * kk, .008 * kk, .010) for s in (-1, 1)]
    if kind not in ('crow', 'heron'): [C.path([p(s * w * .86, -.012, -.010), p(s * w * .72, -.052 - gap * .4, .012), p(s * r0 * .5, -.050 - gap - drop_ * .5, .05 + L * .45), p(s * r1 * .3, -.040 - gap * 1.15 - drop_, .03 + L * .92)], V3(.013, .015, .012, .010) * kk, .010) for s in (-1, 1)]
    else: C.path([p(0, -.030, .02), p(0, -.030 - gap * .5 - drop_ * .5, .05 + L * .5), p(0, -.018 - gap * .8 - drop_, .02 + L * .9)], V3(r0 * .75, r0 * .45, .004) * kk, .012)
    [C.egg(p(s * eye[0], eye[1], eye[2]), V3(.019, .019, .021) * kk, None, .005, -1) for s in (-1, 1)]
    if bare: [C.egg(p(s * r1 * .42, .004 - drop_, .05 + L * .98), V3(r1 * .30, r1 * .42, .030) * kk, None, .004, -1) for s in (-1, 1)] if kind not in ('crow', 'heron') else None; [C.egg(p(s * w * .95, -.010, .010), V3(.018, .022, .030) * kk, None, .008, -1) for s in (-1, 1)]
    else: [C.path([p(s * w * .8, .045, -.03), p(s * (w + .035), .060, -.045), p(s * (w + .075), .045, -.05)], V3(.014, .018, .004) * kk, .01, flat=((0, 0, 1), .5)) for s in (-1, 1)] if kind not in ('crow', 'heron', 'fish') else None
    C.cap(p(0, .0, -.035), at['neck'] - UP * .03 * k, (.030 if bare else .052) * kk, (.034 if bare else .058) * k, .03, bone='neck'); v, f = clayed(b, C, stuff, o.get('tris', 760), rough=lambda V, N: kk * (.0018 * nz(V, 15, b.seed) + .0014 * nz(V, 46, 3, 2) - .0020 * np.abs(nz(V * [1.6, 1, .8], 22, 5)))); b.lay(v, f, True); b.head = (v, f); hs = 'horn' if hn != 'antlers' else 'obone'
    for s in (-1, 1):
        T.spot(p(s * eye[0] * 1.05, eye[1], eye[2]), .020 * kk, (.028, .020, .018), 1, .9); T.spot(p(s * eye[0] * .9, eye[1], eye[2]), .0075 * kk, o.get('eyes', (.85, .52, .16)), .95, .3); a = p(s * w * .62, .070, -.020)
        if hn == 'antlers': antler(b, a, s, kk, hs, o.get('horns', 1.))
        if hn == 'curl': c = p(s * (w + .045), .030, -.030); horn(b, [a, *[c + V3(s * (.02 + .022 * i / 3), .068 * math.cos(t), -.068 * math.sin(t)) * kk * (1 - .05 * i) for i, t in enumerate(np.linspace(.5, 5.6, 8))]], V3(.027, .027, .025, .022, .018, .013, .008, .002) * kk, hs, k=2, rings=.16)
        if hn == 'sabre': horn(b, [a, p(s * .055, .150, -.050), p(s * .085, .225, -.115), p(s * .125, .260, -.215)], V3(.018, .015, .010, .002) * kk * o.get('horns', 1.), hs, rings=.16)
        if hn == 'wide': horn(b, [p(s * w * .8, .055, -.02), p(s * .15, .060, -.02), p(s * .23, .110, .0), p(s * .245, .200, .035)], V3(.026, .022, .015, .003) * kk * o.get('horns', 1.), hs)
        if hn == 'tusks': horn(b, [p(s * r1 * .8, -.05 - gap - drop_, .02 + L * .8), p(s * (r1 + .030), -.045 - drop_, .05 + L * .85), p(s * (r1 + .034), .010 - drop_, .04 + L * .84)], V3(.011, .009, .001) * kk, 'tooth', rings=0)
        if hn == 'fins': [tubes(b, [p(s * .045, .02 - .03 * i, -.03), p(s * .09, .035 - .045 * i, -.075), p(s * .115, .045 - .06 * i, -.13)], V3(.006, .004, .001) * kk, 'nail', 'head', 4) for i in range(4)]
    if kind in ('wolf', 'boar', 'fish', 'ox', 'horse', 'stag', 'ram', 'goat'): n = {'wolf': 6, 'fish': 8}.get(kind, 4); [tubes(b, [p(s * (r0 * .7 - (r0 * .7 - r1 * .5) * t), .0 - drop_ * t - r0 * .55, .05 + L * (.35 + .62 * t)), p(s * (r0 * .7 - (r0 * .7 - r1 * .5) * t) * 1.02, -drop_ * t - r0 * .55 - (.026 if kind in ('wolf', 'fish') else .015), .052 + L * (.35 + .62 * t))], V3(.0055, .0012) * kk, 'tooth', 'head', 4, 1) for s in (-1, 1) for t in np.linspace(0, 1, n)]
    bare and T.spot(p(0, -.06, -.02), .05 * kk, DRY, .7, .6, at['neck'])
for _k in BEAST: WHO[_k] = (lambda kind: lambda b, st, o: beast(b, kind, st, o))(_k)
for _k in FACE: WHO[_k] = (lambda kind: lambda b, st, o: face_of(b, kind, st, o))(_k)

@who
def h_skull(b, stuff, o):
    T, at, k = b.T, b.at, b.k; kk = b.kk = k * o.get('size', 1.06); p = b.p = finder(at['head'] + V3(0, .060, .022) * k, kk, b.tilt); C = Clay(.0044 * kk); C.on('head'); E = lambda c, r, k_=.012, op=1: C.egg(p(*c), np.array(r) * kk, b.tilt, k_, op); m = o.get('mouth', .7) * .03
    E((0, .030, -.012), (.072, .078, .092)); E((0, .026, .040), (.058, .056, .050)); E((0, -.030, .058), (.036, .034, .032), .02); [(C.cap(p(s * .058, .012, .055), p(s * .008, .012, .082), .008 * kk, .008 * kk, .010), C.cap(p(s * .050, -.018, .062), p(s * .070, -.012, .0), .0085 * kk, .006 * kk, .008), E((s * .031, -.002, .082), (.021, .018, .030), .005, -1), E((s * .078, -.012, .034), (.022, .030, .026), .010, -1), C.path([p(s * .062, -.020, .0), p(s * .056, -.070 - m * .6, .010), p(s * .022, -.096 - m, .066)], V3(.010, .012, .011) * kk, .010)) for s in (-1, 1)]; E((0, -.092 - m, .070), (.022, .013, .013)); E((0, -.028, .094), (.012, .020, .020), .004, -1); C.cap(p(0, -.03, -.03), at['neck'] - UP * .03 * k, .022 * kk, .030 * k, .02, bone='neck')
    v, f = clayed(b, C, stuff, 720, rough=lambda V, N: kk * (.0014 * nz(V, 18, b.seed) - .0018 * np.abs(nz(V, 24, 7)))); b.lay(v, f, True); b.head = (v, f); [T.add(tube([p(x, -.052 if u else -.080 - m, .086 - abs(x) * .5), p(x * 1.03, -.066 if u else -.066 - m, .087 - abs(x) * .5)], [.0052 * kk, .0040 * kk], 4), 'tooth', bone='head') for u in (0, 1) for x in np.linspace(-.024, .024, 6) if b.g.random() > .15]; [T.spot(p(s * .031, -.002, .074), .021 * kk, (.028, .020, .018), 1, .9) for s in (-1, 1)]; o.get('eyes') and [T.spot(p(s * .031, -.002, .060), .010 * kk, o['eyes'], .95, .3) for s in (-1, 1)]; T.spot(p(0, -.028, .088), .013 * kk, (.028, .020, .018), .95, .9)
@who
def h_none(b, stuff, o):
    """Cut off: the pipe, the bone, and what has come out."""
    T, at, k = b.T, b.at, b.k; n = at['neck']; b.p = finder(at['head'] + V3(0, -.02, .0) * k, k, b.tilt); C = Clay(.0048); C.cap(n - UP * .05 * k, n + UP * .045 * k, .056 * k * b.neck, .050 * k * b.neck, .02, bone='neck'); C.egg(n + UP * .058 * k, V3(.040, .018, .038) * k, None, .008, -1, 'neck'); v, f = clayed(b, C, stuff, 260, rough=lambda V, N: .004 * nz(V, 20, b.seed)); b.lay(v, f, True); b.head = (v, f); T.spot(n + UP * .05 * k, .055 * k, GORE, 1, .3); tubes(b, [n + V3(0, .02, -.012) * k, n + V3(0, .070, -.014) * k, n + V3(.004, .085, -.012) * k], V3(.017, .016, .010) * k, 'obone', 'neck', 6); tubes(b, [n + V3(0, .02, .016) * k, n + V3(0, .075, .022) * k, n + V3(.012, .100, .034) * k], V3(.013, .012, .010) * k, 'raw', 'neck', 6)
    [T.spot(n + V3(math.sin(a) * .05, .03, math.cos(a) * .05) * k, .026 * k, GORE, .92, .35, n + V3(math.sin(a) * .11, -b.g.uniform(.12, .34), math.cos(a) * .12 + .02) * k) for a in np.linspace(0, TAU, 8)[:-1]]
@who
def h_stump(b, stuff, o):
    """A log where the head was, with a mouth hewn into it."""
    T, at, k = b.T, b.at, b.k; p = b.p = finder(at['head'] + V3(0, .05, .01) * k, k, b.tilt); C = Clay(.0052); C.on('head'); C.cap(p(0, -.15, -.01), p(0, .10, .0), .062 * k, .084 * k, .01); C.egg(p(0, .185, 0), V3(.1, .06, .1) * k, None, .004, -1); [C.cap(p(s * .02, -.09, .0), p(s * .085, .02, .02), .030 * k, .018 * k, .03) for s in (-1, 1)]; [C.egg(p(s * .034, .040, .078), V3(.020, .013, .035) * k, turn((0, 0, s * 18)), .004, -1) for s in (-1, 1)]; C.egg(p(0, -.040, .078), V3(.030, .034, .036) * k, None, .004, -1)
    v, f = clayed(b, C, stuff, 560, 'head', lambda V, N: .008 * nz(V * [3, .35, 3], 11, b.seed) - .010 * np.abs(nz(V * [2, .3, 2], 9, 3))); b.lay(v, f, True); b.head = (v, f); [T.spot(p(x, y, .075), r * k, (.02, .015, .012), 1, .95) for x, y, r in ((.034, .040, .020), (-.034, .040, .020), (0, -.040, .032))]; T.spot(p(0, .13, 0), .07 * k, (.42, .30, .18), .8, .9); b.kk = k
@who
def h_bundle(b, stuff, o):
    """Something tied up in a cloth, that somebody has set where a head goes."""
    T, at, k = b.T, b.at, b.k; g = b.g; p = b.p = finder(at['head'] + V3(0, .055, .012) * k, k * o.get('size', 1.1), b.tilt); b.kk = k; C = Clay(.0052); C.on('head'); C.egg(p(0, .010, .0), V3(.096, .112, .100) * k, None, .02); C.egg(p(g.uniform(-.03, .03), -.05, .03), V3(.080, .060, .078) * k, None, .03); C.cap(p(0, .09, -.01), p(g.uniform(-.03, .03), .17, -.03), .034 * k, .026 * k, .02); C.egg(p(.0, .205, -.035), V3(.052, .038, .046) * k, None, .012); C.cap(p(0, -.07, -.01), p(0, -.17, -.02), .055 * k, .070 * k, .03)
    v, f = clayed(b, C, stuff, 620, 'head', lambda V, N: (lambda q: k * (-.010 * np.abs(np.cos(np.arctan2(q[:, 0], q[:, 2]) * 7 + 2 * nz(V, 6, b.seed))) * (sst(.05, .14, q[:, 1]) + sst(-.05, -.13, q[:, 1])) + .007 * nz(V, 11, b.seed + 1)))((V - p(0, 0, 0)) / k)); b.lay(v, f, True); b.head = (v, f); T.coil(p(0, .150, -.02), p(0, .2, -.03) - p(0, .1, 0), .031 * k, 2.4, .007 * k, bone='head', n=8); T.coil(p(0, -.115, -.012), (0, 1, .1), .064 * k, 2.4, .008 * k, bone='head', n=8); T.spot(p(.0, .0, .1), .055 * k, GORE, .85, .5, p(.02, -.09, .1)); T.spot(p(.03, .02, .1), .030 * k, DRY, .9, .6)
@who
def h_lantern(b, stuff, o):
    T, at, k = b.T, b.at, b.k; kk = k * o.get('size', 1.); b.p = finder(at['head'] + V3(0, .055, .012) * k, k, b.tilt); b.kk = k; C = Clay(.005); C.cap(at['neck'] - UP * .05 * k, at['head'] - UP * .02 * k, .054 * k, .046 * k, bone='neck'); v, f = clayed(b, C, b.skin, 160); b.lay(v, f, True); lamp(b, at['head'] - UP * .035 * k, .095 * kk, .23 * kk, 'head', stuff, 'neck'); b.head = b.layers[-1][:2]
@who
def h_cage(b, stuff, o):
    """A cage on the shoulders, and in it what is left of whoever was put there."""
    h_skull(b, 'skullbone', dict(size=.80, eyes=o.get('eyes', (.9, .5, .14)))); T, p, k = b.T, finder(b.at['head'] + V3(0, .050, .012) * b.k, b.k * o.get('size', 1.), None), b.k; r = .135
    for a in np.linspace(0, TAU, 8)[:-1]: tubes(b, [p(math.sin(a) * r * .95, -.15, math.cos(a) * r * .95), p(math.sin(a) * r * 1.04, .03, math.cos(a) * r * 1.04), p(math.sin(a) * r * .75, .15, math.cos(a) * r * .75), p(0, .205, 0)], V3(.0062, .0062, .0062, .009) * k, stuff, 'head', 4)
    [T.add(tube([p(math.sin(a) * q, y, math.cos(a) * q) for a in np.linspace(0, TAU, 11)], .0085 * k, 4, cap=False), stuff, bone='head') for y, q in ((-.15, r * .97), (.06, r * 1.05))]; tubes(b, [p(0, .20, 0), p(.026, .225, 0), p(0, .252, 0), p(-.026, .225, 0), p(0, .20, 0)], .0065 * k, stuff, 'head', 4)
@who
def h_bell(b, stuff, o):
    T, at, k = b.T, b.at, b.k; kk = k * o.get('size', 1.); p = b.p = finder(at['head'] + V3(0, .02, .0) * k, kk, b.tilt); b.kk = k; C = Clay(.005); C.cap(at['neck'] - UP * .05 * k, at['head'] + UP * .02 * k, .054 * k, .050 * k, bone='neck'); C.egg(at['head'] + V3(0, .005, .04) * k, V3(.052, .058, .050) * k, None, .02, bone='head'); v, f = clayed(b, C, b.skin, 260); b.lay(v, f, True); bell(b, p(0, .235, 0), .165 * kk, .30 * kk, 'head', stuff, b.tilt); b.head = b.layers[-1][:2]
@who
def h_candle(b, stuff, o):
    """The head has been lit and has burned half down."""
    T, at, k, g = b.T, b.at, b.k, b.g; p = b.p = finder(at['head'] + V3(0, .055, .012) * k, k, b.tilt); b.kk = k; C = Clay(.005); C.on('head'); C.cap(p(0, -.17, -.01), p(0, .06, .0), .068 * k, .070 * k, .02); C.egg(p(0, .10, .01), V3(.050, .030, .050) * k, None, .012, -1)
    for a in np.linspace(0, TAU, 10)[:-1]: l = g.uniform(.05, .20); C.path([p(math.sin(a) * .062, .055, math.cos(a) * .062), p(math.sin(a) * .076, .055 - l * .6, math.cos(a) * .076), p(math.sin(a) * .080, .05 - l, math.cos(a) * .080)], V3(.012, .012, .019) * k, .014, n=2)
    [C.egg(p(s * .030, -.005, .072), V3(.020, .013, .022) * k, turn((0, 0, -s * 24)), .008, -1) for s in (-1, 1)]; C.egg(p(0, -.072, .074), V3(.018, .034, .024) * k, None, .008, -1); v, f = clayed(b, C, stuff, 640, 'head', lambda V, N: .003 * nz(V, 14, b.seed)); b.lay(v, f, True); b.head = (v, f); [T.spot(p(x, y, .070), r * k, (.05, .026, .018), .9, .7) for x, y, r in ((.030, -.005, .017), (-.030, -.005, .017), (0, -.072, .022))]; flame(b, p(0, .085, 0), .16 * k, 'head'); T.spot(p(0, .09, 0), .055 * k, (.80, .50, .18), .8, .4)


# ------------------------------------------------------------------------------------------------ heads: what they wear
def shell(b, stuff, tris, r, cut, more=None, bone='head', rough=None, W=None):
    """Something hollow over the head: an egg r, an egg less, an opening in front."""
    p, k = b.p, b.kk; C = Clay(.0052 * k); C.on(bone); C.egg(p(0, .018, -.010), V3(*r) * k, b.tilt, .02); more and more(C, p, k); C.egg(p(0, .012, -.006), (V3(*r) - .013) * k, b.tilt, .004, -1); cut(C, p, k); v, f = clayed(b, C, stuff, tris, None if W else bone, rough or (lambda V, N: k * (.005 * nz(V * [1, .6, 1], 9, b.seed) - .006 * np.abs(nz(V * [1, .5, 1], 7, b.seed + 2)))), W); b.lay(v, f); return v, f
def low(b): y = b.p(0, -.10, 0)[1]; return by_height(b, y - .05 * b.k, y + .04 * b.k)
@worn
def h_hood(b, stuff, o):
    deep, tip = o.get('deep', .0), o.get('tip', .08 + .10 * b.g.random())
    def more(C, p, k): C.cap(p(0, .04, -.05), p(0, .05 + tip * .2, -.11 - tip), .070 * k, .014 * k, .05); C.cap(p(0, .0, .0), p(0, .004, .05 + deep), .104 * k, .100 * k, .03); C.cap(p(0, -.07, -.015), p(0, -.175, -.012), .088 * k, .135 * k, .05, flat=((0, 0, 1), .84), bone='neck'); C.on('head')
    def cut(C, p, k): C.cap(p(0, -.012, .03), p(0, -.030, .24 + deep), .074 * k, .084 * k, .010, -1); C.cap(p(0, -.09, -.01), p(0, -.22, -.012), .078 * k, .128 * k, .01, -1)
    shell(b, stuff, 620, (.106, .122, .122), cut, more, W=low(b)); b.T.spot(b.p(0, .05, .03), .045 * b.kk, SOOT, .5, .9)
@worn
def h_cowl(b, stuff, o): h_hood(b, stuff, {'deep': .055, **o})
@worn
def h_veil(b, stuff, o):
    """A cloth thrown over the head: what is under it one sees only by its shape."""
    k = b.k; c = b.p(0, .108, -.006); at = {**b.at, 'neck': c - [0, .045 * k, 0]}; l = o.get('long', .42); y = b.p(0, -.11, 0)[1]; v, f = shawl(b.T, at, stuff, b.seed, front=o.get('front', b.g.choice([.185, .20, .40])), back=l * o.get('back', 1.15), over=b.over(4), tris=b.n(900), frames=20, torn=o.get('torn', .3), neck=.012, nu=36, nv=15, k=k, lining='pit', bone='*', W=by_height(b, y - .02 * k, y + .05 * k)); b.lay(v, f); o.get('ring', b.g.random() > .4) and ring(b, b.p(0, .055, -.006), b.p(0, 1, -.15) - b.p(0, 0, 0), .016 * k, o.get('ring') if isinstance(o.get('ring'), str) else 'cord', bone='head', t=.006)
@worn
def h_sack(b, stuff, o):
    g = b.g; H = [(s * .034 + g.normal(0, .004), .004 + g.normal(0, .005), .092, g.uniform(.014, .025)) for s in (-1, 1)]; o.get('mouth', g.random() > .5) and H.append((g.normal(0, .01), -.066, .098, g.uniform(.016, .028)))
    def more(C, p, k): C.cap(p(0, -.05, 0), p(0, -.135, -.016), .080 * k, .070 * k, .03); C.cap(p(0, -.12, -.012), p(0, -.20, -.014), .066 * k, .105 * k, .02); [C.cap(p(s * .06, .10, -.01), p(s * .10, .165, -.02), .034 * k, .012 * k, .03) for s in (-1, 1) if o.get('ears', g.random() > .5)]
    def cut(C, p, k): [C.egg(p(x, y, z), V3(r, r * .85, .036) * k, None, .005, -1) for x, y, z, r in H]; C.cap(p(0, -.15, -.012), p(0, -.24, -.012), .055 * k, .100 * k, .01, -1)
    v, f = shell(b, stuff, 700, (.093, .120, .112), cut, more, W=low(b), rough=lambda V, N: (lambda q: b.kk * (-.009 * np.abs(np.cos(np.arctan2(q[:, 0], q[:, 2]) * 6 + 2 * nz(V, 6, b.seed))) * sst(-.03, -.12, q[:, 1]) + .005 * nz(V, 11, b.seed) - .007 * np.abs(nz(V * [1, .6, 1], 8, b.seed + 2))))((V - b.p(0, 0, 0)) / b.kk)); [b.T.spot(b.p(x, y, z), r * 1.5 * b.kk, (.10, .05, .034), .75, .95) for x, y, z, r in H]; b.T.coil(b.p(0, -.128, -.014), (0, 1, .1), .070 * b.kk, 2.3, .008 * b.kk, bone='neck', n=8); b.T.stitches([b.p(.012, .09, .09), b.p(.0, .0, .12)], on(v, f), 5, .03 * b.kk, .003 * b.kk, bone='head')
@worn
def h_wraps(b, stuff, o):
    g, p = b.g, b.p; skip = o.get('eye', g.choice([-1, 1])); L = [(.062, (.15, 1, .1)), (.030, (-.25, 1, .05)), (-.044, (.12, 1, -.12)), (-.074, (-.18, 1, -.1)), (.0, (skip * 1.3, 1, .15))]
    for y, d in L: X = ring(b, p(0, y, .0), unit(d), .036 * b.kk, stuff, 12, bone='head', over=[b.head], t=.004)
    e = p(skip * .070, .02, -.05); tubes(b, [e, e + V3(skip * .03, -.06, -.02) * b.k, e + V3(skip * .035, -.17, -.01) * b.k], V3(.014, .012, .008) * b.k, stuff, 'head', 4, flat=.3); b.T.spot(p(-skip * .02, .03, .1), .036 * b.kk, GORE, .85, .5, p(-skip * .03, -.05, .1)); b.head = (np.vstack([b.head[0], b.T.P[-2]['V']]), np.vstack([b.head[1], b.T.P[-2]['F'] + len(b.head[0])]))
@worn
def h_blindfold(b, stuff, o): ring(b, b.p(0, .004, 0), b.p(0, 1, .1) - b.p(0, 0, 0), .034 * b.kk, stuff, 14, bone='head', over=[b.head]); [b.T.spot(b.p(s * .031, -.0, .09), .017 * b.kk, GORE, .95, .4, b.p(s * .033, -.085, .085)) for s in (-1, 1)]; e = b.p(.02, .0, -.115); [tubes(b, [e, e + V3(s * .03, -.05, -.02) * b.k, e + V3(s * .05, -.15, -.01) * b.k], V3(.014, .011, .007) * b.k, stuff, 'head', 4, flat=.3) for s in (-.4, 1)]
def turned(b, prof, stuff, c, n=16, R=None, shape=None, bone='head', inner='pit', th=.006):
    """Something round, beaten out of one sheet, and dark inside. prof: (radius, height)."""
    R = np.eye(3) if R is None else R; r_ = lambda P: (lambda m: ((m[0] if shape is None else shape(m[0])) @ R + c, m[1], m[2]))(lathe(P, n)); m = r_(prof); f = m[1]; f = f if (normals(m[0], f) * (m[0] - (c + V3(0, np.mean([y for _, y in prof]), 0) @ R))).sum() > 0 else f[:, ::-1]; b.T.add((m[0], f, m[2]), stuff, bone=bone); q = r_([(max(.0005, r - th), y - th * .5) for r, y in prof]); b.T.add((q[0], f[:, ::-1], q[2]), inner, bone=bone); b.lay(m[0], f); return m[0], f
@worn
def h_helm(b, stuff, o):
    """A pot with a slit in it."""
    p, k, T, g = b.p, b.kk, b.T, b.g; R = b.tilt; c = p(0, 0, 0); front = lambda V: V * [1, 1, 1.12] + V3(0, 0, .014) * k * np.exp(-(np.arctan2(V[:, 0], V[:, 2]) / .22) ** 2)[:, None]; turned(b, [(r * k, y * k) for r, y in ((.116, -.165), (.108, -.10), (.112, .0), (.106, .070), (.082, .118), (.001, .136))], stuff, c, 18, R, front, th=.008); tr = o.get('trim', 'brass'); z = .135
    [T.add(plate([(-.040, -.007), (.040, -.007), (.036, .007), (-.036, .007)], .010 * k, p(s * .050, .012, z - .018), p(1, 0, -.38 * s) - c, p(0, 1, 0) - c), 'pit', bone='head') for s in (-1, 1)]; tubes(b, [p(0, -.155, z + .006), p(0, -.02, z + .012), p(0, .085, z - .008), p(0, .128, .06)], .0085 * k, tr, 'head', 4); tubes(b, [p(-.108, .030, .045), p(-.055, .030, z - .012), p(0, .030, z + .012), p(.055, .030, z - .012), p(.108, .030, .045)], .0075 * k, tr, 'head', 4)
    [T.spot(p(s * (.026 + .016 * (i % 3)), -.055 - .022 * (i // 3), z), .0055 * k, (.02, .016, .014), 1, .9) for s in (-1, 1) for i in range(9)]; T.spot(p(.04, -.03, z), .05 * k, DRY, .6, .6, p(.05, -.14, z)); b.head = b.layers[-1][:2]
@worn
def h_kettle(b, stuff, o): p, k = b.p, b.kk; turned(b, [(r * k, y * k) for r, y in ((.185, .015), (.178, .026), (.112, .060), (.106, .095), (.072, .135), (.001, .150))], stuff, p(0, 0, -.008), 16, b.tilt, lambda V: V + V3(0, -.012, 0) * np.cos(np.arctan2(V[:, 0], V[:, 2]) * 2)[:, None] * k * (np.hypot(V[:, 0], V[:, 2]) > .15 * k)[:, None], th=.007); [b.T.add(lump(.008 * k, b.g, p(math.sin(a) * .114, .066, math.cos(a) * .114 - .008), .1, 0), 'brass', bone='head') for a in np.linspace(0, TAU, 9)[:-1]]
@worn
def h_hat(b, stuff, o): n0 = len(b.T.P); hat(b.T, b.p(0, .078, -.012), o.get('r', .20) * b.k, .105 * b.kk, o.get('high', .11) * b.k, .045 * b.k, stuff, tilt=(-10, 0, b.g.uniform(-9, 9)), seed=b.seed, torn=.35, tris=b.n(480), n=20); [b.lay(q['V'], q['F']) for q in b.T.P[n0:n0 + 1]]
@worn
def h_tallhat(b, stuff, o): h_hat(b, stuff, {'high': .23, 'r': .165, **o})
@worn
def h_beak(b, stuff, o):
    """A mask with a beak full of herbs, and two glasses."""
    p, k, T = b.p, b.kk, b.T; L = o.get('long', .26); C = Clay(.005 * k); C.on('head'); C.egg(p(0, -.010, .032), V3(.082, .108, .080) * k, b.tilt, .01); C.path([p(0, -.022, .075), p(0, -.034, .10 + L * .4), p(0, -.075, .09 + L * .85), p(0, -.125, .10 + L)], V3(.050, .036, .020, .004) * k, .018); C.egg(p(0, -.005, -.030), V3(.074, .100, .095) * k, b.tilt, .004, -1); v, f = clayed(b, C, stuff, 560, 'head', lambda V, N: k * (.003 * nz(V, 20, b.seed) - .003 * np.abs(nz(V, 13, 4)))); b.lay(v, f); ask = on(v, f)
    for s in (-1, 1): c, n = ask(p(s * .036, .010, .13)); n = unit(n + V3(s * .3, 0, .6)); R = towards([0, 1, 0], n).T; T.add((lambda m: (m[0] @ R + c, m[1], m[2]))(lathe([(.026 * k, -.006), (.027 * k, .012 * k), (.019 * k, .013 * k), (.018 * k, .006 * k)], 10)), 'brass', bone='head'); T.add((lambda m: (m[0] @ R + c, m[1], m[2]))(lathe([(.019 * k, .006 * k), (.001, .011 * k)], 10)), b.stuff(o.get('glass', (.55, .30, .08, .12)), 'nail'), bone='head')
    T.stitches([p(0, .02, .14), p(0, -.010, .12 + L * .5), p(0, -.050, .09 + L * .8)], ask, 7, .024 * k, .003 * k, bone='head'); ring(b, p(0, .035, 0), p(0, 1, -.1) - p(0, 0, 0), .018 * k, 'hide', 12, bone='head', over=[b.head, (v, f)]); b.head = (np.vstack([b.head[0], v]), np.vstack([b.head[1], f + len(b.head[0])]))
@worn
def h_crown(b, stuff, o, long=.075, n=9, thin_=0.):
    p, k, g = b.p, b.kk, b.g; r = .092 * o.get('wide', 1.); y0 = o.get('at', .058); T = b.T; m = 2 * n; H = [g.uniform(.7, 1.25) * long if i % 2 else .020 for i in range(m)]; H[g.integers(0, n) * 2 + 1] = .024; A = np.linspace(0, TAU, m + 1); V = np.array([p(math.sin(a) * r * q, y, math.cos(a) * r * 1.12 * q - .008) for i, a in enumerate(A) for y, q in ((y0, 1.0), (y0 + .020, 1.03), (y0 + H[i % m] + .012, 1.10 + H[i % m] * 1.6))]); F = grid(None, 2, m); F = F if (normals(V, F) * (V - p(0, y0, 0))).sum() > 0 else F[:, ::-1]; T.add(cloth(V, F, None, .0028 * k), stuff, bone='head'); T.add(tube([p(math.sin(a) * r * 1.02, y0 + .004, math.cos(a) * r * 1.14 - .008) for a in A], .0068 * k, 4, cap=False), stuff, bone='head')
    [T.add(lump(.0095 * k, g, p(math.sin(a) * r * 1.07, y0 + .022, math.cos(a) * r * 1.19 - .008), .05, 0), o.get('gem', 'raw'), bone='head') for a in A[::4]]; [T.spot(p(math.sin(a) * .08, y0 - .004, math.cos(a) * .088), .010 * k, GORE, .9, .4, p(math.sin(a) * .082, y0 - g.uniform(.03, .10), math.cos(a) * .092)) for a in g.uniform(-1.5, 1.5, 5)]; T.add(backed(V[:0], np.zeros((0, 3), int)), stuff, bone='head') if 0 else None
@worn
def h_spikes(b, stuff, o): h_crown(b, stuff, {'at': .045, **o}, .15, 11)
@worn
def h_thorns(b, stuff, o):
    p, k, g, T = b.p, b.kk, b.g, b.T
    for j in range(3): ph = g.uniform(0, 6); tubes(b, [p(math.sin(a) * (.088 + .012 * math.sin(a * 3 + ph)), .052 + .014 * math.sin(a * 2 + ph) + .008 * j, math.cos(a) * (.098 + .012 * math.cos(a * 4 + ph)) - .006) for a in np.linspace(0, TAU, 9)], .0062 * k, stuff, 'head', 4, 2)
    for a in np.linspace(0, TAU, 17)[:-1]: q = p(math.sin(a) * .094, .060 + g.normal(0, .010), math.cos(a) * .104); d = unit(V3(math.sin(a + g.normal(0, .6)), g.normal(.25, .5), math.cos(a + g.normal(0, .6)))); T.add(tube([q, q + d * g.uniform(.030, .062) * k], [.0050 * k, .0004], 3), stuff, bone='head')
    [T.spot(p(math.sin(a) * .080, .045, math.cos(a) * .088), .009 * k, GORE, .95, .35, p(math.sin(a) * .080, -g.uniform(.0, .08), math.cos(a) * .092)) for a in g.uniform(-1.6, 1.6, 8)]
@worn
def h_mask(b, stuff, o):
    """A face over the face: bone, bark, iron or gold, each with its own look."""
    p, k, T, g = b.p, b.kk, b.T, b.g; C = Clay(.0048 * k); C.on('head'); l = o.get('long', g.uniform(1., 1.25)); C.egg(p(0, -.006, .036), V3(.084, .112 * l, .080) * k, b.tilt, .01); C.cap(p(0, .055, .106), p(0, -.030, .134), .010 * k, .016 * k, .014); [C.cap(p(s * .064, .034 + o.get('brow', .012), .080), p(s * .014, .030, .116), .012 * k, .011 * k, .012) for s in (-1, 1)]; o.get('horned') and [C.path([p(s * .055, .085, .06), p(s * .085, .145, .05), p(s * .085, .195, .02)], V3(.018, .012, .003) * k, .015) for s in (-1, 1)]; C.egg(p(0, -.004, -.034), V3(.076, .15, .098) * k, b.tilt, .004, -1); sl = o.get('slant', g.uniform(-22, 28)); mo = o.get('mouth', g.choice(['slit', 'round', 'grin', 'none']))
    [C.egg(p(s * .033, .004, .110), V3(.021, .0095, .05) * k, turn((0, 0, s * sl)), .003, -1) for s in (-1, 1)]; mo == 'slit' and C.egg(p(0, -.066, .11), V3(.026, .005, .05) * k, None, .003, -1); mo == 'round' and C.egg(p(0, -.070, .11), V3(.017, .026, .05) * k, None, .003, -1); mo == 'grin' and C.path([p(-.040, -.052, .11), p(-.020, -.074, .125), p(.020, -.074, .125), p(.040, -.052, .11)], .0065 * k, .003, -1); v, f = clayed(b, C, stuff, 560, 'head', lambda V, N: k * (.0025 * nz(V * [1, .5, 1], 24, b.seed) - .003 * np.abs(nz(V * [2, .5, 1], 15, 4)))); b.lay(v, f); [T.spot(p(s * .033, .004, .09), .020 * k, (.022, .018, .016), 1, .9) for s in (-1, 1)]; mo != 'none' and T.spot(p(0, -.068, .09), .024 * k, (.022, .018, .016), 1, .9); ring(b, p(0, .03, 0), p(0, 1, 0) - p(0, 0, 0), .016 * k, 'hide', 12, bone='head', over=[b.head, (v, f)])
    [T.spot(p(s * .033, -.010, .115), .008 * k, DRY, .85, .5, p(s * .035, -.10, .11)) for s in (-1, 1)]; b.head = (np.vstack([b.head[0], v]), np.vstack([b.head[1], f + len(b.head[0])]))
@worn
def h_bonnet(b, stuff, o): shell(b, stuff, 480, (.100, .112, .112), lambda C, p, k: (C.cap(p(0, -.02, .05), p(0, -.02, .26), .088 * k, .098 * k, .01, -1), C.egg(p(0, -.15, -.0), V3(.12, .08, .13) * k, None, .01, -1)), lambda C, p, k: C.path([p(math.sin(a) * .098, .02 + math.cos(a) * .098, .058) for a in np.linspace(-2.2, 2.2, 9)], .013 * k, .012)); [tubes(b, [b.p(s * .085, -.05, .045), b.p(s * .045, -.105, .07), b.p(s * .01, -.125, .075)], .008 * b.kk, stuff, 'head', 4, flat=.4) for s in (-1, 1)]
@worn
def h_mitre(b, stuff, o):
    p, k, T = b.p, b.kk, b.T; h = o.get('high', .24); [T.add((lambda V, F: (V, F if (normals(V, F) * (V - p(0, .1, 0))).sum() > 0 else F[:, ::-1], None))(np.array([p(x * (.098 - .02 * abs(y - .3)) * (1 - max(0, y - .35) * 1.45), .050 + y * h, s * (.105 - .02 * y) * math.sqrt(max(0, 1 - (x * .98) ** 2)) - .006) for y in (0, .35, .7, 1.) for x in np.linspace(-1, 1, 7)]), grid(None, 6, 3)), stuff, bone='head') for s in (-1, 1)]; [T.add((lambda V: (V, grid(None, 6, 3)[:, ::d], None))(np.array([p(x * (.098 - .02 * abs(y - .3)) * (1 - max(0, y - .35) * 1.45) * .98, .050 + y * h * .98, s * (.100 - .02 * y) * math.sqrt(max(0, 1 - (x * .98) ** 2)) - .006) for y in (0, .35, .7, 1.) for x in np.linspace(-1, 1, 7)])), 'pit', bone='head') for s, d in ((1, -1), (-1, 1), (1, 1), (-1, -1))]; tr = o.get('trim', 'oldgilt'); ring(b, p(0, .058, -.006), p(0, 1, 0) - p(0, 0, 0), .026 * k, tr, 14, bone='head', over=[b.head, (T.P[-6]['V'], T.P[-6]['F']), (T.P[-5]['V'], T.P[-5]['F'])]); [tubes(b, [p(0, .06, s * .102), p(0, .06 + h * .5, s * .100), p(0, .045 + h, s * .083)], .007 * k, tr, 'head', 4, flat=.5) for s in (-1, 1)]
@worn
def h_hair(b, stuff, o):
    """Wet strands from the crown down over the shoulders; the face stays free."""
    p, k, g = b.p, b.kk, b.g; l = o.get('long', .26); n = o.get('n', 20)
    for i in range(n): a = math.pi + (i / (n - 1) - .5) * 2 * o.get('round', 2.45) + g.normal(0, .08); d = V3(math.sin(a), 0, math.cos(a)); q = [p(*(d * [.030, 0, .04] + [0, .096, -.01])), p(*(d * [.078, 0, .092] + [0, .055, -.008])), p(*(d * [.094, 0, .108] + [0, -.03, -.010])), p(*(d * [.11, 0, .125] + [0, -.10 - l * .3, -.012])), p(*(d * [.10, 0, .14] + g.normal(0, .014, 3) + [0, -.12 - l * g.uniform(.5, 1.1), 0]))]; tubes(b, q, V3(.012, .019, .017, .012, .003) * k * g.uniform(.8, 1.2), stuff, 'head', 4, 1, flat=.55)
@worn
def h_horns(b, stuff, o):
    p, k = b.p, b.kk; f = o.get('form', b.g.choice(['sabre', 'wide', 'up'])); [horn(b, {'sabre': [p(s * .040, .080, .03), p(s * .060, .150, .0), p(s * .085, .215, -.07), p(s * .115, .245, -.16)], 'wide': [p(s * .062, .055, .02), p(s * .130, .080, .03), p(s * .185, .140, .05), p(s * .185, .225, .07)], 'up': [p(s * .045, .080, .03), p(s * .085, .150, .05), p(s * .085, .235, .05), p(s * .050, .310, .02)]}[f], V3(.022, .018, .012, .002) * k * o.get('size', 1.), stuff, rings=.14) for s in (-1, 1) if not (o.get('broken') and s > 0)]
@worn
def h_antlers(b, stuff, o): [antler(b, b.p(s * .045, .080, .0), s, b.kk, stuff, o.get('size', .9)) for s in (-1, 1)]
@worn
def h_halo(b, stuff, o):
    """Rays behind the head, hammered into the skull."""
    p, k, g = b.p, b.kk, b.g; r = o.get('r', .20); c = p(0, .03, -.085); X, Y = p(1, 0, 0) - p(0, 0, 0), p(0, 1, 0) - p(0, 0, 0); b.T.add(tube([c + (X * math.sin(a) + Y * math.cos(a)) * r * .78 for a in np.linspace(0, TAU, 17)], .0075 * k, 4, cap=False), stuff, bone='head')
    for a in np.linspace(-2.5, 2.5, o.get('n', 13)): d = (X * math.sin(a) + Y * math.cos(a)); tubes(b, [c + d * .06, c + d * r * (g.uniform(1., 1.25) if a else 1.4)], V3(.0085, .0015) * k, stuff, 'head', 4, 1)
@worn
def h_bucket(b, stuff, o): p, k = b.p, b.kk; turned(b, [(r * k, y * k) for r, y in ((.128, -.105), (.122, -.05), (.104, .118), (.098, .124), (.001, .120))], stuff, p(0, .012, .004), 14, b.tilt @ turn((0, 0, 6)), th=.008); [b.T.add(tube([p(math.sin(a) * r, y, math.cos(a) * r + .004) for a in np.linspace(0, TAU, 13)], .007 * k, 4, cap=False), 'rust', bone='head') for y, r in ((-.06, .125), (.09, .110))]; b.T.spot(p(.03, .0, .12), .026 * k, (.02, .016, .014), 1, .9); b.head = b.layers[-1][:2]
def grown(b, what, n, **k): grow(b, what, 'head', n, k.get('size', 1.))
@worn
def h_coral(b, stuff, o): b.own['coral'] = stuff; grown(b, 'coral', o.get('n', 9), size=o.get('size', 1.2))
@worn
def h_fungus(b, stuff, o): b.own['fungus'] = stuff; grown(b, 'fungus', o.get('n', 12), size=o.get('size', 1.1))
@worn
def h_roots(b, stuff, o): b.own['root'] = stuff; grown(b, 'root', o.get('n', 12), size=o.get('size', 1.2))
HEADSTUFF = dict(hood='brown', cowl='dark', veil='mourning', sack='sack', wraps='oldlinen', blindfold='rags', helm='blackiron', kettle=STEEL, hat='dark', tallhat='dark', beak='apron', crown='oldgilt', spikes='blackiron', thorns='twig', mask='oldbone', bonnet='oldlinen', mitre=('oxblood', (.140, .030, .024)), hair='weeds', horns='horn', antlers='obone', halo='oldgilt', bucket=GREY, coral='coral', fungus='fungus', roots='bark', skull='skullbone', stump='bark', bundle='rags', lantern='blackiron', cage='rust', bell='oldbronze', candle='tallow', **{q: 'skullbone' for q in BEAST})


# ------------------------------------------------------------------------------------------------ small things that are used in more than one place
def flame(b, p, h, bone, w=.34):
    """One flame, white at its root."""
    P = [p, p + V3(b.g.normal(0, .06), .35, b.g.normal(0, .06)) * h, p + V3(b.g.normal(0, .10), .72, 0) * h, p + V3(b.g.normal(0, .12), 1., b.g.normal(0, .1)) * h]; m = tube(P, V3(.55, 1., .55, .02) * h * w * .5, 5); U = np.column_stack([np.clip((m[0][:, 1] - p[1]) / h, 0, 1), np.zeros(len(m[0]))]); b.T.add((m[0], m[1], U), 'flame', bone=bone); lights(b, p + V3(0, h * .4, 0), h * 1.9, .55)
def lights(b, p, far_, much): b.T.lights = (getattr(b.T, 'lights', None) or []) + [[*(float(x) for x in p), float(far_), much]]
def lamp(b, c, r, h, bone, stuff='blackiron', of=None):
    """A lantern standing on c: a floor, posts, a roof, and a fire in it."""
    T = b.T; T.add(put(lathe([(r * .5, -.02), (r * 1.08, -.012), (r * 1.08, .010), (.001, .012)], 8), c), stuff, bone=bone); [T.add(tube([c + V3(math.sin(a) * r, 0, math.cos(a) * r), c + V3(math.sin(a) * r * 1.04, h * .62, math.cos(a) * r * 1.04)], r * .075, 4), stuff, bone=bone) for a in np.linspace(0, TAU, 7)[:-1]]; m = put(lathe([(r * 1.22, h * .60), (r * 1.12, h * .66), (r * .55, h * .86), (r * .22, h * .90), (r * .22, h * .98), (.001, h)], 8), c); T.add(m, stuff, bone=bone); T.add((m[0] * [1, 1, 1] - UP * .008, m[1][:, ::-1], None), 'pit', bone=bone); b.lay(m[0], m[1]); T.add(put(lathe([(r * .30, .01), (r * .30, h * .16), (.001, h * .17)], 6), c), 'tallow', bone=bone); flame(b, c + UP * h * .16, h * .42, bone, .62); T.add(tube([c + V3(math.sin(a) * r * 1.05, h * .30, math.cos(a) * r * 1.05) for a in np.linspace(0, TAU, 9)], r * .06, 4, cap=False), stuff, bone=bone)
def bell(b, top, r, h, bone, stuff='oldbronze', R=None):
    """A bell hanging from top."""
    P = [(r, -h), (r * 1.02, -h * .96), (r * .84, -h * .86), (r * .66, -h * .62), (r * .56, -h * .30), (r * .50, -h * .12), (r * .28, -h * .02), (.001, 0)]; turned(b, P, stuff, top, 16, R, bone=bone, th=r * .07); R = np.eye(3) if R is None else R; b.T.add(tube([top + (V3(math.sin(a) * r * 1.0, -h * .93, math.cos(a) * r * 1.0)) @ R for a in np.linspace(0, TAU, 17)], r * .045, 4, cap=False), stuff, bone=bone); b.T.add(tube([top + V3(math.sin(a) * r * .16, math.cos(a) * r * .16 + r * .08, 0) @ R for a in np.linspace(0, TAU, 8)], r * .05, 4, cap=False), stuff, bone=bone)
def skullet(b, c, d, r, bone):
    """A small skull, for belts, racks and staves: d is where it looks."""
    d = unit(d); R = np.array([unit(np.cross(UP, d)), np.cross(d, unit(np.cross(UP, d))), d]); P = lambda x, y, z: np.asarray(c, float) + V3(x, y, z) * r @ R; C = Clay(max(.0035, r * .075)); C.on('head'); C.egg(P(0, .10, -.08), V3(.74, .78, .92) * r, R, r * .2); C.egg(P(0, -.42, .38), V3(.42, .42, .42) * r, R, r * .25); [C.egg(P(s * .33, -.04, .74), V3(.23, .20, .30) * r, R, r * .05, -1) for s in (-1, 1)]; C.egg(P(0, -.30, .86), V3(.11, .16, .2) * r, R, r * .04, -1); V, F, N = C.skin(lambda V, N: r * .02 * nz(V / r, 3, 2)); v, f = fewer(V, F, b.n(190)); b.T.add((v, f, None), b.own.get('skullet', 'skullbone'), bone=bone, fine=(V, N)); [b.T.spot(P(s * .33, -.04, .70), r * .24, (.025, .018, .016), 1, .9) for s in (-1, 1)]; b.T.spot(P(0, -.62, .70), r * .22, (.05, .03, .02), .7, .8)
def links(b, P, r=.022, w=.0062, bone=None, stuff='rust'):
    """A chain along P: every other link lies the other way."""
    P = np.array(P, float); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; n = max(2, int(L[-1] / (r * 1.8)))
    for i in range(n + 1): t = i / n * L[-1]; at = lambda s: V3(*[np.interp(s, L, P[:, j]) for j in range(3)]); c = at(t); d = unit(at(min(L[-1], t + .01)) - at(max(0, t - .01))); u = unit(np.cross(d, [.2, .9, .3])); u = np.cross(d, u) if i % 2 else u; b.T.add(tube([c + d * math.cos(a) * r * 1.35 + u * math.sin(a) * r * .8 for a in np.linspace(0, TAU, 7)], w, 3, cap=False), stuff, bone=bone)


# ------------------------------------------------------------------------------------------------ what they have on
WEAR, WEARSTUFF = {}, dict(breeches=[('brown', (.066, .050, .036)), ('dun', (.075, .070, .058)), ('brown', (.044, .043, .046)), ('brown', (.058, .056, .036))], shirt=['linen', 'feedsack', ('linen', (.20, .185, .150)), ('linen', (.13, .14, .135))], boots='boots', clogs=GREY, greaves=STEEL, gown='mourning', robe=['habit', ('habit', (.085, .072, .056)), ('habit', (.060, .030, .028))], skirt=['dun', ('dun', (.085, .060, .045)), 'dark'], coat=['dark', ('dark', (.060, .062, .050)), ('brown', (.080, .054, .036))], greatcoat=['dark', ('dark', (.046, .052, .060)), ('brown', (.070, .052, .038))], frock=[('brown', (.095, .072, .050)), 'dun', ('brown', (.070, .074, .062))], apron='apron', tabard=[('oxblood', (.125, .026, .022)), ('oxblood', (.040, .055, .062)), ('oxblood', (.100, .070, .024))], rags='rags', loin='rags', wraps='oldlinen', bracers='hide', shawl='madder', cape='dark', cloak='pitch', furs='hide', straw='straw', leaves='weeds', kelp='weeds', mail='blackiron', plate=STEEL, pauldrons=STEEL, ribs='oldbone', chains='rust', belt='hide', cord='cord', sash='madder', baldric='hide', stole=[('oxblood', (.125, .026, .022)), ('oxblood', (.110, .082, .030))], keys='brass', skulls='skullbone', hooks='rust')
def wear(f): WEAR[f.__name__[2:]] = f; return f
def cloth_of(b, st, trunk, arms, o, legs=None, tris=900, **k):
    """A garment cut to him, humps and bellies too."""
    def more(C, q):
        k_ = b.k; b.belly and trunk and C.egg(q(0, 1.06, .055 + .05 * b.belly), V3(.140 + .06 * b.belly, .140 + .03 * b.belly, .090 + .09 * b.belly) * k_, None, .05, bone='spine'); b.hump and trunk and C.egg(q(0, 1.47, -.10 - .06 * b.hump), V3(.150, .135, .085 + .07 * b.hump) * k_, None, .05, bone='chest'); b.breast and trunk and [C.egg(q(s * .072, 1.405, .085), V3(.09, .07, .045 + .045 * b.breast) * k_, None, .03, bone='chest') for s in (-1, 1)]; legs and C.egg(q(0, .965, -.008), V3(.158 * b.wide, .100, .124 * b.deep) * k_, None, .06, bone='hips')
    f = 1 + .35 * max(0, b.bulk - 1) + .2 * (1 - b.gaunt) * .5; sd = ''.join(s for s in 'LR' if s in b.arms and s not in b.bursts); n0 = len(b.T.P); v, fc = garb(b.T, b.at, st, trunk=trunk, arms=tuple(x * f * b.k for x in arms) if arms and sd else None, legs=tuple(x * f * b.k for x in legs) if legs else None, wide=b.wide, deep=b.deep, folds=o.get('folds', .012), cell=.0082 * b.k, tris=b.n(tris), seed=b.seed + len(b.T.P), sides=sd or 'LR', extra=more, rest=o.get('rest', (1., 1.)), crease=o.get('crease', .5), legsides=''.join(s for s in 'LR' if s in b.legs), **k); b.lay(v, fc); b.layers[-1] = (v, fc, n0, False); return v, fc
def fallen(b, st, o, front, long, flare, waist=1., torn=.3, tris=1300, lining=None, folds=9, off=.014):
    """What lies on him down to the hips and falls from there."""
    n0 = len(b.T.P); v, f = frock(b.T, b.at, b.trunk(), st, b.seed + n0, front=o.get('front', front), off=off, long=o.get('long', long), flare=o.get('flare', flare), torn=o.get('torn', torn), tris=b.n(tris), nu=32, frames=10, folds=folds, lining=lining or b.stuff(o.get('lining'), 'pit'), waist=waist, lapel=o.get('lapel')); b.lay(v, f); b.layers[-1] = (b.T.P[n0]['V'], b.T.P[n0]['F'], n0, False); b.skirted = b.at['hips'][1] - o.get('long', long) * b.k; g = b.g
    y = b.skirted; [b.T.spot([math.sin(a) * .30, y + g.uniform(.0, .06), math.cos(a) * .28], g.uniform(.09, .15), SOIL, g.uniform(.35, .65), .95, [math.sin(a) * .30, y + g.uniform(.04, .16), math.cos(a) * .28]) for a in np.linspace(0, TAU, 9)[:-1]]; return v, f
@wear
def w_breeches(b, st, o): cloth_of(b, st, None, None, {'rest': (1, o.get('short', .86)), 'folds': .010}, legs=o.get('legs', (.112, .086, .074)), tris=900); g = b.g; [b.T.spot(b.at['shin' + s] + V3(0, 0, .06) * b.k, .06 * b.k, SOIL, .6, .95) for s in 'LR']
@wear
def w_shirt(b, st, o): cloth_of(b, st, (.024, .024, .024), o.get('arms', (.066, .052, .046)), {'rest': (g_ := o.get('short', b.g.uniform(.55, 1.)), 1), **o}, tris=1000)
@wear
def w_boots(b, st, o): b.shod = 'LR'; [shoe(b.T, b.at, s, st, tall=o.get('tall', b.g.uniform(.16, .28)), r=.060, toe=.058, long=.235, k=b.k, tris=b.n(300), seed=b.seed + (s == 'L'), open_=o.get('burst', s == 'L' and b.g.random() > .6)) for s in b.legs]
@wear
def w_clogs(b, st, o): w_boots(b, st, {'tall': .10, **o})
@wear
def w_greaves(b, st, o):
    for s in b.legs:
        a, h = b.at['shin' + s], b.at['foot' + s]; d = unit(h - a); L = np.linalg.norm(h - a); C = Clay(.0065); C.on('shin' + s); C.cap(a + d * .05, h - d * .05, .078 * b.k, .062 * b.k, .01); C.egg(a + V3(0, .01, .045) * b.k, V3(.060, .066, .046) * b.k, None, .012); C.cap(a - d * .12, h + d * .12, .066 * b.k, .050 * b.k, .004, -1); C.cap(a + V3(0, .1, -.10) * b.k, h + V3(0, -.1, -.10) * b.k, .066 * b.k, .066 * b.k, .004, -1); v, f = clayed(b, C, st, 230, 'shin' + s, lambda V, N: .002 * nz(V, 20, 3)); b.lay(v, f); [ring(b, a + d * L * t, d, .016 * b.k, 'hide', 8, bone='shin' + s) for t in (.3, .75)]
@wear
def w_gown(b, st, o): cloth_of(b, st, (.022, .020, .022), o.get('arms', (.070, .058, .062)), {'rest': (.92, 1), **o}, tris=850); fallen(b, st, o, (.05, 0., 0.), .86, 1.9, torn=.28)
@wear
def w_robe(b, st, o): cloth_of(b, st, (.030, .030, .030), o.get('arms', (.078, .080, .104)), {'rest': (.96, 1), **o}, tris=850); fallen(b, st, o, (.10, .015, .02), .90, 1.65, torn=.15, folds=7)
@wear
def w_skirt(b, st, o): k = b.k; b.layers.append((*[np.asarray(x) for x in lathe([(.14 * k, b.at['hips'][1] - .1 * k), (.12 * k, b.at['hips'][1] + .12 * k)], 10)[:2]], -1, True)); skirt(b, st, o)
def skirt(b, st, o, a0=0., long=.80, flare=1.8, tris=950, top=.10):
    """Cloth that is tied at the waist: only what falls."""
    T, at, k, g = b.T, b.at, b.k, b.g; h = at['hips']; long = o.get('long', long); flare = o.get('flare', flare); nu, nv = 32, 12; V, U = [], []; y0 = h[1] + top * k; A = np.linspace(a0, TAU - a0, nu + 1); R = []
    for a in A: d = V3(math.sin(a), 0, math.cos(a)); x, _ = b.hit(h + UP * top * k, d); R.append((float((x - h) @ d) if x is not None else .15 * k) + .010 * k)
    R = np.minimum(R, (.205 * b.wide + .10 * b.belly + .06 * max(0, b.bulk - 1)) * k); f_ = o.get('folds', 9)                                   # a hand that hangs beside the hip is not the hip
    for j in range(nv + 1): t = j / nv; r = R * (1 + (flare - 1) * t ** .8) * (1 + .07 * np.sin(A * f_ + b.seed) * sst(0, .4, t)); [(V.append((h[0] + math.sin(a) * q, y0 - long * k * t, h[2] + math.cos(a) * q * .94)), U.append((a * .22 * k, t * long * k))) for a, q in zip(A, r)]
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); row = np.repeat(np.arange(nv + 1), nu + 1) / nv; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; V = V + g.normal(0, .004, V.shape) * (row > .1)[:, None]; V[nu::nu + 1] = V[::nu + 1] if a0 == 0 else V[nu::nu + 1]; e = 1 - o.get('torn', .35) * (.4 + .6 * nz(np.column_stack([ii * 7, ii * 0, ii * 0 + b.seed]), 1.4, b.seed)) * (.35 + .65 * np.sin(ii * 41 + b.seed) ** 2); u, f = hem(V, F, row <= np.maximum(e, .3)); v, uv = V[u], U[u]; n = normals(v, f); f = f if (n * (v - h) * [1, 0, 1]).sum() > 0 else f[:, ::-1]; drape(b, v, f, uv, st, tris, o, hang=True); b.skirted = y0 - long * k; [T.spot([math.sin(a) * .30, b.skirted + .02, math.cos(a) * .28], .12, SOIL, g.uniform(.35, .65), .95, [math.sin(a) * .30, b.skirted + .12, math.cos(a) * .28]) for a in np.linspace(0, TAU, 8)[:-1]]
def drape(b, v, f, uv, st, tris, o, hang=False, bone='*', W=None, off=.007):
    """A sheet as it lies, with a dark inside."""
    from mathutils.kdtree import KDTree
    n = normals(v, f); a, c = thin(v, f, b.n(tris) // 2); K = KDTree(len(v)); [K.insert(Vector(p), i) for i, p in enumerate(v)]; K.balance(); q = uv[[K.find(Vector(p))[1] for p in a]] if uv is not None else None; w = None if W is None else W(a); names = None
    if hang: w, names = skirts(b.at, a)
    b.T.add((a, c, q), st, bone=bone, fine=(v, n), W=w); names and b.T.P[-1].update(names=names, hang=True); b.lay(a, c); b.T.add((a - normals(a, c) * off * b.k, c[:, ::-1], q), b.stuff(o.get('lining'), 'pit'), bone=bone, W=w); names and b.T.P[-1].update(names=names, hang=True); return a, c
def skirts(at, V):
    """Which of the game's eight skirt chains carries each point (tools/meshy/intake.py, skirt)."""
    s = at['neck'][1] / 1.5; hp = at['hips']; top = hp[1] - .035 * s; ang = np.arctan2(V[:, 0] - hp[0], V[:, 2] - hp[2]) / TAU * 8 % 8; c = sst(-(top + .02 * s), -(top - .13 * s), -V[:, 1]); y = -V[:, 1]; H = (.30 * s - hp[1], .58 * s - hp[1]); f = [1 - sst(H[0] - .06 * s, H[0] + .06 * s, y), 0, sst(H[1] - .06 * s, H[1] + .06 * s, y)]; f[1] = 1 - f[0] - f[2]; names = ['hips'] + [f'sk{i}{x}' for i in range(8) for x in 'abc']; W = np.zeros((len(V), 25)); W[:, 0] = 1 - c
    for i in range(8): k = np.clip(1 - np.abs((ang - i + 4) % 8 - 4), 0, 1); W[:, 1 + 3 * i:4 + 3 * i] = np.column_stack([c * k * x for x in f])
    return W, names
@wear
def w_coat(b, st, o): cloth_of(b, st, (.026, .026, .024), o.get('arms', (.074, .060, .056)), {'rest': (1., 1), **o}, tris=850); fallen(b, st, o, (.24, .06, .15), .56, 1.45, torn=.35)
@wear
def w_greatcoat(b, st, o): w_coat(b, st, {'long': .80, 'front': (.16, .05, .12), 'arms': (.082, .070, .068), **o})
@wear
def w_frock(b, st, o): w_coat(b, st, {'long': .34, 'front': (.14, .03, .08), 'flare': 1.35, **o})
@wear
def w_apron(b, st, o):
    """A leather or a cloth from the breast to the knee."""
    T, at, k = b.T, b.at, b.k; h = at['hips']; nu, nv = 10, 16; y0, y1 = at['chest'][1] + o.get('top', .14) * k, h[1] - o.get('long', .52) * k; w = o.get('w', (.12, .20, .24)); V, U = [], []
    zl = None
    for j in range(nv + 1):
        t = j / nv; y = y0 + (y1 - y0) * t; hw = np.interp(y, [y1, h[1] + .06 * k, y0], w[::-1]) * k; row = []
        for i in range(nu + 1): u = i / nu * 2 - 1; x = u * hw; c = V3(x, y, 0); q, _ = b.hit(c, (u * .35, 0, 1)); z = q[2] if q is not None and q[2] > 0 else None; row.append((x if q is None else q[0], y, z))
        if y < h[1] - .08 * k and zl is not None: row = [(a[0], y, max(z0[2] + .004 * k * math.sin(i * 1.7 + j * .3) + .002, (z or -1) if z is not None else -1)) for i, ((a), z0, z) in enumerate(zip([(r[0],) for r in row], zl, [r[2] for r in row]))]
        else: row = [(a, y, z if z is not None else (zl[i][2] if zl else .16 * k)) for i, (a, _, z) in enumerate(row)]
        zl = row; V += row; U += [(i / nu * hw * 2, t * (y0 - y1)) for i in range(nu + 1)]
    V, U = np.array(V), np.array(U); V[:, 2] += .012 * k; V = V.reshape(nv + 1, nu + 1, 3); V[1:-1, :, 2] = np.maximum(V[1:-1, :, 2], (V[:-2, :, 2] + V[2:, :, 2]) / 2); V = V.reshape(-1, 3); F = grid(None, nu, nv); r_ = np.repeat(np.arange(nv + 1), nu + 1) / nv; c_ = np.tile(np.arange(nu + 1), nv + 1); u, f = hem(V, F, r_ <= 1 - o.get('torn', .2) * (.5 + .5 * nz(np.column_stack([c_ * .4, c_ * 0 + b.seed, c_ * 0]), 1.6, b.seed))); v, uv = V[u], U[u]; f = f if normals(v, f)[:, 2].sum() > 0 else f[:, ::-1]
    def W(X): S, _ = skirts(at, X); y = X[:, 1]; a = sst(h[1] + .03 * k, h[1] + .13 * k, y); e = sst(h[1] + .16 * k, at['chest'][1] - .02 * k, y); return np.column_stack([a * e, a * (1 - e), S * (1 - a)[:, None]])
    n0 = len(T.P); drape(b, v, f, uv, st, 360, {'lining': o.get('lining')}, W=W); nm = ['chest', 'spine'] + skirts(at, v[:1])[1]; [T.P[i].update(names=nm) for i in (n0, n0 + 1)]; [b.strap([b.front(s * w[0] * .85, 1.44), b.q(s * .085, 1.56, .02), b.back(s * .06, 1.45)], .022, 'hide', o) for s in (-1, 1)]; T.spot(b.front(.02, 1.12), .13 * k, GORE, .75 * b.blood + .2, .4, b.front(.0, .90)); T.spot(V3(-.05, h[1] - .25 * k, .22), .12 * k, DRY, .6, .6, V3(-.04, h[1] - .45 * k, .22))
def strap(b, P, w, st, o=None, k=3, bone='*', slack=0.):
    """A strap that lies on what he has on, along the points P."""
    P = spline(P, k) if len(P) > 2 else np.linspace(P[0], P[1], 5); Q = [b.ask(p) for p in P]; C = np.array([c for c, _ in Q]); N = np.array([n for _, n in Q])
    for _ in range(2): N = np.array([unit(v) for v in N + np.vstack([N[:1], N[:-1]]) + np.vstack([N[1:], N[-1:]])]); C = C * .5 + (np.vstack([C[:1], C[:-1]]) + np.vstack([C[1:], C[-1:]])) * .25
    C = C + N * .008 * b.k; D = np.gradient(C, axis=0); X = np.array([c + s * w * b.k * a + n * h for c, d, n in zip(C, D, N) for s in [unit(np.cross(unit(d), n))] for a, h in ((-.5, -.004), (-.4, .003), (.4, .003), (.5, -.004))]); U = np.array([(i * .05, a * w) for i in range(len(C)) for a in (0, .1, .9, 1)]); G = grid(None, 3, len(C) - 1); G = G if (normals(X, G) * np.repeat(N, 4, 0)).sum() > 0 else G[:, ::-1]; b.T.add((X, G, U), st, bone=bone); return C
Who.strap = strap
@wear
def w_tabard(b, st, o): fallen(b, st, {'lining': 'pit', **o}, (.03, .0, .0), .50, 1.35, torn=.3, off=.018, tris=1100); s = o.get('sign'); s and b.T.spot(b.front(0, 1.30), .07 * b.k, s, .9, .7)
@wear
def w_rags(b, st, o):
    """Strips that hang from the shoulders, the ribs and the waist."""
    g, k, T = b.g, b.k, b.T; n = o.get('n', 15)
    for i in range(n):
        a = i / n * TAU + g.normal(0, .15); y = g.choice([1.42, 1.22, 1.02, 1.0]); d = V3(math.sin(a), 0, math.cos(a)); c = b.q(0, y, 0); p, m = b.hit(c, d)
        if p is None: continue
        l = g.uniform(.20, .46) * k * o.get('long', 1.); w = g.uniform(.030, .058) * k; s = unit(np.cross(UP, d)); X = []; low_ = y < 1.1
        for j, t in enumerate(np.linspace(0, 1, 6)): e = p - UP * l * t; h, _ = b.hit(V3(0, e[1], c[2]), d); r = max((h - c) @ d if h is not None else 0, ((p - c) @ d) * (1 - .06 * t)) + .012 * k + .02 * k * t * low_; z = V3(c[0], e[1], c[2]) + d * r + s * (math.sin(t * 3 + i) * .015 * k); ww = w * (1 - .65 * t ** 2) * (1 + .3 * math.sin(j * 2.3 + i)); X += [z - s * ww, z + d * .010 * k, z + s * ww]
        X = np.array(X); F = grid(None, 2, 5); F = F if normals(X, F).mean(0) @ d > 0 else F[:, ::-1]; U = np.array([(u * w * 2, t * l) for t in np.linspace(0, 1, 6) for u in (0, .5, 1)]); m = cloth(X, F, U, .0015); W, nm = skirts(b.at, m[0]) if low_ else (None, None); T.add(m, st, bone='*', W=W); nm and T.P[-1].update(names=nm); T.spot(X[-2], w * 1.4, SOIL, .6, .95, X[-5])
@wear
def w_loin(b, st, o):
    k = b.k; h = b.at['hips']; T = b.T
    for s in (1, -1):
        X, U = [], []; l = o.get('long', .46) * k * (1 if s > 0 else 1.15); m, nv = 7, 7
        for j in range(nv + 1):
            for i in range(m + 1): u = i / m * 2 - 1; t = j / nv; w = (.115 - .02 * t) * k * b.wide; c = V3(u * w, h[1] + .03 * k - l * t, h[2]); q, _ = b.hit(V3(u * w, h[1] + .02 * k, h[2]), (0, 0, s)); z = (abs(q[2] - h[2]) if q is not None else .11 * k) + (.012 + .010 * math.sin(i * 1.9 + s) * t + .05 * t) * k; X.append(c + V3(0, 0, s * z)); U.append((u * w, t * l))
        X, U = np.array(X), np.array(U); F = grid(None, m, nv); r_ = np.repeat(np.arange(nv + 1), m + 1) / nv; c_ = np.tile(np.arange(m + 1), nv + 1); q, f = hem(X, F, r_ <= 1 - .45 * (.5 + .5 * np.sin(c_ * 2.4 + b.seed + s))); v = X[q]; f = f if normals(v, f)[:, 2].sum() * s > 0 else f[:, ::-1]; drape(b, v, f, U[q], st, 200, o, hang=True)
    w_cord(b, 'cord', {})
@wear
def w_wraps(b, st, o):
    """Bandages: a few round the ribs, some up one arm and one leg."""
    g, k = b.g, b.k; where = o.get('where', ('chest', 'arm' + g.choice(list(b.arms) or ['L']), 'leg' + g.choice(list(b.legs))))
    for w in where:
        if w == 'chest': [ring(b, b.q(0, y, 0), unit(V3(g.normal(0, .3), 1, g.normal(0, .12))), .062 * k, st, 14, t=.004) for y in (1.12, 1.19, 1.26, 1.34, 1.39)]
        else:
            q = w[-1]; L = [(b.at['arm' + q], b.at['fore' + q], 'arm' + q), (b.at['fore' + q], b.at['hand' + q], 'fore' + q)] if w[:3] == 'arm' else [(b.at['thigh' + q], b.at['shin' + q], 'thigh' + q), (b.at['shin' + q], b.at['foot' + q], 'shin' + q)]
            for a, e, bn in L: [ring(b, a + (e - a) * t, unit(e - a) + g.normal(0, .22, 3), .056 * k, st, 8, bone=bn, reach=.16 * k, t=.004, off=.003) for t in np.linspace(.22, .9, 5) if g.random() > .12]
    b.T.spot(b.front(.05, 1.24), .06 * k, GORE, .8, .5, b.front(.05, 1.12))
@wear
def w_bracers(b, st, o):
    for q in b.arms: a, e = b.at['fore' + q], b.at['hand' + q]; [ring(b, a + (e - a) * t, unit(e - a), .075 * b.k, st, 9, bone='fore' + q, reach=.16 * b.k, t=.007, off=.005) for t in (.42, .66, .86)]
@wear
def w_shawl(b, st, o, front=.32, back=.42, torn=.4): b.own.setdefault('collar', 1); n0 = len(b.T.P); v, f = shawl(b.T, b.at, st, b.seed + n0, front=o.get('front', front), back=o.get('back', back), over=b.over(6), tris=b.n(o.get('tris', 760)), frames=20, torn=o.get('torn', torn), neck=.088, nu=34, nv=12, k=b.k, lining=b.stuff(o.get('lining'), 'pit'), bone='chest', W=lambda V: weigh(V, 'chest', *[('arm' + q, .75 * sst(.17 * b.k, .30 * b.k, side(q) * V[:, 0]) * (V[:, 1] < b.at['arm' + q][1] + .12 * b.k)) for q in b.arms])); b.lay(v, f); b.layers[-1] = (v, f, n0, False)
@wear
def w_cape(b, st, o): w_shawl(b, st, {'front': .30, 'back': .62, 'tris': 900, 'torn': .25, **o})
@wear
def w_cloak(b, st, o):
    """From the shoulders down the back; it hangs on the skirt's chains below the belt, so that it moves."""
    T, at, k, g = b.T, b.at, b.k, b.g; nu, nv = 22, 18; a0 = math.radians(o.get('open', 74)); n = at['neck']; h = at['hips']; y1 = h[1] - o.get('long', .74) * k; V, U = [], []; w = o.get('wide', 1.)
    for j in range(nv + 1):
        t = j / nv; y = n[1] + .045 * k + (y1 - n[1] - .045 * k) * t; ax = V3(0, y, np.interp(y, [h[1], at['chest'][1], n[1]], [h[2], at['chest'][2], n[2]]))
        for i in range(nu + 1): a = a0 + (TAU - 2 * a0) * i / nu; d = V3(math.sin(a), 0, math.cos(a)); q, _ = b.hit(V3(0, min(y, n[1]), ax[2]), d); s_ = abs(math.sin(a)); r = .085 * k if t < .04 else max(float((q - ax) @ d) if q is not None and y > h[1] - .02 * k else 0, 0) + .018 * k; r = min(r, (.20 + .10 * s_) * k * w * b.wide + b.hump * .12 * k); V.append([d[0], y, d[2], r, ax[2]]); U.append((a * .24 * k, t * (n[1] - y1)))
    M = np.array(V).reshape(nv + 1, nu + 1, 5); R = M[:, :, 3]; hip = np.searchsorted(-M[:, 0, 1], -(h[1] + .02 * k))
    for j in range(1, nv + 1): t = max(0, (j - hip) / max(1, nv - hip)); R[j] = np.maximum(R[j], R[j - 1] * (.985 if j < hip else 1.0)) if j < hip else np.maximum(R[j], R[hip - 1] * (1 + .45 * t)) * (1 + .06 * np.sin(np.arange(nu + 1) * 1.45 + b.seed) * t)
    for _ in range(2): R[1:-1, 1:-1] = np.maximum(R[1:-1, 1:-1], (R[:-2, 1:-1] + R[2:, 1:-1] + R[1:-1, :-2] + R[1:-1, 2:]) / 4)
    V = np.stack([M[:, :, 0] * R, M[:, :, 1] + 0, M[:, :, 2] * R + M[:, :, 4]], -1).reshape(-1, 3); U = np.array(U); F = grid(None, nu, nv); row = np.repeat(np.arange(nv + 1), nu + 1) / nv; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - o.get('torn', .35) * (.4 + .6 * nz(np.column_stack([ii * 7, ii * 0, ii * 0 + b.seed]), 1.4, b.seed)) * (.35 + .65 * np.sin(ii * 33 + b.seed) ** 2); u, f = hem(V, F, row <= np.maximum(e, .4)); v = V[u]; f = f if (normals(v, f) * (v - V3(0, 0, at['chest'][2])) * [1, 0, 1]).sum() > 0 else f[:, ::-1]
    def W(X): S, _ = skirts(at, X); y = X[:, 1]; a = sst(h[1] - .02 * k, h[1] + .13 * k, y); return np.column_stack([a, S * (1 - a)[:, None]])
    n0 = len(T.P); drape(b, v, f, U[u], st, 800, o, W=W); nm = ['chest'] + skirts(at, v[:1])[1]; [T.P[i].update(names=nm, hang=True) for i in (n0, n0 + 1)]; [T.add(lump(.024 * k, g, b.front(s * .075, 1.50) + V3(0, 0, .012), .08, 1), o.get('clasp', 'brass'), bone='chest') for s in (-1, 1)]; tubes(b, [b.front(-.075, 1.50) + V3(0, 0, .014), b.front(0, 1.475) + V3(0, 0, .016), b.front(.075, 1.50) + V3(0, 0, .014)], .006 * k, o.get('clasp', 'brass'), 'chest', 4); [T.spot(v[v[:, 1].argsort()[i]], .11, SOIL, .6, .95) for i in range(0, 40, 6)]
def tufts(b, st, P, l, w, n=2, down=1., out_=.35, W=True, seg=2):
    """Bunches laid like tiles, each over the root of the next: fur, leaves, straw."""
    for p, m in P: d = unit(V3(0, -down, 0) + m * out_); b.T.add(blades(p + m * .004, d, b.g, n, l * b.k, w * b.k, open_=.28, droop=.15, r=.016 * b.k, seg=seg), st, bone='*')
def tiles(b, ys, n, a0=0.):
    for y in ys:
        for a in np.arange(n) / n * TAU + b.g.uniform(0, .4): p, m = b.hit(b.q(0, y, 0), (math.sin(a), 0, math.cos(a))); yield (p, m) if p is not None else (b.q(0, y, .1), V3(0, 0, 1))
@wear
def w_furs(b, st, o):
    """A hide over both shoulders, its hair outwards."""
    w_shawl(b, st, {'front': .26, 'back': .40, 'torn': .5, 'tris': 620, **o}); v, f, *_ = b.layers[-1]; n = normals(v, f); g = b.g; i = np.flatnonzero(n[:, 1] > -.2); i = i[g.permutation(len(i))[:o.get('n', 64)]]; P = []
    for j in i: r = v[j] - b.at['neck']; d = unit(V3(r[0], -.35, r[2])); x = unit(np.cross(d, n[j])); l = g.uniform(.05, .10) * b.k; ww = .016 * b.k; q = v[j] - n[j] * .004; m = np.array([q - x * ww, q + x * ww, q + d * l * .55 + n[j] * .022 * b.k + x * ww * .6, q + d * l * .55 + n[j] * .022 * b.k - x * ww * .6, q + d * l + n[j] * .008]); b.T.add(backed(m, np.array([(0, 1, 2), (0, 2, 3), (3, 2, 4)])), st, bone='chest')
    b.T.spot(b.back(0, 1.3), .1, DRY, .6, .7)
@wear
def w_straw(b, st, o): b.own.setdefault('row', 0); tufts(b, st, list(tiles(b, (1.46, 1.28, 1.08), 9)), .30, .013, 7, out_=.45); w_cord(b, 'cord', {})
@wear
def w_leaves(b, st, o): tufts(b, st, list(tiles(b, (1.48, 1.38, 1.26, 1.14, 1.02), 9)), .17, .030, 3, out_=.5)
@wear
def w_kelp(b, st, o):
    g, k = b.g, b.k
    for i, (p, m) in enumerate(tiles(b, (1.46, 1.20, .98), 8)):
        l = g.uniform(.3, .62) * k; w = .026 * k * g.uniform(.7, 1.3); m = unit(m * [1, 0, 1]); s = unit(np.cross(UP, m)); X = []; last = p @ m
        for j, t in enumerate(np.linspace(0, 1, 7)): c = p - UP * l * t + s * math.sin(t * 5 + i) * .025 * k; h, _ = b.hit(c, m, .3); last = max(h @ m if h is not None else -9, last - .02 * k); c = c + m * (last - c @ m + (.014 + .012 * math.sin(t * 9 + i) ** 2) * k); X += [c + s * e * w * (1 - .8 * t ** 3) * (1 + .3 * math.sin(j * 2 + i)) for e in (-1, 1)]
        X = np.array(X); F = grid(None, 1, 6); F = F if normals(X, F).mean(0) @ m > 0 else F[:, ::-1]; q = cloth(X, F, None, .002); W, nm = skirts(b.at, q[0]) if p[1] < b.at['spine'][1] else (None, None); b.T.add(q, st, bone='*', W=W); nm and b.T.P[-1].update(names=nm)
@wear
def w_mail(b, st, o):
    """Rings: a shirt of them, cut off at the hip."""
    v, f = cloth_of(b, st, (.026, .024, .026), o.get('arms', (.070, .056, .054)), {'rest': (.35, 1), 'folds': .006, **o}, tris=1000); P = b.layers[-1][2]; V, N = b.T.P[P]['fine']; s = 210 / b.k; b.T.P[P]['fine'] = (V, np.asarray(N) + .55 * np.column_stack([np.sin(V[:, 0] * s + (np.floor(V[:, 1] * s / TAU) % 2) * math.pi), np.sin(V[:, 1] * s), np.sin(V[:, 2] * s)])); b.T.spot(b.front(.05, 1.25), .1, GORE, .6 * b.blood + .2, .4, b.front(.04, 1.05))
@wear
def w_plate(b, st, o):
    """A breastplate and a back, beaten to a ridge, with straps under the arms."""
    k = b.k; q = b.q; C = Clay(.0068 * k); C.on('chest'); m_ = 1 + .26 * max(0, b.bulk - 1); w, d = b.wide * k * m_, b.deep * k * m_; C.egg(q(0, 1.34, .004), V3(.176 * w, .180 * k, .140 * d + .04 * b.belly * k), q.R(1.34), .02); C.egg(q(0, 1.18, .006), V3(.150 * w, .120 * k, .122 * d + .07 * b.belly * k), q.R(1.18), .03); C.cap(q(0, 1.42, .110), q(0, 1.12, .125 + .08 * b.belly), .020 * k, .030 * k, .03); b.hump and C.egg(q(0, 1.45, -.10 - .06 * b.hump), V3(.150, .13, .09 + .07 * b.hump) * k, None, .04); [C.cap(q(s * .16, 1.47, 0), q(s * .34, 1.40, 0), .080 * k, .10 * k, .008, -1) for s in (-1, 1)]; C.cap(q(0, 1.52, .01), q(0, 1.66, .02), .098 * k, .13 * k, .008, -1); C.egg(q(0, 1.0, 0), V3(.3, .085, .3) * k, None, .006, -1); C.egg(q(0, 1.30, .0), V3(.150 * w, .24 * k, .112 * d + .04 * b.belly * k), q.R(1.3), .004, -1)
    v, f = clayed(b, C, st, 760, 'chest', lambda V, N: .0035 * nz(V, 9, b.seed) - .004 * np.abs(nz(V, 16, 4))); b.lay(v, f); g = b.g; [b.T.spot(b.front(g.uniform(-.1, .1), g.uniform(1.15, 1.42)), g.uniform(.02, .05), (.10, .045, .022), .7, .9) for _ in range(5)]; tr = o.get('trim'); tr and [ring(b, q(0, y, 0), q.R(y)[1], .018 * k, tr, 16, bone='chest') for y in (1.10, 1.24)]; b.T.spot(b.front(-.06, 1.30), .07, GORE, .7 * b.blood, .35, b.front(-.05, 1.14))
@wear
def w_pauldrons(b, st, o):
    """Three plates on a shoulder; or on one shoulder only."""
    k = b.k; sd = o.get('sides', ''.join(b.arms) if b.g.random() > .35 else b.g.choice(list(b.arms) or ['L']))
    for s in sd:
        if s not in b.at_arm: continue
        a, e = b.at['arm' + s], b.at['fore' + s]; d = unit(e - a); u = unit(V3(0, 1, 0) - d * d[1]); x = np.cross(u, d); big = o.get('size', 1.)
        for i, (t, r) in enumerate(((.105, .100), (.062, .118), (.010, .134))): c = a + d * t * k + u * .004 * k; V = np.array([c + (u * math.cos(p) * r * (1 - .10 * m) + x * math.sin(p) * r * (1 - .10 * m)) * k * big + d * (.052 - .072 * m) * k * big for m in (0, .5, 1) for p in np.linspace(-1.75, 1.75, 9)]); F = grid(None, 8, 2); F = F if (normals(V, F) * (V - c)).sum() > 0 else F[:, ::-1]; b.T.add(cloth(V, F, None, .004 * k), st, bone='arm' + s); b.lay(V, F)
        o.get('spikes', b.g.random() > .5) and [tubes(b, [a + (u * math.cos(p) + x * math.sin(p)) * .125 * k * big, a + (u * math.cos(p) + x * math.sin(p)) * (.125 + .10 * b.g.uniform(.7, 1.2)) * k * big - d * .02 * k], V3(.014, .0012) * k, st, 'arm' + s, 5, 1) for p in (-.7, .0, .7)]
@wear
def w_ribs(b, st, o):
    """Somebody else's ribs, worn over the own."""
    k = b.k; [tubes(b, [b.back(s * .03, y + .02) - V3(0, 0, .010), b.flank(y, (s, 0, -.25))[0] + V3(s * .014, 0, 0), b.flank(y - .03, (s * .8, 0, .8))[0] + V3(s * .010, 0, .010), b.front(s * .035, y - .05) + V3(0, 0, .014)], V3(.011, .012, .011, .007) * k, st, 'chest', 5, 3) for s in (-1, 1) for y in (1.44, 1.38, 1.32, 1.26, 1.20) if b.flank(y, (s, 0, -.25))[0] is not None]; [b.T.add(lump(.021 * k, b.g, b.back(0, y) - V3(0, 0, .010), .15, 1), st, bone='chest') for y in np.linspace(1.16, 1.50, 6)]; b.T.spot(b.front(0, 1.3), .06, DRY, .7, .6)
@wear
def w_chains(b, st, o):
    k = b.k
    for s in (-1, 1): C = [b.ask(p) for p in spline([b.front(s * .15, 1.47), b.front(s * .02, 1.28), b.front(-s * .13, 1.08)], 4)]; links(b, [c + n * .014 for c, n in C], .023 * k, .0066 * k, '*', st)
    for q in b.arms: h, a = b.at['hand' + q], b.at['fore' + q]; d = unit(h - a); b.T.add(tube([h - d * .035 * k + V3(0, math.sin(t), math.cos(t)) * .048 * k for t in np.linspace(0, TAU, 9)], .011 * k, 5, cap=False), st, bone='fore' + q); links(b, [h - d * .035 * k - UP * .05 * k, h - d * .03 * k - UP * .24 * k], .023 * k, .0066 * k, 'fore' + q, st)
def waist(b, y=1.045): return b.q(0, y, 0)
@wear
def w_belt(b, st, o): X = ring(b, waist(b, o.get('at', 1.05)), (0, 1, .04), .046 * b.k, st, 20, t=.008); f = X[X[:, 2].argmax()]; T = b.T; k = b.k; T.add(tube([f + V3(x, y, .008) * k for x, y in ((-.026, -.028), (.026, -.028), (.026, .028), (-.026, .028), (-.026, -.028))], .0065 * k, 4), o.get('buckle', 'brass'), bone='hips'); [T.P[i].update(bone='*') for i in (-1,)]; b.hung_from(o.get('hangs', b.g.choice(['pouch', 'knife', 'both'])))
def hung_from(b, what):
    k = b.k; s = b.g.choice([-1, 1])
    if what in ('pouch', 'both'): p, n = b.flank(.99, (s * .8, 0, .6)); b.T.add(put(lump(.052 * k, b.g, (0, 0, 0), .15, 1), p + n * .035 * k - UP * .02 * k, (0, 0, 0), (1, 1.2, .8)), 'hide', bone='hips')
    if what in ('knife', 'both'): p, n = b.flank(.99, (-s * .9, 0, .35)); d = unit(V3(0, -1, -.25)); tubes(b, [p + n * .025 - d * .10 * k, p + n * .025 + d * .02 * k], .012 * k, 'oak', 'hips', 5, 1); tubes(b, [p + n * .028 + d * .02 * k, p + n * .032 + d * .20 * k], V3(.020, .009) * k, 'hide', 'hips', 5, 1, flat=.5)
Who.hung_from = hung_from
@wear
def w_cord(b, st, o):
    """A cord that is tied: it draws in what it goes round. Two ends hang from it."""
    T = b.T; k = b.k; c = waist(b, o.get('at', 1.06)); [ring(b, c + UP * y * k, unit(V3(b.g.normal(0, .06), 1, .05)), .020 * k, st, 18, t=.009, off=.003) for y in (-.009, .011)]; f, _ = b.hit(c, (.5 * b.g.choice([-1, 1]), 0, 1)); f = f + V3(0, 0, .014); T.add(lump(.019 * k, b.g, f, .2, 1), st, bone='*'); [(lambda m: (T.add(m, st, W=skirts(b.at, m[0])[0]), T.P[-1].update(names=skirts(b.at, m[0])[1])))(tube([f, f + V3(x * .02, -.10, .022) * k, f + V3(x * .035, -.22 - .05 * x, .030) * k, f + V3(x * .032, -.31 - .07 * x, .030) * k], V3(.009, .008, .008, .011) * k, 4)) for x in (-1, 1)]
@wear
def w_sash(b, st, o): c = waist(b, 1.05); X = ring(b, c, (.10, 1, .05), .085 * b.k, st, 18, t=.010); f, n = b.hit(c, (.8, 0, .7)); s = unit(np.cross(UP, n)); V = np.array([f + n * (.016 + .04 * t) * b.k - UP * .42 * b.k * t + s * e * (.045 + .02 * t) * b.k for t in np.linspace(0, 1, 6) for e in (-1, 0, 1)]); F = grid(None, 2, 5); F = F if normals(V, F).mean(0) @ n > 0 else F[:, ::-1]; m = cloth(V, F, None, .003); W, nm = skirts(b.at, m[0]); b.T.add(m, st, W=W); b.T.P[-1].update(names=nm)
@wear
def w_baldric(b, st, o): s = o.get('side', 1); b.strap([b.back(s * .10, 1.06), b.back(-s * .02, 1.30), b.q(-s * .12, 1.545, .0), b.front(-s * .05, 1.33), b.front(s * .10, 1.10)], .050, st); [b.T.add(put(lump(.026 * b.k, b.g, (0, 0, 0), .1, 1), b.front(-s * .05 + s * .04 * i, 1.36 - .075 * i) + V3(0, 0, .022), (0, 0, 0), (1, 1.4, .8)), o.get('bags', 'hide'), bone='chest') for i in range(4)]
@wear
def w_stole(b, st, o):
    k = b.k
    for s in (-1, 1):
        P = [b.back(s * .03, 1.46), b.q(s * .085, 1.56, .0), b.front(s * .085, 1.40), b.front(s * .080, 1.20), b.front(s * .078, 1.02)]; C = b.strap(P, .075, st); e = C[-1]; V = np.array([e + V3(x * .038, -.36 * t, .012 + .03 * t) * k for t in np.linspace(0, 1, 5) for x in (-1, 0, 1)]); F = grid(None, 2, 4); F = F if normals(V, F)[:, 2].sum() > 0 else F[:, ::-1]; m = cloth(V, F, None, .003); W, nm = skirts(b.at, m[0]); b.T.add(m, st, W=W); b.T.P[-1].update(names=nm); b.T.spot(V[-2] + UP * .05, .03 * k, o.get('sign', (.55, .38, .12)), .9, .5)
def hang_at(b, a): return b.hit(waist(b, 1.03), (math.sin(a), 0, math.cos(a)))
@wear
def w_keys(b, st, o): p, n = hang_at(b, o.get('at', .8)); c = p + n * .022 * b.k - UP * .05 * b.k; T = b.T; k = b.k; T.add(tube([c + V3(math.sin(a), math.cos(a), 0) * .045 * k for a in np.linspace(0, TAU, 10)], .006 * k, 4, cap=False), 'rust', bone='hips'); [(lambda d, e: (tubes(b, [e, e + d * .15 * k], .0075 * k, st, 'hips', 4, 1), T.add(plate([(0, 0), (.032 * k, 0), (.032 * k, .030 * k), (0, .030 * k)], .010 * k, e + d * .12 * k), st, bone='hips')))(unit(V3(x, -1, .15)), c + V3(x * .05, -.045, .004) * k) for x in (-.35, .0, .35)]
@wear
def w_skulls(b, st, o): b.own['skullet'] = st; [(lambda p, n: (skullet(b, p + n * .045 * b.k - UP * .05 * b.k, unit(n + V3(0, .1, .2)), .050 * b.k, 'hips'), tubes(b, [p + n * .01, p + n * .03 * b.k - UP * .01, p + n * .04 * b.k - UP * .05 * b.k], .005 * b.k, 'cord', 'hips', 4, 1)))(*hang_at(b, a)) for a in o.get('at', (-.75, .15, 1.0))]
@wear
def w_hooks(b, st, o): [(lambda p, n: tubes(b, [p + n * .010, p + n * .022 * b.k - UP * .10 * b.k, p + n * .030 * b.k - UP * .17 * b.k, p + n * .070 * b.k - UP * .185 * b.k, p + n * .085 * b.k - UP * .13 * b.k], V3(.008, .009, .009, .007, .001) * b.k, st, 'hips', 5, 2))(*hang_at(b, a)) for a in (-1.2, -.7, .7, 1.2, 2.4)]


# ------------------------------------------------------------------------------------------------ what they hold. Made standing up: y towards its business end, z its edge, 0 where the hand is
HOLD, ONARM = {}, {}
def hold(*names):
    def f_(f): [HOLD.__setitem__(n, f) for n in names or [f.__name__[2:]]]; return f
    return f_
def haft(b, a, e, r=.0165, st='oak', n=6, bow=.008, end=True): k = b.k; P = [V3(0, a + (e - a) * t, 0) + V3(b.g.normal(0, bow), 0, b.g.normal(0, bow)) * math.sin(t * math.pi) for t in np.linspace(0, 1, 6)]; P = [p * k for p in P]; b.T.add(tube(P, np.array([1.12, 1., .96, 1.02, 1., 1.05]) * r * k, n), st); return P[-1]
def lash(b, y, r=.021, st='hide', n=3): b.T.coil(V3(0, y, 0) * b.k, UP, r * b.k, n, .0065 * b.k, stuff=st, n=7)
def blade(b, P, t=.014, st='honed', o=(0, 0, 0), mid=None): m = plate(np.array(P) * b.k, t * b.k, np.array(o, float) * b.k, mid=None if mid is None else np.array(mid) * b.k); b.T.add(m, st)
def edge(b, P, w=.010, c=(.62, .60, .56)): P = np.array(P, float) * b.k; [b.T.spot(V3(0, a[1], a[0]), w * b.k, c, .8, .3, V3(0, e[1], e[0])) for a, e in zip(P, P[1:])]
def bloody(b, y, z=.05, r=.06): b.blood > .15 and b.T.spot(V3(0, y, z) * b.k, r * b.k, GORE, min(1, .5 + .5 * b.blood), .3, V3(0, y - r * 1.3, z * .8) * b.k)
@hold()
def t_axe(b, st, o, big=1., back=False):
    s = big; y = (.44 if big < 1.2 else .72); haft(b, -.20 if big < 1.2 else -.62, y + .06, .0165 * (1 + .15 * (big - 1))); E = [(.030, y - .045 * s), (.075, y - .060 * s), (.135 * s, y - .125 * s), (.175 * s, y - .06 * s), (.185 * s, y + .005 * s), (.170 * s, y + .075 * s), (.130 * s, y + .115 * s), (.075, y + .045 * s), (.030, y + .040 * s)]
    for q in (1, -1) if back else (1,): blade(b, [(z * q, h) for z, h in E], .030 * s, st, mid=(.045 * q, y)); edge(b, [(z * q, h) for z, h in E[2:7]])
    b.T.add(put(lump(.036 * s * b.k, b.g, (0, 0, 0), .06, 1), V3(0, y, 0) * b.k, (0, 0, 0), (.8, 1.35, 1)), st); lash(b, .10); bloody(b, y, .14 * s)
@hold()
def t_greataxe(b, st, o): t_axe(b, st, o, 1.65, o.get('double', True))
@hold()
def t_spear(b, st, o): haft(b, -.75, .86); blade(b, [(.0, .82), (.030, .90), (.026, .98), (0, 1.14), (-.026, .98), (-.030, .90)], .022, st); lash(b, .82, .020, 'cord', 4); edge(b, [(.028, .92), (0, 1.13), (-.028, .92)], .008); bloody(b, 1.02, 0, .05)
@hold()
def t_trident(b, st, o):
    haft(b, -.75, .82); k = b.k; [tubes(b, [V3(0, .80, 0) * k, V3(0, .845, z) * k, V3(0, .93, z * 1.05) * k, V3(0, 1.12 - abs(z) * .4, z) * k], V3(.013, .012, .011, .0015) * k, st, None, 5, 2) for z in (-.085, 0, .085)]; [blade(b, [(z, 1.03 - abs(z) * .4), (z + .020, 1.045 - abs(z) * .4), (z, 1.12 - abs(z) * .4), (z - .020, 1.045 - abs(z) * .4)], .012, st) for z in (-.085, 0, .085)]; lash(b, .80, .021, 'cord', 4); bloody(b, 1.02, 0, .06)
@hold()
def t_pitchfork(b, st, o): haft(b, -.70, .80, st='greypole'); [tubes(b, [V3(0, .79, 0) * b.k, V3(0, .83, z) * b.k, V3(.02, .95, z * 1.1) * b.k, V3(.0, 1.12, z * 1.15) * b.k], V3(.010, .009, .008, .001) * b.k, st, None, 4, 2) for z in (-.10, -.033, .033, .10)]; lash(b, .79); bloody(b, 1.02, 0, .06)
@hold()
def t_sickle(b, st, o, r=.17, y=.13, w=.034, hl=-.09, a1=200):
    k = b.k; haft(b, hl, y, .0155); A = np.radians(np.linspace(8, a1, 11)); c = V3(0, y + .02 + r * .15, r); P = [c + V3(0, math.sin(a) * r * 1.05, -math.cos(a) * r) for a in A]; X = []
    for i, (p, a) in enumerate(zip(P, A)): q = w * (1 - (i / 10) ** 2.2) + .002; n = V3(0, math.sin(a), -math.cos(a)); X += [p + n * q * .3 + V3(.0055, 0, 0), p - n * q, p + n * q * .3 - V3(.0055, 0, 0)]
    X = np.array(X) * k; F = np.array([f for i in range(10) for j in range(3) for a, d in [(i * 3 + j, i * 3 + (j + 1) % 3)] for f in ((a, d, a + 3), (d, d + 3, a + 3))]); F = F if (normals(X, F) * (X - np.repeat(np.array(P) * k, 3, 0))).sum() > 0 else F[:, ::-1]; b.T.add((X, F, None), st); lash(b, y - .02, .019); [b.T.spot(X[i * 3 + 1], .010 * k, (.62, .60, .56), .8, .3, X[i * 3 + 4]) for i in range(1, 9)]; bloody(b, y + r * 1.1, r, .07)
@hold()
def t_scythe(b, st, o): b.T.add(tube([V3(0, y, z) * b.k for y, z in ((-.72, .02), (-.3, .0), (.15, 0), (.55, .0), (.80, -.03))], .019 * b.k, 6), 'greypole'); k = b.k; A = np.linspace(0, 1, 9); X = np.array([V3(e * .007 * (1 - t), .80 + .10 * math.sin(t * 2.2) - .30 * t * t - w * (.085 * (1 - t ** 3)), -.03 + .72 * t) for t in A for e, w in ((1, 0), (0, 1), (-1, 0))]) * k; F = np.array([f for i in range(8) for j in range(3) for a, d in [(i * 3 + j, i * 3 + (j + 1) % 3)] for f in ((a, d, a + 3), (d, d + 3, a + 3))]); c = np.repeat(X.reshape(-1, 3, 3).mean(1), 3, 0); F = F if (normals(X, F) * (X - c)).sum() > 0 else F[:, ::-1]; b.T.add((X, F, None), st); tubes(b, [V3(0, .30, 0) * k, V3(.05, .32, .07) * k], .012 * k, 'oak', None, 5, 1); lash(b, .78, .024, 'hide', 3); [b.T.spot(X[i * 3 + 1], .012 * k, (.62, .60, .56), .8, .3, X[i * 3 + 4]) for i in range(0, 8)]; bloody(b, .78, .4, .09)
@hold()
def t_sword(b, st, o, L=.80, w=.027, broken=False, grip_=.085):
    g = b.g; k = b.k; tip = [(0, .06 + L)] if not broken else [(w * .9, .06 + L * .46), (w * .2, .06 + L * .55), (-w * .1, .06 + L * .43), (-w * .7, .06 + L * .50)]; nick = [(w * (.98 if i % 3 else .80), .06 + L * (.12 + .11 * i)) for i in range(4 if broken else 7)]; P = [(w, .06), *nick, *tip, *[(-a, h) for a, h in nick[::-1]], (-w, .06)]; blade(b, P, .013, st, mid=(0, .06 + L * .3)); haft(b, -grip_, .05, .0145, 'hide'); tubes(b, [V3(0, .052, z) * k for z in (-.105 * w / .027, 0, .105 * w / .027)], V3(.009, .013, .009) * k, o.get('trim', 'iron'), None, 5, 1); b.T.add(lump(.022 * k, g, V3(0, -grip_ - .012, 0) * k, .06, 1), o.get('trim', 'iron')); edge(b, [(w * .95, .1), (w * .8, .06 + L * .85)], .007); edge(b, [(-w * .95, .1), (-w * .8, .06 + L * .85)], .007); bloody(b, .06 + L * .75, 0, .05); [b.T.spot(V3(0, .1 + L * t, 0) * k, .018 * k, (.10, .05, .03), .5, .8) for t in (.2, .45)]
@hold()
def t_broken(b, st, o): t_sword(b, st, o, broken=True, w=.032)
@hold()
def t_greatsword(b, st, o): t_sword(b, st, o, 1.22, .044, grip_=.24)
@hold()
def t_knife(b, st, o): t_sword(b, st, o, .26, .018)
@hold()
def t_cleaver(b, st, o): haft(b, -.08, .05, .0155); P = [(.0, .05), (.115, .055), (.125, .10), (.125, .30), (.110, .335), (-.012, .335), (-.014, .05)]; blade(b, P, .012, st, mid=(.02, .2)); edge(b, [(.122, .07), (.122, .32)], .010); b.T.spot(V3(0, .30, .010) * b.k, .012 * b.k, (.02, .016, .014), 1, .9); bloody(b, .24, .10, .08)
@hold()
def t_mace(b, st, o): haft(b, -.18, .46, .0165, o.get('haft', 'blackiron')); [b.T.add(plate(np.array([(.0, .43), (.050, .455), (.080, .51), (.050, .575), (.0, .60)]) * b.k, .016 * b.k, x=(math.sin(a), 0, math.cos(a)), mid=(.02 * b.k, .51 * b.k)), st) for a in np.linspace(0, TAU, 7)[:-1]]; b.T.add(lump(.026 * b.k, b.g, V3(0, .61, 0) * b.k, .05, 1), st); lash(b, .0, .020); bloody(b, .52, .05, .06)
@hold()
def t_club(b, st, o): k = b.k; b.T.add(tube([V3(b.g.normal(0, .008), y, b.g.normal(0, .008)) * k for y in (-.14, 0, .15, .32, .46, .58, .64)], V3(.021, .019, .023, .034, .047, .052, .030) * k, 8), st if st != 'honed' else 'oak'); [(lambda a, y: tubes(b, [V3(math.sin(a) * .03, y, math.cos(a) * .03) * k, V3(math.sin(a) * .088, y + .012, math.cos(a) * .088) * k], V3(.0065, .001) * k, 'rust', None, 4, 1))(b.g.uniform(0, TAU), y) for y in np.linspace(.36, .60, 11)]; bloody(b, .55, .02, .07)
@hold()
def t_flail(b, st, o):
    k = b.k; haft(b, -.22, .34, .0175); d = unit(V3(0, .35, 1)); e = V3(0, .35, 0) * k; b.T.add(tube([V3(math.sin(a) * .024, .34, math.cos(a) * .024) * k for a in np.linspace(0, TAU, 8)], .007 * k, 4, cap=False), 'blackiron'); P = [e, e + V3(0, .02, .08) * k, e + V3(0, -.04, .16) * k, e + V3(0, -.14, .20) * k]; links(b, P, .018 * k, .0055 * k, None, 'blackiron'); c = e + V3(0, -.21, .21) * k; b.T.add(lump(.058 * k, b.g, c, .04, 1), st); [(lambda v: tubes(b, [c + v * .050 * k, c + v * .098 * k], V3(.013, .001) * k, st, None, 4, 1))(unit(v)) for v in ((1, 0, 0), (-1, 0, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1), (.6, .6, .6), (-.6, -.6, .6), (.6, -.6, -.6), (-.6, .6, -.6))]; b.T.spot(c, .07 * k, GORE, .7, .3)
@hold()
def t_hammer(b, st, o, y=.42, h=(.042, .080), low_=-.20): k = b.k; haft(b, low_, y + .05, .0175); w, l = h; r = [(-l, .92), (-l * .82, 1.), (-l * .5, .80), (l * .5, .80), (l * .82, 1.), (l, .92)]; b.T.add(tube([V3(0, y, z) * k for z, _ in r], np.array([q for _, q in r]) * w * k, 6, twist=0), st); lash(b, y - .08, .022); lash(b, .02, .021, 'hide', 4); bloody(b, y, l, .07)
@hold()
def t_maul(b, st, o): t_hammer(b, st, o, .78, (.085, .150), -.60); b.T.add(tube([V3(0, .78, z) * b.k for z in (-.05, .05)], .088 * b.k, 8), 'rust')
@hold()
def t_pick(b, st, o): k = b.k; haft(b, -.24, .56, .0175); tubes(b, [V3(0, .46, -.27) * k, V3(0, .535, -.13) * k, V3(0, .55, 0) * k, V3(0, .535, .13) * k, V3(0, .45, .29) * k], V3(.004, .018, .026, .018, .003) * k, st, None, 5, 2); bloody(b, .48, .24, .05)
@hold()
def t_hook(b, st, o): k = b.k; y = o.get('long', .30); haft(b, -.14, y, .0165); tubes(b, [V3(0, y - .02, 0) * k, V3(0, y + .12, .01) * k, V3(0, y + .21, .06) * k, V3(0, y + .20, .15) * k, V3(0, y + .11, .19) * k, V3(0, y + .05, .155) * k], V3(.013, .013, .013, .012, .009, .0015) * k, st, None, 6, 3); lash(b, y - .02, .020, 'cord', 4); bloody(b, y + .10, .18, .05)
@hold()
def t_staff(b, st, o):
    """A stick, and on top of it: skull, crystal, bell, candle, ring, claw, wheel."""
    k = b.k; top = o.get('top', b.g.choice(['skull', 'crystal', 'ring', 'claw', 'candle'])); P = [V3(b.g.normal(0, .014), y, b.g.normal(0, .014)) for y in np.linspace(-.80, .78, 7)]; b.T.add(tube(np.array(P) * k, V3(.017, .016, .018, .017, .019, .018, .024) * k, 6), st if st != 'honed' else 'bark'); e = P[-1] * k
    if top == 'skull': skullet(b, e + UP * .055 * k, (0, 0, 1), .070 * k, None)
    if top == 'crystal': [b.T.add(tube([e - UP * .02, e + d * l * .75 * k, e + d * l * k], V3(.020, .024, .001) * k, 5), b.own.get('crystal') or b.stuff((.16, .42, .46, .18), 'nail'), bone=None) for d, l in ((UP, .20), (unit(V3(.4, 1, .2)), .13), (unit(V3(-.3, 1, -.4)), .12))]; [tubes(b, [e - UP * .03 * k, e + V3(math.sin(a) * .05, .05, math.cos(a) * .05) * k, e + V3(math.sin(a) * .035, .12, math.cos(a) * .035) * k], V3(.012, .009, .003) * k, 'bark', None, 4, 2) for a in (0, 2.1, 4.2)]
    if top == 'ring': b.T.add(tube([e + V3(0, .11 + math.cos(a) * .10, math.sin(a) * .10) * k for a in np.linspace(0, TAU, 13)], .010 * k, 5, cap=False), o.get('metal', 'oldgilt')); [links(b, [e + V3(0, .03, z) * k, e + V3(0, -.10, z * 1.1) * k], .014 * k, .004 * k, None, o.get('metal', 'oldgilt')) for z in (-.07, .07)]
    if top == 'claw': [tubes(b, [e - UP * .03 * k, e + V3(math.sin(a) * .07, .05, math.cos(a) * .07) * k, e + V3(math.sin(a) * .075, .13, math.cos(a) * .075) * k, e + V3(math.sin(a) * .03, .19, math.cos(a) * .03) * k], V3(.014, .012, .009, .001) * k, o.get('metal', 'obone'), None, 5, 2) for a in np.linspace(0, TAU, 5)[:-1]]
    if top == 'candle': b.T.add(put(lathe([(.02, -.01), (.06, .0), (.062, .012), (.001, .012)], 8), e, (0, 0, 0), k), 'rust'); [taper_(b, e + V3(x, .01, z) * k, .017 * k, h * k, None) for x, z, h in ((0, .025, .11), (.03, -.015, .07), (-.03, -.012, .09))]
    if top == 'bell': tubes(b, [e, e + V3(0, .04, .06) * k, e + V3(0, .02, .13) * k], .010 * k, 'blackiron', None, 5, 2); bell(b, e + V3(0, .0, .13) * k, .065 * k, .12 * k, None)
    if top == 'wheel': wheel(b, e + UP * .13 * k, .15 * k, (1, 0, 0), None, 5)
@hold()
def t_crook(b, st, o): k = b.k; b.T.add(tube(np.array([V3(b.g.normal(0, .008), y, 0) for y in np.linspace(-.80, .70, 6)] + [V3(0, .84, .02), V3(0, .95, .10), V3(0, .93, .21), V3(0, .82, .23), V3(0, .76, .16), V3(0, .80, .11)]) * k, np.r_[np.full(6, .017), .017, .016, .015, .013, .011, .006] * k, 6), st if st != 'honed' else 'greypole'); links(b, [V3(0, .80, .22) * k, V3(0, .62, .22) * k], .014 * k, .004 * k, None, 'brass'); bell(b, V3(0, .62, .22) * k, .036 * k, .07 * k, None)
@hold()
def t_lantern(b, st, o): k = b.k; r = o.get('size', 1.); tubes(b, [V3(0, 0, -.06) * k, V3(0, .02, 0) * k, V3(0, .0, .06) * k], .008 * k, 'blackiron', None, 5, 2); hang_down(b, lambda: lamp(b, V3(0, -.34 * r, 0) * k, .075 * k * r, .27 * k * r, None, 'blackiron' if st == 'honed' else st), .09)
def hang_down(b, f, gap=.0):
    """What hangs from a hand hangs straight down however the hand is held: it is made below 0 and turned back by held()."""
    n = len(b.T.P); m = len(b.T.spots); L = len(getattr(b.T, 'lights', None) or []); f(); b.down = (n, m, L); gap and tubes(b, [V3(0, 0, 0), V3(0, -gap, 0) * b.k], .005 * b.k, 'blackiron', None, 4, 1)
@hold()
def t_censer(b, st, o):
    k = b.k; c = V3(0, -.42, 0); st = 'brass' if st == 'honed' else st
    def f(): [links(b, [V3(0, 0, 0), (c + V3(math.sin(a) * .055, .05, math.cos(a) * .055)) * k], .013 * k, .0036 * k, None, st) for a in (0, 2.1, 4.2)]; b.T.add((lambda m: ((m[0] + c) * k, m[1], m[2]))(lathe([(.001, -.075), (.045, -.06), (.070, -.02), (.068, .012)], 10)), st); b.T.add((lambda m: ((m[0] + c) * k, m[1], m[2]))(lathe([(.070, .016), (.060, .045), (.030, .075), (.012, .10), (.001, .115)], 10)), st); b.T.add((lambda m: ((m[0] + c) * k, m[1], m[2]))(lathe([(.060, .0), (.058, .020), (.001, .021)], 8)), 'cinder'); lights(b, (c + V3(0, .02, 0)) * k, .16, .6); [b.T.spot((c + V3(math.sin(a) * .05, .055, math.cos(a) * .05)) * k, .010 * k, (.9, .36, .06), 1, .5) for a in np.linspace(0, TAU, 7)[:-1]]
    hang_down(b, f)
@hold()
def t_torch(b, st, o): k = b.k; haft(b, -.16, .38, .019, 'oak'); b.T.add(tube([V3(0, y, 0) * k for y in (.30, .36, .44, .49)], V3(.026, .042, .044, .024) * k, 7, shape=lambda a, i: 1 + .1 * math.sin(3 * a + i)), 'pitch'); lash(b, .34, .032, 'rust', 2); [flame(b, V3(b.g.normal(0, .016), .42 + .03 * i, b.g.normal(0, .016)) * k, (.25 - .04 * i) * k, None, .5) for i in range(3)]
@hold()
def t_book(b, st, o):
    k = b.k; st = 'hide' if st == 'honed' else st; R = turn((0, 0, 0))
    for s in (-1, 1): X = np.array([(s * x, y, z) for x, y, z in ((.0, 0, -.02), (.14, 0, .025), (.14, .20, .025), (0, .20, -.02))]) * k + V3(0, -.02, .03) * k; F = np.array([(0, 1, 2), (0, 2, 3)]); F = F if normals(X, F)[0][2] * 1 < 0 else F[:, ::-1]; b.T.add(cloth(X, F, None, .004 * k), st); P = np.array([(s * x, y0, z) for y0 in (.008, .192) for x, z in ((0, .010), (.045, .032), (.09, .038), (.13, .036))]) * k + V3(0, -.02, .03) * k; G = grid(None, 3, 1); G = G if normals(P, G)[:, 2].sum() > 0 else G[:, ::-1]; b.T.add((P, G, None), 'oldlinen'); [b.T.spot(V3(s * .07, .02 + .022 * i, .064) * k, .006 * k, (.05, .02, .016), .9, .8, V3(s * .115, .02 + .022 * i, .064) * k) for i in range(7)]
@hold()
def t_bow(b, st, o): k = b.k; L = .62; b.T.add(tube([V3(0, y * L, .10 - .20 * abs(y) ** 1.8 + (.05 if abs(y) > .95 else 0)) * k for y in np.linspace(-1, 1, 11)], V3(.008, .012, .015, .018, .021, .022, .021, .018, .015, .012, .008) * k, 5), 'oak' if st == 'honed' else st); b.T.add(tube([V3(0, -L, -.06) * k, V3(0, L, -.06) * k], .0025 * k, 3), 'twine'); [lash(b, y, .024) for y in (-.05, .05)]; b.T.spots
@hold()
def t_crossbow(b, st, o): k = b.k; T = b.T; T.add(beam(V3(0, -.22, -.01) * k, V3(0, .44, .0) * k, .042 * k, .055 * k, b.g, 0, .004), 'oak'); T.add(tube([V3(x, .40 - 1.1 * x * x, .02) * k for x in np.linspace(-.34, .34, 7)], V3(.007, .012, .016, .018, .016, .012, .007) * k, 5), 'blackiron'); T.add(tube([V3(-.34, .273, .02) * k, V3(0, .12, .032) * k, V3(.34, .273, .02) * k], .0032 * k, 3), 'twine'); tubes(b, [V3(0, .10, .036) * k, V3(0, .52, .036) * k], V3(.006, .006) * k, 'oak', None, 4, 1); blade(b, [(0.0, .50), (.014, .52), (0, .57), (-.014, .52)], .01, 'rust', (0, 0, .036)); T.add(tube([V3(math.sin(a) * .045, .46, math.cos(a) * .045) * k for a in np.linspace(0, TAU, 8)], .007 * k, 4, cap=False), 'blackiron')
@hold()
def t_net(b, st, o):
    """A net gathered in the fist, weights at its hem."""
    k = b.k; g = b.g
    def f():
        n = 11
        for i in range(n): a = i / n * TAU; r = .10 + .035 * math.sin(i * 2.7); tubes(b, [V3(0, .02, 0), V3(math.sin(a) * r * .5, -.20, math.cos(a) * r * .5) * k, V3(math.sin(a + .3) * r, -.46, math.cos(a + .3) * r) * k, V3(math.sin(a + .1) * r * 1.2, -.68 - .05 * math.sin(i * 1.9), math.cos(a + .1) * r * 1.2) * k], V3(.010, .007, .006, .006) * k, 'hemp', None, 3, 2); b.T.add(lump(.018 * k, g, V3(math.sin(a + .1) * r * 1.2, -.69 - .05 * math.sin(i * 1.9), math.cos(a + .1) * r * 1.2) * k, .1, 0), 'blackiron')
        [b.T.add(tube([V3(math.sin(a) * q * (1 + .2 * math.sin(a * 3 + y * 9)), -y + .02 * math.sin(a * 5), math.cos(a) * q * (1 + .2 * math.cos(a * 4))) * k for a in np.linspace(0, TAU, 12)], .006 * k, 3, cap=False), 'hemp') for y, q in ((.16, .045), (.28, .068), (.40, .090), (.52, .108), (.64, .122))]
    hang_down(b, f)
@hold()
def t_oar(b, st, o): st = b.stuff(GREY) if st == 'honed' else st; haft(b, -.72, .60, .0185, st); blade(b, [(.018, .56), (.070, .68), (.078, 1.0), (.060, 1.10), (-.030, 1.12), (-.074, 1.02), (-.070, .68), (-.018, .56)], .034, st); b.T.spot(V3(0, .9, 0) * b.k, .10 * b.k, DRY, .6, .6)
@hold()
def t_shovel(b, st, o): k = b.k; haft(b, -.62, .66, .0175); tubes(b, [V3(0, -.63, z) * k for z in (-.065, 0, .065)], .014 * k, 'oak', None, 5, 1); X = np.array([V3(-.028 * (1 - u * u) + .02 * max(0, t - .7), .62 + .30 * t, u * (.095 - .05 * max(0, t - .55) * 1.6)) for t in np.linspace(0, 1, 6) for u in np.linspace(-1, 1, 6)]) * k; b.T.add(cloth(X, grid(None, 5, 5), None, .004 * k), st if st != 'honed' else 'iron'); [b.T.spot(V3(0, .84, z) * k, .07 * k, SOIL, .8, .95) for z in (-.04, .04)]; bloody(b, .9, .03, .05)
@hold()
def t_saw(b, st, o): k = b.k; L = o.get('long', .56); haft(b, -.075, .05, .018); t = np.linspace(0, 1, 15); P = [(.030 + (.022 if i % 2 else 0) - .010 * q, .06 + L * q) for i, q in enumerate(t)] + [(-.028 + .02 * q, .06 + L * q) for q in t[::-7]]; blade(b, P, .006, st, mid=(0, .06 + L * .4)); edge(b, [(.045, .08), (.038, .04 + L)], .010); bloody(b, L * .6, .03, .06)
@hold()
def t_banner(b, st, o): banner(b, V3(0, 0, 0), None, b.stuff(o.get('cloth'), 'oxblood'), -.72, 1.05)
def banner(b, c, bone, st, lo, hi, w=.42, l=.62, sign=None, back=0., R=np.eye(3)):
    """A pole, a crossbar, and a cloth with holes in it."""
    k = b.k; g = b.g; f = lambda x, y, z: c + (V3(x, y, z) * k) @ R; b.T.add(tube([f(g.normal(0, .006), y, 0) for y in np.linspace(lo, hi, 6)], .0175 * k, 6), 'greypole', bone=bone); b.T.add(tube([f(x, hi - .07, .012) for x in (-w * .56, 0, w * .56)], .012 * k, 5), 'greypole', bone=bone); nu, nv = 8, 9; V, K, U = [], [], []
    for j in range(nv + 1):
        for i in range(nu + 1): u, t = i / nu, j / nv; V.append(f((u - .5) * w * (1 - .06 * t), hi - .075 - l * t, .030 + .022 * math.sin(u * 7 + t * 3) * (.3 + t))); U.append((u * w, t * l)); K.append(t <= 1 - .40 * (.5 + .5 * math.sin(i * 2.3 + b.seed)) * (1 if i % 2 else .5))
    u, F = hem(np.array(V), grid(None, nu, nv), np.array(K)); v = np.array(V)[u]; m = cloth(v, F, np.array(U)[u], .003 * k); b.T.add(m, st, bone=bone); q = sign or (.60, .52, .36); e = f(0, hi - .075 - l * .36, .03); [b.T.spot(e + V3(math.sin(a), math.cos(a), 0) @ R * .075 * k, .017 * k, q, .85, .8, e + V3(math.sin(a + .8), math.cos(a + .8), 0) @ R * .075 * k) for a in np.linspace(0, TAU, 9)[:-1]]; b.T.spot(e - UP * .03 * k, .016 * k, q, .85, .8, e + UP * .15 * k); b.T.add(tube([f(0, hi - .02, 0), f(0, hi + .05, 0), f(0, hi + .15, 0)], V3(.014, .028, .001) * k, 4), 'iron', bone=bone)
@hold()
def t_bell(b, st, o): k = b.k; haft(b, -.06, .06, .016); hang_down(b, lambda: bell(b, V3(0, -.05, 0) * k, .085 * k * o.get('size', 1.), .16 * k * o.get('size', 1.), None, 'brass' if st == 'honed' else st))
@hold()
def t_bucket(b, st, o):
    k = b.k; st = b.stuff(GREY) if st == 'honed' else st
    def f(): turned(b, [(r * k, y * k) for r, y in ((.001, -.42), (.088, -.42), (.118, -.17))], st, V3(0, 0, 0), 12, None, bone=None); [b.T.add(tube([V3(math.sin(a) * r, y, math.cos(a) * r) * k for a in np.linspace(0, TAU, 13)], .006 * k, 4, cap=False), 'rust') for y, r in ((-.37, .096), (-.21, .115))]; b.T.add((lambda m: (m[0] * k, m[1], m[2]))(lathe([(.108, -.21), (.001, -.205)], 12)), b.stuff(o.get('full'), 'raw')); tubes(b, [V3(0, -.18, -.115) * k, V3(0, -.06, -.08) * k, V3(0, 0, 0), V3(0, -.06, .08) * k, V3(0, -.18, .115) * k], .006 * k, 'rust', None, 4, 2)
    hang_down(b, f)
@hold()
def t_skull(b, st, o): skullet(b, V3(0, .04, .02) * b.k, (0, .2, 1), .085 * b.k, None); taper_(b, V3(0, .10, .01) * b.k, .020 * b.k, .09 * b.k, None)
@hold()
def t_chain(b, st, o): hang_down(b, lambda: (links(b, [V3(0, .06, .05) * b.k, V3(0, 0, 0), V3(0, -.60, 0) * b.k], .026 * b.k, .0075 * b.k, None, 'rust'), t_weight(b)))
def t_weight(b): b.T.add(lump(.055 * b.k, b.g, V3(0, -.66, 0) * b.k, .12, 1), 'blackiron')
@hold()
def t_candle(b, st, o): b.T.add((lambda m: (m[0] * b.k, m[1], m[2]))(lathe([(.016, -.06), (.018, .02), (.055, .035), (.058, .050), (.001, .045)], 9)), 'brass'); taper_(b, V3(0, .045, 0) * b.k, .021 * b.k, .17 * b.k, None)
def taper_(b, p, r, h, bone):
    """A candle that has run, light: thirty triangles and a flame."""
    b.T.add(tube([p - UP * r * .4, p + UP * r * .5, p + UP * h * .6, p + UP * h], V3(1.7, 1.12, .98, .90) * r, 5, shape=lambda a, i: 1 + .16 * math.sin(3 * a + i * 2)), b.own.get('candle', 'tallow'), bone=bone); flame(b, p + UP * h * .97, max(.045 * b.k, r * 2.6), bone, .5)
@hold()
def t_stake(b, st, o): b.T.add(tube([V3(0, y, 0) * b.k for y in (-.12, .1, .30, .46)], V3(.022, .025, .022, .001) * b.k, 6), 'oak' if st == 'honed' else st); bloody(b, .40, 0, .08)
@hold()
def t_ladle(b, st, o): k = b.k; haft(b, -.40, .66, .0165, 'blackiron'); b.T.add((lambda m: (m[0] * k + V3(0, .72, .02) * k, m[1], m[2]))(lathe([(.001, -.07), (.06, -.055), (.090, .0), (.096, .035), (.082, .034)], 11)), 'blackiron'); b.T.add((lambda m: (m[0] * k + V3(0, .72, .02) * k, m[1], m[2]))(lathe([(.080, .020), (.001, .024)], 11)), b.stuff(o.get('full'), 'molten'))
@hold()
def t_claws(b, st, o):
    """Four blades on a bar over the knuckles."""
    k = b.k; [blade(b, [(z - .012, .0), (z + .012, .0), (z + .020, .16), (z + .002, .34), (z - .004, .16)], .010, st, (0, .02, 0)) for z in (-.05, -.017, .017, .05)]; tubes(b, [V3(0, 0, -.07) * k, V3(0, 0, .07) * k], .013 * k, 'blackiron', None, 5, 1)
@hold()
def t_halberd(b, st, o): haft(b, -.74, .82); blade(b, [(.016, .60), (.055, .585), (.150, .52), (.185, .60), (.190, .69), (.160, .80), (.060, .725), (.016, .72)], .020, st, mid=(.05, .66)); blade(b, [(-.016, .62), (-.070, .66), (-.150, .60), (-.085, .71), (-.016, .72)], .016, st); blade(b, [(-.020, .80), (.020, .80), (.016, .92), (0, 1.10), (-.016, .92)], .018, st); edge(b, [(.150, .53), (.187, .62), (.160, .79)]); lash(b, .52); bloody(b, .66, .13, .08)
@hold()
def t_rake(b, st, o): haft(b, -.66, .80, st='greypole'); k = b.k; b.T.add(beam(V3(0, .80, -.19) * k, V3(0, .80, .19) * k, .030 * k, .034 * k, b.g, 0, .003), 'oak'); [tubes(b, [V3(0, .80, z) * k, V3(.055, .79, z * 1.03) * k, V3(.115, .765, z * 1.06) * k], V3(.009, .007, .001) * k, 'rust' if st == 'honed' else st, None, 4, 1) for z in np.linspace(-.17, .17, 8)]; bloody(b, .79, .06, .10)
@hold()
def t_broom(b, st, o): haft(b, -.60, .72, st='greypole'); b.T.add(blades(V3(0, .68, 0) * b.k, UP, b.g, 26, .40 * b.k, .011 * b.k, open_=.20, droop=.05, r=.03 * b.k), 'twig'); lash(b, .72, .040, 'cord', 4)
@hold()
def t_anchor(b, st, o):
    k = b.k; st = 'rust' if st == 'honed' else st; haft(b, -.56, .74, .022, 'blackiron'); A = [math.radians(a) for a in (-68, -40, 0, 40, 68)]; tubes(b, [V3(0, .30 + .46 * math.cos(a), .40 * math.sin(a)) * k for a in A], V3(.016, .028, .036, .028, .016) * k, st, None, 6, 3); [blade(b, [(s * .34, .40), (s * .47, .40), (s * .395, .60), (s * .30, .54)], .030, st) for s in (-1, 1)]; b.T.add(beam(V3(-.18, .02, 0) * k + UP * .10 * k, V3(.18, .02, 0) * k + UP * .10 * k, .036 * k, .036 * k, b.g, 0, .003), 'oak'); links(b, [V3(0, -.54, 0) * k, V3(0, -.60, .10) * k, V3(0, -.74, .13) * k], .022 * k, .006 * k, None, 'rust'); bloody(b, .60, .25, .10)
@hold()
def t_candelabra(b, st, o):
    k = b.k; st = 'oldgilt' if st == 'honed' else st; haft(b, -.30, .30, .0135, st, end=False); [(tubes(b, [V3(0, .20, 0) * k, V3(0, .19, z * .6) * k, V3(0, .28, z) * k, V3(0, .32, z) * k], .009 * k, st, None, 5, 2) if z else None, b.T.add((lambda m: ((m[0] + V3(0, .31, z)) * k, m[1], m[2]))(lathe([(.010, .0), (.036, .010), (.038, .022), (.001, .018)], 8)), st), taper_(b, V3(0, .325, z) * k, .016 * k, h * k, None)) for z, h in ((-.13, .10), (0, .15), (.13, .07))]; b.T.add((lambda m: (m[0] * k, m[1], m[2]))(lathe([(.001, -.33), (.075, -.33), (.060, -.31), (.014, -.28)], 9)), st)
@hold()
def t_jar(b, st, o):
    k = b.k; st = b.stuff((.21, .125, .075, .7), 'husk') if st == 'honed' else st
    def f(): turned(b, [(x * k, y * k) for x, y in ((.001, -.34), (.060, -.34), (.105, -.24), (.098, -.15), (.052, -.10), (.060, -.075))], st, V3(0, 0, 0), 12, None, bone=None); b.T.add((lambda m: (m[0] * k, m[1], m[2]))(lathe([(.056, -.085), (.001, -.080)], 10)), b.stuff(o.get('full'), 'raw')); tubes(b, [V3(0, -.09, -.058) * k, V3(0, .0, -.03) * k, V3(0, .0, .03) * k, V3(0, -.09, .058) * k], .006 * k, 'cord', None, 4, 2); [b.T.spot(V3(math.sin(a) * .06, -.09, math.cos(a) * .06) * k, .02 * k, GORE, .9, .3, V3(math.sin(a) * .105, -.09 - l, math.cos(a) * .105) * k) for a, l in ((.3, .16), (1.5, .08), (3.4, .20))]
    hang_down(b, f)
@hold()
def t_key(b, st, o): k = b.k; st = 'rust' if st == 'honed' else st; haft(b, -.16, .52, .018, st); b.T.add(tube([V3(0, -.24 + math.cos(a) * .085, math.sin(a) * .085) * k for a in np.linspace(0, TAU, 13)], .015 * k, 5, cap=False), st); blade(b, [(.012, .34), (.120, .34), (.120, .385), (.075, .385), (.075, .42), (.135, .42), (.135, .50), (.012, .50)], .026, st, mid=(.05, .42)); bloody(b, .46, .10, .06)
@hold()
def t_femur(b, st, o): k = b.k; st = 'obone' if st == 'honed' else st; b.T.add(tube([V3(b.g.normal(0, .004), y, .02 * math.sin(y * 3)) * k for y in (-.16, -.08, .1, .3, .42, .47)], V3(.027, .019, .018, .021, .030, .034) * k, 7), st); [b.T.add(lump(r * k, b.g, V3(0, y, z) * k, .12, 1), st) for y, z, r in ((.49, .015, .036), (.485, .065, .032), (-.17, -.005, .026), (-.165, -.035, .024))]; bloody(b, .46, .04, .08)
@hold()
def t_whip(b, st, o): k = b.k; haft(b, -.14, .16, .0165, 'hide'); a = np.linspace(0, 1, 10); hang_down(b, lambda: tubes(b, [V3(.05 * math.sin(t * 9), .10 + .08 * math.sin(t * 3.1) - 1.0 * t ** 1.3, .05 + .26 * t + .06 * math.sin(t * 8)) * k for t in a], np.linspace(.013, .003, 10) * k, 'hide' if st == 'honed' else st, None, 4, 2))
@hold()
def t_head(b, st, o):
    """Somebody else's, by the hair."""
    k = b.k
    def f(): C = Clay(.0062 * k); C.on('head'); face(C, V3(0, -.27, 0) * k, k * .92, None, gaunt=.9, mouth=.9, jaw=1.); v, f_ = fewer(*C.skin()[:2], 300); b.T.add((v, f_, None), 'pallor'); [tubes(b, [V3(0, .03, 0), V3(math.sin(a) * .03, -.10, math.cos(a) * .03) * k, V3(math.sin(a) * .070, -.20, math.cos(a) * .078) * k], V3(.007, .011, .006) * k, 'dark', None, 3, 1) for a in np.linspace(0, TAU, 8)[:-1]]; b.T.spot(V3(0, -.39, -.01) * k, .07 * k, GORE, 1, .3); [b.T.spot(V3(s * .029, -.27, .075) * k, .015 * k, (.03, .02, .02), 1, .8) for s in (-1, 1)]; b.T.spot(V3(0, -.325, .075) * k, .017 * k, (.05, .012, .01), .9, .5); [b.T.add(tube([V3(x, -.36, z) * k, V3(x * 1.2, -.40 - l, z) * k], V3(.010, .002) * k, 4), 'raw') for x, z, l in ((0, -.02, .10), (.022, 0, .05), (-.02, .01, .07))]
    hang_down(b, f)
@hold()
def t_scales(b, st, o):
    k = b.k; st = 'oldgilt' if st == 'honed' else st
    def f():
        t = b.g.uniform(.05, .11); b.T.add(tube([V3(0, .04, 0) * k, V3(0, -.12, 0) * k], .009 * k, 5), st); b.T.add(tube([V3(0, -.10 - t * z / .2, z) * k for z in (-.20, 0, .20)], V3(.006, .012, .006) * k, 5), st)
        for z in (-.20, .20): y = -.10 - t * z / .2; [tubes(b, [V3(0, y, z) * k, V3(math.sin(a) * .07, y - .20, z + math.cos(a) * .07) * k], .0032 * k, 'blackiron', None, 3, 1) for a in (0, 2.1, 4.2)]; b.T.add((lambda m: ((m[0] + V3(0, y - .20, z)) * k, m[1], m[2]))(lathe([(.001, -.028), (.05, -.018), (.075, .004), (.070, .004), (.001, -.012)], 9)), st)
        b.T.add(lump(.036 * k, b.g, V3(0, -.10 - t - .19, .20) * k, .2, 1), 'raw'); b.T.add(lump(.018 * k, b.g, V3(0, -.10 + t - .20, -.20) * k, .3, 1), 'crow')
    hang_down(b, f)
def wheel(b, c, r, axis, bone, spokes=7, broken=0, st='oak'):
    """A cart's wheel: rim, hub, spokes, an iron tyre."""
    R = towards([0, 1, 0], unit(axis)); g = b.g; P = [c + R @ V3(math.sin(a), 0, math.cos(a)) * r for a in np.linspace(0, TAU, 19)]; b.T.add(tube(P, r * .085, 5, cap=False), st, bone=bone); b.T.add(tube([c + R @ V3(math.sin(a), 0, math.cos(a)) * r * 1.075 for a in np.linspace(0, TAU, 19)], r * .032, 4, cap=False), 'rust', bone=bone); b.T.add(tube([c + R @ V3(0, y, 0) * r for y in (-.17, 0, .17)], V3(.12, .16, .12) * r, 7), st, bone=bone); [b.T.add(tube([c, c + R @ V3(math.sin(a), 0, math.cos(a)) * r * (.5 if i < broken else .98)], V3(.055, .045) * r, 4), st, bone=bone) for i, a in enumerate(np.linspace(0, TAU, spokes + 1)[:-1])]
def boards(b, W, H, n, f, st, bone, t=.022, bow=.0, gap=.004):
    """Boards side by side in a frame f(x, y, z): a door, a tower shield, a lid."""
    for i in range(n): w = W / n; x = -W / 2 + w * (i + .5); h0, h1 = -H / 2 + b.g.uniform(0, .05) * H, H / 2 - b.g.uniform(0, .06) * H; z = -bow * (x / W * 2) ** 2; V = np.array([f(x + e * (w / 2 - gap), y, z + d * t / 2) for y in (h0, h1) for e, d in ((-1, -1), (1, -1), (1, 1), (-1, 1))]); F = np.array([(0, 1, 5), (0, 5, 4), (1, 2, 6), (1, 6, 5), (2, 3, 7), (2, 7, 6), (3, 0, 4), (3, 4, 7), (0, 3, 2), (0, 2, 1), (4, 5, 6), (4, 6, 7)]); c = V.mean(0); F = F if (np.cross(V[F[0, 1]] - V[F[0, 0]], V[F[0, 2]] - V[F[0, 0]]) @ (V[F[0]].mean(0) - c)) > 0 else F[:, ::-1]; b.T.add((V, F, None), st, bone=bone)
def onarm(f): ONARM[f.__name__[2:]] = f; return f
@onarm
def s_round(b, f, bone, st, o):
    r = .30 * o.get('size', 1.); k = b.k; V = np.array([f(math.sin(a) * r * q, math.cos(a) * r * q, .055 * (1 - q * q)) for q in (0, .35, .7, 1) for a in np.linspace(0, TAU, 17)]); F = grid(None, 16, 3); F = F if normals(V, F).mean(0) @ (f(0, 0, 1) - f(0, 0, 0)) > 0 else F[:, ::-1]; U = np.array([(x[0], x[1]) for x in [(math.sin(a) * r * q, math.cos(a) * r * q) for q in (0, .35, .7, 1) for a in np.linspace(0, TAU, 17)]]); b.T.add(cloth(V, F, U, .008 * k), 'planks' if st == 'honed' else st, bone=bone); b.T.add(tube([f(math.sin(a) * r, math.cos(a) * r, 0) for a in np.linspace(0, TAU, 21)], .014 * k, 4, cap=False), o.get('trim', 'rust'), bone=bone); b.T.add(tube([f(0, 0, .045), f(0, 0, .085), f(0, 0, .125)], V3(.078, .066, .014) * k, 9), o.get('trim', 'rust'), bone=bone); [b.T.spot(f(math.sin(a) * r * .5, math.cos(a) * r * .5, .05), .05, o.get('sign', (.22, .05, .04)), .75, .7, f(math.sin(a) * r * .85, math.cos(a) * r * .85, .02)) for a in (0, 2.1, 4.2)]
@onarm
def s_tower(b, f, bone, st, o): W, H = .46, .98; st = 'planks' if st == 'honed' else st; boards(b, W, H, 5, f, st, bone, .024, .05); [b.T.add(tube([f(x, y, .024 - .05 * (x / W * 2) ** 2) for x in np.linspace(-W / 2, W / 2, 5)], .017 * b.k, 4, flat=.5), o.get('trim', 'rust'), bone=bone) for y in (-.33, 0, .33)]; b.T.add(tube([f(0, 0, .02), f(0, 0, .06), f(0, 0, .10)], V3(.075, .060, .010) * b.k, 8), o.get('trim', 'rust'), bone=bone); b.T.spot(f(.05, .2, .03), .1, GORE, .6, .4, f(.06, -.1, .03))
@onarm
def s_door(b, f, bone, st, o): W, H = .52, 1.06; st = b.stuff(GREY) if st == 'honed' else st; boards(b, W, H, 4, f, st, bone, .030, 0); [boards(b, W * .96, .085, 1, lambda x, y, z, q=q: f(x, y + q, z + .026), st, bone, .024) for q in (-.32, .32)]; b.T.add(tube([f(.17 + math.sin(a) * .045, -.02 + math.cos(a) * .045, .035) for a in np.linspace(0, TAU, 9)], .008 * b.k, 4, cap=False), 'rust', bone=bone); [b.T.add(tube([f(-W / 2, q, .042), f(-.02, q, .042)], V3(.018, .010) * b.k, 4, flat=.4), 'rust', bone=bone) for q in (-.32, .32)]; b.T.spot(f(-.05, .1, .03), .12, DRY, .6, .6, f(-.05, -.2, .03))
@onarm
def s_wheel(b, f, bone, st, o): wheel(b, f(0, 0, .03), .34 * b.k * o.get('size', 1.), f(0, 0, 1) - f(0, 0, 0), bone, 7, 2)

def held(b, q, make_):
    """What a hand holds, laid across the palm with the thumb towards its business end. What hangs from a hand (hang_down) hangs."""
    T, at, k = b.T, b.at, b.k; n0, s0, l0 = len(T.P), len(T.spots), len(getattr(T, 'lights', None) or []); b.down = None; make_(); V = np.vstack([p['V'] for p in T.P[n0:]]); near = (np.abs(V[:, 1]) < .035 * k) & (np.hypot(V[:, 0], V[:, 2]) < .07 * k)
    if near.sum() < 6 or np.abs(V[near][:, (0, 2)].min(0) + V[near][:, (0, 2)].max(0)).max() > .03 * k: i = len(T.P); T.add(tube([V3(0, y, 0) * k for y in (-.055, -.030, 0, .030, .055)], V3(.0185, .0205, .0195, .0205, .0185) * k, 6), 'hide'); T.P.insert(n0, T.P.pop(i)); b.down = b.down and (b.down[0] + 1, *b.down[1:])
    d = unit(at['hand' + q] - at['fore' + q]); h = at['hand' + q] + d * .070 * k; x = V3(side(q), 0, 0); y = unit(V3(0, .06, 1)); M = np.array([unit(np.cross(y, x)), y, unit(np.cross(unit(np.cross(y, x)), y))]).T; o = h - V3(0, .024 * k, 0); f = lambda V: np.asarray(V, float) @ M.T + o; g_ = lambda V: np.asarray(V, float) @ turn((0, 90 * side(q), 0)).T + o; dn = b.down or (1e9, 1e9, 1e9)
    for i, p in enumerate(T.P[n0:], n0):
        t, R = (g_, turn((0, 90 * side(q), 0))) if i >= dn[0] else (f, M); p['V'] = t(p['V']); p['bone'] = 'hand' + q + '!'; a = 'names' in p and p.pop('names'); p['W'] = None
        if p.get('fine') is not None: p['fine'] = (t(p['fine'][0]), np.asarray(p['fine'][1]) @ R.T)
        if np.linalg.det(R) < 0: p['F'] = p['F'][:, ::-1]
    for i in range(s0, len(T.spots)): t = g_ if i >= dn[1] else f; z = T.spots[i]; z[0:3] = t(z[0:3]); z[3:6] = t(z[3:6])
    L = getattr(T, 'lights', None) or []
    for i in range(l0, len(L)): L[i][:3] = [float(v) for v in (g_ if i >= dn[2] else f)(L[i][:3])]
    b.layers = [l for l in b.layers if l[2] < n0]; b.held.append((n0, len(T.P)))
def onfore(b, q, name, st, o):
    """A shield: on the outside of the forearm, its top where the thumb is."""
    e, h = b.at['fore' + q], b.at['hand' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; f = f if f[2] > 0 else -f; c = e + (h - e) * .62 + u * .075 * b.k; n0 = len(b.T.P); ONARM[name](b, lambda x, y, z: c + (d * x + f * y + u * z) * b.k, 'fore' + q + '!', st, o); [tubes(b, [c + d * x * b.k - u * .01, e + (h - e) * .62 + d * x * b.k - u * .045 * b.k + f * .03 * b.k, c + d * x * b.k + f * .07 * b.k - u * .01], .008 * b.k, 'hide', 'fore' + q + '!', 4, 2) for x in (-.07, .06)]; b.held.append((n0, len(b.T.P))); b.layers = [l for l in b.layers if l[2] < n0]


# ------------------------------------------------------------------------------------------------ what they carry on the back
BACK = {}
def carry(f): BACK[f.__name__[2:]] = f; return f
def straps(b, st='hide', wide=.036): [b.strap([b.back(s * .085, 1.12), b.back(s * .10, 1.40), b.q(s * .125, 1.545, .0), b.front(s * .115, 1.38), b.q(s * .140, 1.21, .055)], wide, st) for s in (-1, 1)]
@carry
def b_pack(b, st, o):
    straps(b); k = b.k; g = b.g; z = min(b.back(0, y)[2] for y in (1.2, 1.35, 1.45)); C = Clay(.008); c = V3(0, b.q(0, 1.30, 0)[1], z - .10 * k); C.egg(c, V3(.165, .19, .125) * k, None, .02); C.egg(c - V3(0, .10, 0) * k, V3(.155, .12, .125) * k, None, .04); C.egg(c + V3(.02, .20, .0) * k, V3(.075, .05, .07) * k, None, .03); v, f = clayed(b, C, 'sack' if st is None else st, 420, 'chest', lambda V, N: .010 * nz(V, 8, b.seed) - .010 * np.abs(nz(V, 6, 3))); b.lay(v, f); T = b.T; r = tube([c + V3(x, .245, .0) * k for x in (-.23, -.2, 0, .2, .23)], V3(.045, .062, .064, .062, .045) * k, 9, shape=lambda a, i: 1 + .05 * math.sin(a * 5 + i)); T.add(r, 'madder', bone='chest'); [T.coil(c + V3(x, .245, 0) * k, (1, 0, 0), .066 * k, 1.2, .008 * k, bone='chest', n=8) for x in (-.12, .12)]; ring(b, c, UP, .02 * k, 'hide', 12, bone='chest', over=[(v, f)]); T.add((lambda m: (m[0] * k + c + V3(.17, -.10, -.02) * k, m[1], m[2]))(lathe([(.001, -.06), (.05, -.05), (.058, .0), (.05, .02), (.046, .018)], 9)), 'copper', bone='chest'); [tubes(b, [c + V3(-.15 + .02 * i, -.15, -.06) * k, c + V3(-.20 - .03 * i, .42 + .06 * i, -.05) * k], .011 * k, 'greypole', 'chest', 5, 1) for i in range(2)]
@carry
def b_sticks(b, st, o):
    """Firewood, bound."""
    straps(b); k, g = b.k, b.g; z = min(b.back(0, y)[2] for y in (1.2, 1.35, 1.45)) - .075 * k; y = b.q(0, 1.34, 0)[1]; n = o.get('n', 15); tl = g.uniform(-.25, .25); P = []
    for i in range(n): a = i * 2.4; r = .030 * math.sqrt(i) * k; c = V3(0, y + math.cos(a) * r, z - .02 * k + math.sin(a) * r); l = g.uniform(.30, .46) * k; d = unit(V3(1, tl + g.normal(0, .06), g.normal(0, .08))); b.T.pole(c - d * l * g.uniform(.8, 1.1), c + d * l, g.uniform(.013, .021) * k, .012 * k, st or 'bark', 'chest', 5, .03, 3); P.append(c)
    d = unit(V3(1, tl, 0)); [b.T.coil(V3(0, y, z - .02 * k) + d * x * k, d, .128 * k, 1.3, .010 * k, bone='chest', n=11) for x in (-.16, .16)]
@carry
def b_stakes(b, st, o):
    straps(b); k, g = b.k, b.g
    for i in range(o.get('n', 7)): x = (i - 3) * .055; e = b.back(x * .6, 1.22); d = unit(V3(x * 2.0 + g.normal(0, .05), 1, -.22 + g.normal(0, .08))); a = e - V3(0, .05, .03) * k; L = g.uniform(.62, .95) * k; b.T.add(tube([a, a + d * L * .5 + g.normal(0, .01, 3), a + d * L * .86, a + d * L], V3(.020, .022, .019, .001) * k, 6), st or 'greypole', bone='chest'); b.T.spot(a + d * L * .92, .05 * k, DRY, .8, .5)
    ring(b, b.q(0, 1.24, -.03), UP, .04 * k, 'hide', 18, bone='chest')
@carry
def b_spears(b, st, o):
    """What was thrown at him, and stayed."""
    g, k = b.g, b.k
    for i in range(o.get('n', 5)): e = b.back(g.uniform(-.13, .13), g.uniform(1.15, 1.48)); d = unit(V3(g.normal(0, .35), g.uniform(.25, .95), -1)); L = g.uniform(.55, .95) * k; b.T.add(tube([e - d * .05, e + d * L * .5 + UP * g.normal(0, .01), e + d * L], V3(.013, .0125, .012) * k, 5), st or 'greypole', bone='chest'); b.T.spot(e, .05 * k, GORE, .95, .35, e - UP * .20 * k); g.random() > .5 and b.T.add(cloth(np.array([e + d * L * .9, e + d * L * .72, e + d * L * .74 - UP * .12 * k, e + d * L * .92 - UP * .09 * k]), np.array([(0, 1, 2), (0, 2, 3)]), None, .002), 'madder', bone='chest')
@carry
def b_barrel(b, st, o):
    straps(b, wide=.05); k = b.k; z = min(b.back(0, y)[2] for y in (1.12, 1.3, 1.45)); c = V3(0, b.q(0, 1.28, 0)[1], z - .175 * k); m = lathe([(.001, -.27), (.142, -.27), (.150, -.265), (.178, -.10), (.182, 0), (.178, .10), (.150, .265), (.142, .255), (.001, .25)], 14); V = m[0] * k + c; b.T.add((V, m[1], m[2]), st or 'oak', bone='chest'); b.lay(V, m[1]); [b.T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for a in np.linspace(0, TAU, 17)], .011 * k, 4, cap=False), 'rust', bone='chest') for y, r in ((-.20, .165), (-.09, .181), (.09, .181), (.20, .165))]; f = o.get('full', 'raw'); b.T.add((lambda q: (q[0] * k + c, q[1], q[2]))(lathe([(.140, .258), (.001, .262)], 12)), f, bone='chest'); [b.T.spot(c + V3(math.sin(a) * .16, .26, math.cos(a) * .16) * k, .03 * k, GORE if f == 'raw' else SOOT, .9, .35, c + V3(math.sin(a) * .18, .26 - b.g.uniform(.08, .35), math.cos(a) * .18) * k) for a in b.g.uniform(1.2, 5, 7)]
@carry
def b_cage(b, st, o):
    """With something in it that is not dead yet."""
    straps(b); k = b.k; z = min(b.back(0, y)[2] for y in (1.12, 1.3, 1.45)); c = V3(0, b.q(0, 1.38, 0)[1], z - .165 * k); r, h = .145, .24; st = st or 'rust'; [b.T.add(tube([c + V3(math.sin(a) * r, -h, math.cos(a) * r) * k, c + V3(math.sin(a) * r, h * .6, math.cos(a) * r) * k, c + V3(math.sin(a) * r * .55, h * 1.05, math.cos(a) * r * .55) * k, c + V3(0, h * 1.2, 0) * k], .0070 * k, 4), st, bone='chest') for a in np.linspace(0, TAU, 9)[:-1]]; [b.T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for a in np.linspace(0, TAU, 13)], .009 * k, 4, cap=False), st, bone='chest') for y in (-h, h * .55)]; b.T.add((lambda m: (m[0] * k + c, m[1], m[2]))(lathe([(.001, -h - .01), (r, -h - .01), (r, -h + .008), (.001, -h + .01)], 10)), b.stuff(GREY), bone='chest'); w = o.get('holds', b.g.choice(['skull', 'heart', 'lamp'])); skullet(b, c - V3(0, .12, 0) * k, (.3, .3, -1), .095 * k, 'chest') if w == 'skull' else lamp(b, c - V3(0, .2, 0) * k, .06 * k, .22 * k, 'chest') if w == 'lamp' else (b.T.add(put(lump(.085 * k, b.g, (0, 0, 0), .22, 2), c - V3(0, .10, 0) * k, (0, 0, 20), (.9, 1.2, .9)), 'raw', bone='chest'), [tubes(b, [c - V3(0, .02, 0) * k, c + V3(x, .08, z_) * k, c + V3(x * 1.8, .14, z_) * k], V3(.016, .012, .008) * k, 'gut', 'chest', 5, 2) for x, z_ in ((.04, .02), (-.04, -.02))])
@carry
def b_coffin(b, st, o):
    straps(b, 'cord', .03); k = b.k; z = min(b.back(0, y)[2] for y in (1.0, 1.2, 1.35, 1.45)); c = V3(0, b.q(0, 1.24, 0)[1], z - .13 * k); W = [(-.62, .115), (.18, .205), (.55, .135)]; tl = turn((0, 0, o.get('tilt', b.g.uniform(-14, 14)))); X = np.array([V3(s * w, y, d) @ tl.T for d in (-.105, .105) for s, L in ((1, W), (-1, W[::-1])) for y, w in L]) * k + c; n = 6; F = [(i, (i + 1) % n, (i + 1) % n + n) for i in range(n)] + [(i, (i + 1) % n + n, i + n) for i in range(n)] + [(0, i + 1, i) for i in range(1, n - 1)] + [(n, n + i, n + i + 1) for i in range(1, n - 1)]; F = np.array(F); F = F if (np.cross(X[F[0, 1]] - X[F[0, 0]], X[F[0, 2]] - X[F[0, 0]]) @ (X[F[0]].mean(0) - c)) > 0 else F[:, ::-1]; a = np.cross(X[F[:, 1]] - X[F[:, 0]], X[F[:, 2]] - X[F[:, 0]]); bad = ((X[F].mean(1) - c) * a).sum(1) < 0; F[bad] = F[bad][:, ::-1]; st = st or b.stuff(GREY); b.T.add((X, F, None), st, bone='chest'); b.lay(X, F)
    f = lambda x, y, z_: c + (V3(x, y, z_) @ tl.T) * k; P = [(.125, -.63), (.215, .18), (.145, .56), (-.145, .56), (-.215, .18), (-.125, -.63), (.125, -.63)]; b.T.add(tube([f(x, y, -.112) for x, y in P], .014 * k, 4), st, bone='chest'); [b.T.add(tube([f(x0, y0, -.120), f(x1, y1, -.120)], .013 * k, 4, flat=.5), 'blackiron', bone='chest') for x0, y0, x1, y1 in ((0, -.35, 0, .42), (-.10, .20, .10, .20))]; [b.T.coil(f(0, y, 0), tl[:, 1], (.20 * k, .125 * k) if y > 0 else (.165 * k, .125 * k), 1.1, .010 * k, bone='chest', n=12) for y in (-.22, .30)]; [tubes(b, [f(.05 * i - .07, .50, -.02), f(.05 * i - .08, .60, -.05), f(.05 * i - .08, .60, -.115)], V3(.011, .010, .007) * k, b.skin, 'chest', 4, 2) for i in range(4)] if o.get('fingers', True) else None
def twiggy(b, a, d, l, r, st, bone, n=3, deep=2):
    """A branch, and what grows from it."""
    g = b.g; d = unit(d); P = [a, a + d * l * .4 + g.normal(0, .03, 3) * l, a + d * l * .75 + g.normal(0, .06, 3) * l, a + d * l + g.normal(0, .08, 3) * l]; b.T.add(tube(P, V3(1, .8, .55, .12) * r, 5 if deep > 1 else 4), st, bone=bone); deep > 0 and [twiggy(b, P[1 + i % 2] * .5 + P[2] * .5, unit(d + g.normal(0, .65, 3)), l * g.uniform(.35, .6), r * .55, st, bone, 2, deep - 1) for i in range(n)]
@carry
def b_branches(b, st, o):
    """He has taken root, and it has come up through his back."""
    k = b.k; [twiggy(b, b.back(x, y) + V3(0, 0, .03), V3(x * 6, 1, -.45), l * k * o.get('size', 1.), .030 * k, st or 'bark', 'chest', 3, 2) for x, y, l in ((-.10, 1.40, .62), (.09, 1.44, .74), (.0, 1.30, .50))]; [b.T.spot(b.back(x, y), .07 * k, GORE, .85, .4, b.back(x, y - .2)) for x, y in ((-.10, 1.40), (.09, 1.44), (0, 1.30))]
@carry
def b_wings(b, st, o):
    """Feathers, most of them."""
    k = b.k; z = o.get('size', 1.); f = o.get('fold', b.g.uniform(.35, .75))
    for i, s in enumerate((1, -1)): e = b.back(s * .085, 1.42) + V3(0, 0, .02); a = unit(V3(s * 1.0, .75 - .9 * f, -.45)); wing(b.T, e, a, unit(V3(s * .25, -1, -.25)), k=2.3 * k * z, n=11, bone='chest', l=.36, w=.036, stuff=st or 'vane', fold=f + .12 * i, cover=True)
@carry
def b_skinwings(b, st, o):
    """What a bat has, too small to carry him and full of holes."""
    k, g = b.k, b.g; z = o.get('size', 1.); st = st or 'hide'; spread_ = o.get('fold', g.uniform(.2, .7))
    for s in (1, -1):
        e = b.back(s * .09, 1.43) + V3(0, 0, .02); w = e + V3(s * (.30 - .12 * spread_), .34, -.16) * k * z; tubes(b, [e, e + V3(s * .20, .10, -.10) * k * z, w], V3(.026, .020, .017) * k, b.skin, 'chest', 6, 2); T_ = [w + V3(s * x, y, zz) * k * z for x, y, zz in ((.50 - .25 * spread_, .20, -.12), (.44 - .20 * spread_, -.22, -.16), (.22 - .10 * spread_, -.52, -.16), (.0, -.66, -.10))]; [tubes(b, [w, (w + t) / 2 + V3(s * .02, .05, 0) * k, t], V3(.013, .009, .002) * k, b.skin, 'chest', 4, 2) for t in T_]; root = e - UP * .30 * k; L = T_ + [root]
        for i in range(4): a, c = L[i], L[i + 1]; o_ = w if i < 3 else (e + w) / 2; m = (a + c) / 2 * .72 + o_ * .28; V = np.array([w, a, m, c] if i < 3 else [w, a, m, c, e]); F = np.array([(0, 1, 2), (0, 2, 3)] if i < 3 else [(0, 1, 2), (0, 2, 3), (0, 3, 4)]); b.T.add(cloth(V, F, V[:, :2] * 1., .002), st, bone='chest'); b.T.spot(m, .06 * k, GORE, .5, .5)
        tubes(b, [w, w + V3(s * .03, .07, .02) * k, w + V3(s * .02, .10, .06) * k], V3(.010, .007, .001) * k, 'nail', 'chest', 4, 2)
@carry
def b_quiver(b, st, o): k, g = b.k, b.g; b.strap([b.back(.10, 1.10), b.back(-.02, 1.34), b.q(-.12, 1.545, 0), b.front(-.05, 1.33), b.front(.10, 1.10)], .04, 'hide'); e = b.back(.05, 1.16) - V3(0, 0, .055 * k); d = unit(V3(-.28, 1, -.10)); b.T.pipe([e, e + d * .2 * k, e + d * .42 * k], V3(.045, .055, .060) * k, 8, stuff=st or 'hide', bone='chest'); [(lambda q, l: (tubes(b, [q, q + d * l], .0052 * k, 'greypole', 'chest', 4, 1), [b.T.add(plate(np.array([(0, 0), (.022, .01), (.022, .075), (0, .09)]) * k, .002, q + d * (l - .10 * k), x, d), 'crow', bone='chest') for x in ((1, 0, 0), (-.5, 0, .8), (-.5, 0, -.8))]))(e + d * .34 * k + V3(g.normal(0, .022), 0, g.normal(0, .022)) * k, g.uniform(.20, .30) * k) for _ in range(o.get('n', 7))]
@carry
def b_banner(b, st, o): e = b.back(.0, 1.20) - V3(0, 0, .03); straps(b); ring(b, b.q(0, 1.22, -.02), UP, .04 * b.k, 'hide', 16, bone='chest'); banner(b, e, 'chest', st or 'oxblood', -.10, o.get('high', 1.12), sign=o.get('sign'), R=turn((-7, 0, b.g.uniform(-6, 6))).T)
@carry
def b_candles(b, st, o):
    """An altar that has got up: a board across the shoulders, and what burns on it."""
    k, g = b.k, b.g; y = b.q(0, 1.56, 0)[1] + .02 * k; z = b.at['neck'][2] - .13 * k; f = lambda x, y_, z_: V3(x, y + z_ + .0, z - y_) * 1; w = .68 * k; V = [(x, dy, dz) for x in (-w / 2, w / 2) for dy, dz in ((0, -.05 * k), (0, .05 * k), (.03 * k, .05 * k), (.03 * k, -.05 * k))]; b.T.add(beam(V3(-w / 2, y, z), V3(w / 2, y, z), .11 * k, .034 * k, g, .006, .008), st or b.stuff(GREY), bone='chest'); [taper_(b, V3(x * k, y + .015 * k, z + g.normal(0, .018)), g.uniform(.015, .026) * k, g.uniform(.07, .22) * k, 'chest') for x in np.linspace(-.29, .29, o.get('n', 7)) + g.normal(0, .012, o.get('n', 7))]; [tubes(b, [V3(s * .15 * k, y - .01, z), b.front(s * .13, 1.44) + V3(0, 0, .01), b.q(s * .150, 1.24, .02)], .010 * k, 'cord', 'chest', 5, 3) for s in (-1, 1)]; tubes(b, [V3(0, y, z), b.back(0, 1.48) + V3(0, 0, .02)], .02 * k, b.stuff(GREY), 'chest', 5, 1)
@carry
def b_roots(b, st, o):
    g, k = b.g, b.k
    for i in range(o.get('n', 9)): e = b.back(g.uniform(-.12, .12), g.uniform(1.0, 1.48)); d = unit(V3(g.normal(0, .8), g.uniform(-.3, .9), -1)); l = g.uniform(.25, .5) * k; tubes(b, [e + V3(0, 0, .02), e + d * l * .4, e + d * l * .7 + V3(g.normal(0, .1), -.06, 0) * k, e + d * l * .9 + V3(g.normal(0, .15), -.22, 0) * k, e + d * l * .8 + V3(g.normal(0, .15), -.34, .04) * k], V3(.028, .022, .016, .010, .002) * k, st or 'bark', 'chest', 5, 2)
@carry
def b_hive(b, st, o):
    """Paper, spit and holes; it hums."""
    k, g = b.k, b.g; z = b.back(0, 1.36)[2]; C = Clay(.0085); C.on('chest'); c = V3(0, b.q(0, 1.40, 0)[1], z - .06 * k); C.egg(c, V3(.19, .24, .16) * k, None, .02); C.egg(c + V3(.10, .17, .03) * k, V3(.12, .12, .11) * k, None, .04); C.egg(c + V3(-.11, -.12, .02) * k, V3(.12, .14, .12) * k, None, .04); H = [(c + V3(math.sin(a) * .15 * q, y, -.13 * math.cos(a * .8)) * k, r * k) for a, y, r, q in ((.1, .06, .036, 1), (.8, -.05, .026, 1), (-.7, .02, .028, 1), (-.2, -.13, .030, 1), (.5, .17, .024, 1), (-.9, .15, .020, .9))]; [C.egg(p, r, None, .010, -1) for p, r in H]; v, f = clayed(b, C, st or b.stuff(('husk', (.32, .25, .155), .95)), 620, 'chest', lambda V, N: .009 * np.abs(np.sin(V[:, 1] * 75 + 4 * nz(V, 7, b.seed))) - .004); b.lay(v, f); [b.T.spot(p, r * 1.15, (.05, .026, .014), .95, .8) for p, r in H]; [b.T.spot(p - UP * r * .6, r * .7, (.55, .28, .05), .8, .25, p - UP * (r + g.uniform(.05, .16))) for p, r in H]
@carry
def b_bell(b, st, o): k = b.k; straps(b, 'cord', .04); z = min(b.back(0, y)[2] for y in (1.05, 1.25, 1.45)); bell(b, V3(0, b.q(0, 1.60, 0)[1], z - .20 * k), .20 * k * o.get('size', 1.), .42 * k * o.get('size', 1.), 'chest', st or 'oldbronze', turn((-8, 0, 7))); tubes(b, [V3(0, b.q(0, 1.60, 0)[1] + .02 * k, z - .20 * k), b.q(0, 1.56, -.06)], .018 * k, 'cord', 'chest', 5, 1)
@carry
def b_door(b, st, o): straps(b, 'cord', .035); k = b.k; z = min(b.back(0, y)[2] for y in (.95, 1.15, 1.35, 1.48)) - .035 * k; R = turn((-3, 0, b.g.uniform(-7, 7))); s_door(b, lambda x, y, z_: V3(0, b.q(0, 1.26, 0)[1], z) + R @ (V3(-x, y, -z_) * k), 'chest', st or b.stuff(GREY), o)
@carry
def b_wheel(b, st, o):
    """Broken on it, and got up with it."""
    k = b.k; z = min(b.back(0, y)[2] for y in (1.05, 1.25, 1.45)) - .045 * k; wheel(b, V3(0, b.q(0, 1.36, 0)[1], z), .46 * k * o.get('size', 1.), (0, .12, 1), 'chest', 8, 2, st or 'oak'); [b.T.coil(V3(x * k, b.q(0, 1.36, 0)[1] + y * k, z), unit(V3(y, -x, 0)), .05 * k, 1.6, .010 * k, bone='chest', n=8) for x, y in ((.2, .2), (-.2, .2))]; [b.strap([b.back(s * .09, 1.38), b.q(s * .12, 1.545, 0), b.front(s * .06, 1.36), b.front(-s * .10, 1.18)], .03, 'cord') for s in (-1, 1)]
@carry
def b_corpse(b, st, o):
    """Somebody he will not put down."""
    k = b.k; z = min(b.back(0, y)[2] for y in (1.05, 1.25, 1.45)) - .10 * k; y = b.q(0, 1.42, 0)[1]; st = st or 'shroud'; tl = o.get('tilt', b.g.uniform(-.2, .2)); f = lambda x, u, w: V3(x, y + u + tl * x, z + w) * [1, 1, 1]; P = [f(x * k, u * k, w * k) for x, u, w in ((-.62, -.24, .02), (-.55, -.16, 0), (-.30, .0, -.03), (.0, .06, -.04), (.26, .04, -.03), (.36, .0, .0), (.47, -.05, .02), (.56, -.10, .02))]; m = tube(P, V3(.05, .062, .092, .125, .135, .075, .092, .045) * k, 10, shape=lambda a, i: 1 + .07 * math.sin(a * 3 + i * 1.7)); b.T.add(m, st, bone='chest'); b.lay(m[0], m[1]); [b.T.coil(P[i] * .5 + P[i + 1] * .5, P[i + 1] - P[i], r * k, 1.4, .009 * k, bone='chest', n=9) for i, r in ((1, .080), (2, .112), (4, .110))]; e = P[4]; tubes(b, [e + V3(0, -.08, -.08) * k, e + V3(.03, -.24, -.14) * k, e + V3(.0, -.44, -.12) * k, e + V3(.01, -.53, -.11) * k], V3(.034, .027, .022, .030) * k, b.skin, 'chest', 6, 2); [b.T.spot(p, .09 * k, GORE, .7, .5, p - UP * .12 * k) for p in (P[3], P[6])]; [b.strap([b.back(s * .09, 1.38), b.q(s * .12, 1.545, 0), b.front(s * .06, 1.36), b.front(-s * .10, 1.18)], .03, 'cord') for s in (-1, 1)]
@carry
def b_furnace(b, st, o): straps(b, wide=.05); k = b.k; z = min(b.back(0, y)[2] for y in (1.12, 1.3, 1.45)); c = V3(0, b.q(0, 1.28, 0)[1], z - .15 * k); st = st or 'castiron'; b.T.add((lambda m: (m[0] * k + c, m[1], m[2]))(lathe([(.001, -.24), (.13, -.24), (.158, -.20), (.162, .12), (.12, .20), (.06, .23), (.055, .46), (.075, .48), (.075, .52), (.050, .52), (.045, .40)], 12)), st, bone='chest'); [b.T.add(tube([c + V3(math.sin(a) * .166, y, math.cos(a) * .166) * k for a in np.linspace(0, TAU, 15)], .010 * k, 4, cap=False), 'rust', bone='chest') for y in (-.17, .10)]; g_ = [c + V3(x, y, -.158) * k for x in (-.05, 0, .05) for y in (-.10, .02)]; b.T.add(plate(np.array([(-.085, -.12), (.085, -.12), (.085, .04), (-.085, .04)]) * k, .02 * k, c + V3(0, 0, -.156) * k, (-1, 0, 0), UP), 'cinder', bone='chest'); [b.T.add(tube([c + V3(x, -.13, -.176) * k, c + V3(x, .05, -.176) * k], .008 * k, 4), 'blackiron', bone='chest') for x in (-.06, -.02, .02, .06)]; lights(b, c + V3(0, -.04, -.24) * k, .30, .9); flame(b, c + V3(0, .49, 0) * k, .16 * k, 'chest')
@carry
def b_basket(b, st, o):
    straps(b); k, g = b.k, b.g; z = min(b.back(0, y)[2] for y in (1.12, 1.3, 1.45)); c = V3(0, b.q(0, 1.24, 0)[1], z - .15 * k); st = st or 'bark'; turned(b, [(r * k, y * k) for r, y in ((.001, -.20), (.115, -.20), (.145, -.02), (.172, .17))], st, c, 14, bone='chest'); [b.T.add(tube([c + V3(math.sin(a) * r, y, math.cos(a) * r) * k for a in np.linspace(0, TAU, 15)], .012 * k, 4, cap=False), st, bone='chest') for y, r in ((-.14, .128), (-.05, .144), (.05, .158), (.165, .174))]; w = o.get('holds', 'skulls'); [skullet(b, c + V3(x, .17 + h, z_) * k, (x * 4 + .1, .3, -1), .068 * k, 'chest') for x, z_, h in ((-.075, -.03, 0), (.075, -.04, .01), (.0, .06, .03))] if w == 'skulls' else [b.T.add(lump(g.uniform(.045, .07) * k, g, c + V3(g.uniform(-.1, .1), .16 + g.uniform(0, .05), g.uniform(-.1, .1)) * k, .2, 1), w, bone='chest') for _ in range(9)]
@carry
def b_gravestone(b, st, o): straps(b, 'rust', .035); k = b.k; z = min(b.back(0, y)[2] for y in (1.0, 1.2, 1.4, 1.48)) - .075 * k; y = b.q(0, 1.24, 0)[1]; R = turn((-4, 0, b.g.uniform(-9, 9))); P = [(-.20, -.36), (.20, -.36), (.205, .22), (.17, .33), (.10, .40), (0, .425), (-.10, .40), (-.13, .36), (-.12, .28), (-.205, .20)]; f = lambda x, h, w: V3(0, y, z) + R @ (V3(x, h, w) * k); V = np.array([f(x, h, w) for w in (-.055, .055) for x, h in P] + [f(0, 0, -.060), f(0, 0, .055)]); n = len(P); F = np.array([t for i in range(n) for j in [(i + 1) % n] for t in ((i, j, 2 * n), (n + j, n + i, 2 * n + 1), (j, i, n + i), (j, n + i, n + j))]); c = V.mean(0); a = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); bad = ((V[F].mean(1) - c) * a).sum(1) < 0; F[bad] = F[bad][:, ::-1]; b.T.add((V, F, None), st or 'stone', bone='chest'); [b.T.spot(f(x0, h0, -.058), .014 * k, (.04, .036, .032), .9, .9, f(x1, h1, -.058)) for x0, h0, x1, h1 in ((-.10, .20, .10, .20), (0, .30, 0, .06), (-.12, -.02, .12, -.02), (-.11, -.09, .10, -.09), (-.12, -.16, .06, -.16))]; b.T.spot(f(0, -.3, -.05), .12, (.10, .12, .05), .6, .95)
@carry
def b_skulls(b, st, o):
    """A rack of them, one on each prong."""
    straps(b); k, g = b.k, b.g; e = b.back(0, 1.30) - V3(0, 0, .03); tubes(b, [e - UP * .14 * k, e + V3(0, .55, -.10) * k], .018 * k, 'greypole', 'chest', 5, 1); b.own['skullet'] = st or 'skullbone'
    for y, w in ((.22, .24), (.42, .17)): c = e + V3(0, y, -.02 - y * .15) * k; tubes(b, [c + V3(-w, .03, 0) * k, c, c + V3(w, .03, 0) * k], .013 * k, 'greypole', 'chest', 5, 1); [skullet(b, c + V3(x, .10, 0) * k, (x * 2 + g.normal(0, .3), .0, 1 if g.random() > .4 else -1), .068 * k, 'chest') for x in (-w * .95, 0, w * .95)]
    ring(b, b.q(0, 1.24, -.03), UP, .035 * k, 'hide', 16, bone='chest')


# ------------------------------------------------------------------------------------------------ what grows on them
def region(b, where):
    """From where, looking inwards, one finds that part of him: (a point inside, a way out, which bone) as often as one asks."""
    g, at, q, k = b.g, b.at, b.q, b.k; w = where if where != 'all' else g.choice(['shoulders', 'back', 'arms', 'legs', 'chest'])
    if w == 'head': a, t = g.uniform(0, TAU), g.uniform(.15, 1.2); return b.p(0, .02, 0), V3(math.sin(a) * math.sin(t), math.cos(t), math.cos(a) * math.sin(t)), 'head'
    if w == 'shoulders': s = g.choice([-1, 1]); x = g.uniform(.09, .20); return q(s * x, 1.44, g.uniform(-.05, .02)), unit(V3(s * g.uniform(0, .7), 1, g.uniform(-.55, .25))), 'chest'
    if w == 'back': return q(g.uniform(-.13, .13), g.uniform(1.12, 1.50), 0), unit(V3(g.normal(0, .3), g.uniform(-.1, .6), -1)), 'chest'
    if w == 'chest': return q(g.uniform(-.13, .13), g.uniform(1.20, 1.48), 0), unit(V3(g.normal(0, .35), g.normal(.1, .2), 1)), 'chest'
    if w == 'belly': return q(g.uniform(-.09, .09), g.uniform(1.0, 1.18), 0), unit(V3(g.normal(0, .5), g.normal(0, .2), 1)), 'spine'
    s = g.choice(list(b.arms if w in ('arms', 'hands') else b.legs) or ['L']); A, B, n = ((at['arm' + s], at['fore' + s], 'arm' + s) if g.random() > .5 else (at['fore' + s], at['hand' + s], 'fore' + s)) if w == 'arms' else (at['hand' + s], at['hand' + s] + unit(at['hand' + s] - at['fore' + s]) * .08 * k, 'hand' + s) if w == 'hands' else (at['thigh' + s], at['shin' + s], 'thigh' + s) if g.random() > .5 else (at['shin' + s], at['foot' + s], 'shin' + s); return A + (B - A) * g.uniform(.1, .95), unit(V3(g.normal(0, .5) + side(s) * .4, g.uniform(-.1, 1) if w != 'legs' else .1, g.normal(0, .8))), n
def word(D, n, what):
    """The maker of this name, or all the names there are."""
    if n not in D: raise SystemExit(f'quickbody: {what} knows no "{n}", only: ' + ' '.join(sorted(D)))
    return D[n]
GROW = {}
def grows_(f): GROW[f.__name__[2:]] = f; return f
@grows_
def g_fungus(b, p, n, z, bn, st):
    r = .042 * z * b.g.uniform(.6, 1.3); d = unit(n * .55 + UP * .8); R = towards([0, 1, 0], d); m = lathe([(r * .26, -.6 * r), (r * .22, r * .12), (r * .98, r * .10), (r, r * .22), (r * .62, r * .46), (.001, r * .54)], 8); q = p + n * r * .45; b.T.add((m[0] @ R.T + q, m[1], m[2]), st or b.stuff((.34, .25, .16, .75), 'husk'), bone=bn); b.T.spot(q + d * r * .5, r * .5, (.60, .54, .44), .8, .6); b.T.spot(q - d * r * .1, r * .5, (.05, .035, .03), .7, .9)
@grows_
def g_crystal(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .22, 3)); l = .16 * z * b.g.uniform(.6, 1.3); r = l * .16; st = st or b.own.get('crystal') or b.stuff((.16, .42, .46, .18), 'nail'); b.T.add(tube([p - d * .02, p + d * l * .70, p + d * l], [r * .85, r, r * .05], 5), st, bone=bn); b.T.spot(p + d * l, r * 1.6, (.62, .86, .86), .6, .15)
@grows_
def g_barnacle(b, p, n, z, bn, st): r = .024 * z; R = towards([0, 1, 0], n); m = lathe([(r * 1.1, -r * .3), (r * .72, r * .62), (r * .46, r * .95), (r * .28, r * .60)], 6); b.T.add((m[0] @ R.T + p, m[1], m[2]), st or b.stuff((.50, .47, .40, .85), 'nail'), bone=bn); b.T.spot(p + n * r * .6, r * .34, (.04, .03, .03), .95, .9)
@grows_
def g_thorn(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .25, 3)); l = .11 * z * b.g.uniform(.6, 1.3); tubes(b, [p - d * .012, p + d * l * .5, p + d * l + UP * .02 * z], [.013 * z, .008 * z, .0006], st or 'twig', bn, 4, 1)
@grows_
def g_root(b, p, n, z, bn, st): g = b.g; l = .22 * z * g.uniform(.6, 1.3); s = unit(np.cross(n, UP) + 1e-3) * g.choice([-1, 1]); tubes(b, [p - n * .02, p + n * .03 * z + s * l * .2, p + n * .035 * z + s * l * .55 - UP * l * .2, p + n * .02 * z + s * l * .7 - UP * l * .55, p + n * .035 * z + s * l * .8 - UP * l * .9], np.array([.017, .014, .011, .007, .001]) * z, st or 'bark', bn, 4, 2)
@grows_
def g_candle(b, p, n, z, bn, st):
    if st: b.own['candle'] = st
    taper_(b, p, b.g.uniform(.013, .021) * z, b.g.uniform(.06, .15) * z, bn)
@grows_
def g_nail(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .3, 3)); l = .10 * z * b.g.uniform(.6, 1.3); tubes(b, [p - d * .03, p + d * l], .0055 * z, st or 'rust', bn, 4, 1); b.T.add(tube([p + d * l, p + d * (l + .007 * z)], .013 * z, 5), st or 'rust', bone=bn); b.T.spot(p, .022, GORE, .9, .4, p - UP * .07)
@grows_
def g_feather(b, p, n, z, bn, st): d = unit(n * .5 - UP * .8 + b.g.normal(0, .15, 3)); plume(b.T, p, d, .17 * z * b.g.uniform(.7, 1.2), .026 * z, n=n, bone=bn, stuff=st or 'vane', seg=3)
@grows_
def g_arrow(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .22, 3)); l = .34 * z * b.g.uniform(.7, 1.1); tubes(b, [p - d * .03, p + d * l], .0060, st or 'greypole', bn, 4, 1); x = unit(np.cross(d, UP)); y = np.cross(d, x); [b.T.add(plate(np.array([(0, 0), (.024, .015), (.024, .075), (0, .085)]) * z, .002, p + d * (l - .09 * z), e, d), 'crow', bone=bn) for e in (x, -x, y)]; b.T.spot(p, .028, GORE, .95, .35, p - UP * .16)
@grows_
def g_icicle(b, p, n, z, bn, st): l = .17 * z * b.g.uniform(.5, 1.3); tubes(b, [p, p + n * .012 - UP * l * .5, p + n * .014 - UP * l], [.014 * z, .010 * z, .0008], st or b.stuff((.62, .74, .80, .10), 'nail'), bn, 5, 1)
@grows_
def g_spur(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .2, 3)); l = .17 * z * b.g.uniform(.6, 1.3); u = unit(np.cross(d, b.g.normal(0, 1, 3))); tubes(b, [p - d * .02, p + d * l * .45, p + d * l * .8 + u * l * .12, p + d * l + u * l * .32], np.array([.019, .015, .010, .001]) * z, st or 'oldbone', bn, 5, 2); b.T.spot(p, .036 * z, GORE, .85, .4)
@grows_
def g_moss(b, p, n, z, bn, st): b.T.add(blades(p - n * .006, unit(n * .5 - UP * .7), b.g, 6, .12 * z, .015 * z, open_=.6, droop=.4, r=.03 * z), st or 'weeds', bone=bn); b.T.spot(p, .06 * z, (.075, .095, .035), .8, .95)
@grows_
def g_coral(b, p, n, z, bn, st): twiggy(b, p - n * .012, unit(n + UP * .35), .15 * z * b.g.uniform(.7, 1.3), .016 * z, st if st not in (None, 'coral') else b.stuff((.52, .20, .15, .75), 'nail'), bn, 3, 1)
@grows_
def g_boil(b, p, n, z, bn, st):
    r = .027 * z * b.g.uniform(.6, 1.5); R = towards([0, 1, 0], n); m = lathe([(r * 1.25, -r * .25), (r * 1.02, r * .16), (r * .68, r * .52), (r * .22, r * .72), (.001, r * .72)], 8); b.T.add((m[0] @ R.T + p, m[1], m[2]), st or b.skin, bone=bn); b.T.spot(p + n * r * .7, r * .48, (.60, .50, .20), .9, .22); b.T.spot(p, r * 1.9, (.28, .05, .045), .7, .45)
@grows_
def g_eye(b, p, n, z, bn, st):
    r = .025 * z * b.g.uniform(.75, 1.4); R = towards([0, 1, 0], n); m = lathe([(r * 1.35, -r * .3), (r * 1.18, r * .22), (r * .92, r * .18)], 8); b.T.add((m[0] @ R.T + p, m[1], m[2]), b.skin, bone=bn); b.T.add(lump(r, b.g, p + n * r * .12, .01, 1), st or b.stuff((.80, .74, .60, .12), 'nail'), bone=bn); b.T.spot(p + n * r * 1.1, r * .55, (.36, .16, .02), 1, .12); b.T.spot(p + n * r * 1.12, r * .30, (.008, .008, .008), 1, .08); b.T.spot(p, r * 1.3, (.25, .05, .04), .7, .4)
@grows_
def g_eye(b, p, n, z, bn, st): r = .028 * z * b.g.uniform(.7, 1.3); b.T.add(lump(r, b.g, p + n * r * .35, .01, 1), st or b.stuff((.70, .64, .52, .15), 'nail'), bone=bn); b.T.spot(p + n * r * 1.4, r * .62, (.42, .10, .03), 1, .15); b.T.spot(p + n * r * 1.45, r * .30, (.01, .01, .01), 1, .1); b.T.spot(p, r * 1.5, (.25, .05, .04), .7, .4)
@grows_
def g_tooth(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .2, 3)); tubes(b, [p - d * .01, p + d * .035 * z, p + d * .055 * z], np.array([.011, .010, .002]) * z, st or 'tooth', bn, 4, 1); b.T.spot(p, .022 * z, (.32, .06, .05), .8, .4)
@grows_
def g_shard(b, p, n, z, bn, st): d = unit(n + b.g.normal(0, .3, 3)); x = unit(np.cross(d, b.g.normal(0, 1, 3))); l = .14 * z * b.g.uniform(.6, 1.4); b.T.add(plate(np.array([(-.022, -.02), (.020, -.02), (.026, l * .5 / z), (.004, l / z), (-.014, l * .6 / z)]) * z, .008 * z, p, x, d), st or 'iron', bone=bn); b.T.spot(p, .03, GORE, .9, .4, p - UP * .08)
def grow(b, what, where, n, size=1., st=None):
    """n of them, each as far from the others as can be had. They hang on whatever carries the place they stand on."""
    n = max(1, int(n)); c = []
    for _ in range(n * 7):
        o, d, bn = region(b, where); p, m = b.hit(o, d, .45 * b.k)
        if p is None: continue
        c.append((p, unit(m) if m @ d > 0 else d, bn))
    if not c: return
    P = np.array([x[0] for x in c]); pick = [0]; D = np.linalg.norm(P - P[0], axis=1)
    while len(pick) < min(n, len(c)): i = int(D.argmax()); pick.append(i); D = np.minimum(D, np.linalg.norm(P - P[i], axis=1))
    for i in pick:
        p, m, bn = c[i]; L = [l for l in b.layers if l[2] >= 0 and b.T.P[l[2]].get('W') is not None and 'names' not in b.T.P[l[2]]]
        if L and bn != 'head': k = min(L, key=lambda l: np.linalg.norm(b.T.P[l[2]]['V'] - p, axis=1).min()); q = b.T.P[k[2]]; w = q['W'][np.linalg.norm(q['V'] - p, axis=1).argmin()]; bn = TREE[int(np.argmax(w))] if len(w) == len(TREE) and w.sum() > .5 else bn
        word(GROW, what, 'grows')(b, p, m, size * b.k * b.g.uniform(.8, 1.25), bn, st)


# ------------------------------------------------------------------------------------------------ putting it together
def cover(b):
    """What nobody will ever see is not there: the skin (and the shirt) under what lies over it. A place is hidden when, wherever one looks from it to the sides and down, there is cloth; and what is left of it goes in under the cloth."""
    T = b.T; L = [l for l in b.layers if l[2] >= 0]
    for m, (v, f, i, skin) in enumerate(L):
        up = [l for l in L[m + 1:] if not l[3]]
        if not up or not skin and m > 6: continue
        A = on(*many([(x, y, None) for x, y, *_ in up])[:2]); V = np.asarray(T.P[i]['V'], float); W = T.P[i].get('W'); hid = np.zeros(len(V), bool); free = np.zeros(len(V), bool)
        if W is not None and W.shape[1] == len(TREE): free = W[:, [TREE.index(x) for x in ('handL', 'handR', 'footL', 'footR')]].sum(1) > .15
        E = [unit(V3(math.sin(a), y, math.cos(a))) for y in (.05, -.62) for a in np.linspace(0, TAU, 9)[:-1]]
        for j in np.flatnonzero(~free): hid[j] = sum(A.tree.ray_cast(Vector(V[j]), Vector(e), .62 * b.k)[0] is not None for e in E) >= 15
        if skin and i == b.skin_i:                                         # close under cloth: pressed in, so that no elbow and no rib comes through
            for j in np.flatnonzero(~hid & ~free): c, n = A(V[j]); e = (V[j] - c) @ n; V[j] = c - n * .010 if -.010 < e < .055 * b.k and np.linalg.norm(V[j] - c) < .06 * b.k else V[j]
            T.P[i]['V'] = V
        F = np.asarray(T.P[i]['F']); T.P[i]['F'] = F[~hid[F].all(1)]
def fit(T, limit):
    """Within the weight, whatever was asked for: every part gives the same share, small ones and faces less."""
    from mathutils.kdtree import KDTree
    n = np.array([len(p['F']) for p in T.P]); tot = n.sum()
    if tot <= limit: return
    # of many small and alike every third goes, those that were made last first
    few = {}; [few.setdefault((p['stuff'], len(p['F']), (p.get('bone') or '')[:5]), []).append(i) for i, p in enumerate(T.P) if len(p['F']) <= 90]; loose = [i for L in few.values() if len(L) > 7 for i in L[2::3]][::-1]; small = n[n <= 90].sum()
    while loose and small > limit * .42: i = loose.pop(); small -= n[i]; T.P[i]['F'] = T.P[i]['F'][:0]
    keep = [i for i, p in enumerate(T.P) if len(p['F'])]; T.P[:] = [T.P[i] for i in keep]; n = np.array([len(p['F']) for p in T.P]); tot = n.sum()
    if tot <= limit: return
    big = np.array([a > 90 and 'like' not in p for a, p in zip(n, T.P)]); k = np.array([.45 if p.get('bone') == 'head' or p.get('dear_') else 1. for p in T.P]); need = tot - limit; give = n * big * k * (n > 90); s = min(.8, need / max(1, give.sum()))
    for p, a, g in zip(T.P, n, give):
        t = int(a - g * s)
        if g <= 0 or t >= a: continue
        V, F, U, W = p['V'], p['F'], p['U'], p['W']; u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, F = V[u], mp[F]; v, f = thin(V, F, t); K = KDTree(len(V)); [K.insert(Vector(q), i) for i, q in enumerate(V)]; K.balance(); j = np.array([K.find(Vector(q))[1] for q in v]); p['V'], p['F'] = v, f; p['U'] = None if U is None else U[u][j]; p['W'] = None if W is None else np.asarray(W)[u][j]


def body(name, tall=None, wide=None, deep=1., gaunt=None, bulk=1., belly=0., breast=0., hump=0., lean=None, neck=1., arm=None, leg=1., tilt=None, arms='LR', legs='LR', second=None, swell='', claws=None, feet='bare', head='bare', wears=(), R=None, L=None, back=None, grows=(), skin='corpse', blood=.45, boss=False, extra=None, seed=None, sheet=None, tris=None, drop=.62, hands=None, **recipe):
    """See the top of this file."""
    seed = seed if seed is not None else zlib.crc32(name.encode()) % 9973; r_ = np.random.default_rng(seed + 1); pick = lambda v, a, b_: v if v is not None else r_.uniform(a, b_); tall, wide, gaunt, lean, arm = pick(tall, 1.72, 1.92), pick(wide, .92, 1.08), pick(gaunt, .45, .9), pick(lean, 3, 11), pick(arm, 1.02, 1.14); claws = claws if claws is not None else r_.choice([.004, .004, .012]); L_ = tris or (11500 if boss else 6500)
    if boss and tall < 2.1: tall = 2.3
    T = Thing(name, seed, **{**dict(body=1, out=sheet or (1024 if boss else 768), height=round(tall * 1.04, 3), blood=.12 + .50 * blood, sat=.72, light=1.05, two=0), **recipe}); at = T.at = joints(tall, wide, arm, leg, drop, .55 * math.sin(math.radians(lean)), neck, .02 * hump + .001 * max(0, lean)); k = at['neck'][1] / 1.56
    for s in 'LR': dy = r_.normal(0, .009) * k; [at.__setitem__(x + s, at[x + s] + UP * dy) for x in ('clav', 'arm', 'fore', 'hand')]                     # nobody's shoulders are level
    if hump or lean > 16: at['head'] = at['head'] - UP * (.035 * hump + .0012 * max(0, lean - 10)) * k
    b = Who(T, at, k, 1.65 if boss else 1.); b.q = Frame(at, wide, deep); b.wide, b.deep, b.gaunt, b.bulk, b.belly, b.breast, b.hump, b.neck, b.blood, b.seed, b.arms, b.legs, b.at_arm, b.held, b.swollen, b.skirted, b.shod = wide, deep, gaunt, bulk, belly, breast, hump, neck, blood, seed, arms, legs, arms, [], [], None, ''; b.skin = skin = b.stuff(skin, 'corpse'); b.kk = k; t = tilt if tilt is not None else (max(0, lean) * -.35 + r_.normal(0, 3), r_.normal(0, 5), r_.normal(0, 7)); b.tilt = turn(t).T; names = [n if isinstance(n, str) else n[0] for n in wears]; sw = [x for x in swell.split('+') if x]; b.bursts = ''.join(x[-1] for x in sw if x[:3] == 'arm'); g = b.g
    # the flesh
    def lumps(C, q):
        for x in sw:
            if x[:-1] in ('arm', 'leg', 'shoulder'):
                s = x[-1]; A = [at[n + s] for n in (('arm', 'fore', 'hand') if x[0] in 'as' else ('thigh', 'shin', 'foot'))]; bn = ('arm' + s, 'fore' + s) if x[0] in 'as' else ('thigh' + s, 'shin' + s)
                if x[:-1] == 'shoulder': C.egg(A[0] + V3(0, .05, -.02) * k, V3(.15, .13, .14) * k, None, .04, bone='arm' + s); C.egg(A[0] + V3(-side(s) * .10, .08, -.04) * k, V3(.13, .11, .12) * k, None, .05, bone='chest'); continue
                C.cap(A[0], A[1], .098 * k, .085 * k, .04, bone=bn[0]); C.cap(A[1], A[1] + (A[2] - A[1]) * .92, .090 * k, .078 * k, .04, bone=bn[1]); [C.egg(A[i] + (A[i + 1] - A[i]) * g.uniform(.1, .9) + unit(g.normal(0, 1, 3)) * .065 * k, g.uniform(.035, .062) * k, None, .025, bone=bn[i]) for i in (0, 0, 0, 1, 1, 1)]
            elif x == 'neck': [C.egg(at['neck'] + V3(g.uniform(-.07, .07), g.uniform(-.01, .07), g.uniform(-.02, .06)) * k, g.uniform(.05, .075) * k, None, .03, bone='neck') for _ in range(5)]
            elif x == 'back': [C.egg(b.q(g.uniform(-.12, .12), g.uniform(1.2, 1.5), -.11), g.uniform(.06, .11) * k, None, .04, bone='chest') for _ in range(7)]
            elif x == 'belly': C.egg(b.q(0, 1.05, .13), V3(.19, .19, .17) * k, None, .05, bone='spine'); [C.egg(b.q(g.uniform(-.13, .13), g.uniform(.95, 1.15), .20), g.uniform(.03, .06) * k, None, .025, bone='spine') for _ in range(4)]
        for s in 'LR':
            if s not in arms: a, e = at['arm' + s], at['fore' + s]; C.on('arm' + s); C.cap(a - (e - a) * .1, a + (e - a) * .34, .050 * k, .040 * k, .02); C.egg(a + (e - a) * .40, .026 * k, None, .008, -1)
    hold_ = {'R': R, 'L': L}; grip_ = lambda s: dict(curl=.42, splay=.12, thick=1.12, claw=claws > .006) if not hold_[s] else dict(curl=.22, thick=1.12, splay=.02); shoes = [n for n in names if n in ('boots', 'clogs')]; cell = .0058 if boss else .0062
    q = b.q = man(T, at, wide=wide, deep=deep, gaunt=gaunt, bulk=bulk, belly=belly, breast=breast, hump=hump, tris=b.n(3000), stuff=skin, head=None, hands={s: {**grip_(s), **(hands or {})} for s in 'LR'}, feet=None if shoes or feet == 'none' else dict(toes=1.1), arms=arms, legs=legs, cell=cell * (k if k > 1 else 1), neck=neck * .92, claws=claws, seed=seed, extra=lumps); b.skin_i = next(i for i, p in enumerate(T.P) if p['stuff'] == skin and len(p['F']) > 900); n_ = [i for i in range(len(T.P)) if i != b.skin_i]
    if claws < .006: T.P = [p for i, p in enumerate(T.P) if i == b.skin_i]; b.skin_i = 0                       # nails nobody sees
    b.layers.append((T.P[b.skin_i]['V'], T.P[b.skin_i]['F'], b.skin_i, True)); q.ask, q.stuff, q.b = (lambda p: b.ask(p)), b.stuff, b
    for s in 'LR':
        if s not in arms: a, e = at['arm' + s], at['fore' + s]; c = a + (e - a) * .34; T.spot(c, .06 * k, GORE, 1, .3); T.add(lump(.018 * k, g, c + unit(e - a) * .012 * k, .2, 1), 'obone', bone='arm' + s); [T.spot(c + V3(g.normal(0, .02), 0, g.normal(0, .02)), .02 * k, GORE, .9, .35, c + V3(-side(s) * .05, -.25, g.normal(0, .05)) * k) for _ in range(3)]
    livid(T, at, k, much=.55)
    if second: more_arms(b, second, skin)
    # the head
    H = [(head, {})] if isinstance(head, str) else [(head[0], head[1] if len(head) > 1 else None, head[2] if len(head) > 2 else {})] if isinstance(head, tuple) else list(head); todo = []
    for h in H:
        h = (h, None, {}) if isinstance(h, str) else (*h, {}) if len(h) == 2 and not isinstance(h[1], dict) else (h[0], None, h[1]) if len(h) == 2 else h
        for i, w in enumerate(h[0].split('+')): todo.append((w, h[1] if len(h[0].split('+')) == 1 or i == 0 else None, h[2]))
    if todo[0][0] not in WHO: todo.insert(0, ('gape' if todo[0][0] in ('veil', 'cowl') else 'bare', None, {}))
    put_ = lambda w, st, o: word(WHO, w, 'head')(b, b.stuff(st, skin if w in FACE else HEADSTUFF.get(w, skin)), o); w, st, o = todo[0]; put_(w, st, o); q.p = b.p
    late = [t for t in todo[1:] if t[0] in ('hood', 'cowl', 'veil', 'coral', 'fungus', 'roots')]
    for w, st, o in todo[1:]:
        if (w, st, o) not in late: word(WORN, w, 'head')(b, b.stuff(st, HEADSTUFF.get(w, 'hide')), o)
    # what he has on, from the inside out
    for w in wears:
        w = [w] if isinstance(w, str) else list(w); n = w.pop(0); o = w.pop() if w and isinstance(w[-1], dict) else {}; x = w if len(w) > 1 else w[0] if w else None; word(WEAR, n, 'wears')(b, b.stuff(x, WEARSTUFF.get(n, 'dun')), o)
    for w, st, o in late: word(WORN, w, 'head')(b, b.stuff(st, HEADSTUFF.get(w, 'hide')), o)
    first = len(T.P)
    for w in [back] if isinstance(back, (str, tuple)) else back or []: w = [w] if isinstance(w, str) else list(w); n = w.pop(0); o = w.pop() if w and isinstance(w[-1], dict) else {}; word(BACK, n, 'back')(b, None if not w else b.stuff(w if len(w) > 1 else w[0], 'oak'), o)
    for G_ in grows: G_ = list(G_); st = b.stuff(G_.pop(), 'nail') if len(G_) > 3 and not isinstance(G_[-1], (int, float)) else None; grow(b, *G_, st=st)
    for s in 'RL':
        w = hold_[s]
        if not w: continue
        w = [w] if isinstance(w, str) else list(w); n = w.pop(0); o = w.pop() if w and isinstance(w[-1], dict) else {}; st = b.stuff(w if len(w) > 1 else w[0], 'honed') if w else 'honed'; onfore(b, s, n, st, o) if n in ONARM else held(b, s, lambda: word(HOLD, n, 'a hand')(b, st, o))
    cover(b)
    # blood: where somebody has been hit, and down from there; on the hands; on whatever is over the mouth
    for i in range(int(round(blood * 6))): a = g.normal(0, 1.1); y = g.uniform(1.02, 1.46); p, n = b.hit(q(0, y, 0), (math.sin(a), 0, math.cos(a))); p is not None and [T.spot(p + V3(x, 0, 0) * k, w * k, GORE if i % 2 else DRY, .85, .4, p + V3(x * 1.4, -l, 0) * k) for x, w, l in ((0, g.uniform(.03, .055), .03), (.012, .016, g.uniform(.1, .22)), (-.018, .011, g.uniform(.06, .16)))]
    blood > .3 and [T.spot(at['hand' + s] + unit(at['hand' + s] - at['fore' + s]) * .06 * k, .060 * k, GORE, .55 * blood + .2, .4) for s in arms]
    T.r['points'] = {'head': ('head', at['head'] + V3(0, .08, 0) * k), 'chest': ('chest', at['chest'] + V3(0, .04, .12) * k), 'back': ('chest', at['chest'] + V3(0, .06, -.16) * k)}
    extra and extra(T, at, q); fit(T, L_ - 40)
    for p in T.P:
        if 'far' in p or p['stuff'] in ('flame', 'tooth') or not len(p['F']): continue
        V = p['V'][np.unique(p['F'])]; d = np.sort(np.ptp(V, 0))[::-1] / k; p['far'] = '0' if d[0] < .055 else '01' if d[0] < .11 or d[0] < .30 and d[1] < .035 else '012'
    return T
def more_arms(b, how, skin):
    """Two more, lower down, on bones of their own: hngA1, 2, 3 on his left, hngB1, 2, 3 on his right."""
    T, at, k = b.T, b.at, b.k; more = getattr(T, 'more', None) or {}
    for s, l in (('L', 'A'), ('R', 'B')):
        x = side(s); a = b.q(x * .165, 1.36, -.02); W = {'up': ((.17, .16, .05), (.05, .27, .10)), 'down': ((.17, -.20, .02), (.06, -.22, .16)), 'wide': ((.27, .02, -.02), (.25, .05, .10))}[how]; e = a + V3(x * W[0][0], W[0][1], W[0][2]) * k; h = e + V3(x * W[1][0], W[1][1], W[1][2]) * k; A = {'arm' + s: a, 'fore' + s: e, 'hand' + s: h}; C = Clay(.0062 * max(1, k)); armof(C, A, s, b.gaunt, b.bulk, k * .92); hand(C, A, s, k * .92, curl=.30, splay=.16, claw=1, long=1.1); C.cap(a - V3(x * .06, 0, 0) * k, a, .05 * k, .045 * k, .03, bone='arm' + s); V, F, N = C.skin(lambda V, N: .0016 * nz(V, 16, 3)); v, f = fewer(V, F, b.n(620)); w = C.weights(v); names = [f'hng{l}{i}' for i in (1, 2, 3)]; T.add((v, f, None), skin, W=np.column_stack([w[:, TREE.index(n + s)] for n in ('arm', 'fore', 'hand')]), fine=(V, N)); T.P[-1]['names'] = names; more.update({names[0]: ('chest', tuple(a)), names[1]: (names[0], tuple(e)), names[2]: (names[1], tuple(h))}); d = unit(h - e); T.spot(h + d * .10 * k, .06 * k, (.16, .10, .12), .6, .6); T.spot(a, .05 * k, (.25, .06, .05), .6, .5)
    T.more = more
