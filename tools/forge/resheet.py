"""Far levels that stay whole. The paint of a sculpted model lies in thousands of tiny patches; every edge of a patch is a seam, the thinning may not touch a seam, and so it tears what is left:
crowns become stumps, hair becomes shards. The player sees exactly that: on a phone foes are drawn at the third level, on the best setting at the second.
Here a model gets two levels, each thinned from the body without its seams and each with patches of its own on the one sheet: near (best setting, guardians) and light (phone, shadows); a thing without bones uses the light one from the second level on.
Where the second level is whole already and light enough for a phone, it simply serves as the third as well.
Paint, roughness and creases are carried over by place, so nothing is painted anew and nothing is bought.

    . tools/meshy/env.sh; $PY tools/forge/resheet.py --survey [out.json]      who loses skin at a distance: the share of the near surface that has no far surface within 1.2% of the size
    $PY tools/forge/resheet.py [--dry] [--keep .74,.34] name ...               makes both far levels again. Bones and weights stay as they are.
    $PY tools/forge/resheet.py --again name ...                               after somebody has painted on such a model: the new paint onto the far levels too
    afterwards, always: /opt/bl/venv/bin/python tools/forge/relief.py --add name ...

Nothing is written when the far levels are not better than before."""
import glob, io, json, os, struct, sys
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); OUT = os.path.join(ROOT, 'assets/models'); sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.join(ROOT, 'tools/meshy'), ROOT]
from relod import opened, acc, torn, DT, NC
from tools.forge import glb as G
FULL = {5120: 127., 5121: 255., 5122: 32767., 5123: 65535.}


def real(j, b, i):
    a = j['accessors'][i]; v = acc(j, b, i).astype(float); return v / FULL[a['componentType']] if a.get('normalized') else v


def scatter(V, F, n, seed=1):
    r = np.random.default_rng(seed); t = V[F]; A = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); k = r.choice(len(F), n, p=A / A.sum()); a, b = r.random((2, n)); m = a + b > 1; a[m], b[m] = 1 - a[m], 1 - b[m]; t = t[k]
    return t[:, 0] + (t[:, 1] - t[:, 0]) * a[:, None] + (t[:, 2] - t[:, 0]) * b[:, None]


def gone(V, near, far):
    """How much of the near skin has no far skin beside it, in hundredths."""
    from scipy.spatial import cKDTree
    d, _ = cKDTree(scatter(V, far, 60000)).query(scatter(V, near, 6000)); return float((d > np.ptp(V, axis=0).max() * .012).mean() * 100)


def levels(j): return next((n['extras'] for n in j['nodes'] if 'extras' in n), {}).get('lods')


def survey(names):
    rows = []
    for n in names:
        j, b = opened(os.path.join(OUT, n + '.glb')); p = j['meshes'][0]['primitives'][0]; L = levels(j)
        if not L or len(L) < 2 or 'TEXCOORD_0' not in p['attributes']: continue
        V = acc(j, b, p['attributes']['POSITION']).astype(float); I = acc(j, b, p['indices']).reshape(-1).astype(int); F = [I[a:a + c].reshape(-1, 3) for a, c in L]; w = len(np.unique(np.round(V / np.ptp(V, axis=0).max() * 8000).astype(int), axis=0)); rows.append((n, round(gone(V, F[0], F[1]), 1), round(gone(V, F[0], F[2]), 1) if len(F) > 2 else 0, round(len(V) / w, 2), [len(f) for f in F]))
    return sorted(rows, key=lambda r: -r[1])


def weld(V, N, rest):
    """One point per place, unless the light breaks there (a hard edge) or something hangs differently on either side."""
    s = np.ptp(V, axis=0).max(); key = np.column_stack([np.round(V / s * 20000).astype(np.int64), rest]); _, at = np.unique(key, axis=0, return_inverse=True); at = at.reshape(-1); order = np.argsort(at, kind='stable'); out = np.zeros(len(V), int); k = 0; first = []
    for g in np.split(order, np.flatnonzero(np.diff(at[order])) + 1):
        L = []
        for i in g:
            for c, r in L:
                if N[i] @ N[r] > .72: out[i] = c; break
            else: L.append((k, i)); out[i] = k; first.append(i); k += 1
    M = np.zeros((k, 3)); np.add.at(M, out, N); M /= np.linalg.norm(M, axis=1, keepdims=True) + 1e-12; return out, np.array(first), M


def tangents(V, N, U, F):
    from tools.forge.forge import Model
    return Model._tangents(V, N, U, F)


def raster(U, F, S):
    """For every pixel of the sheet the triangle it lies on and its place in it; half a pixel of overlap, then the gutters take the nearest."""
    T = np.full((S, S), -1, int); B = np.zeros((S, S, 3), np.float32); P = U * S - .5
    for grow in (.75, 0):                                                       # first a rim round every triangle, then the triangles themselves over it
        for i, f in enumerate(F):
            x, y = P[f, 0], P[f, 1]; d = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0])
            if abs(d) < 1e-9: continue
            g = grow; x0, x1, y0, y1 = max(0, int(np.floor(x.min() - g))), min(S - 1, int(np.ceil(x.max() + g))), max(0, int(np.floor(y.min() - g))), min(S - 1, int(np.ceil(y.max() + g)))
            if x1 < x0 or y1 < y0: continue
            gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); a = ((gx - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (gy - y[0])) / d; b = ((x[1] - x[0]) * (gy - y[0]) - (gx - x[0]) * (y[1] - y[0])) / d; c = 1 - a - b; e = 1e-6
            if g: h = [g * np.hypot(x[(k + 2) % 3] - x[(k + 1) % 3], y[(k + 2) % 3] - y[(k + 1) % 3]) / abs(d) for k in range(3)]; m = (c >= -h[0]) & (a >= -h[1]) & (b >= -h[2]) & (T[y0:y1 + 1, x0:x1 + 1] < 0)
            else: m = (a >= -e) & (b >= -e) & (c >= -e)
            if not m.any(): continue
            T[y0:y1 + 1, x0:x1 + 1][m] = i; B[y0:y1 + 1, x0:x1 + 1][m] = np.stack([c, a, b], -1)[m]
    return T, B


def sample(im, uv):
    h, w = im.shape[:2]; x = (uv[:, 0] * w - .5) % w; y = (uv[:, 1] * h - .5) % h; x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = (x - x0)[:, None]; fy = (y - y0)[:, None]; g = lambda yy, xx: im[yy % h, xx % w]
    return (g(y0, x0) * (1 - fx) + g(y0, x0 + 1) * fx) * (1 - fy) + (g(y0 + 1, x0) * (1 - fx) + g(y0 + 1, x0 + 1) * fx) * fy


def thin(V, N, F, share):
    import ctypes as c, meshoptimizer.simplifier as mo
    P_, Z = c.c_void_p, c.c_size_t; g = mo.lib.meshopt_simplifyWithAttributes; g.argtypes = [P_, P_, Z, P_, Z, Z, P_, Z, P_, Z, P_, Z, c.c_float, c.c_uint, P_]; g.restype = Z     # the binding forgets to say what it hands over
    I = np.ascontiguousarray(F.reshape(-1).astype(np.uint32)); P = np.ascontiguousarray(V.astype(np.float32)); A = np.ascontiguousarray(N.astype(np.float32)); out = np.zeros_like(I)
    k = mo.simplify_with_attributes(out, I, P, A, np.array([.25, .25, .25], np.float32), vertex_lock=np.zeros(len(P), np.uint8), target_index_count=int(len(F) * share) * 3, target_error=.05); return out[:k].reshape(-1, 3).astype(int)


unit = lambda a: a / (np.linalg.norm(a, axis=1, keepdims=True) + 1e-9)


def places(V, F, rest):
    """The body without its seams: one point per place (and per way of hanging), and which old point stands for it."""
    s = np.ptp(V, axis=0).max(); _, first, to = np.unique(np.column_stack([np.round(V / s * 20000).astype(np.int64), rest]), axis=0, return_index=True, return_inverse=True); to = to.reshape(-1); f = to[F]; return first, f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]


def creased(V, F, soft=.35):
    """Points split where the surface breaks by more than 70 degrees: (which place, light, triangles)."""
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); u = unit(n); at = F.reshape(-1); who = np.repeat(np.arange(len(F)), 3); o = np.argsort(at, kind='stable'); out = np.zeros(len(at), int); pl, nn = [], []
    for g in np.split(o, np.flatnonzero(np.diff(at[o])) + 1):
        w = who[g]; near = u[w] @ u[w].T > soft; m = unit(near @ n[w]); L = []
        for i, c in enumerate(g):
            for k in L:
                if nn[k] @ m[i] > .985: out[c] = k; break
            else: out[c] = len(pl); L.append(len(pl)); pl.append(at[c]); nn.append(m[i])
    return np.array(pl), np.array(nn), out.reshape(-1, 3)


def grain(V, U, F, S):
    """Millimetres of skin under one pixel of paint, in the middle of the surface."""
    t, u = V[F], U[F] * S; a = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); d1, d2 = u[:, 1] - u[:, 0], u[:, 2] - u[:, 0]; q = np.abs(d1[:, 0] * d2[:, 1] - d1[:, 1] * d2[:, 0]); k = np.sqrt(a / np.maximum(q, 1e-9)) * 1000; o = np.argsort(k); return round(float(k[o][np.searchsorted(np.cumsum(a[o]), a.sum() / 2)]), 1)


def resheet(name, keep=None, dry=False, force=False, again=False, share=None):
    import xatlas
    from scipy import ndimage as nd
    from scipy.spatial import cKDTree
    path = os.path.join(OUT, name + '.glb'); j, b = opened(path); p = j['meshes'][0]['primitives'][0]; at = p['attributes']; L = levels(j); I = acc(j, b, p['indices']).reshape(-1).astype(int); was = [I[a:a + c].reshape(-1, 3) for a, c in L]; F0 = was[0]
    V, U, T = real(j, b, at['POSITION']), real(j, b, at['TEXCOORD_0']), real(j, b, at['TANGENT']); N = unit(real(j, b, at['NORMAL'])[:, :3]); T[:, :3] = unit(T[:, :3]); T[:, 3] = np.where(T[:, 3] < 0, -1, 1); ex = next(n['extras'] for n in j['nodes'] if 'extras' in n)
    turn = json.load(open(os.path.join(OUT, 'relief.json'))).get(name)                                                                                # what the loader turns is turned for good
    if turn and turn[0] == os.path.getsize(path):
        for a, c in zip(turn[1::2], turn[2::2]) if len(turn) > 1 else [(0, len(T))]: T[a:a + c, 3] *= -1
    skin = 'JOINTS_0' in at; nt = len(F0); share = share or ((1, .72) if nt < 21000 else (1, .6)); keep = keep or ((min(.74, (10500 if nt < 21000 else 17000) / nt), (4300 if nt < 21000 else 5200) / nt if nt > 13000 else .32 if nt > 6400 else .42) if skin else (1, .46))
    hang = np.column_stack([acc(j, b, at[k]).astype(np.int64) for k in at if k in ('JOINTS_0', 'WEIGHTS_0', '_REGION', '_SLOT')] or [np.zeros((len(V), 1), np.int64)]); pic = {}
    for i in j['images']: v = j['bufferViews'][i['bufferView']]; o = v.get('byteOffset', 0); pic[i['name']] = Image.open(io.BytesIO(b[o:o + v['byteLength']]))
    S = max(q.size[0] for q in pic.values()); size = os.path.getsize(path)
    if again:
        if not ex.get('ownfar'): return f'{name}: has no far levels of its own', None
        own = list(dict.fromkeys(tuple(q) for q in L)); take = np.arange(len(V)); Vn, Nn, Un, Tn, LV = V, N, U, T, [was[[tuple(q) for q in L].index(o)] for o in own]      # two levels that are one are written once
    else:
        if ex.get('ownfar') and not force: return f'{name}: done before (--again after painting, --force to make it anew)', None
        lost = [gone(V, was[0], x) for x in was[1:]]
        if not force and lost[0] <= 1.1 and len(was[1]) <= 4800:                # the second level is whole and light enough for a phone: it serves as the third too, and nothing else is touched
            if lost[1] <= 2: return f'{name}: whole as it is, gone {[round(x, 1) for x in lost]}', None
            say = f'{name}: gone {[round(x, 1) for x in lost]}, the second level ({len(was[1])} triangles, was {len(was[2])}) serves as the third too'; ex['lods'][2] = list(L[1])
            if not dry: h = json.dumps(j, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); rest = G.read(path); n = struct.unpack('<I', rest[12:16])[0]; rest = rest[20 + n:]; G.write(path, struct.pack('<4sII', b'glTF', 2, 20 + len(h) + len(rest)) + struct.pack('<I4s', len(h), b'JSON') + h + rest)
            return say, None if dry else name
        first, Fp = places(V, F0, hang); Vp = V[first]; fn = np.repeat(np.cross(Vp[Fp[:, 1]] - Vp[Fp[:, 0]], Vp[Fp[:, 2]] - Vp[Fp[:, 0]]), 3, 0); Np = unit(np.stack([np.bincount(Fp.reshape(-1), fn[:, c], len(Vp)) for c in range(3)], 1))
        parts = [(first[q[0]], q[1], q[2]) for q in (creased(Vp, thin(Vp, Np, Fp, k) if k < 1 else Fp) for k in keep)]; X = xatlas.Atlas()
        for (i, n, f), k in zip(parts, share): X.add_mesh((V[i] * k).astype(np.float32), f.astype(np.uint32), n.astype(np.float32))
        co = xatlas.ChartOptions(); co.max_cost = 8.; co.normal_seam_weight = .3; co.straightness_weight = .5; co.max_iterations = 3; po = xatlas.PackOptions(); po.padding = max(1, S // 512); po.resolution = S; po.bilinear = True; po.bruteForce = True; X.generate(co, po); take, Nn, Un, Tn, LV = [], [], [], [], []; o = 0
        for q, (i, n, f) in enumerate(parts):
            vm, g, u = X[q]; vm = vm.astype(int); g = g.astype(int).reshape(-1, 3)
            if len(g) != len(f) or not (vm[g] == f).all(): return f'{name}: COULD NOT: the triangles came back in another order', None
            take.append(i[vm]); Nn.append(n[vm]); Un.append(u); Tn.append(tangents(V[i[vm]], n[vm], u, g)); LV.append(g + o); o += len(vm)
        take, Nn, Un, Tn = map(np.concatenate, (take, Nn, Un, Tn)); Vn = V[take]
    # every pixel of the sheet asks the old one: the finest level by its own triangles, the far ones by the nearest skin that looks the same way
    A3 = np.concatenate(LV); n0 = 0 if not again else len(LV[0]); tri, bar = raster(Un, A3, S); m = tri >= 0; t = tri[m]; w = bar[m][:, :, None]; w = np.clip(w, 0, None) if again else w; mix = lambda A, G: (A[G[t]] * w).sum(1); near0 = t < n0; Fs = F0 if not again else was[0]; ti = np.where(near0, t, 0); wo = w.copy()
    if (~near0).any():
        r = np.random.default_rng(5); q = V[Fs]; ar = np.linalg.norm(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), axis=1); k = r.choice(len(Fs), 400000, p=ar / ar.sum()); c = r.dirichlet((1, 1, 1), len(k)); D = cKDTree((q[k] * c[..., None]).sum(1)); P = mix(Vn, A3)[~near0]; n = unit(mix(Nn, A3)[~near0]); fn = unit(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]))
        h = np.ptp(V, axis=0).max(); d, i = D.query(P, 10, workers=2); cost = d + h * .02 * (1 - (fn[k[i]] * n[:, None]).sum(-1)); hit = k[i[np.arange(len(P)), cost.argmin(1)]]; A, B, C = q[hit, 0], q[hit, 1], q[hit, 2]; e0, e1, e2 = B - A, C - A, P - A; d00, d01, d11, d20, d21 = [(x * y).sum(1) for x, y in ((e0, e0), (e0, e1), (e1, e1), (e2, e0), (e2, e1))]; z = d00 * d11 - d01 * d01; z = np.where(np.abs(z) < 1e-16, 1e-16, z)
        v, u = (d11 * d20 - d01 * d21) / z, (d00 * d21 - d01 * d20) / z; g = np.clip(np.stack([1 - v - u, v, u], 1), 0, 1); g /= g.sum(1, keepdims=True); ti[~near0] = hit; wo[~near0] = g[..., None]
    old = lambda A: (A[Fs[ti]] * wo).sum(1); uv = old(U); fill = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); new = {}
    for k, q in pic.items():
        a = np.asarray(q).astype(np.float32); a = a if a.ndim == 3 else a[..., None]; c = sample(a, uv)
        if k == 'normal':
            n = c[:, :3] / 127.5 - 1; No = unit(old(N)); To = old(T[:, :3]); hh = np.where(old(T[:, 3:]) < 0, -1, 1); To = unit(To - No * (To * No).sum(1, keepdims=True)); W = unit(To * n[:, :1] + np.cross(No, To) * hh * n[:, 1:2] + No * np.maximum(n[:, 2:3], .02))
            Ng = unit(mix(Nn, A3)); Tg = mix(Tn[:, :3], A3); hh = np.where(mix(Tn[:, 3:], A3) < 0, -1, 1); Tg = unit(Tg - Ng * (Tg * Ng).sum(1, keepdims=True)); c = np.column_stack([(W * Tg).sum(1), (W * np.cross(Ng, Tg) * hh).sum(1), np.maximum((W * Ng).sum(1), .15)]); c = unit(c) * 127.5 + 127.5
        o = np.zeros((S, S, c.shape[1]), np.float32); o[m] = c; o = o[fill[0], fill[1]]
        if again: keepold = np.zeros((S, S), bool); keepold[m] = near0; keepold = ~np.isin(tri, np.arange(n0, len(A3))) | keepold; q2 = np.asarray(q if q.size == (S, S) else q.resize((S, S), Image.LANCZOS)).astype(np.float32); q2 = q2 if q2.ndim == 3 else q2[..., None]; o = np.where(keepold[..., None], q2, o)
        r = Image.fromarray(np.clip(o + .5, 0, 255).astype(np.uint8).squeeze(), q.mode); new[k] = r if r.size == q.size else r.resize(q.size, Image.LANCZOS)
    levels_ = was if again else [LV[0], LV[0], LV[1]] if skin else [LV[0], LV[1], LV[1]]; both = np.concatenate([V, Vn]); before = [round(gone(V, was[0], x), 1) for x in was[1:]]; after = [round(gone(both, was[0], x + len(V)), 1) for x in levels_]
    say = f'{name}: gone {before} -> {after}, triangles {[len(x) for x in was]} -> {[len(x) for x in levels_]}, corners {len(V)} -> {len(Vn)}, sheet {100 * m.mean():.0f}% used, mm a pixel {grain(V, U, was[0], S)} -> {[grain(Vn, Un, x, S) for x in LV]}'
    if not (force or again) and after[1] > max(.8, before[0] * .7): return say + '  NOT WRITTEN: no better', None
    if dry: return say, None
    J = json.loads(json.dumps(j)); body = bytearray(); views = []

    def put(raw, **kw):
        body.extend(b'\0' * (-len(body) % 4)); views.append(dict(buffer=0, byteOffset=len(body), byteLength=len(raw), **kw)); body.extend(raw); return len(views) - 1
    used = {}
    for k, i in at.items():                                                     # the same attributes in the same form, in the new order
        a = j['accessors'][i]; dt = np.dtype(DT[a['componentType']]); nc = NC[a['type']]; fu = FULL.get(a['componentType'], 1); val = {'POSITION': Vn, 'NORMAL': Nn, 'TANGENT': Tn, 'TEXCOORD_0': Un}.get(k)
        val = acc(j, b, i)[take] if val is None else (np.clip(np.round(val * fu), -fu, fu) if a.get('normalized') else val); val = np.asarray(val).reshape(len(take), nc).astype(dt); wide = nc * dt.itemsize; pad = -wide % 4; raw = np.zeros((len(take), wide + pad), np.uint8); raw[:, :wide] = np.frombuffer(val.tobytes(), np.uint8).reshape(len(take), -1)
        J['accessors'][i].update(bufferView=put(raw.tobytes(), target=34962, **(dict(byteStride=wide + pad) if pad else {})), count=len(take)); J['accessors'][i].pop('byteOffset', None); used[i] = 1
        if k == 'POSITION': J['accessors'][i].update(min=[float(x) for x in val.min(0)], max=[float(x) for x in val.max(0)])
    R = []; o = 0
    for x in LV: R.append([o, int(x.size)]); o += int(x.size)
    R = [R[own.index(tuple(q))] for q in L] if again else [R[0], R[0], R[1]] if skin else [R[0], R[1], R[1]]
    i = p['indices']; big = len(take) > 65535; J['accessors'][i].update(bufferView=put(np.concatenate(LV).reshape(-1).astype('<u4' if big else '<u2').tobytes(), target=34963), count=o, componentType=5125 if big else 5123); J['accessors'][i].pop('byteOffset', None); used[i] = 1
    for i, a in enumerate(j['accessors']):
        if i not in used: v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0); J['accessors'][i]['bufferView'] = put(b[o:o + v['byteLength']], **{k: v[k] for k in ('byteStride', 'target') if k in v})
    for i, q in enumerate(j['images']):
        goal = j['bufferViews'][q['bufferView']]['byteLength'] * 1.08
        for qual in (92, 88, 84, 80, 76, 72, 66):                                # about as heavy as it was
            s = io.BytesIO(); new[q['name']].save(s, 'WEBP', quality=qual, method=5, exact=True)
            if s.tell() <= goal: break
        J['images'][i]['bufferView'] = put(s.getvalue())
    e = next(n['extras'] for n in J['nodes'] if 'extras' in n); e.update(lods=R, tris=sum(len(x) for x in LV), ownfar=1); body.extend(b'\0' * (-len(body) % 4)); J['bufferViews'] = views; J['buffers'][0]['byteLength'] = len(body); h = json.dumps(J, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    G.write(path, struct.pack('<4sII', b'glTF', 2, 28 + len(h) + len(body)) + struct.pack('<I4s', len(h), b'JSON') + h + struct.pack('<I4s', len(body), b'BIN\0') + body); return say + f', {size // 1024} -> {os.path.getsize(path) // 1024} KB', name


if __name__ == '__main__':
    a = sys.argv[1:]; dry, force, again = ('--dry' in a), ('--force' in a), ('--again' in a); keep = None
    if '--survey' in a:
        i = a.index('--survey'); f = a[i + 1] if len(a) > i + 1 else None; R = survey(sorted(os.path.basename(x)[:-4] for x in glob.glob(OUT + '/*.glb')))
        for r in R[:60]: print(f'{r[0]:28s} gone {r[1]:5.1f} {r[2]:5.1f}   corners at a point {r[3]:.2f}   {r[4]}')
        print(len(R), 'with levels;', sum(r[1] > 1 and r[3] > 1.2 for r in R), 'lose more than a hundredth at the second level'); f and json.dump(R, open(f, 'w')); sys.exit()
    if '--keep' in a: i = a.index('--keep'); keep = tuple(float(x) for x in a[i + 1].split(',')); del a[i:i + 2]
    for n in [x for x in a if x[0] != '-']:
        try: print(resheet(n, keep, dry, force, again)[0], flush=True)
        except Exception as e: print(n, 'COULD NOT', type(e).__name__, str(e)[:200], flush=True)
