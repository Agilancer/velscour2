"""What the temple's dead have in common: a skeleton from landmarks, limbs hung on it, rotten cloth."""
from ..parts import *
from ..forge import Model, bones
from ..mats import *
from .. import mats as M
from ..sdf import noise_points

DEF = dict(hips=(0, .95, 0), spine=(0, 1.06, 0), chest=(0, 1.24, 0), neck=(0, 1.47, 0), head=(0, 1.56, .02), top=(0, 1.78, .05),
           clav=(.05, 1.42, 0), sh=(.19, 1.41, 0), el=(.30, 1.15, -.03), wr=(.38, .92, .05), fin=(.42, .76, .08),
           hip=(.09, .92, 0), kn=(.12, .50, .05), an=(.13, .09, -.02), toe=(.15, .02, .16))


class LM(dict):
    """Landmarks. Left side by default; a key ending in R overrides the right (given in real coordinates, x < 0)."""
    def __init__(self, **k): super().__init__(DEF); self.update(k)
    def g(self, k, side='L'):
        if side == 'R': return A(*self[k + 'R']) if k + 'R' in self else A(-self[k][0], *self[k][1:])
        return A(*self[k])

    def skeleton(self, extra=None, arm=.05, leg=.07, trunk=.14, headr=.10):
        g = lambda k, s='L': tuple(float(v) for v in self.g(k, s))
        o = {'hips': (None, g('hips'), g('spine'), trunk, 'torso'), 'spine': ('hips', g('spine'), 'chest', trunk, 'torso'), 'chest': ('spine', g('chest'), 'neck', trunk * 1.1, 'torso'),
             'neck': ('chest', g('neck'), 'head', headr * .65, 'head'), 'head': ('neck', g('head'), g('top'), headr, 'head')}
        for s in 'LR':
            o['clav' + s] = ('chest', g('clav', s), 'arm' + s, arm, 'torso'); o['arm' + s] = ('clav' + s, g('sh', s), 'fore' + s, arm, 'arm' + s); o['fore' + s] = ('arm' + s, g('el', s), 'hand' + s, arm, 'arm' + s)
            o['hand' + s] = ('fore' + s, g('wr', s), g('fin', s), arm, 'arm' + s); o['thigh' + s] = ('hips', g('hip', s), 'shin' + s, leg, 'leg' + s); o['shin' + s] = ('thigh' + s, g('kn', s), 'foot' + s, leg * .8, 'leg' + s); o['foot' + s] = ('shin' + s, g('an', s), g('toe', s), leg * .8, 'leg' + s)
        o.update(extra or {})
        return bones(o)


def gristle(a, e, w, r, m, lean, bend=1):
    """What shows when the fat is gone: tendons over the joint, a sharp elbow or kneecap, the long bone under the skin."""
    a, e, w = A(*a), A(*e), A(*w); d1, d2 = unit(e - a), unit(w - e); o = unit(d1 - d2 + A(0, 0, -.05 * bend)); sd = unit(np.cross(d1, o)); q = .5 + .5 * lean
    return union(ell(e + o * r * .42, r * .36 * q, None, m), cone(e + o * r * .40, lerp(e, w, .75) + o * r * .22, r * .22, r * .12, m), *[tube([lerp(a, e, .62) + sd * k * r * .42 - o * r * .30, e + sd * k * r * .46 - o * r * .22, lerp(e, w, .3) + sd * k * r * .34 - o * r * .26], r * .13, m) for k in (1, -1)],
                 *[cone(lerp(e, w, .55) + sd * k * r * .16 - o * r * .24, lerp(e, w, 1.0) + sd * k * r * .18 - o * r * .30, r * .10, r * .085, m) for k in (1, -1)])


def arm(m, L, s, skin, r=.048, lean=.8, hand_=.10, claw=None, curl=.5, spread=1.2, claw_len=.7, long=1.15, palm=None, tris=(700, 800), scale=1.0, seed=1, fingers=4, deco=None, k=.03, thumb=True, curl_t=.4):
    """Upper arm + forearm (smooth) and a hand (rigid) on side s."""
    a, e, w, f = L.g('sh', s), L.g('el', s), L.g('wr', s), L.g('fin', s); sg = 1 if s == 'L' else -1; palm = A(-sg, 0, .1) if palm is None else A(*palm)
    n = union(upper_arm(a, e, r, skin, lean), forearm(e, w, r * .92, skin, lean), gristle(a, e, w, r, skin, lean), k=k * .6); n = noise(n, .0052 * min(1, r / .05), 17, 0, seed)
    if deco: n = union(n, deco(a, e, w), k=.012)
    m.solid('arm' + s, n, ['arm' + s, 'fore' + s, 'hand' + s, 'clav' + s], tris[0], .0052, scale, 9)
    sd, d, ff = frame(f - w, palm); th = (1 if sd[2] > 0 else -1) if thumb else 0
    m.solid('hand' + s, hand(w, f - w, palm, hand_, [curl] * 4 + [curl_t], spread, skin, claw, claw_len, th, fingers=fingers, long=long, jitter=.35, seed=seed), 'hand' + s, tris[1], .0036, scale)
    m.point('hand' + s, 'hand' + s, w + d * hand_ * .75 + ff * hand_ * .3)


def leg(m, L, s, skin, r=.07, lean=.8, foot_=.23, claw=None, tris=(700, 520), scale=.9, deco=None, k=.035, long=1.1):
    h, kn, an, t = L.g('hip', s), L.g('kn', s), L.g('an', s), L.g('toe', s)
    n = union(thigh(h, kn, r, skin, lean), shin(kn, an, r * .92, skin, lean), gristle(h, kn, an, r, skin, lean, -1), k=k * .6); n = noise(n, .0060, 14, 0, 2)
    if deco: n = union(n, deco(h, kn, an), k=.012)
    m.solid('leg' + s, n, ['thigh' + s, 'shin' + s, 'foot' + s], tris[0], .006, scale, 9); m.solid('foot' + s, foot(an, t - an, foot_, skin, claw, long=long), 'foot' + s, tris[1], .0046, scale)


def rotten(rname='wool', tone=.5, W=.4, L=.6, tatter=.25, holes=.5, blood=.4, border=None, stripe=None, seed=0, slits=True, blood_top=0.0):
    """Rotten cloth: frayed to threads at the hem, holed, stained. border/stripe = a ramp for woven bands."""
    def f(c):
        x = (c.su - .5) * W; y = c.sv * L; n = c.n(6, seed=seed); fine = c.n(42, seed=seed + 1); weave = np.sin(x * 2300) * np.sin(y * 2300)
        P = np.column_stack([x, y * .20, np.full_like(x, seed * 3.1 + .5)]); Q = np.column_stack([x, y, np.full_like(x, seed * 1.7 + .5)])
        t = tone + n * .22 + fine * .10 + light(c, .30) + weave * .04; col = ramp(rname, t); al = np.ones(len(x)); r = np.full(len(x), .9); h = weave * .0002 + noise_points(P, 1, 26, seed, 3) * .0025
        if border:
            e = np.minimum(c.su, 1 - c.su) * W; b = (e > .010) & (e < .024) | (e > .030) & (e < .034); col = np.where(b[:, None], ramp(border, .5 + n * .3 + fine * .2 + light(c, .2)), col)
        if stripe:
            q = np.abs(x) < .030; k = np.abs(((y / .09) % 1) - .5); cr = (np.abs(x) < .006) & (k < .33) | (np.abs(x) < .018) & (np.abs(k - .12) < .04); col = np.where(q[:, None], ramp(stripe, .5 + n * .3 + light(c, .2)), col); col = np.where(cr[:, None], ramp('gold', .5 + fine * .4), col)
        st = noise_points(P, 0, 9, seed + 4, 4) * 1.5 + noise_points(Q, 0, 26, seed + 6, 3) * .5 + (c.sv - .5) * .4 + blood_top * (.6 - c.sv); k = sst(.42 - blood * .55, .60 - blood * .5, st); col = mix(col, ramp('blood', .34 + fine * .35), k * .9); r = r * (1 - k) + .42 * k
        d = sst(.3, 1.05, c.sv + n * .5) * .6; col = mix(col, ramp('ink', .8 + n * .2) * .9 + .012, d)
        a = noise_points(P, 0, 19, seed + 9, 4) * 1.7; b = noise_points(P, 0, 85, seed + 11, 2) * 1.6; lim = 1 - tatter * np.clip(a + .45, 0, 1.6) - tatter * .30 * np.clip(b, 0, 1); al = np.where(c.sv > lim, 0, al)
        if slits: al = np.where((noise_points(P * [1, .3, 1], 1, 13, seed + 13, 1) > .492 - .02 * holes) & (c.sv > .45), 0, al)
        ho = noise_points(Q, 0, 17, seed + 15, 3) * 1.6; al = np.where((ho > .78 - holes * .35) & (c.sv > .16), 0, al); rim = (ho > .70 - holes * .35) | (c.sv > lim - .05); col = np.where(rim[:, None], col * .55, col)
        return dict(col=col, rough=r, metal=0, alpha=al, height=h)
    return M.Mat(f)


def wrap_top(cx, y, cz, rx, rz, a0, a1, tilt=0.0):
    """A stretch of waistband (degrees from the front, + is the left)."""
    def f(u): a = math.radians(a0 + (a1 - a0) * u); return (cx + math.sin(a) * rx, y - tilt * math.cos(a), cz + math.cos(a) * rz)
    return f


def skirt(m, L, mat, y=None, rx=.15, rz=.12, drop=.45, pieces=((-28, 28), (34, 88), (-88, -34), (120, 240)), flare=.35, seed=0, scale=.8, back=.4, wave=.016, ny=9, tilt=0.0, cz=0.0):
    """A loincloth or robe skirt in panels, each weighted between the pelvis and the leg behind it."""
    y = L['hips'][1] + .02 if y is None else y
    for i, (a0, a1) in enumerate(pieces):
        mid = (a0 + a1) / 2; n = max(7, int(abs(a1 - a0) / 5.5)); g = rag(n, ny, wrap_top(0, y, cz, rx, rz, a0, a1, tilt), drop * (1 + .12 * math.sin(seed + i * 2.3)), flare, wave * 1.7, 1.3 + abs(a1 - a0) / 32, seed + i, lean=(math.sin(math.radians(mid)) * .05, 0, math.cos(math.radians(mid)) * .05))

        def w(u, v, a0=a0, a1=a1):
            a = math.radians(a0 + (a1 - a0) * u); x = math.sin(a) * v; lg = min(1, abs(x) * 1.15) * v ** .5 * .75; return {'hips': 1 - lg, 'thigh' + ('L' if x > 0 else 'R'): lg}
        m.sheet(f'skirt{i}', g, w, mat, .006, scale, back)


def teeth_ring(n, r, L, m, mat_gum=None, jitter=.3, seed=0, inward=.6, rad=.012, curve=.3):
    """Fangs round a circle in the xz plane, pointing inwards and up."""
    rs = np.random.RandomState(seed); out = []
    for i in range(n):
        a = (i + rs.uniform(-.2, .2)) / n * 2 * math.pi; l = L * (1 + rs.uniform(-jitter, jitter)); o = A(math.sin(a), 0, math.cos(a)); p = o * r; q = p - o * l * inward * .5 + A(0, l * .55, 0); e = p - o * l * inward * (1 + curve) + A(0, l * .95, 0)
        out.append(tube([p - A(0, l * .15, 0), p, q, e], [rad, rad * 1.05, rad * .7, rad * .06], m, k=.004))
    return union(*out)
