"""The Forge, part 2: a sculpt becomes a game model.

    solid parts (SDF trees) + cloth sheets (parametric grids) + bones
      -> mesh (marching cubes, decimated, snapped back on the surface) -> UV atlas (xatlas)
      -> textures shaded per texel straight from the exact surface (albedo, normal, occlusion/roughness/metal, emissive)
      -> skin weights -> assets/models/<name>.glb

See docs/FORGE.md for the conventions (scale, axes, budgets, bone names).
"""
import io, json, math, os, re, struct, sys, time
import numpy as np
import numba as nb
from PIL import Image
from skimage.measure import marching_cubes
import fast_simplification
import xatlas
from . import sdf
from .sdf import Program, noise_points, ao_points, JIT
from . import glb

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'models')
FAST = '--fast' in sys.argv          # quarter-size textures and coarse AO, for iterating on shape


def log(*a): print(f'[{time.strftime("%H:%M:%S")}]', *a, flush=True)


# ---------------------------------------------------------------- mesh helpers

def mesh_sdf(prog, vox, pad=0.02):
    """Sparse marching cubes: only blocks near the surface are evaluated finely."""
    lo = prog.lo - pad; hi = prog.hi + pad
    B = 8
    nb_ = np.maximum(1, np.ceil((hi - lo) / (vox * B)).astype(int))
    n = nb_ * B + 1
    c = np.stack(np.meshgrid(*[lo[i] + (np.arange(nb_[i]) + .5) * B * vox for i in range(3)], indexing='ij'), -1)
    d = prog(c.reshape(-1, 3))[0].reshape(nb_)
    V = np.repeat(np.repeat(np.repeat(d, B, 0), B, 1), B, 2).astype(np.float32)
    V = np.pad(V, ((0, 1),) * 3, mode='edge')
    near = np.argwhere(np.abs(d) < vox * B * 0.87 * 1.9 + 0.01)
    r = np.arange(B + 1)
    off = np.stack(np.meshgrid(r, r, r, indexing='ij'), -1).reshape(-1, 3)
    for s in range(0, len(near), 4096):
        blk = near[s:s + 4096]
        idx = (blk[:, None, :] * B + off[None]).reshape(-1, 3)
        V[idx[:, 0], idx[:, 1], idx[:, 2]] = prog(lo + idx * vox)[0]
    v, f, _, _ = marching_cubes(V, 0.0, spacing=(vox,) * 3)
    return v + lo, f.astype(np.int64)


def drop_specks(v, f, keep=0.004):
    """Remove loose islands smaller than `keep` of the largest."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n = len(v); e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]]])
    _, lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)), directed=False)
    cnt = np.bincount(lab[f[:, 0]]); ok = cnt[lab[f[:, 0]]] > cnt.max() * keep
    return compact(v, f[ok])


def compact(v, f, *attrs):
    u, inv = np.unique(f, return_inverse=True)
    r = (v[u], inv.reshape(-1, 3))
    return r + tuple(a[u] for a in attrs) if attrs else r


def tri_normals(v, f):
    n = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)


@nb.jit(**JIT)
def raster(uv, f, res, tri, bary):
    for t in range(f.shape[0]):
        ax, ay = uv[f[t, 0]] * res - .5; bx, by = uv[f[t, 1]] * res - .5; cx, cy = uv[f[t, 2]] * res - .5
        den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(den) < 1e-12: continue
        x0 = max(0, int(math.floor(min(ax, bx, cx))) - 1); x1 = min(res - 1, int(math.ceil(max(ax, bx, cx))) + 1)
        y0 = max(0, int(math.floor(min(ay, by, cy))) - 1); y1 = min(res - 1, int(math.ceil(max(ay, by, cy))) + 1)
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                a = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / den
                b = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / den
                c = 1 - a - b
                m = min(a, b, c)
                if m < -0.75 / max(1.0, math.sqrt(abs(den))) and m < -0.02: continue
                if m < 0:
                    if tri[y, x] >= 0: continue          # a border texel never overwrites a covered one
                    a = max(a, 0.0); b = max(b, 0.0); c = max(c, 0.0); s = a + b + c; a /= s; b /= s; c /= s
                tri[y, x] = t; bary[y, x, 0] = a; bary[y, x, 1] = b; bary[y, x, 2] = c


def dilate(img, mask, n):
    """Grow the charts outwards so mipmaps never pick up the background."""
    img = img.copy(); mask = mask.copy()
    for _ in range(n):
        acc = np.zeros_like(img); w = np.zeros(mask.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            m = np.roll(mask, (dy, dx), (0, 1)); acc += np.roll(img, (dy, dx), (0, 1)) * m[..., None]; w += m
        g = ~mask & (w > 0)
        img[g] = acc[g] / w[g][:, None]; mask |= g
    return img


# ---------------------------------------------------------------- the model

class Ctx:
    """What a material painter sees: arrays over the texels it owns."""
    def n(self, f, kind=0, seed=0.0, o=4): return noise_points(self.P, kind, f, seed, o)
    def ns(self, f, st, kind=0, seed=0.0, o=4): return noise_points(self.P * np.array(st), kind, f, seed, o)


class Model:
    def __init__(self, name, bones, tex=1024, mats=None, seed=0.0, finish=None, ao_dist=0.35, height=1.8):
        self.name = name; self.tex = tex; self.mats = mats or []; self.seed = seed; self.finish = finish
        self.bones = bones                          # name -> dict(p=parent, at=(x,y,z), to=(x,y,z), r=radius, region=str)
        self.bn = list(bones); self.solids = []; self.sheets = []; self.points = {}; self.ao_dist = ao_dist; self.H = height
        self.extras = {}

    def solid(self, name, node, bind, tris=2000, vox=0.006, scale=1.0, smooth=6, cull=True, ao=True, region=None, slot='body'):
        """bind: one bone name (rigid) or a list of bone names (automatic smooth weights)."""
        self.solids.append(dict(name=name, node=node, bind=bind, tris=tris, vox=vox, scale=scale, smooth=smooth, cull=cull, ao=ao, region=region, slot=slot))

    def sheet(self, name, pts, weights, mat, thick=0.006, scale=1.0, back=0.5, closed=False, region=None, flip=False, slot='body'):
        """Cloth: pts is (nu, nv, 3); weights(u, v) -> {bone: w}; mat = index of a material whose painter reads c.su, c.sv."""
        self.sheets.append(dict(name=name, pts=np.asarray(pts, float), weights=weights, mat=mat, thick=thick, scale=scale, back=back, closed=closed, region=region, flip=flip, slot=slot))

    def point(self, name, bone, at): self.points[name] = (bone, tuple(at))

    # ---- stages

    def _micro(self):
        t = np.zeros((max(2, len(self.mats)), 4))
        for i, m in enumerate(self.mats):
            if m.micro: t[i, :3] = m.micro
        return t

    def _weights_auto(self, v, f, names, smooth):
        """Nearest bone by distance over radius, then diffused along the surface."""
        idx = [self.bn.index(b) for b in names]; D = np.empty((len(v), len(idx)))
        for j, b in enumerate(names):
            B = self.bones[b]; a = np.array(B['at'], float); e = np.array(B['to'], float) - a
            t = np.clip(((v - a) @ e) / max(e @ e, 1e-9), 0, 1)
            D[:, j] = np.linalg.norm(v - a - t[:, None] * e, axis=1) / B['r']
        W = np.zeros_like(D); W[np.arange(len(v)), D.argmin(1)] = 1
        from scipy.sparse import coo_matrix, diags
        e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
        A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(v),) * 2).tocsr(); A.data[:] = 1
        A = diags(1 / np.maximum(1, np.asarray(A.sum(1)).ravel())) @ A
        for _ in range(smooth): W = 0.4 * W + 0.6 * (A @ W)
        full = np.zeros((len(v), len(self.bn))); full[:, idx] = W
        return full

    def _region(self, b): return self.bones[b].get('region', 'torso')

    def build(self):
        t0 = time.time(); micro = self._micro(); parts = []
        progs = [Program(s['node']) for s in self.solids]
        allp = Program(sdf.union(*[s['node'] for s in self.solids if s['ao']])) if self.solids else None
        for s, prog in zip(self.solids, progs):
            v, f = mesh_sdf(prog, s['vox'] * (1.6 if FAST else 1)); v, f = drop_specks(v, f)
            raw = len(f)
            if s['cull'] and len(self.solids) > 1:      # faces buried inside another part never show
                others = [p for p in progs if p is not prog and np.all(p.lo < prog.hi) and np.all(p.hi > prog.lo)]
                bur = np.zeros(len(v), bool)
                for p in others: bur |= p(v)[0] < -0.012
                keep = ~bur[f].all(1)
                if keep.sum() > 50: v, f = compact(v, f[keep])
            if len(f) > s['tris']:
                v2, f2 = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int32), target_count=int(s['tris']), agg=4)
                v, f = compact(v2.astype(float), f2.astype(np.int64))
            a = np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1); f = f[a > 1e-9]; v, f = compact(v, f)
            for _ in range(2):                          # snap back on the true surface
                g = prog.grad(v, 0.002); v = v - g * np.clip(prog(v)[0], -.006, .006)[:, None]
            n = prog.grad(v, max(0.004, s['vox'])).astype(float)
            if isinstance(s['bind'], str):
                w = np.zeros((len(v), len(self.bn))); w[:, self.bn.index(s['bind'])] = 1
            else: w = self._weights_auto(v, f, s['bind'], s['smooth'])
            parts.append(dict(name=s['name'], v=v, f=f, n=n, w=w, scale=s['scale'], prog=prog, sheet=None, region=s['region'], slot=s['slot']))
            log(f"  {self.name}.{s['name']}: {raw} -> {len(f)} tris")
        for s in self.sheets: parts += self._sheet(s)

        # ---- atlas
        res = self.tex // 2 if FAST else self.tex
        at = xatlas.Atlas()
        for p in parts: at.add_mesh((p['v'] * p['scale']).astype(np.float32), p['f'].astype(np.uint32))
        co = xatlas.ChartOptions(); co.max_iterations = 2; co.normal_deviation_weight = 1.2; co.max_cost = 3.0
        po = xatlas.PackOptions(); po.resolution = res; po.padding = max(2, res // 340); po.bilinear = True; po.create_image = False
        at.generate(co, po); tb = time.time()
        if at.atlas_count > 1: log('  atlas overflow', at.atlas_count)
        V, N, W, UV, F, PID, SU, REG = [], [], [], [], [], [], [], []; base = 0
        for i, p in enumerate(parts):
            vm, ind, uv = at[i]
            V.append(p['v'][vm]); N.append(p['n'][vm]); W.append(p['w'][vm]); UV.append(uv.astype(float))
            F.append(ind.astype(np.int64) + base); PID.append(np.full(len(ind), i)); base += len(vm)
            SU.append(p['sheet'][vm] if p['sheet'] is not None else np.zeros((len(vm), 2)))
            REG.append(np.column_stack([np.full(len(vm), -1 if not p['region'] else REGIONS.index(p['region'])), np.full(len(vm), SLOTS.index(p['slot']))]))
        V, N, W, UV, F, PID, SU, REG = (np.concatenate(a) for a in (V, N, W, UV, F, PID, SU, REG))
        N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
        T = self._tangents(V, N, UV, F)
        log(f'  {self.name}: {len(F)} tris, {len(V)} verts, atlas {res} used {at.utilization if np.isscalar(at.utilization) else at.utilization:.0%}' if np.isscalar(at.utilization) else f'  {self.name}: {len(F)} tris, {len(V)} verts, atlas {res}')

        # ---- texels
        tri = np.full((res, res), -1, np.int64); bary = np.zeros((res, res, 3))
        raster(UV, F, res, tri, bary)
        ys, xs = np.nonzero(tri >= 0); t = tri[ys, xs]; b = bary[ys, xs]; fi = F[t]
        lerp = lambda A: (A[fi] * b[..., None]).sum(1)
        P = lerp(V); Nl = lerp(N); Nl /= np.linalg.norm(Nl, axis=1, keepdims=True)
        Tl = lerp(T[:, :3]); Tl /= np.linalg.norm(Tl, axis=1, keepdims=True) + 1e-12
        Bv = np.cross(N, T[:, :3]) * T[:, 3:]; Bl = lerp(Bv); Bl /= np.linalg.norm(Bl, axis=1, keepdims=True) + 1e-12
        su = lerp(SU); pid = PID[t]
        n = len(P); Nh = Nl.copy(); mat = np.zeros(n, np.int64); cv = np.zeros(n, np.float32); cvb = np.zeros(n, np.float32)
        texel = np.sqrt(np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1).sum() / max(1, n) / 2)
        for i, p in enumerate(parts):
            q = np.nonzero(pid == i)[0]
            if not len(q): continue
            if p['sheet'] is not None: mat[q] = p['mat']; continue
            prog = p['prog']; X = P[q].copy(); X0 = X.copy(); nl = Nl[q]
            for _ in range(4):
                X -= nl * (prog(X)[0] * 0.9)[:, None]
                X = X0 + np.clip(((X - X0) * nl).sum(1), -.03, .03)[:, None] * nl
            P[q] = X; mat[q] = prog(X)[1]
            g = prog.grad(X, max(0.0008, texel * 0.8), micro); flat = (g * nl).sum(1) < 0.15; g[flat] = nl[flat]
            Nh[q] = g
            for h, out in ((0.005, cv), (0.022, cvb)):
                s = np.zeros(len(q), np.float32); d0 = prog(X)[0]
                for ax in range(3):
                    e = np.zeros(3); e[ax] = h; s += prog(X + e)[0] + prog(X - e)[0] - 2 * d0
                out[q] = np.clip(s / h, -2, 2)
        ao = np.ones(n, np.float32)
        if allp is not None:
            from scipy.ndimage import uniform_filter
            pick = (ys % 3 == 0) & (xs % 3 == 0); sel = np.nonzero(pick)[0]    # shaded sparsely, then spread within each chart
            rs = np.random.RandomState(7); dirs = rs.normal(size=(14 if FAST else 22, 3)); dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
            a = ao_points(P[sel], Nh[sel].astype(float), allp.ops, allp.par, allp.aux, dirs, self.ao_dist, 6)
            A = np.zeros((res, res), np.float32); K = np.zeros((res, res), np.float32); A[ys[sel], xs[sel]] = a; K[ys[sel], xs[sel]] = 1
            num = uniform_filter(A, 5); den = uniform_filter(K, 5); num2 = uniform_filter(num, 3); den2 = uniform_filter(den, 3)
            far = den2[ys, xs] < 1e-4; ao = np.where(far, 0, num2[ys, xs] / np.maximum(den2[ys, xs], 1e-6)).astype(np.float32)
            if far.any(): q = np.nonzero(far)[0]; ao[q] = ao_points(P[q], Nh[q].astype(float), allp.ops, allp.par, allp.aux, dirs, self.ao_dist, 6)
        log(f'  {self.name}: {n} texels surfaced ({texel * 1000:.2f} mm each) {time.time() - t0:.0f}s')

        # ---- paint
        col = np.zeros((n, 3), np.float32); rgh = np.full(n, .8, np.float32); met = np.zeros(n, np.float32); emi = np.zeros((n, 3), np.float32); alp = np.ones(n, np.float32)
        hgt = np.zeros(n, np.float32)
        for mi, m in enumerate(self.mats):
            q = np.nonzero(mat == mi)[0]
            if not len(q): continue
            c = Ctx(); c.P, c.N, c.Nl, c.ao, c.cv, c.cvb, c.su, c.sv = P[q], Nh[q], Nl[q], ao[q], cv[q], cvb[q], su[q, 0], su[q, 1]
            c.h = np.clip(c.P[:, 1] / self.H, 0, 1); c.up = Nh[q, 1]; c.model = self; c.texel = texel
            r = m.paint(c)
            col[q] = r['col']; rgh[q] = r.get('rough', .8); met[q] = r.get('metal', 0); emi[q] = r.get('emis', 0); alp[q] = r.get('alpha', 1)
            if 'height' in r: hgt[q] = r['height']
        sh = np.isin(pid, [i for i, p in enumerate(parts) if p['sheet'] is not None])
        if sh.any():                                     # cloth relief: bump from the painted height, along the sheet
            H = np.zeros((res, res), np.float32); H[ys, xs] = np.where(sh, hgt, 0); M = np.zeros((res, res), bool); M[ys, xs] = sh
            H = dilate(H[..., None], M, 2)[..., 0]
            gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1))[ys, xs] / (2 * texel); gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0))[ys, xs] / (2 * texel)
            q = np.nonzero(sh)[0]
            Nh[q] = Nl[q] - Tl[q] * gx[q, None] - Bl[q] * gy[q, None]
        if self.finish:
            c = Ctx(); c.P, c.N, c.Nl, c.ao, c.cv, c.cvb, c.mat = P, Nh, Nl, ao, cv, cvb, mat; c.h = np.clip(P[:, 1] / self.H, 0, 1); c.up = Nh[:, 1]
            c.col, c.rough, c.metal, c.emis = col, rgh, met, emi; self.finish(c); col, rgh, met, emi = c.col, c.rough, c.metal, c.emis
        Nh /= np.linalg.norm(Nh, axis=1, keepdims=True) + 1e-12
        TBN = np.stack([Tl, Bl, Nl], -1); det = np.linalg.det(TBN); bad = np.abs(det) < 1e-3; TBN[bad] = np.eye(3)
        nm = np.linalg.solve(TBN, Nh[..., None])[..., 0]; nm[bad] = (0, 0, 1); nm /= np.linalg.norm(nm, axis=1, keepdims=True) + 1e-12
        nm[:, 2] = np.maximum(nm[:, 2], 0.05)
        mask = tri >= 0

        def img(a, nd, fill=0):
            A = np.zeros((res, res, nd), np.float32) + fill; A[ys, xs] = a
            return (np.clip(dilate(A, mask, 8), 0, 1) * 255 + .5).astype(np.uint8)
        tex = {}
        hasA = alp.min() < .5
        A = img(col, 3)
        if hasA: A = np.dstack([A, img(alp[:, None], 1, 1)])
        tex['base'] = (Image.fromarray(A), 90)
        tex['normal'] = (Image.fromarray(img(nm * .5 + .5, 3)), 92)
        tex['orm'] = (Image.fromarray(img(np.stack([ao, rgh, met], 1), 3)), 88)
        if emi.max() > .02:
            e = Image.fromarray(img(emi, 3)); tex['emissive'] = (e.resize((max(256, res // 2),) * 2, Image.LANCZOS), 88)
        self._export(V, N, T, UV, F, W, REG, tex, hasA)
        log(f'{self.name} done in {time.time() - t0:.0f}s')

    def _sheet(self, s):
        g = s['pts']; nu, nv, _ = g.shape
        du = np.gradient(g, axis=0) if not s['closed'] else (np.roll(g, -1, 0) - np.roll(g, 1, 0)) / 2
        dv = np.gradient(g, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-12
        if s['flip']: n = -n
        u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv), indexing='ij'); suv = np.stack([u, v], -1).reshape(-1, 2)
        W = np.zeros((nu * nv, len(self.bn)))
        for i, (a, b) in enumerate(suv):
            for k, w in s['weights'](a, b).items(): W[i, self.bn.index(k)] += w
        W /= W.sum(1, keepdims=True)
        i, j = np.meshgrid(np.arange(nu - 1), np.arange(nv - 1), indexing='ij'); a = (i * nv + j).ravel()
        f = np.concatenate([np.stack([a, a + nv, a + nv + 1], 1), np.stack([a, a + nv + 1, a + 1], 1)])
        out = []
        for side, sc in ((1, s['scale']), (-1, s['scale'] * s['back'])):
            if sc == 0: continue
            P = (g + n * side * s['thick'] / 2).reshape(-1, 3); nn = (n * side).reshape(-1, 3)
            ff = f if (np.einsum('ij,ij->i', tri_normals(P, f), nn[f[:, 0]]).mean() > 0) else f[:, ::-1]
            out.append(dict(name=s['name'], v=P, f=ff, n=nn, w=W, scale=sc, prog=None, sheet=suv, mat=s['mat'], region=s['region'], slot=s['slot']))
        return out

    @staticmethod
    def _tangents(V, N, UV, F):
        e1, e2 = V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]; d1, d2 = UV[F[:, 1]] - UV[F[:, 0]], UV[F[:, 2]] - UV[F[:, 0]]
        r = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; r = np.where(np.abs(r) < 1e-14, 1e-14, r)
        t = (e1 * d2[:, 1:] - e2 * d1[:, 1:]) / r[:, None]; b = (e2 * d1[:, :1] - e1 * d2[:, :1]) / r[:, None]
        ar = np.abs(r)[:, None]; t *= ar; b *= ar
        T = np.zeros_like(V); B = np.zeros_like(V)
        for k in range(3): np.add.at(T, F[:, k], t); np.add.at(B, F[:, k], b)
        T -= N * (T * N).sum(1, keepdims=True); l = np.linalg.norm(T, axis=1, keepdims=True)
        alt = np.cross(N, [0.3, 0.8, 0.5]); T = np.where(l > 1e-12, T / (l + 1e-20), alt / (np.linalg.norm(alt, axis=1, keepdims=True) + 1e-9))
        h = np.where((np.cross(N, T) * B).sum(1) < 0, -1.0, 1.0)
        return np.column_stack([T, h])

    # ---- glb

    def _export(self, V, N, T, UV, F, W, REG, tex, hasA):
        top = np.argsort(-W, 1)[:, :4]; w4 = np.take_along_axis(W, top, 1); w4 /= w4.sum(1, keepdims=True)
        w8 = np.floor(w4 * 255 + .5).astype(int); w8[:, 0] += 255 - w8.sum(1)
        reg = np.array([REGIONS.index(self._region(b)) for b in self.bn])[top[:, 0]]
        reg = np.where(REG[:, 0] >= 0, REG[:, 0], reg)
        bin_ = bytearray(); views = []; acc = []

        def add(a, ctype, atype, norm=False, target=34962, mm=False, stride=None):
            while len(bin_) % 4: bin_.append(0)
            o = len(bin_); raw = a.tobytes(); bin_.extend(raw)
            v = dict(buffer=0, byteOffset=o, byteLength=len(raw))
            if target: v['target'] = target
            if stride: v['byteStride'] = stride
            views.append(v); A = dict(bufferView=len(views) - 1, componentType=ctype, count=len(a), type=atype)
            if norm: A['normalized'] = True
            if mm: A['min'] = [float(x) for x in a.min(0)]; A['max'] = [float(x) for x in a.max(0)]
            acc.append(A); return len(acc) - 1
        n8 = np.zeros((len(V), 4), np.int8); n8[:, :3] = np.clip(np.round(N * 127), -127, 127)
        t8 = np.zeros((len(V), 4), np.int8); t8[:, :4] = np.clip(np.round(T * 127), -127, 127)
        attr = dict(POSITION=add(V.astype(np.float32), 5126, 'VEC3', mm=True), NORMAL=add(n8, 5120, 'VEC3', True, stride=4), TANGENT=add(t8, 5120, 'VEC4', True),
                    TEXCOORD_0=add(np.clip(np.round(UV * 65535), 0, 65535).astype(np.uint16), 5123, 'VEC2', True))
        rigid = len(self.bn) == 1
        if not rigid:
            attr['JOINTS_0'] = add(top.astype(np.uint8), 5121, 'VEC4'); attr['WEIGHTS_0'] = add(w8.astype(np.uint8), 5121, 'VEC4', True)
            r4 = np.zeros((len(V), 4), np.uint8); r4[:, 0] = reg; attr['_REGION'] = add(r4, 5121, 'SCALAR', stride=4)
            if getattr(self, 'ao', None) is not None: r6 = np.zeros((len(V), 4), np.uint8); r6[:, 0] = np.clip(self.ao * 255, 0, 255); attr['_AO'] = add(r6, 5121, 'SCALAR', True, stride=4)
            if REG[:, 1].any(): r5 = np.zeros((len(V), 4), np.uint8); r5[:, 0] = REG[:, 1]; attr['_SLOT'] = add(r5, 5121, 'SCALAR', stride=4)
        big = len(V) > 65535
        idx = add(F.reshape(-1).astype(np.uint32 if big else np.uint16), 5125 if big else 5123, 'SCALAR', target=34963)
        g = dict(asset=dict(version='2.0', generator='Velscour 2 Forge' + ('*' if OPEN else '')), extensionsUsed=['EXT_texture_webp', 'KHR_mesh_quantization'],
                 extensionsRequired=['EXT_texture_webp', 'KHR_mesh_quantization'], scene=0, scenes=[dict(nodes=[0])], nodes=[], buffers=[], images=[], textures=[],
                 samplers=[dict(magFilter=9729, minFilter=9987, wrapS=10497, wrapT=10497)])
        ti = {}
        for k, (im, qual) in tex.items():
            b = io.BytesIO(); im.save(b, 'WEBP', quality=qual, method=5, exact=True)
            while len(bin_) % 4: bin_.append(0)
            views.append(dict(buffer=0, byteOffset=len(bin_), byteLength=len(b.getvalue()))); bin_.extend(b.getvalue())
            g['images'].append(dict(name=k, mimeType='image/webp', bufferView=len(views) - 1))
            g['textures'].append(dict(sampler=0, extensions=dict(EXT_texture_webp=dict(source=len(g['images']) - 1)))); ti[k] = len(g['textures']) - 1
        M = dict(name=self.name, pbrMetallicRoughness=dict(baseColorTexture=dict(index=ti['base']), metallicRoughnessTexture=dict(index=ti['orm'])),
                 normalTexture=dict(index=ti['normal']), occlusionTexture=dict(index=ti['orm']))
        if 'emissive' in ti: M['emissiveTexture'] = dict(index=ti['emissive']); M['emissiveFactor'] = [1, 1, 1]
        if hasA: M['alphaMode'] = 'MASK'; M['alphaCutoff'] = .5
        g['materials'] = [M]; g['meshes'] = [dict(name=self.name, primitives=[dict(attributes=attr, indices=idx, material=0)])]
        if rigid: g['nodes'] = [dict(name=self.name, mesh=0)]
        else:
            nodes = [dict(name=self.name, children=[1, 2])]; nodes.append(dict(name='mesh', mesh=0, skin=0))
            for b in self.bn:
                B = self.bones[b]; p = B['p']; o = np.array(B['at'], float) - (np.array(self.bones[p]['at'], float) if p else 0)
                nodes.append(dict(name=b, translation=[round(float(x), 6) for x in o]))
            for i, b in enumerate(self.bn):
                p = self.bones[b]['p']
                if p: nodes[2 + self.bn.index(p)].setdefault('children', []).append(2 + i)
            for k, (b, at) in self.points.items():
                nodes[2 + self.bn.index(b)].setdefault('children', []).append(len(nodes))
                nodes.append(dict(name='@' + k, translation=[float(x) for x in np.array(at) - np.array(self.bones[b]['at'])]))
            ibm = np.tile(np.eye(4, dtype=np.float32), (len(self.bn), 1, 1))
            for i, b in enumerate(self.bn): ibm[i, 3, :3] = -np.array(self.bones[b]['at'])
            g['skins'] = [dict(joints=[2 + i for i in range(len(self.bn))], inverseBindMatrices=add(ibm.reshape(len(self.bn), 16), 5126, 'MAT4', target=None), skeleton=2)]
            g['nodes'] = nodes
        g['nodes'][0]['extras'] = dict(height=self.H, regions=REGIONS, **(dict(slots=SLOTS) if REG[:, 1].any() else {}), tris=len(F), **self.extras)
        while len(bin_) % 4: bin_.append(0)
        g['bufferViews'] = views; g['accessors'] = acc; g['buffers'] = [dict(byteLength=len(bin_))]
        js = json.dumps(g, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
        os.makedirs(OUT, exist_ok=True); path = os.path.join(OUT, self.name + '.glb')
        glb.write(path, struct.pack('<5I', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_), len(js), 0x4E4F534A) + js + struct.pack('<II', len(bin_), 0x004E4942) + bytes(bin_))          # packed at once
        log(f'  wrote {os.path.basename(path)} ({os.path.getsize(path) / 1024:.0f} KB, {len(F)} tris, {len(self.bn)} bones)')


SLOTS = ['body', 'head', 'hair', 'torso', 'hands', 'arms', 'thighs', 'feet', 'helm', 'chest', 'shoulders', 'gloves', 'legs', 'boots', 'back', 'tail']          # what a vertex is worn as (heroes)
OPEN = False          # the star behind the maker's name: this skin shows its inside, dark, from both sides (surface.js). For torn cloth, hollow things, anything cut open
REGIONS = ['torso', 'head', 'armL', 'armR', 'legL', 'legR', 'gear', 'extra']


def bones(spec):
    """{'hips': (None, at, to, r, region), ...} -> bone table. `to` may name another bone."""
    out = {}
    for k, (p, a, e, r, reg) in spec.items(): out[k] = dict(p=p, at=a, to=e, r=r, region=reg)
    for k, b in out.items():
        if isinstance(b['to'], str): b['to'] = out[b['to']]['at']
    return out


def mirrored(spec):
    """Every entry named ...L or ...L<n> gets an R twin."""
    out = {}; sw = lambda q: re.sub(r'L(\d*)$', r'R\1', q)
    for k, (p, a, e, r, reg) in spec.items():
        out[k] = (p, a, e, r, reg)
        if re.search(r'L\d*$', k):
            fl = lambda q: sw(q) if isinstance(q, str) else (-q[0], q[1], q[2])
            out[sw(k)] = (sw(p) if p else p, fl(a), fl(e), r, sw(reg) if reg.endswith('L') else reg)
    return out
