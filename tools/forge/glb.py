"""The models of the game on the disk: GLB as ever, but the geometry lies in one small packed block. Every tool opens a model with read() and saves it with write(), and never needs to know.

    import glb; b = glb.read('assets/models/bone_matron.glb')      the bytes of a plain GLB, packed or not on the disk
    glb.write(path, b)                                              packs and saves (pack=False: saves as it is)

What is packed how (the game's half is src/core/unpack.js, a node tool's is tools/glb.mjs; the three must agree to the last bit):
  The JSON chunk stays readable; its accessors keep count, type, min and max and lose their bufferView. "VELSCOUR_pack" in its extensions says where the block is and how it is cut up. Pictures are not touched.
  Places  one grid for all three axes, 0.2 mm for bodies (so nothing moves by more than 0.1), finer for small things, up to 0.6 mm for buildings. Points in the same place are one place with several "wedges": half of all points of a model lie on a seam of the sheet.
  Triangles  are not listed but walked: from an open edge to the triangle beyond it, one of seven words each (nothing there / a new place / the next or the last place along the border / one named by number / later, it lies across a seam /
          the same triangle as in an earlier range). A range (a level, a piece of a suit) keeps its own triangles; their order inside it is new, and better for the graphics card than it was.
  Numbers  are foretold from what is known and only the difference is kept: a place from the triangle before it (the fourth corner of a parallelogram), its spot on the sheet from the shape of the triangle, the normal from the faces round it, the tangent from sheet and places
          (nine in ten need nothing at all), weights from the two neighbours.
  Marks  a few points name a bone twice, on purpose: the thumbs (tools/rig/thumb.py) and the stiff things on a back (tools/rig/joint.py). Weights cannot tell that, so a model that has such points has one plain byte more, _MARK (what it means: marks), and gets them back when it is unpacked.
  All that is zipped, table by table."""
import json, os, re, struct, sys, zlib
import numpy as np

NAME = 'VELSCOUR_pack'; NRM = 96; TAN = 256; CT = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
KNOWN = {'POSITION': (5126, 3), 'NORMAL': (5120, 3), 'TANGENT': (5120, 4), 'TEXCOORD_0': (5123, 2), 'JOINTS_0': (5121, 4), 'WEIGHTS_0': (5121, 4), '_REGION': (5121, 1), '_SLOT': (5121, 1), '_AO': (5121, 1)}
SPANS = ('whole', 'wholeLow'), ('cuts', 'cutsLow')
SKIP, NEW, NEXT, LAST, REF, LATER, SAME = range(7)
TABLES = 'op wedge wedge2 ref seed pos pos0 uv0 uv1 uv2 uv3 nrm0 nrm1 nrm2 tan sign skin joint wgt0 wgt1 wgt2'.split()          # then one for every plain byte (_REGION, _SLOT, _AO)


# ---- the box round it all
def split(b):
    """GLB -> its JSON, its block of bytes."""
    n = struct.unpack('<I', b[12:16])[0]; return json.loads(bytes(b[20:20 + n])), b[28 + n:]


def join(j, B):
    B = bytes(B) + b'\0' * (-len(B) % 4); j['buffers'] = [dict(byteLength=len(B))]; s = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); s += b' ' * (-len(s) % 4)
    return struct.pack('<4sIIII', b'glTF', 2, 28 + len(s) + len(B), len(s), 0x4E4F534A) + s + struct.pack('<II', len(B), 0x004E4942) + B


def table(j, B, i):
    """One accessor of a plain GLB as rows of numbers."""
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(CT[a['componentType']]); k = NC[a['type']]; w = t.itemsize * k; st = v.get('byteStride') or w; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    return np.lib.stride_tricks.as_strided(np.frombuffer(B, np.uint8, st * (a['count'] - 1) + w, o), (a['count'], w), (st, 1)).copy().view(t).reshape(a['count'], k)


def packed(b): return NAME.encode() in bytes(b[20:20 + struct.unpack('<I', b[12:16])[0]])
def read(f): b = f if isinstance(f, (bytes, bytearray)) else open(f, 'rb').read(); return unpack(b) if packed(b) else b


def write(f, b, pack=True, turn=None, snip=None):
    """Saves a model, packed (and proved, point by point) unless PLAIN=1 or it is none of the Forge's. turn, snip: see squeeze."""
    if pack and not os.environ.get('PLAIN') and (turn is not None or snip is not None or not packed(b)):
        try: b = prove(read(b), turn, snip)[0]
        except ValueError as e: print(f'{os.path.basename(str(f))} stays unpacked: {e}')
    open(str(f) + '~', 'wb').write(b); os.replace(str(f) + '~', f); return len(b)


def spans(ex):
    """Every range of triangles the game may ask for: (where it stands, first, how many)."""
    return [*[(('lods', i), q) for i, q in enumerate(ex.get('lods', []))], *[((k,), ex[k]) for k in SPANS[0] if k in ex], *[((k, s), q) for k in SPANS[1] if k in ex for s, q in ex[k].items()]]


# ---- small helpers both ways
zig = lambda d: ((d << 1) ^ (d >> 31)) if isinstance(d, int) else ((d.astype(np.int64) << 1) ^ (d.astype(np.int64) >> 63))
zag = lambda q: (q >> 1) ^ -(q & 1)
short = lambda d: (d + 32768 & 65535) - 32768
unit = lambda x: x / (np.sqrt(x[:, 0] ** 2 + x[:, 1] ** 2 + x[:, 2] ** 2)[:, None] + 1e-30)
def crossed(a, b): return np.stack([a[:, 1] * b[:, 2] - a[:, 2] * b[:, 1], a[:, 2] * b[:, 0] - a[:, 0] * b[:, 2], a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]], 1)
def frame(n):
    """Two directions square to each of these (nothing here but + - * /, so that every machine says the same)."""
    x, y, z = n.T; s = np.where(z >= 0, 1., -1.); a = -1 / (s + z); b = x * y * a; return np.stack([1 + s * x * x * a, s * b, -s * x], 1), np.stack([b, s + y * y * a, -y], 1)


def faces(Q, T, VP, seg, born):
    """The normal of every place out of the faces round it, big ones counting more; only those of the range in which the place first turned up."""
    pt = VP[T]; q = Q.astype(np.float64); f = crossed(q[pt[:, 1]] - q[pt[:, 0]], q[pt[:, 2]] - q[pt[:, 0]]); ok = (born[pt] == seg[:, None]).ravel(); w = np.repeat(f, 3, 0)[ok]; i = pt.ravel()[ok]
    n = np.stack([np.bincount(i, w[:, c], len(Q)) for c in range(3)], 1); z = (n == 0).all(1); n[z] = (0, 0, 1); return unit(n)


def turned(n0, rx, ry):
    """Normals from their foretold ones and the two small steps beside them."""
    t, b = frame(n0); x, y = rx / NRM, ry / NRM; z = 1 - np.abs(x) - np.abs(y); f = np.maximum(-z, 0); x = np.where(x >= 0, x - f, x + f); y = np.where(y >= 0, y - f, y + f); v = t * x[:, None] + b * y[:, None] + n0 * z[:, None]; return np.floor(unit(v) * 127 + .5).astype(np.int64)


def normals(n0, kind, twin, r):
    """All normals, row after row: the second wedge of a place takes the first one's for granted."""
    out = np.zeros((len(kind), 3), np.int64); a = kind != 1; out[a] = turned(n0[a], r[a, 0], r[a, 1]); left = np.flatnonzero(~a); done = a.copy()
    while len(left): go = left[done[twin[left]]]; out[go] = turned(unit(out[twin[go]].astype(float)), r[go, 0], r[go, 1]); done[go] = True; left = left[~done[left]]
    return out


def along(Q, U, T, VP, N):
    """The tangents one would expect, and the third direction, for every point."""
    q = Q.astype(np.float64)[VP]; u = U.astype(np.float64); a, b, c = T.T; e, f = q[b] - q[a], q[c] - q[a]; d, g = u[b] - u[a], u[c] - u[a]; s = np.sign(d[:, 0] * g[:, 1] - g[:, 0] * d[:, 1])[:, None]; t = np.repeat((e * g[:, 1:] - f * d[:, 1:]) * s, 3, 0); i = T.ravel()
    t = np.stack([np.bincount(i, t[:, k], len(VP)) for k in range(3)], 1); n = unit(N.astype(float)); t = t - n * (t[:, 0] * n[:, 0] + t[:, 1] * n[:, 1] + t[:, 2] * n[:, 2])[:, None]; z = (t * t).sum(1) < 1e-3; t[z] = frame(n[z])[0]; t = unit(t); return t, crossed(n, t)


# ---- packing
def walk(I, UV, PV, ends):
    """The triangles as a walk. PV: the place of every point. -> the words, and for every new place and wedge what was known when it turned up."""
    PV = PV.tolist(); newP = [-1] * (max(PV) + 1); newV = [-1] * len(PV); op, wd, ref, seeds, oldP, oldV, VP, chain, last, born, tris, sizes, pc, vc, seen = ([] for _ in range(15)); seen = {}; I = I.tolist(); out = []

    def wedge(v, p, exp):
        w = newV[v]
        if w >= 0: c = 0 if w == exp else 3 + chain[p].index(w)
        else: w = newV[v] = len(oldV); oldV.append(v); VP.append(p); c = 0 if not chain[p] else 2 if UV[v] == UV[oldV[exp]] else 1; chain[p].append(w); fresh.append((w, c, exp if c else -1))
        last[p] = w; return w, c

    def place(p0, s):
        q = newP[p0]
        if q < 0: q = newP[p0] = len(oldP); oldP.append(p0); chain.append([]); last.append(-1); out.append(-1); born.append(s); return q, True
        return q, False

    for s, (a0, a1) in enumerate(zip(ends, ends[1:])):
        he = {}; T = []
        for f in range(a0, a1, 3):
            t = I[f:f + 3]; a, b, c = PV[t[0]], PV[t[1]], PV[t[2]]
            if a == b or b == c or a == c: continue                       # no wider than a line: nobody ever saw it
            for k in ((a, b), (b, c), (c, a)): he.setdefault(k, []).append(len(T))
            T.append(t)
        sizes.append(len(T)); done = [False] * len(T); left = len(T); seed = 0; A, B, WA, WB, WO, P, N, L = ([] for _ in range(8)); stack, wait = [], []; out[:] = [-1] * len(out); lastref = 0

        def gate(a, b, wa, wb, wo, p, n):
            g = len(A); A.append(a); B.append(b); WA.append(wa); WB.append(wb); WO.append(wo); P.append(p); N.append(n); L.append(True); out[a] = g
            if p >= 0: N[p] = g
            if n >= 0: P[n] = g
            stack.append(g); return g
        while left:
            g = -1; force = False
            while stack:
                g = stack.pop()
                if L[g]: break
                g = -1
            while g < 0 and wait:
                g = wait.pop(); force = True
                if not L[g]: g = -1
            if g < 0:                                                     # nowhere to go on: a triangle by itself
                while done[seed]: seed += 1
                t = T[seed]; done[seed] = True; left -= 1; ps, ws, cs = [], [], []
                for k in range(3):
                    p, new = place(PV[t[k]], s); seeds.append(0 if new else 1 + zig(short(p - lastref))); lastref = p; fresh = []
                    if new: pc.append((ps[0] if k else p - 1, -1, -1) if k < 2 else (ps[0], ps[1], -1))
                    w, c = wedge(t[k], p, last[p]); cs.append(c)
                    for q in fresh: vc.append((ws[0], ws[1], -1, *q[1:]) if k == 2 else (ws[0], -1, -1, *q[1:]) if k else (-1, -1, -1, *q[1:]))
                    ps.append(p); ws.append(w)
                a, b, c = ps; wa, wb, wc = ws; wd.append(cs); tris.append(ws); seen[a, b] = wc; seen[b, c] = wa; seen[c, a] = wb
                g1 = gate(b, a, wb, wa, wc, -1, -1); g3 = gate(a, c, wa, wc, wb, g1, -1); gate(c, b, wc, wb, wa, g3, g1); continue
            p, q = A[g], B[g]; t = next((k for k in he.get((oldP[p], oldP[q]), ()) if not done[k]), -1); gp, gn = P[g], N[g]
            if t < 0:
                op.append(SKIP); L[g] = False
                if gp >= 0: N[gp] = -1
                if gn >= 0: P[gn] = -1
                continue
            v = T[t]
            while PV[v[0]] != oldP[p]: v = v[1:] + v[:1]
            if not force and (UV[v[0]] != UV[oldV[WA[g]]] or UV[v[1]] != UV[oldV[WB[g]]]) and (not s or min(newV[v[0]], newV[v[1]], newV[v[2]]) < 0): op.append(LATER); wait.append(g); continue          # first the whole island of the sheet, then the next one
            L[g] = False; done[t] = True; left -= 1; fresh = []; wp, cp = wedge(v[0], p, WA[g])
            for e in fresh: vc.append((-1, -1, -1, *e[1:]))
            fresh = []; wq, cq = wedge(v[1], q, WB[g])
            for e in fresh: vc.append((wp, -1, -1, *e[1:]))
            r, new = place(PV[v[2]], s); wo = WO[g] if cp in (0, 2) and cq in (0, 2) else -1; x = A[gp] if gp >= 0 else -1; y = B[gn] if gn >= 0 else -1; be = seen.get((p, q), -1) if s else -1; h = hp = -1; fresh = []
            if new: op.append(NEW); pc.append((p, q, VP[WO[g]])); exp = -1
            elif be >= 0 and VP[be] == r: op.append(SAME); exp = be
            elif r == y: op.append(NEXT); exp = WB[gn]
            elif r == x: op.append(LAST); exp = WA[gp]
            else: op.append(REF); ref.append(zig(short(r - p))); exp = last[r]
            wr, cr = wedge(v[2], r, exp)
            for e in fresh: vc.append((wp, wq, wo, *e[1:]))
            if not new and r == y:
                L[gn] = False; n2 = N[gn]
                if r == x and gp != gn:
                    L[gp] = False; a = P[gp]
                    if a >= 0: N[a] = n2
                    if n2 >= 0: P[n2] = a
                else: gate(p, r, wp, wr, wq, gp, n2)
            elif not new and r == x: L[gp] = False; gate(r, q, wr, wq, wp, P[gp], gn)
            else:
                h = out[r]
                if h >= 0 and L[h]: hp = P[h]
                else: h = -1
                if new: h = gate(p, r, wp, wr, wq, gp, -1); gate(r, q, wr, wq, wp, h, gn)
                else: gate(p, r, wp, wr, wq, gp, h); gate(r, q, wr, wq, wp, hp, gn)
            seen[p, q] = wr; seen[q, r] = wp; seen[r, p] = wq; wd.append((cp, cq, cr)); tris.append((wp, wq, wr))
    ar = lambda a, k=0: np.array(a, np.int64).reshape(-1, k) if k else np.array(a, np.int64)
    return dict(op=ar(op), wd=ar(wd, 3), ref=ar(ref), seed=ar(seeds), oldP=ar(oldP), oldV=ar(oldV), VP=ar(VP), born=ar(born), T=ar(tris, 3), sizes=sizes, pc=ar(pc, 3), vc=ar(vc, 5))


def sheet(U, Q, VP, vc):
    """Where on the sheet a point is expected: the triangle keeps its shape. -> foretold, which kind (0 goes on inside an island, 1 begins one, 2 its second point, 3 its first, 9 the same as its twin)."""
    a, b, o, c, tw = vc.T; n = len(U); q = Q.astype(np.float64)[VP]; u = U.astype(np.float64); two = (a >= 0) & (b >= 0); kind = np.where(c == 2, 9, np.where(two, np.where(o >= 0, 0, 1), np.where(a >= 0, 2, 3)))
    e, d = q[b] - q[a], q - q[a]; k = np.maximum(e[:, 0] * e[:, 0] + e[:, 1] * e[:, 1] + e[:, 2] * e[:, 2], 1); s = (e[:, 0] * d[:, 0] + e[:, 1] * d[:, 1] + e[:, 2] * d[:, 2]) / k; x = crossed(e, d); t = np.sqrt(x[:, 0] * x[:, 0] + x[:, 1] * x[:, 1] + x[:, 2] * x[:, 2]) / k; f = u[b] - u[a]
    side = lambda p: np.sign((p[:, 1] - u[a, 1]) * f[:, 0] - (p[:, 0] - u[a, 0]) * f[:, 1]); here, there = side(u), side(u[o]); run = np.zeros(n); h = 1.
    for i in np.flatnonzero(kind < 2).tolist():
        run[i] = -there[i] if kind[i] == 0 and there[i] else h
        if here[i]: h = here[i]
    t = t * run; best = np.stack([u[a, 0] + f[:, 0] * s - f[:, 1] * t, u[a, 1] + f[:, 1] * s + f[:, 0] * t], 1); best = np.floor(np.where(np.isfinite(best), best, 0) + .5).astype(np.int64)
    return np.where((kind == 9)[:, None], U[tw], np.where((kind < 2)[:, None], best, np.where((kind == 2)[:, None], U[a], np.concatenate([np.zeros((1, 2), np.int64), U[:-1]])))), kind


def deflate(parts):
    """All tables in one zlib stream; each is zipped the way that suits it, small neighbours together."""
    def z(d): return min((c.compress(d) + c.flush(zlib.Z_SYNC_FLUSH) for c in (zlib.compressobj(9, zlib.DEFLATED, -15, 9, s) for s in (0, 1, 2))), key=len)
    out = []; a = 0
    for d in parts:
        if not d: continue
        n = z(d)
        if out: both = z(out[-1][0] + d)
        if out and len(both) <= len(out[-1][1]) + len(n): out[-1] = (out[-1][0] + d, both)
        else: out.append((d, n))
    all_ = b''.join(d for d, _ in out); return b'\x78\xda' + b''.join(n for _, n in out) + b'\x03\x00' + struct.pack('>I', zlib.adler32(all_))


def held(j): e = next((n['extras'] for n in j.get('nodes', ()) if 'extras' in n), {}); return True if any(n.get('name') == 'grip' for n in j.get('nodes', ())) else 'whole' in e if j.get('skins') else bool(re.match(r'(?!prop|house|beast|[a-z]_)[a-z]', e.get('kind') or ''))          # a suit (it has its whole range) or a thing for the hand (with a skeleton of its own, bones.py, it has the joint `grip`)


def step_of(size, body, held=False):
    """How fine the grid is, in metres. What is held or worn is laid on the finest there is: the game looks for the haft in a slice through it and for the
    place of a shield on a back (anim/arms.js), and of two places alike to a hair another one won."""
    return max(0 if held else min(size / 8192, .0002 if body else min(.0006, max(.0002, size / 10000))), size / 65000) or 1e-6


def marks(J, W):
    """Who names a bone twice, and how. 1: the last of four empty shares names the first bone once more (a thumb that hangs on the hand); 2 to 255: the first two shares are one bone's, and so much of it (of 255) is the first one's (a wing, a ring of moons)."""
    J, W = J.astype(np.int64), W.astype(np.int64); on = J[:, 0] > 0; two = on & (J[:, 0] == J[:, 1]) & (W[:, 2:] == 0).all(1); return np.where(two, np.clip(W[:, 0], 2, 255), np.where(on & (J[:, 3] == J[:, 0]) & (W[:, 3] == 0), 1, 0)).astype(np.uint8)[:, None]


def weave(J, W, like, ab, b_):
    """Joints and weights -> the tables skin, joint, wgt0, wgt1, wgt2. like, ab, b_: which point each one is foretold from, and which second one where there are two (squeeze; for a model that is packed already arrays(..., trace) says it)."""
    by = lambda x: x.astype(np.uint8).tobytes(); R = {}
    W = W.astype(np.int64); K = np.where(W > 0, J.astype(np.int64), 255); i = np.argsort(K, 1, kind='stable'); K, W = np.take_along_axis(K, i, 1), np.take_along_axis(W, i, 1)
    for i in range(1, 4): e = (K[:, i] == K[:, i - 1]) & (K[:, i] < 255); W[e, i] += W[e, i - 1]; W[e, i - 1] = 0; K[e, i - 1] = 255          # a bone named twice
    i = np.argsort(K, 1, kind='stable'); K, W = np.take_along_axis(K, i, 1), np.take_along_axis(W, i, 1); W[:, 0] += 255 - W.sum(1); s1 = (K == K[like]).all(1); s2 = (K == K[np.where(ab, b_, like)]).all(1); s1[0] = s2[0] = False
    code = np.where(s1, 0, np.where(s2, 1, 2)); w0 = np.where((s1 & s2)[:, None], W[like] + W[np.where(ab, b_, like)] + 1 >> 1, np.where(s1[:, None], W[like], np.where(s2[:, None], W[np.where(ab, b_, like)], 0))); ctx = np.where(code == 2, 2, np.where(s1 & s2, 0, 1)); d = (W - w0)[:, :3]; d = zig((d + 128 & 255) - 128)
    R['skin'] = by(code); R['joint'] = by(K[code == 2]); R.update({'wgt%d' % k: by(d[ctx == k] if k < 2 else W[ctx == 2][:, :3]) for k in range(3)})
    return R


def squeeze(b, turn=None, snip=None, trace=None):
    """Plain GLB -> packed GLB. turn: first, how many, ... points whose relief is drawn the other way up (relief.json); snip: triangles to leave out (snips.json). trace: a dict that is told which old point each new one was (prove). Raises ValueError on a file that is not the Forge's kind."""
    j, B = split(b); m = j['meshes']; p = m[0]['primitives'][0]; at = p['attributes']; J = j['accessors']
    if len(m) != 1 or len(m[0]['primitives']) != 1 or 'indices' not in p or not {'POSITION', 'NORMAL', 'TANGENT', 'TEXCOORD_0'} <= set(at) or any(k not in KNOWN or (J[i]['componentType'], NC[J[i]['type']]) != KNOWN[k] for k, i in at.items()): raise ValueError('not a model of the Forge')
    G = {k: table(j, B, i) for k, i in at.items()}; I = table(j, B, p['indices']).ravel().astype(np.int64); ex = next((n['extras'] for n in j['nodes'] if 'extras' in n), {}); V = G['POSITION'].astype(np.float64); body = 'JOINTS_0' in at
    if body and (x := marks(G['JOINTS_0'], G['WEIGHTS_0'])).any(): G['_MARK'] = x
    for k in ('_REGION', '_SLOT', '_AO'):                                                       # a table that stops short of the last points (straps put on later): what is missing hangs on the trunk, in full light
        if k in G and len(G[k]) < len(V): G[k] = np.concatenate([G[k], np.full((len(V) - len(G[k]), 1), 255 if k == '_AO' else 0, G[k].dtype)])
    if turn is not None:
        t = G['TANGENT']
        for a, n in ([(0, len(t))] if not len(turn) else zip(turn[::2], turn[1::2])): t[a:a + n, 3] = -t[a:a + n, 3]
    sp = spans(ex); ends = sorted({0, len(I), *[a for _, (a, _) in sp], *[a + n for _, (a, n) in sp]})
    if snip is not None and len(snip): S = np.array(snip).reshape(-1, 3); one = lambda T: (lambda r: np.stack([T[np.arange(len(T)), (r + k) % 3] for k in range(3)], 1))(T.argmin(1)); K = lambda T: (lambda q: (q[:, 0] << 34) + (q[:, 1] << 17) + q[:, 2])(one(T)); T = I.reshape(-1, 3); T[np.isin(K(T), K(S))] = 0
    lo = V.min(0); step = step_of(float((V.max(0) - lo).max()), body, held(j)); Q = np.floor((V - lo) / step + .5).astype(np.int64)
    im = j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['extensions']['EXT_texture_webp']['source']]; v = j['bufferViews'][im['bufferView']]; wide = webp_width(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]); bits = min(14, max(11, int(np.ceil(np.log2(wide * 5))))); top = (1 << bits) - 1
    U = np.floor(G['TEXCOORD_0'].astype(np.float64) * top / 65535 + .5).astype(np.int64)
    # points that are alike in everything are one
    rows = np.concatenate([Q, U, *[G[k].astype(np.int64) for k in at if k not in ('POSITION', 'TEXCOORD_0')]], 1); _, first, back = np.unique(rows, axis=0, return_index=True, return_inverse=True); I = first[back.ravel()][I]
    uQ, PV = np.unique(Q, axis=0, return_inverse=True); X = walk(I, (U[:, 0] * 65536 + U[:, 1]).tolist(), PV.ravel(), ends); VP, T, vc, pc, oV = X['VP'], X['T'], X['vc'], X['pc'], X['oldV']; Q = uQ[X['oldP']]; U = U[oV]; a, b_, o, c, tw = vc.T; n = len(VP); R = {}
    if n > 65535: raise ValueError('too many points')
    two = lambda x: np.concatenate([(x & 255).ravel(), (x >> 8).ravel()]).astype(np.uint8).tobytes(); by = lambda x: x.astype(np.uint8).tobytes()
    op = np.r_[X['op'], np.zeros(len(X['op']) % 2, np.int64)].reshape(-1, 2); R['op'] = by(op[:, 0] + 7 * op[:, 1]); wd = X['wd']; much = wd.max(1) > 5; R['wedge'] = by(np.where(much, 255, wd[:, 0] + 6 * wd[:, 1] + 36 * wd[:, 2])); R['wedge2'] = by(wd[much]); R['ref'] = two(X['ref']); R['seed'] = two(X['seed'])
    full = pc[:, 2] >= 0; q0 = np.where(pc[:, :1] >= 0, Q[pc[:, 0]], 0); d = zig(short(Q - np.where(full[:, None], Q[pc[:, 0]] + Q[pc[:, 1]] - Q[pc[:, 2]], q0))); R['pos'] = two(d[full]); R['pos0'] = two(d[~full])
    fore, kind = sheet(U, Q, VP, vc); d = zig(short(U - fore)); R.update({'uv%d' % k: two(d[kind == k]) for k in range(4)})
    seg = np.repeat(np.arange(len(X['sizes'])), X['sizes']); n0 = faces(Q, T, VP, seg, X['born'])[VP]; N = unit(G['NORMAL'][oV].astype(np.float64)); bad = (G['NORMAL'][oV] == 0).all(1); N[bad] = n0[bad]; r = np.zeros((n, 2), np.int64); done = np.zeros(n, bool)          # the second wedge starts from what the first one became
    ks = c == 1; dec = np.zeros((n, 3), np.int64); go = np.flatnonzero(~ks)
    while len(go):
        b0 = np.where(ks[go][:, None], unit(np.where(ks[go][:, None], dec[tw[go]], (0, 0, 1)).astype(float)), n0[go]); t, s = frame(b0); x, y, z = [(N[go] * k).sum(1) for k in (t, s, b0)]; l = np.abs(x) + np.abs(y) + np.abs(z); x, y = x / l, y / l; f = z < 0; x, y = np.where(f, (1 - np.abs(y)) * np.where(x < 0, -1, 1), x), np.where(f, (1 - np.abs(x)) * np.where(y < 0, -1, 1), y)
        r[go] = np.floor(np.stack([x, y], 1) * NRM + .5).astype(np.int64); dec[go] = turned(b0, r[go, 0], r[go, 1]); done[go] = True; go = np.flatnonzero(~done & ks & done[tw])
    R.update({'nrm%d' % k: by(zig(r[np.minimum(c, 2) == k])) for k in range(3)})
    tg = G['TANGENT'][oV].astype(np.float64); t, s = along(Q, U, T, VP, dec); an = np.arctan2((tg[:, :3] * s).sum(1), (tg[:, :3] * t).sum(1)); an[(tg[:, :3] ** 2).sum(1) < 100] = 0; an = np.floor(an / (2 * np.pi) * TAN + .5).astype(np.int64); R['tan'] = by(zig((an + TAN // 2) % TAN - TAN // 2))
    prev = np.maximum(np.arange(n) - 1, 0); sg = tg[:, 3] < 0; R['sign'] = by(sg ^ np.where(np.arange(n) > 0, sg[np.where(a >= 0, a, prev)], False)); like = np.where(c > 0, tw, np.where(a >= 0, a, prev)); ab = (c == 0) & (a >= 0) & (b_ >= 0)
    if body:
        R.update(weave(G['JOINTS_0'][oV], G['WEIGHTS_0'][oV], like, ab, b_))
    plain = [k for k in ('_REGION', '_SLOT', '_AO', '_MARK') if k in G]
    for k in plain:
        x = G[k][oV][:, 0].astype(np.int64)
        if k == '_AO': x = (x * 63 + 127) // 255
        w = np.where(np.arange(n) > 0, x[like], 0); w = np.where(ab, x[a] + x[b_] + 1 >> 1, w) if k == '_AO' else w; R[k] = by(zig((x - w + 128 & 255) - 128))
    names = [*TABLES, *plain]; parts = [R.get(k, b'') for k in names]; blk = deflate(parts)
    if trace is not None: trace.update(old=oV, tris=I.reshape(-1, 3), table=G, ends=ends, sizes=X['sizes'], step=step, texel=1 / top)
    # the JSON: ranges anew (what is no wider than a line is gone), the old tables out, the block in
    cum = np.r_[0, np.cumsum(X['sizes'])] * 3; new = {e: int(cum[i]) for i, e in enumerate(ends)}
    for path, (s0, k) in sp:
        d = ex
        for q in path[:-1]: d = d[q]
        d[path[-1]] = [new[s0], new[s0 + k] - new[s0]]
    if 'tris' in ex: ex['tris'] = len(T)
    if isinstance(ex.get('own'), int): f = np.concatenate([[0], (oV >= ex['own']).astype(int), [0]]); f = np.flatnonzero(np.diff(f)); ex['own'] = [int(x) for i, e in zip(f[::2], f[1::2]) for x in (i, e - i)]          # which points a later hand has bolted on (touch.py): runs
    pics = [j['bufferViews'][i['bufferView']] for i in j['images']]; pics = [bytes(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]) for v in pics]; views = []; out = bytearray()
    for d in (*pics, blk): out += b'\0' * (-len(out) % 4); views.append(dict(buffer=0, byteOffset=len(out), byteLength=len(d))); out += d
    for i, q in enumerate(j['images']): q['bufferView'] = i
    P = (lo + Q[VP] * step).astype(np.float32); acc = []; ids = {}
    for k in [*at, None]: d = J[p['indices'] if k is None else at[k]]; ids[k] = len(acc); acc.append(dict(componentType=5123 if k is None else d['componentType'], count=int(T.size if k is None else n), type=d['type'], **(dict(normalized=True) if d.get('normalized') else {}), **(dict(min=[float(x) for x in P.min(0)], max=[float(x) for x in P.max(0)]) if k == 'POSITION' else {})))
    p['attributes'] = {k: ids[k] for k in at}; p['indices'] = ids[None]
    for s in j.get('skins', []): s.pop('inverseBindMatrices', None)                         # the bones only stand apart, never turned: whoever wants the matrices works them out (unpack)
    j['accessors'], j['bufferViews'] = acc, views; j['extensionsUsed'] = [*[e for e in j.get('extensionsUsed', []) if e != NAME], NAME]; j['extensionsRequired'] = [*[e for e in j.get('extensionsRequired', []) if e != NAME], NAME]
    j.setdefault('extensions', {})[NAME] = dict(bufferView=len(views) - 1, places=len(Q), step=step, lo=[float(x) for x in lo], uv=bits, sizes=[int(x) for x in X['sizes']], plain=plain, tables=[len(x) for x in parts]); return join(j, out)


def webp_width(b):
    k = bytes(b[12:16]); return 1 + int.from_bytes(b[24:27], 'little') if k == b'VP8X' else 1 + (int.from_bytes(b[21:23], 'little') & 0x3FFF) if k == b'VP8L' else int.from_bytes(b[26:28], 'little') & 0x3FFF


def prove(b, turn=None, snip=None):
    """Packs, unpacks and lays the two side by side, point by point, triangle by triangle. -> the packed bytes, the worst difference of everything. Raises ValueError if anything is further off than nobody can see."""
    t = {}; p = squeeze(b, turn, snip, t); j, B = split(p); A = arrays(j, B); o = t['old']; G = t['table']; T = A['indices'].reshape(-1, 3).astype(np.int64); P = np.floor((G['POSITION'].astype(float) - G['POSITION'].min(0).astype(float)) / t['step'] + .5)
    def line(I): r = I.argmin(1); I = np.stack([I[np.arange(len(I)), (r + k) % 3] for k in range(3)], 1); return np.sort((I[:, 0] << 34) + (I[:, 1] << 17) + I[:, 2])
    a = 0
    for k, (e, f) in enumerate(zip(t['ends'], t['ends'][1:])):
        I = t['tris'][e // 3:f // 3]; q = P[I]; I = I[~((q[:, 0] == q[:, 1]).all(1) | (q[:, 1] == q[:, 2]).all(1) | (q[:, 0] == q[:, 2]).all(1))]; n = t['sizes'][k]
        if not np.array_equal(line(I), line(o[T[a:a + n]])): raise ValueError('other triangles than before')
        a += n
    u = lambda x: unit(x.astype(float)); ang = lambda x, y: np.degrees(np.arccos(np.clip((u(x) * u(y)).sum(1), -1, 1))); n0, t0 = G['NORMAL'][o], G['TANGENT'][o]; ok = (np.abs(n0).sum(1) > 0); nn = u(A['NORMAL']); flat = t0[:, :3] - nn * (t0[:, :3] * nn).sum(1, keepdims=True); ot = (flat ** 2).sum(1) > 900          # a few tangents of old mendings lean out of the skin: packed they lie in it
    W = dict(place=float(np.abs(A['POSITION'].astype(float) - G['POSITION'][o]).max() * 1000), sheet=float(np.abs(A['TEXCOORD_0'].astype(float) - G['TEXCOORD_0'][o]).max() / 65535 / t['texel']), normal=float(ang(A['NORMAL'][ok], n0[ok]).max()) if ok.any() else 0, tangent=float(ang(A['TANGENT'][ot, :3], flat[ot]).max()) if ot.any() else 0, turned=int((np.sign(A['TANGENT'][:, 3]) != np.where(t0[:, 3] < 0, -1, 1)).sum()))
    if 'JOINTS_0' in G:
        M = np.zeros((2, len(o), 256)); i = np.arange(len(o))
        for c in range(4): np.add.at(M[0], (i, G['JOINTS_0'][o, c]), G['WEIGHTS_0'][o, c]); np.add.at(M[1], (i, A['JOINTS_0'][:, c]), A['WEIGHTS_0'][:, c])
        W['weight'] = int(np.abs(M[0] - M[1]).max()); W['mark'] = int(np.abs(marks(A['JOINTS_0'], A['WEIGHTS_0']).astype(int) - marks(G['JOINTS_0'], G['WEIGHTS_0'])[o]).max())
    for k in ('_REGION', '_SLOT', '_AO'):
        if k in G: W[k] = int(np.abs(A[k].astype(int) - G[k][o]).max())
    if W['place'] > t['step'] * 501 + .01 or W['sheet'] > .52 or W['normal'] > 2 or W['tangent'] > 4 or W['turned'] or W.get('weight', 0) > 1 or W.get('mark') or W.get('_REGION') or W.get('_SLOT') or W.get('_AO', 0) > 3: raise ValueError(f'too far off: {W}')
    return p, W


# ---- unpacking
def arrays(j, B, trace=None):
    """The tables of a packed model: {'POSITION': ..., 'indices': ...}."""
    H = j['extensions'][NAME]; v = j['bufferViews'][H['bufferView']]; D = np.frombuffer(zlib.decompress(bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']])), np.uint8); at = j['meshes'][0]['primitives'][0]['attributes']; n = j['accessors'][at['POSITION']]['count']; nP = H['places']; o = 0; S = {}
    for k, l in zip([*TABLES, *H['plain']], H['tables']): S[k] = D[o:o + l].astype(np.int64); o += l
    wide = lambda k, c=1: (lambda x: (lambda h: h[0] + (h[1] << 8))(x.reshape(2, -1)).reshape(-1, c) if c > 1 else x.reshape(2, -1)[0] + (x.reshape(2, -1)[1] << 8))(S[k])
    ops = np.stack([S['op'] % 7, S['op'] // 7], 1).ravel().tolist(); wds = S['wedge'].tolist(); wd2 = S['wedge2'].tolist(); refs = zag(wide('ref')).tolist(); seeds = wide('seed').tolist(); io = iw = i2 = ir = is_ = 0
    VP, chain, last, born, tris, pc, vc, out, seen = [], [], [], [], [], [], [], [], {}

    def wedge(p, exp, c, a, b, o):
        ch = chain[p]
        if c >= 3: w = ch[c - 3]
        elif c or not ch: w = len(VP); VP.append(p); ch.append(w); vc.append((a, b, o, c, exp if c else -1))
        else: w = exp
        last[p] = w; return w

    def place(s): born.append(s); chain.append([]); last.append(-1); out.append(-1); return len(born) - 1
    for s, left in enumerate(H['sizes']):
        A, Bb, WA, WB, WO, P, N, L = ([] for _ in range(8)); stack, wait = [], []; out[:] = [-1] * len(out); lastref = 0

        def gate(a, b, wa, wb, wo, p, n):
            g = len(A); A.append(a); Bb.append(b); WA.append(wa); WB.append(wb); WO.append(wo); P.append(p); N.append(n); L.append(True); out[a] = g
            if p >= 0: N[p] = g
            if n >= 0: P[n] = g
            stack.append(g); return g
        while left:
            g = -1
            while stack:
                g = stack.pop()
                if L[g]: break
                g = -1
            while g < 0 and wait:
                g = wait.pop()
                if not L[g]: g = -1
            if g < 0:
                left -= 1; c = wds[iw]; iw += 1; ps, ws = [], []
                if c == 255: cs = wd2[i2:i2 + 3]; i2 += 3
                else: cs = (c % 6, c // 6 % 6, c // 36)
                for k in range(3):
                    x = seeds[is_]; is_ += 1
                    if x: p = lastref + zag(x - 1) & 65535
                    else: p = place(s); pc.append((ps[0] if k else p - 1, -1, -1) if k < 2 else (ps[0], ps[1], -1))
                    lastref = p; ps.append(p); ws.append(wedge(p, last[p], cs[k], ws[0] if k else -1, ws[1] if k > 1 else -1, -1))
                a, b, c = ps; wa, wb, wc = ws; tris.append(ws); seen[a, b] = wc; seen[b, c] = wa; seen[c, a] = wb
                g1 = gate(b, a, wb, wa, wc, -1, -1); g3 = gate(a, c, wa, wc, wb, g1, -1); gate(c, b, wc, wb, wa, g3, g1); continue
            w = ops[io]; io += 1
            if w == LATER: wait.append(g); continue
            gp, gn = P[g], N[g]; L[g] = False
            if w == SKIP:
                if gp >= 0: N[gp] = -1
                if gn >= 0: P[gn] = -1
                continue
            left -= 1; p, q = A[g], Bb[g]; c = wds[iw]; iw += 1
            if c == 255: cp, cq, cr = wd2[i2:i2 + 3]; i2 += 3
            else: cp, cq, cr = c % 6, c // 6 % 6, c // 36
            wo = WO[g]; wp = wedge(p, WA[g], cp, -1, -1, -1); wq = wedge(q, WB[g], cq, wp, -1, -1); x = A[gp] if gp >= 0 else -1; y = Bb[gn] if gn >= 0 else -1
            if w == NEW: r = place(s); pc.append((p, q, VP[wo])); exp = -1
            elif w == SAME: exp = seen[p, q]; r = VP[exp]
            elif w == NEXT: r = y; exp = WB[gn]
            elif w == LAST: r = x; exp = WA[gp]
            else: r = p + refs[ir] & 65535; ir += 1; exp = last[r]
            wr = wedge(r, exp, cr, wp, wq, wo if cp in (0, 2) and cq in (0, 2) else -1)
            if w == NEW: h = gate(p, r, wp, wr, wq, gp, -1); gate(r, q, wr, wq, wp, h, gn)
            elif r == y:
                L[gn] = False; n2 = N[gn]
                if r == x and gp != gn:
                    L[gp] = False; a = P[gp]
                    if a >= 0: N[a] = n2
                    if n2 >= 0: P[n2] = a
                else: gate(p, r, wp, wr, wq, gp, n2)
            elif r == x: L[gp] = False; gate(r, q, wr, wq, wp, P[gp], gn)
            else:
                h = out[r]; hp = -1
                if h >= 0 and L[h]: hp = P[h]
                else: h = -1
                gate(p, r, wp, wr, wq, gp, h); gate(r, q, wr, wq, wp, hp, gn)
            seen[p, q] = wr; seen[q, r] = wp; seen[r, p] = wq; tris.append((wp, wq, wr))
    T = np.array(tris, np.int64).reshape(-1, 3); VP = np.array(VP, np.int64); vc_, G = np.array(vc, np.int64).reshape(-1, 5), {}; a, b, o, c, tw = vc_.T
    # places
    full = zag(wide('pos', 3)).tolist(); some = zag(wide('pos0', 3)).tolist(); Q = []; i = k = 0
    for x, y, z in pc:
        if z >= 0: d = full[i]; i += 1; f, g, h = Q[x], Q[y], Q[z]; Q.append((f[0] + g[0] - h[0] + d[0] & 65535, f[1] + g[1] - h[1] + d[1] & 65535, f[2] + g[2] - h[2] + d[2] & 65535))
        else: d = some[k]; k += 1; f = Q[x] if x >= 0 else (0, 0, 0); Q.append((f[0] + d[0] & 65535, f[1] + d[1] & 65535, f[2] + d[2] & 65535))
    q = np.array(Q, np.int64); G['POSITION'] = (np.array(H['lo']) + q[VP] * H['step']).astype(np.float32)
    # the sheet
    R = [zag(wide('uv%d' % k, 2)).tolist() for k in range(4)]; at_ = [0] * 4; U = []; hand = 1.; vp = VP.tolist(); from math import floor, sqrt
    for v, (x, y, z, k, t) in enumerate(vc):
        if k == 2: U.append(U[t]); continue
        m = (0 if z >= 0 else 1) if y >= 0 else 2 if x >= 0 else 3; d = R[m][at_[m]]; at_[m] += 1
        if m > 1: f = U[x] if m == 2 else U[v - 1] if v else (0, 0); U.append((f[0] + d[0] & 65535, f[1] + d[1] & 65535)); continue
        a0, a1, a2 = Q[vp[x]]; b0, b1, b2 = Q[vp[y]]; c0, c1, c2 = Q[vp[v]]; e0, e1, e2, d0, d1, d2 = b0 - a0, b1 - a1, b2 - a2, c0 - a0, c1 - a1, c2 - a2; kk = float(e0 * e0 + e1 * e1 + e2 * e2) or 1.; s = (e0 * d0 + e1 * d1 + e2 * d2) / kk; g0, g1, g2 = float(e1 * d2 - e2 * d1), float(e2 * d0 - e0 * d2), float(e0 * d1 - e1 * d0); t = sqrt(g0 * g0 + g1 * g1 + g2 * g2) / kk
        ua, ub = U[x], U[y]; f0, f1 = ub[0] - ua[0], ub[1] - ua[1]; run = hand
        if m == 0:
            o_ = U[z]; w = (o_[1] - ua[1]) * f0 - (o_[0] - ua[0]) * f1
            if w: run = -1. if w > 0 else 1.
        t *= run; u = (floor(ua[0] + f0 * s - f1 * t + .5) + d[0] & 65535, floor(ua[1] + f1 * s + f0 * t + .5) + d[1] & 65535); U.append(u); w = (u[1] - ua[1]) * f0 - (u[0] - ua[0]) * f1
        if w: hand = 1. if w > 0 else -1.
    U = np.array(U, np.int64); top = (1 << H['uv']) - 1; G['TEXCOORD_0'] = ((U * 65535 * 2 + top) // (2 * top)).astype(np.uint16)
    seg = np.repeat(np.arange(len(H['sizes'])), H['sizes']); n0 = faces(q, T, VP, seg, np.array(born))[VP]; r = np.zeros((n, 2), np.int64)
    for k in range(3): r[np.minimum(c, 2) == k] = zag(S['nrm%d' % k]).reshape(-1, 2)
    N = normals(n0, c, tw, r); G['NORMAL'] = N.astype(np.int8); t, s = along(q, U, T, VP, N); an = zag(S['tan']) * (2 * np.pi / TAN); t = np.floor((t * np.cos(an)[:, None] + s * np.sin(an)[:, None]) * 127 + .5); sg = S['sign'].tolist(); at_ = a.tolist()
    for i in range(1, n): sg[i] ^= sg[at_[i] if at_[i] >= 0 else i - 1]
    G['TANGENT'] = np.column_stack([t, np.where(np.array(sg) > 0, -127, 127)]).astype(np.int8); like = np.where(c > 0, tw, np.where(a >= 0, a, np.maximum(np.arange(n) - 1, 0))).tolist(); ab = ((c == 0) & (a >= 0) & (b >= 0)).tolist()
    if trace is not None: trace.update(like=np.array(like), ab=np.array(ab), b=b)
    if 'JOINTS_0' in at:
        code = S['skin'].tolist(); K, W = [], []; jn = S['joint'].reshape(-1, 4).tolist(); w0, w1 = [zag(S['wgt%d' % k]).reshape(-1, 3).tolist() for k in range(2)]; w2 = S['wgt2'].reshape(-1, 3).tolist(); i0 = i1 = i2 = 0
        for i in range(n):
            if code[i] == 2: K.append(jn[i2]); w = w2[i2]; i2 += 1
            else:
                l = like[i]; m = vc[i][1] if ab[i] else l
                if K[l] == K[m]: K.append(K[l]); d = w0[i0]; i0 += 1; x, y = W[l], W[m]; w = [(x[h] + y[h] + 1 >> 1) + d[h] & 255 for h in range(3)]
                else: l = m if code[i] else l; K.append(K[l]); d = w1[i1]; i1 += 1; w = [W[l][h] + d[h] & 255 for h in range(3)]
            W.append([*w, 255 - w[0] - w[1] - w[2] & 255])
        K, W = np.array(K), np.array(W); i = np.argsort(-W, 1, kind='stable'); K, W = np.take_along_axis(K, i, 1), np.take_along_axis(W, i, 1); K[W == 0] = 0; G['JOINTS_0'], G['WEIGHTS_0'] = K.astype(np.uint8), W.astype(np.uint8)
    for k in H['plain']:
        d = zag(S[k]).tolist(); x = []
        for i in range(n): x.append((x[a_] + x[vc[i][1]] + 1 >> 1 if k == '_AO' and ab[i] and (a_ := vc[i][0]) >= 0 else x[like[i]] if i else 0) + d[i] & 255)
        x = np.array(x); G[k] = ((x * 255 + 31) // 63 if k == '_AO' else x).astype(np.uint8)[:, None]
    if '_MARK' in G: x = G.pop('_MARK')[:, 0]; K, W = G['JOINTS_0'], G['WEIGHTS_0']; K[x == 1, 3] = K[x == 1, 0]; two = x > 1; K[two, 1] = K[two, 0]; W[two, 0], W[two, 1] = x[two], 255 - x[two]
    G['indices'] = T.astype(np.uint16).reshape(-1, 1); return G


def spun(q):
    """The turn a joint has in its node (x, y, z, w), as a matrix. Bodies have none; the grip of a boomerang has one, its y runs along the arm that is held."""
    x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def unpack(b):
    """Packed GLB -> plain GLB, as the Forge would have written it."""
    j, B = split(b); G = arrays(j, B); H = j['extensions'].pop(NAME); p = j['meshes'][0]['primitives'][0]; J = j['accessors']; out = bytearray(); views = []
    def add(d, **k):
        out.extend(b'\0' * (-len(out) % 4)); views.append(dict(buffer=0, byteOffset=len(out), byteLength=len(d), **k)); out.extend(d); return len(views) - 1
    for k, i in [*p['attributes'].items(), ('indices', p['indices'])]:
        x = G[k]; st = {}
        if k in ('NORMAL', '_REGION', '_SLOT', '_AO'): z = np.zeros((len(x), 4), x.dtype); z[:, :x.shape[1]] = x; x = z; st = dict(byteStride=4)
        J[i]['bufferView'] = add(x.tobytes(), target=34963 if k == 'indices' else 34962, **st)
    for i in j['images']: v = j['bufferViews'][i['bufferView']]; i['bufferView'] = add(bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']]))
    for s in j.get('skins', []):
        N = j['nodes']; up = {c: i for i, q in enumerate(N) for c in q.get('children', [])}; M = np.tile(np.eye(4, dtype=np.float32), (len(s['joints']), 1, 1))
        for i, k in enumerate(s['joints']):
            t, turned_ = np.zeros(3), np.eye(3)
            while k is not None: q = N[k].get('rotation'); r = np.eye(3) if q is None else spun(q); t = r @ t + N[k].get('translation', (0, 0, 0)); turned_ = r @ turned_; k = up.get(k)
            M[i, :3, :3] = turned_; M[i, 3, :3] = -turned_.T @ t          # laid down column by column: of a turn that is the turn itself, of its inverse the same turn over again
        J.append(dict(bufferView=add(M.tobytes()), componentType=5126, count=len(M), type='MAT4')); s['inverseBindMatrices'] = len(J) - 1
    j['bufferViews'] = views
    if not j['extensions']: del j['extensions']
    for k in ('extensionsUsed', 'extensionsRequired'): j[k] = [e for e in j[k] if e != NAME]
    return join(j, out)
