"""Homunculus's yard: what he works with and at, in the shapes of the sister game's smithy and the wood, iron and stone of this one.

    . tools/meshy/env.sh; $PY tools/borrow/smithy.py [name ...] [--out DIR]        writes h_smith_kit, h_smith_wheel, h_smith_tub, h_smith_bench, h_smith_rack; then relief.py --add each

The kit is one model whose bones are things, not limbs: hammer, tongs, blade, file, rag, the moving half of the bellows, the grindstone's wheel and Varrow's axe. live/smithy.js puts every bone where the thing is, at rest or in his hand.
At rest in the file they stand side by side, so that the kit can be looked at in the viewer. Every measure comes from src/data/smithy.js (read with node), so that nothing he takes hold of can be anywhere else than where his hand goes.
Shapes are built here from beams, rods, lathes and links, each with its grain along its length; a sharp edge is worn, a corner is dirty, wood has cracks and end grain; the paint is laid from tiles/ like that of every borrowed thing (finish.py)."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
from tools.forge.sdf import noise_points
import intake as I, finish
from bring import raster, spread
Q = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import * as S from './src/data/smithy.js'; const o = {}; for (const k of ['K','FORGE','FIRE','TUB','BENCH','WHEEL','RACK','HAMMER','TONGS','BLADE','FILE','AXE','SHUT']) o[k] = S[k]; console.log(JSON.stringify(o))"], cwd=ROOT))
K, FORGE, FIRE, TUB, BENCH, WHEEL, RACK, HAMMER, TONGS, BLADE, FILE, AXE, SHUT = (Q[k] for k in ('K', 'FORGE', 'FIRE', 'TUB', 'BENCH', 'WHEEL', 'RACK', 'HAMMER', 'TONGS', 'BLADE', 'FILE', 'AXE', 'SHUT'))
A = lambda *v: np.array(v[0] if len(v) == 1 else v, float); unit = lambda v: A(v) / (np.linalg.norm(v) + 1e-12); TAU = 2 * np.pi; step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1)); LUM = np.array([.30, .59, .11])

# lightness, colour, roughness, metal, tile, strength of its grain, how much it has cracks along the grain
MATS = dict(oak=(.250, (1.22, .98, .74), .74, 0., 'wood', 1.15, 1.), old=(.285, (1.15, .99, .80), .80, 0., 'wood', 1.0, 1.), ash=(.40, (1.26, .98, .66), .62, 0., 'pale', .8, .5), ebony=(.115, (1.15, .97, .86), .46, 0., 'wood', .8, .4), iron=(.215, (1.03, 1., .97), .52, .72, 'steel', 1., 0.), bright=(.50, (.98, 1., 1.03), .36, .82, 'steel', .5, 0.),
            steel=(.40, (.95, 1., 1.05), .40, .80, 'steel', .6, 0.), dark=(.19, (.80, 1.03, 1.06), .40, .78, 'verdigris', .8, 0.), rime=(.66, (.84, 1.04, 1.10), .28, .60, 'ice', .35, 0.), bronze=(.38, (1.36, .99, .50), .44, .72, 'bronze', .9, 0.), hide=(.215, (1.44, .90, .62), .60, 0., 'leather', .9, 0.), wrap=(.17, (1.5, .86, .64), .62, 0., 'leather', .7, 0.),
            grit=(.40, (1.05, 1., .90), .86, 0., 'stone', .9, 0.), wet=(.30, (1.04, 1., .92), .50, 0., 'stone', .9, 0.), bone=(.52, (1.14, 1., .76), .62, 0., 'bone', .8, 0.), pit=(.03, (1., 1., 1.), .9, 0., 'black', .3, 0.), rope=(.38, (1.22, 1., .68), .90, 0., 'pale', .8, 0.), rag=(.50, (1.10, 1., .82), .92, 0., 'pale', .5, 0.), water=(.085, (.86, 1., 1.10), .08, 0., 'ice', .2, 0.), frost=(.40, (.94, 1.01, 1.10), .66, 0., 'stone', 1.5, 0.), ice=(.62, (.80, 1.04, 1.18), .26, 0., 'ice', .5, 0.), rune=(.20, (.6, 1.2, .8), .5, 0., 'black', .2, 0.))
NM = list(MATS)


class Shop:
    """Faces, each on a piece of something, with the way its grain runs."""
    def __init__(s, seed=3): s.r = np.random.default_rng(seed); s.V, s.G, s.F, s.M, s.B, s.W, s.D, s.H, s.L = [], [], [], [], [], [], [], [], []; s.S = []; s.fixed = {}; s.bone = None; s.edge = .60; s.dens = 1.; s.frame = (np.eye(3), np.zeros(3)); s.lum = 1.; s.crack = 1.
    def at(s, t=(0, 0, 0), R=None):
        s.frame = (np.eye(3) if R is None else A(R), A(t)); return s
    def add(s, V, G, F, mat, w=None, hot=None):
        """One closed or open piece. V points, G grain (along, across, across), w weights to a second bone (0..1)."""
        R, t = s.frame; V = A(V) @ R.T + t; s.V.append(V); s.G.append(A(G) + s.r.uniform(-9, 9, 3) * (1, 1, 0)); s.F.append(np.asarray(F, int)); s.M.append(mat); s.B.append(s.bone); s.W.append(w); s.D.append(s.dens); s.H.append(np.zeros(len(V)) if hot is None else hot); s.L.append(s.lum * s.r.uniform(.88, 1.12)); s.S.append(s.edge); return s
    def loft(s, rings, mat, caps=(1, 1), G=None, inner=False, w=None, endmat=None):
        P = A(rings); n, k = P.shape[:2]; c = P.mean(1); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; 
        if G is None: q = np.linalg.norm(P - c[:, None], axis=2).mean(); a = np.arange(k) / k * TAU * q; G = np.stack([np.repeat(d[:, None], k, 1), np.repeat(a[None], n, 0), np.zeros((n, k))], -1)
        i, j = np.meshgrid(np.arange(n - 1), np.arange(k), indexing='ij'); i, j = i.ravel(), j.ravel(); e = (j + 1) % k; a, b, c_, d_ = i * k + j, i * k + e, (i + 1) * k + e, (i + 1) * k + j; F = np.concatenate([np.column_stack([a, b, c_]), np.column_stack([a, c_, d_])]); v = P.reshape(-1, 3); g = A(G).reshape(-1, 3)
        fn = np.cross(v[F[:, 1]] - v[F[:, 0]], v[F[:, 2]] - v[F[:, 0]]); out = v[F].mean(1) - np.concatenate([(c[i] + c[i + 1]) / 2] * 2); flip = ((fn * out).sum() < 0) != inner
        if flip: F = F[:, ::-1]
        s.add(v, g, F, mat, None if w is None else A(w).reshape(-1))
        for e_, ring, gg in ((0, P[0], A(G)[0]), (1, P[-1], A(G)[-1])):
            if not caps[e_]: continue
            f = np.array([[0, x, x + 1] for x in range(1, k - 1)]); nn = sum(np.cross(ring[t[1]] - ring[0], ring[t[2]] - ring[0]) for t in f); f = f if nn @ (c[-1] - c[-2] if e_ else c[0] - c[1]) > 0 else f[:, ::-1]
            m0 = ring.mean(0); u = unit(ring[0] - m0); v2 = unit(np.cross(c[-1] - c[0], u)); ew = None if w is None else A(w)[-e_].ravel(); l = s.lum; s.lum *= 1.3 if (endmat or mat) in ('oak', 'old', 'ash') else 1.; s.add(ring, np.column_stack([(ring - m0) @ u, (ring - m0) @ v2, np.zeros(k)]), f, endmat or mat, ew); s.lum = l
        return s
    def beam(s, a, b, w, h=None, mat='oak', up=(0, 1, 0), seg=None, ch=.17, rough=.045, taper=1., caps=(1, 1)):
        """A timber from a to b: chamfered, never quite straight, its ends knocked round."""
        h = h or w; a, b = A(a), A(b); L = np.linalg.norm(b - a); d = (b - a) / L; up = A(up) if abs(unit(up) @ d) < .95 else A(1, 0, 0); x = unit(np.cross(d, up)); y = np.cross(x, d); c = min(w, h) * ch; q = np.array([[-w / 2 + c, -h / 2], [w / 2 - c, -h / 2], [w / 2, -h / 2 + c], [w / 2, h / 2 - c], [w / 2 - c, h / 2], [-w / 2 + c, h / 2], [-w / 2, h / 2 - c], [-w / 2, -h / 2 + c]]); seg = seg or max(1, int(round(L / .42)))
        t = np.r_[0, c * .9 / L, np.linspace(0, 1, seg + 1)[1:-1], 1 - c * .9 / L, 1]; R, G = [], []
        for i, u in enumerate(t):
            e = i in (0, len(t) - 1); k = (1 + (taper - 1) * u); p = q * k * (1 + s.r.normal(0, rough, q.shape) * (0 if mat in ('iron', 'bright', 'bronze') else 1)); p = p * (1 - 1.5 * c / np.array([w, h])) if e else p; o = s.r.normal(0, min(w, h) * rough, 2) if 1 < i < len(t) - 2 else np.zeros(2)
            R.append(a + d * L * u + (p[:, :1] + o[0]) * x + (p[:, 1:] + o[1]) * y); G.append(np.column_stack([np.full(8, L * u), p[:, 0] + p[:, 1] * .0, p[:, 1]]))
        s.edge = .82; s.loft(R, mat, caps, G); s.edge = .60; return s
    def rod(s, P, r, mat, n=8, caps=(1, 1), flat=1., endmat=None, w=None, closed=False):
        """A round thing along points; r one radius or one each. flat: thinner one way."""
        P = A(P); m = len(P); r = np.broadcast_to(A(r) if np.ndim(r) else np.full(m, r), (m,)); T = np.gradient(P, axis=0) if not closed else np.roll(P, -1, 0) - np.roll(P, 1, 0); T = T / np.linalg.norm(T, axis=1, keepdims=True); u = unit(np.cross(T[0], (0, 1, 0) if abs(T[0][1]) < .9 else (1, 0, 0))); R = []
        for i in range(m): u = unit(u - T[i] * (u @ T[i])); v = np.cross(T[i], u); a = (np.arange(n) + .5) / n * TAU; R.append(P[i] + r[i] * (np.cos(a)[:, None] * u + np.sin(a)[:, None] * v * flat))
        if closed: R.append(R[0])
        return s.loft(R, mat, (0, 0) if closed else caps, endmat=endmat, w=w)
    def lathe(s, prof, mat, n=20, c=(0, 0, 0), axis=1, wob=0., inner=False, caps=(0, 0), arc=0.):
        """[(radius, height)] turned round an axis through c."""
        R = []; ax = [(axis + 1) % 3, axis, (axis + 2) % 3]; k = 1 + wob * np.sin(np.arange(n) * 2.4)
        for r, y in prof: a = np.arange(n) / n * TAU + arc; p = np.zeros((n, 3)); p[:, ax[0]] = np.cos(a) * r * k; p[:, ax[1]] = y; p[:, ax[2]] = np.sin(a) * r * k; R.append(p + A(c))
        P = A(R); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A(prof), axis=0), axis=1))]; G = np.stack([np.repeat(L[:, None], n, 1), np.repeat((np.arange(n) / n * TAU * max(q[0] for q in prof))[None], len(prof), 0), np.zeros((len(prof), n))], -1); i, j = np.meshgrid(np.arange(len(prof) - 1), np.arange(n), indexing='ij'); i, j = i.ravel(), j.ravel(); e = (j + 1) % n; a, b, c_, d_ = i * n + j, i * n + e, (i + 1) * n + e, (i + 1) * n + j
        F = np.concatenate([np.column_stack([a, d_, c_]), np.column_stack([a, c_, b])]); v = P.reshape(-1, 3); fa = np.cross(v[F[:, 1]] - v[F[:, 0]], v[F[:, 2]] - v[F[:, 0]]); F = F[np.linalg.norm(fa, axis=1) > 1e-12]; vol = (v[F[:, 0]] * np.cross(v[F[:, 1]], v[F[:, 2]])).sum(); F = F[:, ::-1] if (vol < 0) != inner else F; return s.add(v, G.reshape(-1, 3), F, mat)
    def disc(s, r, y, mat, n=16, c=(0, 0, 0), up=1, wob=0.): a = np.arange(n) / n * TAU; k = r * (1 + wob * np.sin(a * 3 + 1) + wob * np.cos(a * 5)); p = np.column_stack([np.cos(a) * k, np.full(n, y), np.sin(a) * k]) + A(c); v = np.vstack([p, A(c) + (0, y, 0)]); f = np.array([[n, (i + 1) % n, i] if up > 0 else [n, i, (i + 1) % n] for i in range(n)]); return s.add(v, v[:, [0, 2, 1]], f, mat)
    def ball(s, c, r, mat, sq=(1, 1, 1), n=8, m=5, half=False):
        a = np.linspace(.12, np.pi * (.5 if half else 1) - (0 if half else .12), m); return s.loft([[A(c) + A(np.sin(t) * np.cos(u) * sq[0], np.cos(t) * sq[1], np.sin(t) * np.sin(u) * sq[2]) * r for u in np.arange(n) / n * TAU] for t in a], mat)
    def nail(s, c, d, r=.011, mat='iron'): d = unit(d); return s.rod([A(c) - d * .004, A(c) + d * r * .5, A(c) + d * r * .8], [r, r * .85, r * .35], mat, 6, (0, 1))
    def strap(s, a, b, w, h, at, wide=.05, thick=.008, up=(0, 1, 0), nails=1):
        """An iron band round a timber, at metres from a."""
        a, b = A(a), A(b); d = unit(b - a); m = a + d * at; s.beam(m - d * wide / 2, m + d * wide / 2, w + thick * 2, h + thick * 2, 'iron', up, 1, .12, 0.); u = A(up) if abs(unit(up) @ d) < .95 else A(1, 0, 0); x = unit(np.cross(d, u)); y = np.cross(x, d)
        if nails: [s.nail(m + q * (e * (z / 2 + thick)), q * e) for q, z in ((x, w), (y, h)) for e in (1, -1)]
        return s
    def chain(s, a, b, mat='iron', link=.07, r=.008, n=6, k=4, sag=0.):
        a, b = A(a), A(b); L = np.linalg.norm(b - a) + sag; m = max(1, int(round(L / (link * .72)))); q = [a + (b - a) * t - A(0, 1, 0) * sag * 4 * t * (1 - t) for t in np.linspace(0, 1, m + 1)]
        for i in range(m):
            c = (q[i] + q[i + 1]) / 2; d = unit(q[i + 1] - q[i]); x = unit(np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0))); y = np.cross(d, x); side = x if i % 2 else y; h = link / 2 - r; wd = link * .30; t = np.arange(n) / n * TAU; s.rod([c + d * h * np.clip(np.cos(u) * 1.25, -1, 1) + side * wd * np.sin(u) for u in t], r, mat, k, closed=True)
        return s
    def shape(s, out, y0, y1, mat, ch=.006, R=None, up=1):
        """A flat piece cut from a board: outline [(x, z)] going round, from y0 to y1, its edges broken."""
        o = A(out); c = o.mean(0); k = lambda f: c + (o - c) * f; f = 1 - ch * 2.2 / np.ptp(o, 0).min() * 2; rows = [(k(f), y0), (o, y0 + ch), (o, y1 - ch), (k(f), y1)]; P = [np.column_stack([q[:, 0], np.full(len(q), y), q[:, 1]]) for q, y in rows]; G = [np.column_stack([p[:, 2], p[:, 0], p[:, 1]]) for p in P]; s.edge = .82; s.loft(P, mat, (1, 1), G); s.edge = .60; return s

    def strip(s, P, mat, face, hot=None):
        """A ribbon between two lines, (n, 2, 3), looking towards face."""
        P = A(P); n = len(P); v = P.reshape(-1, 3); i = np.arange(n - 1) * 2; F = np.concatenate([np.column_stack([i, i + 1, i + 3]), np.column_stack([i, i + 3, i + 2])]); fn = np.cross(v[F[:, 1]] - v[F[:, 0]], v[F[:, 2]] - v[F[:, 0]]); F = F[:, ::-1] if (fn @ A(face)).sum() < 0 else F; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, 0], axis=0), axis=1))]; w = np.linalg.norm(P[:, 1] - P[:, 0], axis=1); return s.add(v, np.stack([np.column_stack([L, 0 * w, 0 * w]), np.column_stack([L, w, 0 * w])], 1).reshape(-1, 3), F, mat, None, None if hot is None else A(hot).reshape(-1))
    def pleat(s, P, G, W):
        """The bellows' leather: rows from the still board (weight 0) to the moving one (1). Stored lying flat, as both boards see it when they are shut; lifted for its normals and its paint."""
        P, G = A(P), A(G); n, m = P.shape[:2]; up = P.copy(); up[:, :, 1] = A(W)[:, None] * P[:, :, 2] * .19; s.bone = ('base', 'board'); s.at(); s.loft(up, 'hide', (0, 0), G, w=np.repeat(A(W)[:, None], m, 1)); s.fixed[len(s.V) - 1] = P.reshape(-1, 3)

    # ---- from shapes to a model
    def done(s, name, S=512, spread_at=None, height=1., lods=(.5, .2), bones=None, groups=None):
        n = np.cumsum([0] + [len(v) for v in s.V]); V = np.vstack(s.V) * K; G = np.vstack(s.G) * K; F = np.vstack([f + n[i] for i, f in enumerate(s.F)]); pi = np.repeat(np.arange(len(s.V)), np.diff(n)); hot = np.concatenate(s.H); dens = np.array(s.D)[pi]; fp = pi[F[:, 0]]
        area = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); a = np.linalg.norm(area, axis=1); ok = a > 1e-11; F, area, a, fp = F[ok], area[ok], a[ok], fp[ok]; fn = area / a[:, None]
        _, w = np.unique(np.column_stack([np.round(V * 2e4).astype(np.int64), pi]), axis=0, return_inverse=True); w = w.reshape(-1); sh = np.array(s.S); cn = finish.creased(np.zeros((w.max() + 1, 3)), w[F], fn, a, np.cos(np.radians(40.))); c2 = finish.creased(np.zeros((w.max() + 1, 3)), w[F], fn, a, np.cos(np.radians(56.))); cn[sh[fp] < .7] = c2[sh[fp] < .7]          # every piece smooth in itself, sharp where it is sharp
        # its sharp edges, as points: outer ones are worn, inner ones are dirty
        E = {}; [E.setdefault((min(p, q), max(p, q)), []).append(i) for i, t in enumerate(w[F]) for p, q in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0]))]; W0 = np.zeros((w.max() + 1, 3)); W0[w] = V; pts = []
        for (p, q), f in E.items():
            if len(f) == 2 and fn[f[0]] @ fn[f[1]] < sh[fp[f[0]]] and (V[F[f[1]]].mean(0) - V[F[f[0]]].mean(0)) @ fn[f[0]] < 0: m = max(2, int(np.linalg.norm(W0[q] - W0[p]) / .004)); pts.append(np.column_stack([W0[p] + (W0[q] - W0[p]) * np.linspace(0, 1, m)[:, None], np.full(m, fp[f[0]] * 40.)]))
        k = np.column_stack([F.reshape(-1), np.round(cn.reshape(-1, 3) * 60).astype(int)]); _, i0, b = np.unique(k, axis=0, return_index=True, return_inverse=True); v0 = F.reshape(-1)[i0]; N = cn.reshape(-1, 3)[i0]; f2 = b.reshape(-1, 3)
        import xatlas
        at = xatlas.Atlas(); at.add_mesh(((V[v0] + pi[v0][:, None] * (3., 0, 0)) * dens[v0][:, None]).astype(np.float32), f2.astype(np.uint32), N.astype(np.float32)); co = xatlas.ChartOptions(); co.max_iterations = 2; co.normal_deviation_weight = 1.6; co.max_cost = 3.; po = xatlas.PackOptions(); po.resolution = S; po.padding = 3; po.bilinear = True; at.generate(co, po)
        if at.atlas_count > 1: po.resolution = S; po.texels_per_unit = at.texels_per_unit * .82; at.generate(co, po)
        while at.atlas_count > 1 or max(at.width, at.height) > S: po.texels_per_unit = (po.texels_per_unit or at.texels_per_unit) * .94; at.generate(co, po)
        vm, fi, uv = at[0]; o = v0[vm]; uv = uv * np.array([at.width, at.height]) / S; Vn, Nn, Gn, Pn, Hn, Fn = V[o], N[vm], G[o], pi[o], hot[o], fi.astype(np.int64)
        grp = (lambda b: b) if groups is None else (lambda b: groups.get(b, b)); gi = [grp(s.B[p]) for p in range(len(s.V))]; ao = np.ones(len(Vn))
        for g in dict.fromkeys(gi): m = np.isin(Pn, [p for p in range(len(gi)) if gi[p] == g]); mf = m[Fn].all(1); mp = np.full(len(Vn), -1); mp[m] = np.arange(m.sum()); size = np.ptp(Vn[m], 0).max(); ao[m] = np.minimum(I.ambient(Vn[m], Nn[m], mp[Fn[mf]], min(1., size * .8)), I.ambient(Vn[m], Nn[m], mp[Fn[mf]], min(.45, size * .5)) * .5 + .5)
        tex = s.paint(Vn, Nn, Gn, uv, Fn, Pn, Hn, ao, np.vstack(pts) if pts else None, S * 2); Tn = FG.Model._tangents(Vn, Nn, uv, Fn); FL, L = I.lods(Vn, Fn, lods); base = {b: A(p) * K for b, p in (spread_at or {None: (0, 0, 0)}).items()}; order = bones or [name]
        if spread_at:
            W = np.zeros((len(Vn), len(order)))
            ww = [None if q is None else A(q) for q in s.W]
            for p in range(len(s.V)):
                m = np.where(Pn == p)[0]; two = isinstance(s.B[p], tuple); b0 = s.B[p][0] if two else s.B[p]
                if two: u = ww[p][o[m] - n[p]]; W[m, order.index(s.B[p][0])] = 1 - u; W[m, order.index(s.B[p][1])] = u
                else: W[m, order.index(b0)] = 1
                if p in s.fixed: Vn[m] = s.fixed[p][o[m] - n[p]] * K
                Vn[m] += base[b0]
            M = FG.Model(name, FG.bones({b: (None if b == order[0] else order[0], tuple(base[b]), tuple(base[b]), .1, 'gear') for b in order}), 1024, height=height * K)
        else: W = np.ones((len(Vn), 1)); M = FG.Model(name, FG.bones({name: (None, (0, 0, 0), (0, 0, 0), .1, 'gear')}), 1024, height=height * K)
        if len(L) and L[0][1] // 3 != len(Fn): raise SystemExit('levels')
        M.extras.update(lods=L); R = np.full((len(Vn), 2), -1); R[:, 1] = 0; M._export(Vn, Nn, Tn, uv, FL, W, R, tex, False); print('  ', len(Fn), 'triangles near,', [q[1] // 3 for q in L], 'sheet', S)

    def paint(s, V, N, G, uv, F, part, hot, ao, pts, S):
        r, m = raster(uv, F, np.column_stack([V, N, G, part, ao, hot]).astype(float), S); idx = np.where(m); P, Nl, g, pr, a, h = r[idx][:, :3], r[idx][:, 3:6], r[idx][:, 6:9], np.round(r[idx][:, 9]).astype(int), r[idx][:, 10], r[idx][:, 11]; mi = np.array([NM.index(x) for x in s.M])[pr]; T = np.array([MATS[x][:1] + MATS[x][2:4] + MATS[x][5:7] for x in NM], float)[mi]; col = np.array([A(MATS[x][1]) / (A(MATS[x][1]) @ LUM) for x in NM])[mi]; n = len(P); lum, off = np.array(s.L)[pr], (pr * 7.31) % 5
        ny = lambda q, f, sd=0, o=3: noise_points(np.ascontiguousarray(q), 0, float(f), float(sd), o); gr, tc = np.zeros(n), np.ones((n, 3)); flat = np.abs(g[:, 2]) * 0; across = g[:, 1] + g[:, 2]
        for x in dict.fromkeys(s.M): q = mi == NM.index(x); t = finish.tile(MATS[x][4]); c = finish.look_up(t, (across[q] + off[q]) / .30, (g[q, 0] + off[q] * .7) / .34); gr[q] = c[:, 0]; tc[q] = c[:, 1:]
        long = np.column_stack([g[:, 0] * 1.5, across * 46, off * 3]); fine = np.column_stack([g[:, 0] * 3.4, across * 120, off * 3]); wood = T[:, 4]; streak = ny(long, 1., 2, 4) * 2.0; hair = ny(fine, 1., 5, 2) * 1.6; crack = step(np.abs(ny(np.column_stack([g[:, 0] * 1.1, across * 24, off]), 1., 9, 2)), .050, .0) * step(ny(np.column_stack([g[:, 0] * 2.5, across * 4, off]), 1., 11, 2), -.05, .25) * wood
        d = cKDTree(pts).query(np.column_stack([P, pr * 40.]), k=1, distance_upper_bound=.05)[0] if pts is not None else np.full(n, 9.); d = np.minimum(d, 9.); big, blot = ny(P, 6, 3) * 2, ny(P, 38, 5) * 2; size = np.array([min(.0075, max(.0026, .07 * np.sort(np.ptp(v, 0))[1])) for v in s.V])[pr] * K; wear = step(1 - d / (size * (1.25 + blot * .55)), .0, .8)
        metal = T[:, 2] > .3; dirt = np.clip((1 - a) * 1.15 + big * .18, 0, 1); L = np.log(T[:, 0] * lum) + gr * .20 * T[:, 3] * (1 - .35 * wood) + (streak * .44 + hair * .22) * wood + big * .13 + blot * .06 - crack * 1.0 - dirt * 1.0 + wear * np.where(metal, .85, .58) * np.where(mi == NM.index('water'), 0, 1); Lx = np.exp(L); Lx = np.where(Lx > .62, .62 + (Lx - .62) * .35, Lx)
        c = col * (1 + (tc - 1) * .35); c = c * (1 - wear[:, None] * .35) + wear[:, None] * .35 * (1 + (c - 1) * .5); c = c * Lx[:, None]; rough, met = T[:, 1] + gr * -.02 * T[:, 3] + dirt * .10 - wear * np.where(metal, .12, .03) + crack * .1, T[:, 2] * (1 - .6 * dirt); rust = step(big * .8 + ny(P, 21, 9) * 1.5 + dirt * .8, .50, 1.05) * metal * np.isin(mi, [NM.index('iron')]) * .75; c = c * (1 - rust[:, None] * .7) + np.array([.23, .105, .046]) * (.7 + .3 * np.clip(gr, -1, 1.5))[:, None] * rust[:, None] * .7; rough += rust * .22; met *= 1 - .8 * rust
        # the axe's blades go from dark steel to an edge like ice; hot: how far out along that way
        bl = mi == NM.index('dark'); k = np.clip(h, 0, 1)[:, None] * bl[:, None]; ice = np.array([.50, .68, .74]) * np.exp(gr * .10 + blot * .10 + hair * .08)[:, None]; c = c * (1 - k) + ice * k; rough = rough * (1 - k[:, 0]) + .24 * k[:, 0]
        im = lambda v, k_: (lambda z: (z.__setitem__(idx, v), spread(z, m))[1])(np.zeros((S, S, k_), np.float32)); hg = np.zeros((S, S), np.float32); hg[idx] = (gr * .42 * T[:, 3] + (streak * .75 + hair * .35) * wood - crack * 2.6 + rust * .4 * blot) * np.where(mi == NM.index('water'), .15, 1); hg = nd.gaussian_filter(spread(hg, m), .8); gx, gy = np.gradient(hg, axis=1), np.gradient(hg, axis=0); z = np.dstack([-gx * .8, -gy * .8, np.ones((S, S))]); z /= np.linalg.norm(z, axis=-1, keepdims=True)
        out = dict(base=im(np.clip(c, 0, 1), 3), orm=im(np.column_stack([np.clip(.35 + .65 * a, 0, 1), np.clip(rough, .08, .96), np.clip(met, 0, 1)]), 3), normal=z * .5 + .5); e = (mi == NM.index('rune'))
        if e.any(): z = np.zeros((S, S, 3), np.float32); z[idx] = np.where(e[:, None], A(.30, 1., .58), 0.) * (.75 + .25 * np.clip(blot, -1, 1))[:, None]; out['emissive'] = z              # never carried into the gaps: it would shine on a neighbour's rim
        I8 = lambda q, w, f: Image.fromarray((np.clip(q, 0, 1) * 255 + .5).astype(np.uint8)).resize((w, w), f); h = S // 2; R = dict(base=(I8(out['base'], h, Image.LANCZOS), 86), orm=(I8(out['orm'], max(256, h // 2), Image.BOX), 80), normal=(I8(out['normal'], h, Image.BICUBIC), 84))
        if 'emissive' in out: R['emissive'] = (I8(out['emissive'], h, Image.BOX), 86)
        return R


# ------------------------------------------------------------------------------------------- what he works with
def hammer(s):
    H = HAMMER; r = H['handle']; ys = (H['butt'], H['butt'] + .012, H['butt'] + .05, 0, H['head'] - H['eye'], H['top'] - .006, H['top']); ks = (1.0, 1.22, 1.14, 1.02, .86, .84, .70); s.loft([[A(np.sin(a) * r * k * .84, y, np.cos(a) * r * k * 1.16) for a in (np.arange(10) + .5) / 10 * TAU] for y, k in zip(ys, ks)], 'ash')
    c, e, y = H['cheek'], H['eye'], H['head']; sq = lambda z, x, h, q=.22: [A(a * x, y + b * h, z) for a, b in ((-1 + q, -1), (1 - q, -1), (1, -1 + q), (1, 1 - q), (1 - q, 1), (-1 + q, 1), (-1, 1 - q), (-1, -1 + q))]
    s.loft([sq(-.030, c * 1.08, e * 1.08), sq(-.022, c * 1.12, e * 1.14), sq(.022, c * 1.12, e * 1.14), sq(.030, c * .98, e * .98), sq(.040, c * .98, e * .98), sq(H['face'] - .014, c * 1.14, e * 1.14), sq(H['face'] - .004, c * 1.16, e * 1.16)], 'iron', (0, 0)); s.loft([sq(H['face'] - .004, c * 1.16, e * 1.16), sq(H['face'], c * 1.02, e * 1.02)], 'bright', (0, 1)); s.loft([sq(H['peen'], c * 1.0, .0065, .1), sq(H['peen'] + .01, c * 1.02, .010, .1), sq(-.030, c * 1.08, e * 1.08)], 'iron', (1, 0)); s.beam((0, y + e * 1.0, -.012), (0, y + e * 1.0 + .006, .012), .006, .012, 'bright', seg=1)

def tongs(s):
    T = TONGS
    for q in (-1, 1):
        s.rod([(q * .019, T['butt'], 0), (q * .0185, T['butt'] + .10, .001 * q), (q * .017, .08, 0), (q * .016, T['rivet'] - .07, 0), (-q * .003, T['rivet'], q * .004), (-q * .016, T['rivet'] + .035, 0)], (.0074, .0072, .0070, .0082, .0105, .0085), 'iron', 6)
        s.beam((-q * .0165, T['rivet'] + .025, 0), (-q * .0145, T['jaws'], 0), .010, .026, 'iron', (0, 0, 1), 1, .25, 0.)
    s.rod([(0, T['rivet'] - .004, -.018), (0, T['rivet'] - .004, .018)], .010, 'bright', 8); b = T['bar']; s.loft([[A(x * b * k, y, z * b * k) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for y, k in ((T['iron'], 1), (T['jaws'] + .07, 1))], 'iron', (1, 1))

def blade(s):
    B = BLADE; t = B['thick']; s.beam((0, B['butt'], 0), (0, B['heel'] + .01, 0), .009, .016, 'iron', (0, 0, 1), 2, .2, 0.); s.rod([(0, B['butt'] - .002, 0), (0, B['butt'] + .008, 0)], .0085, 'iron', 6); ys = (B['heel'], B['heel'] + .025, B['tip'] - .15, B['tip'] - .06, B['tip']); ks = (.72, 1, .96, .72, .05)
    for q in (1, -1): pr = lambda k: [(0, B['back'] * k), (q * t * k, B['back'] * k * .96), (q * t * .72 * k, .004 * k), (q * t * .85 * k, .014 * k), (0, B['edge'] * k)]; P = A([[(x, y, z) for x, z in pr(k)] for y, k in zip(ys, ks)]); [s.strip(P[:, i:i + 2], 'steel' if i < 3 else 'bright', A(q, 0, .4 * (i == 3))) for i in range(4)]
    s.loft([[A(x, B['heel'], z) for x, z in ((-t * .7, B['back'] * .72), (t * .7, B['back'] * .72), (0, B['edge'] * .72))], [A(x, B['heel'] - .004, z) for x, z in ((-t * .5, B['back'] * .6), (t * .5, B['back'] * .6), (0, B['edge'] * .6))]], 'steel', (0, 1))

def file(s):
    F = FILE; s.lathe([(0, F['butt']), (.013, F['butt'] + .004), (.0165, F['butt'] + .03), (.015, F['butt'] + .06), (.0175, F['butt'] + .085), (.0125, F['heel'] - .012)], 'ash', 10); s.lathe([(.0132, F['heel'] - .022), (.0138, F['heel'] - .018), (.0132, F['heel']), (0, F['heel'] + .002)], 'bronze', 10); s.beam((0, F['heel'], 0), (0, F['tip'], 0), .0075, .024, 'steel', (0, 0, 1), 3, .12, 0., .86)

def rag(s):
    r = np.random.default_rng(5); s.ball((0, 0, .01), .046, 'rag', (.82, 1.1, 1.), 9, 5)
    for i in range(3): a = i * 2.1; s.loft([[A(np.cos(a) * .02 + x * w, y, z + d * .008) for x, d in ((-1, 0), (0, 1), (1, 0), (0, -1))] for y, z, w in ((-.02, .03, .018), (-.05, .065, .030), (-.066, .105, .036), (-.088, .13 + .01 * i, .020))], 'rag')

def outline(n=9):
    L, w = FIRE['long'], FIRE['wide'] / 2; p = [(-.062, 0), (-.085, L * .07), (-w * .66, L * .26), (-w * .93, L * .46), (-w, L * .62)]; p += [(-np.cos(a) * w, L * .62 + np.sin(a) * L * .38) for a in np.linspace(0, np.pi, n)[1:-1]]; return p + [(-x, z) for x, z in p[::-1]]

def bellows(s, B):
    """B: from the bellows' own frame (z back from the nose) to his."""
    L = FIRE['long']; O = outline(); th = .030; hinge = A(FIRE['hinge']); R = A([[-1, 0, 0], [0, 1, 0], [0, 0, -1]]); O = A(O); s.bone = 'board'; s.at(); s.shape(O, 0, th, 'oak', .007); [s.beam((-w, th + .012, z), (w, th + .012, z), .055, .026, 'oak', seg=1) for z, w in ((L * .30, .15), (L * .62, .235))]; s.rod([(0, th, L - .085), (0, th + .02, L - .085)], .016, 'iron', 8); s.rod([A(0, th + .036, L - .085) + A(0, np.sin(a), np.cos(a)) * .022 for a in np.arange(10) / 10 * TAU], .0065, 'iron', 5, closed=True)
    for i, (x, z) in enumerate(O):
        if z > .05 and i % 1 == 0: s.nail((x * .93, th, L * .5 + (z - L * .5) * .955), (0, 1, 0), .0085, 'bronze')
    s.at(hinge, R); s.bone = 'yard'; s.shape(O, -.036, 0, 'oak', .007); s.rod([(0, -.012, .10), (0, -.012, .02), (0, -.012, -.06), (0, -.014, -.20), (0, -.016, -.34)], (.060, .062, .046, .032, .030), 'iron', 10); s.rod([(0, -.012, .015), (0, -.012, -.012)], .069, 'iron', 10); s.beam((-.10, .012, .012), (.10, .012, .012), .03, .05, 'hide', seg=1)
    # the leather, in three folds; every row belongs partly to the board that moves
    m = len(O); rows = [(0, .97, 0.), (.17, 1.075, .012), (.34, .985, 0.), (.50, 1.085, .012), (.66, .985, 0.), (.83, 1.075, .012), (1, .97, 0.)]; P, G, W = [], [], []; run = np.r_[0, np.cumsum(np.linalg.norm(np.diff(O, axis=0), axis=1))]
    for u, k, _ in rows: f = np.clip(O[:, 1] / .25, 0, 1); kk = .97 + (k - .97) * f; q = np.column_stack([O[:, 0] * kk, np.zeros(m), L * .5 + (O[:, 1] - L * .5) * (.985 + (kk - .97))]); P.append(q); G.append(np.column_stack([run, np.full(m, u * .16), np.zeros(m)])); W.append(u)
    s.pleat(P, G, W)
    # the trestle, the post and its arm, two cheeks for the pin
    s.at(); s.bone = 'yard'; s.lum = .92; h = hinge
    for z in (.22, L - .14):
        for q in (-1, 1): s.beam(B(q * .235, -h[1], z), B(q * .165, -.075, z), .075, .07, 'oak')
        s.beam(B(-.26, -.075, z), B(.26, -.075, z), .075, .085, 'oak'); s.beam(B(-.215, -.58, z), B(.215, -.58, z), .05, .07, 'oak', seg=1)
    s.beam(B(0, -.58, .16), B(0, -.58, L - .08), .055, .075, 'oak'); pz, py = h[2] - FIRE['pivot'][2], FIRE['pivot'][1] - h[1]; p0, p1 = B(.37, -h[1], pz), B(.37, py + .20, pz); s.beam(p0, p1, .125, .12, 'oak', (0, 0, 1)); s.strap(p0, p1, .125, .12, 1.45, up=(0, 0, 1)); s.strap(p0, p1, .125, .12, .28, up=(0, 0, 1)); a0, a1 = B(.45, py - .10, pz), B(-.13, py - .10, pz); s.beam(a0, a1, .085, .10, 'oak'); s.beam(B(.37, py - .52, pz), B(.08, py - .15, pz), .06, .06, 'oak', seg=1); s.beam(B(.37, -h[1] + .05, pz - .30), B(.37, -h[1] + .05, pz + .30), .10, .09, 'oak'); s.beam(B(.37, -h[1] + .09, pz + .26), B(.37, -h[1] + .46, pz + .05), .055, .055, 'oak', seg=1); s.beam(B(.37, -h[1] + .09, pz - .26), B(.37, -h[1] + .46, pz - .05), .055, .055, 'oak', seg=1)
    for q in (-1, 1): s.beam(B(q * .058, py - .06, pz), B(q * .058, py + .055, pz), .016, .07, 'iron', (0, 0, 1), 1, .2, 0.)
    s.lum = 1.

def pole(s):
    F = FIRE; s.bone = 'lever'; s.at(); s.rod([(0, -.004, -F['pull'] - .07), (.002, 0, -F['pull'] * .5), (-.002, .004, 0), (0, 0, F['link'] * .6), (0, 0, F['link'] + .07)], (.026, .029, .033, .032, .029), 'ash', 9); s.rod([(-.085, 0, 0), (.085, 0, 0)], .014, 'iron', 8)
    for z in (-F['pull'], F['link'], .045, -.045): s.rod([(0, 0, z - .016), (0, 0, z + .016)], .037, 'iron', 9)
    s.rod([(.03, .0, -F['pull']), (-F['reach'] * .5, .002, -F['pull']), (-F['reach'] - .035, 0, -F['pull'])], (.021, .020, .018), 'ash', 8)
    s.bone = 'pull'; h = F['rope']; s.rod([(0, .022, 0), (.018, .008, 0), (0, -.012, 0)], .008, 'rope', 6); s.rod([(0, -.01, 0), (.002, -h * .5, .001), (0, -h + .012, 0)], .0095, 'rope', 7); s.rod([(-.016, .0, 0), (.0, .025, 0), (.016, 0, 0)], .008, 'rope', 6); s.rod([(-.082, -h, 0), (-.045, -h, 0), (0, -h, 0), (.045, -h, 0), (.082, -h, 0)], (.0145, .0165, .0155, .0165, .0145), 'ash', 9); s.rod([(-.012, -h, 0), (.012, -h, 0)], .021, 'rope', 8)
    s.bone = 'link'; drop = F['pivot'][1] - F['hinge'][1] - F['long'] * np.sin(SHUT) - .075; s.chain((0, -.03, 0), (0, -drop, 0), link=.075, r=.0075)

def wheel(s):
    W = WHEEL; r, h = W['r'], W['thick'] / 2; s.lathe([(.035, -h * .96), (r * .55, -h), (r * .93, -h * .98), (r * .985, -h * .84), (r, -h * .4), (r * .992, 0), (r, h * .4), (r * .985, h * .84), (r * .93, h * .98), (r * .55, h), (.035, h * .96)], 'grit', 30, axis=0, wob=.006)
    for q in (-1, 1): s.lathe([(0, q * (h + .030)), (.034, q * (h + .030)), (.040, q * (h + .024)), (.042, q * (h + .012)), (.078, q * (h + .010)), (.082, q * (h + .004)), (.082, q * (h - .012))], 'iron', 12, axis=0); [s.nail((q * (h + .009), np.cos(a) * .062, np.sin(a) * .062), (q, 0, 0), .009) for a in np.arange(4) * TAU / 4 + .4]
    s.rod([(-h - .17, 0, 0), (h + .21, 0, 0)], .019, 'iron', 8); s.beam((h + .185, -.035, 0), (h + .185, .150, 0), .024, .042, 'iron', (0, 0, 1), 1, .2, 0.); s.rod([(h + .17, .130, 0), (h + .255, .130, 0)], .013, 'bright', 8)

RUNES = [[(.2, 0, 1.8, 1.4), (1.8, 1.4, .2, 2.6), (.2, 2.6, 1.8, 4)], [(1, 4, 0, 2.9), (0, 2.9, 1, 1.8), (1, 1.8, 2, 2.9), (2, 2.9, 1, 4), (1, 1.8, 1, 0)], [(0, 0, 2, 0), (2, 0, 0, 4), (0, 4, 2, 4), (2, 4, 0, 0)], [(0, 3.4, 2, 3.4), (2, 3.4, 2, 1), (2, 1, 0, 1), (0, 1, 0, 3.4), (0, 1, 2, 3.4), (1, .4, 1, 0)], [(0, 3.6, 2, 2.8), (0, 2.4, 2, 1.6), (0, 1.2, 2, .4)], [(1, 4, 1, 0), (0, 3, 2, 3), (0, 1, 2, 1), (0, 3, 0, 1), (2, 3, 2, 1)]]          # no letters of any hand

def crescent(s, side, first):
    """One blade, its edge out along +x: thick at the socket with a sunk field for the runes, drawn to nothing at the edge."""
    C, R, a1, a0, N, root = .1, .36, 1.05, -1.25, 18, .055; edge = lambda a: A(C + R * np.cos(a), R * np.sin(a)); inner = lambda u: A(root + .045 * np.sin(u * np.pi), .135 - .27 * u); KS = (0, .16, .24, .60, .68, .90, 1); TH = (.0215, .0205, .0168, .0155, .0165, .0070, 0); HOT = (0, 0, 0, 0, .12, .75, 1)
    for f in (1, -1):
        rib = []
        for u in np.linspace(0, 1, N + 1): e, i = edge(a1 + (a0 - a1) * u), inner(u); thin = .55 + .45 * np.sin(np.pi * np.clip(u, .06, .94)); rib.append([A((i[0] + (e[0] - i[0]) * k) * side, i[1] + (e[1] - i[1]) * k, t * f * (thin if 0 < j < 6 else 1)) for j, (k, t) in enumerate(zip(KS, TH))])
        P = A(rib); [s.strip(P[:, j:j + 2], 'dark', A(0, 0, f), hot=np.repeat([[HOT[j], HOT[j + 1]]], N + 1, 0)) for j in range(6)]
        if f == 1: top, bot = P[0], P[-1]
        else:
            s.strip(np.stack([top, P[0]], 1), 'dark', A(-.4 * side, 1, 0), hot=np.stack([HOT, HOT], 1)); s.strip(np.stack([bot, P[-1]], 1), 'dark', A(-.4 * side, -1, 0), hot=np.stack([HOT, HOT], 1))
    for j, (f, a) in enumerate((f, a) for f in (1, -1) for a in (.56, -.09, -.74)):
        r = R * .565; c = A((C + r * np.cos(a)) * side, r * np.sin(a)); ax = A(np.cos(a) * side, np.sin(a)); ay = A(-np.sin(a) * side, np.cos(a)); sc = .0245
        for x0, y0, x1, y1 in RUNES[(first + j) % 6]: p, q = (c + ax * (x - 1) * sc + ay * (y - 2) * sc for x, y in ((x0, y0), (x1, y1))); d = unit(q - p) * .003; s.beam((*(p - d), f * .0155), (*(q + d), f * .0155), .0095, .0075, 'rune', (0, 0, 1), 1, .2, 0.)

def skull(s, z):
    """A death's head on the socket: brow, cheeks, jaw and teeth, not a ball."""
    R = np.diag([1., 1., z]); t0 = s.frame; s.at(A(0, -AXE['head'] + .006, .040 * z), R if z > 0 else A([[-1, 0, 0], [0, 1, 0], [0, 0, -1]]))
    s.ball((0, .030, .006), .056, 'bone', (.96, 1.02, .70), 12, 7); s.rod([(-.044, .012, .018), (-.026, .024, .038), (0, .017, .043), (.026, .024, .038), (.044, .012, .018)], (.006, .0095, .007, .0095, .006), 'bone', 6)
    for q in (-1, 1): s.ball((q * .0205, .004, .031), .0145, 'pit', (1.05, .95, .55), 8, 4); s.rod([(q * .046, .000, .014), (q * .040, -.013, .030), (q * .020, -.022, .038)], (.007, .0095, .006), 'bone', 6); s.rod([(q * .043, -.012, .004), (q * .037, -.045, .010), (q * .020, -.066, .024)], (.007, .008, .007), 'bone', 6)
    s.rod([(0, .010, .036), (0, -.010, .043)], (.0050, .0085), 'bone', 5); s.ball((0, -.017, .0395), .0075, 'pit', (.9, 1.2, .6), 6, 4); s.beam((-.025, -.036, .030), (.025, -.036, .030), .018, .022, 'bone', seg=1); s.beam((-.021, -.060, .027), (.021, -.060, .027), .016, .020, 'bone', seg=1); s.beam((-.024, -.048, .031), (.024, -.048, .031), .010, .005, 'pit', seg=1)
    for x in np.linspace(-.018, .018, 5): s.beam((x, -.0305, .0395), (x, -.0455, .0405), .0062, .0045, 'bone', (0, 0, 1), 1, .2, 0.); s.beam((x * .9, -.0515, .0365), (x * .9, -.063, .036), .0062, .0045, 'bone', (0, 0, 1), 1, .2, 0.)
    s.frame = t0

def axe(s):
    """Varrow's, out of the first game: double-bitted, two crescents honed to ice, a death's head on each face, a spike over it, bronze collars, ebony under leather, broken chains still on it."""
    X = AXE; top, head, butt = -X['chain'], -X['head'], -X['butt']; s.bone = 'axe'; s.at(); s.chain((0, .01, 0), (0, top - .02, 0), link=.062, r=.0075); y0, y1 = butt + .13, head + .04
    s.rod([(0, y0 + (y1 - y0) * u, 0) for u in np.linspace(0, 1, 6)], (.031, .029, .030, .0275, .027, .026), 'ebony', 10); g0, g1 = y0 + .17, y0 + .66; n = 13
    for i in range(n): y = g0 + (g1 - g0) * i / n; s.rod([(0, y, 0), (.0, y + .010, 0), (.0, y + (g1 - g0) / n * .98, 0)], (.0335, .0375, .0345), 'wrap', 10, (0, 0))
    for y, w in ((y0 + .125, .040), (g1 + .004, .034), (head - .315, .044)): s.lathe([(.028, y), (.043, y + .004), (.046, y + w * .3), (.041, y + w * .5), (.046, y + w * .7), (.043, y + w - .004), (.028, y + w)], 'bronze', 12)
    s.lathe([(.030, y0 + .05), (.039, y0 + .044), (.041, y0 + .010), (.036, y0 - .008), (.024, y0 - .024), (.0155, y0 - .060), (.0008, butt)], 'iron', 8)
    for i in range(4): a = i * np.pi / 2 + np.pi / 4; p = A(np.cos(a), 0, np.sin(a)); s.beam(p * .029 + (0, head - .29, 0), p * .033 + (0, head - .10, 0), .017, .009, 'iron', p, 1, .2, 0.); [s.nail(p * .034 + (0, y, 0), p, .0085, 'bronze') for y in (head - .26, head - .20)]
    s.at((0, head, 0)); sq = lambda y, x, z, q=.25: [A(a * x, y, b * z) for a, b in ((-1 + q, -1), (1 - q, -1), (1, -1 + q), (1, 1 - q), (1 - q, 1), (-1 + q, 1), (-1, 1 - q), (-1, -1 + q))]; s.loft([sq(-.160, .044, .036), sq(-.150, .056, .044), sq(-.05, .060, .047), sq(.05, .060, .047), sq(.150, .056, .044), sq(.160, .044, .036)], 'iron')
    for y in (-.148, .120): s.loft([sq(y, .058, .046), sq(y + .004, .066, .053), sq(y + .024, .066, .053), sq(y + .028, .058, .046)], 'bronze', (0, 0)); [s.nail((x, y + .014, z * .053), (0, 0, z), .008, 'bronze') for x in (-.035, .035) for z in (1, -1)]
    crescent(s, 1, 0); crescent(s, -1, 3); s.lathe([(.036, .155), (.040, .165), (.030, .180), (.026, .20), (.019, .27), (.0125, .345), (.0165, .352), (.0165, .366), (.007, .374)], 'iron', 8); s.at(); skull(s, 1); skull(s, -1); s.at()
    for x, z, n in ((.046, .010, .24), (-.043, -.014, .16)): s.chain((x, head - .30, z), (x * 1.15, head - .30 - n, z * 1.2), link=.045, r=.0055)


# ------------------------------------------------------------------------------------------- and at
def kit():
    s = Shop(7); s.at(); h = A(FIRE['hinge']); B = lambda x, y, z: A(h[0] - x, h[1] + y, h[2] - z)
    for n, f, d in (('hammer', hammer, 2.3), ('tongs', tongs, 1.7), ('blade', blade, 2.2), ('file', file, 2.2), ('rag', rag, 1.5)): s.bone = n; s.dens = d; s.at(); f(s)
    s.dens = 1.; bellows(s, B); s.dens = 1.; pole(s); s.bone = 'wheel'; s.dens = 1.25; s.at(); wheel(s); s.dens = 2.3; axe(s)
    at = dict(yard=(0, 0, 0), base=(-3., .5, 0), board=(-3., .5, 0), hammer=(1.0, .3, 0), tongs=(1.3, .3, 0), blade=(1.6, .3, 0), file=(1.9, .3, 0), rag=(2.2, .3, 0), lever=(0, 2.2, 0), pull=(-1.2, 2., 0), link=(-1.6, 2., 0), wheel=(-1.6, .5, 0), axe=(3.0, 2.2, 0)); s.done('h_smith_kit', 1024, at, 2.4, (.45, .18), bones=list(at), groups={('base', 'board'): 'leather'})

def frame():
    """What the grindstone turns in: two trestles, a trough of water under the stone, a treadle."""
    s = Shop(11); W = WHEEL; ax, s0 = W['axle'], W['thick'] / 2 + .088
    for q in (-1, 1):
        x = q * s0
        for f in (-1, 1): a, b = A(x + q * .03, 0, f * .285), A(x, ax + .045, f * .045); s.beam(a, b, .078, .078, 'oak', (1, 0, 0)); s.strap(a, b, .078, .078, .12, .045, up=(1, 0, 0), nails=0)
        s.beam((x + q * .012, .27, -.24), (x + q * .012, .27, .24), .055, .085, 'oak'); s.beam((x, ax + .055, -.10), (x, ax + .055, .10), .085, .05, 'oak', seg=1); s.beam((x - .024, ax - .045, 0), (x + .024, ax - .045, 0), .13, .06, 'iron', seg=1); s.beam((x - .024, ax + .036, 0), (x + .024, ax + .036, 0), .12, .03, 'iron', seg=1); [s.nail((x + q * .026, ax - .045, z), (q, 0, 0), .011) for z in (-.045, .045)]
    for f in (-1, 1): s.beam((-s0 - .05, .20, f * .205), (s0 + .05, .20, f * .205), .05, .075, 'oak')
    t0, t1 = ax - W['r'] - .11, ax - W['r'] + .075; hx, hz = W['thick'] / 2 + .022, .27; ym = (t0 + t1) / 2
    for q in (-1, 1): s.beam((q * hx, ym, -hz), (q * hx, ym, hz), .022, t1 - t0, 'old', seg=3); s.beam((-hx, ym, q * hz), (hx, ym, q * hz), .024, t1 - t0 + .01, 'old', seg=1); s.beam((-s0, t0 - .03, q * .15), (s0, t0 - .03, q * .15), .05, .05, 'oak', seg=1)
    s.beam((0, t0 + .012, -hz), (0, t0 + .012, hz), hx * 2, .024, 'old'); s.add([(-hx, t1 - .035, -hz), (hx, t1 - .035, -hz), (hx, t1 - .035, hz), (-hx, t1 - .035, hz)], [(-hx, -hz, 0), (hx, -hz, 0), (hx, hz, 0), (-hx, hz, 0)], [(0, 2, 1), (0, 3, 2)], 'water'); [s.strap((0, ym, -hz), (0, ym, hz), hx * 2 + .024, t1 - t0, z, .035, nails=0) for z in ()]
    cx = W['thick'] / 2 + .225; s.beam((cx, .045, .38), (cx - .06, .115, -.36), .13, .030, 'old'); s.beam((cx - .10, .03, .36), (cx + .11, .03, .36), .05, .05, 'oak', seg=1); s.rod([(cx, .10, -.10), (cx + .012, ax - .125, -.012)], .0085, 'iron', 6); s.rod([(cx, .115, -.10), (cx, .07, -.10)], .017, 'iron', 6)
    # a dipper of water hung on the far leg
    c = A(-s0 - .06, .60, .235); s.lathe([(0, -.05), (.040, -.048), (.052, -.02), (.055, .03), (.050, .03), (.046, -.015), (0, -.035)], 'bronze', 10, c); s.rod([c + (0, .02, .05), c + (.01, .12, .055), c + (.02, .20, .02)], (.006, .006, .007), 'iron', 5); s.done('h_smith_wheel', 512, height=1.)

def tub():
    s = Shop(13); T = TUB; r0, r1, h = T['r'] - .025, T['r'] + .018, T['rim']; n = 14; th = .030
    for i in range(n):
        a, da = i / n * TAU, TAU / n * .488; y = h + s.r.uniform(-.012, .018); P, G = [], []; s.lum = s.r.uniform(.82, 1.15)
        for yy, r in ((0, r0), (.012, r0 + .004), (h * .5, (r0 + r1) / 2 + .012), (y - .01, r1), (y, r1 - .004)):
            P.append([A(np.cos(q) * rr, yy, np.sin(q) * rr) for q, rr in ((a - da, r), (a - da * .5, r * 1.006), (a + da * .5, r * 1.006), (a + da, r), (a + da, r - th), (a - da, r - th))]); G.append([A(yy, k * .03, 0) for k in range(6)])
        s.loft(P, 'oak', (0, 1), G)
    s.lum = 1.
    for y, r, w in ((.060, r0 + .021, .044), (h * .52, (r0 + r1) / 2 + .021, .040), (h - .105, r1 + .008, .042)): s.lathe([(r - .010, y), (r, y + .002), (r + .001, y + w - .002), (r - .010, y + w)], 'iron', 28, caps=(0, 0)); s.nail((np.cos(1.1) * r, y + w / 2, np.sin(1.1) * r), (np.cos(1.1), 0, np.sin(1.1)), .013)
    s.disc(r1 - .02, T['water'], 'water', 20); q = r1 - .012; s.rod([(q * .62, T['water'] - .16, -q * .35), (q * .80, h + .02, -q * .52), (q * 1.12, h + .20, -q * .82)], (.013, .014, .013), 'ash', 7); s.rod([(-q * .5, .012, q * 1.35), (-q * .05, .014, q * 1.42)], .012, 'iron', 6)
    # two loose ears for carrying, and a cloth over the rim
    for a in (.0, np.pi): d = A(np.cos(a), 0, np.sin(a)); t = A(-np.sin(a), 0, np.cos(a)); c = d * (r1 + .016) + (0, h - .085, 0); s.rod([c + t * np.cos(u) * .05 + (0, np.sin(u) * .045 - .02, 0) + d * .012 for u in np.arange(12) / 12 * TAU], .0075, 'iron', 5, closed=True)
    s.done('h_smith_tub', 512, height=.8)

def shoe(s, c, r=.066, R=None, tw=0.):
    a = np.linspace(-.42, np.pi + .42, 11); P = [A(c) + A(np.cos(t + tw) * r, np.sin(t + tw) * r * 1.08, 0) for t in a]; s.rod(P, [.008] + [.0125] * 9 + [.008], 'iron', 6, flat=.45)

def bench():
    """The high bench, the tool board standing behind it, and on it all he is not using. +z is towards the house's wall: he stands at -z."""
    s = Shop(17); hx, hz, t = BENCH['hx'], BENCH['hz'], BENCH['top']; o = 0.
    for i in range(3): w = hz * 2 / 3; z = -hz + w * (i + .5); s.beam((-hx - s.r.uniform(0, .02), t - .035, z), (hx + s.r.uniform(0, .02), t - .035, z), w - .006, .070, 'old', seg=6, ch=.10, rough=.018)
    for x in (-1, 1):
        for z in (-1, 1): a, b = A(x * (hx - .12), 0, z * (hz - .05)), A(x * (hx - .14), t - .07, z * (hz - .08)); s.beam(a, b, .105, .105, 'oak', (0, 0, 1)); s.strap(a, b, .105, .105, .80, .05, up=(0, 0, 1), nails=1 if z < 0 else 0)
        s.beam((x * (hx - .13), t - .115, -hz + .03), (x * (hx - .13), t - .115, hz - .03), .07, .09, 'oak', seg=1)
    s.beam((-hx + .12, .27, -hz + .065), (hx - .12, .27, -hz + .065), .055, .085, 'oak'); s.beam((-hx + .12, .27, hz - .065), (hx - .12, .27, hz - .065), .055, .085, 'oak'); [s.beam((-hx + .14, .325, z), (hx - .14, .325, z), .17, .026, 'old') for z in (-.13, .055)]
    # a leg vice at his left hand's end, a swage block, a few bars, a hardy; below, a box of nails and a coil of chain
    v = A(-.86, t, -hz + .02); s.beam(v + (0, -.80, -.05), v + (0, .135, -.045), .075, .055, 'iron', (0, 0, 1), 3, .2, .02); s.beam(v + (0, -.20, .03), v + (0, .135, .03), .085, .060, 'iron', (0, 0, 1), 2, .2, .02); s.beam(v + (-.055, .15, -.040), v + (.055, .15, -.040), .045, .040, 'iron', seg=1); s.beam(v + (-.055, .15, .025), v + (.055, .15, .025), .045, .040, 'iron', seg=1); s.rod([v + (0, .035, -.13), v + (0, .035, .02)], .019, 'bright', 8); s.rod([v + (-.13, .055, -.125), v + (.11, -.015, -.125)], .0085, 'iron', 6); [s.ball(v + p, .015, 'iron', n=6, m=4) for p in ((-.13, .055, -.125), (.11, -.015, -.125))]
    s.beam((-.52, t + .045, .12), (-.30, t + .045, .13), .17, .09, 'iron', seg=2, ch=.10, rough=.02); [s.rod([(-.41 + x, t + .089, .125 + z), (-.41 + x, t + .0925, .125 + z)], r, 'pit', 8) for x, z, r in ((-.06, -.04, .020), (.00, .035, .026), (.065, -.03, .017))]
    for i in range(5): s.beam((.52 + s.r.uniform(-.04, .04), t + .012 + (i % 2) * .004, .02 + i * .042), (1.02 + s.r.uniform(-.05, .03), t + .012, .06 + i * .036), .021, .021, 'iron', seg=2, rough=.03)
    s.lathe([(0, 0), (.05, .002), (.055, .012), (.058, .085), (.050, .090), (.046, .02), (0, .018)], 'iron', 12, (.40, t, .17)); s.beam((.60, .36, -.10), (.60, .54, -.10), .02, .24, 'old', (0, 0, 1), 1); s.beam((.90, .36, -.10), (.90, .54, -.10), .02, .24, 'old', (0, 0, 1), 1); [s.beam((.60, .45, z), (.90, .45, z), .02, .18, 'old', seg=1) for z in (-.21, .01)]; r = np.random.default_rng(3); [s.rod([A(.75 + x, .50 + y, -.10 + z), A(.75 + x + d[0], .50 + y + d[1] * .2, -.10 + z + d[2])], .006, 'iron', 4) for x, y, z, d in ((r.uniform(-.11, .11), r.uniform(-.01, .02), r.uniform(-.07, .07), unit(r.normal(0, 1, 3)) * .06) for _ in range(12))]
    s.lum = .7
    for i in range(3): s.rod([(-.45 + np.cos(a) * (.13 - i * .012), .355 + i * .028, -.04 + np.sin(a) * (.12 - i * .01)) for a in np.arange(12) / 12 * TAU], .013, 'iron', 5, closed=True)
    s.lum = 1.
    # the board behind it, on two posts of its own; pegs, tongs, sledge and hammer, punches, three shoes
    wz = hz + .045
    for x in (-1, 1): a, b = A(x * .92, 0, wz + .03), A(x * .92, 1.86, wz + .03); s.beam(a, b, .085, .075, 'oak', (0, 0, 1)); s.strap(a, b, .085, .075, 1.70, .05, up=(0, 0, 1), nails=0)
    for y, h in ((1.62, .20), (1.41, .19)): s.beam((-1.02, y, wz - .012), (1.02, y, wz - .012), .030, h, 'old', seg=5, ch=.12, rough=.03)
    f = wz - .030; peg = lambda x, y=1.66: s.rod([(x, y, f + .01), (x, y + .02, f - .075)], (.012, .010), 'ash', 6)
    for x, l in ((-.80, .52), (-.60, .44)):
        peg(x); [s.rod([(x + q * .008, 1.70, f - .035), (x + q * .030, 1.62 - l * .5, f - .030), (x + q * .034, 1.64 - l, f - .026)], .0072, 'iron', 6) for q in (-1, 1)]; [s.rod([(x + q * .008, 1.70, f - .035), (x - q * .022, 1.755, f - .035), (x - q * .004, 1.80, f - .035)], .0082, 'iron', 6) for q in (-1, 1)]; s.rod([(x, 1.70, f - .050), (x, 1.70, f - .020)], .011, 'bright', 6)
    for x, l, w in ((-.30, .66, .080), (-.06, .40, .050)): peg(x - w * .55, 1.655); peg(x + w * .55, 1.655); y = 1.675 + w * .5; s.beam((x - w, y, f - .050), (x + w, y, f - .050), w * .95, w * .95, 'iron', seg=2, ch=.18, rough=.02); s.rod([(x, y + w * .5, f - .050), (x, y - l * .5, f - .046), (x + .004, y - l, f - .034)], (.015, .0165, .0175), 'ash', 8)
    for x in (.16, .25, .34): peg(x, 1.62); s.rod([(x, 1.635, f - .040), (x, 1.60, f - .040), (x, 1.42 - x * .1, f - .026)], (.013, .011, .004), 'iron', 6)
    for x, y in ((.50, 1.60), (.68, 1.64), (.86, 1.59)): s.nail((x, y + .066, f), (0, 0, -1), .010); shoe(s, (x, y, f - .012), tw=0.)
    s.done('h_smith_bench', 512, height=1.9)

def rack():
    """What the axe hangs from: a slab gone white with rime, two posts on crossed feet, a braced bar, four of the seven chains that were on it, and the bucket he offered the saint for a vessel. The hook is at x 0, z 0."""
    s = Shop(19); px, top = RACK['post'], RACK['bar']
    for i, (x0, x1) in enumerate(((-1.10, -.34), (-.325, .36), (.375, 1.12))): s.beam((x0, .055, .20 + .012 * (i % 2)), (x1, .055, .20 - .01 * (i % 2)), .80 + .03 * (i % 2), .13 + .012 * (i % 2), 'frost', seg=3, ch=.16, rough=.022)
    for q in (-1, 1):
        a, b = A(q * px, .10, 0), A(q * px, top + .10, 0); s.beam(a, b, .125, .125, 'oak', (0, 0, 1)); [s.strap(a, b, .125, .125, y, .055, up=(0, 0, 1)) for y in (.55, top - .62)]; s.beam((q * px, .165, -.20), (q * px, .165, .56), .115, .105, 'oak'); s.beam((q * px, .20, .50), (q * px, .78, .045), .070, .070, 'oak', (1, 0, 0)); s.beam((q * px, .20, -.17), (q * px, .46, -.045), .065, .065, 'oak', (1, 0, 0), 1); s.beam((q * (px - .42), top - .03, 0), (q * (px - .02), top - .46, 0), .070, .070, 'oak', (0, 0, 1), 1)
    a, b = A(-px - .24, top, 0), A(px + .24, top, 0); s.beam(a, b, .115, .145, 'oak', seg=5); [s.strap(a, b, .115, .145, y, .05) for y in (.035, 2 * px + .445)]; s.strap(a, b, .115, .145, px + .24, .085); s.rod([(0, top - .07, 0), (0, top - .095, 0), (.022, RACK['hook'] + .012, 0), (.018, RACK['hook'] - .012, 0), (-.006, RACK['hook'] - .018, 0), (-.020, RACK['hook'] + .004, 0)], (.014, .013, .012, .012, .011, .007), 'iron', 7)
    for x, l in ((-.53, .56), (-.30, .30), (.33, .70), (.55, .40)): s.strap(a, b, .115, .145, x + px + .24, .034, nails=0); s.chain((x, top - .085, 0), (x + .006, top - .085 - l, 0), link=.075, r=.0085)
    # rime under the axe's point, and what hangs from the bar in every season
    for x, z, r, h in ((.05, .06, .20, .012), (-.42, .30, .15, .010), (.52, .02, .13, .010), (.22, .42, .10, .008)): s.loft([[A(x + np.cos(a_) * r * k * (.8 + .25 * np.sin(j * 2.4 + x * 9)), .118 + y, z + np.sin(a_) * r * k * (.7 + .25 * np.cos(j * 1.7))) for j, a_ in enumerate(np.arange(9) / 9 * TAU)] for k, y in ((1, 0), (.86, h), (.5, h * 1.5))], 'ice', (0, 1))
    for x, l, r in ((-.14, .16, .013), (.13, .11, .011), (.20, .20, .014), (-.43, .13, .012), (.44, .17, .012), (-.62, .10, .010)): s.rod([(x, top - .062, .02), (x, top - .075 - l * .5, .02), (x, top - .075 - l, .022)], (r, r * .6, .0008), 'ice', 6)
    c = A(1.0, .12, .36); n = 12
    for i in range(n): a_, da = i / n * TAU, TAU / n * .488; s.lum = s.r.uniform(.85, 1.1); s.loft([[c + A(np.cos(u) * r, y, np.sin(u) * r) for u, r in ((a_ - da, q), (a_ + da, q), (a_ + da, q - .016), (a_ - da, q - .016))] for y, q in ((0, .125), (.14, .140), (.275 + s.r.uniform(-.004, .006), .150))], 'old', (0, 1), [[A(y, k * .03, 0) for k in range(4)] for y in (0, .14, .275)])
    s.lum = 1.; [s.lathe([(r - .006, y), (r, y + .001), (r, y + .025), (r - .006, y + .026)], 'iron', 20, c) for y, r in ((.04, .134), (.20, .150))]; s.disc(.128, .05, 'old', 12, c); s.rod([c + A(np.cos(t) * .152, .235 + np.sin(t) * .15 * .55, np.sin(t) * .13) for t in np.linspace(0, np.pi, 9)], .007, 'iron', 6); s.done('h_smith_rack', 512, height=2.4)


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); del a[i:i + 2]
    for n, f in dict(kit=kit, wheel=frame, tub=tub, bench=bench, rack=rack).items():
        if not a or n in a: print(n); f()
