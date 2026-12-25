"""The title, sculpted: VELSCOUR in splintered bone on a bed of meat, and a flayed 2 with a spine in it. Nothing here leaves the machine.

    python tools/forge/logo.py relief      the fine surface: heights, normals, what is bone and what is meat     (tools/tests/out/logo/)
    python tools/forge/logo.py model       the solid, with thorns, ring, hooks, teeth, hands and skulls -> assets/ui/title/

The letters start as Cinzel (OFL) capitals (logo_glyphs.png: 900 px to a capital, nine cells of 1500) and are grown, spurred and broken from there."""
import json, os, struct, sys, math
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, ROOT)
from tools.forge.sdf import noise_points
OUT = os.path.join(ROOT, 'tools/tests/out/logo'); PX = .0035; X0, X1, Y0, Y1 = -4.75, 4.75, -3.05, 2.05
W, H = int((X1 - X0) / PX), int((Y1 - Y0) / PX); GX = X0 + (np.arange(W) + .5) * PX; GY = Y1 - (np.arange(H) + .5) * PX; XX, YY = np.meshgrid(GX.astype(np.float32), GY.astype(np.float32))
CAP = 904.; ADV = dict(V=936, E=813, L=793, S=743, C=1003, O=1130, U=1056, R=961); ADV['2'] = 793
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); mix = lambda a, b, t: a + (b - a) * t


def ns(f, kind=0, seed=0., o=4, sx=1., sy=1., wx=0, wy=0): P = np.stack([(XX + wx) * sx, (YY + wy) * sy, np.full_like(XX, seed * 7.3 + .37)], -1).reshape(-1, 3).astype(np.float64); return noise_points(P, kind, f, seed, o).reshape(H, W).astype(np.float32)


# letter: scale, baseline, squeeze to the left
WORD = [('V', 1.56, -.34, 0), ('E', 1., 0, .30), ('L', 1., 0, .02), ('S', 1., 0, .09), ('C', 1., 0, .03), ('O', 1., 0, .05), ('U', 1., 0, .05), ('R', 1.42, -.17, .04)]


def layout():
    x = 0; P = {}
    for i, (c, s, b, sq) in enumerate(WORD): x -= sq; P[c] = (x, b, s); x += ADV[c] / CAP * s
    x += .16; P = {c: (q[0] - x / 2, q[1], q[2]) for c, q in P.items()}; P['2'] = (-ADV['2'] / CAP * 2.42 / 2 - .02, -2.62, 2.42); return P


def glyphs(names, P):
    """Coverage of these letters over the whole picture."""
    G = Image.open(os.path.join(ROOT, 'tools/forge/logo_glyphs.png')); o = np.zeros((H, W), np.float32); T = 'VELSCOUR2'
    for c in names:
        i = T.index(c); x, b, s = P[c]; k = s / CAP / PX; im = G.crop((i % 5 * 1500, i // 5 * 1500, i % 5 * 1500 + 1500, i // 5 * 1500 + 1500)); n = max(2, int(round(1500 * k))); im = im.resize((n, n), Image.LANCZOS)
        px, py = int(round((x - X0) / PX - 150 * k)), int(round((Y1 - b) / PX - 1150 * k)); a = np.asarray(im, np.float32) / 255; ya, xa = max(0, -py), max(0, -px); a = a[ya:ya + H - max(0, py), xa:xa + W - max(0, px)]; o[max(0, py):max(0, py) + a.shape[0], max(0, px):max(0, px) + a.shape[1]] = np.maximum(o[max(0, py):max(0, py) + a.shape[0], max(0, px):max(0, px) + a.shape[1]], a)
    return o


def signed(a): m = a > .5; return ((nd.distance_transform_edt(m) - nd.distance_transform_edt(~m)) * PX).astype(np.float32)      # + inside


def bend(pts, n=10):
    P = [np.array(p, float) for p in pts]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; o = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]
        for t in np.linspace(0, 1, n, endpoint=False): o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(o + [P[-2]])


HORNS = []


def thorn(D, pts, r0, r1=.0, k=.03):
    """A tapering stroke, joined on softly: every spur and barb is one of these. The solid gets each of them again as real horn."""
    HORNS.append((pts, r0)); p = bend(pts); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; s /= s[-1]; r = r0 + (r1 - r0) * s ** .85; x0, x1 = p[:, 0].min() - r0 - .1, p[:, 0].max() + r0 + .1; y0, y1 = p[:, 1].min() - r0 - .1, p[:, 1].max() + r0 + .1
    i0, i1 = max(0, int((x0 - X0) / PX)), min(W, int((x1 - X0) / PX)); j0, j1 = max(0, int((Y1 - y1) / PX)), min(H, int((Y1 - y0) / PX)); X, Y = XX[j0:j1, i0:i1], YY[j0:j1, i0:i1]; d = np.full(X.shape, -9., np.float32)
    for a, b, ra, rb in zip(p[:-1], p[1:], r[:-1], r[1:]): e = b - a; t = np.clip(((X - a[0]) * e[0] + (Y - a[1]) * e[1]) / max(e @ e, 1e-12), 0, 1); d = np.maximum(d, ra + (rb - ra) * t - np.hypot(X - a[0] - e[0] * t, Y - a[1] - e[1] * t))
    q = D[j0:j1, i0:i1]; h = np.clip(.5 + .5 * (d - q) / k, 0, 1); D[j0:j1, i0:i1] = q + (d - q) * h + k * h * (1 - h)


def letters():
    """Signed distances of the word and of the 2, with their spurs."""
    HORNS.clear();     P = layout(); D = signed(glyphs('VELSCOUR', P)) + .024; T = signed(glyphs('2', P)) + .035; D0 = D.copy(); g = lambda c, u, v: (P[c][0] + u * P[c][2], P[c][1] + v * P[c][2])
    # V: horns off both arms and a long stake below
    thorn(D, [g('V', .02, .985), g('V', -.10, 1.01), g('V', -.22, .95), g('V', -.27, .80)], .040); thorn(D, [g('V', .30, .97), g('V', .33, 1.10), g('V', .315, 1.26)], .045); thorn(D, [g('V', .99, .985), g('V', 1.06, 1.05), g('V', 1.05, 1.19)], .040); thorn(D, [g('V', .52, .06), g('V', .515, -.10), g('V', .53, -.27)], .055); thorn(D, [g('V', .10, .93), g('V', .06, .78), g('V', .09, .66)], .030)
    for c, a in (('E', [(.10, .98), (.03, 1.10), (.05, 1.24)]), ('E', [(.72, .97), (.80, 1.06), (.79, 1.17)]), ('E', [(.78, .06), (.86, -.05), (.84, -.17)]), ('L', [(.20, .97), (.22, 1.14), (.19, 1.33)]), ('L', [(.77, .06), (.87, .02), (.93, -.10)]), ('L', [(.06, .02), (.02, -.08), (.05, -.20)]),
                 ('S', [(.62, .94), (.72, 1.03), (.70, 1.16)]), ('S', [(.05, .09), (-.03, .0), (-.01, -.13)]), ('C', [(.14, .50), (.02, .52), (-.05, .47)]), ('C', [(.86, .90), (.95, .98), (.94, 1.09)]), ('C', [(.90, .14), (.98, .05), (.97, -.07)]), ('O', [(.58, .98), (.59, 1.12), (.56, 1.27)]), ('O', [(.58, .02), (.57, -.11), (.60, -.25)]), ('O', [(1.08, .50), (1.17, .52), (1.22, .47)]),
                 ('U', [(.05, .97), (-.02, 1.07), (.0, 1.19)]), ('U', [(1.03, .97), (1.10, 1.06), (1.08, 1.18)]), ('U', [(.55, .0), (.53, -.10), (.56, -.21)])): thorn(D, [g(c, *q) for q in a], .034)
    # R: a spire on its shoulder and a tail that comes back round as a hook
    thorn(D, [g('R', .30, .97), g('R', .29, 1.10), g('R', .32, 1.27)], .045); thorn(D, [g('R', .74, .84), g('R', .86, .93), g('R', .88, 1.07)], .035); thorn(D, [g('R', .80, .10), g('R', .98, -.03), g('R', 1.17, .02), g('R', 1.22, .17), g('R', 1.12, .25), g('R', 1.05, .18)], .070, .004); thorn(D, [g('R', 1.05, -.02), g('R', 1.12, -.12), g('R', 1.10, -.24)], .035); thorn(D, [g('R', .06, .02), g('R', -.02, -.07), g('R', .01, -.20)], .034)
    global NW; NW = len(HORNS)
    # 2: a hooked lip, a heel, and a beak on the foot
    thorn(T, [g('2', .10, .80), g('2', .035, .70), g('2', .06, .58)], .080); thorn(T, [g('2', .70, .22), g('2', .80, .30), g('2', .82, .43)], .070); thorn(T, [g('2', .10, .03), g('2', -.02, -.04), g('2', -.04, -.13)], .070); thorn(T, [g('2', .66, .03), g('2', .71, -.06), g('2', .68, -.16)], .060); thorn(T, [g('2', .62, .84), g('2', .74, .90), g('2', .78, .985)], .075); return P, D, T, D0


def relief():
    """Heights and materials of the front, much finer than any mesh could carry."""
    P, D, T, D0 = letters(); n5 = ns(5, 0, 1); n14 = ns(14, 0, 2); n40 = ns(42, 0, 3, 3); wob = ns(3.2, 0, 9, 3)
    def fibres(d, seed, f=60):                              # strands that follow the stroke: they lie along lines of equal depth, and wander
        gy, gx = np.gradient(nd.gaussian_filter(d, 6)); a = d + .035 * ns(4, 0, seed, 3) + .012 * n14; s = np.sin(a * 2 * np.pi * f / 2.2 + 5 * ns(2.3, 0, seed + 1, 2)); return s * (.6 + .4 * ns(9, 0, seed + 2, 3)), np.hypot(gx, gy)
    def cr(f, s, share):                                      # thin branching cracks: the crests of ridged noise, this share of the surface
        a = ns(f, 1, s, 3, wx=.05 * n14, wy=.05 * n5); q = np.quantile(a[::7, ::7], [1 - share, 1 - share * .35]); return sst(q[0], q[1], a)
    # ---- the word
    fib, _ = fibres(D, 20); lump = ns(2.2, 0, 11, 3); bed = np.maximum(D0 + .058 + .16 * lump + .085 * n5 + .030 * n14, D0 + .012); hm = .055 + .34 * np.sqrt(np.clip(bed, 0, .15)) * .62 + .012 * fib * sst(.0, .03, bed) + .020 * n14 + .03 * n5; bed = np.maximum(bed, D)
    ideal = .125 + .235 * (1 - np.exp(-np.clip(D, 0, 1) / .125)) + .10 * np.clip(D, 0, .2)
    gone = (ns(2.6, 0, 31, 4, wx=.10 * n14) + .30 * ns(11, 0, 33, 3) + .06 * n40) * sst(.0, .07, D); hurt = sst(.25, .265, gone); lip = np.exp(-((gone - .235) / .035) ** 2)
    ck = np.maximum(cr(1.5, 41, .055), .7 * cr(3.6, 44, .045) * sst(-.05, .15, n5)) * sst(.0, .03, D); pit = sst(.18, .42, ns(26, 0, 51, 3)) * .5 + sst(.24, .5, ns(60, 0, 52, 2)) * .35; bone = ideal + .010 * lip - .050 * ck - .010 * pit + .006 * n14 + .0022 * n40 - .010 * (1 - sst(.0, .02, D))
    inn = ideal - .075 + .013 * fib + .012 * n14; meat = np.maximum(hm, np.where(D > 0, inn, 0)); on = (D > 0) * (1 - hurt); hw = np.where(on > .5, bone, meat); hw = np.where(bed > 0, hw, 0)
    M = {'bone': on.astype(np.float32), 'flesh': ((1 - on) * (bed > 0)).astype(np.float32)}; crack = ck * on
    # ---- the 2: skinned muscle over black iron
    fi2, _ = fibres(T, 60, 34); rim = T + .075 + .030 * n5 + .012 * n14; iron = .10 + .16 * sst(0, .05, rim) + .006 * n14 - .012 * sst(.25, .5, ns(16, 2, 61, 1)); body = T + .012 * n5; big, _ = fibres(T, 66, 11); mus = .20 + .30 * (1 - np.exp(-np.clip(body, 0, 1) / .17)) + (.012 * fi2 + .034 * big) * sst(0, .08, body) + .040 * n5 * sst(.03, .15, body) + .012 * n14
    fat = sst(.30, .40, ns(3.4, 0, 71, 4) - .22 * big + .10 * fi2); mus = mus + .012 * fat; h2 = np.where(body > 0, mus, np.where(rim > 0, iron, 0)); in2 = rim > 0
    # ---- together: the word hangs in front of the 2
    ZW, Z2 = .10, -.16; hw_ = np.where(bed > 0, hw + ZW, -9); h2_ = np.where(in2, h2 + Z2, -9); top = hw_ >= h2_; Hh = np.maximum(hw_, h2_); any_ = (bed > 0) | in2
    bone_ = np.where(top, M['bone'], 0) * any_; flesh_ = np.where(top, M['flesh'], (body > 0) * 1.) * any_; iron_ = np.where(top, 0, (body <= 0) * 1.) * any_; fat_ = np.where(top, sst(.34, .42, ns(6, 0, 73, 4) + .2 * fib) * .8, fat) * flesh_
    # ---- blood: it starts at the wounds, the cracks and the top edges and runs down, thick where it gathers
    edge = np.clip(np.gradient(nd.gaussian_filter(np.where(any_, Hh, Z2 - .1), 2), PX, axis=0) * .5, 0, 1); src = np.clip(.45 * flesh_ + 1.2 * crack * top + 1.3 * hurt * lip * bone_ + .75 * edge * any_, 0, 1) * sst(-.20, .22, ns(1.6, 0, 87, 3)); col = sst(-.10, .22, ns(1.0, 0, 83, 3, sx=15, sy=.35, wx=.02 * n14)); run = np.zeros_like(src); a = np.zeros(W, np.float32); lose = np.exp(-PX / (.05 + .95 * col * col))
    for j in range(H): a = np.maximum(a * lose[j], src[j]) * any_[j]; run[j] = a
    run = nd.gaussian_filter(run, (3, 1.6)); blood = sst(.34, .50, run * (.35 + .75 * col) + .10 * n14 + .05 * n40) * any_; thick = nd.gaussian_filter(blood, 5) * blood * (1 + .8 * sst(.0, .3, n14))
    Hh = np.where(any_, Hh, -.2) + .016 * thick
    ao = np.ones_like(Hh)
    for r, k in ((.012, .7), (.035, .8), (.10, .8)): b = nd.gaussian_filter(np.where(any_, Hh, Z2), r / PX); ao -= k * np.clip((b - Hh) / (r * 2.2), 0, 1) * .55
    return dict(P=P, D=D, D0=D0, T=T, bed=bed, rim=rim, body=body, H=Hh, any=any_, top=top, bone=bone_, flesh=flesh_, iron=iron_, fat=fat_, blood=blood, crack=np.where(top, crack, 0), ao=np.clip(ao, .08, 1), hw=np.where(bed > 0, hw, 0), h2=np.where(in2, h2, 0), hurt=hurt)


def normal(Hh, s=.9):
    gy, gx = np.gradient(nd.gaussian_filter(Hh, s), PX); n = np.dstack([-gx, gy, np.ones_like(gx)]); return n / np.linalg.norm(n, axis=2, keepdims=True)


def preview(R):
    n = normal(R['H']); L = np.array([-.45, .62, .64]); L /= np.linalg.norm(L); hv = L + [0, 0, 1]; hv /= np.linalg.norm(hv); d = np.clip(n @ L, 0, 1); s = np.clip(n @ hv, 0, 1); c = np.zeros((H, W, 3), np.float32); f = lambda k: R[k][..., None]
    c = np.array([.75, .66, .50]) * f('bone') * (1 - .75 * f('crack')) + np.array([.30, .016, .016]) * f('flesh') * (1 - f('fat')) + np.array([.62, .30, .20]) * f('fat') + np.array([.055, .05, .055]) * f('iron'); c = c * (1 - f('blood')) + np.array([.26, .004, .006]) * f('blood')
    o = c * (.13 + 1.25 * d[..., None]) * f('ao') + (s ** 26)[..., None] * (.10 + .5 * f('blood') + .25 * f('flesh') + .2 * f('iron')) * f('ao'); o = np.where(f('any'), o, .03); return Image.fromarray((np.clip(o, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8))



# ------------------------------------------------------------------------------------------------------------------ the solid
BONE, MEAT, IRON, GORE = range(4)


def sheet(R, key, inside, hk, z, back, step, keep):
    """One relief as a solid: the front as a net of points, its rim pulled onto the true outline, and a wall behind it."""
    d = R[inside][::step, ::step]; h = (R[hk] + .016 * nd.gaussian_filter(R['blood'], 4))[::step, ::step]; m = d > 0; n = m.shape; m[0] = m[-1] = False; m[:, 0] = m[:, -1] = False; m = nd.binary_opening(m, iterations=1); a = m[:-1, :-1] & m[1:, :-1] & m[:-1, 1:] & m[1:, 1:]; idx = np.full(n, -1); used = np.zeros(n, bool)
    for j, i in ((0, 0), (1, 0), (0, 1), (1, 1)): used[j:j + a.shape[0], i:i + a.shape[1]] |= a
    idx[used] = np.arange(used.sum()); J, I = np.nonzero(used); x = GX[::step][I].astype(float); y = GY[::step][J].astype(float); V = np.column_stack([x, y, h[used] + z]); q = np.argwhere(a); A, B, C, E = (idx[q[:, 0] + u, q[:, 1] + v] for u, v in ((0, 0), (1, 0), (1, 1), (0, 1))); F = np.concatenate([np.column_stack([A, B, C]), np.column_stack([A, C, E])])
    e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, c = np.unique(e, axis=0, return_counts=True); rim = np.unique(u[c == 1]); gy, gx = np.gradient(nd.gaussian_filter(d, 1), PX * step); dd = d[J[rim], I[rim]]; g = np.column_stack([gx[J[rim], I[rim]], -gy[J[rim], I[rim]]]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-9; V[rim, :2] -= g * np.clip(dd, 0, 2 * PX * step)[:, None]
    import fast_simplification as fs
    tri = V[F]; nz = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])[:, 2]; F = np.where((nz < 0)[:, None], F[:, ::-1], F); V, F = fs.simplify(V.astype(np.float32), F.astype(np.int32), target_count=keep, agg=3); V, F = V.astype(float), F.astype(int)
    d_ = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); k = np.sort(d_, 1); _, inv, cnt = np.unique(k, axis=0, return_inverse=True, return_counts=True); b = d_[cnt[inv.ravel()] == 1]      # open edges, in order: they get the wall
    r = np.unique(b); w0 = V[r].copy(); w1 = V[r].copy(); w1[:, 2] = back; o = np.full(len(V), -1); o[r] = np.arange(len(r)); n0 = len(V); a0, b0 = o[b[:, 0]] + n0, o[b[:, 1]] + n0; k = len(r); return np.concatenate([V, w0, w1]), np.concatenate([F, np.column_stack([b0, a0, a0 + k]), np.column_stack([b0, a0 + k, b0 + k])]), np.r_[np.ones(n0), np.zeros(2 * k)], key


def parts(R, fast=False):
    """Everything that is not a letter: thorned ring and spire, hooks and chains, the backbone of the 2, teeth, sinew, hands, and what hangs."""
    from tools.forge.parts import A, union, cone, ell, box, cyl, torus, tube, spline, noise, at, aim, unit, rot, lerp, spine, hand, link_chain, sub, inter, star
    P = R['P']; g = lambda c, u, v: np.array([P[c][0] + u * P[c][2], P[c][1] + v * P[c][2]]); rs = np.random.RandomState(12); S = []; add = lambda n, v, t: S.append((n, v, t)); hz = lambda x, y, k='H': float(R[k][int(np.clip((Y1 - y) / PX, 0, H - 1)), int(np.clip((x - X0) / PX, 0, W - 1))]); c0 = A(0, -.62, -.42); R0 = 1.98
    # the ring: broken in two places, thorned outwards, and the spire that runs through it
    ring = []
    for a0, a1 in ((-128, -38), (-24, 62), (78, 214)): ring.append(tube([c0 + A(math.sin(math.radians(a)), math.cos(math.radians(a)), 0) * R0 * (1 + .012 * math.sin(a * .7)) + A(0, 0, .03 * math.sin(a * .11)) for a in np.linspace(a0, a1, 26)], lambda t: .052 + .012 * math.sin(t * 17), IRON))
    for i in range(34):
        a = math.radians(i * 360 / 34 + rs.uniform(-3, 3)); q = math.degrees(a); q = q - 360 if q > 232 else q
        if any(lo - 1 < q < hi + 1 for lo, hi in ((-128, -38), (-24, 62), (78, 214))): o = A(math.sin(a), math.cos(a), 0); t = A(o[1], -o[0], 0) * rs.uniform(-.09, .09); L = rs.uniform(.13, .30) * (1.5 if i % 5 == 0 else 1); p = c0 + o * R0; ring.append(tube([p, p + o * L * .5 + t * .4, p + o * L + t], [.042, .024, .002], IRON))
    sp = [cone(c0 + A(0, -2.62, 0), c0 + A(0, -1.9, 0), .004, .062, IRON), cone(c0 + A(0, -1.95, 0), c0 + A(0, 1.86, 0), .052, .052, IRON), cone(c0 + A(0, 1.80, 0), c0 + A(0, 3.02, 0), .060, .003, IRON)] + [torus(c0 + A(0, y, 0), .070, .026, None, 180, 1, IRON) for y in (1.76, 2.06, -1.94)] + [tube([c0 + A(0, 1.9, 0), c0 + A(s * .16, 1.98, .02), c0 + A(s * .25, 2.12, .02)], [.040, .026, .003], IRON) for s in (-1, 1)]
    add('ring', noise(union(*ring, *sp, k=.03), .010, 13, 0, 4), .013)
    hn = [tube([A(x, y, (.17 if n < NW else .02) + .06 * math.sin(t * 3.0)) for t, (x, y) in zip(np.linspace(0, 1, 21), bend(q, 10)[:21])], lambda t, r=r: max(.0025, r * 1.05 * (1 - t) ** .8), BONE if n < NW else IRON) for n, (q, r) in enumerate(HORNS)]; add('horns', noise(union(*hn), .006, 26, 0, 9), .0066)
    # hooks through the letters, chains down to the 2
    hk = []
    for x, y0, y1, zz in ((-.62, .06, -.42, .30), (.56, .06, -.46, .30)):
        z0 = max(hz(x, y0), .2) + .05; hk += [torus((x, y0 + .02, z0 - .06), .085, .020, (90, 0, 0), 120, 1, IRON), link_chain([(x, y0 - .06, z0), (x * .97, (y0 + y1) / 2, z0 + .04), (x * .93, y1 + .10, zz + .02)], .040, .0125, IRON), tube(spline([(x * .93, y1 + .10, zz + .02), (x * .93, y1 - .02, zz + .06), (x * .90, y1 - .14, zz + .02), (x * .86, y1 - .17, zz - .12), (x * .84, y1 - .08, zz - .20)], 5), [.020, .026, .024, .016, .003], IRON)]
    add('hooks', union(*hk), .0075)
    # the backbone of the 2, lying in the muscle, with ribs that close round it
    ts = nd.gaussian_filter(R['T'], 5); path = []
    for u, v in ((.085, .735), (.13, .83), (.22, .915), (.345, .945), (.475, .90), (.555, .79), (.555, .66), (.49, .53), (.38, .39), (.265, .255), (.165, .14)):
        x, y = g('2', u, v); j, i = int((Y1 - y) / PX), int((x - X0) / PX); w = 22; q = ts[j - w:j + w, i - w:i + w]; a, b = np.unravel_index(q.argmax(), q.shape); path.append((GX[i - w + b], GY[j - w + a]))
    path = bend(np.array(path), 8); path = nd.gaussian_filter1d(path, 3, axis=0, mode='nearest'); q3 = np.array([(x, y, hz(x, y) + .030) for x, y in path]); q3[:, 2] = nd.gaussian_filter1d(q3[:, 2], 4, mode='nearest'); rb = []; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q3, axis=0), axis=1))]; s /= s[-1]; pt = lambda t: A(*[np.interp(t, s, q3[:, k]) for k in range(3)])
    for i in range(13):
        t = .06 + .88 * i / 12; p = pt(t); d = unit(pt(min(1, t + .02)) - pt(max(0, t - .02))); sd = unit(np.cross(d, A(0, 0, 1))); wd = max(.10, float(ts[int((Y1 - p[1]) / PX), int((p[0] - X0) / PX)])) * 1.02
        for sg in (-1, 1):
            if (i * 7 + (sg > 0) * 3) % 11 == 4: continue          # some are missing, some are broken off
            cut = .62 if (i * 5 + (sg > 0)) % 7 == 2 else 1; Q = [p + A(0, 0, .02), p + sd * sg * wd * .42 + d * .02 + A(0, 0, .055), p + sd * sg * wd * .82 + d * .05 + A(0, 0, .01), p + sd * sg * wd * 1.10 + d * .09 + A(0, 0, -.15), p + sd * sg * wd * 1.05 + d * .12 + A(0, 0, -.28)]; rb.append(tube(spline(Q, 5)[:int(21 * cut)], [.036, .032, .027, .016] if cut == 1 else [.036, .033, .030, .014], BONE))
    add('spine', noise(union(spine([tuple(p) for p in q3], .092, BONE, 23, .55, (0, 0, 1)), tube([tuple(p - A(0, 0, .05)) for p in q3], .050, MEAT), *rb, k=.02), .005, 30, 0, 2), .0072)
    # the O has teeth, and something looking out from between them
    oc = np.array([P['O'][0] + .625 * P['O'][2], P['O'][1] + .502 * P['O'][2]]); th = []; gum = []
    for i in range(27):
        a = (i + rs.uniform(-.2, .2)) / 27 * 2 * math.pi; o = A(math.sin(a), math.cos(a), 0); e = A(oc[0] + o[0] * .335, oc[1] + o[1] * .462, .19); L = rs.uniform(.10, .165) * (1.35 if i % 4 == 0 else 1); inw = unit(A(-o[0] * .9, -o[1] * 1.1, .30 + rs.uniform(-.1, .2))); p = e - inw * .035
        if i in (5, 16): th.append(ell(p + inw * .02, (.026, .026, .026), None, GORE)); continue
        th.append(tube([p, p + inw * L * .55 + A(0, 0, .010), p + inw * L + A(o[1], -o[0], 0) * rs.uniform(-.03, .03)], [.030, .021, .002], BONE)); gum.append(ell(e + A(0, 0, -.02), (.048, .048, .055), None, MEAT))
    add('teeth', union(*gum, *th, k=.008), .0058)
    ex, ey = oc; nerve = [tube(spline([(ex + math.sin(a) * .34, ey + math.cos(a) * .45, .05), (ex + math.sin(a + .15) * .26, ey + math.cos(a + .15) * .32, -.02), (ex + math.sin(a + .1) * .17, ey + math.cos(a + .1) * .19, -.05)], 5), [.026, .013, .020], MEAT) for a in np.linspace(0, 2 * math.pi, 15)[:-1] + rs.uniform(-.12, .12, 14)]; add('nerve', noise(union(*nerve, k=.02), .004, 40), .007)
    # sinew from letter to letter, and what hangs from the lower edges
    sin = []; Dm = R['bed']; gap = [(a, b) for a, b in zip('VELSCOU', 'ELSCOUR')]
    for c, e in gap:
        xb = (P[e][0] + .02 * P[e][2] + P[c][0] + ADV[c] / CAP * P[c][2]) / 2
        for _ in range(5):
            y = rs.uniform(.06, .95); l = xb - rs.uniform(.10, .26); r = xb + rs.uniform(.10, .26); y2 = np.clip(y + rs.uniform(-.22, .22), .03, .98); z = max(hz(l, y, 'H'), .05); z2 = max(hz(r, y2, 'H'), .05); sag = rs.uniform(.02, .10); sin.append(tube(spline([(l, y, z), (lerp(l, r, .5), (y + y2) / 2 - sag, (z + z2) / 2 + .05), (r, y2, z2)], 7), lambda t: .006 + .020 * abs(2 * t - 1) ** 2.2, MEAT))
    add('sinew', noise(union(*sin, k=.015), .003, 40), .0062)
    low = []; m = R['any']; drop = []
    for x in np.linspace(-4.0, 4.05, 120) + rs.uniform(-.03, .03, 120):
        i = int((x - X0) / PX); col = m[:, i]; end = np.nonzero(col[:-1] & ~col[1:])[0]; wet = R['blood'][:, i]
        for e in end:
            y = GY[e]; b = wet[max(0, e - 26):e].mean(); top_ = R['top'][e - 2, i]
            if b < .35 and rs.rand() > .16: continue
            z = hz(x, GY[e - 5]) - .03; L = rs.uniform(.05, .13) + (rs.rand() < .4) * rs.uniform(.10, .42); drop.append([round(float(x), 3), round(float(y - L), 3), round(float(z), 3), round(float(L), 3)]); low.append(tube([(x, y + .035, z), (x + .004, y - L * .25, z), (x, y - L * .82, z + .004), (x, y - L, z + .004)], [.026, .010 + L * .012, .0085, .017 + .010 * rs.rand()], GORE if b >= .35 or rs.rand() < .6 else MEAT))
    add('hang', union(*low, k=.012), .0066)
    # hands: they come from behind and hold on
    hd = []
    def claw(at_, d, palm, size, curl, thumb, seed, back): hd.append(union(hand(at_, d, palm, size, curl, 1.1, MEAT, BONE, .34, thumb, .012, long=1.12, jitter=.25, seed=seed), noise(tube(spline([A(*at_) + unit(A(*d)) * size * .1, A(*at_) - unit(A(*d)) * size * .9 + A(0, 0, -.03), A(*back)], 6), [size * .30, size * .22, size * .32], MEAT), .012, 18), k=.05))
    fl = c0[1] - 2.62; arm = lambda pts, r: hd.append(noise(tube(spline([A(*q) for q in pts], 7), r, MEAT), .014, 16)); bn = lambda pts, r: hd.append(tube(spline([A(*q) for q in pts], 6), r, BONE))
    x, y = g('2', .02, .055); claw((x - .24, y + .02, .10), (.90, .30, .10), (.25, -.1, -.95), .32, [.50, .55, .62, .66, .45], -1, 5, (x - .50, y - .22, .10)); arm([(x - .30, y - .02, .10), (x - .52, y - .22, .12), (x - .66, y - .55, .16), (x - .70, fl - .1, .20)], [.085, .115, .135, .12]); bn([(x - .44, y - .10, .20), (x - .58, y - .32, .245), (x - .665, y - .56, .275)], [.018, .030, .020])
    x = P['2'][0] + P['2'][2] * 1.18; claw((x, fl + .62, .25), (-.22, .95, .10), (-.55, .05, .85), .30, [.30, .22, .34, .48, .35], 1, 8, (x + .10, fl + .30, .25)); arm([(x + .01, fl + .56, .25), (x + .08, fl + .28, .26), (x + .10, fl - .1, .27)], [.080, .112, .125]); bn([(x + .05, fl + .48, .34), (x + .10, fl + .24, .385), (x + .115, fl + .05, .40)], [.016, .028, .022])
    add('hands', noise(union(*hd), .006, 34, 0, 6), .0068); return S, dict(eye=[round(float(ex), 3), round(float(ey), 3)], drops=drop, skull=[0, round(float(c0[1] + 2.30), 3), round(float(c0[2]), 3)], heart=[round(float(v), 3) for v in g('2', .245, .60)], floor=round(float(c0[1] - 2.62), 3))


def solid(low):
    from tools.forge.sdf import Program
    from tools.forge.forge import mesh_sdf, drop_specks
    import fast_simplification as fs
    from concurrent.futures import ThreadPoolExecutor
    R = relief(); V, F, K, B, N = [], [], [], [], []; o = 0; budget = dict(horns=(6000, 2200), word=(46000, 15000), two=(15000, 5000), ring=(9000, 3200), hooks=(5000, 1800), spine=(15000, 5200), teeth=(6000, 2400), nerve=(3600, 1200), sinew=(7000, 2400), hang=(9000, 3200), hands=(8000, 3000))
    def put(v, f, mat, baked):
        nonlocal o; t = v[f]; fn = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); n = np.zeros_like(v); [np.add.at(n, f[:, k], fn) for k in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; V.append(v); F.append(f + o); K.append(mat); B.append(baked); N.append(n); o += len(v)
    n = normal(R['H'])
    for key, ins, hk, z, back in (('word', 'bed', 'hw', .10, -.10), ('two', 'rim', 'h2', -.16, -.34)):
        v, f, b, _ = sheet(R, key, ins, hk, z, back, 3 if not low else 4, budget[key][low]); j = np.clip(((Y1 - v[:, 1]) / PX).astype(int), 0, H - 1); i = np.clip(((v[:, 0] - X0) / PX).astype(int), 0, W - 1); m = np.where(R['bone'][j, i] > .5, BONE, np.where(R['iron'][j, i] > .5, IRON, MEAT)); m = np.where((b == 0) & (key == 'word'), MEAT, np.where((b == 0), IRON, m)); put(v, f, m, b)
    S, ex = parts(R)
    def bake(s):
        name, node, vox = s; pr = Program(node); v, f = mesh_sdf(pr, vox * (1.5 if low else 1)); v, f = drop_specks(v, f)
        if len(f) > budget[name][low]: v, f = fs.simplify(v.astype(np.float32), f.astype(np.int32), target_count=budget[name][low], agg=4); v, f = v.astype(float), f.astype(int)
        return name, v, f, pr(v)[1]
    for s in S: name, v, f, m = bake(s); print(' ', name, len(f), flush=True); put(v, f, np.asarray(m).astype(int), np.zeros(len(v)))
    V, F, K, B, N = map(np.concatenate, (V, F, K, B, N)); c = .022; lo = V.min(0) - .3; g = np.zeros(np.ceil((V.max(0) + .3 - lo) / c).astype(int), np.float32); q = ((np.concatenate([V, V[F].mean(1)]) - lo) / c).astype(int); g[tuple(q.T)] = 1; a = np.zeros(len(V))
    for d, w in ((.05, .30), (.12, .40), (.26, .45)): b = nd.gaussian_filter(g, d * .5 / c); a += w * nd.map_coordinates(b, ((V + N * d - lo) / c).T, order=1)
    return R, ex, V, F, K, B, N, np.clip(1.15 - a * 1.45, .10, 1)


def save(name, V, F, K, B, N, AO, meta):
    """Header (json) + position int16x3 + material, normal int8x3 + occlusion, indices uint32."""
    s = float(np.abs(V).max()); p = np.zeros((len(V), 4), np.int16); p[:, :3] = np.round(V / s * 32767); p[:, 3] = K * 2 + (B > .5); n = np.zeros((len(V), 4), np.int8); n[:, :3] = np.round(N * 127); n[:, 3] = np.round(AO * 127); h = json.dumps(dict(meta, scale=s, verts=len(V), tris=len(F), box=[X0, X1, Y0, Y1]), separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    d = os.path.join(ROOT, 'assets/ui/title'); os.makedirs(d, exist_ok=True); open(f'{d}/{name}.bin', 'wb').write(struct.pack('<I', len(h)) + h + p.tobytes() + n.tobytes() + F.astype(np.uint32).tobytes()); print(name, len(V), 'verts', len(F), 'tris', os.path.getsize(f'{d}/{name}.bin') // 1024, 'KB')


def maps(R):
    """What the shader reads: n = normal xy, occlusion; m = bone, meat, blood (iron is what is left), with fat and cracks folded in."""
    d = os.path.join(ROOT, 'assets/ui/title'); os.makedirs(d, exist_ok=True); n = normal(R['H'], .7); u8 = lambda a: (np.clip(a, 0, 1) * 255).astype(np.uint8); S = (2048, 1100)
    Image.fromarray(np.dstack([u8(n[..., 0] * .5 + .5), u8(n[..., 1] * .5 + .5), u8(R['ao'])])).resize(S, Image.LANCZOS).save(d + '/logo_n.webp', quality=90, method=6)
    Image.fromarray(np.dstack([u8(R['bone'] * (1 - .55 * R['crack'])), u8(R['flesh'] * (.55 + .45 * R['fat'])), u8(R['blood'])])).resize(S, Image.LANCZOS).save(d + '/logo_m.webp', quality=88, method=6); print([f"{f} {os.path.getsize(d + '/' + f) // 1024} KB" for f in ('logo_n.webp', 'logo_m.webp')])


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); what = sys.argv[1]
    if what == 'relief': preview(relief()).resize((1820, int(1820 * H / W)), Image.LANCZOS).save(OUT + '/relief.png'); print('relief', W, H)
    if what == 'model':
        low = len(sys.argv) > 2 and sys.argv[2] == 'low'; R, ex, *G = solid(low); save('logo_low' if low else 'logo', *G, ex)
        if not low: maps(R)
