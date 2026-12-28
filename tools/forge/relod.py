"""Far levels of finished models, measured and made again where their paint is torn (a triangle that reaches from one patch of the sheet to another shows as a barcode).

    . tools/meshy/env.sh; $PY tools/forge/relod.py [--fix] [name ...]        without --fix it only measures; without names, every model with levels"""
import json, os, struct, sys, glob
import numpy as np
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'assets/models'); sys.path.insert(0, os.path.join(ROOT, 'tools/meshy'))
DT = {5125: '<u4', 5123: '<u2', 5126: '<f4', 5121: 'u1', 5122: '<i2', 5120: 'i1'}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def opened(f):
    d = G.read(f); l = struct.unpack('<I', d[12:16])[0]; return json.loads(d[20:20 + l]), d[28 + l:]


def acc(j, b, i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(DT[a['componentType']]); k = NC[a['type']]; z = t.itemsize * k; st = v.get('byteStride', z); o = v.get('byteOffset', 0) + a.get('byteOffset', 0); q = np.frombuffer(b, 'u1', (a['count'] - 1) * st + z, o); return np.lib.stride_tricks.as_strided(q, (a['count'], z), (st, 1)).copy().view(t).reshape(-1, k)


def torn(V, U, F, near):
    """Share of the surface whose triangles reach further over the sheet than any near triangle of their size would."""
    if not len(F): return 0.
    t, u = V[F], U[F]; A = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); e = np.linalg.norm(t - t[:, [1, 2, 0]], axis=2).max(1); q = np.linalg.norm(u - u[:, [1, 2, 0]], axis=2).max(1); return float(A[q > near * e * 3 + .02].sum() / (A.sum() + 1e-12))


def look(f):
    j, b = opened(f); p = j['meshes'][0]['primitives'][0]; ex = next((n['extras'] for n in j['nodes'] if 'extras' in n), {}); L = ex.get('lods')
    if not L or 'TEXCOORD_0' not in p['attributes']: return None
    V = acc(j, b, p['attributes']['POSITION']).astype(float); U = acc(j, b, p['attributes']['TEXCOORD_0']); U = U / 65535. if U.dtype == np.uint16 else U.astype(float); I = acc(j, b, p['indices']).reshape(-1).astype(np.int64); F = I[L[0][0]:L[0][0] + L[0][1]].reshape(-1, 3); t, u = V[F], U[F]; e = np.linalg.norm(t - t[:, [1, 2, 0]], axis=2).max(1); q = np.linalg.norm(u - u[:, [1, 2, 0]], axis=2).max(1); near = float(np.median(q / (e + 1e-9))); return j, b, p, ex, L, V, U, I, F, near, [torn(V, U, I[a:a + n].reshape(-1, 3), near) for a, n in L]


def visage(j, b, p, V, ex):
    """Which points of a figure are its face: they are left out of the thinning. Nothing with a head: None."""
    A = p['attributes']; names = [j['nodes'][i].get('name') for i in j['skins'][0]['joints']] if j.get('skins') else []
    if 'head' not in names or 'NORMAL' not in A: return None
    from tools.forge.coarse import face, joint; full = lambda v: v / np.iinfo(v.dtype).max if v.dtype.kind in 'iu' else v.astype(float); N = full(acc(j, b, A['NORMAL']))[:, :3]; J, W = acc(j, b, A['JOINTS_0']).astype(int), full(acc(j, b, A['WEIGHTS_0'])); hd = (W * np.isin(J, [i for i, n in enumerate(names) if n in ('head', 'jaw')])).sum(1); return face(V, N, hd, joint(j, 'head'), ex.get('height', 1.78) / 1.78)


def fix(f):
    r = look(f)
    if not r: return None
    j, b, p, ex, L, V, U, I, F, near, T = r
    if max(T[1:], default=0) < T[0] + .02: return T, None
    import intake; keeps = [min(.6, max(.12, n / L[0][1])) for _, n in L[1:]]; X, R = intake.lods(V, F, keeps, visage(j, b, p, V, ex)); a = j['accessors'][p['indices']]; v = j['bufferViews'][a['bufferView']]; new = X.reshape(-1).astype(DT[a['componentType']]).tobytes(); new += b'\0' * (-len(new) % 4); o, n = v.get('byteOffset', 0), v['byteLength']; end = min([w.get('byteOffset', 0) for w in j['bufferViews'] if w.get('byteOffset', 0) > o] or [j['buffers'][0]['byteLength']]); body = b[:o] + new + b[end:j['buffers'][0]['byteLength']]; shift = len(new) - (end - o)
    for w in j['bufferViews']:
        if w.get('byteOffset', 0) > o: w['byteOffset'] += shift
    v['byteLength'] = X.size * np.dtype(DT[a['componentType']]).itemsize; a['count'] = int(X.size); a.pop('min', None); a.pop('max', None); ex['lods'] = [[int(x), int(y)] for x, y in R]; body += b'\0' * (-len(body) % 4); j['buffers'][0]['byteLength'] = len(body); h = json.dumps(j, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    G.write(f, struct.pack('<4sII', b'glTF', 2, 28 + len(h) + len(body)) + struct.pack('<I4s', len(h), b'JSON') + h + struct.pack('<I4s', len(body), b'BIN\0') + body); return T, look(f)[-1]


if __name__ == '__main__':
    a = sys.argv[1:]; do = '--fix' in a; N = [x for x in a if x != '--fix'] or sorted(os.path.basename(x)[:-4] for x in glob.glob(OUT + '/*.glb')); bad = 0; done = 0; r3 = lambda T: ' '.join(f'{x:.2f}' for x in T)
    for n in N:
        f = os.path.join(OUT, n + '.glb') if os.sep not in n else n
        try: q = fix(f) if do else (lambda r: r and (r[-1], None))(look(f))
        except Exception as e: print(n, 'COULD NOT BE READ', repr(e)[:120]); bad += 1; continue
        if not q: continue
        T, W = q; end = W or T; done += W is not None
        if max(end[1:], default=0) > end[0] + .02: bad += 1; print(f'{n}: torn {r3(T)}' + (f' -> {r3(W)}' if W else ''))
        elif W: print(f'{n}: {r3(T)} -> {r3(W)}')
    print(f'{len(N)} looked at, {done} made again, {bad} still torn')
