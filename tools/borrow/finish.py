"""The finishing pass every borrowed weapon goes through, so that it was plainly made by the same hand as ours.

What gave them away, measured with tell.py: broad, wet relief in the normal map (five times ours), eight times as many colours, one oily metal from tip to butt, fat sections, and no fine drawing.
So: rebake() puts the model on a closed, thinner mesh with a clean sheet of its own (no streaks, no torn seams, far levels stay whole), then paint() sorts the surface into a few real materials,
draws creases dark and edges worn bright straight from the shape, lays the grain of our own paint (tiles/) over it, and keeps only a breath of relief for the light to catch."""
import os, sys
import numpy as np
from numba import njit
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy')]
from tools.forge import forge as FG
from tools.forge.sdf import noise_points
import intake as I
LUM = np.array([.30, .59, .11]); TILES = os.path.join(ROOT, 'tools', 'borrow', 'tiles'); TILE = .27
# lightness, colour (r, g, b, only its hue and strength count), most saturation, how much of the source's own hue shows, roughness, metal, tile, how strongly its grain shows
MATS = dict(
    steel=(.52, (.97, 1., 1.03), .12, .25, .44, .72, 'steel', 1.), iron=(.32, (1.02, 1., .97), .14, .25, .50, .75, 'steel', .9), bronze=(.42, (1.26, .99, .62), .42, .3, .42, .75, 'bronze', .9), gold=(.54, (1.34, .98, .50), .56, .3, .38, .8, 'bronze', .7), copper=(.38, (1.42, .92, .60), .52, .3, .44, .75, 'verdigris', .8), verdigris=(.30, (.78, 1.08, .96), .34, .3, .56, .4, 'verdigris', 1.),
    bone=(.54, (1.13, 1., .78), .32, .2, .60, 0., 'bone', .9), horn=(.24, (1.16, .98, .80), .30, .2, .52, 0., 'bone', 1.), wood=(.23, (1.22, .98, .74), .36, .2, .70, 0., 'wood', 1.1), pale=(.36, (1.22, .98, .70), .44, .2, .66, 0., 'pale', 1.), leather=(.20, (1.32, .92, .76), .42, .2, .64, 0., 'leather', 1.2), hide=(.22, (1.20, .98, .78), .36, .2, .66, 0., 'leather', 1.), cloth=(.22, (1.75, .74, .68), .60, .6, .80, 0., 'pale', .6), silk=(.28, (1., 1., 1.), .42, .9, .74, 0., 'pale', .5),
    black=(.10, (1.02, .99, 1.02), .14, .3, .46, .5, 'black', .8), stone=(.32, (1.03, 1., .92), .16, .3, .78, 0., 'stone', 1.1), scale=(.24, (1.5, .84, .62), .58, .5, .50, .1, 'scale', 1.), ice=(.44, (.70, 1.08, 1.32), .46, .4, .30, 0., 'ice', .9), glass=(.22, (1., 1., 1.), .60, 1., .26, 0., 'ice', .6), moss=(.22, (.98, 1.08, .62), .44, .4, .78, 0., 'wood', .9), flesh=(.30, (1.55, .82, .70), .56, .3, .48, 0., 'bone', .8), blood=(.16, (2.3, .42, .36), .86, 0., .34, 0., 'bone', .5), plume=(.42, (1.05, 1., .92), .24, .5, .74, 0., 'pale', .7))
_tiles = {}


def tile(n):
    if n not in _tiles:
        a = np.asarray(Image.open(f'{TILES}/{n}.webp').convert('RGB')).astype(np.float32) / 255; l = a @ LUM; low = nd.gaussian_filter(l, 26, mode='wrap'); g = np.log((l + .05) / (low + .05)); g = np.clip(g / (g.std() + 1e-6), -2.6, 2.6); c = a / (l[..., None] + .03); m = c.mean((0, 1)); _tiles[n] = np.dstack([g, np.clip(c / m, .6, 1.6)]).astype(np.float32)
    return _tiles[n]


@njit(cache=True)
def look_up(T, x, y):
    n = T.shape[0]; out = np.empty((len(x), T.shape[2]), np.float32)
    for i in range(len(x)):
        u, v = (x[i] % 1.) * n, (y[i] % 1.) * n; a, b = int(u), int(v); f, g = u - a, v - b; a %= n; b %= n; c, d = (a + 1) % n, (b + 1) % n
        for k in range(T.shape[2]): out[i, k] = (T[b, a, k] * (1 - f) + T[b, c, k] * f) * (1 - g) + (T[d, a, k] * (1 - f) + T[d, c, k] * f) * g
    return out


@njit(cache=True)
def creased(V, F, fn, area, cosa):
    """A normal for every corner: the faces round a point that turn less than the crease angle from this one."""
    n = len(V); cnt = np.zeros(n + 1, np.int64)
    for f in range(len(F)):
        for k in range(3): cnt[F[f, k] + 1] += 1
    for i in range(n): cnt[i + 1] += cnt[i]
    at = cnt.copy(); L = np.empty(len(F) * 3, np.int64)
    for f in range(len(F)):
        for k in range(3): L[at[F[f, k]]] = f; at[F[f, k]] += 1
    out = np.zeros((len(F), 3, 3))
    for f in range(len(F)):
        for k in range(3):
            v = F[f, k]; s = np.zeros(3)
            for q in range(cnt[v], cnt[v + 1]):
                g = L[q]
                if fn[f, 0] * fn[g, 0] + fn[f, 1] * fn[g, 1] + fn[f, 2] * fn[g, 2] >= cosa:
                    for c in range(3): s[c] += fn[g, c] * area[g]
            l = (s[0] ** 2 + s[1] ** 2 + s[2] ** 2) ** .5 + 1e-20
            for c in range(3): out[f, k, c] = s[c] / l
    return out


def weld(V, F, tol=3e-5):
    H = np.ptp(V, 0).max(); _, i, w = np.unique(np.round(V / (H * tol)).astype(np.int64), axis=0, return_index=True, return_inverse=True); f = w.reshape(-1)[F]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; return V[i], f


def fewer(V, F, n, err):
    import meshoptimizer as mo
    if len(F) <= n: return F
    J = np.ascontiguousarray(F.reshape(-1).astype(np.uint32)); P = np.ascontiguousarray(V.astype(np.float32)); o = np.zeros_like(J); k = mo.simplify(o, J, P, target_index_count=n * 3, target_error=err); return o[:k].reshape(-1, 3).astype(int)


def rebake(V, N, UV, F, tex, poly=4600, S=768, crease=48, err=.012):
    """The same thing on a welded, lighter mesh with its own sheet. tex: {name: float image}; returns the new mesh, and for every texel of the sheet where it is and what the old one had there."""
    import xatlas
    T = V[F]; g = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); A = np.linalg.norm(g, axis=1) / 2; ok = A > 1e-12; F, T, g, A = F[ok], T[ok], g[ok], A[ok]; g /= 2 * A[:, None]; s = np.where((g * N[F].mean(1)).sum(1) < 0, -1., 1.)[:, None]; g = g * s
    Vw, Fw = weld(V, F); Fw = fewer(Vw, Fw, poly, err); q = np.unique(Fw); mp = np.full(len(Vw), -1); mp[q] = np.arange(len(q)); Vw, Fw = Vw[q], mp[Fw]; c = np.cross(Vw[Fw[:, 1]] - Vw[Fw[:, 0]], Vw[Fw[:, 2]] - Vw[Fw[:, 0]]); a = np.linalg.norm(c, axis=1); Fw, c, a = Fw[a > 1e-12], c[a > 1e-12], a[a > 1e-12]
    cn = creased(Vw, Fw, c / a[:, None], a, np.cos(np.radians(crease))).reshape(-1, 3); k = np.column_stack([Fw.reshape(-1), np.round(cn * 40).astype(int)]); _, i, w = np.unique(k, axis=0, return_index=True, return_inverse=True); v2, n2, f2 = Vw[Fw.reshape(-1)[i]], cn[i], w.reshape(-1, 3)
    at = xatlas.Atlas(); K = 1 / np.ptp(V[:, 1]); at.add_mesh((v2 * K).astype(np.float32), f2.astype(np.uint32), n2.astype(np.float32)); co = xatlas.ChartOptions(); co.max_iterations = 2; co.normal_deviation_weight = 1.; co.max_cost = 4.; po = xatlas.PackOptions(); po.resolution = S; po.padding = 5; po.bilinear = True; po.create_image = False; at.generate(co, po); vm, fi, uv = at[0]
    if at.atlas_count > 1: po.resolution = 0; po.texels_per_unit = at.texels_per_unit * .85; at.generate(co, po); vm, fi, uv = at[0]
    Vn, Nn, Fn = v2[vm], n2[vm], fi.astype(np.int64); Tn = FG.Model._tangents(Vn, Nn, uv, Fn); from bring import raster, spread
    q, m = raster(uv.astype(float), Fn, np.column_stack([Vn, Nn, Tn]).astype(float), S); P, Nl, Tl, hd = q[..., :3], q[..., 3:6], q[..., 6:9], np.sign(q[..., 9]); Nl = Nl / (np.linalg.norm(Nl, axis=-1, keepdims=True) + 1e-9)
    # the old surface as a cloud of points, each with its true normal (its map included)
    r = np.random.default_rng(2); n = 1100000; i = r.choice(len(F), n, p=A / A.sum()); u = r.random((n, 2)); u = np.where(u.sum(1, keepdims=True) > 1, 1 - u, u); w = np.column_stack([1 - u.sum(1), u]); hp = (T[i] * w[..., None]).sum(1); huv = (UV[F[i]] * w[..., None]).sum(1) % 1; hn = (N[F[i]] * w[..., None]).sum(1); hn /= np.linalg.norm(hn, axis=1, keepdims=True) + 1e-9
    def tap(im, uv_): h, d = im.shape[:2]; return im[np.minimum((uv_[:, 1] * h).astype(int), h - 1), np.minimum((uv_[:, 0] * d).astype(int), d - 1)]
    if 'normal' in tex:
        tt = FG.Model._tangents(V, N, UV, F); ht = (tt[F[i]][..., :3] * w[..., None]).sum(1); ht -= hn * (ht * hn).sum(1, keepdims=True); ht /= np.linalg.norm(ht, axis=1, keepdims=True) + 1e-9; hb = np.cross(hn, ht) * tt[F[i, 0], 3:]; t = tap(tex['normal'], huv) * 2 - 1; hd_ = ht * t[:, :1] + hb * t[:, 1:2] + hn * np.maximum(t[:, 2:], .2); hd_ /= np.linalg.norm(hd_, axis=1, keepdims=True)
    else: hd_ = hn
    y, x = np.where(m); p, nn = P[y, x], Nl[y, x]; d, j = cKDTree(hp).query(p, k=8); cost = (d * 1000) ** 2 + 60 * (1 - (g[i][j] * nn[:, None]).sum(-1)); b = np.argsort(cost, 1)[:, :3]; J = np.take_along_axis(j, b, 1)
    old = {k: np.zeros((S, S, im.shape[2]), np.float32) for k, im in tex.items() if k != 'normal'}
    for k in old: old[k][y, x] = tap(tex[k], huv[J.reshape(-1)]).reshape(len(y), 3, -1).mean(1)
    H = np.zeros((S, S, 3), np.float32); h = hd_[J].mean(1); H[y, x] = h / (np.linalg.norm(h, axis=1, keepdims=True) + 1e-9); far = np.zeros((S, S)); far[y, x] = d[:, 0]
    return dict(V=Vn, N=Nn, UV=uv.astype(float), F=Fn, T=Tn, m=m, P=P, Nl=Nl, Tl=Tl, hand=hd, H=H, old=old, far=far)


def levels(V, F, keeps=(.45, .16)):
    """Far levels that keep their paint: never the sloppy kind."""
    L, R = [F], [[0, 3 * len(F)]]
    for k in keeps:
        q = fewer(V, F, int(len(F) * k), .05); q = q if len(q) else F
        if len(q) > .93 * len(L[-1]): R.append(list(R[-1])); continue                      # no lighter without tearing the paint: use the nearer one again
        R.append([R[-1][0] + R[-1][1], 3 * len(q)]); L.append(q)
    return np.concatenate(L), R


def inside(a, m, s):
    """Blur that stays on its own side of the seams."""
    g = nd.gaussian_filter(m.astype(np.float32), s); f = lambda b: nd.gaussian_filter(np.where(m, b, 0).astype(np.float32), s) / (g + 1e-4)
    return f(a) if a.ndim == 2 else np.dstack([f(a[..., i]) for i in range(a.shape[-1])])


def bends(P, N, m):
    """How the surface turns at every texel, in radians per metre: + an edge, - a crease."""
    out = np.zeros(m.shape); ds = []
    for ax in (0, 1):
        dP, dN = np.gradient(P, axis=ax), np.gradient(N, axis=ax); l = (dP ** 2).sum(-1); ok = m & np.roll(m, 1, ax) & np.roll(m, -1, ax) & (l > 1e-14); md = np.median(l[ok]); ok &= l < md * 12; out += np.where(ok, (dN * dP).sum(-1) / (l + 1e-14), 0) * .5; ds.append(np.sqrt(md))
    return out, float(np.mean(ds))


def shock(l, m, n=5, k=.35):
    """Blurred borders pulled together into drawn ones."""
    for _ in range(n): s = nd.gaussian_filter(l, 1.1); gx, gy = np.gradient(l, axis=1), np.gradient(l, axis=0); l = l - k * np.sign(nd.laplace(s)) * np.minimum(np.hypot(gx, gy), .12) * m
    return l


def groups(f, w, k=6, seed=4):
    """Plain k-means on the surface's colours; the seeds are spread out so that small bright parts get a group too."""
    r = np.random.default_rng(seed); s = f[r.choice(len(f), 6000, p=w / w.sum())]; c = [s[0]]
    for _ in range(k - 1): d = np.min([((s - q) ** 2).sum(1) for q in c], 0); c.append(s[np.argmax(d * (d < np.quantile(d, .995)))])
    c = np.array(c)
    for _ in range(14): j = ((s[:, None] - c) ** 2).sum(-1).argmin(1); c = np.array([s[j == q].mean(0) if (j == q).any() else c[q] for q in range(k)])
    return c


def guess(c, L, M, y0, kind):
    """What a patch of this colour is most likely made of."""
    mx, mn = c.max(), c.min(); s = (mx - mn) / (mx + 1e-6); h = 0 if mx == mn else (60 * ((c[1] - c[2]) / (mx - mn)) if mx == c[0] else 60 * (2 + (c[2] - c[0]) / (mx - mn)) if mx == c[1] else 60 * (4 + (c[0] - c[1]) / (mx - mn))) % 360
    if s < .20: return 'steel' if L > .13 or M > .4 else 'black'
    if h < 16 or h > 335: return 'cloth' if s > .5 else 'leather'
    if h < 62: return 'bone' if L > .40 and M < .4 else 'bronze' if M > .32 and s > .3 else 'steel' if s < .34 and M > .3 else 'wood' if L < .30 else 'horn'
    if h < 165: return 'moss'
    if h < 235: return 'ice' if L > .25 and s > .35 else 'steel'
    return 'black'


def paint(K, r, look):
    """New colour, roughness, metal and relief for the re-baked thing. r: the recipe (see bring.py)."""
    m, P, Nl, H, old = K['m'], K['P'], K['Nl'], K['H'], K['old']; S = m.shape[0]; at = lambda k, d=1.: r.get(k, d); V = K['V']; y0, Ht = V[:, 1].min(), np.ptp(V[:, 1]); Y = (P[..., 1] - y0) / Ht; from bring import spread
    fill = lambda a: spread(a, m); step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1)); idx = np.where(m); p = P[idx]
    def noise(f, seed=0, o=3, st=(1, 1, 1)): a = np.zeros((S, S), np.float32); a[idx] = noise_points(np.ascontiguousarray(p * np.array(st)), 0, float(f), float(seed), o); return a
    B, O = old['base'], old['orm']; L0 = B @ LUM; bend, px = bends(P, H, m); low, _ = bends(P, Nl, m)
    # ---- the drawing: creases and edges, straight from the shape, at three widths
    k1, k2, k3 = [inside(bend, m, s) * px * s * 2.2 for s in (.8, 2., 5.)]; crease = np.clip(step(-k1, .10, .55) * .8 + step(-k2, .10, .60) + step(-k3, .12, .8) * .5, 0, 1.4); edge = np.clip(step(k1, .16, .7) * .7 + step(k2, .14, .7) * .8, 0, 1.2)
    ao = np.ones((S, S)); w_ = max(np.ptp(V[:, 0]), .05); ao[idx] = shade(K, max(.12, min(.5, w_ * .9)))
    # ---- materials: the source's colours in a few groups, each told what it is made of
    Lm = inside(L0, m, 3.); c = inside(B / (B.sum(-1, keepdims=True) + .06), m, 2.6); Ms = inside(O[..., 2], m, 4.); feat = np.dstack([c[..., 0] * 5, c[..., 1] * 5, c[..., 2] * 5, Lm * 1.1, Ms * .5]); f = feat[idx]; w = np.ones(len(f)); C = groups(f, w, at('groups', 6)); rad = np.hypot(p[:, 0], p[:, 2])
    d = np.stack([((f - q) ** 2).sum(1) for q in C], 1); soft = np.exp(-(d - d.min(1, keepdims=True)) * at('split', 40.)); soft /= soft.sum(1, keepdims=True); names, W, own, share = [], [], [], soft.mean(0); y = Y[idx]
    for i in range(len(C)):
        q = soft[:, i]; rgb = (B[idx] * q[:, None]).sum(0) / (q.sum() + 1e-6); n = guess(rgb, rgb @ LUM, (O[..., 2][idx] * q).sum() / (q.sum() + 1e-6), (y * q).sum() / (q.sum() + 1e-6), r['kind']); n = r.get('swap', {}).get(n, n); names.append(n); own.append(rgb / (rgb @ LUM + .02)); W.append(q.copy())
    # zones named in the recipe win over the guess: (material, y from, y to, furthest from the axis (m) or None, 'x>m': only on that side)
    plain = np.zeros(len(p))                                                # in a zone the old picture hardly shows: its blur was camouflage, not detail
    for z in r.get('zones', ()):
        n, a, b, far, side = (*z, None, None)[:5]; e = .004 / Ht; k = np.clip((y - a) / e + .5, 0, 1) * np.clip((b - y) / e + .5, 0, 1); k = k * (np.clip((far - rad) / .002 + .5, 0, 1) if far else 1); k = k * (np.clip((p[:, 0] - float(side[2:])) / .004 + .5, 0, 1) if side else 1); plain = np.maximum(plain, k); W = [q * (1 - k) for q in W]; W.append(k); names.append(n); own.append(np.array(MATS[n][1], float))
    W = np.stack(W, 1); W /= W.sum(1, keepdims=True) + 1e-6; K['made'] = {n: round(float(sum(W[:, i].mean() for i in range(len(names)) if names[i] == n)), 2) for n in dict.fromkeys(names)}
    # grain: our paint, laid from three sides, upright along the thing
    nl = np.abs(Nl[idx]) ** 5; nl /= nl.sum(1, keepdims=True) + 1e-9; sc = 1 / (TILE * at('grain', 1.)); g, tc = np.zeros(len(p)), np.zeros((len(p), 3)); L1, sat = np.zeros(len(p)), np.zeros(len(p)); col, rough, metal = np.zeros((len(p), 3)), np.zeros(len(p)), np.zeros(len(p)); r0 = (sum(map(ord, r['f'])) % 97) / 97
    for i, n in enumerate(names):
        q = W[:, i]
        if q.max() < .02: continue
        l, h, cap, mix, ro, me, tn, gs = MATS[n]; h = np.array(h, float); h = h / (h @ LUM); o = own[i] / (own[i] @ LUM + 1e-6); h = h * (1 - mix) + o * mix; h = h / (h @ LUM); mx, mn = h.max(), h.min(); s = (mx - mn) / mx; cap = cap * at('sat'); h = 1 + (h - 1) * min(1., cap / (s + 1e-6)); t = tile(tn); a = sum(look_up(t, u * sc + r0 + k * .37, v * sc + r0 * 3) * nl[:, k:k + 1] for k, (u, v) in enumerate(((p[:, 2], -p[:, 1]), (p[:, 0], p[:, 2]), (p[:, 0], -p[:, 1]))))
        g += q * a[:, 0] * gs; tc += q[:, None] * a[:, 1:]; L1 += q * l; col += q[:, None] * h; rough += q * ro; metal += q * me
    # ---- lightness: the material's own, the old picture pulled sharp, our grain, and the drawing over all of it
    src = np.zeros((S, S)); src[idx] = np.log(L0[idx] + .05); flat = inside(src, m, 26.); mid = inside(src, m, 7.); src = shock(fill(src), m); dt = np.clip((mid - flat) * .45, -.35, .35) + np.clip((src - mid) * 1.0, -.55, .55); G = np.zeros((S, S)); G[idx] = g; Z = np.zeros((S, S)); Z[idx] = plain; dt = dt * (1 - .85 * Z); crease = crease * (1 - Z) + np.clip(step(-k3, .10, .7), 0, 1) * Z; edge = edge * (1 - Z) + step(k3, .15, .8) * .35 * Z; big = noise(7 / max(.35, Ht) ** .5, 3)
    LL = np.zeros((S, S)); LL[idx] = np.log(L1); LL = LL + dt * at('src', .8) + G * .20 * at('grit') + big * .16 - crease * .85 * at('ink') + edge * .62 * at('wear') * (.75 + .5 * noise(70, 5, 2)) - (1 - ao) * .62; Lx = np.exp(LL); Lx = np.where(Lx > .7, .7 + (Lx - .7) * .3, Lx)
    x = np.quantile(Lx[m], (.02, .10, .50, .90, .98)); x = np.maximum.accumulate(x + np.arange(5) * 1e-4); y2 = np.array(look[0]) * at('light'); Lx = Lx * (1 - at('match', .55)) + np.interp(Lx, np.r_[0, x, 1.], np.r_[y2[0] * .35, y2, .92]) * at('match', .55)
    Ci = np.zeros((S, S, 3)); Ci[idx] = col * (1 + (tc - 1) * .55); e1 = np.clip(edge, 0, 1)[..., None] * .55; Ci = Ci * (1 - e1) + e1 * (1 + (Ci - 1) * .45); c = Ci * Lx[..., None]; c = c * (1 - .22 * np.clip(crease, 0, 1)[..., None] * np.array([0, .3, .55])); R, M = np.full((S, S), .5), np.zeros((S, S)); R[idx], M[idx] = rough, metal; R = R + crease * .07 - edge * .06 - G * .018 + big * .03; dirt = np.clip(crease * .7 + (1 - ao) * .5, 0, 1); M = M * (1 - .75 * dirt)
    rust = step(big * .9 + noise(24, 9) * .8 + np.clip(crease, 0, 1) * .35 + (1 - ao) * .3, .62, 1.0) * M * at('rust') * .45; c = c * (1 - .62 * rust[..., None]) + np.array([.27, .135, .065]) * (.6 + .5 * np.clip(G, -1, 1.5) * .4 + .4)[..., None] * rust[..., None] * .62; R += (.72 - R) * rust * .7; M *= 1 - .8 * rust
    # ---- blood: it lies in the creases near the business end and runs down from there, thin and dry; never a dipped tip
    bl = at('blood', .5)
    if bl > 0:
        sh = r['kind'] in ('kite', 'tower', 'shield', 'lute', 'thing'); nb = lambda *q: noise(*q) * 2.2; top = step(Y + big * .45, .58, 1.0) if not sh else step(big * 1.6 + nb(3, 21) * .7, .0, .9); runs = step(nb(34, 15, 2, (1, .10, 1)) + nb(90, 16, 2, (1, .16, 1)) * .35 + top * .70 - .72, .05, .20); pool = step(crease * .9 + nb(15, 17) * .35 + top * .70 - .90, 0., .30); fleck = step(nb(75, 18, 2) + nb(13, 19) * .6 + top * .45 - .88, 0, .10); b = np.clip(np.maximum.reduce([runs * .9, pool, fleck * .8]) * min(1.2, bl * 1.35), 0, 1); wet = pool * step(bl, .5, 1.) * .8
        c = c * (1 - b[..., None] * .80) + np.array([.29, .027, .019]) * (.75 + .25 * np.clip(G, -1.5, 1.5))[..., None] * b[..., None] * .80; M *= 1 - .9 * b; R += (.50 - R) * b * .7 - .16 * wet
    e = None
    if 'glow' in r:                                                        # it burns only down in the cracks and in what was the bright heart of it
        gc, amt = r['glow']; gc = np.array(gc, float); sB = B.max(-1) - B.min(-1); near = 1 - np.abs(B / (B.max(-1, keepdims=True) + 1e-3) - gc / gc.max()).mean(-1) * 2.1; hot = step(inside(near * sB * (.35 + B.max(-1)), m, 1.), *at('gate', (.22, .50))); k = hot * np.clip(step(-k1, .02, .4) + step(-k2, .02, .35) + step(L0, .45, .85) * .6 + at('heart', .35), 0, 1); k = inside(k, m, .8); black = np.clip(hot * 1.1 - k, 0, 1); c = c * (1 - .55 * black[..., None]); e = np.clip(k[..., None] * gc * amt, 0, 1); c = c * (1 - .5 * k[..., None]) + gc * .35 * k[..., None]
    # ---- what is left of the relief: a quarter of the old, plus the grain
    B_ = np.cross(Nl, K['Tl']) * K['hand'][..., None]; sx, sy, sz = (H * K['Tl']).sum(-1), (H * B_).sum(-1), np.maximum((H * Nl).sum(-1), .35); sx, sy = sx / sz, sy / sz; q = at('relief', .12); fx, fy = sx - inside(sx, m, 3.), sy - inside(sy, m, 3.); hgt = fill(G * .5 - crease * .8); gx, gy = np.gradient(nd.gaussian_filter(hgt, .6), axis=1), np.gradient(nd.gaussian_filter(hgt, .6), axis=0)
    nx, ny = sx * q + fx * .12 - gx * .055, sy * q + fy * .12 - gy * .055; n = np.dstack([nx, ny, np.ones_like(nx)]); n /= np.linalg.norm(n, axis=-1, keepdims=True); n = np.where(m[..., None], n, [0, 0, 1])
    c = c * (np.array([1.05, 1., .93]) * .5 + .5); out = dict(base=fill(np.clip(c * at('dark'), 0, 1)), orm=fill(np.dstack([np.clip(.30 + .70 * ao, 0, 1), np.clip(R, .16, .92), np.clip(M, 0, 1)])), normal=fill(n * .5 + .5))
    if e is not None and e.max() > .1: out['emissive'] = fill(e)
    return out


def shade(K, s):
    a = I.ambient(K['V'], K['N'], K['F'], s); from bring import raster
    q, m = raster(K['UV'], K['F'], a[:, None].astype(float), K['m'].shape[0]); return q[..., 0][np.where(K['m'])]


def sheets(T, out=512):
    I8 = lambda a, n, f: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((n, n), f); half = max(256, out // 2); R = dict(base=(I8(T['base'], out, Image.LANCZOS), 86), orm=(I8(T['orm'], half, Image.BOX), 80), normal=(I8(T['normal'], out, Image.BICUBIC), 84))
    if 'emissive' in T: R['emissive'] = (I8(T['emissive'], half, Image.BOX), 86)
    return R
