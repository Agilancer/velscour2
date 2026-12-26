"""An upper arm for somebody who never had one: python tools/forge/limb.py wicker_porter
A body that carries a basket is sculpted with its arms coming out of the wicker. When the basket is stiff (hold.py) and the arm goes up, there is nothing between the shoulder and the elbow. The fore-arm is laid a second time
along the upper arm, with its paint, a little thicker, on the upper arm's bone, in every level. To be run once for a model: it writes `limbs` in the extras and will not do it twice. Afterwards tools/forge/relief.py --add <name>."""
import json, os, struct, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from relod import opened, acc
from stretch import Glb, OUT
LIMBS = dict(wicker_porter=[('foreL', 'handL', 'armL', 'foreL', 1.15, 1.45), ('foreR', 'handR', 'armR', 'foreR', 1.15, 1.45)])     # from, to; onto, to; how thick at the shoulder and at the elbow


def write(path, j, b, at, levels, extra):
    """The model again, with other points and triangles; everything else as it was."""
    J = json.loads(json.dumps(j)); body = bytearray(); views = []; p = J['meshes'][0]['primitives'][0]; used = set()
    def put(raw, **kw): body.extend(b'\0' * (-len(body) % 4)); views.append(dict(buffer=0, byteOffset=len(body), byteLength=len(raw), **kw)); body.extend(raw); return len(views) - 1
    for k, i in p['attributes'].items():
        v = at[k]; wide = v.shape[1] * v.dtype.itemsize; pad = -wide % 4; raw = np.zeros((len(v), wide + pad), np.uint8); raw[:, :wide] = np.frombuffer(v.tobytes(), np.uint8).reshape(len(v), -1); a = J['accessors'][i]
        a.update(bufferView=put(raw.tobytes(), target=34962, **(dict(byteStride=wide + pad) if pad else {})), count=len(v)); a.pop('byteOffset', None); used.add(i)
        if k == 'POSITION': a.update(min=[float(x) for x in v.min(0)], max=[float(x) for x in v.max(0)])
    n = len(at['POSITION']); i = p['indices']; J['accessors'][i].update(bufferView=put(np.concatenate(levels).astype('<u4' if n > 65535 else '<u2').tobytes(), target=34963), count=int(sum(map(len, levels))), componentType=5125 if n > 65535 else 5123); J['accessors'][i].pop('byteOffset', None); used.add(i)
    for i, a in enumerate(j['accessors']):
        if i not in used: v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0); J['accessors'][i]['bufferView'] = put(b[o:o + v['byteLength']], **{k: v[k] for k in ('byteStride', 'target') if k in v})
    for i, q in enumerate(j['images']): v = j['bufferViews'][q['bufferView']]; o = v.get('byteOffset', 0); J['images'][i]['bufferView'] = put(b[o:o + v['byteLength']])
    next(x['extras'] for x in J['nodes'] if 'extras' in x).update(extra); body.extend(b'\0' * (-len(body) % 4)); J['bufferViews'] = views; J['buffers'][0]['byteLength'] = len(body); h = json.dumps(J, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(h) + len(body)) + struct.pack('<I4s', len(h), b'JSON') + h + struct.pack('<I4s', len(body), b'BIN\0') + body)


def unit(v): return v / max(np.linalg.norm(v), 1e-9)


def onto(a, b):
    """The turn that lays direction a on direction b the shortest way."""
    v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)


def limb(n):
    path = os.path.join(OUT, n + '.glb'); j, b = opened(path); ex = next(x['extras'] for x in j['nodes'] if 'extras' in x)
    if ex.get('limbs'): return f'{n}: has them already'
    B = Glb(path).body(); bn, pos, W, V = B['bn'], B['at'], B['W'], B['V']; p = j['meshes'][0]['primitives'][0]; at = {k: acc(j, b, i).copy() for k, i in p['attributes'].items()}; I = acc(j, b, p['indices']).reshape(-1).astype(int); R = ex['lods']; seen = {}; levels = []; first = {}
    for r in R:
        key = tuple(r)
        if key not in seen: seen[key] = len(levels); levels.append(I[r[0]:r[0] + r[1]])
    said = []
    for a, z, c, d, f0, f1 in LIMBS[n]:
        A, Z, C, D = (pos[bn.index(q)] for q in (a, z, c, d)); u, w = unit(Z - A), unit(D - C); T = onto(u, w); long = np.linalg.norm(D - C) / np.linalg.norm(Z - A); mine = W[:, bn.index(a)] > .5; t = (V - A) @ u / np.linalg.norm(Z - A); mine &= (t > -.05) & (t < 1.02) & (np.linalg.norm(V - A - np.outer((V - A) @ u, u), axis=1) < .12)
        for k in range(len(levels)):
            f = levels[k].reshape(-1, 3); f = f[(f < len(V)).all(1)]; f = f[mine[f].all(1)]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2])]; v, g = np.unique(f, return_inverse=True); q = V[v]; s = (q - A) @ u; side = q - A - np.outer(s, u); new = C + (np.outer(s * long, u) + side * (f0 + (f1 - f0) * np.clip(t[v], 0, 1))[:, None]) @ T.T; o = len(at['POSITION'])
            for q_, x in at.items():
                y = x[v].copy()
                if q_ == 'POSITION': y = new.astype(x.dtype)
                elif q_ in ('NORMAL', 'TANGENT'): e = y[:, :3].astype(float) @ T.T; y[:, :3] = np.round(e) if x.dtype.kind in 'iu' else e
                elif q_ == 'JOINTS_0': y[:] = 0; y[:, 0] = bn.index(c)
                elif q_ == 'WEIGHTS_0': y[:] = 0; y[:, 0] = np.iinfo(x.dtype).max if x.dtype.kind in 'iu' else 1
                at[q_] = np.concatenate([x, y])
            levels[k] = np.concatenate([levels[k], g.reshape(-1) + o]); said.append(len(f))
    st = np.cumsum([0] + [len(x) for x in levels]); lods = [[int(st[seen[tuple(r)]]), int(len(levels[seen[tuple(r)]]))] for r in R]; write(path, j, b, at, levels, dict(lods=lods, limbs=1)); return f'{n}: {said} triangles laid along {[x[2] for x in LIMBS[n]]}'


if __name__ == '__main__':
    for n in sys.argv[1:]: print(limb(n))
