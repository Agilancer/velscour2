"""What the four-footed and the many-legged carry or have grown (rounds 35 and 36): copper on the storm tortoise, the ferry on the toad, the cage on the elephant, the veil of the hound, the husbands of the duchess, the seam of the emperor's wing cases, a hump and larger antlers.
Told in metres of the baked body like everything in things.py (which takes this list into its own); places on the skin are looked for with things.ray."""
import math
import numpy as np
from mathutils import Vector
import things as T
from things import B_, KINDS, slab, stuff, tube

COPPER = lambda **k: stuff('copper', (.17, .070, .034), (.52, .27, .145), .36, 1., scale=(5, 5, 9), bump=.35, **k)
GREEN = lambda **k: stuff('verdigris', (.040, .070, .060), (.165, .27, .225), .85, .15, scale=(7, 7, 7), bump=.8, **k)
OLDWOOD = lambda **k: stuff('ferrywood', (.022, .017, .012), (.165, .125, .085), .84, 0, scale=(16, 16, 1.1), bump=1., **k)
unit = lambda v: np.array(v, float) / (np.linalg.norm(v) + 1e-9)


def arc(p, q, s, n=8):
    """A bow through three points."""
    p, q, s = (np.array(v, float) for v in (p, q, s)); return [p * (1 - t) ** 2 + 2 * q * t * (1 - t) + s * t * t for t in np.linspace(0, 1, n)]


def rods(b, L, thick=.085, seed=3):
    """Copper driven into a shell to draw the lightning: each (x, z, how long, leaning to x, leaning to z), its foot green, its point bright and a little bent."""
    g = np.random.default_rng(seed)
    for x, z, l, lx, lz in L:
        h = T.ray(np.array([x, 6., z]), np.array([0, -1., 0]))
        if h is None: continue
        q, n = h; d = unit([lx, 1, lz]); w = thick * l + .010; bow = unit(g.normal(size=3)) * l * .10; P = [q - d * .07 + d * (l + .07) * t + bow * t * t for t in np.linspace(0, 1, 9)]; R = [w * k for k in (1.05, 1.0, .92, .84, .76, .64, .48, .28, .02)]
        tube(b, [B_(p) for p in P[:4]], [r * 1.02 for r in R[:4]], 7, mat=1); tube(b, [B_(p) for p in P[3:]], R[3:], 7, mat=0)
        for t in (.02, .10): c = q + d * l * t; tube(b, [B_(c - d * .012), B_(c + d * .012)], [w * 1.75, w * 1.6], 8, mat=1)
    return [COPPER(), GREEN()]


def limp(m, pose):
    """One of the game's own people in another attitude: {bone: (degrees about x, y, z)}, each on top of what carries it; x: forwards for what stands up (-x for a leg). 'seat': how far the floor is under the pelvis."""
    from into import about; G = m['G'].g; names, jp = m['names'], np.asarray(m['jp'], float); par = {}
    for z in G['nodes']:
        for c in z.get('children', ()): par[G['nodes'][c].get('name')] = z.get('name')
    R, p = {}, {}
    for i, n in enumerate(names):
        q = par.get(n) if par.get(n) in names else None; R[n] = (R[q] if q else np.eye(3)) @ about(*pose.get(n, (0, 0, 0))); p[n] = p[q] + R[q] @ (jp[i] - jp[names.index(q)]) if q else jp[i]
    V = np.asarray(m['V'], float); out = np.zeros_like(V); W = m['W'] / m['W'].sum(1, keepdims=True)
    for k in range(4):
        for i in np.unique(m['J'][:, k]): j = m['J'][:, k] == i; n = names[i]; out[j] += W[j, k:k + 1] * (p[n] + (V[j] - jp[i]) @ R[n].T)
    return out - p['hips'] + [0, pose.get('seat', .12), 0]


def cage(b, x=.52, z0=-.86, z1=.41, y=2.535, h=.92, seed=8):
    """A travelling gaol: a floor of boards with gaps, bars of iron and of thigh bones, one side pushed outwards from within, the door hanging from one hinge, straw and what has run out of them. mats: the bloody boards, iron, bone, straw, clean posts."""
    g = np.random.default_rng(seed); n = 8; w = 2 * x / n
    for i in range(n):
        a = -x + w * (i + .5); e0, e1 = z0 - g.uniform(-.01, .05), z1 + g.uniform(-.05, .02); k = w * g.uniform(.40, .46); t = y + g.uniform(-.012, .012); lean = g.uniform(-.01, .01); L = []
        for zz in (e0, e1): L.append([b.verts.new(B_((a + s * k + lean * (1 if zz == e0 else -1), t + u, zz))) for s, u in ((-1, -.03), (1, -.03), (1, 0), (-1, 0))])
        for q in range(4): f = b.faces.new((L[0][q], L[0][(q + 1) % 4], L[1][(q + 1) % 4], L[1][q])); f.material_index = 0
        b.faces.new(L[0][::-1]).material_index = 0; b.faces.new(L[1]).material_index = 0
    top = y + h; X, Z0, Z1 = x + .02, z0 + .02, z1 - .02
    def bar(p, q, r, mat, out=(0, 0, 0), nn=6, s=5): m = (np.array(p) + q) / 2 + np.array(out, float) * 2; tube(b, [B_(c) for c in arc(p, m, q, nn)], [r * (1.7 if mat == 2 and i in (0, nn - 1) else 1.) for i in range(nn)], s, mat=mat)
    for sx in (-1, 1):
        for zz in (Z0, Z1): bar((sx * X, y - .10, zz), (sx * X, top + g.uniform(.03, .12), zz), .030, 4, nn=3, s=6)
    for yy, r in ((top, .017), (y + h * .52, .013)):
        for sx in (-1, 1): bar((sx * X, yy, Z0), (sx * X, yy, Z1), r, 1, out=(.10 if sx < 0 and yy < top else 0, 0, 0) if sx > 0 else ((-.11, 0, -.02) if yy < top else (-.03, -.03, 0)), nn=7)
        bar((-X, yy, Z1), (X, yy, Z1), r, 1, nn=3); yy == top and bar((-X, yy, Z0), (X, yy, Z0), r, 1, nn=3)
    for sx, k in ((-1, 7), (1, 7)):                                        # its right side is the one they pushed at
        for i in range(k):
            zz = Z0 + (Z1 - Z0) * (i + 1) / (k + 1) + g.uniform(-.02, .02); m = 2 if (i + (sx > 0)) % 3 == 1 else 1
            if sx < 0 and i == 3: bar((-X, y, zz), (-X - .16, y + h * .40, zz + .03), .014, 1, out=(-.04, .02, 0)); continue          # torn off
            push = math.exp(-((i - 3) / 1.5) ** 2) * .16 if sx < 0 else 0; bar((sx * X, y, zz), (sx * X, top, zz + g.uniform(-.03, .03)), .021 if m == 2 else .014, m, out=(-push + g.normal(0, .006), 0, g.normal(0, .012) - (i - 3) * push * -.35), nn=7)
    for i in range(6): q = -X + 2 * X * (i + 1) / 7; bar((q, y, Z1), (q + g.uniform(-.03, .03), top, Z1), .014 if i % 3 else .020, 1 if i % 3 else 2, out=(0, 0, g.normal(0, .008)))
    for i in range(3): zz = Z0 + (Z1 - Z0) * (i + 1) / 4; bar((-X, top, zz), (X, top + .02, zz + g.uniform(-.05, .05)), .016 if i != 1 else .022, 1 if i != 1 else 2, out=(0, .05, 0))
    for q in (-X + .13, X - .13): bar((q, top, Z0), (q, top, Z1), .012, 1, out=(0, .055, 0))
    # behind: two bars left standing, and the door on its lower hinge
    for q in (X - .13, X - .27): bar((q, y, Z0), (q, top, Z0), .014, 1)
    c0, u, v = np.array([-X + .03, y + .10, Z0 - .02]), unit((.62, -.44, -.62)), unit((.10, .80, -.45)); D = lambda s, t: c0 + u * s + v * t
    for p, q in (((0, 0), (.62, 0)), ((0, .70), (.62, .70)), ((0, 0), (0, .70)), ((.62, 0), (.62, .70)), ((.21, 0), (.21, .70)), ((.42, 0), (.42, .70)), ((0, .36), (.62, .36))): bar(D(*p), D(*q), .015, 1, nn=3)
    for _ in range(54):
        a = np.array([g.uniform(-x, x), y + .006, g.uniform(z0, z1)]); d = unit(g.normal(size=3) * (1, .18, 1)); l = g.uniform(.10, .24); s = np.cross(d, (0, 1, 0)) * .007; q = [b.verts.new(B_(c)) for c in (a - s, a + s, a + d * l + s + (0, .03, 0), a + d * l - s + (0, .03, 0))]; b.faces.new(q).material_index = 3
        q = [b.verts.new(B_(c)) for c in (a - s * .6 + (0, .012, 0), a + s * .6 + (0, .012, 0), a + d * l + (0, .042, 0))]; b.faces.new(q[::-1]).material_index = 3
    for _ in range(9):                                                      # and some of it hangs out between the bars
        q = g.uniform(z0, z1); sx = g.choice((-1, 1)); a = np.array([sx * (x - .02), y + .01, q]); d = np.array([sx * .10, -g.uniform(.06, .16), g.uniform(-.05, .05)]); s = np.array([0, 0, .009]); b.faces.new([b.verts.new(B_(c)) for c in (a - s, a + s, a + d + s, a + d - s)]).material_index = 3
    return [OLDWOOD(stain=((.050, .008, .006), -.2, .55)), T.IRON(), T.BONE(), stuff('straw', (.10, .072, .030), (.40, .31, .15), .9, 0, scale=(20, 20, 3), bump=.4), OLDWOOD()]


def sheet(b, P, mat=0, thick=.006, holes=None):
    """A cloth out of a grid of points, (rows, columns, 3), with a back of its own; holes[i, j]: this square is torn out."""
    P = np.asarray(P, float); n, m = P.shape[:2]; a = np.gradient(P, axis=0); c = np.gradient(P, axis=1); N = np.cross(a, c); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9
    A = [[b.verts.new(B_(p)) for p in r] for r in P + N * thick / 2]; Z = [[b.verts.new(B_(p)) for p in r] for r in P - N * thick / 2]; full = lambda i, j: 0 <= i < n - 1 and 0 <= j < m - 1 and not (holes is not None and holes[i, j])
    for i in range(n - 1):
        for j in range(m - 1):
            if not full(i, j): continue
            for f in (b.faces.new((A[i][j], A[i + 1][j], A[i + 1][j + 1], A[i][j + 1])), b.faces.new((Z[i][j], Z[i][j + 1], Z[i + 1][j + 1], Z[i + 1][j]))): f.smooth = True; f.material_index = mat
            for (p, q), (u, v) in (((i, j), (-1, 0)), ((i, j), (0, -1)), ((i, j), (1, 0)), ((i, j), (0, 1))):
                if full(i + u, j + v): continue
                e = {(-1, 0): ((i, j), (i, j + 1)), (1, 0): ((i + 1, j + 1), (i + 1, j)), (0, -1): ((i + 1, j), (i, j)), (0, 1): ((i, j + 1), (i + 1, j + 1))}[(u, v)]; f = b.faces.new((A[e[0][0]][e[0][1]], A[e[1][0]][e[1][1]], Z[e[1][0]][e[1][1]], Z[e[0][0]][e[0][1]])); f.material_index = mat


def smooth(A, si, sj):
    """A blur that keeps the edges where they are."""
    from scipy.ndimage import gaussian_filter1d as g
    return g(g(A, si, axis=0, mode='nearest'), sj, axis=1, mode='nearest') if A.ndim == 3 or sj else g(A, si, axis=0, mode='nearest')


def veil(b, line, turn=0, rows=36, cols=25, clear=.014, folds=5, seed=2, thick=.005, tear=.55, waves=(1.0, .012, .050), mat='lace'):
    """One cloth over a beast, from the first station to the last: line of (top x, y, z, how far below the top its middle lies, how far the cloth hangs down on the left, on the right). It lies on the back, falls straight from where the beast is widest, in long folds, with a torn edge. Places in the frame after `turn`."""
    from into import yaw; from scipy.ndimage import maximum_filter1d; g = np.random.default_rng(seed); q = np.array(line, float); s0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q[:, :3], axis=0), axis=1))]; s = np.linspace(0, s0[-1], rows); q = np.column_stack([np.interp(s, s0, q[:, i]) for i in range(q.shape[1])]); q = smooth(q, 1.2, 0); T = q[:, :3]; A = T - np.outer(q[:, 3], (0, 1, 0)); tan = np.gradient(T, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True)
    side = np.cross((0, 1, 0), tan); side /= np.linalg.norm(side, axis=1, keepdims=True) + 1e-9; up = np.cross(tan, side); Q = np.radians(np.linspace(-100, 100, 41)); D = up[:, None] * np.cos(Q)[None, :, None] + side[:, None] * np.sin(Q)[None, :, None]; R = np.full((rows, len(Q)), np.nan)
    for i in range(rows):
        for j in range(len(Q)):
            h = T_ray(A[i], D[i, j], turn, .7); d = np.linalg.norm(h - A[i]) if h is not None else np.nan; R[i, j] = d if d < q[i, 3] * 3.4 + .05 else np.nan
    m = np.isnan(R); R[m] = np.interp(np.flatnonzero(m), np.flatnonzero(~m), R[~m]); R = np.maximum(smooth(maximum_filter1d(maximum_filter1d(R, 3, axis=0), 5, axis=1), 1.3, 2.4), R * .985) + clear; C = A[:, None] + D * R[..., None]; half = cols // 2; O = np.zeros((rows, cols, 3)); c = len(Q) // 2
    for i in range(rows):
        for w, long in ((-1, q[i, 5]), (1, q[i, 4])):
            L = [C[i, c + w * k] for k in range(c + 1)]; lat = np.array([(p - A[i]) @ side[i] * w for p in L]); e = int(np.argmax(lat)); L = L[:e + 1]; L += [L[-1] + np.array([0, -1, 0]) * k * .05 + side[i] * w * .006 * k for k in range(1, 26)]; L = np.array(L); u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; want = np.linspace(0, 1, half + 1) * long
            for k, x in enumerate(want): O[i, half + w * k] = [np.interp(x, u, L[:, a]) for a in range(3)]
    down = np.clip((T[:, None, 1] - O[..., 1]) / .35, 0, 1); ph = g.uniform(0, 6, 3); t = np.linspace(0, 1, rows)[:, None]; v = np.linspace(-1, 1, cols)[None]; W = np.sin(t * folds * 6.28 * waves[0] + ph[0] + v * 1.1) + .5 * np.sin(t * folds * 10.7 + ph[1] - v * 2.0); O = O + (side[:, None] * np.sign(v)[..., None]) * (W * (waves[1] + waves[2] * down ** 1.5) * down)[..., None]; O[..., 1] += .004 * np.sin(v * 9 + ph[2]) * (1 - down)
    z = g.uniform(-.55, .30, (rows, 2)) * tear * .20; z[::2] += .05 * tear
    for e, i, k in ((0, 1, 2), (cols - 1, cols - 2, cols - 3)): O[:, e, 1] += z[:, int(e > 0)]; O[:, i, 1] += z[:, int(e > 0)] * .35          # the hem hangs in points
    O[0] += tan[0] * g.uniform(-.03, .012, cols)[:, None]; O[-1] += tan[-1] * g.uniform(-.02, .05, cols)[:, None]
    sheet(b, yaw(O.reshape(-1, 3), -turn).reshape(O.shape), 0, thick); return [CLOTHS[mat]()]


def T_ray(a, d, turn, far):
    """The outermost skin in a direction, looked for from outside, told in the frame after `turn`."""
    from into import yaw; o = yaw(np.array([a + d * far]), -turn)[0]; h = T.ray(o, yaw(np.array([-d]), -turn)[0]); return yaw(np.array([h[0]]), turn)[0] if h is not None else None


def train(b, L, turn=0, seed=5, wide=.09, rows=12, cols=6, mat='lace', thick=.005):
    """Torn ends of a cloth that drag behind: each a line of points (x, y, z), narrower and more ragged towards its end."""
    from into import yaw; g = np.random.default_rng(seed)
    for l in L:
        q = np.array(l, float); s0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; s = np.linspace(0, s0[-1], rows); q = smooth(np.column_stack([np.interp(s, s0, q[:, i]) for i in range(3)]), .8, 0); v = np.linspace(-1, 1, cols); tan = np.gradient(q, axis=0); e = np.cross(tan, (.25, .3, 1)); e = np.array([1., 0, 0]) + 0 * e; t = np.linspace(0, 1, rows); w = wide * (1 - .35 * t ** 2); ph = g.uniform(0, 6)
        O = q[:, None] + e[:, None] * (w[:, None] * v[None])[..., None]; O[..., 2] += .022 * np.sin(v[None] * 4.4 + t[:, None] * 3 + ph) * (.4 + t[:, None]); f = np.where(np.arange(cols) % 2, 1, -.6) * g.uniform(.6, 1.3, cols); O[-1, :, 1] += .085 * f; O[-2, :, 1] += .03 * f; O[..., 0] += .018 * np.sin(t[:, None] * 9 + ph) * t[:, None] * np.sign(v)[None]; sheet(b, yaw(O.reshape(-1, 3), -turn).reshape(O.shape), 0, thick)
    return [CLOTHS[mat]()]


def windows(b, L, seed=7):
    """Clear amber set in a back with a dark thing in each: (from (x, y, z), towards (x, y, z), how wide, what: 'hand', 'bug', 'wing', 'leaf'). mats: amber, the dark thing, the poured rim."""
    g = np.random.default_rng(seed)
    for p, d, r, what in L:
        h = T.ray(np.array(p, float), unit(d))
        if h is None: continue
        q, n = h; n = unit(n * .6 - unit(d) * .7); u = unit(np.cross(n, (0, .2, 1))); v = np.cross(n, u); n_ = 16; way = lambda a: (u * math.cos(a) * 1.15 + v * math.sin(a) * .88) * r * (1 + .05 * math.sin(3 * a + p[2]))
        def low(a, k):                                                      # how deep the skin lies under this point of the rim
            z = T.ray(q + way(a) * k + n * .5, -n); return max(-r * .9, min(r * .5, float((z[0] - q) @ n))) if z is not None else -r * .5
        foot = [low(2 * math.pi * i / n_, 1.) for i in range(n_)]; rings = []
        for t, k in ((0, 1.), (.45, .90), (.75, .66), (.93, .36)): rings.append([b.verts.new(B_(q + n * ((foot[i] - .03) * (1 - t) ** 1.5 + r * .40 * t) + way(2 * math.pi * i / n_) * k)) for i in range(n_)])
        for a, c in zip(rings, rings[1:]):
            for i in range(n_): f = b.faces.new((a[i], a[(i + 1) % n_], c[(i + 1) % n_], c[i])); f.smooth = True; f.material_index = 0
        f = b.faces.new(rings[-1]); f.smooth = True; f.material_index = 0
        pts = [q + n * (foot[i % n_] + .012) + way(2 * math.pi * i / n_) * 1.03 for i in range(n_ + 1)]; tube(b, [B_(c) for c in pts], [r * (.15 + .05 * math.sin((i % n_) * 1.9)) for i in range(n_ + 1)], 6, mat=2, cap=False)
        top = lambda x, y: q + n * (r * .40 * max(0, 1 - (x * x + y * y) * .72) ** .8 + .006) + (u * x * 1.15 + v * y * .88) * r; line = lambda c, w: tube(b, [B_(top(*k)) for k in c], [r * w * (1.25 - .55 * i / (len(c) - 1)) for i in range(len(c))], 5, mat=1, flat=.55)
        if what == 'hand':
            line([(-.62, -.10), (-.35, -.05), (-.05, 0)], .15)
            for k in range(5): a = -.85 + k * .40; line([(-.05, 0), (.22 * math.cos(a) + .02, .26 * math.sin(a)), (.56 * math.cos(a * .8), .54 * math.sin(a))], .052)
        elif what == 'bug':
            line([(-.42, 0), (-.18, .02), (.10, 0), (.34, -.03)], .15)
            for x in (-.12, .05, .2):
                for w in (-1, 1): line([(x, 0), (x + .10 * (x > 0) - .06, w * .34), (x + .22 * (x > 0) - .16, w * .60)], .032)
        elif what == 'wing':
            for k in range(6): a = -.55 + k * .24; line([(-.45, -.12), (-.1 + .12 * math.cos(a), .30 * math.sin(a) - .05), (.62 * math.cos(a), .62 * math.sin(a))], .060)
        else:
            line([(-.6, -.2), (0, 0), (.6, .16)], .035)
            for x in (-.35, -.1, .15, .35):
                for w in (-1, 1): line([(x, x * .3), (x + .16, x * .3 + w * .34 * (1 - abs(x)))], .055)
    return [stuff('honey', (.34, .15, .020), (.70, .39, .080), .12, 0, scale=(3, 3, 3), bump=.05), stuff('inclusion', (.006, .004, .003), (.022, .012, .007), .35, 0, bump=.2), stuff('resin', (.17, .072, .012), (.42, .20, .040), .18, 0, scale=(4, 4, 4), bump=.3)]


def mane(b, rows, mat='fur', seed=3, wide=.13):
    """Hair that stands: rows of (from (x, z), to (x, z), how many, how long: a list, how scattered, leaning back so far). Every tuft a blade with a bend in it."""
    g = np.random.default_rng(seed)
    for (x0, z0), (x1, z1), n, long, loose, lean in rows:
        for k in range(n):
            t = (k + g.uniform(.1, .9)) / n; p = np.array([x0 + (x1 - x0) * t + g.normal(0, loose), 0, z0 + (z1 - z0) * t]); h = T.ray(p + (0, 20, 0), np.array([0, -1., 0]))
            if h is None: continue
            q, nn = h; l = np.interp(t, np.linspace(0, 1, len(long)), long) * g.uniform(.65, 1.2); d = unit(nn * .7 + np.array([0, .5, -lean]) + g.normal(0, .16, 3)); bow = np.array([g.normal(0, .12), -.10, -.30]); s = np.linspace(0, 1, 5); w = wide * l; P = [B_(q - d * l * .12 + d * l * i + bow * l * i * i) for i in s]; tube(b, P, [w * f for f in (.8, 1., .80, .45, .03)], 4, mat=0, flat=.42)
    return [CLOTHS[mat]()]


CLOTHS = dict(lace=lambda: stuff('lace', (.37, .365, .355), (.55, .545, .53), .90, 0, scale=(2.2, 2.2, 2.2), bump=.12), fur=lambda: stuff('silverfur', (.055, .058, .068), (.42, .43, .46), .85, 0, scale=(8, 8, 2.0), bump=.6))


def ferry(b, z0=-.66, z1=.84, w=.60, y=1.02, h=.44, seed=4):
    """A ferry boat turned over a toad's back: a keel, five strakes a side lapped like tiles, one stove in from within on the left (its hump comes through), one broken on the right with the ferryman's fingers over the edge, ribs in the holes, loose boards over the side, nails. mats: wood, dark inside, nail, hide, dead skin."""
    g = np.random.default_rng(seed); wide = lambda z: w * (.80 + .20 * math.sin(math.pi * min(1, (z - z0) / .62) / 2)) * (1 if z < .30 else max(.10, 1 - ((z - .30) / (z1 - .30)) ** 2.0 * .93)); high = lambda z: h * (1 - .10 * abs((z - .05) / .7) ** 2) * (1 if z < .45 else 1 - .22 * ((z - .45) / .4) ** 2)
    at = lambda z, a, out=0.: np.array([(wide(z) + out) * math.sin(a), y + (high(z) + out) * math.cos(a) ** .92 if a < 1.57 else y, z]); N = 5; E = [.10 + (1.52 - .10) * k / N for k in range(N + 1)]
    def strake(s, k, a, c, ragged=(0, 0)):
        n = max(3, int((c - a) / .10) + 1); Z = np.linspace(a, c, n); P = []
        for i, z in enumerate(Z):
            e0, e1 = E[k] - .015, E[k + 1] + .035; r0 = (g.uniform(-.05, .03) if (i == 0 and ragged[0]) or (i == n - 1 and ragged[1]) else 0); p0, p1 = at(z + r0, e0, .004), at(z - r0 * .7, e1, .030 + .004 * math.sin(k * 7 + i)); m = (p0 + p1) / 2 + unit((p0 + p1) / 2 - (0, y - .2, z)) * .006; P.append([q * (s, 1, 1) for q in (p0, m, p1)][::s])
        sheet(b, P, 0, .026)
    for s in (1, -1):
        for k in range(N):
            a, c = z0 + g.uniform(-.03, .04), z1 - .03 - .02 * k + g.uniform(-.02, .02)
            if s == 1 and k in (1, 2): strake(s, k, a, -.16 - .06 * k, (0, 1)); strake(s, k, .24 + .05 * k, c, (1, 0))
            elif s == -1 and k == 2: strake(s, k, a, -.34, (0, 1)); strake(s, k, -.02, c, (1, 0))
            elif s == -1 and k == 4: strake(s, k, -.30, c, (1, 0))
            else: strake(s, k, a, c)
            for z in np.linspace(z0 + .10, z1 - .22, 6):
                if (s == 1 and k in (1, 2) and -.30 < z < .38) or (s == -1 and k == 2 and -.40 < z < .05): continue
                q = at(z + g.uniform(-.01, .01), E[k + 1] - .02, .030) * (s, 1, 1); d = unit(q - (0, y - .1, z)); tube(b, [B_(q - d * .01), B_(q + d * .012)], [.013, .007], 5, mat=2)
        rail = [at(z, 1.50, .040) * (s, 1, 1) for z in np.linspace(z0 - .02, z1 - .02, 13)]; tube(b, [B_(p + (0, .02 * math.sin(i * 1.3), 0)) for i, p in enumerate(rail)], [.028] * 13, 5, mat=0)
        for i in range(3 if s < 0 else 2):                                    # boards that hang over its side
            z = (-.42, .05, .42)[i] + g.uniform(-.05, .05); p = at(z, 1.46, .05) * (s, 1, 1); l = g.uniform(.30, .44); d = unit((s * g.uniform(.10, .30), -1, g.uniform(-.35, .35))); e = unit(np.cross(d, (s, 0, 0))) * .05; sheet(b, [[p - d * .12 - e, p - d * .12 + e], [p + d * l * .5 - e * 1.05, p + d * l * .5 + e], [p + d * l - e * .9, p + d * (l + g.uniform(.03, .08)) + e * .7]], 0, .024)
    keel = [np.array([0, y + high(z) + .020, z]) for z in np.linspace(z0 - .04, z1 - .06, 12)] + [np.array([0, y + high(z1) * .62, z1 + .02]), np.array([0, y + .10, z1 + .07])]; tube(b, [B_(p) for p in keel], [.036] * 12 + [.034, .028], 5, mat=0)
    # the inside, black, under every gap; ribs
    P = [[at(z, a, -.030) if a >= 0 else at(z, -a, -.030) * (-1, 1, 1) for a in np.linspace(-1.5, 1.5, 11)] for z in np.linspace(z0 + .03, z1 - .06, 9)]; sheet(b, P, 1, .01)
    for z in (-.10, .06, .22, -.22): a = np.linspace(.12, 1.45, 8); s = -1 if z == -.22 else 1; tube(b, [B_(at(z, k, -.012) * (s, 1, 1)) for k in a], [.022] * 8, 5, mat=0)
    P = [[at(z0 + .015, a, -.01) if a >= 0 else at(z0 + .015, -a, -.01) * (-1, 1, 1) for a in np.linspace(-1.5, 1.5, 9)], [np.array([x, y - .02, z0 + .02]) for x in np.linspace(-.44, .44, 9)]]; sheet(b, P, 0, .03)          # its square stern
    # the hump that broke it
    c = at(.04, (E[1] + E[3]) / 2, -.06); n = unit(c - (0, y - .15, .04)); u = np.array([0, 0, 1.]); v = np.cross(n, u); R = []
    for t, k in ((0, 1.), (.4, .94), (.72, .72), (.93, .36)): R.append([b.verts.new(B_(c + n * .17 * t + (u * math.cos(a) * .22 + v * math.sin(a) * .15) * k * (1 + .06 * math.sin(3 * a)))) for a in (2 * math.pi * i / 12 for i in range(12))])
    for p, q in zip(R, R[1:]):
        for i in range(12): f = b.faces.new((p[i], p[(i + 1) % 12], q[(i + 1) % 12], q[i])); f.smooth = True; f.material_index = 3
    f = b.faces.new(R[-1]); f.material_index = 3; f.smooth = True
    for _ in range(9): a, k = g.uniform(0, 6.28), g.uniform(.2, .85); q = c + n * (.17 * (1 - k ** 3) + .0) + (u * math.cos(a) * .22 + v * math.sin(a) * .15) * k; tube(b, [B_(q - n * .02), B_(q + n * .012), B_(q + n * .026)], [.028, .024, .008], 6, mat=3)
    # the ferryman's hand
    o = at(-.18, E[3], .030) * (-1, 1, 1); d = unit(o - (0, y, -.18)); dn = unit((-.62, -.75, 0))
    for i in range(4): z = -.27 + i * .050; k = [0, .012, .010, -.006][i]; b0 = np.array([o[0], o[1], z]) - dn * .05 - d * .03; tube(b, [B_(q) for q in (b0, b0 + d * .055, b0 + d * .060 + dn * (.055 + k), b0 + d * .040 + dn * (.105 + k), b0 + d * .012 + dn * (.125 + k))], [.017, .018, .016, .014, .008], 6, mat=4)
    b0 = np.array([o[0], o[1], -.06]) - dn * .05 - d * .03; tube(b, [B_(q) for q in (b0, b0 + d * .05 + (0, 0, .01), b0 + d * .05 + dn * .05 + (0, 0, .03), b0 + d * .03 + dn * .08 + (0, 0, .035))], [.020, .019, .016, .008], 6, mat=4)
    return [OLDWOOD(), stuff('bilge', (.004, .004, .003), (.012, .010, .007), .95, 0), T.IRON(), stuff('toadhide', (.055, .050, .020), (.20, .165, .075), .55, 0, scale=(7, 7, 7), bump=.9), stuff('coldskin', (.085, .082, .086), (.31, .275, .245), .55, 0, scale=(9, 9, 9), bump=.25)]


def elytron(b, side=1, c=(0, 1.95, -.42), ribs=6, clear=.035, longer=1.10, rows=70, cols=64):
    """One wing case over a round back: from the collar to a tip at the rear, a deep seam in the middle with raised lips, ribs that run beside it from front to back and die out before the rim. side: 1 its left, -1 its right. mats: shell, gilt lip, the skin under it."""
    from scipy.ndimage import median_filter; c = np.array(c, float); la = np.radians(np.linspace(28, 176, rows)); t = np.linspace(0, 1, cols); R = np.full((rows, cols), np.nan); V = np.zeros((rows, cols))
    for i, l in enumerate(la):
        top = np.radians(97 + 70 * np.clip((math.degrees(l) - 100) / 70, 0, 1) ** 1.3)
        for j in range(cols):
            v = V[i, j] = .02 + (top - .02) * t[j]; d = np.array([side * math.sin(l) * math.sin(v), math.sin(l) * math.cos(v), math.cos(l)]); h = T.ray(c + d * 4, -d); r = np.linalg.norm(h[0] - c) if h is not None else np.nan; R[i, j] = r if r < 1.75 else np.nan
    for i in range(rows):
        m = np.isnan(R[i])
        if m.any() and not m.all(): R[i, m] = np.interp(np.flatnonzero(m), np.flatnonzero(~m), R[i, ~m])
    R = smooth(median_filter(R, 9, mode='nearest'), 2.5, 2.5) + clear; L = la[:, None]; D = np.stack([side * np.sin(L) * np.sin(V), np.sin(L) * np.cos(V), np.broadcast_to(np.cos(L), V.shape)], -1); s = np.linspace(0, 1, rows)[:, None]; along = np.clip((s - .03) / .10, 0, 1) * np.clip((.95 - s) / .25, 0, 1)
    rib = np.maximum(0, np.cos((t * (ribs + .5) + .02) * 2 * math.pi)) ** 5 * np.clip((.97 - t) / .30, 0, 1); lip = np.exp(-((t - .035) / .028) ** 2); R = R + .040 * rib[None] * along + .050 * lip[None] * np.clip(s / .06, 0, 1) - .075 * np.exp(-(t / .013) ** 2)[None]; P = c + D * R[..., None]; back = np.clip(-(P[..., 2] - c[2]) / 1.1, 0, 1.2); P[..., 2] -= (longer - 1) * 1.55 * back ** 1.5
    A = [[b.verts.new(B_(p)) for p in r] for r in P]; n = (12, 10); I = np.linspace(0, rows - 1, n[0]).astype(int); J = np.linspace(0, cols - 1, n[1]).astype(int); Q = c + (P - c) * .955; Z = [[b.verts.new(B_(Q[i, j])) for j in J] for i in I]
    gold = lambda j: 1 if t[j] < .055 or t[j] > .965 else 0
    for i in range(rows - 1):
        for j in range(cols - 1): f = b.faces.new((A[i][j], A[i][j + 1], A[i + 1][j + 1], A[i + 1][j])[::side]); f.smooth = True; f.material_index = gold(j)
    for i in range(n[0] - 1):
        for j in range(n[1] - 1): f = b.faces.new((Z[i][j], Z[i + 1][j], Z[i + 1][j + 1], Z[i][j + 1])[::side]); f.smooth = True; f.material_index = 2
    ring = [(i, 0) for i in range(rows)] + [(rows - 1, j) for j in range(1, cols)] + [(i, cols - 1) for i in range(rows - 2, -1, -1)] + [(0, j) for j in range(cols - 2, 0, -1)]; near = lambda i, j: (int(np.argmin(np.abs(I - i))), int(np.argmin(np.abs(J - j))))
    for p, q in zip(ring, ring[1:] + ring[:1]):
        u, v = near(*p), near(*q); w = [A[p[0]][p[1]], A[q[0]][q[1]], Z[v[0]][v[1]]] + ([Z[u[0]][u[1]]] if u != v else []); f = b.faces.new(w[::-side]); f.material_index = 1; f.smooth = True
    return [stuff('elytron', (.010, .026, .024), (.040, .092, .080), .24, .35, scale=(3, 3, 3), bump=.10), stuff('oldgilt', (.10, .055, .018), (.44, .27, .085), .42, .85, scale=(6, 6, 6), bump=.4), stuff('underwing', (.030, .010, .006), (.12, .045, .022), .5, 0, scale=(4, 4, 4), bump=.3)]


def cocoons(b, L, seed=6):
    """Husbands, sewn into silk and hung on her: each from the head (a point outside, looked at along -d) to the feet: (head x, y, z, feet x, y, z, thick, what looks out: 'hand', 'shoe', ''). The points are laid on the skin from the outside, from the middle c. mats: silk, thread, dead skin, leather."""
    g = np.random.default_rng(seed); c = np.array([0, 2.2, -.6]); W = [(-.02, .05), (.03, .52), (.10, .62), (.17, .50), (.25, .86), (.36, 1.0), (.50, .84), (.62, .88), (.76, .70), (.90, .48), (.97, .38), (1.02, .10)]; n = 16
    def lie(p, out): d = unit(np.array(p) - c); h = T.ray(c + d * 4, -d); q = h[0] if h is not None else c + d; return q + d * out, d
    for hx, hy, hz, fx, fy, fz, w, what in L:
        a, z = np.array([hx, hy, hz]), np.array([fx, fy, fz]); S = [lie(a + (z - a) * min(1, max(0, t)), w * .52) for t in np.linspace(0, 1, 9)]; C = lambda t: tuple(np.array([np.interp(t, np.linspace(0, 1, 9), [q[k][i] for q in S]) for i in range(3)]) for k in (0, 1)); tan = unit(S[-1][0] - S[0][0]); long = np.linalg.norm(S[-1][0] - S[0][0]); R = []
        for t, r in W:
            o, d = C(t); o = o + tan * long * min(0, t) + tan * long * max(0, t - 1); d = unit(d - tan * (d @ tan)); e = np.cross(tan, d); R.append([b.verts.new(B_(o + (e * math.cos(q) * 1.12 + d * math.sin(q) * (.90 if t > .2 else 1.0)) * w * r * (1 + .05 * math.sin(3 * q + t * 20)))) for q in (2 * math.pi * k / n for k in range(n))])
        for p, q in zip(R, R[1:]):
            for k in range(n): f = b.faces.new((p[k], p[(k + 1) % n], q[(k + 1) % n], q[k])); f.smooth = True; f.material_index = 0
        b.faces.new(R[0][::-1]).material_index = 0; b.faces.new(R[-1]).material_index = 0
        for t0 in (.045, .175, .21, .30, .44, .57, .68, .82, .93):          # the thread, round and round, a little askew
            r = np.interp(t0, [q[0] for q in W], [q[1] for q in W]); K = []; sk = g.uniform(-.05, .05)
            for k in range(13): q = 2 * math.pi * k / 12; o, d = C(t0 + sk * math.sin(q)); d = unit(d - tan * (d @ tan)); e = np.cross(tan, d); K.append(B_(o + (e * math.cos(q) * 1.12 + d * math.sin(q) * .92) * w * (r + .03)))
            tube(b, K, [w * .045] * 13, 4, mat=1, cap=False)
        for t0 in (.12, .36, .66, .95):                                      # and what holds it on her
            for s in (-1, 1): o, d = C(t0); e = np.cross(tan, d); p = o + e * s * w * .7; q, _ = lie(o + e * s * w * g.uniform(1.7, 2.5) + tan * g.uniform(-.12, .12), .004); tube(b, [B_(p), B_((p + q) / 2 + d * -.01), B_(q)], [w * .06, w * .035, w * .07], 4, mat=1)
        if what == 'hand':
            o, d = C(.42); e = np.cross(tan, d); p = o + d * w * .75 + e * w * .3; u = unit(d * .75 + e * .55 + tan * .55); tube(b, [B_(p), B_(p + u * .11), B_(p + u * .20 + tan * .02)], [.040, .032, .028], 7, mat=2); q = p + u * .20 + tan * .02; m = unit(u * .6 + tan * .8); side = unit(np.cross(m, d)); tube(b, [B_(q), B_(q + m * .05), B_(q + m * .09)], [.030, .044, .036], 7, mat=2, flat=.6)
            for k in range(5): f0 = q + m * (.085 if k else .03) + side * (k - 2) * .017; m2 = unit(m + side * (k - 2) * .16 - d * .15); l = (.055, .085, .095, .088, .065)[k]; tube(b, [B_(f0), B_(f0 + m2 * l * .55), B_(f0 + unit(m2 - d * .7) * l)], [.0115, .0105, .006], 5, mat=2)
        elif what == 'shoe':
            o, d = C(.98); e = np.cross(tan, d); p = o + d * w * .12 + e * w * .2; tube(b, [B_(p - tan * .10), B_(p + tan * .04), B_(p + tan * .10)], [.045, .038, .042], 8, mat=2); q = p + tan * .12; u = unit(d * .9 + tan * .35); tube(b, [B_(q - u * .06), B_(q), B_(q + u * .07), B_(q + u * .15), B_(q + u * .19)], [.040, .050, .044, .046, .016], 8, mat=3, flat=.75); tube(b, [B_(q - u * .055 + tan * .03), B_(q - u * .05 + tan * .075)], [.030, .026], 6, mat=3)
    return [stuff('silk', (.29, .275, .25), (.50, .48, .44), .55, 0, scale=(9, 9, 9), bump=.45), stuff('thread', (.40, .385, .35), (.62, .60, .56), .45, 0, scale=(20, 20, 20), bump=.2), stuff('coldskin', (.085, .082, .086), (.31, .275, .245), .55, 0, scale=(9, 9, 9), bump=.25), stuff('shoe', (.014, .010, .008), (.060, .040, .026), .4, 0, scale=(9, 9, 9), bump=.3)]


def spinnerets(b, at=(0, 2.0, -1.40), seed=1):
    """What the thread comes out of, and a thread still hanging from it."""
    q = np.array(at, float)
    for i, (x, y, l) in enumerate(((-.10, .03, .20), (.10, .03, .20), (-.055, -.08, .16), (.055, -.08, .16), (0, .10, .11))): p = q + (x, y, .10); d = unit((x * 1.6, y * 1.2 - .25, -1)); tube(b, [B_(p), B_(p + d * (.10 + l * .4)), B_(p + d * (.10 + l) + (0, .02, 0))], [.060, .042, .014], 8, mat=0)
    for x in (-.03, .04): tube(b, [B_(q + (x, -.05, -.10)), B_(q + (x * 2, -.45, -.16)), B_(q + (x * 3, -.95, -.10)), B_(q + (x * 5, -1.35, -.02))], [.010, .008, .007, .004], 4, mat=1)
    return [stuff('blackhorn', (.010, .009, .011), (.050, .045, .050), .3, 0, bump=.3), stuff('thread', (.40, .385, .35), (.62, .60, .56), .45, 0, scale=(20, 20, 20), bump=.2)]


def studs(b, L, r=.018, mat='iron'):
    """Rivets along lines: each line of points seen from a side: ((x, y, z), (x, y, z), how many, towards (x, y, z))."""
    for p, q, n, d in L:
        for t in np.linspace(0, 1, n):
            h = T.ray(np.array(p, float) * (1 - t) + np.array(q, float) * t - unit(d) * 5, unit(d))
            if h is not None: c, k = h; tube(b, [B_(c - k * r * .5), B_(c + k * r * .35), B_(c + k * r * .8)], [r * 1.1, r, r * .45], 7, mat=0)
    return [dict(iron=T.IRON, copper=COPPER, bronze=lambda: stuff('bronze', (.16, .095, .040), (.50, .33, .15), .34, 1., scale=(6, 6, 6), bump=.3))[mat]()]


BUILT = dict(studs=studs, rods=rods, cage=cage, veil=veil, train=train, windows=windows, mane=mane, ferry=ferry, elytron=elytron, cocoons=cocoons, spinnerets=spinnerets)
