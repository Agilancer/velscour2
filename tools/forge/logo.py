"""The title, sculpted: VELSCOUR in splintered bone on a bed of meat, and a flayed 2 with a spine in it. Nothing here leaves the machine.

    python tools/forge/logo.py relief      the fine surface: heights, normals, what is bone and what is meat     (tools/tests/out/logo/)
    python tools/forge/logo.py model       the solid, with thorns, ring, hooks and teeth, and the places it drips from -> assets/ui/title/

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
    ck = np.maximum(cr(1.5, 41, .055), .7 * cr(3.6, 44, .045) * sst(-.05, .15, n5)) * sst(.0, .03, D); ck = ck * (1 - sst(.50, .75, nd.gaussian_filter(ck, .022 / PX))); pit = sst(.18, .42, ns(26, 0, 51, 3)) * .5 + sst(.24, .5, ns(60, 0, 52, 2)) * .35; bone = ideal + .010 * lip - .050 * ck - .010 * pit + .006 * n14 + .0022 * n40 - .010 * (1 - sst(.0, .02, D))
    inn = ideal - .075 + .013 * fib + .012 * n14; meat = np.maximum(hm, np.where(D > 0, inn, 0)); on = (D > 0) * (1 - hurt); hw = np.where(on > .5, bone, meat); hw = np.where(bed > 0, hw, 0)
    M = {'bone': on.astype(np.float32), 'flesh': ((1 - on) * (bed > 0)).astype(np.float32)}; crack = ck * on
    # ---- the 2: skinned muscle over black iron
    fi2, _ = fibres(T, 60, 34); rim = T + .075 + .030 * n5 + .012 * n14; iron = .10 + .16 * sst(0, .05, rim) + .006 * n14 - .012 * sst(.25, .5, ns(16, 2, 61, 1)); body = T + .012 * n5; q = T + .050 * ns(1.25, 0, 66, 2) + .010 * ns(5, 0, 67, 2); prof = np.zeros_like(T); fur = np.zeros_like(T)
    for lo, hi in zip((-.05, .050, .088, .185, .222, .335), (.050, .088, .185, .222, .335, .60)): w_ = min(hi - lo, .15); u = np.clip((q - lo) / (hi - lo) * 2 - 1, -1, 1); on_ = (q >= lo) & (q < hi); prof += on_ * w_ * .62 * np.sqrt(np.clip(1 - u * u, 0, 1)); fur += on_ * sst(.62, .98, np.abs(u))      # few, unequal, each with a belly of its own
    ox, oy = P['2'][0] - .34 * P['2'][2], P['2'][1] + .015 * P['2'][2]; an = np.arctan2(YY - oy, XX - ox) + .030 * ns(1.9, 0, 68, 2) + .016 * ns(4.5, 0, 69, 2) + .006 * n5; far = np.hypot(XX - ox, YY - oy); g2 = lambda u, v: (P['2'][0] + u * P['2'][2], P['2'][1] + v * P['2'][2]); (ax, ay), (bx, by) = g2(.03, .10), g2(.50, .56); e = np.array([bx - ax, by - ay]); e /= np.hypot(*e); off = (XX - ax) * e[1] - (YY - ay) * e[0]      # how far to the right of the long stroke
    foot = sst(.13, .22, off + .02 * n5) * sst(g2(0, .47)[1], g2(0, .40)[1], YY) * (XX > ax); pf = np.zeros_like(T); ff = np.zeros_like(T)
    for lo, hi in zip((-.20, .022, .078, .112, .205, .245, .345), (.022, .078, .112, .205, .245, .345, .70)): u = np.clip((an - lo) / (hi - lo) * 2 - 1, -1, 1); on_ = (an >= lo) & (an < hi); pf += on_ * min(.075, (hi - lo) * .62) * far * np.sqrt(np.clip(1 - u * u, 0, 1)); ff += on_ * sst(.66, .98, np.abs(u))
    fi2 = mix(fi2, np.sin(an * 300 + 4 * ns(2.3, 0, 63, 2)) * (.6 + .4 * ns(9, 0, 64, 3)), foot); prof = mix(prof * (1 + .25 * sst(.24, .10, off) * (foot > 0)), pf - .035 * sst(.30, .13, off) + .045 * sst(.55, 1.0, far - .2), foot); fur = mix(fur, np.maximum(ff, sst(.24, .15, off)), foot); prof = nd.gaussian_filter(prof, 2.2); fur = nd.gaussian_filter(fur, 1.6); mus = .18 + .26 * (1 - np.exp(-np.clip(body, 0, 1) / .17)) + (prof + .0085 * fi2) * sst(0, .06, body) + .030 * n5 * sst(.03, .15, body) + .006 * n14
    fat = np.clip(sst(.34, .42, ns(3.4, 0, 71, 4) + .06 * fi2) * .7 + sst(.45, .9, fur) * sst(.06, .20, ns(2.4, 0, 72, 3)) * .9, 0, 1); mus = mus + .012 * fat; h2 = np.where(body > 0, mus, np.where(rim > 0, iron, 0)); in2 = rim > 0
    # ---- together: the word hangs in front of the 2
    ZW, Z2 = .10, -.16; hw_ = np.where(bed > 0, hw + ZW, -9); h2_ = np.where(in2, h2 + Z2, -9); top = hw_ >= h2_; Hh = np.maximum(hw_, h2_); any_ = (bed > 0) | in2
    bone_ = np.where(top, M['bone'], 0) * any_; flesh_ = np.where(top, M['flesh'], (body > 0) * 1.) * any_; iron_ = np.where(top, 0, (body <= 0) * 1.) * any_; fat_ = np.where(top, sst(.34, .42, ns(6, 0, 73, 4) + .2 * fib) * .8, fat) * flesh_
    # ---- blood (on the bare muscle of the 2 hardly any: across its fibres it looks woven): it starts at the wounds, the cracks and the top edges and runs down, thick where it gathers
    edge = np.clip(np.gradient(nd.gaussian_filter(np.where(any_, Hh, Z2 - .1), 2), PX, axis=0) * .5, 0, 1); src = np.clip(.45 * flesh_ + 1.2 * crack * top + 1.3 * hurt * lip * bone_ + .75 * edge * any_, 0, 1) * sst(-.20, .22, ns(1.6, 0, 87, 3)); col = sst(-.10, .22, ns(1.0, 0, 83, 3, sx=15, sy=.35, wx=.02 * n14)); run = np.zeros_like(src); a = np.zeros(W, np.float32); lose = np.exp(-PX / (.05 + .95 * col * col))
    for j in range(H): a = np.maximum(a * lose[j], src[j]) * any_[j]; run[j] = a
    run = nd.gaussian_filter(run, (3, 1.6)); soak = sst(.34, .50, run * (.35 + .75 * col) + .10 * n14 + .05 * n40) * any_ * np.where(top, 1 - bone_, 1. * (body <= .02)); rn, th_ = runs(bone_, bed, P); near = sst(.030, .004, D + .012 * n14) * bone_ * sst(-.1, .15, n5) * .5; blood = np.maximum(np.maximum(soak, rn * (.62 + .38 * th_)), near) * any_; thick = np.maximum(nd.gaussian_filter(soak, 5) * soak * (1 + .8 * sst(.0, .3, n14)), 1.7 * th_ * rn)
    Hh = np.where(any_, Hh, -.2) + .016 * thick
    ao = np.ones_like(Hh)
    for r, k in ((.012, .7), (.035, .8), (.10, .8)): b = nd.gaussian_filter(np.where(any_, Hh, Z2), r / PX); ao -= k * np.clip((b - Hh) / (r * 2.2), 0, 1) * .55
    return dict(P=P, D=D, D0=D0, T=T, bed=bed, rim=rim, body=body, H=Hh, any=any_, top=top, bone=bone_, flesh=flesh_, iron=iron_, fat=fat_, blood=blood, crack=np.where(top, crack, 0), ao=np.clip(ao, .08, 1), hw=np.where(bed > 0, hw, 0), h2=np.where(in2, h2, 0), hurt=hurt)


def runs(bone, bed, P):
    """Blood that has run down the bone: from a wound or the top edge, never two alike, thick in the middle, a bead at its end. -> where, how thick"""
    rs = np.random.RandomState(9); B = np.zeros((H, W), np.float32); Z = np.zeros((H, W), np.float32); b = bone > .5; J, I = np.nonzero(b[1:] & ~b[:-1]); q = rs.permutation(len(J)); used = []; cx = P['C'][0], P['C'][0] + ADV['C'] / CAP * P['C'][2]
    for n in q:
        x, y = GX[I[n]], GY[J[n]]; onC = cx[0] < x < cx[1]
        if any(abs(x - u) < (.21 if onC else .160) and abs(y - v) < .6 for u, v in used) or rs.rand() < .30: continue
        used.append((x, y)); w0 = .0075 * math.exp(rs.uniform(0, 1.15)) * (.8 if onC else 1); L = (.10 + .75 * rs.rand() ** 1.8) * (.6 + w0 / .015); f1, f2, a1 = rs.uniform(3, 7), rs.uniform(11, 19), rs.uniform(0, 6)
        for j in range(max(0, J[n] - 7), min(H, int(J[n] + L / PX) + 12)):
            s = (j - J[n]) * PX; u = s / L; c = x + .012 * math.sin(s * f1 + a1) * min(1, max(0, s) * 6) + .004 * math.sin(s * f2 + a1); w = w0 * (.95 - .42 * min(1, max(0, u)) + 1.2 * math.exp(-max(0, s) / .035)); e = s - L + w0 * 1.3; w = max(w * (u < .97), w0 * 1.45 * math.sqrt(max(0, 1 - (e / (w0 * 1.9)) ** 2)) if abs(e) < w0 * 1.9 else 0)
            if w <= 0: continue
            i0, i1 = max(0, int((c - w - .012 - X0) / PX)), min(W, int((c + w + .012 - X0) / PX) + 1); d = np.abs(GX[i0:i1] - c); k = sst(-.0045, .0045, w - d); B[j, i0:i1] = np.maximum(B[j, i0:i1], k); Z[j, i0:i1] = np.maximum(Z[j, i0:i1], np.sqrt(np.clip(1 - (d / w) ** 2, 0, 1)) * min(1, w / .016))
    return B, nd.gaussian_filter(Z, .8)


def normal(Hh, s=.9):
    gy, gx = np.gradient(nd.gaussian_filter(Hh, s), PX); n = np.dstack([-gx, gy, np.ones_like(gx)]); return n / np.linalg.norm(n, axis=2, keepdims=True)


def preview(R):
    n = normal(R['H']); L = np.array([-.45, .62, .64]); L /= np.linalg.norm(L); hv = L + [0, 0, 1]; hv /= np.linalg.norm(hv); d = np.clip(n @ L, 0, 1); s = np.clip(n @ hv, 0, 1); c = np.zeros((H, W, 3), np.float32); f = lambda k: R[k][..., None]
    c = np.array([.75, .66, .50]) * f('bone') * (1 - .75 * f('crack')) + np.array([.30, .016, .016]) * f('flesh') * (1 - f('fat')) + np.array([.62, .30, .20]) * f('fat') + np.array([.055, .05, .055]) * f('iron'); c = c * (1 - f('blood')) + np.array([.26, .004, .006]) * f('blood')
    o = c * (.13 + 1.25 * d[..., None]) * f('ao') + (s ** 26)[..., None] * (.10 + .5 * f('blood') + .25 * f('flesh') + .2 * f('iron')) * f('ao'); o = np.where(f('any'), o, .03); return Image.fromarray((np.clip(o, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8))



# ------------------------------------------------------------------------------------------------------------------ the solid
BONE, MEAT, IRON, GORE, SKIN, FAT, VEIN = range(7)
WHO = dict(word=0, horns=0, teeth=0, nerve=0, sinew=0, ring=1, two=2, horns2=2, hooks=2, spine=2, heart=3, arm_l=4, arm_r=5, chain=6); BIG, PIV = 1.28, -.10      # who moves with whom: the word, the ring, the 2, its heart, each arm


def sheet(R, key, inside, hk, z, back, step, keep):
    """One relief as a solid: the front as a net of points, its rim pulled onto the true outline, and a wall behind it."""
    d = R[inside][::step, ::step]; h = (R[hk] + .016 * nd.gaussian_filter(R['blood'], 4))[::step, ::step]; m = d > 0; n = m.shape; m[0] = m[-1] = False; m[:, 0] = m[:, -1] = False; m = nd.binary_opening(m, iterations=1); a = m[:-1, :-1] & m[1:, :-1] & m[:-1, 1:] & m[1:, 1:]; idx = np.full(n, -1); used = np.zeros(n, bool)
    for j, i in ((0, 0), (1, 0), (0, 1), (1, 1)): used[j:j + a.shape[0], i:i + a.shape[1]] |= a
    idx[used] = np.arange(used.sum()); J, I = np.nonzero(used); x = GX[::step][I].astype(float); y = GY[::step][J].astype(float); V = np.column_stack([x, y, h[used] + z]); q = np.argwhere(a); A, B, C, E = (idx[q[:, 0] + u, q[:, 1] + v] for u, v in ((0, 0), (1, 0), (1, 1), (0, 1))); F = np.concatenate([np.column_stack([A, B, C]), np.column_stack([A, C, E])])
    e = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, c = np.unique(e, axis=0, return_counts=True); rim = np.unique(u[c == 1]); gy, gx = np.gradient(nd.gaussian_filter(d, 1), PX * step); dd = d[J[rim], I[rim]]; g = np.column_stack([gx[J[rim], I[rim]], -gy[J[rim], I[rim]]]); g /= np.linalg.norm(g, axis=1, keepdims=True) + 1e-9; V[rim, :2] -= g * np.clip(dd, 0, 2 * PX * step)[:, None]
    import fast_simplification as fs
    tri = V[F]; nz = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])[:, 2]; F = np.where((nz < 0)[:, None], F[:, ::-1], F); V, F = fs.simplify(V.astype(np.float32), F.astype(np.int32), target_count=keep, agg=3); V, F = V.astype(float), F.astype(int)
    d_ = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); k = np.sort(d_, 1); _, inv, cnt = np.unique(k, axis=0, return_inverse=True, return_counts=True); b = d_[cnt[inv.ravel()] == 1]      # open edges, in order: they get the wall
    r = np.unique(b); w0 = V[r].copy(); w1 = V[r].copy(); w1[:, 2] = back
    if key == 'word': j = np.clip(((Y1 - w0[:, 1]) / PX).astype(int), 0, H - 1); i = np.clip(((w0[:, 0] - X0) / PX).astype(int), 0, W - 1); k = sst(.02, .09, (R['D'] - R['D0'])[j, i]); w1[:, 2] = back * (1 - k) + (w0[:, 2] - .035) * k      # behind a spike there is no flesh: only the letters are thick
    o = np.full(len(V), -1); o[r] = np.arange(len(r)); n0 = len(V); a0, b0 = o[b[:, 0]] + n0, o[b[:, 1]] + n0; k = len(r); return np.concatenate([V, w0, w1]), np.concatenate([F, np.column_stack([b0, a0, a0 + k]), np.column_stack([b0, a0 + k, b0 + k])]), np.r_[np.ones(n0), np.zeros(2 * k)], key


def parts(R, fast=False):
    """Everything that is not a letter: thorned ring and spire, hooks and chains, the backbone of the 2, teeth, sinew, and where the blood lets go. The blood itself is alive (src/ui/bleed.js)."""
    from tools.forge.parts import A, union, cone, fcone, ell, box, cyl, torus, tube, spline, noise, at, aim, unit, rot, lerp, spine, link_chain, sub, inter, star, fist, frame, paint, rot
    P = R['P']; g = lambda c, u, v: np.array([P[c][0] + u * P[c][2], P[c][1] + v * P[c][2]]); rs = np.random.RandomState(12); S = []; add = lambda n, v, t: S.append((n, v, t)); hz = lambda x, y, k='H': float(R[k][int(np.clip((Y1 - y) / PX, 0, H - 1)), int(np.clip((x - X0) / PX, 0, W - 1))]); c0 = A(0, -.62, -.42); R0 = 1.98
    # the ring: thorned outwards, whole wherever it can be seen (its two breaks lie behind the word), and the spire that runs through it
    ring = []; ARCS = ((-24, 48), (64, 322))
    for a0, a1 in ARCS: ring.append(tube([c0 + A(math.sin(math.radians(a)), math.cos(math.radians(a)), 0) * R0 * (1 + .012 * math.sin(a * .7)) + A(0, 0, .03 * math.sin(a * .11)) for a in np.linspace(a0, a1, int((a1 - a0) / 4))], lambda t: .052 + .012 * math.sin(t * 17), IRON))
    for a, s in ((-24, -1), (322, 1), (48, 1), (64, -1)):      # snapped, not sawn
        a = math.radians(a); o = A(math.sin(a), math.cos(a), 0); t = A(o[1], -o[0], 0) * s; p = c0 + o * R0 * (1 + .012 * math.sin(math.degrees(a) * .7)) + A(0, 0, .03 * math.sin(math.degrees(a) * .11)); ring += [cone(p + o * u + A(0, 0, v) - t * .03, p + t * l + o * u * 1.5 + A(0, 0, v * 1.3), .032, .002, IRON) for u, v, l in ((.026, .012, .20), (-.022, .022, .115), (.0, -.028, .145), (-.012, .0, .075))]
    for i in range(34):
        a = math.radians(i * 360 / 34 + rs.uniform(-3, 3)); q = math.degrees(a); q = q - 360 if q > 322 else q
        if any(lo - 1 < q < hi + 1 for lo, hi in ARCS): o = A(math.sin(a), math.cos(a), 0); t = A(o[1], -o[0], 0) * rs.uniform(-.09, .09); L = rs.uniform(.13, .30) * (1.5 if i % 5 == 0 else 1); p = c0 + o * R0; ring.append(tube([p, p + o * L * .5 + t * .4, p + o * L + t], [.042, .024, .002], IRON))
    sp = [cone(c0 + A(0, -2.33, 0), c0 + A(0, -1.9, 0), .005, .066, IRON), cone(c0 + A(0, -1.95, 0), c0 + A(0, 1.86, 0), .052, .052, IRON), cone(c0 + A(0, 1.80, 0), c0 + A(0, 3.02, 0), .060, .003, IRON)] + [ell(c0 + A(-.03, 2.590, .10), (.150, .034, .13), None, GORE), ell(c0 + A(.0, 2.615, .06), (.060, .045, .070), None, GORE), tube(spline([c0 + A(.05, 2.60, .15), c0 + A(.085, 2.565, .25), c0 + A(.10, 2.50, .33), c0 + A(.10, 2.42, .375)], 5), [.026, .020, .014, .012], GORE), tube(spline([c0 + A(-.08, 2.59, .14), c0 + A(-.115, 2.56, .24), c0 + A(-.125, 2.51, .31)], 5), [.024, .017, .010], GORE)] + [torus(c0 + A(0, y, 0), .070, .026, None, 180, 1, IRON) for y in (1.76, 2.06, -1.94)] + [tube([c0 + A(0, 1.9, 0), c0 + A(s * .16, 1.98, .02), c0 + A(s * .25, 2.12, .02)], [.040, .026, .003], IRON) for s in (-1, 1)]
    add('ring', noise(union(*ring, *sp, k=.03), .010, 13, 0, 4), .013)
    hn = lambda own: [tube([A(x, y, (.17 if n < NW else .02) + .06 * math.sin(t * 3.0) - (r * 1.5 * math.exp(-t * 9) if n < NW else 0)) for t, (x, y) in zip(np.linspace(0, 1, 21), bend(q, 10)[:21])], lambda t, r=r: max(.0025, r * 1.05 * (1 - t) ** .8), BONE if n < NW else IRON) for n, (q, r) in enumerate(HORNS) if (n < NW) == own]; add('horns', noise(union(*hn(True)), .006, 26, 0, 9), .0066); add('horns2', noise(union(*hn(False)), .006, 26, 0, 9), .0066)
    # hooks through the letters, chains down to the 2
    hk = []
    for x, y0, y1, zz in ((-.62, .06, -.42, .30), (.56, .06, -.46, .30)):
        z0 = max(hz(x, y0), .2) + .05; hk += [torus((x, y0 + .02, z0 - .06), .085, .020, (90, 0, 0), 120, 1, IRON), link_chain([(x, y0 - .06, z0), (x * .97, (y0 + y1) / 2, z0 + .04), (x * .93, y1 + .10, zz + .02)], .040, .0125, IRON, math.ceil((y0 - y1 - .15) / .054)), tube(spline([(x * .93, y1 + .10, zz + .02), (x * .93, y1 - .02, zz + .06), (x * .90, y1 - .14, zz + .02), (x * .86, y1 - .17, zz - .12), (x * .84, y1 - .08, zz - .20)], 5), [.020, .026, .024, .016, .003], IRON)]
    add('hooks', union(*hk), .0075)
    # the backbone of the 2, lying in the muscle, with ribs that close round it
    ts = nd.gaussian_filter(R['T'], 5); path = []
    for u, v in ((.085, .735), (.13, .83), (.22, .915), (.345, .945), (.475, .90), (.555, .79), (.555, .66), (.49, .53), (.38, .39), (.265, .255), (.165, .14)):
        x, y = g('2', u, v); j, i = int((Y1 - y) / PX), int((x - X0) / PX); w = 22; q = ts[j - w:j + w, i - w:i + w]; a, b = np.unravel_index(q.argmax(), q.shape); path.append((GX[i - w + b], GY[j - w + a]))
    path = bend(np.array(path), 8); path = nd.gaussian_filter1d(path, 3, axis=0, mode='nearest'); q3 = np.array([(x, y, hz(x, y) + .030) for x, y in path]); q3[:, 2] = nd.gaussian_filter1d(q3[:, 2], 13, mode='nearest'); rb = []; s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q3, axis=0), axis=1))]; s /= s[-1]; pt = lambda t: A(*[np.interp(t, s, q3[:, k]) for k in range(3)])
    for i in range(13):
        t = .06 + .88 * i / 12; p = pt(t); d = unit(pt(min(1, t + .02)) - pt(max(0, t - .02))); sd = unit(np.cross(d, A(0, 0, 1))); wd = max(.10, float(ts[int((Y1 - p[1]) / PX), int((p[0] - X0) / PX)])) * 1.02
        for sg in (-1, 1):
            if (i * 7 + (sg > 0) * 3) % 11 == 4: continue          # some are missing, some are broken off
            cut = .62 if (i * 5 + (sg > 0)) % 7 == 2 else 1; Q = [p + A(0, 0, .02), p + sd * sg * wd * .42 + d * .02 + A(0, 0, .055), p + sd * sg * wd * .82 + d * .05 + A(0, 0, .01), p + sd * sg * wd * 1.10 + d * .09 + A(0, 0, -.15), p + sd * sg * wd * 1.05 + d * .12 + A(0, 0, -.28)]; rb.append(tube(spline(Q, 5)[:int(21 * cut)], [.036, .032, .027, .016] if cut == 1 else [.036, .033, .030, .014], BONE))
    add('spine', noise(union(spine([tuple(p) for p in q3], .086, BONE, 22, .55, (0, 0, 1), .06), tube([tuple(p - A(0, 0, .05)) for p in q3], .050, MEAT), *rb, k=.012), .005, 30, 0, 2), .0072)
    # the O has teeth, and something looking out from between them
    oc = np.array([P['O'][0] + .625 * P['O'][2], P['O'][1] + .502 * P['O'][2]]); th = []; gum = []
    for i in range(27):
        a = (i + rs.uniform(-.2, .2)) / 27 * 2 * math.pi; o = A(math.sin(a), math.cos(a), 0); e = A(oc[0] + o[0] * .335, oc[1] + o[1] * .462, .19); L = rs.uniform(.10, .165) * (1.35 if i % 4 == 0 else 1); inw = unit(A(-o[0] * .9, -o[1] * 1.1, .30 + rs.uniform(-.1, .2))); p = e - inw * .035
        if i in (5, 16): continue                                  # two are gone
        th.append(tube([p, p + inw * L * .55 + A(0, 0, .010), p + inw * L + A(o[1], -o[0], 0) * rs.uniform(-.03, .03)], [.030, .021, .002], BONE)); gum.append(ell(e + A(0, 0, -.02), (.048, .048, .055), None, MEAT))
    add('teeth', union(*gum, *th, k=.008), .0058)
    ex, ey = oc; nerve = [tube(spline([(ex + math.sin(a) * .34, ey + math.cos(a) * .45, .05), (ex + math.sin(a + .15) * .26, ey + math.cos(a + .15) * .32, -.02), (ex + math.sin(a + .1) * .17, ey + math.cos(a + .1) * .19, -.05)], 5), [.026, .013, .020], MEAT) for a in np.linspace(0, 2 * math.pi, 15)[:-1] + rs.uniform(-.12, .12, 14)]; add('nerve', noise(union(*nerve, k=.02), .004, 40), .007)
    # sinew from letter to letter, and what hangs from the lower edges
    sin = []; Dm = R['bed']; gap = [(a, b) for a, b in zip('VELSCOU', 'ELSCOUR')]
    for c, e in gap:
        xb = (P[e][0] + .02 * P[e][2] + P[c][0] + ADV[c] / CAP * P[c][2]) / 2
        for _ in range(5):
            y = rs.uniform(.06, .95); y2 = float(np.clip(y + rs.uniform(-.22, .22), .03, .98)); ends = []
            for yy, sg in ((y, -1), (y2, 1)):               # outwards from the gap to the edge of the bone, and a finger's breadth into the meat before it
                x = xb
                while abs(x - xb) < .30 and hz(x, yy, 'bone') < .5: x += sg * .008
                ends.append((x - sg * .022, yy, max(hz(x - sg * .03, yy), .06)))
            (l, _, z), (r, _, z2) = ends; sag = rs.uniform(.02, .10)
            if r - l < .05: continue
            sin.append(tube(spline([(l - .02, y, z - .060), (l + .012, y, z - .004), (lerp(l, r, .5), (y + y2) / 2 - sag, (z + z2) / 2 + .045), (r - .012, y2, z2 - .004), (r + .02, y2, z2 - .060)], 6), lambda t: .0055 + .017 * abs(2 * t - 1) ** 3, MEAT))
    add('sinew', noise(union(*sin, k=.015), .003, 40), .0062)
    # the heart: whole, wet, slung in the bowl of the 2 by its own vessels; the shader beats it
    from tools.forge.sdf import Program
    hs = .275; hc = A(-.27, -1.29, .03); q = lambda *v: hc + A(*v) * hs
    wall = union(ell(q(.12, -.05, 0), (hs * .80, hs * .95, hs * .72), (0, 0, 12), MEAT), ell(q(-.40, .10, .10), (hs * .62, hs * .80, hs * .62), (0, 0, -16), MEAT), cone(q(.02, -.35, .02), q(.20, -1.30, .10), hs * .60, hs * .15, MEAT), k=hs * .22); pw = Program(wall)
    def on(x, y, r):                                           # where the wall's front lies here
        z = np.linspace(1.4, -.4, 90); d = pw(np.array([q(x, y, k) for k in z]))[0]; i = np.argmax(d < 0) if (d < 0).any() else 60; return q(x, y, z[i]) - A(0, 0, r)
    vein = lambda pts, r, m=GORE, dx=0, deep=.30: tube(spline([on(v[0] + dx, v[1], hs * w * deep) for v, w in zip(pts, r)], 5), [hs * v for v in r], m); LAD = [(-.02, .62), (.0, .25), (.06, -.2), (.10, -.65), (.18, -1.1)]; RCA = [(-.75, .45), (-.48, .30), (-.40, -.05)]
    veins = [vein(LAD, (.085, .075, .06, .045, .006)), vein(LAD, (.05, .055, .045, .035, .006), VEIN, .10), vein([(.0, .22), (.28, -.02), (.48, -.38)], (.055, .040, .005)), vein([(.06, -.2), (.30, -.42), (.38, -.75)], (.045, .030, .005)), vein([(.0, .25), (-.32, .05), (-.55, -.25)], (.055, .036, .005)), vein([(.06, -.25), (-.18, -.45), (-.26, -.78)], (.045, .030, .005)), vein(RCA, (.05, .038, .006)), vein([(-.62, .0), (-.55, -.35), (-.38, -.66)], (.04, .035, .005), VEIN), vein([(.40, .10), (.52, -.25), (.46, -.62)], (.035, .032, .005), VEIN)]
    fat = noise(union(vein(LAD, (.14, .13, .10, .07, .02), FAT, .05, .80), vein(RCA, (.13, .11, .03), FAT, -.02, .80), vein([(-.50, .60), (-.20, .62)], (.09, .11), FAT, 0, .84), vein([(.24, .56), (.50, .52)], (.11, .07), FAT, 0, .84), vein([(.02, .20), (.26, .0), (.44, -.32)], (.09, .07, .02), FAT, 0, .8), k=.006), .016, 30, 0, 5)
    pipes = [ell(q(-.70, .70, .0), (hs * .42, hs * .36, hs * .36), None, MEAT), ell(q(.66, .66, -.08), (hs * .38, hs * .32, hs * .34), None, MEAT), tube(spline([q(-.10, .50, .05), q(-.18, 1.15, .10), q(.10, 1.60, .04), q(.52, 1.46, -.12), q(.66, .90, -.35)], 6), [hs * .27, hs * .27, hs * .25, hs * .21, hs * .18], MEAT), tube(spline([q(.26, .45, .30), q(.24, .95, .36), q(.62, 1.10, .16), q(1.06, 1.02, .0)], 6), [hs * .22, hs * .21, hs * .19, hs * .16], MEAT), tube(spline([q(-.72, .60, -.02), q(-.80, 1.15, .02), q(-.72, 1.50, .24)], 5), [hs * .19, hs * .17, hs * .18], GORE)]
    cuts = [cone(q(1.02, 1.03, .01), q(1.3, .98, -.02), hs * .10, hs * .11), cone(q(-.76, 1.36, .14), q(-.66, 1.70, .46), hs * .11, hs * .13)]
    slung = [tube(spline(v, 6), lambda t: .009 + .024 * abs(2 * t - 1) ** 2.4, MEAT) for v in ([q(-.02, 1.55, .05), q(-.10, 1.9, .02), A(-.46, -.44, -.04)], [q(.16, 1.55, .02), q(.22, 1.85, .0), A(-.12, -.40, -.04)], [q(.42, 1.45, -.05), q(.62, 1.70, -.02), A(.20, -.46, -.04)], [q(-.80, .55, .0), q(-1.25, .62, .02), A(-.93, -1.02, -.02)], [q(.78, .35, .0), q(1.15, .30, .02), A(.24, -1.24, -.02)], [q(.16, -1.30, .08), q(.10, -1.75, .06), A(-.34, -2.06, .05)])]
    add('heart', noise(union(sub(union(wall, *pipes, k=hs * .10), *cuts, k=.008), fat, *veins, *slung, k=.007), .005, 24, 0, 3), .0062)
    # the arms: two who hold the thorned ring and will not let go, though the thorns have gone through their hands
    palms = []; dip = []; hang = [0, 0]; fl_ = c0[1] - 2.62
    def hand(hold, bar, w, d, f, b, th, back, rr):
        """A hand shut round the bar: palm, ball of the thumb, four fingers of three bones, each round its own piece of the bar, nails, tendons. b: its breadth; f: where the palm looks; th: the side of the thumb."""
        sd = np.cross(d, f); R3 = np.column_stack([sd, d, f]); P_ = lambda x, y, z: w + (sd * x * th + d * y + f * z) * b; o = [box(P_(0, .66, -.15), (b * .45, b * .34, b * .15), R3, b * .13, SKIN), fcone(P_(0, .52, -.13), P_(.0, -.20, -.07), b * .42, b * .29, f, .44, SKIN), ell(P_(.27, .33, .02), (b * .21, b * .34, b * .17), R3, SKIN), ell(P_(-.30, .36, -.02), (b * .16, b * .36, b * .15), R3, SKIN)]; hard = []; fing = []
        for i, (u, up, ln, rf) in enumerate(((.375, 1.00, 1.0, .116), (.125, 1.04, 1.05, .121), (-.125, 1.0, 1.0, .116), (-.365, .90, .88, .102))):
            r = rf * b; c = hold + bar * (u * b * th / (bar @ sd)); ro = .058 + r + .003; k = P_(u, up, -.13); g = lambda a, m=1.: c + (d * math.cos(math.radians(a)) + f * math.sin(math.radians(a))) * ro * m; j = rr.uniform(-5, 5)
            a = [-8 + j, 43 + j, 43 + j + 28 * ln, 43 + j + 53 * ln, 43 + j + 78 * ln, 43 + j + 99 * ln]; pts = [k, g(a[0], 1.16), g(a[1], 1.13), g(a[2], 1.04), g(a[3], 1.07), g(a[4], 1.0), g(a[5], .97)]; fing.append(tube(spline(pts, 3), [r * v for v in np.interp(np.linspace(0, 6, 19), range(7), (1.16, .95, 1.17, .93, 1.05, .93, .66))], SKIN))
            n = unit(g(a[4] + 3) - c); t_ = unit(g(a[4] + 13) - g(a[4] - 7)); hard.append(ell(c + n * (ro + r * .80), (r * .60, r * .78, r * .24), np.column_stack([np.cross(t_, n), t_, n]), BONE)); fing.append(ell(k - f * b * .035, b * .135, None, SKIN)); o.append(tube([P_(u * .35, .02, -.22), P_(u * .7, .5, -.30), P_(u, up - .06, -.25)], [b * .040, b * .034, b * .045], SKIN))
            if back and i in (1, 2): hard.append(ell(k - f * b * .115 + d * b * .02, (b * .075, b * .085, b * .066), R3, BONE))      # the skin is gone from these knuckles
        fing.append(tube(spline([P_(.28, .14, .02), P_(.53, .40, .16), P_(.50, .47, .50), P_(.18, .60, .69), P_(.06, .62, .71)], 4), [b * v for v in np.interp(np.linspace(0, 4, 17), range(5), (.17, .142, .140, .118, .075))], SKIN)); hard.append(ell(P_(.17, .615, .795), (b * .10, b * .078, b * .035), np.column_stack([unit(sd * th * .9 - d * .12 - f * .25), d, unit(f + sd * th * .28)]), BONE)); return union(union(*o, k=b * .11), union(*fing, k=.0035), k=.007), hard, P_
    def arm(who, a, below, b, th, back, seed, wound, twist, cuff):
        """A hand round the ring at `a` degrees, a sleeve of torn skin, the forearm flayed to its cords and opened, and an elbow under the surface at x = `below`. back: we see the back of the hand."""
        rr = np.random.RandomState(seed); o = A(math.sin(math.radians(a)), math.cos(math.radians(a)), 0); bar = A(o[1], -o[0], 0); hold = c0 + o * R0; far = unit(hold - A(below, fl_ - .30, hold[2])); per = -o * np.sign(-o @ far); d = unit(per * .30 + far * .70 + A(0, 0, .26 if back else -.05)); f = A(0, 0, -1. if back else 1.); f = unit(f - d * (d @ f)); w = hold - d * b * .80 - f * (.063); e = A(below, fl_ - .30, w[2] + .10); ax = unit(e - w); L = np.linalg.norm(e - w); sd = np.cross(d, f); s1 = unit(sd - ax * (sd @ ax)); s2 = np.cross(ax, s1); s2 = s2 * (1 if s2[2] > 0 else -1)
        def p(u, x, z): g = math.radians(twist) * min(1, max(0, u) * 2); return w + ax * L * u + (s1 * (x * math.cos(g) - z * math.sin(g)) + s2 * (x * math.sin(g) + z * math.cos(g))) * b
        grip, hard, P_ = hand(hold, bar, w, d, f, b, th, back, rr); cords = []
        for g in np.linspace(0, 2 * math.pi, 14)[:-1]:      # cords: thin and tight at the wrist, bellies towards the elbow, wound a little round the bones
            j = rr.uniform(.88, 1.08); fat_ = rr.choice([.55, .75, 1.0, 1.35, 1.6]); up = rr.uniform(-.08, .10); q = lambda u, x, z, tw=0: p(u, x * math.cos(g + tw), z * math.sin(g + tw)); cords.append(tube(spline([q(-.05, .23, .15), q(.12, .24, .17, .06), q(.32 + up, .37 * j, .31 * j, .30), q(.60 + up, .44 * j, .38 * j, .62), q(1.05, .36, .32, .9)], 6), [b * v for v in (.048, .052, .105 * fat_, .135 * fat_, .10)], MEAT))
        flesh = union(*cords, tube([p(0, 0, 0), p(.5, 0, 0), p(1.05, 0, 0)], [b * v for v in (.19, .24, .32, .36, .36)], GORE), k=.007 if wound == 'long' else .015); ux = [ax, unit(p(.4, 1, 0) - p(.4, 0, 0)), unit(p(.4, 0, 1) - p(.4, 0, 0))]; R3 = np.column_stack([ux[1], ux[0], ux[2]]); more = []
        if wound == 'long':                                 # opened from the wrist down: both bones, and what is stretched over the gap
            flesh = sub(flesh, ell(p(.44, .03, .50), (b * .30, L * .25, b * .37), R3), k=.012, m=GORE); more += [tube(spline([p(.06, x * 1.05, .03), p(.24, x, .11), p(.45, x * 1.12, .16), p(.70, x, .13), p(1.0, x, .03)], 5), [b * v for v in (.12, .090, .078, .092, .12)], BONE) for x in (-.14, .155)] + [tube(spline([p(u, x * 1.15, .22), p(u + .02, x * .6, .345), p(u + .05, -x * .5, .345), p(u + .08, -x * 1.15, .24)], 5), lambda t: b * (.018 + .050 * abs(2 * t - 1) ** 2), MEAT) for u, x in ((.30, .25), (.47, -.28), (.57, .28))]
        else:                                               # broken: the bone has come out through the meat, and the other half stands in the hole it left
            sg = 1 if s1[0] * below < 0 else -1; flesh = sub(flesh, ell(p(.52, sg * .10, .50), (b * .25, L * .150, b * .34), R3), ell(p(.38, sg * .16, .47), (b * .15, L * .085, b * .24), R3), k=.012, m=GORE); tip = p(.615, sg * .60, .80); fr = p(.49, sg * .30, .47); dn = unit(tip - fr); q1 = unit(np.cross(dn, s2)); q2 = np.cross(dn, q1)
            more += [union(tube(spline([p(.10, 0, .06), p(.30, sg * .08, .20), fr, lerp(fr, tip, .55)], 5), [b * v for v in np.interp(np.linspace(0, 3, 16), range(4), (.115, .092, .095, .100))], BONE), *[cone(lerp(fr, tip, .42) + (q1 * math.cos(g) + q2 * math.sin(g)) * b * .045, lerp(fr, tip, l) + (q1 * math.cos(g) + q2 * math.sin(g)) * b * .075, b * .060, b * .006, BONE) for g, l in ((.3, 1.22), (1.7, .92), (2.9, 1.05), (4.2, .80), (5.3, .98))], k=.004)]
            more += [union(tube(spline([p(1., sg * .04, .02), p(.78, sg * .06, .13), p(.67, sg * .08, .22)], 5), [b * v for v in (.12, .10, .098)], BONE), *[cone(p(.70, sg * .08 + .05 * math.cos(g), .20 + .05 * math.sin(g)), p(l, sg * .10 + .07 * math.cos(g), .27 + .07 * math.sin(g)), b * .055, b * .006, BONE) for g, l in ((.5, .60), (1.9, .56), (3.4, .62), (4.8, .58))], k=.004)]
            more += [tube(spline([p(u, sg * x, .30), p(u + v * .5, sg * (x + .04), .43), p(u + v, sg * (x + .10), .38 + h)], 4), lambda t: b * (.046 - .040 * t), MEAT) for u, x, v, h in ((.42, -.08, .12, .06), (.40, .27, .10, .10), (.66, -.04, -.12, .05), (.67, .24, -.09, .12))]
        # the skin ends in rags a hand's breadth below the wrist
        rag_ = sub(union(fcone(p(-.10, 0, 0), p(.13, 0, 0), b * .315, b * .335, s2, .74, SKIN), k=0), *[cone(p(.17, .42 * math.cos(g), .33 * math.sin(g)), p(.17 - h, .42 * math.cos(g), .33 * math.sin(g)), b * .15, b * .015) for g, h in zip(np.linspace(0, 2 * math.pi, 9)[:-1] + rr.uniform(-.25, .25, 8), rr.uniform(.06, .13, 8))], k=.004, m=GORE); flaps = [tube(spline([p(.07, .30 * math.cos(g), .22 * math.sin(g)), p(.13, .37 * math.cos(g), .28 * math.sin(g)), p(.13 + h * .6, .43 * math.cos(g), .33 * math.sin(g)), p(.13 + h, .42 * math.cos(g), .34 * math.sin(g))], 4), lambda t: b * (.075 - .062 * t), SKIN) for g, h in ((.55, .11), (1.5, .07), (2.5, .13), (3.6, .09), (5.6, .10))]
        iron = [cone(hold - f * b * .35, hold + f * b * 1.02 + sd * b * .02, .034, .003, IRON)] if not back else [cone(hold + f * b * .2, hold - f * b * 1.02 + d * b * -.16, .036, .003, IRON)]
        if cuff:                                            # it was chained once; it has brought the iron along
            loop = lambda u, k: tube([p(u, .43 * k * math.cos(g), .345 * k * math.sin(g)) for g in np.linspace(0, 2 * math.pi, 25)], b * .062, IRON); iron += [union(loop(.165, 1.), loop(.195, 1.02), loop(.225, 1.), k=.012)]; sg = 1 if below > 0 else -1; h0 = p(.20, .50 * np.sign((s1 * sg)[0]), .16); iron += [box(h0, (b * .10, b * .13, b * .09), R3, b * .03, IRON)]; hang[:] = [round(float(v), 3) for v in h0[:2]]; add('chain', link_chain([h0 + A(sg * .044, .000, .04), h0 + A(sg * .058, -.20, .05), h0 + A(sg * .058, -.42, .05)], .044, .0135, IRON, 7), .0060); palms.append((*(h0 + A(sg * .058, -.450, .05)), .6, 'chain'))
        body = union(union(grip, rag_, *flaps, k=.012), flesh, *more[2:], k=.010); node = union(body, *more[:2], *hard, *iron); pb = Program(node); u0 = (fl_ - w[1]) / (e[1] - w[1]); m0 = w + (e - w) * u0; an = np.linspace(0, 2 * math.pi, 25)[:-1]; rr_ = np.arange(.02, .5, .006); dd = pb(np.array([(m0[0] + math.cos(g) * r, fl_, m0[2] + math.sin(g) * r) for g in an for r in rr_]))[0].reshape(24, -1); dip.append(dict(x=round(float(m0[0]), 3), z=round(float(m0[2]), 3), hold=[round(float(v), 3) for v in hold], lean=round(float(ax[0] / -ax[1]), 3), r=[round(float(rr_[np.nonzero(q < 0)[0][-1]]), 3) if (q < 0).any() else .1 for q in dd]))
        # where the hand itself lets go: its lowest skin that has only air below it
        ph = Program(union(grip, rag_)); xs = np.arange(hold[0] - .32, hold[0] + .32, .014); zs = np.arange(hold[2] - .30, hold[2] + .36, .014); ys = np.arange(hold[1] - .42, hold[1] + .1, .010); G_ = np.array([(x, y, z) for x in xs for z in zs for y in ys]); hs_ = (ph(G_)[0] < 0).reshape(len(xs), len(zs), len(ys)); al = (pb(G_)[0] < 0).reshape(hs_.shape); low_ = np.where(hs_.any(2), hs_.argmax(2), 999); free = np.array([[not al[i, k, :max(0, low_[i, k] - 1)].any() if low_[i, k] < 999 else False for k in range(len(zs))] for i in range(len(xs))]); gone = np.array([[pb(np.array([(x, y, z) for y in np.linspace(fl_ + .02, hold[1] - .42, 12)]))[0].min() < .02 for z in zs[::4]] for x in xs[::4]]).repeat(4, 0).repeat(4, 1)[:len(xs), :len(zs)]; side_ = np.array([[low_[i, k] < 999 and abs(xs[i] - w[0] - (ys[low_[i, k]] - w[1]) * ax[0] / ax[1]) > b * .52 for k in range(len(zs))] for i in range(len(xs))]); c = np.where(free & ~gone & side_, low_, 999); i, k = np.unravel_index(c.argmin(), c.shape)
        if c[i, k] < 999: palms.append((xs[i], ys[c[i, k]] + .012, zs[k], .8, who)); print('   ', who, 'lets go at', [round(float(v), 2) for v in palms[-1][:3]], flush=True)
        add(who, noise(node, .0045, 34, 0, 6), .0060)
    arm('arm_l', 228, -2.06, .315, 1, False, 5, 'long', 0, False); arm('arm_r', 140, 1.52, .305, -1, True, 8, 'bite', 25, True)
    # where the blood lets go: every wet lower edge and every tip that points down. x, y, z of the place, y of what it falls on, how much comes (0..1), a tip or an edge, whose it is,
    # and what it falls on when the 2, the ring and the arms stand BIG times larger under the word, as they do on an upright phone
    cand = []; m = R['any']; fl = fl_; limbs = [Program(n) for k, n, _ in S if WHO[k] in (1, 4, 5, 6)]
    def under(x, y, z, who, s):
        f_ = PIV + (fl - PIV) * s
        if who: x, y, z = x * s, PIV + (y - PIV) * s, z * s
        ys = np.arange(y - .09, f_, -.008)
        if not len(ys): return round(float(f_), 3)
        px = lambda x, y: (np.clip(((Y1 - y) / PX).astype(int), 0, H - 1), min(W - 1, max(0, int((x - X0) / PX)))); a = px(x, ys); b = px(x / s, PIV + (ys - PIV) / s); q = np.column_stack([np.full(len(ys), x), ys, np.full(len(ys), z)]); q[:, 1] -= PIV; q /= s; q[:, 1] += PIV
        hit = (R['bed'][a] > 0) & (R['hw'][a] + .10 > z - .02) | (R['rim'][b] > 0) & ((R['h2'][b] - .16) * s > z - .02) | np.any([l(q)[0] < 0 for l in limbs], 0); e = .245 ** 2 - (x - ex) ** 2 - (z - .02) ** 2; lid = ey + 1.12 * math.sqrt(e) if e > 0 and y > ey else -9; return round(max(lid, float(ys[hit.argmax()] if hit.any() else f_)), 3)
    for x in np.linspace(-4.0, 4.05, 230):
        i = int((x - X0) / PX); col = m[:, i]
        for e in np.nonzero(col[:-1] & ~col[1:])[0]:
            y = GY[e]; wet = float(R['blood'][max(0, e - 40):e, max(0, i - 4):i + 5].mean()); z = max(hz(x, GY[e - 5]) - .03, -.05); lo = float(R['any'][e + 2:e + 30, max(0, i - 14):i + 15].mean()); cand.append((wet + .35 * (1 - lo) + .1 * rs.rand(), x, y + .02, z, min(1., .25 + wet), 0 if R['top'][max(0, e - 4), i] else 2, 0))
    for n, (q, r) in enumerate(HORNS):
        if q[-1][1] < q[-2][1] - .02 and r > .03: x, y = bend(q, 10)[:21][-1]; cand.append((9. + r, x, y + .030, (.17 if n < NW else .02) + .06 * math.sin(3.), min(1., .45 + 6 * r), 0 if n < NW else 2, 1))
    cand += [(20., *v[:4], WHO[v[4]], 0) for v in palms]
    drop = []
    for w, x, y, z, k, who, tip in sorted(cand, reverse=True):
        if all((x - d[0]) ** 2 + ((y - d[1]) * .35) ** 2 > .115 ** 2 and abs(x - d[0]) > .052 for d in drop): drop.append([round(float(x), 3), round(float(y), 3), round(float(z), 3), under(x, y, z, who, 1.), round(float(k), 2), tip, who, under(x, y, z, who, BIG)])
    drop = [d for d in drop if d[1] - d[3] > .12][:84]
    return S, dict(eye=[round(float(ex), 3), round(float(ey), 3)], drops=drop, skull=[0, round(float(c0[1] + 2.30), 3), round(float(c0[2]), 3)], heart=[round(float(v), 3) for v in hc], floor=round(float(fl), 3), arms=dip, chain=hang, big=BIG, pivot=PIV)


def solid(low):
    from tools.forge.sdf import Program
    from tools.forge.forge import mesh_sdf, drop_specks
    import fast_simplification as fs
    from concurrent.futures import ThreadPoolExecutor
    R = relief(); V, F, K, B, N, SH = [], [], [], [], [], []; o = 0; budget = dict(horns=(5200, 1900), horns2=(1600, 600), word=(46000, 15000), two=(15000, 5000), ring=(9000, 3200), hooks=(5000, 1800), spine=(15000, 5200), teeth=(6000, 2400), nerve=(3600, 1200), sinew=(6000, 2000), heart=(9000, 3400), arm_l=(10500, 3600), arm_r=(11500, 4000), chain=(1600, 620)); PT = []
    def put(v, f, mat, baked, who, shade=None):
        nonlocal o; PT.append(np.full(len(v), who)); t = v[f]; fn = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); n = np.zeros_like(v); [np.add.at(n, f[:, k], fn) for k in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; V.append(v); F.append(f + o); K.append(mat); B.append(baked); N.append(n); SH.append(np.ones(len(v)) if shade is None else shade); o += len(v)
    n = normal(R['H'])
    for key, ins, hk, z, back in (('word', 'bed', 'hw', .10, -.10), ('two', 'rim', 'h2', -.16, -.34)):
        v, f, b, _ = sheet(R, key, ins, hk, z, back, 3 if not low else 4, budget[key][low]); j = np.clip(((Y1 - v[:, 1]) / PX).astype(int), 0, H - 1); i = np.clip(((v[:, 0] - X0) / PX).astype(int), 0, W - 1); m = np.where(R['bone'][j, i] > .5, BONE, np.where(R['iron'][j, i] > .5, IRON, MEAT)); m = np.where((b == 0) & (key == 'word'), MEAT, np.where((b == 0), IRON, m)); put(v, f, m, b, WHO[key], np.where(b == 1, 1., np.where(v[:, 2] <= back + 1e-6, .22, .75)))
    S, ex = parts(R)
    def bake(s):
        name, node, vox = s; pr = Program(node); v, f = mesh_sdf(pr, vox * (1.5 if low else 1)); v, f = drop_specks(v, f)
        if len(f) > budget[name][low]: v, f = fs.simplify(v.astype(np.float32), f.astype(np.int32), target_count=budget[name][low], agg=4); v, f = v.astype(float), f.astype(int)
        return name, v, f, pr(v)[1]
    tips = []
    for s in S: name, v, f, m = bake(s); tips += [(v, name)] * name.startswith('horns'); print(' ', name, len(f), flush=True); put(v, f, np.asarray(m).astype(int), np.zeros(len(v)), WHO[name])
    # the thin tips end where the net ends, and that is not the same in both models: what hangs from a tip hangs from this one
    T_ = np.concatenate([v for v, w in tips])
    for d in ex['drops']:
        if d[5]: q = T_[np.hypot(T_[:, 0] - d[0], T_[:, 1] - d[1]) < .16]; d[:3] = [round(float(v), 3) for v in q[q[:, 1].argmin()] + (0, .014, 0)] if len(q) else d[:3]
    V, F, K, B, N, PT = map(np.concatenate, (V, F, K, B, N, PT)); K = K + 16 * PT; c = .022; lo = V.min(0) - .3; g = np.zeros(np.ceil((V.max(0) + .3 - lo) / c).astype(int), np.float32); q = ((np.concatenate([V, V[F].mean(1)]) - lo) / c).astype(int); g[tuple(q.T)] = 1; a = np.zeros(len(V))
    for d, w in ((.05, .30), (.12, .40), (.26, .45)): b = nd.gaussian_filter(g, d * .5 / c); a += w * nd.map_coordinates(b, ((V + N * d - lo) / c).T, order=1)
    return R, ex, V, F, K, B, N, np.clip(1.15 - a * 1.45, .10, 1) * np.concatenate(SH)


def save(name, V, F, K, B, N, AO, meta):
    """Header (json) + position int16x3 + (who it moves with * 32 + material * 2 + front), normal int8x3 + occlusion, indices uint32."""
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
