"""Models from the sister games, made over until they belong here: turned to our grip, thinned, regraded to the way our own are painted, then given a clean mesh and a new coat (finish.py).

    . tools/meshy/env.sh; $PY tools/borrow/bring.py [name ...] [--out DIR] [--jobs 3]        recipes: tools/borrow/recipes.py; SISTERS = where the sister repos are

A recipe: f (path of the GLB), kind (GRIP and the look it is matched to), size (metres along Y), and as needed
turn (degrees about Y; default finds the flat of the blade), flip (stored head down), keep (share of the surface a loose piece needs to stay), taper/bend/scale (reshape),
stretch ((from, to, times): a longer handle; shares of the length), string (a new bowstring; the old stubs are dropped by keep), about (blade to the other side), crisp (sharper paint)
swap ({what the pass takes it for: what it is}), zones ([(material, from, to (shares of the height), furthest from the axis (m) or None, 'x>m')]), sat, dark, light, src (how much of the old picture shows), relief, ink, wear, grit, rust, blood (0..1), glow ((r, g, b), how much). Materials: finish.MATS."""
import os, sys
import numpy as np
from numba import njit
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path[:0] = [ROOT, os.path.join(ROOT, 'tools', 'meshy'), os.path.join(ROOT, 'tools', 'borrow')]
from tools.forge import forge as FG
import intake as I, finish
EXT = os.environ.get('SISTERS', '/home/user/agilancer'); 
# how our own are painted (tools/borrow/measure.py): lightness at 2, 10, 50, 90, 98 of 100, the most colour, roughness at 10, 50, 90
LOOK = dict(default=((.10, .19, .34, .53, .70), .50, (.38, .46, .60)), axe=((.12, .20, .32, .50, .66), .44, (.39, .46, .60)), shield=((.09, .16, .29, .46, .64), .56, (.44, .51, .62)), staff=((.13, .22, .38, .55, .72), .52, (.36, .42, .58)), blade=((.16, .27, .45, .61, .76), .46, (.35, .41, .54)), lance=((.14, .25, .37, .53, .70), .44, (.37, .42, .54)), bow=((.14, .26, .42, .60, .74), .42, (.40, .47, .60)))
SLIM = dict(axe=(.92, .80), mace_a=(.90, .90), mace_b=(.90, .90), sword=(.94, .74), dagger=(.94, .74), spear=(.88, .80), lance=(.90, .90), staff=(.90, .90), wand=(.92, .92), kite=(1, .85), tower=(1, .85), bow=(1, .78), rang=(1, .72))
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
    # the fat goes: flat things lose depth, round ones a little of both; then a clean mesh and a new coat (finish.py)
    sx, sz = r.get('slim', SLIM.get(r['kind'], (1, 1))); V = V * [sx, 1, sz]; N = N / [sx, 1, sz]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    if r.get('string'): F = unstrung(V, F, r.get('near', .034))
    tex = dict(base=sheet(base, base.width, .5), orm=sheet(orm, orm.width, (1, .8, 0)) if orm is not None else np.full((8, 8, 3), (1, .8, 0), np.float32)); n0 = len(F)
    if nm is not None: tex['normal'] = sheet(nm, nm.width, (.5, .5, 1))
    K = finish.rebake(V, N, UV, F, tex, poly=r.get('poly', 4200), S=r.get('S', 768)); T = finish.sheets(finish.paint(K, dict(r), LOOK[LIKE.get(r['kind'], r['kind'] if r['kind'] in LOOK else 'default')])); V, N, UV, F = K['V'], K['N'], K['UV'], K['F']
    if r.get('string'): V, N, UV, F = strung(V, N, UV, F)
    F, L = finish.levels(V, F)
    I.write(name, V, N, UV, F, np.ones((len(V), 1)), ['root'], {'root': np.zeros(3)}, T, height=round(float(H), 3), parents={'root': None}, lods=L, kind=r['kind'], box=[[round(float(x), 3) for x in V.min(0)], [round(float(x), 3) for x in V.max(0)]])
    return f"{name:22s} {n0:6d} -> {[l[1] // 3 for l in L]} triangles, {gone} crumbs dropped, {os.path.getsize(os.path.join(FG.OUT, name + '.glb')) // 1024} KB, {K['made']}"


def unstrung(V, F, near):
    """Take out the old string: thin strands near the straight line between the tips, away from the limbs' ends."""
    y = V[:, 1]; H = np.ptp(y); T = []
    for q in (y > y.max() - .05 * H, y < y.min() + .05 * H): p = V[q]; T.append(p[np.argmax(np.abs(p[:, 0]))])
    a, b = T; c = V[F].mean(1); t = np.clip(((c - b) @ (a - b)) / ((a - b) @ (a - b)), 0, 1); d = np.linalg.norm(c - (b + t[:, None] * (a - b)), axis=1); cut = (d < near * H) & (t > .07) & (t < .93); F = F[~cut]; return whole(V, F, .03)[0]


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
    log = os.path.join(ROOT, 'tools', 'tests', 'out', 'bring_' + hashlib.md5(FG.OUT.encode()).hexdigest()[:6] + '.json'); was = json.load(open(log)) if os.path.exists(log) else {}; code = ''.join(inspect.getsource(f) for f in (bring, strung, unstrung, whole, finish)); key = {n: hashlib.md5((code + repr(sorted(r.items()))).encode()).hexdigest() for n, r in RECIPES.items()}
    todo = [(n, RECIPES[n]) for n in (a or RECIPES) if force or was.get(n) != key[n] or not os.path.exists(os.path.join(FG.OUT, n + '.glb'))]; print(len(todo), 'to make')
    with mp_.get_context('fork').Pool(min(jobs, max(1, len(todo)))) as P:
        for l in P.imap_unordered(job, todo): print(l, flush=True); n = l.split()[0]; was[n] = key[n]
    json.dump(was, open(log, 'w'))
