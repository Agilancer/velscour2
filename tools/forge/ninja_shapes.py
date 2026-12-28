"""The first suit of the Ninja as pure shape: every piece is a distance field (metres, he stands facing +Z, his left is +X), drawn on a skeleton that is the same on both sides.
tools/forge/ninja.py makes the model out of it; what a piece is made of is in ninja_paint.py. Nothing here is taken from a scan or a picture: numbers only."""
import numpy as np

A = lambda *x: np.array(x, np.float32)
BONE = dict(hips=A(0, 1.017, -.007), spine=A(0, 1.138, -.012), chest=A(0, 1.383, -.023), neck=A(0, 1.465, -.027), head=A(0, 1.540, -.030), clav=A(.039, 1.415, -.0245), arm=A(.193, 1.415, -.033), fore=A(.277, 1.188, -.037), hand=A(.406, .987, .002), thigh=A(.1245, .9205, -.007), shin=A(.1855, .536, .058), foot=A(.2165, .1525, 0))
HIP, KNEE, ANK, SHO, ELB, WRI = (BONE[k] for k in ('thigh', 'shin', 'foot', 'arm', 'fore', 'hand'))
unit = lambda v: v / np.linalg.norm(v)
dot = lambda p, v: p[:, 0] * v[0] + p[:, 1] * v[1] + p[:, 2] * v[2]
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
def smin(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def smax(a, b, k): return -smin(-a, -b, k)
def cham(a, b, r): return np.maximum(np.maximum(a, b), (a + b + r) * .70710678)                     # two faces that meet in a ground edge r wide
def ell(p, c, r, turn=None):
    q = p - A(*c); q = q @ turn.T if turn is not None else q; r = A(*r); a = np.linalg.norm(q / r, axis=1); b = np.linalg.norm(q / (r * r), axis=1); return a * (a - 1) / np.maximum(b, 1e-6)
def cone(p, a, b, ra, rb, bend=None):
    d = b - a; t = np.clip(((p - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(p - a - t[:, None] * d, axis=1) - mix(ra, rb, t)
def rot(x=0, y=0, z=0):
    x, y, z = np.radians([x, y, z]); c, s = np.cos, np.sin
    return (np.array([[c(z), -s(z), 0], [s(z), c(z), 0], [0, 0, 1]]) @ np.array([[c(y), 0, s(y)], [0, 1, 0], [-s(y), 0, c(y)]]) @ np.array([[1, 0, 0], [0, c(x), -s(x)], [0, s(x), c(x)]])).astype(np.float32)
def poly(x, y, pts):
    """Distance to an outline drawn by its corners: minus inside."""
    P = np.array(pts, np.float32); d = np.full(len(x), 1e9, np.float32); s = np.ones(len(x), np.float32); n = len(P)
    for i in range(n):
        a, b = P[i], P[i - 1]; ex, ey = b - a; wx, wy = x - a[0], y - a[1]; t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); d = np.minimum(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2)
        c1, c2, c3 = y >= a[1], y < b[1], ex * wy > ey * wx; s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return s * np.sqrt(d)
def curve(y, T):
    T = np.array(T, np.float32); o = np.argsort(T[:, 0]); from_ = T[o]
    if not hasattr(curve, 'c'): curve.c = {}
    k = from_.tobytes()
    if k not in curve.c: from scipy.interpolate import PchipInterpolator as Q; curve.c[k] = Q(from_[:, 0], from_[:, 1:], extrapolate=False)
    return np.nan_to_num(curve.c[k](np.clip(y, from_[0, 0], from_[-1, 0]))).astype(np.float32)
def loft(p, T, e=2.3):
    """A trunk: rows of (height, half the width, front, back); e: how square it is."""
    c = curve(p[:, 1], T); w, f, b = c.T; m = (f + b) / 2; h = (f - b) / 2; x, z = np.abs(p[:, 0]) / w, np.abs(p[:, 2] - m) / h; r = (x ** e + z ** e + 1e-9) ** (1 / e); g = np.sqrt((x ** (e - 1) / w) ** 2 + (z ** (e - 1) / h) ** 2) / np.maximum(r, 1e-5) ** (e - 1); return (r - 1) / np.maximum(g, 1.)
def lame(s, L, h, soft=.12):
    """Overlapping plates along s (metres, downwards): each comes out slowly and ends in a step."""
    f = (s / L) % 1; return h * f * (1 - sst(1 - soft, 1, f))
rib = lambda s, L, h: h * np.sqrt(np.abs(np.sin(np.pi * s / L)) + 1e-6)
def _g(i, j, k, s): n = (i * 374761393 + j * 668265263 + k * 2147483647 + s * 1274126177) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return ((n ^ (n >> 16)) & 0xffff).astype(np.float32) / 32767.5 - 1
def noise(p, f, seed=0, o=3, st=(1, 1, 1)):
    q = p.astype(np.float64) * f * np.array(st); out = np.zeros(len(p), np.float32); a = 1.; t = 0
    for n in range(o):
        b = np.floor(q); u = (q - b).astype(np.float32); u = u * u * (3 - 2 * u); b = b.astype(np.int64); v = 0
        for i in (0, 1):
            for j in (0, 1):
                for k in (0, 1): v = v + _g(b[:, 0] + i, b[:, 1] + j, b[:, 2] + k, seed + n) * (u[:, 0] if i else 1 - u[:, 0]) * (u[:, 1] if j else 1 - u[:, 1]) * (u[:, 2] if k else 1 - u[:, 2])
        out += v * a; t += a; a *= .5; q = q * 2.03 + 7.7
    return out / t
def left(p): q = p.copy(); q[:, 0] = np.abs(q[:, 0]); return q
class Limb:
    """Along a bone: t how far (0 to 1), r how far from it, u and v the two ways across it (u: front or outside)."""
    def __init__(s, p, a, b, u): d = b - a; s.L = np.linalg.norm(d); d = d / s.L; u = unit(u - (u @ d) * d); v = np.cross(d, u); q = p - a; s.t = (q @ d) / s.L; s.u, s.v = q @ u, q @ v; s.r = np.hypot(s.u, s.v); s.a = np.arctan2(s.v, s.u); s.s = s.t * s.L
FRONT, OUT = A(0, 0, 1), A(.938, .347, 0); DORSAL = A(.80, .45, -.38)

# ---- the man under it all
TORSO = [(.93, .136, .092, -.112), (1.00, .135, .092, -.107), (1.06, .136, .092, -.101), (1.12, .137, .094, -.097), (1.18, .143, .101, -.101), (1.24, .154, .109, -.110), (1.30, .170, .114, -.122), (1.355, .180, .108, -.130), (1.40, .178, .100, -.132), (1.435, .158, .082, -.128), (1.465, .118, .062, -.118), (1.49, .088, .046, -.104), (1.52, .066, .036, -.092), (1.57, .060, .034, -.086)]
def trunk(p):
    q = left(p); d = loft(p, TORSO)
    d = smin(d, ell(q, (.074, 1.378, .046), (.100, .062, .042), rot(z=-6)), .065)                  # breast: a man's, one broad slab that lies high and runs straight down into the belly
    d = smin(d, ell(q, (.120, 1.345, -.085), (.066, .095, .050), rot(z=12)), .030)                 # the wings of the back
    d = smin(d, ell(q, (.090, 1.448, -.052), (.092, .028, .044), rot(z=-20)), .035)                # nape to shoulder
    return d + .006 * np.exp(-(p[:, 0] / .012) ** 2) * sst(.02, .06, np.abs(p[:, 2])) * sst(1.10, 1.2, p[:, 1])          # the line down breast and back
def vest(p): return smin(trunk(p), arm(p) - .001, .040)
def rim(p): q = left(p); return np.minimum(q[:, 0] - (.176 + .10 * np.maximum(q[:, 1] - 1.42, 0)), trunk(p) - .0030)          # plus: outside the hole for the arm
def arm(p):
    """Bare: shoulder, upper arm, elbow, and the beginning of the forearm."""
    q = left(p); d = cone(q, SHO + A(.010, -.018, 0), ELB, .043, .0355); R = rot(z=-20)
    d = smin(d, ell(q, (.206, 1.392, -.033), (.056, .080, .062), R), .026)                         # shoulder muscle
    d = smin(d, ell(q, (.238, 1.288, -.006), (.0305, .092, .033), R), .022)                         # biceps
    d = smin(d, ell(q, (.248, 1.296, -.060), (.0305, .098, .033), R), .030)                         # triceps
    d = smin(d, cone(q, ELB, mix(ELB, WRI, .45), .036, .038), .022); d = smin(d, ell(q, ELB + A(.004, 0, -.016), (.022, .032, .021)), .022)
    return d
def forearm(p): q = left(p); d = cone(q, ELB, WRI, .037, .0265); L = Limb(q, ELB, WRI, DORSAL); return smin(d, np.hypot(L.u + .004, L.v) - .046 + .05 * np.maximum(L.t - .28, 0) + .16 * np.maximum(.20 - L.t, 0) + np.maximum(np.maximum(-L.s, L.s - L.L), 0), .02)
def leg(p):
    """Thigh and knee: the long muscle in front, one outside, the drop over the knee on the inside, and what lies behind; each lies along the bone."""
    q = left(p); R = rot(x=9.7, z=-9); d = cone(q, HIP + A(-.027, -.02, .002), mix(HIP, KNEE, .92), .071, .049)
    d = smin(d, ell(q, mix(HIP, KNEE, .40) + A(-.004, 0, .033), (.057, .168, .064), R), .03); d = smin(d, ell(q, mix(HIP, KNEE, .54) + A(.026, 0, .016), (.040, .140, .048), R), .03)
    d = smin(d, ell(q, mix(HIP, KNEE, .80) + A(-.025, 0, .020), (.030, .056, .033), R), .022); d = smin(d, ell(q, mix(HIP, KNEE, .42) + A(-.012, 0, -.031), (.054, .155, .056), R), .03)
    d = smin(d, ell(q, KNEE + A(0, .004, .004), (.045, .056, .045)), .03); return smin(d, shank(p), .03)
def shank(p):
    """Below the knee: two heads of the calf behind, the inner one larger and lower, the muscle beside the shin bone, and all of it drawn in to the sinew over the heel."""
    q = left(p); R = rot(x=-8.6, z=-4.6); at = lambda t, x, z: mix(KNEE, ANK, t) + A(x, 0, z); low = ANK + A(0, .022, .010); d = cone(q, KNEE + A(0, -.02, -.004), low, .046, .0315); d = smin(d, cone(q, low, ANK + A(0, -.03, .004), .0315, .035), .02)
    d = smin(d, ell(q, at(.31, -.015, -.040), (.041, .106, .049), R), .026); d = smin(d, ell(q, at(.26, .022, -.034), (.036, .090, .044), R), .022); d = smin(d, ell(q, at(.52, .001, -.020), (.041, .115, .034), R), .03)
    return smin(d, ell(q, at(.34, .017, .012), (.033, .125, .033), R), .03)
def pelvis(p):
    q = left(p); d = loft(p, [(.80, .10, .07, -.09), (.90, .119, .076, -.101), (.96, .129, .086, -.108), (1.02, .131, .088, -.106), (1.06, .129, .087, -.100)], 2.2); d = np.maximum(d, np.maximum(.855 - p[:, 1], p[:, 1] - 1.065) * .9)
    return smin(d, ell(q, (.066, .925, -.060), (.072, .082, .062)), .035)                         # seat
def skull(p):
    """The head in its hood, without the slit for the eyes."""
    q = left(p); d = ell(p, (0, 1.706, -.022), (.0790, .0920, .1010)); d = smin(d, ell(p, (0, 1.640, .012), (.0620, .080, .072)), .035)
    d = smin(d, ell(p, (0, 1.592, .046), (.030, .024, .028)), .03); d = smin(d, cone(p, A(0, 1.60, -.030), A(0, 1.50, -.040), .062, .068), .03)
    return smin(d, ell(p, (0, 1.640, .079), (.013, .030, .016), rot(x=-12)), .022)                  # the nose under the cloth
def scarf_line(p, y0, rx, rz, dip, zc=-.022):
    a = np.arctan2(p[:, 0], p[:, 2] - zc); y = y0 - dip * (.5 + .5 * np.cos(a)); r = 1 / np.sqrt((np.sin(a) / rx) ** 2 + (np.cos(a) / rz) ** 2); return a, np.hypot(p[:, 0], p[:, 2] - zc) - r, p[:, 1] - y

# ---- cloth and leather
folds = lambda p, f, h, seed, st: h * (1 - 2.4 * np.abs(noise(p, f, seed, 2, st))) * (1 + .8 * noise(p, f * .4, seed + 9, 1))
def hide(p):
    """Where the thigh is leather: front and outside, from below the hip plates to above the knee. Plus: inside, metres to its edge."""
    L = Limb(left(p), HIP, KNEE, FRONT); m = np.abs(L.a + .55); return L, np.minimum((1.32 - m) * L.r, np.minimum(L.s - .085 - .020 * m, .318 + .012 * m - L.s))
def seat(p):
    """The second piece of leather, on the back of the thigh, where he sits and slides. Its line, the way round from its middle, and as above metres to its edge."""
    L = Limb(left(p), HIP, KNEE, FRONT); m = (L.a - 2.80 + np.pi) % (2 * np.pi) - np.pi; return L, m, -smax(smax((np.abs(m) - 1.02) * L.r, .112 + .030 * np.abs(m) - L.s, .022), L.s - .318 + .030 * np.abs(m), .022)
def trousers(p):
    q = left(p); d = smin(pelvis(p), leg(p), .045); y = q[:, 1]; near = lambda c, w: np.exp(-((y - c) / w) ** 2); L, e = hide(p); on = sst(0, .004, e)
    g = (near(.885, .06) * .8 + near(.56, .045) * 1.0 + near(.49, .035) * .8 + .22) * sst(1.02, .97, y) * (1 - .9 * on); tilt = q.copy(); tilt[:, 1] = y - .55 * np.abs(q[:, 0] - .06) + .25 * q[:, 2]
    v = L.s + .016 * np.abs(L.a + .55); h = (.0012 + rib(v, .0245, .0056) * sst(.007, .012, e) * (1 - .8 * np.exp(-((L.a + .55) * L.r / .0045) ** 2))) * on + .0030 * np.exp(-((e - .004) / .0026) ** 2)
    Lb, mb, eb = seat(p); onb = sst(0, .004, eb); g = g * (1 - .8 * onb); h = h + (.0010 + rib(Lb.s - .022 * np.abs(mb), .0420, .0034) * sst(.009, .014, eb)) * onb + .0028 * np.exp(-((eb - .004) / .0026) ** 2)
    return d - .003 - folds(tilt, 15, .0055, 3, (.50, 2.3, .50)) * g - .0012 * noise(p, 60, 4, 2) - h
def hood(p):
    d = skull(p) - .0035; y = p[:, 1]; w = q = left(p); m = mask_edge(q); d = d - .0030 * sst(.0015, -.0015, m)          # the mask lies over the hood
    t = p.copy(); t[:, 1] = y + .35 * p[:, 2]; g = sst(1.655, 1.60, y) * .8 + .25 + .5 * sst(.02, -.10, p[:, 2]) * sst(1.72, 1.62, y)
    d = d - folds(t, 22, .0040, 11, (.5, 1.9, .6)) * g; s = slit(p); return smax(d, -np.maximum(np.maximum(s, .035 - p[:, 2]), -(skull(p) + .020)), .004)
def mask_edge(q): return np.maximum(q[:, 1] - (1.668 + .30 * np.maximum(q[:, 0] - .035, 0) - 60 * np.maximum(0, .018 - q[:, 0]) ** 2 * 0), -(q[:, 2] + .035 - .8 * (1.67 - q[:, 1])))
def slit(p): q = left(p); return poly(q[:, 0], p[:, 1], [(-.01, 1.6885), (.010, 1.6875), (.034, 1.696), (.056, 1.700), (.062, 1.694), (.058, 1.674), (.040, 1.6565), (.014, 1.6530), (-.01, 1.6560)])
def scarf(p):
    """Three turns round the neck, each lies its own way; it dips in front and stands high behind."""
    d = np.full(len(p), 9., np.float32); n = noise(p, 9, 31, 2)
    for y0, rx, rz, dip, hy, hr, sd, tl in ((1.508, .116, .106, .058, .026, .022, 21, .016), (1.540, .094, .098, .046, .024, .022, 22, -.012), (1.572, .080, .086, .034, .020, .015, 23, .008)):
        a, r, y = scarf_line(p, y0, rx, rz, dip); y = y - tl * np.sin(a) - .006 * np.sin(2 * a + sd); e = ((np.abs(r + .30 * y) / hr) ** 2.3 + (np.abs(y) / hy) ** 2.3 + 1e-9) ** (1 / 2.3); c = (e - 1) * min(hr, hy) * .85
        c = c - (.0034 + .0030 * n) * np.sin(y * 250 + 5.5 * n + 1.6 * np.sin(1.5 * a + sd)) * sst(-.03, .004, r) - .0015 * noise(p, 45, sd, 2); d = smin(d, c, .004)
    k = p - A(.030, 1.505, -.150); return smin(d, ell(k, (0, 0, 0), (.030, .026, .022)) - .003 * np.sin(k[:, 0] * 420 + k[:, 1] * 180), .010)
TAILS = [dict(x=.024, end=.70, w0=.026, w1=.036, z=.0, ph=.0, lean=.050), dict(x=.046, end=.90, w0=.022, w1=.030, z=.016, ph=1.7, lean=.105)]
def tail(k):
    c = TAILS[k]
    def f(p):
        y = p[:, 1]; t = np.clip((1.505 - y) / (1.505 - c['end']), 0, 1.3); x = p[:, 0] - (c['x'] + c['lean'] * t ** 1.3 + .016 * np.sin(5.2 * t + c['ph'])); z0 = -.150 - c['z'] - .085 * np.sin(np.pi * np.clip(t * 1.25, 0, 1)) - .030 * t + .018 * np.sin(7.5 * t + c['ph']); w = mix(c['w0'], c['w1'], np.clip(t * 1.4, 0, 1)); tw = .30 * np.sin(4 * t + c['ph']); z = p[:, 2] - z0 - tw * x - .005 * np.cos(x / w * 2.6)
        end = np.maximum(y - 1.515, (c['end'] + .55 * (x + w) * (1 if k else .8) + .006 * noise(p, 60, 5, 1)) - y); return smax(smax(np.abs(z) - .0036, np.abs(x) - w, .003), end, .003) * .85
    return f
def panel(sx, front):
    """The split hip cloth: a narrow strip on either side of the middle, before and behind."""
    def f(p):
        q = p * A(sx, 1, 1); y = q[:, 1]; t = np.clip((1.03 - y) / .30, 0, 1); x = q[:, 0] - (.046 + .030 * t); s = 1 if front else -1; z0 = (.100 + .040 * t - .10 * np.maximum(q[:, 0] - .05, 0)) if front else (-.124 - .028 * t + .10 * np.maximum(q[:, 0] - .05, 0)); w = mix(.033, .043, t); z = q[:, 2] - z0 - (.0055 * np.sin(x * 150 + 2 * t + sx) * t + .004 * np.sin(6 * t + sx))
        low = (.760 if front else .735) - .50 * (x - .0 + w) * (1 if front else .7) + .05; return smax(smax(np.abs(z) - .004, np.abs(x) - w, .003), np.maximum(y - 1.035, low - y), .003) * .9
    return f

# ---- what is hard
def chest_out(q): return poly(q[:, 0], q[:, 1], [(-.02, 1.426), (.048, 1.448), (.112, 1.442), (.148, 1.410), (.158, 1.360), (.150, 1.306), (.098, 1.284), (.040, 1.262), (-.02, 1.246)])
def blade_out(q): return poly(q[:, 0], q[:, 1], [(.030, 1.440), (.100, 1.448), (.150, 1.420), (.158, 1.350), (.120, 1.285), (.060, 1.262), (.030, 1.300)])
def cuirass(p):
    q = left(p); T = vest(p); y, x = q[:, 1], q[:, 0]; fr = p[:, 2] > -.01; v = y + .30 * x
    waist = sst(1.285, 1.265, y + np.where(fr, .06 * x, -.05 * x)); h = rib(v - 1.052, .0245, .0060) * waist * sst(1.045, 1.055, y)
    h = h * (1 - .75 * np.exp(-((x - .082) / .006) ** 2) * fr)                                                                            # ribbed leather over the belly, cut by two seams
    row = np.where(fr, 1.300 - .5 * np.abs(x - .07), 0) - y; h = h + np.where(fr & (y < 1.31) & (y > 1.215), 0, 0)
    sp = np.where(~fr, sst(.031, .028, x) * (.0045 + lame(1.43 - y - .25 * x, .036, .0055)) * sst(1.07, 1.075, y), 0)
    e = rim(p); welt = .0045 * np.exp(-((e + .006) / .005) ** 2) * (x > .13); return np.maximum(smax(T - .0045 - h - sp - welt, e, .004), np.maximum(1.022 - y, y - 1.525))
def plate(field, out, t, r=.004, back=.006): return lambda p: np.maximum(cham(field(p) - t, out(p), r), -(field(p) + back))
def chest_plate(p):
    """One plate from armpit to armpit, a keel down the breastbone, a chevron cut into it. (There were two cups with a gap between them and a pale rim under each: he looked like a woman in a bustier.)"""
    q = left(p); T = vest(p); x, y = q[:, 0], q[:, 1]; o = np.maximum(chest_out(q), .012 - p[:, 2]); keel = .0150 * np.exp(-(x / .034) ** 2) * sst(1.455, 1.40, y)          # fills the hollow between the breasts and stands a little proud of it
    cut = .0042 * np.exp(-((y - 1.338 - .30 * x) / .0024) ** 2) * sst(.150, .135, x) + .0045 * np.exp(-((o + .010) / .0022) ** 2) * sst(1.36, 1.40, y); return np.maximum(cham(T - .0100 - .0030 * sst(1.30, 1.40, y) - keel + cut, o, .0065), -(T + .004))
def scales(p):
    """Two rows of broad plates between breast and belly, the lower over the upper's joints."""
    q = left(p); T = vest(p); x, y = q[:, 0], q[:, 1]; s = (1.290 - .34 * np.maximum(.085 - x, 0) - .12 * np.maximum(x - .11, 0)) - y; n = np.clip(np.floor(s / .025), 0, 1); a = np.arctan2(x, p[:, 2] + .03) * .135; c = np.abs(((a / .030 + n * .5) % 1) - .5); f = np.clip(s / .025 - n, 0, 1); h = .0030 + .0050 * f - .0040 * sst(.90, .98, f + .10 * (2 * c) ** 2 - .05); h = h - .0035 * sst(.43, .48, c); return np.maximum(cham(T - .0050 - h, np.maximum(np.maximum(-s - .012, s - .0500), np.maximum(x - .163, .004 - p[:, 2])), .002), -(T + .004))
def back_plate(p): q = left(p); T = vest(p); o = np.maximum(blade_out(q), p[:, 2] + .045); return np.maximum(cham(T - .0085 + .0040 * np.exp(-((o + .010) / .0022) ** 2) - .006 * np.maximum(0, 1 - np.abs(q[:, 1] - 1.375 + .25 * (q[:, 0] - .09)) / .075), o, .006), -(T + .004))
BELT_N = unit(A(.60, .80, 0)); B0 = A(-.125, 1.452, 0); B1 = A(.140, 1.052, 0); STRAP_N = unit(A(B1[1] - B0[1], -(B1[0] - B0[0]), 0))
def strap(p):
    """What the scabbard hangs on: over the right shoulder, across the breast, to the left hip, and up the back."""
    T = np.minimum(vest(p) - .0055, np.minimum(chest_plate(p), back_plate(p))); T = smin(T, scales(p), .01); s = np.abs((p - B0) @ STRAP_N); return np.maximum(smax(T - .0062, s - .0175 - .003 * (0), .004), np.maximum(-(T + .009), np.maximum(1.045 - p[:, 1], p[:, 1] - 1.49)))
def buckle(p):
    c = A(-.030, 1.309, 0); u = unit(B1 - B0); T = np.minimum(vest(p) - .0055, np.minimum(chest_plate(p), scales(p))); q = p - c; a, b = q @ u, q @ STRAP_N; o = np.maximum(np.maximum(np.abs(a) - .030, np.abs(b) - .0265), (np.abs(a) + np.abs(b) - .046) * .7071); i = np.maximum(np.abs(a) - .015, np.abs(b) - .0185); return np.maximum(np.maximum(cham(T - .0125, o, .003), np.where(i < 0, T - .0085, -9)), np.maximum(-(T + .002), .02 - p[:, 2]))
def girdle(p):
    d = smin(pelvis(p) - .006, trunk(p) - .008, .030); y = p[:, 1] - 1.034 + .10 * np.abs(p[:, 0]) * sst(-.05, .06, p[:, 2]) - .012 * sst(0, -.1, p[:, 2]); e = np.abs(y) - .0205; g = .0022 * np.exp(-((np.abs(y) - .0135) / .0016) ** 2); return np.maximum(smax(d - .0085 + g, e, .004), -(d + .003))
def clasp(p):
    d = smin(pelvis(p) - .006, trunk(p) - .008, .030); x = np.abs(p[:, 0]); y = p[:, 1] - 1.032; o = poly(x, y, [(-.01, .034), (.016, .026), (.050, .020), (.062, .002), (.044, -.018), (.018, -.022), (-.01, -.044)]); k = .004 * sst(.02, .0, x); return np.maximum(cham(d - .0165 - k + .0035 * np.exp(-((o + .0085) / .002) ** 2), o, .005), np.maximum(-(d + .002), .02 - p[:, 2]))
def side_plates(sx, n):
    """Three plates that hang from the belt over the outside of the thigh, one over the other."""
    top, h, w = [(1.018, .074, .052), (.964, .078, .055), (.908, .082, .052)][n]
    def f(p):
        q = p * A(sx, 1, 1); d = smin(pelvis(p), leg(p), .045) - .006; d = d - .002 - (.0052, .0028, .0005)[n]; c = A(.115, 0, -.012); a = np.arctan2(q[:, 2] - c[2], np.maximum(q[:, 0] - c[0], 1e-4)) ; s = a * .105 + .004; y = q[:, 1] - top + .20 * np.abs(s) * 0; o = poly(np.abs(s), y, [(-.01, 0), (w * .84, .0), (w, -.014), (w, -h + .024), (w * .55, -h + .004), (-.01, -h - .010)]); o = np.maximum(o, .095 - q[:, 0]); lip = .0016 * sst(-h + .020, -h + .012, y + .22 * np.abs(s)); return np.maximum(cham(d - .0055 - lip, o, .0028), -(d + (.0015, .0015, .0080)[n]))
    return f
def shoulder(sx, n):
    """Lames that lie on the muscle, each under the edge of the one above it, and run out in a point on the outside; four on the left, two on the right, where the sword is drawn."""
    s0, h, w, lift = ([(-.080, .086, 1.62, .0110), (-.012, .046, 1.62, .0076), (.026, .045, 1.46, .0048), (.062, .042, 1.28, .0022)] if sx > 0 else [(-.080, .086, 1.58, .0085), (-.012, .050, 1.50, .0045)])[n]
    def f(p):
        q = p * A(sx, 1, 1); d = smin(arm(p), trunk(p) - .002, .020) - lift; L = Limb(q, SHO, ELB, OUT); a = np.abs(L.a); e = L.s - s0 - h - .024 * np.maximum(0, 1 - a / .95) + .008 * a; o = np.maximum(s0 - L.s, smax(e, np.maximum((a - w) * .055, np.abs(L.v) - .060), .022)); o = np.maximum(o, (.158 if n == 0 else .184) - q[:, 0]); keel = .0050 * np.exp(-(a / .10) ** 2) * sst(-.03, .02, L.s); g = .0030 * np.exp(-((o + .0070) / .0017) ** 2); return np.maximum(cham(d - .0062 - keel + g, o, .0045), -(d + .0045))
    return f
def bracer(p):
    """From the elbow to the wrist, all round: steel on the outside, leather within. A keel runs down it, three bands cross it, and it stands up to a point behind the elbow."""
    q = left(p); L = Limb(q, ELB, WRI, DORSAL); F = forearm(p); s, a = L.s, L.a; out = sst(1.95, 1.80, np.abs(a)); top = .030 - .058 * np.exp(-(a / .55) ** 2); keel = .0065 * np.exp(-(a / .20) ** 2) + .0030 * np.clip(1 - np.abs(np.abs(a) - .95) / .30, 0, 1); band = sum(np.exp(-(np.maximum(np.abs(s - c - .010 * np.cos(a)) - .0055, 0) / .0014) ** 2) for c in (.062, .118, .176)) * .0032
    d = F - .0045 + .0035 * (1 - out) - out * (.0065 + keel + band) + .0035 * np.exp(-((np.abs(a) - 1.88) * L.r / .0025) ** 2); flare = np.maximum(.050 - s, 0) * .22 * np.exp(-(a / .8) ** 2); d = d - flare * out; return np.maximum(smax(d, np.maximum(top - s, s - L.L - .010), .004), -(F + .006 + flare))
def hand_plate(p):
    q = left(p); K = A(.445, .885, .026); d = K - WRI; L = Limb(q, WRI, K, DORSAL); u = L.u - .0215 + .020 * (L.v / .040) ** 2 - .010 * np.clip(L.t, 0, 1); o = poly(np.abs(L.v), L.s, [(-.01, -.012), (.026, -.010), (.034, .020), (.031, .058), (.016, .074), (-.01, .080)]); r = .0016 * np.exp(-((np.abs(L.v) - .0) / .0035) ** 2); return cham(np.abs(u - .003) - .0042 - r, o, .003)
def shin_guard(p):
    """A thick plate with a keel, two bands across it where the thongs go round, open behind."""
    q = left(p); S = np.minimum(shank(p) - .006, leg(p) - .0055); L = Limb(q, KNEE, ANK, FRONT); s = L.s; w = curve(s, [(0, .050), (.06, .062), (.13, .066), (.22, .056), (.30, .046), (.352, .050)])[:, 0]; x = np.abs(L.a) * .056; o = np.maximum(x - w, np.maximum(.030 + .10 * x - s, s - .338 - .030 * np.exp(-(x / .022) ** 2))); keel = .0125 * np.maximum(0, 1 - x / .020) ** 1.3 * sst(.365, .30, s); g = .0034 * np.exp(-((x - .034) / .0022) ** 2) + .0030 * np.exp(-((o + .0085) / .0020) ** 2); b = sum(np.exp(-(np.maximum(np.abs(s - c + .18 * x) - .0055, 0) / .0014) ** 2) for c in (.140, .275)) * .0036
    return np.maximum(cham(S - .0125 - keel - b + g, np.maximum(o, -(q[:, 2] - mix(KNEE[2], ANK[2], np.clip(L.t, 0, 1)) + .022)), .005), -(S + .006))
def knee_plate(p):
    q = left(p); S = leg(p) - .0055; x = q[:, 0] - KNEE[0]; y = q[:, 1] - KNEE[1]; o = poly(np.abs(x), y, [(-.01, .100), (.013, .070), (.037, .046), (.045, .012), (.033, -.024), (.013, -.044), (-.01, -.052)]); o = np.maximum(o, KNEE[2] - .002 - q[:, 2]); k = .009 * np.maximum(0, 1 - np.abs(x) / .036) * sst(.10, .0, np.abs(y)) + .0; dome = .004 * np.maximum(0, 1 - (np.hypot(x, y) / .055) ** 2); return np.maximum(cham(S - .0110 - k - dome + .0035 * np.exp(-((o + .0085) / .002) ** 2), o, .005), -(S + .0045))
def boot(p):
    """Split toe, a high instep, a sole that stands out a little all round; the leg wrapped to below the knee, with two thongs that hold the shin plate."""
    q = left(p); x, y, z = q.T; c = ANK; tx = x - c[0] - .10 * np.maximum(z, 0); g = np.column_stack([tx, y, z]); d = ell(g, (.0, .050, -.031), (.0365, .058, .045)); d = smin(d, cone(g, A(0, .122, .002), A(.001, .052, .092), .0375, .0345), .032); d = smin(d, ell(g, (.004, .034, .104), (.0485, .034, .074)), .025); d = smin(d, ell(g, (.002, .020, .036), (.0385, .024, .078)), .016)          # the sole lies flat from heel to toe: with an arch it had the heel of a riding boot
    big = ell(g, (-.0225, .0235, .163), (.0188, .0250, .047)); rest = ell(g, (.0195, .0205, .150), (.0280, .0215, .045)); t = smin(d, big, .012); t = smin(t, smin(d, rest, .012), .0035); cut = np.maximum(np.abs(tx + .0035 - .02 * (z - .165)) - .0022, .124 - z); t = smax(t, -cut, .004)
    t = smin(t, shank(p) - .0060, .024); L = Limb(q, KNEE, ANK, FRONT); top = y - (.452 + .020 * np.sin(np.arctan2(z - .03, x - .19))); t = t - wraps(p) * sst(.100, .118, y) * (1 - sst(-.024, -.016, top)); t = t - .0042 * sst(-.0195, -.0165, top) - .0050 * (1 - sst(.0062, .0085, thong(L)))
    st = np.exp(-(np.maximum(np.abs(.70 * (y - .066) - .72 * (z - .042)) - .0095, 0) / .0012) ** 2) * sst(.02, .03, y); t = t - .0036 * st; sole = np.maximum(t - .0048, y - .0155); welt = .0022 * np.exp(-((y - .030) / .0030) ** 2) * (y < .05); t = np.minimum(t - welt, sole); return np.maximum(smax(t, -y, .003), top)
def thong(L): return np.min([np.abs(L.s - c + .18 * np.abs(L.a) * .056) for c in (.140, .275)], 0)
def wraps(p):
    """Bands of cloth round the leg, a finger and a half wide, each over the edge of the last."""
    q = left(p); L = Limb(q, KNEE, ANK, FRONT); f = ((L.s + .029 * L.a / (2 * np.pi) + .0045 * np.sin(2 * L.a + 1) + .003 * np.sin(5 * L.a + 40 * L.s)) / .029) % 1; return .0056 * f ** .7 * (1 - sst(.86, 1, f)) + .0008 * noise(p, 60, 41, 2)
def bands(p): q = left(p); L = Limb(q, SHO, ELB, OUT); return .0018 * np.abs(np.sin(np.pi * ((L.s + .006 * L.a + .004 * np.sin(2 * L.a)) / .0190))) ** .4
WRAP = .118
def arm_skin(p): q = left(p); L = Limb(q, SHO, ELB, OUT); d = arm(p); on = sst(WRAP - .001, WRAP + .001, L.s - .010 * np.cos(L.a)); M = Limb(q, ELB, WRI, DORSAL); return np.maximum(np.maximum(d - on * (.0022 + bands(p)), M.s - .066), .132 - q[:, 0])
def band_red(p): q = left(p); L = Limb(q, SHO, ELB, OUT); d = arm(p); return np.maximum(smax(d - .0075, np.abs(L.s - WRAP + .002 - .010 * np.cos(L.a)) - .0085, .003), -(d + .002))
def thigh_strap(p):
    q = p * A(-1, 1, 1); d = leg(p) - .006; L = Limb(q, HIP, KNEE, FRONT); return np.maximum(np.maximum(smax(d - .0052, np.abs(L.s - .260 + .012 * np.cos(L.a)) - .013, .003), -(d + .003)), .02 - q[:, 0])
def thigh_case(p):
    q = p * A(-1, 1, 1); d = leg(p) - .006; L = Limb(q, HIP, KNEE, A(1, 0, .25)); o = poly(np.abs(L.v), L.s, [(-.01, .195), (.026, .197), (.029, .210), (.026, .307), (.016, .321), (-.01, .325)]); g = .003 * np.exp(-(L.v / .0022) ** 2) + .0035 * np.exp(-((L.s - .221) / .0016) ** 2); return np.maximum(np.maximum(cham(d - .0230 + g, o, .006), -(d + .001)), .1 - q[:, 0])
def thigh_knives(p):
    q = p * A(-1, 1, 1); L = Limb(q, HIP, KNEE, A(1, 0, .25)); d = np.full(len(p), 9., np.float32); r0 = .090
    for v in (-.0135, .0135): u = L.u - r0; r = np.hypot(u, L.v - v); d = np.minimum(d, np.maximum(r - .0048 - .0012 * np.sin(L.s * 900), np.abs(L.s - .175) - .030)); ring = np.hypot(np.hypot(L.s - .137, L.v - v) - .0085, u) - .0030; d = np.minimum(d, ring)
    return d

# ---- the head
BLADES = [dict(y=[(0, 1.6865), (.20, 1.6905), (.55, 1.6990), (.95, 1.7085), (1.5, 1.7205), (2.1, 1.7400), (2.6, 1.7520)], w=[(0, .0125), (.35, .0125), (.9, .0120), (1.5, .0105), (2.18, .0002), (2.6, .0002)], t=.0135, out=.0120),
          dict(y=[(0, 1.7080), (.20, 1.7135), (.55, 1.7240), (.95, 1.7345), (1.5, 1.7475), (2.1, 1.7640), (2.6, 1.7750)], w=[(0, .0140), (.35, .0140), (.9, .0135), (1.6, .0110), (2.34, .0002), (2.6, .0002)], t=.0100, out=.0100),
          dict(y=[(0, 1.7330), (.20, 1.7370), (.55, 1.7480), (.95, 1.7600), (1.5, 1.7720), (2.1, 1.7860), (2.6, 1.7950)], w=[(0, .0150), (.35, .0145), (.9, .0120), (1.3, .0080), (1.72, .0002), (2.6, .0002)], t=.0065, out=.0030)]
ENDS = (2.18, 2.34, 1.72)          # how far back each feather runs, in radians from the brow: the uppermost ends on the side of the head, behind its point there was a dark gap
def blade(n):
    """One feather of the brow: from the middle of the forehead back over the temple; its point stands free behind the head."""
    B = BLADES[n]
    def f(p):
        q = left(p); S = skull(p) - .0035; x, y, z = q.T; a = np.arctan2(x, z + .022); m, w = curve(a, B['y'])[:, 0], curve(a, B['w'])[:, 0]; v = y - m + .10 * x * 0; w = np.maximum(w, .0021); o = (np.abs(v) - w) * .95; lift = B['out'] * sst(1.15, 2.45, a) ** 1.3; u = S - lift; th = B['t'] * (1 - .40 * sst(1.2, 2.3, a)); k = .0052 * np.maximum(0, 1 - np.abs(v + .25 * w) / np.maximum(w, .002) * .95) - .0030 + .0065 * np.exp(-(x / .009) ** 2) * (n == 0)
        return np.maximum(np.maximum(np.maximum(u - th - k, o), -(u - th + .0060 + .010 * sst(1.3, .9, a))), (a - ENDS[n] + 12 * np.abs(v)) * .08)
    return f
def crest(p):
    """What the feathers grow out of: a keel from between the brows over the crown, low, in five links, to a point at the back of the head."""
    S = skull(p) - .0035; y, z = p[:, 1], p[:, 2]; a = np.arctan2(y - 1.690, z + .022); h = curve(a, [(.05, .0165), (.30, .0190), (.62, .0165), (1.2, .0120), (2.0, .0110), (2.55, .0100), (2.75, .0040)])[:, 0]; f = (np.clip(a - .62, 0, 9) / .40) % 1; h = h + .0040 * f * (a > .62) * (1 - sst(.9, 1, f)); wide = curve(a, [(-.1, .004), (.12, .0115), (.42, .0160), (.70, .0085), (1.4, .0080), (2.4, .0070), (2.85, .0008)])[:, 0]; x = np.abs(p[:, 0]); return np.maximum(np.maximum(cham(S - h + .55 * x, x - wide, .003), -(S + .003)), np.maximum((-.03 - a) * .1, (a - 2.80) * .1))
def knot(p):
    """The hood is tied behind, and its two short ends stand off."""
    k = p - A(0, 1.690, -.130); d = ell(k, (0, 0, 0), (.024, .017, .016)) - .0022 * np.sin(k[:, 0] * 300 + k[:, 1] * 260)
    for s, l, r in ((1, .125, -14), (-1, .100, 20)):
        t = np.clip(-k[:, 1] / l, 0, 1.2); x = k[:, 0] - s * (.010 + .022 * t); z = k[:, 2] + .012 + .040 * t - .030 * t * t - .20 * s * x; w = mix(.009, .017, t); d = smin(d, smax(smax(np.abs(z) - .0034, np.abs(x) - w, .003), np.maximum(k[:, 1], -l - .35 * s * x - k[:, 1]), .003) * .85, .006)
    return d
EYE = A(.0315, 1.6725, .0600)
def face(p):
    """What one sees of him: the ridge of the brows, two lids, the root of the nose, two eyes."""
    q = left(p); x, y, z = q.T; S = skull(p) + .0085; d = S; d = smin(d, ell(q, (.030, 1.6905, .0655), (.032, .0070, .0085), rot(z=9)), .020); d = smin(d, cone(p, A(0, 1.692, .070), A(0, 1.655, .082), .0085, .0095), .012); d = smax(d, -ell(q, (.0320, 1.6735, .0850), (.0210, .0105, .0165)), .010)
    e = EYE; lid = np.linalg.norm(q - e, axis=1) - .0148; v = y - e[1]; u = x - e[0]; up = .0012 * (1 - np.minimum(1, ((u + .002) / .0150) ** 2)) + .0002 + .15 * u; lo = -.0029 * (1 - np.minimum(1, (u / .0150) ** 2)) + .05 * u; op = np.maximum(np.maximum(v - up, lo - v), .055 - z); lid = smax(lid, -op, .0018); d = smin(d, lid, .004); return np.maximum(np.maximum(d, .030 - z), np.maximum(1.642 - y, y - 1.708))
def eyes(p): q = left(p); return np.linalg.norm(q - EYE - A(0, 0, .0006), axis=1) - .0132

# ---- the pieces: how fine they are cut (metres), about how many triangles they keep, whose hand they hang on (ninja.py), and how much of the sheet a square metre gets
PIECES = {
    'hood': (hood, .0026, 1250, 1.7), **{f'blade{n}': (blade(n), .0012, 380, 2.0) for n in range(3)}, 'crest': (crest, .0018, 300, 1.8), 'knot': (knot, .0018, 380, 1.0), 'face': (face, .0011, 900, 3.2), 'eyes': (eyes, .0014, 150, 4.5),
    'scarf': (scarf, .0028, 1150, 1.1), 'tail0': (tail(0), .0022, 420, .9), 'tail1': (tail(1), .0022, 340, .9),
    'cuirass': (cuirass, .0032, 2100, 1.15), 'chest_plate': (chest_plate, .0024, 1080, 1.35), 'scales': (scales, .0020, 600, 1.3), 'back_plate': (back_plate, .0024, 640, 1.0), 'strap': (strap, .0026, 620, 1.0), 'buckle': (buckle, .0016, 260, 1.3), 'girdle': (girdle, .0026, 560, 1.0), 'clasp': (clasp, .0018, 300, 1.5),
    'arm_skin': (arm_skin, .0032, 1250, 1.1), 'band_red': (band_red, .0022, 220, .9),
    **{f'shoulderL{n}': (shoulder(1, n), .0022, (520, 340, 280, 240)[n], 1.2) for n in range(4)}, **{f'shoulderR{n}': (shoulder(-1, n), .0022, (480, 320)[n], 1.2) for n in range(2)},
    'bracer': (bracer, .0022, 1650, 1.35), 'hand_plate': (hand_plate, .0018, 340, 1.2),
    'trousers': (trousers, .0040, 2900, 1.0), **{f'side{s}{n}': (side_plates(k, n), .0024, 210, 1.1) for s, k in (('L', 1), ('R', -1)) for n in range(3)},
    **{f'panel{s}{e}': (panel(k, e == 'F'), .0024, 230, .9) for s, k in (('L', 1), ('R', -1)) for e in 'FB'}, 'thigh_strap': (thigh_strap, .0024, 160, .8), 'thigh_case': (thigh_case, .0020, 200, 1.0), 'thigh_knives': (thigh_knives, .0014, 330, 1.0),
    'shin_guard': (shin_guard, .0022, 1000, 1.25), 'knee_plate': (knee_plate, .0020, 460, 1.4), 'boot': (boot, .0026, 2450, 1.15)}
BOX = {'hood': ((-.11, 1.46, -.15), (.11, 1.83, .13)), 'blade': ((-.13, 1.66, -.19), (.13, 1.85, .14)), 'crest': ((-.03, 1.67, -.17), (.03, 1.84, .14)), 'knot': ((-.07, 1.53, -.21), (.07, 1.73, -.09)), 'face': ((-.09, 1.64, .025), (.09, 1.715, .12)), 'eyes': ((-.05, 1.655, .04), (.05, 1.69, .08)), 'scarf': ((-.17, 1.40, -.20), (.17, 1.63, .15)),
    'tail': ((-.06, .66, -.34), (.26, 1.54, -.09)), 'cuirass': ((-.24, 1.0, -.17), (.24, 1.54, .16)), 'chest_plate': ((-.2, 1.24, -.02), (.2, 1.47, .16)), 'scales': ((-.18, 1.19, -.02), (.18, 1.34, .15)), 'back_plate': ((-.2, 1.24, -.18), (.2, 1.47, -.02)), 'strap': ((-.22, 1.03, -.18), (.22, 1.52, .17)), 'buckle': ((-.08, 1.26, .02), (.02, 1.36, .17)), 'girdle': ((-.2, .97, -.15), (.2, 1.09, .14)), 'clasp': ((-.08, .97, .02), (.08, 1.08, .15)),
    'arm_skin': ((-.36, 1.10, -.13), (.36, 1.49, .06)), 'band_red': ((-.33, 1.23, -.12), (.33, 1.34, .05)), 'shoulder': ((-.31, 1.20, -.15), (.31, 1.53, .09)), 'bracer': ((-.46, .96, -.12), (.46, 1.25, .08)), 'hand_plate': ((-.52, .87, -.06), (.52, 1.02, .08)), 'trousers': ((-.28, .34, -.17), (.28, 1.08, .17)), 'side': ((-.30, .78, -.15), (.30, 1.04, .13)), 'panel': ((-.16, .66, -.20), (.16, 1.05, .18)), 'thigh': ((-.30, .56, -.10), (-.05, .82, .13)),
    'shin_guard': ((-.30, .14, -.08), (.30, .53, .16)), 'knee_plate': ((-.26, .46, .03), (.26, .65, .16)), 'boot': ((-.32, -.01, -.12), (.32, .50, .23))}
import re
def box(n): return BOX.get(n) or BOX[next(k for k in sorted(BOX, key=len, reverse=True) if n.startswith(k))]

def ribbon(n):
    """A feather of the brow as a mesh of its own: rings along it, four points outside, two within, and one at either end."""
    f, B = blade(n), BLADES[n]; end = ENDS[n]; half = np.array([h for h in (0, .09, .24, .45, .70, .98, 1.26, 1.52, 1.76, 1.96, 2.10) if h < end - .15] + [end - .10, end - .05]); a = np.concatenate([-half[:0:-1], half]); r = np.linspace(.06, .15, 600, dtype=np.float32); R = []
    for x in a:
        y0, w = (float(curve(np.array([abs(x)], np.float32), B[k])[0, 0]) for k in 'yw'); w = max(w, .0021)
        for i, v in enumerate((-.94, -.25, .30, .94, .90, -.90)):
            y = y0 + v * w; d = f(np.column_stack([r * np.sin(x), np.full(600, y), r * np.cos(x) - .022]).astype(np.float32)); k = np.flatnonzero(d < 0); q = r[k[-1 if i < 4 else 0]] if len(k) else (R[-1][3] - (1.6 * (y - R[-1][1]) if i == 2 else 0)) if R else .09; q = max(q, R[-1 if i == 4 else -5][3] - .0032 - .02 * float(1 - sst(1.3, 1.9, abs(x)))) if i > 3 else q; R.append((q * np.sin(x), y, q * np.cos(x) - .022, q))
    m = len(a); V = np.array(R)[:, :3]; F = []
    for i in range(m - 1):
        for j in range(6): p, q, u, v = i * 6 + j, i * 6 + (j + 1) % 6, i * 6 + 6 + (j + 1) % 6, i * 6 + 6 + j; F += [(p, v, u), (p, u, q)]
    for i, x in ((0, -end), (m - 1, end)):
        y0 = float(curve(np.array([end], np.float32), B['y'])[0, 0]) + .001; q = np.array(R)[i * 6:i * 6 + 6, 3].mean() + .001; V = np.vstack([V, (q * np.sin(x), y0, q * np.cos(x) - .022)]); t = len(V) - 1
        for j in range(6): p, q = i * 6 + j, i * 6 + (j + 1) % 6; F.append((p, q, t) if i else (q, p, t))
    V, F = V.astype(np.float32), np.array(F); n_ = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); c = V[F].mean(1) - V.mean(0); vol = (V[F[:, 0]] * n_).sum(); return V, (F if vol > 0 else F[:, ::-1])
