"""Models from the sister games, made over until they belong here: turned to our grip, thinned, regraded to the way our own are painted, then pitted, worn, rusted, grimed and bled on in three dimensions.

    . tools/meshy/env.sh; $PY tools/borrow/bring.py [name ...] [--out DIR] [--jobs 3]        recipes: tools/borrow/recipes.py; SISTERS = where the sister repos are

A recipe: f (path of the GLB), kind (GRIP and the look it is matched to), size (metres along Y), and as needed
turn (degrees about Y; default finds the flat of the blade), flip (stored head down), keep (share of the surface a loose piece needs to stay), taper/bend/scale (reshape),
stretch ((from, to, times): a longer handle; shares of the length), string (a new bowstring; the old stubs are dropped by keep), about (blade to the other side), crisp (sharper paint)
hue (r, g, b: pulls the colour towards), sat, dark, glow ((r, g, b), how much), blood (0..1, how far down from the tip), rust, wear, grime, pit (strengths, 1 is usual)."""
import os, sys
import numpy as np
from numba import njit
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
from tools.forge.sdf import noise_points
import intake as I
EXT = os.environ.get('SISTERS', '/home/user/agilancer'); LUM = np.array([.30, .59, .11])
# how our own are painted (tools/borrow/measure.py): lightness at 2, 10, 50, 90, 98 of 100, the most colour, roughness at 10, 50, 90
LOOK = dict(default=((.10, .19, .34, .53, .70), .50, (.38, .46, .60)), axe=((.12, .20, .32, .50, .66), .44, (.39, .46, .60)), shield=((.09, .16, .29, .46, .64), .56, (.44, .51, .62)), staff=((.13, .22, .38, .55, .72), .52, (.36, .42, .58)), blade=((.16, .27, .45, .61, .76), .46, (.35, .41, .54)), lance=((.14, .25, .37, .53, .70), .44, (.37, .42, .54)), bow=((.14, .26, .42, .60, .74), .42, (.40, .47, .60)))
LIKE = dict(sword='blade', greatsword='blade', dagger='blade', katana='blade', rapier='blade', mace_a='axe', mace_b='axe', kite='shield', tower='shield', wand='staff', spear='lance', lute='bow')


@njit(cache=True)
def raster(uv, F, A, S):
    out = np.zeros((S, S, A.shape[1])); hit = np.zeros((S, S), np.uint8)
    for f in range(len(F)):
        a, b, c = F[f]; ax, ay, bx, by, cx, cy = uv[a, 0] * S - .5, uv[a, 1] * S - .5, uv[b, 0] * S - .5, uv[b, 1] * S - .5, uv[c, 0] * S - .5, uv[c, 1] * S - .5; d = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
        if abs(d) < 1e-9: continue
        for y in range(max(0, int(min(ay, by, cy)) - 1), min(S, int(max(ay, by, cy)) + 3)):
            for x in range(max(0, int(min(ax, bx, cx)) - 1), min(S, int(max(ax, bx, cx)) + 3)):
                v = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / d; w = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / d; u = 1 - v - w; e = -.75 / max(1., abs(d) ** .5)
                if u < e or v < e or w < e: continue
                k = 2 if (u >= 0 and v >= 0 and w >= 0) else 1
                if k < hit[y, x]: continue
                hit[y, x] = k
                for q in range(A.shape[1]): out[y, x, q] = u * A[a, q] + v * A[b, q] + w * A[c, q]
    return out, hit > 0


def spread(img, m):                                                        # carry the edge of every island outwards, so nothing bleeds in from the gaps
    i = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); return img[tuple(i)]


def sheet(im, S, fill):
    return np.asarray(im.convert('RGB').resize((S, S), Image.LANCZOS)).astype(np.float32) / 255 if im is not None else np.full((S, S, 3), fill, np.float32)


def whole(V, F, share):
    """Loose crumbs go: pieces joined to nothing that are less than this share of the surface."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    _, w = np.unique(np.round(V / (np.ptp(V, 0).max() * 1e-4)).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); f = w[F]; n = w.max() + 1; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]]]); _, l = cc(coo_matrix((np.ones(len(e)), e.T), (n, n)), False)
    t = V[F]; a = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1); q = np.bincount(l[f[:, 0]], a, l.max() + 1); return F[q[l[f[:, 0]]] >= share * q.sum()], int((q < share * q.sum()).sum())


def overhaul(V, N, UV, F, base, orm, norm, r, S=768, out=512):
    """The look of this game over whatever was painted before. Positions decide, so dirt, rust and blood run across seams."""
    look = LOOK[LIKE.get(r['kind'], r['kind'] if r['kind'] in LOOK else 'default')]; H = np.ptp(V[:, 1]); wide = max(np.ptp(V[:, 0]), .05); ao = I.ambient(V, N, F, max(.12, min(.5, wide * .9))); at = lambda k, d=1.: r.get(k, d)
    q, m = raster(UV, F, np.column_stack([V, ao, N]).astype(float), S); q = spread(q, m); P, AO, WN = q[..., :3], q[..., 3], q[..., 4:]; B, O, NM = spread(base, m), spread(orm, m), spread(norm, m); inside = nd.binary_erosion(m, iterations=1, border_value=1)
    ns = lambda f, seed=0, o=4, st=(1, 1, 1), kind=0: noise_points((P * np.array(st)).reshape(-1, 3).astype(np.float64), kind, float(f), float(seed), o).reshape(S, S).astype(np.float32); mm = lambda a: (a - np.quantile(a[m], .02)) / (np.quantile(a[m], .98) - np.quantile(a[m], .02) + 1e-6); step = lambda a, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((a - lo) / (hi - lo), 0, 1))
    B = np.clip(B + (B - np.dstack([nd.gaussian_filter(B[..., i], 1.6) for i in range(3)])) * .9 * at('crisp') + (B - np.dstack([nd.gaussian_filter(B[..., i], 6) for i in range(3)])) * .30 * at('crisp'), 0, 1)
    # colour: lightness laid over ours, colour held back, blacks warmed
    L = B @ LUM; x = np.quantile(L[m], (.02, .10, .50, .90, .98)); x = np.maximum.accumulate(x + np.arange(5) * 1e-4); y = np.array(look[0]) * at('light'); k = at('match', .72); L2 = np.interp(L, np.r_[0, x, 1.], np.r_[y[0] * .35, y, .94]); L2 = L * (1 - k) + L2 * k; C = B / (L[..., None] + .02); C = 1 + (C - 1) * at('sat')
    c = C * L2[..., None]; mx, mn = c.max(-1), c.min(-1); s = (mx - mn) / (mx + 1e-3); cap = look[1] * at('colour'); t = np.where(s > cap, (cap + (s - cap) * .30) / (s + 1e-6), 1)[..., None]; l = (c @ LUM)[..., None]; c = l + (c - l) * t
    if 'hue' in r: h = np.array(r['hue'], float); h = h / (h @ LUM); w = at('tint', .5); c = c * (1 - w) + l * h * w
    c = c * (np.array([1.06, 1., .90]) * .5 + .5)
    # finish: roughness laid over ours
    R, M = O[..., 1], O[..., 2]; x = np.quantile(R[m], (.1, .5, .9)); x = np.maximum.accumulate(x + np.arange(3) * 1e-3); R2 = np.interp(R, np.r_[0, x, 1], np.r_[.22, look[2], .92]); R = R * .2 + R2 * .8 if np.ptp(np.quantile(R[m], (.05, .95))) > .04 else look[2][1] + .06 + (mm(L) - .5) * -.14; M = M.copy(); M = np.clip(M * at('metal'), 0, 1)
    # shape from the normal map: where it turns out is worn, where it folds in is filthy
    n = NM * 2 - 1; n[..., :2] *= at('relief', .85); cu = nd.gaussian_filter(np.gradient(n[..., 0], axis=1) - np.gradient(n[..., 1], axis=0), 1.6) + .6 * nd.gaussian_filter(np.gradient(n[..., 0], axis=1) - np.gradient(n[..., 1], axis=0), 5); sd = cu[m].std() + 1e-6; cu = cu / sd; big, mid, fine = ns(5 / max(.4, H), 1), ns(26, 2), ns(120, 3, 3)
    h = np.zeros((S, S), np.float32); cav = np.clip(1 - AO, 0, 1)
    pit = step(mid * .6 + fine * .8, .34, .62) * (.35 + .65 * M) * at('pit'); h -= pit * .5; c *= (1 - .38 * pit)[..., None]; R += .16 * pit
    sc = step(ns(60, 7, 2, (1, .10, 1)) * .9 + ns(170, 8, 2, (.22, 1, .22)) * .5, .46, .60) * M * at('wear'); c *= (1 + .22 * sc)[..., None]; R -= .06 * sc; h -= sc * .16
    rust = step(big * .8 + mid * .7 + cav * .5 - np.clip(cu, -1, 1) * .16, .34, .74) * M * at('rust', .8); rc = np.dstack([np.interp(fine, (-.6, 0, .6), v) for v in ((.13, .27, .40), (.06, .13, .21), (.03, .06, .09))]); c = c * (1 - rust[..., None] * .78) + rc * rust[..., None] * .78; M *= 1 - .8 * rust; R += (.74 - R) * rust * .85; h += rust * (.25 + .5 * fine)
    ed = step(cu + mid * .9, 1.05, 2.4) * at('wear'); bright = np.where(M[..., None] > .35, np.array([.66, .61, .54]), c * 1.42 + .035); c = c * (1 - ed[..., None] * .55) + bright * ed[..., None] * .55; R -= .10 * ed * M; rust_free = 1 - ed; M = np.maximum(M, ed * (M > .2) * .8) * (1 - 0 * rust_free)
    gr = np.clip(step(-cu + mid * .8, .55, 2.2) * .75 + step(cav + big * .30, .34, .82) * .85, 0, 1) * at('grime'); c = c * (1 - gr[..., None] * .70) + np.array([.055, .038, .024]) * gr[..., None] * .70; R += (.80 - R) * gr * .60; M *= 1 - .55 * gr
    # old blood: dried brown where it sat, dark and wet where it is thick, run along the fall of the thing
    e = None; bl = at('blood', .5)
    if bl > 0:
        y = (P[..., 1] - V[:, 1].min()) / H; top = step(y + big * .16 + ns(9 / max(.35, H), 11) * .14, 1 - bl * .55, 1 - bl * .55 + .30) if r['kind'] not in ('kite', 'tower', 'shield', 'lute') else step(ns(3.1, 12, 3) + big * .4, .30 - bl * .35, .62 - bl * .30)
        dot, run = ns(17 / max(.6, H) ** .5, 13, 3) + .55 * ns(52, 14, 2), ns(40, 15, 2, (1, .09, 1)) + .3 * mid; b2 = min(1.15, bl * 1.5); spl = np.maximum(step(dot + top * .62 * b2 - .62, .02, .13), step(run + top * .55 * b2 - .70, .02, .14)); mist = step(top * b2 + mid * .5 - .55, .0, .8) * .34; thick = spl * step(dot * .7 + run * .6 + cav * .6 + top * .45 - .62, .05, .30)
        c = c * (1 - mist[..., None]) + c * np.array([1.05, .34, .28]) * mist[..., None]; c = c * (1 - spl[..., None] * .86) + np.array([.205, .012, .009]) * spl[..., None] * .86; c = c * (1 - thick[..., None] * .80) + np.array([.115, .003, .004]) * thick[..., None] * .80; M *= 1 - .92 * spl; R += (.46 - R) * spl * .8; R += (.19 - R) * thick * .9; h += spl * .30 + thick * .55
    if 'glow' in r:                                                        # what was bright glass or fire before really burns now
        g, amt = r['glow']; g = np.array(g, float); hs = B / (B.max(-1, keepdims=True) + 1e-3); cg = g / g.max(); near = 1 - np.abs(hs - cg).mean(-1) * 2.1; sat = (B.max(-1) - B.min(-1)); k = step(near * sat * (.35 + B.max(-1)), *at('gate', (.16, .46))); k = nd.gaussian_filter(k, 1.2) * (1 - .5 * gr); e = np.clip(k[..., None] * (g * .75 + B * .45) * amt, 0, 1); c = c * (1 - .35 * k[..., None]) + B * .35 * k[..., None]
    # the new relief goes into the normal map, scaled to real size
    h = nd.gaussian_filter(h, .7); gx, gy = np.gradient(h, axis=1), np.gradient(h, axis=0); lim = 1.1 * at('pit') ** .5; n[..., 0] -= np.where(inside, gx, 0) * lim; n[..., 1] += np.where(inside, gy, 0) * lim; n[..., 2] = np.maximum(n[..., 2], .25); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    I8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); half = max(256, out // 2); o = np.dstack([np.clip(.35 + .65 * AO, 0, 1) * np.where(gr > 0, 1 - .15 * gr, 1), np.clip(R, .12, .95), np.clip(M, 0, 1)])
    T = dict(base=(I8(c * at('dark')).resize((out, out), Image.BICUBIC), 84), orm=(I8(o).resize((half, half), Image.BOX), 80), normal=(I8(n * .5 + .5).resize((out, out), Image.BICUBIC), 86))
    if e is not None and e.max() > .1: T['emissive'] = (I8(e).resize((half, half), Image.BOX), 86)
    return T


def bring(name, r):
    r = dict(kind='axe', **r) if 'kind' not in r else r; m = I.load(os.path.join(EXT, r['f'] + '.glb')); V, N, UV, F = m['V'], m['N'], m['UV'], m['F']; G, mat = m['G'], m['mat']; p = mat['pbrMetallicRoughness']; F, gone = whole(V, F, r.get('keep', .006))
    base = G.image(p['baseColorTexture']); orm = G.image(p['metallicRoughnessTexture']) if 'metallicRoughnessTexture' in p else None; nm = G.image(mat['normalTexture']) if 'normalTexture' in mat else None; use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); V, N, UV, F = V[use], N[use], UV[use], mp[F]
    if r.get('flip'): V = V * [1, -1, -1]; N = N * [1, -1, -1]
    lo, hi = V.min(0), V.max(0); V = V - np.array([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]); t = r.get('turn')
    if t is None: xz = V[:, [0, 2]]; w = np.linalg.eigh(np.cov(xz.T))[1][:, 1]; t = np.degrees(np.arctan2(w[1], w[0]))   # the flat of it into the plane of X
    a = np.radians(t); R = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); V, N = V @ R.T, N @ R.T
    if 'stretch' in r: a, b, k = r['stretch']; H = np.ptp(V[:, 1]); y = V[:, 1]; V[:, 1] = y + (k - 1) * (np.clip(y, a * H, b * H) - a * H)
    s = np.array(r.get('scale', (1, 1, 1)), float); k = r['size'] / np.ptp(V[:, 1]); V = V * s * k / s[1]; N = N / s
    if 'bend' in r: V = r['bend'](V)
    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; H = np.ptp(V[:, 1]); V[:, 1] -= V[:, 1].min(); g = r.get('grip', I.GRIP.get(r['kind']))
    if g is not None:
        y = g * H; b = np.abs(V[:, 1] - y) < .05 * H; c = np.median(V[b][:, [0, 2]], 0) if b.sum() > 8 and r['kind'] not in ('bow', 'lute', 'rang') else np.zeros(2); V = V - [c[0], y, c[1]]
        if (r['kind'] == 'axe' and 'turn' not in r and abs(V[:, 0].min()) < V[:, 0].max()) != bool(r.get('about')): V, N = V * [-1, 1, -1], N * [-1, 1, -1]
    else: V = V - [0, H / 2, 0]
    if r.get('string'): V, N, UV, F = strung(V, N, UV, F)
    S = 768; T = overhaul(V, N, UV % 1.0000001, F, sheet(base, S, .5), sheet(orm, S, (1, .8, 0)), sheet(nm, S, (.5, .5, 1)), r, S); n0 = len(F); poly = r.get('poly', 5600)
    if len(F) > poly: F = I.thin(V, F, poly / len(F), .012)
    use = np.unique(F); mp = np.full(len(V), -1); mp[use] = np.arange(len(use)); V, N, UV, F = V[use], N[use], UV[use], mp[F]; F, L = I.lods(V, F, (.4, .14))
    I.write(name, V, N, UV, F, np.ones((len(V), 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(H), 3), parents={'root': None}, lods=L, kind=r['kind'], box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]])
    return f"{name:22s} {n0:6d} -> {L[0][1] // 3:5d} triangles, {gone} crumbs dropped, {os.path.getsize(os.path.join(FG.OUT, name + '.glb')) // 1024} KB, box {np.round(V.min(0), 2)} {np.round(V.max(0), 2)}"


def strung(V, N, UV, F):
    """A thin gut string from tip to tip, painted from a dark texel of the grip."""
    y = V[:, 1]; H = np.ptp(y); T = []
    for q in (y > y.max() - .05 * H, y < y.min() + .05 * H): p = V[q]; T.append(p[np.argmax(np.abs(p[:, 0]))] * [1, 1, 1])
    top, bot = T; g = np.argmin(np.abs(y) + np.abs(V[:, 0] - np.median(V[np.abs(y) < .06 * H][:, 0]))); r = .0035; n = len(V); A = np.arange(4) * np.pi / 2; d = np.column_stack([np.cos(A), 0 * A, np.sin(A)])
    P = np.concatenate([top + d * r, bot + d * r]); f = [[i, 4 + i, 4 + (i + 1) % 4] for i in range(4)] + [[i, 4 + (i + 1) % 4, (i + 1) % 4] for i in range(4)]; return np.concatenate([V, P]), np.concatenate([N, d, d]), np.concatenate([UV, np.tile(UV[g], (8, 1)) + np.column_stack([np.tile(d[:, 0], 2), np.tile(d[:, 2], 2)]) * 1e-4]), np.concatenate([F, np.array(f) + n])


def job(a): return bring(*a)


if __name__ == '__main__':
    from recipes import RECIPES; import multiprocessing as mp_, json, hashlib, inspect
    a = sys.argv[1:]; jobs = 4; force = '--all' in a; a = [x for x in a if x != '--all']; os.environ.setdefault('NUMBA_NUM_THREADS', '1')
    if '--out' in a: i = a.index('--out'); FG.OUT = os.path.abspath(a[i + 1]); os.makedirs(FG.OUT, exist_ok=True); del a[i:i + 2]
    if '--jobs' in a: i = a.index('--jobs'); jobs = int(a[i + 1]); del a[i:i + 2]
    # only what changed since last time is made again (--all makes everything)
    log = os.path.join(ROOT, 'tools', 'tests', 'out', 'bring_' + hashlib.md5(FG.OUT.encode()).hexdigest()[:6] + '.json'); was = json.load(open(log)) if os.path.exists(log) else {}; code = ''.join(inspect.getsource(f) for f in (overhaul, bring, strung, whole)); key = {n: hashlib.md5((code + repr(sorted(r.items()))).encode()).hexdigest() for n, r in RECIPES.items()}
    todo = [(n, RECIPES[n]) for n in (a or RECIPES) if force or was.get(n) != key[n] or not os.path.exists(os.path.join(FG.OUT, n + '.glb'))]; print(len(todo), 'to make')
    with mp_.get_context('fork').Pool(min(jobs, max(1, len(todo)))) as P:
        for l in P.imap_unordered(job, todo): print(l, flush=True); n = l.split()[0]; was[n] = key[n]
    json.dump(was, open(log, 'w'))
