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
  dials   quad: long leg bulk gaunt hump neck up sprawl gape      crawler: legs (4 to 10), limb (insect crab arms roots iron), knee, spread, thick      worm: long thick rear, upright=True      flyer: wing (feather skin gauze pages cloth), span, pairs, high
          ghost: arms, tatters, high, thick      rooted: tall, thick, lashes, leaves      roller: thick, spokes, what      blob: tall, wide, arms
  blood 0 to 1    guardian=True: twice the triangles and a sheet of 1024     stuff names of tools/blend/bake.py or (r, g, b[, roughness, metal]) wherever a stuff is asked for
  extra(T, at, q)  adds whatever has no word: q.places(where, n) finds spots on the skin (point, normal, bone), q.grow(what, where, n), q.stuff((r, g, b)), q.head(x, y, z) a point of the head, q.ask(p) the nearest skin
Directions are the game's: y up, z ahead, x to its left. Metres."""
from flesh import *
import zlib
V3 = lambda *a: np.array(a, float)
TONE = dict(black=(.19, .19, .22), soot=(.40, .37, .36), brown=(1.0, .78, .58), russet=(1.18, .62, .42), grey=(.84, .88, .93), pale=(1.35, 1.28, 1.14), white=(1.85, 1.82, 1.72), red=(1.10, .40, .33), green=(.66, .86, .50), blue=(.58, .80, 1.12), ochre=(1.22, .95, .55), violet=(.85, .60, .95))
# hide: (picture or stuff, metres to a tile, tint, roughness, metal), what its surface does (how coarse, how high, how much finer), what grows on it by itself
HIDE = dict(
    fur=(('barr_mt_hide', 1.1, (1.25, 1.12, 1.0), .92, 0), ('hair', 26, .0045, 1.), 'tuft'), bald=(('flesh', .80, (.86, .80, .74), .62, 0), ('skin', 14, .0030, .7), None), skin=(('flesh', .80, (.98, .90, .84), .60, 0), ('skin', 14, .0030, .7), None),
    scales=(('eelskin', .5, (.60, .74, .50), .42, 0), ('scale', 22, .0060, 1.), None), bark=(('stork', .42, (1.05, .92, .78), .92, 0), ('bark', 13, .0130, 1.), 'twig'), plates=(('barr_mt_hide', 1.0, (.70, .62, .58), .85, 0), ('skin', 14, .0030, .7), 'plate'),
    bone=(('skullbone', 1, (.50, .43, .31), .62, 0), ('skin', 30, .0022, .7), None), coal=(('cinder', 1, (1, 1, 1), .85, 0), ('crag', 12, .0110, 1.), None), ice=(('barr_ice', 1, (.42, .55, .66), .20, 0), ('crag', 9, .0130, .4), None), wicker=(('pit', 1, (1, 1, 1), 1., 0), ('skin', 14, .003, .5), 'wicker'),
    cloth=(('linen', .6, (.86, .76, .62), .93, 0), ('fold', 9, .0070, 1.), 'seam'), flayed=(('barr_mt_flayed', .62, (.60, .66, .58), .46, 0), ('sinew', 26, .0050, 1.), None), wet=(('eelskin', .6, (.62, .74, .80), .26, 0), ('skin', 10, .0030, .7), None), stone=(('wetstone', .9, (1.7, 1.7, 1.62), .92, 0), ('crag', 8, .0130, 1.), None),
    mud=(('breadcrust', .7, (.46, .40, .36), .82, 0), ('crag', 10, .0100, 1.), None), straw=(('straw', .7, (.95, .88, .74), .95, 0), ('hair', 22, .0080, 1.), 'straw'), slime=(('slime', 1, (.10, .15, .09), .16, 0), ('skin', 6, .0060, .4), None), chitin=(('leather', .5, (.52, .42, .36), .36, 0), ('crag', 7, .0040, .4), None),
    feather=(('crow', .16, (1, 1, 1), .52, 0), ('hair', 24, .0050, 1.), 'plume'), iron=(('rust', .8, (.82, .78, .74), .62, .5), ('crag', 7, .0030, .5), None), wood=(('beam', 1.1, (.72, .64, .56), .90, 0), ('bark', 16, .0050, 1.), None))
_COL = {'skullbone', 'cinder', 'barr_ice', 'pit', 'slime'}                 # those that are a colour and no picture
EYES = dict(dark=((.020, .018, .020), .12), ember=((1., .36, .05), .5), cold=((.20, .62, 1.), .4), bile=((.86, .92, .20), .4), white=((.66, .64, .56), .22), red=((.80, .05, .03), .25), blind=((.50, .50, .46), .35))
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
        for i in range(len(y)): W[i, idx[j[i]]] += 1 - t[i]; W[i, idx[j[i] + 1]] += t[i]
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


# ------------------------------------------------------------------------------------------------ the one call
KINDS = dict(quad=quad)
FIRST = dict(quad='wolf', crawler='spider', worm='snake', flyer='bird', ghost='shroud', rooted='plant', roller='wheel', blob='slime')
OWNHIDE = dict(hound='fur', wolf='fur', boar='fur', stag='fur', ram='fur', bear='fur', bull='fur', cat='fur', horse='fur', rat='fur', lizard='scales')


def beast(name, kind='quad', like=None, size=1., hide=None, head='natural', horns=None, back=None, tail=None, ears=None, grows=(), blood=.4, tone=None, eyes='dark', guardian=False, extra=None, tris=None, seed=None, **dials):
    """The one call. Every word: at the top of this file."""
    like = like or FIRST[kind]; hide = hide or OWNHIDE.get(like, 'bald'); q = Beast_(name, kind, like, size, hide, tone, blood, guardian, eyes, dials, seed); T = q.T; q.lit = False
    o = KINDS[kind](q, hide, head, horns, back, tail, ears, tris)
    if kind == 'quad': dress(q, o, hide, back)
    for w in grows: q.grow(w[0], w[1] if len(w) > 1 else 'back', w[2] if len(w) > 2 else 6, w[3] if len(w) > 3 else 1.)
    if extra: extra(T, q.at, q)
    q.spatter(blood)
    if q.lit and 'glow' not in T.r: T.r['glow'] = ((1., .62, .18), .42, 1.3)
    n = sum(len(p['F']) for p in T.P); most = 9000 if guardian else 4900
    if n > most and not dials.get('_again'):                                  # its skin has to give what its ornaments take
        body = max(len(p['F']) for p in T.P[:1] + [q.main['part']]); return beast(name, kind, like, size, hide, head, horns, back, tail, ears, grows, blood, tone, eyes, guardian, extra, max(1300, body - (n - most) - 120) / q.kinder, seed, **dials, _again=1)
    q.pack()
    if n > most: print(f'HEAVY {name}: {n} triangles, {most} are allowed: fewer things that grow')
    return T
