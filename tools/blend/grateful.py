"""The Grateful (docs/GRATEFUL.md): the lords of the twelve who wrote back "so very grateful". As tall as church towers, in court clothes a thousand years old, and always on their knees.

They are made as large as a man (the game makes them nine times as large) and kneeling: thighs upright, shins behind, the floor at FLOOR. What they wear is cut for that: it pools round them and drags behind.
Bones besides those of a man: hngT1, hngT2 (the train), hngA1 to 3 and hngB1 to 3 (two more arms, where there are any), hngC1 (what hangs or swings on one of them)."""
import quickbody as Q
from quickbody import *
FLOOR = .46; OWN = ''; one = (1, 1, 1)                                       # OWN: bake.py knows it
STUFFS = dict(gr_ermine=(OWN + 'linen_c.webp', .22, (1.02, .96, .84), .95, 0), gr_velvet=(OWN + 'broadcloth_c.webp', .5, (.52, .20, .19), .86, 0), gr_travel=(OWN + 'greatcoat_c.webp', .7, (.98, .74, .54), .93, 0), gr_forest=(OWN + 'broadcloth_c.webp', .5, (.30, .42, .30), .86, 0), gr_quilt=(OWN + 'linen_c.webp', .5, (.72, .70, .50), .95, 0), gr_sand=(OWN + 'linen_c.webp', .5, (.86, .62, .34), .92, 0), gr_slate=(OWN + 'broadcloth_c.webp', .5, (.36, .40, .52), .86, 0), gr_blue=(OWN + 'broadcloth_c.webp', .5, (.26, .34, .56), .82, 0), gr_rose=(OWN + 'broadcloth_c.webp', .5, (.70, .40, .42), .84, 0), gr_gilt=((.40, .29, .12), 1, one, .46, .55), gr_tail=((.030, .026, .026), 1, one, .9, 0))
CLOTHS = dict(gr_velvet=.55, gr_travel=.5, gr_forest=.55, gr_quilt=.35, gr_sand=.4, gr_slate=.5, gr_blue=.5, gr_rose=.5)
stand = Q.joints
def kneeling(h=1.9, wide=1., arm=1., leg=1., drop=.42, lean=0., neck=1., ahead=0.):
    """A man on his knees, in the air: his neck where it always is, his knees half a metre above nought."""
    at = stand(h, wide, arm, leg, drop, lean, neck, ahead); k = h / 1.9; hy = at['hips'][1]
    for s, q in ((1, 'L'), (-1, 'R')): at['thigh' + q] = V3(.105 * s * wide * k, hy - .06 * k, 0); at['shin' + q] = V3(.150 * s * wide * k, (FLOOR + .085) * k, .035 * k); at['foot' + q] = V3(.165 * s * wide * k, (FLOOR + .075) * k, -.40 * k)
    return at
Q.joints = kneeling

def pool(b, st, trim='gr_ermine', open_=34., top=.06, reach=(.30, .40, .95), band=0., folds=11, torn=.25, waist=None, puff=0., lining=None, tris=3600, tails=46, bones=True, front_y=None):
    """What falls from the hips of somebody who kneels: down to the floor, out over it, and behind him as a train. open_: degrees to either side of the middle that stay open in front, so that one sees the knees; reach: how far it lies out in front, at the side, behind; band: how much of its end is the trimming."""
    T, at, k, g = b.T, b.at, b.k, b.g; h = at['hips']; fl = FLOOR * k; nu, nv = 60, 26; a0 = math.radians(open_); y0 = h[1] + top * k; A = np.linspace(a0, TAU - a0, nu + 1); R0 = []
    for a in A: d = V3(math.sin(a), 0, math.cos(a)); x, _ = b.hit(V3(0, y0, h[2]), d); R0.append(min((float((x - h) @ d) if x is not None else .15 * k) + .016 * k, (waist or .24) * k * b.wide))
    R0 = np.array(R0); R0 = np.convolve(np.r_[R0[:2], R0, R0[-2:]], np.ones(5) / 5, 'valid'); c = np.cos(A); s = np.abs(np.sin(A)); out = np.where(c > 0, reach[0] * c ** 2 + reach[1] * s ** 2, reach[2] * c ** 2 + reach[1] * s ** 2) * k * (1 + .06 * np.sin(A * 3 + b.seed)); base = np.where(c > 0, .215 * c ** 2 + .30 * s ** 2, .56 * c ** 2 + .30 * s ** 2) * k; H = y0 - fl; V, U = [], []; ld = np.r_[0, np.cumsum(np.hypot(*np.diff(np.array([np.sin(A) * .3, np.cos(A) * .3]), axis=1)))]
    for j in range(nv + 1):
        t = j / nv; fall = min(1, t / .56); on_ = max(0, (t - .56) / .44)
        for i, a in enumerate(A):
            w = math.sin(a * folds + b.seed + 1.3 * math.sin(a * 2)); r = R0[i] + (base[i] - R0[i]) * (fall ** (1.35 if c[i] > -.2 else 1.0)) + puff * k * math.sin(fall * math.pi) * (.35 + .65 * s[i]); y = y0 - H * (fall ** (1.12 if c[i] > -.2 else 1.5)) if fall < 1 else fl; r += (out[i] - base[i]) * on_ if out[i] > base[i] else 0; r *= 1 + .055 * w * sst(.12, .5, t) * (1 - .4 * on_); y += (.018 + .022 * (1 + w) * (1 - .55 * on_)) * k * sst(.4, .62, t) + .004 * k
            V.append((h[0] + math.sin(a) * r, y, h[2] + math.cos(a) * r)); U.append((ld[i] * k * 1.6, t * (H + .5 * k)))
    V, U = np.array(V), np.array(U); V += g.normal(0, .0035 * k, V.shape); V[:, 1] = np.maximum(V[:, 1], fl + .004); row = np.repeat(np.arange(nv + 1), nu + 1) / nv; ii = np.tile(np.arange(nu + 1), nv + 1) / nu; e = 1 - (0 if trim else torn) * (.35 + .65 * nz(np.column_stack([ii * 9, ii * 0, ii * 0 + b.seed]), 1.6, b.seed)) * (.3 + .7 * np.sin(ii * 57 + b.seed) ** 2) * .8; F = grid(None, nu, nv); u, f = hem(V, F, row <= np.maximum(e, .62)); v, uv, tt = V[u], U[u], row[u]; n = normals(v, f); f = f if (n[:, 1]).sum() > 0 else f[:, ::-1]
    def W(X):
        y = X[:, 1]; z = X[:, 2]; a = np.arctan2(X[:, 0], z); low = sst(-(h[1] - .02 * k), -(fl + .16 * k), -y); front = sst(-.18, .10, z / k); W = np.zeros((len(X), len(TREE) + 2)); th = .62 * low * front; W[:, TREE.index('thighL')] = th * sst(-.04 * k, .06 * k, X[:, 0]); W[:, TREE.index('thighR')] = th * sst(-.04 * k, .06 * k, -X[:, 0]); bk = low * sst(-.22, -.50, z / k) if 0 else low * (1 - sst(-.52, -.24, z / k)); far_ = 1 - sst(-.92, -.62, z / k); W[:, -2] = bk * (1 - far_); W[:, -1] = bk * far_; W[:, 0] += np.maximum(0, 1 - W.sum(1)); return W / W.sum(1, keepdims=True)
    names = list(TREE) + ['hngT1', 'hngT2']; T.more = {**(getattr(T, 'more', None) or {}), 'hngT1': ('hips', (0., fl + .06 * k, -.40 * k)), 'hngT2': ('hngT1', (0., fl + .04 * k, -.80 * k))}
    m = tt[f].mean(1) > 1 - band if trim and band else np.zeros(len(f), bool); under = b.stuff(lining, 'pit')
    for mask, stuff, lim in ((~m, st, tris), (m, trim, tris // 3)):
        if not mask.any(): continue
        q, ff = np.unique(f[mask], return_inverse=True); ff = ff.reshape(-1, 3); vv, uu = v[q], uv[q]; nn = normals(vv, ff)
        if stuff == trim: vv = vv + nn * .010 * k                                                          # the trimming is as thick as an animal was
        w = W(vv); T.add((vv, ff, uu), stuff, W=w); T.P[-1].update(names=names, hang=True); b.lay(vv, ff); T.add((vv - nn * .010 * k, ff[:, ::-1], uu), under, W=w); T.P[-1].update(names=names, hang=True)
    if trim: E = V.reshape(nv + 1, nu + 1, 3); L = np.vstack([E[-9:-1, 0], E[-1], E[-9:-1, -1][::-1]]); L[:, 1] = np.maximum(L[:, 1], fl + .012 * k); fur(b, spline(L[::2], 2), .042, 'gr_ermine', tails=tails, W=W, names=names, flat=None)
    for a in np.linspace(a0, TAU - a0, 15): r = np.interp(a, A, np.maximum(out, base)); p = V3(math.sin(a) * r * .92, fl + .02, math.cos(a) * r * .92); T.spot(p, g.uniform(.05, .12) * k, SOIL if g.random() > .3 else GORE, g.uniform(.45, .8), .95, V3(math.sin(a) * r * .7, fl + g.uniform(.01, .10), math.cos(a) * r * .7))
    b.skirted = fl; return v, f
def worn_knees(b, hose='oldlinen'):
    """What a thousand years of it do: hose with nothing left at the knee, and the knee with little left on it."""
    k, g, T = b.k, b.g, b.T
    for s in 'LR':
        a, e = b.at['thigh' + s], b.at['shin' + s]; C = Clay(.0062); C.on('thigh' + s); C.cap(a + UP * .02 * k, e + UP * .055 * k, .098 * k, .078 * k, .02); C.cap(a + UP * .06 * k, e + UP * .02 * k, .080 * k, .062 * k, .004, -1); v, f = clayed(b, C, hose, 420, 'thigh' + s, lambda V, N: .006 * nz(V * [1, 2.4, 1], 14, b.seed) * k); b.lay(v, f); c = e + V3(0, -.01, .045) * k; T.spot(c, .070 * k, GORE, .95, .4); T.spot(c + V3(0, -.03, .02) * k, .045 * k, (.42, .36, .27), .8, .55); T.spot(c + UP * .07 * k, .05 * k, DRY, .8, .6, c + UP * .12 * k)
        for i in range(7): x = math.radians(g.uniform(-80, 80)); q = e + V3(math.sin(x) * .072, .055, math.cos(x) * .072) * k; tubes(b, [q, q + V3(g.normal(0, .01), -.035, .012) * k, q + V3(g.normal(0, .02), -.07 - .04 * g.random(), .022) * k], V3(.006, .005, .001) * k, hose, 'thigh' + s, 3, 1)
def fur(b, P, r, st='gr_ermine', bone='chest', n=10, tails=22, W=None, names=None, flat=None, seed=0):
    """A roll of ermine along points: what the court is trimmed with. It has been white."""
    k, T, g = b.k, b.T, b.g; P = np.array(P, float); m = tube(P, np.asarray(r) * k * (1 + .09 * np.sin(np.arange(len(P)) * 2.1 + seed) + .05 * np.sin(np.arange(len(P)) * .7 + seed)), n, shape=lambda a, i: 1 + .09 * math.cos(5 * a + i * 1.3), flat=flat)
    def put_(x, st_): T.add(x, st_, bone=None if W else bone, W=W(x[0]) if W else None); names and T.P[-1].update(names=names, hang=True)
    put_(m, st); b.lay(m[0], m[1])
    for i in range(tails): j = g.integers(0, len(m[0])); p = m[0][j]; c = P[int(np.argmin(np.linalg.norm(P - p, axis=1)))]; d = unit(p - c + V3(0, .004, 0)); d[1] = max(d[1], -.1); q = p - d * .004 * k; put_(tube([q, q + d * .010 * k - UP * .010 * k, q + d * .014 * k - UP * .034 * k], V3(.0075, .0070, .0010) * k, 4), 'gr_tail')
    return m
def collar(b, r=.20, up=.03, thick=.045, tails=26, front=-.16, wide=1.):
    """A fur that lies round the neck and falls a little way down the front."""
    k, at = b.k, b.at; P = []
    for a in np.linspace(-math.pi * .88, math.pi * .88, 37): e = abs(a) / (math.pi * .88); P.append(V3(math.sin(a) * r * wide, at['neck'][1] / k + up + front * sst(.62, 1., e) - .045 * math.sin(e * math.pi) ** 2, at['neck'][2] / k - math.cos(a) * r * .80 + .03 * e) * k)
    return fur(b, P, thick, tails=tails)
def mantle(b, st, r=(.17, .34), drop_=.30, open_=30., trim=True, lining=None, folds=9, tris=1500):
    """A short cape over both shoulders, as whoever is somebody wears it; it lifts with the arms."""
    T, at, k, g = b.T, b.at, b.k, b.g; nu, nv = 44, 9; a0 = math.radians(open_); A = np.linspace(a0, TAU - a0, nu + 1); V, U = [], []; n = at['neck']
    for j in range(nv + 1):
        t = j / nv
        for i, a in enumerate(A): s = abs(math.sin(a)); q = r[0] + (r[1] * (.80 + .42 * s) - r[0]) * t ** .8; y = n[1] / k + .035 - (.10 * t ** 1.6 + (drop_ - .10) * sst(.35, 1, t)) * (1 - .12 * s) ; w = 1 + .05 * math.sin(a * folds + b.seed) * sst(.3, 1, t); V.append(V3(math.sin(a) * q * w * b.wide, y, n[2] / k * (1 - .5 * t) + math.cos(a) * q * w * .80) * k); U.append((a * .3 * k, t * .4 * k))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); n_ = normals(V, F); F = F if n_[:, 1].sum() > 0 else F[:, ::-1]
    W = lambda X: weigh(X, 'chest', *[('arm' + q, .80 * sst(.17 * k, .36 * k, side(q) * X[:, 0])) for q in b.arms]); drape(b, V, F, U, st, tris, dict(lining=lining), W=W)
    if trim: E = V.reshape(nv + 1, nu + 1, 3); L = np.vstack([E[1:, 0][::-1][:0], E[-1]]); fur(b, L[::1], .034, tails=26, W=W)
    return V, F
def sash(b, st, y=1.02, w=.10, off=.012, tie=True):
    X = ring(b, waist(b, y), (0, 1, .03), w * b.k, st, 26, t=.014 * b.k, off=off); k = b.k; f = X[X[:, 2].argmax()]
    tie and [tubes(b, [f + V3(x * .01, .0, .010) * k, f + V3(x * .05, -.10, .035) * k, f + V3(x * .06, -.27, .030) * k], V3(.030, .026, .034) * k, st, 'hips', 6, 3, flat=.35) for x in (-1, 1)]; return X
def lord(name, extra=None, tris=20000, face=None, **k):
    """One of the six. face: what quickbody's head is told besides; everything else as for body()."""
    d = dict(tall=1.9, boss=True, tris=tris, sheet=2048, feet='none', claws=.0, blood=.35, skirt=0, land=('mud', .10), height=1.55, scale=1.); d.update(k); return body(name, extra=extra, **d)


def boots(b, st='boots', cuff=None):
    """Behind him, soles up."""
    at, k = b.at, b.k
    for s in 'LR': a, e = at['shin' + s], at['foot' + s]; C = Clay(.0062); C.on('shin' + s); C.cap(a + V3(0, .0, -.10) * k, e, .078 * k, .058 * k, .02); C.cap(a + V3(0, 0, -.10) * k, a + V3(0, 0, -.15) * k, .092 * k, .088 * k, .01); C.cap(e, e + V3(side(s) * .02, -.01, -.13) * k, .056 * k, .042 * k, .02, bone='foot' + s); C.cap(e + V3(0, .055, .0) * k, e + V3(0, .062, .030) * k, .030 * k, .030 * k, .008, bone='foot' + s); clayed(b, C, st, 520)
@hold()
def t_banister(b, st, o):
    """What he had his hand on. It came along: the rail, the post at its foot with a ball on it, and the balusters that held."""
    k, T, g = b.k, b.T, b.g; T.add(beam(V3(0, -.34, 0) * k, V3(0, .78, 0) * k, .040 * k, .052 * k, g, bow=.004, nick=.003, seg=.2, twist=2), st); prof = [(.001, -.02), (.044, -.018), (.046, .02), (.030, .035), (.052, .10), (.054, .16), (.030, .20), (.034, .22), (.030, .30), (.046, .33), (.046, .35), (.024, .365), (.052, .41), (.054, .435), (.040, .47), (.001, .485)]
    m = put(lathe([(r * k * 1.15, y * k * 1.3) for r, y in prof], 12), (0, .80 * k, -.30 * k), (0, 0, 0)); T.add(put(lathe([(r * k * 1.15, y * k * 1.15) for r, y in prof], 12), (0, .82 * k, .235 * k), (-90, 0, 0)), st); T.add(lump(.046 * k, g, V3(0, .80, .0) * k, .10, 1), st)
    for i, y in enumerate((-.24, -.10, .16, .32, .48, .64)): L = (.10, .34, .30, .36, .19, .35)[i]; q = g.normal(0, 5); T.add(put(lathe([(.001, 0), (.014 * k, .001), (.013 * k, .06 * k), (.024 * k, .10 * k), (.026 * k, .15 * k), (.013 * k, .20 * k), (.016 * k, .24 * k), (.012 * k, L * k), (.001, (L + .012) * k)][: 9 if L > .25 else 6], 8), V3(0, y, -.02) * k, (-90 + q, 0, q)), st)
    b.T.spot(V3(0, 0, 0), .10 * k, DRY, .7, .5)
@hold()
def t_chamberstick(b, st, o): hang_down(b, lambda: chamber(b, st))
def chamber(b, st):
    """A candle to go down by."""
    k, T, g = b.k, b.T, b.g; c = V3(0, -.015, .09) * k; T.add(put(lathe([(.001, 0), (.090 * k, .001), (.105 * k, .022 * k), (.096 * k, .024 * k), (.030 * k, .010 * k), (.026 * k, .055 * k), (.034 * k, .060 * k), (.001, .062 * k)], 16), c), st); T.add(tube([c + V3(math.sin(a) * .036, .030 + .036 * math.cos(a), -.11) * k for a in np.linspace(0, TAU, 11)], .008 * k, 5, cap=False), st); m = put(lathe([(.024 * k, 0), (.025 * k, .05 * k), (.020 * k, .17 * k), (.001, .178 * k)], 8), c + UP * .058 * k); T.add(m, 'tallow'); [tubes(b, [c + V3(math.sin(a) * .023, .20, math.cos(a) * .023) * k, c + V3(math.sin(a) * .029, .20 - l, math.cos(a) * .029) * k], V3(.007, .010) * k, 'tallow', None, 4, 1) for a, l in ((.3, .07), (2.2, .11), (4., .05))]; flame(b, c + UP * .232 * k, .11 * k, None)
def luggage(b):
    """A travelling trunk on his back, and what would not go into it."""
    k, T, g = b.k, b.T, b.g; c = b.back(0, 1.36) + V3(0, .02, -.115) * k; n0 = len(T.P); w, h, d = .36, .25, .19
    for y in (-.5, -.17, .17, .5): pass
    A = np.linspace(0, math.pi, 7); prof = [(-d / 2, -h / 2), (-d / 2, .06)] + [(-math.cos(a) * d / 2, .06 + math.sin(a) * .075) for a in A[1:-1]] + [(d / 2, .06), (d / 2, -h / 2)]; P = np.array(prof + prof[:1]); V = np.array([(x * w / 2 * 2, y, z) for x in (-.5, .5) for z, y in P]) * k; m = len(P); F = np.array([f for i in range(m - 1) for f in ((i, i + 1, m + i), (i + 1, m + i + 1, m + i))]); o = len(V); V = np.vstack([V, V3(-w / 2, 0, 0) * k, V3(w / 2, 0, 0) * k]); F = np.vstack([F, [(o, i + 1, i) for i in range(m - 1)], [(o + 1, m + i, m + i + 1) for i in range(m - 1)]]); R = turn((8, 0, 7)); V = V @ R.T + c; F = F if (normals(V, F) * (V - c)).sum() > 0 else F[:, ::-1]; T.add((V, F, None), 'hide', bone='chest')
    for x in (-.40, 0, .40): T.add(tube([V3(x * w, y, z * 1.03) * k @ R.T + c for z, y in P], .0095 * k, 4, cap=False, flat=.5), 'oak' if x else 'brass', bone='chest')
    r = c + V3(0, .175, .0) * k; T.add(put(tube([V3(x, 0, 0) * k for x in (-.27, -.20, 0, .20, .27)], V3(.055, .070, .066, .072, .052) * k, 10, shape=lambda a, i: 1 + .05 * math.cos(3 * a + i)), r, (0, 6, 4)), 'gr_quilt', bone='chest'); [T.coil(r + V3(x, 0, 0) * k, (1, .06, 0), .073 * k, 2, .008 * k, bone='chest', stuff='hide', n=10) for x in (-.13, .13)]
    for s in (-1, 1): b.strap([b.back(s * .10, 1.26), b.back(s * .13, 1.44), b.q(s * .125, 1.56, .0), b.front(s * .12, 1.42), b.front(s * .10, 1.20)], .036, 'hide')



@make
def great_stairs():
    """The Lord Who Was Already on the Stairs: his boots are on, his hat is on, his things are packed, and he has not let go of the banister."""
    def more(T, at, q):
        b = q.b; pool(b, 'gr_travel', open_=50, reach=(.33, .42, .98), folds=10, lining='gr_velvet'); sash(b, 'gr_velvet', 1.03, .11); worn_knees(b); boots(b); mantle(b, 'gr_travel', drop_=.27, lining='gr_velvet'); collar(b, .165); luggage(b)
    return lord('great_stairs', more, seed=411, wide=1.04, gaunt=.95, lean=20, neck=1.35, arm=1.16, head=[('long', None, {'tris': 2300, 'jaw': .98, 'nose': 1.35}), ('hat', ('hatfelt', (.050, .036, .030)), {'high': .24, 'r': .235})], wears=[('shirt', ('linen', (.34, .31, .24))), ('coat', 'gr_travel', {'long': .08, 'front': (.20, .10, .22), 'arms': (.078, .072, .092), 'lining': 'gr_velvet'})], R=('banister', 'oak'), L=('chamberstick', 'brass'), tilt=(-16, 0, 5))

# ------------------------------------------------------------------------------------------------ the other five
def lathed(b, prof, st, at, rot=(0, 0, 0), n=18, bone='head', size=(1, 1, 1), shape=None):
    m = put(lathe([(r * b.k, y * b.k) for r, y in prof], n), (0, 0, 0), (0, 0, 0), size); V = m[0] if shape is None else shape(m[0]); m = put((V, m[1], m[2]), at, rot); b.T.add(m, st, bone=bone); return m
def cushion(b, c, w, h, d, st, bone='hips', rot=(0, 0, 0)):
    k = b.k; prof = [(.001, -.5), (.6, -.48), (.95, -.18), (1.0, 0), (.95, .18), (.6, .48), (.001, .5)]; m = lathe(prof, 16); a = np.arctan2(m[0][:, 0], m[0][:, 2]); q = 1 + .16 * np.abs(np.sin(2 * a)) ** 3; V = m[0] * np.column_stack([q * w, np.full(len(a), h), q * d]) * k; b.T.add(put((V, m[1], m[2]), c, rot), st, bone=bone)
def sleeve(b, s, st, r=(.10, .26), drop=.55, trim=True, lining='gr_ermine', tris=1500):
    """A bombard sleeve: it opens at the wrist as wide as a church door, and hangs to the floor from there."""
    k, at = b.k, b.at; a, e = at['fore' + s], at['hand' + s]; d = unit(e - a); up = UP - d * (UP @ d); up = unit(up); x = np.cross(d, up); nu, nv = 26, 10; V, U = [], []
    for j in range(nv + 1):
        t = j / nv; c = a + (e - a) * (t * 1.02 - .12)
        for i in range(nu + 1): q = i / nu * TAU; w = r[0] + (r[1] - r[0]) * t ** 1.6; dn = max(0, -math.cos(q)); y = math.cos(q) * w * .8 - dn ** 1.5 * drop * t ** 1.8; V.append(c + (x * math.sin(q) * w * (1 - .35 * dn * t) + up * y) * k + d * dn * t * .03 * k * math.sin(3 * q)); U.append((q * .12 * k, t * .4 * k))
    V, U = np.array(V), np.array(U); F = grid(None, nu, nv); F = F if (normals(V, F)[(nu + 1) * 2 + 1] @ (V[(nu + 1) * 2 + 1] - a)) > 0 else F[:, ::-1]; bone = 'fore' + s; b.T.add((V, F, U), st, bone=bone); b.T.add((V - normals(V, F) * .008 * k, F[:, ::-1], U), lining, bone=bone); trim and fur(b, V[-(nu + 1):], .030, bone=bone, tails=26)
def beads(b, P, r, st, bone='chest'): [b.T.add(lump(r * b.k, b.g, p, .04, 1), st, bone=bone) for p in P]
def ruff(b, st, r=(.10, .40), y=.02, n=26, thick=.05, bone='neck'):
    """A cartwheel of starched linen, folded over and over."""
    k, c = b.k, b.at['neck'] + V3(0, .035 + y, .01) * b.k; m = n * 4; V, U = [], []
    for j in range(5):
        t = j / 4; R = r[0] + (r[1] - r[0]) * t
        for i in range(m + 1): a = i / m * TAU; w = math.sin(a * n) * thick * (.25 + .75 * t); V.append(c + V3(math.sin(a) * R, w + .05 * t - .10 * t * max(0, math.cos(a)), math.cos(a) * R * .92) * k); U.append((a * .3 * k, t * .3 * k))
    V, U = np.array(V), np.array(U); F = grid(None, m, 4); b.T.add((V, F, U), st, bone=bone); b.T.add((V - V3(0, .004 * k, 0), F[:, ::-1], U), st, bone=bone)
@hold()
def t_basin(b, st, o): hang_down(b, lambda: basin(b, st))
def basin(b, st):
    k = b.k; c = V3(0, -.05, .16) * k; b.T.add(put(lathe([(.001, 0), (.10 * k, 0), (.21 * k, .07 * k), (.25 * k, .13 * k), (.27 * k, .135 * k), (.24 * k, .12 * k), (.19 * k, .06 * k), (.001, .03 * k)], 18), c), st); b.T.add(put(lathe([(.225 * k, .10 * k), (.001, .105 * k)], 16), c), 'bile')
@hold()
def t_fan(b, st, o):
    k, T = b.k, b.T; n = 13; [T.add(plate(np.array([(-.004, .02), (.022 + .02, .50), (0, .54), (-.042, .50)]) * k @ np.array([[math.cos(a), math.sin(a)], [-math.sin(a), math.cos(a)]]), .006 * k, np.array((0, 0, .003 * (i % 2))) * k), st if i % 2 else 'gr_gilt') for i, a in enumerate(np.linspace(-1.15, 1.15, n))]; T.add(lump(.026 * k, b.g, (0, .01 * k, 0), .05, 1), 'brass')
@hold()
def t_letter(b, st, o):
    k, T = b.k, b.T; V = np.array([(x * .17, .02 + y * .44, .03 * math.sin(y * 4 + x)) for y in np.linspace(0, 1, 7) for x in np.linspace(-1, 1, 5)]) * k; F = grid(None, 4, 6); T.add((V, F, None), st); T.add((V, F[:, ::-1], None), st); T.add(lump(.03 * k, b.g, (.05 * k, .09 * k, .02 * k), .1, 1), 'candlewax')

@make
def great_margravine():
    """The Margravine Who Would Have Loved To: a steeple of a hat with a veil from its tip, a gown like a bell, and sleeves that go round a horse twice."""
    def more(T, at, q):
        b = q.b; pool(b, 'gr_velvet', open_=16, reach=(.46, .62, 1.05), folds=12, lining='gr_rose', puff=.05); sash(b, 'gr_gilt', 1.08, .05, tie=False); worn_knees(b); boots(b); collar(b, .20, wide=1.15, thick=.050, front=-.24)
        for s in 'LR': sleeve(b, s, 'gr_velvet')
        p, k = b.p, b.k; lathed(b, [(.125, 0), (.128, .03), (.112, .06), (.030, .60), (.001, .63)], 'gr_velvet', p(0, .052, -.03), (-24, 0, 0)); lathed(b, [(.133, -.01), (.142, .015), (.133, .045)], 'gr_gilt', p(0, .052, -.03), (-24, 0, 0)); tip = p(0, .052, -.03) + turn((-24, 0, 0)) @ V3(0, .60, 0) * k
        nu, nv = 14, 12; V = np.array([tip + (V3((i / nu - .5) * (.06 + .62 * j / nv), -1.02 * (j / nv) ** 1.15, -.04 - .30 * math.sin(j / nv * 2.2) + .03 * math.sin(i * 1.6) * j / nv)) * k for j in range(nv + 1) for i in range(nu + 1)]); F = grid(None, nu, nv); W = lambda X: weigh(X, 'head', ('chest', sst(-(tip[1] - .55 * k), -(tip[1] - .85 * k), -X[:, 1]))); [T.add((V, f, None), 'bridetulle', W=W(V)) for f in (F, F[:, ::-1])]
        beads(b, [b.front(math.sin(a) * .11, 1.50 - .12 * math.cos(a) ** 2) + V3(0, 0, .02) for a in np.linspace(-1.4, 1.4, 11)], .013, 'gr_gilt')
    return lord('great_margravine', more, seed=521, wide=.96, gaunt=.8, lean=12, neck=1.3, arm=1.28, head=[('long', None, {'tris': 2300, 'jaw': .9, 'nose': .9})], wears=[('gown', 'gr_velvet', {'long': .06, 'arms': (.078, .078, .100), 'lining': 'gr_rose'})], tilt=(-8, 0, -6))
@make
def great_earl():
    """The Earl Who Has Not Been at All Well: every quilt in the house, a nightcap, nine jars of doctors, and the basin."""
    def more(T, at, q):
        b = q.b; k = b.k; pool(b, 'gr_quilt', open_=38, reach=(.48, .70, .86), folds=7, lining='gr_slate', puff=.09); sash(b, 'rope', 1.02, .05); worn_knees(b); boots(b, 'oldlinen'); mantle(b, 'gr_quilt', r=(.20, .52), drop_=.56, open_=34, lining='gr_slate', folds=6); mantle(b, 'gr_slate', r=(.17, .40), drop_=.34, open_=44, trim=False); collar(b, .22, thick=.075, front=-.22)
        z0 = b.back(0, 1.3)[2] / k - .34; [T.add(beam(V3(x, .98, z0) * k, V3(x, 1.72, z0) * k, .05 * k, .15 * k, b.g, bow=0), 'oak', bone='chest') for x in (-.30, .30)]; [T.add(beam(V3(-.32, y, z0) * k, V3(.32, y, z0) * k, .15 * k, .022 * k, b.g, bow=0), 'oak', bone='chest') for y in (1.02, 1.25, 1.48, 1.71)]; T.add(beam(V3(-.30, 1.36, z0 + .075) * k, V3(.30, 1.36, z0 + .075) * k, .018 * k, .70 * k, b.g, bow=0), 'planks', bone='chest')
        for i, (x, y) in enumerate([(x, y) for y in (1.035, 1.265, 1.495) for x in (-.18, 0, .18)]): c = V3(x + b.g.normal(0, .012), y, z0 - .01) * k; lathed(b, [(.001, 0), (.052, .002), (.058, .03), (.058, .12), (.036, .145), (.040, .165)], 'jarglass', c, (0, 0, b.g.normal(0, 9)), 10, 'chest'); T.add(lump(.034 * k, b.g, c + UP * .06 * k, .3, 1), 'eelskin', bone='chest'); lathed(b, [(.044, .160), (.046, .185), (.001, .19)], 'sack', c, (0, 0, 0), 9, 'chest')
        p = b.p; tubes(b, [p(0, .06, -.01), p(.01, .17, -.03), p(.06, .25, -.05), p(.15, .22, -.02), p(.20, .08, .02)], V3(.118, .092, .062, .038, .016) * k, 'gr_quilt', 'head', 12, 3); T.add(lump(.040 * k, b.g, p(.205, .04, .025), .25, 2), 'gr_ermine', bone='head'); ring(b, p(0, .055, 0), p(0, 1, -.1) - p(0, 0, 0), .05 * k, 'gr_ermine', 18, bone='head', over=[b.head], t=.014)
        tubes(b, [p(.02, -.055, .10), p(.05, -.06, .17), p(.09, -.05, .22)], V3(.006, .006, .006) * k, 'nail', 'head', 5, 1)
    return lord('great_earl', more, seed=633, wide=1.22, gaunt=.7, lean=34, hump=.8, neck=1.15, arm=1.08, head=[('long', None, {'tris': 2300, 'jaw': .8, 'nose': 1.5})], wears=[('shirt', ('linen', (.40, .39, .28))), ('gown', 'oldlinen', {'long': .06, 'arms': (.090, .082, .100)})], R=('basin', 'copper'), tilt=(-6, 0, 12))
@make
def great_sultan():
    """The Sultan Who Sent Somebody: a turban as large as a dome, a canopy he carries himself, and cushions, so that nobody can say he is kneeling."""
    def more(T, at, q):
        b = q.b; k = b.k; p = b.p; pool(b, 'gr_sand', open_=30, reach=(.50, .80, .92), folds=16, lining='gr_velvet', puff=.10); sash(b, 'gr_velvet', 1.02, .16); worn_knees(b); boots(b, 'gr_gilt'); mantle(b, 'gr_blue', r=(.18, .44), drop_=.30, open_=26, lining='gr_velvet'); collar(b, .18, front=-.30, thick=.05)
        for i in range(9):
            y = i / 8; r = .205 * math.sin(.55 + y * 2.35) + .02; T.add(put(tube([V3(math.sin(a) * r, .012 * math.sin(a * 2 + i), math.cos(a) * r) * k for a in np.linspace(0, TAU, 21)], .040 * k, 7, cap=False), p(0, .085 + y * .30, -.02), (-10 + 7 * math.sin(i * 2.1), 0, 7 * math.cos(i * 1.7))), 'gr_ermine' if i % 3 else 'gr_sand', bone='head')
        T.add(lump(.16 * k, b.g, p(0, .22, -.02), .05, 2), 'gr_sand', bone='head'); lathed(b, [(.001, -.05), (.040, 0), (.034, .05), (.001, .09)], 'gr_gilt', p(0, .17, .20), (10, 0, 0), 8); [tubes(b, [p(x * .02, .20, .20), p(x * .06, .38, .19), p(x * .13, .54, .12), p(x * .16, .60, .02)], V3(.012, .026, .020, .004) * k, 'feather', 'head', 5, 2, flat=.3) for x in (-1, 0, 1)]
        tubes(b, [p(0, -.10, .085), p(0, -.20, .12), p(.01, -.34, .13)], V3(.060, .050, .006) * k, 'gr_tail', 'head', 7, 3, flat=.6)
        c = b.back(0, 1.30) + V3(0, 0, -.10) * k; T.add(beam(c - UP * .30 * k, c + UP * 1.32 * k, .034 * k, .034 * k, b.g, bow=.01), 'gr_gilt', bone='chest'); top = c + V3(0, 1.16, -.10) * k; m = lathe([(.001, .24), (.12, .20), (.30, .10), (.46, -.05), (.47, -.15)], 20); V = m[0] * k; a = np.arctan2(V[:, 0], V[:, 2]); V[:, 1] += -.07 * k * np.abs(np.sin(a * 5)) * sst(.28 * k, .46 * k, np.hypot(V[:, 0], V[:, 2])); [T.add(put((V, f, m[2]), top, (-14, 0, 0)), s, bone='chest') for f, s in ((m[1], 'gr_velvet'), (m[1][:, ::-1], 'gr_sand'))]; lathed(b, [(.001, .25), (.04, .27), (.05, .31), (.001, .38)], 'gr_gilt', top, (-14, 0, 0), 8, 'chest'); beads(b, [top + turn((-14, 0, 0)) @ V3(math.sin(x) * .47, -.18 - .05 * (i % 2), math.cos(x) * .47) * k for i, x in enumerate(np.linspace(0, TAU, 25)[:-1])], .022, 'gr_gilt')
        for x, z, st, r in ((.52, .16, 'gr_blue', 8), (-.55, .10, 'gr_rose', -10), (.60, -.30, 'gr_velvet', 4), (-.58, -.36, 'gr_sand', -5), (.0, -.62, 'gr_blue', 0)): cushion(b, V3(x, FLOOR + .10, z) * k, .23, .20, .19, st, rot=(r, x * 70, r))
        for s in 'LR': [ring(b, at['hand' + s] + (at['fore' + s] - at['hand' + s]) * t, at['hand' + s] - at['fore' + s], .02 * k, 'gr_gilt', 12, bone='fore' + s, t=.012, off=.02) for t in (.12, .22, .32)]
    return lord('great_sultan', more, seed=747, wide=1.38, gaunt=.35, lean=8, neck=.9, arm=1.10, head=[('long', None, {'tris': 2200, 'jaw': 1.05, 'nose': 1.2})], wears=[('robe', 'gr_sand', {'long': .06, 'arms': (.100, .104, .140), 'lining': 'gr_velvet'})], tilt=(-4, 0, 0))
@make
def great_twin():
    """One of the Twin Margraves; the other is he once more. A ruff like a cart wheel, a crown like a chimney, and a finger that has been pointing for a thousand years."""
    def more(T, at, q):
        b = q.b; k = b.k; p = b.p; pool(b, 'gr_blue', open_=44, reach=(.32, .40, .90), folds=13, lining='gr_ermine'); sash(b, 'hide', 1.03, .07); worn_knees(b); boots(b); mantle(b, 'gr_blue', r=(.18, .38), drop_=.34, open_=52, lining='gr_ermine'); ruff(b, 'gr_ermine', r=(.095, .43))
        lathed(b, [(.120, 0), (.126, .02), (.116, .045), (.108, .22), (.126, .24), (.120, .26), (.106, .25)], 'gr_gilt', p(0, .055, -.012), (-7, 0, 0), 18); [lathed(b, [(.026, 0), (.018, .08), (.030, .10), (.001, .15)], 'gr_gilt', p(0, .055, -.012) + turn((-7, 0, 0)) @ V3(math.sin(a) * .115, .24, math.cos(a) * .115) * k, (-7, 0, 0), 6) for a in np.linspace(0, TAU, 9)[:-1]]
        h, d = at['handL'], unit(at['handL'] - at['foreL']); a = h + d * .10 * k; tubes(b, [h, a, a + d * .18 * k + UP * .01, a + d * .36 * k - UP * .012 * k, a + d * .54 * k], V3(.036, .030, .026, .021, .007) * k, 'nail' if 0 else 'waxskin', 'handL', 7, 3); lathed(b, [(.030, -.014), (.038, 0), (.030, .014)], 'gr_gilt', a + d * .05 * k, tuple(np.degrees([math.atan2(d[2], d[1]), 0, -math.atan2(d[0], d[1])])), 10, 'handL')
        for i in range(6): lathed(b, [(.001, -.012), (.020, -.006), (.020, .006), (.001, .012)], 'gr_gilt', b.front(-.05 + .10 * (i % 2), 1.44 - .06 * (i // 2) * 2) + V3(0, 0, .012) * k, (90, 0, 0), 9, 'chest')
        c = b.q(-.20, 1.00, .10); T.add(beam(c, c + V3(-.10, -.45, -.42) * k, .022 * k, .030 * k, b.g, bow=0), 'hide', bone='hips'); T.add(beam(c + V3(-.06, .05, .0) * k, c + V3(.06, .03, .03) * k, .016 * k, .016 * k, b.g, bow=0), 'gr_gilt', bone='hips')
    return lord('great_twin', more, seed=858, wide=1.08, gaunt=.85, lean=10, neck=1.5, arm=1.22, head=[('long', None, {'tris': 2300, 'jaw': 1.0, 'nose': 1.1})], wears=[('coat', 'gr_blue', {'long': .08, 'front': (.14, .06, .14), 'arms': (.080, .072, .088), 'lining': 'gr_ermine'})], tilt=(-10, 0, -4))
@make
def great_countess():
    """The Countess Who Has Such a Lot On: skirts as wide as a barn, hair as high as a chimney with a ship in it, and four arms, all of them busy."""
    def more(T, at, q):
        b = q.b; k = b.k; p = b.p; pool(b, 'gr_rose', open_=14, reach=(.34, .92, .74), folds=18, lining='gr_ermine', puff=.26); sash(b, 'gr_gilt', 1.08, .05, tie=False); worn_knees(b); boots(b); [sleeve(b, s, 'gr_rose', r=(.09, .17), drop=.20) for s in 'LR']
        g = b.g; tubes(b, [p(0, .05, -.02), p(0, .18, -.04), p(0, .34, -.05), p(.01, .50, -.03), p(.02, .60, -.01)], V3(.118, .128, .118, .098, .030) * k, 'gr_ermine', 'head', 14, 3, shape=lambda a, i: 1 + .07 * math.cos(6 * a + i * .8)); [tubes(b, [p(s * .11, .08 + y, -.02), p(s * .15, .06 + y, .0), p(s * .15, .02 + y, .02), p(s * .12, .0 + y, .0)], V3(.034, .036, .034, .026) * k, 'gr_ermine', 'head', 8, 2) for s in (-1, 1) for y in (0, .09, .18)]
        c = p(.01, .60, -.02); T.add(tube([c + V3(0, 0, z) * k for z in (-.17, -.10, 0, .10, .19)], V3(.02, .05, .058, .045, .008) * k, 8, flat=.7), 'oak', bone='head'); [T.add(beam(c + V3(0, 0, z) * k, c + V3(0, h, z) * k, .010 * k, .010 * k, g, bow=0), 'oak', bone='head') for z, h in ((-.06, .22), (.06, .26))]; [[T.add((np.array([(-.07, .06, z), (.07, .06, z), (.06, h, z + .03), (-.06, h, z + .03), (0, h * .6, z + .07)]) * k + c, np.array([(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)])[:, o], None), 'gr_ermine', bone='head') for o in ([0, 1, 2], [0, 2, 1])] for z, h in ((-.06, .20), (.06, .24))]
        beads(b, [b.front(math.sin(a) * .11, 1.48 - .06 * math.cos(a) ** 2) + V3(0, 0, .02) for a in np.linspace(-1.4, 1.4, 11)], .015, 'gr_gilt')
        # the second pair of arms: under the first, bare, with a sleeve to the elbow
        T.more = {**(getattr(T, 'more', None) or {})}; names = list(TREE) + list(T.more)
        for tag, s in (('A', 1), ('B', -1)):
            a = V3(s * .17, 1.30, .01) * k; e = V3(s * .40, 1.14, .08) * k; h = V3(s * .60, 1.02, .22) * k; T.more.update({f'hng{tag}1': ('chest', tuple(a)), f'hng{tag}2': (f'hng{tag}1', tuple(e)), f'hng{tag}3': (f'hng{tag}2', tuple(h))}); d = unit(h - e); tubes(b, [a - V3(s * .06, 0, 0) * k, a, (a + e) / 2, e + (e - a) * .1], V3(.07, .085, .078, .10) * k, 'gr_rose', f'hng{tag}1', 10, 2); fur(b, [e + (np.cross(d, UP) * math.sin(q) + np.cross(np.cross(d, UP), d) * math.cos(q)) * .10 * k for q in np.linspace(0, TAU, 13)], .024, bone=f'hng{tag}1', tails=8); tubes(b, [e - d * .05 * k, e + d * .08 * k, h], V3(.050, .046, .032) * k, 'waxskin', f'hng{tag}2', 8, 3); x = unit(np.cross(d, UP))
            tubes(b, [h - d * .03 * k, h + d * .05 * k, h + d * .10 * k], V3(.034, .050, .036) * k, 'waxskin', f'hng{tag}3', 8, 2, flat=.55); [tubes(b, [h + d * .08 * k + x * i * .024 * k, h + d * .15 * k + x * i * .030 * k, h + (d * .20 - UP * .03) * k + x * i * .028 * k], V3(.014, .012, .006) * k, 'waxskin', f'hng{tag}3', 5, 2) for i in (-1.4, -.5, .5, 1.4)]
            m = h + d * .12 * k + UP * .03 * k
            if s > 0: lathed(b, [(.03, 0), (.10, .012), (.105, .02), (.03, .012)], 'gr_ermine', m, n=14, bone='hngA3'); lathed(b, [(.028, .015), (.034, .03), (.062, .07), (.068, .10), (.060, .098), (.001, .085)], 'gr_ermine', m, n=14, bone='hngA3')
            else: lathed(b, [(.095, -.16), (.090, -.14), (.058, -.09), (.046, -.03), (.001, -.01)], 'gr_gilt', m, n=14, bone='hngB3'); lathed(b, [(.012, -.01), (.014, .07), (.001, .09)], 'oak', m, n=8, bone='hngB3'); T.add(lump(.022 * k, g, m - UP * .15 * k, .05, 1), 'gr_gilt', bone='hngB3')
    return lord('great_countess', more, seed=969, wide=.92, gaunt=.75, lean=8, neck=1.3, arm=1.12, head=[('long', None, {'tris': 2200, 'jaw': .85, 'nose': .9})], wears=[('gown', 'gr_rose', {'long': .06, 'arms': (.074, .066, .070), 'lining': 'gr_ermine'})], L=('fan', 'gr_rose'), R=('letter', 'letters'), tilt=(-8, 0, 7))
