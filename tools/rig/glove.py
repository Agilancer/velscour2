"""A hand that was modelled far too long is brought to its size, and fingers are brought to where their joints are.

    python tools/rig/glove.py paladin_ossuarian paladin_seraph [--try]        # --try: says what it would do and writes nothing

The hands of this suit were 35 cm from wrist to fingertip (every other one: 19 to 24), and the skeleton that was fitted into them has its knuckles 10 cm from the wrist: in the middle of the palm. So the palm folded and the fingers stood off,
stiff, 15 cm long. Here the hand is turned about the wrist until its fingers lie along their own bones, the palm is shortened until the knuckles are where the joint is, the fingers until they are as long as a hand's, and each point is
hung anew: hand, first joint, second joint, by how far out it is; the thumb goes with the hand and gives way a little.
Another suit had hands of the right size with the fingers bent backwards: they lay 3 to 5 cm behind their own joints (every other suit has them before), swung about these in a wide arc and stood off the fist like claws. Such a hand is only turned. Only points that hang on the hand move, near and far; everything else in the file stays as it is, byte for byte, and so does
its length. A hand that has its size already is left alone, so it may be run twice. AFTER rerig.py HAS BUILT SUCH A SUIT ANEW THIS HAS TO BE RUN AGAIN."""
import sys, os, json, struct, hashlib, numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glb
from rerig import read, ease
LONG, KNUCKLE, TIP, BEHIND = .27, .105, .22, .02                        # longer than this is wrong; where knuckles and fingertips belong, from the wrist; so far behind their joints fingers are wrong

def thumb(Q, d, tri, on, long):
    """The points of the thumb: past the web between it and the fingers the hand falls into two pieces, and the shorter one is it."""
    past = on & (d > long * .42); f = tri[past[tri].all(1)]; n = len(Q); _, inv = np.unique(np.round(Q, 5), axis=0, return_inverse=True); inv = inv.ravel(); g = inv[f]
    c = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (n, n)), directed=False)[1][inv]; ids, size = np.unique(c[past], return_counts=True); big = [i for i, k in zip(ids, size) if k > 12]
    ends = {i: d[past & (c == i)].max() for i in big}; short = [i for i in big if ends[i] < long * .85]; return past & np.isin(c, short), {int(i): (int((past & (c == i)).sum()), round(float(e), 3)) for i, e in ends.items()}

def mend(f, dry=False):
    raw = open(f, 'rb').read(); m = read(f); j, b, X, names = m['j'], m['b'], m['world'], m['names']; p = j['meshes'][0]['primitives'][0]; at = p['attributes']; P0 = m['P'].astype(float); P = P0.copy(); J = m['J'].copy(); W = np.asarray(m['Wt'], float); W = W / W.sum(1, keepdims=True)
    N = glb.get(j, b, at['NORMAL']).astype(float) / 127; T = glb.get(j, b, at['TANGENT']).astype(float) / 127 if 'TANGENT' in at else None; I = glb.get(j, b, p['indices']).reshape(-1, 3).astype(int); full = np.zeros((len(P), len(names))); np.add.at(full, (np.arange(len(P))[:, None], J), W); touched = np.zeros(len(P), bool)
    lods = j.get('extras', {}).get('lods') or j['meshes'][0].get('extras', {}).get('lods') or [[0, I.size]]; near = I[:lods[0][1] // 3]
    for s in 'LR':
        ids = [names.index(k + s) for k in ('hand', 'fing', 'tip')]; h, g = X['hand' + s], X['fing' + s]; r = (g - h) / np.linalg.norm(g - h); joint = np.linalg.norm(g - h); own = full[:, ids].sum(1); on = own > .5; Q = P - h; long = (Q[on] @ r).max()
        end = on & (Q @ r > long * .88); palm = np.cross(r, [0, 0, 1.]) * (1 if s == 'L' else -1); palm /= np.linalg.norm(palm); behind = -np.median(Q[end] @ palm); size = long > LONG
        if not size and behind < BEHIND: print(f'  {s}: {long * 100:.1f} cm, fingertips {behind * 100:.1f} cm behind the bones: left alone'); continue
        l = Q[end].mean(0); l /= np.linalg.norm(l); d = Q @ l; long = d[on].max(); mine, how = thumb(P, d, near, on, long) if size else (np.zeros(len(P), bool), {}); left = np.zeros(len(P), bool); left[np.unique(near)] = True
        far = on & ~left; mine[far] = mine[on & left][cKDTree(P[on & left]).query(P[far])[1]]
        v = np.cross(l, r); c = l @ r; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); R = np.eye(3) + K + K @ K / (1 + c)          # the least turn from the line of the fingers to the line of the bones
        kn = .565 * long; to = lambda x: np.interp(x, [-1, 0, .015, kn, long, 1], [-1, 0, .015, KNUCKLE, TIP, TIP + 1 - long]); q = sum(to(d + o) for o in (-.012, -.006, 0, .006, .012)) / 5; q = np.where(d < 0, d, q); slope = np.clip((to(d + .012) - to(d - .012)) / .024, .2, 1); slope[d < 0] = 1
        if not size: q = d; slope = np.ones(len(d))
        A = Q @ R.T; A = A + np.outer(q - A @ r, r); k = np.clip(own, 0, 1)[:, None]; move = own > 0; P[move] = (P + k * (h + A - P))[move]; touched |= move
        n = N @ R.T; n = n + np.outer(n @ r * (1 / slope - 1), r); n = N + k * (n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9) - N); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); n[np.abs(N).sum(1) == 0] = 0; N[move] = n[move]
        if T is not None: t = T[:, :3] @ R.T; t = t + np.outer(t @ r * (slope - 1), r); t = T[:, :3] + k * (t - T[:, :3]); t -= n * (t * n).sum(1, keepdims=True); t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9); T[move, :3] = t[move]
        say = f'  {s}: {long * 100:.1f} cm -> {((P - h) @ r)[on].max() * 100:.1f}, turned {np.degrees(np.arccos(np.clip(c, -1, 1))):.0f} degrees, {int(on.sum())} points'
        if not size: print(say + f'; the fingertips lay {behind * 100:.1f} cm behind the bones'); continue
        e = (P - h) @ r; root = to(long * .42); first = ease(e, joint - .022, joint + .018); second = ease(e, joint + .030, joint + .062); w = np.stack([1 - first, first - first * second, first * second], 1); give = .35 * ease(e, root - .01, root + .045); w[mine] = np.stack([1 - give, give, give * 0], 1)[mine]
        web = on & ~mine & (e < root + .03); z = cKDTree(P[mine]).query(P[web])[0] if mine.any() else np.full(web.sum(), 1.); a = ease(z, .004, .022)[:, None]; w[web] = w[web] * a + np.stack([1 - give, give, give * 0], 1)[web] * (1 - a)          # where the thumb grows out of the palm
        full[:, ids] = np.where(move[:, None], w * own[:, None], full[:, ids]); print(say + f', {int(mine.sum())} of the thumb; joint at {joint * 100:.1f}; pieces past the web {how}')
    if not touched.any(): return False
    i4 = np.argsort(-full, 1)[:, :4]; w4 = np.take_along_axis(full, i4, 1); w4 /= w4.sum(1, keepdims=True); q = np.floor(w4 * 255 + .5).astype(int); q[:, 0] += 255 - q.sum(1); i4[q == 0] = 0; hung = np.zeros((len(P), len(names))); np.add.at(hung, (np.arange(len(P))[:, None], J), W); anew = np.abs(full - hung).max(1) > 1e-9
    b2 = bytearray(b)
    for key, new, who in (('POSITION', P, touched), ('NORMAL', np.round(N * 127), touched), ('TANGENT', None if T is None else np.round(T * 127), touched), ('JOINTS_0', i4, anew), ('WEIGHTS_0', q, anew)):
        if new is None: continue
        old = glb.get(j, b2, at[key]); out = old.copy(); out[who, :new.shape[1]] = new[who].astype(old.dtype); glb.put(j, b2, at[key], out)
    a = j['accessors'][at['POSITION']]; box = glb.get(j, b2, at['POSITION']); head = len(raw) - len(b); js = bytes(raw[:head])
    for k, v, wide in (('min', box.min(0), np.less), ('max', box.max(0), np.greater)):                      # a fingertip may stand out of the box the file gives for the model: that one number is set anew, in as many signs as it had
        for c in range(3):
            if k in a and wide(v[c], a[k][c]) and abs(v[c] - a[k][c]) > 1e-6:
                old = json.dumps(a[k][c]).encode(); new = f'{v[c]:.17f}'.encode()[:len(old)]
                if js.count(old) != 1 or b'e' in old: sys.exit(f'{f}: {k} {old} cannot be set anew: not written')
                js = js.replace(old, new); print(f'  the box of the model: {k} {"xyz"[c]} {old.decode()} -> {new.decode()}')
    out = js + bytes(b2)                                                                                 # nothing else of the JSON is written anew
    if len(out) != len(raw): sys.exit('length: not written')
    if dry: print('  tried, not written'); return False
    if open(f, 'rb').read() != raw: sys.exit(f'{f} was changed by somebody else in the meantime: not written, run it again')
    open(f + '.new', 'wb').write(out); os.replace(f + '.new', f); return True

if __name__ == '__main__':
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'models')
    for name in [a for a in sys.argv[1:] if not a.startswith('--')]: print(name); print('  written' if mend(os.path.join(root, name + '.glb'), '--try' in sys.argv) else '  nothing written')
