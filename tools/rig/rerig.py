"""A hero's skeleton and skin made anew on the model he already has: the joints are put where his body has them, and his skin is hung on them by the weights of the male mannequin of the
Universal Animation Library, a body made to be moved by recordings (only its weights are used, none of its motion). Paint, far levels, the cuts of a suit and the cloth of a skirt stay as they are.
   py tools/rig/rerig.py fit  <joints.json> <model>...                 where the joints belong, measured on the body (writes nothing into the models)
   blender -b --factory-startup --python tools/rig/mannequin.py -- <UAL1_Standard.glb> <joints.json> <mannequin.npz>
   py tools/rig/rerig.py skin <joints.json> <mannequin.npz> [out folder]   the new skeleton and weights into assets/models/<model>.glb (or into the folder)
What `fit` does, and why:
  the middle of the body is the middle: hips, spine, chest, neck and head at x = 0, and left and right the mirror of one another (where the model stands so);
  spine and chest where the recordings bend a back (45% and 70% of the way from the hips to the neck), not a hand's breadth under the neck;
  elbow, wrist, knee and ankle in the middle of the limb they turn, measured on the skin round them (at most 3 cm from where they were)."""
import sys, os, json
import numpy as np
from scipy.spatial import cKDTree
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

def weights(m, X, V, F, W, names):
    """The hero's skin hung on his bones by the mannequin's weights: every point takes those of the nearest place on the mannequin's skin, in the same part of the body."""
    own = [n for n in m['names'] if not n.startswith('sk')]; T = np.zeros((len(names), len(own)))
    for i, n in enumerate(names):
        for k, w in ours(n).items(): T[i, own.index(k)] = w
    Wo = W @ T; tri = V[F]                                                                # the mannequin's skin, sown thickly: corners, middles of edges and of faces
    S = np.concatenate([V, tri.mean(1), (tri[:, 0] + tri[:, 1]) / 2, (tri[:, 1] + tri[:, 2]) / 2, (tri[:, 2] + tri[:, 0]) / 2]); wt = Wo[F]
    SW = np.concatenate([Wo, wt.mean(1), (wt[:, 0] + wt[:, 1]) / 2, (wt[:, 1] + wt[:, 2]) / 2, (wt[:, 2] + wt[:, 0]) / 2]); cls = np.array([part(own[i]) for i in SW.argmax(1)])
    P = m['P']; out = np.zeros((len(P), len(own))); R = m['R']; reg = m['regions']
    for r, nm in enumerate(reg if R is not None else ['all']):
        who = (R == r) if R is not None else np.ones(len(P), bool); ok = PART.get(nm)
        if not who.any(): continue
        pick = np.isin(cls, ok) if ok else np.ones(len(S), bool); tree = cKDTree(S[pick]); d, i = tree.query(P[who], k=4); w = 1 / (d + .004) ** 2; w /= w.sum(1, keepdims=True); out[who] = (SW[pick][i] * w[..., None]).sum(1)
    # smoothed along the skin, so that no seam between two parts shows when he bends. Points that lie in one place (a seam of the paint) are one point
    key = np.round(P / 2e-4).astype(np.int64); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.ravel(); n = inv.max() + 1; I = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).ravel().astype(np.int64)
    whole = m['N'][0].get('extras', {}).get('whole'); I = I[whole[0]:whole[0] + whole[1]] if whole else I; f = inv[I].reshape(-1, 3); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.unique(np.concatenate([e, e[:, ::-1]]), axis=0)
    G = np.zeros((n, len(own))); cnt = np.bincount(inv, minlength=n)[:, None]; np.add.at(G, inv, out); G /= np.maximum(cnt, 1); deg = np.bincount(e[:, 0], minlength=n)[:, None]
    for _ in range(4): A = np.zeros_like(G); np.add.at(A, e[:, 0], G[e[:, 1]]); G = np.where(deg > 0, G * .5 + A / np.maximum(deg, 1) * .5, G)
    out = G[inv]; out /= np.maximum(out.sum(1, keepdims=True), 1e-9)
    # the cloth of a skirt swings on its own chain of bones as before: that share stays, the body takes the rest
    full = np.zeros((len(P), len(m['names']))); sk = np.array([n.startswith('sk') for n in m['names']]); old = np.zeros_like(full); np.add.at(old, (np.repeat(np.arange(len(P)), 4), m['J'].ravel()), m['Wt'].ravel()); cloth = old[:, sk].sum(1, keepdims=True)
    full[:, [m['names'].index(k) for k in own]] = out * (1 - cloth); full[:, sk] = old[:, sk]
    i4 = np.argsort(-full, 1)[:, :4]; w4 = np.take_along_axis(full, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0
    return i4, q

def write(m, X, J4, W4, f):
    j, b, N = m['j'], m['b'], m['N']; idx = {n['name']: i for i, n in enumerate(N)}; W = dict(m['world']); W.update(X)
    for i, n in enumerate(N):                                                             # everything keeps its place in the world; only what a joint was moved by changes
        if i == 0 or 'mesh' in n: continue
        p = m['par'].get(i); n['translation'] = [round(float(v), 6) for v in (W[n['name']] - (W[N[p]['name']] if p not in (None, 0) else 0))]
    sk = j['skins'][0]; ib = np.tile(np.eye(4, dtype='f4'), (len(sk['joints']), 1, 1))
    for k, i in enumerate(sk['joints']): ib[k, 3, :3] = -W[N[i]['name']]
    glb.put(j, b, sk['inverseBindMatrices'], ib.reshape(-1, 16)); glb.put(j, b, m['at']['JOINTS_0'], J4); glb.put(j, b, m['at']['WEIGHTS_0'], W4); glb.save(f, j, b)

if __name__ == '__main__':
    cmd, jf = sys.argv[1], sys.argv[2]
    if cmd == 'fit':
        out = {}
        for name in sys.argv[3:]:
            m = read(f'{HERE}/{name}.glb'); X = fit(m); out[name] = {k: [round(float(c), 5) for c in v] for k, v in X.items()}; far = sorted(((np.linalg.norm(X[k] - m['world'][k]), k) for k in X), reverse=True)[:6]
            print(f"{name:24} moved most: " + '  '.join(f'{k} {d * 100:.1f} cm' for d, k in far))
        json.dump(out, open(jf, 'w'), indent=1)
    elif cmd == 'skin':
        Z = np.load(sys.argv[3]); to = sys.argv[4] if len(sys.argv) > 4 else HERE; names = [str(n) for n in Z['names']]
        for name, J in json.load(open(jf)).items():
            m = read(f'{HERE}/{name}.glb'); X = {k: np.array(v) for k, v in J.items()}; i4, w4 = weights(m, X, Z['V_' + name].astype(float), Z['F'], Z['W'].astype(float), names); write(m, X, i4, w4, f'{to}/{name}.glb')
            held = np.bincount(i4.ravel(), w4.ravel() / 255., len(m['names'])); print(f"{name:24} " + ' '.join(f"{n} {h:.0f}" for n, h in zip(m['names'], held) if not n.startswith('sk')))
