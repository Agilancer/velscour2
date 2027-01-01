"""Makes the suits of the heroes whole and tells their six pieces apart (the owner, 31 December 2026: "characters are equipping new armor pieces directly on top of the initial model", "missing part of their leg").

    . tools/meshy/env.sh; $PY tools/forge/hale.py <suit ...>          mends and saves; no name: every suit, --jobs N side by side
    $PY tools/forge/hale.py --look out.png <suit>                     changes nothing: a picture from Blender of what it takes for leg (grey), coat (red) and what it adds (green), and of each piece by itself
    $PY tools/forge/hale.py --dry <suit ...>                          changes nothing, only says what it would do

Three things, in Blender's own geometry (mathutils' BVH):
  coat or leg    a generated body is one skin, and where a coat hung before a shin the two were one: the panel went with the boot. Below the knee every point is told by the way over the skin, and by colour, whether it is leg or coat; what was wrong gets the bones of what it is.
  the leg        what the coat hid was never made: a boot with nothing above it. From the middle of each leg one looks out; where there is no skin a new one is laid in, as wide as the leg is beside the hole, painted with the leg that is there.
  the pieces     the six pieces were cut with a hand's breadth to spare, so the breastplate had shoulder caps of its own, the boots a strip of coat, the leggings the tips of a second pair of shoes. What belongs to the neighbour goes to the neighbour; and whoever wears both has all of it.
The whole suit (all six pieces of one kind) keeps its cloth and the bones it had, for there coat and leg were sewn well enough; it gets the missing leg and loses only what was grown from hem to shin. The new bones are for the pieces, which have points of their own for them.
  more           cloak(): a cloak goes with the breastplate, not cut across at the belt; waist(): leggings are taken in at the belt; seat(): a seat where the cloak hid one; torn(), sole(), slivers(): nothing drawn out between two legs, no shreds; knees(): three suits had their knees in the coat.
A suit that has been here (extras.hale) is left alone, or it would be done twice; --from <rev> starts from the suit as it lies in git there."""
import os, sys, subprocess, tempfile
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'assets', 'models'); sys.path[:0] = [os.path.join(ROOT, 'tools', 'rig')]
import glb as G; IN = os.environ.get('HALE_IN', OUT); sys.path.insert(1, os.path.join(ROOT, 'tools', 'forge'))
SLOTS = ('helm', 'shoulders', 'chest', 'gloves', 'legs', 'boots'); NA, NH = 20, 30                                                  # the net laid round a leg: so many round it, so many up it
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def along(P, a, b): u = b - a; t = (P - a) @ u / (u @ u); return np.linalg.norm(P - a - np.clip(t, 0, 1)[:, None] * u, axis=1), t


class Suit:
    def __init__(s, path, name):
        s.name = name; s.j, s.b = G.load(path); j = s.j; p = s.p = j['meshes'][0]['primitives'][0]; s.X = next(n['extras'] for n in j['nodes'] if 'extras' in n and 'cuts' in n['extras']); s.A = {k: G.get(j, s.b, i) for k, i in p['attributes'].items()}; s.I = G.get(j, s.b, p['indices']).ravel().astype(int)
        sk = j['skins'][0]; s.bn = [j['nodes'][i]['name'] for i in sk['joints']]; IB = G.get(j, s.b, sk['inverseBindMatrices']).astype(float).reshape(-1, 4, 4).transpose(0, 2, 1); s.at = {n: np.linalg.inv(m)[:3, 3] for n, m in zip(s.bn, IB)}; s.s = s.at['neck'][1] / 1.5
        s.V = s.A['POSITION'].astype(float); s.n0 = len(s.V); s.W = np.zeros((s.n0, len(s.bn))); w = s.A['WEIGHTS_0'] / 255.
        for c in range(4): np.add.at(s.W, (np.arange(s.n0), s.A['JOINTS_0'][:, c].astype(int)), w[:, c])
        s.W /= np.maximum(s.W.sum(1, keepdims=True), 1e-9); s.col = s.paint(); s.new = {k: [] for k in s.A}
    def tri(s, r): return s.I[r[0]:r[0] + r[1]].reshape(-1, 3)
    def w(s, *names): return s.W[:, [i for i, b in enumerate(s.bn) if b.startswith(names)]].sum(1)
    def paint(s):
        import io; from PIL import Image
        j = s.j; t = j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]; v = j['bufferViews'][j['images'][t['extensions']['EXT_texture_webp']['source'] if 'extensions' in t else t['source']]['bufferView']]; o = v.get('byteOffset', 0)
        im = np.asarray(Image.open(io.BytesIO(bytes(s.b[o:o + v['byteLength']]))).convert('RGB').resize((512, 512), Image.BOX)) / 255.; u = s.A['TEXCOORD_0'] / 65535.; return im[np.clip((u[:, 1] * 512).astype(int), 0, 511), np.clip((u[:, 0] * 512).astype(int), 0, 511)]


def knees(s):
    """Where a coat hid the knee the rigger had set it in the coat, a hand's breadth before the leg (Grandfan, Indexer, Specimen): the shin leant away from its boot. Knee and ankle go back into the leg. -> how far, in cm"""
    at, S = s.at, s.s; far = max(at['shin' + q][2] - at['thigh' + q][2] for q in 'LR')
    if far < .125 * S: return 0
    j = s.j; sk = j['skins'][0]; IB = G.get(j, s.b, sk['inverseBindMatrices']); a = j['accessors'][sk['inverseBindMatrices']]; v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); nd = {j['nodes'][i]['name']: (n, j['nodes'][i]) for n, i in enumerate(sk['joints'])}; lw = s.w('shin', 'foot'); s.b = bytearray(s.b)
    assert a['componentType'] == 5126 and not any(np.abs(np.array(nd[b + q][1].get('rotation', (0, 0, 0, 1))) - (0, 0, 0, 1)).max() > 1e-4 for b in ('thigh', 'shin', 'foot') for q in 'LR')
    for q, sg in (('L', 1), ('R', -1)):
        f = at['foot' + q].copy(); k = (np.abs(s.V[:, 1] - f[1] - .03 * S) < .04 * S) & (lw > .5) & (s.V[:, 0] * sg > 0) & (np.hypot(s.V[:, 0] - f[0], s.V[:, 2] - f[2]) < .2 * S); z = np.percentile(s.V[k, 2], (5, 95)).mean() if k.sum() > 10 else f[2]; f[2] = z + .012 * S; n = at['shin' + q].copy(); n[2] = max(at['thigh' + q][2], (at['thigh' + q][2] + f[2]) / 2) + .045 * S; at['foot' + q] = f; at['shin' + q] = n
        for b, up in (('shin', 'thigh'), ('foot', 'shin')):
            i, node = nd[b + q]; node['translation'] = (at[b + q] - at[up + q]).tolist(); M = np.linalg.inv(IB[i].reshape(4, 4).T.astype(float)); M[:3, 3] = at[b + q]; s.b[o + 64 * i:o + 64 * i + 64] = np.linalg.inv(M).T.astype('<f4').tobytes()
    return round(far / S * 100)


# ---- coat or leg
def coat(s):
    """-> for every point: does it hang (a coat, a kilt, a cape)? And puts right below the knee what was told wrong."""
    V, S, at = s.V, s.s, s.at; _, q = np.unique(np.round(V / 5e-4).astype(int), axis=0, return_inverse=True); q = q.ravel(); n = q.max() + 1; P = np.zeros((n, 3)); P[q] = V; cl = np.zeros(n); np.maximum.at(cl, q, s.w('sk')); C = np.zeros((n, 3)); C[q] = s.col; limb = np.zeros(n); np.maximum.at(limb, q, s.w('shin', 'foot', 'thigh')); arm = np.zeros(n); np.maximum.at(arm, q, s.w('arm', 'fore', 'hand', 'fing', 'tip'))
    F = q[np.concatenate([s.tri(s.X['whole']), *[s.tri(r) for r in s.X['cuts'].values()], s.tri(s.X['wholeLow'])])]; E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); E = np.unique(np.sort(E[E[:, 0] != E[:, 1]], 1), axis=0)
    rr = np.full(n, 9.); up = np.full(n, 9.); knee = max(at['shinL'][1], at['shinR'][1])
    for L in 'LR':
        a, b = at['shin' + L], at['foot' + L]; mine = (P[:, 0] - (at['shinL'][0] + at['shinR'][0]) / 2) * (1 if L == 'L' else -1) > -.01; c = middle(s, P, cl, a, b, mine); d, t = along(P - c, a, b); R = np.interp(t, [-.3, 0, .35, 1], [.086, .080, .078, .062]) * S; k = mine & (d / R < rr); rr[k] = (d / R)[k]; up[k] = t[k]
    for L in 'LR':                                                                               # and the thigh the same way, for a panel begins at the belt
        a, b = at['thigh' + L], at['shin' + L]; mine = (P[:, 0] - (at['shinL'][0] + at['shinR'][0]) / 2) * (1 if L == 'L' else -1) > -.01; d, t = along(P, a, b); k = mine & (t > .18) & (t < 1) & (up > 8); rr[k] = (d / (np.interp(t, [0, .5, 1], [.115, .100, .084]) * S))[k]
    rr[arm > .1] = 9.                                                                           # a hand beside the hip is no coat
    E2 = E[(rr[E] > 1.10).all(1) & (rr[E] < 9).all(1)]; panel = np.zeros(n, bool); m, c = connected_components(coo_matrix((np.ones(len(E2)), (E2[:, 0], E2[:, 1])), (n, n)), False); outer = (rr > 1.10) & (rr < 9) & (cl < .5) & (P[:, 1] < at['hips'][1] - .06 * S) & ~((up > .8) & (up < 9)); E2 = E2[~((up[E2] > .8) & (up[E2] < 9)).any(1)]; m, c = connected_components(coo_matrix((np.ones(len(E2)), (E2[:, 0], E2[:, 1])), (n, n)), False)
    for q1 in np.where(np.bincount(c[outer], minlength=m) > 24)[0]:                                 # a panel hangs past the knee and goes only part of the way round the leg; trousers and greaves go all the way
        k = outer & (c == q1); y = P[k, 1]
        if y.max() < knee + .14 * S or y.min() > knee - .04 * S: continue
        for L in 'LR':
            j = k & ((P[:, 0] > (at['shinL'][0] + at['shinR'][0]) / 2) == (L == 'L')); z = j & (np.abs(P[:, 1] - knee) < .10 * S); ang = np.unique((np.arctan2(P[z, 0] - at['shin' + L][0], P[z, 2] - at['shin' + L][2]) / 2 / np.pi % 1 * 16).astype(int))
            if j.sum() > 20 and 0 < len(ang) < 9: panel |= j
    zone = (P[:, 1] < knee + .10 * S) & (up < .84); leg = (~zone) & (cl < .5) & ~panel | zone & (rr < 1.0) & (cl < .8) | (up >= .84) & (up < 9) & (cl < .5); calf = (up > .12) & (up < .84) & (rr < 1.32) & ~panel; hang = (cl > .6) & ~(zone & (rr < 1.0)) & ~calf | panel; leg |= calf & (rr < 1.0); pend = zone & ~leg & ~hang & (limb + cl > .5)
    if panel.any():                                                                              # beside a panel nothing is certain but what lies well inside: where it hung against the leg the two are one skin
        by = np.zeros(n, bool)
        for sg in (1, -1): k = (P[:, 0] - (at['shinL'][0] + at['shinR'][0]) / 2) * sg > 0; by |= k & (panel & k).any() & (np.abs(P[:, 1] - (P[panel & k, 1].min() + P[panel & k, 1].max()) / 2 if (panel & k).any() else 0) < (np.ptp(P[panel & k, 1]) / 2 if (panel & k).any() else 0))
        soft = by & ~panel & (rr > .80) & (rr < 9) & (cl < .6) & ~((up > .84) & (up < 9)); leg &= ~soft; hang &= ~soft; pend |= soft; zone |= soft
    m2, c2 = connected_components(coo_matrix((np.ones(int(hang[E].all(1).sum())), tuple(E[hang[E].all(1)].T)), (n, n)), False); top = np.full(m2, -9.); np.maximum.at(top, c2, P[:, 1]); fur = hang & (top[c2] < knee + .06 * S) & (P[:, 1] > min(at['footL'][1], at['footR'][1]) + .05 * S) & (rr < 1.9); touch = np.zeros(m2, bool); e = E[leg[E].any(1) & fur[E].any(1)]; touch[c2[e[fur[e]]]] = True; fur &= touch[c2]; hang &= ~fur; leg |= fur          # what begins under the knee hangs from no belt: the fur of a boot
    if not hang.any() or not (pend.any() or fur.any()): return cl[q] > .5, 0
    d = np.linalg.norm(P[E[:, 0]] - P[E[:, 1]], axis=1) * (1 + 9 * np.linalg.norm(C[E[:, 0]] - C[E[:, 1]], axis=1)) + 1e-6; M = coo_matrix((d, (E[:, 0], E[:, 1])), (n, n)).tocsr(); near = lambda k: dijkstra(M, False, np.where(k)[0], min_only=True, limit=.6)
    dl, dh = near(leg & zone | leg & (up >= .84)), near(hang); out = hang | pend & (dh < dl * (.55 + .9 * np.clip(rr - 1, 0, 1)))
    # what is told by a point or two alone follows what is round it
    A = coo_matrix((np.ones(len(E) * 2), (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), (n, n)).tocsr(); m = np.maximum(np.asarray(A.sum(1)).ravel(), 1)
    for _ in range(4): v = A @ out.astype(float) / m; out = np.where(pend, v + .15 * out > .57, out)
    turn = out & (cl < .5) & (zone | panel); back = ~out & (cl > .5) & (zone & (rr < 1.0) | fur | calf); W = np.zeros((n, len(s.bn))); np.maximum.at(W, q, s.W)
    if turn.any(): f = sst(at['hips'][1] - .05 * S, at['hips'][1] - .18 * S, P[turn, 1])[:, None]; w0 = W[turn] * 1.; W[turn] = hung(s, P[turn]) * f + (1 - f) * w0
    for L in 'LR':
        k = back & ((P[:, 0] > (at['shinL'][0] + at['shinR'][0]) / 2) == (L == 'L')); h = sst(-.055, .065, P[k, 1] - at['shin' + L][1]); W[k] = 0; W[k, s.bn.index('thigh' + L)] = h; W[k, s.bn.index('shin' + L)] = 1 - h
    ch = turn | back; s.W[ch[q]] = W[q][ch[q]]; s.turned = ch[q]; return (out | (cl > .5) & ~back)[q], int(ch.sum())


def middle(s, P, cl, a, b, mine, ask=None):
    """How far the middle of the leg lies from its bone: half way between its outermost skins, height by height."""
    ys = np.linspace(b[1], a[1], 9); off = np.zeros((9, 3))
    for i, y in enumerate(ys):
        c = a + (b - a) * (y - a[1]) / (b[1] - a[1]); k = mine & (cl < .3) & (np.abs(P[:, 1] - y) < .03 * s.s) & (np.hypot(P[:, 0] - c[0], P[:, 2] - c[2]) < .10 * s.s)
        if k.sum() > 12: lo, hi = np.percentile(P[k], 6, 0), np.percentile(P[k], 94, 0); off[i] = np.clip((lo + hi) / 2 - c, -.03, .03) * (1, 0, 1)
    off[1:-1] = (off[:-2] + 2 * off[1:-1] + off[2:]) / 4; return np.stack([np.interp((P if ask is None else ask)[:, 1], ys, off[:, k]) for k in range(3)], 1)


def hung(s, P):
    """The bones of the coat for these points, as intake.skirt gives them: the two nearest of eight chains, by height."""
    at = s.at; hp = at['hips']; SK = 8; ang = np.arctan2(P[:, 0] - hp[0], P[:, 2] - hp[2]) / (2 * np.pi / SK) % SK; W = np.zeros((len(P), len(s.bn)))
    for i in range(SK):
        k = np.clip(1 - np.abs((ang - i + SK / 2) % SK - SK / 2), 0, 1); b, c = at[f'sk{i}b'][1], at[f'sk{i}c'][1]; f0 = 1 - sst(b + .06 * s.s, b - .06 * s.s, P[:, 1]); f2 = sst(c + .06 * s.s, c - .06 * s.s, P[:, 1])
        for ch, f in zip('abc', (f0, 1 - f0 - f2, f2)): W[:, s.bn.index(f'sk{i}{ch}')] = k * np.clip(f, 0, 1)
    return W / W.sum(1, keepdims=True)


# ---- the leg
def grow(s, hangs):
    """Looks out of the middle of each leg and lays skin where there is none. -> the new triangles, for each the height of its middle over the knee"""
    import bpy; from mathutils import Vector; from mathutils.bvhtree import BVHTree
    F = s.tri(s.X['whole']); F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; h = hangs[F].any(1); body = F[~h]; cloth = F[h]; V = s.V; pts = [Vector(v) for v in V]; tree = lambda f: BVHTree.FromPolygons(pts, f.tolist(), all_triangles=True) if len(f) else None; T, K = tree(body), tree(cloth); at, S = s.at, s.s; new, rise, laid = [], [], 0
    for L in 'LR':
        hip, knee, foot = at['thigh' + L], at['shin' + L], at['foot' + L]; path = lambda t: np.where((t < 1)[:, None], hip + (knee - hip) * t[:, None], knee + (foot - knee) * (t - 1)[:, None]); t = np.linspace(.42, 1.97, NH); O = path(t); mine = (V[:, 0] - (at['shinL'][0] + at['shinR'][0]) / 2) * (1 if L == 'L' else -1) > -.02
        O += middle(s, V, hangs[:len(V)] * 1., knee, foot, mine, O)
        form = np.interp(t, [.42, .8, 1, 1.35, 1.8, 2], [.088, .070, .062, .062, .046, .046]) * S; far = np.interp(t, [.42, 1, 1.4, 2], [.17, .135, .125, .11]) * S; a = np.arange(NA) * 2 * np.pi / NA; D = np.stack([np.sin(a), 0 * a, np.cos(a)], 1); r = np.full((NH, NA), np.nan); hit = np.full((NH, NA), -1); room = np.full((NH, NA), 9.)
        for i in range(NH):
            for k in range(NA):
                o = Vector(O[i]); d = Vector(D[k]); q = T.ray_cast(o, d, far[i])
                if q[0] is not None: r[i, k] = q[3]; hit[i, k] = q[2]
                if K: z = K.ray_cast(o, d, .3); room[i, k] = z[3] if z[0] is not None else 9.
        have = hit >= 0; hole = ~have; up = lambda y: hole[np.clip(np.arange(NH) + y, 0, NH - 1)]; hole &= np.roll(hole, 1, 1) * 1 + np.roll(hole, -1, 1) + up(1) + up(-1) > 1                   # one look between two threads is no hole
        if hole.sum() < 4 or have.sum() < 20: continue
        # as wide as the leg beside the hole: what is known spreads into what is not, a man's leg behind it all
        lim = np.where(have, np.minimum(r, form[:, None] * 1.45), form[:, None]); R = lim.copy()
        for _ in range(160): av = (np.roll(R, 1, 1) + np.roll(R, -1, 1) + np.vstack([R[:1], R[:-1]]) + np.vstack([R[1:], R[-1:]])) / 4; R = np.where(have, lim, .94 * av + .06 * form[:, None])
        R = np.where(have, np.minimum(lim, r) - .004 * S, np.minimum(R, np.maximum(room - .010 * S, .6 * form[:, None]))); P = O[:, None] + D[None] * R[:, :, None]
        show = hole.copy(); cell = np.zeros((NH - 1, NA), bool)
        for y in (0, 1):
            for x in (0, 1): cell |= np.roll(show, -x, 1)[y:NH - 1 + y]
        ed = cell.copy(); ed |= np.roll(cell, 1, 1) | np.roll(cell, -1, 1); ed[1:] |= cell[:-1]; ed[:-1] |= cell[1:]; cell = ed
        # the paint: each mesh of the net takes over a whole one from where there is a leg, the nearest that lies in one patch of the sheet
        U = np.zeros((NH, NA, 2)); ok = have.copy(); uvs = s.A['TEXCOORD_0'].astype(float)
        for i, k in zip(*np.where(have)):
            f = body[hit[i, k]]; p = O[i] + D[k] * r[i, k]; B = np.linalg.lstsq(np.vstack([V[f].T, np.ones(3)]), np.r_[p, 1], rcond=None)[0]; U[i, k] = B @ uvs[f]
        nx = lambda a: np.roll(a, -1, 1); Q = np.stack([U[:-1], nx(U)[:-1], nx(U)[1:], U[1:]], 2); full = ok[:-1] & nx(ok)[:-1] & nx(ok)[1:] & ok[1:]; size = (Q.max(2) - Q.min(2)).max(2); usual = np.median(size[full]) if full.any() else 0; full &= size < 2.2 * usual + 60; full[NH - 5:] = False
        src = np.argwhere(full)
        if not len(src): src = np.argwhere(size < 1e9)[:1]
        N = np.cross(np.roll(P, -1, 1) - np.roll(P, 1, 1), np.vstack([P[1:], P[-1:]]) - np.vstack([P[:1], P[:-1]])); N *= np.sign((N * D[None]).sum(2))[:, :, None]; N /= np.linalg.norm(N, axis=2, keepdims=True); iS, iT = s.bn.index('shin' + L), s.bn.index('thigh' + L); base = len(s.V) + len(s.new['POSITION'])
        for i, k in zip(*np.where(cell)):
            e = np.abs(src[:, 1] - k); e = np.minimum(e, NA - e); m = np.argmin(np.hypot((src[:, 0] - i) * 1.0, e * .55) + .4 * (np.arange(len(src)) * 7 % 5 == 0)); u = Q[src[m][0], src[m][1]]; f = body[hit[src[m][0], src[m][1]]][0]; ids = []
            for (y, x), uv in zip(((i, k), (i, (k + 1) % NA), (i + 1, (k + 1) % NA), (i + 1, k)), u):
                p = P[y, x]; nn = N[y, x]; g = sst(-.055, .065, p[1] - knee[1]); du = np.cross((0, 1, 0), nn); du /= np.linalg.norm(du) + 1e-9; b8 = np.round(np.array([g, 1 - g, 0, 0]) * 255); b8[1] = 255 - b8[0]
                ids.append(len(s.V) + len(s.new['POSITION'])); val = dict(POSITION=p, NORMAL=np.round(nn * 127), TANGENT=np.r_[np.round(du * 127), 127], TEXCOORD_0=np.clip(np.round(uv), 0, 65535), JOINTS_0=[iT, iS, 0, 0], WEIGHTS_0=b8, _REGION=s.A['_REGION'][f] if '_REGION' in s.A else [0], _AO=[120])
                for key in s.new: s.new[key].append(np.asarray(val.get(key, np.zeros(s.A[key].shape[1]))).ravel())
            for q in ((0, 1, 2), (0, 2, 3)):
                t3 = [ids[z] for z in q]; p3 = np.array([s.new['POSITION'][z - len(s.V)] for z in t3])
                if np.cross(p3[1] - p3[0], p3[2] - p3[0]) @ D[k] < 0: t3 = t3[::-1]
                new.append(t3); rise.append(p3[:, 1].mean() - knee[1])
        laid += int(cell.sum())
    return np.array(new, int).reshape(-1, 3), np.array(rise)


# ---- the pieces
def parts(s, hangs, F, cut):
    """Which triangles of one piece are its neighbour's. cut: its name. -> [(neighbour, mask)]"""
    V, at, S = s.V, s.at, s.s; P = V[F].mean(1); m = lambda a: a[F].mean(1); arm = m(s.w('arm', 'fore', 'hand', 'fing', 'tip')); hd = m(s.w('head')); low = m(s.w('shin', 'foot')); hg = hangs[F].sum(1) >= 2; L = P[:, 0] > 0; none = np.zeros(len(F), bool)
    def far(P): return np.where(P[:, 0] > 0, *[np.min([along(P, at[a + q], at[b + q])[0] for a, b in (('arm', 'fore'), ('fore', 'hand'), ('hand', 'tip'))], 0) for q in 'LR'])
    def off(most=False): return far(V)[F].max(1) if most else far(P)
    if cut == 'helm': r = np.hypot(P[:, 0] - at['neck'][0], P[:, 2] - at['neck'][2]); long = V[F][:, :, 1].min(1) < at['neck'][1] - .30 * S; return [(None, long), ('chest', loose(s, F, (hd < .5) & (P[:, 1] < at['neck'][1] + .05 * S) & (r > .115 * S), (r < .13 * S) | (P[:, 1] > at['head'][1] + .08 * S), low=at['head'][1] + .06 * S))]
    if cut == 'chest': crown = (P[:, 1] > at['head'][1] + .02 * S) & (np.hypot(P[:, 0] - at['head'][0], P[:, 2] - at['head'][2] - .01) < .10 * S) & (m(s.w('head')) > .5); crown |= chips(s, F, at['head'][1]); return [('helm', crown), ('shoulders', (arm > .5) | (arm > .15) & (np.abs(P[:, 0]) > np.abs(at['armL'][0]) + .005 * S) & (off() < .11 * S) & ~hg)]
    def fore(): return np.where(L, *[along(P, at['fore' + q], at['hand' + q])[1] for q in 'LR'])
    def drop(): y = np.where(L, *[np.minimum(at['arm' + q][1], at['arm' + q][1] + (at['hand' + q][1] - at['arm' + q][1]) * np.clip((np.abs(P[:, 0]) - abs(at['arm' + q][0])) / (abs(at['hand' + q][0]) - abs(at['arm' + q][0])), 0, 1)) for q in 'LR']); return y - P[:, 1]
    cape = lambda: loose(s, F, (off(True) > .105 * S) & ((drop() > .07 * S) | hangs[F].any(1)) & (off() > .075 * S) | (off() > .095 * S) & (P[:, 1] < at['armL'][1] - .10 * S) & (np.where(L, at['foreL'][2], at['foreR'][2]) - P[:, 2] > .08 * S), off() < .070 * S, top=at['armL'][1] - .06 * S)            # what is left of a cape on a sleeve hangs on nothing when the cape stays at home: nobody gets it
    if cut == 'shoulders': return [(None, cape() | (arm <= .5) & (fore() > .16) & (np.abs(P[:, 0]) > .75 * abs(at['foreL'][0]))), ('gloves', (arm > .5) & (fore() > .22))]
    if cut == 'gloves': return [(None, cape())]
    knee = np.where(L, at['shinL'][1], at['shinR'][1])
    if cut == 'legs': D = np.where(L, *[along(P, at['shin' + q], at['foot' + q])[0] for q in 'LR']); return [('boots', calves(s, F, P, D, (P[:, 1] < knee - .09 * S) & (D < .22 * S))), ('boots', (P[:, 1] < knee - .09 * S) & (low > .5) & ~hg & ((D < .118 * S) | (D < .205 * S) & (P[:, 2] < at['shinL'][2] + .02 * S) & (np.abs(np.abs(P[:, 0]) - abs(at['shinL'][0])) < .11 * S) | (P[:, 1] < at['footL'][1] + .05 * S)))]
    out = hangs[F].any(1); D = np.where(P[:, 0] > 0, *[along(P, at['shin' + q], at['foot' + q])[0] for q in 'LR']); Q = np.where(V[:, 0] > 0, *[along(V, at['shin' + q], at['foot' + q])[0] for q in 'LR'])
    for sg, q in ((1, 'L'), (-1, 'R')):                                                             # a strip of coat that still goes with the shin stands off it on one side; a boot of fur or wide trousers do so all round
        side = P[:, 0] * sg > 0; t = along(P, at['shin' + q], at['foot' + q])[1]; k = side & (t < .55) & (Q[F].max(1) > .108 * S) & (D > .080 * S); a = (np.arctan2(P[:, 0] - at['shin' + q][0], P[:, 2] - at['shin' + q][2]) / 2 / np.pi % 1 * 16).astype(int)
        if k.any() and len(np.unique(a[k & (D > .095 * S)])) < 13: out |= side & (t < .8) & loose(s, F, out | k, D < .078 * S)
    return [('legs', out & ~calves(s, F, P, D, out))]


def threads(s, F):
    _, q = np.unique(np.round(s.V[F.ravel()] / 5e-4).astype(int), axis=0, return_inverse=True); g = q.reshape(-1, 3); n = q.max() + 1; return connected_components(coo_matrix((np.ones(2 * len(g)), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (n, n)), False)[1][g[:, 0]]
def chips(s, F, y):
    """Small bits of a collar left hanging in the air over the breastplate when the head was cut out of it."""
    if not len(F): return np.zeros(0, bool)
    c = threads(s, F); lo = np.full(c.max() + 1, 9.); np.minimum.at(lo, c, s.V[F][:, :, 1].min(1)); P = s.V[F].mean(1); far = np.bincount(c, np.hypot(P[:, 0] - s.at['head'][0], P[:, 2] - s.at['head'][2])) / np.maximum(np.bincount(c), 1); return (lo[c] > y) & (np.bincount(c)[c] < 500) & (far[c] < .14 * s.s)          # near the head only: a gate or a coffin he carries is the breastplate's
def calves(s, F, P, D, k):
    """The back of a boot that goes with the coat: what lies round a shin and close to it is no hem, whatever bones it has."""
    out = np.zeros(len(F), bool); i = np.where(k)[0]
    if not len(i): return out
    c = threads(s, F[i])
    for z in np.where(np.bincount(c) > 8)[0]:
        j = i[c == z]; x = s.at['shinL' if P[j, 0].mean() > 0 else 'shinR']; out[j] = np.quantile(P[j, 2], .92) < x[2] + .06 * s.s and np.quantile(P[j, 0], .1) < x[0] - .025 * s.s and np.quantile(P[j, 0], .9) > x[0] + .025 * s.s and np.quantile(D[j], .95) < .205 * s.s
    return out


def cloak(s, hangs):
    """Which points below the belt are a cloak: they stand off the back and come down from the shoulders, where a coat begins at the belt. A cloak belongs to the breastplate; cut across at the belt its lower half stood behind the leggings like a tub."""
    V, S, at = s.V, s.s, s.at; _, q = np.unique(np.round(V / 5e-4).astype(int), axis=0, return_inverse=True); q = q.ravel(); n = q.max() + 1; P = np.zeros((n, 3)); P[q] = V; F = q[np.concatenate([s.tri(s.X['whole']), *[s.tri(r) for r in s.X['cuts'].values()]])]; E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); E = np.unique(np.sort(E[E[:, 0] != E[:, 1]], 1), axis=0)
    arm = np.zeros(n); np.maximum.at(arm, q, s.w('arm', 'fore', 'hand', 'fing', 'tip')); hg = np.zeros(n, bool); np.logical_or.at(hg, q, hangs[:len(V)]); belt = np.quantile(V[np.unique(s.tri(s.X['cuts']['legs']))][:, 1], .985); top = at['armL'][1] - .16 * S
    h = np.clip((P[:, 1] - at['hips'][1]) / (at['chest'][1] - at['hips'][1]), 0, 1); x, z = P[:, 0] - at['hips'][0], P[:, 2] - at['hips'][2] - h * (at['chest'][2] - at['hips'][2]); r = np.hypot(x, z); a = (np.arctan2(x, z) / 2 / np.pi % 1 * 16).astype(int); y = ((P[:, 1] - belt + .16 * S) / (.08 * S)).astype(int); zone = (P[:, 1] > belt - .16 * S) & (P[:, 1] < top + .10 * S) & (arm < .1)
    body = np.sqrt((np.sin(a / 8 * np.pi) * .175) ** 2 + (np.cos(a / 8 * np.pi) * .135) ** 2) * S; off = zone & (r > body + .055 * S)
    for i in range(16):
        for k in range(y[zone].max() + 1 if zone.any() else 0):
            j = zone & (a == i) & (y == k)
            if j.sum() > 5: off[j] &= r[j] > min(np.quantile(r[j], .12), body[j][0]) + .055 * S
    e = E[off[E].all(1)]; m, c = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), False); hi = np.full(m, -9.); lo = np.full(m, 9.); np.maximum.at(hi, c[off], P[off, 1]); np.minimum.at(lo, c[off], P[off, 1]); seed = off & (hi[c] > top) & (lo[c] < belt + .02 * S) & (P[:, 1] < belt + .10 * S)
    if seed.sum() < 12: return np.zeros(len(V), bool)
    coat = zone & ~off & (P[:, 1] < belt + .02 * S); low = P[:, 1] < belt + .10 * S; e = E[low[E].all(1)]; M = coo_matrix((np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1) + 1e-6, (e[:, 0], e[:, 1])), (n, n)).tocsr(); near = lambda k: dijkstra(M, False, np.where(k)[0], min_only=True) if k.any() else np.full(n, np.inf)
    out = low & (near(seed) < near(coat)) & (hg | (P[:, 1] > belt - .14 * S)); back = hg & (P[:, 2] < at['hips'][2] - .05 * S) & (P[:, 1] < belt - .10 * S) & (r > .20 * S); return out[q] if out.sum() > 40 and (out & back).sum() > .55 * back.sum() else np.zeros(len(V), bool)          # half a cloak is none: then it stays a coat


def crowns(s):
    """Which points belong to things that are the helm's altogether: a halo, a plume, a horn. The breastplate has no share in them, though it was cut a hand's breadth into them."""
    F = s.tri(s.X['whole']); c = threads(s, F); own = {tuple(sorted(t)) for t in s.tri(s.X['cuts']['helm']).tolist()}; h = np.array([tuple(sorted(t)) in own for t in F.tolist()]); n = np.bincount(c); share = np.bincount(c, h) / np.maximum(n, 1); out = np.zeros(len(s.V), bool); lo = np.full(len(n), 9.); np.minimum.at(lo, c, s.V[F][:, :, 1].min(1)); out[np.unique(F[(share[c] > .93) | (share[c] > .4) & (lo[c] > s.at['head'][1])])] = True; sh = {tuple(sorted(t)) for t in s.tri(s.X['cuts']['shoulders']).tolist()}; g = np.bincount(c, np.array([tuple(sorted(t)) in sh for t in F.tolist()])) / np.maximum(n, 1); hi = np.full(len(n), -9.); np.maximum.at(hi, c, s.V[F][:, :, 1].max(1)); pole = np.zeros(len(s.V), bool); pole[np.unique(F[(g[c] > .9) & (hi[c] > s.at['neck'][1] + .15 * s.s)])] = True; return out, pole             # and the telescope on a shoulder is the shoulder's


def seat(s, hangs, F):
    """Under a cloak nobody made a seat for the trousers. Looks out from the middle of the hips and lays one where there is none. F: what the leggings have. -> new triangles"""
    import bpy; from mathutils import Vector; from mathutils.bvhtree import BVHTree
    at, S, V = s.at, s.s, s.V; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]; T = BVHTree.FromPolygons([Vector(v) for v in V], F.tolist(), all_triangles=True); top = np.quantile(V[np.unique(F)][:, 1], .985) - .01 * S; lo = at['thigh' + 'L'][1] - .24 * S; NY, NX = 10, 28; ys = np.linspace(top, lo, NY); a = np.arange(NX) * 2 * np.pi / NX; D = np.stack([np.sin(a), 0 * a, np.cos(a)], 1); form = np.sqrt((np.sin(a) * .165) ** 2 + (np.cos(a) * .125) ** 2) * S; r = np.full((NY, NX), np.nan); hit = np.full((NY, NX), -1); c0 = at['hips'] * (1, 0, 1)
    for i, y in enumerate(ys):
        for k in range(NX):
            q = T.ray_cast(Vector(c0 + (0, y, 0)), Vector(D[k]), .34 * S)
            if q[0] is not None: r[i, k] = q[3]; hit[i, k] = q[2]
    have = (hit >= 0) & ~(r > form * 1.75); hole = ~have; n4 = np.roll(hole, 1, 1) * 1 + np.roll(hole, -1, 1) + np.vstack([hole[:1], hole[:-1]]) + np.vstack([hole[1:], hole[-1:]]); hole &= n4 > 1
    if hole.sum() < 4 or have.sum() < 12: return np.zeros((0, 3), int)
    lim = np.where(have, np.minimum(r - .006 * S, form * 1.2), form); R = lim.copy()
    for _ in range(120): av = (np.roll(R, 1, 1) + np.roll(R, -1, 1) + np.vstack([R[:1], R[:-1]]) + np.vstack([R[1:], R[-1:]])) / 4; R = np.where(have, lim, .9 * av + .1 * form)
    P = c0 + np.stack([D[None, :, 0] * R, np.repeat(ys[:, None], NX, 1), D[None, :, 2] * R], 2); cell = np.zeros((NY - 1, NX), bool)
    for y in (0, 1):
        for x in (0, 1): cell |= np.roll(hole, -x, 1)[y:NY - 1 + y]
    ih, iL, iR = (s.bn.index(b) for b in ('hips', 'thighL', 'thighR')); src = np.argwhere(have); lum = np.array([s.col[F[hit[i, k]]].mean() for i, k in src]); src = src[lum <= np.quantile(lum, .5)]; new = []
    for i, k in zip(*np.where(cell)):
        e = np.abs(src[:, 1] - k); m = src[np.argmin(np.hypot(src[:, 0] - i, np.minimum(e, NX - e)))]; f = F[hit[m[0], m[1]]]; uv = s.A['TEXCOORD_0'][f].astype(float); ids = []
        for z, (y, x) in enumerate(((i, k), (i, (k + 1) % NX), (i + 1, (k + 1) % NX), (i + 1, k))):
            p = P[y, x]; g = sst(at['hips'][1] + .02 * S, at['hips'][1] - .16 * S, p[1]) * .85; l = sst(-.06 * S, .06 * S, p[0] - at['hips'][0]); w = np.round(np.array([1 - g, g * l, g * (1 - l), 0]) * 255); w[0] += 255 - w.sum(); nn = D[x]; du = np.cross((0, 1, 0), nn)
            ids.append(len(s.V) + len(s.new['POSITION'])); val = dict(POSITION=p, NORMAL=np.round(nn * 127), TANGENT=np.r_[np.round(du * 127), 127], TEXCOORD_0=np.round(uv[[0, 1, 2, 0][z]]), JOINTS_0=[ih, iL, iR, 0], WEIGHTS_0=w, _REGION=s.A['_REGION'][f[0]] if '_REGION' in s.A else [0], _AO=[110])
            for key in s.new: s.new[key].append(np.asarray(val.get(key, np.zeros(s.A[key].shape[1]))).ravel())
        for t in ((0, 1, 2), (0, 2, 3)):
            t3 = [ids[z] for z in t]; p3 = np.array([s.new['POSITION'][z - len(s.V)] for z in t3]); new.append(t3 if np.cross(p3[1] - p3[0], p3[2] - p3[0]) @ D[k] > 0 else t3[::-1])
    return np.array(new, int).reshape(-1, 3)


def waist(s, hangs, F, twin):
    """A coat made for broad hips or under a cloak stands off the belt like a tub when another breastplate is over it. For the leggings alone it is taken in at the belt, and falls as before a hand's breadth lower."""
    if not len(F): return F
    V, S, at = s.V, s.s, s.at; c = threads(s, F); n = np.maximum(np.bincount(c), 1); soft = np.bincount(c, hangs[F].mean(1)) / n > .12; u = np.unique(F[soft[c]]); top = np.quantile(V[np.unique(F)][:, 1], .985); x, z = V[u, 0] - at['hips'][0], V[u, 2] - at['hips'][2]; r = np.hypot(x, z); a = np.arctan2(x, z); form = np.sqrt((np.sin(a) * .185) ** 2 + (np.cos(a) * .150) ** 2) * S; k = (V[u, 1] > top - .26 * S) & (r > form * 1.25)
    if k.sum() < 6: return F
    u, r, a, form = u[k], r[k], a[k], form[k]; f = sst(top - .26 * S, top - .03 * S, V[u, 1]); r1 = r + (form * (1.22 + .12 * np.clip(r / form - 1.25, 0, 1)) - r) * f; at2 = {}
    for v, ra, an in zip(u, r1, a):
        if ('waist', v) not in twin:
            twin['waist', v] = len(V) + len(s.new['POSITION'])
            for key in s.new: s.new[key].append(np.array([at['hips'][0] + np.sin(an) * ra, V[v, 1], at['hips'][2] + np.cos(an) * ra]) if key == 'POSITION' else np.asarray(s.A[key][v], float).ravel() if key not in ('JOINTS_0', 'WEIGHTS_0') else four(s, v)[key == 'WEIGHTS_0'])
        at2[v] = twin['waist', v]
    m = np.arange(len(V)); m[list(at2)] = list(at2.values()); return m[F]
def four(s, v): t = np.argsort(-s.W[v])[:4]; w = s.W[v][t]; w = np.floor(w / w.sum() * 255 + .5); w[0] += 255 - w.sum(); return t, w


def slivers(s, F, cut):
    """Shreds that hang on nothing: beside a boot, or at the belt out where the hand is."""
    if not len(F): return np.zeros(0, bool)
    c = threads(s, F); n = np.bincount(c); P = s.V[F].mean(1); lo = np.full(len(n), 9.); at, S = s.at, s.s
    if cut == 'boots': np.minimum.at(lo, c, np.where(P[:, 0] > 0, *[along(P, at['shin' + q], at['foot' + q])[0] for q in 'LR'])); low = np.full(len(n), 9.); np.minimum.at(low, c, P[:, 1]); return (n[c] < 70) & (lo[c] > .105 * S) & (low[c] > at['footL'][1] + .02 * S)
    np.minimum.at(lo, c, np.hypot(P[:, 0] - at['hips'][0], P[:, 2] - at['hips'][2])); hi = np.full(len(n), -9.); np.maximum.at(hi, c, P[:, 1]); soft = np.bincount(c, s.w('sk', 'arm', 'fore', 'hand')[F].mean(1)) / np.maximum(n, 1); return (n[c] < 90) & (lo[c] > .27 * S) & (soft[c] > .15) & (hi[c] > at['hips'][1] - .12 * S)


def torn(s, F):
    """Puts the legs as far apart as in a long step and says which triangles are drawn out to slabs by it."""
    V, S, at = s.V, s.s, s.at; out = np.zeros(len(F), bool)
    for sg in (1, -1):
        Q = np.zeros_like(V)
        for b, name in enumerate(s.bn):
            w = s.W[:, b]
            if not w.any(): continue
            X = V
            if name[:-1] in ('thigh', 'shin', 'foot'):
                t = sg * .5 * (1 if name[-1] == 'L' else -1); o = at['thigh' + name[-1]]; d = V - o; X = np.stack([d[:, 0] + (.12 if name[-1] == 'L' else -.12) * -d[:, 1], d[:, 1] * np.cos(t) - d[:, 2] * np.sin(t), d[:, 1] * np.sin(t) + d[:, 2] * np.cos(t)], 1) + o
            Q += w[:, None] * X
        e0 = np.linalg.norm(V[F] - np.roll(V[F], 1, 1), axis=2).max(1); e1 = np.linalg.norm(Q[F] - np.roll(Q[F], 1, 1), axis=2).max(1); out |= (e1 > .13 * S) & (e1 > 1.9 * e0)
    return out


def sole(s, F, twin):
    """Nothing in a boot may go with the coat or with the other leg, or it is drawn out between the two when he walks: such a point gets a twin that goes with this shin, or its triangle is left out."""
    if not len(F): return F
    V, S, at = s.V, s.s, s.at; W = {q: s.w('thigh' + q, 'shin' + q, 'foot' + q) for q in 'LR'}; P = V[F].mean(1); L = P[:, 0] > (at['shinL'][0] + at['shinR'][0]) / 2; mine = np.where(L[:, None], W['L'][F], W['R'][F]); bad = mine < .75; k = bad.any(1)
    if not k.any(): return F
    D = np.where(L, *[along(P, at['shin' + q], at['foot' + q])[0] for q in 'LR']); side = np.linalg.norm(V[F] - np.roll(V[F], 1, 1), axis=2).max(1); drop = k & ((D > .15 * S) | (side > .16 * S)); F = F.copy()
    for i in np.where(k & ~drop)[0]:
        q = 'L' if L[i] else 'R'
        for c in np.where(bad[i])[0]:
            v = int(F[i, c])
            if (v, q) not in twin:
                twin[v, q] = len(V) + len(s.new['POSITION']); h = sst(-.055, .065, V[v, 1] - at['shin' + q][1]); foot = sst(.10 * S, .03 * S, V[v, 1] - at['foot' + q][1]); w = np.round(np.array([h, (1 - h) * (1 - foot), (1 - h) * foot, 0]) * 255); w[np.argmax(w)] += 255 - w.sum()
                for key in s.new: s.new[key].append(np.array([s.bn.index(b + q) for b in ('thigh', 'shin', 'foot')] + [0]) if key == 'JOINTS_0' else w if key == 'WEIGHTS_0' else np.asarray(s.A[key][v], float).ravel())
            F[i, c] = twin[v, q]
    return F[~drop]


def loose(s, F, k, own, low=None, top=None):
    """k, and whatever of F hangs together with nothing that is certainly the piece's own."""
    _, q = np.unique(np.round(s.V[F.ravel()] / 5e-4).astype(int), axis=0, return_inverse=True); f = q.reshape(-1, 3); g = f[~k]; n = q.max() + 1
    if not len(g): return k
    c = connected_components(coo_matrix((np.ones(2 * len(g)), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (n, n)), False)[1]; good = np.zeros(c.max() + 1, bool); good[c[f[~k & own][:, 0]]] = True
    if low is not None: hi = np.full(c.max() + 1, 9.); np.minimum.at(hi, c[f[~k][:, 0]], s.V[F[~k]][:, :, 1].min(1)); good |= hi > low
    if top is not None: hi = np.full(c.max() + 1, -9.); np.maximum.at(hi, c[f[~k][:, 0]], s.V[F[~k]][:, :, 1].max(1)); good |= hi > top                    # a mask or a beehive that sits on the shoulder is no scrap
    return k | ~good[c[f[:, 0]]]


def mend(path, name, out=None):
    s = Suit(path, name)
    if 'hale' in s.X: return f'{name}: has been here'
    kn = knees(s); W0 = s.W.copy(); hangs, turned = coat(s); mine = getattr(s, 'turned', np.zeros(s.n0, bool)); keep = mine.any(); new, rise = grow(s, hangs); X = s.X; cl, pr = cloak(s, hangs), crowns(s); pr, pole = pr; bench = None; twin = {}
    lists = {}; moved = {}
    for low in (False, True):
        key = 'cutsLow' if low else 'cuts'
        if key not in X: continue
        C = {k: s.tri(X[key][k]) for k in SLOTS}; give = {k: [] for k in SLOTS}
        for k in SLOTS:
            F = C[k]; gone = np.zeros(len(F), bool)
            if len(F):
                for to, m in parts(s, hangs, F, k):
                    m = m & ~gone
                    if m.any() and to: give[to].append(F[m])
                    gone |= m
                    if not low: moved[f'{k}>{to}'] = int(m.sum())
            C[k] = F[~gone]
        whole = s.tri(X['wholeLow' if low else 'whole']); W1 = s.W; s.W = W0 if keep else W1; sk, lg = s.w('sk')[whole], [s.w('shin' + q, 'foot' + q)[whole] for q in 'LR']; m = torn(s, whole) & ((sk.max(1) > .25) & (np.maximum(*lg).max(1) > .3) | (lg[0].max(1) > .3) & (lg[1].max(1) > .3)); whole = whole[~m]; s.W = W1          # where a hem was grown to a shin or one shin to the other
        if m.any() and not low: moved['hem cut loose'] = int(m.sum())
        for k in SLOTS:
            if give[k]:                                                                       # nothing twice: what the neighbour has already he does not get again
                A = np.concatenate(give[k]); has = {tuple(sorted(t)) for t in C[k].tolist()}; A = np.array([t for t in A.tolist() if tuple(sorted(t)) not in has], int).reshape(-1, 3); C[k] = np.concatenate([C[k], A])
        for k in ('shoulders', 'gloves', 'chest', 'helm'):                                         # and what came from next door is looked at like the rest
            if give[k] and len(C[k]):
                for to, m in parts(s, hangs, C[k], k):
                    if to is None: C[k] = C[k][~m]; break
        if len(C['chest']): C['chest'] = C['chest'][~chips(s, C['chest'], s.at['head'][1])]
        C['chest'] = C['chest'][~pr[C['chest']].all(1) & ~pole[C['chest']].all(1)]; q = threads(s, C['chest']) if len(C['chest']) else None; C['chest'] = C['chest'] if q is None else C['chest'][(np.bincount(q)[q] > 12) | (s.V[C['chest']][:, :, 1].min(1) < s.at['neck'][1])]; C['shoulders'] = C['shoulders'][~pr[C['shoulders']].all(1)] if len(C['shoulders']) else C['shoulders']
        for k in ('legs', 'boots'):
            m = cl[C[k]].sum(1) >= 2
            if m.any():
                C['chest'] = np.unique(np.concatenate([C['chest'], C[k][m]]), axis=0); C[k] = C[k][~m]; moved[k + '>cloak'] = int(m.sum()); q = threads(s, C[k]); m = (np.bincount(q)[q] < 90) & (np.bincount(q, hangs[C[k]].mean(1)) / np.maximum(np.bincount(q), 1) > .4)[q]; C[k] = C[k][~m]          # and the threads it leaves behind
            m = torn(s, C[k]); C[k] = C[k][~m]; C[k] = C[k][~slivers(s, C[k], k)]
            if m.any() and not low: moved[k + ' torn'] = int(m.sum())
        if bench is None: bench = seat(s, hangs, C['legs']) if len(C['legs']) else np.zeros((0, 3), int)
        C['boots'] = sole(s, C['boots'], twin); C['legs'] = np.concatenate([waist(s, hangs, C['legs'], twin), bench])
        if len(new):
            C['legs'] = np.concatenate([C['legs'], new[rise > -.13 * s.s]]); C['boots'] = np.concatenate([C['boots'], new[rise < .02 * s.s]]); whole = np.concatenate([whole, new])
        lists[key] = (whole, C)
    if keep:                                                                                  # the pieces get points of their own with the new bones, the whole suit keeps the old ones
        t = np.where(mine)[0]; t = t[np.isin(t, np.concatenate([F.ravel() for w, C in lists.values() for F in C.values()]))]; to = np.arange(65536 * 2); to[t] = len(s.V) + len(s.new['POSITION']) + np.arange(len(t))
        for v in t:
            jw = four(s, v)
            for key in s.new: s.new[key].append(np.asarray(jw[key == 'WEIGHTS_0'] if key in ('JOINTS_0', 'WEIGHTS_0') else s.A[key][v], float).ravel())
        lists = {k: (w, {q: to[F] for q, F in C.items()}) for k, (w, C) in lists.items()}; s.turned = np.zeros(s.n0, bool)
    n1 = len(s.V) + len(s.new['POSITION'])
    if n1 > 65535: raise ValueError(f'{name}: {n1} points')
    if len(bench): moved['seat'] = len(bench)
    if kn: moved['knees back from'] = kn
    if twin: moved['twins'] = len(twin)
    said = f"{name}: {turned} points told anew, {len(new)} triangles of leg, " + ' '.join(f'{k} {v}' for k, v in moved.items() if v); s.hangs, s.fresh, s.lists = hangs, new, lists
    if out: save(s, lists, out)
    return said if out else (s, said)


def save(s, lists, out):
    j, X = s.j, s.X; I, o = [], 0
    def put(F): nonlocal o; r = [o, int(F.size)]; I.append(F.ravel()); o += F.size; return r
    for key, w in (('cuts', 'whole'), ('cutsLow', 'wholeLow')):
        if key in lists: X[w] = put(lists[key][0]); X[key] = {k: put(F) for k, F in lists[key][1].items()}
    own = X.get('own'); X['own'] = [own, s.n0 - own] if isinstance(own, int) else own
    if own is None: del X['own']
    X['hale'] = 1; X['tris'] = o // 3; top = np.argsort(-s.W, 1)[:, :4]; tw = np.take_along_axis(s.W, top, 1); tw = np.floor(tw / tw.sum(1, keepdims=True) * 255 + .5); tw[:, 0] += 255 - tw.sum(1); k = getattr(s, 'turned', np.zeros(s.n0, bool)); s.A['JOINTS_0'][k] = top[k]; s.A['WEIGHTS_0'][k] = tw[k]
    data = {i: np.concatenate([s.A[a], np.array(s.new[a]).reshape(-1, s.A[a].shape[1]).astype(s.A[a].dtype)]) for a, i in s.p['attributes'].items()}; data[s.p['indices']] = np.concatenate(I).astype('<u2' if len(s.V) + len(s.new['POSITION']) < 65536 else '<u4')[:, None]; views = {j['accessors'][i]['bufferView']: i for i in data}; B = bytearray()
    for n, v in enumerate(j['bufferViews']):                                                    # the block written anew: tables that have grown, pictures as they were
        if n in views:
            i = views[n]; a = j['accessors'][i]; d = np.ascontiguousarray(data[i]); st = v.get('byteStride'); w = d.itemsize * d.shape[1]; raw = d.tobytes() if not st or st == w else np.pad(np.frombuffer(d.tobytes(), 'u1').reshape(-1, w), ((0, 0), (0, st - w))).tobytes(); a['count'] = len(d); a.pop('byteOffset', None)
            if 'min' in a: a['min'], a['max'] = d.min(0).tolist(), d.max(0).tolist()
        else: raw = getattr(s, 'swap', {}).get(n) or bytes(s.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])
        v['byteOffset'] = len(B); v['byteLength'] = len(raw); B += raw + b'\0' * (-len(raw) % 4)
    j['buffers'][0]['byteLength'] = len(B); G.save(out, j, B)


# ---- looking
def look(s, out):
    """Blender's own picture: the whole suit by what is what, from before and behind, and the six pieces in their paint."""
    import bpy; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; V = np.concatenate([s.V, np.array(s.new['POSITION']).reshape(-1, 3)]); whole, C = s.lists['cuts']; hang = np.r_[s.hangs, np.zeros(len(V) - len(s.V), bool)]; col = np.where(hang[:, None], (.75, .08, .06), (.5, .5, .52)); col[len(s.V):] = (.05, .8, .1); paint = np.concatenate([s.col ** 2.2, np.tile((.05, .6, .1), (len(V) - len(s.V), 1))])
    M = bpy.data.materials.new('m'); nt = M.node_tree; at = nt.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'c'; nt.links.new(at.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
    def add(F, c, x, turn=0):
        me = bpy.data.meshes.new('x'); P = V[:, [0, 2, 1]] * (1, -1, 1); P = P * (-1, -1, 1) if turn else P; me.from_pydata((P + (x, 0, 0)).tolist(), [], F.tolist()); a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype(np.float32).ravel()); me.materials.append(M); o = bpy.data.objects.new('x', me); sc.collection.objects.link(o)
    add(whole, col, 0); add(whole, col, 1.3, 1)
    for i, k in enumerate(SLOTS): add(C[k], paint, 2.6 + 1.1 * i)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 9.6; cam.location = (3.95, -9, 1.0); cam.rotation_euler = (np.pi / 2, 0, 0); sc.camera = cam; W = bpy.data.worlds.new('w'); sc.world = W; W.node_tree.nodes['Background'].inputs[0].default_value = (.5, .5, .55, 1)
    L = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); L.data.energy = 3; L.rotation_euler = (.9, .3, .4); sc.collection.objects.link(L); sc.render.engine = 'CYCLES'; sc.cycles.samples = 8; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x, sc.render.resolution_y = 1920, 470; sc.render.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True)


def suits():
    import re; t = open(os.path.join(ROOT, 'src/data/items.js')).read(); t = t[t.index('SUITS = {'):]; return [f'{c}_{x}' for c, l in re.findall(r"(\w+): \[((?:'\w+'(?:, )?)+)\]", t[:t.index('};')]) for x in re.findall(r"'(\w+)'", l)]
def job(a):
    n, how, rev = a; f = os.path.join(OUT, n + '.glb')
    try:
        if rev:
            with tempfile.NamedTemporaryFile(suffix='.glb') as t: t.write(subprocess.run(['git', 'show', f'{rev}:assets/models/{n}.glb'], cwd=ROOT, capture_output=True, check=True).stdout); t.flush(); r = mend(t.name, n, None if how == 'dry' else f)
        else: r = mend(f, n, None if how == 'dry' else f)
        return r if isinstance(r, str) else r[1]
    except Exception as e: import traceback; return f'{n}: FAILED {e!r} ' + traceback.format_exc().splitlines()[-3]
if __name__ == '__main__':
    a = sys.argv[1:]; J = 3; rev = None
    if '--jobs' in a: i = a.index('--jobs'); J = int(a[i + 1]); del a[i:i + 2]
    if '--from' in a: i = a.index('--from'); rev = a[i + 1]; del a[i:i + 2]
    if '--look' in a: i = a.index('--look'); f = os.path.join(IN, a[i + 2] + '.glb'); s, t = mend(f, a[i + 2]); print(t); look(s, a[i + 1]); sys.exit()
    how = 'dry' if '--dry' in a else ''; N = [x for x in a if x[0] != '-'] or suits()
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(J) as ex:
        for r in ex.map(job, [(n, how, rev) for n in N]): print(r, flush=True)
