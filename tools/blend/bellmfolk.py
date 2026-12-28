"""What is sewn onto four of Bellmourn's people, in Blender without a window: scarves that lie on the chest, a goatskin, a new blue hat, what a dog's lead hangs from. Called by tools/borrow/bellmfolk.py, with the needle of tools/blend/storyfolk.py."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from storyfolk import *
TAU = 2 * math.pi
def mantle(T, cols, low=-22, high=50, off=.024, hair=.05, rows=5, n=30, inside='#2a221c', dip=0., wide=.20):
    """A skin laid round the shoulders and closed in front: it lies on whatever is under it, has an inside, and its hair hangs over its own edge. cols: the hide, then two shades of hair."""
    at, g = T.at, T.g; o = at['chest'] * .45 + at['neck'] * .55; under = np.isin(np.arange(len(T.F)), np.flatnonzero((T.V[T.F][:, :, 1].max(1) < at['neck'][1] + .045) & (T.arm[T.F].max(1) < .45))); T.torso, was = on(T.V, T.F[under]), T.torso          # never on the chin
    E = np.radians(np.linspace(high, low, rows + 1)); R = np.full((rows + 1, n), np.nan); D = np.zeros((rows + 1, n, 3))
    for j, e in enumerate(E):
        for i in range(n):
            a = TAU * i / n; e2 = e - math.radians(dip) * max(0, math.cos(a)) * j / rows; d = V3(math.sin(a) * math.cos(e2), math.sin(e2), math.cos(a) * math.cos(e2)); D[j, i] = d; p, _ = T.ray(o, d, .5, True); r = np.linalg.norm(p - o); R[j, i] = r if .03 < r < wide / max(.35, math.hypot(d[0], d[2])) else np.nan
    T.torso = was; top = [at['neck'] + V3(math.sin(TAU * i / n) * .092, .012, .004 + math.cos(TAU * i / n) * .088) - o for i in range(n)]; R[0] = [np.linalg.norm(p) for p in top]; D[0] = [unit(p) for p in top]
    for i in range(n):                                                      # where no ray met anything (the sleeve's hole, the neck): on a straight line from the collar to what is known
        ok = ~np.isnan(R[:, i]); R[:, i] = np.interp(np.arange(rows + 1), np.flatnonzero(ok), R[ok, i]) if ok.sum() > 1 else np.linspace(R[0, i], .19, rows + 1)
    for j in range(1, rows + 1): R[j] = np.minimum(R[j], np.median(R[j]) * 1.35)
    for _ in range(2): R = np.maximum(R, R * .4 + (np.roll(R, 1, 1) + np.roll(R, -1, 1)) * .3)
    P = o + D * (R + off * np.linspace(.8, 1.15, rows + 1)[:, None])[..., None]; P[-1, :, 1] += np.array([g.uniform(-.018, .012) for _ in range(n)]); I_ = o + D * (R + .004)[..., None]; I_[-1, :, 1] = P[-1, :, 1] + .006
    F = grid(None, n, rows); wrap = lambda Q: np.concatenate([np.column_stack([Q[j], np.zeros(n)])[:, :3] for j in range(rows + 1)]); V = wrap(P); F = np.array([f for j in range(rows) for i in range(n) for f in ((j * n + i, (j + 1) * n + i, j * n + (i + 1) % n), (j * n + (i + 1) % n, (j + 1) * n + i, (j + 1) * n + (i + 1) % n))]); T.add((V, F), (cols[0], .95, 0)); T.add((wrap(I_)[-2 * n:], np.array([f for i in range(n) for f in ((i, (i + 1) % n, n + i), ((i + 1) % n, n + (i + 1) % n, n + i))])), (inside, .95, 0)); m = np.concatenate([P[-1], I_[-1]]); T.add((m, np.array([f for i in range(n) for f in ((i, n + i, (i + 1) % n), ((i + 1) % n, n + i, n + (i + 1) % n))])), (inside, .95, 0))
    for c in (1, 2):
        L = []
        for j in range(rows * 2):
            t = .13 + .87 * (j + .4) / (rows * 2); k = min(rows - 1, int(t * rows)); f = t * rows - k
            for i in range(n):
                if (i + j) % 2 != c - 1: continue
                x = (i + g.uniform(-.3, .3)) % n; i0 = int(x) % n; i1 = (i0 + 1) % n; q = x - int(x); at_ = lambda jj: P[jj, i0] * (1 - q) + P[jj, i1] * q; p, dn = at_(k) * (1 - f) + at_(k + 1) * f, unit(at_(k + 1) - at_(k)); out = unit(p - o); s = unit(np.cross(dn, out)); l = hair * g.uniform(.8, 1.2); w = l * .26; dn = unit(dn + s * g.uniform(-.35, .35)); b = p - out * .006; tip = p + dn * l + out * .004; V = np.array([b - s * w, b + s * w, p + dn * l * .5 + out * .010 - s * w * .8, p + dn * l * .5 + out * .010 + s * w * .8, tip]); F = np.array([(0, 2, 1), (1, 2, 3), (2, 4, 3)]); nn = np.cross(V[2] - V[0], V[1] - V[0]); L.append((V, F if nn @ out > 0 else F[:, ::-1], None))
        T.add(many(L), (cols[c], .95, 0))
def hat(T, st, band, wide=.075, high=.125, y0=.085, tilt=8, n=24, dent=.0, pin=None):
    """A felt hat that fits the head it was bought for: crown, band, a brim that goes all the way round and is as thick as felt."""
    h = T.at['head']; q = T.V[(T.V[:, 1] > h[1] + y0) & (np.abs(T.V[:, 0]) < .2) & (np.abs(T.V[:, 2] - h[2]) < .2)]; c = V3((q[:, 0].min() + q[:, 0].max()) / 2, h[1] + y0 + .012, (q[:, 2].min() + q[:, 2].max()) / 2); rx, rz = np.ptp(q[:, 0]) / 2 * 1.0 + .008, np.ptp(q[:, 2]) / 2 * 1.0 + .008; ty = max(high, q[:, 1].max() - c[1] + .022); R = turn((-tilt, 0, 3)); A = np.arange(n) * TAU / n; w = lambda P: (np.array(P)) @ R.T + c
    prof = ((0, 1.0), (.25, 1.0), (.60, .95), (.86, .82), (.97, .55), (.98 - dent, .20)); V = [V3(math.sin(a) * rx * k, ty * y, math.cos(a) * rz * k) for y, k in prof for a in A] + [V3(0, ty * (.97 - dent), 0)]; m = len(prof) - 1; F = [f for r in range(m) for i in range(n) for f in ((r * n + i, r * n + (i + 1) % n, r * n + n + i), (r * n + (i + 1) % n, r * n + n + (i + 1) % n, r * n + n + i))] + [(m * n + i, m * n + (i + 1) % n, (m + 1) * n) for i in range(n)]; T.add((w(V), np.array(F)), st, 'head')
    def brim(up): V = [V3(math.sin(a) * (rx + wide * k), up - .012 * k + .020 * k * k + .012 * abs(math.sin(a)) * k * k, math.cos(a) * (rz + wide * k)) for k in (-.05, .5, 1) for a in A]; return w(V), np.array([f for r in range(2) for i in range(n) for f in ((r * n + i, r * n + n + i, r * n + (i + 1) % n), (r * n + (i + 1) % n, r * n + n + i, r * n + n + (i + 1) % n))])
    V, F = brim(.004); T.add((V, F), st, 'head'); e = V[2 * n:]; V, F = brim(-.004); T.add((V, F[:, ::-1]), st, 'head'); T.add(tube([*((e + V[2 * n:]) / 2), (e[0] + V[2 * n]) / 2], .0055, 5, cap=False), st, 'head'); T.add(tube(w([V3(math.sin(a) * (rx + .003), y, math.cos(a) * (rz + .003)) for a in np.linspace(0, TAU, n + 1) for y in (.018,)]), .0125, 5, cap=False), band, 'head')
    if pin: p = w([V3(rx * .72, .05, rz * .72)])[0]; T.add(tube([p, p + V3(.02, .075, -.02), p + V3(.045, .135, -.05)], [.004, .013, .002], 5, flat=.3), pin, 'head')
def end(T, st, x=.05, l=.30, w_=.040):
    """The end of a scarf, lying on the chest."""
    a = T.at['neck']; P = []
    for t in np.linspace(0, 1, 6): p, n = T.ray(V3(x + .02 * math.sin(t * 5), a[1] - .035 - l * t, a[2]), V3(.12, 0, 1), .5, True); P.append(p + n * .012)
    P, N, B = strap(T, P, w_, .012, st, k=2); e, n, b = P[-1], N[-1], B[-1]; [T.add(tube([e + b * w_ * q, e + b * w_ * q * 1.1 + n * .004 - V3(0, .035, 0)], .0045, 4), st) for q in (-.8, -.4, 0, .4, .8)]
def belt(T, st, dy=.09, r=.0085):
    P = [T.ray(T.at['hips'] + V3(0, dy, 0), V3(math.sin(a), 0, math.cos(a)), body=True) for a in np.linspace(0, TAU, 25)]; T.add(tube([p + n * .006 for p, n in P], r, 5, cap=False), st, 'hips')
def coil(T, p, n, r, st, k=3, bone='near'):
    X, Y, Z = frame(n)
    for i in range(k): T.add(tube([p + Z * (.012 + .010 * i) + (X * math.cos(a) + Y * math.sin(a) * 1.25) * (r + .004 * (i % 2)) for a in np.linspace(0, TAU, 15)], .0065, 5, cap=False), st, bone)
MADDER, MADDER2 = ('#5e2820', .95, 0), ('#4c211b', .95, 0)
def anders(T):
    at = T.at; scarf(T, at['neck'] + V3(0, .020, .006), (MADDER, MADDER2), 3, .112, .028); end(T, MADDER, -.055, .27, .042)
    p, n = T.ray(at['hips'] + V3(.13, .06, 0), V3(1, 0, .5), body=True); coil(T, p, n, .070, ('#6e5f44', .95, 0), 4, 'hips')
def gudrun(T):
    at = T.at; mantle(T, ('#776c5d', '#82776a', '#6c6153'), low=-34, hair=.062, off=.026, dip=10); hat(T, ('#2c3c58', .95, 0), ('#1d2738', .8, 0), .080, .120, .098, pin=('#8d8573', .9, 0)); scarf(T, at['neck'] + V3(0, .032, .006), (('#5c6a5a', .95, 0), ('#4b584a', .95, 0)), 2, .100, .022)
    p, n = T.ray(at['chest'] + V3(0, -.03, 0), V3(0, 0, 1), body=True); T.add(tube([p + n * .040 - V3(.032, 0, 0), p + n * .046, p + n * .040 + V3(.032, 0, 0)], .010, 6), ('#5f4a34', .8, 0), 'chest')
def signe(T):
    at = T.at; mantle(T, ('#4b4136', '#5d5144', '#3a3129'), low=-12, high=48, hair=.055, off=.030, dip=6); STEEL2 = ('#33312e', .62, .55); HIDE = ('#4d3a2a', .8, 0)
    P = [T.ray(at['chest'] * (1 - t) + at['hips'] * t + V3(-.10 + .22 * t, .02 + .04 * t, 0), V3(-.1 + .2 * t, 0, 1), body=True) for t in np.linspace(0, 1, 7)]; P = [p + n * .005 for p, n in P]; strap(T, P, .019, .006, HIDE)
    p, n = T.ray(at['hips'] + V3(.14, .05, 0), V3(1, 0, .35), body=True); coil(T, p, n, .075, HIDE, 4, 'hips'); q = p + n * .05 + V3(0, -.09, 0); T.add(tube([q + V3(0, .05, 0), q, q + V3(.0, -.055, .012), q + V3(0, -.075, .040), q + V3(0, -.050, .062), q + V3(0, -.030, .058)], [.008, .008, .009, .009, .007, .002], 7), STEEL2, 'hips'); T.add(ring(q + V3(0, .058, 0), .016, .005, (1, 0, 0), 12), STEEL2, 'hips')
def matthis(T):
    at = T.at; [cuff(T, s, t, .046, True, ('#7e776a', .95, 0), .014) for s, t in (('L', .20), ('R', .18))]; scarf(T, at['neck'] + V3(0, .020, .004), (('#565c5e', .95, 0), ('#474d50', .95, 0)), 2, .106, .024); g = T.g; h = at['head']
    p, n = T.ray(at['chest'] + V3(.09, .02, 0), V3(.15, 0, 1), body=True); T.add(tube([p + n * .006, p + n * .016 + V3(.004, .040, 0)], [.010, .011], 7), ('#8d8573', .9, 0), 'chest')          # the stump of a candle in his breast pocket: his wife puts it there
BOOK = dict(folk_bellm_anders=anders, folk_bellm_gudrun=gudrun, folk_bellm_signe=signe, folk_bellm_matthis=matthis)
if __name__ == '__main__':
    name, body, out = sys.argv[sys.argv.index('--') + 1:]; T = Sewing(body); BOOK[name](T); P = np.empty(len(T.parts), object); P[:] = T.parts; np.savez(out, parts=P); print('SEWN', name, len(P), 'pieces', sum(len(p['F']) for p in P), 'triangles', flush=True)
