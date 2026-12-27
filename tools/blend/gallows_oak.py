"""The Gallows Oak: everything of it. One tree on a bare hill, four hundred ropes, and no empty ones. The hill is combed one way by a wind that has stopped; the light is the hour before a hanging, and it has been that hour for a long time."""
from quickplace import *
from quickwalls import *
from quicksmall import *
from quickparts import *
import quickbody as QB, quickbeast as QT
from flesh import *
from quickthing import blades                                             # flesh brings another of this name
from quickground import ground
BOOK = {}
V3 = lambda *p: np.array(p, float)
P2 = TEX = OWN = ''; one = (1, 1, 1)                                         # the baker reads the next line by itself and knows where these lie
STUFFS = dict(oak_bark=(TEX + 'bark_3_c.webp', 1.5, (.52, .60, .74), .92, 0), oak_heart=((.235, .165, .105), 1, one, .85, 0), oak_rope=((.46, .385, .265), 1, one, .95, 0), oak_ropedark=((.235, .190, .130), 1, one, .95, 0), oak_shift=(P2 + 'hessian_c.webp', .62, (1.28, 1.20, 1.06), .95, 0), oak_shift2=(P2 + 'hessian_c.webp', .60, (.74, .84, 1.00), .95, 0), oak_dead=((.330, .350, .355), 1, one, .70, 0), oak_dead2=((.300, .270, .230), 1, one, .72, 0), oak_tallow=((1., .70, .34), 1, one, .6, 0), oak_iron=(P2 + 'heavy_rust_c.webp', .8, (.52, .50, .54), .70, .3), oak_wet=(P2 + 'hessian_c.webp', .55, (.46, .54, .60), .62, 0), oak_hair=((.085, .070, .062), 1, one, .85, 0)) if 'TEX' in globals() else {}
BLACK, GORE_, DRY_, SOIL_ = (.006, .006, .010), (.15, .016, .012), (.075, .016, .012), (.060, .058, .062)
HEMP, DARKROPE, BLUE, OAKW, PALEOAK = 'rope#a08c66', 'rope#6a5a42', '#38485c', 'beam#4e443a', 'beam#7c705c'

# ------------------------------------------------------------------------------------------------ what lies on the ground
ground('oak_a', 'grass', '#14181e #40424a #857c66 #5d697b', long=12, tufts=.9, bare=.24, flowers=.06, lie=1, wind=1, many=2.4, across=3.4)
ground('oak_b', 'mud', '#1f1c1b #473d34 #1c2631 #6e6048', tracks=1, puddles=.10, stones=.22, slick=.2, ruts=.7, across=3.6)
def woven(c, h, E):
    """Hurdles of split willow, thrown down in the mud: the condemned came up the hill lying on these."""
    S_ = c.shape[0]; y, x = np.mgrid[0:S_, 0:S_].astype(np.float32); n1, n2 = E.n(2, 40), E.n(20, 200); q = S_ // 2; out, hh = c.copy() * .42, h * .15
    for py in range(2):
        for px in range(2):
            m = (y // q == py) & (x // q == px); u, v = (x % q, y % q) if (px + py) % 2 else (y % q, x % q); u = u + n1 * 3; v = v + n1 * 5 + 3 * np.sin(u / 37 + py * 2 + px); rod = 19.7; row = np.floor(v / rod); t = (v / rod - row) * 2 - 1; st = q / 6; k = np.floor(u / st); over = np.cos((u / st + (row % 2)) * np.pi); H = np.sqrt(np.clip(1 - t * t, 0, 1)) * (.62 + .30 * over); stake = np.exp(-(((u / st + .5) % 1 - .5) * st / 13) ** 2) * (over * ((row % 2) * -2 + 1) > -2); sh = np.where(over < -.35, .72, 1.)
            rid = (np.sin(row * 12.9898 + px * 7 + py * 3) * 43758.5453) % 1; base = np.array(rgb('#8a7a5a')) * (1 - rid[..., None] * .42) + np.array(rgb('#5a6068')) * rid[..., None] * .20; gap = (np.abs(t) > .90) | (np.minimum(u, v) < 7) | (np.maximum(u, v) > q - 7) | ((rid > .93) & (np.sin(u / 60 + row) > .2)); col = base * (.44 + .50 * H[..., None]) * (.90 + .10 * np.sin(v * 1.1 + u * .02)[..., None] + n2[..., None] * .05) * sh[..., None]; w = m & ~gap; out[w] = col[w]; hh[w] = (.35 + .6 * H)[w]
    return np.clip(out, 0, 1), np.clip(hh, 0, 1)
ground('oak_c', 'mud', '#262e3a #4c5666 #20303f #8a7c60', tracks=0, puddles=.3, stones=0, across=2.8, sat=1.1, extra=woven)

# ------------------------------------------------------------------------------------------------ those who hang
def shape_(T, st): return T.st(st) if hasattr(T, 'st') else st
def noose(T, p, r=.13, st='rope', rope=.018, yaw=0., bone=None, knot=True, n=9, m=4):
    """A loop, its knot at p, hanging down from there."""
    c = math.cos(math.radians(yaw)); s = math.sin(math.radians(yaw)); P = [V3(p[0] + math.sin(a) * r * .80 * c, p[1] - r * 1.15 + math.cos(a) * r * 1.15, p[2] - math.sin(a) * r * .80 * s) for a in np.linspace(0, TAU, n)]; T.add(tube(P, rope, m), st, bone=bone); knot and T.add(tube([V3(*p) + UP * .13, V3(*p) - UP * .02], [rope * 1.8, rope * 2.1], 5), st, bone=bone)
def hanged(T, p, st, yaw=0., seed=1, tris=170, bone=None, tilt=1., cut_=None, size=1.):
    """Somebody on a rope, his neck at p: head on his shoulder, a shift to his knees, feet that point at the ground. st: skin, shift, hair, rope. cut_: what he has lost ('legs', 'head')."""
    g = np.random.default_rng(seed); i0 = len(T.P); C = Clay(.026); s = g.choice([-1, 1]); C.egg(V3(s * .075 * tilt, .135, .035), V3(.082, .108, .095), None, .02); C.cap(V3(0, 0, 0), V3(s * .03, .08, .015), .040, .040, .02); C.cap(V3(-.13, -.12, 0), V3(.13, -.12, 0), .060, .060, .03); C.cap(V3(0, -.14, 0), V3(0, -.50, .01), .115, .10, .03)
    for x in (-1, 1):
        e = g.uniform(-.03, .05); C.cap(V3(x * .17, -.13, 0), V3(x * .205, -.44, .02 + e), .042, .036, .02); C.cap(V3(x * .205, -.44, .02 + e), V3(x * .175, -.76, .07 + e), .034, .034, .01)
        if cut_ != 'legs': k = g.uniform(-.05, .05); C.cap(V3(x * .075, -.55, 0), V3(x * .070, -1.05, .02 + k), .060, .046, .02); C.cap(V3(x * .070, -1.05, .02 + k), V3(x * .058, -1.42, -.02 + k), .042, .034, .01); C.cap(V3(x * .058, -1.42, -.02 + k), V3(x * .050, -1.60, .05 + k), .036, .022, .01)
    V, F, N = C.skin(); v, f = fewer(V, F, tris); T.add((v, f, None), st[0], fine=(V, N)); L = g.uniform(.86, 1.12); n = 9; Y = [0, -.05, -.30, -.62, -L]; R = [.10, .165, .150, .175, .215]; Q = []
    for j, (y, r) in enumerate(zip(Y, R)):
        for i in range(n + 1): a = i / n * TAU; k = 1 + (.10 * math.sin(a * 3 + seed) if j > 1 else 0); Q.append(V3(math.sin(a) * r * k * (1.12 if j < 2 else 1), y - (0 if j < 4 else g.uniform(-.03, .13) if i < n else 0), math.cos(a) * r * k * .74))
    T.add((np.array(Q), grid(None, n, 4)[:, ::-1] if False else grid(None, n, 4), None), st[1]); T.spots and None
    for _ in range(3): a, y = g.uniform(-1, 1), g.uniform(-.75, -.1); c = V3(math.sin(a) * .15, y, math.cos(a) * .11); T.spot(c, g.uniform(.05, .10), DRY_, .85, .8, c - UP * g.uniform(.1, .4))
    T.add(tube(spline([V3(s * .075, .235, .03), V3(s * .11, .17, .11), V3(s * .09, .02, .13)], 2), [.05, .05, .045, .03, .012], 5, flat=.5), st[2]); T.add(tube([V3(-s * .055, .035, .02), V3(0, .005, .062), V3(s * .06, .02, .02), V3(0, .05, -.055), V3(-s * .055, .035, .02)], .016, 4), st[3]); T.add(tube([V3(-s * .055, .035, 0), V3(-s * .02, .30, 0)], .017, 4), st[3])
    R_ = turn((0, yaw, 0))
    for q in T.P[i0:]:
        q['V'] = q['V'] @ R_.T * size + V3(*p); q['bone'] = bone
        if q.get('fine') is not None: q['fine'] = (q['fine'][0] @ R_.T * size + V3(*p), q['fine'][1] @ R_.T)
    for q in T.spots[-3:]: q[0:3] = R_ @ q[0:3] * size + V3(*p); q[3:6] = R_ @ q[3:6] * size + V3(*p)
QS = lambda T, i=0: (T.st('skin#' + ('7c8488', '8a8474', '6c7680')[i % 3]), T.st('linen#' + ('b4aa90', '8c98aa', '9c8e74')[i % 3]), T.st('twine#241e1c'), T.st('rope#8a7654'))                          # skin, shift, hair, rope of a thing

# ------------------------------------------------------------------------------------------------ the tree
def oaktrunk(T, names, R=1.12, H=5.0, seed=4, tris=2600, nu=230, nv=210):
    """The trunk: twisted like something wrung out, spread into the hill, and open in front, as high and as wide as a man."""
    g = np.random.default_rng(seed); A = np.arange(nu) / nu * TAU; t = np.linspace(0, 1, nv + 1) ** 1.2; a, y = np.meshgrid(A, t * H); r = R * (.80 + .20 * np.exp(-y / 1.6) + .30 * np.clip((y - 3.7) / 1.3, 0, 1) ** 1.6); w = np.zeros_like(a); tw = a - y * .20
    for i in range(9): b = i / 9 * TAU + g.uniform(-.2, .2); w += np.clip(np.cos(a - b), 0, 1) ** g.uniform(8, 18) * g.uniform(.7, 1.3)
    r = r + R * 1.05 * w * np.exp(-y / .62) * .7 + R * .22 * np.exp(-y / .9)
    for i, (k, m) in enumerate(((5, .085), (9, .060), (17, .032))): r += R * m * np.sin(tw * k + i * 1.7 + .5 * np.sin(y * 1.3 + i))
    for b, h, k, u in ((1.5, 2.6, .34, .30), (-1.7, 3.1, .30, .26), (2.7, 1.8, .4, .3), (-2.5, 2.4, .36, .28), (1.0, 3.8, .26, .20)): d = (np.angle(np.exp(1j * (a - b))) * R / k) ** 2 + ((y - h) / k) ** 2; r += R * u * np.exp(-d) - R * u * .9 * np.exp(-d * 7)
    mid = .06 * np.sin(y * 2.2); wd = np.interp(y, [.55, .9, 1.5, 2.1, 2.55, 2.8, 3.05, 3.3], [.08, .40, .44, .60, .34, .40, .26, .03]); u_ = np.abs(np.angle(np.exp(1j * (a - mid)))) * R / np.maximum(wd, .02); hole = np.exp(-u_ ** 4) * (y > .55) * (y < 3.3); r = r - .72 * hole + .16 * np.exp(-(u_ - 1.32) ** 2 * 7) * np.clip((y - .5) * 3, 0, 1) * (y < 3.5)
    Q = np.column_stack([(np.sin(tw) * 3.2).ravel(), (y * .35).ravel(), (np.cos(tw) * 3.2).ravel()]); bark = -np.abs(nz(Q, 2.2, seed, 2)) * .20 - np.abs(nz(Q * [1, 2.2, 1], 5.5, seed + 9, 2)) * .07; r = r + bark.reshape(r.shape) * (1 - .8 * hole)
    r = r * (1 - .62 * np.clip((y - 4.5) / .5, 0, 1) ** 1.6); lean = .10 * np.sin(y * .7); V = np.column_stack([(np.sin(a) * r + lean).ravel(), (y - .10).ravel(), (np.cos(a) * r).ravel()]); i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); p = (i * nu + j).ravel(); s = (i * nu + (j + 1) % nu).ravel(); F = np.vstack([np.column_stack([p, s, p + nu]), np.column_stack([s, s + nu, p + nu])]); m = len(V); V = np.vstack([V, V[-nu:].mean(0) + UP * .25]); F = np.vstack([F, [(nv * nu + k, nv * nu + (k + 1) % nu, m) for k in range(nu)]]); N = normals(V, F); v, f = thin(V, F, tris)
    def hold(P):
        W = np.zeros((len(P), len(names))); y = P[:, 1]; I = [names.index(b) for b in ('hips', 'seg1', 'seg2', 'seg3')]
        for b, c in zip(I, (0., 1.4, 2.9, 4.4)): W[:, b] = np.clip(1 - np.abs(y - c) / 1.5, 0, 1)
        W[y > 4.4] = 0; W[y > 4.4, I[3]] = 1; W[y < 0] = 0; W[y < 0, I[0]] = 1; return W / W.sum(1, keepdims=True)
    T.add((v, f, None), 'oak_bark', bone='*', fine=(V, N), W=hold(v)); return V, F
def lodge(T, i0, s0, to, off, rot, about, names, size=1.):
    """Somebody who was made standing by himself is put where he belongs, on bones of somebody else. to: {his bone: whose it is now}, '': all others."""
    R = turn(rot); c = np.array(about, float); go = lambda v: ((np.asarray(v, float) - c) * size) @ R.T + np.asarray(off, float); I_ = list(QB.TREE); own = lambda b: names.index(to.get(b, to['']))
    for p in T.P[i0:]:
        p['V'] = go(p['V']); n = len(p['V'])
        if p.get('fine') is not None: p['fine'] = (go(p['fine'][0]), np.asarray(p['fine'][1]) @ R.T)
        if p.get('full') is not None: p['full'] = (go(p['full'][0]), p['full'][1])
        if p['W'] is not None:
            W = np.zeros((n, len(names)))
            for j, b in enumerate(p.pop('names', None) or I_): W[:, own(b)] += p['W'][:, j]
            p.pop('hang', None)
            p['bone'], p['W'] = '*', W
        else: p['bone'] = to.get((p['bone'] or '').split('>')[0].split('+')[0], to['']); p['W'] = None
    for q in T.spots[s0:]: q[0:3] = go(q[0:3]); q[3:6] = go(q[3:6]); q[6] *= size
    return go
# where the four great boughs go: from the crotch outwards, each on four bones
BOUGH = [[(.45, 4.55, .30), (1.75, 5.65, .85), (3.25, 6.10, 1.35), (4.65, 6.75, 1.25), (5.75, 6.55, 1.75)], [(-.50, 4.50, .25), (-1.65, 5.35, .95), (-3.05, 6.15, 1.10), (-4.55, 6.35, 1.75), (-5.60, 7.05, 1.65)], [(.45, 4.60, -.35), (1.60, 5.95, -1.00), (2.70, 7.10, -1.75), (3.85, 7.60, -2.55), (4.80, 8.35, -2.80)], [(-.40, 4.60, -.40), (-1.35, 6.00, -1.20), (-2.50, 6.80, -2.10), (-3.80, 7.70, -2.55), (-4.55, 7.90, -3.35)]]
@make
def v_oak_lord():
    """The Gallows Oak. It was a good tree once. It learned what it was for."""
    T = Thing('v_oak_lord', 400, body=1, out=1024, S=1024, web=80, blood=.16, light=1.08, sat=.9, relief=1., scale=2.6, height=9.6, two=0, glow=((1., .70, .34), .30, 1.5)); g = T.g; at, kin, tips = {}, {}, {}
    def bone(n, k, p, tip=None): at[n] = V3(*p); kin[n] = k; tips.update({n: V3(*tip)} if tip is not None else {})
    bone('hips', None, (0, .05, 0)); bone('seg1', 'hips', (0, .5, 0)); bone('seg2', 'seg1', (0, 2.1, 0)); bone('seg3', 'seg2', (.05, 3.6, 0)); bone('head', 'seg3', (0, 4.7, 0), (0, 7.4, -.2)); bone('jaw', 'seg1', (0, .75, .95), (0, 1.2, 1.35))
    for m, P in enumerate(BOUGH):
        for i, x in enumerate('abcd'): bone(f'lash{m + 1}{x}', f'lash{m + 1}{"abcd"[i - 1]}' if i else 'seg3', P[i], P[4] if i == 3 else None)
    HANG = [('lash1b', (2.45, 5.75, 1.05), 1.55), ('lash1d', (4.90, 6.55, 1.40), 2.20), ('lash2b', (-2.30, 5.62, 1.00), 1.25), ('lash2c', (-3.75, 6.10, 1.45), 2.35), ('lash2d', (-5.05, 6.55, 1.70), 1.60), ('lash3c', (3.10, 7.05, -2.05), 2.60), ('lash4c', (-3.05, 7.05, -2.30), 2.70), ('lash1c', (3.85, 6.25, 1.25), 3.05)]
    for i, (b, p, l) in enumerate(HANG): bone(f'rope{i + 1}a', b, p); bone(f'rope{i + 1}b', f'rope{i + 1}a', V3(*p) - UP * l, V3(*p) - UP * (l + 1.6))
    T.at, T.kin, T.tips, T.rig = at, kin, tips, 'rooted'; names = list(at); oaktrunk(T, names)
    # what is in the hollow: dark, tallow light, and the teeth it has made itself out of its own splinters
    T.spot(V3(0, 1.9, .45), .70, BLACK, .95, .9); T.spot(V3(0, 1.2, .5), .5, BLACK, .9, .9); T.spot(V3(0, 2.8, .5), .4, BLACK, .9, .9)
    for x, y, h, r in ((-.16, 1.28, .20, .045), (.10, 1.22, .30, .050), (.24, 1.34, .16, .040), (-.05, 1.20, .14, .05)): T.add(tube([(x, y - .12, .46), (x, y + h, .47)], [r * 1.2, r * .8], 6), 'oak_shift', bone='seg1'); T.add(lump((r * .8, r * 1.9, r * .8), g, (x, y + h + r * 1.5, .47), .05, 1), 'oak_tallow', bone='seg1')
    for i in range(15):
        up = i % 2; y = g.uniform(2.35, 3.0) if up else g.uniform(.75, 1.25); s = g.choice([-1, 1]); x = s * np.interp(y, [.6, 1.0, 2.2, 2.6, 3.0], [.16, .46, .58, .38, .28]); l = g.uniform(.28, .55); T.add(tube([(x * 1.15, y, .86), (x * .75, y + (-1 if up else 1) * l * .45, .98), (x * .45, y + (-1 if up else 1) * l, .88)], [.085, .055, .006], 5), 'oak_heart', bone='seg2' if up else 'jaw')
    # who has grown into it: three faces and an arm, the bark up to their ears
    for a, y, k, tl in ((.98, 2.55, 1.55, 14), (-1.02, 1.95, 1.7, -20), (-.80, 3.35, 1.35, 24)):
        d = V3(math.sin(a), 0, math.cos(a)); C = Clay(.022); R_ = turn((8, math.degrees(a), tl)).T; f_ = face(C, d * 1.10 + UP * y, k, R_, mouth=1.1, nose=.6, gaunt=1., bone='seg2'); V, F, N = C.skin(); v, f = fewer(V, F, 330); T.add((v, f, None), 'oak_dead2', bone='seg2' if y > 2.2 else 'seg1', fine=(V, N)); T.spot(f_(0, -.075, .075), .034 * k, BLACK, .95, .8); [T.spot(f_(s * .030, -.002, .080), .019 * k, BLACK, .95, .7) for s in (-1, 1)]; T.spot(f_(0, .09, .03), .07 * k, SOIL_, .6, .9)
    for a, y in ((.62, 1.35), (-.62, 2.75)): d = V3(math.sin(a), 0, math.cos(a)); p = d * 1.05 + UP * y; T.add(tube(spline([p, p + d * .34 + UP * .05, p + d * .55 + UP * .34], 2), [.075, .062, .055, .048, .040], 6), 'oak_dead', bone='seg1' if y < 2 else 'seg2'); [T.add(tube([p + d * .55 + UP * .34, p + d * (.60 + .03 * i) + UP * .46 + V3(math.cos(a), 0, -math.sin(a)) * (i - 1.5) * .045, p + d * (.52 + .05 * i) + UP * .56 + V3(math.cos(a), 0, -math.sin(a)) * (i - 1.5) * .06], [.022, .017, .008], 4), 'oak_dead', bone='seg1' if y < 2 else 'seg2') for i in range(4)]
    # roots that walk down the hill
    for i in range(9): a = i / 9 * TAU + g.uniform(-.2, .2); d = V3(math.sin(a), 0, math.cos(a)); s_ = np.cross(UP, d); l = g.uniform(1.4, 2.5); w = g.uniform(-.6, .6); P = [d * (1.0 + l * u) + s_ * w * math.sin(u * 2.6) + UP * (.34 * (1 - u) ** 2 + .10 * math.sin(u * 5) * (1 - u) - .16 * u ** 2 + .02) for u in np.linspace(0, 1, 6)]; T.add(tube(P, np.array([.36, .28, .21, .16, .11, .04]) * g.uniform(.8, 1.15), 6, shape=lambda x, i: 1 + .14 * math.sin(x * 2 + i)), 'oak_bark', bone='hips')
    # boughs, and what grows on them
    V, F, _ = lump((1.16, .60, 1.12), g, (.02, 4.66, 0), .10, 3, 2.4); T.add((V, F, None), 'oak_bark', bone='seg3')
    tipsL = []
    for m, P in enumerate(BOUGH):
        Q = spline([V3(*p) for p in P], 4); n = len(Q); rr = np.interp(np.linspace(0, 1, n), [0, .25, .6, 1], [.50, .36, .21, .07]); W = np.zeros((n, len(names))); nr = 8
        for k in range(n): u = k / (n - 1) * 4; b = min(3, int(u)); f_ = u - b; bn = f'lash{m + 1}{"abcd"[b]}'; W[k, names.index(bn)] = 1; (k < 3) and (W[k].__setitem__(names.index(bn), .5), W[k].__setitem__(names.index('seg3'), .5))
        tb = tube(Q, rr, nr, shape=lambda x, i: 1 + .13 * math.sin(x * 3 + i * .9) + .07 * math.sin(x * 5 - i)); per = len(tb[0]) // n; Wv = np.repeat(W, per, 0); Wv = np.vstack([Wv, np.repeat(W[-1:], len(tb[0]) - len(Wv), 0)]) if len(Wv) < len(tb[0]) else Wv[:len(tb[0])]; dist = np.linalg.norm(tb[0][:, None] - Q[None], axis=2).argmin(1); T.add(tb, 'oak_bark', bone='*', W=W[dist])
        for k in range(7):
            j = 3 + int(k * (n - 5) / 7) + (k % 2); b = f'lash{m + 1}{"abcd"[min(3, int(j / (n - 1) * 4))]}'; d0 = unit(Q[min(n - 1, j + 1)] - Q[j - 1]); s_ = unit(np.cross(UP, d0)) * (1 if k % 2 else -1); d = unit(d0 * g.uniform(.4, .9) + s_ * g.uniform(.5, 1.) + UP * g.uniform(.0, .9)); l = g.uniform(1.0, 2.0) * (1.1 - .4 * j / n); p1 = Q[j] + d * l * .5 + g.normal(0, .10, 3); p2 = Q[j] + d * l + UP * l * g.uniform(-.05, .35) + g.normal(0, .12, 3); T.add(tube([Q[j], p1, p2], [rr[j] * .55, rr[j] * .34, .018], 5, shape=lambda x, i: 1 + .15 * math.sin(x * 2 + i)), 'oak_bark', bone=b); tipsL.append((b, p1, p2))
            for _ in range(2): e = p1 + (p2 - p1) * g.uniform(.1, .7); q = e + unit(d + g.normal(0, .8, 3)) * l * g.uniform(.3, .5); T.add(tube([e, (e + q) / 2 + g.normal(0, .05, 3), q], [.045, .030, .008], 4), 'oak_bark', bone=b)
    for i in range(6): a = i / 6 * TAU + .3; d = V3(math.sin(a), 0, math.cos(a)); q = V3(0, 4.9, -.1) + d * .35; e = q + d * g.uniform(.9, 1.5) + UP * g.uniform(1.6, 2.7); m_ = (q + e) / 2 + g.normal(0, .22, 3); T.add(tube(spline([q, m_, e], 2), [.26, .20, .14, .09, .03], 6, shape=lambda x, i: 1 + .15 * math.sin(x * 2 + i)), 'oak_bark', bone='head'); tipsL.append(('head', m_, e)); [T.add(tube([m_ + (e - m_) * u, m_ + (e - m_) * u + unit(d * .8 + g.normal(0, .7, 3)) * .8], [.05, .008], 4), 'oak_bark', bone='head') for u in (.2, .55, .8)]
    # the ropes: some with somebody, some waiting. None is empty; those that look it are only between two
    ropes = 0
    for i, (b, p, l) in enumerate(HANG): p = V3(*p); q = p - UP * l; T.add(tube([p + UP * .22, p - UP * l * .5, q + UP * .22], .022, 4), 'oak_rope', bone=f'rope{i + 1}a'); T.add(tube([p + V3(.11, .04, 0), p + V3(0, .14, .11), p + V3(-.11, .04, 0), p + V3(0, -.12, -.11), p + V3(.11, .04, 0)], .024, 4), 'oak_rope', bone=b); s0 = len(T.P); hanged(T, q, ('oak_dead' if i % 2 else 'oak_dead2', 'oak_shift' if i % 3 else 'oak_shift2', 'oak_hair', 'oak_rope'), yaw=g.uniform(-50, 50), seed=i + 3, tris=150, bone=f'rope{i + 1}b', size=1.12)
    for j in range(74):
        b, a_, e = tipsL[j % len(tipsL)]; u = g.uniform(.0, 1.); p = a_ + (e - a_) * u; l = g.uniform(.5, 2.1) * (.7 if p[2] > 1. else 1.); q = p - UP * l + V3(*g.normal(0, .05, 3)); T.add(tube([p, (p + q) / 2 + V3(*g.normal(0, .03, 3)), q], .015, 3), ('oak_rope', 'oak_ropedark')[j % 3 == 0], bone=b); ropes += 1
        if j % 3 == 0: noose(T, q, g.uniform(.11, .16), 'oak_rope', .016, g.uniform(0, 180), b, False, 7, 3)
    T.r['points'] = {'mouth': ('seg2', (0., 2.0, 1.0)), 'heart': ('seg2', (0., 1.7, .6)), 'crown': ('head', (0., 6.5, 0.))}
    for p in T.P: p['far'] = '012'
    print('LORD', sum(len(p['F']) for p in T.P), 'triangles', len(names), 'bones'); return T

# ------------------------------------------------------------------------------------------------ those who come down
def bent(f):
    """A man whose joints are somewhere else than usual: f(at, k) puts them there before anything grows on them."""
    old = QB.joints
    def j(*a, **k): at = old(*a, **k); f(at, at['neck'][1] / 1.56); return at
    class With:
        def __enter__(s): QB.joints = j
        def __exit__(s, *a): QB.joints = old
    return With()
SHIFT, SHIFT2, BREECH = ('oak_shift', (1., .97, .88)), ('oak_shift2', (1., 1., 1.)), ('dun', (.42, .46, .56))
PALE = ('pallor', (.78, .84, .86)); PALE2 = ('pallor', (.86, .84, .74))
@make
def v_oak_neck():
    """By the neck. It took all night, and the neck is as long as the night was."""
    def f(at, k): at['head'] = at['neck'] + V3(.15, .46, .06) * k; at['neck'] = at['neck'] + V3(-.01, .02, 0) * k
    def ex(T, at, q):
        k = q.k; n, h = at['neck'], at['head']; d = unit(h - n); c = n + (h - n) * .62; P = [c + (unit(np.cross(d, V3(0, 0, 1))) * math.sin(a) + unit(np.cross(d, V3(1, 0, 0))) * math.cos(a)) * .068 * k + d * .03 * math.sin(a) * k for a in np.linspace(0, TAU, 11)]; T.add(tube(P, .021 * k, 6), 'oak_rope', bone='neck'); b = P[8]; T.add(tube([b + UP * .05 * k, b - UP * .10 * k], .036 * k, 6), 'oak_rope', bone='neck')
        T.add(tube(spline([b, b + V3(-.10, .02, -.08) * k, q(-.10, 1.40, -.17), q(-.06, 1.05, -.19), q(-.10, .62, -.24), q(-.14, .22, -.36), q(-.02, .02, -.62)], 2), .020 * k, 5), 'oak_rope', bone='chest'); [T.spot(c + d * y * k, .06 * k, (.17, .07, .10), .8, .6) for y in (-.05, .06)]; T.spot(h + V3(0, .02, .05) * k, .09 * k, (.22, .13, .20), .55, .6)
    with bent(f): return QB.body('v_oak_neck', tall=1.86, wide=.92, gaunt=1., bulk=.75, lean=2, neck=.8, arm=1.18, head='gape+hair', tilt=(6, 8, -46), wears=[('gown', SHIFT, dict(long=.62))], skin=PALE, blood=.45, claws=.010, extra=ex)
@make
def v_oak_foot():
    """By the heel: a traitor's hanging. The blood has gone to his head, and stayed."""
    L_ = 2.62
    def f(at, k):
        for s, x in (('L', 1), ('R', -1)): a = at['arm' + s]; at['fore' + s] = a + V3(x * .07, .27, .05) * k; at['hand' + s] = a + V3(x * .05, .56, .10) * k
        at['shinL'] = V3(.06, .50, .01) * k; at['footL'] = V3(.045, .10, -.02) * k; at['shinR'] = V3(-.34, .64, .10) * k; at['footR'] = V3(-.02, .48, -.16) * k
    with bent(f): T = QB.body('v_oak_foot', tall=1.84, wide=.96, gaunt=.9, bulk=.95, lean=0, neck=1.1, arm=1., head='gape+hair', tilt=(-8, 6, 0), wears=[('breeches', BREECH), ('cord', 'oak_rope')], skin=PALE2, blood=.8, claws=.012, tris=6000)
    at0 = T.at; k = at0['neck'][1] / 1.56; H = L_ * k; go = lambda p: V3(-p[0], H - p[1], p[2]); at, kin, tips = {}, {}, {}
    def bone(n, up, p, tip=None): at[n] = V3(*p); kin[n] = up; tips.update({n: V3(*tip)} if tip is not None else {})
    bone('hips', None, go(at0['hips'])); bone('spine', 'hips', go(at0['spine'])); bone('chest', 'spine', go(at0['chest'])); bone('neck', 'chest', go(at0['neck'])); bone('head', 'neck', go(at0['head']), go(at0['head'] + UP * .2 * k)); bone('jaw', 'head', go(at0['head'] + V3(0, .02, .06) * k), go(at0['head'] + V3(0, -.03, .11) * k))
    for a, b in (('L', 'R'), ('R', 'L')): bone('arm' + b, 'chest', go(at0['arm' + a])); bone('fore' + b, 'arm' + b, go(at0['fore' + a])); bone('hand' + b, 'fore' + b, go(at0['hand' + a]), go(at0['hand' + a] + unit(at0['hand' + a] - at0['fore' + a]) * .17 * k))
    a0 = go(at0['footL'] + V3(0, .03, 0)); R0 = [a0 + UP * y for y in (.0, .62, 1.24, 1.86)]
    for i in range(4): bone(f'tail{i + 1}', f'tail{i}' if i else 'hips', R0[i], R0[i] + UP * .7 if i == 3 else None)
    names = list(at); to = {'': 'hips', 'spine': 'spine', 'chest': 'chest', 'clavL': 'chest', 'clavR': 'chest', 'neck': 'neck', 'head': 'head', **{b + s: b + o for b in ('arm', 'fore', 'hand') for s, o in (('L', 'R'), ('R', 'L'))}}; lodge(T, 0, 0, to, (0, H, 0), (0, 0, 180), (0, 0, 0), names); T.at, T.kin, T.tips, T.rig = at, kin, tips, 'ghost'; [T.r.pop(x, None) for x in ('points',)]; T.r['scale'] = 1.6
    P = [a0 + V3(math.sin(a) * .062, -.02 + .012 * math.sin(a * 2), math.cos(a) * .062 - .01) for a in np.linspace(0, TAU, 10)]; T.add(tube(P, .024, 6), 'oak_rope', bone='hips'); T.add(tube([a0 + V3(0, .02, .07), a0 + V3(0, .16, .03)], .040, 6), 'oak_rope', bone='hips')
    for i in range(4): T.add(tube([R0[i] - UP * .05 + V3(0, .12 if not i else 0, 0), R0[i] + UP * .33, R0[i] + UP * .68], .021, 5), 'oak_rope', bone=f'tail{i + 1}')
    T.spot(at['head'], .26, (.26, .060, .070), .60, .5); T.spot(at['neck'] - UP * .02, .16, (.20, .07, .08), .5, .6); T.spot(R0[3] + UP * .75, .55, BLACK, .95, .95); T.r['points'] = {'head': ('head', at['head'] - UP * .06), 'chest': ('chest', at['chest'] + V3(0, 0, .12)), 'back': ('chest', at['chest'] + V3(0, 0, -.14))}; return T
@make
def v_oak_cage():
    """In irons. A smith measured him for it while he could still say where it pinched."""
    def ex(T, at, q):
        k = q.k; c = lambda a, y, r: V3(math.sin(a) * r, y * 1., math.cos(a) * r * .92) * k + V3(0, 0, .02) * k; Y = [(.70, .27), (.96, .335), (1.28, .37), (1.60, .355), (1.86, .25), (2.02, .10)]
        for y, r in Y[:5]: T.add(tube([c(a, y, r) for a in np.linspace(0, TAU, 17)], .019 * k, 4, flat=2.0), 'oak_iron', bone='chest')
        for i in range(8): a = i / 8 * TAU + .39; T.add(tube([c(a, y, r) for y, r in Y], .017 * k, 4), 'oak_iron', bone='chest')
        [T.add(tube([c(a, .70, .27), c(a + math.pi, .70, .27)], .017 * k, 4), 'oak_iron', bone='chest') for a in (.0, 1.57)]; [T.add(lump(.030 * k, T.g, c(i / 8 * TAU + .39, y, r + .012), .1, 1), 'oak_iron', bone='chest') for i in range(0, 8, 2) for y, r in Y[1:4:2]]
        T.add(tube([V3(0, 2.0, .02) * k, V3(0, 2.12, .02) * k], [.10 * k, .05 * k], 7), 'oak_iron', bone='chest'); 
        for i in range(6): y = 2.16 + i * .085; e = V3(.045, 0, 0) if i % 2 else V3(0, 0, .045); p = V3(.01 * i, y, .02 - .012 * i * i) * k; T.add(tube([p + e * k * math.sin(a) + UP * .062 * k * math.cos(a) for a in np.linspace(0, TAU, 7)], .013 * k, 4), 'oak_iron', bone='chest')
        for s in (-1, 1): T.add(tube([c(s * 1.35, 1.28, .37), c(s * 1.35, 1.28, .37) + V3(s * .05, -.30, .05) * k], [.012 * k, .012 * k], 4), 'oak_iron', bone='chest')
    return QB.body('v_oak_cage', tall=1.84, wide=1.02, gaunt=1., bulk=.9, lean=8, neck=.9, arm=1.26, head='skull+hair', tilt=(14, -6, 10), wears=[('rags', ('dun', (.40, .44, .54)))], L=('flail', 'oak_iron'), skin=('gravehand', (.86, .84, .78)) if False else ('pallor', (.62, .60, .52)), blood=.3, claws=.012, extra=ex)
@make
def v_oak_sack():
    """Sewn into a sack and thrown into the pond. The sack held."""
    def ex(T, at, q):
        g = T.g; names = q.names; B = [b for b in names if b not in ('jaw',)]; X = np.array([at[b] for b in B]); z0, z1 = X[:, 2].min(), X[:, 2].max()
        for u in (.16, .40, .64, .86):
            z = z1 + (z0 - z1) * u; b = B[int(np.abs(X[:, 2] - z).argmin())]; o = at[b]; P = []
            for a in np.linspace(0, TAU, 12): p, n = q.ask(V3(o[0], o[1], z) + V3(math.sin(a), math.cos(a), 0) * .6); P.append(p + n * .006)
            T.add(tube(P, .020, 5), 'oak_rope', bone=b); T.add(lump(.036, g, P[2] + UP * .01, .2, 1), 'oak_rope', bone=b)
        for i in range(15): z = z1 + (z0 - z1) * (i + .5) / 15; b = B[int(np.abs(X[:, 2] - z).argmin())]; p, n = q.ask(V3(.02, 1.4, z)); s = .045 * (1 if i % 2 else -1); T.add(tube([p + V3(-.045, .006, s * .4), p + V3(.045, .006, -s * .4)], .009, 4), 'oak_ropedark', bone=b)
        h = at['head']; T.spot(h + V3(0, -.05, .20), .07, (.030, .030, .036), .8, .5); T.spot(V3(0, -.05, (z0 + z1) / 2), .30, (.05, .06, .07), .55, .4, V3(0, -.05, z0))
    return QT.beast('v_oak_sack', 'worm', like='leech', size=1.0, hide='cloth', head='face', back='', tail='none', tone=(1.02, 1.10, 1.16), blood=.5, long=1.30, thick=.86, rear=.62, eyes='white', extra=ex)
@make
def v_oak_drawn():
    """Drawn, and then forgotten between the horses and the axe. He still thinks it is funny."""
    def ex(T, at, q):
        g = T.g
        for b in [x for x in q.names if x.startswith('leg') and x[-2] == 'c' or x.startswith('leg') and x.endswith('c')]: a, e = q.ends(b); d = unit(e - a); s_ = unit(np.cross(d, UP)); n = np.cross(s_, d); c = a + (e - a) * .25; T.add(tube([c + (s_ * math.sin(t) + n * math.cos(t)) * .046 for t in np.linspace(0, TAU, 8)], .017, 5), 'oak_rope', bone=b); o = V3(c[0], 0, c[2]); o = unit(o); T.add(tube(spline([c + o * .04, c + o * .22 + UP * .03, [c[0] + o[0] * .46, .02, c[2] + o[2] * .40], [c[0] + o[0] * .66 + .06, .016, c[2] + o[2] * .5]], 2), .016, 4), 'oak_rope', bone=b)
        J = QB.joints(1.62, 1.04); C = Clay(.011); trunk(C, J, 1.04, .9, .95, 0., .9, .1, 0., .7); V, F, N = C.skin(); c = (V.min(0) + V.max(0)) / 2; R_ = turn((90, 0, 0)); h = at['hips'][1]; go = lambda v: (v - [0, J['spine'][1], 0]) @ turn((90, 0, 180)).T * [1, .92, 1] + V3(0, h + .02, -.16); v, f = fewer(V, F, 1100); T.add((go(v), f, None), 'pallor', bone='hips', fine=(go(V), N @ turn((90, 0, 180)).T))
        p = at['head'] + V3(0, -.02, .05); C = Clay(.0062); f_ = face(C, p, 1.18, turn((-16, 0, 180)).T, mouth=2.1, nose=.9, gaunt=1., bone='head'); C.cap(V3(0, h - .01, at['head'][2] - .16), p, .050, .046, .03, bone='head'); V, F, N = C.skin(); v, f = fewer(V, F, 900); T.add((v, f, None), 'pallor', bone='head', fine=(V, N)); teeth(T, f_, 1.18, 2.1, 'head', 8, 'oldtooth', .1, 1.3); T.spot(f_(0, -.10, .07), .042, BLACK, .9, .4); [T.spot(f_(s * .030, -.002, .085), .020, (.32, .30, .25), .9, .3) for s in (-1, 1)]; [T.add(tube(spline([f_(x * .05, .085, -.02), f_(x * .07, .17, .0), f_(x * .05, .30, .03)], 2), [.022, .018, .004], 4, flat=.4), 'oak_hair', bone='head') for x in (-1.2, -.4, .4, 1.2)]
        T.spot(V3(0, h + .10, -.05), .16, (.24, .05, .045), .8, .4, V3(0, h + .10, .25)); [T.spot(at[b], .10, (.26, .06, .06), .7, .5) for b in q.names if b.endswith('a')]
    return QT.beast('v_oak_drawn', 'crawler', like='hand', legs=4, limb='arms', size=1.7, hide='skin', head='none', horns='none', tone=(1.0, 1.02, .98), blood=.8, high=1.0, spread=1.16, thick=.9, bulk=.62, extra=ex)

# ------------------------------------------------------------------------------------------------ what stands on the hill
@head('beam skin', fire=.10)
def i_glory(T, p, k, hangs):
    """a hanged man's left hand, pickled and lit at the finger ends: whoever carries it is not seen by those who sleep"""
    g = T.g; sk = T.st('skin#9a8e74'); dk = T.st('skin#5c5448'); c = p + UP * .16 * k; C = Clay(.016 * k); C.egg(c, V3(.088, .115, .040) * k, None, .02 * k); C.cap(c - UP * .10 * k, p - UP * .08 * k, .048 * k, .042 * k, .03 * k); L = [(-.072, .10, -.30, .19), (-.030, .125, -.10, .235), (.014, .128, .05, .245), (.056, .108, .22, .20), (.085, -.01, .85, .15)]; tips = []
    for x, y, a, l in L: b = c + V3(x, y - .03, 0) * k; m = b + V3(math.sin(a) * .5, math.cos(a) * .5, .06) * l * k; e = b + V3(math.sin(a * .8), math.cos(a * .8), .02) * l * k; C.cap(b, m, .024 * k, .021 * k, .014 * k); C.cap(m, e, .021 * k, .015 * k, .008 * k); tips.append(e)
    V, F, N = C.skin(); v, f = fewer(V, F, 420); T.add((v, f, None), sk, fine=(V, N)); [T.add(lump(.014 * k, g, e, .1, 1), dk) for e in tips]; [T.lit(e + UP * .015 * k, T.light, flame=.10 * k) for e in tips]; T.add(tube([p + V3(math.sin(a) * .056, -.03 + .010 * math.sin(a * 2), math.cos(a) * .050) * k for a in np.linspace(0, TAU, 9)], .016 * k, 4), T.st('rope#8a7654')); T.add(tube([p + V3(.05, -.03, .02) * k, p + V3(.09, -.14, .04) * k, p + V3(.08, -.26, .05) * k], .011 * k, 4), T.st('rope#8a7654')); [T.add(tube([e, e + V3(.012, -.05, .012) * k], [.010 * k, .003 * k], 4), T.st('wax#c8b48c')) for e in tips[1:4]]
lamp('v_oak_lamp_a', 'glory', '#ffdca0', '#5a4e3e', on='stand', foot='pole', high=1.75, size=1.55)
lamp('v_oak_lamp_b', 'glory', '#ffdca0', '#5a4e3e', on='floor', size=1.25)
low('v_oak_low', 'wattle', '#8a7c62 #6a5c48', high=1.0)
def pole_(T, a, b, w=.17, st=PALEOAK, seg=2): T.add(plank(a, b, w, w, T.g, (0, .1, 1), seg=seg), T.st(shade_(st, T.g.uniform(.85, 1.12))))
def crow_(T, p, yaw=0., k=1.): i = T.mark(); b = T.st('feather#24242c'); T.add(lump((.075, .085, .15), T.g, (0, .11, 0), .05, 1), b); T.add(lump((.055, .055, .065), T.g, (0, .21, .11), .03, 1), b); T.add(tube([(0, .205, .16), (0, .19, .25)], [.022, .003], 4), T.st('horn#1c1a1a')); T.add(tube([(0, .10, -.10), (0, .06, -.30)], [.055, .02], 4, flat=.35), b); [T.add(tube([(x * .03, .05, 0), (x * .035, -.01, .02)], .009, 3), T.st('horn#1c1a1a')) for x in (-1, 1)]; T.shift(i, p, (0, yaw, 0), k)
def mound(T, r=.9, h=.16, c=(0, 0), st='mud#3a4250'): V, F, _ = lump((r, h, r), T.g, (c[0], 0, c[1]), .16, 2, 2.6); T.add((V, F, None), T.st(st))
@thing('v_oak_post_a', tris=1500, out=512)
def _(T):
    """A gibbet for one, the old kind: he can see the road, and the road can see him."""
    g = T.g; mound(T, .75); pole_(T, (0, -.1, 0), (.04, 4.5, 0), .20); pole_(T, (-.45, 4.36, 0), (1.55, 4.30, .02), .17); pole_(T, (.04, 3.35, 0), (.92, 4.24, 0), .12); [pole_(T, (x * .75, -.05, z * .75), (0, 1.0, 0), .10, seg=1) for x, z in ((1, .3), (-.9, .5), (.1, -1))]; [T.add(tube([V3(1.32 + math.cos(a) * .012, 4.31 + math.sin(a) * .11, math.cos(a) * .11) for a in np.linspace(0, TAU, 8)], .018, 4), T.st(HEMP))]; T.add(tube([(1.32, 4.22, .02), (1.33, 3.9, .02), (1.32, 3.62, 0)], .018, 4), T.st(HEMP)); hanged(T, (1.32, 3.35, 0), QS(T, 0), 25, 5, 150); crow_(T, (.55, 4.40, 0), 70); T.add(cube((0, 2.2, .11), (.46, .30, .03), g, .006, .02, (0, 0, -7)), T.st('board#8a7c62')); [T.add(tube([(-.15, y, .13), (.15, y - .012, .13)], .010, 3), T.st('char#1c1a1a')) for y in (2.27, 2.20, 2.13)]
@thing('v_oak_post_b', tris=1500, out=512)
def _(T):
    """A wheel on a pole, and somebody plaited into its spokes."""
    g = T.g; mound(T, .7); pole_(T, (0, -.1, 0), (-.03, 3.55, 0), .19); i = T.mark(); PART['wheel'](T, (0, -.78, 0), .78, 'beam#7c705c', 'rust#5a4038', 9); T.shift(i, (0, 3.66, 0), (90, 20, 0)); a = [(-.62, .10, .30), (-.30, .16, .05), (.10, .18, -.10), (.42, .14, -.30)]; sk = T.st('skin#848a86'); C = Clay(.024); C.path([V3(*p) for p in a], [.05, .12, .13, .08], .03, n=2); C.egg(V3(.60, .10, -.42), V3(.09, .085, .10), None, .02); C.path([V3(-.05, .16, 0), V3(.30, .13, .42), V3(.62, -.06, .60), V3(.72, -.46, .62)], [.045, .036, .032, .026], .015, n=2); C.path([V3(.12, .16, -.1), V3(-.12, .12, -.55), V3(-.34, -.05, -.80), V3(-.36, -.52, -.84)], [.045, .036, .032, .026], .015, n=2); C.path([V3(-.55, .1, .28), V3(-.80, .0, .62), V3(-.86, -.45, .74)], [.06, .046, .03], .015, n=2); C.path([V3(-.58, .1, .24), V3(-.92, .02, -.05), V3(-1.02, -.55, -.05)], [.06, .046, .03], .015, n=2); V, F, N = C.skin(); v, f = fewer(V, F, 380); up = V3(0, 3.66, 0); T.add((v + up, f, None), sk, fine=(V + up, N)); T.add(tube([up + V3(-.45, .20, .18), up + V3(-.1, .24, -.02), up + V3(.22, .24, -.16)], [.10, .165, .13], 7, flat=.7), T.st('linen#9c8e74')); [T.spot(up + V3(x, .1, z), .13, DRY_, .9, .8, up + V3(x * 1.05, -.4, z * 1.05)) for x, z in ((.4, .45), (-.3, -.7), (-.8, .5), (-.95, 0))]; crow_(T, up + V3(.34, .16, .10), 200); crow_(T, up + V3(-.55, .12, -.45), 40); [T.add(tube([up + V3(math.sin(b) * .76, 0, math.cos(b) * .76), up + V3(math.sin(b) * .80, -.5, math.cos(b) * .80)], .013, 3), T.st(HEMP)) for b in (.3, 1.9, 3.6, 5.2)]
@thing('v_oak_post_c', tris=1700, out=512)
def _(T):
    """The irons, hung from a bent beam. The one inside has been let off the hook by the crows, piece by piece."""
    g = T.g; ir = T.st('rust#5e4a44'); mound(T, .7); P = spline([V3(-.5, -.1, 0), V3(-.45, 1.8, 0), V3(-.20, 3.6, 0), V3(.45, 4.55, 0), V3(1.15, 4.55, 0)], 3); T.add(tube(P, np.linspace(.15, .085, len(P)), 6, shape=lambda x, i: 1 + .08 * math.sin(x * 3 + i)), T.st(PALEOAK)); [pole_(T, (-.5 + x * .7, -.05, z * .7), (-.46, 1.1, 0), .10, seg=1) for x, z in ((.9, .5), (-.8, .4), (.1, -1))]; c = lambda a, y, r: V3(1.12 + math.sin(a) * r, y, math.cos(a) * r); Y = [(1.55, .12), (1.80, .29), (2.35, .34), (2.95, .31), (3.35, .20), (3.55, .05)]
    [T.add(tube([c(a, y, r) for a in np.linspace(0, TAU, 11)], .020, 4, flat=1.8), ir) for y, r in Y[1:5]]; [T.add(tube([c(i / 7 * TAU, y, r) for y, r in Y], .017, 4), ir) for i in range(7)]; T.add(tube([(1.12, 3.5, 0), (1.13, 4.0, 0), (1.12, 4.55, 0)], .028, 5, shape=lambda x, i: 1 + .4 * math.sin(i * 2)), ir); bn = T.st('bone#a89a7c'); T.add(put(lump((.085, .10, .105), g, (0, 0, 0), .05, 1), (1.20, 2.98, .12), (24, 20, 10)), bn); [T.add(lump(.022, g, (1.20 + s * .036, 2.97, .215), .1, 1), T.st('pit')) for s in (-1, 1)]; T.add(tube([(1.12, 2.0, -.02), (1.10, 2.45, -.06), (1.14, 2.86, 0)], .035, 5), bn); [T.add(tube([V3(1.12 + math.sin(a) * .15, 2.72 - i * .085 - .03 * abs(math.sin(a)), math.cos(a) * .12) for a in np.linspace(-2.6, 2.6, 7)], .014, 3), bn) for i in range(4)]; T.add(tube([(1.30, 2.7, .05), (1.44, 2.35, .24), (1.50, 1.95, .42)], [.026, .020, .024], 4), bn); T.add(tube([(1.05, 1.95, .02), (.98, 1.60, .24), (.95, 1.15, .26)], [.034, .028, .026], 4), bn); T.add(tube([(1.05, 1.2, .30), (.95, 1.10, .26), (.94, 1.05, .40)], .02, 4), bn); T.add(tube(spline([(1.0, 2.5, .1), (1.14, 2.2, .16), (1.05, 1.7, .22)], 2), [.15, .14, .12, .09, .05], 6, flat=.6), T.st('linen#6c7078')); crow_(T, (1.10, 3.57, .02), -60)
@thing('v_oak_root', tris=1700, out=512)
def _(T):
    """A root of the oak, a hundred steps from the oak. It comes up to see who is there, and somebody has been tied to it."""
    g = T.g; q = T.st('root#5c5650')
    for P, r in (([(-1.7, -.3, .2), (-1.35, .9, .1), (-.5, 1.75, -.1), (.55, 1.55, 0), (1.35, .65, .2), (1.9, -.3, .5)], .34), ([(-1.5, -.2, -.4), (-1.0, .5, -.5), (-.2, 1.0, -.35), (.4, 1.6, -.05), (.95, 2.45, .1), (1.75, 2.75, .3)], .22), ([(.5, 1.5, 0), (.9, .8, .6), (1.0, .2, 1.1), (1.05, -.2, 1.4)], .15), ([(-.6, 1.7, -.1), (-1.0, 2.2, .1), (-1.7, 2.35, .3)], .13)): Q = spline([V3(*p) for p in P], 4); n = len(Q); T.add(tube(Q, np.linspace(r, r * .22, n) * (1 + .1 * np.sin(np.arange(n) * 1.9)), 8, shape=lambda x, i: 1 + .15 * math.sin(x * 2 + i * .6) + .08 * math.sin(x * 5)), q)
    for i in range(12): a = g.uniform(-1.3, 1.3); b = V3(a, 1.75 - .55 * a * a, g.uniform(-.1, .1)); T.add(tube([b, b + V3(g.normal(0, .1), g.uniform(.15, .4), g.normal(0, .15)), b + V3(g.normal(0, .25), g.uniform(.3, .7), g.normal(0, .3))], [.05, .03, .006], 4), q)
    for x, l in ((-.95, .55), (-.25, .95), (.15, .4), (.75, .7), (1.45, 1.3)): y = 1.78 - .5 * x * x + (1.5 if x > 1 else 0); T.add(tube([(x, y, .05), (x + .02, y - l / 2, .06), (x, y - l, .05)], .016, 4), T.st(HEMP)); noose(T, (x, y - l, .05), .13, T.st(HEMP), .017, g.uniform(0, 180), None, False, 8, 4)
    hanged(T, (-.22, 1.30, .28), QS(T, 1), 10, 8, 150, cut_='legs'); mound(T, 1.0, .12, (-1.6, .1)); mound(T, .8, .10, (1.8, .5))
@thing('v_oak_gate', tris=1900, out=512, size=1.12)
def _(T):
    """The way up the hill goes under a beam. One is measured in passing."""
    g = T.g; [(pole_(T, (s * 2.35, -.1, 0), (s * 2.25, 4.25, 0), .26), pole_(T, (s * 2.32, 2.7, 0), (s * 1.35, 4.05, 0), .14), [pole_(T, (s * 2.35 + x * .8, -.05, z * .8), (s * 2.32, 1.3, 0), .12, seg=1) for x, z in ((s * .8, .4), (0, 1), (0, -1))], mound(T, .8, .14, (s * 2.35, 0))) for s in (-1, 1)]; pole_(T, (-2.9, 4.18, 0), (2.95, 4.24, 0), .26); T.add(cube((0, 4.52, 0), (1.5, .46, .07), g, .01, .03, (0, 0, 2)), T.st('board#8a7c62')); [T.add(tube([(x, 4.40, .05), (x + .04, 4.52, .055), (x - .02, 4.64, .05)], .018, 3), T.st('char#1c1a1a')) for x in np.linspace(-.6, .6, 9)]
    for i, x in enumerate((-1.45, -.75, 0., .8, 1.5)): l = (.55, .95, .7, 1.05, .6)[i]; T.add(tube([(x, 4.12, 0), (x + .02, 4.12 - l / 2, .01), (x, 4.12 - l, 0)], .020, 4), T.st(HEMP)); noose(T, (x, 4.12 - l, 0), .15, T.st(HEMP), .021, (20, 80, 0, 130, 50)[i]); T.add(tube([V3(x, 4.21 + math.cos(a) * .155, math.sin(a) * .155) for a in np.linspace(0, TAU, 8)], .021, 4), T.st(HEMP))
    hanged(T, (-2.72, 3.30, .05), QS(T, 1), 60, 11, 150); T.add(tube([(-2.72, 3.5, .05), (-2.72, 4.15, 0)], .018, 4), T.st(HEMP)); crow_(T, (1.9, 4.38, 0), 150); crow_(T, (-1.2, 4.36, 0), 20)
@thing('v_oak_triple', tris=3000, out=512)
def _(T):
    """The triple tree: three legs, three beams, and room for twenty-four at a time."""
    g = T.g; R = 2.05; H = 4.5; A_ = [i / 3 * TAU + .52 for i in range(3)]; P = [V3(math.sin(a) * R, 0, math.cos(a) * R) for a in A_]; [(pole_(T, p - UP * .1, p * .96 + UP * H, .24), mound(T, .6, .12, (p[0], p[2])), pole_(T, p * 1.45, p + UP * 1.2, .12, seg=1)) for p in P]
    for i in range(3):
        a, b = P[i] * .97 + UP * (H - .1), P[(i + 1) % 3] * .97 + UP * (H - .1); d = unit(b - a); pole_(T, a - d * .5, b + d * .5, .22); [pole_(T, x + d * s * .06 - UP * .95, x + d * s * .75 - UP * .08, .11, seg=1) for x, s in ((a, 1), (b, -1))]
        for j, u in enumerate((.28, .52, .76)): p = a + (b - a) * u; l = g.uniform(.35, .9); T.add(tube([p + V3(0, .1, 0), p - UP * l * .5 + V3(.02, 0, 0), p - UP * l], .019, 4), T.st(HEMP)); (hanged(T, p - UP * (l + .26), QS(T, i + j), math.degrees(A_[i]) + g.uniform(-40, 40), i * 3 + j + 20, 120) if (i, j) != (0, 1) else noose(T, p - UP * l, .15, T.st(HEMP), .021, 40)); T.add(tube([p + V3(d[2] * math.sin(t) * .13, math.cos(t) * .13, -d[0] * math.sin(t) * .13) for t in np.linspace(0, TAU, 7)], .020, 4), T.st(HEMP))
    T.add(cube((0, .02, 0), (1.2, .30, .9), g, .01, .03, (0, 24, 0)), T.st('board#6c5e48')); T.spot(V3(0, .3, 0), .6, DRY_, .8, .6); T.add(lump((.09, .10, .11), g, (.25, .40, .1), .05, 1), T.st('bone#a89a7c')); crow_(T, P[1] * .97 + UP * (H + .08), 100)
@thing('v_oak_walk', tris=2600, out=512)
def _(T):
    """The ropewalk: a wheel, a trestle, three strands. The hemp ran out in the second year. They went on with what there was."""
    g = T.g; w = PALEOAK; [pole_(T, (-2.2, -.05, s * .42), (-2.2, 1.75, s * .20), .15) for s in (-1, 1)]; pole_(T, (-2.75, .05, -.45), (-2.2, .95, -.3), .11, seg=1); pole_(T, (-2.75, .05, .45), (-2.2, .95, .3), .11, seg=1); PART['wheel'](T, (-2.2, .18, .0), .98, 'beam#7c705c', 'rust#5a4038', 8, False, 90); T.add(tube([(-2.35, 1.16, 0), (-1.75, 1.16, 0)], .06, 7), T.st('blackiron')); T.add(tube([(-2.35, 1.16, 0), (-2.45, 1.5, .1), (-2.62, 1.5, .1)], .028, 5), T.st('blackiron'))
    [pole_(T, (1.7 + x, -.05, s * .55), (1.7, 1.25, s * .10), .12, seg=1) for s in (-1, 1) for x in (-.35, .35)]; pole_(T, (1.7, 1.22, -.42), (1.7, 1.22, .42), .14, seg=1); [T.add(tube([(1.7, 1.25, z), (1.7, 1.48, z)], .03, 5), T.st('beam#7c705c')) for z in (-.28, 0, .28)]
    X = np.linspace(-1.75, 2.55, 40); sag = lambda x: 1.18 - .16 * (1 - ((x + .1) / 1.9) ** 2) * (abs(x) < 2)
    for k in range(3): r = np.interp(X, [-1.75, -.9, -.2, .7, 1.7, 2.5], [.05, .07, .22, .20, .20, .26]); P = [V3(x, sag(x) + math.sin(k * TAU / 3 + x * 5) * r_, math.cos(k * TAU / 3 + x * 5) * r_) for x, r_ in zip(X, r)]; T.add(tube(P, np.interp(X, [-1.75, 0, 2.5], [.040, .046, .036]), 5), T.st((HEMP, 'rope#8a7654', 'twine#3a2c24')[k]))
    C = Clay(.022); s = lambda x, y=0, z=0: V3(x, sag(x) + y, z); C.path([s(-.62, .02), s(-.2, .03), s(.35, .02)], [.11, .15, .12], .03, n=2); C.egg(s(-.86, .04, .05), V3(.105, .09, .09), None, .02); C.path([s(.35, 0, .06), s(.85, .02, .10), s(1.35, 0, .08)], [.08, .06, .045], .02, n=2); C.path([s(-.5, -.06, .10), s(-.40, -.42, .30), s(-.28, -.74, .34)], [.045, .036, .028], .015, n=2); V, F, N = C.skin(); v, f = fewer(V, F, 330); T.add((v, f, None), T.st('skin#8a8a80'), fine=(V, N)); [T.add(tube(spline([s(-.95, .06, .05), s(-1.2, -.05, .1), s(-1.5, .03 * i, .05)], 2), [.04, .035, .025, .02, .012], 4), T.st('twine#3a2c24')) for i in (-1, 1)]; T.spot(s(-.2, 0, .12), .2, DRY_, .9, .6, s(-.2, -.5, .12)); T.spot(s(-.86, .02, .13), .04, BLACK, .9, .6)
    for i in range(3): T.add(tube([V3(-1.0 + i * .9 + math.sin(a) * (.32 - .03 * t), .05 + t * .075, .95 + math.cos(a) * (.32 - .03 * t)) for t in range(3) for a in np.linspace(0, TAU, 8)[:-1]], .042, 5), T.st((HEMP, 'rope#8a7654', HEMP)[i])) if i != 1 else T.add(blades(np.array([[0, .05, -1.0]] * 40), (0, 1, .1), g, 40, .85, .02), T.st('straw#a8986c'))
@thing('v_oak_stool', tris=2200, out=512)
def _(T):
    """The ducking stool. If she sinks she was innocent. There have been a great many innocent."""
    g = T.g; [pole_(T, (-.4 + x, -.05, s * .55), (-.4, 1.62, s * .16), .15) for s in (-1, 1) for x in (-.45, .45)]; T.add(tube([(-.4, 1.52, -.5), (-.4, 1.52, .5)], .055, 6), T.st('blackiron')); a, b = V3(-2.6, 2.35, 0), V3(2.75, .98, 0); pole_(T, a, b, .19, seg=4); T.add(tube([(-2.5, 2.35, 0), (-2.55, 1.2, .1), (-2.3, .05, .3), (-1.9, .03, .7)], .022, 4), T.st(HEMP)); T.add(cube((-2.45, 1.9, 0), (.34, .5, .34), g, .02, .03), T.st('stone#5c6068'))
    c = b + V3(-.05, -.42, 0); q = T.st('board#6c6250'); T.add(cube(c + (0, 0, 0), (.62, .06, .60), g, .008, .02), q); T.add(cube(c + (.30, .02, 0), (.06, .86, .60), g, .008, .02), q); [T.add(cube(c + (0, .02, z * .30), (.6, .34, .05), g, .008, .02), q) for z in (-1, 1)]; [T.add(tube([c + V3(x, .3, z), b + V3(-.1, .06, 0)], .016, 4), T.st('rust#5e4a44')) for x in (-.28, .28) for z in (-.28, .28)]
    C = Clay(.022); C.path([c + V3(.10, .12, 0), c + V3(.12, .42, .02), c + V3(.10, .62, .04)], [.13, .12, .10], .03, n=2); C.egg(c + V3(-.02, .78, .07), V3(.085, .105, .09), None, .025); C.path([c + V3(.05, .12, .1), c + V3(-.32, .13, .13), c + V3(-.36, -.30, .14)], [.08, .06, .04], .02, n=2); C.path([c + V3(.05, .12, -.1), c + V3(-.32, .11, -.10), c + V3(-.40, -.28, -.16)], [.08, .06, .04], .02, n=2); [C.path([c + V3(.10, .56, z * .15), c + V3(.0, .34, z * .30), c + V3(-.22, .36, z * .30)], [.045, .036, .03], .015, n=2) for z in (-1, 1)]; V, F, N = C.skin(); v, f = fewer(V, F, 380); T.add((v, f, None), T.st('linen#8c98a4'), fine=(V, N)); T.add(tube(spline([c + V3(0, .90, .06), c + V3(-.10, .78, .10), c + V3(-.14, .45, .12), c + V3(-.12, .2, .15)], 2), [.08, .10, .09, .06, .05, .03, .01], 6, flat=.5), T.st('twine#241e1c')); [T.add(tube([c + V3(.13, y, z) for z, y in ((-.31, h), (-.12, h + .06), (.12, h + .06), (.31, h))], .018, 4), T.st(HEMP)) for h in (.24, .44)]
    for _ in range(9): x, z = g.uniform(1.6, 3.4), g.uniform(-.9, .9); T.add(blades(np.array([[x, -.02, z]] * 6), (0, 1, 0), g, 6, .75, .02), T.st('reed#7c745c'))
@thing('v_oak_boots', tris=2600, out=512)
def _(T):
    """They take the boots off first: it is a pity about the leather. Nobody has ever come back for a pair."""
    g = T.g; V, F, _ = lump((1.35, .62, 1.15), g, (0, -.02, 0), .14, 2, 2.); T.add((V, F, None), T.st('hide#2c2624')); ask = on(V, F)
    for i in range(30):
        a = g.uniform(0, TAU); e = g.uniform(.1, 1.) ** .6; p, n = ask(V3(math.sin(a) * 1.4 * e, 1., math.cos(a) * 1.2 * e)); m = T.mark(); c = ('hide#6a4c38', 'hide#3a3230', 'hide#7c6a54', 'hide#54484a')[i % 4]; k = g.uniform(.85, 1.3)
        if i % 6 == 5: T.add(lathe([(.001, .13), (.10, .12), (.11, .02), (.24, .0), (.23, -.012), (.10, .0)], 9), T.st(c))
        else: h = g.uniform(.16, .40); T.add(tube([(0, .03, -.05), (0, .10, -.06), (.005, .10 + h * .5, -.06), (.0, .10 + h, -.055)], [.055, .058, .060, .078], 6), T.st(c)); T.add(tube([(0, .05, -.07), (0, .055, .03), (0, .045, .12), (0, .035, .19)], [.055, .060, .056, .02], 6, flat=.7), T.st(c)); T.add(lump((.05, .012, .06), g, (0, .10 + h, -.055), 0, 1), T.st('pit'))
        T.shift(m, p + n * .02, (g.uniform(-75, 40), g.uniform(0, 360), g.uniform(-60, 60)), k)
    pole_(T, (.1, .1, -.2), (0, 2.5, -.15), .12); T.add(cube((0, 2.1, -.08), (.8, .42, .04), g, .008, .03, (0, 0, 5)), T.st('board#8a7c62')); [T.add(tube([(-.28 + j * .14, 2.0 + .02 * j, -.05), (-.28 + j * .14, 2.2 + .01 * j, -.05)], .013, 3), T.st('char#1c1a1a')) for j in range(5)]; T.add(tube([(-.32, 2.02, -.05), (.32, 2.2, -.05)], .013, 3), T.st('char#1c1a1a')); m = T.mark(); T.add(tube([(0, .03, -.05), (0, .14, -.06), (0, .42, -.055)], [.055, .058, .075], 6), T.st('hide#6a4c38')); T.add(tube([(0, .05, -.07), (0, .055, .05), (0, .035, .19)], [.055, .060, .02], 6, flat=.7), T.st('hide#6a4c38')); T.shift(m, (.02, 2.45, -.15), (170, 30, 0), 1.1)
# ------------------------------------------------------------------------------------------------ what breaks
@thing('v_oak_stook', tris=700, out=384, brk=['straw', 12, .5, .9, {}])
def _(T):
    """Hemp, cut and stood up to dry. It is always wanted."""
    g = T.g; h = 1.25; A_ = g.uniform(0, TAU, 120); q = g.uniform(0, 1, 120) ** .5; P = np.column_stack([np.cos(A_) * q * .34, A_ * 0 - .02, np.sin(A_) * q * .34]); [T.add(blades(P[i::3], np.column_stack([-np.cos(A_) * q * .10, A_ * 0 + 1, -np.sin(A_) * q * .10])[i::3], g, 40, h, .020, droop=.05), T.st(('straw#a8986c', 'straw#8a7c5c', 'straw#bcae84')[i])) for i in range(3)]; T.add(tube([V3(math.sin(a) * .20, .74, math.cos(a) * .20) for a in np.linspace(0, TAU, 9)], .024, 5), T.st('rope#8a7654')); T.add(lathe([(.30, -.02), (.24, .4), (.17, .74), (.20, 1.0), (.05, 1.02)], 8), T.st('straw#7c6e50'))
small('v_oak_coffin', 'coffin', '#6c5e48 #5a4c3a', size=1.0)
small('v_oak_basket', 'basket', in_='skulls', size=.95)
@thing('v_oak_coil', tris=700, out=384, brk=['straw', 9, .45, .55, {}])
def _(T):
    """Two hundred ells, second quality. It holds a man, not a horse."""
    g = T.g; [T.add(tube([V3(math.sin(a) * (.36 + .012 * math.sin(t * 3)), .06 + t * .088, math.cos(a) * (.36 + .012 * math.cos(t * 2))) for a in np.linspace(0, TAU, 13)], .050, 5), T.st((HEMP, 'rope#8a7654')[t % 2])) for t in range(5)]; T.add(tube(spline([(.36, .42, 0), (.30, .52, .25), (.42, .30, .42), (.55, .03, .50), (.85, .02, .40)], 2), .042, 5), T.st(HEMP)); noose(T, (.88, .24, .40), .13, T.st(HEMP), .035, 20, None, False, 9, 5)
@thing('v_oak_shoes', tris=420, out=256, brk=['straw', 6, .3, .3, {}])
def _(T):
    """A pair, put side by side, very neatly."""
    for s in (-1, 1): m = T.mark(); T.add(tube([(0, .03, -.05), (0, .12, -.06), (0, .36, -.05)], [.055, .058, .078], 8), T.st('hide#7c5c44')); T.add(tube([(0, .05, -.08), (0, .055, .05), (0, .045, .13), (0, .035, .20)], [.055, .060, .056, .02], 8, flat=.75), T.st('hide#7c5c44')); T.add(lump((.058, .010, .058), T.g, (0, .355, -.05), 0, 1), T.st('pit')); T.shift(m, (s * .13, 0, .02 * s), (0, s * 7, 0), 1.45)
weed('v_oak_weed', 'reed', '#a09070', n=36, h=.85, w=.016, r=.26, lean=.3)
stair('v_oak_stair', 'planks', '#7c705c #5a4e40')
@thing('v_oak_rope', tris=260, out=256)
def _(T):
    """One of the four hundred. It comes down from where nobody has ever seen the other end tied."""
    g = T.g; P = spline([V3(.10, 7.6, -.05), V3(.03, 5.6, .04), V3(-.03, 3.8, 0), V3(0, 2.62, 0)], 3); T.add(tube(P, .042, 5, shape=lambda x, i: 1 + .18 * math.cos(2 * x + i * 1.9)), T.st(HEMP)); [T.add(tube([(0, 2.66 + i * .035, 0), (0, 2.69 + i * .035, 0)], .082, 6), T.st('rope#8a7654')) for i in range(4)]; noose(T, (0, 2.64, 0), .30, T.st(HEMP), .044, 25, None, False, 11, 5); T.add(tube([(.02, 2.66, .03), (.05, 2.48, .06), (.03, 2.40, .07)], [.024, .022, .03], 4), T.st(HEMP))
@thing('v_oak_ropeb', tris=520, out=256)
def _(T):
    """And this one is taken."""
    P = spline([V3(-.12, 7.6, .06), V3(-.03, 5.8, -.04), V3(.02, 4.6, 0), V3(0, 3.62, 0)], 3); T.add(tube(P, .042, 5, shape=lambda x, i: 1 + .18 * math.cos(2 * x + i * 1.9)), T.st(HEMP)); [T.add(tube([(0, 3.58 + i * .06, 0), (0, 3.63 + i * .06, 0)], .078, 6), T.st('rope#8a7654')) for i in range(4)]; hanged(T, (0, 3.02, 0), QS(T, 2), 20, 47, 260, size=1.25)
@thing('v_oak_hung', tris=420, out=256)
def _(T):
    """One of them, as he comes down: the oak lets go of whoever it can spare."""
    hanged(T, (0, 1.62, 0), QS(T, 0), 0, 31, 230, size=1.05); T.add(tube([(-.05, 1.9, 0), (.02, 2.4, .03), (-.08, 2.9, 0)], .022, 4), T.st(HEMP))
