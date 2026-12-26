"""The Forge, part 4: anatomy and dress. Builders that return SDF trees, shared by the hero and the temple's dead."""
import math
import numpy as np
from .sdf import *

A = lambda *p: np.array(p, float)
lerp = lambda a, b, t: np.asarray(a, float) * (1 - t) + np.asarray(b, float) * t
unit = lambda v: np.asarray(v, float) / (np.linalg.norm(v) + 1e-12)
FLIP = np.diag([-1.0, 1.0, 1.0])


def flip(node): return at(node, (0, 0, 0), FLIP)
def fx(p): return (-p[0], p[1], p[2])


def frame(d, front):
    """Axes (side, along, front) for a limb pointing along d."""
    d = unit(d); f = np.asarray(front, float); f = unit(f - d * (f @ d)); return np.cross(d, f), d, f


# ---------------------------------------------------------------- limbs

def upper_arm(s, e, r, m, lean=.5, front=(0, 0, 1), k=.03):
    s, e = A(*s), A(*e); sd, d, f = frame(e - s, front); L = np.linalg.norm(e - s); q = 1 - lean
    return union(
        tube([s, lerp(s, e, .3), lerp(s, e, .7), e], [r * (1.05 - .25 * lean), r * (.92 - .34 * lean), r * (.8 - .3 * lean), r * (.72 - .1 * lean)], m, k=.02),
        ell(s + d * r * .35, (r * (1.18 - .25 * lean), r * (1.45 - .2 * lean), r * (1.2 - .25 * lean)), aim(d), m),
        fcone(lerp(s, e, .32) + f * r * .30, lerp(s, e, .72) + f * r * .30, r * (.62 - .3 * lean), r * (.42 - .16 * lean), f, .9, m),
        fcone(lerp(s, e, .25) - f * r * .34, lerp(s, e, .66) - f * r * .26, r * (.6 - .28 * lean), r * (.34 - .1 * lean), f, .8, m),
        ell(e - f * r * .28, r * (.44 + .06 * lean), None, m), k=k)


def forearm(e, w, r, m, lean=.5, front=(0, 0, 1), k=.025):
    e, w = A(*e), A(*w); sd, d, f = frame(w - e, front)
    return union(
        tube([e, lerp(e, w, .28), lerp(e, w, .7), w], [r * (.78 - .08 * lean), r * (.92 - .32 * lean), r * (.62 - .16 * lean), r * (.5 - .04 * lean)], m, k=.02),
        fcone(lerp(e, w, .06) + sd * r * .22, lerp(e, w, .5) + sd * r * .1, r * (.6 - .28 * lean), r * (.3 - .08 * lean), sd, .9, m),
        fcone(lerp(e, w, .06) - sd * r * .24, lerp(e, w, .46) - sd * r * .1, r * (.52 - .24 * lean), r * (.26 - .06 * lean), sd, .9, m),
        ell(w - f * r * .1 + sd * r * .22, r * .3, None, m), k=k)


def thigh(h, kn, r, m, lean=.5, front=(0, 0, 1), k=.035):
    h, kn = A(*h), A(*kn); sd, d, f = frame(kn - h, front)
    return union(
        tube([h, lerp(h, kn, .35), lerp(h, kn, .75), kn], [r * (1.1 - .3 * lean), r * (1.0 - .36 * lean), r * (.72 - .22 * lean), r * (.62 - .06 * lean)], m, k=.02),
        fcone(lerp(h, kn, .15) + f * r * .25, lerp(h, kn, .72) + f * r * .22, r * (.75 - .34 * lean), r * (.46 - .16 * lean), f, .85, m),
        fcone(lerp(h, kn, .2) - f * r * .3, lerp(h, kn, .75) - f * r * .16, r * (.66 - .32 * lean), r * (.36 - .12 * lean), f, .85, m),
        ell(kn + f * r * .26, (r * .42, r * .5, r * .36), aim(d), m), k=k)


def shin(kn, an, r, m, lean=.5, front=(0, 0, 1), k=.025):
    kn, an = A(*kn), A(*an); sd, d, f = frame(an - kn, front)
    return union(
        tube([kn, lerp(kn, an, .3), lerp(kn, an, .75), an], [r * .6, r * (.62 - .16 * lean), r * (.44 - .08 * lean), r * .42], m, k=.02),
        fcone(lerp(kn, an, .12) - f * r * .26, lerp(kn, an, .52) - f * r * .16, r * (.62 - .34 * lean), r * (.28 - .08 * lean), f, .9, m),
        cone(lerp(kn, an, .08) + f * r * .26, lerp(kn, an, .85) + f * r * .16, r * .2, r * .12, m),
        ell(an + sd * r * .3, r * .24, None, m), ell(an - sd * r * .3, r * .24, None, m), k=k)


def hand(w, d, palm, size=.1, curl=.25, spread=1.0, m=0, claw=None, claw_len=.5, thumb=1, k=.008, fingers=4, long=1.0, jitter=0.0, seed=1):
    """An open or clawed hand. d = towards the fingers, palm = the direction the palm faces, thumb = side (+1/-1 along the frame's side axis)."""
    sd, d, f = frame(d, palm); w = A(*w); s = size; out = []; rs = np.random.RandomState(seed)
    out.append(union(box(w + d * s * .48, (s * .40, s * .46, s * .14), np.column_stack([sd, d, f]), s * .13, m),
                     ell(w + d * s * .3 + sd * thumb * s * .3 + f * s * .08, (s * .2, s * .34, s * .17), np.column_stack([sd, d, f]), m), k=.02))
    curl = [curl] * 5 if np.isscalar(curl) else curl
    for i in range(fingers):
        u = (i / (fingers - 1) - .5) * 2 if fingers > 1 else 0; L = s * (.92 - .16 * abs(u + .15)) * long
        p = w + d * s * (.92 - .07 * u * u) - sd * thumb * u * s * .32; a = -u * thumb * .16 * spread; g = curl[i] * (1 + rs.uniform(-jitter, jitter))
        dd = unit(d * math.cos(a) + sd * math.sin(a)); pts = [p]; c = g * .5
        for sg, l in enumerate((.42, .33, .27)):
            v = dd * math.cos(c) + f * math.sin(c); pts.append(pts[-1] + v * L * l); c += g
        r = s * .105
        out.append(union(*[cone(pts[j], pts[j + 1], r * (1.05 - .14 * j), r * (.92 - .14 * j), m) for j in range(3)], *[ell(pts[j], r * (1.16 - .12 * j), None, m) for j in range(3)], k=.006))
        if claw is not None:
            v = unit(pts[3] - pts[2]); q = unit(v + f * .45); out.append(tube([pts[3] - v * r * .4, pts[3] + v * L * claw_len * .5, pts[3] + v * L * claw_len * .5 + q * L * claw_len * .5], [r * .72, r * .5, r * .08], claw))
    if thumb:
        p = w + d * s * .28 + sd * thumb * s * .36 + f * s * .06; v = unit(sd * thumb * .75 + d * .7 + f * .35); q = unit(d * .9 + sd * thumb * .15 + f * (.3 + curl[4]))
        out.append(tube([p, p + v * s * .34, p + v * s * .34 + q * s * .34], [s * .13, s * .115, s * .085], m, k=.006))
        if claw is not None: t = p + v * s * .34 + q * s * .34; out.append(cone(t, t + unit(q + f * .4) * s * claw_len * .6, s * .075, s * .008, claw))
    return union(*out, k=k)


def fist(w, d, palm, size=.1, m=0, thumb=1, grip=.02):
    """A closed hand round a grip that runs along the frame's side axis."""
    sd, d, f = frame(d, palm); w = A(*w); s = size; R = np.column_stack([sd, d, f]); out = [box(w + d * s * .42 - f * s * .10, (s * .44, s * .46, s * .17), R, s * .14, m)]
    c = w + d * s * .56 + f * s * .26; ro = grip + s * .16
    for i in range(4):
        u = (i - 1.5) * s * .215 * -thumb
        pts = [c + sd * u + d * math.cos(a) * ro * 1.12 + f * math.sin(a) * ro for a in np.radians([128, 88, 45, 0, -48, -92][::-1] if False else [20, 62, 105, 150, 195])]
        pts = [w + d * s * .80 + sd * u - f * s * .06] + [c + sd * u + (d * math.sin(a) + f * -math.cos(a)) * ro for a in np.radians([75, 120, 165, 215, 255])]
        out.append(tube(pts, [s * .125, s * .125, s * .12, s * .115, s * .10, s * .085], m))
    p = w + d * s * .22 + sd * thumb * s * .42
    out.append(tube([p, c + sd * thumb * s * .44 + d * ro * .5, c + sd * thumb * s * .28 + f * ro * 1.1 + d * ro * .1], [s * .15, s * .13, s * .1], m))
    return union(*out, k=.008), c, sd


def foot(an, d=(0, 0, 1), size=.24, m=0, claw=None, toes=5, lift=0.0, k=.012, long=1.0):
    """Bare foot standing on y = 0."""
    an = A(*an); d = unit(A(d[0], 0, d[2])); sd = np.cross(A(0, 1, 0), d); s = size; g = A(an[0], 0, an[2]); up = A(0, 1, 0)
    out = [ell(g - d * s * .16 + up * s * .13, (s * .15, s * .14, s * .19), aim(d, up, 'z'), m),
           tube([an, g + d * s * .16 + up * s * .23, g + d * s * .42 + up * s * .11], [s * .16, s * .15, s * .13], m, k=.02),
           fcone(g - d * s * .08 + up * s * .09, g + d * s * .44 + up * s * .08, s * .13, s * .19, up, .5, m)]
    for i in range(toes):
        u = (i / max(1, toes - 1) - .5) * 2; L = s * (.26 - .05 * abs(u)) * long; p = g + d * s * (.5 - .05 * u * u) + sd * u * s * .17 + up * s * .08; v = unit(d + sd * u * .22)
        out.append(tube([p, p + v * L * .55 + up * s * .03, p + v * L - up * s * .035], [s * .062, s * .058, s * .042], m))
        if claw is not None: out.append(tube([p + v * L * .92 - up * s * .02, p + v * L * 1.25 + up * s * .0, p + v * L * 1.5 - up * s * .06], [s * .038, s * .028, s * .004], claw))
    return union(*out, k=k)


# ---------------------------------------------------------------- the trunk

def ribs(c, w, h, dp, n, r, m, tilt=18, gap=28, rt=None, squash=(1, .55), sternum=True):
    """A ribcage about centre c: half width w, height h, half depth dp, n pairs of ribs, open `gap` degrees at the front."""
    out = []
    for i in range(n):
        t = i / (n - 1); y = h * (.5 - t); s = math.sin(math.radians(38 + 108 * min(1, t * .92 + .05))) ** .8; a = 180 - gap * (.45 + 1.3 * max(0, t - .45))
        pts = []
        for th in np.radians(np.linspace(180, 180 - a, 9)):
            pts.append((math.sin(th) * w * s, y - (1 - math.cos(math.pi - th)) * .5 * h * tilt / 100 * 1.6, math.cos(th) * dp * s * (1 if math.cos(th) < 0 else 1.05)))
        out.append(mirror(tube(pts, lambda u: r * (1.05 - .35 * u), m)))
    if sternum: out.append(fcone((0, h * .36, dp * .95), (0, -h * .22, dp * 1.02), r * 1.5, r * 1.1, (0, 0, 1), .5, m))
    return at(union(*out, k=r * .6), c, rt)


def spine(pts, r, m, n=12, spike=1.0, back=(0, 0, -1), join=.3):
    """Vertebrae along a polyline, each with a spur pointing `back` (a vector, or a function of 0..1)."""
    P = np.array(pts, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s /= s[-1]; out = []
    for i in range(n):
        t = (i + .5) / n; p = A(*[np.interp(t, s, P[:, j]) for j in range(3)]); q = A(*[np.interp(min(1, t + .03), s, P[:, j]) for j in range(3)]) - A(*[np.interp(max(0, t - .03), s, P[:, j]) for j in range(3)])
        b = unit(back(t) if callable(back) else back); g = .75 + .5 * math.sin(math.pi * min(1, t * 1.1)); d = unit(q); sd = np.cross(d, b)
        out.append(union(ell(p, (r * g, r * .72 * g, r * g), aim(d), m), cone(p + b * r * .5, p + b * r * (1.3 + spike) * g - d * r * .4, r * .42 * g, r * .14, m),
                         cone(p + sd * r * .6, p + sd * r * 1.7 * g, r * .32, r * .16, m), cone(p - sd * r * .6, p - sd * r * 1.7 * g, r * .32, r * .16, m), k=r * .35))
    return union(*out, k=r * join)


def torso(hip, chest, w, m, lean=.5, dp=.62, belly=0.0, k=.05, hipw=.8):
    """Pelvis, waist, chest as one trunk. hip/chest are points; w = half shoulder width."""
    hip, chest = A(*hip), A(*chest); d = unit(chest - hip); f = unit(A(0, 0, 1) - d * d[2]); sd = A(1, 0, 0); R = np.column_stack([sd, d, f])
    L = np.linalg.norm(chest - hip); mid = lerp(hip, chest, .42)
    return union(
        ell(hip, (w * hipw * .82, w * .46, w * dp * .78), R, m),
        ell(mid + f * w * (.02 + belly * .28), (w * (.62 - .16 * lean + belly * .22), L * .36, w * (dp * (.72 - .22 * lean) + belly * .34)), R, m),
        ell(chest - d * w * .12, (w * .86, w * .74, w * dp * .98), R, m),
        ell(chest + d * w * .32, (w * .92, w * .34, w * dp * .62), R, m),
        ell(chest + f * w * dp * .52 + sd * w * .36 + d * w * .02, (w * .42, w * .34, w * .24), R, m) if lean < .6 else None,
        ell(chest + f * w * dp * .52 - sd * w * .36 + d * w * .02, (w * .42, w * .34, w * .24), R, m) if lean < .6 else None, k=k)


# ---------------------------------------------------------------- heads (local: origin at the skull's centre, face +Z, about .24 tall at s = 1)

def head(m, eye=None, hole=None, teeth=None, gaunt=.5, jaw=0.0, nose=1.0, ears=True, lips=True, brow=.5, socket=1.0, cheek=.5, tongue=None, eyes='open'):
    """A human head. jaw = opening in degrees; hole = the dark material inside mouth and sockets; eyes: open | sunk | shut | none."""
    hole = m if hole is None else hole; teeth = m if teeth is None else teeth
    ja = math.radians(jaw); piv = A(0, -.025, -.012)

    def J(p):
        p = A(*p) - piv; c, s = math.cos(ja), math.sin(ja); return tuple(piv + A(p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c))
    cr = union(ell((0, .035, -.022), (.078, .088, .100), None, m), ell((0, .022, .034), (.066, .074, .060), None, m), k=.03)
    face = union(cr, mirror(ell((.040, -.018, .062), (.026, .020, .026), None, m)),                                   # cheekbones
                 mirror(ell((.028, .034 + .004 * brow, .086), (.030, .010 + .006 * brow, .016), (0, 0, -8), m)),       # brow
                 ell((0, -.046, .064), (.032, .030, .034), None, m), k=.018)                                            # upper jaw
    jw = union(mirror(cone(J((.056, -.030, .006)), J((.046, -.078, .024)), .017 - .005 * gaunt, .015, m)), mirror(cone(J((.046, -.078, .024)), J((.012, -.098, .078)), .015, .016, m)),
               ell(J((0, -.096, .080)), (.022, .017, .017), None, m), fcone(J((0, -.070, .030)), J((0, -.084, .066)), .040 - .01 * gaunt, .026, (0, 1, 0), .55, m), k=.016)
    f = union(face, jw, mirror(tube([(.058, -.004, .040), lerp((.056, -.045, .036), J((.050, -.060, .036)), .5), J((.040, -.080, .052))], [.020 - .008 * gaunt, .018 - .012 * gaunt, .014], m)), k=.022)
    if nose > 0: f = union(f, tube([(0, .030, .092), (0, .002, .104 + .012 * nose), (0, -.020, .108 + .014 * nose)], [.007, .009, .012], m, k=.006), mirror(ell((.012, -.023, .100 + .004 * nose), (.009, .008, .011), None, m)), k=.010)
    cv = [mirror(ell((.031, .012, .096), (.0215 * socket, .0165 * socket, .026 if eyes != 'open' else .016), None, hole if eyes in ('sunk', 'none') else m))]
    if gaunt > .2: cv.append(mirror(ell((.074, -.052, .046), (.020, .030 * gaunt + .008, .034), (0, 0, 14), m)))
    cv.append(mirror(ell((.086, .020, .040), (.012 + .008 * gaunt, .034, .030), None, m)))                               # temples
    if nose == 0: cv.append(ell((0, -.008, .104), (.011, .017, .020), None, hole))
    f = sub(f, *cv, k=.012, m=-1)
    if eyes in ('sunk', 'none'): f = paint(f, mirror(ell((.031, .011, .096), (.0165 * socket, .0125 * socket, .034), None, 0)), hole)
    if jaw > 4:                                                                                                         # an open mouth
        a = A(0, -.058, .094); b = A(*J((0, -.076, .088))); mid = lerp(a, b, .5); hh = np.linalg.norm(b - a) * .5
        f = sub(f, ell(mid + A(0, 0, -.012), (.030, hh + .003, .062), aim(b - a), hole), k=.006, m=hole)
        tp = [cone((x, -.052 - .001 * abs(x) * 100, .098 - x * x * 14), (x * .96, -.066, .097 - x * x * 14), .0046, .0030, teeth) for x in np.linspace(-.026, .026, 8)]
        bt = [cone(J((x, -.080, .096 - x * x * 16)), J((x * .96, -.068, .095 - x * x * 16)), .0044, .0028, teeth) for x in np.linspace(-.022, .022, 7)]
        f = union(f, *tp, *bt)
    elif lips: f = union(f, fcone((-.020, -.054, .096), (.020, -.054, .096), .0075, .0075, (0, 0, 1), .9, m), fcone((-.016, -.066, .094), (.016, -.066, .094), .008, .008, (0, 0, 1), .9, m), k=.006); f = sub(f, box((0, -.0600, .104), (.026, .0012, .02), None, .001, hole), k=.003, m=-1)
    if tongue is not None: f = union(f, ell(J((0, -.074, .070)), (.016, .009, .034), None, tongue))
    if eyes == 'open' and eye is not None:
        lid = sub(ell((.031, .0100, .0820), (.0180, .0158, .0170), None, m), ell((.0312, .0086, .104), (.0142, .0050, .030), (0, 0, -6), m), k=.0015)       # an almond slit in the lids
        f = union(f, mirror(lid), mirror(tube([(.0155, .0110, .0965), (.030, .0172, .1000), (.0465, .0120, .0905)], .0032, m)), k=.005)
        f = union(f, mirror(ell((.031, .0095, .0820), .0150, None, eye)))
    elif eyes == 'shut': f = union(f, mirror(ell((.031, .010, .083), .0165, None, m)), mirror(tube([(.014, .006, .095), (.031, .000, .1005), (.047, .006, .089)], .0030, m)), k=.004)
    if ears: f = union(f, mirror(sub(ell((.079, .004, -.004), (.010, .030, .019), (0, 18, -8), m), ell((.090, .006, .002), (.008, .018, .010), None, m), k=.006)), k=.008)
    return f


def skull(m, hole, jaw=0.0, teeth=True, horn=None):
    return head(m, hole=hole, teeth=m if teeth else None, gaunt=1.0, jaw=max(jaw, 6), nose=0, ears=False, lips=False, brow=.8, socket=1.25, eyes='sunk')


# ---------------------------------------------------------------- dress and dead things

def rag(nu, nv, top, drop, flare=0.0, wave=.02, waves=4, seed=0, curve=0.0, twistz=0.0, lean=(0, 0, 0)):
    """A hanging cloth. top(u) -> point on the band; drop = length; flare widens it from the top's middle."""
    rs = np.random.RandomState(seed); ph = rs.uniform(0, 6.28, 6); g = np.zeros((nu, nv, 3)); c = np.mean([top(u) for u in np.linspace(0, 1, 9)], 0)
    for i, u in enumerate(np.linspace(0, 1, nu)):
        p = np.array(top(u), float); o = p - c; o[1] = 0; q = np.array(top(min(1, u + .02)), float) - np.array(top(max(0, u - .02)), float); nrm = unit(np.cross(q, (0, 1, 0)))
        for j, v in enumerate(np.linspace(0, 1, nv)):
            f = math.sin(u * waves * 6.283 + ph[0] + v * 1.2 + .8 * math.sin(v * 3 + ph[2])); f = math.copysign(abs(f) ** .7, f)     # folds: rounded crests, tight valleys
            w = wave * v ** .8 * (f + .5 * math.sin(u * waves * 13 + ph[1] + v * 2.1) * v + .35 * math.sin(v * 7 + ph[3] + u * 5))
            g[i, j] = p + A(0, -drop * v, 0) + o * flare * v + nrm * (w + curve * v * v) + A(*lean) * v
    return g


def drape(nu, nv, c, r, a0, a1, drop, start=.18, over=.42, wave=.02, waves=4, seed=0, flare=.15, lean=(0, 0, 0)):
    """A veil or hood: it lies over an ellipsoid (the head), then falls. c centre, r radii, a0..a1 degrees round from the front."""
    rs = np.random.RandomState(seed); ph = rs.uniform(0, 6.28, 6); g = np.zeros((nu, nv, 3)); c = A(*c)
    for i, u in enumerate(np.linspace(0, 1, nu)):
        a = math.radians(a0 + (a1 - a0) * u); d = A(math.sin(a), 0, math.cos(a))
        for j, v in enumerate(np.linspace(0, 1, nv)):
            t = min(1, v / over); q = math.pi / 2 * (start + (1.04 - start) * t); w = max(0, (v - over * .6) / (1 - over * .6)); f = math.sin(u * waves * 6.283 + ph[0] + v * 1.5); f = math.copysign(abs(f) ** .7, f)
            rad = math.sin(q) * (1 + flare * w) + (wave / r[0]) * w ** .7 * (f + .5 * math.sin(u * waves * 13 + ph[1]) * w); down = max(0, (v - over) / (1 - over)) * drop * (1 + .10 * math.sin(u * 9 + ph[2]))
            g[i, j] = c + A(d[0] * r[0] * rad, math.cos(q) * r[1] - down, d[2] * r[2] * rad) + A(*lean) * w
    return g


def chain_w(names):
    """Weights for a cloth that hangs down a chain of bones."""
    n = len(names)

    def f(u, v):
        t = v * (n - 1); i = min(int(t), n - 2); q = t - i; q = q * q * (3 - 2 * q); return {names[i]: 1 - q, names[i + 1]: q} if n > 1 else {names[0]: 1}
    return f


def candle(p, h, r, m, wick, lean=(0, 0)):
    p = A(*p); q = p + A(lean[0], h, lean[1]); return union(tube([p, q], [r * 1.1, r * .92], m), ell(q, (r * 1.02, r * .4, r * 1.02), None, m), cone(q, q + A(0, r * .9, 0), r * .12, r * .1, wick), k=.004), tuple(q + A(0, r * 1.2, 0))


def drips(p0, p1, n, L, r, m, seed=0, normal=(0, 0, 1)):
    """Wax or gore running down from a line."""
    rs = np.random.RandomState(seed); out = []
    for i in range(n):
        p = lerp(p0, p1, (i + rs.uniform(.2, .8)) / n); l = L * rs.uniform(.35, 1); q = r * rs.uniform(.6, 1.2)
        out.append(union(cone(p, p - A(0, l, 0), q, q * .55, m), ell(p - A(0, l, 0), (q * .85, q * 1.3, q * .85), None, m), k=.006))
    return union(*out, k=.01)


def bell(p, h, r, m, dark_m, rt=None):
    prof = [(0, h), (r * .30, h * .99), (r * .52, h * .90), (r * .60, h * .70), (r * .68, h * .40), (r * .84, h * .15), (r * 1.0, 0), (r * .93, 0), (r * .72, h * .16), (r * .56, h * .42), (r * .46, h * .72), (0, h * .84)]
    return at(union(lathe((0, 0, 0), prof, None, .0015, m), torus((0, h * .17, 0), r * .83, r * .035, None, 180, 1, m), torus((0, h * .78, 0), r * .56, r * .03, None, 180, 1, m), torus((0, h * 1.12, 0), r * .16, r * .055, (90, 0, 0), 180, 1, m),
                    ell((0, h * .02, 0), r * .2, None, dark_m), cone((0, h * .06, 0), (0, h * .8, 0), r * .04, r * .04, dark_m)), p, rt)


def link_chain(pts, r, wire, m, n=None):
    """Real chain links along a polyline."""
    P = np.array(pts, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; L = s[-1]; n = n or max(2, int(L / (r * 2.4))); out = []
    pt = lambda t: A(*[np.interp(t * L, s, P[:, j]) for j in range(3)])
    for i in range(n):
        a, b = pt(i / n), pt((i + 1) / n); d = unit(b - a); R = aim(d, (0.13, .2, 1) if i % 2 else (1, .2, .13), 'z'); out.append(torus((a + b) / 2, r, wire, R @ np.diag([.72, 1, 1.25]) @ np.eye(3) if False else R, 180, 1, m))
    return union(*out)
