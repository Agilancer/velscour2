"""Lord Velscour, out of the owner's own two models of him, and the lady with the coat: their shape is kept, everything else is made over until they belong here.

    PY tools/borrow/velscour.py <folder with human.glb, demon.glb, old.glb> [name ...] [--out DIR]        then relief.py --add, pack.py

What is done: all their little sheets are laid on one (xatlas; the head gets twice the room), the triangles brought within our bounds, their joints given our names with our fingers and our skirt of cloth, and the paint
put through the same hand as every borrowed body (monsters.py, `coat`): lifted out of the black, creases drawn, edges worn, grain of leather and steel. Recipes: MEN. The folder is only read."""
import io, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
import intake as I, monsters as M
from bring import raster, spread
from finish import look_up, fewer
step, LUM = M.step, M.LUM
MEN = dict(
    velscour_lord=dict(f='human', h=1.94, tris=15500, metal='gold red', blood=.06, sat=1.02, true=.45, light=1.12, grit=.8, cloud=.14, hue=((1.03, 1., .98), .06)),
    velscour_demon=dict(f='demon', h=1.98, tris=16500, metal='own', blood=.16, sat=1.0, true=.35, light=1.18, grit=1., cloud=.18, hue=((1.04, .99, .97), .08), vest=True),
    velscour_lisandra=dict(f='old', h=1.62, tris=13500, metal='own', blood=0, sat=.92, true=.45, light=1.15, grit=.7, cloud=.12, hue=((1.02, 1., .98), .08), plain_hat=True),
)


def sheets_of(path):
    """Every primitive with the picture it wears: joined, but each triangle remembers which picture."""
    m = I.load(path); G = m['G']; mats = []; pic = {}
    for n in G.g['nodes']:
        if 'mesh' not in n: continue
        for p in G.g['meshes'][n['mesh']]['primitives']: k = (G.acc(p['indices']).size if 'indices' in p else G.g['accessors'][p['attributes']['POSITION']]['count']) // 3; mats += [p.get('material', 0)] * k
    def get(t, w=1024):
        if t is None: return None
        i = G.g['textures'][t['index']]; i = i.get('extensions', {}).get('EXT_texture_webp', {}).get('source', i.get('source', 0))
        if i not in pic: v = G.g['bufferViews'][G.g['images'][i]['bufferView']]; o = v.get('byteOffset', 0); im = Image.open(io.BytesIO(G.b[o:o + v['byteLength']])).convert('RGB'); s = min(im.width, 2048); pic[i] = np.asarray(im.resize((s, s), Image.LANCZOS)).astype(np.float32) / 255
        return pic[i]
    P = []
    for q in G.g['materials']: b = q.get('pbrMetallicRoughness', {}); P.append((get(b.get('baseColorTexture')), get(b.get('metallicRoughnessTexture')), get(q.get('normalTexture')), b.get('baseColorFactor', (1, 1, 1, 1))[:3]))
    return m, np.array(mats), P


def tangents(V, UV, F):
    a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; u, v, w = UV[F[:, 0]], UV[F[:, 1]], UV[F[:, 2]]; e1, e2, d1, d2 = b - a, c - a, v - u, w - u; r = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; r = np.where(np.abs(r) < 1e-12, 1e-12, r)[:, None]; T = (e1 * d2[:, 1:] - e2 * d1[:, 1:]) / r; B = (e2 * d1[:, :1] - e1 * d2[:, :1]) / r; n = lambda q: q / (np.linalg.norm(q, axis=1, keepdims=True) + 1e-12); return n(T), n(B)


def relaid(V, N, UV, F, mat, P, S, big):
    """One new sheet for all of it. big: how many times as large each point is to lie on the sheet. Gives back which old point every new one is, the new uv and triangles, and the three pictures."""
    import xatlas
    c = V[F].mean(1); at = xatlas.Atlas(); W = V * big[:, None]; at.add_mesh(W.astype(np.float32), F.astype(np.uint32), N.astype(np.float32)); co, pk = xatlas.ChartOptions(), xatlas.PackOptions(); co.max_iterations = 2; co.normal_deviation_weight = 1.6; pk.resolution = S; pk.padding = 3; pk.bilinear = True; pk.rotate_charts = True; at.generate(chart_options=co, pack_options=pk); mp, f2, uv2 = at[0]; mp, f2 = mp.astype(int), f2.astype(int); s = max(at.width, at.height); uv2 = uv2 * [at.width / s, at.height / s] if uv2.max() <= 1.0001 else uv2 / s
    # each corner of the old triangle, by its place in the list: xatlas keeps the order of the triangles
    S2 = S; fid = np.arange(len(f2)); uvc = uv2[f2].reshape(-1, 2); Fc = np.arange(len(uvc)).reshape(-1, 3); T, B = tangents(V, UV, F); T2, B2 = tangents(V[mp], uv2, f2); old = UV[F].reshape(-1, 2); A = np.column_stack([old, np.repeat(fid, 3).astype(float), N[F].reshape(-1, 3)]); R, m = raster(uvc, Fc, A, S2); q = np.clip(np.round(R[..., 2]).astype(int), 0, len(F) - 1); B_, O_, H_ = (np.zeros((S2, S2, 3), np.float32) for _ in range(3)); O_[:] = (1, .72, 0); H_[:] = (.5, .5, 1)
    for k, (b, o, n, col) in enumerate(P):
        s_ = m & (mat[q] == k)
        if not s_.any(): continue
        u, v = R[s_][:, 0] % 1., R[s_][:, 1] % 1.
        B_[s_] = (look_up(b, u, v) if b is not None else 1) * np.array(col, np.float32)
        if o is not None: O_[s_] = look_up(o, u, v)
        if n is not None:
            t = look_up(n, u, v) * 2 - 1; g = q[s_]; w = T[g] * t[:, :1] - B[g] * t[:, 1:2] + R[s_][:, 3:6] * np.maximum(t[:, 2:], .2); a, b2, c2 = T2[g], B2[g], R[s_][:, 3:6]; z = np.column_stack([(w * a).sum(1), -(w * b2).sum(1), (w * c2).sum(1)]); z /= np.linalg.norm(z, axis=1, keepdims=True) + 1e-9; H_[s_] = z * .5 + .5
    return mp, uv2, f2, (spread(B_, m), spread(O_, m), spread(H_, m)), m


def make(name, r, src):
    m, mat, P = sheets_of(os.path.join(src, r['f'] + '.glb')); b0, at, W0 = I.skeleton(m); V, N, F = m['V'], m['N'], m['F']; l = sum(at[b + 'L'] - at[b + 'R'] for b in ('arm', 'thigh', 'clav')); l = l * [1, 0, 1] / np.linalg.norm(l * [1, 0, 1]); T = np.array([l, [0, 1, 0], np.cross(l, [0, 1, 0])]); V, N = V @ T.T, N @ T.T; at = {b: T @ p for b, p in at.items()}
    lo, hi = V[:, 1].min(), V[:, 1].max(); k = r['h'] / (hi - lo); c = np.array([at['hips'][0], lo, (at['footL'][2] + at['footR'][2]) / 2]); V = (V - c) * k; at = {b: (p - c) * k for b, p in at.items()}; s = at['neck'][1] / 1.5; V, at = M.built(V, b0, at, W0, r, k)
    # fewer triangles, before anything is laid out
    if len(F) > r['tris']:
        own = [np.where(mat == q)[0] for q in range(len(P))]; keep = r['tris'] / len(F); out, mm = [], []
        for q, i in enumerate(own):
            if len(i): f = fewer(V, F[i], max(12, int(len(i) * keep)), .02) if len(i) > 60 else F[i]; out.append(f); mm.append(np.full(len(f), q))
        F, mat = np.concatenate(out), np.concatenate(mm)
    hd = W0[:, b0.index('head')]; big = 1 + 1.0 * np.clip(hd * 1.6 - .3, 0, 1) + .25 * W0[:, [b0.index(b) for b in ('chest', 'neck')]].sum(1); mp, UV, F, sheets, mask = relaid(V, N, m['UV'], F, mat, P, 1024, big); V, N, W0 = V[mp], N[mp], W0[mp]
    bn = list(I.PLAN); W = np.zeros((len(V), len(bn)))
    for i, b in enumerate(b0): W[:, bn.index(b)] = W0[:, i]
    for q in 'LR': i, j = bn.index('foot' + q), bn.index('shin' + q); k1 = np.clip((V[:, 1] - at['foot' + q][1] - .01 * s) / (.05 * s), 0, 1); W[:, j] += W[:, i] * k1; W[:, i] *= 1 - k1
    I.fingers(V, bn, at, W); cl, _ = I.skirt(V, bn, at, W, s, F); B, O, H = sheets; L = B @ LUM; mx, mn = B.max(-1), B.min(-1); sat = (mx - mn) / (mx + 1e-3)
    if 'gold' in r['metal']:                                              # his first model has no sheet for metal: gold is what is yellow and full of colour, plate is what is red or black and shines
        gold = step(B[..., 0] - B[..., 2] * 1.7, .06, .18) * step(B[..., 1] - B[..., 0] * .52, .0, .06); hairy = raster(UV, F, (W[:, [bn.index('head')]]).astype(float), 1024)[0][..., 0]; plate = (1 - gold) * (1 - step(hairy, .3, .6)) * step(.34 - L, 0, .12); O[..., 2] = np.clip(gold * .85 + plate * .42, 0, .9); O[..., 1] = np.clip(.78 - gold * .40 - plate * .26, .2, 1)
    if r.get('vest'):                                                     # nobody goes about with his shirt open: what is skin between throat and belt is a coat of black scales
        q, mm = raster(UV, F, np.column_stack([V, N, W[:, [bn.index(b) for b in ('chest', 'spine', 'hips', 'clavL', 'clavR')]].sum(1)]).astype(float), 1024); y, x, z = q[..., 1], q[..., 0], q[..., 2]; top = at['neck'][1] - .045 * s; skin = step(sat, .55, .35) * step(L, .13, .22); on = mm & (q[..., 6] > .5) & (y < top) & (y > at['hips'][1] - .10 * s) & (np.abs(x) < .19 * s) & (q[..., 5] > .25); u, v = x / (.034 * s), y / (.030 * s); v2 = v + .5 * (np.floor(u) % 2); f = np.dstack([(u % 1) - .5, (v2 % 1) - .5]); d = np.hypot(f[..., 0] * 1.1, f[..., 1] - .22); sc = np.clip(1.15 - d * 1.5, .25, 1.); rim = step(np.abs(d - .52), .10, .03); a = nd.gaussian_filter((on & (skin > .3)).astype(np.float32), 2.2)[..., None]; a = np.clip(a * 1.7, 0, 1); col = np.array([.085, .070, .078]) * sc[..., None] + np.array([.30, .20, .09]) * rim[..., None] * .55; B[:] = B * (1 - a) + col * a; O[..., 2] = O[..., 2] * (1 - a[..., 0]) + .55 * a[..., 0]; O[..., 1] = O[..., 1] * (1 - a[..., 0]) + .44 * a[..., 0]
    kind = np.zeros(len(V)); M.S = 1024; TX, ao = M.coat(V, N, UV, F, W, kind, bn, at, s, (B, O, H), r); F, Ls = I.lods(V, F, (.42, .16))
    pts = {'head': ('head', at['head'] + (0, .12 * s, 0)), 'chest': ('chest', at['chest'] + (0, .05 * s, .12 * s)), 'back': ('chest', at['chest'] + (0, .06 * s, -.15 * s)), **{'hand' + q: ('hand' + q, at['hand' + q] * .25 + at['fing' + q] * .75) for q in 'LR'}}
    I.write(name, V, N, UV, F, W, bn, at, TX, points=pts, height=round(float(at['head'][1] + .2 * s), 3), parents=I.PLANTREE, ao=ao, lods=Ls, regions_of={b: 'arm' + b[-1] for b in I.FINGERS}, cloth=round(float(cl.mean()), 3), neck=round(float(at['neck'][1]), 3), two=1); f = os.path.join(FG.OUT, name + '.glb'); print(name, Ls[0][1] // 3, 'triangles', os.path.getsize(f) // 1024, 'KB', 'cloth', round(float(cl.mean()), 2), flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    for n in a[1:] or MEN: make(n, MEN[n], a[0])
