"""Four who are too big for a room: the landlady under the fen, the bride who locked herself in, the wall with legs, the general in his bed; and what stands about where they are fought (docs/LAIRS.md).

    bash tools/blend/make.sh clay|build lairs_b lair_mire lair_mire_rent ...

A giant is a man of the toolbox (flesh.man) made as big as he is and let down through the floor as far as he is not seen; then he gets the bones a man does not have: fingers, a jaw, lids, what he wears."""
import flesh
from flesh import *
from wear import *
from folk import joints
V3 = lambda *p: np.array(p, float)
BOOK = {}
def make(f): BOOK[f.__name__] = f; return f


# ------------------------------------------------------------------------------------------------ what they share
def dye(T, **k):
    """Colours of our own: name=(picture or None, (r, g, b), metres to a tile, roughness[, metal[, cloth[, shine]]])."""
    for n, (pic, c, tile, ro, *m) in k.items(): m = [*m, 0, 0, 0][:3]; T.r.setdefault('mix', {})[n] = dict(pic=pic, c=tuple(c), tile=tile, rough=ro, metal=m[0], cloth=m[1], up=0, shine=m[2])
def bones(T, at, kin, tips, rig): T.at = {b: V3(*p) for b, p in at.items()}; T.kin = {b: kin[b] for b in at}; T.tips = {b: V3(*p) for b, p in tips.items()}; T.rig = rig; flesh.KID.update(kin); return list(at)
OWNER = {'clav': 'chest', 'thigh': 'hips', 'shin': 'hips', 'foot': 'hips'}
def mine(T, names, i0=0):
    """What was made on the bones of a man hangs from now on on the bones of this one."""
    for p in T.P[i0:]:
        if p['W'] is None or p['W'].shape[1] == len(names): continue
        W = np.zeros((len(p['V']), len(names)))
        for j, b in enumerate(IN.TREE):
            if p['W'][:, j].any(): W[:, names.index(b if b in names else OWNER.get(b.rstrip('LR'), 'hips'))] += p['W'][:, j]
        p['W'], p['bone'] = W, '*'
def shift(T, d, names=None):
    """Everything there is so far goes this way, bones too."""
    d = V3(*d)
    for p in T.P:
        p['V'] = p['V'] + d
        if p.get('fine') is not None: p['fine'] = (p['fine'][0] + d, p['fine'][1])
        if p.get('full') is not None: p['full'] = (p['full'][0] + d, p['full'][1])
    T.spots = [[*(V3(*s[:3]) + d), *(V3(*s[3:6]) + d), *s[6:]] for s in T.spots]
def knuckles(at, q, k, curl, long=1.):
    """Where the fingers of flesh.hand bend: the middle finger's joints, and the line of the thumb."""
    h, e = at['hand' + q], at['fore' + q]; d, f, u = basis(h - e); u = u if u[1] > 0 else -u; p = h + (d * .085) * k; P = [p]; ang = 0; a = curl * (.55 + .12)
    for j, z in enumerate((.46, .31, .23)): ang += a * (1.0 if j else .7) * 1.05; v = d * math.cos(ang) - u * math.sin(ang); P.append(P[-1] + v * .080 * z * long * k)
    t = h + (d * .022 + f * .030 - u * .004) * k; w = unit(d * .72 + f * .62 - u * .22); return P, (t, t + w * .075 * k), (d, f, u)
def grip(T, at0, names, q, k, curl, long, off, parts):
    """A hand of a giant has fingers that close: what flesh.hand hung on the hand is shared out among fing, fin2 and thum."""
    P, (t0, t1), (d, f, u) = knuckles(at0, q, k, curl, long); P = [p + off for p in P]; t0, t1 = t0 + off, t1 + off; h = at0['hand' + q] + off; H, A, B, C = (names.index(b + q) for b in ('hand', 'fing', 'fin2', 'thum')); L = np.r_[0, np.cumsum([np.linalg.norm(P[i + 1] - P[i]) for i in range(3)])]
    for p in parts:
        W = p['W']
        if W is None: continue
        m = np.flatnonzero(W[:, H] > .01)
        if not len(m): continue
        V = p['V'][m]; best = np.full(len(m), 9.); s = np.zeros(len(m)) - 1
        for i in range(3):
            a, b = P[i], P[i + 1]; l = b - a; x = V - a; x = x - np.outer(x @ f, f); w = np.clip((x @ l) / (l @ l), 0, 1); r = np.linalg.norm(x - w[:, None] * l, axis=1); z = r < best; best[z] = r[z]; s[z] = L[i] + w[z] * (L[i + 1] - L[i])
        go = (V - h) @ d; s = np.where(go < .080 * k, -1, s); l = t1 - t0; w = np.clip(((V - t0) @ l) / (l @ l), 0, 1.4); r = np.linalg.norm(V - t0 - w[:, None] * l, axis=1); side = (V - h) @ f
        th = (side > .036 * k) & (r < .026 * k) & (go < .13 * k); a = sst(-.002 * k, .012 * k, s) * ~th; b = sst(L[1] - .008 * k, L[1] + .008 * k, s) * ~th; c = th * sst(.1, .35, w); own = W[m, H]; W[m, C] = own * c; W[m, B] = own * (1 - c) * b; W[m, A] = own * (1 - c) * (a - np.minimum(a, b)); W[m, H] = own * (1 - c) * (1 - a)
    return P, (t0, t1)
def jawed(T, names, p, k, parts, mouth=.4, hinge=(0, -.030, .010), soft=.012):
    """The lower half of a face goes with the jaw. p: finds a place on the head."""
    o = mouth * .034; ax = unit(p(0, 1, 0) - p(0, 0, 0)); az = unit(p(0, 0, 1) - p(0, 0, 0)); c = p(0, 0, 0); H, J, N = names.index('head'), names.index('jaw'), names.index('neck')
    for q in parts:
        W = q['W']
        if W is None: continue
        y, z = ((q['V'] - c) @ ax) / k, ((q['V'] - c) @ az) / k; line = -.062 - o * .5 + np.clip(.055 - z, 0, .06) * .55; w = sst(soft * .5, -soft * .5, y - line) * sst(-.012, .022, z) * (W[:, H] + W[:, N] * sst(-.17, -.10, y)); W[:, J] += w; s = W[:, H] + W[:, N] + 1e-9; W[:, N] -= w * W[:, N] / s; W[:, H] -= w * W[:, H] / s
def rind(T, c, r, a0, a1, wide, stuff, bone, n=9, m=4, th=.10, R=None):
    """A lid: a strip of a ball's peel from a0 to a1 degrees over the middle, rolled at a0. R: which way the ball looks (rows x, y, z)."""
    V = []; s = 1 if a1 > a0 else -1; R = np.eye(3) if R is None else np.asarray(R)
    for j in range(m + 1):
        t = math.radians(a0 + (a1 - a0) * (j / m)); k = 1.05 + th * (1.25 if j < 2 else .9 - .3 * j / m)
        for i in range(n + 1): f = math.radians(-wide + 2 * wide * i / n); V.append(r * k * V3(math.sin(f), math.cos(f) * math.sin(t), math.cos(f) * math.cos(t)) @ R + c)
    F = grid(None, n, m); V = np.array(V); c0 = np.cross(V[F[n * 3][1]] - V[F[n * 3][0]], V[F[n * 3][2]] - V[F[n * 3][0]]); F = F if c0 @ (V[F[n * 3][0]] - c) > 0 else F[:, ::-1]; T.add(backed(V, F), stuff, bone=bone)
def eyes(T, p, k, stuff, lid, r=.0150, y=-.003, x=.030, z=.066, shut=0., iris=(.30, .22, .08), white=None, wide=78):
    """Balls in the hollows of face(), with an iris and lids that have bones of their own (lidL, lidR: turned about x they shut)."""
    ax, ay, az = (unit(p(*v) - p(0, 0, 0)) for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1))); R = np.array([ax, ay, az]); out = {}
    for q, s in (('L', 1), ('R', -1)):
        c = p(s * x, y, z); T.add(lump(r * k, T.g, c, 0, 3), stuff, bone='eye' + q); out[q] = c; f = c + az * r * k; T.spot(f, r * k * .62, iris, 1., .2); T.spot(f + az * .002 * k, r * k * .26, (.01, .008, .008), 1., .1)
        rind(T, c, r * k, 26 - shut, 118, wide, lid, 'lid' + q, R=R); rind(T, c, r * k, -30, -100, wide, lid, 'head', R=R)
    return out
def ring(T, c, r, w, stuff, bone=None, n=20, m=6, rough_=.12, R=None, arc=1., a0=0., flat=None):
    """A thing laid in a ring: a pad, a hoop, a rim."""
    a = a0 + np.linspace(0, TAU * arc, n + 1); P = np.column_stack([np.sin(a) * r, np.zeros(n + 1), np.cos(a) * r]); P = P if R is None else P @ np.asarray(R).T; r_ = w * (1 + T.g.normal(0, rough_, n + 1)); r_[-1] = r_[0]; return T.add(tube(P + V3(*c), r_, m, cap=arc < 1, flat=flat), stuff, bone=bone)
def moss(T, V, F, n, stuff, size=(.05, .11), bone='*', W=None, seed=1, up=.1, where=None):
    """Cushions that grow on a skin: flat lumps, sunk in it."""
    N = normals(V, F); g = T.g; ok = np.flatnonzero((N[:, 1] > up) & (True if where is None else where(V)))
    for i in g.choice(ok, min(n, len(ok)), replace=False): r = g.uniform(*size); m = lump((r, r * .45, r), g, (0, 0, 0), .3, 1, 3.); R = towards(UP, N[i]); v = m[0] @ R.T + V[i]; T.add((v, m[1], None), stuff, bone=bone if W is None else '*', W=None if W is None else np.tile(W[i], (len(v), 1)))
def tufts(T, p, d, n, l, stuff, bone=None, r=.05, ball=.05):
    """Bog cotton: a stalk, and at the end of it a rag of white."""
    g = T.g
    for _ in range(n): e = unit(d + g.normal(0, .35, 3)); q = p + g.normal(0, r, 3) * [1, .3, 1]; t = q + e * l * g.uniform(.6, 1.2); T.add(tube([q, (q + t) / 2 + g.normal(0, .02, 3), t], .006, 3), 'stem', bone=bone); T.add(lump((ball * .8, ball * 1.25, ball * .8), g, t - UP * ball * .5, .45, 1, 4.), stuff, bone=bone)


# ------------------------------------------------------------------------------------------------ the landlady: the hole under Jabez Rudd's hut
def hut(T, c, bone, k=1.):
    """Jabez Rudd's: two rooms' worth of driftwood, a turf roof with a chimney, a lamp in every window. It stands level, whatever it stands on."""
    g = T.g; i0 = len(T.P); a, b, h = .98, .78, .88; P = lambda x, y, z: V3(x, y, z)
    T.add(beam((-a - .16, .05, b), (a + .16, .05, b), .13, .13, g), 'hutbeam'); T.add(beam((-a - .16, .05, -b), (a + .16, .05, -b), .13, .13, g), 'hutbeam'); [T.add(beam((x, .10, -b - .14), (x, .10, b + .14), .12, .10, g), 'hutbeam') for x in (-a, 0, a)]; T.add(board((-a, .16, 0), (a, .16, 0), 2 * b + .1, .05, g, UP), 'hutplank')
    for z in (-b, b):                                                      # the long walls, boards upright; in front a door and a window
        x = -a + .07
        while x < a - .02:
            hole = z > 0 and (-.10 < x < .30); hi = h if not hole else .30
            T.add(board((x, .15, z), (x, h + .15, z), .145, .035, g, (0, 0, 1), .01), 'hutplank') if not hole else (T.add(board((x, .15, z), (x, .48, z), .145, .035, g, (0, 0, 1), .01), 'hutplank'), T.add(board((x, .86, z), (x, h + .15, z), .145, .035, g, (0, 0, 1), .01), 'hutplank')); x += .15
    for s in (-1, 1):
        z = -b + .07
        while z < b - .02: hole = abs(z) < .17; top = h + .15 + .62 * (1 - abs(z) / b); [T.add(board((s * a, y0, z), (s * a, y1, z), .145, .035, g, (1, 0, 0), .01), 'hutplank') for y0, y1 in (((.15, .50), (.84, top)) if hole else ((.15, top),))]; z += .15
    [T.add(beam((x, .1, z), (x, h + .22, z), .11, .11, g), 'hutbeam') for x in (-a, a) for z in (-b, b)]
    # the lamp: panes that burn, and bars across them
    T.add(put(board((-.18, 0, 0), (.38, 0, 0), .40, .02, g, (0, 0, 1)), (.0, .67, b - .03)), 'lamplight'); [T.add(put(board((-.22, 0, 0), (.22, 0, 0), .36, .02, g, (0, 0, 1)), (s * (a - .03), .67, 0), (0, 90, 0)), 'lamplight') for s in (-1, 1)]; T.add(beam((.10, .47, b), (.10, .87, b), .035, .05, g), 'hutbeam'); T.add(beam((-.17, .67, b), (.37, .67, b), .035, .05, g), 'hutbeam'); T.add(beam((-.20, .46, b + .03), (.40, .46, b + .03), .06, .09, g), 'hutbeam'); [T.add(beam((s * a, .47, 0), (s * a, .87, 0), .035, .05, g), 'hutbeam') for s in (-1, 1)]
    T.add(board((-.66, .18, b + .025), (-.66, .92, b + .025), .40, .04, g, (0, 0, 1)), 'hutdoor'); [T.add(beam((-.84, y, b + .05), (-.48, y, b + .05), .05, .03, g), 'hutbeam') for y in (.32, .78)]; T.add(lump(.022, g, (-.53, .56, b + .07), 0, 1), 'hutiron')
    # the roof: turf, thick as a mattress, with the moss hanging over the eaves
    for s in (-1, 1):
        V, U = [], []; nu, nv = 12, 5
        for j in range(nv + 1):
            for i in range(nu + 1): x = -a - .24 + (2 * a + .48) * i / nu; t = j / nv; z = s * (-.02 + (b + .26) * t); y = h + .15 + .74 * (1 - t) + .09 + .05 * math.sin(t * 3.1) + (.02 * nz([[x * 2, t * 3, s]], 1.7, 3)[0]) - (.10 * abs(g.normal()) if j == nv else 0); V.append((x, y, z)); U.append((x, t))
        F = grid(None, nu, nv); V = np.array(V); n = normals(V, F); F = F if n[:, 1].sum() > 0 else F[:, ::-1]; n = n if n[:, 1].sum() > 0 else -n; m = len(V); T.add((np.vstack([V + n * .05, V - n * .06]), np.vstack([F, F[:, ::-1] + m]), None), 'turf')
        ed = [i for i in range((nv) * (nu + 1), (nv + 1) * (nu + 1))]; T.add((np.vstack([V[ed] + n[ed] * .05, V[ed] - n[ed] * .06 - UP * .02]), (lambda G: np.vstack([G, G[:, ::-1]]))(grid(None, nu, 1)), None), 'turf')
        for x in (-1, 1): e = [j * (nu + 1) + (nu if x > 0 else 0) for j in range(nv + 1)]; T.add((np.vstack([V[e] + n[e] * .05, V[e] - n[e] * .06]), (lambda G: np.vstack([G, G[:, ::-1]]))(grid(None, nv, 1)), None), 'turf'); T.add(beam((x * (a + .26), h + .15, s * (b + .30)), (x * (a + .26), h + .98, s * -.05), .09, .05, g), 'hutbeam')
        for _ in range(9): x, t = g.uniform(-a, a), g.uniform(.15, .95); y = h + .15 + .74 * (1 - t) + .15; T.add(lump((g.uniform(.06, .13), .05, g.uniform(.06, .11)), g, (x, y, s * (b + .24) * t), .3, 1), 'turf2')
        for _ in range(16): x = g.uniform(-a - .2, a + .2); y = h + .20; T.add(blades((x, y, s * (b + .26)), (0, -1, s * .3), g, 4, .22, .018, open_=.25, droop=.1, r=.04), 'turf2')
    for y in range(6): ang = g.uniform(0, 6); T.add(put(beam((-.15, 0, 0), (.15, 0, 0), .30, .13, g, .0, .012, .3, 2), (.52, h + .62 + y * .125, -.20), (0, g.normal(0, 4), 0)), 'hutstone')
    T.add(put(lathe([(.11, 0), (.12, .12), (.09, .22), (.075, .22), (.07, .1)], 9), (.52, h + 1.30, -.20)), 'hutpot'); T.add(tube([(.52, h + 1.44, -.20), (.52, h + 1.46, -.20)], .075, 9), 'pit')
    T.straw((-.55, h + .82, .10), (.1, 1, .2), 7, .24, .010, 'turf2', open_=.3); T.rope([(-a - .05, .60, b + .10), (-a + .1, .52, b + .16), (-.95, .30, b + .12)], .012, stuff='hutiron')
    T.add(put(lathe([(.10, 0), (.12, .10), (.10, .16), (.085, .15), (.10, .10), (.08, .02)], 9), (.72, .17, b + .20)), 'hutpot'); T.add(board((-.9, .11, b + .22), (.95, .11, b + .22), .26, .05, g, UP), 'hutplank')
    for p in T.P[i0:]: p['V'] = np.asarray(p['V'], float) * k + V3(*c); p['bone'] = bone
    return i0


@make
def lair_mire():
    """The Mire Mother, down her own warm hole. A house stands on her head as a jug stands on the head of a woman at a well, and it has stood level for thirty years."""
    K = 3.6; DOWN = 3.25; T = Thing('lair_mire', 811, body=1, sat=.86, cloud=.10, light=1.06, grit=.5, blood=.10, land=('moss', .10), height=5.6, scale=1.5, sheet=2048); g = T.g
    dye(T, peat=('OWN:skin', (.235, .180, .135), 1.4, .72), lidpeat=('OWN:skin', (.205, .150, .115), 1.4, .66), gown=('LAID:fen', (.200, .215, .110), 1.3, .95, 0, .7), kerchief=('OWN:broadcloth', (.300, .235, .175), 1.6, .92, 0, .8), pinny=('OWN:linen', (.480, .440, .345), 1.5, .92, 0, .6), root=('TEX:bark', (.150, .110, .080), .8, .9), cotton=(None, (.52, .52, .46), 1, .95), stem=(None, (.24, .22, .10), 1, .95), toad=(None, (.46, .135, .060), 1, .5), toad2=(None, (.62, .46, .30), 1, .7), whites=(None, (.70, .64, .46), 1, .16), hutplank=('P2:tar_boards', (.330, .270, .205), 1.0, .9), hutbeam=('P2:adzed_beam', (.260, .200, .150), .8, .9), hutdoor=('P2:oak_planks', (.250, .300, .290), .8, .85), hutstone=('TEX:granite_1', (.34, .33, .31), .8, .95), hutpot=('P2:heavy_rust', (.42, .24, .15), .5, .9), hutiron=(None, (.09, .085, .08), 1, .5, .5), turf=('LAID:fen', (.230, .235, .095), .9, .97), turf2=(None, (.29, .30, .10), 1, .97), lamplight=(None, (1., .66, .22), 1, .6, 0, 0, 1.25), padding=('OWN:straw', (.36, .29, .16), .5, .95))
    a0 = joints(1.90 * K, 1.12, 1.16, 1., .62, .10, .92, .05); a0 = {b: v for b, v in a0.items()}
    for q, s in (('L', 1), ('R', -1)): a0['fore' + q] = a0['arm' + q] + V3(s * .235, -.215, .06) * K; a0['hand' + q] = a0['fore' + q] + V3(s * .115, -.150, .235) * K
    HK, LK = 1.34, 1.36
    def fed(C, q):
        p, k, _ = q.head; e = lambda v, r, s=.014: C.egg(p(*v), np.array(r) * k, None, s * k, 1, 'head')
        for s in (-1, 1): e((s * .046, -.030, .060), (.026, .024, .024), .012); e((s * .030, -.092, .046), (.034, .026, .030), .02); C.path([p(s * .030, -.034, .092), p(s * .040, -.056, .080), p(s * .036, -.076, .072)], [.006 * k, .0075 * k, .005 * k], .006 * k, bone='head')
        e((0, -.112, .034), (.046, .026, .040), .02); C.cap(q(0, 1.50, .02), q(0, 1.60, .03), .085 * K, .075 * K, .05 * K, bone='neck'); C.egg(p(0, -.031, .106), .0145 * k, None, .008 * k, bone='head')
    M = man(T, a0, 1.16, 1.22, .02, 1.25, belly=.30, breast=.5, tris=8800, stuff='peat', head=dict(mouth=.22, nose=1.25, eyes=.4, gaunt=0, brow=1.1, jaw=.98, ears=(0, 0), k=K * HK, up=.075, ahead=.040), hands=dict(curl=.42, splay=.30, long=1.0, thick=1.22, claw=0), legs='', claws=.006, cell=.0175, seed=5, neck=1.5, rough=3., limb_=LK, extra=fed); p, hk, mo = M.head; ib = len(T.P)
    off = V3(0, -DOWN, 0); full = lambda C, q: [C.path([q(0, 1.42, z), q(0, 1.24, z + .01), q(0, 1.10, z + .02), q(0, .94, z + .02), q(0, .84, z + .02)], np.array([.150, .165, .180, .215, .260]) * K, .06 * K, bone='spine', flat=((0, 0, 1), .84)) for z in (0,)] + [C.cap(a0['arm' + q_] - V3(0, .02 * K, 0), q(s_ * .08, 1.36, .02), .105 * K, .15 * K, .04 * K, bone='chest') for q_, s_ in (('L', 1), ('R', -1))]
    pleat = lambda V: .020 * np.sin(np.arctan2(V[:, 0], V[:, 2]) * 26 + 3 * nz(V, .8, 4)) * sst(1.25 * K, .95 * K, V[:, 1])
    garb(T, a0, 'gown', trunk=(.050, .060, .08), arms=(.100 * K, .088 * K, .098 * K), wide=1.16, deep=1.22, folds=.030, cell=.022, tris=4900, seed=9, rest=(.16, 1), hollow=.05 * K, wall=.012 * K, soft=.05, extra=full); gi = len(T.P) - 1; gv, gf = T.P[gi]['V'], T.P[gi]['F']
    at = {b: a0[b] for b in ('hips', 'spine', 'chest', 'neck', 'head')}; kin = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck'); tips = {}
    at['jaw'] = p(0, -.030, .010); kin['jaw'] = 'head'; tips['jaw'] = p(0, -.095, .078); tips['head'] = p(0, .10, 0); at['hut'] = p(0, .105, -.012); kin['hut'] = 'head'; tips['hut'] = p(0, .4, -.012)
    for q, s in (('L', 1), ('R', -1)):
        c = p(s * .030, -.003, .066); at['eye' + q], kin['eye' + q], tips['eye' + q] = c, 'head', p(s * .030, -.003, .085); at['lid' + q], kin['lid' + q], tips['lid' + q] = c, 'head', p(s * .030, .012, .078)
        at['arm' + q], at['fore' + q], at['hand' + q] = (a0[b + q] for b in ('arm', 'fore', 'hand')); kin['arm' + q], kin['fore' + q], kin['hand' + q] = 'chest', 'arm' + q, 'fore' + q; P, th, _ = knuckles(a0, q, K * LK, .42, 1.0); at['fing' + q], at['fin2' + q], at['thum' + q] = P[0], P[1], th[0]; kin['fing' + q], kin['fin2' + q], kin['thum' + q] = 'hand' + q, 'fing' + q, 'hand' + q; tips['fin2' + q], tips['thum' + q] = P[3], th[1]
    for i, y in enumerate((0, 1)):                                          # two ropes of hair, woven of roots
        s = 1 - 2 * i; Q = [p(s * .070, -.035, .030), p(s * .085, -.13, .055) + V3(0, 0, .10), p(s * .085, -.24, .06) + V3(0, 0, .12), p(s * .080, -.35, .05) + V3(0, 0, .10)]
        for j in range(3): b = f'hair{j + 1}' + 'LR'[i]; at[b] = Q[j]; kin[b] = 'head' if not j else f'hair{j}' + 'LR'[i]; tips[b] = Q[j + 1]
    names = list(at); mine(T, names); body = [T.P[0]] + T.P[1:ib]; [grip(T, a0, names, q, K * LK, .42, 1.0, V3(0, 0, 0), T.P[:ib]) for q in 'LR']; jawed(T, names, p, hk, T.P[:1], .30); 
    eyes(T, p, hk, 'whites', 'lidpeat', shut=0, r=.0165, iris=(.52, .30, .06))
    # the kerchief: laid over the crown, tied under the chin; on it a ring of straw, and on that the house
    C = Clay(.018); R = np.eye(3); e = lambda q, r, k_=.02, op=1: C.egg(p(*q), np.array(r) * hk, None, k_ * hk, op, 'head'); e((0, .030, -.022), (.090, .090, .104)); e((0, -.030, -.045), (.092, .085, .085), .03); e((0, -.095, -.055), (.080, .070, .060), .03); [C.path([p(s * .082, .020, .040), p(s * .080, -.040, .040), p(s * .055, -.095, .055), p(s * .016, -.122, .080)], [.014 * hk, .016 * hk, .015 * hk, .012 * hk], .012 * hk, bone='head') for s in (-1, 1)]; e((0, .000, .092), (.062, .078, .060), .010, -1); e((0, -.060, .080), (.058, .050, .060), .010, -1); C.egg(p(0, -.124, .088), .017 * hk, None, .008 * hk, bone='head'); [C.cap(p(0, -.124, .088), p(s * .040, -.150, .080), .012 * hk, .017 * hk, .008 * hk, flat=((0, 0, 1), .5), bone='head') for s in (-1, 1)]
    V, F, N = C.skin(lambda V, N: .022 * nz(V * [1, .5, 1], 4, 3) - .030 * np.abs(nz(V * [1.4, .6, 1.4], 3.2, 8)) + .004 * nz(V, 26, 4)); v, f = fewer(V, F, 2100); T.add((v, f, None), 'kerchief', bone='*', fine=(V, N)); T.P[-1]['full'] = (V, F); W = np.zeros((len(v), len(names))); y = ((v - p(0, 0, 0))[:, 1]) / hk; z = (v - p(0, 0, 0))[:, 2] / hk; j_ = sst(-.055, -.10, y) * sst(.02, .06, z); W[:, names.index('jaw')] = j_ * .7; n_ = sst(-.09, -.15, y) * sst(.03, -.02, z); W[:, names.index('neck')] = n_; W[:, names.index('head')] = 1 - j_ * .7 - n_; T.P[-1]['W'] = W
    ring(T, p(0, .112, -.012), .068 * hk, .024 * hk, 'padding', 'head', 22, 7, .10); ring(T, p(0, .118, -.012), .050 * hk, .020 * hk, 'padding', 'head', 18, 6, .10); T.coil(p(0, .114, -.012), UP, .092 * hk, 1.2, .010, bone='head', stuff='root')
    i0 = hut(T, p(0, .128, -.012), 'hut', 1.0); T.P[i0:]
    # the plaits: roots, with cotton where a girl would have a ribbon
    for i, s in enumerate((1, -1)):
        x = 'LR'[i]; Q = [at[f'hair{j}{x}'] for j in (1, 2, 3)] + [tips['hair3' + x]]; S = spline(Q, 7); L = np.linspace(0, 1, len(S))
        for m in range(3): ph = m * TAU / 3; P = np.array([c + V3(math.sin(t * 22 + ph), 0, math.cos(t * 22 + ph) * .7) * .050 * (1 - .4 * t) for c, t in zip(S, L)]); V, F, U = tube(P, np.linspace(.062, .034, len(P)), 6); wt = np.repeat(L, 7); wt = np.r_[wt, 0, 1] if len(V) > len(wt) else wt; W = np.zeros((len(V), len(names))); k_ = np.clip(wt * 3, 0, 2.999); lo = k_.astype(int); fr = sst(.2, 1, k_ - lo); [W.__setitem__((np.arange(len(V)), [names.index(('head' if (l + d) == 0 else f'hair{min(l + d, 3)}{x}')) for l in lo]), W[np.arange(len(V)), [names.index(('head' if (l + d) == 0 else f'hair{min(l + d, 3)}{x}')) for l in lo]] + (fr if d else 1 - fr)) for d in (0, 1)]; T.add((V, F, U), 'root', bone='*', W=W)
        b = 'hair3' + x; T.coil(S[-3], (0, 1, 0), .085, 2, .014, bone=b, stuff='kerchief'); tufts(T, S[-1], V3(0, -1, .1), 6, .22, 'cotton', b, .03, .055)
    # the pinny over the gown, with a bib; what she keeps in the pocket is his
    gW = T.P[gi]['W']; ask = on(gv, gf); from_ = lambda P: gW[[int(np.argmin(np.linalg.norm(gv - q, axis=1))) for q in P]]
    q_ = M; V, U = [], []; nu, nv = 12, 12
    for j in range(nv + 1):
        for i in range(nu + 1): t = j / nv; y = 1.42 - .50 * t; w = (.085 if y > 1.20 else .085 + (1.20 - y) * .26); x = w * (i / nu * 2 - 1); c = q_(x * 1.3, y, .40); h_ = ask.tree.ray_cast(Vector(c), Vector((0, 0, -1)), 2.)[0]; pt = np.array(h_) if h_ is not None else c - V3(0, 0, .2 * K); V.append(pt + V3(0, 0, .030 + .018 * math.sin(i * 1.4 + j * .5) * t)); U.append((x * K, y * K))
    V = np.array(V); F = grid(None, nu, nv); n = normals(V, F); F = F if n[:, 2].sum() > 0 else F[:, ::-1]; T.add(backed(V, F, np.array(U)), 'pinny', bone='*', W=np.vstack([from_(V)] * 2)); [band(T, gv, gf, [q_(s * .080, 1.41, .12), q_(s * .105, 1.50, .07), q_(s * .10, 1.54, -.02), q_(s * .07, 1.46, -.12)], .16, .018, 'pinny', off=.03, W=None) for s in (-1, 1)]
    for p_ in T.P[-2:]: p_['W'] = from_(p_['V'])
    # what grows on her: a collar of cotton, moss on the shoulders, terraces of red toadstools down one arm and across the back
    top = lambda V: V[:, 1] > a0['chest'][1] + .10 * K; moss(T, gv, gf, 46, 'turf2', (.05, .13), W=gW, up=.35, where=top)
    N = normals(gv, gf); g2 = np.random.default_rng(4); ok = np.flatnonzero((N[:, 1] > .45) & (gv[:, 1] > a0['chest'][1] + .11 * K) & (np.hypot(gv[:, 0], gv[:, 2]) > .30))
    for i in g2.choice(ok, 20, replace=False): b = names[int(gW[i].argmax())]; tufts(T, gv[i], unit(N[i] + UP * .6), 2, .22, 'cotton', b, .05, .060)
    ok = np.flatnonzero((np.abs(N[:, 0]) > .3) & (gv[:, 1] > a0['spine'][1]) & (gv[:, 0] < 0) | (N[:, 2] < -.5) & (gv[:, 1] > a0['spine'][1]))
    for i in g2.choice(ok, 34, replace=False):
        r = g2.uniform(.07, .17); d = unit(N[i] * [1, .2, 1]); s = np.cross(UP, d); A = np.linspace(-1.5, 1.5, 7); V = np.vstack([gv[i] - d * .03, [gv[i] + (d * math.cos(a) + s * math.sin(a)) * r + UP * .012 for a in A], [gv[i] - UP * r * .34 + (d * math.cos(a) + s * math.sin(a)) * r * .55 for a in A]]); F = np.array([(0, j + 1, j + 2) for j in range(6)]); F2 = np.array([t for j in range(6) for t in ((j + 1, j + 8, j + 2), (j + 2, j + 8, j + 9))]); W = np.tile(gW[i], (len(V), 1)); T.add((V, np.vstack([F, F[:, ::-1]]), None), 'toad', bone='*', W=W); T.add((V, np.vstack([F2, F2[:, ::-1]]), None), 'toad2', bone='*', W=W)
    # roots like sinews from the shoulders into the water
    for s in (-1, 1):
        for x, z in ((.13, -.06), (.17, .03), (.09, .13)): P = [q_(s * x, 1.18, z * 1.3), q_(s * x * 1.35, 1.02, z * 1.6), q_(s * x * 1.75, .92, z * 1.9), q_(s * x * 2.4, .84, z * 2.4)]; T.add(tube(spline(P, 4), np.interp(np.linspace(0, 1, 13), [0, 1], [.035, .10]), 6), 'root', bone='hips')
    k1 = a0['hips'][1]; T.spot(q_(0, .93, .1), 1.1, (.10, .075, .055), .8, .5, q_(0, .93, -.1)); T.spot(p(0, -.10, .08), .05 * hk, (.10, .07, .05), .4, .7); [T.spot(p(s * .014, -.036, .104), .0065 * hk, (.035, .026, .020), .9, .6, p(s * .042, -.074, .084)) for s in (-1, 1)]; T.spot(p(-.030, -.063, .10), .0060 * hk, (.05, .020, .016), .9, .25, p(.030, -.063, .10)); [T.spot(p(s * .030, -.018, .078), .013 * hk, (.05, .038, .030), .8, .6) for s in (-1, 1)]; [T.spot(p(-.05 + .025 * i, .030, .09), .0035 * hk, (.05, .035, .026), .9, .9, p(-.042 + .022 * i, .052 + .006 * (i % 2), .084)) for i in range(5)]; [T.spot(p(s * .045, -.035, .085), .018 * hk, (.36, .16, .10), .35, .6) for s in (-1, 1)]; [T.spot(a0['hand' + q], .34, (.12, .09, .07), .55, .6, a0['hand' + q] + V3(0, -.1, .4)) for q in 'LR']
    shift(T, off); at = {b: v + off for b, v in at.items()}; tips = {b: v + off for b, v in tips.items()}; bones(T, at, kin, tips, 'lair_mire'); P_ = lambda *q: tuple(p(*q) + off)
    T.r['points'] = {'head': ('head', P_(0, .06, .06)), 'chest': ('chest', tuple(M(0, 1.36, .16) + off)), 'mouth': ('jaw', P_(0, -.066, .09)), 'lamp': ('hut', P_(.03, .30, .22)), 'smoke': ('hut', tuple(p(0, .128, -.012) + off + V3(.52, 2.35, -.20))), **{'hand' + q: ('hand' + q, tuple(a0['hand' + q] + off + unit(a0['hand' + q] - a0['fore' + q]) * .3)) for q in 'LR'}}
    return T


# ------------------------------------------------------------------------------------------------ the bride who locked herself in
def along(names, L, P, V):
    """Weights for something long: V lies along the points P, whose joints are the bones L (one for each point)."""
    P = np.array(P, float); best = np.full(len(V), 1e9); s = np.zeros(len(V))
    for i in range(len(P) - 1): l = P[i + 1] - P[i]; w = np.clip(((V - P[i]) @ l) / (l @ l), 0, 1); r = np.linalg.norm(V - P[i] - w[:, None] * l, axis=1); z = r < best - 1e-9; best[z] = r[z]; s[z] = i + w[z]
    i = np.clip(np.floor(s + .5).astype(int), 0, len(L) - 1); f = s + .5 - i; W = np.zeros((len(V), len(names))); lo = np.clip(i - 1, 0, len(L) - 1); t = sst(.0, 1., np.clip(f, 0, 1)); a = np.array([names.index(b) for b in L]); W[np.arange(len(V)), a[lo]] += 1 - t; W[np.arange(len(V)), a[i]] += t; return W
def hoops(T, bone, y0=.10, y1=2.45, r0=1.72, r1=.50, n=6, staves=12, w=.030):
    """A crinoline of gaol iron: hoops, staves with a rivet where they cross, a little door in front, and in the door a lock."""
    g = T.g; R = lambda t: r0 + (r1 - r0) * t ** 1.45; Y = lambda t: y0 + (y1 - y0) * t
    for i in range(n): t = i / (n - 1); T.add(put(tube([(math.sin(a) * R(t), Y(t), math.cos(a) * R(t)) for a in np.linspace(0, TAU, 27)], w * (1.35 if i in (0, n - 1) else 1), 6, cap=False)), 'gaol', bone=bone)
    for k in range(staves):
        a = (k + .5) * TAU / staves; P = [(math.sin(a) * (R(t) + .012), Y(t), math.cos(a) * (R(t) + .012)) for t in np.linspace(0, 1, 9)]; T.add(tube(P, w * .9, 5, flat=.55), 'gaol', bone=bone); [T.add(put(lump((.036, .036, .024), g, (0, 0, 0), 0, 1), (math.sin(a) * (R(t) + .040), Y(t), math.cos(a) * (R(t) + .040)), (0, math.degrees(a), 0)), 'rivet', bone=bone) for t in np.linspace(0, 1, n)]
    a = .5 * TAU / staves; t0, t1 = .22, .58; f = lambda u, t: V3(math.sin(u * a) * (R(t) + .05), Y(t), math.cos(u * a) * (R(t) + .05)); [T.add(tube([f(-.84, t), f(.84, t)], w, 5), 'gaol', bone=bone) for t in (t0, t1)]; [T.add(tube([f(u, t0), f(u, t1)], w, 5), 'gaol', bone=bone) for u in (-.84, .84)]; c = f(0, .40); T.add(beam(c - V3(.13, 0, 0), c + V3(.13, 0, 0), .30, .055, g, .0, .004, up=(0, 0, 1)), 'gaol', bone=bone); T.add(put(lathe([(.050, 0), (.052, .02), (.03, .03)], 10), c + V3(0, .02, .03), (90, 0, 0)), 'brassy', bone=bone); T.add(put(lump((.016, .034, .010), g, (0, 0, 0), 0, 1), c + V3(0, .0, .058)), 'pit', bone=bone)
def key(T, p, d, u, l, stuff, bone):
    """A key as gaolers have them: a bow, a stem with a collar, a bit with two notches. p the end of the bow, d along it, u the way the bit looks."""
    d, u = unit(d), unit(u - unit(d) * (np.asarray(u) @ unit(d))); p = V3(*p); s = np.cross(d, u); r = l * .16; c = p + d * r; T.add(tube([c + (d * math.cos(a) + u * math.sin(a)) * r * (1 + .15 * math.cos(3 * a)) for a in np.linspace(0, TAU, 13)], l * .034, 5, cap=False), stuff, bone=bone); T.add(tube([p + d * r * 1.9, p + d * l], l * .034, 6), stuff, bone=bone); T.add(tube([p + d * r * 2.05, p + d * r * 2.3], l * .06, 7), stuff, bone=bone)
    for a, b, h in ((.76, .84, .20), (.86, .90, .13), (.92, .99, .22)): q = np.array([p + d * l * x + u * y * l + s * z * l * .022 for x in (a, b) for y in (.02, h) for z in (-1, 1)]); T.add((q, np.array([(0, 1, 3), (0, 3, 2), (4, 7, 5), (4, 6, 7), (0, 4, 5), (0, 5, 1), (2, 3, 7), (2, 7, 6), (1, 5, 7), (1, 7, 3), (0, 2, 6), (0, 6, 4)]), None), stuff, bone=bone)
IRON = dict(gaol=('P2:heavy_rust', (.300, .300, .305), .9, .75, .12), rivet=(None, (.46, .47, .47), 1, .55, .2), brassy=(None, (.50, .38, .17), 1, .45, .7), pit=(None, (.02, .018, .02), 1, 1.))


@make
def lair_bride():
    """The Bride of the Sealed Gaol. She has the key between her teeth, which is why she says so little."""
    K = 2.62; T = Thing('lair_bride', 412, body=1, sat=.78, cloud=.05, light=1.06, grit=.35, blood=.10, land=('dust', .05), height=5.6, scale=1.5, sheet=2048); g = T.g; F_ = dict(IRON)
    dye(T, **IRON, skin=('OWN:skin', (.600, .520, .480), 1.2, .66), lids=('OWN:skin', (.470, .370, .360), 1.2, .6), gown=('OWN:linen', (.330, .300, .305), .7, .88, 0, .35), skirt=('OWN:linen', (.560, .525, .520), .9, .88, 0, .35), sleeve=('OWN:linen', (.660, .620, .610), 1.1, .86, 0, .30), inside=(None, (.085, .070, .085), 1, .97), veil=('OWN:linen', (.700, .605, .690), .9, .90, 0, .14), lace=('P2:thorn_brocade', (.640, .560, .620), .45, .9), strap=('OWN:leather', (.200, .130, .095), .6, .7), whites=(None, (.66, .60, .50), 1, .16), hair=('OWN:plait', (.420, .400, .390), .5, .85), tooth_=(None, (.60, .54, .40), 1, .4), silver=(None, (.54, .54, .56), 1, .30, .9), rose=(None, (.72, .66, .66), 1, .85))
    a0 = joints(1.90 * K, .90, 1.04, 1., 1.02, .0, 1.22, .02); HK = 1.24
    def lean(C, q):
        p, k, _ = q.head; C.cap(q(0, 1.46, -.01), q(0, 1.62, .0), .044 * K, .038 * K, .03 * K, bone='neck'); [C.egg(p(s * .050, -.030, .056), np.array((.016, .014, .016)) * k, None, .012 * k, 1, 'head') for s in (-1, 1)]
    M = man(T, a0, .90, .92, .40, .8, tris=4600, stuff='skin', head=dict(mouth=.42, nose=.95, eyes=.4, gaunt=.8, brow=.8, jaw=.92, ears=(0, 0), k=K * HK, up=.070, ahead=.020), hands=None, feet=None, arms='', legs='', cell=.0125, seed=3, neck=1., rough=1.5, extra=lean); p, hk, mo = M.head; ib = len(T.P); teeth(T, p, hk, .42, n=8, stuff='tooth_', gone_=0., long=1.15)
    at = {b: a0[b] for b in ('hips', 'spine', 'chest', 'neck', 'head')}; kin = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck'); tips = {}
    def bone(n, k, p_, tip=None): at[n] = V3(*p_); kin[n] = k; tips.update({n: V3(*tip)} if tip is not None else {})
    bone('jaw', 'head', p(0, -.030, .010), p(0, -.095, .078)); tips['head'] = p(0, .10, 0); bone('key', 'head', p(0, -.066, .092), p(.05, -.066, .092))
    for q, s in (('L', 1), ('R', -1)): c = p(s * .030, -.003, .066); bone('eye' + q, 'head', c, p(s * .030, -.003, .085)); bone('lid' + q, 'head', c, p(s * .030, .012, .078))
    SL = {}
    for q, s in (('L', 1), ('R', -1)):
        S = [a0['arm' + q], a0['fore' + q], a0['hand' + q]]; d = unit(V3(s * .22, -1, .10)); S += [S[2] + d * .66 * i for i in (1, 2, 3, 4)]; B = ['arm' + q, 'fore' + q] + [f'slv{i}{q}' for i in (1, 2, 3, 4)]; [bone(b, 'chest' if not i else B[i - 1], S[i], S[i + 1] if i == 5 else None) for i, b in enumerate(B)]; SL[q] = (S, B)
    hy = a0['hips'][1]; bone('skA', 'hips', (0, hy * .92, 0)); bone('skB', 'skA', (0, hy * .48, 0), (0, .05, .1)); bone('cage', 'hips', (0, hy * .98, 0), (0, .1, 0)); cr = p(0, .112, -.018)
    bone('vf1', 'head', p(0, .100, .045)); bone('vf2', 'vf1', p(0, -.02, .125)); bone('vf3', 'vf2', p(0, -.16, .150), p(0, -.30, .17)); VB = [p(0, .09, -.05), p(0, -.05, -.125), V3(0, 3.20, -.62), V3(0, 1.70, -.86), V3(0, .30, -1.10)]; [bone(f'vb{i + 1}', 'head' if not i else f'vb{i}', VB[i], VB[i + 1] if i == 3 else None) for i in range(4)]
    names = bones(T, at, kin, tips, 'lair_bride'); mine(T, names); jawed(T, names, p, hk, T.P[:1], .42); N_ = names.index
    eyes(T, p, hk, 'whites', 'lids', r=.0150, iris=(.20, .27, .34), shut=22)
    key(T, p(-.070, -.0655, .094), (1, 0, .0), (0, -1, .35), .150 * hk, 'silver', 'key')
    # hair, put up, and the keys of all who meant to let her out
    C = Clay(.014); C.on('head'); e = lambda q, r, k_=.012: C.egg(p(*q), np.array(r) * hk, None, k_ * hk, 1, 'head'); e((0, .040, -.030), (.080, .078, .090)); e((0, -.02, -.055), (.072, .070, .062)); e((0, .035, -.115), (.046, .046, .040)); [C.path([p(s * .010, .100, .040), p(s * .055, .060, .052), p(s * .076, .000, .022), p(s * .060, -.040, -.030)], np.array([.012, .018, .017, .012]) * hk, .008 * hk, bone='head') for s in (-1, 1)]; V, F, N = C.skin(lambda V, N: .012 * np.sin(np.arctan2(V[:, 0], V[:, 2] - cr[2]) * 34 + V[:, 1] * 9) + .004 * nz(V, 30, 2)); v, f = fewer(V, F, 900); T.add((v, f, None), 'hair', bone='head', fine=(V, N))
    ring(T, p(0, .088, -.022), .074 * hk, .0075 * hk, 'gaol', 'head', 22, 6, .02)
    for i in range(9): a = (i + .5) * TAU / 9; o = V3(math.sin(a), 0, math.cos(a)); b = p(0, .088, -.022) + o * .076 * hk; l = (.150, .118, .135)[i % 3] * hk; key(T, b + UP * l + o * .05 * hk, -unit(UP + o * .30), o * .2 + V3(math.cos(a), 0, -math.sin(a)), l, 'gaol' if i % 3 else 'brassy', 'head')
    # the gown: narrow, buttoned up to the chin with rivets, a train of folds
    full = lambda C, q: [C.path([q(0, 1.50, .0), q(0, 1.40, .004), q(0, 1.24, .004), q(0, 1.10, .004), q(0, .97, .0)], np.array([.080, .128, .108, .086, .125]) * K, .05 * K, bone='chest', flat=((0, 0, 1), .80))] + [C.egg(q(s * .060, 1.385, .072), np.array((.058, .055, .040)) * K, None, .03 * K, 1, 'chest') for s in (-1, 1)] + [C.path([q(0, 1.50, -.004), q(0, 1.60, .010)], np.array([.064, .056]) * K, .015 * K, bone='neck')]
    garb(T, a0, 'gown', trunk=(.012, .0, .020), wide=.92, deep=.95, folds=.012, cell=.015, tris=2400, seed=12, soft=.05, extra=full, hollow=.05 * K); gi = len(T.P) - 1; gv, gf = T.P[gi]['V'], T.P[gi]['F']; gW = np.zeros((len(gv), len(names))); [gW.__setitem__((slice(None), N_(b)), T.P[gi]['W'][:, list(IN.TREE).index(b)]) for b in ('hips', 'spine', 'chest', 'neck', 'head')]; gW /= gW.sum(1, keepdims=True); T.P[gi]['W'] = gW; ask = on(gv, gf)
    [T.add(put(lump((.034, .034, .022), g, (0, 0, 0), 0, 1), ask(M(0, y, .35))[0] + V3(0, 0, .010)), 'rivet', bone='chest' if y > 1.2 else 'spine') for y in np.linspace(1.03, 1.56, 13)]
    for y, w in ((1.02, .13), (1.12, .12), (1.22, .13)): c = M(0, y, 0); P = [V3(c[0] + math.sin(a) * 1.2, c[1], c[2] + math.cos(a) * 1.2) for a in np.linspace(0, TAU, 25)]; Q = [np.array(ask.tree.ray_cast(Vector(q), Vector(unit(c - q)))[0] or q) for q in P]; Q[-1] = Q[0]; T.add(tube([q + unit((q - c) * [1, 0, 1]) * .012 for q in Q], .034, 6, cap=False, flat=2.4), 'strap', bone='spine'); T.add(beam(Q[0] + V3(-.07, 0, .035), Q[0] + V3(.07, 0, .035), .15, .03, g, 0, .002, up=(0, 0, 1)), 'brassy', bone='spine')
    nu, nv = 40, 11; V, U = [], []
    for j in range(nv + 1):
        t = j / nv; y = hy * 1.0 - (hy - .04) * t; r = .40 + .62 * t ** 1.3
        for i in range(nu + 1): a = i / nu * TAU; w = 1 + (.03 + .13 * t) * math.sin(a * 11 + .8 * math.sin(a * 2 + 1)) * min(1, t * 3); back = max(0, -math.cos(a)); V.append((math.sin(a) * r * w, y - (.0 if t < 1 else .02 * g.random()), math.cos(a) * r * w * (.86 + .14 * t) - back * .55 * t ** 3)); U.append((a * .9, t * hy))
    V = np.array(V); F = grid(None, nu, nv); n = normals(V, F); F = F if (n * (V * [1, 0, 1])).sum() > 0 else F[:, ::-1]; W = along(names, ['hips', 'skA', 'skB'], [(0, hy, 0), (0, hy * .92, 0), (0, hy * .48, 0), (0, 0, 0)][:3] + [(0, 0, 0)], V * [0, 1, 0]); T.add((V, F, np.array(U)), 'skirt', bone='*', W=W); T.add((V * [.97, 1, .97], F[:, ::-1], np.array(U)), 'inside', bone='*', W=W)
    ring_ = [i + nv * (nu + 1) for i in range(nu + 1)]; T.add(tube(V[ring_] + V3(0, .05, 0), .045, 5, cap=False, flat=.5), 'lace', bone='skB')
    # the sleeves of a jacket that was made to hold somebody, ironed; at each end a strap and a manacle
    for q in 'LR':
        S, B = SL[q]; s = 1 if q == 'L' else -1; P = spline(S, 7); L = np.linspace(0, 1, len(P)); P = [P[0] + V3(-s * .20, -.03, 0)] + list(P); L = np.linspace(0, 1, len(P)); R = np.interp(L, [0, .04, .10, .20, .30, .335, .37, .46, .54, .62, .655, .69, .80, .92, 1], [.13, .24, .275, .235, .170, .125, .175, .235, .225, .185, .140, .195, .265, .285, .30]); sh = lambda a, i: 1 + (.05 + .09 * L[i]) * math.sin(a * 6 + i * .12) + .055 * math.sin(a * 13 + 1) * max(0, 1 - abs(L[i] - .06) / .10) + .045 * math.sin(i * 2.3 + a * 2); m = tube(P, R, 18, False, .05, None, sh); T.add(m, 'sleeve', bone='*', W=along(names, B, S, m[0])); m2 = tube(P[-9:], R[-9:] * .93, 14, False, .05, None, lambda a, i: sh(a, i + len(P) - 9)); T.add((m2[0], m2[1][:, ::-1], None), 'inside', bone='*', W=along(names, B, S, m2[0]))
        d = unit(S[-1] - S[-2]); X = S[-1] - d * .12; R_ = towards(UP, d); ring(T, X, .30, .042, 'gaol', 'slv4' + q, 16, 6, .02, R=R_); ring(T, X - d * .14, .30, .020, 'gaol', 'slv4' + q, 16, 5, .02, R=R_); [T.add(put(lump(.036, g, (0, 0, 0), 0, 1), X + R_ @ V3(math.sin(a) * .335, 0, math.cos(a) * .335)), 'rivet', bone='slv4' + q) for a in np.arange(8) * TAU / 8]
        for i in range(3): c = X + R_ @ V3(.33, 0, 0) + d * (.05 + .13 * i) + V3(.02 * (i % 2), 0, 0); T.add(put(tube([(math.sin(a) * .05, math.cos(a) * .085, 0) for a in np.linspace(0, TAU, 9)], .017, 5, cap=False), c, (0, 90 * (i % 2) + 20, 0)), 'gaol', bone='slv4' + q)
        for t in (.335, .655): i = int(round(t * (len(P) - 1))); u = unit(P[i + 1] - P[i]); T.coil(P[i], u, R[i] * 1.12, 1.1, .030, bone=B[1] if t < .5 else 'slv2' + q, stuff='strap', flat=.5, n=14)
    # the veil. In front it hangs from two hinges, and can be turned back; behind it goes down to the floor and some way along it
    def sheet_(rows, nu, half, stuff, B, J, seed, out, amp, edge):
        V, U = [], []; rows = spline(rows, 3); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(rows, axis=0), axis=1))]; L /= L[-1]; m = len(rows) - 1
        for j, c in enumerate(rows):
            for i in range(nu + 1): x = i / nu * 2 - 1; t = L[j]; w, dp = half(t); f = amp * t ** .7 * math.sin(x * (24 if out > 0 else 13) + seed + .7 * math.sin(t * 5)); a = x * 1.45; V.append(c + V3(math.sin(a) * w, 0, out * (math.cos(a) - 1) * dp + f * out) + V3(math.sin(a) * f * .5, 0, 0)); U.append((x * w, t * 3)); V[-1][1] += (.05 + .10 * abs(math.sin(i * 2.4 + 1)) ** 3 + .05 * g.random()) if out > 0 and j == m else 0
        V = np.array(V); F = grid(None, nu, m); n = normals(V, F); F = F if (n[:, 2] * out).sum() > 0 else F[:, ::-1]; W = along(names, B, J, np.repeat(rows, nu + 1, 0)); u = np.array(U); T.add((V, F, u), stuff, bone='*', W=W); T.add((V - V3(0, 0, out) * .012, F[:, ::-1], u), stuff, bone='*', W=W)
        if edge: e = [m * (nu + 1) + i for i in range(nu + 1)]; T.add(tube(V[e], .030, 5, flat=.5), 'lace', bone=B[-1])
        return V
    fr = [p(0, .100, .010), p(0, .096, .060), p(0, .052, .097), p(0, .012, .101), p(0, -.030, .121), p(0, -.052, .112), p(0, -.070, .110), p(0, -.100, .104), p(0, -.150, .108), p(0, -.210, .118), p(0, -.290, .124)]; sheet_(fr, 30, lambda t: (.094 * hk * (1 + .22 * t), .150 * hk * (1 - .25 * t)), 'veil', ['vf1', 'vf2', 'vf3'], [at['vf1'], at['vf2'], at['vf3'], tips['vf3']], 1., 1, .034, False)
    bk = [p(0, .101, .020), p(0, .104, -.03), p(0, .06, -.115), p(0, -.05, -.140), V3(0, 3.30, -.60), V3(0, 2.40, -.74), V3(0, 1.40, -.92), V3(0, .55, -1.12), V3(0, .05, -1.55), V3(0, .035, -2.35)]; sheet_(bk, 20, lambda t: ((.092 * hk + .72 * sst(.12, .8, t)), .12 * hk + .20 * t), 'veil', ['vb1', 'vb2', 'vb3', 'vb4'], [at['vb1'], at['vb2'], at['vb3'], at['vb4'], tips['vb4']], 3., -1, .065, True)
    for i in range(7): a = (i - 3) * .42; c = p(0, .092, -.018) + V3(math.sin(a), 0, math.cos(a)) * .088 * hk; [T.add(put(lump((.042, .020, .026), g, (.03, 0, 0), .2, 1), c, (g.uniform(-30, 30), 72 * j + 10 * i, 25)), 'rose', bone='head') for j in range(5)]
    hoops(T, 'cage'); T.spot(p(0, -.074, .085), .020 * hk, (.36, .12, .13), .45, .5); [T.spot(p(s * .030, -.014, .080), .022 * hk, (.30, .20, .24), .55, .6) for s in (-1, 1)]; T.spot((0, .05, 0), 1.0, (.26, .24, .25), .35, .9)
    T.r['points'] = {'head': ('head', tuple(p(0, .03, .06))), 'chest': ('chest', tuple(M(0, 1.36, .12))), 'mouth': ('key', tuple(p(0, -.066, .10))), 'handL': ('slv4L', tuple(SL['L'][0][-1])), 'handR': ('slv4R', tuple(SL['R'][0][-1]))}; return T


@make
def lair_bride_cage():
    """What she steps out of. It was made to keep suitors at arm's length, and has room for one who only wants to stand behind bars for a moment."""
    T = Thing('lair_bride_cage', 413, sat=.8, light=1.05, two=1, out=512); dye(T, **IRON); hoops(T, None, y0=.045, y1=2.62, r0=1.95, r1=.62, n=6, staves=12, w=.034); return T


# ------------------------------------------------------------------------------------------------ the wall with legs, in which the Pyms kept house
LACQUER = dict(shell=('OWN:leather', (.150, .070, .060), .5, .40), shell2=('OWN:leather', (.098, .048, .045), .5, .42), belly=('OWN:skin', (.360, .245, .160), .5, .55), joint=(None, (.265, .205, .105), 1, .6), leg_=('OWN:leather', (.125, .062, .045), .45, .42), tip=(None, (.075, .035, .032), 1, .28), venom=(None, (.62, .80, .16), 1, .25, 0, 0, .40))
def plate(T, c, d, u, w, h, l, stuff, bone, n=18, m=7, ridge=.035, low=.45, flare=.12, seed=0):
    """One ring of an insect: arched above, flatter below, its hind edge standing over the next. c its middle, d along, u its back."""
    d = unit(d); u = unit(u - d * (np.asarray(u) @ d)); s = np.cross(u, d); V, U = [], []; prof = [(-.50, .60), (-.46, .84), (-.30, .97), (.0, 1.0), (.30, 1.0 + flare * .5), (.47, 1.0 + flare), (.50, .90)][:m]
    for t, k in prof:
        for i in range(n + 1): a = i / n * TAU; x, y = math.cos(a), math.sin(a); e = 1 + (ridge * math.cos(a * 9) * (y > .05) if abs(t) < .46 else 0); x, y = math.copysign(abs(x) ** .72, x) * k * e, math.copysign(abs(y) ** .85, y) * k * e; y = y if y > 0 else y * low; V.append(V3(*c) + d * t * l + s * x * w + u * y * h); U.append((a * w, t * l))
    o = len(V); V += [V3(*c) - d * l * .5, V3(*c) + d * l * .48]; U += [(0, 0), (0, l)]; F = grid(None, n, len(prof) - 1); e = (len(prof) - 1) * (n + 1); F = np.vstack([F, [(o, i + 1, i) for i in range(n)], [(o + 1, e + i, e + i + 1) for i in range(n)]]); V = np.array(V); N = normals(V, F); F = F if ((V - V3(*c)) * N).sum() > 0 else F[:, ::-1]; return T.add((V, F, np.array(U)), stuff, bone=bone)
def shank(T, P, r, bone, knee, hot='joint'):
    """A leg of his: two lacquered lengths with a green joint, and a black claw. P: hip, knee, tip."""
    a, b, c = (V3(*p) for p in P); m = (a + b) / 2 + (b - a) @ np.array([[0, 0, 0], [0, 0, 0], [0, 0, 0]]) + UP * .06; T.add(tube(spline([a, m, b], 3), [r * .72, r * 1.05, r * 1.12, r * 1.05, r * .92, r * .80, r * .62], 7), 'leg_', bone=bone); T.add(lump(r * .92, T.g, b, 0, 1), hot, bone=knee); q = b + (c - b) * .62 + UP * r * .6; S = spline([b, b + (c - b) * .3 + UP * r * .8, q, c], 3); T.add(tube(S[:7], np.linspace(r * .80, r * .50, 7), 7), 'leg_', bone=knee); T.add(tube(S[6:], np.linspace(r * .50, r * .07, len(S) - 6), 6), 'tip', bone=knee); [T.add(tube([b + (c - b) * t, b + (c - b) * t + unit(np.cross(c - b, [0, 0, 1.])) * r * 1.7 + (c - b) * .05], [r * .16, r * .02], 4), 'tip', bone=knee) for t in (.2, .34, .48)]


@make
def lair_legs():
    """The Hundred-Legged King, as much of him as looks round the corner. Somebody has hung curtains in his mouth, and there is a light on."""
    T = Thing('lair_legs', 640, body=1, sat=.92, cloud=.06, light=1.05, grit=.45, blood=.12, land=('dust', .06), height=4.9, scale=1.5, sheet=2048); g = T.g
    dye(T, **LACQUER, gingham=('OWN:linen', (.330, .400, .455), .5, .9), hem=(None, (.50, .46, .36), 1, .9), eye2=(None, (.24, .27, .08), 1, .25), wetskin=('OWN:skin', (.050, .022, .026), .6, .22), brassy=(None, (.55, .40, .16), 1, .4, .7), lamplight=(None, (1., .60, .20), 1, .6, 0, 0, 1.2), throat=('OWN:skin', (.330, .130, .085), .6, .5), rope_=(None, (.45, .34, .20), 1, .9))
    S = [V3(0, .62, -3.05), V3(0, .80, -2.15), V3(0, 1.12, -1.32), V3(0, 1.70, -.66), V3(0, 2.46, -.28), V3(0, 3.24, -.12), V3(0, 3.92, .02)]; n = len(S); f = unit(V3(0, -.26, 1)); hu = unit(UP - f * (UP @ f)); H = V3(0, 4.22, .22); hd = lambda x, y, z: H + V3(1, 0, 0) * x + hu * y + f * z
    at, kin, tips = {}, {}, {}
    def bone(b, k, p, tip=None): at[b] = V3(*p); kin[b] = k; tips.update({b: V3(*tip)} if tip is not None else {})
    for i, p in enumerate(S): bone(f'seg{i}', f'seg{i - 1}' if i else None, p)
    bone('head', f'seg{n - 1}', H - f * .25, hd(0, 0, .8)); D = [unit(S[min(i + 1, n - 1)] - S[max(i - 1, 0)]) for i in range(n)]; BK = [unit(np.cross(D[i], V3(1, 0, 0)) * -1) for i in range(n)]; BK = [b if (b[1] > 0 or b[2] < 0) else -b for b in BK]
    for q, s in (('L', 1), ('R', -1)):
        bone('fang' + q, f'seg{n - 1}', S[-1] + V3(s * .62, -.10, .12)); bone('fan2' + q, 'fang' + q, S[-1] + V3(s * 1.12, -.55, .70), S[-1] + V3(s * .22, -.98, 1.42)); bone('cur' + q, 'head', hd(s * .40, .22, .80), hd(s * .30, -.25, .84)); A = [hd(s * .42, .36, .55), hd(s * 1.05, .95, .95), hd(s * 1.85, 1.05, .60), hd(s * 2.6, .55, .0), hd(s * 3.1, -.35, -.35)]; [bone(f'ant{i + 1}{q}', 'head' if not i else f'ant{i}{q}', A[i], A[i + 1] if i == 3 else None) for i in range(4)]
        for i in range(n - 1): w = 1.02 - .02 * i; r = i / (n - 2); a = S[i] - BK[i] * .10 + V3(s * w * .80, 0, 0); k = a + V3(s * (.78 - .1 * r), .58 - .30 * r, .10 + .42 * r); c = V3(a[0] + s * (1.05 - .55 * r), max(.02, a[1] - 1.3 + .0 * r), a[2] + .15 + 1.10 * r) if a[1] > 1.35 else V3(a[0] + s * 1.10, .02, a[2] + .30); bone(f'leg{i}{q}', f'seg{i}', a); bone(f'kne{i}{q}', f'leg{i}{q}', k, c)
    names = bones(T, at, kin, tips, 'lair_legs')
    for i in range(n):
        w = 1.06 - .03 * i; L = 1.16 if i < n - 1 else .86; c = S[i] + D[i] * .10; plate(T, c, D[i], BK[i], w, .50 - .01 * i, L, 'shell' if i % 2 else 'shell2', f'seg{i}'); plate(T, c - BK[i] * .20, D[i], -BK[i], w * .74, .22, L * .86, 'belly', f'seg{i}', n=12, ridge=0, flare=0, low=.2); [T.add(lump((.055, .055, .055), g, c + V3(s * w * .93, 0, 0) - BK[i] * .02 + D[i] * .12, 0, 1), 'joint', bone=f'seg{i}') for s in (-1, 1)]; i and T.add(tube([S[i - 1] + D[i - 1] * .2, (S[i - 1] + S[i]) / 2 + BK[i] * .02, S[i]], w * .60, 10, flat=.62), 'wetskin', bone=f'seg{i}')
        for s in (-1, 1): p0 = c + V3(s * w * .98, 0, 0) - D[i] * .32; T.add(tube([p0, p0 + V3(s * .20, 0, 0) - D[i] * .16 + BK[i] * .04], [.10, .01], 5), 'tip', bone=f'seg{i}')
        if i < n - 1:
            for q, s in (('L', 1), ('R', -1)): shank(T, (at[f'leg{i}{q}'], at[f'kne{i}{q}'], tips[f'kne{i}{q}']), .125 - .006 * i, f'leg{i}{q}', f'kne{i}{q}')
    # the head: a lid of lacquer over a doorway
    R = np.array([V3(1, 0, 0), hu, f]); C = Clay(.018); C.on('head'); e = lambda p_, r, k_=.06, op=1: C.egg(hd(*p_), r, R, k_, op, 'head'); e((0, .06, .10), (.94, .44, .74), .05); e((0, .20, .30), (.82, .34, .62), .10); e((0, -.16, .30), (.74, .34, .56), .10); [e((s * .60, .02, .38), (.34, .34, .40), .10) for s in (-1, 1)]; [C.path([hd(s * .10, .52, .30), hd(s * .40, .50, .62), hd(s * .72, .26, .74)], [.05, .075, .05], .05, bone='head') for s in (-1, 1)]; C.path([hd(0, .54, -.4), hd(0, .57, .1), hd(0, .47, .66)], [.05, .06, .04], .05, bone='head'); C.path([hd(math.sin(a) * .47, -.02 + math.cos(a) * .36, .80 - .10 * abs(math.sin(a))) for a in np.linspace(0, TAU, 17)], .065, .05, n=1, bone='head'); e((0, -.02, .95), (.40, .30, .62), .03, -1)
    V, F, N = C.skin(lambda V, N: .012 * nz(V, 3, 3) + .004 * nz(V, 14, 4)); v, fa = fewer(V, F, 3000); T.add((v, fa, None), 'shell', bone='head', fine=(V, N)); T.P[-1]['full'] = (V, F)
    m = lathe([(.40, 0), (.36, -.25), (.24, -.5), (.02, -.62)], 14); v = m[0] @ np.array([[1, 0, 0], [0, 0, 1], [0, 1, 0]]); v = np.array([hd(x, -.02 + y * .78, .74 + z) for x, y, z in v]); fl = m[1]; k = normals(v, fl); fl = fl if ((hd(0, 0, .6) - v) * k).sum() > 0 else fl[:, ::-1]; T.add((v, fl, None), 'throat', bone='head'); T.add(lump((.13, .17, .13), g, hd(.02, -.10, .36), .02, 2), 'lamplight', bone='head'); T.add(put(lathe([(.02, .16), (.11, .15), (.13, .10)], 9), hd(.02, .0, .36)), 'brassy', bone='head')
    T.add(tube([hd(-.54, .31, .90), hd(0, .33, .97), hd(.54, .31, .90)], .022, 6), 'brassy', bone='head'); [T.add(lump(.040, g, hd(s * .55, .31, .90), 0, 1), 'brassy', bone='head') for s in (-1, 1)]
    for q, s in (('L', 1), ('R', -1)):                                      # two curtains, drawn back as far as a parting; each has a band about it
        V, U = [], []
        for j in range(9):
            t = j / 8
            for i in range(11): x = i / 10; inn = .05 + .17 * math.sin(min(1, t / .62) * 1.57) ** 2 * (1 if t < .62 else 1 - .45 * (t - .62) / .38); X = s * (inn + (.47 - inn) * x); V.append(hd(X, .30 - .66 * t, .93 - .05 * abs(X) + .035 * math.sin(x * 17 + t * 2))); U.append((x * .5, t * .66))
        V = np.array(V); Fc = grid(None, 10, 8); k = normals(V, Fc); Fc = Fc if (k @ f).sum() > 0 else Fc[:, ::-1]; T.add(backed(V, Fc, np.array(U)), 'gingham', bone='cur' + q); T.add(tube(V[-11:], .018, 4, flat=.6), 'hem', bone='cur' + q); T.add(tube([V[5 * 11 + i] + f * .02 for i in range(11)], .024, 5, flat=.5), 'hem', bone='cur' + q); [T.add(put(tube([(math.sin(a) * .036, math.cos(a) * .036, 0) for a in np.linspace(0, TAU, 8)], .009, 4, cap=False), hd(s * x, .31, .935)), 'brassy', bone='cur' + q) for x in (.10, .22, .34, .45)]
        for (x, y, z), r in (((.60, .30, .66), .125), ((.80, .12, .50), .105), ((.76, .36, .40), .085), ((.90, .20, .22), .075)): T.add(lump(r * (1.12 if r > .12 else .8), g, hd(s * x, y, z), 0, 2), 'venom' if r > .12 else 'eye2', bone='head'); T.spot(hd(s * (x + r * .55), y + r * .3, z + r * .7), r * .34, (.02, .03, .01), 1., .1)
        A = spline([at[f'ant{i + 1}{q}'] for i in range(4)] + [tips['ant4' + q]], 5); m = tube(A, np.linspace(.060, .012, len(A)), 6, shape=lambda a, i: 1 + .22 * (i % 2)); T.add(m, 'leg_', bone='*', W=along(names, [f'ant{i + 1}{q}' for i in range(4)], [at[f'ant{i + 1}{q}'] for i in range(4)] + [tips['ant4' + q]], m[0]))
        a, b, c = at['fang' + q], at['fan2' + q], tips['fan2' + q]; T.add(tube(spline([a - V3(s * .25, 0, .1), a + V3(s * .35, -.10, .22), b], 4), [.24, .27, .30, .31, .30, .28, .25, .22, .19], 9), 'shell', bone='fang' + q); T.add(lump(.20, g, b, 0, 2), 'joint', bone='fan2' + q); Q = spline([b, b + V3(-s * .02, -.34, .42), c + V3(s * .34, .10, -.12), c], 5); T.add(tube(Q, np.interp(np.linspace(0, 1, len(Q)), [0, .5, .85, 1], [.20, .165, .075, .012]), 9), 'tip', bone='fan2' + q); T.add(lump((.05, .09, .05), g, c + V3(0, -.04, .01), 0, 1), 'tip', bone='fan2' + q)
        for j in range(3): a_ = V3(s * (.18 + .10 * j), -.44 - .02 * j, .70 - .06 * j); T.add(tube(spline([hd(*a_), hd(a_[0] * 1.05, a_[1] - .16, a_[2] + .12), hd(a_[0] * .7, a_[1] - .26, a_[2] + .22)], 3), [.055, .06, .06, .05, .04, .02, .008], 6), 'leg_', bone='head')
    # by the door hangs the bell
    T.rope([hd(.66, .02, .80), hd(.67, -.16, .84), hd(.66, -.40, .84)], .013, bone='head', stuff='rope_'); T.add(put(lathe([(.012, .13), (.035, .12), (.05, .06), (.075, .0), (.06, .0), (.03, .05)], 10), hd(.66, -.54, .84)), 'brassy', bone='head'); T.add(lump(.018, g, hd(.66, -.555, .84), 0, 1), 'tip', bone='head')
    T.r['points'] = {'head': ('head', tuple(hd(0, .1, .3))), 'chest': (f'seg{n - 2}', tuple(S[-2] + V3(0, 0, .35))), 'mouth': ('head', tuple(hd(0, -.02, .9))), 'handL': ('fan2L', tuple(tips['fan2L'])), 'handR': ('fan2R', tuple(tips['fan2R'])), 'lamp': ('head', tuple(hd(0, -.05, 1.0)))}; return T


@make
def lair_legs_ring():
    """One ring of the rest of him, seen from inside the house he lies round. Its back is to the rock; along z he goes on."""
    T = Thing('lair_legs_ring', 641, sat=.92, light=1.05, two=2, out=512, blood=.1); g = T.g; dye(T, **LACQUER, wetskin=('OWN:skin', (.050, .022, .026), .6, .22)); plate(T, (0, 1.30, 0), (0, 0, 1), (-.80, .60, 0), 1.42, .74, 2.05, 'shell', None, n=20, ridge=.03, flare=.09, low=.6); plate(T, (.34, 1.02, 0), (0, 0, 1), (.80, -.60, 0), .98, .34, 2.00, 'belly', None, n=14, ridge=0, flare=0, low=.2); T.add(tube([(.10, 1.15, -1.3), (.10, 1.15, 1.3)], .80, 12, flat=.8), 'wetskin'); T.add(lump(.085, g, (.95, 1.62, .1), 0, 1), 'joint'); T.add(lump(.085, g, (-.25, .20, .1), 0, 1), 'joint'); T.add(tube([(.98, 1.80, .40), (1.10, 1.96, .62), (1.18, 2.00, .90)], [.13, .08, .01], 6), 'tip'); return T


@make
def lair_legs_leg():
    """One of the hundred, by itself: it stands at nought and reaches ahead (z) and down."""
    T = Thing('lair_legs_leg', 642, sat=.92, light=1.05, two=2, out=256); g = T.g; dye(T, **LACQUER); shank(T, ((0, 0, 0), (0, .62, .95), (0, -1.38, 1.75)), .135, None, None); return T


# ------------------------------------------------------------------------------------------------ the general, in bed
KRAG = dict(ticking=('OWN:linen', (.500, .445, .370), 3.2, .92, 0, .35), stripe=('OWN:linen', (.200, .235, .270), 3.2, .92, 0, .2), quilt1=('P2:wool_blanket', (.170, .062, .055), 1.6, .95, 0, .5), quilt2=('P2:wool_blanket', (.200, .180, .145), 1.6, .95, 0, .5), quilt3=('P2:wool_blanket', (.088, .105, .120), 1.6, .95, 0, .5), quilt4=('P2:wool_blanket', (.160, .118, .072), 1.6, .95, 0, .5), seam=('P2:wool_blanket', (.045, .036, .032), 1.6, .97), thread=(None, (.56, .48, .34), 1, .95), bediron=('P2:heavy_rust', (.150, .125, .115), 2.4, .6, .5), brassy=(None, (.52, .36, .13), 1, .42, .7), dark_=(None, (.03, .022, .02), 1, 1.), candle=('OWN:skin', (.700, .610, .430), 2., .5), flame_=(None, (1., .62, .20), 1, .6, 0, 0, 1.3), china=('OWN:lime', (.660, .630, .560), 2., .35), felt=('P2:wool_blanket', (.290, .070, .060), 2.6, .95, 0, .4), woodwork=('P2:oak_planks', (.260, .140, .085), 2.6, .7))
def quilted(T, V, U, n, m, bone=None, W=None, cell=1.6, puff=.10, seed=3):
    """Patchwork: V a sheet of (m+1) rows of (n+1) points, U where each lies in metres of cloth. Every patch is a blanket of its own, and stitched."""
    F = grid(None, n, m); N = normals(V, F); u, w = U[:, 0] / cell, U[:, 1] / cell; h = (np.abs(np.sin(u * math.pi)) * np.abs(np.sin(w * math.pi))) ** .5; X = V + N * (h * puff)[:, None]; c = U[F].mean(1) / cell; a, b = np.floor(c[:, 0]).astype(int), np.floor(c[:, 1]).astype(int); k = (a * 7 + b * 13 + (a * b) % 5 + seed) % 4
    for i in range(4):
        f = F[k == i]
        if len(f): ix = np.unique(f); r = np.full(len(X), -1); r[ix] = np.arange(len(ix)); T.add((X[ix], r[f], U[ix]), f'quilt{i + 1}', bone=bone, W=None if W is None else W[ix])
    return X, F


@make
def lair_krag():
    """Kragmaul the Hellforged, who was to lead the left wing. His valet has let him sleep. Nightshirt, nightcap, his orders pinned on."""
    K = 9.6; DOWN = 9.55; LK, HK = 1.22, 1.42; T = Thing('lair_krag', 977, body=1, sat=.88, cloud=.09, light=1.06, grit=.45, blood=.08, land=('ash', .05), height=9.2, scale=3.4, sheet=2048); g = T.g
    dye(T, **KRAG, hide_=('OWN:skin', (.400, .245, .185), 3.4, .62), lids=('OWN:skin', (.330, .190, .145), 3., .6), shirt=('OWN:linen', (.560, .520, .450), 3.4, .92, 0, .45), cap=('P2:wool_blanket', (.112, .118, .128), 2.2, .96, 0, .5), char=(None, (.020, .017, .016), 1, .95), cloak=('P2:wool_blanket', (.075, .062, .058), 2.0, .95, 0, .4), whisker=('OWN:plait', (.130, .112, .100), 1.8, .85), horn_=('TEX:bark', (.430, .370, .280), 2., .55), claw=(None, (.13, .10, .085), 1, .4), whites=(None, (.95, .42, .10), 1, .3, 0, 0, .55), tusk=(None, (.56, .49, .36), 1, .4), ribbon=(None, (.40, .06, .05), 1, .9), paper=(None, (.62, .56, .42), 1, .9), ember_=(None, (1., .34, .08), 1, .5, 0, 0, .9))
    a0 = joints(1.90 * K, 1.24, 1.10, 1., .70, .05, .80, .06)
    for q, s in (('L', 1), ('R', -1)): a0['fore' + q] = a0['arm' + q] + V3(s * .215, -.200, .10) * K; a0['hand' + q] = a0['fore' + q] + V3(s * .085, -.120, .260) * K
    def old(C, q):
        p, k, _ = q.head; e = lambda v, r, s=.014, op=1: C.egg(p(*v), np.array(r) * k, None, s * k, op, 'head')
        for s in (-1, 1): e((s * .056, -.020, .056), (.022, .011, .022), .010); e((s * .050, -.056, .064), (.017, .024, .014), .012, -1); e((s * .034, -.090, .046), (.040, .034, .036), .02); C.path([p(s * .070, .042, .054), p(s * .040, .030, .084), p(s * .009, .008, .096)], np.array([.013, .019, .015]) * k, .010 * k, bone='head'); e((s * .040, -.022, .076), (.016, .008, .010), .008); e((s * .078, -.008, -.010), (.012, .036, .020), .010)
        e((0, -.098, .060), (.040, .026, .030), .016); e((0, -.034, .104), (.0150, .0140, .0170), .008); e((0, -.006, .098), (.0085, .030, .012), .008); [e((s * .016, -.034, .098), (.011, .010, .012), .006) for s in (-1, 1)]; C.cap(q(0, 1.48, .02), q(0, 1.60, .04), .098 * K, .088 * K, .05 * K, bone='neck')
    M = man(T, a0, 1.26, 1.30, .02, 1.40, belly=.55, breast=.55, tris=9200, stuff='hide_', head=dict(mouth=.42, nose=1.1, eyes=.4, gaunt=0, brow=1.35, jaw=1.04, ears=(0, 0), k=K * HK, up=.080, ahead=.050), hands=dict(curl=.46, splay=.26, long=.98, thick=1.36, claw=.4), legs='', claws=.10, cell=.047, seed=15, neck=1.6, rough=7., limb_=LK, extra=old); p, hk, mo = M.head; ib = len(T.P); teeth(T, p, hk, .42, n=6, stuff='tusk', gone_=.25, long=1.0)
    for q_ in T.P[1:ib]: q_['stuff'] = 'claw'
    at = {b: a0[b] for b in ('hips', 'spine', 'chest', 'neck', 'head')}; kin = dict(hips=None, spine='hips', chest='spine', neck='chest', head='neck'); tips = {}
    def bone(n, k, p_, tip=None): at[n] = V3(*p_); kin[n] = k; tips.update({n: V3(*tip)} if tip is not None else {})
    bone('jaw', 'head', p(0, -.030, .010), p(0, -.095, .078)); tips['head'] = p(0, .10, 0)
    for q, s in (('L', 1), ('R', -1)):
        c = p(s * .030, -.003, .066); bone('eye' + q, 'head', c, p(s * .030, -.003, .085)); bone('lid' + q, 'head', c, p(s * .030, .012, .078)); bone('mou' + q, 'head', p(s * .012, -.048, .100), p(s * .11, -.05, .07)); bone('arm' + q, 'chest', a0['arm' + q]); bone('fore' + q, 'arm' + q, a0['fore' + q]); bone('hand' + q, 'fore' + q, a0['hand' + q]); P, th, _ = knuckles(a0, q, K * LK, .46, .98); bone('fing' + q, 'hand' + q, P[0]); bone('fin2' + q, 'fing' + q, P[1], P[3]); bone('thum' + q, 'hand' + q, th[0], th[1])
    CP = [p(.030, .095, -.020), p(.080, .150, -.040), p(.130, .150, -.030), p(.165, .080, -.005), p(.172, .010, .012)]; [bone(f'cap{i + 1}', 'head' if not i else f'cap{i}', CP[i + 1], CP[i + 2] if i == 2 else None) for i in range(3)]; bone('quil', 'hips', a0['chest'] + V3(0, 0, .10 * K), a0['chest'] + V3(0, .1 * K, .1 * K)); bone('qui2', 'hips', a0['spine'] + V3(0, -.03, .30) * K, a0['spine'] + V3(0, -.1, .5) * K)
    names = bones(T, at, kin, tips, 'lair_krag'); mine(T, names); [grip(T, a0, names, q, K * LK, .46, .98, V3(0, 0, 0), T.P[:ib]) for q in 'LR']; jawed(T, names, p, hk, T.P[:1], .42); N_ = names.index; eyes(T, p, hk, 'whites', 'lids', r=.0160, iris=(.30, .03, .01), shut=30, wide=80)
    # the nightshirt
    full = lambda C, q: [C.path([q(0, 1.46, .0), q(0, 1.34, .02), q(0, 1.16, .03), q(0, 1.0, .03), q(0, .90, .03)], np.array([.140, .176, .186, .205, .240]) * K, .06 * K, bone='chest', flat=((0, 0, 1), .86))] + [C.cap(a0['arm' + x], q(s * .08, 1.36, .02), .112 * K, .16 * K, .04 * K, bone='chest') for x, s in (('L', 1), ('R', -1))] + [C.path([q(-.09, 1.515, .02), q(0, 1.52, .085), q(.09, 1.515, .02), q(0, 1.555, -.06), q(-.09, 1.515, .02)], .018 * K, .012 * K, bone='chest')]
    garb(T, a0, 'shirt', trunk=(.070, .105, .095), arms=(.112 * K, .100 * K, .118 * K), wide=1.26, deep=1.32, folds=.060, cell=.058, tris=5200, seed=21, rest=(.30, 1), hollow=.05 * K, wall=.012 * K, soft=.16, extra=full); gi = len(T.P) - 1; gv, gf = T.P[gi]['V'], T.P[gi]['F']; mine(T, names); gW = T.P[gi]['W']; ask = on(gv, gf); whose = lambda P: gW[[int(np.argmin(np.linalg.norm(gv - q, axis=1))) for q in np.atleast_2d(P)]]
    def front(x, y): c = M(x, y, .6); h = ask.tree.ray_cast(Vector(c), Vector((0, 0, -1)), 20.); return (np.array(h[0]), np.array(h[1]) * (1 if h[1][2] > 0 else -1)) if h[0] is not None else ask(M(x, y, .15))
    [T.add(put(lump((.14, .14, .06), g, (0, 0, 0), 0, 1), front(0, y)[0]), 'tusk', bone='chest') for y in (1.485, 1.43, 1.37)]
    # his orders, in two rows, over the heart
    for i in range(7):
        x, y = .060 + .034 * (i % 4), 1.500 - .060 * (i // 4); c, n = front(x, y); n = unit(n * [1, .3, 1]); r = np.cross(UP, n); u = np.cross(n, r); c = c + n * .06; T.add(beam(c, c - u * .30, .26, .05, g, 0, .004, up=n), 'ribbon' if i % 2 else 'stripe', bone='chest'); m = lathe([(.0, .05), (.15, .04), (.17, .0), (.15, -.03), (0, -.03)], 8 if i % 3 else 5); R = towards(UP, n); T.add(((m[0]) @ R.T + c - u * .46 + n * .02, m[1], None), 'brassy' if i % 3 else 'bediron', bone='chest')
    for s in (-1, 1):
        o_ = a0['arm' + ('L' if s > 0 else 'R')] * [.86, 1, 1]; h_ = gv[(np.abs(gv[:, 0] - o_[0]) < .35) & (np.abs(gv[:, 2] - o_[2]) < .5)]; c = V3(o_[0], h_[:, 1].max() + .05, o_[2]); T.add(put(lathe([(0, .16), (.30, .15), (.62, .10), (.74, .0), (.70, -.10)], 14), c, (0, 0, -s * 20), (1.25, 1, 1.0)), 'cloak', bone='chest'); T.add(tube([c + V3(math.sin(x) * .92, -abs(math.sin(x)) * .0 - s * math.sin(x) * .40 - .02, math.cos(x) * .74) for x in np.linspace(0, TAU, 19)], .085, 6, cap=False), 'brassy', bone='chest')
        for x in np.linspace(-1.5, 1.5, 11): h = c + V3(s * math.cos(x) * .92, -.40 * math.cos(x) - .05, math.sin(x) * .74); T.add(tube([h, h + V3(s * .10, -.55 - .08 * g.random(), .02)], [.060, .045], 5), 'brassy', bone='chest')
    # moustache, brows, whiskers: he slept in curlers, before a parade
    def hank(P, R, stuff, b, seed, flat=.7, n=9): m = tube(spline(P, 5), np.interp(np.linspace(0, 1, (len(P) - 1) * 5 + 1), np.linspace(0, 1, len(R)), R), n, True, .4, flat, lambda a, i: 1 + .10 * math.sin(a * 4 + seed) + .05 * math.sin(i * 1.3 + a)); T.add(m, stuff, bone=b)
    for q, s in (('L', 1), ('R', -1)):
        hank([p(s * .002, -.046, .105), p(s * .034, -.054, .104), p(s * .062, -.080, .092), p(s * .076, -.120, .084), p(s * .080, -.172, .084)], np.array([.009, .015, .015, .011, .003]) * hk, 'whisker', 'mou' + q, 1); hank([p(s * .006, -.050, .102), p(s * .026, -.066, .100), p(s * .046, -.098, .092)], np.array([.009, .012, .003]) * hk, 'whisker', 'mou' + q, 2); T.add(tube([p(s * .055, -.132, .086), p(s * .101, -.128, .084)], .0095 * hk, 9), 'bediron', bone='mou' + q)
        hank([p(s * .008, .012, .108), p(s * .034, .036, .104), p(s * .062, .052, .078), p(s * .086, .074, .050)], np.array([.007, .012, .010, .002]) * hk, 'whisker', 'head', 3); hank([p(s * .076, .020, .012), p(s * .083, -.030, .020), p(s * .078, -.076, .034), p(s * .056, -.104, .050)], np.array([.012, .022, .026, .010]) * hk, 'whisker', 'head', 4)
        HP = [p(s * .050, .068, .018), p(s * .096, .092, .012), p(s * .142, .116, .016), p(s * .170, .165, .030), p(s * .160, .222, .052)][: 5 if s < 0 else 4]; T.add(tube(spline(HP, 5), np.linspace(.034, .004 if s < 0 else .020, 21 if s < 0 else 16) * hk, 10, shape=lambda a, i: 1 + .07 * (i % 2)), 'horn_', bone='head'); [T.add(tube([HP[1] * .80 + HP[0] * .20 + V3(0, math.sin(x), math.cos(x)) * .034 * hk, HP[1] * .95 + HP[0] * .05 + V3(0, math.sin(x), math.cos(x)) * (.052 + .012 * math.sin(x * 5)) * hk], [.013 * hk, .002 * hk], 5), 'cap', bone='head') for x in np.arange(8) * TAU / 8]; T.add(ring_ := tube([p(s * .150, .126, .019) + V3(math.sin(a) * .7, math.sin(a) * -.7, math.cos(a)) * .030 * hk for a in np.linspace(0, TAU, 11)], .007 * hk, 5, cap=False), 'bediron', bone='head')
        T.add(tube(spline([p(s * .030, -.078, .080), p(s * .034, -.060, .102), p(s * .040, -.026, .108)], 3), np.linspace(.0100, .0014, 7) * hk, 7), 'tusk', bone='jaw')
        e, h = a0['fore' + q], a0['hand' + q]; d = unit(h - e); L = np.linalg.norm(h - e); T.add(tube([e + d * L * t for t in (.56, .60, .86, .90)], np.array([.047, .052, .046, .040]) * K * 1.02, 12), 'bediron', bone='fore' + q); [T.add(lump(.10, g, e + d * L * t + unit(np.cross(d, V3(math.sin(a), math.cos(a), .3))) * .050 * K * 1.03, 0, 1), 'brassy', bone='fore' + q) for t in (.62, .84) for a in np.arange(6) * TAU / 6]
        T.add(tube([e + d * L * .72 + unit(np.cross(d, V3(math.sin(a), math.cos(a), .3))) * .0505 * K * 1.03 for a in np.linspace(0, 2.6, 7)], .035, 4), 'ember_', bone='fore' + q)
    # the nightcap: over the crown and the good horn, its tassel in front of his ear
    C = Clay(.055); C.on('head'); e = lambda q, r, k_=.014, op=1: C.egg(p(*q), np.array(r) * hk, None, k_ * hk, op, 'head'); e((0, .055, -.020), (.082, .066, .094)); C.path([p(.0, .095, -.02), p(.035, .128, -.034), CP[1], CP[2], CP[3], CP[4]], np.array([.060, .050, .038, .030, .022, .014]) * hk, .02 * hk, bone='head'); C.path([p(math.sin(a) * .082, .034 + .012 * math.cos(a), -.018 + math.cos(a) * .096) for a in np.linspace(0, TAU, 21)], .0155 * hk, .006 * hk, n=1, bone='head')
    V, F, N = C.skin(lambda V, N: .07 * nz(V * [1, .6, 1], .9, 3) - .09 * np.abs(nz(V, 1.1, 8)) + .02 * nz(V, 5, 2)); v, f = fewer(V, F, 2200); W = along(names, ['head', 'cap1', 'cap2', 'cap3'], [p(.0, .095, -.02), CP[1], CP[2], CP[3], CP[4]], v); far_ = np.linalg.norm(v - p(0, .05, -.02), axis=1) < .105 * hk; W[far_] = 0; W[far_, N_('head')] = 1; T.add((v, f, None), 'cap', bone='*', fine=(V, N), W=W); [T.add(tube([CP[4] + UP * .012 * hk, CP[4] + V3(g.normal(0, .008), -.014 - .010 * g.random(), g.normal(0, .008)) * hk], [.009 * hk, .001 * hk], 5), 'char', bone='cap3') for _ in range(9)]
    # blankets up to the chin: one for every winter; the top one folded over
    nu, nv = 40, 18; V, U, tt = [], [], []
    for j in range(nv + 1):
        t = j / nv; y = 1.44 - .56 * min(1, t / .55); zz = max(0, (t - .55) / .45)
        for i in range(nu + 1):
            x = i / nu * 2 - 1; a = x * 1.45; top = max(0, 1 - t / .10); hw = (.262 + .07 * t + .16 * zz) * (1 - .44 * top); hd_ = (.265 + .08 * t) * (1 - .52 * top); c = M(math.sin(a) * hw, y - .035 * top, math.cos(a) * hd_ - .05); c = c + V3(x * zz * .15, 0, (math.cos(x * 1.3)) * zz * .30) * K; c[1] = max(c[1], .985 * K + .0) + (.19 * K * (math.exp(-((x - .30) / .19) ** 2) + math.exp(-((x + .30) / .19) ** 2)) * math.sin(min(1., zz * 1.02) * math.pi) ** .7) if zz else c[1]; c = c + V3(0, .02 * K * math.sin(x * 7 + t * 9) * zz, 0) + unit(V3(math.sin(a), 0, math.cos(a))) * .020 * K * math.sin(x * 15 + 2 * math.sin(t * 5)) * (1 - zz) * min(1, t * 6); V.append(c); U.append((x * 6.2, t * 7.4)); tt.append(t)
    V, U, tt = np.array(V), np.array(U), np.array(tt); f = grid(None, nu, nv); k = normals(V, f); flip = k[:, 2].sum() < 0; V = V.reshape(nv + 1, nu + 1, 3)[:, ::-1].reshape(-1, 3) if flip else V; W = np.zeros((len(V), len(names))); a = sst(.62, .30, tt); b = sst(.95, .55, tt) * (1 - a); W[:, N_('quil')] = a; W[:, N_('qui2')] = b; W[:, N_('hips')] = 1 - a - b; X, F = quilted(T, V, U, nu, nv, '*', W, 1.55, .16, 1); T.add((X - normals(X, F) * .12, F[:, ::-1], U), 'ticking', bone='*', W=W); T.add(tube(X[(nu + 1):(nu + 1) * 2] + V3(0, .10, .02), .34, 8, flat=.7), 'ticking', bone='quil'); NX = normals(X, F) * (-1 if normals(X, F)[:, 2].sum() < 0 else 1); [T.add(tube([X[(nu + 1) * 2 + i] + NX[(nu + 1) * 2 + i] * .05 + UP * .1, X[(nu + 1) * 3 + i] + NX[(nu + 1) * 3 + i] * .06], .04, 4), 'thread', bone='quil') for i in range(2, nu - 1, 2)]
    T.spot(p(.022, .050, .10), .006 * hk, (.09, .035, .03), .95, .6, p(.062, -.055, .085)); T.spot(p(0, .110, .05), .05 * hk, (.03, .025, .022), .7, .95); T.spot(CP[3], .035 * hk, (.02, .017, .015), .95, .95); [T.spot(p(s * .034, -.012, .085), .017 * hk, (.10, .045, .04), .75, .6) for s in (-1, 1)]; [T.spot(a0['hand' + q], .9, (.15, .07, .06), .5, .6, a0['hand' + q] + V3(0, -.3, 1.4)) for q in 'LR']
    off = V3(0, -DOWN, 0); shift(T, off); at = {b: v + off for b, v in at.items()}; tips = {b: v + off for b, v in tips.items()}; bones(T, at, kin, tips, 'lair_krag'); P_ = lambda *q: tuple(p(*q) + off)
    T.r['points'] = {'head': ('head', P_(0, .04, .06)), 'chest': ('chest', tuple(M(0, 1.36, .20) + off)), 'mouth': ('jaw', P_(0, -.070, .10)), **{'hand' + q: ('hand' + q, tuple(a0['hand' + q] + off + unit(a0['hand' + q] - a0['fore' + q]) * .8)) for q in 'LR'}}; return T


# ------------------------------------------------------------------------------------------------ what stands about, down in the warm hole
PEAT = dict(peatwall=('LAID:mud', (.150, .110, .080), 2.0, .96), peatcut=('LAID:mud', (.110, .080, .060), 1.4, .9), turf=('LAID:fen', (.230, .235, .095), .9, .97), turf2=(None, (.29, .30, .10), 1, .97), root=('TEX:bark', (.150, .110, .080), .8, .9), cotton=(None, (.80, .79, .72), 1, .95), stem=(None, (.24, .22, .10), 1, .95), toad=(None, (.46, .135, .060), 1, .5), toad2=(None, (.62, .46, .30), 1, .7), coin=('OWN:patina', (.420, .350, .200), .5, .5, .55), coin2=(None, (.48, .40, .22), 1, .45, .7), slate_=('TEX:granite_1', (.28, .28, .27), .8, .9))
def coins(T, c, n, r, h, lean=(0, 0), stuff='coin', seed=1):
    """Rent: one coin on the other, none quite straight, and the whole of it straight."""
    g = np.random.default_rng(seed); y = c[1]
    for i in range(n): k = i / max(1, n - 1); q = g.normal(0, r * .045, 2); p = V3(c[0] + lean[0] * k + q[0], y, c[2] + lean[1] * k + q[1]); m = lathe([(.0, 0), (r * .94, 0), (r, h * .15), (r, h * .85), (r * .94, h), (r * .80, h * .90), (0, h * .90)], 13); T.add(put(m, p, (g.normal(0, 1.2), g.uniform(0, 360), g.normal(0, 1.2))), stuff if i % 5 else 'coin2'); y += h * .985


@make
def lair_mire_rent():
    """Thirty years of rent, in one of four neat stacks, on a slate so that it does not sink. She has never spent any of it; it is what his table stands on."""
    T = Thing('lair_mire_rent', 812, sat=.86, light=1.05, two=2, out=512, land=('moss', .12), blood=0); g = T.g; dye(T, **PEAT); m = lump((.95, .13, .80), g, (0, .06, 0), .12, 2, 2.); m[0][:, 1] = np.minimum(m[0][:, 1], .13); T.add(m, 'slate_'); coins(T, (0, .12, 0), 26, .50, .085, (.02, -.03), seed=4); [coins(T, (x, .10, z), n, .16, .036, seed=int(9 * n)) for x, z, n in ((.68, .30, 5), (-.62, .34, 8), (.60, -.36, 3))]; T.add(put(lathe([(0, 0), (.15, 0), (.16, .03), (0, .03)], 11), (-.40, .14, .62), (0, 0, 14)), 'coin2'); T.straw((-.72, .10, -.2), (-.3, 1, 0), 10, .30, .010, 'stem', open_=.3); tufts(T, V3(-.74, .1, -.2), UP, 4, .34, 'cotton', None, .05, .045); return T


@make
def lair_mire_bank():
    """The side of the hole: peat in cut steps, roots that hang out of it, terraces of red toadstools, moss that comes over the edge. Its foot stands at nought, its face looks ahead."""
    T = Thing('lair_mire_bank', 813, sat=.86, light=1.05, two=2, out=768, land=('moss', .10), blood=.0); g = T.g; dye(T, **PEAT); C = Clay(.060); W = 2.3
    for y, z, h in ((.5, .10, .8), (1.5, -.35, .75), (2.6, -.80, .8), (3.7, -1.35, .8)): [C.egg((x + g.normal(0, .1), y + g.normal(0, .08), z - .55 + g.normal(0, .12)), (.62, h, .72), None, .18) for x in np.linspace(-W + .4, W - .4, 5)]
    C.egg((0, 1.9, -1.35), (W + .1, 2.6, .8), None, .3); V, F, N = C.skin(lambda V, N: .10 * nz(V * [1, .35, 1], 1.3, 3) - .05 * np.abs(nz(V * [.4, 2.2, .4], 2., 5)) + .02 * nz(V, 6, 2)); v, f = fewer(V, F, 1200); T.add((v, f, None), 'peatwall', fine=(V, N)); ask = on(v, f)
    for y in (4.15, 4.35): [T.add(lump((g.uniform(.4, .65), g.uniform(.16, .26), g.uniform(.4, .6)), g, (x, y + g.normal(0, .08), -1.35 + g.normal(0, .25)), .25, 1, 2.5), 'turf') for x in np.linspace(-W + .3, W - .3, 5)]
    for i in range(20): c, n = ask((g.uniform(-W, W), g.uniform(.4, 3.9), 2.)); r = g.uniform(.14, .34); m = lathe([(r * .25, -r * .30), (r, -.01), (r * .97, .03), (0, r * .12)], 8); T.add(put(m, c + V3(0, 0, r * .25), (g.normal(-6, 6), 0, g.normal(0, 6))), 'toad' if i % 6 else 'toad2')
    for i in range(9): x = g.uniform(-W + .2, W - .2); y = g.uniform(1.6, 4.1); c, n = ask((x, y, 2.)); l = g.uniform(.8, 1.9); T.add(tube(spline([c - n * .15, c + n * .30 - UP * l * .25, c + n * (.34 + g.uniform(-.1, .15)) - UP * l * .7 + V3(g.normal(0, .12), 0, 0), c + n * .22 - UP * l], 3), np.linspace(g.uniform(.05, .09), .008, 10), 4), 'root')
    for i in range(14): x = g.uniform(-W, W); T.add(blades((x, 4.2, -.85 + g.normal(0, .1)), (0, -.8, .6), g, 5, .6, .026, open_=.3, droop=.5, r=.08), 'turf2')
    [tufts(T, V3(x, 4.45, -1.2), UP, 5, .5, 'cotton', None, .14, .07) for x in (-1.6, -.3, 1.2)]; return T


@make
def lair_mire_shore():
    """A sixth of the bank of her pool: peat that has been trodden down and has broken off towards the water, with roots over the edge, and sedge. It lies on the ground with its back; x along, z to the land; the middle of the pool is 5.35 metres behind it."""
    T = Thing('lair_mire_shore', 818, sat=.86, light=1.02, two=2, out=768, land=('moss', .08), blood=.0); g = T.g; dye(T, **PEAT); n, m = 34, 7; V, U = [], []; R0 = 5.35
    prof = [(-.62, -.10), (-.46, .02), (-.34, .20), (-.12, .25), (.24, .20), (.62, .09), (.98, .012), (1.16, -.06)]
    for j, (dr, h) in enumerate(prof):
        for i in range(n + 1): a = (i / n - .5) * TAU / 6 * 1.08; k = (.22 * nz(V3(a * R0, 0, 3.)[None], 1.1, 5)[0] + .10 * nz(V3(a * R0, 0, 9.)[None], 3.4, 6)[0]) * (1 if j < 4 else .5); r = R0 + dr + k; e = min(1, (1 - abs(i / n * 2 - 1)) * 9); V.append((math.sin(a) * r, h * (.35 + .65 * e) * (1 + .5 * nz(V3(a * R0, j, 0)[None], 1.6, 2)[0]), math.cos(a) * r - R0)); U.append((a * R0, dr))
    V = np.array(V); F = grid(None, n, m); F = F if normals(V, F)[:, 1].sum() > 0 else F[:, ::-1]; k = np.array(U)[F].mean(1)[:, 1]; T.add((V, F[k < .10], np.array(U)), 'peatwall'); T.add((V, F[k >= .10], np.array(U)), 'peatcut')
    at = lambda a, dr, y: V3(math.sin(a) * (R0 + dr), y, math.cos(a) * (R0 + dr) - R0)
    for i in range(9): a = g.uniform(-.47, .47); c = at(a, .30, .22); e = at(a + g.normal(0, .06), -.75, .02); T.add(tube(spline([c, at(a, -.10, .33), at(a + .02, -.45, .20), e], 3), np.linspace(g.uniform(.035, .07), .012, 10), 5), 'root')
    for i in range(10): a = g.uniform(-.5, .5); T.add(blades(at(a, g.uniform(-.25, .5), .18), (0, 1, -.25), g, 7, g.uniform(.4, .8), .018, open_=.35, droop=.5, r=.07), 'turf2')
    for i in range(7): a = g.uniform(-.5, .5); T.add(put(lump((g.uniform(.14, .3), .06, g.uniform(.12, .22)), g, (0, 0, 0), .3, 1, 3.), at(a, g.uniform(-.2, .6), .20)), 'turf')
    return T


@make
def lair_mire_cup():
    """His cup, which has slid off his table. It is a small cup. Down here everything that comes from up there is taken seriously."""
    T = Thing('lair_mire_cup', 814, sat=.9, light=1.05, two=2, out=256, blood=0); dye(T, china=('OWN:lime', (.560, .580, .560), .6, .35), blue_=(None, (.12, .20, .34), 1, .4), tea=(None, (.16, .085, .035), 1, .2)); T.add(lathe([(.0, 0), (.10, 0), (.115, .03), (.19, .16), (.205, .28), (.185, .28), (.165, .15), (.08, .05), (0, .05)], 16), 'china'); T.add(lathe([(.196, .20), (.2015, .225), (.200, .245)], 16), 'blue_'); T.add(put(lathe([(0, 0), (.180, 0)], 14), (0, .22, 0)), 'tea'); T.add(tube([(.185, .24, 0), (.27, .25, 0), (.29, .17, 0), (.24, .09, 0), (.165, .08, 0)], .020, 6), 'china'); return T


# ------------------------------------------------------------------------------------------------ the cell
@make
def lair_bride_wall():
    """Four metres of the cell: plates of blue iron, rivets in rows, and in every plate a hole for an eye, worn bright on this side by how she looked back. Spotless."""
    T = Thing('lair_bride_wall', 414, sat=.85, light=1.05, two=2, out=768, blood=.0, land=('dust', .02)); g = T.g; dye(T, **IRON, gaol2=('P2:heavy_rust', (.340, .245, .190), 1.4, .8, .10), eyehole=(None, (.95, .86, .66), 1, .25, 0, 0, .8)); H = 5.4
    for i in range(3):
        x = (i - 1) * 1.36
        for j, (y0, y1) in enumerate(((0, 1.72), (1.76, 3.50), (3.54, H))): o = g.normal(0, .012); T.add(beam((x, y0, -.10 + o), (x, y1, -.10 + o), 1.33, .10, g, .0, .004, 1.6, .4, up=(0, 0, 1)), 'gaol' if (i + j) % 2 else 'gaol2'); [T.add(put(lump((.045, .045, .028), g, (0, 0, 0), 0, 1), (x + sx * .58, y, -.045 + o)), 'rivet') for sx in (-1, 1) for y in np.linspace(y0 + .12, y1 - .12, 5)]
        for y in (1.05 + .5 * (i % 2), 2.65 - .3 * (i % 2), 4.3 + .25 * (i % 2)): T.add(put(lathe([(.052, .02), (.056, .045), (.105, .035), (.115, .0)], 12), (x + .10 * (i - 1), y, -.05), (90, 0, 0)), 'brassy'); T.add(put(lathe([(0, .015), (.055, .015)], 10), (x + .10 * (i - 1), y, -.045), (90, 0, 0)), 'eyehole')
    [T.add(beam((-2.06, y, -.02), (2.06, y, -.02), .16, .10, g, 0, .003, up=(0, 0, 1)), 'gaol') for y in (.08, 1.74, 3.52, H)]; [T.add(beam((x, 0, .0), (x, H + .1, .0), .20, .16, g, 0, .003, up=(0, 0, 1)), 'gaol2') for x in (-2.0, 2.0)]; [T.add(put(lathe([(.06, 0), (.16, .10), (.10, .28), (0, .55)], 8), (x, H + .05, 0)), 'gaol') for x in (-2.0, 0, 2.0)]; return T


@make
def lair_bride_door():
    """One of the eight doors. A slot to look through, a bolt on this side, a small shelf for visiting cards. The door is a part of its own bone's worth: it opens about its left edge."""
    T = Thing('lair_bride_door', 415, sat=.85, light=1.05, two=2, out=768, blood=0, land=('dust', .02)); g = T.g; dye(T, **IRON, gaol2=('P2:heavy_rust', (.340, .245, .190), 1.4, .8, .10), eyehole=(None, (.95, .86, .66), 1, .6, 0, 0, 1.0), card=(None, (.66, .60, .48), 1, .9)); w, h = 1.02, 3.1
    for x in np.linspace(-w + .2, w - .2, 5): T.add(beam((x, .02, 0), (x, h, 0), .405, .12, g, 0, .003, .6, up=(0, 0, 1)), 'gaol2' if int(x * 10) % 2 else 'gaol')
    [T.add(beam((-w, y, .07), (w, y, .07), .20, .05, g, 0, .002, up=(0, 0, 1)), 'gaol') for y in (.35, 1.55, 2.80)]; [T.add(put(lump((.05, .05, .03), g, (0, 0, 0), 0, 1), (x, y, .105)), 'rivet') for y in (.35, 1.55, 2.80) for x in np.linspace(-w + .12, w - .12, 6)]; T.add(beam((-.34, 2.22, .075), (.34, 2.22, .075), .22, .05, g, 0, .002, up=(0, 0, 1)), 'brassy'); T.add(beam((-.27, 2.22, .092), (.27, 2.22, .092), .12, .04, g, 0, .001, up=(0, 0, 1)), 'eyehole'); T.add(tube([(-.05, 1.20, .15), (w + .14, 1.20, .15)], .062, 9), 'brassy'); [T.add(beam((x, 1.20, .10), (x + .10, 1.20, .10), .22, .12, g, 0, .002, up=(0, 0, 1)), 'gaol') for x in (.05, .72)]; T.add(tube([(.42, 1.20, .16), (.42, 1.20, .36)], .045, 8), 'brassy'); T.add(lump(.075, g, (.42, 1.20, .38), 0, 1), 'brassy'); T.add(beam((-.60, .98, .16), (-.10, .98, .16), .22, .03, g, 0, .001), 'gaol'); [T.add(put(beam((-.08, 0, 0), (.08, 0, 0), .11, .006, g, 0, .001), (-.46 + .12 * i, 1.03, .17), (-64, 9 * i, 0)), 'card') for i in range(3)]; return T


@make
def lair_bride_frame():
    """What the door stands in: a jamb on either side, a lintel with a number, and behind it the dark of the corridor."""
    T = Thing('lair_bride_frame', 416, sat=.85, light=1.05, two=2, out=512, blood=0, land=('dust', .02)); g = T.g; dye(T, **IRON, gaol2=('P2:heavy_rust', (.340, .245, .190), 1.4, .8, .10)); [T.add(beam((s * 1.24, 0, 0), (s * 1.24, 3.4, 0), .40, .44, g, 0, .003, up=(0, 0, 1)), 'gaol2') for s in (-1, 1)]; T.add(beam((-1.5, 3.36, 0), (1.5, 3.36, 0), .50, .52, g, 0, .003, up=(0, 0, 1)), 'gaol'); [T.add(beam((s * 1.75, 0, -.12), (s * 1.75, 5.4, -.12), .72, .12, g, 0, .003, up=(0, 0, 1)), 'gaol') for s in (-1, 1)]; T.add(beam((-1.4, 4.5, -.12), (1.4, 4.5, -.12), 1.75, .12, g, 0, .003, up=(0, 0, 1)), 'gaol2'); [T.add(put(lump((.05, .05, .03), g, (0, 0, 0), 0, 1), (s * 1.24, y, .235)), 'rivet') for s in (-1, 1) for y in np.linspace(.2, 3.1, 8)]; [T.add(put(lathe([(.06, 0), (.16, .10), (.10, .28), (0, .55)], 8), (x, 5.38, -.1)), 'gaol') for x in (-1.4, 0, 1.4)]; T.add(put(lathe([(0, .02), (.24, .02), (.26, 0)], 14), (0, 3.36, .27), (90, 0, 0)), 'brassy'); T.add(board((-1.2, 0, -.5), (-1.2, 3.3, -.5), 2.4, .04, g, (0, 0, 1)), 'pit') if False else T.add((V3(-1.1, 0, -.42) + np.array([(0, 0, 0), (2.2, 0, 0), (2.2, 3.2, 0), (0, 3.2, 0)]), np.array([(0, 1, 2), (0, 2, 3)]), None), 'pit'); return T


@make
def lair_bride_box():
    """The gaoler's sentry box: room for one, standing. The gaol was built for one, and so was he."""
    T = Thing('lair_bride_box', 417, sat=.85, light=1.05, two=2, out=768, blood=0, land=('dust', .03)); g = T.g; dye(T, **IRON, gaol2=('P2:heavy_rust', (.340, .245, .190), 1.4, .8, .10), boards=('P2:oak_planks', (.170, .225, .270), 1.1, .8), white_=('P2:oak_planks', (.560, .540, .480), 1.1, .85), stool=('P2:oak_planks', (.300, .200, .130), .9, .8)); w, d, h = .92, .80, 2.75
    for s in (-1, 1): [T.add(board((s * w, .1, z), (s * w, h, z), .30, .07, g, (1, 0, 0), .0, .004), 'boards' if i % 2 else 'white_') for i, z in enumerate(np.linspace(-d + .15, d - .15, 5))]; T.add(beam((s * w, 0, d), (s * w, h + .02, d), .15, .15, g), 'gaol'); T.add(beam((s * w, 0, -d), (s * w, h + .02, -d), .15, .15, g), 'gaol')
    [T.add(board((x, .1, -d), (x, h, -d), .36, .07, g, (0, 0, 1), .0, .004), 'white_' if i % 2 else 'boards') for i, x in enumerate(np.linspace(-w + .18, w - .18, 5))]; T.add(board((-w - .1, .06, 0), (w + .1, .06, 0), 2 * d + .2, .12, g, UP), 'stool'); T.add(beam((-w, h, d), (w, h, d), .24, .15, g), 'gaol'); q = np.array([(-w - .22, h, -d - .2), (w + .22, h, -d - .2), (w + .22, h, d + .24), (-w - .22, h, d + .24), (0, h + .95, 0)], float); T.add((q, np.array([(1, 0, 4), (2, 1, 4), (3, 2, 4), (0, 3, 4), (0, 1, 2), (0, 2, 3)]), None), 'gaol2'); T.add(lump(.12, g, (0, h + 1.0, 0), 0, 2), 'brassy'); [T.add(tube([(sx * (w + .22), h + .02, sz * (d + .22)), (0, h + .97, 0)], .035, 5), 'gaol') for sx in (-1, 1) for sz in (-1, 1)]
    T.add(put(lathe([(0, .0), (.22, .0), (.22, .05), (0, .05)], 12), (.35, .56, -.35)), 'stool'); [T.add(tube([(.35 + math.sin(a) * .20, .1, -.35 + math.cos(a) * .20), (.35 + math.sin(a) * .13, .57, -.35 + math.cos(a) * .13)], .022, 5), 'stool') for a in (0, 2.1, 4.2)]; T.add(put(lathe([(.10, 0), (.12, .16), (.09, .20), (.13, .21), (.02, .30)], 10), (-.45, 1.75, -.66)), 'brassy'); return T


@make
def lair_bride_gifts():
    """Wedding presents, unopened, stacked by size. Whoever stacked them had an evening to fill."""
    T = Thing('lair_bride_gifts', 418, sat=.85, light=1.05, two=2, out=512, blood=0); g = T.g; dye(T, wrapA=('OWN:linen', (.520, .420, .480), 1.1, .9), wrapB=('OWN:linen', (.300, .360, .420), 1.1, .9), wrapC=('OWN:linen', (.560, .530, .460), 1.1, .9), bow=(None, (.42, .10, .13), 1, .7), bow2=(None, (.22, .34, .46), 1, .7), brassy=(None, (.50, .38, .17), 1, .45, .7), tray=(None, (.44, .46, .48), 1, .35, .8)); y = 0
    def box_(c, s, yaw, a, b): T.add(put(beam((-s[0] / 2, 0, 0), (s[0] / 2, 0, 0), s[1], s[2], g, 0, .006, .4), V3(*c) + V3(0, s[2] / 2, 0), (0, yaw, 0)), a); [T.add(put(beam((-s[0] / 2 - .01, 0, 0), (s[0] / 2 + .01, 0, 0), .10, s[2] + .03, g, 0, .001), V3(*c) + V3(0, s[2] / 2, 0), (0, yaw, 0)), b), T.add(put(beam((0, 0, -s[1] / 2 - .01), (0, 0, s[1] / 2 + .01), .10, s[2] + .03, g, 0, .001), V3(*c) + V3(0, s[2] / 2, 0), (0, yaw, 0)), b)]; [T.add(put(lump((.14, .07, .05), g, (.12, 0, 0), .1, 1), V3(*c) + V3(0, s[2] + .06, 0), (0, yaw + 60 * k, 20)), b) for k in range(4)]
    box_((0, 0, 0), (1.5, 1.2, .62), 6, 'wrapA', 'bow'); box_((-.08, .62, .02), (1.1, .9, .46), -9, 'wrapC', 'bow2'); box_((.05, 1.08, 0), (.72, .62, .34), 14, 'wrapB', 'bow'); box_((0, 1.42, 0), (.40, .36, .24), -20, 'wrapA', 'bow2'); box_((1.05, 0, .35), (.56, .5, .42), 32, 'wrapC', 'bow'); box_((-1.0, 0, .45), (.42, .60, .30), -40, 'wrapB', 'bow2'); return T


def cushion(T, c, w, l, h, stuff, stripe=None, n=18, m=14, rot=(0, 0, 0), bone=None, edge=.10):
    """A pillow: fat in the middle, thin at the seam, its corners pulled out; along it the stripes of the ticking."""
    V, U = [], []
    for s in (1, -1):
        for j in range(m + 1):
            for i in range(n + 1): x, z = i / n * 2 - 1, j / m * 2 - 1; r = (1 - abs(x) ** 3.2) * (1 - abs(z) ** 3.2); k = 1 + .10 * (abs(x) * abs(z)) ** 2 - .05 * (1 - abs(z)) * abs(x) ** 4 - .05 * (1 - abs(x)) * abs(z) ** 4; V.append((x * w / 2 * k, s * h / 2 * max(0, r) ** .55 * (1 + .10 * math.sin(x * 5 + z * 3)), z * l / 2 * k)); U.append((x * w / 2, z * l / 2))
    V, U = np.array(V), np.array(U); G = grid(None, n, m); o = (n + 1) * (m + 1); G = G if normals(V[:o], G)[:, 1].sum() > 0 else G[:, ::-1]; R = turn(rot); W = V @ R.T + V3(*c); b = (np.floor((U[G].mean(1)[:, 0] / w + .5) * n) % 5 == 2) if stripe else np.zeros(len(G), bool)
    for q, st in ((~b, stuff), (b, stripe)):
        if q.any(): T.add((W, np.vstack([G[q], G[q][:, ::-1] + o]), U), st, bone=bone)
    k = [i for i in range(n + 1)] + [(j + 1) * (n + 1) - 1 for j in range(1, m + 1)] + [m * (n + 1) + i for i in range(n - 1, -1, -1)] + [j * (n + 1) for j in range(m - 1, -1, -1)]; T.add(tube(W[k], edge, 5, cap=False), stripe or stuff, bone=bone)


# ------------------------------------------------------------------------------------------------ what stands about on his bed
@make
def lair_krag_pillow():
    """His second pillow. He has never missed it."""
    T = Thing('lair_krag_pillow', 978, sat=.88, light=1.05, two=2, out=512, blood=.05, land=('ash', .04)); dye(T, **KRAG); cushion(T, (0, 1.05, 0), 5.2, 3.6, 2.3, 'ticking', 'stripe'); return T


@make
def lair_krag_tray():
    """Breakfast in bed: one egg, one heart. A tray on four legs, for somebody forty feet long; under it there is room for a whole man."""
    T = Thing('lair_krag_tray', 979, sat=.9, light=1.05, two=2, out=768, blood=.12); g = T.g; dye(T, **KRAG, heart_=('OWN:skin', (.340, .050, .045), .8, .35), vein=(None, (.16, .03, .05), 1, .3), yolk=(None, (.80, .44, .06), 1, .35), crust=('TEX:dirt_2', (.42, .26, .12), .8, .85), steel_=(None, (.46, .46, .47), 1, .35, .8), linen_=('OWN:linen', (.560, .530, .460), 1.4, .9)); Y = 2.55
    [T.add(board((-2.1, Y, z), (2.1, Y, z), .56, .16, g, UP, .0, .006), 'woodwork') for z in np.linspace(-1.12, 1.12, 5)]; [T.add(beam((-2.2, Y + .16, z), (2.2, Y + .16, z), .16, .34, g), 'woodwork') for z in (-1.42, 1.42)]; [T.add(beam((x, Y + .20, -1.42), (x, Y + .20, 1.42), .16, .42, g), 'woodwork') for x in (-2.12, 2.12)]
    for x in (-1.85, 1.85):
        for z in (-1.2, 1.2): P = [(x, Y, z), (x * 1.04, Y * .62, z * 1.03), (x * .98, Y * .3, z), (x * 1.06, .0, z * 1.05)]; T.add(tube(spline(P, 4), np.array([.15, .17, .13, .10, .15, .12, .10, .09, .085, .10, .12, .16, .13]), 9), 'woodwork')
    T.add(put(lathe([(0, 0), (.62, .02), (.98, .16), (1.02, .20), (.95, .20), (.60, .08), (0, .06)], 22), (-.55, Y + .08, .10)), 'china'); C = Clay(.022); C.egg((-.55, Y + .46, .10), (.42, .36, .34), None, .05); C.egg((-.80, Y + .55, .02), (.26, .24, .26), None, .06); C.egg((-.36, Y + .60, .16), (.22, .20, .22), None, .06); C.cap((-.62, Y + .70, .06), (-.72, Y + .98, .04), .12, .10, .05); C.cap((-.42, Y + .72, .08), (-.24, Y + .95, .02), .10, .07, .05); C.cap((-.72, Y + .98, .04), (-.95, Y + .96, .10), .09, .08, .03); V, F, N = C.skin(lambda V, N: .012 * nz(V, 5, 3)); v, f = fewer(V, F, 700); T.add((v, f, None), 'heart_', fine=(V, N)); ask = on(v, f); [T.add(tube(lay(v, f, spline([(-.85, Y + .6, .3), (-.6 + .1 * k, Y + .45, .5), (-.3, Y + .3 + .1 * k, .45)], 4), .006), .016, 4), 'vein') for k in (0, 1, 2)]; T.spot((-.55, Y + .12, .10), .8, (.30, .03, .03), .7, .3)
    T.add(put(lathe([(0, 0), (.24, 0), (.26, .05), (.10, .12), (.09, .22), (.24, .34), (.27, .50), (.25, .50), (.20, .36), (0, .30)], 14), (.95, Y + .08, .62)), 'china'); T.add(lump((.235, .33, .235), g, (.95, Y + .62, .62), 0, 3), 'china'); T.add(put(lathe([(0, .06), (.12, .05), (.165, .0)], 10), (.95, Y + .82, .62)), 'yolk'); T.add(put(lathe([(0, 0), (.44, 0), (.50, .10), (.52, .62), (.49, .62), (.46, .14), (0, .10)], 18), (1.15, Y + .08, -.60)), 'china'); T.add(put(lathe([(0, 0), (.48, 0)], 16), (1.15, Y + .56, -.60)), 'dark_'); T.add(tube([(1.64, Y + .58, -.60), (1.92, Y + .60, -.60), (1.96, Y + .38, -.60), (1.64, Y + .22, -.60)], .055, 7), 'china')
    for i in range(3): T.add(put(beam((-.42, 0, 0), (.42, 0, 0), .78, .10, g, 0, .012, .3), (.10 + .08 * i, Y + .14 + .11 * i, .85), (4, 20 * i - 14, 2)), 'crust')
    T.add(tube([(.35, Y + .10, -.7), (.36, Y + .11, .1), (.33, Y + .13, .42)], [.05, .035, .055], 6, flat=.4), 'steel_'); T.add(lump((.13, .03, .20), g, (.33, Y + .13, .60), 0, 1), 'steel_'); V = np.array([(x, Y + .10 - max(0, (z - 1.45)) * 1.0 + .04 * math.sin(x * 9), min(z, 1.52) + .03 * math.sin(x * 7)) for z in np.linspace(.9, 2.6, 9) for x in np.linspace(-1.95, -1.05, 8)]); T.add(backed(V, grid(None, 7, 8)), 'linen_'); return T


@make
def lair_krag_slipper():
    """A slipper, felt, down at heel. The other one is under the bed and will not be found until spring."""
    T = Thing('lair_krag_slipper', 980, sat=.88, light=1.05, two=2, out=768, blood=0, land=('ash', .06)); g = T.g; dye(T, **KRAG, lining_=('OWN:linen', (.420, .330, .220), 1.2, .95), pom=(None, (.60, .54, .42), 1, .98), hole=(None, (.03, .02, .02), 1, 1.)); C = Clay(.055)
    C.path([(0, .52, -2.0), (0, .50, -1.0), (0, .58, .2), (.02, .72, 1.3), (.04, .66, 2.0)], [.72, .78, .92, .98, .74], .2, n=4, flat=((0, 1, 0), .62)); C.egg((.02, 1.05, .85), (.86, .85, 1.05), None, .25); C.egg((0, .95, -1.75), (.70, .72, .42), None, .2)
    C.egg((0, 1.45, -.55), (.60, .92, 1.15), None, .08, -1); C.egg((0, 1.05, .55), (.62, .52, 1.10), None, .06, -1); C.egg((0, -.55, 0), (3, .62, 4), None, .04, -1); V, F, N = C.skin(lambda V, N: .05 * nz(V, 1.3, 3) - .05 * np.abs(nz(V * [1, 1, .6], 2.2, 5)) + .012 * nz(V, 9, 4)); v, f = fewer(V, F, 2300); k = f[:, 0]; c = v[f].mean(1); n = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); inn = (((c - V3(0, 1.1, 0)) * n * V3(1, 1, .2)).sum(1) < 0) & (c[:, 1] > .22); T.add((v, f[~inn], None), 'felt', fine=(V, N)); T.add((v, f[inn], None), 'lining_')
    P = [(math.sin(a) * .82, .13, (math.cos(a) * 2.45 - .02)) for a in np.linspace(0, TAU, 33)]; T.add(tube([(x * (1 + .16 * (z > 0)), y, z) for x, y, z in P], .13, 6, cap=False, flat=1.), 'bediron'); T.add(lump((.42, .40, .42), g, (.02, 1.92, 1.05), .35, 3, 6.), 'pom'); T.stitches([(-.62, 1.52, .15), (0, 1.86, .30), (.64, 1.52, .15)], on(v, f), 14, .22, .022, stuff='thread'); return T


@make
def lair_krag_lamp():
    """The night light: a candle as thick as a man in a dish with a handle, and a snuffer beside it on a chain. At seven it is put out. It has not been put out."""
    T = Thing('lair_krag_lamp', 981, sat=.9, light=1.05, two=2, out=768, blood=0); g = T.g; dye(T, **KRAG); T.add(lathe([(0, .02), (1.05, .02), (1.30, .22), (1.34, .34), (1.26, .34), (1.02, .14), (.50, .12), (.46, .40), (.52, .46), (.40, .46), (.36, .14)], 24), 'brassy'); T.add(tube([(1.26, .30, 0), (1.72, .42, 0), (1.80, .12, 0), (1.40, .10, 0)], .07, 8), 'brassy'); C = Clay(.030); C.cap((0, .30, 0), (.03, 2.30, .02), .40, .37, .05)
    for a, l in ((.3, 1.3), (1.4, .7), (2.3, 1.6), (3.4, .9), (4.4, 1.7), (5.4, .6)): x, z = math.sin(a) * .39, math.cos(a) * .39; C.path([(x * .9, 2.42, z * .9), (x * 1.03, 2.2, z * 1.03), (x * 1.05, 2.4 - l * .6, z * 1.05), (x * 1.06, 2.4 - l, z * 1.06)], [.08, .075, .065, .10], .05)
    C.egg((.02, 2.78, .02), (.30, .22, .30), None, .06, -1); V, F, N = C.skin(lambda V, N: .012 * nz(V, 4, 3)); v, f = fewer(V, F, 1100); T.add((v, f, None), 'candle', fine=(V, N)); T.add(tube([(.02, 2.4, .02), (.03, 2.72, .02), (.07, 2.86, .03)], .028, 5), 'dark_'); T.add(put(lathe([(0, -.18), (.11, -.06), (.14, .10), (.09, .34), (.03, .58), (0, .70)], 9), (.06, 2.95, .03), (0, 0, -4)), 'flame_')
    T.add(put(lathe([(.0, .62), (.05, .60), (.20, .25), (.24, .0), (.21, .0), (.16, .25), (0, .50)], 12), (-1.02, .30, .62), (0, 0, 70)), 'brassy'); T.add(tube([(-1.32, .42, .62), (-1.7, .42, .8), (-2.0, .36, .9)], .035, 6), 'brassy'); return T


@make
def lair_krag_knee():
    """A knee, under eleven blankets. It is a hill one can fight round. Then it moves."""
    T = Thing('lair_krag_knee', 982, sat=.88, light=1.05, two=2, out=768, blood=.05, land=('ash', .06)); dye(T, **KRAG); n, m = 26, 26; V, U = [], []
    for j in range(m + 1):
        for i in range(n + 1): a, r = -i / n * TAU, (j / m); q = 3.4 * r; h = 2.7 * max(0, math.cos(min(1, r) * math.pi / 2)) ** 1.35 * (1 + .07 * r * math.sin(a * 2 + 1)) + .10 * math.sin(a * 7 + r * 4) * math.sin(r * math.pi); V.append((math.sin(a) * q * (1 + .06 * math.sin(a * 3)), h - .05 * (r > .99), math.cos(a) * q * 1.12)); U.append((math.sin(a) * q * 1.2, math.cos(a) * q * 1.3))
    quilted(T, np.array(V), np.array(U), n, m, None, None, 1.5, .15, 2); return T


@make
def lair_krag_rail():
    """Four metres of bedstead, wrought, as high as a house, with knobs on. Somebody has hung the general's boots on it. They are clean."""
    T = Thing('lair_krag_rail', 983, sat=.88, light=1.05, two=2, out=512, blood=0, land=('ash', .05)); g = T.g; dye(T, **KRAG, boot_=('OWN:leather', (.075, .055, .048), 1.4, .45)); [T.add(tube([(x, -.3, 0), (x, 5.4, 0)], .15, 9), 'bediron') for x in (-1.0, 1.0)]; [T.add(put(lathe([(.15, 0), (.26, .04), (.18, .12), (.34, .34), (.36, .52), (.26, .76), (0, .86)], 12), (x, 5.3, 0)), 'brassy') for x in (-1.0, 1.0)]
    for y, r in ((.35, .11), (4.6, .13)): T.add(tube([(-2.05, y, 0), (2.05, y, 0)], r, 8), 'bediron')
    for s in (-1, 1): T.add(tube(spline([(s * 1.0, .9, 0), (s * .35, 1.5, .05), (s * .10, 2.4, 0), (s * .50, 3.2, 0), (s * .72, 2.8, 0), (s * .48, 2.5, 0)], 5), .065, 6), 'bediron'); T.add(tube(spline([(s * 1.0, 4.3, 0), (s * .5, 4.0, .04), (0, 4.45, 0)], 5), .06, 6), 'bediron'); T.add(tube([(s * 1.95, .3, 0), (s * 1.95, 4.6, 0)], .07, 6), 'bediron'); T.add(lump(.13, g, (s * .48, 2.5, 0), 0, 2), 'brassy')
    T.add(tube([(0, .4, 0), (0, 4.45, 0)], .08, 7), 'bediron'); T.add(lump(.16, g, (0, 2.45, 0), 0, 2), 'brassy'); return T


@make
def lair_krag_clock():
    """An alarm clock, two bells and a hammer. It says one minute to seven, and has for as long as anybody has been asleep."""
    T = Thing('lair_krag_clock', 984, sat=.9, light=1.05, two=2, out=768, blood=0); g = T.g; dye(T, **KRAG, face_=('OWN:lime', (.700, .660, .560), 2., .5), red_=(None, (.42, .07, .05), 1, .6)); R = np.array([[1, 0, 0], [0, 0, 1], [0, 1, 0]]); c = V3(0, 2.05, 0); flat = lambda L, n=28: (lambda m: (m[0] @ np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]]).T + c, m[1], m[2]))(lathe(L, n)); T.add(flat([(0, .62), (1.30, .60), (1.52, .40), (1.56, -.40), (1.44, -.52), (1.34, -.46)]), 'red_'); T.add(flat([(1.34, -.46), (1.30, -.40), (0, -.40)]), 'face_'); z = .43
    for i in range(12): a = i * TAU / 12; d = V3(math.sin(a), math.cos(a), 0); T.add(beam(c + d * (1.02 if i % 3 else .92) + V3(0, 0, z), c + d * 1.18 + V3(0, 0, z), .06 if i % 3 else .12, .03, g, 0, .002, .3, up=(0, 0, 1)), 'dark_')
    for a, l, w in ((TAU * (7 - 1 / 60) / 12, .66, .13), (TAU * 59 / 60, .98, .08)): d = V3(math.sin(a), math.cos(a), 0); T.add(beam(c - d * .16 + V3(0, 0, z + .04), c + d * l + V3(0, 0, z + .04), w, .03, g, 0, .002, .3, up=(0, 0, 1), taper=.4), 'dark_')
    T.add(lump((.10, .10, .06), g, c + V3(0, 0, z + .06), 0, 1), 'brassy')
    for s in (-1, 1): T.add(put(lathe([(.52, 0), (.50, .16), (.36, .38), (.08, .48), (0, .49)], 16), c + V3(s * .92, 1.30, 0), (0, 0, -s * 34)), 'brassy'); T.add(tube([c + V3(s * .78, 1.12, 0), c + V3(s * .92, 1.42, 0)], .06, 6), 'bediron'); T.add(tube([c + V3(s * .95, -1.15, 0), c + V3(s * 1.35, -2.0, .0)], [.14, .10], 8), 'brassy'); T.add(lump(.16, g, c + V3(s * 1.35, -2.0, 0), 0, 2), 'brassy')
    T.add(tube([c + V3(0, 1.5, 0), c + V3(.05, 2.05, 0)], .045, 6), 'bediron'); T.add(tube([c + V3(-.16, 2.12, 0), c + V3(.26, 2.05, 0)], .13, 8), 'bediron'); T.add(tube(spline([c + V3(-.45, 1.55, 0), c + V3(-.35, 2.35, 0), c + V3(.35, 2.35, 0), c + V3(.45, 1.55, 0)], 5), .05, 6), 'brassy'); return T


@make
def lair_krag_foot():
    """His foot, with a good deal of nightshirt above it. It has not been out of bed for a very long time and is feeling for the floor."""
    K = 9.6; T = Thing('lair_krag_foot', 985, sat=.88, light=1.06, two=2, out=768, blood=.05, look='own', land=('ash', .05)); g = T.g; dye(T, **KRAG, hide_=('OWN:skin', (.400, .245, .185), 3.4, .62), claw=(None, (.13, .10, .085), 1, .4), shirt=('OWN:linen', (.560, .520, .450), 3.4, .92, 0, .45)); a = joints(1.90 * K, 1.2); a = {b: v - V3(a['footL'][0], 0, a['footL'][2]) for b, v in a.items()}; C = Clay(.05); legof(C, a, 'L', .05, 1.35, K); N = foot(C, a, 'L', K, .05, 1.2, 0, 1.); C.L = [q for q in C.L if q[7] in ('shinL', 'footL')]; V, F, n = C.skin(lambda V, N: .05 * nz(V, .9, 3) + .02 * nz(V, 3.5, 5)); v, f = fewer(V, F, 2600); T.add((v, f, None), 'hide_', fine=(V, n))
    for p, d, u, r in N: u = unit(u - d * (u @ d)); s = np.cross(d, u); b = p - d * r * .5 + u * r * .62; q = np.array([b - s * r * .8, b + s * r * .8, b + d * r * 1.1 + s * r * .72 + u * r * .1, b + d * r * 1.1 - s * r * .72 + u * r * .1, b + d * r * .4 + u * r * .34]); T.add((q, np.array([(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)]), None), 'claw')
    k, e = a['shinL'], a['footL']; d = unit(k - e); P = [e + d * t for t in (.80, 1.5, 2.6, 3.8, 4.6)]; m = tube(spline(P, 4), np.interp(np.linspace(0, 1, 17), [0, .3, 1], [.86, .70, .92]), 16, False, 0, None, lambda x, i: 1 + .10 * math.sin(x * 6 + i * .15)); T.add(m, 'shirt'); T.add((m[0] * 1., m[1][:, ::-1], None), 'dark_'); [T.spot(p, .35, (.40, .16, .12), .4, .6) for p, *_ in N]; return T


# ------------------------------------------------------------------------------------------------ who waits outside the bride's door
@make
def lair_suitor():
    """One of her suitors. He has had a key cut. He has been standing in the corridor since he was young, and has kept his hat on."""
    import quickbody as QB
    return QB.body('lair_suitor', tall=1.92, wide=.82, gaunt=.9, bulk=.8, hump=.25, lean=9, neck=1.25, tilt=(4, 0, 9), head='old+tallhat', wears=[('breeches', (.060, .058, .070)), ('boots', (.045, .036, .032)), ('shirt', (.360, .345, .320)), ('frock', (.070, .078, .105)), ('sash', (.300, .070, .085))], R='key', L='bell', skin=(.300, .285, .270), blood=.35)


# ------------------------------------------------------------------------------------------------ what Mrs Pym has left standing inside the king
HOME = dict(oak=('P2:oak_planks', (.250, .165, .100), .9, .75), paint=('P2:oak_planks', (.150, .235, .170), .9, .7), cloth=('OWN:linen', (.340, .320, .280), .9, .92), check=('OWN:linen', (.150, .185, .215), .9, .92), china=('OWN:lime', (.600, .590, .550), .5, .35), brassy=(None, (.55, .40, .16), 1, .4, .7), lamplight=(None, (1., .60, .20), 1, .6, 0, 0, .9), glass_=(None, (.62, .56, .42), 1, .2), soil=('LAID:fen', (.150, .105, .075), 1., .95), stone_=('TEX:dirt_2', (.260, .240, .220), .8, .9), dark_=(None, (.02, .017, .016), 1, .9), felt=('P2:wool_blanket', (.330, .120, .090), 1.4, .95))
def chair(T, c, yaw, g):
    """A kitchen chair with a rush seat."""
    P = lambda *p: put((np.array([p], float), np.zeros((0, 3), int), None), c, (0, yaw, 0))[0][0]
    for x in (-.24, .24): T.add(tube([P(x, 0, .24), P(x, .50, .22)], .030, 6), 'oak'); T.add(tube([P(x, 0, -.24), P(x, .5, -.23), P(x * .96, 1.12, -.32)], .032, 6), 'oak')
    T.add(put(lump((.31, .035, .29), g, (0, .51, 0), .1, 2), c, (0, yaw, 0)), 'cloth'); [T.add(tube([P(-.24, y, -.27 - .05 * (y - .6)), P(0, y + .03, -.31), P(.24, y, -.27 - .05 * (y - .6))], .026, 5), 'oak') for y in (.72, .90, 1.06)]


@make
def lair_legs_table():
    """Laid for two. The lamp is on; she thinks of it every night."""
    T = Thing('lair_legs_table', 643, sat=.92, light=1.06, two=2, out=768, blood=0); g = T.g; dye(T, **HOME); H = .92; n, m = 24, 7; V, U = [], []
    for j in range(m + 1):
        for i in range(n + 1): a, t = i / n * TAU, j / m; r = min(1, t / .62) * 1.12; dn = max(0, t - .62) / .38 * .52; f = 1 + .055 * math.sin(a * 9) * (dn > 0) * dn / .5; V.append((math.sin(a) * (r + .05 * dn) * f, H - dn, math.cos(a) * (r + .05 * dn) * f)); U.append((math.sin(a) * (r + dn), math.cos(a) * (r + dn)))
    V, U = np.array(V), np.array(U); G = grid(None, n, m); G = G if normals(V, G)[:n * 3, 1].sum() > 0 else G[:, ::-1]; b = ((G % (n + 1)).min(1) // 2 + (G // (n + 1)).min(1)) % 2 == 0; [T.add((V, np.vstack([G[k], G[k][:, ::-1]]), U), s) for k, s in ((b, 'check'), (~b, 'cloth'))]
    T.add(tube([(0, 0, 0), (0, .3, 0), (0, .9, 0)], [.13, .09, .12], 8), 'oak'); [T.add(tube([(0, .28, 0), (math.sin(a) * .40, .16, math.cos(a) * .40), (math.sin(a) * .62, .02, math.cos(a) * .62)], [.07, .055, .05], 6), 'oak') for a in (0, TAU / 3, TAU * 2 / 3)]
    T.add(put(lathe([(0, 0), (.17, 0), (.19, .03), (.07, .07), (.06, .14), (.16, .20), (.17, .28), (.08, .33), (.06, .36), (0, .36)], 16), (0, H, 0)), 'brassy'); T.add(put(lathe([(.065, .36), (.12, .44), (.13, .54), (.085, .70), (.075, .86), (.068, .86)], 14), (0, H, 0)), 'glass_'); T.add(put(lathe([(0, .38), (.055, .44), (.075, .52), (.045, .62), (0, .74)], 8), (0, H, 0)), 'lamplight')
    T.add(put(lathe([(0, 0), (.17, .0), (.21, .08), (.20, .17), (.17, .20), (.185, .215), (.10, .255), (.03, .275), (.035, .31), (0, .32)], 14), (.10, H, .52)), 'dark_'); [T.add(tube([(.10 + s * .19, H + .15, .52), (.10 + s * .27, H + .17, .52), (.10 + s * .21, H + .09, .52)], .016, 5), 'dark_') for s in (-1, 1)]
    for s in (-1, 1): T.add(put(lathe([(0, .02), (.15, .02), (.255, .050), (.265, .038), (.15, .0), (0, .0)], 18), (s * .66, H + .010, .02)), 'china'); T.add(put(lump((.10, .045, .07), g, (0, 0, 0), .25, 1), (s * .66, H + .05, .02)), 'soil'); T.add(put(lathe([(0, 0), (.055, 0), (.085, .10), (.078, .10), (0, .02)], 12), (s * .50, H, -.34)), 'china'); T.add(beam((s * .66 - .25, H + .012, .05), (s * .66 - .25, H + .012, .27), .025, .008, g, 0, .001), 'brassy')
    chair(T, (-1.45, 0, .1), 96, g); chair(T, (1.40, 0, -.15), -84, g); T.spot((0, H, 0), .45, (.55, .36, .16), .35, .8); return T


@make
def lair_legs_door():
    """A front door, painted green, with a bell on it. There is no house. There does not have to be: he is very particular about the bell."""
    T = Thing('lair_legs_door', 644, sat=.92, light=1.06, two=2, out=768, blood=0); g = T.g; dye(T, **HOME); w, h = .62, 2.5; [T.add(beam((s * (w + .14), 0, 0), (s * (w + .14), h + .1, 0), .24, .30, g, .01, .004, up=(0, 0, 1)), 'oak') for s in (-1, 1)]; T.add(beam((-w - .42, h + .18, 0), (w + .42, h + .18, 0), .26, .38, g, .01, .004, up=(0, 0, 1)), 'oak'); T.add(beam((-w - .5, .06, .12), (w + .5, .06, .12), .7, .12, g, 0, .004, up=(0, 1, 0)), 'stone_')
    for s in (-1, 1): T.add(put(beam((-w - .5, 0, 0), (0, .44, 0), .52, .07, g, 0, .003, up=(0, 0, 1)), (0, h + .30, 0), (0, 0 if s < 0 else 180, 0)), 'oak')
    for i in range(5): x = -w + (i + .5) * w * 2 / 5; T.add(beam((x, .12, .02), (x, h + .04, .02), w * 2 / 5 - .012, .07, g, 0, .003, up=(0, 0, 1)), 'paint')
    [T.add(beam((-w, y, .075), (w, y, .075), .15, .04, g, 0, .003, up=(0, 0, 1)), 'paint') for y in (.45, 1.25, 2.1)]; T.add(put(lathe([(0, .10), (.05, .09), (.06, .05), (.03, .0)], 10), (w - .12, 1.22, .07), (90, 0, 0)), 'brassy'); T.add(beam((-.16, 1.05, .10), (.16, 1.05, .10), .07, .02, g, 0, .001, up=(0, 0, 1)), 'brassy')
    b = V3(w + .30, 1.95, .26); T.add(tube([(w + .14, 2.05, .12), (w + .30, 2.12, .24), b + UP * .06], .022, 6), 'brassy'); T.add(put(lathe([(0, .10), (.05, .09), (.09, .02), (.14, -.14), (.17, -.18), (.15, -.18), (.08, -.02), (0, .06)], 14), b), 'brassy'); T.add(tube([b - UP * .10, b - UP * .55], .012, 5), 'cloth'); T.add(lump((.035, .05, .035), g, b - UP * .58, 0, 1), 'check'); T.add(put(lump((.36, .02, .22), g, (0, .13, .32), .1, 2), (0, 0, 0)), 'cloth'); return T


@make
def lair_legs_grave():
    """Mr Pym, by the third bend, where it was quiet. She has put his slippers out."""
    T = Thing('lair_legs_grave', 645, sat=.92, light=1.05, two=2, out=512, blood=0); g = T.g; dye(T, **HOME); C = Clay(.035); C.path([(0, .04, -.75), (0, .12, -.2), (0, .12, .35), (0, .05, .85)], [.32, .42, .42, .30], .1, n=4, flat=((0, 1, 0), .72)); C.egg((0, -.45, 0), (2, .46, 2), None, .02, -1); V, F, N = C.skin(lambda V, N: .02 * nz(V, 6, 3) + .01 * nz(V, 14, 5)); v, f = fewer(V, F, 700); T.add((v, f, None), 'soil', fine=(V, N))
    T.add(beam((0, -.1, -.95), (0, 1.02, -.99), .62, .09, g, .02, .006, up=(0, 0, 1)), 'oak'); T.add(put(lump((.31, .20, .05), g, (0, 1.0, -.99), .05, 2), (0, 0, 0)), 'oak'); [T.add(beam((-.2, y, -.93), (.2 - .1 * (y < .6), y, -.93), .035, .02, g, 0, .001, up=(0, 0, 1)), 'dark_') for y in (.86, .72, .58)]
    for s in (-1, 1): D = Clay(.012); D.path([(s * .12, .05, .92), (s * .12, .05, 1.06), (s * .13, .06, 1.20)], [.042, .048, .052], .02, n=3); D.egg((s * .12, .10, .97), (.034, .05, .07), None, .008, -1); a, b, c = D.skin(None); q, r = fewer(a, b, 220); T.add((q, r, None), 'felt', fine=(a, c))
    T.add(put(lathe([(0, 0), (.06, 0), (.075, .10), (.05, .15), (.06, .18), (.05, .18), (0, .03)], 10), (.34, .02, -.6)), 'china'); [T.add(tube([(.34, .15, -.6), (.34 + .05 * math.sin(a), .34, -.6 + .05 * math.cos(a))], .006, 4), 'paint') for a in (0, 2, 4)]; [T.add(lump((.04, .03, .04), g, (.34 + .05 * math.sin(a), .36, -.6 + .05 * math.cos(a)), .2, 1), 'check') for a in (0, 2, 4)]; return T


@make
def lair_bride_plate():
    """The key, polished, on a plate. Under it, in jam, somebody has drawn a salt cellar, and underlined it."""
    T = Thing('lair_bride_plate', 419, sat=.9, light=1.08, two=2, out=512, blood=0); g = T.g; dye(T, china=('OWN:lime', (.600, .610, .620), .6, .35), blue_=(None, (.16, .28, .42), 1, .4), brassy=(None, (.62, .46, .20), 1, .28, .9), jam=(None, (.42, .02, .04), 1, .15)); T.add(lathe([(0, .02), (.34, .02), (.52, .07), (.56, .10), (.54, .115), (.36, .05), (0, .045)], 28), 'china'); ring(T, (0, .108, 0), .545, .012, 'blue_', n=28, m=5, rough_=0)
    J = lambda P, r=.014: T.add(tube(spline([(x, .054, z) for x, z in P], 4), r, 5, flat=.5), 'jam'); J([(-.10, .12), (-.12, -.02), (-.06, -.12), (.06, -.12), (.12, -.02), (.10, .12), (-.10, .12)]); J([(-.09, -.13), (0, -.20), (.09, -.13)]); J([(-.16, .20), (0, .22), (.17, .19)], .018); [T.add(lump(.013, g, (x, .06, z), 0, 1), 'jam') for x, z in ((-.03, -.15), (.03, -.15), (0, -.17))]
    y = .13; T.add(tube([(-.30 + .16 * math.sin(a), y, .02 + .16 * math.cos(a)) for a in np.linspace(0, TAU, 17)], .030, 7, cap=False), 'brassy'); T.add(tube([(-.14, y, .02), (.42, y - .02, .0)], .028, 7), 'brassy'); [T.add(beam((x, y - .02, .01), (x, y - .02, l), .05, .035, g, 0, .002), 'brassy') for x, l in ((.28, .16), (.36, .20), (.41, .13))]; return T


@make
def lair_krag_quilt():
    """Seven and a half metres of blanket, square, twenty-five patches, and somebody's stitches, as long as a hand. The next one is sewn to it, whichever way it is turned. One patch has come open."""
    T = Thing('lair_krag_quilt', 986, sat=.88, light=1.05, two=2, out=1024, blood=.05, land=('ash', .05)); g = T.g; dye(T, **KRAG); n = m = 20; V = np.array([(-3.75 + 7.5 * i / n, 0., 3.75 - 7.5 * j / m) for j in range(m + 1) for i in range(n + 1)]); quilted(T, V, V[:, [0, 2]] + 3.75, n, m, None, None, 1.5, .17, 1)
    def flat(a, d, l, w, y, stuff): s_ = np.array([-d[2], 0, d[0]]) * w / 2; a = V3(a[0], y, a[2]); e = a + d * l; T.add((np.array([a - s_, a + s_, e + s_, e - s_]), np.array([(0, 1, 2), (0, 2, 3)]), None), stuff)
    for k in range(6):
        for d, at in ((V3(1, 0, 0), lambda t, o: V3(t, 0, o)), (V3(0, 0, -1), lambda t, o: V3(o, 0, -t))):
            o = -3.75 + 1.5 * k; e = .06 * (1 if k == 0 else -1 if k == 5 else 0); flat(at(-3.75, o + e), d, 7.5, .11 if 0 < k < 5 else .12, .018 + .002 * (k % 2), 'seam')
            for i in range(20):
                if 0 < k < 5 and g.random() < .93: c = np.cross(d, UP); t = -3.75 + 7.5 * (i + .5) / 20 + g.normal(0, .02); p = at(t, o) - c * .17; flat(p + d * g.normal(0, .02), unit(c + d * g.normal(0, .18)), .34, .035, .060, 'thread')
    T.add(put(lump((.34, .10, .22), g, (0, 0, 0), .35, 1, 4.), (1.5, .11, -.75)), 'ticking'); return T


@make
def lair_krag_board():
    """The head of the bed. It was made for a hero's sleep, with posts like towers and the arms of the Left Wing on it, and it has been slept against for ninety years."""
    T = Thing('lair_krag_board', 988, sat=.88, light=1.02, two=2, out=1024, blood=0, land=('ash', .06)); g = T.g; dye(T, **{**KRAG, 'woodwork': ('P2:oak_planks', (.082, .060, .048), 2.6, .75)}, wood2=('P2:oak_planks', (.058, .043, .036), 2.6, .75), gilt=(None, (.36, .25, .10), 1, .5, .6)); W = 8.4
    for s in (-1, 1):
        T.add(put(lathe([(1.05, -.3), (1.05, 1.2), (.86, 1.5), (.74, 2.2), (.92, 4.6), (.70, 7.2), (.98, 7.5), (.98, 8.0), (.60, 8.4), (.80, 9.4), (1.02, 10.2), (.72, 11.2), (.24, 11.8), (0, 12.1)], 16), (s * W, 0, 0)), 'woodwork'); [T.add(tube([(s * W + math.sin(a) * r, y, math.cos(a) * r) for a in np.linspace(0, TAU, 17)], .10, 5, cap=False), 'gilt') for y, r in ((1.35, 1.0), (7.75, 1.04), (9.0, .80))]
    for i in range(14): x = -W + .9 + (i + .5) * (2 * W - 1.8) / 14; h = 8.6 + 1.9 * math.cos(x / W * 1.45); T.add(beam((x, .1, 0), (x + g.normal(0, .02), h, 0), 1.16, .42, g, .02, .03, .9, up=(0, 0, 1)), 'woodwork' if i % 3 else 'wood2')
    P = [(x, 8.75 + 1.95 * math.cos(x / W * 1.45), .10) for x in np.linspace(-W + .5, W - .5, 25)]; T.add(tube(P, .42, 9), 'wood2'); T.add(tube([V3(*p) + V3(0, -.52, .22) for p in P], .10, 6), 'gilt'); [T.add(beam((-W + .6, y, .30), (W - .6, y, .30), .34, .22, g, .01, .02, 1.2), 'wood2') for y in (2.2, 6.6)]
    # one wing, the left, and a sword it has never drawn
    for i in range(7): a = .15 + i * .20; c = V3(.6, 6.9, .34); d = V3(math.cos(a), math.sin(a) * .9, 0); T.add(tube(spline([c, c + d * (1.4 + i * .10) + V3(0, .12, .06), c + d * (3.4 - i * .16) + V3(0, -.25, .02)], 4), [.15, .24, .27, .26, .24, .20, .14, .07, .02], 6, flat=.35), 'gilt')
    T.add(tube([(0, 5.0, .36), (0, 9.4, .36)], [.17, .05], 6, flat=.5), 'bediron'); T.add(tube([(-.75, 8.9 - 3.2, .38), (.75, 8.9 - 3.2, .38)], .10, 6), 'gilt'); T.add(lump(.20, g, (0, 4.9, .36), 0, 2), 'gilt'); return T
