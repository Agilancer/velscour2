"""Closes the front of a shield. The modeller left flat pieces of the board out behind a crest (the owner, 1 January 2027: "Why does the Paladin's shield have holes in it?"), and the back of tools/forge/backs.py is seen from behind only: one looked through the shield at its man.

    . tools/meshy/env.sh; $PY tools/forge/board.py [name...]        without a name: all of CURE; run again, it finds nothing left to do
    $PY tools/tests/boards.py                                       the test: how much of each front is open

A hole is filled with the shield's own board: pieces that are there, turned about the middle or mirrored, or the old crest that was taken off the back (its paint is still on the sheet), laid a hair behind what is there. Only what covers a hole is added, to every level."""
import json, os, struct, subprocess, sys
import numpy as np
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'forge')]
from stretch import Glb, OUT, glb as P
UNDER = .06                                                                # a new board runs on so far behind the crest: seen from the side one looked through the slit between the two (critics, 1 January 2027)
CURE = {                                                                # what the holes are filled with, one after the other until none is left; deep: how far forward a point may lie and still be board; under: another width than UNDER (0: only the holes, or the studs of a rim come twice; 9: one sheet behind everything), or one for each level
    'w_sunburst_shield': dict(deep=.012, under=0, by=[('turn', a) for a in (90, 180, -90, 45, -45, 135, -135, 20, -20, 60, -60)]),
    'w_portcullis_shield': dict(deep=.045, under=(UNDER, UNDER, 0), by=[('mirror', 0), ('mirror', .012), ('mirror', -.012)]),
    'w_saint_shield': dict(deep=-.003, under=9, by=[('crest', 0)]),
}


def cells(V, F, lo, s, W, H):
    """For every triangle the fields it covers, and its height there."""
    for n, f in enumerate(F):
        q = V[f]; p = (q[:, :2] - lo) * s; A = (p[1, 0] - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[1, 1] - p[0, 1]) * (p[2, 0] - p[0, 0])
        if abs(A) < 1e-9: continue
        a = np.maximum(np.floor(p.min(0)).astype(int), 0); c = np.minimum(np.ceil(p.max(0)).astype(int) + 1, [W, H])
        if (c <= a).any(): continue
        X, Y = np.meshgrid(np.arange(a[0], c[0]) + .5, np.arange(a[1], c[1]) + .5); u = ((p[1, 0] - X) * (p[2, 1] - Y) - (p[1, 1] - Y) * (p[2, 0] - X)) / A; v = ((p[2, 0] - X) * (p[0, 1] - Y) - (p[2, 1] - Y) * (p[0, 0] - X)) / A; k = (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6)
        if k.any(): yield n, A > 0, (slice(a[1], c[1]), slice(a[0], c[0])), k, u * q[0, 2] + v * q[1, 2] + (1 - u - v) * q[2, 2]


def front(V, F, T, N=320):
    """The shield as its foe sees it: what is open (something is there, nothing of it looks at him but the strap of the back, which lies on the lowest fifth of the sheet), and how far forward the rest stands."""
    lo, hi = V[F].reshape(-1, 3).min(0)[:2], V[F].reshape(-1, 3).max(0)[:2]; s = N / (hi - lo).max(); W, H = np.ceil((hi - lo) * s).astype(int) + 1; there = np.zeros((H, W), bool); Z = np.full((H, W), -9.)
    strap = T[F][:, :, 1].mean(1) > .8
    for n, fore, at, k, z in cells(V, F, lo, s, W, H):
        there[at] |= k
        if fore and not strap[n]: Z[at] = np.where(k, np.maximum(Z[at], z), Z[at])
    return there & (Z < -8), there, Z, lo, s


def crest(name):
    """The crest that was on the back: where each point of the board lay on the sheet, as seen from behind."""
    old = subprocess.run(['git', '-C', ROOT, 'show', f'6b870132^:assets/models/{name}.glb'], capture_output=True, check=True).stdout; f = os.path.join(OUT, name + '.old.tmp'); open(f, 'wb').write(old)
    try: G = Glb(f)
    finally: os.remove(f)
    p = G.g['meshes'][0]['primitives'][0]; V, T = G.view(p['attributes']['POSITION']).astype(float), G.view(p['attributes']['TEXCOORD_0']).astype(float); F = G.view(p['indices']).reshape(-1, 3).astype(int); c = np.cross(V[F][:, 1] - V[F][:, 0], V[F][:, 2] - V[F][:, 0]); a = np.linalg.norm(c, axis=1)
    f = F[(c[:, 2] < -.9 * a) & (a > np.quantile(a, .9))]; i = np.unique(f); M = np.column_stack([V[i, :2], np.ones(len(i))]); w = np.ones(len(i))
    for _ in range(20): K = np.linalg.lstsq(M * w[:, None], T[i] * w[:, None], rcond=None)[0]; e = np.linalg.norm(T[i] - M @ K, axis=1); w = 1 / np.sqrt(np.maximum(e, .002))
    print(f'   the old crest: {len(f)} pieces, the middle one is {np.median(e) * 512:.1f} points of the sheet off'); return K


def one(name):
    C = CURE[name]; G = Glb(os.path.join(OUT, name + '.glb')); g = G.g; pr = g['meshes'][0]['primitives'][0]; A = pr['attributes']; ex = next(n['extras'] for n in g['nodes'] if 'lods' in n.get('extras', {})); T = {k: G.view(i, True).copy() for k, i in A.items()}; raw = G.view(pr['indices'], True); I = raw.reshape(-1, 3).astype(int); L = [I[a // 3:(a + c) // 3] for a, c in ex['lods']]
    nil = np.iinfo(T['NORMAL'].dtype).max; sheet = lambda: T['TEXCOORD_0'].astype(float) / 65535; was = [front(T['POSITION'].astype(float), f, sheet()) for f in L]; was = [100 * o.sum() / t.sum() for o, t, *_ in was]; total = len(T['POSITION'])
    for lv in range(len(L)):
        src = L[lv]; V = T['POSITION'].astype(float); hole, there, Z, lo, s = front(V, src, sheet(), 640); q = V[src]; n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]); flat = (n[:, 2] > .80 * (np.linalg.norm(n, axis=1) + 1e-12)) & (q[:, :, 2].max(1) < C['deep']) & (sheet()[src][:, :, 1].mean(1) <= .8); base = src[flat]; back = .0012; u = C.get('under', UNDER); u = u[lv] if isinstance(u, tuple) else u; inner = nd.binary_erosion(np.pad(there, 1), iterations=max(1, int(.012 * s)))[1:-1, 1:-1]; wide = (hole if not u else inner if u > 1 else nd.binary_dilation(hole, iterations=max(1, int(u * s))) & inner) | hole
        for kind, by in C['by']:
            if wide.sum() < 4 or hole.sum() < 4: break
            if kind == 'crest':                                         # a board of small squares, bent like the one that is there
                K = crest(name); z = np.median(V[base][:, :, 2]); e = .015; y, x = np.nonzero(wide); S = {(int(np.floor((a / s + lo[0]) / e)) + i, int(np.floor((b / s + lo[1]) / e)) + j) for a, b in zip(x + .5, y + .5) for i in (-1, 0, 1) for j in (-1, 0, 1)}; inside = lambda i, j: (lambda a, b: 0 <= a < hole.shape[1] and 0 <= b < hole.shape[0] and there[b, a])(int((i * e - lo[0]) * s), int((j * e - lo[1]) * s)); S = {(i, j) for i, j in S if all(inside(i + a, j + b) for a in (0, 1) for b in (0, 1))}; c = sorted({(i + a, j + b) for i, j in S for a in (0, 1) for b in (0, 1)}); no = {p: k for k, p in enumerate(c)}; p = np.array(c) * e
                q = np.column_stack([p, np.full(len(p), z)]); new = {k: np.repeat(t[base[0, :1]], len(q), 0) for k, t in T.items()}; new['POSITION'] = q.astype(T['POSITION'].dtype); new['NORMAL'][:, :3] = [0, 0, nil]; uv = np.column_stack([p * [-1, 1], np.ones(len(p))]) @ K * [1, .8]; new['TEXCOORD_0'] = np.round(np.clip(uv, 0, 1) * 65535).astype(T['TEXCOORD_0'].dtype); d = np.array([-K[0, 0], K[1, 0]]); d /= np.linalg.norm(d); new['TANGENT'][:, :2] = np.round(d * nil); new['TANGENT'][:, 2] = 0; new['TANGENT'][:, 3] = nil * (1 if np.linalg.det(np.array([[-K[0, 0], K[1, 0]], [-K[0, 1], K[1, 1]]])) < 0 else -1)
                f = np.array([t for i, j in S for t in ((no[i, j], no[i + 1, j], no[i + 1, j + 1]), (no[i, j], no[i + 1, j + 1], no[i, j + 1]))]); f = f + len(T['POSITION'])
            else:
                a = np.radians(by); R = np.diag([-1., 1, 1]) if kind == 'mirror' else np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]); i, f = np.unique(base, return_inverse=True); f = np.asarray(f).reshape(-1, 3) + len(T['POSITION']); new = {k: t[i].copy() for k, t in T.items()}; new['POSITION'] = (T['POSITION'][i].astype(float) @ R.T + [by if kind == 'mirror' else 0, 0, 0]).astype(T['POSITION'].dtype)
                for k in ('NORMAL', 'TANGENT'): new[k][:, :3] = np.clip(np.round(T[k][i, :3].astype(float) @ R.T), -nil, nil)
                if kind == 'mirror': f = f[:, [0, 2, 1]]; new['TANGENT'][:, 3] = -new['TANGENT'][:, 3]
            new['POSITION'][:, 2] -= back; back += .0006; U = np.concatenate([V, new['POSITION'].astype(float)]); H, W = hole.shape; use, shut = [], np.zeros_like(hole)
            for k, fore, at, m, z in cells(U, f, lo, s, W, H):
                if fore and (m & wide[at]).any(): use.append(k); shut[at] |= m
            if not use: continue
            f = f[use]; j, f = np.unique(f, return_inverse=True); f = np.asarray(f).reshape(-1, 3) + len(T['POSITION']); j = j - len(T['POSITION']); T = {k: np.concatenate([t, new[k][j]]) for k, t in T.items()}; L[lv] = np.concatenate([L[lv], f]); V = T['POSITION'].astype(float); hole &= ~shut; wide &= ~shut
    if len(T['POSITION']) == total: return f'{name}: nothing to close ({was[0]:.1f} %)'
    F = np.concatenate(L); assert F.max() < 65535; now = [front(T['POSITION'].astype(float), f, sheet()) for f in L]; now = [100 * o.sum() / t.sum() for o, t, *_ in now]; put = {A[k]: t for k, t in T.items()}; put[pr['indices']] = F.astype(raw.dtype).reshape(-1, 1); o = 0
    for k, f in enumerate(L): ex['lods'][k] = [o, 3 * len(f)]; o += 3 * len(f)
    if 'tris' in ex: ex['tris'] = len(F)
    vw = {}
    for i, x in put.items():
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; st = v.get('byteStride'); x = np.ascontiguousarray(x); a['count'] = x.size if a['type'] == 'SCALAR' else len(x); w = x.dtype.itemsize * x.shape[1]; d = x.tobytes()
        if st and st != w: z = np.zeros((len(x), st), np.uint8); z[:, :w] = np.frombuffer(d, np.uint8).reshape(len(x), -1); d = z.tobytes()
        vw[a['bufferView']] = d
        if 'min' in a: a['min'], a['max'] = [float(q) for q in x.min(0)], [float(q) for q in x.max(0)]
    B = bytearray()
    for i, v in enumerate(g['bufferViews']): d = vw.get(i) or bytes(G.b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]); B += b'\0' * (-len(B) % 4); v['byteOffset'], v['byteLength'] = len(B), len(d); B += d
    B += b'\0' * (-len(B) % 4); g['buffers'][0]['byteLength'] = len(B); j = json.dumps(g, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); P.write(G.path, struct.pack('<4sIIII', b'glTF', 2, 28 + len(j) + len(B), len(j), 0x4E4F534A) + j + struct.pack('<II', len(B), 0x004E4942) + bytes(B))
    return f'{name}: open {" / ".join(f"{x:.1f}" for x in was)} % before, {" / ".join(f"{x:.2f}" for x in now)} % now; {len(F)} triangles in all, {os.path.getsize(G.path) // 1024} KB'


if __name__ == '__main__':
    for n in sys.argv[1:] or CURE: print(one(n), flush=True)
