"""Three small cures for a finished suit or weapon, by its hand: thumbs, grips, rags. Each may be run twice. --try says what would be done and writes nothing.

A thumb is not a finger: it hangs on the hand, and it closes over the fingers it shuts in.

    python tools/rig/thumb.py barbarian_pitborn ninja_shadow monk_mendicant [--try]        # --try: says what it would do and writes nothing

When the skins were made anew (rerig.py) every point of a hand was given to hand, first joint and second joint by how far out it is: the thumb too. So when the four fingers close, its upper half swings back with them, over the wrist, and
its skin stretches between the two like a flap; round a haft it stood off as a stub. Here the thumb is found (past the web the hand falls into two pieces, and the shorter one is it) and hung on the hand alone, with a soft
passage at its root. Where the hand always has something in it (TURN), the thumb is then turned about its root and bent once at its middle until it lies over the first finger as this one lies when it is closed:
  way   where its inner half points from the root, in the frame of the hand (x to his left, y up, z ahead, as he stood when he was made: fingers down)
  on    where its outer half points
These numbers were searched for with every weapon of the class (fit() in src/anim/fist.js says how far the fingers bend round each): near to fingers and haft, and not in them.
How a fist closes is measured on the palm and the four fingers. So that a thumb is not taken for either, its points name their hand twice, the second time at no weight: palmOf() in src/anim/arms.js leaves such points out.
Only points of the hand move, near and far; everything else in the file stays as it is. A thumb that hangs on the hand already is left alone, so it may be run twice.
AFTER rerig.py HAS BUILT SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN.

    python tools/rig/thumb.py grips [--try]

Weapons are held at their origin (docs/style/gear.md). When they came in it was put at a certain part of their length (GRIP in tools/meshy/intake.py), and with these that was the pommel. SEAT says how many metres further up the haft
the hand belongs; the box they came with (extras) says whether that has been done.

    python tools/rig/thumb.py rags [--try]

Two hems that did what they liked. The Monk's coat was made in one with his right trouser leg, and rides on it; a hand's breadth of its edge hung on the strip behind it and flew on by itself when he kicked: it gets the weights of the
cloth above it. The Barbarian has a red tail before his left leg which hangs on thigh and shin and not on the cloth: standing it is a rag like the others, dead it stood in an arch over the bent knee and touched nothing, for it was made
a hand's breadth before it. It is laid on thigh and knee, and hangs on the bones the skin beneath it hangs on."""
import sys, os, json, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
from rerig import read, ease
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'models')
WEB, BACK, SOFT = .54, .018, (.022, .036)                                                # past this part of the hand's length the thumb stands alone; so far behind that it has its joint; and so far from its middle line its root ends
WEBS = {('lancer_gatewarden', 'R'): .5, ('lancer_gatewarden', 'L'): .5, ('dragoon_cliffporter', 'R'): .5, ('dragoon_cliffporter', 'L'): .5, ('rogue_nightblade', 'R'): .4, ('rogue_nightblade', 'L'): .5, ('dragon_knight_scalesmith', 'R'): .5, ('dragon_knight_scalesmith', 'L'): .5, ('death_knight_honourguard', 'R'): .5, ('death_knight_honourguard', 'L'): .5}          # hands whose web ends elsewhere
# for each hand: where the joint of the thumb is and where its tip, in centimetres from the hand's own point; then, where it is to close: way and on
TURN = {'barbarian_pitborn': {'R': ((4.6, -8, 9.3), (5.8, -16, 12.5), (0, -.86, -.50), (-.60, -.25, -.76)), 'L': ((-3.8, -8.5, 9.8), (-5, -16.3, 12.8), (0, -.86, -.50), (.60, -.25, -.76))},
        'ninja_shadow': {'R': ((2, -8, 7.2), (2.6, -14.3, 8.5), (.45, -.80, -.39), (.09, -.54, -.84)), 'L': ((-.7, -8.5, 7), (-2, -15, 9), (-.72, -.52, .45), (.30, -.88, .35))},          # his left holds a stick as thick as a wrist: the thumb goes round that, beside the fingers
        'monk_mendicant': {'R': ((2.1, -9, 8.3), (2.1, -15, 10), (-.04, -.97, -.24), (-.38, -.45, -.81)), 'L': ((-.5, -9.5, 8.3), (-1, -16.3, 10.8))},
        'lancer_gatewarden': {'R': ((3.6, -8.1, 8.5), (5.3, -14.2, 12.3), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79)), 'L': ((-2.2, -9.1, 8.9), (-5.1, -14.7, 11.0), (0.0, -0.86, -0.5), (0.5, -0.35, -0.79))},
        'dragoon_cliffporter': {'R': ((1.1, -7.6, 6.4), (2.8, -13.4, 8.3), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79)), 'L': ((-0.4, -8.3, 5.6), (-1.4, -14.9, 7.7), (0.0, -0.86, -0.5), (0.5, -0.35, -0.79))},
        'rogue_nightblade': {'R': ((0.2, -5.5, 3.7), (-0.1, -10.5, 6.0), (0, -.97, .05), (-.40, -.65, -.65)), 'L': ((-1.8, -9.9, 3.8), (1.4, -12.1, 6.0), (.55, -.80, .20), (.70, -.60, -.35))},
        'dragon_knight_scalesmith': {'R': ((1.5, -8.3, 5.8), (1.6, -12.6, 8.6), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79)), 'L': ((0.8, -7.9, 6.5), (0.4, -14.0, 9.1), (0.0, -0.86, -0.5), (0.5, -0.35, -0.79))},
        'wizard_cartographer': {'R': ((5.4, -10.0, 6.4), (2.6, -11.5, 10.1), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79))},          # his left hand is open when he casts: its thumb is well as it is and stays so
        'slime_lord_runaway': {'R': ((-.4, -10.8, 8.8), (.1, -16.8, 10.3), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79))},          # his left hand is open when he casts, as the Wizard's is
        'gunner_powdermaster': {'R': ((3.6, -8.8, 7.3), (2.7, -15.2, 8.8), (0.0, -0.86, -0.5), (-0.5, -0.35, -0.79)), 'L': ((0.0, -10.0, 6.9), (-1.2, -16.5, 8.5), (0.0, -0.86, -0.5), (0.5, -0.35, -0.79))},
        'death_knight_honourguard': {'R': ((4.1, -7.6, 10.2), (3.9, -14.8, 11.4), (0.0, -0.70, -0.71), (-0.50, -0.10, -0.86)), 'L': ((-2.7, -8.8, 8.2), (-2.7, -15.3, 12.1), (0.0, -0.86, -0.5), (0.5, -0.35, -0.79))}}                                       # on his left lies a book: that thumb is only hung anew
SEAT = {'w_blood_rapier': .080, 'w_rose_rapier': .065, 'w_glass_rapier': .050, 'w_black_dagger': .042, 'w_serrated_dagger': .065, 'w_kris_dagger': .040, 'w_venom_dagger': .065, 'w_ruby_dagger': .050, 'w_violet_dagger': .037, 'w_compass_staff': -.080}

def turn(a, b, t=1.):
    """The least turn that brings direction a to direction b, or a part of it."""
    v = np.cross(a, b); s = np.linalg.norm(v); w = np.arctan2(s, a @ b) * t; k = v / max(s, 1e-9); K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); return np.eye(3) + np.sin(w) * K + (1 - np.cos(w)) * K @ K

def find(m, full, s, name):
    """Which points are the thumb (1) and its root (less), how far along it they are, where its joint is and where it points; all from the hand's own point."""
    X, names = m['world'], m['names']; I = glb.get(m['j'], m['b'], m['j']['meshes'][0]['primitives'][0]['indices']).reshape(-1, 3).astype(int); near = I[m['N'][0]['extras']['whole'][0] // 3:sum(m['N'][0]['extras']['whole']) // 3]; own = full[:, [names.index(k + s) for k in ('hand', 'fing', 'tip')]].sum(1); on = own > .5
    Q = m['P'] - X['hand' + s]; r = X['fing' + s] - X['hand' + s]; r = r / np.linalg.norm(r); end = on & (Q @ r > (Q[on] @ r).max() * .88); l = Q[end].mean(0); l /= np.linalg.norm(l); d = Q @ l; long = d[on].max(); past = on & (d > long * WEBS.get((name, s), WEB))
    _, inv = np.unique(np.round(Q, 5), axis=0, return_inverse=True); inv = inv.ravel(); t = near[past[near].all(1)]; g = inv[t]; c = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (len(Q),) * 2), directed=False)[1][inv]; seen = np.unique(t); ids, n = np.unique(c[seen], return_counts=True)
    short = [i for i, k in zip(ids, n) if k > 10 and d[seen[c[seen] == i]].max() < long * .80]; assert len(short) == 1, f'{s}: {len(short)} pieces look like a thumb'
    T = np.zeros(len(Q), bool); T[seen[c[seen] == short[0]]] = True; rest = past & ~T; far = past & ~np.isin(np.arange(len(Q)), seen)
    if far.any(): T[far] = cKDTree(Q[T]).query(Q[far])[0] < cKDTree(Q[seen[c[seen] != short[0]]]).query(Q[far])[0]; rest = past & ~T
    at, w = np.array(TURN[name][s][:2], float) / 100; w = w - at; w /= np.linalg.norm(w); v = Q - at; e = v @ w; side = np.linalg.norm(v - np.outer(e, w), axis=1)
    k = ease(e, -BACK, BACK) * (1 - ease(side, *SOFT)) * on; k[T] = 1; k[rest] = 0; return k, e, at, w, dict(own=own, T=T, Q=Q, near=near, length=e[T].max())

def moved(Q, k, e, at, w, length, way=None, on=None):
    """The hand with its thumb turned: its inner half points to way, its outer half to on. And how each point was turned."""
    M = np.repeat(np.eye(3)[None], len(Q), 0); out = Q.copy()
    if way is None: return out, M
    way, on = (np.asarray(v, float) / np.linalg.norm(v) for v in (way, on)); mid = way * length * .5
    for i in np.where(k > 0)[0]:
        R = turn(w, way, k[i]); p = R @ (Q[i] - at); u = ease(e[i], length * .5 - .012, length * .5 + .012)
        if u > 0: C = turn(way, on, u * k[i]); p = mid + C @ (p - mid); R = C @ R
        out[i] = at + p; M[i] = R
    return out, M

def lay(m, W, P, share, side, off):
    """A rag laid on the leg (share: how much of each point belongs to it). What lies at one height goes in together, straight towards the bone, until its middle is so far from the skin (off, metres), and hangs on the bones that skin hangs on: so the rag keeps its shape."""
    X, i = m['world'], m['names'].index; c = [X[b + side] for b in ('thigh', 'shin', 'foot')]; y = P[:, 1]; mid = [np.interp(-y, [-v[1] for v in c], [v[k] for v in c]) for k in (0, 2)]; dx, dz = P[:, 0] - mid[0], P[:, 2] - mid[1]; a, r = np.arctan2(dx, dz), np.hypot(dx, dz); at = np.c_[y, a * .11]; rag = np.where(share > .02)[0]
    leg = np.where((W[:, [i('thigh' + side), i('shin' + side)]].sum(1) > .6) & (np.abs(a) < 2) & (y > .35) & (y < 1.02) & (share < .02))[0]; near = cKDTree(at[leg]).query_ball_point(at[leg], .022); skin = leg[[r[q] < np.percentile(r[leg[n]], 45) + .003 for q, n in zip(leg, near)]]          # of two layers the inner one
    j = cKDTree(at[skin]).query(at[rag], k=6)[1]; gap = r[rag] - np.median(r[skin][j], 1); on = W[skin][j].mean(1); out, w = P.copy(), W.copy()
    for q in rag:
        k = np.exp(-((y[rag] - y[q]) / .03) ** 2) * share[rag]; k /= k.sum(); g = k @ gap - off; t = k @ a[rag]; go = max(0, g) * share[q]; out[q, 0] -= np.sin(t) * go; out[q, 2] -= np.cos(t) * go; w[q] = W[q] * (1 - share[q]) + k @ on * share[q]
    return w, out

def barbarian_pitborn(m, W):
    n, (x, y, z) = m['names'], m['P'].T; share = (W[:, [i for i, q in enumerate(n) if q.startswith('sk')]].sum(1) < .5) * (x > .065) * (x < .155) * (z > .143) * (y > .40) * (1 - ease(y, .735, .80))
    if not ((share > .5) & (y < .57)).any(): return W, m['P'], None          # it lies already
    return (*lay(m, W, m['P'], share, 'L', .012), None)

def monk_mendicant(m, W):
    n, P, w = m['names'], m['P'], W.copy(); sk = W[:, [i for i, q in enumerate(n) if q.startswith('sk')]].sum(1); x, y, z = P.T; it = (sk > .5) & (x < -.18) & (y > .48) & (y < .80) & (z > -.036 - (.83 - y) * .09); leg = np.where((W[:, [n.index('thighR'), n.index('shinR')]].sum(1) > .7) & (y > .45) & (y < .9))[0]
    if it.any(): d, j = cKDTree(P[leg]).query(P[it], k=6); a = 1 / (d + .004); w[it] = (W[leg][j] * a[..., None]).sum(1) / a.sum(1)[:, None]
    return w, P, (it, (sk > .5) & ~it)          # and the last thread between the two is cut
RAGS = (barbarian_pitborn, monk_mendicant)

def rags(name, dry=False):
    f = os.path.join(ROOT, name + '.glb'); raw = glb.packed.read(f); m = read(f); j, b, at = m['j'], m['b'], m['at']; W = np.zeros((len(m['P']), len(m['names']))); np.add.at(W, (np.arange(len(W))[:, None], m['J']), m['Wt']); W /= W.sum(1, keepdims=True); w, P, cut = next(g for g in RAGS if g.__name__ == name)(m, W); anew = (np.abs(w - W).max(1) > .02) | (np.linalg.norm(P - m['P'], axis=1) > .0005)
    if not anew.any(): print('  no rag flies, left alone'); return False
    J, Q = pack(w); print(f'  {int(anew.sum())} points hang anew, moved by {np.linalg.norm(P - m["P"], axis=1).max() * 100:.1f} cm at most')
    for k, x in (('POSITION', P), ('JOINTS_0', J), ('WEIGHTS_0', Q)): old = glb.get(j, b, at[k]); out = old.copy(); out[anew] = x[anew].astype(old.dtype); glb.put(j, b, at[k], out)
    if cut: i = j['meshes'][0]['primitives'][0]['indices']; I = glb.get(j, b, i); T = I.reshape(-1, 3).copy(); on = cut[0][T].any(1) & cut[1][T].any(1); T[on] = T[on][:, :1]; glb.put(j, b, i, T.reshape(I.shape)); print(f'  {int(on.sum())} triangles between it and the strip behind are shut')
    return False if dry else write(f, raw, box(raw, j, b, at['POSITION'], glb.get(j, b, at['POSITION'])) + bytes(b))

def pack(full):
    """Four bones a point, in 255 parts."""
    i4 = np.argsort(-full, 1)[:, :4]; w4 = np.take_along_axis(full, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0; return i4, q

def box(raw, j, b, i, P):
    """The two corners the file gives for a model, set anew in as many signs as they had: the plain file keeps its length to the byte."""
    a = j['accessors'][i]; n = len(raw) - len(b); js = bytes(raw[:n])
    for k, v in (('min', P.min(0)), ('max', P.max(0))):
        old = [json.dumps(x) for x in a[k]]; new = [o if abs(x - y) < 1e-6 else f'{x:.24f}'[:len(o)] for o, x, y in zip(old, v.tolist(), a[k])]; o, w = (f'"{k}":[' + ','.join(q) + ']' for q in (old, new)); o, w = o.encode(), w.encode()
        if o == w: continue
        if js.count(o) != 1 or len(o) != len(w): sys.exit(f'{k} {o} cannot be set anew: not written')
        js = js.replace(o, w)
    return js

def write(f, raw, out):
    if len(out) != len(raw): sys.exit('length: not written')
    if glb.packed.read(f) != raw: sys.exit(f'{f} was changed by somebody else in the meantime: not written, run it again')
    glb.packed.write(f + '.new', out); os.replace(f + '.new', f); return True          # packed; the marks of the thumbs go along (tools/forge/glb.py, marks)

def close(name, dry=False):
    f = os.path.join(ROOT, name + '.glb'); raw = glb.packed.read(f); m = read(f); j, b, at, names = m['j'], m['b'], m['at'], m['names']; P = m['P'].copy(); full = np.zeros((len(P), len(names))); np.add.at(full, (np.arange(len(P))[:, None], m['J']), m['Wt']); full /= full.sum(1, keepdims=True); was = full.copy(); anew = np.zeros(len(P), bool); thumb = []
    V = {k: glb.get(j, b, at[k]).astype(float) for k in ('NORMAL', 'TANGENT') if k in at}
    for s, n in TURN[name].items():
        ids = [names.index(q + s) for q in ('hand', 'fing', 'tip')]; Q = P - m['world']['hand' + s]
        if np.linalg.norm(Q[was[:, ids].sum(1) > .5] - np.array(n[1]) / 100, axis=1).min() > .025: print(f'  {s}: this thumb is closed already, left alone'); continue
        k, e, o, w, q = find(m, was, s, name)
        if was[q['T']][:, ids[1:]].sum(1).mean() < .1: print(f'  {s}: this thumb hangs on the hand already, left alone'); continue
        full[:, ids] *= (1 - k)[:, None]; full[:, ids[0]] += q['own'] * k; new, M = moved(q['Q'], k, e, o, w, q['length'], *n[2:]); P[k > 0] = (new + m['world']['hand' + s])[k > 0]; anew |= k > 0; thumb.append((ids[0], k))
        for v in V.values(): v[k > 0, :3] = np.einsum('nij,nj->ni', M, v[:, :3])[k > 0]
        print(f"  {s}: {int(q['T'].sum())} points of the thumb and {int(((k > 0) & ~q['T']).sum())} of its root hang on the hand" + (f', turned by {np.degrees(np.arccos(np.clip(w @ n[2] / np.linalg.norm(n[2]), -1, 1))):.0f} degrees, its tip moved {np.linalg.norm(new - q["Q"], axis=1).max() * 100:.1f} cm' if n[2:] else ''))
    if not anew.any(): return False
    i4, q = pack(full)
    for h, k in thumb: on = (k > .5) & (q[:, 3] == 0) & (i4[:, 0] == h); i4[on, 3] = h          # the mark
    for k, x in (('POSITION', P), ('JOINTS_0', i4), ('WEIGHTS_0', q), *((k, np.round(v)) for k, v in V.items())):
        old = glb.get(j, b, at[k]); out = old.copy(); out[anew] = x[anew].astype(old.dtype); glb.put(j, b, at[k], out)
    return False if dry else write(f, raw, box(raw, j, b, at['POSITION'], glb.get(j, b, at['POSITION'])) + bytes(b))

def seat(name, dry=False):
    f = os.path.join(ROOT, name + '.glb'); raw = glb.packed.read(f); j, b = glb.load(f); i = j['meshes'][0]['primitives'][0]['attributes']['POSITION']; P = glb.get(j, b, i); came = j['nodes'][0]['extras']['box'][0][1]; go = came - SEAT[name] - float(P[:, 1].min())
    if abs(go) < .004: print('  sits already, left alone'); return False
    if abs(go + SEAT[name]) > .004: sys.exit('  this is not the model that came in: look at it first')
    P[:, 1] -= SEAT[name]; glb.put(j, b, i, P); print(f'  the hand {SEAT[name] * 100:+.1f} cm along the haft'); return False if dry else write(f, raw, box(raw, j, b, i, P) + bytes(b))

if __name__ == '__main__':
    who, dry = [a for a in sys.argv[1:] if not a.startswith('--')], '--try' in sys.argv
    job, names = {'grips': (seat, list(SEAT)), 'rags': (rags, [g.__name__ for g in RAGS])}.get(' '.join(who), (close, who))
    for name in names: print(name); print('  written' if job(name, dry) else '  nothing written')
