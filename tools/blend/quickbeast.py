"""Beasts from a few words. Whatever does not go on two legs: beast(name, kind, ...) gives back the finished Thing for a book, body, bones, paint, levels of detail and all, inside the weight a foe may have (docs/briefs/quick_land.md). How it moves: src/anim/quickbeasts.js, which knows the same bones.

    from quickbeast import beast
    @make
    def v_mire_boar(): return beast('v_mire_boar', 'quad', like='boar', size=1.3, hide='bark', horns='antlers', back='branches', tail='stump', grows=[('fungus', 'back', 9)], blood=.4)

The words (every one of them may be left out; what is left out is chosen by the name, so that two that are told the same are still not twins):
  kind    quad crawler worm flyer ghost rooted roller blob
  like    quad: hound wolf boar stag ram bear bull cat horse rat lizard      crawler: spider crab hand chest altar table      worm: snake eel centipede leech rope chain spine
          flyer: bird bat moth wasp ray book head      ghost: shroud torso rags      rooted: plant mushroom totem pillar pod worm      roller: wheel ball skulls      blob: slime heap bones
  size    how many times as big as it is in life (a hound .72 m at the shoulder, a bull 1.45, a spider .75, a snake 3.4 m long ...)
  hide    fur bald scales bark plates bone coal ice wicker cloth flayed wet stone mud straw slime chitin feather skin iron wood        tone: black soot brown russet grey pale white red green blue ochre violet, or (r, g, b)
  head    'natural', another beast's ('boar'), 'skull', 'boar skull', 'face' (somebody's), 'none' (cut off), 'two', 'maw' (nothing but teeth), 'lantern'; words may stand together: 'two wolf skull'
  horns   antlers ram bull tusks one spikes roots nails candles            ears   prick hang round leaf none        eyes   dark ember cold bile white red blind, or (r, g, b)
  back    whatever grows (below), or saddle coffin shell tombstone cage         tail   whip brush rat tuft stump scorpion club rope bone none
  grows   [(what, where, how many[, how big])]     what: fungus shelf crystal barnacle thorn root candle nail feather arrow icicle spur moss branch eye tooth skull spine plate tuft boil hand rag chain       where: back crest flanks belly head neck legs rump tail all
  dials   (long, leg, bulk times what it is; hump in metres: a boar .06, a bear .15)   quad: long leg bulk gaunt hump neck up sprawl gape      crawler: legs (4 to 10), limb (insect crab arms roots iron), knee, spread, thick      worm: long thick rear, upright=True      flyer: wing (feather skin gauze pages cloth), span, pairs, high
          ghost: arms, tatters, high, thick, robe (its stuff)      rooted: tall, thick, lashes, leaves, petal (a stuff), cap cone capcol (a mushroom's: how wide, how pointed, its stuff)      roller: thick, spokes, blades, what      blob: tall, wide, arms
          flyer besides: deep (how broad its wings are), stripe and ribbon (stuffs)      everybody: headsize
  blood 0 to 1    guardian=True: twice the triangles and a sheet of 1024     stuff names of tools/blend/bake.py or (r, g, b[, roughness, metal]) wherever a stuff is asked for
  extra(T, at, q)  adds whatever has no word: q.places(where, n) finds spots on the skin (point, normal, bone), q.grow(what, where, n), q.stuff((r, g, b)), q.head(x, y, z) a point of the head, q.ask(p) the nearest skin
Directions are the game's: y up, z ahead, x to its left. Metres."""
from flesh import *
import zlib
V3 = lambda *a: np.array(a, float)
TONE = dict(black=(.19, .19, .22), soot=(.40, .37, .36), brown=(1.0, .78, .58), russet=(1.18, .62, .42), grey=(.84, .88, .93), pale=(1.35, 1.28, 1.14), white=(1.85, 1.82, 1.72), red=(.74, .25, .20), green=(.66, .86, .50), blue=(.58, .80, 1.12), ochre=(1.22, .95, .55), violet=(.85, .60, .95))
# hide: (picture or stuff, metres to a tile, tint, roughness, metal), what its surface does (how coarse, how high, how much finer), what grows on it by itself
HIDE = dict(
    fur=(('barr_mt_hide', 1.1, (1.25, 1.12, 1.0), .92, 0), ('hair', 26, .0045, 1.), 'tuft'), bald=(('flesh', .80, (.62, .71, .73), .62, 0), ('skin', 14, .0030, .7), None), skin=(('flesh', .80, (.88, .84, .80), .60, 0), ('skin', 14, .0030, .7), None),
    scales=(('eelskin', .5, (.60, .74, .50), .42, 0), ('scale', 22, .0060, 1.), None), bark=(('stork', .42, (1.05, .92, .78), .92, 0), ('bark', 13, .0130, 1.), 'twig'), plates=(('barr_mt_hide', 1.0, (.70, .62, .58), .85, 0), ('skin', 14, .0030, .7), 'plate'),
    bone=(('skullbone', 1, (.50, .43, .31), .62, 0), ('skin', 30, .0022, .7), None), coal=(('cinder', 1, (1, 1, 1), .85, 0), ('crag', 12, .0110, 1.), None), ice=(('barr_ice', 1, (.42, .55, .66), .20, 0), ('crag', 9, .0130, .4), None), wicker=(('pit', 1, (1, 1, 1), 1., 0), ('skin', 14, .003, .5), 'wicker'),
    cloth=(('linen', .6, (.86, .76, .62), .93, 0), ('fold', 9, .0070, 1.), 'seam'), flayed=(('barr_mt_flayed', .62, (.60, .66, .58), .46, 0), ('sinew', 26, .0050, 1.), None), wet=(('eelskin', .6, (.62, .74, .80), .26, 0), ('skin', 10, .0030, .7), None), stone=(('wetstone', .9, (1.7, 1.7, 1.62), .92, 0), ('crag', 8, .0130, 1.), None),
    mud=(('breadcrust', .7, (.46, .40, .36), .82, 0), ('crag', 10, .0100, 1.), None), straw=(('straw', .7, (.95, .88, .74), .95, 0), ('hair', 22, .0080, 1.), 'straw'), slime=(('slime', 1, (.10, .15, .09), .16, 0), ('skin', 6, .0060, .4), None), chitin=(('boots', .5, (.52, .42, .36), .36, 0), ('crag', 7, .0040, .4), None),
    feather=(('crow', .16, (1, 1, 1), .52, 0), ('hair', 24, .0050, 1.), 'plume'), iron=(('rust', .8, (.82, .78, .74), .62, .5), ('crag', 7, .0030, .5), None), wood=(('beam', 1.1, (.72, .64, .56), .90, 0), ('bark', 16, .0050, 1.), None))
_COL = {'skullbone', 'cinder', 'barr_ice', 'pit', 'slime'}                 # those that are a colour and no picture
EYES = dict(dark=((.020, .018, .020), .12), ember=((1., .36, .05), .5), cold=((.20, .62, 1.), .4), bile=((.86, .92, .20), .4), white=((.66, .64, .56), .22), red=((.46, .025, .018), .25), blind=((.50, .50, .46), .35))
BONEISH = (.46, .39, .27, .58)


def rng(name): return np.random.default_rng(zlib.crc32(name.encode()))
def flat_(P): return np.asarray(P, float).reshape(-1, 3)
def cells(P, f, seed=0):
    """How far each point is from the middle of its scale, and whose scale it is."""
    P = flat_(P) * f; i = np.floor(P).astype(int); best = np.full(len(P), 9.); own = np.zeros(len(P))
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                j = i + [dx, dy, dz]; h = (j[:, 0] * 73856093 ^ j[:, 1] * 19349663 ^ j[:, 2] * 83492791 ^ seed * 7919) & 0xffffff; r = np.column_stack([(h & 255), (h >> 8) & 255, (h >> 16) & 255]) / 255. * .7 + .15; d = np.linalg.norm(j + r - P, axis=1); u = d < best; best[u] = d[u]; own[u] = (h[u] & 1023) / 1023
    return best, own
def fan(p, d, side, l, w, seg=3, droop=0., curl=0., tip=.15, up=None):
    """One flat thing (a leaf, a feather, a page's edge): both sides. side: which way its width goes."""
    p, d = V3(*p), unit(d); s = unit(np.asarray(side, float) - d * np.dot(side, d)); n = unit(np.cross(d, s)) if up is None else unit(up); V, U = [], []
    for i in range(seg + 1): t = i / seg; c = p + d * l * t - UP * droop * l * t * t + n * curl * l * t * t; k = w * (math.sin(math.pi * min(1, .22 + t * .62)) if tip < .9 else 1) * (1 - (1 - tip) * max(0, t - .6) / .4); V += [c - s * k, c + n * w * .12, c + s * k]; U += [(0, l * t), (w, l * t), (2 * w, l * t)]
    F = [f for i in range(seg) for j in range(2) for f in ((i * 3 + j, i * 3 + j + 1, i * 3 + j + 3), (i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3))]; return backed(np.array(V), np.array(F), np.array(U))
def ring(c, X, Y, r, n=8): a = np.arange(n) / n * TAU; return [c + X * math.cos(x) * r + Y * math.sin(x) * r for x in a]
def box(c, s, R=None, bevel=.0):
    """A block with its edges knocked off a little: middle, half sizes."""
    s = V3(*s); b = bevel or min(s) * .16; V = []
    for y, k in ((-1, 1), (-1, 0), (1, 0), (1, 1)): V += [(x * (s[0] - b * k), y * (s[1] - b * (1 - k)), z * (s[2] - b * k)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    F = [f for i in range(3) for j in range(4) for f in ((i * 4 + j, i * 4 + 4 + j, i * 4 + (j + 1) % 4), (i * 4 + (j + 1) % 4, i * 4 + 4 + j, i * 4 + 4 + (j + 1) % 4))] + [(0, 1, 2), (0, 2, 3), (12, 14, 13), (12, 15, 14)]; V = np.array(V); V = V if R is None else V @ np.asarray(R).T; return V + V3(*c), np.array(F), None


# ------------------------------------------------------------------------------------------------ what everybody shares
class Beast_:
    """What extra() gets as q, and what the kinds are built with."""
    def __init__(q, name, kind, like, size, hide, tone, blood, guardian, eyes, dial, seed):
        q.g = np.random.default_rng(seed) if seed is not None else rng(name); q.kind, q.like, q.s, q.dial = kind, like, size, dial; q.kinder = 1.7 if guardian else 1.; q.T = T = Thing(name, int(q.g.integers(1, 9999)), body=1, blood=blood, sat=.74, land=('mud', .10), S=1024 if guardian else 768, web=66, stuffs={}); q.C = None; q.skins = []; q.n = 0
        t = TONE.get(tone, tone) if tone is not None else (1, 1, 1); j = q.g.normal(1, .035, 3); q.tone = V3(*t) * j; h = HIDE[hide]; q.hide = hide; q.grain, q.more = h[1], h[2]; q.st = q.dye(h[0]); q.eye = eyes; q.head_ = None
    def dye(q, h, k=1.): b, m, t, r, me = h; t = V3(*t) * q.tone * k; return q.name_((tuple(np.round(t, 3)), 1, (1, 1, 1), r, me) if b in _COL and b != 'cinder' else (b, m, tuple(np.round(t, 3)) if b != 'cinder' else (1, 1, 1), r, me))
    def name_(q, v): D = q.T.r['stuffs']; k = next((k for k, x in D.items() if x == v), None) or f'q_{len(D)}'; D[k] = v; return k if v[0] != 'cinder' else 'cinder'
    def stuff(q, w):
        """A stuff of bake.py by name, or a colour given on the spot: (r, g, b[, roughness, metal])."""
        return w if isinstance(w, str) else q.name_((tuple(float(x) for x in w[:3]), 1, (1, 1, 1), float(w[3]) if len(w) > 3 else .75, float(w[4]) if len(w) > 4 else 0))
    def d(q, k, lo, hi=None):
        """A dial: as told, or by the name, somewhere between lo and hi."""
        r = q.g.uniform(lo, hi) if hi is not None else lo; v = q.dial.get(k); return r if v is None else v
    def bones(q, at, kin, tips, rig): q.T.at = {b: V3(*p) for b, p in at.items()}; q.T.kin = {b: kin[b] for b in at}; q.T.tips = {b: V3(*p) for b, p in tips.items()}; q.T.rig = rig; q.at = q.T.at; q.names = list(at)
    def ends(q, b): k = next((c for c in q.names if q.T.kin[c] == b), None); return q.at[b], q.T.tips.get(b, q.at[k] if k else q.at[b] + [0, .01, 0])
    def hold(q, C, V, soft):
        """Which bone holds each point: the piece of clay it lies on, shared only with its own neighbours."""
        B = [b for b in q.names if any(x[7] == b and x[6] > 0 for x in C.L)]; D = np.full((len(V), len(B)), 9.)
        for x in C.L:
            if x[6] > 0: j = B.index(x[7]); D[:, j] = np.minimum(D[:, j], C.far(x, V))
        def up(b):
            b = q.T.kin[b]
            while b and b not in B: b = q.T.kin[b]
            return b
        near = np.array([[a == b or up(a) == b or up(b) == a for b in B] for a in B]); W = np.exp(-(D - D.min(1, keepdims=True)) / soft) * near[D.argmin(1)]; W[W < .05] = 0; W /= W.sum(1, keepdims=True); out = np.zeros((len(V), len(q.names))); out[:, [q.names.index(b) for b in B]] = W; return out
    def surface(q, V, N, W, how=None, seed=1):
        """How the hide lies: (what shows in the outline, what only the light sees), metres outwards."""
        w, f, amp, fine = how or q.grain; s = max(q.s, .3) ** .5; f = f / s; amp = amp * s; b = W.argmax(1); dirs = np.array([unit(e - a) if np.linalg.norm(e - a) > 1e-4 else UP for a, e in (q.ends(x) for x in q.names)]); d = dirs[b]; along = (V * d).sum(1, keepdims=True) * d; P = V - along * .84
        if w == 'hair': a = nz(P, f, seed, 2) * amp; b = nz(V - along * .90, f * 3.2, seed + 1, 2) * amp * .9
        elif w == 'scale': r, o = cells(V, f, seed); a = (.45 - r) * amp * .8; b = (np.clip(.62 - r, 0, 1) ** .6 * 1.9 + (o - .5) * .5) * amp
        elif w == 'bark': r = np.abs(nz(P, f, seed, 2)); a = (.35 - r) * amp * 1.3 + nz(V, f * .35, seed + 3, 2) * amp * .6; b = -np.abs(nz(P, f * 2.3, seed + 4, 2)) * amp * .9
        elif w == 'crag': r, o = cells(V, f * .8, seed); a = (o - .5) * amp + (.4 - r) * amp * .8; b = nz(V, f * 5, seed + 2, 2) * amp * .30 - np.clip(r - .55, 0, 1) * amp * 2
        elif w == 'fold': a = nz(P, f, seed, 2) * amp; b = nz(P, f * 3, seed + 1, 2) * amp * .7
        elif w == 'sinew': a = nz(P, f * .5, seed, 2) * amp * .8; b = -np.abs(nz(P, f * 1.6, seed + 1, 2)) * amp
        else: a = nz(V, f, seed, 2) * amp; b = nz(V, f * 4, seed + 1, 2) * amp * .55
        return a, b * fine
    def skin(q, C, tris, stuff=None, keep=None, soft=None, how=None, tag='body'):
        """The clay becomes a skin that hangs on its bones; what it is made of shows in the outline and, finer, in the light."""
        V, F, N = C.skin(); s = soft or .020 * q.s; W = q.hold(C, V, s); a, b = q.surface(V, N, W, how, len(q.skins) + int(q.g.integers(1, 99))); V = V + N * a[:, None]; N = normals(V, F); n = normals(V + N * b[:, None], F); k = None if keep is None else np.clip(sum(W[:, q.names.index(x)] * v for x, v in keep.items() if x in q.names), 0, 1); v, f = fewer(V, F, int(tris * q.kinder), k); q.T.add((v, f, None), stuff or q.st, bone='*', fine=(V, n)); P = q.T.P[-1]; P['W'] = q.hold(C, v, s)
        o = dict(V=V, F=F, N=N, W=W, part=P, ask=on(v, f), tag=tag); q.skins.append(o); q.main = q.skins[0]; q.ask = q.main['ask']; return o
    def sheet(q, m, stuff, P, L, smooth_=True):
        """A long thing on a row of bones: P their places along it (metres of m's second picture number), L the names."""
        y = m[2][:, 1]; W = np.zeros((len(y), len(q.names))); j = np.clip(np.searchsorted(P, y) - 1, 0, len(P) - 2); t = np.clip((y - np.asarray(P)[j]) / np.maximum(np.diff(P)[j], 1e-6), 0, 1); t = sst(.15, .85, t) if smooth_ else (t > .5).astype(float); idx = [q.names.index(b) for b in L]
        for i in range(len(y)): W[i, idx[min(j[i], len(idx) - 1)]] += 1 - t[i]; W[i, idx[min(j[i] + 1, len(idx) - 1)]] += t[i]          # P may have one place more than there are bones: the tip
        q.T.add(m, stuff, bone='*', W=W); return q.T.P[-1]
    def bone_at(q, p, o=None): o = o or q.main; i = int(np.argmin(np.linalg.norm(o['V'] - p, axis=1))); return q.names[int(o['W'][i].argmax())]
    LIMB = re_ = None
    def places(q, where='back', n=6, apart=1.):
        """Spots on the skin, well apart: (point, the way the skin looks, bone)."""
        o = q.main; V, N = o['V'], o['N']; b = np.array(q.names)[o['W'].argmax(1)]; leg = np.array([x[:3] in ('arm', 'for', 'han', 'paw', 'thi', 'shi', 'hoc', 'foo', 'leg') for x in b]); hd = np.array([x[:3] in ('hea', 'jaw', 'ear', 'eye') for x in b]); tl = np.array([x[:4] == 'tail' for x in b]); nk = np.array([x[:4] == 'neck' for x in b]); tr = ~leg & ~hd & ~tl
        K = dict(back=tr & ~nk & (N[:, 1] > .45), crest=tr & (N[:, 1] > .6), flanks=tr & (np.abs(N[:, 0]) > .55) & (N[:, 1] > -.3), belly=tr & (N[:, 1] < -.4), head=hd & (N[:, 1] > .2), neck=nk & (N[:, 1] > -.2), legs=leg, rump=np.array([x in ('hips', 'thighL', 'thighR') for x in b]) & (N[:, 1] > .1), tail=tl, all=~hd | (N[:, 1] > 0))
        i = np.flatnonzero(K.get(where, K['all'])); i = i if len(i) else np.arange(len(V)); out = []; 
        if where == 'crest':
            z = V[i, 2]; zs = np.linspace(np.quantile(z, .03), np.quantile(z, .97), n)
            for x in zs: j = i[np.argmin(np.abs(V[i, 2] - x) + np.abs(V[i, 0]) * 1.6 - V[i, 1] * .25)]; out.append((V[j], N[j], b[j]))
            return out
        for _ in range(n):
            c = i[q.g.integers(0, len(i), 24)]; far_ = np.min([np.linalg.norm(V[c] - p, axis=1) for p, *_ in out], 0) if out else np.ones(len(c)); j = c[int(np.argmax(far_ * q.g.uniform(1 - .5 * apart, 1, len(c))))]; out.append((V[j], N[j], b[j]))
        return out
    def grow(q, what, where='back', n=6, k=1.):
        """Lets something grow. k: how big."""
        g, T = q.g, q.T; f = GROWS[what]; i0 = len(T.P); P = where if isinstance(where, list) else q.places(where, n)
        for i, (p, d, b) in enumerate(P): f(q, p - d * .004 * q.s, unit(d), b, k * q.s * g.uniform(.72, 1.25), i)
        return i0
    def pack(q):
        """What is of one stuff and on one bone becomes one part: a mouth full of teeth is not thirty things to paint."""
        plain = lambda o: o if isinstance(o, (str, bool, int)) or o is None else {k: plain(v) for k, v in o.items()} if isinstance(o, dict) else tuple(plain(v) for v in o) if isinstance(o, (tuple, list, np.ndarray)) else float(o)
        q.T.r.update(plain(q.T.r)); out, by = [], {}; tall = np.ptp(np.concatenate([p['V'] for p in q.T.P]), axis=0).max()
        for p in q.T.P:
            if p['fine'] is None and p['W'] is None and not p.get('far') and p['stuff'] not in ('cinder', 'flame'): z = np.sort(np.ptp(p['V'], axis=0))[1:].sum() / 2 / tall; p['far'] = '0' if z < .030 else '01' if z < .070 else '012'          # what a phone does not see from the game's camera it does not draw
            if p['fine'] is not None or p['W'] is not None or 'like' in p: out.append(p); continue
            k = (p['stuff'], p['bone'], p['U'] is None, p.get('far'))
            if k in by: a = by[k]; a['F'] = np.vstack([a['F'], np.asarray(p['F']) + len(a['V'])]); a['V'] = np.vstack([a['V'], p['V']]); a['U'] = None if k[2] else np.vstack([a['U'], p['U']])
            else: by[k] = p = dict(p); out.append(p)
        q.T.P = out
    def spatter(q, blood):
        """Old blood where it would be: round the mouth and on what it strikes with."""
        if blood <= 0: return
        for b in ('head', 'jaw', 'pawL', 'pawR', 'handL', 'handR'):
            if b in q.at: a, e = q.ends(b); q.T.spot(a * .2 + e * .8, .055 * q.s ** .5 * (.6 + blood), (.19, .018, .014), min(.9, blood * 1.5), .35)


# ------------------------------------------------------------------------------------------------ what grows on them: f(q, p, d, bone, k, i)
def _bent(q, p, d, l, r, n=4, wild=.35, sides=4, up=0., stuff='twig', bone=None, r1=.0015):
    P = [p]; e = d
    for i in range(n): e = unit(e + q.g.normal(0, wild, 3) + UP * up); P.append(P[-1] + e * l / n)
    q.T.add(tube(P, np.linspace(r, r1, n + 1), sides), stuff, bone=bone); return P, e
def g_fungus(q, p, d, b, k, i):
    """A cap on a stalk, two or three together."""
    c1, c2 = q.stuff((.40, .26, .16, .55)), q.stuff((.58, .50, .38, .8))
    for j in range(1 + i % 3): e = unit(d + UP * .5 + q.g.normal(0, .35, 3)); h = k * q.g.uniform(.05, .11); r = h * q.g.uniform(.55, .9); o = p + np.cross(e, q.g.normal(size=3)) * .03 * k * (j > 0); q.T.add(tube([o - e * .01 * k, o + e * h * .6, o + e * h], [r * .26, r * .2, r * .22], 5), c2, bone=b); R = towards(UP, e); m = lathe([(r * .25, -.30 * r), (r, -.12 * r), (r * .92, .14 * r), (r * .5, .42 * r), (.001, .5 * r)], 7); q.T.add((m[0] @ R.T + o + e * h, m[1], None), c1, bone=b)
def g_shelf(q, p, d, b, k, i):
    """Bracket fungus: half plates that stand out of it, one over the other."""
    c1, c2 = q.stuff((.34, .20, .11, .7)), q.stuff((.62, .53, .38, .85)); h = unit(d * [1, .15, 1] + [0, .02, 0]); s = np.cross(UP, h)
    for j in range(2 + i % 2):
        r = k * .085 * q.g.uniform(.7, 1.2) * (1 - .18 * j); o = p + UP * j * .045 * k; a = np.linspace(-1.5, 1.5, 7); rim = [o + h * math.cos(x) * r * 1.1 + s * math.sin(x) * r * 1.25 + UP * .008 * k for x in a]; V = np.array([o + UP * .03 * k, *rim, o - UP * .018 * k, *[x - UP * .012 * k for x in rim]]); F = [(0, j_ + 2, j_ + 1) for j_ in range(6)]; G = [(8, j_ + 9, j_ + 10) for j_ in range(6)] + [f for j_ in range(6) for f in ((j_ + 1, j_ + 2, j_ + 9), (j_ + 2, j_ + 10, j_ + 9))]; q.T.add((V, fix_(V, np.array(F), UP), None), c1, bone=b); q.T.add((V, fix_(V, np.array(G), None, o), None), c2, bone=b)
def fix_(V, F, up=None, c=None):
    """Turns triangles so that they look up, or away from c."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); w = n @ up if up is not None else (n * (V[F].mean(1) - c)).sum(1); return np.where((w < 0)[:, None], F[:, ::-1], F)
def g_crystal(q, p, d, b, k, i):
    c = q.stuff(q.dial.get('crystal') or (.30, .46, .58, .14))
    for j in range(2 + i % 3): e = unit(d + q.g.normal(0, .38 if j else .12, 3)); l = k * q.g.uniform(.09, .20) * (1 if j else 1.4); r = l * .20; q.T.add(tube([p - e * .02 * k, p + e * l * .72, p + e * l], [r, r * .92, .001], 5, twist=0), c, bone=b)
def g_barnacle(q, p, d, b, k, i):
    c = q.stuff((.46, .44, .38, .9)); R = towards(UP, d)
    for j in range(4): r = k * q.g.uniform(.014, .034); o = p + R @ V3(*(q.g.normal(0, .035, 2) * k), 0)[[0, 2, 1]]; m = lathe([(r * 1.2, -.004 * k), (r * .62, r * .9), (r * .42, r * .85), (.001, r * .35)], 6); q.T.add((m[0] @ R.T + o, m[1], None), c, bone=b)
def g_thorn(q, p, d, b, k, i): l = k * q.g.uniform(.09, .20); e = unit(d + [0, .1, -.35]); q.T.add(tube([p - d * .01, p + e * l * .5, p + e * l + V3(0, .02, -.05) * k], [.016 * k, .010 * k, .001], 4), q.stuff((.14, .10, .08, .6)), bone=b)
def g_root(q, p, d, b, k, i):
    s = unit(np.cross(d, q.g.normal(size=3))); P = [p]
    for j in range(5): x = P[-1] + s * .075 * k; c, n = q.ask(x); P.append(np.array(c) + np.array(n) * .010 * k); s = unit(s + q.g.normal(0, .35, 3))
    q.T.add(tube(P, np.linspace(.022, .006, 6) * k, 5), 'stork', bone=b)
def g_candle(q, p, d, b, k, i): e = unit(d * .4 + UP); h = k * q.g.uniform(.06, .15); r = .019 * k; q.T.add(tube([p - e * .015, p + e * h * .5, p + e * h], [r * 1.5, r, r * .9], 6), q.stuff((.56, .50, .36, .45)), bone=b); q.T.add(tube([p + e * h, p + e * (h + .022 * k), p + e * (h + .055 * k)], [.004 * k, .010 * k, .001], 5), q.stuff((1., .62, .18, .5)), bone=b); q.lit = True
def g_nail(q, p, d, b, k, i): e = unit(d + q.g.normal(0, .3, 3)); l = k * q.g.uniform(.08, .17); q.T.add(tube([p - e * .02, p + e * l], .0085 * k, 4), 'rust', bone=b); q.T.add(tube([p + e * l, p + e * (l + .010 * k)], .020 * k, 5), 'rust', bone=b)
def g_feather(q, p, d, b, k, i): e = unit(d * .55 + V3(0, .1, -1) + q.g.normal(0, .25, 3)); q.T.add(fan(p, e, np.cross(e, d), k * q.g.uniform(.14, .28), .026 * k, 3, .15), q.name_(('crow', .2, tuple(np.round(q.tone * .9, 3)), .5, 0)), bone=b)
def g_arrow(q, p, d, b, k, i):
    e = unit(d + q.g.normal(0, .35, 3) + UP * .2); l = k * q.g.uniform(.26, .42); q.T.add(tube([p - e * .05, p + e * l], .0085 * k, 4), 'grey', bone=b)
    for j in range(3): a = j / 3 * TAU; s = unit(np.cross(e, [.3, 1, .2])); s = s * math.cos(a) + np.cross(e, s) * math.sin(a); q.T.add(backed(np.array([p + e * l * .98, p + e * l * .98 + s * .030 * k, p + e * l * .74 + s * .026 * k, p + e * l * .70]), np.array([(0, 1, 2), (0, 2, 3)])), 'barr_rk_vane', bone=b)
def g_icicle(q, p, d, b, k, i): l = k * q.g.uniform(.10, .26); e = unit(d * .25 - UP) if d[1] < .4 else unit(d + q.g.normal(0, .2, 3)); q.T.add(tube([p + d * .004, p + e * l * .5, p + e * l], [.022 * k, .013 * k, .001], 5), 'barr_ice', bone=b)
def g_spur(q, p, d, b, k, i): l = k * q.g.uniform(.08, .19); e = unit(d + [0, 0, -.3]); q.T.add(tube([p - d * .01, p + e * l * .55, p + e * l + V3(0, .1, -.12) * l], [.021 * k, .014 * k, .002], 5), q.stuff(BONEISH), bone=b)
def g_moss(q, p, d, b, k, i): q.T.spot(p, .085 * k, (.105, .135, .045), .9, .97); q.T.add(blades(p, d * .3 - UP * (d[1] < .5), q.g, 7, .10 * k, .009 * k, open_=.55, droop=.6, r=.035 * k, seg=2), q.stuff((.13, .17, .06, .97)), bone=b)
def g_branch(q, p, d, b, k, i):
    e = unit(d + UP * .35 + V3(0, 0, -.3) + q.g.normal(0, .25, 3)); P, e = _bent(q, p - e * .02, e, k * q.g.uniform(.24, .46), .021 * k, 4, .30, 5, .08, 'stork', b, .004)
    for j in (1, 2, 3): _bent(q, P[j], unit(P[j] - P[j - 1] + q.g.normal(0, .8, 3)), k * q.g.uniform(.09, .20), .010 * k, 2, .35, 3, .10, 'stork', b)
def g_eye(q, p, d, b, k, i): r = k * q.g.uniform(.022, .040); q.T.add(lump(r, q.g, p + d * r * .25, 0, 1), 'eyeball', bone=b); q.T.add(lump(r * .42, q.g, p + unit(d + [0, 0, .3]) * r * .95 + d * r * .2, 0, 1), 'black', bone=b); q.T.spot(p, r * 1.7, (.20, .030, .025), .8, .35)
def g_tooth(q, p, d, b, k, i): l = k * q.g.uniform(.05, .10); e = unit(d + q.g.normal(0, .25, 3)); q.T.add(tube([p - e * .01, p + e * l * .5, p + e * l], [.013 * k, .011 * k, .002], 4), 'oldtooth', bone=b)
def g_skull(q, p, d, b, k, i): r = .062 * k; R = towards(V3(0, 0, 1), unit(d + V3(0, .1, .2))); c = p + d * r * .6; s = q.stuff(BONEISH); f = lambda x, y, z: c + R @ V3(x, y, z) * r; q.T.add((np.vstack([(lambda m: m[0])(lump((r * .82, r * .95, r * 1.05), q.g, 0, .05, 1))]) @ R.T + c, lump(1, q.g, sub=1)[1], None), s, bone=b); q.T.add(box(f(0, -.75, .55), (r * .42, r * .36, r * .36), R), s, bone=b); [q.T.add(lump(r * .27, q.g, f(x * .38, -.05, .88), 0, 1), 'black', bone=b) for x in (-1, 1)]; q.T.add(lump((r * .12, r * .2, r * .12), q.g, f(0, -.42, .95), 0, 1), 'black', bone=b)
def g_spine(q, p, d, b, k, i): l = k * .16 * (.7 + .5 * math.sin(1 + i * 1.7) ** 2); e = unit(d + [0, 0, -.45]); q.T.add(tube([p - d * .02, p + e * l * .6, p + e * l], [.024 * k, .013 * k, .001], 4, flat=.55), q.stuff(BONEISH if q.hide != 'bark' else (.20, .15, .10)), bone=b)
def g_plate(q, p, d, b, k, i):
    """A plate of iron laid over the hide and nailed down."""
    e = unit(V3(0, 0, 1) - d * d[2]); s = np.cross(d, e); w, l = .10 * k, .13 * k; V = []
    for y in (-1, -.35, .35, 1):
        for x in (-1, 0, 1): c, n = q.ask(p + s * x * w + e * y * l); V.append(np.array(c) + np.array(n) * (.016 + .012 * (y < -.5)) * k)
    V = np.array(V); F = grid(None, 2, 3); F = fix_(V, F, d); q.T.add(backed(V, F), q.dial.get('plate') and q.stuff(q.dial['plate']) or 'barr_tr_plate', bone=b); [q.T.add(lump(.011 * k, q.g, V[j] + d * .004 * k, 0, 1), 'rust', bone=b) for j in (0, 2, 9, 11)]
def g_tuft(q, p, d, b, k, i): q.T.add(blades(p, unit(d * .55 + V3(0, .1, -1)), q.g, 6, .15 * k, .019 * k, open_=.24, droop=.35, r=.030 * k, seg=1, curl=.1), q.dye(('barr_mt_hide', 1.1, (.95, .85, .76), .95, 0)), bone=b)
def g_boil(q, p, d, b, k, i): r = k * q.g.uniform(.020, .046); q.T.add(lump((r, r, r), q.g, p, .1, 1), q.stuff((.46, .22, .15, .32)), bone=b); q.T.spot(p, r * 1.6, (.30, .06, .045), .7, .35)
def g_hand(q, p, d, b, k, i):
    """Somebody's hand, held out of it."""
    e = unit(d + q.g.normal(0, .3, 3)); w = p + e * .17 * k; s = unit(np.cross(e, q.g.normal(size=3))); st = q.stuff((.36, .30, .25, .65)); q.T.add(tube([p - e * .04 * k, p + e * .10 * k, w], [.036 * k, .026 * k, .024 * k], 6), st, bone=b); q.T.add(lump((.036 * k,) * 3, q.g, w + e * .03 * k, .05, 1), st, bone=b)
    for j in range(5): x = (j - 2) * .5; a = unit(e + s * x * .7); n = np.cross(e, s); q.T.add(tube([w + e * .03 * k + s * x * .03 * k, w + a * .085 * k, w + a * .115 * k + n * .025 * k, w + a * .12 * k + n * .055 * k], [.0115 * k, .010 * k, .008 * k, .005 * k], 4), st, bone=b)
def g_rag(q, p, d, b, k, i): l = k * q.g.uniform(.16, .34); m = fan(p + d * .006, unit(d * .5 - UP * .4 + V3(0, 0, -.4)), np.cross(d, UP) + q.g.normal(0, .2, 3), l, .06 * k, 4, .7, 0, .5); q.T.add(m, q.stuff(q.dial.get('rag') or 'burlap'), bone=b)
def g_chain(q, p, d, b, k, i):
    o = p + d * .02 * k; R = [.026 * k, .010 * k]
    for j in range(4): c = o - UP * j * .042 * k; x = V3(1, 0, 0) if j % 2 else V3(0, 0, 1); P = [c + x * math.cos(a) * R[0] * .6 + UP * math.sin(a) * R[0] for a in np.linspace(0, TAU, 6)]; q.T.add(tube(P, .0065 * k, 4, cap=False), 'rust', bone=b)
GROWS = {k[2:]: v for k, v in list(globals().items()) if k.startswith('g_')}


# ------------------------------------------------------------------------------------------------ heads
# w, h: the skull; mw, mh: the muzzle; ml: how long it is, of the whole head; drop: how far the nose hangs under the brow; jaw: how heavy; brow; eye: beside, above, ahead, how big; fang: length of the big teeth; teeth: how many each side
HEADS = dict(
    hound=dict(w=.20, h=.20, mw=.105, mh=.090, ml=.95, drop=.05, jaw=.060, brow=.7, eye=(.135, .085, .38, .036), nose='pad', fang=.10, teeth=5, ears='hang', ear=.40), wolf=dict(w=.23, h=.21, mw=.105, mh=.090, ml=1.0, drop=.05, jaw=.062, brow=1., eye=(.135, .090, .40, .034), nose='pad', fang=.13, teeth=5, ears='prick', ear=.36),
    boar=dict(w=.21, h=.25, mw=.115, mh=.115, ml=1.10, drop=.20, jaw=.075, brow=1., eye=(.155, .095, .36, .028), nose='disc', fang=.08, teeth=4, ears='leaf', ear=.34, tusk=.34), stag=dict(w=.17, h=.18, mw=.085, mh=.085, ml=1.05, drop=.12, jaw=.045, brow=.7, eye=(.140, .070, .36, .038), nose='pad', fang=0, teeth=3, ears='leaf', ear=.44),
    ram=dict(w=.19, h=.21, mw=.095, mh=.105, ml=.95, drop=.22, jaw=.050, brow=1., eye=(.150, .080, .34, .036), nose='pad', fang=0, teeth=3, ears='leaf', ear=.34), bear=dict(w=.27, h=.26, mw=.125, mh=.110, ml=.92, drop=.08, jaw=.075, brow=.8, eye=(.125, .105, .42, .026), nose='pad', fang=.14, teeth=4, ears='round', ear=.20),
    bull=dict(w=.24, h=.24, mw=.135, mh=.135, ml=.98, drop=.20, jaw=.075, brow=1.2, eye=(.180, .090, .32, .034), nose='wide', fang=0, teeth=4, ears='leaf', ear=.34), cat=dict(w=.27, h=.26, mw=.115, mh=.090, ml=.72, drop=.05, jaw=.065, brow=.8, eye=(.125, .070, .42, .046), nose='pad', fang=.15, teeth=4, ears='prick', ear=.34),
    horse=dict(w=.155, h=.19, mw=.090, mh=.105, ml=1.12, drop=.16, jaw=.060, brow=.8, eye=(.135, .085, .32, .034), nose='wide', fang=0, teeth=5, ears='leaf', ear=.26), rat=dict(w=.20, h=.20, mw=.080, mh=.075, ml=1.0, drop=.07, jaw=.040, brow=.4, eye=(.130, .080, .44, .038), nose='pad', fang=.16, teeth=2, ears='round', ear=.36),
    lizard=dict(w=.21, h=.15, mw=.130, mh=.070, ml=1.0, drop=.03, jaw=.060, brow=1.2, eye=(.150, .085, .38, .038), nose='slit', fang=.06, teeth=8, ears='none', ear=0), snake=dict(w=.23, h=.14, mw=.140, mh=.075, ml=.90, drop=.03, jaw=.060, brow=1.1, eye=(.155, .070, .46, .034), nose='slit', fang=.24, teeth=2, ears='none', ear=0),
    eel=dict(w=.17, h=.18, mw=.110, mh=.090, ml=1.05, drop=.02, jaw=.070, brow=.3, eye=(.120, .080, .52, .030), nose='slit', fang=.08, teeth=9, ears='none', ear=0), bird=dict(w=.24, h=.25, mw=.070, mh=.080, ml=.55, drop=.05, jaw=.045, brow=.9, eye=(.180, .050, .34, .055), nose='beak', fang=0, teeth=0, ears='none', ear=0), bat=dict(w=.27, h=.27, mw=.115, mh=.085, ml=.66, drop=.04, jaw=.055, brow=.7, eye=(.120, .080, .40, .034), nose='leaf', fang=.16, teeth=4, ears='prick', ear=.62))


def head_(q, C, c, d, h, who='hound', skull=False, gape=.3, bone='head', jaw='jaw', up=UP, sock=1.):
    """A beast's head in clay: c where it sits on the neck, d which way its nose points, h how long it is. Gives back p(x, y, z): a place on it, 0 the neck, 1 the nose."""
    s = HEADS[who]; D = unit(d); X = unit(np.cross(up, D)); U = np.cross(D, X); M = np.array([X, U, D]); c = V3(*c); p = lambda x, y, z: c + (X * x + U * y + D * z) * h; E = lambda a, r, k=.03, op=1, b=bone: C.egg(p(*a), np.array(r, float) * h, M, k * h, op, b); P = lambda a, b_, r0, r1, k=.03, op=1, b=bone, flat=None: C.cap(p(*a), p(*b_), r0 * h, r1 * h, k * h, op, b, flat)
    w, H, mw, mh, dr = s['w'], s['h'], s['mw'], s['mh'], s['drop']; l = .30 + .62 * s['ml']; ex, ey, ez, es = s['eye']; th = .8 if skull else 1.
    E((0, .03, .20), (w * .95, H * .82, .26)); E((0, .03, .02), (w * .60, H * .62, .16), .08); P((0, .0, .34), (0, -dr, l - mw * .6), mw * 1.35 * th, mw * th, .07, flat=(U, min(1, mh / mw))); P((0, H * .52, .28), (0, -dr + mh * .55, l - mw * .7), .055 * th, .040, .05)
    for x in (-1, 1):
        P((x * w * .40, H * .55, .38), (x * w * .92, H * .36, .30), .040 * s['brow'], .034 * s['brow'], .03); E((x * w * .72, -.04, .24), (.085, .105 if not skull else .06, .14), .04)
        if skull: P((x * w * .95, -.02, .10), (x * mw * 1.3, -.05, .50), .024, .030, .02); E((x * w * .78, .05, .12), (.05, .09, .10), .03, -1); E((x * mw * 1.35, -.02, .56), (.05, .06, .12), .03, -1)
        E((x * (ex + .02), ey, ez), (es * (2.1 if skull else 1.35) * sock,) * 3, .015, -1)
    if s['nose'] == 'disc': P((0, -dr - .005, l - .03), (0, -dr - .015, l + .02), mw * 1.10, mw * 1.16, .02, flat=(U, .9)); [E((x * .045, -dr - .01, l + .045), (.024, .032, .05), .01, -1) for x in (-1, 1)]
    elif s['nose'] == 'wide': E((0, -dr, l - .05), (mw * 1.22, mh * 1.0, .10), .04); [E((x * mw * .62, -dr + .03, l + .02), (.024, .032, .06), .012, -1) for x in (-1, 1)]
    elif s['nose'] == 'leaf': E((0, .02, l - .04), (.05, .10, .03), .02)
    elif s['nose'] == 'pad' and not skull: E((0, -dr + mh * .55, l), (mw * .42, mh * .42, .045), .015)
    if skull: E((0, -dr + mh * .45, l - .02), (mw * .55, mh * .75, .13), .02, -1)
    if s['nose'] == 'beak': P((0, .02, .40), (0, -.02, .78), .080, .052, .02, flat=(X, .75)); P((0, -.02, .78), (0, -.13, 1.02), .052, .010, .02, flat=(X, .75))
    a = math.radians(6 + 30 * gape); y0 = -.09; z0 = .22; L = l - z0 - (.05 if who != 'boar' else .10); J = lambda x, z, y=0.: (x, y0 - math.sin(a) * z - dr * z * .95 + y * math.cos(a), z0 + math.cos(a) * z + y * math.sin(a)); jw = s['jaw']; b = s['nose'] == 'beak'
    if jaw:
        E((0, y0 - .02 - math.sin(a) * L * .55 - dr * .45 + mh * .30, z0 + L * .62), (mw * 1.5, max(.018, .105 * gape + .010), L * .62), .012, -1)          # the gap between the jaws
        for x in (-1, 1): P(J(x * w * .55, 0, -.02), J(x * mw * .55, L * .82, -.03), jw * .85, jw * .75, .03, 1, jaw)
        P(J(0, L * .45, -.045), J(0, L * (.92 if not b else 1.0), -.03), jw * .95, jw * (.80 if not b else .25), .04, 1, jaw)
    p.J, p.L, p.s, p.h, p.M, p.l, p.who, p.jaw, p.bone, p.gape = J, L, s, h, M, l, who, jaw, bone, gape; return p
def face_up(q, p, skull=False, fangs=1., glow=None, stuff='oldtooth', tongue=True):
    """What is set into a head: eyes, teeth, a nose, a tongue."""
    T, s, h, g = q.T, p.s, p.h, q.g; X, U, D = p.M; ex, ey, ez, es = s['eye']; w = q.eye; col, ro = EYES[w] if isinstance(w, str) and w in EYES else (w, .3) if not isinstance(w, str) else EYES['dark']; st = q.stuff((*col, ro)); hot = w in ('ember', 'cold', 'bile')
    if w != 'none':
        for x in (-1, 1): T.add(lump(es * h * (1.15 if not skull else .9), g, p(x * (ex - .004), ey, ez + .004), 0, 1), st, bone=p.bone); T.spot(p(x * ex, ey, ez), es * h * 2.4, (.05, .035, .030), .8, .5)
        if hot: T.r['glow'] = (col, .40, 1.3)
    mw, mh, dr, l = s['mw'], s['mh'], s['drop'], p.l; T.spot(p(0, -.09, .42), .12 * h, (.060, .014, .012), .95, .25, p(0, -dr * .8 - mh * .75, l - .16)); long = 1.35 if skull else 1.
    if s['nose'] in ('pad', 'disc', 'wide') and not skull: T.spot(p(0, -dr + mh * .3, l + .02), mw * h * (.8 if s['nose'] == 'pad' else 1.2), (.040, .030, .030) if s['nose'] == 'pad' else (.22, .12, .10), .85, .25)
    if s['nose'] == 'beak': bk = q.stuff((.085, .080, .075, .4)); T.spot(p(0, .0, .55), .09 * h, (.075, .070, .066), .95, .35, p(0, -.10, 1.0)); p.jaw and T.spot(p(*p.J(0, p.L * .5, -.03)), .07 * h, (.075, .070, .066), .95, .35, p(*p.J(0, p.L, -.03)))
    if p.jaw is None: return
    n = s['teeth']; tooth = lambda a, d, k, b: T.add(tube([a - unit(d) * k * .18, a + d * .5 + D * k * .05, a + d], [k * .20, k * .15, k * .02], 4), stuff, bone=b)
    for x in (-1, 1):
        for i in range(n):
            t = .34 + .52 * i / max(n - 1, 1); z = .30 + (l - .36) * t; big = s['fang'] and i == n - 1; k = (s['fang'] * fangs if big else .050) * h * g.uniform(.8, 1.15) * long; wd = mw * (1.12 - .30 * t); tooth(p(x * wd * .80, -dr * t - mh * .72, z), -U * k + X * x * k * .12, k, p.bone)
            if p.jaw and not (big and n == 1): t2 = min(.95, t * 1.05); k2 = k * (.75 if big else .9); tooth(p(*p.J(x * mw * (.78 - .18 * t2), p.L * t2 * .92, s['jaw'] * .5)), U * k2 + X * x * k2 * .15, k2, p.jaw)
    if n >= 3 or s['nose'] == 'wide': [tooth(p(x * mw * .22, -dr - mh * .70, l - .06), -U * .045 * h * long, .045 * h * long, p.bone) for x in (-1, 1)]
    if tongue and not skull and s['nose'] != 'beak' and p.gape > .15: P = [p(*p.J(0, p.L * t, y)) for t, y in ((.25, .02), (.6, .035), (.9, .04), (1.02, -.01))]; T.add(tube(P, np.array([.045, .05, .042, .012]) * h * (mw / .10), 6, flat=.42), q.stuff((.17, .042, .040, .28)), bone=p.jaw)
def ears_(q, p, kind, size, stuff=None):
    if kind == 'none' or not size: return
    T, h = q.T, p.h; X, U, D = p.M; st = stuff or q.st; w, H = p.s['w'], p.s['h']
    for x, Q_ in ((1, 'L'), (-1, 'R')):
        b = 'ear' + Q_ if 'ear' + Q_ in q.at and p.bone == 'head' else p.bone; a = p(x * w * .62, H * .62, .14); torn = q.g.uniform(.7, 1.05); l = size * h * torn
        d = {'prick': U + X * x * .42 - D * .12, 'hang': X * x * .85 - U * .35 - D * .1, 'round': U * .8 + X * x * .6, 'leaf': X * x * 1. + U * .25 - D * .25}[kind]; d = unit(d); f = unit(D * .9 + X * x * .35 - d * np.dot(d, D * .9 + X * x * .35)); s = np.cross(d, f); sag = {'hang': -.85, 'leaf': -.25}.get(kind, 0)
        ks = {'prick': (.30, .36, .24, .02), 'hang': (.24, .40, .44, .22), 'round': (.34, .52, .46, .18), 'leaf': (.18, .34, .28, .03)}[kind]; V = []
        for i, k in enumerate(ks): t = i / 3 * 1.; c = a + d * l * t + UP * sag * l * t * t; V += [c - s * k * l * .5 - f * .02 * l, c - f * (.10 * l if i < 3 else .02 * l), c + s * k * l * .5 - f * .02 * l]
        V = np.array(V); F = grid(None, 2, 3); q.T.add(backed(V, F), st, bone=b); q.T.spot(a + d * l * .45 + f * .01, .16 * l, (.16, .075, .065), .5, .5)
def horns_(q, p, kind, k=1.):
    T, h, g = q.T, p.h, q.g; X, U, D = p.M; w, H = p.s['w'], p.s['h']; hn = q.stuff(q.dial.get('horn') or (.20, .165, .125, .45)); b = p.bone
    for x in (1, -1):
        a = p(x * w * .42, H * .74, .16); o = X * x
        if kind == 'antlers':
            k_ = k * h * g.uniform(.94, 1.06); P = spline([a - U * .03 * h, a + (U * .30 + o * .25 - D * .22) * k_, a + (U * .72 + o * .62 - D * .40) * k_, a + (U * 1.20 + o * .72 - D * .18) * k_, a + (U * 1.52 + o * .56 + D * .12) * k_], 3); T.add(tube(P, np.linspace(.050, .012, len(P)) * h, 5), hn, bone=b)
            for i, l, e in ((2, .34, U * .5 + D * .95 + o * .1), (5, .38, U * .8 + D * .7 + o * .35), (8, .34, U * .9 + o * .6 - D * .3), (10, .26, U + D * .4 - o * .2)): i = min(i, len(P) - 2); e = unit(e + g.normal(0, .12, 3)); l *= g.uniform(.75, 1.15) * k_; T.add(tube([P[i], P[i] + e * l * .5 + U * .03 * h, P[i] + e * l + U * l * .22], [.030 * h, .022 * h, .003], 4), hn, bone=b)
        elif kind == 'ram': t = np.linspace(0, 1, 15); f = t * 5.4; r = (.34 - .17 * t) * h * k; c = a + o * .05 * h - D * .10 * h - U * .20 * h; P = [c + U * math.cos(y) * z - D * math.sin(y) * z * 1.05 + o * (.06 + .30 * u) * h * k for y, z, u in zip(f, r, t)]; T.add(tube(P, (.105 - .090 * t) * h * k * (1 + .10 * np.sin(np.arange(15) * 2.6)), 7), hn, bone=b)
        elif kind == 'bull': P = spline([a - o * .03 * h - U * .04 * h, a + (o * .36 + U * .02) * h * k, a + (o * .66 + U * .22 + D * .10) * h * k, a + (o * .70 + U * .60 + D * .24) * h * k], 3); T.add(tube(P, np.linspace(.082, .006, len(P)) * h * k ** .5, 7), hn, bone=b)
        elif kind == 'spikes':
            for j in range(3): c = p(x * w * (.30 + .28 * j), H * (.84 - .24 * j), .10 + .05 * j); e = unit(U * (1 - .35 * j) + o * (.3 + .4 * j) - D * .55); T.add(tube([c - e * .03 * h, c + e * .22 * h * k, c + e * .44 * h * k * (1 - .2 * j)], [.045 * h, .028 * h, .002], 5), hn, bone=b)
        elif kind == 'roots': [_bent(q, p(x * w * g.uniform(.1, .7), H * .72, g.uniform(.05, .28)), unit(U + o * g.uniform(.1, .9) - D * g.uniform(-.2, .7)), h * k * g.uniform(.5, .95), .034 * h, 5, .42, 4, .1, 'stork', b, .004) for _ in range(3)]
        if kind in ('nails', 'candles'): q.grow(kind[:-1], [(p(x * w * a_, H * (.80 - .3 * a_), z), unit(U + o * a_), b) for a_, z in ((.15, .10), (.5, .18), (.75, .06), (.25, .28))], k=1.0 * k * h / .30 / q.s ** .5)
        t0 = p.s.get('tusk', 0) if kind != 'tusks' else .42 * k
        if t0: m = p.s['mw']; c = p(*p.J(x * m * .75, p.L * .80, .02)) if p.jaw else p(x * m, -.1, p.l - .12); T.add(tube(spline([c - U * .03 * h, c + (o * .30 + U * .25 + D * .10) * t0 * h, c + (o * .42 + U * .72 - D * .02) * t0 * h, c + (o * .30 + U * 1.05 - D * .20) * t0 * h], 2), np.linspace(.040, .004, 7) * h, 5), 'oldtooth', bone=p.jaw or b)
    if kind == 'one': a = p(0, H * .72, .30); T.add(tube([a - U * .04 * h, a + (U * .45 + D * .28) * h * k, a + (U * .95 + D * .52) * h * k], [.060 * h, .036 * h, .003], 6), hn, bone=b)
def words(head, own):
    """'two boar skull' -> (whose, skull, how many, what else)."""
    w = str(head or 'natural').split(); who = next((x for x in w if x in HEADS), own); return who, 'skull' in w, 2 if 'two' in w else 1, next((x for x in w if x in ('face', 'none', 'maw', 'lantern')), None)
def anyhead(q, C, c, d, h, head, own, horns=None, ears=None, gape=None, two=None):
    """Sets the head a beast was promised on its neck. two: (c, d) of the second one. Those of clay go into C, a bare skull is a piece of its own."""
    who, sk, n, odd = words(head, own); T, g = q.T, q.g; gape = q.d('gape', .22, .50) if gape is None else gape; todo = []
    for i, (c, d, b, j) in enumerate(((c, d, 'head', 'jaw'), (*(two or (c, d)), 'head2', 'jaw2'))[:2 if two is not None else 1]):
        D = unit(d); X = unit(np.cross(UP, D)); U = np.cross(D, X)
        if odd == 'none': C.cap(c - D * .10 * h, c + D * .10 * h, h * .20, h * .19, .03, bone=b); todo.append(('none', None, c, D, b, h)); continue
        if odd == 'lantern': todo.append(('lantern', None, c, D, b, h)); continue
        if odd == 'maw':
            P = lambda a, r, z: c + (X * math.cos(a) * r + U * math.sin(a) * r + D * z) * h
            C.cap(c - D * .05 * h, c + D * .30 * h, h * .22, h * .30, .03, bone=b); [C.cap(P(a, .30, .28), P(a, .36, .52), h * .10, h * .07, .03, bone=b) for a in np.arange(9) / 9 * TAU]; C.cap(c + D * .12 * h, c + D * .80 * h, h * .13, h * .32, .03, op=-1, bone=b); todo.append(('maw', P, c, D, b, h)); continue
        if odd == 'face': p = face(C, c + D * h * .30, h * 3.2 * .82, np.array([X, U, D]), mouth=1.4 * (.5 + gape), nose=float(g.uniform(.5, 1)), eyes=1., gaunt=float(g.uniform(.4, .9)), ears=(1, 1), bone=b); todo.append(('face', p, c, D, b, h, 1.4 * (.5 + gape))); continue
        K = Clay(max(.006, h / 58)) if sk else C; p = head_(q, K, c, d, h, who, sk, gape, b, j); todo.append(('skull' if sk else 'beast', p, c, D, b, h, K))
    def finish():
        for k, p, c, D, b, h, *r in todo:
            X = unit(np.cross(UP, D)); U = np.cross(D, X)
            if k == 'none': st = q.stuff((.24, .035, .030, .30)); m = lathe([(h * .185, 0), (h * .15, h * .03), (h * .06, h * .012), (.001, h * .05)], 9); T.add((m[0] @ towards(UP, D).T + c + D * h * .22, m[1], None), st, bone=b); T.add(tube([c + D * h * .1, c + D * h * .42], [h * .055, h * .050], 6), q.stuff(BONEISH), bone=b); T.spot(c + D * h * .2, h * .35, (.20, .022, .018), .95, .3); [T.add(tube([c + D * h * .2 + (X * math.cos(a) + U * math.sin(a)) * h * .14, c + D * h * .34 + (X * math.cos(a) + U * math.sin(a)) * h * .19 - UP * h * .06, c + D * h * .36 + (X * math.cos(a) + U * math.sin(a)) * h * .2 - UP * h * .22], [h * .022, h * .018, .002], 4), st, bone=b) for a in (.3, 2., 3.6, 5.1)]
            elif k == 'maw':
                for row, (r, z, l, m_) in enumerate(((.34, .50, .20, 14), (.24, .36, .13, 11))): [T.add(tube([p(a, r, z), p(a, r * .72, z + .02 + l * .4), p(a, r * .55, z + l * .5)], [.032 * h, .022 * h, .003], 4), 'oldtooth', bone=b) for a in (np.arange(m_) + row * .5) / m_ * TAU]
                T.spot(c + D * .34 * h, .30 * h, (.10, .012, .012), .98, .22, c + D * .2 * h); [T.spot(p(a, .42, .52), .05 * h, (.26, .06, .05), .8, .3) for a in np.arange(9) / 9 * TAU]
            elif k == 'face':
                teeth(T, p, h * 3.2 * .82 / 1., r[0], bone=b, n=7, gone_=.2) ; st = q.stuff((*EYES[q.eye][0], .2) if isinstance(q.eye, str) and q.eye != 'dark' else 'eyeball'); [T.add(lump(.0148 * h * 2.62, g, p(x * .030, -.002, .070), 0, 1), st, bone=b) for x in (-1, 1)]; [T.spot(p(x * .032, .002, .080), .022 * h * 2.62, (.10, .035, .035), .75, .4) for x in (-1, 1)]; T.spot(p(0, -.075, .075), .030 * h * 2.62, (.10, .012, .012), .9, .3)
                if g.uniform() < .8:
                    for i in range(20): a = g.uniform(-2.2, 2.2) + math.pi; e = g.uniform(.2, 1.2); o = p(math.sin(a) * math.cos(e) * .074, .022 + math.sin(e) * .078, math.cos(a) * math.cos(e) * .090 - .012); T.add(fan(o, unit(o - p(0, .0, .0)) * .4 - UP * .6 - D * .5, X, h * g.uniform(.35, .75), h * .035, 3, .3), 'black', bone=b)
            elif k == 'lantern':
                ir = 'blackiron'; o = c + D * h * .42 - UP * h * .10; T.add(tube([c - D * .05 * h, c + D * h * .18 + UP * .16 * h, c + D * h * .42 + UP * .22 * h], .035 * h, 5), ir, bone=b)
                for y, r in ((-.24, .20), (.20, .16)): T.add(put(lathe([(.001, -.03 * h), (r * h, -.03 * h), (r * h, .02 * h), (.001, .05 * h)], 8), o + UP * y * h), ir, bone=b)
                [T.add(tube([o + V3(math.cos(a), 0, math.sin(a)) * .185 * h - UP * .24 * h, o + V3(math.cos(a), 0, math.sin(a)) * .155 * h + UP * .20 * h], .014 * h, 4), ir, bone=b) for a in np.arange(6) / 6 * TAU]; f = q.stuff((1., .50, .12, .5)); T.add(tube([o - UP * .20 * h, o - UP * .04 * h, o + UP * .16 * h], [.07 * h, .11 * h, .01], 7), f, bone=b); T.r['glow'] = ((1., .50, .12), .40, 1.5); T.add(tube([o + UP * .24 * h, o + UP * .34 * h], [.05 * h, .02 * h], 6), ir, bone=b)
            else:
                if k == 'skull': o = q.skin(r[0], 900, q.stuff(BONEISH), soft=.012 * q.s, how=('skin', 30, .0018, .8), tag='skull'); q.skins.pop() if len(q.skins) > 1 else None
                face_up(q, p, k == 'skull'); ears_(q, p, ears if ears is not None else p.s['ears'] if k == 'beast' else 'none', p.s['ear'] or .35)
            if k in ('skull', 'beast', 'face'):
                pp = p
                if k == 'face': pp = lambda x, y, z: c + (X * x + U * y + D * (z + .12)) * h; pp.s, pp.h, pp.M, pp.bone, pp.jaw, pp.l = HEADS['bear'], h, np.array([X, U, D]), b, None, .9
                if horns or pp.s.get('tusk'): horns_(q, pp, horns or '')
                if q.head_ is None: q.head_ = pp; T.r['points'] = {'mouth': (b, tuple(c + D * h * (.8 if k != 'face' else .55) - U * h * .15))}
            elif q.head_ is None: q.head_ = (lambda x, y, z: c + (X * x + U * y + D * z) * h); T.r['points'] = {'mouth': (b, tuple(c + D * h * .5))}
        q.head = q.head_
    return finish, who


# ------------------------------------------------------------------------------------------------ on four legs
# tall: at the shoulder (metres); all else in shares of that: long: shoulder to hip; leg: how much of its height is leg; wide: half its chest; tuck: how far the belly is drawn up; rump: how high its hips are; neck, up (degrees); head: how long; bow: how far the nose hangs (degrees); thick: of its legs; sprawl: how far they stand out
LIKE = dict(
    hound=dict(tall=.74, long=.82, leg=.60, wide=.150, tuck=.55, rump=.97, neck=.36, up=36, head=.40, bow=14, thick=.052, foot='paw', tail='whip', tl=.80, hump=0), wolf=dict(tall=.86, long=.84, leg=.57, wide=.170, tuck=.35, rump=.95, neck=.34, up=22, head=.42, bow=12, thick=.058, foot='paw', tail='brush', tl=.62, hump=.05),
    boar=dict(tall=.86, long=.92, leg=.42, wide=.240, tuck=.12, rump=.86, neck=.20, up=-6, head=.52, bow=24, thick=.062, foot='cloven', tail='tuft', tl=.34, hump=.06), stag=dict(tall=1.22, long=.80, leg=.63, wide=.145, tuck=.38, rump=.98, neck=.50, up=52, head=.34, bow=26, thick=.036, foot='cloven', tail='stump', tl=.12, hump=0),
    ram=dict(tall=.84, long=.84, leg=.50, wide=.215, tuck=.10, rump=.97, neck=.32, up=34, head=.36, bow=28, thick=.044, foot='cloven', tail='stump', tl=.18, hump=0), bear=dict(tall=1.14, long=.94, leg=.47, wide=.245, tuck=.06, rump=.90, neck=.28, up=4, head=.40, bow=16, thick=.090, foot='pad', tail='stump', tl=.08, hump=.06),
    bull=dict(tall=1.38, long=.98, leg=.46, wide=.215, tuck=.12, rump=.90, neck=.30, up=8, head=.40, bow=34, thick=.062, foot='cloven', tail='tuft', tl=.66, hump=.07), cat=dict(tall=.70, long=.92, leg=.55, wide=.140, tuck=.34, rump=.98, neck=.28, up=26, head=.32, bow=10, thick=.056, foot='paw', tail='whip', tl=1.0, hump=0),
    horse=dict(tall=1.50, long=.90, leg=.60, wide=.155, tuck=.22, rump=.98, neck=.56, up=48, head=.42, bow=36, thick=.044, foot='hoof', tail='brush', tl=.60, hump=.03), rat=dict(tall=.52, long=1.12, leg=.36, wide=.240, tuck=.04, rump=1.06, neck=.24, up=0, head=.56, bow=10, thick=.052, foot='claw', tail='rat', tl=1.6, hump=.05),
    lizard=dict(tall=.52, long=1.45, leg=.48, wide=.280, tuck=.05, rump=.94, neck=.36, up=6, head=.62, bow=4, thick=.082, foot='claw', tail='rat', tl=2.1, hump=0, sprawl=1.))


def quad(q, hide, head, horns, back, tail, ears, tris):
    g = q.g; like = q.like or 'wolf'; L = dict(LIKE[like]); T = q.T; H = L['tall'] * q.s; j = lambda a=.05: g.uniform(1 - a, 1 + a); D = q.dial
    long, leg = L['long'] * D.get('long', j(.06)), L['leg'] * D.get('leg', j(.05)); bulk = D.get('bulk', j(.08)); gaunt = q.d('gaunt', .15, .55); wide = L['wide'] * bulk; hump = D.get('hump', L['hump'] * j(.3)); tuck = np.clip(L['tuck'] + (gaunt - .35) * .5, 0, .9); rump = L['rump']; neck = L['neck'] * D.get('neck', j(.08)); upn = math.radians(D.get('up', L['up'] + g.uniform(-5, 5))); hl = L['head'] * j(.06) * D.get('headsize', 1.); sp = D.get('sprawl', L.get('sprawl', 0)); th = L['thick'] * (D.get('thick') or bulk ** .7); skel = hide == 'bone'
    zs, zh = long * .5, -long * .5; P = lambda x, y, z: V3(x, y, z) * H; low = leg * .93; deep = (1 - low) / 2; yc = 1 - deep; yh = rump - deep * .72
    nb = V3(0, yc + deep * .42, zs + .02); nd = V3(0, math.sin(upn), math.cos(upn)); n2 = nb + nd * neck * .55; hb = nb + nd * neck + V3(0, .012, 0); bow = math.radians(L['bow'] + D.get('bow', 0)); hd = V3(0, -math.sin(bow), math.cos(bow))
    at = dict(hips=P(0, yh, zh), spine=P(0, yh + .02, zh + long * .26), spine2=P(0, yc + deep * .15, zh + long * .54), chest=P(0, yc + deep * .18, zh + long * .80), neck=P(*nb), neck2=P(*n2), head=P(*hb)); kin = {b: a for a, b in zip([None, 'hips', 'spine', 'spine2', 'chest', 'neck', 'neck2'], at)}; two = words(head, like)[2] == 2; odd = words(head, like)[3]; tips = {'head': P(*(hb + hd * hl))}
    at['jaw'] = P(*(hb + hd * hl * .22 - V3(0, .09 * hl, 0))); kin['jaw'] = 'head'; tips['jaw'] = P(*(hb + hd * hl * .85 - V3(0, .25 * hl, 0)))
    if two: yaw = math.radians(27); hdL = V3(math.sin(yaw), hd[1], hd[2] * math.cos(yaw)); hdR = hdL * [-1, 1, 1]; at['head'] = P(*(hb + [.085 * hl * 2, 0, 0])); at['head2'] = P(*(hb - [.085 * hl * 2, 0, 0])); kin['head2'] = 'neck2'; tips['head2'] = at['head2'] + hdR * hl * H; at['jaw2'] = at['head2'] + hdR * hl * .22 * H - UP * .09 * hl * H; kin['jaw2'] = 'head2'; tips['jaw2'] = at['jaw2'] + hdR * hl * .6 * H; at['jaw'] = at['head'] + hdL * hl * .22 * H - UP * .09 * hl * H; tips['head'] = at['head'] + hdL * hl * H; tips['jaw'] = at['jaw'] + hdL * hl * .6 * H
    lx = wide * .80 + .010; so = sp * .34; ft = .055 if L['foot'] in ('paw', 'pad', 'claw') else .035
    for s, Q_ in ((1, 'L'), (-1, 'R')):
        F_ = dict(clav=(wide * .45, yc + deep * .30, zs - .10), arm=(lx * .92, yc - deep * .28, zs + .03), fore=(lx * 1.06 + so, leg * .90 if not sp else yc - deep * .10, zs - .09), hand=(lx * .98 + so * 1.06, leg * .40, zs - .035 + sp * .04), paw=(lx * .98 + so * 1.10, ft, zs - .01 + sp * .07)); B_ = dict(thigh=(lx * .72, yh - deep * .12, zh + .02), shin=(lx * 1.10 + so * 1.02, leg * .88 if not sp else yh - deep * .02, zh + .11), hock=(lx * .98 + so * 1.02, leg * .46, zh - .10 + sp * .03), foot=(lx * .98 + so * 1.08, ft, zh - .055 + sp * .06))
        for D_, first in ((F_, 'chest'), (B_, 'hips')):
            pr = first
            for b, x in D_.items(): at[b + Q_] = P(x[0] * s, x[1], x[2]); kin[b + Q_] = pr; pr = b + Q_
        tips['paw' + Q_] = at['paw' + Q_] + P(0, -ft * .8, .105 + .05 * sp); tips['foot' + Q_] = at['foot' + Q_] + P(0, -ft * .8, .105 + .05 * sp)
        e = at['head'] + P(s * .13 * hl, .16 * hl, .12 * hl); at['ear' + Q_] = e; kin['ear' + Q_] = 'head'; tips['ear' + Q_] = e + P(s * .12 * hl, .3 * hl, 0)
    tk = tail or L['tail']; tl = {'stump': .14, 'none': .06, 'scorpion': 1.1, 'club': 1.0, 'rope': .9, 'bone': 1.0, 'rat': 1.5, 'whip': .85, 'brush': .62, 'tuft': .66}.get(tk, .6) if tail else L['tl']; nt = 2 if tl < .25 else 3 if tl < .5 else 5; t0 = V3(0, yh + deep * .42, zh - .12); tb = [t0]; dr = V3(0, -.25, -1) if tk not in ('scorpion',) else V3(0, .55, -1)
    for i in range(nt): tb.append(tb[-1] + unit(dr) * tl / nt); dr = dr + (V3(0, -.42 + (.30 if tl > 1.2 else 0) * i, .06) if tk != 'scorpion' else V3(0, .55, .55 * i))
    for i, t in enumerate(tb): t[1] = max(t[1], .07)
    for i in range(nt): at[f'tail{i + 1}'] = P(*tb[i]); kin[f'tail{i + 1}'] = f'tail{i}' if i else 'hips'
    tips[f'tail{nt}'] = P(*tb[-1]); q.bones(at, kin, tips, 'quad'); at = q.at
    # ---- the body in clay
    C = q.C = Clay(max(.006, H * (long + neck + hl) / 190)); X = V3(1, 0, 0); k_ = lambda x: x * H; e = lambda c, r, k, b, op=1, R=None: C.egg(P(*c), V3(*r) * H, R, k * H, op, b); c_ = lambda a, b, r0, r1, k, bn, op=1, flat=None: C.cap(P(*a), P(*b), r0 * H, r1 * H, k * H, op, bn, flat); f = .62 if skel else 1.
    if skel:                                                                 # nothing on it any more
        S = [V3(0, yh + deep * .30, zh - .08), V3(0, yh + deep * .42, zh + long * .28), V3(0, yc + deep * .62, zh + long * .56), V3(0, yc + deep * .72, zh + long * .84), nb, n2, hb]; B = ['hips', 'spine', 'spine2', 'chest', 'neck', 'neck2']
        for i in range(6): c_(S[i], S[i + 1], .036, .034, .01, B[i]); [(lambda p, u: (e(p, (.052, .034, .024), .01, B[i]), c_(p, p + V3(0, (.13 if i in (2, 3) else .075) * (1 + hump * 3), -.05), .017, .007, .01, B[i])))(S[i] + (S[i + 1] - S[i]) * t, 0) for t in (.12, .45, .78)]
        for i in range(8):
            t = i / 7; z = zh + long * (.36 + .56 * t); y = np.interp(z, [s_[2] for s_ in S[:5]], [s_[1] for s_ in S[:5]]); w = wide * (1.05 - .55 * abs(t - .45) ** 1.2); dn = deep * (1.35 + .45 * t); bn = 'spine2' if t < .45 else 'chest'
            for s in (-1, 1): C.path([P(0, y, z), P(s * w * .85, y - deep * .10, z - .02), P(s * w * 1.12, y - dn * .50, z - .035), P(s * w * .72, y - dn * .95, z + .005), P(s * .02, y - dn, z + .03 if t > .3 else z)][:5 if t > .3 else 4], [.015 * H, .017 * H, .013 * H], .006 * H, 1, bn, None, 2)
        c_((0, yc - deep * .82, zs - .20), (0, yc - deep * .60, zs + .06), .024, .030, .01, 'chest'); e((0, yh + .02, zh), (wide * .85, .05, .10), .03, 'hips'); [c_((s * wide * .5, yh + .06, zh + .06), (s * wide * .62, yh - .06, zh - .10), .040, .034, .02, 'hips') for s in (-1, 1)]
    else:
        e((0, yc + .005, zh + long * .80), (wide * 1.0, deep * 1.02, long * .30), .06, 'chest'); e((0, yc - deep * .10, zh + long * .56), (wide * 1.02, deep * (.98 - .12 * tuck), long * .28), .06, 'spine2'); e((0, (yh + yc) / 2 - deep * (.02 - tuck * .28), zh + long * .28), (wide * (.96 - .22 * tuck), deep * (.92 - .42 * tuck), long * .28), .07, 'spine'); e((0, yh + deep * .02, zh), (wide * .92, deep * .84, long * .19 + .04), .07, 'hips')
        if hump: e((0, 1 - deep * .42, zs - .15), (wide * .66, deep * .5 + hump, long * .34), .12, 'chest')
        c_((0, yc + deep * .10, zs - .06), n2, deep * .70, deep * .40 + .02, .08, 'neck', 1, (X, .80)); c_(n2, hb, deep * .40 + .02, max(.075, hl * .19), .05, 'neck2', 1, (X, .86)); c_((0, yc - deep * .35, zs - .02), nb + nd * neck * .5 - V3(0, .06, 0), deep * .42, deep * .25, .08, 'neck')
        if gaunt > .28:                                                      # what it has not eaten: ribs, hollow flanks, a backbone
            for i in range(7):
                z = zh + long * (.46 + .068 * i); a = (gaunt - .15) * .030
                for s in (-1, 1): C.path([P(s * wide * .55, yc + deep * .62, z), P(s * wide * (.98 - .04 * (6 - i) * .5), yc + deep * .05, z - .025), P(s * wide * .80, yc - deep * .58, z + .01)], [(.012 + a) * H] * 2, .012 * H, 1, 'spine2' if i < 3 else 'chest', None, 2)
            [e((s * wide * (1.05 - .1 * tuck), yh - deep * .10, zh + long * .30), (wide * .34, deep * .40, long * .13), .06, 'spine', -1) for s in (-1, 1)]; [e((0, 1 - deep * .02 + (rump - 1) * (1 - t) + (.02 if t > .6 else 0) * hump, zh + long * t), (.022, .020, .026), .015, 'spine' if t < .4 else 'spine2') for t in np.linspace(.1, .7, 8) if gaunt > .4]
    knob = lambda b, r, k=.02, o=(0, 0, 0): C.egg(at[b] + V3(*o) * H, r * H, None, k * H, 1, b)
    for s, Q_ in ((1, 'L'), (-1, 'R')):
        A = lambda b: at[b + Q_] / H; m = th * f
        def seg(a, b, r0, r1, bn, k=.02, flat=None): c_(A(a), A(b), r0, r1, k, bn + Q_, 1, flat)
        if skel: seg('arm', 'fore', .030, .024, 'arm'); seg('fore', 'hand', .024, .019, 'fore'); seg('hand', 'paw', .019, .020, 'hand'); seg('thigh', 'shin', .034, .028, 'thigh'); seg('shin', 'hock', .026, .020, 'shin'); seg('hock', 'foot', .020, .020, 'hock'); [knob(b + Q_, r) for b, r in (('arm', .046), ('fore', .038), ('hand', .032), ('paw', .030), ('thigh', .046), ('shin', .044), ('hock', .034), ('foot', .030))]; c_(A('clav') + [s * .02, deep * .3, -.06], A('arm'), .045, .032, .02, 'clav' + Q_, 1, (X, .4))
        else:
            e(A('arm') + [-s * .02, deep * .12, -.02], (max(.05, wide * .36), deep * .62, .115 + .05 * bulk), .06, 'clav' + Q_); seg('arm', 'fore', m * 1.55, m * 1.15, 'arm', .05); e((A('arm') + A('fore')) / 2 + [0, .02, -.03], (m * 1.05, .12, m * 1.5), .04, 'arm' + Q_); seg('fore', 'hand', m * 1.10, m * .72, 'fore', .03); e(A('fore') * .72 + A('hand') * .28 + [0, 0, .004], (m * 1.02, .10, m * 1.18), .03, 'fore' + Q_); seg('hand', 'paw', m * .74, m * .72, 'hand', .02); knob('hand' + Q_, m * .84); knob('fore' + Q_, m * .92, .02, (0, .01, -.02))
            e((A('thigh') * .62 + A('shin') * .38) + [-s * .005, 0, -.005], (max(.05, wide * .40) * (1.1 - .3 * gaunt), deep * .55 + .06, .125 + .05 * bulk - .04 * gaunt), .06, 'thigh' + Q_); seg('thigh', 'shin', m * 1.9, m * 1.35, 'thigh', .05); seg('shin', 'hock', m * 1.25, m * .74, 'shin', .03); e(A('shin') * .70 + A('hock') * .30 + [0, .0, -.012], (m * .95, .09, m * 1.25), .03, 'shin' + Q_); c_(A('shin') * .4 + A('hock') * .6 + [0, 0, -.03], A('hock') + [0, .012, -.025], m * .34, m * .42, .015, 'shin' + Q_); seg('hock', 'foot', m * .76, m * .70, 'hock', .02); knob('hock' + Q_, m * .74, .015, (0, .005, -.012))
        for b in ('paw', 'foot'):
            a = A(b); w = max(m * 1.0, .03) * (1.5 if L['foot'] == 'pad' else 1.18); y0 = .026; bn = b + Q_; out = s * (.18 + .5 * sp); fw = unit(V3(out, 0, 1)); sd = V3(fw[2], 0, -fw[0])
            if L['foot'] in ('paw', 'pad', 'claw') or skel:
                tl_ = .115 if L['foot'] == 'claw' else .070; thin_ = .60 if L['foot'] == 'claw' or skel else 1.; e(a + fw * .02 + [0, -a[1] + .034, 0], (w * 1.0 * thin_ ** .4, .032, w * 1.05), .02, bn)
                for i in range(4): x = (i - 1.5) * .56; o = a * [1, 0, 1] + sd * x * w * (1.1 if thin_ < 1 else .86) + fw * (w * .7 - abs(x) * .012); t = o + unit(fw + sd * x * (.75 if thin_ < 1 else .22)) * tl_; c_(o + [0, .032, 0], t + [0, .020, 0], w * .36 * thin_, w * .30 * thin_, .012, bn); cl = (.060 if L['foot'] == 'claw' else .036) * H * (1.5 if skel else 1); dd = unit(t - o); T.add(tube([P(*(t + [0, .022, 0])), P(*(t + [0, .026, 0])) + dd * cl * .55, P(*(t + [0, .004, 0])) + dd * cl], [w * .22 * H * thin_ ** .5, w * .15 * H * thin_ ** .5, .001], 4), q.stuff((.12, .10, .085, .4)), bone=bn)
            else:
                hf = 'barr_mt_hoof'; r = max(m * 1.05, .030); y1 = a[1] + .022
                for x in ((-1, 1) if L['foot'] == 'cloven' else (0,)): m_ = lathe([(.001, 0), (r * 1.18, .001), (r * 1.08, y1 * .55), (r * .74, y1), (.001, y1 * 1.05)], 8); v = m_[0] * [.60 if x else 1, 1, 1.15] * H; v[:, 2] += v[:, 1] * -.25; T.add((v @ turn((0, -x * 6 + s * 5, 0)).T + P(a[0] + x * r * .58, 0, a[2] + r * .25), m_[1], None), hf, bone=bn)
    # ---- the tail
    fine_t = tk in ('rat', 'whip', 'scorpion', 'club', 'tuft') and not skel; R_ = {'rat': (.075, .010), 'whip': (.045, .012), 'scorpion': (.060, .034), 'club': (.075, .045), 'tuft': (.032, .016), 'stump': (.055, .040), 'brush': (.040, .016)}.get(tk, (.034, .018)); R_ = tuple(x * (1 + .8 * (like == 'lizard')) for x in R_); tn = [f'tail{i + 1}' for i in range(nt)]
    if tk not in ('none', 'rope', 'bone') and not skel:
        TP = [at[b] for b in tn] + [q.T.tips[tn[-1]]]; rr = np.linspace(R_[0], R_[1], nt + 1) * H; [C.cap(TP[i], TP[i + 1], rr[i], rr[i + 1], .02 * H, 1, tn[i]) for i in range(nt)]; C.cap(at['hips'] + P(0, deep * .3, -.02), TP[0], .07 * H, rr[0], .05 * H, 1, 'hips')
    fin, who = anyhead(q, C, at['head'], T.tips['head'] - at['head'], hl * H, head, like, horns, ears, two=(at['head2'], T.tips['head2'] - at['head2']) if two else None)
    keep = {**{b: .75 for b in ('head', 'jaw', 'head2', 'jaw2')}, **{b + s: .35 for b in ('paw', 'foot', 'hand', 'hock') for s in 'LR'}}; more = {'wicker': 1300, 'plates': 2300}.get(hide, 2800 if not skel else 3300); q.skin(C, tris or more, keep=keep, soft=.022 * H, how=None if hide != 'wicker' else ('skin', 14, .003, .3)); fin()
    TP = [at[b] for b in tn] + [T.tips[tn[-1]]]; l_ = np.r_[0, np.cumsum([np.linalg.norm(b - a) for a, b in zip(TP[:-1], TP[1:])])]
    if tk == 'rope': q.sheet(tube(spline([at['hips'] + P(0, deep * .4, 0)] + TP, 3), .022 * H, 6, shape=lambda a, i: 1 + .16 * math.cos(2 * a + i * 1.9)), 'rope', l_, tn)
    if tk == 'bone' or skel and tk != 'none': [T.add(tube([TP[i] + (TP[i + 1] - TP[i]) * t, TP[i] + (TP[i + 1] - TP[i]) * (t + .22)], [.030 * H * (1 - .11 * i), .022 * H * (1 - .11 * i)], 5), q.stuff(BONEISH), bone=tn[i]) for i in range(nt) for t in (0, .33, .66)]
    if tk in ('brush', 'tuft') and not skel:
        for i in range(nt if tk == 'brush' else 1):
            a, b = (TP[i], TP[i + 1]) if tk == 'brush' else (TP[-2], TP[-1]); bn = tn[i] if tk == 'brush' else tn[-1]; hair = q.dye(('barr_mt_hide', 1.1, (.95, .85, .78), .95, 0)); T.add(tube([a, (a + b) / 2, b + unit(b - a) * .05 * H], np.array([.055, .085, .035]) * H * (1 if tk == 'brush' else .8), 6), hair, bone=bn); T.add(blades((a + b) / 2, b - a, g, 12, .17 * H, .016 * H, open_=.22, droop=.2, r=.035 * H), hair, bone=bn)
    if tk == 'scorpion': e_ = unit(TP[-1] - TP[-2]); T.add(lump(.075 * H, g, TP[-1], .08, 1), q.st, bone=tn[-1]); T.add(tube([TP[-1] + e_ * .04 * H, TP[-1] + (e_ + V3(0, .2, .5)) * .14 * H, TP[-1] + (e_ + V3(0, -.6, 1.)) * .20 * H], [.045 * H, .024 * H, .002], 5), q.stuff((.06, .045, .04, .3)), bone=tn[-1])
    if tk == 'club': T.add(lump((.13 * H, .10 * H, .15 * H), g, TP[-1], .25, 2), q.stuff(BONEISH), bone=tn[-1]); [T.add(tube([TP[-1] + d_ * .08 * H, TP[-1] + d_ * .22 * H], [.03 * H, .003], 4), q.stuff(BONEISH), bone=tn[-1]) for d_ in (V3(1, .2, 0), V3(-1, .2, 0), V3(.3, 1, 0), V3(-.4, .9, -.4), V3(0, .1, -1))]
    q.H = H; q.torso = [(at['hips'], .9), (at['spine'], 1), (at['spine2'], 1), (at['chest'], 1)]
    return dict(z=(zh * H - .06 * H, zs * H + .04 * H), y=yc * H, wide=wide * H, deep=deep * H, H=H, neck=(at['neck'], at['head']))


def dress(q, o, hide, back):
    """What a hide brings along, and what somebody put on its back."""
    T, g = q.T, q.g; H, w, dp = o['H'], o['wide'], o['deep']; z0, z1 = o['z']; m = q.more; from mathutils import Vector; tree = q.ask.tree
    def around(z, n, off, c=None, X=V3(1, 0, 0), Y=UP, r0=None):
        c = V3(0, np.interp(z, (z0, z1), (o.get('yh', o['y']), o['y'])), z) if c is None else c; P = []
        for a in np.arange(n) / n * TAU + .2: e = X * math.sin(a) + Y * math.cos(a); h = tree.ray_cast(Vector(c + e * (w + dp) * 2.2), Vector(-e))[0]; p_ = np.array(h) if h else c + e * w; r_ = np.linalg.norm(p_ - c); P.append(c + e * (min(r_, r0 or max(w, dp) * 1.22) + off))
        return P
    if m == 'tuft': q.grow('tuft', 'crest', 9, H / q.s * 1.15); q.grow('tuft', 'neck', 7, H / q.s * 1.1); q.grow('tuft', 'flanks', 6, H / q.s * .8)
    elif m == 'twig': q.grow('thorn', 'flanks', 6, H / q.s); q.grow('root', 'flanks', 5, H / q.s * 1.1); q.grow('moss', 'back', 4, H / q.s)
    elif m == 'straw': st = q.dye(('straw', .7, (.95, .88, .74), .95, 0)); [T.add(blades(p, d * .4 + V3(0, -.1, -1), g, 9, .15 * H, .010 * H, open_=.35, droop=.3, r=.03 * H), 'stalk', bone=b) for p, d, b in q.places('all', 26)]; [T.add(tube([*(P := around(z, 14, .006 * H)), P[0]], .013 * H, 5), 'twine', bone='*') for z in np.linspace(z0 + .1 * H, z1, 4)]
    elif m == 'plate':
        q.grow('plate', 'flanks', 9, H / q.s * 1.35); q.grow('plate', 'crest', 6, H / q.s * 1.45); q.grow('plate', 'legs', 4, H / q.s * .75)
    elif m == 'plume': q.grow('feather', 'back', 14, H / q.s * 1.3); q.grow('feather', 'neck', 9, H / q.s); q.grow('feather', 'flanks', 8, H / q.s * 1.2)
    elif m == 'wicker':
        wk = q.name_(('barr_tr_wicker', 1, tuple(np.round(q.tone * 1.25, 3)), .9, 0)) if False else q.stuff((*np.clip(V3(.25, .20, .135) * q.tone, 0, 1), .9)); zs = np.linspace(z0, z1, 9); R = [around(z, 10, (.010 + .012 * (i % 2)) * H) for i, z in enumerate(zs)]; [T.add(tube([*r, r[0]], .0150 * H, 3), wk, bone='*') for r in R]
        for j in range(10): T.add(tube([R[i][j] + unit(R[i][j] - V3(0, o['y'], zs[i])) * .010 * H * (1 if (i + j) % 2 else -1) for i in range(len(zs))], .0165 * H, 3), wk, bone='*')
        a, b = o['neck']; d = unit(b - a); X = unit(np.cross(UP, d)); Y = np.cross(d, X); [T.add(tube([*(r := around(0, 7, .010 * H, a + (b - a) * t, X, Y, .30 * H)), r[0]], .0145 * H, 3), wk, bone='*') for t in (.1, .4, .7, 1.)]
        for b_ in ('arm', 'fore', 'hand', 'thigh', 'shin', 'hock'):
            for s in 'LR': a, b = q.ends(b_ + s); d = unit(b - a); X = unit(np.cross(d, V3(0, 0, 1))); Y = np.cross(d, X); [T.add(tube([*(r := around(0, 6, .008 * H, a + (b - a) * t, X, Y, .13 * H)), r[0]], .0130 * H, 3), wk, bone='*') for t in (.45,)]
    elif m == 'seam':
        up_ = [np.array(q.ask(V3(0, 9, z))[0]) if False else (lambda h: np.array(h[0]) if h[0] else None)(tree.ray_cast(Vector(V3(0, 9, z)), Vector((0, -1, 0)))) for z in np.linspace(z0 + .05 * H, z1, 7)]; up_ = [x for x in up_ if x is not None]; len(up_) > 3 and T.stitches(up_, q.ask, 13, .055 * H, .006 * H, bone='*', stuff='twine')
        for p, d, b in q.places('flanks', 4): s = unit(np.cross(d, UP)); t = np.cross(s, d); r = .075 * H; V = np.array([np.array(q.ask(p + s * x * r + t * y * r)[0]) + d * .006 * H for y in (-1, 0, 1) for x in (-1, 0, 1)]); F = fix_(V, grid(None, 2, 2), d); T.add(backed(V, F), g.choice(['burlap', 'dark', 'madder', 'dun']), bone='*'); [T.stitches([V[a], V[c]], q.ask, 5, .030 * H, .0045 * H, bone='*') for a, c in ((0, 2), (2, 8), (8, 6), (6, 0))]
    if not back: return
    for wd in back.split():
        k = H / q.s
        if wd in GROWS or wd.rstrip('s') in GROWS or wd in ('branches', 'mane'): v = {'branches': 'branch', 'mane': 'tuft'}.get(wd, wd if wd in GROWS else wd.rstrip('s')); q.grow(v, 'crest' if v in ('spine', 'plate', 'tuft', 'thorn') else 'back', {'branch': 6, 'spine': 11, 'tuft': 12}.get(v, 8), k * {'spine': 1.3, 'branch': 1.15}.get(v, 1.)); continue
        z = (z0 + z1) / 2; h = tree.ray_cast(Vector((0, 9, z)), Vector((0, -1, 0)))[0]; y = h[1] if h else o['y'] + dp; b = q.bone_at(V3(0, y, z))
        if wd == 'coffin':
            i = len(T.P); O = [(-.12, -.5), (.12, -.5), (.20, -.18), (.13, .5), (-.13, .5), (-.20, -.18)]; H = H * .82; V = np.array([(x * 1.15, 0, z_) for x, z_ in O] + [(x * 1.15, .20, z_) for x, z_ in O] + [(x * 1.3, .20, z_ * 1.04) for x, z_ in O] + [(x * 1.2, .25, z_ * .99) for x, z_ in O]) * H; F = np.array([f for r in range(3) for j_ in range(6) for f in ((r * 6 + j_, r * 6 + (j_ + 1) % 6, r * 6 + 6 + j_), (r * 6 + (j_ + 1) % 6, r * 6 + 6 + (j_ + 1) % 6, r * 6 + 6 + j_))] + [(18, 18 + j_, 19 + j_) for j_ in range(1, 5)]); V = V @ turn((4, 9, 5)).T + V3(0, y - .02 * H, z); T.add((V, fix_(V, F, None, V.mean(0)), None), 'barr_deal', bone=b); [T.add(tube([*(P := around(z + d * H, 16, .012 * H)), P[0]], .014 * H, 5), 'rope', bone='*') for d in (-.2, .2)]; H = o['H']
        elif wd == 'tombstone': V, F, _ = board((0, y - .08 * H, z), (.05 * H, y + .55 * H, z - .10 * H), .36 * H, .085 * H, g, V3(.2, 0, 1), n=4, ragged=.05); T.add((V, F, None), 'wetstone', bone=b); q.grow('moss', [(V3(.02 * H, y + .5 * H, z), UP, b)], k=1.4 * k)
        elif wd == 'saddle':
            P = np.array([around(z_ * H + z, 18, (.016 + .02 * (abs(z_) > .1)) * H) for z_ in (-.20, -.12, 0, .12, .20)]); S_ = P[:, [14, 15, 16, 17, 0, 1, 2, 3]].reshape(-1, 3); T.add(backed(S_, fix_(S_, grid(None, 7, 4), None, V3(0, o['y'], z))), 'hide', bone='*'); T.add(tube([*(r := around(z, 16, .012 * H)), r[0]], .015 * H, 5), 'boots', bone='*')
        elif wd == 'shell': c = V3(0, o['y'] + dp * .1, z); L_ = (z1 - z0) * .56; V, F, _ = lathe([(1.12, -.12), (1.06, .10), (.92, .46), (.62, .84), (.30, 1.02), (.001, 1.07)], 14); V = V * [w * 1.32, dp * 1.5, L_]; r_, o_ = cells(V / H, 5.5, 3); V = V * (1 + (o_ - .5) * .12)[:, None] + c; T.add((V, F, None), q.stuff(q.dial.get('shell') or (.19, .165, .125, .55)), bone=b); q.grow('barnacle', [(v, unit(v - c), b) for v in V[g.integers(20, 70, 5)]], k=1.3 * k)
        elif wd == 'cage':
            for a in (-1, -.5, 0, .5, 1): T.add(tube([V3(a * w, y - .05 * H * a * a, z - .26 * H), V3(a * w, y + .42 * H - .12 * abs(a) * H, z - .20 * H), V3(a * w, y + .42 * H - .12 * abs(a) * H, z + .20 * H), V3(a * w, y - .05 * H * a * a, z + .26 * H)], .013 * H, 4), 'rust', bone=b)
            [T.add(tube([V3(-w, h_ - .1 * H, z_), V3(0, h_, z_), V3(w, h_ - .1 * H, z_)], .013 * H, 4), 'rust', bone=b) for h_, z_ in ((y + .42 * H, z - .2 * H), (y + .42 * H, z + .2 * H), (y + .2 * H, z + .25 * H), (y + .2 * H, z - .25 * H))]; q.grow('skull', [(V3(.04 * H * i, y + .06 * H, z + .08 * H * (i % 3 - 1)), UP, b) for i in (-2, 0, 2)], k=1.3 * k)


# ------------------------------------------------------------------------------------------------ what the kinds without four legs share
def solid(q, L):
    """Hard things that are the body: [(mesh, stuff, bone)]. They become what growths sit on, as a skin would."""
    V, N, B, F, n = [], [], [], [], 0
    for m, st, b in L:
        v, f = q.T.add(m, st, bone=b); F.append(f + n); n += len(v); t = v[f]; c = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); a = np.linalg.norm(c, axis=1); k = np.maximum(1, (a / max(a.sum(), 1e-9) * 500).astype(int)); i = np.repeat(np.arange(len(f)), k); w = q.g.dirichlet((1, 1, 1), len(i)); V.append((t[i] * w[..., None]).sum(1)); N.append((c / (a[:, None] + 1e-12))[i]); B += [b] * len(i)
    V, N = np.concatenate(V), np.concatenate(N); W = np.zeros((len(V), len(q.names))); W[np.arange(len(V)), [q.names.index(b) for b in B]] = 1; o = dict(V=V, N=N, W=W, F=None, part=None, tag='solid', ask=on(np.concatenate([p['V'] for p in q.T.P[-len(L):]]), np.concatenate(F))); q.skins.insert(0, o); q.main = o; q.ask = o['ask']; return o
def cut_end(q, c, d, r, bone, k=1.):
    """Where something was cut off: wet flesh, a bone in the middle, strings."""
    d = unit(d); R = towards(UP, d); m = lathe([(r, 0), (r * .8, r * .14), (r * .3, r * .06), (.001, r * .22)], 9); fl = q.stuff((.24, .035, .030, .30)); q.T.add((m[0] @ R.T + c, m[1], None), fl, bone=bone); q.T.add(tube([c, c + d * r * .55], [r * .30, r * .27], 6), q.stuff(BONEISH), bone=bone); q.T.spot(c, r * 1.8, (.20, .022, .018), .9, .3)
    for a in np.arange(5) / 5 * TAU + .4: e = R @ V3(math.cos(a), 0, math.sin(a)); q.T.add(tube([c + e * r * .8, c + e * r * 1.0 + d * r * .3 - UP * r * .2, c + e * r * .9 + d * r * .4 - UP * r * q.g.uniform(.6, 1.5)], [r * .10, r * .08, .002], 4), fl, bone=bone)
def limbs(q, C, how, L, th, claws=True):
    """Legs of a crawler. L: [(shoulder, knee, ankle, toe, bones, side)]; how: insect crab arms finger roots iron wood."""
    T, g, s = q.T, q.g, q.s
    for i, (S, K, A, E, B, sd) in enumerate(L):
        a, b, c = B; o = unit((E - S) * [1, 0, 1]); X = np.cross(UP, o); j = lambda k=.1: g.uniform(1 - k, 1 + k); t = th * j(.08) * (1.12 if i < 2 else 1)
        if how == 'insect':
            C.cap(S, K, t * 1.15, t * .80, .02 * s, bone=a); C.egg(S * .55 + K * .45, V3(1, 1, 1) * t * 1.35, None, .03 * s, 1, a); C.egg(K, t * .98, None, .012 * s, 1, b); C.cap(K, A, t * .80, t * .45, .012 * s, bone=b); C.egg(K * .7 + A * .3, t * .92, None, .03 * s, 1, b); C.cap(A, E, t * .46, t * .16, .010 * s, bone=c); cl = q.stuff((.06, .05, .045, .35))
            for P, Q_, bn in ((S, K, a), (K, A, b)):
                for u in (.35, .7): p = P + (Q_ - P) * (u + g.uniform(-.1, .1)); d = unit(UP * .5 + o * .4 + X * g.choice([-1, 1]) * .8); T.add(tube([p, p + d * t * 2.0, p + d * t * 3.4 + o * t * .6], [t * .24, t * .14, .001], 3), cl, bone=bn)
        elif how == 'crab':
            f = (X, .62); C.cap(S, K, t * 1.4, t * 1.55, .02 * s, 1, a, f); C.egg(K, t * 1.5, None, .012 * s, 1, a); C.cap(K, A, t * 1.35, t * .85, .008 * s, 1, b, f); C.egg(A, t * .95, None, .010 * s, 1, b); C.cap(A, E, t * .85, t * .12, .008 * s, 1, c, f); [T.add(tube([p, p + unit(UP + o * .5) * t * 1.9], [t * .5, .002], 4), q.stuff(BONEISH), bone=bn) for p, bn in ((K + UP * t, a), (K * .6 + A * .4 + UP * t * .8 + o * t * .5, b))]
        elif how in ('arms', 'finger'):
            k = t / .045
            if how == 'arms':
                at = {'armL': S, 'foreL': K, 'handL': A}; n0 = len(C.L); C.egg(S, V3(1.25, 1.15, 1.25) * t * 1.3, None, .04 * s, 1, a); armof(C, at, 'L', .35, 1.15, k * .92); w = {'foreL': A - o * .10 * k + UP * .05 * k, 'handL': A}; N = hand(C, w, 'L', k * 1.05, curl=.42, splay=1.6, thick=1.25, claw=.6); M_ = {'armL': a, 'foreL': b, 'handL': c}
                for z in range(n0, len(C.L)): x = list(C.L[z]); x[7] = M_.get(x[7], x[7]); C.L[z] = tuple(x)
                nails(T, N, c, .010 * s, q.stuff((.20, .16, .11, .5)), k=1.4 * k)
            else:
                C.cap(S, K, t * 1.35, t * 1.15, .03 * s, bone=a); C.egg(K + UP * t * .15, t * 1.32, None, .02 * s, 1, b); C.cap(K, A, t * 1.12, t * .95, .015 * s, bone=b); C.egg(A, t * 1.06, None, .012 * s, 1, b); C.cap(A, E + UP * t * .7, t * .95, t * .74, .012 * s, bone=c); e = E + UP * t * .75; d = unit(E - A); n = unit(o + UP * .5); T.add((lambda m: (m[0] @ np.array([X, n, np.cross(X, n)]) + e + n * t * .52 - UP * t * .1, m[1], None))(lump((t * .62, t * .20, t * 1.0), g, 0, .03, 1)), q.stuff((.26, .20, .12, .45)), bone=c); [C.egg(K + UP * t * (1.2 - .1 * z) + o * t * (z - 1) * .55, (t * .8, t * .16, t * .2), np.array([X, UP, o]), .02 * s, 1, b) for z in range(3)]
        elif how == 'roots':
            for z in range(3):
                h = lambda k_: g.normal(0, k_, 3) * t * [1, .5, 1]; C.path([S + h(.5), (S + K) / 2 + h(1.6), K + h(.7)], [t * .85, t * .60, t * .62], .012 * s, 1, a, None, 2); C.path([K + h(.7), (K + A) / 2 + h(1.3), A + h(.4)], [t * .62, t * .46, t * .42], .012 * s, 1, b, None, 2)
            for z in (-1, 0, 1): e = A + (E - A) * [1.5, .9, 1.5] + X * z * t * 1.9 + UP * .006; C.path([A, (A + e) / 2 + UP * t * .7, e], [t * .52, t * .34, t * .10], .010 * s, 1, c, None, 2)
            [_bent(q, S + (K - S) * u, unit(UP + X * g.normal()), t * g.uniform(3, 6), t * .24, 2, .4, 3, .1, 'stork', a) for u in (.5, .9)]
        elif how == 'iron':
            ir, ru = 'blackiron', 'rust'; [T.add(tube([S + X * z * t * .55, K + X * z * t * .45], t * .36, 4), ru, bone=a) for z in (-1, 1)]; T.add(lump(t * .95, g, S, .03, 1), ir, bone=a); T.add(tube([K - X * t * 1.1, K + X * t * 1.1], t * .75, 7), ir, bone=b); T.add(tube([K, A], [t * .62, t * .42], 5), ru, bone=b); T.add(tube([A - X * t * .7, A + X * t * .7], t * .5, 6), ir, bone=c); T.add(tube([A, A * .3 + E * .7 + o * t * .2, E], [t * .5, t * .34, .003], 5), ir, bone=c); T.add(tube([K + UP * t * .4, K + UP * t * 2.6 + o * t * 1.2], [t * .42, .002], 4), ir, bone=b)
        elif how == 'wood':
            wd = q.dye(HIDE['wood'][0]); P = lambda a_, b_, R: tube([a_ + (b_ - a_) * u for u in np.linspace(0, 1, len(R))], np.array(R) * t, 7); T.add(P(S, K, [1.25, 1.3, .8, 1.15, .75, .95]), wd, bone=a); T.add(lump(t * 1.12, g, K, .04, 1), wd, bone=b); T.add(P(K, A, [.95, .75, 1.05, .6, .5]), wd, bone=b); T.add(P(A, E, [.55, .75, .5, .72, .55]), wd, bone=c); T.add(tube([K - X * t * 1.3, K + X * t * 1.3], t * .22, 4), 'rust', bone=b)
def stance_legs(q, N, az, S_, reach, knee, hy, ay, front=1.1):
    """Where N legs stand: az their directions from ahead (degrees), S_(dir) their shoulders. Bones leg1a.. and what limbs() wants."""
    at, kin, tips, L = {}, {}, {}, []
    for i in range(N):
        sd = 1 if i % 2 == 0 else -1; a = az[i // 2] if N % 2 == 0 or i < N - 1 else 180; a = math.radians(a); d = V3(math.sin(a) * sd, 0, math.cos(a)); S = S_(d); r = reach * q.g.uniform(.95, 1.06) * (front if i < 2 else 1); E = (S + d * r) * [1, 0, 1]; A = E - d * r * .12 + UP * ay; K = S + d * r * .44; K[1] = max(hy * knee, S[1] + .02) * q.g.uniform(.96, 1.05); n = f'leg{i + 1}'
        for x, p, k in (('a', S, 'hips'), ('b', K, n + 'a'), ('c', A, n + 'b')): at[n + x] = p; kin[n + x] = k
        tips[n + 'c'] = E; L.append((S, K, A, E, [n + x for x in 'abc'], sd))
    return at, kin, tips, L


# ------------------------------------------------------------------------------------------------ on many legs
# n: legs, hy: how high its middle hangs, reach: how far a leg stands out, knee: how high the knees are (of hy), th: how thick, limb, az: which way they stand
CRAWL = dict(spider=(8, .36, .66, 1.55, .034, 'insect', (28, 62, 102, 146)), crab=(8, .36, .58, 1.20, .036, 'crab', (34, 70, 104, 138)), hand=(5, .30, .46, 1.75, .060, 'finger', (16, 42)), chest=(4, .52, .46, 1.18, .046, 'arms', (52, 132)), altar=(6, .66, .52, 1.05, .062, 'roots', (42, 90, 138)), table=(4, .80, .22, .84, .052, 'wood', (48, 132)))
def crawler(q, hide, head, horns, back, tail, ears, tris):
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like if q.like in CRAWL else 'spider'; n, hy, reach, knee, th, limb, az = CRAWL[like]; n = int(D.get('legs', n)); limb = D.get('limb', limb); limb = {'arm': 'arms', 'root': 'roots', 'human': 'arms', 'fingers': 'finger'}.get(limb, limb); hy = hy * s * D.get('high', g.uniform(.95, 1.07)); reach *= s * D.get('spread', g.uniform(.94, 1.08)); knee *= D.get('knee', g.uniform(.94, 1.08)); th *= s * D.get('thick', 1.); P = n // 2
    if like != 'hand' and P != len(az): az = np.linspace(az[0] if P > 1 else 90, az[-1], P) if P > 1 else [90]
    box_ = like in ('chest', 'altar', 'table'); w, h, d = {'chest': (.31, .15, .20), 'altar': (.46, .27, .28), 'table': (.62, .035, .40), 'crab': (.27, .11, .20), 'hand': (.17, .075, .19), 'spider': (.115, .085, .16)}[like]; w, h, d = (V3(w, h, d) * s * D.get('bulk', 1.)); d *= D.get('long', 1.)
    Sh = (lambda e: V3(np.sign(e[0]) * w * .78, hy - h * .8, np.clip(e[2] * 1.5, -1, 1) * d * .74)) if box_ else (lambda e: V3(e[0] * w * .80, hy - h * .10, e[2] * d * .82)); at = dict(hips=V3(0, hy, 0)); kin = dict(hips=None); tips = {}
    if like == 'hand': az = [14, 40]; 
    a_, k_, t_, L = stance_legs(q, n, az, Sh, reach, knee, hy, (.10 if limb in ('insect', 'crab', 'iron', 'wood') else .035 if limb == 'arms' else .07) * hy / .36 * (.5 if hy > .5 * s else 1), 1.12 if like == 'spider' else 1.)
    if like == 'hand' and n % 2: S, K, A, E, B, sd = L[-1]; e = unit(V3(1, 0, .25)); S = V3(w * .8, hy - .01 * s, -d * .35); E = (S + e * reach * .80) * [1, 0, 1]; A = E - e * reach * .12 + UP * .04 * s; K = S + e * reach * .42; K[1] = hy * 1.25; L[-1] = (S, K, A, E, B, 1); a_[B[0]], a_[B[1]], a_[B[2]] = S, K, A; t_[B[2]] = E
    hz = d * (.92 if not box_ else 1.0); nat = not head or head == 'natural'; hl = (.30 if not box_ else .34) * s * D.get('headsize', 1.); at['head'] = V3(0, hy + (.01 * s if not box_ else .02 * s), hz); kin['head'] = 'hips'; tips['head'] = at['head'] + V3(0, 0, .16 * s); at['jaw'] = at['head'] + V3(0, -.03 * s, .05 * s); kin['jaw'] = 'head'; tips['jaw'] = at['jaw'] + V3(0, -.06 * s, .06 * s)
    if like == 'spider' or tail not in (None, 'none') and not box_: at['tail1'] = V3(0, hy + .02 * s, -d * .80); kin['tail1'] = 'hips'; tips['tail1'] = at['tail1'] + V3(0, .10, -.40) * s
    if like == 'chest': at['lid'] = V3(0, hy + h, -d); kin['lid'] = 'hips'; tips['lid'] = V3(0, hy + h, d)
    at.update(a_); kin.update(k_); tips.update(t_); q.bones(at, kin, tips, 'crawler'); at = q.at; hard = limb in ('iron', 'wood'); C = q.C = Clay(max(.0055, s * (.0085 if limb != 'arms' else .0070))); E_ = lambda c, r, b, k=.03, op=1, R=None: C.egg(V3(*c), V3(*r), R, k * s, op, b)
    if like == 'spider':
        E_((0, hy, 0), (w, h, d), 'hips'); E_((0, hy + h * .35, d * .55), (w * .72, h * .8, d * .45), 'hips'); r = V3(.20, .175, .26) * s * D.get('belly', g.uniform(.85, 1.2)); c = at['tail1'] + V3(0, .07 * s, -r[2] * .92); E_(c, r, 'tail1', .02, 1, turn((-14, 0, 0)).T); C.cap(at['tail1'] + V3(0, 0, .05 * s), at['tail1'] - V3(0, -.02 * s, .05 * s), .045 * s, .05 * s, .03 * s, bone='tail1'); E_(c + V3(0, -.02 * s, -r[2] * .95), V3(.05, .04, .07) * s, 'tail1'); [E_(c + V3(x * r[0] * .45, r[1] * .86, z * r[2]), V3(.05, .03, .05) * s, 'tail1', .03) for x in (-1, 1) for z in (.35, -.15, -.6)]
        nat and E_((0, hy + .02 * s, d * .95), V3(.085, .07, .085) * s, 'head')
        if nat: [C.cap(at['head'] + V3(x * .040, -.005, .045) * s, at['head'] + V3(x * .048, -.085, .085) * s, .040 * s, .026 * s, .012 * s, bone='jaw') for x in (-1, 1)]
    elif like == 'crab':
        E_((0, hy, 0), (w * 1.12, h, d), 'hips'); E_((0, hy + h * .35, -d * .15), (w * .86, h * .75, d * .72), 'hips'); [E_((x * w * .5, hy + h * .75, z * d), V3(.07, .04, .06) * s, 'hips', .04) for x in (-1, 0, 1) for z in (.30, -.35)]; nat and E_((0, hy - h * .2, d * .90), V3(.10, .06, .06) * s, 'head'); nat and [C.cap(at['head'] + V3(x * .055, .02, 0) * s, at['head'] + V3(x * .075, .12, .06) * s, .016 * s, .020 * s, .01 * s, bone='head') for x in (-1, 1)]; nat and [C.cap(at['jaw'] + V3(x * .05, .01, .0) * s, at['jaw'] + V3(x * .012, -.06, .06) * s, .024 * s, .012 * s, .01 * s, bone='jaw') for x in (-1, 1)]
    elif like == 'hand':
        E_((0, hy, -d * .1), (w * 1.05, h, d * 1.0), 'hips'); E_((0, hy + h * .1, d * .62), (w * 1.02, h * .85, d * .36), 'hips'); [E_((x * w * .72, hy + h * .55, d * .66), V3(.052, .05, .055) * s, 'hips', .02) for x in (-1, -.34, .34, 1)]; [C.cap(V3(x * w * .66, hy + h * .7, d * .6), V3(x * w * .25, hy + h * .78, -d * .8), .012 * s, .011 * s, .016 * s, bone='hips') for x in (-1, -.34, .34, 1)]; C.cap(V3(0, hy, -d * .5), V3(0, hy + .07 * s, -d * 1.75), .092 * s, .080 * s, .05 * s, bone='hips', flat=(UP, .75)); E_((w * .75, hy - .02 * s, -d * .3), V3(.075, .055, .10) * s, 'hips', .04)
    if box_:
        st, dk = q.st, 'pit'; R = []; wall = lambda x, y, z, a, b, c: R.append((box((x, y, z), (a, b, c), bevel=.008 * s), st, 'hips'))
        if like == 'chest':
            t = .022 * s; wall(0, hy - h + t, 0, w, t, d); wall(0, hy, d - t, w, h, t); wall(0, hy, -d + t, w, h, t); wall(w - t, hy, 0, t, h, d * .98); wall(-w + t, hy, 0, t, h, d * .98); a = np.linspace(0, math.pi, 8); V = np.array([(x * w, hy + h + math.sin(u) * h * .75, -math.cos(u) * d) for x in (-1, -.33, .33, 1) for u in a]); F = grid(None, 7, 3); R.append((backed(V, fix_(V, F, None, V3(0, hy, 0))), st, 'lid')); [R.append((backed((v := np.array([(x * w, hy + h, 0)] + [(x * w, hy + h + math.sin(u) * h * .75, -math.cos(u) * d) for u in a])), fix_(v, np.array([(0, i + 1, i + 2) for i in range(7)]), None, V3(0, hy + h, 0))), st, 'lid')) for x in (-1, 1)]; solid(q, R)
            for x in (-.62, .62): T.add(tube([V3(x * w, hy + h * .98 + math.sin(u) * h * .80, -math.cos(u) * d * 1.02) for u in a], .020 * s, 4, flat=.5), 'rust', bone='lid'); [T.add(box((x * w, hy, z * (d + .004 * s)), (.024 * s, h * 1.02, .010 * s)), 'rust', bone='hips') for z in (-1, 1)]
            T.add(box((0, hy + h * .55, d + .012 * s), (.05 * s, .055 * s, .016 * s)), 'blackiron', bone='hips'); T.add((np.array([(-w * .94, hy + h * .55, -d * .92), (w * .94, hy + h * .55, -d * .92), (w * .94, hy + h * .55, d * .92), (-w * .94, hy + h * .55, d * .92)]), np.array([(0, 2, 1), (0, 3, 2)]), None), q.stuff((.12, .012, .012, .2)), bone='hips'); up, dn = [], []
            for x in np.linspace(-.9, .9, 9): k = g.uniform(.055, .10) * s; T.add(tube([V3(x * w, hy + h - .01 * s, d * .93), V3(x * w, hy + h + k * .6, d * .93), V3(x * w, hy + h + k, d * .85)], [.017 * s, .013 * s, .002], 4), 'oldtooth', bone='hips'); T.add(tube([V3((x + .1) * w * .92, hy + h + .02 * s, d * 1.0), V3((x + .1) * w * .92, hy + h - k * .5, d * 1.03), V3((x + .1) * w * .92, hy + h - k * 1.0, d * .99)], [.017 * s, .013 * s, .002], 4), 'oldtooth', bone='lid')
            T.add(tube(spline([V3(.02, hy + h * .4, -d * .4), V3(.0, hy + h * 1.1, d * .3), V3(.03 * s, hy + h * 1.05, d * 1.08), V3(.05 * s, hy + h * .1, d * 1.32), V3(.02 * s, hy - h * .9, d * 1.25)], 3), np.linspace(.062, .018, 13) * s, 7, flat=.4), q.stuff((.22, .045, .042, .28)), bone='jaw'); [(T.add(lump(.030 * s, g, V3(x * w * .45, hy + h * 1.12, -d * .3), 0, 1), q.stuff((*EYES[q.eye][0], .25) if q.eye in EYES else 'eyeball'), bone='hips')) for x in (-1, 1)]; T.r['points'] = {'mouth': ('hips', (0, float(hy + h), float(d)))}
        elif like == 'altar':
            T.r.setdefault('two', 0); wall(0, hy - h * .1, 0, w * .88, h * .80, d * .86); wall(0, hy + h * .84, 0, w, h * .16, d); wall(0, hy - h * .92, 0, w * .97, h * .10, d * .96); solid(q, R); y = hy + h; cl = q.stuff(D.get('cloth', 'madder')); m_ = 7; hem = [y - h * g.uniform(.75, 1.25) for _ in range(m_ + 1)]; V = np.array([V3((i / m_ - .5) * w * 1.1, yy, zz + .012 * s * math.sin(i * 2.1) * j) for j, (f_, zz) in enumerate(((0, -d * .6), (0, d * 1.03), (.5, d * 1.06), (1, d * 1.05))) for i in range(m_ + 1) for yy in [(y + .008 * s) * (1 - f_) + hem[i] * f_]]); T.add(backed(V, fix_(V, grid(None, m_, 3), V3(0, 1, 1))), cl, bone='hips'); T.spot(V3(0, y, d * .3), .22 * s, (.16, .016, .014), .95, .25, V3(.05 * s, y - h, d * 1.05)); q.grow('candle', [(V3(x * w * .84, y, z * d * .6), UP, 'hips') for x, z in ((-1, .3), (-.8, -.5), (.9, -.2), (.76, .55), (1, .4))], k=1.35); [T.add(tube([V3(x * w * .70, hy + h * .6, d * .87), V3(x * w * .70, hy - h * .7, d * .87)], .035 * s, 6), q.st, bone='hips') for x in (-1, -.35, .35, 1)]; q.grow('skull', [(V3(-.1 * s, y, -d * .5), UP, 'hips'), (V3(.12 * s, y, -d * .35), unit(V3(.2, 1, .1)), 'hips')], k=1.5); T.r['points'] = {'mouth': ('hips', (0, float(y + .1), float(d * .5)))}
        else:
            for i in range(4): wall(0, hy + g.uniform(-.004, .004) * s, (i - 1.5) * d * .5, w * g.uniform(.96, 1.02), h * .8, d * .243)
            [wall(x * w * .80, hy - h * 1.9, 0, .02 * s, h * 1.4, d * .85) for x in (-1, 1)]; [wall(0, hy - h * 1.9, z * d * .80, w * .85, h * 1.4, .02 * s) for z in (-1, 1)]; solid(q, R); y = hy + h * .8; rl = q.stuff((.30, .285, .25, .5)); [T.add(put(lathe([(.001, .004), (.07, .004), (.095, .022), (.10, .020)], 10), (x * s, y, z * s), (g.uniform(-3, 3), 0, g.uniform(-3, 3)), s), rl, bone='hips') for x, z in ((-.38, .12), (.30, -.18), (.02, .20))]; q.grow('candle', [(V3(.06 * s, y, -.05 * s), UP, 'hips'), (V3(-.10 * s, y, -.12 * s), UP, 'hips')], k=1.4); q.grow('skull', [(V3(.30 * s, y + .01, -.18 * s), UP, 'hips')], k=1.3); T.spot(V3(-.1 * s, y, 0), .26 * s, (.17, .018, .016), .95, .25, V3(.3 * s, y, .1 * s))
            for x, z in ((-.2, .1), (.45, .1)): p = V3(x * s, y, z * s); T.add(tube([p, p + V3(.02, .07, .03) * s], .014 * s, 5), 'boots', bone='hips'); T.add((np.array([p + V3(.02, .07, .03) * s + V3(*v) * s for v in ((-.02, 0, 0), (.02, 0, 0), (.025, .16, .05), (-.005, .20, .06))]), np.array([(0, 1, 2), (0, 2, 3), (0, 2, 1), (0, 3, 2)]), None), 'blade', bone='hips')
            T.r['points'] = {'mouth': ('hips', (0, float(y), float(d)))}
    if not hard: limbs(q, C, limb, L, th)
    fin = None
    if not nat: fin, _ = anyhead(q, C, at['head'] - V3(0, 0, .04 * s), V3(0, .04, 1), hl, head, 'bat', horns, ears)
    if not box_ and not nat: C.cap(V3(0, hy, d * .5), at['head'], .075 * s, .070 * s, .04 * s, bone='head')
    if len(C.L): keep = {**{f'leg{i + 1}{x}': v for i in range(n) for x, v in (('a', .2), ('b', .3), ('c', .6))}, 'head': .8, 'jaw': .8}; q.skin(C, tris or {'arms': 3000, 'insect': 2700, 'finger': 2300, 'roots': 2200}.get(limb, 2500) + 60 * max(0, n - 6), q.st if not box_ else {'arms': q.stuff('barr_skin') if False else q.name_(('flesh', .8, (.62, .69, .70), .62, 0)), 'finger': q.name_(('flesh', .8, (.62, .69, .70), .62, 0)), 'roots': q.dye(HIDE['bark'][0]), 'insect': q.dye(HIDE['chitin'][0]), 'crab': q.dye(HIDE['chitin'][0])}[limb], keep, .012 * s, None if not box_ else HIDE[{'arms': 'bald', 'finger': 'bald', 'roots': 'bark'}.get(limb, 'chitin')][1], tag='legs' if box_ else 'body')
    if hard: limbs(q, C, limb, L, th)
    fin and fin()
    if nat and not box_ and like != 'hand':
        o = at['head']; ec = EYES.get(q.eye, (q.eye, .2)) if isinstance(q.eye, str) else (q.eye, .3); e_ = q.stuff((*ec[0], min(ec[1], .15) if q.eye == 'dark' else ec[1])); q.eye in ('ember', 'cold', 'bile') and T.r.update(glow=(ec[0], .40, 1.3))
        if like == 'spider':
            for x, y, z, r in ((.022, .050, .078, .021), (.056, .044, .060, .015), (.030, .082, .048, .014), (.066, .072, .024, .012)): [T.add(lump(r * s, g, o + V3(sd * x, y, z) * s, 0, 1), e_, bone='head') for sd in (-1, 1)]
            for x in (-1, 1): p = o + V3(x * .050, -.095, .092) * s; T.add(tube([p + V3(0, .03, 0) * s, p + V3(0, -.03, .022) * s, p + V3(-x * .014, -.085, .0) * s], [.018 * s, .012 * s, .001], 5), q.stuff((.05, .035, .03, .2)), bone='jaw')
        else: [T.add(lump(.026 * s, g, o + V3(x * .077, .135, .066) * s, 0, 1), e_, bone='head') for x in (-1, 1)]
        T.r['points'] = {'mouth': ('head', tuple(float(x) for x in o + V3(0, -.05, .10) * s))}
    if like == 'crab':
        pn = q.st
        for i in (0, 1):
            S, K, A, E, B, sd = L[i]; dd = unit((E - S) * [1, 0, 1]); X = np.cross(UP, dd); [T.add(tube([A + X * z * th * .5 + UP * th, A + X * z * th * 2.2 + dd * th * 1.8 + UP * th * 1.6, E + X * z * th * .5 + dd * th * 2.6 + UP * th * .5], [th * 1.0, th * 1.15, .003], 6), pn, bone=B[2]) for z in (-1, 1)]
        [T.add(tube([p, p + d_ * .055 * s + V3(0, 0, .02) * s], [.016 * s, .001], 4), q.stuff(BONEISH), bone='hips') for u in np.linspace(-1.9, 1.9, 9) for d_ in [V3(math.sin(u), .25, math.cos(u))] for p in [V3(math.sin(u) * w * 1.08, hy + h * .05, math.cos(u) * d * .97)]]
    if like == 'hand':
        cut_end(q, V3(0, hy + .07 * s, -d * 1.80), V3(0, .15, -1), .078 * s, 'hips'); T.r['points'] = {'mouth': ('hips', (0, float(hy), float(d)))}
        if nat: pass
    if q.more in ('tuft', 'plate', 'twig', 'seam', 'straw', 'plume') and not box_: q.grow({'tuft': 'tuft', 'plate': 'plate', 'twig': 'root', 'seam': 'nail', 'straw': 'tuft', 'plume': 'feather'}[q.more], 'back', 7, .75)
    return dict(z=(-d, d), y=hy, wide=w, deep=h, H=hy * 1.6, neck=None)


# ------------------------------------------------------------------------------------------------ worms
WORM = dict(snake=(3.4, .085, 'scales', 'snake'), eel=(2.7, .100, 'wet', 'eel'), centipede=(2.6, .095, 'chitin', 'spider'), leech=(1.7, .170, 'slime', 'maw'), rope=(3.2, .050, 'cloth', 'none'), chain=(3.0, .060, 'iron', 'none'), spine=(3.0, .060, 'bone', 'wolf'))
def worm(q, hide, head, horns, back, tail, ears, tris):
    """Along the floor: a forebody of five bones that it carries, and nine more that follow. Upright: see rooted."""
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like if q.like in WORM else 'snake'; L, r, _, own = WORM[like]; L *= s * D.get('long', g.uniform(.94, 1.08)); r *= s * D.get('thick', g.uniform(.92, 1.12)); nat = not head or head == 'natural'; y = r * (1.0 if like not in ('spine',) else 1.5); hl = {'leech': .30, 'spine': .34, 'eel': .30}.get(like, .30) * s * D.get('headsize', 1.) * (r / WORM[like][1] / s) ** .5; f = L * .072; nt = 9; tl = (L - 4 * f - hl) / nt
    zz = [0, f, 2 * f, 3 * f, 4 * f]; F = ['hips', 'spine', 'chest', 'neck', 'head']; at = {b: V3(0, y, z) for b, z in zip(F, zz)}; kin = {b: a for a, b in zip([None] + F, F)}; d = V3(0, -.05, 1); at['jaw'] = at['head'] + V3(0, -.06, .22) * hl; kin['jaw'] = 'head'; tips = dict(head=at['head'] + d * hl, jaw=at['head'] + V3(0, -.2, .85) * hl); TZ = [-tl * .35 - tl * i for i in range(nt + 1)]
    for i in range(nt): at[f'tail{i + 1}'] = V3(0, y * (1 - .5 * i / nt) if like not in ('spine', 'chain') else y, TZ[i]); kin[f'tail{i + 1}'] = f'tail{i}' if i else 'hips'
    tips[f'tail{nt}'] = V3(0, at[f'tail{nt}'][1] * .6, TZ[-1]); two = words(head, 'snake')[2] == 2
    B = [f'tail{i + 1}' for i in range(nt)][::-1] + F; cent = like == 'centipede' or D.get('legs')
    if cent:
        n = int(D.get('legs', 14)); S_ = np.linspace(TZ[-1] * .92, 3.6 * f, n)
        for k, z in enumerate(S_):
            b = next((b for b, a, e in zip(B, [at[x][2] for x in B], [at[x][2] for x in B[1:]] + [9]) if a <= z < e), B[0])
            for sd, Q_ in ((1, 'L'), (-1, 'R')): n_ = f'oar{n - k}{Q_}'; at[n_] = V3(sd * r * .7, y, z); kin[n_] = b; tips[n_] = V3(sd * r * 3.3, .004, z - r * .4)
    if two: at['head2'] = at['head'] - [.09 * s, 0, 0]; at['head'] = at['head'] + [.09 * s, 0, 0]; kin['head2'] = 'neck'; at['jaw2'] = at['head2'] + V3(-.06, -.06, .2) * hl; kin['jaw2'] = 'head2'; tips['head2'] = at['head2'] + V3(-.42, -.05, .9) * hl; tips['head'] = at['head'] + V3(.42, -.05, .9) * hl; tips['jaw2'] = at['jaw2'] + V3(-.2, -.1, .5) * hl; at['jaw'] = at['head'] + V3(.06, -.06, .2) * hl; tips['jaw'] = at['jaw'] + V3(.2, -.1, .5) * hl
    T.r['height'] = 4 * f * .85 + hl * .4; q.bones(at, kin, tips, 'serpent'); at = q.at; P = [V3(*tips[f'tail{nt}'])] + [at[b] for b in B[:-1]] + [V3(0, y, 4 * f)]; Bn = B[:-1]; Bn = [B[0]] + B[:-1]; l_ = np.r_[0, np.cumsum([np.linalg.norm(b - a) for a, b in zip(P[:-1], P[1:])])]; u = l_ / l_[-1]; body = like not in ('rope', 'chain', 'spine'); C = q.C = Clay(max(.0060, r / 9)); fin = None
    prof = {'snake': ([0, .12, .35, .65, .9, 1], [.10, .42, .85, 1.0, .80, .62]), 'eel': ([0, .2, .5, .85, 1], [.15, .55, .95, 1.0, .85]), 'centipede': ([0, .1, .9, 1], [.55, .85, 1., .8]), 'leech': ([0, .15, .45, .8, 1], [.45, .95, 1.15, .75, .62])}.get(like, ([0, 1], [1, 1])); R_ = np.interp(u, *prof) * r
    if body:
        flat = (UP, {'leech': .72, 'centipede': .62}.get(like, .92)) if like != 'eel' else (V3(1, 0, 0), .8)
        for i in range(len(P) - 1): C.cap(P[i], P[i + 1], R_[i], R_[i + 1], .02 * s, 1, Bn[i], flat)
        if like == 'centipede' or like == 'leech':                            # rings
            m = 22 if cent else 15
            for z in np.linspace(P[0][2] * .97, 4 * f, m): i = int(np.clip(np.searchsorted([p[2] for p in P], z) - 1, 0, len(P) - 2)); rr = np.interp(z, [p[2] for p in P], R_); C.egg(V3(0, np.interp(z, [p[2] for p in P], [p[1] for p in P]) + rr * .06, z), V3(1.16, .78 if cent else .84, .50 if cent else .42) * rr, None, .006 * s, 1, Bn[i])
    J_ = []                                                                  # links and vertebrae: each stays whole, and turns as the two bones it lies between do
    def link(m, z):
        zs = np.array([p[2] for p in P]); i = int(np.clip(np.searchsorted(zs, z) - 1, 0, len(P) - 2)); t = (z - zs[i]) / max(1e-6, zs[i + 1] - zs[i]); w = np.zeros(len(q.names)); o = i - 1 if t < .5 else i + 1; k = abs(t - .5); o = min(max(o, 0), len(Bn) - 1); w[q.names.index(Bn[i])] += 1 - k; w[q.names.index(Bn[o])] += k; J_.append((m[0], np.asarray(m[1]), np.tile(w, (len(m[0]), 1))))
    def linked(st):
        n = 0; F_ = []
        for v, f, w in J_: F_.append(f + n); n += len(v)
        T.add((np.concatenate([j[0] for j in J_]), np.concatenate(F_), None), st, bone='*', W=np.concatenate([j[2] for j in J_]))
    if like == 'spine':
        bn = q.stuff(BONEISH); n = 34
        for j, z in enumerate(np.linspace(P[0][2], 4 * f, n)):
            k = r * (.45 + .55 * min(1, j / 14)); link(tube([V3(0, y, z - k * .55), V3(0, y, z + k * .55)], [k * .78, k * .70], 6), z); link(tube([V3(0, y + k * .5, z), V3(0, y + k * 2.1, z - k * .9)], [k * .34, k * .12], 4), z)
            if j % 2 == 0 and 8 < j < n - 5: [link(tube([V3(x * k * .5, y, z), V3(x * k * 1.9, y + k * .35, z - k * .4), V3(x * k * 2.7, y - k * .45, z - k * .4), V3(x * k * 2.5, y - k * 1.15, z - k * .05), V3(x * k * 1.5, .012, z + k * .3)], [k * .26, k * .24, k * .22, k * .17, k * .05], 4), z) for x in (-1, 1)]
        linked(bn)
    if like == 'chain':
        n = int(l_[-1] / (r * 2.5)); ir = q.stuff((.10, .085, .075, .5, .5))
        for j in range(n):
            z = P[0][2] + (j + .5) * (P[-1][2] - P[0][2]) / n; X = V3(1, 0, 0) if j % 2 else UP; link(tube([V3(0, y, z) + X * math.cos(a) * r * .95 + V3(0, 0, 1) * math.sin(a) * r * 1.75 for a in np.linspace(0, TAU, 9)], r * .32, 5, cap=False), z)
        linked(ir)
    if like == 'rope':
        q.sheet(tube(spline(P, 3), r * .92, 7, twist=0, shape=lambda a, i: 1 + .17 * math.cos(3 * a + i * 1.7)), 'rope', l_, [*B[:-1], 'head'] if len(l_) == len(B) + 1 - 0 and False else [Bn[0], *B[:-1], 'neck'][-len(l_):]); T.add(blades(P[0], V3(0, .05, -1), g, 14, .26 * s, .010 * s, open_=.35, droop=.2, r=r * .4), 'twine', bone=B[0]); e = at['head']; T.add(tube([e + V3(math.sin(a) * .20, .03 * math.sin(a * 2), .24 - math.cos(a) * .24) * s for a in np.linspace(0, TAU, 13)], r * .8, 6), 'rope', bone='head'); [T.add(tube([e + V3(math.cos(a) * r * 1.25, math.sin(a) * r * 1.25, z * r) for a in np.linspace(0, TAU, 8)], r * .42, 5, cap=False), 'rope', bone='neck') for z in (-2.2, -1.2, -.2)]
    if like == 'chain': e = at['head']; T.add(tube(spline([e, e + V3(0, .02, .16) * s, e + V3(0, .14, .30) * s, e + V3(0, .26, .18) * s, e + V3(0, .20, .06) * s], 3), np.array([1.5, 1.6, 1.7, 1.7, 1.6, 1.5, 1.4, 1.3, 1.1, .9, .6, .3, .05]) * r * .5, 6), 'rust', bone='head')
    who = {'spider': 'none', 'maw': 'maw', 'none': None}.get(own, own)
    hd = head if not nat else {'snake': 'snake', 'eel': 'eel', 'leech': 'maw', 'spine': 'wolf skull'}.get(like)
    if like == 'centipede' and nat:
        o = at['head']; C.egg(o + V3(0, .0, .06) * s, V3(.11, .06, .10) * s, None, .02 * s, 1, 'head')
    elif hd: fin, _ = anyhead(q, C, at['head'], tips['head'] - at['head'], hl, hd, own if own in HEADS else 'snake', horns, ears, D.get('gape'), two=(at['head2'], tips['head2'] - at['head2']) if two else None); two and [C.cap(at['neck'], at[b], r * .72, r * .66, .02 * s, 1, b) for b in ('head', 'head2')]
    if body: q.skin(C, tris or (2900 if not cent else 2300), keep={'head': .8, 'jaw': .8, 'neck': .3}, soft=r * .95)
    else:
        a = T.P[0]; Vs = np.concatenate([p['V'] for p in T.P]); from_ = [(p, p['bone']) for p in T.P]; V, N, W = [], [], []
        for p, b in from_: Nn = normals(p['V'], p['F']); V.append(p['V']); N.append(Nn); w = p['W'] if p['W'] is not None else np.eye(len(q.names))[[q.names.index(b)] * len(p['V'])]; W.append(w)
        Fs, n = [], 0
        for p in T.P: Fs.append(np.asarray(p['F']) + n); n += len(p['V'])
        o = dict(V=np.concatenate(V), N=np.concatenate(N), W=np.concatenate(W), part=None, tag='solid', ask=on(np.concatenate(V), np.concatenate(Fs))); q.skins.insert(0, o); q.main = o; q.ask = o['ask']
        if len(C.L) and hd: q.skin(C, 900, tag='head')
    fin and fin()
    if like == 'centipede' and nat:
        o = at['head']; e_ = q.stuff((*EYES[q.eye][0], EYES[q.eye][1]) if isinstance(q.eye, str) else q.eye); [T.add(lump(rr * s, g, o + V3(x * a, b, c) * s, 0, 1), e_, bone='head') for x in (-1, 1) for a, b, c, rr in ((.055, .045, .11, .018), (.080, .030, .085, .014))]; fg = q.stuff((.05, .035, .03, .2))
        for x in (-1, 1): T.add(tube(spline([o + V3(x * .09, -.01, .06) * s, o + V3(x * .15, -.02, .15) * s, o + V3(x * .10, -.03, .23) * s, o + V3(x * .015, -.03, .24) * s], 3), np.linspace(.032, .003, 10) * s, 6), fg, bone='jaw'); T.add(tube(spline([o + V3(x * .05, .03, .13) * s, o + V3(x * .16, .12, .30) * s, o + V3(x * .30, .10, .44) * s], 4), np.linspace(.012, .003, 9) * s, 4), fg, bone='head')
        T.r['points'] = {'mouth': ('head', tuple(float(x) for x in o + V3(0, 0, .2) * s))}
    if cent:
        lg = q.stuff(tuple(V3(.20, .085, .040) * np.clip(q.tone, .3, 1.3)) + (.35,))
        for b in q.names:
            if b.startswith('oar'): a, e = q.ends(b); k = r * .20; T.add(tube([a, a + (e - a) * [.55, 0, .3] + UP * r * .7, e + UP * r * .3 - (e - a) * [.08, 0, 0], e], [k, k * .8, k * .5, .002], 4), lg, bone=b)
    if like == 'eel':
        fn = q.stuff(tuple(V3(.055, .070, .062) * np.clip(q.tone, .4, 1.5)) + (.35,)); z = np.linspace(P[0][2] - .12 * s, P[-3][2], 22); yy = np.interp(z, [p[2] for p in P], [p[1] for p in P]); rr = np.interp(z, [p[2] for p in P], R_); V = np.concatenate([np.column_stack([0 * z, yy + rr * .4, z]), np.column_stack([.01 * np.sin(z * 30), yy + rr + (.07 + .05 * np.sin(np.linspace(0, math.pi, 22))) * s * g.uniform(.6, 1.1, 22), z])]); m = backed(V, grid(None, 21, 1)); W = np.zeros((len(m[0]), len(q.names))); j = [q.names.index(Bn[int(np.clip(np.searchsorted([p[2] for p in P], v[2]) - 1, 0, len(P) - 2))]) for v in m[0]]; W[np.arange(len(j)), j] = 1; T.add((m[0], m[1], None), fn, bone='*', W=W)
    if back or q.more:
        for wd in (back or '').split(): v = {'branches': 'branch', 'mane': 'tuft', 'spines': 'spine'}.get(wd, wd if wd in GROWS else wd.rstrip('s')); v in GROWS and q.grow(v, 'crest', 14 if v == 'spine' else 9, .8)
        if q.more in ('tuft', 'plate', 'twig', 'plume') and body: q.grow({'tuft': 'tuft', 'plate': 'plate', 'twig': 'thorn', 'plume': 'feather'}[q.more], 'crest', 10, .7)
    return dict(z=(-L, L), y=y, wide=r, deep=r, H=r * 3, neck=None)


# ------------------------------------------------------------------------------------------------ on wings
# high: how high it flies, long: its trunk, thick, span: from tip to tip, chord: how deep a wing is, wing, pairs, head, hide
FLY = dict(bird=(1.55, .52, .125, 1.75, .40, 'feather', 1, 'bird'), bat=(1.55, .36, .110, 1.80, .66, 'skin', 1, 'bat'), moth=(1.40, .44, .105, 1.45, .55, 'gauze', 2, 'none'), wasp=(1.35, .40, .105, 1.25, .26, 'gauze', 2, 'none'), ray=(1.25, .95, .130, 1.95, .80, 'flesh', 1, 'none'), book=(1.45, .42, .030, .96, .52, 'pages', 1, 'none'), head=(1.60, .20, .120, 1.35, .40, 'skin', 1, 'face'))
def flyer(q, hide, head, horns, back, tail, ears, tris):
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like if q.like in FLY else 'bird'; Y, lg, th, span, chord, wing, pairs, own = FLY[like]; Y = D.get('high', Y * max(.85, s ** .35)); lg *= s * D.get('long', g.uniform(.94, 1.06)); th *= s * D.get('thick', 1.); span *= s * D.get('span', g.uniform(.94, 1.08)); chord *= s * D.get('deep', 1.); wing = D.get('wing', wing); pairs = int(D.get('pairs', pairs)); nat = not head or head == 'natural'; P = lambda x, y, z: V3(x, Y + y, z)
    zf = lg * .5; at = dict(hips=P(0, 0, -lg * .18), chest=P(0, .01 * s, lg * .12), neck=P(0, .03 * s, zf)); kin = dict(hips=None, chest='hips', neck='chest'); nk = {'bird': .10, 'bat': .03}.get(like, .02) * s; hl = {'bird': .30, 'bat': .28, 'head': .34, 'ray': .34, 'moth': .26, 'wasp': .26, 'book': .30}[like] * s * D.get('headsize', 1.); at['head'] = P(0, .05 * s + nk * .4, zf + nk) if like not in ('head', 'ray') else P(0, 0, .02 if like == 'head' else zf); kin['head'] = 'neck'; hd = V3(0, -.12, 1); tips = dict(head=at['head'] + hd * hl); at['jaw'] = at['head'] + V3(0, -.08, .2) * hl; kin['jaw'] = 'head'; tips['jaw'] = at['head'] + V3(0, -.24, .8) * hl
    half = span / 2; tt = [0, .32, .66, 1.]; zr = lg * (.22 if like != 'ray' else .05); x0 = th * (.62 if like not in ('book', 'head') else .25 if like == 'book' else .9); yr = {'bird': .05, 'bat': .05, 'moth': .05, 'wasp': .05, 'head': .02}.get(like, 0) * s; WG = []
    for p in range(pairs):
        for sd, Q_ in ((1, 'L'), (-1, 'R')):
            nm = ('wing', 'hind')[p]; z0 = zr - p * lg * .28; hf = half * (1 - .30 * p); m = 3 if p == 0 else 2; sw = {'bird': (.10, -.10), 'bat': (.10, .02), 'moth': (.16, .10), 'wasp': (-.05, -.22), 'ray': (-.10, -.34), 'book': (0, 0), 'head': (.10, .0)}[like]; sw = sw if p == 0 else (-.10, -.34); pts = [P(sd * (x0 + (hf - x0) * t), yr - p * .02 * s, z0 + hf * np.interp(t, [0, .32, 1], [0, *sw])) for t in (tt if m == 3 else [0, .5, 1.])]; names = [f'{nm}{i + 1}{Q_}' for i in range(m)]
            for i, b in enumerate(names): at[b] = pts[i]; kin[b] = names[i - 1] if i else 'chest'
            tips[names[-1]] = pts[-1]; WG.append((p, sd, pts, names))
    tn = {'bird': 1, 'bat': 1, 'moth': 2, 'wasp': 3, 'ray': 4, 'book': 2, 'head': 4}[like]; tlen = {'bird': .42, 'bat': .16, 'moth': .34, 'wasp': .52, 'ray': 1.25, 'book': .40, 'head': .62}[like] * s; dn = {'head': (0, -1, -.25), 'book': (0, -1, -.1), 'wasp': (0, -.45, -1)}.get(like, (0, -.12, -1)); tp = [at['hips'] + V3(0, 0, -lg * .26 if like not in ('head', 'book') else 0) + unit(dn) * tlen * i / tn for i in range(tn + 1)]
    for i in range(tn): at[f'tail{i + 1}'] = tp[i]; kin[f'tail{i + 1}'] = f'tail{i}' if i else 'hips'
    tips[f'tail{tn}'] = tp[-1]; Lg = {'bird': [('leg', -.02, .26)], 'bat': [('leg', -.12, .14)], 'wasp': [('leg', .14, .32), ('leg2', -.02, .38)], 'moth': [('leg', .12, .20), ('leg2', 0, .22)]}.get(like, [])
    for n, z, l in Lg:
        for sd, Q_ in ((1, 'L'), (-1, 'R')): at[n + Q_] = P(sd * th * .55, -th * .6, z * s); kin[n + Q_] = 'chest' if z > 0 else 'hips'; tips[n + Q_] = at[n + Q_] + V3(sd * .04, -l, -.05 if like != 'bird' else .02) * s
    q.bones(at, kin, tips, 'flyer'); at = q.at; C = q.C = Clay(max(.0050, .0078 * s)); E = lambda c, r, b, k=.03, op=1, R=None: C.egg(V3(*c), V3(*r), R, k * s, op, b); body = like not in ('book',)
    if like in ('bird', 'bat', 'moth', 'wasp'):
        E(P(0, -.01 * s, lg * .16), (th, th * 1.08, lg * .34), 'chest'); E(P(0, 0, -lg * .18), (th * .82, th * .88, lg * .30), 'hips'); C.cap(at['neck'], at['head'], th * .62, th * .52, .04 * s, bone='neck'); [E(P(sd * th * .6, yr * .7, zr), (th * .5, th * .42, lg * .16), 'chest') for sd in (-1, 1)]
        if like in ('wasp', 'moth'): R = [.5, 1.0, .92, .12] if like == 'wasp' else [.8, .85, .15]; [C.cap(tp[i], tp[i + 1], th * R[i] * 1.0, th * R[i + 1] * 1.0, .02 * s, bone=f'tail{i + 1}') for i in range(tn)]; [E(tp[0] + (tp[-1] - tp[0]) * u, V3(1.06, 1.06, .35) * th * np.interp(u, np.linspace(0, 1, len(R)), R), f'tail{min(tn, int(u * tn) + 1)}', .006, 1, basis_(tp[-1] - tp[0])) for u in np.linspace(.18, .88, 6)]
        if like in ('wasp', 'moth') and nat: E(at['head'] + V3(0, 0, .06) * s, V3(.095, .085, .075) * s, 'head'); [E(at['head'] + V3(x * .075, .02, .075) * s, V3(.045, .065, .045) * s, 'head', .005) for x in (-1, 1)]
    elif like == 'ray': E(P(0, 0, 0), (th * 1.5, th * .72, lg * .56), 'hips', .05); E(P(0, .01 * s, lg * .22), (th * 1.3, th * .75, lg * .30), 'chest', .05)
    if wing == 'flesh':                                                     # the wing is the body itself, gone flat
        for p, sd, pts, names in WG:
            for i in range(len(pts) - 1):
                for w_, k in ((.30, .46), (0, .50), (-.34, .40)): a, b = pts[i], pts[i + 1]; t0, t1 = i / (len(pts) - 1), (i + 1) / (len(pts) - 1); c0, c1 = chord * (1 - .55 * t0), chord * max(.12, 1 - .95 * t1 ** 1.4); C.cap(a * [.4 if i == 0 else 1, 1, 1] + [0, 0, w_ * c0], b + [0, 0, w_ * c1], c0 * k * .5, c1 * k * .5, .03 * s, 1, names[i], (UP, .16))
    if body and wing in ('skin', 'feather'): [C.cap(pts[i], pts[i + 1], th * (.34 - .08 * i) + .004, th * (.26 - .07 * i) + .004, .015 * s, 1, names[i]) for p, sd, pts, names in WG for i in range(len(pts) - 1 if wing == 'feather' else 2)]
    if like == 'ray': [C.cap(tp[i], tp[i + 1], .045 * s * (1 - i / 4.5), .045 * s * (1 - (i + 1) / 4.5), .03 * s, 1, f'tail{i + 1}') for i in range(tn)]
    fin = None; hw = None if nat and like in ('moth', 'wasp', 'book', 'ray') else head if not nat else own
    if like == 'bird' and nat: hw = 'bird'
    if hw: fin, _ = anyhead(q, C, at['head'], hd, hl, hw, own if own in HEADS else 'bird', horns, ears, D.get('gape'))
    if like == 'head' and hw: C.cap(at['head'] - V3(0, .10, .02) * s, at['head'] - V3(0, .19, .03) * s, .062 * s, .055 * s, .03 * s, bone='neck')
    if len(C.L): q.skin(C, tris or {'ray': 2600, 'head': 2300}.get(like, 1900), keep={'head': .85, 'jaw': .85, 'tail1': .2}, soft=.012 * s); fin and fin()
    if like == 'book': cv = q.st if hide not in ('bald',) else q.name_(('hide', .55, tuple(np.round(q.tone * V3(.62, .42, .34), 3)), .6, 0)); solid(q, [(tube([P(0, 0, -chord * .5), P(0, 0, chord * .5)], .035 * s, 7, flat=.7), cv, 'chest')])
    # ---- the wings
    mem = q.stuff(D['skin']) if 'skin' in D else q.dye(('flesh', .7, (.34, .31, .31), .60, 0)) if hide in ('bald', 'fur', 'flayed', 'skin', 'wet') else q.dye(HIDE[hide][0], .8); fe = q.name_(('crow', .22, tuple(np.round(np.clip(q.tone, .2, 2.4), 3)), .50, 0)); W1 = []
    for p, sd, pts, names in WG:
        ln = [np.linalg.norm(b - a) for a, b in zip(pts[:-1], pts[1:])]; cum = np.r_[0, np.cumsum(ln)]; along = lambda t: V3(*[np.interp(t * cum[-1], cum, [x[i] for x in pts]) for i in range(3)]); boneof = lambda t: names[int(np.clip(np.searchsorted(cum, t * cum[-1], 'right') - 1, 0, len(names) - 1))]
        def cloth_(V, nu, nv, ts, st, both=True):
            m = backed(V, fix_(V, grid(None, nv, nu), UP)); n = len(m[0]) // 2 if len(m[0]) == 2 * len(V) else len(m[0]); x = np.tile(ts, 2)[:len(m[0])] if len(m[0]) == 2 * len(ts) else ts; W = np.zeros((len(m[0]), len(q.names))); j = np.clip(np.searchsorted(cum, x * cum[-1], 'right') - 1, 0, len(names) - 1); f = (x * cum[-1] - cum[j]) / np.array(ln)[j]; pr = np.where((f < .25) & (j > 0), .5 - f * 2, 0); nx = np.where((f > .75) & (j < len(names) - 1), (f - .75) * 2, 0)
            idx = np.array([q.names.index(b) for b in names]); W[np.arange(len(x)), idx[j]] = 1 - pr - nx; W[np.arange(len(x)), idx[np.maximum(j - 1, 0)]] += pr; W[np.arange(len(x)), idx[np.minimum(j + 1, len(names) - 1)]] += nx; T.add((m[0], m[1], None), st, bone='*', W=W)
        if wing == 'feather':
            for i, t in enumerate(np.linspace(.10, 1.0, 13)):               # the long ones, then what lies over them
                out = unit(V3(sd * np.interp(t, [0, .5, .8, 1], [.05, .12, .55, 1.6]), 0, -1)); l = chord * np.interp(t, [0, .45, .8, 1], [.95, 1.0, 1.25, 1.15]) * g.uniform(.86, 1.08) * (0 if g.uniform() < .06 else 1); l and T.add(fan(along(t) + UP * .004 * s * (i % 2), out, np.cross(UP, out), l, .088 * s * chord / (.40 * s) * (1.05 if t < .7 else .8), 2, .06, 0, .25), fe, bone=boneof(min(t, .999)))
            for i, t in enumerate(np.linspace(.05, .9, 8)): out = unit(V3(sd * np.interp(t, [0, .6, 1], [.05, .2, .8]), .06, -1)); T.add(fan(along(t) + UP * .022 * s + V3(0, 0, .03) * s, out, np.cross(UP, out), chord * .54, .100 * s, 1, .05, 0, .5), fe, bone=boneof(t))
        elif wing == 'skin':
            nu, nv = 12, 3; V, ts = [], []; F_ = [0, .34, .58, .80, 1.]; hole = g.uniform(0, 1, nu + 1)
            for i in range(nu + 1):
                t = i / nu; a = along(t); k = np.interp(t, F_, [.95, 1.05, 1.0, .72, .05]); near_ = min(abs(t - f) for f in F_); sc = 1 - .26 * min(1, near_ / .11) - (.18 if hole[i] < .15 and near_ > .05 else 0)
                for j in range(nv + 1): u = j / nv; V.append(a + V3(0, -.05 * math.sin(math.pi * u) * s * (near_ > .04), -chord * k * sc * u)); ts.append(t)
            cloth_(np.array(V), nu, nv, np.array(ts), mem); w_ = along(.34)
            for f in F_[2:]: e = along(f) + V3(0, 0, -chord * np.interp(f, F_, [.95, 1.05, 1.0, .72, .05])); mid = (w_ + e) / 2 + V3(sd * .02, .02, .05) * s; 
            for f, k in ((.34, 1.05), (.58, 1.0), (.80, .72)): a = along(f); e = a + V3(0, 0, -chord * k * .99); T.add(tube([a + UP * .006 * s, (a + e) / 2 + UP * .014 * s, e], [.013 * s, .009 * s, .004 * s], 4), q.st, bone=boneof(f))
            T.add(tube([along(.34), along(.67) + UP * .01 * s, along(1.)], [.016 * s, .011 * s, .004 * s], 5), q.st, bone='*'); W = np.zeros((len(T.P[-1]['V']), len(q.names))); tx = (T.P[-1]['V'][:, 0] * sd - x0) / (half - x0); [W.__setitem__((i, q.names.index(boneof(float(np.clip(x, 0, .999))))), 1.) for i, x in enumerate(tx)]; T.P[-1]['W'] = W; T.add(tube([along(.34), along(.34) + V3(sd * .02, .05, .07) * s, along(.34) + V3(sd * .02, .02, .11) * s], [.014 * s, .009 * s, .001], 4), q.stuff((.09, .075, .065, .4)), bone=names[1])
        elif wing in ('gauze', 'cloth'):
            nu, nv = 9, 3; V, ts = [], []; wasp_ = like == 'wasp'
            for i in range(nu + 1):
                t = i / nu; a = along(t); k = np.interp(t, [0, .3, .7, .92, 1], [.22, .62, 1.0, .85, .35] if wasp_ else [.45, .85, 1.1, .92, .40]) * (1 - (0 if wasp_ else .16) * (i % 2)); lead = (.10 if not wasp_ else .04) * chord * math.sin(math.pi * t)
                for j in range(nv + 1): u = j / nv; V.append(a + V3(0, .012 * math.sin(3 * t + u * 2) * s, lead - chord * k * u)); ts.append(t)
            col = q.stuff(D['skin']) if 'skin' in D else q.name_(('barr_mt_hide' if not wasp_ else 'linen', .5 if not wasp_ else .6, tuple(np.round(q.tone * (V3(.95, .82, .66) if not wasp_ else V3(.40, .40, .36)), 3)), .9 if not wasp_ else .25, 0)); cloth_(np.array(V), nu, nv, np.array(ts), col); vn = q.stuff((.07, .055, .045, .6)); [T.add(tube([along(.02), along(.5) + V3(0, .006, -chord * k * .5) * [1, s, 1], along(.93) + V3(0, .004, -chord * k * .75)], [.009 * s, .006 * s, .002 * s], 3), vn, bone=names[0]) for k in ()]; T.add(tube([along(t) + V3(0, .004 * s, (.10 if not wasp_ else .04) * chord * math.sin(math.pi * t)) for t in np.linspace(0, .98, 7)], np.linspace(.013, .004, 7) * s, 4), vn, bone='*'); X_ = T.P[-1]; W = np.zeros((len(X_['V']), len(q.names))); tx = (np.abs(X_['V'][:, 0]) - x0) / max(1e-6, abs(pts[-1][0]) - x0); [W.__setitem__((i, q.names.index(boneof(float(np.clip(x, 0, .999))))), 1.) for i, x in enumerate(tx)]; X_['W'] = W
            if not wasp_: c = along(.68) + V3(0, .01, -chord * .42); T.spot(c, .105 * s, (.030, .022, .020), .97, .8); T.spot(c, .062 * s, (.42, .16, .035) if p == 0 else (.34, .30, .22), .97, .7); T.spot(c, .030 * s, (.012, .010, .012), .98, .3)
        elif wing == 'pages':
            w_, b = half * .98, chord * .5; T.add(box((sd * (w_ / 2 + .02 * s), Y - .006 * s, 0), (w_ / 2, .010 * s, b), bevel=.004 * s), cv, bone=names[0]); [T.add(box((sd * (w_ - .03 * s), Y - .006 * s, z * (b - .03 * s)), (.045 * s, .015 * s, .045 * s), bevel=.004 * s), 'barr_brass', bone=names[0]) for z in (-1, 1)]; pg = q.stuff(D['page']) if 'page' in D else q.name_(('linen', .5, (.95, .86, .66), .9, 0)); T.add(box((sd * (w_ * .46 + .01 * s), Y + .022 * s, 0), (w_ * .45, .020 * s, b * .92), bevel=.006 * s), pg, bone=names[0])
            for k in range(3): nu = 5; an = math.radians(14 + 24 * k); V, ts = [], []; [(V.append(P(sd * w_ * .92 * t * math.cos(an * (1 - .4 * t)), .035 * s + w_ * .92 * t * math.sin(an * (1 - .5 * t)), (j - .5) * b * 1.86 + g.normal(0, .010) * s)), ts.append(t)) for t in np.linspace(0, 1, nu + 1) for j in (0, 1)]; m = np.array(V); W = np.zeros((len(m) * 2, len(q.names))); mm = backed(m, fix_(m, grid(None, 1, nu), UP)); W = np.zeros((len(mm[0]), len(q.names))); t_ = np.tile(ts, len(mm[0]) // len(ts)); [W.__setitem__((i, q.names.index(names[min(2, int(x * 2.6))])), 1.) for i, x in enumerate(t_)]; T.add((mm[0], mm[1], None), pg, bone='*', W=W)
            for r_ in range(5): c = P(sd * w_ * .46, .044 * s, (r_ - 2) * b * .34); T.spot(c, .05 * s, (.030, .020, .018), .8, .9, c + V3(w_ * .3, 0, 0)) if g.uniform() < .8 else None
    # ---- tail, legs, what else belongs to it
    if like == 'bird': a = tp[0]; [T.add(fan(a + UP * .004 * abs(i) * s, unit(V3(i * .16, -.10, -1)), V3(1, 0, 0), tlen * (1.15 - .07 * abs(i)), .045 * s, 2, .03, 0, .5), fe, bone='tail1') for i in (-2, -1, 0, 1, 2)]; q.more == 'plume' and [q.grow('feather', w_, n_, .62) for w_, n_ in (('back', 9), ('neck', 7), ('belly', 5))]
    if like == 'bat': V = np.array([at['hips'] + V3(-.05, -.02, -.06) * s, at['hips'] + V3(.05, -.02, -.06) * s, at['hips'] + V3(.09, -.05, -.24) * s, at['hips'] + V3(0, -.04, -.17) * s, at['hips'] + V3(-.09, -.05, -.24) * s]); T.add(backed(V, np.array([(0, 1, 3), (1, 2, 3), (0, 3, 4)])), mem, bone='tail1'); q.more == 'tuft' and q.grow('tuft', 'neck', 7, .55)
    if like == 'moth': q.grow('tuft', 'neck', 9, .55); [T.add(tube(spline([at['head'] + V3(x * .03, .07, .10) * s, at['head'] + V3(x * .12, .20, .20) * s, at['head'] + V3(x * .24, .22, .30) * s], 3), np.linspace(.010, .004, 7) * s, 3), 'black', bone='head') for x in (-1, 1)]; [T.add(fan(at['head'] + V3(x * (.06 + .05 * i), .13 + .025 * i, .15 + .035 * i) * s, V3(x * .6, .3, -.5), V3(0, 0, 1), .07 * s, .010 * s, 1), 'black', bone='head') for x in (-1, 1) for i in range(4)]
    if like in ('moth', 'wasp') and nat:
        ec = EYES.get(q.eye, (q.eye, .2)) if isinstance(q.eye, str) else (q.eye, .3); e_ = q.stuff((*ec[0], ec[1])); [T.add(lump((.046 * s, .068 * s, .048 * s), g, at['head'] + V3(x * .080, .022, .080) * s, 0, 1), e_, bone='head') for x in (-1, 1)]; md = q.stuff((.06, .045, .035, .25)); [T.add(tube([at['head'] + V3(x * .035, -.055, .11) * s, at['head'] + V3(x * .055, -.10, .16) * s, at['head'] + V3(x * .006, -.13, .17) * s], [.022 * s, .016 * s, .002], 5), md, bone='jaw') for x in (-1, 1)]; like == 'wasp' and [T.add(tube([at['head'] + V3(x * .03, .06, .12) * s, at['head'] + V3(x * .08, .15, .22) * s, at['head'] + V3(x * .14, .10, .36) * s], [.009 * s, .008 * s, .004 * s], 4), md, bone='head') for x in (-1, 1)]; T.r['points'] = {'mouth': ('head', tuple(float(x) for x in at['head'] + V3(0, -.08, .14) * s))}; q.eye in ('ember', 'cold', 'bile') and T.r.update(glow=(ec[0], .40, 1.3))
        if like == 'wasp': e = unit(tp[-1] - tp[-2]); T.add(tube([tp[-1] - e * .02 * s, tp[-1] + e * .10 * s, tp[-1] + e * .22 * s + V3(0, -.02, .05) * s], [.022 * s, .012 * s, .001], 5), md, bone=f'tail{tn}'); [T.spot(tp[0] + (tp[-1] - tp[0]) * u, .055 * s, D.get('stripe', (.36, .22, .045)), .85, .4, tp[0] + (tp[-1] - tp[0]) * u + V3(.02, .07, 0) * s) for u in (.36, .60, .84)]
    if like == 'ray': T.add(tube([tp[-1], tp[-1] + V3(0, .02, -.12) * s, tp[-1] + V3(0, .10, -.30) * s], [.018 * s, .014 * s, .001], 4), q.stuff(BONEISH), bone=f'tail{tn}'); (nat and (([T.add(lump(.034 * s, g, P(x * th * 1.0, .055 * s, zf * .80), 0, 1), q.stuff((*EYES[q.eye][0], EYES[q.eye][1]) if isinstance(q.eye, str) else q.eye), bone='chest') for x in (-1, 1)]), [T.add(tube([P(x * .035 * s, -.055 * s, zf * .86), P(x * .035 * s, -.105 * s, zf * .90)], [.012 * s, .001], 4), 'oldtooth', bone='chest') for x in (-3, -2, -1, 0, 1, 2, 3)])); T.r.setdefault('points', {'mouth': ('chest', (0., float(Y - .06 * s), float(zf)))})
    if like == 'book': q.sheet(tube([P(.01 * s, -.02 * s, 0), *tp[1:]], .020 * s, 4, flat=.25), q.stuff(D.get('ribbon', (.20, .025, .022, .7))), np.r_[0, np.cumsum([np.linalg.norm(b - a) for a, b in zip([P(.01 * s, -.02 * s, 0), *tp[1:-1]], tp[1:])])], ['tail1', 'tail2', 'tail2']); T.r['points'] = {'mouth': ('chest', (0., float(Y + .05), 0.))}; q.grow('eye', [(P(x * half * .45, .045 * s, z * chord * .22), UP, 'wing1L' if x > 0 else 'wing1R') for x, z in ((1, .3), (-1, -.4), (-1, .5))], k=1.2) if D.get('eyes_in', 1) else None
    if like == 'head':
        c = at['head'] - V3(0, .19, .03) * s; cut_end(q, c, V3(0, -1, -.15), .054 * s, 'neck'); bn = q.stuff(BONEISH); k = 9; [T.add(tube([(p_ := tp[0] + (tp[-1] - tp[0]) * (i + .3) / k + V3(0, -.10, 0) * s), p_ + unit(tp[-1] - tp[0]) * tlen / k * .7], [.030 * s * (1 - .06 * i), .025 * s * (1 - .06 * i)], 5), bn, bone=f'tail{min(tn, int(i / k * tn) + 1)}') for i in range(k)]; gt = q.stuff((.26, .045, .040, .28)); [T.add(tube(spline([c + V3(x, 0, z) * s, c + V3(x * 2.2, -.16, z * 2) * s, c + V3(x * 1.4, -.34 - .1 * j, z * 2.5 - .04) * s], 3), np.linspace(.016, .006, 7) * s, 4), gt, bone='tail1') for j, (x, z) in enumerate(((.03, .02), (-.035, .01), (.01, -.04)))]
    for n, z, l in Lg:
        for Q_ in 'LR':
            a, e = q.ends(n + Q_); st = q.stuff((.075, .065, .055, .5)); sd = 1 if Q_ == 'L' else -1
            if like == 'bird':
                T.add(tube([a, (a + e) / 2 + V3(0, 0, -.03) * s, e], [.030 * s, .016 * s, .014 * s], 5), st, bone=n + Q_); [T.add(tube([e, e + V3(x * .035, -.015, zz) * s, e + V3(x * .045, -.07, zz * 1.25) * s], [.012 * s, .010 * s, .001], 4), st, bone=n + Q_) for x, zz in ((-1, .06), (0, .08), (1, .06), (0, -.06))]
            else: T.add(tube([a, a + (e - a) * .35 + V3(sd * .07, .03, .03) * s, a + (e - a) * .75 + V3(sd * .05, 0, -.03) * s, e], [.017 * s, .013 * s, .009 * s, .002], 4), st if like != 'bat' else q.st, bone=n + Q_)
    if q.more == 'plate' and body: q.grow('plate', 'back', 5, .7)
    for wd in (back or '').split(): v = {'branches': 'branch', 'mane': 'tuft', 'spines': 'spine'}.get(wd, wd if wd in GROWS else wd.rstrip('s')); v in GROWS and q.grow(v, 'crest', 7, .7)
    return dict(z=(-lg / 2, lg / 2), y=Y, wide=th, deep=th, H=th * 4, neck=None)
def basis_(d): d = unit(d); X = unit(np.cross(UP, d)); return np.array([X, np.cross(d, X), d])


# ------------------------------------------------------------------------------------------------ what floats
def ghost(q, hide, head, horns, back, tail, ears, tris):
    """shroud: a hood and a robe with nobody in it but hands and a face; torso: the upper half of somebody, spine and all; rags: a knot of strips round a face."""
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like; H = s * D.get('high', g.uniform(.96, 1.06)); w = D.get('thick', 1.); arms = D.get('arms', 1); nat = not head or head == 'natural'; P = lambda x, y, z: V3(x * w, y, z) * H; y0 = .16
    at = dict(hips=P(0, .98, 0), spine=P(0, 1.14, 0), chest=P(0, 1.30, .01), neck=P(0, 1.50, .02), head=P(0, 1.58, .05)); kin = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck'); hl = .30 * H * D.get('headsize', 1.); hd = V3(0, -.10, 1); at['jaw'] = at['head'] + V3(0, -.03, .06) * H; kin['jaw'] = 'head'; tips = dict(head=at['head'] + hd * hl, jaw=at['head'] + V3(0, -.10, .16) * H)
    for sd, Q_ in ((1, 'L'), (-1, 'R')):
        for b, p, k in (('arm', (.175, 1.45, .0), 'chest'), ('fore', (.30, 1.20, .02), 'arm' + Q_), ('hand', (.36, .94, .07), 'fore' + Q_)): at[b + Q_] = P(p[0] * sd, *p[1:]); kin[b + Q_] = k
        tips['hand' + Q_] = P(.38 * sd, .76, .10)
    tp = [P(0, .90, -.02), P(0, .72, -.05), P(0, .54, -.09), P(0, .36, -.14), P(0, y0, -.20)]
    for i in range(4): at[f'tail{i + 1}'] = tp[i]; kin[f'tail{i + 1}'] = f'tail{i}' if i else 'hips'
    tips['tail4'] = tp[4]; nr = int(D.get('tatters', 8 if like == 'rags' else 7)); nr = min(nr, 8); RA = [(i + g.uniform(-.2, .2)) / nr * TAU for i in range(nr)]; rr = {'shroud': .20, 'torso': .085}.get(like, .11); ytop = {'shroud': .62, 'torso': 1.02}.get(like, .96)
    for i, a in enumerate(RA): d = V3(math.sin(a), 0, math.cos(a)); at[f'rag{i + 1}a'] = P(d[0] * rr, ytop, d[2] * rr); at[f'rag{i + 1}b'] = P(d[0] * rr * 1.25, ytop - .24, d[2] * rr * 1.25 - .03); kin[f'rag{i + 1}a'] = 'tail1' if like == 'shroud' else 'hips'; kin[f'rag{i + 1}b'] = f'rag{i + 1}a'; tips[f'rag{i + 1}b'] = P(d[0] * rr * 1.4, ytop - .50, d[2] * rr * 1.4 - .08)
    q.bones(at, kin, tips, 'ghost'); at = q.at; C = q.C = Clay(.0062 * H); gn = q.d('gaunt', .7, .95); sk = q.name_(('flesh', .8, tuple(np.round(q.tone * V3(.54, .64, .66), 3)), .62, 0)); N = {}
    cl = q.st if hide in ('cloth', 'straw', 'fur', 'feather') else q.stuff(D.get('robe', 'pitch' if g.uniform() < .5 else 'weeds')); own = {'shroud': 'skull face', 'torso': 'face', 'rags': 'skull'}.get(like, 'face'); sh = like == 'shroud'
    if arms:
        for Q_ in 'LR':
            not sh and armof(C, at, Q_, gn, .85, H); sh and C.cap((at['fore' + Q_] + at['hand' + Q_]) / 2, at['hand' + Q_], .020 * H, .016 * H, .01, bone='fore' + Q_); N[Q_] = hand(C, at, Q_, H * 1.18, curl=.30, splay=1.5, claw=.9, long=1.35, thick=.95)
    if not sh:
        C.egg(P(0, 1.36, .0), V3(.150 * w, .150, .095) * H, None, .04, 1, 'chest'); C.cap(P(-.13, 1.455, 0), P(.13, 1.455, 0), .045 * H, None, .04, 1, 'chest'); C.egg(P(0, 1.19, .0), V3(.105 * w, .12, .07) * H, None, .05, 1, 'spine'); C.cap(P(0, 1.45, 0), at['head'], .050 * H, .046 * H, .03, 1, 'neck'); C.egg(P(0, 1.05, -.02), V3(.085, .05, .055) * H, None, .03, 1, 'hips')
        if like == 'torso': C.cap(P(0, 1.06, -.02), P(0, .93, -.03), .078 * H, .034 * H, .03, 1, 'hips'); [C.cap(P(math.sin(a) * .055, 1.0, math.cos(a) * .040 - .02), P(math.sin(a) * .070, .93 - .05 * (i % 3), math.cos(a) * .050 - .03), .020 * H, .005 * H, .014, 1, 'hips') for i, a in enumerate(np.arange(7) / 7 * TAU)]     # torn off at the waist: it ends in strings
        for i in range(7):
            for sd in (-1, 1): y = 1.44 - .038 * i; C.path([P(sd * .02, y + .02, -.085), P(sd * .135, y, -.02), P(sd * .110, y - .035, .075), P(sd * .02, y - .03, .098)], .0085 * H, .008, 1, 'chest' if i < 5 else 'spine', None, 2)
        C.egg(P(0, 1.13, .09), V3(.075, .07, .06) * H, None, .03, -1, 'spine')
    fin, _ = anyhead(q, C, at['head'] - V3(0, .02, .02) * H, hd, hl, own.split()[-1] if nat else head, 'bat', horns, ears, D.get('gape', .7))
    q.skin(C, tris or (2100 if sh else 2800), sk if hide not in ('bone', 'bark', 'ice', 'coal', 'stone') else q.st, keep={**{b + Q_: .7 for b in ('hand',) for Q_ in 'LR'}, 'head': .8}, soft=.012 * H, how=None if hide in ('bone', 'bark', 'ice', 'coal', 'stone') else HIDE['bald'][1]); fin(); [nails(T, n, 'hand' + Q_, .032 * H, q.stuff((.10, .085, .07, .45)), k=1.2 * H) for Q_, n in N.items()]; idx = {b: i for i, b in enumerate(q.names)}
    def rows_(V, nu, B, st, sh_=0):
        """A cloth of rows from top to bottom, each row held by B[i] = {bone: share}."""
        m = backed(V, fix_(V, grid(None, nu, len(B) - 1), None, V3(0, 0, 0) + [0, V[:, 1].mean(), 0])); W = np.zeros((len(V), len(q.names)))
        for r, w_ in enumerate(B):
            for b, k in w_.items(): W[r * (nu + 1):(r + 1) * (nu + 1), idx[b]] = k
        k = len(m[0]) // len(V); T.add((m[0], m[1], None), st, bone='*', W=np.tile(W, (k, 1))); return T.P[-1]
    if sh:
        nu = 20; ys = [1.50, 1.42, 1.28, 1.10, .92, .74, .56, .40]; rs = [.085, .175, .185, .165, .185, .235, .285, .330]; bn = [{'chest': 1}, {'chest': 1}, {'chest': .8, 'spine': .2}, {'spine': .7, 'hips': .3}, {'hips': .7, 'tail1': .3}, {'tail1': .8, 'tail2': .2}, {'tail2': 1}, {'tail3': 1}]; ph = g.uniform(0, 6, 3); V = []
        for r, (y, k) in enumerate(zip(ys, rs)):
            f = min(1, r / 5)
            for i in range(nu + 1): a = i / nu * TAU; z = 1 + f * (.13 * math.sin(a * 5 + ph[0]) + .08 * math.sin(a * 9 + ph[1])); yy = y - (f > .9) * (r == 7) * g.uniform(-.05, .16) if i < nu else V[-nu][1] / H; V.append(P(math.sin(a) * k * z * (1.12 if r < 4 else 1), yy, math.cos(a) * k * z * (.72 if r < 4 else .9) - .035 * max(0, r - 3) * .6))
        rows_(np.array(V), nu, bn, cl); nh = 11; V = []                     # the hood
        for r, (y, k, z) in enumerate(((1.44, .125, .0), (1.52, .125, -.005), (1.62, .138, -.01), (1.71, .125, -.005), (1.775, .080, .005), (1.80, .012, .03))):
            for i in range(nh + 1): a = math.radians(38 + (322 - 38) * i / nh); lip = .035 * (i in (0, nh)); V.append(P(math.sin(a) * (k + lip * .3), y + .01 * math.sin(i * 2.2), math.cos(a) * k * 1.12 + z + .03 + lip * (r < 5)))
        rows_(np.array(V), nh, [{'neck': .5, 'chest': .5}, {'neck': .6, 'head': .4}] + [{'head': 1}] * 4, cl)
        for sd, Q_ in ((1, 'L'), (-1, 'R')):                                # sleeves
            if not arms: break
            a, e, h = (at[b + Q_] for b in ('arm', 'fore', 'hand')); nu_ = 8; V = []; pts = [a + V3(-sd * .03, .02, 0) * H, a * .5 + e * .5, e, e * .5 + h * .5, h * 1.0 + V3(0, -.03, 0) * H]; R = [.075, .070, .070, .095, .135]; X = V3(1, 0, 0); Z = V3(0, 0, 1)
            for r, (p, k) in enumerate(zip(pts, R)):
                for i in range(nu_ + 1): b = i / nu_ * TAU; drop = max(0, -math.cos(b)) * (.0, 0, .02, .07, .13)[r]; V.append(p + (X * math.sin(b) * k * .8 + Z * math.cos(b) * k + UP * (-drop + (g.uniform(-.04, .02) if r == 4 and i < nu_ else 0))) * H)
            rows_(np.array(V), nu_, [{'arm' + Q_: .6, 'chest': .4}, {'arm' + Q_: 1}, {'arm' + Q_: .5, 'fore' + Q_: .5}, {'fore' + Q_: 1}, {'fore' + Q_: 1}], cl)
    else:                                                                    # what hangs out of it
        bn = q.stuff(BONEISH); k = 10
        if like == 'torso':
            for i in range(k): u = i / k; j = min(3, int(u * 4)); a, b = tp[j], tp[j + 1]; p = a + (b - a) * (u * 4 - j) * .9; d = unit(b - a); z = (.034 - .0018 * i) * H; T.add(tube([p, p + d * z * 1.5], [z, z * .85], 6), bn, bone=f'tail{j + 1}'); T.add(tube([p, p + V3(0, -.25, -1) * z * 1.9], [z * .4, z * .1], 4), bn, bone=f'tail{j + 1}')
            gt = q.stuff((.24, .040, .036, .28)); [T.add(tube(spline([P(x * .5, 1.03, z), P(x * 1.3, .86, z * 1.6 + .02), P(x * .9, .72 - .06 * j, z * 1.2)], 3), np.linspace(.027, .013, 7) * H, 5), gt, bone='tail1') for j, (x, z) in enumerate(((.05, .03), (-.06, .02), (.02, .05), (-.02, .045)))]
        nb = 12; V = []; ys = [1.47, 1.42, 1.32, 1.16, .98]
        for r, y in enumerate(ys):
            for i in range(nb + 1): a = i / nb * TAU; k = [.09, .185, .185, .165, .175][r] * (1 + .06 * math.sin(a * 4 + 1)); V.append(P(math.sin(a) * k * 1.08, y - (.12 * g.uniform(-.5, 1) if r == 4 and i < nb else 0) - (.10 if math.cos(a) > .3 and r > 2 and like == 'torso' else 0) * 0, math.cos(a) * k * .74))
        like == 'rags' and rows_(np.array(V), nb, [{'chest': 1}, {'chest': 1}, {'chest': .7, 'spine': .3}, {'spine': .6, 'hips': .4}, {'hips': 1}], cl)
        if like == 'rags':                                                   # wound round and round, and never tied off
            for j in range(6): a0 = g.uniform(0, 6); y = g.uniform(1.02, 1.44); pts = [P(math.sin(a0 + t * 4) * (.20 + .02 * t), y - .10 * t, math.cos(a0 + t * 4) * (.150 + .02 * t)) for t in np.linspace(0, 1, 9)]; T.add(tube(pts, .030 * H, 4, flat=.22), cl, bone='chest' if y > 1.3 else 'spine')
    for i, a in enumerate(RA):                                               # the tatters at its hem
        d = V3(math.sin(a), 0, math.cos(a)); A_, B_, E_ = at[f'rag{i + 1}a'], at[f'rag{i + 1}b'], T.tips[f'rag{i + 1}b']; wd = .055 * H * g.uniform(.7, 1.4) * (1.3 if sh else 1); X = np.cross(UP, d); V = []; ln = g.uniform(.75, 1.25)
        for r in range(5): t = r / 4; p = (A_ + (B_ - A_) * t * 2 if t < .5 else B_ + (E_ - B_) * (t * 2 - 1) * ln) + d * .010 * H; k = wd * (1 - .75 * t ** 2) * g.uniform(.8, 1.15); V += [p - X * k, p + X * k * g.uniform(.6, 1)]
        ra, rb = f'rag{i + 1}a', f'rag{i + 1}b'; rows_(np.array(V), 1, [{ra: 1}, {ra: 1}, {ra: .5, rb: .5}, {rb: 1}, {rb: 1}], cl)
    if back:
        for wd in back.split(): v = wd if wd in GROWS else wd.rstrip('s'); v in GROWS and q.grow(v, 'back', 6, .8)
    return dict(z=(-.1, .1), y=1.3 * H, wide=.16 * H, deep=.1 * H, H=H, neck=None)


# ------------------------------------------------------------------------------------------------ what has roots
ROOT_ = dict(plant=(1.65, .070, 5, 3, 'maw'), mushroom=(1.45, .150, 3, 0, 'cap'), totem=(2.10, .210, 3, 0, 'none'), pillar=(1.95, .200, 4, 3, 'face'), pod=(1.05, .170, 2, 3, 'maw'), worm=(2.10, .165, 5, 0, 'maw'))
def rooted(q, hide, head, horns, back, tail, ears, tris):
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like if q.like in ROOT_ else 'plant'; H, r, n, nl, own = ROOT_[like]; H *= s * D.get('tall', g.uniform(.93, 1.08)); r *= s * D.get('thick', g.uniform(.94, 1.10)); nl = int(D.get('lashes', nl)); nat = not head or head == 'natural'; lean = {'plant': .16, 'worm': .10, 'pillar': .05}.get(like, 0) * H; Z = lambda t: lean * (math.sin(t * math.pi * .9) * -.7 + t * t * 1.2); hl = {'plant': .46, 'worm': .44, 'pillar': .34, 'pod': .40}.get(like, .36) * s * D.get('headsize', 1.); top = H - (hl * .5 if like in ('plant', 'worm') else hl if like == 'pod' else 0)
    at = dict(hips=V3(0, .04 * s, 0)); kin = dict(hips=None); S = [V3(0, .06 * s + (top - .06 * s) * i / n, Z(i / n)) for i in range(n + 1)]; tips = {}; sn = [f'seg{i + 1}' for i in range(n)]
    for i, b in enumerate(sn): at[b] = S[i]; kin[b] = sn[i - 1] if i else 'hips'
    at['head'] = S[n]; kin['head'] = sn[-1]; hd = unit(V3(0, .35, 1)) if like in ('plant',) else unit(V3(0, .55, 1)) if like == 'worm' else V3(0, .05, 1) if like in ('pillar', 'totem') else unit(V3(0, 1, .10)) if like == 'pod' else UP; tips['head'] = S[n] + (hd * hl if like not in ('mushroom', 'totem') else UP * .25 * s); at['jaw'] = S[n] + hd * hl * .3 - UP * .06 * s; kin['jaw'] = 'head'; tips['jaw'] = at['jaw'] + hd * hl * .4
    pets = int(D.get('leaves', {'plant': 5, 'pod': 6}.get(like, 0)) if like in ('plant', 'pod') else 0); Xh = unit(np.cross(UP + V3(0, 0, .01), hd)) if like != 'pod' else V3(1, 0, 0); Uh = np.cross(hd, Xh); pr = {'plant': .30, 'pod': .75}.get(like, .3)
    for i in range(pets): a = i / pets * TAU + .3; o = Xh * math.sin(a) + Uh * math.cos(a); c = S[n] + hd * hl * .10 if like == 'plant' else S[1] * .6 + S[0] * .4; at[f'pet{i + 1}'] = c + o * (hl * .26 if like == 'plant' else r * .95); kin[f'pet{i + 1}'] = 'head' if like == 'plant' else 'seg1'; tips[f'pet{i + 1}'] = at[f'pet{i + 1}'] + (hd * hl * .95 + o * hl * .32 if like == 'plant' else UP * H * .80 + o * r * .10)
    LA = []
    for m in range(nl):
        a = m / max(nl, 1) * TAU + g.uniform(.5, 1.2); d = V3(math.sin(a), 0, math.cos(a)); b0 = 1 if n > 2 else 0; c = S[b0] + (S[b0 + 1] - S[b0]) * g.uniform(.2, .8); lr = np.interp(c[1] / H, [0, 1], [1.1, .7]) * r * .8; L_ = g.uniform(.85, 1.15) * .95 * s; pts = [c + d * lr + (d * f + UP * u) * L_ for f, u in ((0, 0), (.26, .20), (.52, .16), (.74, -.06), (.88, -.30))]; LA.append((pts, d)); 
        for i, x in enumerate('abcd'): at[f'lash{m + 1}{x}'] = pts[i]; kin[f'lash{m + 1}{x}'] = f'lash{m + 1}{"abcd"[i - 1]}' if i else sn[b0]
        tips[f'lash{m + 1}d'] = pts[-1]
    nf = 5 if like == 'plant' else 0
    for i in range(nf): a = i / nf * TAU + g.uniform(-.3, .3); d = V3(math.sin(a), 0, math.cos(a)); at[f'leaf{i + 1}'] = d * r * 1.1 + UP * .05 * s; kin[f'leaf{i + 1}'] = 'hips'; tips[f'leaf{i + 1}'] = at[f'leaf{i + 1}'] + d * .42 * s + UP * .22 * s
    q.bones(at, kin, tips, 'rooted'); at = q.at; C = q.C = Clay(max(.0065, .0088 * s)); E = lambda c, rr, b, k=.03, op=1, R=None: C.egg(V3(*c), np.broadcast_to(np.asarray(rr, float), 3), R, k * s, op, b); fin = None; u = np.linspace(0, 1, n + 1); th = np.interp(u, *{'plant': ([0, .15, 1], [1.5, 1., .72]), 'mushroom': ([0, .3, 1], [1.25, .9, .72]), 'pillar': ([0, .35, 1], [1.35, .95, .72]), 'pod': ([0, 1], [.9, .55]), 'worm': ([0, .5, .9, 1], [1.05, 1.0, .85, .9])}.get(like, ([0, 1], [1, 1]))) * r
    hw = own if nat and own not in ('cap', 'none') else head if not nat else None
    if like != 'totem':
        for i, b in enumerate(sn): C.cap(S[i] + UP * (th[0] * .7 if i == 0 else 0), S[i + 1], th[i], th[i + 1], .03 * s, 1, b)
        if like == 'worm': [E(S[0] + (S[-1] - S[0]) * [0, t, 0] + V3(0, 0, np.interp(t, u, [p[2] for p in S])), V3(1.12, .40, 1.12) * np.interp(t, u, th), sn[min(n - 1, int(t * n))], .008) for t in np.linspace(.04, .97, 13)]
        if like == 'pillar':
            for i in range(11): t = g.uniform(.05, .92); a = g.uniform(0, TAU); k = int(min(n - 1, t * n)); c = S[k] + (S[k + 1] - S[k]) * (t * n - k); rr = np.interp(t, u, th); E(c + V3(math.sin(a), 0, math.cos(a)) * rr * .75, V3(.6, g.uniform(.5, 1.2), .6) * rr * .8, sn[k], .05)
            for i in range(4): a = i / 4 * TAU + .5; C.path([V3(math.sin(a) * r * 2.4, .02 * s, math.cos(a) * r * 2.4), V3(math.sin(a) * r * 1.5, .10 * s, math.cos(a) * r * 1.5), S[0] + V3(math.sin(a), 0, math.cos(a)) * r * .8 + UP * .30 * s], [r * .20, r * .42, r * .34], .04 * s, 1, 'hips' if i < 9 else 'seg1', None, 2)
        for m, (pts, d) in enumerate(LA): lr = r * {'plant': .34, 'pod': .20, 'pillar': .26}.get(like, .22); [C.cap(pts[i], pts[i + 1], lr * (1 - .19 * i), lr * (1 - .19 * (i + 1)), .012 * s, 1, f'lash{m + 1}{"abcd"[i]}') for i in range(4)]; C.cap(pts[0] - d * r * .5, pts[0], lr * 1.3, lr, .03 * s, 1, f'lash{m + 1}a')
    if like == 'mushroom':
        cr = .46 * s * D.get('cap', g.uniform(.88, 1.15)); c = S[n]; prof = [(.001, .30), (.20, .285), (.46, .225), (.74, .10), (.95, -.08), (1.0, -.19), (.93, -.20), (.70, -.06), (.35, .02), (.16, .03)]; V, F, _ = lathe([(a * cr, b * cr * D.get('cone', g.uniform(.9, 1.5))) for a, b in prof], 18); V = V * (1 + .05 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 3 + 1)[:, None] * [1, 1, 1]); Rm = turn((6, 0, g.uniform(-6, 6))).T
        if nat: hw = None
        capst = q.stuff(D.get('capcol', (.26, .085, .050, .40) if g.uniform() < .6 else (.30, .22, .13, .55)))
    if hw: fin, _ = anyhead(q, C, at['head'], hd if like != 'mushroom' else V3(0, 0, 1), hl, hw, 'eel', horns, ears, D.get('gape'))
    if like == 'totem':
        L = []; wd = q.dye(HIDE['wood'][0]) if hide in ('bald',) else q.st; bl = 5
        for i in range(bl):                                                  # blocks of it, each cut into a face
            y0, y1 = .05 * s + (H - .05 * s) * i / bl, .05 * s + (H - .05 * s) * (i + 1) / bl; b = sn[min(n - 1, int(i / bl * n))]; tw = g.uniform(-14, 14); R = turn((g.uniform(-2, 2), tw, g.uniform(-2, 2))); k = r * g.uniform(.86, 1.12) * (1 - .06 * i); c = V3(0, (y0 + y1) / 2, 0); hh = (y1 - y0) / 2 * .98; L.append((box(c, (k, hh, k * .92), R, .03 * s), wd, b)); f = lambda x, y, z: c + R @ V3(x * k, y * hh, z * k)
            kind_ = i % 2 if g.uniform() < .8 else 1
            for x in (-1, 1): L.append((box(f(x * .42, .55, .92), (k * .34, hh * .13, k * .14), R @ turn((0, 0, x * (-16 if kind_ else 12))), .008 * s), wd, b)); T.add(box(f(x * .42, .28, .90), (k * .18, hh * .16, k * .06), R), q.stuff((*EYES[q.eye][0], .3)) if q.eye in EYES and q.eye != 'dark' else 'pit', bone=b)
            L.append((box(f(0, .12, .95), (k * .13, hh * .34, k * .22), R @ turn((-10, 0, 0)), .008 * s), wd, b)); T.add(box(f(0, -.52, .91), (k * .58, hh * .20, k * .05), R), 'pit', bone=b); [T.add(tube([f(x, -.36 if u_ else -.70, .97), f(x, -.52 - (.04 if u_ else -.04), 1.0)], [.022 * s, .004 * s], 4), 'oldtooth', bone=b) for x in (-.42, -.14, .14, .42) for u_ in (0, 1)]
        solid(q, L); T.r['points'] = {'mouth': (sn[-1], (0., float(H * .85), float(r)))}; q.eye in ('ember', 'cold', 'bile') and T.r.update(glow=(EYES[q.eye][0], .40, 1.3)); [T.add(tube([*(P := [V3(math.sin(a) * r * 1.25, y + .02 * math.sin(a * 3), math.cos(a) * r * 1.20) for a in np.linspace(0, TAU, 11)])], .016 * s, 5), 'rope', bone=sn[min(n - 1, int(y / H * n))]) for y in (H * .20, H * .61)]; back = back if back is not None else 'feathers'; q.grow('skull', [(V3(x * r * 1.3, H * .59, r * .7), V3(x * .7, 0, 1), sn[1]) for x in (-1, 1)], k=1.3); q.grow('spur', [(V3(x * r * .6, H, 0), unit(V3(x, 1.1, -.2)), sn[-1]) for x in (-1, -.3, .3, 1)], k=1.9)
        if hw and len(C.L): q.skin(C, 900, tag='head'); fin and fin()
    else: q.skin(C, tris or {'pillar': 3000, 'worm': 2600, 'mushroom': 1100}.get(like, 2300), keep={'head': .7, **{f'lash{m + 1}{x}': .2 for m in range(nl) for x in 'abcd'}}, soft=.016 * s); fin and fin()
    if like == 'mushroom':
        o = V @ Rm + c; T.add((o, F, None), capst, bone='head'); gl = q.stuff((.40, .33, .24, .85)); [T.add(backed(np.array([c + (V3(math.sin(a), 0, math.cos(a)) * r * .5 + UP * .02 * s) @ Rm, c + (V3(math.sin(a), 0, math.cos(a)) * cr * .90 - UP * cr * .16) @ Rm, c + (V3(math.sin(a), 0, math.cos(a)) * cr * .5 - UP * cr * .10) @ Rm]), np.array([(0, 1, 2)])), gl, bone='head') for a in np.arange(22) / 22 * TAU]; wt = q.stuff((.50, .44, .34, .8)); from_ = normals(o, F)
        for j in g.integers(20, 74, 9): T.add(lump(g.uniform(.018, .042) * s * V3(1, .6, 1), g, o[j] + from_[j] * .004, .1, 1), wt, bone='head')
        T.add((lambda m: (m[0] + S[n - 1] * .25 + S[n] * .75, m[1], None))(lathe([(r * .7, .05 * s), (r * 1.25, -.02 * s), (r * 1.55, -.10 * s), (r * 1.50, -.105 * s), (r * .8, -.02 * s)], 12)), gl, bone=sn[-1]); q.grow('fungus', [(V3(math.sin(a) * r * 1.7, .02 * s, math.cos(a) * r * 1.7), unit(V3(math.sin(a) * .5, 1, math.cos(a) * .5)), 'hips') for a in (.6, 2.4, 4.4)], k=2.0); T.r.setdefault('points', {'mouth': ('head', (0., float(H * .8), float(cr * .6)))})
        if nat: [T.add(lump((.040 * s, .052 * s, .03 * s), g, S[n - 1] * .35 + S[n] * .65 + V3(x * r * .32, 0, r * .72), 0, 1), 'pit', bone=sn[-1]) for x in (-1, 1)]; T.add(lump((.055 * s, .085 * s, .03 * s), g, S[n - 1] * .72 + S[n] * .28 + V3(0, 0, r * .86), .1, 1), 'pit', bone=sn[-1])
    if pets:
        pc, pi = q.stuff(D.get('petal', (.13, .16, .055, .55) if like == 'plant' else (.26, .10, .075, .45))), q.stuff((.16, .026, .030, .32))
        for i in range(pets):
            a, e = q.ends(f'pet{i + 1}'); d = unit(e - a); L_ = np.linalg.norm(e - a); ax = S[n] if like == 'plant' else V3(0, a[1], 0); o = unit((a - ax) - hd * ((a - ax) @ hd)) if like == 'plant' else unit(a * [1, 0, 1]); X = np.cross(d, o); V = []; wd = L_ * (.40 if like == 'plant' else .30)
            for t in np.linspace(0, 1, 5): k = wd * math.sin(math.pi * min(1, .20 + t * .72)) * (1 - .25 * (t > .95)); bow = math.sin(math.pi * t) * (.16 if like == 'plant' else .22) * L_ + (.10 * L_ if t > .95 else 0) * (like == 'plant'); V += [a + d * L_ * t + o * bow + X * x * k - o * k * .30 * x * x for x in (-1, 0, 1)]
            V = np.array(V); F = grid(None, 2, 4); T.add((V + o * .008 * s, fix_(V, F, None, V.mean(0) - o * L_), None), pc, bone=f'pet{i + 1}'); T.add((V - o * .008 * s, fix_(V, F, None, V.mean(0) + o * L_), None), pi, bone=f'pet{i + 1}')
            for t in (.35, .55, .75, .95): j = int(round(t * 4)) * 3; [T.add(tube([V[j + x], V[j + x] - o * .06 * s + d * .035 * s + X * (x - 1) * .02 * s], [.010 * s, .001], 3), 'oldtooth', bone=f'pet{i + 1}') for x in (0, 2)]
    for i in range(nf): a, e = q.ends(f'leaf{i + 1}'); T.add(fan(a, unit(e - a), np.cross(UP, e - a), np.linalg.norm(e - a) * 1.35, .13 * s, 4, .75, 0, .1), q.stuff((.085, .115, .045, .6)), bone=f'leaf{i + 1}')
    # ---- what it broke through
    so = 'clod' if like != 'totem' else 'wetstone'; m = 9
    for i in range(m): a = i / m * TAU + g.uniform(-.25, .25); d = V3(math.sin(a), 0, math.cos(a)); k = g.uniform(.06, .12) * s * (1 + r / s); T.add(lump(V3(1.2, .8, 1) * k, g, d * (r * 1.35 + g.uniform(.02, .10) * s) + UP * k * .22, .35, 1), so, bone='hips')
    if like in ('plant', 'pod', 'mushroom', 'pillar'):
        for i in range(5): a = g.uniform(0, TAU); d = V3(math.sin(a), 0, math.cos(a)); X = V3(d[2], 0, -d[0]); p = [d * r * .8 + UP * .12 * s, d * r * 1.7 + UP * .10 * s + X * .05 * s, d * (r * 2 + .16 * s) + UP * .035 * s - X * .06 * s, d * (r * 2 + .34 * s) + UP * -.01 * s]; T.add(tube(spline(p, 2), np.linspace(.034, .010, 7) * s * (1 + r / s), 5), 'stork' if like != 'pillar' else q.st, bone='hips')
    if q.more in ('twig', 'tuft', 'plate', 'straw', 'plume') and like != 'totem': q.grow({'twig': 'thorn', 'tuft': 'tuft', 'plate': 'plate', 'straw': 'tuft', 'plume': 'feather'}[q.more], 'flanks', 9, .8)
    for wd in (back or '').split(): v = {'branches': 'branch', 'mane': 'tuft', 'spines': 'spine'}.get(wd, wd if wd in GROWS else wd.rstrip('s')); v in GROWS and q.grow(v, 'flanks' if like != 'mushroom' else 'all', 8, 1.)
    return dict(z=(-r, r), y=H * .5, wide=r, deep=H * .4, H=H, neck=None)


# ------------------------------------------------------------------------------------------------ what rolls
def roller(q, hide, head, horns, back, tail, ears, tris):
    """wheel: a cart's wheel with what it has run over still in the spokes. ball, skulls: eight pieces that hold together until it dies."""
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like; nat = not head or head == 'natural'
    if like == 'wheel':
        R = .66 * s; w = .085 * s * D.get('thick', 1.); n = int(D.get('spokes', 8)); at = dict(hips=V3(0, R, 0), wheel=V3(0, R, 0), head=V3(w * 1.3, R, .02 * s), jaw=V3(w * 1.3, R - .05 * s, .10 * s)); kin = dict(hips=None, wheel='hips', head='hips', jaw='head'); tips = dict(wheel=V3(0, R * 1.9, 0), head=V3(w * 1.3, R, .3 * s), jaw=V3(w * 1.3, R - .1 * s, .25 * s))
        for i, x in enumerate((-1, 1)): at[f'hang{2 * i + 1}'] = V3(x * w * 1.8, R - .02 * s, 0); kin[f'hang{2 * i + 1}'] = 'hips'; at[f'hang{2 * i + 2}'] = V3(x * w * 2.0, R - .22 * s, 0); kin[f'hang{2 * i + 2}'] = f'hang{2 * i + 1}'; tips[f'hang{2 * i + 2}'] = V3(x * w * 2.0, R - .42 * s, 0)
        q.bones(at, kin, tips, 'roller'); O = V3(0, R, 0); wd = q.st if hide not in ('bald',) else q.dye(('wheeloak', 1.1, (.62, .56, .48), .9, 0)); sq = lambda a, b, t0, t1, x: [O + V3(x_, math.cos(a_) * r_, math.sin(a_) * r_) for a_, r_, x_ in ()]; L = []; m = 6
        def seg(a0, a1, r0, r1, x, k=5):                                     # one felloe
            V = []
            for a in np.linspace(a0, a1, k): e = V3(0, math.cos(a), math.sin(a)); V += [O + e * r0 + V3(-x, 0, 0), O + e * r1 + V3(-x, 0, 0), O + e * r1 + V3(x, 0, 0), O + e * r0 + V3(x, 0, 0)]
            F = [(i * 4 + j, i * 4 + (j + 1) % 4, i * 4 + 4 + j) for i in range(k - 1) for j in range(4)] + [(i * 4 + (j + 1) % 4, i * 4 + 4 + (j + 1) % 4, i * 4 + 4 + j) for i in range(k - 1) for j in range(4)] + [(0, 1, 2), (0, 2, 3), (k * 4 - 4, k * 4 - 2, k * 4 - 3), (k * 4 - 4, k * 4 - 1, k * 4 - 2)]; V = np.array(V); F = np.array(F); mid = (a0 + a1) / 2; F = fix_(V, F, None, O + V3(0, math.cos(mid), math.sin(mid)) * (r0 + r1) / 2); return V, F, None
        for i in range(m): a = i / m * TAU; L.append((seg(a + .015, a + TAU / m - .015, R * .80, R * .955, w * g.uniform(.88, 1.02)), wd, 'wheel'))
        solid(q, L); [T.add(seg(i / 6 * TAU, (i + 1) / 6 * TAU + .01, R * .95, R * .995, w * .92, 5), 'rust', bone='wheel') for i in range(6)]
        for i in range(n): a = i / n * TAU + .2; e = V3(0, math.cos(a), math.sin(a)); br = g.uniform() < .14; b = O + e * R * (.82 if not br else g.uniform(.45, .6)); T.add(tube([O + e * R * .16, O + e * R * .45, b], [w * .52, w * .40, w * .34 if not br else w * .12], 6), wd, bone='wheel')
        hub = lathe([(.001, -w * 1.9), (w * .7, -w * 1.9), (w * 1.0, -w * 1.2), (w * 1.75, -w * .8), (w * 1.75, w * .8), (w * 1.0, w * 1.2), (w * .7, w * 1.9), (.001, w * 1.9)], 9); Rz = turn((0, 0, 90)); T.add((hub[0] @ Rz.T + O, hub[1], None), wd, bone='wheel'); T.spot(O, R * .5, (.15, .018, .016), .6, .4)
        if D.get('blades', 1): [T.add(tube([O + e * R * .98, O + e * R * 1.0 + V3(0, 0, 0), O + e * R * 1.17], [.030 * s, .026 * s, .002], 4, flat=.4), 'blade' if g.uniform() < .5 else 'rust', bone='wheel') for a in np.arange(9) / 9 * TAU + .3 for e in [V3(0, math.cos(a), math.sin(a))]]
        # somebody is still in it: a man's bones through the spokes, his head on the hub
        sk = q.name_(('flesh', .8, tuple(np.round(q.tone * V3(.54, .59, .60), 3)), .62, 0)); C = Clay(.0075 * s); fin = None
        for j, (a, b, k) in enumerate(((.5, 2.4, 1), (3.4, 5.2, -1), (1.9, 3.7, 1))): A_, B_ = (O + V3(k * w * .9, math.cos(x) * R * .72, math.sin(x) * R * .72) for x in (a, b)); M = (A_ + B_) / 2 * .55 + O * .45 + V3(k * w * 1.0, 0, 0); C.path([A_, M, B_], [.030 * s, .046 * s, .026 * s], .02, 1, 'wheel', None, 4)
        fin, _ = anyhead(q, C, at['head'] + V3(0, -.02, -.10) * s, V3(.25, -.05, 1), .30 * s, 'face' if nat else head, 'wolf', horns, ears, .8); C.cap(O + V3(w, 0, 0), at['head'] + V3(0, -.04, -.02) * s, .06 * s, .055 * s, .03, bone='head'); q.skin(C, tris or 1700, sk, keep={'head': .7}, soft=.012 * s, how=HIDE['bald'][1], tag='man'); fin()
        for i in (1, 2, 3, 4):
            a, e = q.ends(f'hang{i}'); [T.add(tube([a + (e - a) * (j + .5) / 4 + (V3(1, 0, 0) if j % 2 else V3(0, 0, 1)) * math.cos(u) * .016 * s + UP * math.sin(u) * .032 * s for u in np.linspace(0, TAU, 6)], .0075 * s, 4, cap=False), 'rust', bone=f'hang{i}') for j in range(4)]
        for i in (2, 4): e = T.tips[f'hang{i}']; T.add(tube([e, e - UP * .07 * s, e + V3(0, -.12, .05) * s, e + V3(0, -.06, .09) * s], [.016 * s, .016 * s, .012 * s, .002], 5), 'rust', bone=f'hang{i}')
        for wd_ in (back or '').split(): v = wd_ if wd_ in GROWS else wd_.rstrip('s'); v in GROWS and q.grow(v, 'all', 8, .8)
        return dict(z=(-R, R), y=R, wide=w, deep=R, H=R * 2, neck=None)
    R = .62 * s * D.get('bulk', 1.); O = V3(0, R, 0); at = dict(hips=O, ball=O); kin = dict(hips=None, ball='hips'); tips = dict(ball=O + UP * R); dirs = [unit(V3(x, y, z) + g.normal(0, .12, 3)) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
    for i, d in enumerate(dirs): at[f'bit{i + 1}'] = O + d * R * .52; kin[f'bit{i + 1}'] = 'ball'; tips[f'bit{i + 1}'] = O + d * R
    q.bones(at, kin, tips, 'roller'); at = q.at; L = []; bn = q.stuff(BONEISH); boneof = lambda p: f'bit{int(np.argmax([unit(p - O) @ d for d in dirs])) + 1}'
    if like == 'skulls':
        for i in range(8): L.append((lump(R * .50, g, at[f'bit{i + 1}'], .25, 1), q.stuff((.055, .045, .038, .9)), f'bit{i + 1}'))
        solid(q, L); k = 26; ga = math.pi * (3 - 5 ** .5); q.grow('skull', [(O + d * R * .80, d, boneof(O + d)) for i in range(k) for d in [V3(math.sqrt(1 - (1 - 2 * (i + .5) / k) ** 2) * math.cos(ga * i), 1 - 2 * (i + .5) / k, math.sqrt(1 - (1 - 2 * (i + .5) / k) ** 2) * math.sin(ga * i))]], k=2.3 * R / .62 / s); q.grow('spur', [(O + d * R * .85, unit(d + g.normal(0, .3, 3)), boneof(O + d)) for d in (unit(g.normal(size=3)) for _ in range(12))], k=1.5)
    else:
        for i, d in enumerate(dirs):
            v, f = lump(1, g, 0, .16, 3)[:2]; p = v * [1, 1, 1] * R * .56 + at[f'bit{i + 1}']; r_ = np.linalg.norm(p - O, axis=1, keepdims=True); p = O + (p - O) * np.minimum(1, R * .97 / np.maximum(r_, 1e-6)) ** .7; nn = normals(p, f); W = np.zeros((len(p), len(q.names))); W[:, q.names.index(f'bit{i + 1}')] = 1; a, b = q.surface(p, nn, W, None, i + 3); p = p + nn * (a + b * .6)[:, None]; L.append(((p, f, None), q.st, f'bit{i + 1}'))
        L = [((*fewer(m[0], np.asarray(m[1]), 260), None), st, b) for m, st, b in L]
        solid(q, L)
        if q.more in ('tuft', 'plate', 'twig', 'straw', 'plume'): q.grow({'tuft': 'tuft', 'plate': 'plate', 'twig': 'branch', 'straw': 'tuft', 'plume': 'feather'}[q.more], 'all', 14, 1.1)
        if hide in ('bald', 'skin', 'flayed', 'wet'): q.grow('hand', 'all', 8, 1.5); q.grow('eye', 'all', 9, 1.3); q.grow('spur', 'all', 6, 1.2)
        elif hide not in ('straw', 'fur', 'feather'): q.grow('spur', 'all', 9, 1.3)
    for b in ('bit',): [T.add(lump(R * .26, g, O, .2, 1), q.stuff((.20, .03, .026, .3)) if hide in ('bald', 'skin', 'flayed', 'wet') else 'pit', bone='ball')]
    if not nat:
        C = Clay(.0075 * s); d = dirs[7]; fin, _ = anyhead(q, C, O + d * R * .62, d, .42 * s, head, 'wolf', horns, ears, .7); q.names.append('head') if False else None; M = {'head': 'bit8', 'jaw': 'bit8'}; C.L = [(*x[:7], M.get(x[7], x[7]), *x[8:]) for x in C.L]; i0 = len(T.P); q.skin(C, 900, tag='head'); fin(); [p.update(bone=M.get(p['bone'], p['bone'])) for p in T.P[i0:]]; T.r['points'] = {'mouth': ('bit8', T.r['points']['mouth'][1])} if 'points' in T.r else {}
    T.r['points'] = T.r.get('points') or {'mouth': ('hips', (0., float(R * 1.3), float(R)))}
    for wd_ in (back or '').split(): v = {'branches': 'branch', 'spines': 'spine'}.get(wd_, wd_ if wd_ in GROWS else wd_.rstrip('s')); v in GROWS and q.grow(v, 'all', 14, 1.2)
    return dict(z=(-R, R), y=R, wide=R, deep=R, H=R * 2, neck=None)


# ------------------------------------------------------------------------------------------------ slimes and heaps
def blob(q, hide, head, horns, back, tail, ears, tris):
    g, T, D, s, like = q.g, q.T, q.dial, q.s, q.like; H, W_ = {'slime': (.95, .52), 'heap': (1.10, .60), 'bones': (.95, .58)}.get(like, (1., .55)); H *= s * D.get('tall', g.uniform(.92, 1.08)); W_ *= s * D.get('wide', g.uniform(.94, 1.08)); nat = not head or head == 'natural'; arms = D.get('arms', like != 'slime' or g.uniform() < .5); P = lambda x, y, z: V3(x * W_, y * H, z * W_)
    at = dict(hips=P(0, .22, 0), spine=P(0, .42, 0), chest=P(0, .62, .02), head=P(0, .78, .10)); kin = dict(hips=None, spine='hips', chest='spine', head='chest'); at['head'] = P(0, .80, .10) if like == 'slime' and nat else P(0, .84, .46); hd = unit(V3(0, -.05, 1)); hl = (.38 if like == 'slime' else .46) * s * D.get('headsize', 1.); at['jaw'] = at['head'] + V3(0, -.10, .12) * s; kin['jaw'] = 'head'; tips = dict(head=at['head'] + hd * hl, jaw=at['jaw'] + V3(0, -.05, .2) * s)
    for sd, Q_ in ((1, 'L'), (-1, 'R')):
        for b, p, k in (('arm', (.62, .62, .12), 'chest'), ('fore', (1.02, .44, .34), 'arm' + Q_), ('hand', (1.16, .20, .62), 'fore' + Q_)): at[b + Q_] = P(p[0] * sd, *p[1:]); kin[b + Q_] = k
        tips['hand' + Q_] = P(1.2 * sd, .06, .86)
    J = [unit(V3(math.sin(a), .5, math.cos(a))) for a in (1.0, 2.5, 3.9, 5.3)]
    for i, d in enumerate(J): at[f'jig{i + 1}'] = P(d[0] * .55, .34 + .1 * (i % 2), d[2] * .55); kin[f'jig{i + 1}'] = 'spine'; tips[f'jig{i + 1}'] = at[f'jig{i + 1}'] + d * .3 * W_
    q.bones(at, kin, tips, 'blob'); at = q.at; C = q.C = Clay(max(.0075, .0098 * s)); E = lambda c, r, b, k=.08, op=1: C.egg(P(*c), P(*r), None, k * s, op, b)
    E((0, .16, 0), (.98, .20, .98), 'hips'); E((0, .34, -.02), (.80, .28, .78), 'spine'); E((0, .60, 0), (.60, .26, .58), 'chest'); [E((d[0] * .55, .34 + .1 * (i % 2), d[2] * .55), (.36, .20, .36), f'jig{i + 1}', .06) for i, d in enumerate(J)]
    for i in range(7): a = i / 7 * TAU + g.uniform(-.2, .2); r = g.uniform(.85, 1.15); E((math.sin(a) * r, .05, math.cos(a) * r), (.26, .06, .26), 'hips', .06)
    if arms:
        for Q_ in 'LR':
            a, f, h, e = (at['arm' + Q_], at['fore' + Q_], at['hand' + Q_], T.tips['hand' + Q_])
            if like == 'slime' or hide in ('slime', 'mud'): C.cap(a, f, .10 * s, .075 * s, .08 * s, 1, 'arm' + Q_); C.cap(f, h, .080 * s, .095 * s, .05 * s, 1, 'fore' + Q_); C.egg(h * .4 + e * .6, V3(.10, .085, .12) * s, None, .05 * s, 1, 'hand' + Q_); [C.cap(e, e + (unit(e - h) + V3(x * .5, 0, 0)) * .11 * s, .035 * s, .022 * s, .03 * s, 1, 'hand' + Q_) for x in (-1, 0, 1)]
            elif like != 'bones': C.egg(a, .12 * s, None, .06 * s, 1, 'arm' + Q_); armof(C, at, Q_, .3, 1.3, s * 1.25); hand(C, at, Q_, s * 1.45, curl=.5, splay=1.5, thick=1.3)
    if nat and like == 'slime': E((0, .82, .10), (.40, .17, .38), 'head', .06); C.egg(at['head'] + V3(0, -.05, .22) * s, V3(.115, .075, .13) * s, None, .03 * s, -1, 'head'); [C.egg(at['head'] + V3(x * .085, .06, .17) * s, .034 * s, None, .02 * s, -1, 'head') for x in (-1, 1)]; [C.cap(at['jaw'] + V3(x * .09, -.03, -.03) * s, at['jaw'] + V3(x * .05, -.05, .11) * s, .040 * s, .034 * s, .03 * s, 1, 'jaw') for x in (-1, 1)]; C.cap(at['jaw'] + V3(-.05, -.05, .11) * s, at['jaw'] + V3(.05, -.05, .11) * s, .034 * s, None, .02 * s, 1, 'jaw'); fin = None
    else: C.cap(at['chest'], at['head'], .20 * s, .13 * s, .08 * s, 1, 'chest'); fin, _ = anyhead(q, C, at['head'], hd, hl, {'heap': 'boar skull', 'bones': 'bull skull'}.get(like, 'face') if nat else head, 'bear', horns, ears, D.get('gape', .8))
    q.skin(C, tris or (2900 if like != 'bones' else 1500), keep={'head': .8, 'jaw': .8, 'handL': .5, 'handR': .5}, soft=.06 * s); fin and fin()
    if nat and like == 'slime':
        ec = EYES.get(q.eye, EYES['bile']) if isinstance(q.eye, str) else (q.eye, .3); ec = EYES['bile'] if q.eye == 'dark' else ec; [T.add(lump(.026 * s, g, at['head'] + V3(x * .085, .058, .175) * s, 0, 1), q.stuff((*ec[0], ec[1])), bone='head') for x in (-1, 1)]; T.r['points'] = {'mouth': ('head', tuple(float(x) for x in at['head'] + V3(0, -.05, .25) * s))}; [T.add(tube([at['head'] + V3(x, .015, .26) * s, at['head'] + V3(x * .9, -.09, .24) * s], [.010 * s, .004 * s], 4), q.st, bone='head') for x in (-.07, -.03, .02, .06)]; T.r['glow'] = (ec[0], .40, 1.2)
        q.grow('skull', 'flanks', 3, 1.3); q.grow('spur', 'flanks', 6, 1.4); q.grow('hand', 'flanks', 2, 1.3)
    if like == 'heap': q.grow('hand', 'flanks', 4, 1.4); q.grow('spur', 'all', 9, 1.4); q.grow('skull', 'flanks', 3, 1.3); q.grow('rag', 'all', 6, 1.2)
    if like == 'bones':
        bn = q.stuff(BONEISH)
        for p, d, b in q.places('all', 24): e = unit(np.cross(d, g.normal(size=3)) + d * g.uniform(-.1, .5)); l = g.uniform(.12, .24) * s; r = .020 * s; c = p + d * .02 * s; T.add(tube([c - e * l, c - e * l * .85, c - e * l * .6, c + e * l * .6, c + e * l * .85, c + e * l], [r * 1.2, r * 1.5, r * .75, r * .75, r * 1.5, r * 1.1], 5), bn, bone=b)
        q.grow('skull', 'all', 8, 1.6); q.grow('spur', 'back', 9, 1.6); Q2 = [(q.at['arm' + Q_], q.at['fore' + Q_], q.at['hand' + Q_], T.tips['hand' + Q_], Q_) for Q_ in 'LR'] if arms else []
        for a, f, h, e, Q_ in Q2: T.add(tube([a, (a + f) / 2, f], [.05 * s, .032 * s, .046 * s], 6), bn, bone='arm' + Q_); [T.add(tube([f + V3(x, 0, 0) * s, h + V3(x, 0, 0) * s], [.030 * s, .024 * s], 5), bn, bone='fore' + Q_) for x in (-.02, .025)]; [T.add(tube([h + V3(x * .5, 0, 0) * s, h * .5 + e * .5 + V3(x, .03, 0) * s, e + V3(x * 1.5, -.03, 0) * s], [.022 * s, .016 * s, .002], 4), bn, bone='hand' + Q_) for x in (-.07, -.023, .023, .07)]
    if q.more in ('tuft', 'plate', 'twig', 'straw', 'plume'): q.grow({'tuft': 'tuft', 'plate': 'plate', 'twig': 'branch', 'straw': 'tuft', 'plume': 'feather'}[q.more], 'all', 12, 1.)
    for wd in (back or '').split(): v = {'branches': 'branch', 'mane': 'tuft', 'spines': 'spine'}.get(wd, wd if wd in GROWS else wd.rstrip('s')); v in GROWS and q.grow(v, 'back', 9, 1.1)
    return dict(z=(-W_, W_), y=H * .4, wide=W_, deep=H * .4, H=H, neck=None)


# ------------------------------------------------------------------------------------------------ the one call
KINDS = dict(quad=quad, crawler=crawler, worm=worm, flyer=flyer, ghost=ghost, rooted=rooted, roller=roller, blob=blob)
FIRST = dict(quad='wolf', crawler='spider', worm='snake', flyer='bird', ghost='shroud', rooted='plant', roller='wheel', blob='slime')
OWNHIDE = dict(hound='fur', wolf='fur', boar='fur', stag='fur', ram='fur', bear='fur', bull='fur', cat='fur', horse='fur', rat='fur', lizard='scales', spider='chitin', crab='chitin', hand='bald', chest='wood', altar='stone', table='wood', snake='scales', eel='wet', centipede='chitin', leech='slime', rope='cloth', chain='iron', spine='bone', bird='feather', bat='fur', moth='fur', wasp='chitin', ray='wet', book='bald', head='bald', shroud='bald', torso='bald', rags='bald', plant='bark', mushroom='bald', totem='wood', pillar='flayed', pod='bark', worm='bald', wheel='bald', ball='bald', skulls='bone', slime='slime', heap='mud', bones='mud')


def beast(name, kind='quad', like=None, size=1., hide=None, head='natural', horns=None, back=None, tail=None, ears=None, grows=(), blood=.4, tone=None, eyes='dark', guardian=False, extra=None, tris=None, seed=None, **dials):
    """The one call. Every word: at the top of this file."""
    if kind == 'worm' and (dials.get('upright') or like == 'worm'): kind, like = 'rooted', 'worm'
    like = like or FIRST[kind]; hide = hide or OWNHIDE.get(like, 'bald'); q = Beast_(name, kind, like, size, hide, tone, blood, guardian, eyes, dials, seed); T = q.T; q.lit = False
    o = KINDS[kind](q, hide, head, horns, back, tail, ears, tris)
    if kind == 'quad': dress(q, o, hide, back)
    for w in grows: q.grow(w[0], w[1] if len(w) > 1 else 'back', w[2] if len(w) > 2 else 6, w[3] if len(w) > 3 else 1.)
    if extra: extra(T, q.at, q)
    q.spatter(blood)
    if q.lit and 'glow' not in T.r: T.r['glow'] = ((1., .62, .18), .42, 1.3)
    J = np.array(list(q.at.values())); X = np.concatenate([p['V'] for p in T.P]); T.r.setdefault('scale', round(float(max(J[:, 1].max(), .16 * np.ptp(X, 0).max(), .3)), 3))     # what lies on the ground is not as small as its bones are low: the oven measures its grid of shadows by this, and a rope of four metres at a scale of 5 cm asks for 30 GB
    n = sum(len(p['F']) for p in T.P); most = 9000 if guardian else 4900
    if n > most and not dials.get('_again'):                                  # its skin has to give what its ornaments take
        body = max(len(p['F']) for p in T.P[:1] + [k['part'] for k in q.skins if k.get('part')]); return beast(name, kind, like, size, hide, head, horns, back, tail, ears, grows, blood, tone, eyes, guardian, extra, max(1300, body - (n - most) - 120) / q.kinder, seed, **dials, _again=1)
    q.pack()
    if n > most: print(f'HEAVY {name}: {n} triangles, {most} are allowed: fewer things that grow')
    return T
