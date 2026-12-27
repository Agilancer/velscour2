#!/usr/bin/env python3
"""Which way up is the relief of a model? Generated models keep their normal maps with green pointing down the picture, sculpted ones with green pointing up,
and suits put together from both hold both. The game needs the tangents to agree with the map, patch by patch, or every crease is lit as a ridge.

  . tools/meshy/env.sh; /opt/bl/venv/bin/python tools/forge/relief.py            measures (needs scipy) every model and turns what disagrees, in the file itself
  ... tools/forge/relief.py --add a b c    measures only these and turns them (after building or repainting a model)
  ... tools/forge/relief.py a b c      says what it finds on these, writes nothing
  ... tools/forge/relief.py --check    quick: every model that is still on the old list has the length it was measured at

Three witnesses, patch by patch (a patch is a piece of the picture that hangs together):
  facets  a baked map leans the way the triangles under it lean
  curl    a map that comes from a real height closes round every little square, one way up only
  light   creases are painted darker than edges
Once the models stayed as they were and assets/models/relief.json said which vertices the game had to turn while loading; since they are packed (glb.py) the turning is done in the file, and the list holds only what another
branch brings along unpacked: pack.py turns it for good and takes the line out. A listed model whose length has changed since is left alone and has to be measured again."""
import glob, io, json, os, struct, sys
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFilter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); from tools.forge import glb as G

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); DIR = os.path.join(ROOT, 'assets', 'models')
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}; FULL = {np.int8: 127, np.uint8: 255, np.int16: 32767, np.uint16: 65535}


def read(f):
    b = G.read(f); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); base = 28 + n

    def acc(i):
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; T = CT[a['componentType']]; k = K[a['type']]; w = k * T().nbytes; st = v.get('byteStride') or w; o = base + v.get('byteOffset', 0) + a.get('byteOffset', 0)
        r = np.lib.stride_tricks.as_strided(np.frombuffer(b, np.uint8, offset=o), shape=(a['count'], w), strides=(st, 1)).copy().view(T).reshape(a['count'], k).astype(np.float64); return r / FULL.get(T, 1) if a.get('normalized') else r

    def pic(t):
        i = g['textures'][t['index']]['extensions']['EXT_texture_webp']['source']; v = g['bufferViews'][g['images'][i]['bufferView']]; o = base + v.get('byteOffset', 0); return Image.open(io.BytesIO(b[o:o + v['byteLength']])).convert('RGB')
    return g, acc, pic, os.path.getsize(f)


def one(f, S=512):
    g, acc, pic, size = read(f); p = g['meshes'][0]['primitives'][0]; A = p['attributes']; m = g['materials'][0]
    if 'TANGENT' not in A or 'normalTexture' not in m: return None
    P, N, T, U = acc(A['POSITION']), acc(A['NORMAL'])[:, :3], acc(A['TANGENT']), acc(A['TEXCOORD_0']); I = acc(p['indices']).astype(int).reshape(-1, 3); L = (g['nodes'][0].get('extras') or {}).get('lods'); top = I[:L[0][1] // 3] if L else I
    nv = len(P); e = np.concatenate([I[:, [0, 1]], I[:, [1, 2]]]); _, patch = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(nv, nv)), directed=False); I = top
    e1, e2 = P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]; fn = np.cross(e1, e2); a = np.linalg.norm(fn, axis=1); d1, d2 = U[I[:, 1]] - U[I[:, 0]], U[I[:, 2]] - U[I[:, 0]]; det = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; ok = (a > 1e-12) & (np.abs(det) > 1e-10)
    I, e1, e2, fn, a, d1, d2, det = [q[ok] for q in (I, e1, e2, fn, a, d1, d2, det)]
    if not len(I): return None
    dv = (e2 * d1[:, :1] - e1 * d2[:, :1]) / det[:, None]; fn = fn / a[:, None]; Nl = N[I].mean(1); Nl /= np.linalg.norm(Nl, axis=1, keepdims=True) + 1e-9; dv -= Nl * (dv * Nl).sum(1, keepdims=True); dv /= np.linalg.norm(dv, axis=1, keepdims=True) + 1e-12
    # the picture, small and a little soft: its compression mixes neighbours
    nm = pic(m['normalTexture']); nm = nm.resize((S, S), Image.BOX); col = pic(m['pbrMetallicRoughness']['baseColorTexture']).convert('L').resize((S, S), Image.BOX); n1 = np.asarray(nm.filter(ImageFilter.GaussianBlur(.7))).astype(np.float32) / 127.5 - 1; n2 = np.asarray(nm.filter(ImageFilter.GaussianBlur(1.6))).astype(np.float32) / 127.5 - 1
    z = np.maximum(n2[..., 2], .3); x, y = n2[..., 0] / z, n2[..., 1] / z; q = np.zeros((S, S)); h = q.copy(); l = q.copy(); q[1:-1, 1:-1] = (x[2:] - x[:-2])[:, 1:-1]; h[1:-1, 1:-1] = (y[:, 2:] - y[:, :-2])[1:-1]; l[1:-1] = y[2:] - y[:-2]
    c = np.asarray(col.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) - np.asarray(col.filter(ImageFilter.GaussianBlur(7))).astype(np.float32); c[np.abs(c) > 40] = 0
    im = Image.new('I', (S, S), 0); d = ImageDraw.Draw(im)
    for t, k in zip((U[I] % 1.0000001) * S, patch[I[:, 0]]): d.polygon([tuple(r) for r in t], fill=int(k) + 1)
    M = np.asarray(im).astype(int); inside = M > 0; inside[1:-1, 1:-1] &= (M[2:, 1:-1] == M[1:-1, 1:-1]) & (M[:-2, 1:-1] == M[1:-1, 1:-1]) & (M[1:-1, 2:] == M[1:-1, 1:-1]) & (M[1:-1, :-2] == M[1:-1, 1:-1]); inside[[0, -1]] = False; inside[:, [0, -1]] = False
    np_ = patch.max() + 1; big = inside & (np.abs(q) < .35) & (np.abs(h) < .35); w = M[big] - 1; s = lambda v: np.bincount(w, v[big], np_)
    u = U[I].mean(1) % 1; ny = n1[np.minimum((u[:, 1] * S).astype(int), S - 1), np.minimum((u[:, 0] * S).astype(int), S - 1), 1]; Y = (fn * dv).sum(1); k = (np.abs(Y) < .6) & (np.abs(det) * S * S > 4); pt = patch[I[:, 0]]; t = lambda v: np.bincount(pt[k], v[k], np_)
    sums = np.array([t(ny * Y), t(ny * ny), t(Y * Y), t(np.ones(len(Y))), s(q * h), s(q * q), s(h * h), s(np.ones((S, S))), s(l * c), s(l * l), s(c * c)])   # per patch; + says green points down

    def say(v): r = lambda i: v[i] / np.sqrt(v[i + 1] * v[i + 2] + 1e-12); return r(0) * np.sqrt(v[3]) * 1.5 + r(4) * np.sqrt(v[7] / 24) + r(8) * np.sqrt(v[7] / 24)
    all_ = say(sums.sum(1)); per = say(sums); B = np.cross(N, T[:, :3]) * T[:, 3:]; bd = np.zeros(nv); np.add.at(bd, I.reshape(-1), ((B[I] * dv[:, None]).sum(-1) * a[:, None]).reshape(-1))
    slot = (acc(A['_SLOT']).astype(int)[:, 0] if '_SLOT' in A else np.zeros(nv, int)); of = np.zeros(np_, int); of[patch] = slot; near = np.array([say(sums[:, of == i].sum(1)) if (of == i).any() else 0 for i in range(of.max() + 1)]); near = np.where(np.abs(near) > 4, near, all_)
    down = np.where(np.abs(per) > 4.5, per, near[of]) > 0; now = np.sign(bd); want = np.where(down[patch], 1, -1); turn = (now != 0) & (now != want); share = float(np.bincount(down[patch].astype(int), minlength=2)[0] / nv)
    return os.path.basename(f)[:-4], size, turn, dict(all=round(float(all_), 1), up=round(share, 2), turn=round(float(turn.mean()), 2), patches=int(np_), sure=round(float((np.abs(per) > 4.5)[patch].mean()), 2))


def runs(turn):
    """The vertices to turn, as [first, how many, ...]."""
    d = np.flatnonzero(np.diff(np.concatenate([[0], turn.astype(int), [0]]))); return [int(v) for a, b in zip(d[::2], d[1::2]) for v in (a, b - a)]


def main():
    file = os.path.join(DIR, 'relief.json'); add = '--add' in sys.argv; args = [a for a in sys.argv[1:] if a[0] != '-']
    if '--check' in sys.argv:
        old = [n for n, v in json.load(open(file)).items() if not os.path.exists(os.path.join(DIR, n + '.glb')) or os.path.getsize(os.path.join(DIR, n + '.glb')) != v[0]]; print('ok' if not old else 'measure again (--add): ' + ' '.join(old)); sys.exit(bool(old))
    names = args or sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(DIR, '*.glb')))
    with Pool(3) as p: L = [q for q in p.map(one, [os.path.join(DIR, n + '.glb') for n in names], chunksize=4) if q]
    if args and not add:
        for n, s, t, w in L: print(f'{n:30s}', w)
        return
    out = json.load(open(file)); whole = part = 0
    for n, size, t, w in L:
        out.pop(n, None); f = os.path.join(DIR, n + '.glb')
        if w['up'] > .9 and w['turn'] > .5: G.write(f, G.read(f), turn=[]); whole += 1
        elif .1 < w['up'] <= .9 and w['turn'] > .05: G.write(f, G.read(f), turn=runs(t)); part += 1
    json.dump(out, open(file, 'w'), separators=(',', ':')); h = np.histogram([w['up'] for *_, w in L], 10, (0, 1))[0]
    print(len(L), 'measured;', whole, 'turned whole,', part, 'in part; share of green up, by tenths:', *h, ';', len(out), 'left on the list')


if __name__ == '__main__': main()
