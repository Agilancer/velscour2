"""Pieces that cannot be cut clean are cast anew. A suit is one fused skin: what hangs on its boot or its glove was a coat, and cut apart it is rags on a knob (the owner on the Carrion Witch, 1 January 2027: "looks all kind of wrong",
"so much garbage and overlap"). Such a boot or glove takes the closed shape of a sister suit's, in its own cloth and colour; a pair of shoulders gets a whole sleeve under its plates.

    python tools/forge/recast.py <class ...> [--jobs N]          from the suits as zones.py left them; then under.py <class>

CAST says who takes what from whom; a class that is not in it is left alone. Rate the pieces first: how much of them is loose, how much of the limb they close."""
import os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [os.path.join(ROOT, 'tools', 'forge'), os.path.join(ROOT, 'tools', 'rig')]
import hale, zones, under
CAST = {'carrion_witch': {'boots': {'ossuary': 'ravenmantle', 'gravelace': 'plaguebell', 'silkwidow': 'plaguedoctor', 'mothqueen': 'ravenmantle'},
                          'gloves': {'ossuary': 'ravenmantle', 'gravelace': 'ravenmantle', 'silkwidow': 'plaguedoctor', 'mothqueen': 'ravenmantle'},
                          'sleeves': ('ravenmantle', 'plaguedoctor', 'gravelace', 'plaguebell', 'silkwidow', 'mothqueen', 'ossuary'), 'seat': ('ossuary',), 'skirt': {'plaguebell': 'ossuary', 'silkwidow': 'crowwife'}, 'belt': ('scarecrow',), 'flap': ('gravelace',), 'feathers': 1},
        'paladin': {'boots': {'dawnguard': 'seraph'}, 'gloves': {'cathedral': 'pilgrim'}, 'sleeves': ('dawnguard', 'candlemartyr', 'cathedral', 'bluewindow', 'ossuarian', 'seraph', 'blacksun')},
        'ranger': {'boots': {'roseflight': 'whitehart', 'orchid': 'leafcloak'}, 'gloves': {'orchid': 'poacher', 'roseflight': 'whitehart', 'owlhour': 'jawtrap'}, 'sleeves': ('jawtrap', 'leafcloak', 'rotgarden', 'whitehart', 'owlhour', 'roseflight', 'orchid')},
        'wizard': {'boots': {'foldedsky': 'lightkeeper', 'compassrose': 'lightkeeper', 'lightningrod': 'lightkeeper', 'midnightatlas': 'lightkeeper', 'lostcity': 'lightkeeper'}, 'gloves': {'midnightatlas': 'cartographer', 'foldedsky': 'inkwarden'}, 'sleeves': ('burntatlas', 'inkwarden', 'lightkeeper', 'compassrose', 'lightningrod', 'midnightatlas', 'lostcity', 'foldedsky')},
        'necromancer': {'boots': {'bonelace': 'ledgerlord', 'waxseal': 'ledgerlord', 'borrowedhands': 'ledgerlord'}, 'gloves': {'vertebral': 'indexer', 'canopic': 'ledgerlord'}, 'sleeves': ('bonelace', 'skeletonkeys', 'canopic', 'indexer', 'waxseal', 'borrowedhands', 'vertebral', 'ledgerlord')},
        'barbarian': {'boots': {'glacierheart': 'icebreaker', 'prizefighter': 'tusker', 'brokenchains': 'whitebear'}, 'gloves': {}, 'sleeves': ()},
        'dragoon': {'boots': {'fallingstar': 'skyshrine', 'bloodwyrm': 'whitecrane', 'heavenfall': 'stormkite'}, 'gloves': {'heavenfall': 'fallingstar'}, 'sleeves': ('skyshrine', 'stormkite', 'whitecrane', 'steeplejack', 'bellwing', 'fallingstar', 'heavenfall', 'bloodwyrm')},
        'totem_master': {'boots': {}, 'gloves': {}, 'sleeves': ('riverbark', 'raindrummer', 'hivefather', 'maskbearer', 'standingstone', 'moonfeather', 'spiritwing')},
        'death_knight': {'boots': {'hourglass': 'drownedking', 'oldcolours': 'nightvigil', 'ribvault': 'drownedking', 'mortsafe': 'nightvigil', 'coffinlid': 'drownedking'}, 'gloves': {}, 'sleeves': ('coffinlid', 'mortsafe', 'nightvigil', 'hourglass', 'ribvault', 'barrowking')},
        'arcane_sorcerer': {'boots': {'ninemoons': 'planetarium', 'eleventhhour': 'crimsoncourt', 'stargazer': 'starcrescent', 'monocle': 'planetarium'}, 'gloves': {'planetarium': 'orrerykeeper', 'stargazer': 'crimsoncourt'}, 'sleeves': ('stargazer', 'monocle', 'violetshard')},
        'bard': {'boots': {'scorebearer': 'pipeorgan', 'foolscap': 'pipeorgan', 'twomasks': 'pipeorgan', 'stringwing': 'pipeorgan', 'grandfan': 'pipeorgan', 'ruffmaster': 'pipeorgan'}, 'gloves': {'ruffmaster': 'twomasks', 'stringwing': 'tragedian', 'scorebearer': 'violoncello', 'grandfan': 'twomasks'}, 'sleeves': ('foolscap', 'ruffmaster', 'twomasks', 'scorebearer', 'pipeorgan', 'violoncello', 'stringwing')},
        'slime_lord': {'boots': {'specimen': 'overflow', 'rustbucket': 'deepdiver', 'tidecrown': 'overflow', 'bellglass': 'deepdiver'}, 'gloves': {'bellglass': 'runaway'}, 'sleeves': ('deadmanscoat', 'rustbucket', 'deepdiver', 'specimen', 'reefking', 'tidecrown')},
        'boomerang_knight': {'boots': {'peregrine': 'whitefeather'}, 'gloves': {'mooncrescent': 'dustdevil', 'swallowtail': 'falconer', 'peregrine': 'whitefeather'}, 'sleeves': ('courier', 'whitefeather', 'peregrine', 'tealstorm', 'swallowtail', 'mooncrescent')},
        'lancer': {'boots': {'lastbastion': 'rosewindow', 'siegetower': 'cathedralwall'}, 'gloves': {}, 'sleeves': ('fallengate', 'whitegate', 'siegetower', 'portcullis', 'cathedralwall', 'lastbastion', 'rosewindow')},
        'dragon_knight': {'boots': {'dragonqueen': 'wyrmpriest', 'emberscale': 'wyrmpriest', 'whitewyrm': 'wyrmpriest', 'jadewyrm': 'wyrmpriest', 'furnaceheart': 'wyrmpriest'}, 'gloves': {}, 'sleeves': ()},
        'gunner': {'boots': {'blackcartridge': 'whitepowder', 'brassboiler': 'redbattery', 'broadside': 'whitepowder', 'bellowspack': 'redbattery'}, 'gloves': {}, 'sleeves': ('bellowspack', 'skyrockets', 'brimstone', 'blackcartridge', 'broadside', 'brassboiler', 'redbattery')},
        'monk': {'boots': {'goldenlotus': 'temple', 'pinegarden': 'cloudstep'}, 'gloves': {'jadeshroud': 'rainhat', 'goldenlotus': 'mendicant', 'shrinegate': 'temple', 'sunscroll': 'rainhat', 'cloudstep': 'mendicant', 'pinegarden': 'temple'}, 'sleeves': ('rainhat', 'temple', 'sunscroll', 'pinegarden', 'shrinegate', 'cloudstep', 'jadeshroud', 'goldenlotus')},
        'rogue': {'boots': {'hundredknives': 'tealshade', 'rustfang': 'nightblade', 'ratcatcher': 'violetvenom', 'bladewing': 'tealshade', 'ashcoat': 'nightblade'}, 'gloves': {'ashcoat': 'nightblade', 'violetvenom': 'rustfang', 'magpie': 'hundredknives'}, 'sleeves': ('ratcatcher', 'ashcoat', 'tealshade', 'magpie', 'rustfang', 'violetvenom')},
        'ninja': {'boots': {'stagbeetle': 'crescent', 'ironthread': 'mossghost', 'blackparasol': 'oni', 'hornedmoon': 'crescent'}, 'gloves': {'crescent': 'ironthread', 'blackparasol': 'oni'}, 'sleeves': ('blackparasol', 'crescent', 'mossghost', 'stagbeetle', 'hornedmoon', 'oni')},
        'vampire': {'boots': {'bloodglass': 'nightveil'}, 'gloves': {'nativesoil': 'communicant', 'bloodglass': 'batlord', 'emptymirror': 'sacredheart', 'nightveil': 'communicant'}, 'sleeves': ('nightveil', 'emptymirror', 'bloodglass', 'roseduke', 'sacredheart', 'firstcommunion')}}
AXIS = {'legs': (('thigh', 'shin'),), 'boots': (('shin', 'foot'),), 'gloves': (('fore', 'hand'),)}


def over(own, s, P, W):
    """Points of suit s where its bones lie on those of own (under.worn, for any points)."""
    z = s.at['neck'][1] / own.at['neck'][1]; out = np.zeros_like(P); full = dict(under.NEXT, hand='fing', fing='tip')
    for j, b in enumerate(s.bn):
        w = W[:, j]
        if not w.any(): continue
        n = b if b in own.at else 'chest'; x = full.get(n[:-1]); d = (P - s.at[n]) / z
        if x and x + n[-1] in own.at: d = d @ under.turn(own.at[x + n[-1]] - own.at[n], s.at[x + n[-1]] - s.at[n])
        out += w[:, None] * (own.at[n] + d)
    return out / np.maximum(W.sum(1), 1e-9)[:, None]


def density(s):
    """How much of the sheet lies on a metre of cloth."""
    F = s.tri(s.X['whole']); F = F[(F < s.n0).all(1)]; uv = s.A['TEXCOORD_0'].astype(float); a = uv[F[:, 1]] - uv[F[:, 0]]; b = uv[F[:, 2]] - uv[F[:, 0]]; return np.sqrt(np.median(.5 * np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]) / np.maximum(zones.area(s.V, F), 1e-9)))


def cloth(c, h, px, u, v):
    fold = lambda x: 2 * np.abs((x * px / (4 * h)) % 1 * 2 - 1) - 1; return np.clip(np.round(np.stack([c[0] + h * fold(u), c[1] + h * fold(v)], 1)), 0, 65535)


def add(s, P, N, uv, J, W, ao):
    base = len(s.V) + len(s.new['POSITION']); N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); T = np.cross((0, 1, 0), N); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9
    V = dict(POSITION=P, NORMAL=np.round(N * 127), TANGENT=np.c_[np.round(T * 127), np.full(len(P), 127)], TEXCOORD_0=uv, JOINTS_0=J, WEIGHTS_0=W, _AO=np.broadcast_to(ao, (len(P), 1)))
    for k in s.new:
        x = V.get(k)
        for i in range(len(P)): s.new[k].append(np.asarray(x[i] if x is not None else s.A[k][0], float).ravel())
    return base


def borrow(s, d, k, px, part=None):
    """Piece k of sister d as a piece of s."""
    F = d.tri(d.X['cuts'][k]); F = F if part is None else F[part(d, F)]; u, inv = np.unique(F, return_inverse=True); P = over(s, d, d.V[u], d.W[u]); M = over(s, d, d.V[u] + .01 * d.A['NORMAL'][u] / 127., d.W[u]); old = s.tri(s.X['cuts'][k]); q = np.median(s.col[np.minimum(old, s.n0 - 1)].reshape(-1, 3), 0); c, h = zones.alike(s, q * .9, ('chest', k))
    if k == 'legs': c, h = zones.alike(s, q * .8, ('legs', 'chest'))
    a, b = AXIS[k][0]; L = P[:, 0] > 0; U = np.zeros((len(u), 2))
    for l, m in (('L', L), ('R', ~L)):
        o, e = s.at[a + l], s.at[b + l] - s.at[a + l]; e = e / np.linalg.norm(e); f = np.array([0, 0, 1.]); f -= e * (e @ f); f /= np.linalg.norm(f); g = np.cross(e, f); y = P[m] - o; U[m] = np.c_[np.arctan2(y @ g, y @ f) * .06, y @ e]
    J = np.array([s.bn.index(n) if n in s.bn else s.bn.index('chest') for n in d.bn])[d.A['JOINTS_0'][u].astype(int)]; base = add(s, P, M - P, cloth(c, h, px, U[:, 0], U[:, 1]), J, d.A['WEIGHTS_0'][u], d.A['_AO'][u] if '_AO' in d.A else 210)
    low = d.tri(d.X['cutsLow'][k]); at = {v: i for i, v in enumerate(u)}; low = low[np.isin(low, u).all(1)]; return inv.reshape(-1, 3) + base, np.vectorize(at.get)(low) + base if len(low) else inv.reshape(-1, 3) + base


def sleeve(s, px):
    """A whole sleeve from the shoulder to under the glove, as wide as an arm in cloth."""
    F0 = s.tri(s.X['cuts']['shoulders']); arm = s.w('arm', 'fore')[np.minimum(F0, s.n0 - 1)].mean(1) > .5; q = np.median(s.col[np.minimum(F0[arm] if arm.any() else F0, s.n0 - 1)].reshape(-1, 3), 0) * .45; c, h = zones.alike(s, q); S = s.s; T = []; n, m = 11, 14
    for l in 'LR':
        a, b, e = s.at['arm' + l], s.at['fore' + l], s.at['hand' + l]; t = np.linspace(-.08, 1.42, n); O = np.where((t < 1)[:, None], a + (b - a) * t[:, None], b + (e - b) * (t[:, None] - 1)); r = np.interp(t, [-.08, .15, .6, 1., 1.42], [.050, .060, .052, .047, .043]) * S; u = (e - a) / np.linalg.norm(e - a); f = np.array([0, 0, 1.]); f -= u * (u @ f); f /= np.linalg.norm(f); g = np.cross(u, f); th = np.arange(m + 1) * 2 * np.pi / m; D = np.sin(th)[:, None] * g + np.cos(th)[:, None] * f
        P = (O[:, None] + D[None] * (r[:, None] * (1 + .05 * np.sin(np.arange(n)[:, None] * 2.1 + th[None] * 3)))[:, :, None]).reshape(-1, 3); N = np.broadcast_to(D[None], (n, m + 1, 3)).reshape(-1, 3); tt = np.repeat(t, m + 1); fo = np.clip((tt - .82) / .36, 0, 1); up = np.clip(.5 - (tt + .08) * 1.6, 0, .5); W = np.round(np.stack([1 - fo - up, fo, up, 0 * up], 1).clip(0) * 255); W[:, 0] += 255 - W.sum(1)
        J = np.tile([s.bn.index('arm' + l), s.bn.index('fore' + l), s.bn.index('chest'), 0], (len(P), 1)); base = add(s, P, N, cloth(c, h, px, np.tile(th * .055 * S, n), np.repeat(np.linspace(0, .42, n), m + 1)), J, W, 190); i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij'); v = (i * (m + 1) + j).ravel() + base; Q = np.concatenate([np.stack([v, v + 1, v + m + 2], 1), np.stack([v, v + m + 2, v + m + 1], 1)]); A = np.concatenate([s.V, np.array(s.new['POSITION'])]); x = A[Q]; out = ((np.cross(x[:, 1] - x[:, 0], x[:, 2] - x[:, 0])) * np.concatenate([N[v - base], N[v - base]])).sum(1) > 0; T.append(np.where(out[:, None], Q, Q[:, ::-1]))
    return np.concatenate(T)


def behind(s, F):
    """What of a skirt hangs behind."""
    P = s.V[np.minimum(F, s.n0 - 1)].mean(1); return (P[:, 2] < s.at['hips'][2] - .035 * s.s) & (s.w('shin', 'foot')[np.minimum(F, s.n0 - 1)].mean(1) < .5)


def moved(s, lists, k, fn):
    """Piece k with its points elsewhere: points of its own, the whole suit keeps hers. fn(points) -> points"""
    allV = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); u = np.unique(np.concatenate([l[k].ravel() for l in lists])); P = allV[u]; Q = fn(P); m = np.linalg.norm(Q - P, axis=1) > 1e-4; to = {}
    for v, q in zip(u[m], Q[m]):
        to[v] = len(s.V) + len(s.new['POSITION'])
        for kk in s.new: s.new[kk].append(np.asarray(q if kk == 'POSITION' else (s.A[kk][v] if v < s.n0 else s.new[kk][v - s.n0]), float).ravel())
    for l in lists: l[k] = np.vectorize(lambda v: to.get(v, v))(l[k])


def waist(A):
    """How stout a class is at the belt, against a slim one."""
    w = []
    for s in A.values(): V = s.V[np.unique(s.tri(s.X['cuts']['chest']))]; y = (V[:, 1] - s.at['hips'][1]) / s.s; m = (y > -.02) & (y < .08); r = np.hypot(V[m, 0], V[m, 2] - s.at['hips'][2]); w.append(np.median(r) / (.155 * s.s) if m.sum() > 30 else 1.)
    return float(np.clip(np.median(w), 1.12, 1.4))


def cinch(s, P):
    """A skirt is tied at the waist: what stood off there, because a coat or a cape was over it, is drawn in under the belt and falls from there."""
    S = s.s; o = s.at['hips']; y = P[:, 1] - o[1]; x, z = P[:, 0], P[:, 2] - o[2]; a = np.arctan2(x, z); r = np.hypot(x, z); body = s.stout * S / np.sqrt((np.sin(a) / .172) ** 2 + (np.cos(a) / .135) ** 2); most = body + np.clip(.03 * S - y, 0, None) * .55; f = np.where(r > most, (most + (r - most) * np.clip((-.06 * S - y) / (.34 * S), 0, 1)) / np.maximum(r, 1e-6), 1.); u = np.clip((y / S + .085) / .05, 0, 1); f = np.minimum(f, np.maximum(.84 * body / np.maximum(r, 1e-6), 0)) * u + f * (1 - u); Q = P.copy(); Q[:, 0] = x * f; Q[:, 2] = o[2] + z * f; return Q          # under the breastplate it lies inside, or the two come through each other


def hem(s, P):
    """The lower edge of a breastplate flared like a bell over the belt: it lies on the skirt instead. What stands a hand off it (a cape, a box on the back) is left where it is."""
    S = s.s; o = s.at['hips']; y = (P[:, 1] - o[1]) / S; x, z = P[:, 0], P[:, 2] - o[2]; a = np.arctan2(x, z); r = np.hypot(x, z); body = 1.07 * s.stout * S / np.sqrt((np.sin(a) / .172) ** 2 + (np.cos(a) / .135) ** 2); e = np.maximum(r - body, 0); k = np.clip((.15 - y) / .13, 0, 1) * (y > -.22); n = body + e * np.clip(e / (.13 * S), .12, 1); f = np.where(r > body, (k * n + (1 - k) * r) / np.maximum(r, 1e-6), 1.); Q = P.copy(); Q[:, 0] = x * f; Q[:, 2] = o[2] + z * f; cut = np.abs(y + .035) < .004; Q[:, 1] -= cut * (.014 + .016 * np.sin(a * 11 + .7) + .010 * np.sin(a * 29)) * S; return Q          # and where it was cut with a ruler the edge goes up and down


def seated(s, P):
    """Shells of a shoulder that stood behind it sit on it."""
    Q = P.copy()
    for l, sg in (('L', 1), ('R', -1)):
        m = (P[:, 0] * sg > 0) & (P[:, 1] > s.at['fore' + l][1] - .05 * s.s)
        if m.any(): a = s.at['arm' + l]; c = (np.percentile(P[m], 4, 0) + np.percentile(P[m], 96, 0)) / 2; Q[m] += ((a[0] + sg * .045 * s.s - c[0]), .015 * s.s, a[2] - c[2])
    return Q


def build(cls):
    R = CAST[cls]; names = [n for n in hale.suits() if n.rsplit('_', 1)[0] == cls]; A = {n.split('_')[-1]: hale.Suit(os.path.join(hale.OUT, n + '.glb'), n) for n in names}; done = []; stout = waist(A) if cls != 'carrion_witch' else 1.
    for x, s in A.items():
        s.stout = stout
        if 'recast' in s.X: done.append(x + ' has been here'); continue
        px = density(s); near = {k: s.tri(r) for k, r in s.X['cuts'].items()}; far = {k: s.tri(r) for k, r in s.X['cutsLow'].items()}; did = []
        for k in ('boots', 'gloves'):
            if x in R[k]: near[k], far[k] = borrow(s, A[R[k][x]], k, px); did.append(f'{k} from {R[k][x]}')
        if x in R.get('skirt', {}):                                                              # a skirt without a back gets a sister's
            n, f = borrow(s, A[R['skirt'][x]], 'legs', px, behind); near['legs'] = np.concatenate([near['legs'][~behind(s, near['legs'])], n]); far['legs'] = np.concatenate([far['legs'][~behind(s, far['legs'])], f]); did.append(f"back of the skirt from {R['skirt'][x]}")
        if x in R.get('belt', ()): moved(s, (near, far), 'chest', lambda P: np.where((P[:, 1] < s.at['hips'][1] + .09 * s.s)[:, None], cinch(s, P - (0, .05 * s.s, 0)) + (0, .05 * s.s, 0), P)); did.append('fringe under the belt')
        if x in R.get('flap', ()):                                                               # an end of a cape on one shoulder only
            for l in (near, far): P = s.V[np.minimum(l['shoulders'], s.n0 - 1)].mean(1); l['shoulders'] = l['shoulders'][~((P[:, 2] < s.at['armL'][2] - .085 * s.s) | (np.abs(P[:, 0]) < .11 * s.s))]
            did.append('flap off')
        for l in (near, far):                                                                    # the end of a cloak tied to a forearm turns into a board when the arm bends; so does what stands far off a glove or a sleeve
            F = np.minimum(l['chest'], s.n0 - 1); l['chest'] = l['chest'][s.w('fore', 'hand', 'fing', 'tip')[F].max(1) < .25]
            for k, (b, c), w in (('gloves', ('fore', 'hand'), .115), ('shoulders', ('arm', 'fore'), .19)):
                if k == 'gloves' and x in R['gloves'] or k == 'shoulders' and 'feathers' not in R: continue          # wings, cannons and crystals stand on a shoulder and stay
                P = s.V[np.minimum(l[k], s.n0 - 1)].mean(1); D = np.where(P[:, 0] > 0, *[hale.along(P, s.at[b + q], s.at[c + q])[0] for q in 'LR']); l[k] = l[k][(D < w * s.s) | (s.w('hand', 'fing', 'tip')[np.minimum(l[k], s.n0 - 1)].mean(1) > .5)]
        if x in R.get('seat', ()): moved(s, (near, far), 'shoulders', lambda P: seated(s, P)); did.append('shells on the shoulder')
        moved(s, (near, far), 'chest', lambda P: hem(s, P))
        moved(s, (near, far), 'legs', lambda P: cinch(s, P)); did.append('tied at the waist')
        if x in R['sleeves']: t = sleeve(s, px); near['shoulders'] = np.concatenate([near['shoulders'], t]); far['shoulders'] = np.concatenate([far['shoulders'], t]); did.append('sleeves')
        h = s.at['hips']; V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); ring = lambda P: np.median([np.hypot(p[0], p[2] - h[2]) for p in P if abs(p[1] - h[1] - .02 * s.s) < .04 * s.s] or [1.]); tie = ring(V[np.unique(near['legs'])]) / max(ring(s.V[np.unique(s.tri(s.X['cuts']['legs']))]), 1e-6)
        if tie < .6: raise ValueError(f'{x}: the skirt is drawn in to {tie:.0%} of its width')          # it happened once, to a hundred and sixty of them
        if did: s.X['recast'] = 1; s.todo = {'cuts': (s.tri(s.X['whole']), near), 'cutsLow': (s.tri(s.X['wholeLow']), far)}; done.append(f'{x}: ' + ', '.join(did))
    for n in names:                                                                            # written last: a sister lends her shape as it was
        s = A[n.split('_')[-1]]
        if hasattr(s, 'todo'): hale.save(s, s.todo, os.path.join(hale.OUT, n + '.glb'))
    return done
if __name__ == '__main__':
    a = sys.argv[1:]; J = 1
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(J) as ex:
        for c, r in zip(a, ex.map(build, a)): print(c); print('\n'.join('  ' + x for x in r), flush=True)
