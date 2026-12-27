"""A hero's skeleton and skin made anew on the model he already has: the joints are put where his body has them, and his skin is hung on them by the weights of the male mannequin of the
Universal Animation Library, a body made to be moved by recordings (only its weights are used, none of its motion). Paint, far levels, the cuts of a suit and the cloth of a skirt stay as they are.
   py tools/rig/rerig.py fit  <joints.json> <model>...                 where the joints belong, measured on the body (writes nothing into the models)
   blender -b --factory-startup --python tools/rig/mannequin.py -- <UAL1_Standard.glb> <joints.json> <mannequin.npz>
   py tools/rig/rerig.py skin <joints.json> <mannequin.npz> [out folder] [from=folder] [only=model,model]   the new skeleton and weights into assets/models/<model>.glb (or into the folder). from=: the models as they were
       before the first time (their old weights say what is calf and what is coat): git show <commit>:assets/models/<model>.glb. What one suit needs and the others do not stands in SUIT
   py tools/rig/rerig.py line <mannequin.npz> <model>...   breeches under a coat: where a suit has no trousers above the thigh, one looks through the man at the first long step
   py tools/rig/rerig.py look <model>...                   does every point under the knee hang on its own shin, and does the leg stay under the belt?
What `fit` does, and why:
  the middle of the body is the middle: hips, spine, chest, neck and head at x = 0, and left and right the mirror of one another (where the model stands so);
  spine and chest where the recordings bend a back (45% and 70% of the way from the hips to the neck), not a hand's breadth under the neck;
  elbow, wrist, knee and ankle in the middle of the limb they turn, measured on the skin round them (at most 3 cm from where they were).
After the Ossuarian or the Seraph have been built anew here: py tools/rig/glove.py paladin_ossuarian paladin_seraph (their hands).
After the Pilgrim has been built anew here (skin, then line): py tools/rig/hold.py paladin_pilgrim (the flaps of his coat, the fold behind its vent)."""
import sys, os, json
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/models')
SPINE, CHEST = .45, .697                                                                 # of the mannequin: spine_02 and spine_03 between pelvis and neck
PAIRS = ['clav', 'arm', 'fore', 'hand', 'fing', 'tip', 'thigh', 'shin', 'foot']
# which mannequin bone is which of ours (a share to each)
def ours(n):
    s = 'L' if n.endswith('_l') else 'R' if n.endswith('_r') else ''
    if n in ('root', 'pelvis'): return {'hips': 1}
    if n == 'spine_01': return {'hips': .5, 'spine': .5}
    if n == 'spine_02': return {'spine': 1}
    if n == 'spine_03': return {'chest': 1}
    if n == 'neck_01': return {'neck': 1}
    if n == 'Head': return {'head': 1}
    for a, b in (('clavicle', 'clav'), ('upperarm', 'arm'), ('lowerarm', 'fore'), ('hand', 'hand'), ('thumb', 'hand'), ('thigh', 'thigh'), ('calf', 'shin'), ('foot', 'foot'), ('ball', 'foot')):
        if n.startswith(a): return {b + s: 1}
    return {('fing' if '_01_' in n else 'tip') + s: 1}                                    # the four fingers: the first joint, and the rest
# which part of the mannequin a part of the hero may take its weights from: an armpit is nearer to the arm than to the ribs, and must not hang on it
PART = {'torso': ('torso',), 'head': ('head', 'torso'), 'armL': ('armL', 'torso'), 'armR': ('armR', 'torso'), 'legL': ('legL', 'torso'), 'legR': ('legR', 'torso'), 'gear': None, 'extra': None}
def part(b):
    s = b[-1]
    if b in ('neck', 'head'): return 'head'
    if b[:-1] in ('arm', 'fore', 'hand', 'fing', 'tip'): return 'arm' + s
    if b[:-1] in ('thigh', 'shin', 'foot'): return 'leg' + s
    return 'torso'

def read(f):
    j, b = glb.load(f); N = j['nodes']; par = {c: i for i, n in enumerate(N) for c in n.get('children', [])}; W = {}
    def world(i):
        if i not in W: W[i] = np.array(N[i].get('translation', [0, 0, 0]), float) + (world(par[i]) if i in par else 0)
        return W[i]
    for i in range(len(N)): world(i)
    at = j['meshes'][0]['primitives'][0]['attributes']; names = [N[i]['name'] for i in j['skins'][0]['joints']]
    return dict(j=j, b=b, N=N, par=par, world={N[i]['name']: W[i] for i in range(len(N))}, names=names, at=at, P=glb.get(j, b, at['POSITION']).astype(float), R=glb.get(j, b, at['_REGION'])[:, 0] if '_REGION' in at else None,
                J=glb.get(j, b, at['JOINTS_0']).astype(int), Wt=glb.get(j, b, at['WEIGHTS_0']).astype(float) / 255, regions=N[0].get('extras', {}).get('regions', []))

def fit(m):
    """Where this body's joints belong."""
    X = {k: v.copy() for k, v in m['world'].items() if k in m['names']}; P = m['P']; R = m['R']; reg = m['regions']; cloth = (m['Wt'] * np.array([n.startswith('sk') for n in m['names']])[m['J']]).sum(1)
    for k in ('hips', 'spine', 'chest', 'neck', 'head'): X[k][0] = 0
    for k, u in (('spine', SPINE), ('chest', CHEST)): X[k] = X['hips'] + (X['neck'] - X['hips']) * u
    def centre(k, a, b, who, r=.16, slab=.045, most=.03):                                 # the joint k, into the middle of the skin round it, across the limb that runs from a to b
        ax = X[b] - X[a]; ax /= np.linalg.norm(ax); d = P[who] - X[k]; t = d @ ax; side = d - np.outer(t, ax); near = (abs(t) < slab) & (np.linalg.norm(side, axis=1) < r)
        if near.sum() < 12: return
        c = side[near]; mid = (c.max(0) + c.min(0)) / 2 * .5 + c.mean(0) * .5; l = np.linalg.norm(mid); X[k] = X[k] + mid * min(1, most / max(l, 1e-9))
    if R is not None:
        for s in 'LR':
            arm = R == reg.index('arm' + s); leg = (R == reg.index('leg' + s)) & (cloth < .3)
            centre('fore' + s, 'arm' + s, 'hand' + s, arm); centre('hand' + s, 'fore' + s, 'fing' + s, arm, r=.10); centre('shin' + s, 'thigh' + s, 'foot' + s, leg); centre('foot' + s, 'shin' + s, 'foot' + s, leg, r=.12) if False else None
            ank = leg & (abs(P[:, 1] - X['foot' + s][1]) < .04) & (np.hypot(P[:, 0] - X['foot' + s][0], P[:, 2] - X['foot' + s][2]) < .13)
            if ank.sum() > 12: c = np.array([(P[ank, 0].max() + P[ank, 0].min()) / 2, X['foot' + s][1], X['foot' + s][2]]); d = c - X['foot' + s]; X['foot' + s] += d * min(1, .03 / max(np.linalg.norm(d), 1e-9))
    if R is not None:                                                                     # the fingers go where the hand is, not into the tail of a sleeve: of the ways a hand can hang from this wrist, the one with most of the arm's skin close round it
        for s in 'LR':
            arm = P[R == reg.index('arm' + s)]; w = X['hand' + s]; f = X['hand' + s] - X['fore' + s]; f /= np.linalg.norm(f); best = None
            for u in np.linspace(0, 1, 9):
                for z in (-.25, 0, .25):
                    d = f * (1 - u) + np.array([0, -1, z]) * u; d /= np.linalg.norm(d); v = arm - w; t = np.clip(v @ d, .02, .17); n = (np.linalg.norm(v - np.outer(t, d), axis=1) < .04).sum()
                    if best is None or n > best[0]: best = (n, d)
            X['fing' + s] = w + best[1] * .105; X['tip' + s] = w + best[1] * .155
    for k in PAIRS:                                                                       # left and right are one man
        l, r = X[k + 'L'], X[k + 'R']; a = np.array([(l[0] - r[0]) / 2, (l[1] + r[1]) / 2, (l[2] + r[2]) / 2])
        if np.linalg.norm(l - r * [-1, 1, 1]) < .04: X[k + 'L'] = a; X[k + 'R'] = a * [-1, 1, 1]                     # unless the model itself stands with one foot before the other: then each side is its own
    return X

# how much of a point beside the hip may go with the thigh, by its height over the joint (metres): under the belt it is all trousers, at the belt it is a belt
SEAT = ([-.18, -.12, -.06, 0, .04, .08, .12], [1, .95, .86, .72, .56, .40, .28])

def seat(P, X, w, own, arm):
    """Trousers hang on a belt: what the thigh would carry away with every step stays with the pelvis, the more the higher it is."""
    for s in 'LR':
        k, h = own.index('thigh' + s), own.index('hips'); most = np.interp(P[:, 1] - X['thigh' + s][1], *SEAT); more = np.maximum(w[:, k] - most * w.sum(1), 0) * ~arm; w[:, k] -= more; w[:, h] += more
    return w

# What was wrong with ONE suit and what is done about it there (docs/critics/round10 and 11). A suit that is not named here is built as ever: each of these rules, tried on all nine, made some other suit worse.
#   ride    how much of the upper arm's hold on the plates of the shoulder stays with the arm; the rest rides on the collar bone, so that a plate with candles does not lie down when the arm goes up
#   sleeve  a hanging sleeve: how much of its tail stays behind at the upper arm when the forearm goes up; how much of its length past the wrist it keeps; and how much of it falls: he was modelled with his arms down, therefore
#           what hangs on the breast lies where the weight of the cloth would draw it
#   glue    a loose piece that lies wholly in this box goes with this one bone.  away: triangles with a corner in this box are taken out (near and far; 1: only cloth of the skirt)
#   slit    under this height no triangle spans from the skirt to a leg: it would stand between them like a sail
#   seat    breeches: so much higher at the waist, their upper ring stays at the back with the pelvis however high the thigh goes, and between the legs they get a seat (the mannequin has none: one saw through under the pouches)
#   flap    cloth that reaches behind the knee goes with the thigh.  hem: no strip of a skirt hangs from the wrong end.  hang: small things are stiff and go with what they are fixed to
SUIT = {
    'paladin_bluewindow': dict(flap=1, hem=1, hang=1),
    'paladin_candlemartyr': dict(ride=.67, hem=1, hang=1),
    'paladin_cathedral': dict(sleeve=(.4, .55, .25)),
    'paladin_ossuarian': dict(hem=1, glue=[((-.312, .24, -.022), (-.218, .465, .014), 'shinR'), ((-.335, .385, -.034), (-.28, .525, .03), 'shinR')],      # a tassel and a splinter of horn beside the right greave
                              away=[((.32, .27, .094), (.365, .35, .108), 1)]),                                                                             # a splinter of the hem that hangs on nothing, far level
    'paladin_pilgrim': dict(slit=.88, seat=.07, away=[((-.196, 1.215, -.26), (-.1755, 1.266, -.17), 0),                                                      # a shred on a hair of the cape, under the right armpit
                                                      ((.2, .34, -.1), (.36, .497, -.03), 1), ((.2, .5, -.066), (.36, .657, 0), 1)])}                       # the rag of the lining at the left knee, and the thread it hung on
def ease(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)          # 0 at a, 1 at b
def off(P, *way, on=0.):
    """How far each point is from a chain of joints; on: so much of the last piece's length further than its end."""
    best = np.full(len(P), 9.)
    for i, (a, b) in enumerate(zip(way, way[1:])): d = b - a; t = np.clip((P - a) @ d / (d @ d), 0, 1 + on * (i == len(way) - 2)); best = np.minimum(best, np.linalg.norm(P - a - np.outer(t, d), axis=1))
    return best

def flap(P, X, w, own):
    """Whatever hangs far from the leg is cloth, not calf: a tasset that reaches behind the knee stays one piece with its thigh and does not kick with the shin."""
    for s in 'LR':
        th, sh, ft = (own.index(k + s) for k in ('thigh', 'shin', 'foot')); far = ease(off(P, X['thigh' + s], X['shin' + s], X['foot' + s]), .13, .18) * (P[:, 1] > X['foot' + s][1] + .12); more = w[:, [sh, ft]] * far[:, None]; w[:, [sh, ft]] -= more; w[:, th] += more.sum(1)
    return w

def parts(f, n):
    """Which piece each point belongs to; f: triangles over n points."""
    return connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (n, n)), directed=False)[1]

def sleeve(P, X, w, own, arm, inv, f, tail, short, fall):
    """A wide sleeve hangs on the forearm, never on the fist, and falls back towards the elbow when the arm goes up. Beyond the wrist cloth and hand are two pieces: the one round the bones of the hand is the hand. short: how much of its length past the wrist the tail keeps."""
    Q = np.zeros((inv.max() + 1, 3)); Q[inv] = P; A = np.zeros(len(Q), bool); A[inv] = arm
    for s in 'LR':
        e, h, k, t = (X[q + s] for q in ('fore', 'hand', 'fing', 'tip')); i = {q: own.index(q + s) for q in ('arm', 'fore', 'hand', 'fing', 'tip')}; l = h - e; u = (Q - e) @ l / (l @ l); q = A & (Q[:, 0] * X['arm' + s][0] > 0); past = q & (u > .8); g = parts(f[past[f].all(1)], len(Q)); near = off(Q, h, k, t, on=1.); cloth = np.zeros(len(Q))
        for c in np.unique(g[past]): r = past & (g == c); cloth[r] = np.median(near[r]) > .08
        lone = past & (np.bincount(g, minlength=len(Q))[g] < 3); cloth[lone] = (near[lone] > .08)                 # corners of triangles that reach back over the line
        cloth = np.maximum(cloth, ease(off(Q, e, h), .055, .075) * (q & (u > .1) & (u <= .8))); c = cloth[inv]; palm = [i['hand'], i['fing'], i['tip']]; more = w[:, palm] * c[:, None]; w[:, palm] -= more; w[:, i['fore']] += more.sum(1)
        back = tail * c * ease(u[inv], .2, 1.); more = w[:, i['fore']] * back; w[:, i['fore']] -= more; w[:, i['arm']] += more; k = [i['fore'], i['arm']]; more = w[:, k] * (fall * c * ease(u[inv], .2, 1.))[:, None]; w[:, k] -= more; w[:, own.index('chest')] += more.sum(1); P -= np.outer(c * np.maximum(u[inv] - .9, 0) * (1 - short), l)
    return w

def hem(P, X, full, names):
    """A skirt hangs from the belt. Many a narrow strip had been given to one link of its chain from top to bottom, often to the lowest: its upper end came loose with every step. No point may hang further down the chain than its height says, but for a third of a link."""
    ya, yb, yc = (X['sk0' + c][1] for c in 'abc'); most = ease(-P[:, 1], -yb - .06, -yb + .06) + ease(-P[:, 1], -yc - .06, -yc + .06) + .35
    for k in range(8):
        i = [names.index(f'sk{k}{c}') for c in 'abc']; t = full[:, i].sum(1); l = (full[:, i[1]] + 2 * full[:, i[2]]) / np.maximum(t, 1e-9); low = l > most + 1e-6; l = np.minimum(l, most)
        full[low, i[0]] = (t * np.maximum(1 - l, 0))[low]; full[low, i[1]] = (t * (1 - abs(1 - l)))[low]; full[low, i[2]] = (t * np.maximum(l - 1, 0))[low]
    return full

def hang(Q, G, f, small=.20):
    """Small things do not bend: a candle, a buckle, a leaf, a tassel is one piece and goes with what it is fixed to, the nearest first, so that a tassel hangs on its cord, the cord on its ring and the ring on the breastplate.
    Q, G: every place once, and who holds it; f: the triangles between them."""
    g = parts(f, len(Q)); n = g.max() + 1; S = np.concatenate([Q, Q[f].mean(1)] + [(Q[f[:, a]] + Q[f[:, b]]) / 2 for a, b in ((0, 1), (1, 2), (2, 0))]); SG = np.concatenate([G, G[f].mean(1)] + [(G[f[:, a]] + G[f[:, b]]) / 2 for a, b in ((0, 1), (1, 2), (2, 0))]); who = np.concatenate([g] + [g[f[:, 0]]] * 4)
    lo, hi = np.full((n, 3), 9.), np.full((n, 3), -9.); np.minimum.at(lo, g, Q); np.maximum.at(hi, g, Q); d = hi - lo; loose = (d.max(1) < small) | ((d[:, 1] < .30) & (np.maximum(d[:, 0], d[:, 2]) < .07)); held = np.where(~loose[who])[0]; mine = {k: np.where(who == k)[0] for k in np.where(loose)[0]}
    def reach(k, ids, tree):                                                              # what touches holds; else a thing rather hangs by its upper end from something over it than stands on what is a little nearer below
        p = S[mine[k]]; r, i = tree.query(p); q = S[ids[i]]; c = r + np.where(r < .006, 0, .02 * (p[:, 1] < hi[k, 1] - .3 * d[k, 1]) + .03 * (q[:, 1] < p[:, 1] - .3 * r)); j = c.argmin(); return c[j], r[j], q[j], ids
    tree = cKDTree(S[held]); near = {k: reach(k, held, tree) for k in mine}
    while near:
        k = min(near, key=lambda o: near[o][0]); c, r, q, ids = near.pop(k); own = mine[k]
        SG[own] = SG[ids[np.linalg.norm(S[ids] - q, axis=1) < .010]].mean(0) if r < .06 else SG[own].mean(0); tree = cKDTree(S[own])
        for o in near:
            if np.maximum(lo[o] - hi[k], lo[k] - hi[o]).max() < near[o][0]: near[o] = min(near[o], reach(o, own, tree), key=lambda z: z[0])
    return SG[:len(Q)]

def weights(m, X, V, F, W, names):
    """The hero's skin hung on his bones by the mannequin's weights: every point takes those of the nearest place on the mannequin's skin, in the same part of the body."""
    own = [n for n in m['names'] if not n.startswith('sk')]; T = np.zeros((len(names), len(own)))
    for i, n in enumerate(names):
        for k, w in ours(n).items(): T[i, own.index(k)] = w
    Wo = W @ T; tri = V[F]                                                                # the mannequin's skin, sown thickly: corners, middles of edges and of faces
    S = np.concatenate([V, tri.mean(1), (tri[:, 0] + tri[:, 1]) / 2, (tri[:, 1] + tri[:, 2]) / 2, (tri[:, 2] + tri[:, 0]) / 2]); wt = Wo[F]
    SW = np.concatenate([Wo, wt.mean(1), (wt[:, 0] + wt[:, 1]) / 2, (wt[:, 1] + wt[:, 2]) / 2, (wt[:, 2] + wt[:, 0]) / 2]); cls = np.array([part(own[i]) for i in SW.argmax(1)])
    P = m['P']; out = np.zeros((len(P), len(own))); R = m['R']; reg = m['regions']; full = np.zeros((len(P), len(m['names']))); sk = np.array([n.startswith('sk') for n in m['names']]); old = np.zeros_like(full); np.add.at(old, (np.repeat(np.arange(len(P)), 4), m['J'].ravel()), m['Wt'].ravel())
    if R is not None:                                                                     # the regions were painted from outside and call the back of a calf "torso": what hung on a leg or a hand before is leg or hand
        R = R.copy(); body = old * ~sk; best = body.argmax(1); clear = (body.max(1) > .5 * old.sum(1)) & (R == reg.index('torso'))
        for i, n in enumerate(m['names']):
            if n[:-1] in ('thigh', 'shin', 'foot', 'fore', 'hand', 'fing', 'tip'): R[clear & (best == i)] = reg.index(part(n))
    for r, nm in enumerate(reg if R is not None else ['all']):
        who = (R == r) if R is not None else np.ones(len(P), bool); ok = PART.get(nm)
        if not who.any(): continue
        pick = np.isin(cls, ok) if ok else np.ones(len(S), bool); tree = cKDTree(S[pick]); d, i = tree.query(P[who], k=4); w = 1 / (d + .004) ** 2; w /= w.sum(1, keepdims=True); out[who] = (SW[pick][i] * w[..., None]).sum(1)
    # smoothed along the skin, so that no seam between two parts shows when he bends. Points that lie in one place (a seam of the paint) are one point
    key = np.round(P / 2e-4).astype(np.int64); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.ravel(); n = inv.max() + 1; I = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).ravel().astype(np.int64)
    whole = m['N'][0].get('extras', {}).get('whole'); I = I[whole[0]:whole[0] + whole[1]] if whole else I; f = inv[I].reshape(-1, 3); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.unique(np.concatenate([e, e[:, ::-1]]), axis=0)
    G = np.zeros((n, len(own))); cnt = np.bincount(inv, minlength=n)[:, None]; np.add.at(G, inv, out); G /= np.maximum(cnt, 1); deg = np.bincount(e[:, 0], minlength=n)[:, None]
    for _ in range(4): A = np.zeros_like(G); np.add.at(A, e[:, 0], G[e[:, 1]]); G = np.where(deg > 0, G * .5 + A / np.maximum(deg, 1) * .5, G)
    arm = np.isin(R, [reg.index('armL'), reg.index('armR')]) if R is not None else np.zeros(len(P), bool); mine = SUIT.get(m['N'][0]['name'], {})
    every = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).ravel().astype(np.int64); tri = inv[every].reshape(-1, 3); tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]             # every triangle of every level
    out = G[inv]; out /= np.maximum(out.sum(1, keepdims=True), 1e-9); out = seat(P, X, out, own, arm)
    if 'flap' in mine: out = flap(P, X, out, own)
    if 'sleeve' in mine: out = sleeve(P, X, out, own, arm, inv, tri, *mine['sleeve'])
    if 'ride' in mine:                                                                    # the plates of the shoulder slot, not the sleeve in it: that one goes on down the forearm
        on = np.zeros(len(P)); g = parts(tri, n)[inv]; [on.__setitem__(every[c['shoulders'][0]:sum(c['shoulders'])], 1) for c in (m['N'][0]['extras'][k] for k in ('cuts', 'cutsLow'))]
        for s in 'LR': a, c = own.index('arm' + s), own.index('clav' + s); plate = (np.bincount(g, out[:, own.index('fore' + s)]) / np.maximum(np.bincount(g), 1) < .05)[g]; more = out[:, a] * on * plate * (1 - mine['ride']); out[:, a] -= more; out[:, c] += more
    # the cloth of a skirt swings on its own chain of bones as before: that share stays, the body takes the rest
    cloth = old[:, sk].sum(1, keepdims=True)
    full[:, [m['names'].index(k) for k in own]] = out * (1 - cloth); full[:, sk] = old[:, sk]
    if 'hem' in mine and sk.any(): full = hem(P, m['world'], full, m['names'])
    if 'hang' in mine: H = np.zeros((n, full.shape[1])); H[inv] = full; Q = np.zeros((n, 3)); Q[inv] = P; full = hang(Q, H, tri)[inv]
    for lo, hi, bone in mine.get('glue', ()): g = parts(tri, n)[inv]; out = np.bincount(g, ((P < lo) | (P > hi)).any(1)); on = out[g] == 0; full[on] = 0; full[on, m['names'].index(bone)] = 1
    i4 = np.argsort(-full, 1)[:, :4]; w4 = np.take_along_axis(full, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0
    trim(m, full, mine); return i4, q

def trim(m, full, mine):
    """Takes out the triangles SUIT names, near and far: they shrink into a point, so that no range moves."""
    if not ('away' in mine or 'slit' in mine): return
    a = m['j']['meshes'][0]['primitives'][0]['indices']; t = glb.get(m['j'], m['b'], a).ravel().astype(np.int64).reshape(-1, 3); c = m['P'][t]; n = m['names']; cloth = full[:, [i for i, k in enumerate(n) if k.startswith('sk')]].sum(1)[t]; leg = full[:, [n.index(k + s) for k in ('thigh', 'shin', 'foot') for s in 'LR']].sum(1)[t]; gone = np.zeros(len(t), bool)
    for lo, hi, only in mine.get('away', ()): gone |= ((c >= lo) & (c <= hi)).all(2).any(1) & ((cloth.min(1) > .5) | (not only))
    if 'slit' in mine: gone |= (cloth.max(1) > .5) & (leg.max(1) > .5) & (c[..., 1].max(1) < mine['slit'])
    t[gone] = t[gone][:, :1]; glb.put(m['j'], m['b'], a, t.ravel()); print(f"  {m['N'][0]['name']}: {int(gone.sum())} triangles taken out")

def write(m, X, J4, W4, f):
    j, b, N = m['j'], m['b'], m['N']; idx = {n['name']: i for i, n in enumerate(N)}; W = dict(m['world']); W.update(X)
    for i, n in enumerate(N):                                                             # everything keeps its place in the world; only what a joint was moved by changes
        if i == 0 or 'mesh' in n: continue
        p = m['par'].get(i); n['translation'] = [round(float(v), 6) for v in (W[n['name']] - (W[N[p]['name']] if p not in (None, 0) else 0))]
    sk = j['skins'][0]; ib = np.tile(np.eye(4, dtype='f4'), (len(sk['joints']), 1, 1))
    for k, i in enumerate(sk['joints']): ib[k, 3, :3] = -W[N[i]['name']]
    glb.put(j, b, sk['inverseBindMatrices'], ib.reshape(-1, 16)); glb.put(j, b, m['at']['POSITION'], m['P']); glb.put(j, b, m['at']['JOINTS_0'], J4); glb.put(j, b, m['at']['WEIGHTS_0'], W4); glb.save(f, j, b)

def grow(m, new, faces):
    """More skin for a model: `new` = one array for every attribute, `faces` counts from 0 within it. They join the whole man and the cut of the legs, near and far; every other range moves along."""
    j, b, at = m['j'], m['b'], m['at']; n0 = len(m['P']); A = j['accessors']; ia = j['meshes'][0]['primitives'][0]['indices']; I = glb.get(j, b, ia).ravel().astype(np.int64); E = m['N'][0]['extras']; ranges = [E[k] for k in ('whole', 'wholeLow') if k in E] + [r for k in ('cuts', 'cutsLow') for r in E.get(k, {}).values()]; more = (faces + n0).ravel()
    def add(r):
        nonlocal I
        p = r[0] + r[1]; I = np.concatenate([I[:p], more, I[p:]])
        for q in ranges:
            if q is r: continue
            if q[0] >= p: q[0] += len(more)
            elif q[0] <= r[0] and q[0] + q[1] >= p: q[1] += len(more)
        r[1] += len(more)
    for whole, cuts in (('whole', 'cuts'), ('wholeLow', 'cutsLow')):
        if whole not in E: continue
        L, w = E.get(cuts, {}).get('legs'), E[whole]
        if L and w[0] <= L[0] < w[0] + w[1]: add(L)                                        # the man is the sum of his pieces
        else:
            add(w)
            if L: add(L)
    E['tris'] = E.get('tris', 0) + len(faces); data = {}
    for k, i in at.items():
        a, t, n, s, o = glb.where(j, i); v = np.concatenate([glb.get(j, b, i), np.asarray(new[k]).astype(t).reshape(-1, n)]); a['count'] = len(v)
        if 'min' in a: a['min'], a['max'] = v.min(0).tolist(), v.max(0).tolist()
        q = np.zeros((len(v), s), 'u1'); q[:, :t.itemsize * n] = v.view('u1').reshape(len(v), -1); data[a['bufferView']] = q.tobytes()
    a = A[ia]; assert n0 + len(new['POSITION']) < 65536 or a['componentType'] == 5125; a['count'] = len(I); data[a['bufferView']] = I.astype(glb.KIND[a['componentType']]).tobytes(); out = bytearray()
    for i, v in enumerate(j['bufferViews']):
        d = data.get(i) or bytes(b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]); out += b'\0' * (-len(out) % 4); v['byteOffset'] = len(out); v['byteLength'] = len(d); out += d
    j['buffers'][0]['byteLength'] = len(out); m['b'] = out

def lining(m, V, F, W, names, own):
    """Breeches: hips and thighs of the mannequin, drawn in until they lie under everything the suit has there, hung on the hero's bones, in the darkest cloth of his own legs."""
    import fast_simplification, io; from PIL import Image
    X = m['world']; T = np.zeros((len(names), len(m['names']))); more = SUIT.get(m['N'][0]['name'], {}).get('seat', 0)
    for i, n in enumerate(names):
        for k, w in ours(n).items(): T[i, m['names'].index(k)] = w
    Wo = W @ T; arm = Wo[:, [i for i, n in enumerate(m['names']) if part(n)[:3] == 'arm']].sum(1) > .1; lo, hi = X['shinL'][1] + .10, X['hips'][1] + .07 + more; ok = (V[:, 1] > lo) & (V[:, 1] < hi) & ~arm; f = F[ok[F].all(1)]
    u, f = np.unique(f, return_inverse=True); f = f.reshape(-1, 3); key = np.round(V[u] / 1e-4).astype(np.int64); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); v = V[u][first]; f = inv.ravel()[f]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    if len(f) > 420: v, f = fast_simplification.simplify(v.astype('f4'), f.astype('i4'), target_count=420); v = v.astype(float)
    _, i = cKDTree(V).query(v); w = Wo[i]; w = w / w.sum(1, keepdims=True); own0 = [k for k in range(len(m['names'])) if not m['names'][k].startswith('sk')]; w[:, own0] = seat(v, X, w[:, own0], [m['names'][k] for k in own0], np.zeros(len(v), bool)); w /= w.sum(1, keepdims=True)
    for s in 'LR' if more else '': th, h = (m['names'].index(k) for k in ('thigh' + s, 'hips')); d = np.maximum(w[:, th] - ease(X['thigh' + s][1] - v[:, 1], -.02, .14), 0) * ease(X['thigh' + s][2] - v[:, 2], -.02, .04); w[:, th] -= d; w[:, h] += d
    base = len(v); mid = np.array([0, X['thighL'][1] + .02, X['hips'][2]])
    if more:                                                                              # the seat: an egg on the pelvis, down to where a man's legs part (87 of 186 cm)
        a, b = np.meshgrid(np.linspace(0, np.pi, 7)[1:-1], np.arange(10) * np.pi / 5, indexing='ij'); q = np.stack([np.sin(a) * np.sin(b) * .11, np.cos(a) * .13, np.sin(a) * np.cos(b) * .11], -1).reshape(-1, 3); q = np.concatenate([q, [[0, .13, 0], [0, -.13, 0]]]); g = []
        for i in range(10):
            k = (i + 1) % 10; g += [[50, i, k], [51, 40 + k, 40 + i]] + [t for u in range(4) for t in ([u * 10 + i, u * 10 + 10 + i, u * 10 + k], [u * 10 + k, u * 10 + 10 + i, u * 10 + 10 + k])]
        e = np.zeros((len(q), w.shape[1])); e[:, m['names'].index('hips')] = 1; v = np.concatenate([v, mid + q]); w = np.concatenate([w, e]); f = np.concatenate([f, np.array(g) + base])
    I = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).ravel().astype(int); a, l = m['N'][0]['extras']['whole']; S = m['P'][I[a:a + l].reshape(-1, 3)]; y = S[..., 1]; S = S[(y.max(1) > lo - .05) & (y.min(1) < hi + .05)]; e1, e2 = S[:, 1] - S[:, 0], S[:, 2] - S[:, 0]
    for q in range(len(v)):                                                               # from the bone outwards: the first thing the suit has there is its trousers, and the breeches stay 8 mm under it
        s = 'L' if v[q, 0] > 0 else 'R'; th, sh = X['thigh' + s], X['shin' + s]; t = np.clip((th[1] - v[q, 1]) / (th[1] - sh[1]), 0, 1); c = th + (sh - th) * t; c[1] = v[q, 1]; c[0] *= np.interp(v[q, 1] - th[1], [-.10, .06], [1, .35]); c = mid if q >= base else c; d = v[q] - c; L = np.linalg.norm(d)
        if L < 1e-6: continue
        d /= L; h = np.cross(d, e2); k = (e1 * h).sum(1); g = np.where(abs(k) < 1e-12, 1, k); o = c - S[:, 0]; uu = (o * h).sum(1) / g; z = np.cross(o, e1); vv = z @ d / g; tt = (e2 * z).sum(1) / g; hit = (abs(k) > 1e-12) & (uu >= 0) & (vv >= 0) & (uu + vv <= 1) & (tt > .03); L2 = min(L - .006, (tt[hit].min() - .008) if hit.any() else 9); v[q] = c + d * max(L2, .03)
    n = np.zeros_like(v); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); [np.add.at(n, f[:, k], fn) for k in range(3)]; n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    # the darkest dull cloth of his own legs
    j, b, at = m['j'], m['b'], m['at']; UV = glb.get(j, b, at['TEXCOORD_0']); vw = j['bufferViews'][j['images'][0]['bufferView']]; im = np.asarray(Image.open(io.BytesIO(bytes(b[vw['byteOffset']:vw['byteOffset'] + vw['byteLength']]))).convert('RGB')).astype(float); leg = np.isin(m['R'], [m['regions'].index('legL'), m['regions'].index('legR')]) & (abs(m['P'][:, 1] - X['thighL'][1] + .18) < .14); uv = UV[leg]; px = im[np.minimum((uv[:, 1] / 65535 * im.shape[0]).astype(int), im.shape[0] - 1), np.minimum((uv[:, 0] / 65535 * im.shape[1]).astype(int), im.shape[1] - 1)]; lum = px.mean(1); dull = px.max(1) - px.min(1); rank = abs(lum - np.percentile(lum, 22)) + dull * .5; pick = uv[rank.argmin()]
    J4 = np.argsort(-w, 1)[:, :4]; q4 = np.take_along_axis(w, J4, 1); q4 /= q4.sum(1, keepdims=True); q4 = np.floor(q4 * 255 + .5).astype(int); q4[:, 0] += 255 - q4.sum(1); J4[q4 == 0] = 0; tn = np.cross(n, [0, 0, 1.]); tn /= np.maximum(np.linalg.norm(tn, axis=1, keepdims=True), 1e-9)
    print(f"  {m['N'][0]['name']}: {len(f)} triangles of breeches, colour {px[rank.argmin()].astype(int).tolist()}")
    grow(m, {'POSITION': v, 'NORMAL': np.round(n * 127), 'TANGENT': np.concatenate([np.round(tn * 127), np.full((len(v), 1), 127)], 1), 'TEXCOORD_0': np.tile(pick, (len(v), 1)), 'JOINTS_0': J4, 'WEIGHTS_0': q4, '_REGION': [m['regions'].index('legL' if x > 0 else 'legR') for x in v[:, 0]], '_AO': np.full(len(v), 90), '_SLOT': np.zeros(len(v))}, f)

def look(m):
    """Points under the knee that do not hang on their own shin or foot; points of the trousers over the hip joint that go with the thigh."""
    P, n, X = m['P'], m['names'], m['world']; w = np.zeros((len(P), len(n))); np.add.at(w, (np.repeat(np.arange(len(P)), 4), m['J'].ravel()), m['Wt'].ravel()); cloth = w[:, [i for i, k in enumerate(n) if k.startswith('sk')]].sum(1); lost, away = 0, 0
    for s, g in (('L', 1), ('R', -1)):
        q = (P[:, 1] < X['shin' + s][1] - .06) & (cloth < .3) & (P[:, 0] * g > 0); lost += int((w[q][:, [n.index('shin' + s), n.index('foot' + s)]].sum(1) < .5).sum()); q = (P[:, 1] > X['thigh' + s][1] + .04) & (cloth < .3); away += int((w[q, n.index('thigh' + s)] > .62).sum())
    return lost, away

if __name__ == '__main__':
    cmd, jf = sys.argv[1], sys.argv[2]; frm = next((a[5:] for a in sys.argv if a.startswith('from=')), HERE); only = next((a[5:].split(',') for a in sys.argv if a.startswith('only=')), None); sys.argv = [a for a in sys.argv if not a.startswith(('from=', 'only='))]
    if cmd == 'look':
        bad = 0
        for name in sys.argv[2:]: l, a = look(read(f'{HERE}/{name}.glb')); bad += l + a; print(f'{name:24} under the knee on something else: {l:4}   over the hip with the thigh: {a:4}')
        sys.exit(bad > 0)
    if cmd == 'line':
        Z = np.load(jf); names = [str(n) for n in Z['names']]
        for name in sys.argv[3:]: m = read(f'{HERE}/{name}.glb'); assert 'lined' not in m['N'][0]['extras'], name + ' has its breeches'; lining(m, Z['V_' + name].astype(float), Z['F'], Z['W'].astype(float), names, None); m['N'][0]['extras']['lined'] = 1; glb.save(f'{HERE}/{name}.glb', m['j'], m['b'])
    if cmd == 'fit':
        out = {}
        for name in sys.argv[3:]:
            m = read(f'{HERE}/{name}.glb'); X = fit(m); out[name] = {k: [round(float(c), 5) for c in v] for k, v in X.items()}; far = sorted(((np.linalg.norm(X[k] - m['world'][k]), k) for k in X), reverse=True)[:6]
            print(f"{name:24} moved most: " + '  '.join(f'{k} {d * 100:.1f} cm' for d, k in far))
        json.dump(out, open(jf, 'w'), indent=1)
    elif cmd == 'skin':
        Z = np.load(sys.argv[3]); to = sys.argv[4] if len(sys.argv) > 4 else HERE; names = [str(n) for n in Z['names']]
        for name, J in json.load(open(jf)).items():
            if only and name not in only: continue
            m = read(f'{frm}/{name}.glb'); X = {k: np.array(v) for k, v in J.items()}; i4, w4 = weights(m, X, Z['V_' + name].astype(float), Z['F'], Z['W'].astype(float), names); write(m, X, i4, w4, f'{to}/{name}.glb')
            held = np.bincount(i4.ravel(), w4.ravel() / 255., len(m['names'])); print(f"{name:24} " + ' '.join(f"{n} {h:.0f}" for n, h in zip(m['names'], held) if not n.startswith('sk')))
