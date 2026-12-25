"""New suits of armour out of the ones we have: pieces of several suits on one body, things bolted on, struck into new metal, cut from new cloth, and one hand over all of it.

    . tools/meshy/env.sh; $PY tools/forge/armourer.py [suit ...] [--out DIR] [--jobs 2]        recipes: tools/forge/suitbook.py; costs nothing

A recipe:
  wear  {slot: 'class_suit'} or a pair (left, right) for shoulders, gloves and boots; `all` stands for every slot not named
  grow  {slot: factor}: that piece bigger or smaller round its own bone; for the helm (x, y, z) is allowed
  add   [(slot, thing, bone, way, lift, turn, size, look, more)]: bolted onto that piece and worn with it. bone 'arm*' does both sides, mirrored
        it stands where a line from the joint towards `way` (x, y, z; x points outwards) leaves the piece, `lift` metres above that (below: minus), its foot down and its top along `way`; turn is about its own axes, size its longest side in metres
        thing: a model's name, or a shape of ours (tools/forge/bolts.py, about ninety; each says there what it is and, in [brackets], what its parts are)
        look: None keeps the model's own paint; else one of LOOK's names (gold, iron, bone ...); a tuple of them gives each part of a shape its own
        more: up=1 (stays upright), free=1 (`way` is a plain offset from the joint), both=1 (a second one mirrored, on the same bone), hold='clav*' (goes with that bone although it is placed from the other: long things on a shoulder, which must not swing with the arm), off=(x, y, z) moves the start of the line, part=(from, to) of its height, tris=, stretch=(x, y, z), den= (how finely it is painted, 1: like the armour), and what the shape itself takes (bend=, n=, r= ...)
  dye   {metal, trim, cloth, leather, pale: a LOOK name or (r, g, b)}: what each stuff becomes; anything not named keeps its colour; dye_of: {suit: a dye for what came from that one}, dye_at: {slot: a dye for that piece}; both need name only what differs; gain: {suit: 1..5} how readily that one's paint is taken for metal (measured, when not said)
  slime 1: what is blue on a Slime Lord's own pieces is himself, and stays blue
  blood 0..1, mud 0..1, scuff 0..1 (bare edges), rust 0..1, frost / moss / wax 0..1: what has happened to it; dust (LOOK, 0..1): a powder that has settled; cracks (glowing LOOK, 0..1): light in the cracks of it; tiles (LOOK of the thread, size in metres): small plates sewn together
  lace  {slot: (LOOK of the threads, LOOK of what is behind[, how much lighter counts as thread, .02])}: a net or lace painted on that piece, told apart dot by dot
  fur   dict(of=[suits], look= a LOOK or several, hem=, dirt=, flow=(bone, offset)): the pale pelt of those suits, and anything of ours in those LOOKs, painted anew as long hair; light at the tips, dark at the roots, dirty up to `hem` metres above the road; it hangs down, or grows away from `flow`
  shave {slot: (height, lean[, radius])}: that piece is cut off so many metres above the joint of the head (plus lean times the way to the front), because a hat of ours sits there; with a radius only inside it, so that a collar does not come through a hood
  body  the suit whose bones it hangs on (else the chest's). A suit that takes the place of an old one of the same name reads the old one from tools/forge/source/
  A LOOK that shines (cinder, soul, flame ...) may be a dye too: then the embroidery glows.
  No suit comes out over 28,500 triangles: what is too much is thinned out of the armour, never out of what was bolted on. Scraps that touch nothing are dropped, and those that touch something are made to move with it; it says how many.
  Afterwards: node tools/tests/webs.mjs only=<suits> out=webs.json, and tools/forge/mend.py for any over 8000 cm2. A suit that is built again has forgotten its mending and its cuts (tools/forge/part.sh, always last). Suits already cut make poor cloth for new ones: UNCUT=<folder of uncut .glb files> is read before assets/models.
"""
import math, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow'), os.path.join(ROOT, 'tools', 'forge')]
import monsters as MO
import bolts
from monsters import I, FG, S, raster, spread, inside, step, LUM, turn, fewer, paper
from bolts import SHAPES
MOST = 28500; SLOTS = I.SLOTS; ARMS = ['clav', 'arm', 'fore', 'hand', 'fing', 'tip']; AT = dict(helm='head', chest='chest', legs='hips', shoulders='arm', gloves='fore', boots='shin')
# colour, how much metal, how rough
LOOK = dict(iron=((.17, .165, .17), .9, .46), black=((.055, .052, .060), .85, .34), steel=((.44, .45, .48), 1, .30), silver=((.70, .71, .74), 1, .22), gold=((.66, .43, .15), 1, .33), brass=((.46, .33, .14), 1, .42), copper=((.50, .275, .165), 1, .40), rose=((.64, .42, .34), 1, .32), verdigris=((.175, .265, .235), .20, .74), bone=((.47, .40, .29), 0, .62), ivory=((.58, .53, .43), 0, .46), porcelain=((.62, .62, .61), 0, .20), blood=((.33, .022, .022), 0, .30), lacquer=((.36, .028, .024), .10, .20), wine=((.22, .020, .040), 0, .72), obsidian=((.040, .038, .046), .25, .12), jade=((.13, .38, .25), 0, .20), teal=((.050, .22, .23), 0, .70), navy=((.040, .065, .18), 0, .72), violet=((.17, .060, .30), 0, .66), tallow=((.74, .67, .52), 0, .36), ash=((.23, .225, .225), 0, .86), linen=((.44, .39, .31), 0, .88), white=((.57, .55, .52), 0, .82), ochre=((.52, .31, .070), 0, .80), rust=((.33, .15, .070), .35, .82), moss=((.18, .23, .080), 0, .86), hide=((.20, .115, .065), 0, .74), tar=((.075, .058, .050), 0, .60), wax=((.56, .47, .33), 0, .40), frost=((.38, .55, .68), .15, .20), rime=((.52, .60, .66), 0, .44), ember=((.95, .30, .05), 0, .50), rubble=((.32, .30, .28), 0, .88), flesh=((.50, .17, .14), 0, .42), pearl=((.60, .57, .59), .35, .20), lead=((.27, .285, .32), .8, .52), amber=((.70, .36, .06), 0, .20), ink=((.035, .040, .075), 0, .60), pink=((.66, .33, .36), 0, .60), sand=((.52, .42, .28), 0, .84))
LOOK |= dict(wood=((.26, .17, .10), 0, .78), oak=((.19, .115, .065), 0, .70), straw=((.54, .42, .21), 0, .84), reed=((.30, .30, .13), 0, .84), rope=((.40, .32, .20), 0, .88), sack=((.33, .265, .185), 0, .92), paper=((.60, .53, .40), 0, .84), canvas=((.38, .35, .28), 0, .88), coral=((.60, .25, .19), 0, .48), slate=((.15, .17, .20), 0, .60), marble=((.52, .51, .49), 0, .36), soil=((.115, .080, .055), 0, .94), charcoal=((.092, .088, .090), 0, .82), sulphur=((.64, .54, .15), 0, .42), bronze=((.38, .25, .11), 1, .40), tawny=((.33, .20, .105), 0, .80), feather=((.50, .43, .33), 0, .78), bottle=((.040, .125, .080), 0, .60), indigo=((.060, .078, .21), 0, .78), oxblood=((.25, .042, .034), 0, .55), cardinal=((.40, .035, .030), 0, .74), fungus=((.36, .115, .10), 0, .50), gill=((.55, .47, .37), 0, .70), silk=((.60, .58, .54), 0, .42), beetle=((.030, .19, .18), .85, .24), plum=((.15, .045, .12), 0, .68), oilskin=((.030, .048, .080), 0, .36), glaze=((.60, .60, .58), 0, .16), blueglass=((.05, .12, .40), 0, .12), olive=((.16, .17, .075), 0, .80), burnt=((.095, .080, .072), 0, .88))
LOOK |= dict(redfur=((.235, .088, .042), 0, .86), basalt=((.120, .108, .105), 0, .78), felt=((.085, .072, .066), 0, .90), limewash=((.55, .54, .50), 0, .70), swamp=((.085, .13, .085), 0, .70), ironwood=((.13, .085, .060), 0, .66), nightblue=((.030, .042, .115), 0, .60), faded=((.42, .29, .26), 0, .86), peat=((.095, .070, .050), 0, .86), oldiron=((.17, .105, .075), .55, .58), bark=((.155, .115, .080), 0, .88), umber=((.21, .125, .070), 0, .78), cream=((.50, .44, .34), 0, .74), beetleblack=((.028, .026, .032), .5, .20), crow=((.035, .036, .048), 0, .42), blacklacquer=((.034, .032, .038), .1, .22), clay=((.30, .135, .075), 0, .84), sand=((.44, .335, .205), 0, .88), blackcoat=((.046, .044, .052), 0, .62), pelt=((.54, .51, .45), 0, .90), furroot=((.235, .222, .205), 0, .92), foxfur=((.40, .150, .055), 0, .88), husk=((.30, .20, .085), .15, .34), oliveskin=((.150, .140, .070), 0, .40), frostcloth=((.33, .37, .41), 0, .66), navyiron=((.045, .070, .155), .55, .40), slag=((.175, .165, .175), .85, .46), scorched=((.27, .185, .105), 0, .86), alabaster=((.48, .42, .32), 0, .34), horn=((.19, .145, .095), 0, .36), lichen=((.26, .31, .20), 0, .86))
LOOK |= dict(redglass=((.34, .022, .020), 0, .12), sunglass=((.62, .34, .075), 0, .14), seaglass=((.08, .32, .30), 0, .12), nightglass=((.035, .095, .33), 0, .12))
LOOK |= dict(flame=((.60, .28, .06), 0, .5), soul=((.08, .34, .26), 0, .4), hex=((.24, .07, .45), 0, .4), cinder=((.50, .11, .015), 0, .5), rimefire=((.06, .22, .48), 0, .4), gore=((.50, .02, .012), 0, .3))
GLOW = dict(flame=((1., .55, .16), 1.), soul=((.25, 1., .75), .9), hex=((.55, .18, 1.), .9), cinder=((1., .28, .04), 1.), rimefire=((.16, .46, .95), .62), gore=((1., .05, .02), .55), redglass=((1., .06, .03), .055), sunglass=((1., .52, .10), .12), seaglass=((.15, .80, .72), .12), nightglass=((.10, .28, 1.), .055))


def aim(d):
    """Turns +Y towards d, and +Z as near to the front as that allows."""
    y = d / np.linalg.norm(d); z = np.array([0, 0, 1.]) - y[2] * y; z = z if np.linalg.norm(z) > .2 else np.array([0, 1., 0]) - y[1] * y; z /= np.linalg.norm(z); return np.column_stack([np.cross(y, z), y, z])
def hit(o, d, host):
    """How far from the joint a line leaves the piece for good."""
    far = 0
    for p in host:
        a, b, c = (p['V'][p['F'][:, i]] for i in range(3)); e1, e2 = b - a, c - a; h = np.cross(d, e2); k = (e1 * h).sum(1); ok = np.abs(k) > 1e-12; f = np.where(ok, 1 / np.where(ok, k, 1), 0); w = o - a; u = f * (w * h).sum(1); q = np.cross(w, e1); v = f * (q @ d); t = f * (e2 * q).sum(1); t = t[ok & (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001) & (t > 0) & (t < .7)]; far = max(far, t.max() if len(t) else 0)
    return far


def normals(V, F, hard=.45):
    """Smooth where it is round, sharp where it turns: corners sharper than that get vertices of their own."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; key = np.unique(np.round(V * 2e4).astype(int), axis=0, return_inverse=True)[1].reshape(-1); f = np.arange(len(F)).repeat(3); k = key[F.ravel()]; o = np.argsort(k, kind='stable'); out = np.zeros((len(F) * 3, 3)); a = 0; ks = k[o]
    while a < len(o):
        b = np.searchsorted(ks, ks[a], 'right'); g = o[a:b]; m = n[f[g]]; w = (m @ m.T) > hard; out[g] = w @ m; a = b
    return out / (np.linalg.norm(out, axis=1, keepdims=True) + 1e-12)
def shape(name, part=None, **k):
    """One of bolts.py's shapes, or one of its parts: points, normals, paint coordinates, triangles, and where its paint would lie if it were cut out and pressed flat, in its own metres."""
    M = SHAPES[name](**k); L = M if isinstance(M, list) else [M]; V, U, F = L[part or 0]; whole = np.ptp(np.concatenate([m[0] for m in (L[:1] if name == 'candle' else L)]), 0).max()
    a, b = U[F[:, 1]] - U[F[:, 0]], U[F[:, 2]] - U[F[:, 0]]; back = a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0] < 0   # front and back drawn on one spot would spoil each other's shade: the back gets paint of its own
    if .02 < back.mean() < .98: F = F + len(V) * back[:, None]; V, U = np.concatenate([V, V]), np.concatenate([U, U])
    A = V[F[:, 1]] - V[F[:, 0]]; F = F[np.linalg.norm(np.cross(A, V[F[:, 2]] - V[F[:, 0]]), axis=1) > 1e-9]; N = normals(V, F, .96 if name in bolts.FACET else .45); K = np.column_stack([F.ravel(), np.round(N * 400).astype(int)]); _, i, q = np.unique(K, axis=0, return_index=True, return_inverse=True); q = np.asarray(q).reshape(-1, 3); src = F.ravel()[i]
    e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); c = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(V), len(V))), directed=False)[1]; l = np.linalg.norm(V[e[:, 0]] - V[e[:, 1]], axis=1); d = np.abs(U[e[:, 0]] - U[e[:, 1]]) + 1e-9; X = np.zeros_like(U); lab = {}
    for j in range(2): w = d[:, j] ** 2 * (d[:, j] > 2 * d[:, 1 - j]); t = np.bincount(c[e[:, 0]], w * l / d[:, j], c.max() + 1); b = np.bincount(c[e[:, 0]], w, c.max() + 1); X[:, j] = U[:, j] * np.where(b > 0, t / np.maximum(b, 1e-12), .05)[c]
    X[:, 0] += np.unique(c, return_inverse=True)[1] * 7.; return V[src], N[i], U[src], q, X[src], whole


GRAIN = dict(wood='wood oak reed rope sack bone ivory horn paper', stone='rubble marble slate soil ash verdigris rust coral moss charcoal bronze', silk='white silk linen wine navy violet teal cardinal indigo canvas ochre sand feather', horn='')
def paint_of(look):
    """The paint of a shape of ours: one stuff, but not one tone. Fibres run along wood, bone and straw, clouds lie on stone and old metal, everything is darker at its foot."""
    c, mt, ro = LOOK[look]; n = 256; g = np.random.default_rng(len(look) * 7 + ord(look[0])); kind = next((k for k, v in GRAIN.items() if look in v.split()), ''); cloud = lambda a, b: (lambda x: x / x.std())(nd.gaussian_filter(g.normal(size=(n, n)), (a, b), mode='wrap')); v = np.linspace(0, 1, n)[:, None]
    x = dict(wood=cloud(40, 1.2) * .16 + cloud(60, 5) * .12, stone=cloud(14, 14) * .14 + cloud(3, 3) * .08 + cloud(1, 1) * .05, silk=cloud(30, 3) * .08 + cloud(10, 10) * .05).get(kind, cloud(18, 18) * .08 + cloud(2, 2) * .04); l = np.exp(x) * (.70 + .36 * np.clip(v * 1.6, 0, 1)); one = lambda q: np.broadcast_to(np.array(q, np.float32), (n, n, 3)).copy()
    if look in GLOW: l = 1 + x * .5
    return np.clip(one(c) * l[..., None], 0, 1).astype(np.float32), np.clip(one((1, ro, mt)) + (x * -.35)[..., None] * [0, 1, 0], 0, 1).astype(np.float32), one((.5, .5, 1))


# ------------------------------------------------------------------------------------------------ taking pieces
def loose(parts, s, gap=.0068):
    """Drops the scraps that touch nothing: some of the old suits have a strap or a shard hanging in the air beside them."""
    A = [p['V'][p['F']] for p in parts]; T = np.concatenate(A); w = np.unique(np.round(T.reshape(-1, 3) * 1e4).astype(int), axis=0, return_inverse=True)[1].reshape(-1, 3); n = w.max() + 1; e = np.concatenate([w[:, :2], w[:, 1:]]); c = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1][w[:, 0]]
    ar = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2; k = np.maximum(1, np.ceil(ar / (.007 * s) ** 2)).astype(int); g = np.random.default_rng(1); i = np.arange(len(T)).repeat(np.minimum(k, 160)); r = g.random((len(i), 2)); f = r.sum(1) > 1; r[f] = 1 - r[f]; P = np.concatenate([T[i, 0] + (T[i, 1] - T[i, 0]) * r[:, :1] + (T[i, 2] - T[i, 0]) * r[:, 1:], T.reshape(-1, 3)]); C = np.concatenate([c[i], c.repeat(3)])
    area = np.bincount(c, ar); near = np.full(len(area), 9.); small = np.flatnonzero((area < .035 * s * s) & (area > 0)); tree = cKDTree(P)
    # a scrap may hang on another scrap: whatever is linked, step by step, to something big stays
    q = np.flatnonzero(np.isin(C, small)); q = q[g.permutation(len(q))[:60000]]; pr = tree.query_ball_point(P[q], gap * s, return_length=False); a, b = [], []
    for j, L in zip(q, pr): u = np.unique(C[L]); a += [C[j]] * len(u); b += list(u)
    m = connected_components(coo_matrix((np.ones(len(a)), (a, b)), shape=(len(area),) * 2), directed=False)[1]; ok = np.bincount(m, area)[m] > .035 * s * s; o = 0; gone = 0
    for p in parts: k = len(p['F']); keep = ok[c[o:o + k]]; gone += k - keep.sum(); p['F'] = p['F'][keep]; o += k
    return gone
def settle(G, s, bn):
    """A scrap goes where the thing goes that it hangs on. At rest a torn end may touch the coat, and yet follow a bone of its own, so that it flies beside the legs as soon as they move: small islands take the grip of what they touch, long ones let go of it little by little towards their free end."""
    g = np.random.default_rng(2); V = np.concatenate([q['V'] for q in G]); W = np.concatenate([q['W'] for q in G]); o = np.cumsum([0] + [len(q['V']) for q in G]); F = np.concatenate([q['F'] + o[i] for i, q in enumerate(G)]); T = V[F]
    w = np.unique(np.round(V * 1e4).astype(int), axis=0, return_inverse=True)[1].ravel(); n = w.max() + 1; e = np.concatenate([w[F[:, :2]], w[F[:, 1:]]]); cw = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)[1]; cv = cw[w]; c = cv[F[:, 0]]
    ar = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2; area = np.bincount(c, ar, minlength=cw.max() + 1); k = np.clip(np.ceil(ar / (.008 * s) ** 2), 1, 200).astype(int); i = np.arange(len(F)).repeat(k); b = g.dirichlet((1, 1, 1), len(i)); P = (T[i] * b[..., None]).sum(1); Wp = (W[F[i]] * b[..., None]).sum(1); C = c[i]
    own = np.zeros((len(area), W.shape[1])); np.add.at(own, C, Wp); own /= np.maximum(np.bincount(C, minlength=len(area)), 1)[:, None]; fist = own[:, [bn.index(x + q) for q in 'LR' for x in ('hand', 'fing', 'tip')]].sum(1) if 'fingL' in bn else np.zeros(len(area)); todo = [x for x in np.argsort(-area) if 0 < area[x] < .075 * s * s and fist[x] < .3]; done = np.ones(len(area), bool); done[todo] = False; moved = 0; W = W.copy()
    for _ in range(8):
        if not todo: break
        m = done[C]; tree = cKDTree(P[m]); wt = Wp[m]; rest_ = []; new = []
        for x in todo:
            f = np.flatnonzero(C == x); d, j = tree.query(P[f]); near = d < d.min() + .006 * s
            if d.min() > .022 * s: rest_.append(x); continue
            new.append(x); host = wt[j[near]].mean(0); here = Wp[f][near].mean(0)
            if np.abs(host - here).sum() < .30: continue
            u = np.flatnonzero(cv == x); foot = cKDTree(P[f][near]).query(V[u])[0]; long = foot.max(); t = np.clip(1 - np.clip(long / s - .16, 0, .24) / .24 * foot / (long + 1e-9), 0, 1)[:, None]; W[u] = host * t + W[u] * (1 - t); fw = np.clip(1 - np.clip(long / s - .16, 0, .24) / .24 * cKDTree(P[f][near]).query(P[f])[0] / (long + 1e-9), 0, 1)[:, None]; Wp[f] = host * fw + Wp[f] * (1 - fw); moved += 1
        if not new: break
        done[new] = True; todo = rest_
    for i, q in enumerate(G): q['W'] = W[o[i]:o[i + 1]]
    return moved


def rest(m): n = m['names']; return {b: m['jp'][i] for i, b in enumerate(n)}
def onto(m, A, sA):
    """Where every vertex of a suit goes when it is hung on another body: what outfit.js does when a hero puts it on."""
    B = rest(m); s = B['neck'][1] / 1.5; k = sA / s; nx = {**{a + q: b + q for q in 'LR' for a, b in (('arm', 'fore'), ('fore', 'hand'), ('hand', 'fing'), ('fing', 'tip'), ('thigh', 'shin'), ('shin', 'foot'))}, **{f'sk{i}{a}': f'sk{i}{b}' for i in range(8) for a, b in ('ab', 'bc')}}; bn = m['names']; Rs, Ts = [], []
    for b in bn:
        x, n = nx.get(b), b
        if b[:3] == 'tip': x, n = b, 'fing' + b[-1]
        elif b[:2] == 'sk' and b[-1] == 'c': x, n = b, b[:-1] + 'b'
        R = np.eye(3)
        if x:
            u, v = B[x] - B[n], A[x] - A[n]; u /= np.linalg.norm(u) + 1e-12; v /= np.linalg.norm(v) + 1e-12; c = np.cross(u, v); d = u @ v
            if d > -.999: K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]]); R = np.eye(3) + K + K @ K / (1 + d)
        Rs.append(R); Ts.append(A[b] - R @ B[b] * k)
    R, T = np.array(Rs), np.array(Ts); W = m['W'] / (m['W'].sum(1, keepdims=True) + 1e-12); M = (R[m['J']] * W[..., None, None]).sum(1); t = (T[m['J']] * W[..., None]).sum(1); return np.einsum('nij,nj->ni', M, m['V']) * k + t, np.einsum('nij,nj->ni', M, m['N'])


KINDS = ('metal', 'trim', 'pale', 'leather', 'cloth')
def shine(O, m): return float(np.clip(.66 / max(np.quantile(O[..., 2][m], .88), .01), 1, 4.5))      # a suit whose painter was shy with metal is read by its own measure
def stuffs(B, O, gain=1.):
    """What each spot looks like it is made of: five shares."""
    mx, mn = B.max(-1), B.min(-1); l = B @ LUM; sat = (mx - mn) / (mx + 1e-3); warm = step(B[..., 0] - B[..., 2], .03, .14) * step(sat, .28, .52); red = step(B[..., 0] - np.maximum(B[..., 1], B[..., 2]) * 1.5, 0, .06); M = step(O[..., 2] * (1 + (gain - 1) * (1 - step(B[..., 0] - np.maximum(B[..., 1], B[..., 2]) * 1.25, 0, .04))), .30, .62)
    trim = warm * (1 - red) * step(l, .22, .38) * (.30 + .70 * M); metal = M * (1 - trim); r = 1 - np.clip(trim + metal, 0, 1); pale = step(l, .36, .56) * r; hide = warm * (1 - red) * step(.44 - l, 0, .10) * (r - pale) * .9; return np.stack([metal, trim, pale, hide, np.clip(r - pale - hide, 0, 1)], -1)
def surface(V, F, ids, X, m):
    """What the paint says, gathered over the skin itself: the mean of every triangle, handed to its corners, corners that share a place counted as one. In the sheet two neighbours may be an elbow and a hem; on the body they are not."""
    k = len(F); t = ids[m]; c = np.bincount(t, minlength=k); M = np.stack([np.bincount(t, X[..., i][m], k) for i in range(X.shape[-1])], 1); w = np.unique(np.round(V * 1e4).astype(int), axis=0, return_inverse=True)[1].reshape(-1); n = w.max() + 1; f = w[F]; C = sum(np.bincount(f[:, i], c, n) for i in range(3)); Y = np.stack([sum(np.bincount(f[:, i], M[:, j], n) for i in range(3)) for j in range(X.shape[-1])], 1) / np.maximum(C, 1e-9)[:, None]
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = e[e[:, 0] != e[:, 1]]; L = np.linalg.norm(np.stack([np.bincount(w, V[:, i], n) for i in range(3)], 1)[e[:, 0]] / np.bincount(w, minlength=n)[e[:, 0], None] - np.stack([np.bincount(w, V[:, i], n) for i in range(3)], 1)[e[:, 1]] / np.bincount(w, minlength=n)[e[:, 1], None], axis=1)
    A = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); D = np.asarray(A.sum(1)).ravel() + 1e-9; bare = C < 1
    for _ in range(6 if bare.any() else 0): Z = (A @ (Y * ~bare[:, None])) / np.maximum(A @ (~bare).astype(float), 1e-9)[:, None]; got = bare & (A @ (~bare).astype(float) > 0); Y[got] = Z[got]; bare &= ~got
    return Y, w, e, A, D, float(np.median(L)) if len(L) else .02
def smooth(Y, A, D, r):
    for _ in range(r): Y = .5 * Y + .5 * (A @ Y) / D[:, None]
    return Y
def regions(Y, e, n, rounds=170):
    """What each spot is made of, agreed on by neighbours over the skin of the piece, so a reflection painted on a breastplate does not turn into gold. Y: five shares, then the colour."""
    b, q0 = Y[:, 5:8], Y[:, :5] + .02; q0 = q0 / q0.sum(1, keepdims=True); d = np.exp(-np.abs(np.log(b[e[:, 0]] + .06) - np.log(b[e[:, 1]] + .06)).sum(1) * .9); A = coo_matrix((np.r_[d, d], (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)).tocsr(); D = np.asarray(A.sum(1)).ravel() + 1e-6; x = q0.copy()
    for _ in range(rounds): x = .12 * q0 + .88 * (A @ x) / D[:, None]; x = x ** 1.12; x /= x.sum(1, keepdims=True) + 1e-9
    return x


def big_enough(a, n):
    """Only marks that somebody drew: ornament and hems, not speckles."""
    L, k = nd.label(nd.binary_closing(a > .45, iterations=2)); z = np.bincount(L.ravel(), minlength=k + 1); z[0] = 0; return a * inside((z[L] >= n).astype(np.float32), np.ones(a.shape, bool), .7)
def dyes(B, O, m, Q, H0, l1, l2, d, gain=1.):
    """New stuffs for old. The drawing (folds, rivets, ornament) stays; the painter's big patches of light do not. Q: what each spot is made of, H0: what it looks like from close by, l1, l2: how light the skin round it is, two and ten centimetres wide."""
    here = stuffs(B, O, gain); l = B @ LUM; near = .30 * here + .70 * H0; W = np.maximum(Q, 1e-3) ** 2.2 * (near + .40); fine = here[..., 1] - H0[..., 1]; fp = here[..., 2] - H0[..., 2]; W[..., 1] = np.maximum(W[..., 1], big_enough(step(np.maximum(fine, fp * (Q[..., 2] < .5)), .20, .42), 110) * .92); stray = here[..., 2] * step(.45 - Q[..., 2], 0, .2); W[..., 2] *= 1 - .97 * step(.45 - Q[..., 2], 0, .2); W /= W.sum(-1, keepdims=True); W = np.stack([inside(W[..., i], m, .8) for i in range(5)], -1); W /= W.sum(-1, keepdims=True) + 1e-6
    ll = np.log(l + .03); b0 = inside(ll, m, 1.); faint = lambda a, t: np.sign(a) * np.maximum(np.abs(a) - t, 0); x = faint(ll - b0, .05) + faint(b0 - l1, .11) * 1.05 + (l1 - l2) * .42 + l2 * .10; x = x - np.median(x[m]); O = O.copy(); out = np.zeros_like(B); E = np.zeros_like(B)
    for i, k in enumerate(KINDS):
        w = W[..., i:i + 1]; v = d.get(k)
        if v is None: out += B * w; continue
        c, mt, ro = LOOK[v] if isinstance(v, str) else (v, None, None); c = np.array(c) * (.16 if isinstance(v, str) and v in GLOW and GLOW[v][1] > .5 else 1); k_ = np.interp(c @ LUM, (.10, .45), (1., .52)) * x; flat = np.exp(np.where(k_ > 0, .75 * np.tanh(k_ / .75), 1.3 * np.tanh(k_ / 1.3))); flat = flat * (1 - stray) + np.minimum(flat, 1.15) * stray; hi = np.clip(flat - 1.25, 0, 1.2)[..., None]; out += np.clip(c * flat[..., None] ** .85 + hi * (.05 + .30 * c), 0, 1) * w
        if v in GLOW if isinstance(v, str) else False: E += w * step(l, .04, .30)[..., None] * np.array(GLOW[v][0]) * GLOW[v][1] * .62
        if mt is not None: O[..., 2] += (mt - O[..., 2]) * w[..., 0]; O[..., 1] += (np.clip(ro - (flat - 1) * .10, .08, .95) - O[..., 1]) * w[..., 0]
    return out, O, E


def pack(parts):
    """One sheet for everything: each island of paint keeps its turn, so its relief stays true, and is laid close to the next."""
    import xatlas
    at = xatlas.Atlas()
    for p in parts: at.add_uv_mesh((p['pack'] * p['den']).astype(np.float32), p['F'].astype(np.uint32))
    po = xatlas.PackOptions(); po.rotate_charts = po.rotate_charts_to_axis = False; po.padding = 3; po.bilinear = True; po.texels_per_unit = 0; po.resolution = S; at.generate(pack_options=po)
    if at.atlas_count > 1 or max(at.width, at.height) > S * 1.02:
        lo, hi = 50., 4000.
        for _ in range(9):
            mid = (lo * hi) ** .5; a2 = xatlas.Atlas(); [a2.add_uv_mesh((p['pack'] * p['den']).astype(np.float32), p['F'].astype(np.uint32)) for p in parts]; po.texels_per_unit = mid; a2.generate(pack_options=po)
            if a2.atlas_count == 1 and max(a2.width, a2.height) <= S: lo, at = mid, a2
            else: hi = mid
    for i, p in enumerate(parts):
        vm, f, uv = at.get_mesh(i); vm = vm.astype(int); f = f.astype(int); t0, t1 = p['F'], vm[f]; back = ~np.stack([(t1 == t0[:, q]).all(1) for q in ([0, 1, 2], [1, 2, 0], [2, 0, 1])]).any(0); f[back] = f[back][:, ::-1];                     # the packer turns what was mirrored the other way round, which would show it from the inside
        uv = np.asarray(uv, float); lost = (uv * [at.width, at.height] < 1.6).all(1); w3 = p['V'][vm]; px = uv * [at.width, at.height]; side = lambda q: np.max([np.linalg.norm(q[f[:, a]] - q[f[:, b]], axis=1) for a, b in ((0, 1), (1, 2), (2, 0))], 0); l2, l3 = side(px), side(w3); torn = (l2 > 20) & (l2 > 9 * np.median(l2 / (l3 + 1e-9)) * l3); bad = np.flatnonzero(lost[f].any(1) | torn)
        if len(bad) and not lost.all():                                      # slivers without any paint of their own fall out of the packing: each takes one dot of its neighbour's
            t = f[bad]; good = np.flatnonzero(~lost); near = good[cKDTree(p['V'][vm[good]]).query(p['V'][vm[t]].mean(1))[1]]; own = np.where(~lost[t], t, -1).max(1); src = np.where(own >= 0, own, near); f = f.copy(); f[bad] = len(vm) + np.arange(len(bad) * 3).reshape(-1, 3); vm = np.concatenate([vm, vm[t.ravel()]]); uv = np.concatenate([uv, uv[src.repeat(3)]])
        p['new'] = dict(vm=vm, F=f, uv=uv * [at.width / S, at.height / S])
    return at


def density(V, UV, F): a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum(); e, f = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]; return (np.abs(e[:, 0] * f[:, 1] - e[:, 1] * f[:, 0]).sum() / (a + 1e-12)) ** .5
def looks(x):
    """The looks a bolted thing needs, one for each of its parts."""
    q = (*x, None, None)[7]; q = q if isinstance(q, tuple) else (q,); more = (*x, None, None)[8] or {}; return (*q, 'flame')[:2] if x[1] == 'candle' and not more.get('dead') else q


def make(name, r):
    cls = name.split('_')[0] if not name.startswith(('death_knight', 'arcane_sorcerer', 'carrion_witch', 'slime_lord', 'boomerang_knight', 'dragon_knight', 'totem_master')) else '_'.join(name.split('_')[:2]); wear = {s: r['wear'].get(s, r['wear'].get('all')) for s in SLOTS}; first = lambda v: v if isinstance(v, str) else v[0]; cache = {}; old = lambda f: next(q for q in (os.path.join(d, f + '.glb') for d in (os.path.join(ROOT, 'tools', 'forge', 'source'), os.environ.get('UNCUT', ''), os.path.join(ROOT, 'assets', 'models'))) if os.path.exists(q)); get = lambda f: cache.setdefault(f, I.load(old(f))); base = get(r.get('body') or first(wear['chest'])); at = rest(base); s = at['neck'][1] / 1.5; bn = list(I.PLAN); parts = []
    for slot in SLOTS:
        v = wear[slot]
        for f, side in ([(v, 0)] if isinstance(v, str) else [(v[0], 1), (v[1], -1)]):
            m = get(f); key = f + '~'; V, N = cache.setdefault(key, None) or cache.__setitem__(key, onto(m, at, s)) or cache[key]; ex = next(z['extras'] for z in m['G'].g['nodes'] if 'extras' in z); a, n = ex['cuts'][slot]; F = m['F'][a // 3:(a + n) // 3]
            if side: F = F[(V[F][:, :, 0].mean(1) * side) > 0]
            W = np.zeros((len(V), len(bn))); ix = np.array([bn.index(b) for b in m['names']]); np.add.at(W, (np.arange(len(V))[:, None], ix[m['J']]), m['W']); g = r.get('grow', {}).get(slot, 1)
            if g != 1:                                                       # bigger round its own bone, fading out where the next piece begins
                V = V.copy(); b = AT[slot]; L = [b] if b in at else [b + 'L', b + 'R']; o = V.copy()
                for q in L:
                    k = W[:, [bn.index(x) for x in ([q] if b in at and b != 'arm' else [q, *(['clav' + q[-1]] if b == 'arm' else [])])]].sum(1) if b != 'arm' else (o[:, 0] * (1 if q[-1] == 'L' else -1) > 0) * np.clip(1 - W[:, [bn.index(x + q[-1]) for x in ('hand', 'fing', 'tip')]].sum(1), 0, 1); V += k[:, None] * (o - at[q]) * (np.array(g, float) - 1)
            own = slot in r.get('dye_at', {}) or slot in r.get('lace', {}); parts.append(dict(slot=slot, src=f, V=V, N=N, UV=m['UV'] % 1.0000001, F=F, W=W, den=1., kind=0, sheet=f + '@' + slot if own else f))
    for slot, (h, lean, *wide) in r.get('shave', {}).items():                  # what would stick out through a hat or a hood
        for p in parts:
            if p['slot'] == slot and p.get('host', 1): M = [p['V'], p['N'], p['UV'], p['W']]; q = (p['V'] - at['head']) / s; p['F'] = I.clip(M, p['F'], np.maximum(h + lean * q[:, 2] - q[:, 1], np.linalg.norm(q[:, [0, 2]], axis=1) - wide[0] if wide else -9.)); p['V'], p['N'], p['UV'], p['W'] = M
    gone = loose(parts, s)
    sheets = {f: tuple(np.asarray(a) for a in paper(get(f.split('@')[0]), S)) for f in dict.fromkeys(p['sheet'] for p in parts)}
    dense = float(np.median([density(p['V'], p['UV'], p['F']) for p in parts]))   # how finely the armour itself is painted: what is bolted on follows it
    for a in [(*(*x, None, None)[:7], q, {**((*x, None, None)[8] or {}), 'piece': i}) for x in r.get('add', ()) for i, q in enumerate(looks(x))]:
        slot, thing, bone, way, lift, trn, size, look, more = a; more = dict(more); piece = more.pop('piece'); up = more.pop('up', 0); free = more.pop('free', 0); hold = more.pop('hold', None); both = more.pop('both', 0); off = np.array(more.pop('off', (0, 0, 0)), float); host = [p for p in parts if p['slot'] == slot and p.get('host', 1)]
        for q in ('LR' if bone.endswith('*') or both else ' '):
            b = bone.replace('*', q); sg = -1 if q == 'R' else 1
            if thing in SHAPES: V, N, UV, F, X, whole = shape(thing, piece, **{k: v for k, v in more.items() if k not in ('den', 'stretch')}); sh = ('plain', look or 'iron'); den = more.get('den', .8)
            else:
                m = get(thing); V, N, UV, F = m['V'], m['N'], m['UV'] % 1.0000001, m['F']; ex = next((z['extras'] for z in m['G'].g['nodes'] if 'extras' in z), {}); L = ex.get('lods'); F = F[:L[0][1] // 3] if L else F; sh = (thing, look); den = more.get('den', 1.); X = None
                if 'part' in more: y = (V[:, 1] - V[:, 1].min()) / np.ptp(V[:, 1]); f0, f1 = more['part']; Z = [V, N, UV]; F = I.clip(Z, F, y - f0); y = (Z[0][:, 1] - V[:, 1].min()) / np.ptp(V[:, 1]); F = I.clip(Z, F, f1 - y); V, N, UV = Z
                if more.get('tris'): F = fewer(V, F, more['tris'], .02)
                u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V, N, UV, F = V[u], N[u], UV[u], mp[F]
                V = V - (V.min(0) + V.max(0)) / 2 * [1, 0, 1] - [0, 0 if more.get('mid') else V[:, 1].min(), 0]; V = V - ([0, (V[:, 1].min() + V[:, 1].max()) / 2, 0] if more.get('mid') else 0)
            z = np.array(more.get('stretch', (1, 1, 1)), float); k = size * s / (whole * z.max() if thing in SHAPES else np.ptp(V * z, 0).max()); V = V * z * k; N = N / z; X = X * k if X is not None else None; R = turn(trn); V = V @ R.T; N = N @ R.T; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
            mir = np.array([sg, 1, 1.]); d = np.array(way, float) * mir; o = at[b] + off * mir * s
            if sg < 0: V, N, F = V * [-1, 1, 1], N * [-1, 1, 1], F[:, ::-1]
            if free: V = V + o + d * s + [0, lift * s, 0]
            else:
                d /= np.linalg.norm(d); t = hit(o, d, host)
                if not up: Q_ = aim(d); V, N = V @ Q_.T, N @ Q_.T
                V = V + o + d * (t + lift * s)
            W = np.zeros((len(V), len(bn))); W[:, bn.index(hold.replace('*', q) if hold else b)] = 1; parts.append(dict(slot=slot, src=thing, V=V, N=N, UV=UV, F=F, W=W, den=den * (dense if X is not None else dense / (density(V, UV, F) + 1e-9)), pack=X, kind=1 if thing in SHAPES else 0, sheet=sh, host=0))
            if sh not in sheets:
                if sh[0] == 'plain': sheets[sh] = paint_of(sh[1])
                else:
                    B, O, H = (np.asarray(x) for x in paper(get(thing), 512))
                    if look: c, mt, ro = LOOK[look]; l = B @ LUM; t = np.clip(l / (np.median(l[l > .02]) + 1e-3), 0, 2.6) ** .8; B = np.clip(np.array(c) * t[..., None], 0, 1); O = O.copy(); O[..., 2] = mt; O[..., 1] = np.clip(ro + (O[..., 1] - .5) * .3, .08, .95)
                    sheets[sh] = (B, O, H)
    # never more than a phone can carry: what is over is taken from the armour, where the change shows least
    n = sum(len(p['F']) for p in parts); suit = [p for p in parts if p.get('host', 1)]; m = sum(len(p['F']) for p in suit)
    if n > MOST:
        for p in suit: p['F'] = I.thin(p['V'], p['F'], len(p['F']) * max(.55, 1 - (n - MOST) / m), .004)
    # islands shared by two pieces of the same suit are laid down once
    groups = {}
    for i, p in enumerate(parts): groups.setdefault((p['sheet'], id(p['V'])) if p['src'] in cache and p['slot'] not in r.get('grow', {}) and p['kind'] == 0 and isinstance(p['sheet'], str) else ('own', i), []).append(p)
    G = []
    for L in groups.values(): q = L[0]; F = np.concatenate([p['F'] for p in L]); u = np.unique(F); mp = np.full(len(q['V']), -1); mp[u] = np.arange(len(u)); G.append(dict(V=q['V'][u], N=q['N'][u], UV=q['UV'][u], pack=(q['UV'] if q.get('pack') is None else q['pack'])[u], W=q['W'][u], F=mp[F], den=q['den'], kind=q['kind'], sheet=q['sheet'], slots=np.concatenate([np.full(len(p['F']), SLOTS.index(p['slot'])) for p in L])))
    sewn = settle([g for g in G if g['kind'] == 0 and isinstance(g['sheet'], str)], s, bn); ks = list(sheets); at_ = pack(G); V, N, UV, W, F, SL, KD, OU, SH, o = [], [], [], [], [], [], [], [], [], 0
    for g in G: x = g['new']; vm = x['vm']; V.append(g['V'][vm]); N.append(g['N'][vm]); W.append(g['W'][vm]); UV.append(x['uv']); OU.append(g['UV'][vm]); F.append(x['F'] + o); SL.append(g['slots']); KD.append(np.full(len(vm), float(g['kind']))); SH.append(np.full(len(vm), float(ks.index(g['sheet'])))); o += len(vm)
    V, N, UV, W, F, SL, KD, OU, SH = map(np.concatenate, (V, N, UV, W, F, SL, KD, OU, SH)); A, m = raster(UV, F, np.column_stack([OU, SH]).astype(float), S); out = [np.zeros((S, S, 3), np.float32) for _ in range(3)]; which = np.round(A[..., 2]).astype(int); mine = np.zeros((S, S), bool)
    for i, k in enumerate(ks):
        a = m & (which == i); u, v = A[a][:, 0], A[a][:, 1]; n = sheets[k][0].shape[0]; mine |= a & isinstance(k, tuple)
        for O_, X in zip(out, sheets[k]): O_[a] = np.column_stack([nd.map_coordinates(X[..., c], [v * n - .5, u * n - .5], order=1, mode='nearest') for c in range(3)])
    out[2][~m] = (.5, .5, 1); B, O, H = out; shining = np.zeros_like(B)
    first_ = (B.copy(), O.copy())
    if 'dye' in r:                                                            # each suit by its own light and shade, so that three of them come out as one
        for i, k in enumerate(ks):
            if not isinstance(k, str): continue
            a = m & (which == i); gain = r.get('gain', {}).get(k.split('@')[0], shine(O, a)) if a.any() else 1; f = np.flatnonzero((SH[F[:, 0]] == i)); u = np.unique(F[f]); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); f2 = mp[F[f]]; ids = np.full((S, S), -1); T_, hit_ = raster(UV[F[f]].reshape(-1, 2), np.arange(len(f) * 3).reshape(-1, 3), np.arange(len(f)).repeat(3)[:, None].astype(float), S); ids = np.round(T_[..., 0]).astype(int); a2 = a & hit_
            Y, w, e, A_, D_, L_ = surface(V[u], f2, ids, np.dstack([stuffs(B, O, gain), B, np.log(B @ LUM + .03)]), a2); Qv = regions(Y, e, len(Y)); r1, r2 = (int(np.clip(2 * (c * at['neck'][1] / 1.5 / L_) ** 2, 1, 120)) for c in (.016, .085)); near = smooth(Y[:, :5], A_, D_, 1); y1 = smooth(Y[:, 8:9], A_, D_, r1); y2 = smooth(Y[:, 8:9], A_, D_, r2); q = np.zeros((len(V), 12)); q[u] = np.column_stack([Qv, near, y1, y2])[w]
            X = raster(UV, F, q, S)[0]; B2, O2, E2 = dyes(B, O, a, X[..., :5], X[..., 5:10], X[..., 10], X[..., 11], {**r['dye'], **r.get('dye_of', {}).get(k.split('@')[0], {}), **r.get('dye_at', {}).get((k + '@').split('@')[1], {})}, gain)
            if r.get('slime') and k.startswith('slime_lord'): z = step(B[..., 2] - np.maximum(B[..., 0], B[..., 1]) * 1.2, .03, .14)[..., None]; B2 = B2 * (1 - z) + B * z; O2 = O2 * (1 - z) + O * z; E2 = E2 * (1 - z)
            z = r.get('lace', {}).get((k + '@').split('@')[1])                    # a net: told dot by dot, so that a thread stays a thread
            if z:
                g = np.log(B @ LUM + .03); g = g - inside(g, a, 14.); lo = z[2] if len(z) > 2 else .02; t = big_enough(step(inside(g, a, .9), lo, lo + .20), 300)[..., None]; c0, c1 = LOOK[z[1]], LOOK[z[0]]
                B2 = np.clip((np.array(c0[0]) * (1 - t) + np.array(c1[0]) * t) * np.exp(np.clip(g, -.9, .35) * .55)[..., None], 0, 1); O2 = O2.copy(); O2[..., 1] = c0[2] * (1 - t[..., 0]) + c1[2] * t[..., 0]; O2[..., 2] = c0[1] * (1 - t[..., 0]) + c1[1] * t[..., 0]
            B[a], O[a], shining[a] = B2[a], O2[a], E2[a]
    if 'fur' in r:                                                            # where the pelt lies: pale, grey and rough over three fingers' breadth, whatever spots the painter put on it
        pelt = np.zeros((S, S), np.float32); fl_ = r['fur'].get('look', 'pelt'); fl_ = fl_ if isinstance(fl_, tuple) else (fl_,); tone = np.zeros((S, S, 3), np.float32) + np.array(LOOK[fl_[0]][0], np.float32)
        for i, k in enumerate(ks):
            a = m & (which == i)
            if k[0] == 'plain' and k[1] in fl_: pelt[a] = 1; tone[a] = LOOK[k[1]][0]; continue
            if not isinstance(k, str) or k.split('@')[0] not in r['fur'].get('of', ()) or not a.any(): continue
            f = np.flatnonzero(SH[F[:, 0]] == i); u = np.unique(F[f]); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); f2 = mp[F[f]]; T_, hit_ = raster(UV[F[f]].reshape(-1, 2), np.arange(len(f) * 3).reshape(-1, 3), np.arange(len(f)).repeat(3)[:, None].astype(float), S); ids = np.round(T_[..., 0]).astype(int); B_, O_ = first_; l = B_ @ LUM; red = (B_.max(-1) - B_.min(-1)) / (B_.max(-1) + .02)
            Y, w, e_, A_, D_, L_ = surface(V[u], f2, ids, np.dstack([l, red, O_[..., 1]]), a & hit_); Y = smooth(Y, A_, D_, int(np.clip(2 * (.030 * s / L_) ** 2, 1, 90))); g = step(Y[:, 0], .29, .36) * step(.32 - Y[:, 1], 0, .06) * step(Y[:, 2], .56, .585); q = np.zeros((len(V), 1)); q[u, 0] = g[w]; pelt[a] = raster(UV, F, q, S)[0][..., 0][a]
        r = {**r, 'pelt': pelt, 'tone': tone}
    lit = [(which == i, GLOW[k[1]][0], GLOW[k[1]][1]) for i, k in enumerate(ks) if isinstance(k, tuple) and k[1] in GLOW]
    T, ao = finish(V, N, UV, F, W, KD, bn, at, s, (B, O, H), r, lit, shining)
    cuts, low, L, o, far = {}, {}, [], 0, []
    for i, sl in enumerate(SLOTS): f = F[SL == i]; cuts[sl] = [o, 3 * len(f)]; o += 3 * len(f); L.append(f)
    allin = o
    for i, sl in enumerate(SLOTS): b = KD[L[i][:, 0]] > .5; far.append(dict(V=V, F=np.concatenate([I.thin(V, f, len(f) * k, e) for f, k, e in ((L[i][~b], .21, .024), (L[i][b], .36, .013)) if len(f)])))
    loose(far, s, .016)
    for sl, p in zip(SLOTS, far):                                             # from afar: a corner whose plate is gone looks another way than what is left of it, and polished black then flashes white; it gets a direction of its own
        q = p['F']; fn = np.cross(V[q[:, 1]] - V[q[:, 0]], V[q[:, 2]] - V[q[:, 0]]); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-12; c = normals(V, q); c = c[1] if isinstance(c, tuple) else c; c = c.reshape(-1, 3); v = q.ravel(); bad = np.flatnonzero((N[v] * fn.repeat(3, 0)).sum(1) < .5)
        if len(bad):
            u, w = np.unique(np.column_stack([v[bad], np.round(c[bad] * 12)]).astype(int), axis=0, return_inverse=True); w = w.ravel(); n = np.zeros((len(u), 3)); np.add.at(n, w, c[bad]); q = q.copy().ravel(); q[bad] = len(V) + w; q = q.reshape(-1, 3); j = u[:, 0]
            V, N, UV, W, ao = np.concatenate([V, V[j]]), np.concatenate([N, n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)]), np.concatenate([UV, UV[j]]), np.concatenate([W, W[j]]), (np.concatenate([ao, ao[j]]) if ao is not None else None)
        low[sl] = [o, 3 * len(q)]; o += 3 * len(q); L.append(q)
    F = np.concatenate(L); pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}; ex = next(z['extras'] for z in base['G'].g['nodes'] if 'extras' in z)
    I.write(name, V, N, UV, F, W, bn, at, T, points=pts, height=ex['height'], parents=I.PLANTREE, ao=ao, regions_of={b: 'arm' + b[-1] for b in I.FINGERS}, cloth=ex.get('cloth', .1), neck=ex['neck'], cls=cls, cuts=cuts, whole=[0, allin], wholeLow=[allin, o - allin], cutsLow=low, kind='armourer'); f = os.path.join(FG.OUT, name + '.glb'); return f'{name}: {allin // 3} triangles, {os.path.getsize(f) // 1024} KB, sheet {at_.width}x{at_.height}' + (f', {gone} loose ones dropped' if gone else '') + (f', {sewn} scraps sewn on' if sewn else '')


def finish(V, N, UV, F, W, kind, bn, at, s, sheets, r, lit, shining):
    """One hand over all of it: shadow in the folds, bare metal on the edges, the grain of iron, hide and cloth, dirt from the road up, and somebody's blood."""
    B, O, H = sheets; ao = I.ambient(V, N, F, s); A, m = raster(UV, F, np.column_stack([V, N, ao, kind]).astype(float), S); idx = np.where(m); P, Nl, AO = A[..., :3], A[..., 3:6], A[..., 6]; ours = np.clip(A[..., 7], 0, 1); Nl = Nl / (np.linalg.norm(Nl, axis=-1, keepdims=True) + 1e-9); p, nl = P[idx], Nl[idx]; put_ = lambda v: (lambda z: (z.__setitem__(idx, v), z)[1])(np.zeros((S, S) + v.shape[1:], np.float32)); g_ = lambda k, d: r.get(k, d); fill = lambda a: spread(a, m)
    noise = lambda f, seed=0, o=3, st=(1, 1, 1): put_(MO.noise_points(np.ascontiguousarray(p / s * np.array(st, float)), 0, float(f), float(seed), o).astype(np.float32)); bend, px = MO.bends(P, Nl, m); k1, k2 = (inside(np.clip(bend, -400, 400), m, q) * px * q * 2.2 for q in (1.4, 4.)); crease = np.clip(step(-k1, .10, .55) * .7 + step(-k2, .10, .6), 0, 1.2); edge = np.clip(step(k1, .14, .60) * .6 + step(k2, .14, .65) * .7, 0, 1.) * (1 - .72 * ours)
    Mt = np.clip(O[..., 2], 0, 1); metal = step(Mt, .3, .6); l = B @ LUM; pale = step(l, .42, .62) * (1 - metal); crease = crease * (1 - .45 * pale); tri = np.abs(nl) ** 5; tri /= tri.sum(1, keepdims=True) + 1e-9; sc = 1 / (.26 * s); lay = lambda n: put_(sum(MO.look_up(MO.tile(n), u * sc + i * .37, v * sc) * tri[:, i:i + 1] for i, (u, v) in enumerate(((p[:, 2], -p[:, 1]), (p[:, 0], p[:, 2]), (p[:, 0], -p[:, 1]))))[:, 0].astype(np.float32)); G = lay('leather') * (1 - metal) * (1 - pale) * .9 + lay('steel') * metal * .7 + lay('bone') * pale * .8
    fl = fill(np.log(l + .04)); g = lambda a, q: nd.gaussian_filter(a, q); h = np.clip(sum(w * (g(fl, q) - g(fl, q * 4)) / (g(np.abs(fl - g(fl, q * 4)), q * 6) + .06) for q, w in ((.8, .22), (2., .34))), -2, 2)
    L = np.exp(h * .035 + G * .045 + noise(14, 7) * .05 - crease * .75 - (1 - AO) * .75); c = np.clip(B * L[..., None], 0, 1); R = np.clip(O[..., 1], .08, .96) + G * .035 + crease * .16 - edge * .06 + noise(24, 8) * .06; M = Mt * .96
    e = shining.astype(np.float32).copy(); hgt = h * .30 + G * .30 - crease * .3
    if 'fur' in r:                                                             # long hair: it lies the way it hangs, in locks, grey at the root and light at the tip
        fz = r['fur']; w = step(r['pelt'], .35, .65); q = p / s; hood = step(q[:, 1] - at['head'][1] / s, .06, .16)[:, None]; d = np.array([0, -1., -.12]) * (1 - hood) + np.array([0, -.40, -1.]) * hood; d = d + np.column_stack([q[:, 0] * 1.6, 0 * hood[:, 0], 0 * hood[:, 0]]) * (1 - hood); d = d if 'flow' not in fz else q - at[fz['flow'][0]] / s - np.array(fz['flow'][1]); d /= np.linalg.norm(d, axis=1, keepdims=True); axis_ = d; d = d - (d * nl).sum(1, keepdims=True) * nl; d /= np.linalg.norm(d, axis=1, keepdims=True) + .05
        np_ = lambda f, sd, o=1, sh=0.: MO.noise_points(np.ascontiguousarray(q + d * np.reshape(sh, (-1, 1))), 0, float(f), float(sd), o); warp = np_(9, 61, 2) * .03; hair = lambda f, sd, l, k=11: (lambda v: v / (v.std() + 1e-6))(sum(np_(f, sd, 1, t + warp) * (1 - abs(t) / l * .7) for t in np.linspace(-l, l, k))); big, fine, thin = hair(26, 62, .075), hair(62, 63, .05), hair(125, 64, .028)
        x = np.cross(nl, d); x /= np.linalg.norm(x, axis=1, keepdims=True) + 1e-6; g3 = np.array([.031, .031, .031]); al = 3.4                                              # locks: long cells, each with its root in the shade of the one above
        base_ = np.array([0, -1., -.12]) * (1 - hood) + np.array([0, -.40, -1.]) * hood; base_ /= np.linalg.norm(base_, axis=1, keepdims=True); base_ = axis_ if 'flow' in fz else base_; along = (q * base_).sum(1, keepdims=True); qq = q + base_ * along * (1 / al - 1) + np.column_stack([np_(14, 65, 2), np_(14, 66, 2), np_(14, 67, 2)]) * .010; lo = qq.min(0); G3 = np.stack(np.meshgrid(*[np.arange(lo[i], qq[:, i].max() + .04, .032) for i in range(3)], indexing='ij'), -1).reshape(-1, 3); G3 = G3 + np.random.default_rng(12).uniform(-.014, .014, G3.shape)
        D3, w3 = cKDTree(G3).query(qq, 2); gap_ = step((D3[:, 1] - D3[:, 0]) / 2, .0045, .0); run = np.clip(((qq - G3[w3[:, 0]]) * base_).sum(1) / .018, -1, 1); own = (np.sin(w3[:, 0] * 12.9898) * 43758.5) % 1; t = .58 + .085 * big + .11 * fine + .085 * thin + .12 * run + .12 * (own - .5) - .11 * gap_; t = np.where(t < .40, .40 - .20 * np.tanh((.40 - t) / .20), t); t = np.clip(t, 0, 1); two = r['tone'][idx].astype(float)[cKDTree(qq).query(G3)[1]][w3[:, 0]]; two = nd.gaussian_filter(fill(put_(two.astype(np.float32))), (1.6, 1.6, 0))[idx].astype(float) if len(np.unique(two[::97], axis=0)) > 1 else two; one = two * .42 + .012; tip = np.clip(two * 1.22 + .05 * two.max(1, keepdims=True) / .54, 0, .9)
        hue = one + (two - one) * step(t, .12, .56)[:, None]; hue = hue + (tip - hue) * step(t, .66, .98)[:, None]; hue = hue * (1 + .22 * np_(4, 68, 2))[:, None] * (1 + np.array([.03, 0, -.10]) * step(np_(2.5, 70, 2), -.2, .5)[:, None]); low = step(fz.get('hem', .62) - q[:, 1] + np_(11, 69, 2) * .16 + big * .035, 0, .34) * fz.get('dirt', .75); hue = hue * (1 - low[:, None]) + np.array([.150, .108, .070]) * (.55 + .75 * t)[:, None] * low[:, None]
        ww = w[idx][:, None]; cd = put_((hue * np.exp(-(1 - AO[idx]) * .85 - crease[idx] * .30)[:, None]).astype(np.float32)); W_ = w[..., None]; c = c * (1 - W_) + cd * W_; R = R * (1 - w) + .90 * w; M = M * (1 - w); metal = metal * (1 - w); Mt = Mt * (1 - w); O = O.copy(); O[..., 1] = O[..., 1] * (1 - w) + .9 * w; edge = edge * (1 - w); pale = pale * (1 - w) + w; hgt = hgt * (1 - w) + put_((fine * .55 + big * .40 + thin * .30 + run * .35 - gap_ * .4).astype(np.float32)) * .62 * w; H = H * (1 - .6 * W_) + np.array([.5, .5, 1.]) * .6 * W_
    wr = g_('scuff', .5); bare = np.clip(edge * (.55 + 1.3 * noise(34, 5, 2)) * 1.6 * wr, 0, 1) * (1 - pale * .8); sc_ = step(np.abs(noise(9, 71, 2, (1, .25, 1)) + noise(60, 72, 2, (.15, 1, .15)) * .5), .035, .0) * step(noise(6, 73, 2), .05, .3) * metal * wr; bare = np.maximum(bare, sc_ * .7); hard = np.maximum(metal, step(.42 - O[..., 1], 0, .12)); rub = np.where((hard > .5)[..., None], np.clip(c * 1.35 + np.array([.16, .155, .15]), 0, .95), np.clip(c * 1.30 + .05, 0, .95)); c = c * (1 - bare[..., None] * .8) + rub * bare[..., None] * .8; R -= bare * hard * .10; M = np.maximum(M, bare * hard * .85)
    ru = g_('rust', .15)
    if ru: k = step(noise(11, 9) * 1.2 + noise(34, 10) * .8 + crease * .55 + ru - .75, .0, .45) * metal * (1 - step(B[..., 0] - B[..., 2], .05, .14)); c = c * (1 - .75 * k[..., None]) + np.array([.22, .105, .050]) * (.75 + .3 * np.clip(G, -1, 1.5))[..., None] * .75 * k[..., None]; M *= 1 - .8 * k; R += (.84 - R) * k * .8; hgt += k * noise(90, 11, 2) * 1.2
    mu = g_('mud', .4); y = P[..., 1] / s; k = np.clip(step(.52 - y + noise(7, 21) * .35 + crease * .10, 0, .55) * mu + crease * .35 * mu, 0, .9); c = c * (1 - k[..., None] * .7) + np.array([.105, .080, .058]) * (.8 + .25 * np.clip(G, -1, 1))[..., None] * k[..., None] * .7; R += (.88 - R) * k * .7; M *= 1 - k * .7
    for n, col, ro, sd in (('frost', (.62, .80, .94), .34, 41), ('moss', (.18, .24, .085), .88, 45), ('wax', (.70, .58, .40), .34, 49), *([('dust', LOOK[r['dust'][0]][0], .9, 53)] if 'dust' in r else [])):
        t = r['dust'][1] if n == 'dust' else g_(n, 0)
        if t: up = Nl[..., 1] * .8 + crease * .35 + noise(6, sd) * .9 + noise(20, sd + 1) * .7; q = np.quantile(up[m], 1 - t * .8); k = step(up, q, q + .16); c = c * (1 - k[..., None] * .92) + np.array(col) * (.66 + .34 * AO + .10 * np.clip(G, -1, 1) + .25 * noise(60, sd + 2, 2))[..., None] * k[..., None] * .92; R += (ro - R) * k; M *= 1 - k * .95; hgt = hgt * (1 - k * .5) + k * (.9 + noise(70, sd + 3, 2) * 1.6)
    if 'tiles' in r:                                                           # little plates sewn edge to edge: courses round the body, joints broken like a wall's, thread in every corner
        lk, z = r['tiles']; X, Y, Z_ = (P[..., i] / s / z for i in range(3)); U = np.where(np.abs(Nl[..., 0]) > np.abs(Nl[..., 2]), Z_, X) * .82 + .5; row = np.floor(Y); U = U + .5 * (row % 2); fu, fv = np.abs(U - np.round(U)), np.abs(Y - np.round(Y)); flat = 1 - step(np.abs(Nl[..., 1]), .72, .9); on = (1 - ours) * flat * (1 - step(Mt, .4, .7)); line = np.maximum(step(fu, .055, .03), step(fv, .055, .03)) * on; knot = step(np.hypot(np.minimum(np.abs(fu - .10), 9), fv - .10), .055, .03) * on; own = (np.sin(np.floor(U + .5) * 12.9 + row * 78.2) * 43758.5) % 1; c = c * (1 + (own - .5) * .55 * on)[..., None] * (1 - .80 * line[..., None]); g3 = np.array(LOOK[lk][0]); q = np.maximum(knot, line * .55)[..., None]; c = c * (1 - q) + g3 * q; M = M * (1 - q[..., 0]) + q[..., 0]; R = R * (1 - q[..., 0]) + .36 * q[..., 0]; hgt += (step(np.minimum(fu, fv), .05, .16) * on - line) * 1.2
    if 'cracks' in r:                                                          # fire (or anything that shines) in the cracks of what he wears
        # cooled plates: the cracks run between them, so they are lines of one width, never blots
        lk, t = r['cracks']; pt = P / s; pt = pt + .012 * np.stack([noise(9, 81 + i, 2) for i in range(3)], -1); G = np.stack(np.meshgrid(*[np.arange(a, b, .095) for a, b in zip(pt.reshape(-1, 3).min(0), pt.reshape(-1, 3).max(0) + .1)], indexing='ij'), -1).reshape(-1, 3); G = G + np.random.default_rng(9).uniform(-.045, .045, G.shape)
        D, who = cKDTree(G).query(pt, 2); z = (D[..., 1] - D[..., 0]) / 2; on = step(noise(2.6, 83, 2) + t - .5, -.05, .16) * (1 - ours); k = step(z, .0042, .0016) * on; line = step(z, .0065, .0025) * (1 - ours); heat = step(z, .013, .004) * on * (1 - k); own = (np.sin(who[..., 0] * 12.9898) * 43758.5) % 1
        c = c * (1 + (own - .5) * .30 * (1 - ours))[..., None] * (1 - .6 * line[..., None]) * (1 - .5 * k[..., None]) + np.array(LOOK[lk][0]) * .3 * k[..., None]; e += (k * (.60 + .40 * step(noise(9, 84), -.3, .3)) + heat * .03)[..., None] * np.array(GLOW[lk][0]) * GLOW[lk][1]; hgt -= step(z, .011, .003) * (1 - ours) * 1.1
    bl = g_('blood', .2)
    if bl:
        ha = W[:, [bn.index(b) for b in bn if b[:4] in ('hand', 'fing', 'tipL', 'tipR', 'fore')]].sum(1); HA = raster(UV, F, ha[:, None].astype(float), S)[0][..., 0]; wh = HA * .55 + step(.45 * s - P[..., 1], 0, .4 * s) * .35 + step(Nl[..., 2], -.1, .7) * .14; nb = lambda *q: noise(*q) * 2.2; runs = step(nb(30, 15, 2, (1, .09, 1)) + nb(85, 16, 2, (1, .15, 1)) * .4 + wh * 1.4 + bl - 1.72, 0, .22); fleck = step(nb(80, 18, 2) + nb(12, 19) * .6 + wh * .9 + bl - 1.62, 0, .10); b = np.clip(np.maximum(runs, fleck * .9), 0, 1); c = c * (1 - b[..., None] * .82) + np.array([.17, .012, .009]) * b[..., None] * .82; M *= 1 - .9 * b; R += (.40 - R) * b * .8
    for a, col, k in lit: q = inside((a & m).astype(np.float32), m, .7) * (.55 + .9 * step(l, .05, .5)); e += q[..., None] * np.array(col) * k
    c = fill(np.clip(c, 0, 1)); c = np.clip(c + (c - np.dstack([g(c[..., i], 1.1) for i in range(3)])) * .55, 0, 1); hgt = nd.gaussian_filter(fill(hgt.astype(np.float32)), .5); gx, gy = np.gradient(hgt, axis=1), np.gradient(hgt, axis=0); b0 = H * 2 - 1; n = np.dstack([b0[..., 0] * 1.25 - gx * .26, b0[..., 1] * 1.25 + gy * .26, np.ones(m.shape)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); n = np.where(m[..., None], n, [0, 0, 1])
    im = lambda a, z: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((z, z), Image.LANCZOS if z >= S else Image.BOX); T = dict(base=(im(c, S), 86), orm=(im(fill(np.dstack([np.clip(.30 + .70 * AO, 0, 1), np.clip(R, .10, .97), np.clip(M, 0, 1)])), S // 2), 80), normal=(im(fill(n * .5 + .5), S), 82))
    if e.max() > .08: T['emissive'] = (im(fill(np.clip(e, 0, 1)), S if 'cracks' in r else S // 2), 86)
    return T, ao


def job(n): import suitbook; return make(n, suitbook.SUITS[n])


if __name__ == '__main__':
    import suitbook; a = sys.argv[1:]; J = 2
    for k in ('--out', '--jobs'):
        if k in a: i = a.index(k); v = a[i + 1]; del a[i:i + 2]; FG.OUT, J = (os.path.abspath(v), J) if k == '--out' else (FG.OUT, int(v))
    L = [n for w in a for n in ([k for k in suitbook.SUITS if k.startswith(w[1:])] if w[0] == '@' else [w])] or list(suitbook.SUITS)
    if len(L) == 1: print(job(L[0]))
    else:
        from concurrent.futures import ProcessPoolExecutor, as_completed; import multiprocessing as mp
        with ProcessPoolExecutor(J, mp_context=mp.get_context('fork')) as ex:
            Q = {ex.submit(job, n): n for n in L}
            for q in as_completed(Q): print(q.result() if not q.exception() else ('BROKE', Q[q], repr(q.exception())[:300]), flush=True)
