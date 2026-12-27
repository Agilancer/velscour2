# Paints the Flayed God that the great tree is nailed to: a relief, built strand by strand (bone, muscle, sinew, feather, iron), then lit.
# Its limbs lie where the tree's parts lie (src/data/god.js), so the picture and the points always agree. Everything here is our own work: no picture is read in.
#   python tools/tree/god.py out.webp [width]        1040 wide for a look; 4160 for the game (6 GB, 5 minutes): assets/ui/god.webp and its four quarters god_0..3.webp
import sys, numpy as np
from scipy import ndimage as nd
from PIL import Image
W = int(sys.argv[2]) if len(sys.argv) > 2 else 1040; k = W / 1040; H = int(1200 * k); R = np.random.default_rng(7)
Z = np.full((H, W), -200, np.float32); M = np.zeros((H, W), np.uint8); U = np.zeros((H, W), np.float32); V = np.zeros((H, W), np.float32); T = np.zeros((H, W), np.float32); Q = np.zeros((H, W), np.float32)
BONE, FLESH, SINEW, IRON, BLACK, WHITE, HEART, LUNG, WET, GUT, HIDE, ROOT, PIT, TOOTH, GOLD, FAT, VEIN = range(1, 18)

def curve(P, n):
    P = np.asarray(P, float); P = P if P.shape[1] == 3 else np.c_[P, np.zeros(len(P))]
    if len(P) == 2: t = np.linspace(0, 1, n)[:, None]; return P[0] * (1 - t) + P[1] * t
    E = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []; m = len(P) - 1
    for s in np.linspace(0, m, n): i = min(int(s), m - 1); f = s - i; a, b, c, d = E[i:i + 4]; out.append(.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    return np.array(out)
def put(x0, x1, y0, y1, z, on, mat, u, v, tint, seed):
    s = np.s_[y0:y1, x0:x1]; w = on & (z > Z[s])
    Z[s][w] = z[w]; M[s][w] = mat; U[s][w] = u[w]; V[s][w] = v[w]; T[s][w] = tint; Q[s][w] = seed
def strand(P, r, mat, z=0, flat=1., n=None, tint=0., bulge=0.):
    """A tube along P. r: radius, or a list of radii along it. flat < 1: a band rather than a cord. Points may carry their own height."""
    P = np.asarray(P, float); L = np.hypot(*np.diff(P[:, :2], axis=0).T).sum(); n = n or max(3, int(L / 7) + 2); C = curve(P, n); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)); seed = R.random(); run = 0.
    for i in range(n - 1):
        a, b, ra, rb = C[i], C[i + 1], r[i], r[i + 1]; m = max(ra, rb) + 1; x0, x1 = int((min(a[0], b[0]) - m + 520) * k), int((max(a[0], b[0]) + m + 520) * k) + 2; y0, y1 = int((min(a[1], b[1]) - m + 570) * k), int((max(a[1], b[1]) + m + 570) * k) + 2; d = b[:2] - a[:2]; l = np.hypot(*d) + 1e-6
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
        if x1 <= x0 or y1 <= y0: run += l; continue
        yy, xx = np.mgrid[y0:y1, x0:x1]; X, Y = (xx + .5) / k - 520 - a[0], (yy + .5) / k - 570 - a[1]; t = np.clip((X * d[0] + Y * d[1]) / l ** 2, 0, 1); px, py = X - d[0] * t, Y - d[1] * t; rr = ra + (rb - ra) * t; q = np.hypot(px, py); side = np.sign(X * d[1] - Y * d[0]); on = q < rr
        h = np.sqrt(np.maximum(0, rr ** 2 - q ** 2)) * flat; put(x0, x1, y0, y1, (z + a[2] + (b[2] - a[2]) * t + h).astype(np.float32), on, mat, run + t * l, side * q / np.maximum(rr, .1), tint, seed); run += l
def blob(x, y, a, b, mat, z=0, depth=None, turn=0., tint=0., power=2.):
    m = max(a, b) + 1; x0, x1, y0, y1 = max(0, int((x - m + 520) * k)), min(W, int((x + m + 520) * k) + 2), max(0, int((y - m + 570) * k)), min(H, int((y + m + 570) * k) + 2); yy, xx = np.mgrid[y0:y1, x0:x1]; X, Y = (xx + .5) / k - 520 - x, (yy + .5) / k - 570 - y; c, s = np.cos(turn), np.sin(turn); p, q = (X * c + Y * s) / a, (Y * c - X * s) / b; e = (np.abs(p) ** power + np.abs(q) ** power)
    put(x0, x1, y0, y1, (z + (depth or min(a, b)) * np.sqrt(np.maximum(0, 1 - e))).astype(np.float32), e < 1, mat, q * b, p, tint, R.random())
def field(f, mat, box, tint=0.):
    """f(x, y) -> height, and where it is."""
    x0, x1, y0, y1 = int((box[0] + 520) * k), int((box[1] + 520) * k), int((box[2] + 570) * k), int((box[3] + 570) * k); yy, xx = np.mgrid[y0:y1, x0:x1]; X, Y = (xx + .5) / k - 520, (yy + .5) / k - 570; z, on = f(X, Y); put(x0, x1, y0, y1, z.astype(np.float32), on, mat, Y, X / 30, tint, .5)
def noise(shape, size, oct=4, seed=1, tall=1):
    g = np.random.default_rng(seed); out = np.zeros(shape, np.float32); a = 1.; tot = 0
    for _ in range(oct): h = g.random((int(shape[0] / size / tall) + 4, int(shape[1] / size) + 4)).astype(np.float32); out += a * nd.zoom(h, (shape[0] / (h.shape[0] - 3), shape[1] / (h.shape[1] - 3)), order=3 if size > 6 else 1)[:shape[0], :shape[1]]; tot += a; a *= .5; size = max(1.5, size / 2)
    return out / tot
j = lambda s: R.normal(0, s)
G = np.random.default_rng(23)                                                            # the small things have dice of their own, so that the great ones stay where the points are
def cling(P, r, mat, up=.35, flat=1., tint=0.):
    """A cord that lies on whatever is already there: vessels, fat, blood."""
    L = np.hypot(*np.diff(np.asarray(P, float)[:, :2], axis=0).T).sum(); C = curve([(x, y) for x, y in P], max(4, int(L / 3)))[:, :2]; z = np.array([Z[min(H - 1, max(0, int((y + 570) * k))), min(W - 1, max(0, int((x + 520) * k)))] for x, y in C]); z = nd.uniform_filter1d(np.where(z < -150, np.median(z), z), 3); strand(np.c_[C, z + up * np.max(r) - np.max(r) * flat * .6], r, mat, 0, flat, n=len(C), tint=tint)
def vessels(x, y, a, L, r, mat, on, gen=4, tint=0.):
    """A vessel that forks until it is a hair, and does not leave what it feeds."""
    P = [(x, y)]
    for _ in range(4):
        a += G.normal(0, .28); q = (P[-1][0] + np.cos(a) * L / 4, P[-1][1] + np.sin(a) * L / 4)
        if M[min(H - 1, max(0, int((q[1] + 570) * k))), min(W - 1, max(0, int((q[0] + 520) * k)))] not in on: break
        P.append(q)
    if len(P) < 3: return
    cling(P, [r, r * .8, r * .6], mat, tint=tint)
    if gen: [vessels(*P[i], a + e * G.uniform(.45, .95), L * G.uniform(.55, .8), r * .62, mat, on, gen - 1, tint) for i, e in ((len(P) - 1, 1), (len(P) - 1, -1), (2, G.choice([-1, 1])))]
def lumps(P, n, wide, r, up=.2):
    """Fat, in grains, along a line."""
    C = curve(P, 60)
    for c in C[G.integers(0, 60, n)]:
        x, y, s = c[0] + G.normal(0, wide), c[1] + G.normal(0, wide), r * G.uniform(.45, 1.1); X0, Y0 = int((x + 520) * k), int((y + 570) * k)
        if Z[Y0, X0] > -100: blob(x, y, s, s * G.uniform(.7, 1.), FAT, Z[Y0, X0] - s * .35, s * .7, G.uniform(0, 3), tint=G.random())

# ------------------------------------------------------------------------------------ behind everything: chains, hide, roots, wings, halo
def chain(a, b, r=5, z=-70):
    a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.hypot(*d); d /= l; p = np.array([-d[1], d[0]]); n = int(l / (r * 3.1))
    for i in range(n):
        c = a + d * (i + .5) * l / n
        if i % 2: q = [c + d * r * 1.9 * np.cos(t) + p * r * np.sin(t) for t in np.linspace(0, 6.284, 13)]; strand(q, r * .34, IRON, z, n=26)
        else: strand([c - d * r * 1.7, c + d * r * 1.7], r * .42, IRON, z + 2)
def nail(x, y, s=1., z=70, a=0.):
    blob(x, y, 9 * s, 9 * s, IRON, z, 5 * s, turn=a, power=5); blob(x, y, 5.5 * s, 5.5 * s, IRON, z + 5 * s, 5 * s, turn=a + .4, power=4)
for a, b in [((-420, -262), (-470, -640)), ((430, -255), (505, -640)), ((-300, -240), (-250, -640)), ((330, -245), (240, -640)), ((-450, -60), (-560, -330)), ((455, -60), (560, -300)), ((0, -470), (0, -640)), ((-395, 60), (-560, 170)), ((400, 60), (560, 190)), ((-180, 500), (-560, 610)), ((180, 505), (560, 640))]: chain(a, b, 5.5)
def hide(X, Y):
    a = np.arctan2(Y - 60, X); r = np.hypot(X, (Y - 60) * .72); edge = 250 + 46 * np.sin(a * 2 + .6) + 22 * np.sin(a * 7 + 1) + 12 * np.sin(a * 17); f = 5 * np.sin(a * 23 + r * .02) + 3.5 * np.sin(a * 41 - r * .05); return -86 + f * (r / 250) - 14 * (r / 260) ** 3, r < edge
field(hide, HIDE, (-330, 330, -260, 480))
for a in np.arange(.2, 6.3, .52): e = 235 + 46 * np.sin(a * 2 + .6); nail(np.cos(a) * e, 60 + np.sin(a) * e / .72, .8, -70, a)
for i in range(46):                                                                     # roots: the shadow beneath
    a = R.uniform(-1, 1); y0 = R.uniform(170, 230); x = a * 26; p = [(x * .3, y0)]; end = R.uniform(430, 625); s = 0
    while p[-1][1] < end: s = s * .7 + j(9) + a * 2.2; yy = p[-1][1] + R.uniform(24, 46); p.append((p[-1][0] * (.96 if yy < 480 else 1.02) + s, yy))
    strand(p, [R.uniform(4, 9), R.uniform(3, 6), .6], ROOT, -60 + R.uniform(-12, 12), tint=R.random())
def wing(s, mat):
    B = [(s * 110, -160, -52), (s * 262, -222, -50), (s * 290, -150, -46), (s * 330, -84, -44), (s * 414, -58, -42), (s * 455, 14, -40), (s * 420, 96, -44)]; C = curve(B, 90)
    def row(i0, i1, n, L0, L1, w, z, a0, a1):
        for i in range(n):
            t = i / max(1, n - 1); c = C[int(i0 + (i1 - i0) * t)]; L = (L0 + (L1 - L0) * t) * R.uniform(.9, 1.08); a = a0 + (a1 - a0) * t + j(.03); dx, dy = s * np.cos(a), np.sin(a); bend = R.uniform(.06, .16); q = [(c[0] + dx * L * f - s * dy * L * bend * f * f, c[1] + dy * L * f + L * bend * f * f * .5) for f in (0, .35, .7, 1)]; zz = z + (i % 3) * 1.6 + j(.4); strand(q, [w * .35, w * .9, w, w * .8, w * .12], mat, zz, flat=.32, tint=R.random()); strand(q, [1.3, 1, .4], BONE if mat == WHITE else BLACK, zz + w * .3, tint=.9)
            if R.random() < .5: f = R.uniform(.45, .8); p = curve([(*v, 0) for v in q], 20)[int(f * 19)]; strand([p[:2], (p[0] + dx * 8 + s * dy * 7, p[1] + dy * 8 + 5)], [1.8, .2], ROOT, zz + w * .3)
    row(30, 89, 24, 150, 235, 12, -84, 1.75, 1.02); row(20, 89, 28, 105, 160, 10, -76, 1.85, .86); row(12, 88, 32, 62, 96, 8, -68, 1.95, .72); row(6, 88, 38, 30, 48, 6, -60, 2.0, .6)
    strand(B, [10, 12, 9, 13, 8, 9, 4], BONE, 2); strand([(b[0] + s * 4, b[1] - 6, b[2]) for b in B], [5, 8, 4, 7, 3, 2], FLESH, 5, tint=.2)
    for i in range(16): t = R.integers(4, 80); c, d = C[t], C[min(89, t + R.integers(5, 12))]; strand([(c[0] + j(4), c[1] + j(4), c[2]), (d[0] + j(5), d[1] + j(5), d[2])], [1.6, .8, 1.6], SINEW, 13)
wing(-1, WHITE); wing(1, BLACK)
for i in range(64):                                                                      # the halo: nails, hammered inward
    a = np.pi * (1.0 + (i + .5) / 64) + j(.008); a = np.pi * (.93 + 1.14 * (i + .5) / 64); rx, ry = 222, 262; x, y = np.cos(a) * rx, -218 + np.sin(a) * ry; L = (46 if i % 4 == 0 else 24) * R.uniform(.85, 1.15); dx, dy = np.cos(a), np.sin(a) * 1.1; strand([(x + dx * L, y + dy * L), (x - dx * 34, y - dy * 34)], [4.6 if i % 4 == 0 else 3, .6], GOLD, -50 + (i % 2) * 3, tint=R.random()); blob(x + dx * L, y + dy * L, *(7.5, 7.5) if i % 4 == 0 else (5, 5), GOLD, -48, 4, turn=a, power=4)
strand([(np.cos(a) * 218, -218 + np.sin(a) * 256) for a in np.linspace(np.pi * .93, np.pi * 2.07, 40)], 6.5, GOLD, -52, tint=.4); strand([(np.cos(a) * 200, -218 + np.sin(a) * 236) for a in np.linspace(np.pi * .95, np.pi * 2.05, 40)], 2.6, GOLD, -54, tint=.8)

# ------------------------------------------------------------------------------------ flesh on bone
def muscle(a, b, w, n, z, belly=1., mat=FLESH, spread=1.):
    """A muscle: many cords from one end to the other, swelling in the middle."""
    a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.hypot(*d) + 1e-6; p = np.array([-d[1], d[0]]) / l
    n = int(n * 2.1)
    for i in range(n):
        o = np.clip((i + .5) / n * 2 - 1 + j(.05), -1, 1); h = np.sqrt(max(0, 1 - o * o)); q = [a + p * o * w * .3, a + d * .28 + p * o * w * .86 * spread, a + d * .55 + p * o * w * spread, a + d * .8 + p * o * w * .7, b + p * o * w * .22]; zz = [0, h * w * .42 * belly, h * w * .52 * belly, h * w * .36 * belly, 0]; r = w / n * R.uniform(1.25, 2.3); strand([(*v, s) for v, s in zip(q, zz)], [r * .5, r, r * 1.05, r * .9, r * .35], mat, z, tint=np.clip(.35 + j(.22), 0, 1))
    for e, f in ((a, d * .22), (b, -d * .24)):
        for i in range(max(3, n // 2)): o = R.uniform(-.8, .8); strand([(*(e + p * o * w * .25), 2), (*(e + f + p * o * w * .62), w * .3 * belly)], [w / n * .7, .3], SINEW, z, tint=R.random())
def limb(P, r, z): strand(P, r, BONE, z)
def knuckle(x, y, a, b, z, t=0.): blob(x, y, a, b, BONE, z, turn=t)
def arm(s):
    S, E, Wr = (s * 128, -188), (s * 262, -222), (s * 392, -268); limb([S, E], [13, 8, 8, 12], -6); limb([E, Wr], [10, 6, 6, 8], -8); limb([(E[0], E[1] + 9), (Wr[0], Wr[1] + 8)], [8, 4, 4, 5], -10); knuckle(*S, 19, 17, -2); knuckle(*E, 14, 13, -1)
    muscle((s * 70, -176), (s * 176, -206), 34, 13, 4, 1.0); muscle((s * 116, -200), (E[0] - s * 4, E[1] - 5), 17, 8, 6); muscle((s * 118, -172), (E[0] - s * 2, E[1] + 9), 19, 8, 3); muscle((E[0] - s * 14, E[1] - 6), (Wr[0] - s * 10, Wr[1] - 1), 15, 8, 4); muscle((E[0] - s * 10, E[1] + 12), (Wr[0] - s * 14, Wr[1] + 9), 15, 8, 3)
    H0 = np.array(Wr); blob(H0[0] + s * 17, H0[1] - 1, 22, 17, FLESH, -4, 9, tint=.4); fan = [(-1.25, 34, 3), (-.55, 56, 4), (-.12, 62, 4), (.28, 58, 4), (.74, 44, 4)]
    for a, L, n in fan:
        a += (-.06 if s > 0 else .02); d = np.array([s * np.cos(a), np.sin(a)]); c = np.array([-d[1], d[0]]) * s; p0 = H0 + d * 12; strand([(*p0, 4), (*(p0 + d * L * .45), 9), (*(p0 + d * L * .8 + c * 5), 7), (*(p0 + d * L * 1.02 + c * 13), 2)], [4.6, 4.2, 3.6, 1.2], BONE, 2)
        for f in (.42, .74): q = p0 + d * L * f + c * 4 * f; blob(*q, 5.2, 5.6, BONE, 6)
        strand([(*(H0 + d * 2), 8), (*(p0 + d * L * .5), 13), (*(p0 + d * L * .78 + c * 4), 9)], [2, 1.4, .5], SINEW, 3); tip = p0 + d * L * 1.02 + c * 13; strand([(*tip, 4), (*(tip + d * 7 + c * 6), 2)], [2.4, .2], BLACK, 3)
    nail(H0[0] + s * 18, H0[1] - 2, 1.5, 12, .3)
    for i in range(9): x = H0[0] + s * (18 + j(5)); strand([(x, H0[1] + 6), (x + j(3), H0[1] + R.uniform(30, 105))], [2.2, 1.6, .8], WET, 14 - i * .3)
arm(-1); arm(1)
def leg(s, run):
    hip, knee, ank = (s * 52, 196), (s * (118 if not run else 124), 330), (s * (84 if not run else 92), 466); foot = (s * 172, 508); limb([hip, knee], [14, 10, 10, 15], -8); limb([knee, ank], [13, 8, 7, 9], -8); limb([(knee[0] + s * 9, knee[1] + 6), (ank[0] + s * 6, ank[1])], [5, 3, 5], -10); blob(*knee, 17, 18, BONE, 2); blob(knee[0], knee[1], 11, 12, BONE, 9)
    muscle((s * 46, 172), (knee[0] - s * 4, knee[1] - 14), 30, 11, 0, 1.); muscle((s * 78, 190), (knee[0] + s * 6, knee[1] - 12), 25, 10, 5); muscle((s * 26, 208), (knee[0] - s * 14, knee[1] - 4), 18, 7, 3); muscle((knee[0] + s * 3, knee[1] + 12), (ank[0] + s * 4, ank[1] - 6), 24, 10, 0); muscle((knee[0] - s * 9, knee[1] + 14), (ank[0] - s * 3, ank[1] - 22), 17, 7, 2); knuckle(*ank, 12, 11, 2)
    for i in range(5): f = i / 4; t = (foot[0] + s * (6 - 26 * f), foot[1] + 4 + 17 * f); strand([(*ank, 3), (ank[0] + s * (36 - 14 * f), ank[1] + 18 + 12 * f, 7), (*t, 2)], [6, 5, 3.4, 1.6], BONE, -2 + i); strand([(ank[0], ank[1] - 4, 8), (ank[0] + s * (34 - 14 * f), ank[1] + 15 + 12 * f, 13), (*t, 4)], [1.8, 1.2, .5], SINEW, i); strand([t, (t[0] + s * 9, t[1] + 5)], [2.4, .2], BLACK, 3 + i)
    nail(ank[0] + s * 30, ank[1] + 20, 1.3, 14)
    for i in range(6): x = ank[0] + s * (30 + j(6)); strand([(x, ank[1] + 28), (x + j(3), ank[1] + R.uniform(60, 130))], [2, 1.4, .7], WET, 10)
leg(-1, False); leg(1, True)

# pelvis, gut and the grave
strand([(0, 150), (-60, 146), (-104, 168), (-84, 214), (-40, 220), (0, 226)], [9, 17, 13, 12, 9, 8], BONE, -12); strand([(0, 150), (60, 146), (104, 168), (84, 214), (40, 220), (0, 226)], [9, 17, 13, 12, 9, 8], BONE, -12)
blob(92, 172, 92, 47, PIT, 2, -26, tint=.2)
for i in range(26): a = R.uniform(0, 6.28); r = R.uniform(.74, 1.02); x, y = 92 + np.cos(a) * 92 * r, 172 + np.sin(a) * 47 * r; b = R.uniform(0, 6.28); strand([(x, y), (x + np.cos(b) * 26, y + np.sin(b) * 16)], [3, 1.8, 3], BONE, 6 + j(3), tint=R.random())
for x, y, s in [(48, 186, 11), (74, 196, 13), (106, 199, 12), (134, 186, 10), (90, 180, 10), (118, 176, 9), (62, 168, 8), (150, 172, 9)]:
    blob(x, y, s, s * 1.15, BONE, 2, tint=R.random()); blob(x, y + s * .95, s * .6, s * .5, BONE, 2, tint=.7)
    for e in (-1, 1): blob(x + e * s * .4, y + s * .1, s * .28, s * .32, PIT, 3 + s * .72, .4)
P = []; x, y = -20., 150.
for i, yy in enumerate(np.linspace(146, 232, 6)):
    w = [96, 124, 130, 118, 92, 60][i]; xs = np.linspace(-26, -26 - w, 9) if i % 2 == 0 else np.linspace(-26 - w, -26, 9); P += [(a, yy + 5 * np.sin(a * .09 + i) + j(1.6), 6 * np.sin(a * .12 + i * 2)) for a in xs]
strand(P, 9.4, GUT, 8, tint=.4, n=300); strand([(-30, 236, 4), (-60, 262, 6), (-46, 296, 5), (-70, 330, 2), (-58, 372, 0)], [8, 7, 7, 6, 3], GUT, 8, tint=.7)
for i in range(26): vessels(G.uniform(-150, -30), G.uniform(148, 236), G.uniform(0, 6.28), 26, 1.0, VEIN, (GUT, VEIN), 3)
for i in range(6): lumps([(-150 + G.uniform(0, 30), 150 + i * 16), (-90, 154 + i * 16), (-34, 150 + i * 16)], 34, 2.2, 2.4)

# the spine, the lungs, the heart, the cage
for i in range(24): y = -176 + i * 13.6; w = 13 + 5 * np.sin(i / 23 * 3.1); blob(j(.8), y, w, 6.4, BONE, -8, 11, power=3); strand([(-w - 9, y + 5), (0, y - 1), (w + 9, y + 5)], [1.6, 4, 1.6], BONE, -4); blob(0, y + 6.6, w * .72, 2.4, SINEW, -6, 6)
def lung(s, x, y, a, b, mat, turn):
    blob(x, y, a, b, mat, -14, 24, turn, power=2.4); c, n = np.cos(turn), np.sin(turn); on = lambda p, q: (x + p * a * c - q * b * n, y + q * b * c + p * a * n)
    for f in (-.28, .34): cling([on(s * .95, f - .1), on(0, f + .06), on(-s * .9, f + .2)], [1.2, 2.2, 1.2], PIT, -.6, tint=.2)          # where its lobes part
    for i in range(7): vessels(*on(s * -.55 + G.normal(0, .08), G.uniform(-.35, .35)), (np.pi if s < 0 else 0) + G.uniform(-1.2, 1.2), 40, 1.7, VEIN, (mat, VEIN, PIT), 4, tint=.3)
lung(-1, -112, -18, 47, 86, LUNG, .22); lung(1, 108, -16, 50, 104, WET, -.16)
def heart(X, Y):
    """Two chambers wound round each other, a furrow between them, another under the atria; it hangs with its point down."""
    t = -.34; p, q = (X + 60) * np.cos(t) + (Y - 12) * np.sin(t), (Y - 12) * np.cos(t) - (X + 60) * np.sin(t); s = q / 62; w = 53 * (1 - .27 * s - .10 * s * s); e = (p / w) ** 2 + np.abs(s) ** 2.2; h = 38 * np.sqrt(np.maximum(0, 1 - e)); c = -4 + 15 * s + 5 * np.sin(s * 5); f = (p - c)
    return 6 + h - 7 * np.exp(-(f / 4.2) ** 2) * np.clip(1.1 - e, 0, 1) - 6 * np.exp(-((q + 27 - .1 * p) / 4.5) ** 2) + 2.2 * np.sin(p * .11 + q * .05) * np.sin(q * .09), e < 1
field(heart, HEART, (-122, 6, -56, 82)); blob(-40, -24, 28, 20, HEART, 14, 22, .35, tint=.5); blob(-84, -20, 25, 19, HEART, 12, 20, -.3, tint=.5)
for i in range(16): a = G.uniform(0, 6.28); x, y = (-40, -24) if i % 2 else (-84, -20); cling([(x + np.cos(a) * 6, y + np.sin(a) * 4), (x + np.cos(a + .3) * 14, y + np.sin(a + .3) * 9), (x + np.cos(a + .2) * 23, y + np.sin(a + .2) * 16)], [1.6, 2.6, 1.2], HEART, .4, tint=.35)
for p, r in [([(-46, -30, 30), (-34, -66, 24), (-4, -84, 8), (6, -140, 4)], [12, 11, 8]), ([(-70, -30, 24), (-84, -64, 18), (-110, -80, 8)], [9, 7, 4]), ([(-34, -20, 28), (4, -46, 18), (52, -58, 8)], [9, 7, 4]), ([(-58, -40, 26), (-60, -66, 24), (-66, -84, 26)], [7, 6, 6.5])]:
    strand(p, r, HEART, 8, tint=.8); lumps(p, 60, 4.2, 2.3); [vessels(p[1][0] + G.normal(0, 4), p[1][1] + G.normal(0, 6), G.uniform(0, 6.28), 22, .9, VEIN, (HEART, VEIN, FAT), 2) for _ in range(4)]
blob(-66, -86, 5.4, 3.8, PIT, 33, 3, tint=0); furrow = [(-92, -10), (-62, -14), (-26, -4)]; down = [(-58, -14), (-52, 14), (-38, 40), (-34, 62)]             # one great vessel is torn off and open
lumps(furrow, 150, 3.4, 2.7); lumps(down, 130, 2.6, 2.4); cling(down, [2.6, 2, 1], VEIN, .8, tint=.9); cling([(x - 5, y + 2) for x, y in down], [2, 1.6, .8], VEIN, .7, tint=.1); cling(furrow, [2, 2.6, 2], VEIN, .8, tint=.9)
for i in range(15): f = down[G.integers(0, 3)] if i < 9 else furrow[G.integers(0, 3)]; vessels(f[0] + G.normal(0, 4), f[1] + G.normal(0, 8), G.uniform(-.4, 3.5), 34, 1.6, VEIN, (HEART, VEIN, FAT), 4, tint=float(i % 2))
strand([(-4, -262, 6), (-2, -210, 2), (0, -150, 0)], [13, 12, 10], SINEW, 2, tint=.6)
for y in np.arange(-258, -150, 8.5): strand([(-13, y), (0, y + 1.5), (13, y)], 2.6, BONE, 12, tint=.5)
for s in (-1, 1):
    for x0, x1, w in [(18, 34, 9), (30, 62, 10), (24, 92, 9)]: muscle((s * x0, -276), (s * x1, -176), w, 5, 6 + w * .2)
    strand([(s * 10, -172, 14), (s * 62, -190, 16), (s * 128, -196, 6)], [7, 5, 8], BONE, 4)                          # collarbone
    for i in range(9):                                                                   # ribs, broken forward and spread like shutters
        y = -146 + i * 29; w = [138, 172, 196, 208, 212, 208, 194, 168, 132][i]; dr = 12 + i * 4.5; strand([(s * 10, y, -10), (s * w * .36, y - 13 + dr * .2, -20), (s * w * .74, y + dr * .5, -4), (s * w * .97, y + dr * 1.5, 22), (s * w * 1.02, y + dr * 1.5 + 21, 34)], [5, 6.4, 7, 6.4, 4.6], BONE, 0, tint=.2 + .5 * (i % 2)); strand([(s * w * 1.02, y + dr * 1.5 + 21, 35), (s * w * 1.01, y + dr * 1.5 + 32, 36)], [2.6, .5], WET, 1)
        if i < 8:
            for q in range(9): f = R.uniform(.72, 1.0); strand([(s * w * f, y + dr * (.5 + 1.0 * (f - .74) / .23) + 4, 4 + 60 * (f - .74)), (s * (w + 8) * f + j(3), y + 29 + dr * (.55 + 1.0 * (f - .74) / .23) - 3, 4 + 58 * (f - .74))], [2, 1, 2], SINEW if q % 2 else FLESH, -6, tint=R.random())

def shred(x, y, L, r, mat=FLESH):
    """A strip that has come loose and hangs."""
    X0, Y0 = int((x + 520) * k), int((y + 570) * k); z = max(-60, Z[Y0, X0]); b = G.normal(0, 5); strand([(x, y, z + 2), (x + b, y + L * .45, z + 5), (x + b * .4 + G.normal(0, 4), y + L, z + 1)], [r, r * .8, .5], mat, 0, .4, tint=G.uniform(.1, .7))
    if G.random() < .6: strand([(x + b * .4, y + L * .9, z), (x + b * .4 + G.normal(0, 1), y + L * G.uniform(1.2, 1.7), z)], [1.1, .5], WET, 1)
for s in (-1, 1):
    for i in range(16): x = s * G.uniform(84, 372); C = [y for y in range(-290, -120, 3) if M[int((y + 570) * k), int((x + 520) * k)] == FLESH]; C and shred(x, C[-1] - 3, G.uniform(12, 46), G.uniform(1.6, 4.2), FLESH if i % 3 else SINEW)
    for i in range(20): x, y = s * G.uniform(96, 205), G.uniform(-120, 118); C = [q for q in range(int(y), int(y) + 34, 2) if M[int((q + 570) * k), int((x + 520) * k)] == BONE]; C and shred(x, C[-1], G.uniform(10, 34), G.uniform(1.4, 3.4), FLESH if i % 2 else SINEW)

# ------------------------------------------------------------------------------------ the head
bump = lambda X, Y, x, y, a, b: np.exp(-((X - x) / a) ** 2 - ((Y - y) / b) ** 2)
def skull(X, Y):
    y = Y + 345; ax = np.abs(X); w = np.interp(y, [-92, -88, -78, -62, -40, -14, 8, 22, 34, 46, 56, 68, 84, 96, 100], [0, 34, 58, 78, 93, 97, 89, 85, 93, 95, 84, 63, 54, 46, 40]); w = np.interp(y, np.linspace(-95, 103, 1500), nd.gaussian_filter1d(np.interp(np.linspace(-95, 103, 1500), [-95, -92, -88, -78, -62, -40, -14, 8, 22, 34, 46, 56, 68, 84, 96, 103], [0, 14, 36, 58, 78, 93, 97, 89, 84, 92, 95, 84, 64, 54, 46, 36]), 22)); on = (ax < w) & (y < 100) & (y > -92); z = 52 * np.sqrt(np.maximum(0, 1 - (ax / np.maximum(w, 1)) ** 2.6)) * np.clip((y + 92) / 66, 0, 1) ** .45 - 4
    z += 13 * np.exp(-((y - 1 + (46 - ax) * .24) / 8) ** 2 - ((ax - 40) / 34) ** 2) - 7 * bump(ax, y, 88, 6, 14, 26) + 5 * bump(ax, y, 30, -34, 30, 24) + 11 * bump(ax, y, 66, 44, 22, 13) + 8 * bump(X, y, 0, 36, 10, 26) + 6 * bump(X, y, 0, 78, 34, 18); z -= 58 * np.exp(-(((ax - 41) / 26) ** 2 + ((y - 25 - (ax - 41) * .20) / 17) ** 2) ** 2.6); z -= 26 * np.exp(-(((ax - 7) / 7.5) ** 2 + ((y - 56 - ax * .3) / 13) ** 2) ** 2) * (y < 72); z -= 12 * bump(ax, y, 82, 18, 12, 30) + 9 * bump(ax, y, 40, 76, 13, 16); z -= 3.2 * np.exp(-((X - 14 * np.sin(y * .13) - 24 - y * .5) / 1.7) ** 2) * (y < -6) + 3.2 * np.exp(-((X + 46 + 9 * np.sin(y * .2) - y * .3) / 1.5) ** 2) * (y < -14); z -= 2.6 * np.exp(-((ax - 66 + (y + 70) * .28 + 3 * np.sin(y * .6)) / 1.3) ** 2) * (y < -4); return z + 24, on
field(skull, BONE, (-118, 118, -444, -240))
for s in (-1, 1):
    blob(s * 40, -319, 6.5, 6.5, GOLD, 26, 7, tint=.9)
    for i in range(7): a = i / 6; x = s * (5 + a * 48); y = -250 - 9 * a * a - 2; strand([(x, y - 5, 0), (x + s * a * 3, y + (15 - 4 * a) + (9 if i == 2 else 0), -3)], [5.2 - a, 4.4 - a, 1 if i == 2 else 2.4], TOOTH, 58 - 22 * a * a, tint=R.random())
    J = [(s * 62, -286, 26), (s * 100, -262, 44), (s * 146, -270, 52), (s * 190, -304, 42), (s * 214, -352, 24), (s * 218, -386, 10)]; strand(J, [15, 14, 15, 14, 10, 5], BONE, 6, tint=.35); C = curve(J, 40)
    for i in range(12): c, d = C[6 + i * 2], C[7 + i * 2]; t = np.arctan2(d[1] - c[1], d[0] - c[0]) - s * 1.57; l = (25 if i % 4 == 1 else 15) * R.uniform(.85, 1.1); strand([(c[0], c[1], c[2] + 9), (c[0] + np.cos(t) * l, c[1] + np.sin(t) * l, c[2] + 6)], [4.6, 3.6, .7], TOOTH, 6, tint=R.random())
    muscle((s * 82, -330), (s * 116, -262), 15, 7, 38); muscle((s * 60, -262), (s * 126, -258), 10, 5, 30)
    for i in range(10): c = C[R.integers(8, 32)]; strand([(c[0], c[1] + 10, c[2]), (c[0] + j(4), c[1] + R.uniform(26, 74), c[2] - 12)], [1.9, 1.2, .5], SINEW if i % 2 else WET, 4)
strand([(0, -262, 28), (-10, -226, 40), (8, -186, 44), (-6, -140, 40), (6, -104, 34)], [13, 14, 11, 8, 2], WET, 6, .7, tint=.9)      # what it says it with
for i in range(9): x = R.uniform(-90, 90); strand([(x, -404 + abs(x) * .32, 62 - abs(x) * .4), (x * 1.05 + j(4), -372 + j(8), 66 - abs(x) * .4), (x * 1.06 + j(6), -345 + j(18), 58 - abs(x) * .4)], [2.6, 1.9, .7], WET, 8)
for a in np.linspace(-1.35, 1.35, 11): x, y = np.sin(a) * 88, -345 - np.cos(a) * 58; nail(x, y, .62, 40 - abs(a) * 20, a)

# iron all over: whoever hung it here was thorough
for i in range(150):
    a = R.uniform(0, 6.28); x, y = np.cos(a) * R.uniform(20, 215), R.uniform(-240, 260); X0, Y0 = int((x + 520) * k), int((y + 570) * k)
    if M[Y0, X0] in (BONE, FLESH, HIDE): z = Z[Y0, X0]; nail(x, y, R.uniform(.28, .5), z + 1, a); strand([(x, y + 3, z), (x + j(1.5), y + R.uniform(10, 34), z)], [1.5, 1.1, .4], WET, 1.5)
for i in range(70):                                                                      # wire
    a = R.uniform(0, 6.28); x, y = np.cos(a) * R.uniform(30, 200), R.uniform(-160, 130); b = a + R.uniform(-1, 1); L0 = R.uniform(16, 60); strand([(x, y, 44), (x + np.cos(b) * L0 * .5, y + np.sin(b) * L0 * .5 + 5, 42), (x + np.cos(b) * L0, y + np.sin(b) * L0, 44)], .8, IRON, 0)
# ------------------------------------------------------------------------------------ light
print('built', flush=True); f3 = lambda v: np.array(v, np.float32); bg = Z < -190; Zs = np.where(bg, -110, Z); n1, n2, n3 = noise((H, W), 90 * k, 5, 3), noise((H, W), 14 * k, 4, 5), noise((H, W), 3.2 * k, 3, 9)
fib = lambda f, g: np.sin(V * f + Q * 40 + n2 * 5) * .5 + np.sin(V * f * 2.3 + U * g + Q * 90) * .3
D = np.zeros((H, W), np.float32); isM = lambda *q: np.isin(M, q); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = xx / k - 520, yy / k - 570; drowned = isM(WET) & (X > 40) & (X < 175) & (Y > -130) & (Y < 100) & (Zs < 14)
twist = np.sin((X * .42 + Y * .30 + n1 * 34) * 2.1) * .6 + np.sin((X * .42 + Y * .30 + n1 * 34) * 5.3 + n2 * 6) * .4                      # the fibres of a heart run round it
cells = np.zeros_like(D); at = isM(LUNG) | drowned; from scipy.spatial import cKDTree                                                    # a lung is many small bladders
o = np.argwhere(at); d, _ = cKDTree(np.random.default_rng(4).uniform((0, 0), (H, W), (int(1.25e6 / 30), 2))).query(o + np.c_[n2[at] - .5, n3[at] - .5] * 5 * k, k=2); cells[at] = np.exp(-((d[:, 1] - d[:, 0]) / k / 1.1) ** 2)
crack = (np.exp(-((noise((H, W), 26 * k, 4, 61) - .5) / .010) ** 2) * .8 + np.exp(-((noise((H, W), 60 * k, 5, 67) - .5) / .007) ** 2)) * isM(BONE, TOOTH); pits = np.clip((noise((H, W), 2.4 * k, 2, 71) - .62) * 9, 0, 1) * np.clip((n1 - .45) * 6, 0, 1) * isM(BONE, TOOTH); D -= crack * 1.3 + pits * 1.1
D += isM(FLESH) * fib(9, .03) * .9 + isM(SINEW) * fib(7, .02) * .3 + isM(BONE, TOOTH) * ((n2 - .5) * 2.4 + (n3 - .5) * 1.5) + isM(BLACK, WHITE) * (np.sin(U * 1.7 - np.abs(V) * 6) * .45 + (n3 - .5) * .8) + isM(HEART) * ((n2 - .5) * 2.4 + twist * .55 + (n3 - .5) * .7) + isM(LUNG, WET, GUT) * (n2 - .5) * 3 + isM(FAT) * ((n3 - .5) * 1.6) + (isM(WET) & ~drowned) * ((n3 - .5) * 1.8 - 3 * np.exp(-(V / .13) ** 2)) - cells * 2.6 * isM(LUNG) - cells * 1.5 * drowned + isM(IRON, GOLD) * ((n3 - .5) * 2 + (n2 - .5) * 1.6) + isM(HIDE) * ((n2 - .5) * 5 + (n3 - .5) * 1.4) + isM(ROOT) * fib(6, .1) * 1.1 + isM(PIT) * (n2 - .5) * 4
Zf = (Zs + D) * k; del twist, D; gx, gy = np.gradient(nd.gaussian_filter(Zf, .55 * k), axis=(1, 0)); nz = 1 / np.sqrt(1 + gx ** 2 + gy ** 2); nx, ny = -gx * nz, -gy * nz
ao = np.zeros_like(Zf)
for s, w in ((2.2, .5), (6, .45), (16, .4), (40, .32)): ao += w * np.clip((nd.gaussian_filter(Zf, s * k) - Zf) / (s * k) * 1.5, -.2, 1.1)
ao = np.clip(1.05 - ao * .80, .03, 1.12)
def dark(lx, ly, lz, n=34, step=2.4):                                                    # shadows cast along the relief
    s = np.zeros_like(Zf); l = np.hypot(lx, ly)
    for i in range(1, n): d = i * step * k * (1 + i * .03); X, Y = int(round(lx / l * d)), int(round(ly / l * d)); s = np.maximum(s, (np.roll(Zf, (-Y, -X), (0, 1)) - Zf - d * lz / l) / (3 * k + d * .10))
    return 1 - nd.gaussian_filter(np.clip(s, 0, 1), .8 * k)
key = (-.52, -.62, .59); sh = dark(*key); lam = np.clip(nx * key[0] + ny * key[1] + nz * key[2], 0, 1) * sh; hv = np.array([key[0], key[1], key[2] + 1]); hv /= np.linalg.norm(hv); sp = np.clip(nx * hv[0] + ny * hv[1] + nz * hv[2], 0, 1); rim = np.clip(nx * .86 + ny * .28 + .06, 0, 1) ** 2.2
C3 = {0: (.030, .020, .021), BONE: (.262, .204, .130), FLESH: (.112, .021, .017), SINEW: (.300, .165, .120), IRON: (.120, .110, .112), BLACK: (.050, .055, .072), WHITE: (.36, .315, .245), HEART: (.086, .014, .013), LUNG: (.215, .092, .072), WET: (.120, .014, .014), GUT: (.150, .092, .070), HIDE: (.165, .092, .060), ROOT: (.085, .060, .098), PIT: (.022, .014, .013), TOOTH: (.34, .25, .13), GOLD: (.235, .138, .045), FAT: (.205, .148, .078), VEIN: (.085, .016, .022)}
A = np.zeros((H, W, 3), np.float32)
for m, c in C3.items(): A[M == m] = c
own = isM(BONE, FLESH, SINEW, BLACK, WHITE, ROOT, TOOTH, GOLD, GUT, HEART, FAT); A *= (.72 + .56 * T[..., None] * own[..., None] + .28 * ~own[..., None]) * (.62 + .76 * n2[..., None])
old = np.clip((n1 * .55 + n2 * .6 - .5) * 3.4, 0, 1) * isM(BONE, TOOTH, WHITE, HIDE, GOLD); A = A * (1 - old[..., None] * .62) + f3([.17, .065, .035]) * old[..., None] * .62             # old blood in the bone
A *= 1 - .8 * np.clip(crack + pits * .7, 0, 1)[..., None]; low = np.clip(1.02 - ao, 0, 1)[..., None]; A = A * (1 - low * .75 * isM(BONE, TOOTH, GOLD, WHITE)[..., None]) + f3([.060, .024, .014]) * low * .75 * isM(BONE, TOOTH, GOLD, WHITE)[..., None]          # dirt of a thousand years where no hand comes
film = np.clip((noise((H, W), 22 * k, 5, 41) - .50) * 3.2, 0, 1) * isM(FLESH) * (.18 + .30 * np.clip(np.sin(V * 9 + Q * 40) + .2, 0, 1)); A = A * (1 - film[..., None]) + f3([.235, .130, .098]) * film[..., None]                     # the skin of a muscle, left on in places
marble = np.clip((noise((H, W), 11 * k, 5, 43) - .52) * 3, 0, 1) * (isM(HEART) * .28 + isM(FLESH) * .55 * np.clip(np.sin(V * 23 + Q * 70 + n2 * 4) * 1.6 - .5, 0, 1)); A = A * (1 - marble[..., None]) + f3([.255, .165, .085]) * marble[..., None]
bruise = np.clip((noise((H, W), 40 * k, 4, 47) - .52) * 7, 0, 1) * isM(GUT, LUNG, HEART, SINEW) * .62; A = A * (1 - bruise[..., None]) + f3([.062, .020, .032]) * bruise[..., None]; A *= 1 - .55 * cells[..., None]
runs = np.clip((noise((H, W), 3.4 * k, 3, 21, 14) * .34 + noise((H, W), 44 * k, 5, 22) * .52 + noise((H, W), 9 * k, 3, 23, 3) * .14 - .515 - .05 * np.clip(-ny, 0, 1) + .08 * np.clip(1 - ao, 0, 1)) * 15, 0, 1); fresh = runs * isM(BONE, FLESH, SINEW, WHITE, HIDE, TOOTH, GOLD, GUT, FAT); A = A * (1 - fresh[..., None] * .86) + f3([.105, .008, .008]) * fresh[..., None] * .86   # it runs down, it does not lie there like paint
A[drowned] = A[drowned] * [.32, 1.6, 1.9] + [.030, .042, .048]
del film, marble, bruise, runs, own, low, old; wet = isM(FLESH) * .42 + isM(HEART, WET, VEIN) * 1.0 + isM(GUT, LUNG, FAT) * .75 + isM(SINEW) * .4 + isM(BONE, TOOTH) * .16 + isM(IRON) * .5 + isM(GOLD) * .8 + isM(BLACK) * .55 + isM(ROOT) * .25 + isM(HIDE) * .15 + fresh * .8
wet = wet.astype(np.float32); L = A * (lam[..., None] * f3([1.75, 1.40, 1.02]) * 1.22 + ao[..., None] * f3([.17, .13, .16]) * 1.1 + rim[..., None] * ao[..., None] * f3([.26, .42, .62]) * .95)
L += (sp ** 30 * sh * wet * .035)[..., None] * f3([1., .80, .66]) + (sp ** 170 * sh * wet * np.clip(n3 * 2.4 - .5, 0, 1) * .95)[..., None] * f3([1, .9, .8]) + (rim ** 2 * wet * ao * .16)[..., None] * f3([.5, .75, 1.])
def lamp(x, y, z, r, c, g):                                                              # lights inside it
    global L; dx, dy, dz = (x - X), (y - Y), (z - Zs); d = np.sqrt(dx ** 2 + dy ** 2 + dz ** 2) + 1; f = np.clip((nx * dx + ny * dy + nz * dz) / d * .75 + .25, 0, 1) / (1 + (d / r) ** 2) * g; L += (A + .02) * (f * ao)[..., None] * np.array(c)
lamp(-60, 6, 80, 62, (1, .16, .08), 1.5); lamp(-40, -319, 26, 11, (1, .42, .1), 7); lamp(40, -319, 26, 11, (1, .42, .1), 7); lamp(-112, -20, 46, 44, (1, .40, .16), .7); lamp(108, -10, 50, 56, (.35, .7, .9), .8); lamp(92, 176, 24, 44, (.30, 1, .60), 1.5); lamp(-90, 190, 50, 60, (.7, 1, .4), .5); lamp(0, 520, 10, 120, (.42, .30, .8), 1.5); lamp(0, -470, 0, 150, (1, .72, .28), 2.6)
del lam, sp, rim, sh; ht = isM(HEART) * np.clip(1 - np.hypot(X + 60, Y - 8) / 62, 0, 1); L += (ht ** 1.4 * (.45 + .55 * n2))[..., None] * f3([.085, .010, .005]); eye = isM(GOLD) & (np.abs(np.abs(X) - 40) < 8) & (np.abs(Y + 319) < 8); L[eye] += ((np.exp(-(np.hypot(np.abs(X) - 40, Y + 319) / 3.4) ** 2) * (.5 + n3))[..., None] * f3([7.5, 2.6, .35]))[eye]
sm = noise((H, W), 210 * k, 6, 33); vig = np.clip(1.15 - np.hypot(X / 610, (Y - 20) / 700) ** 2.6, 0, 1); glow = np.exp(-(np.hypot(X / 250, (Y + 90) / 330)) ** 2); back = (sm[..., None] ** 2.2 * f3([.120, .046, .044]) + glow[..., None] * sm[..., None] * f3([.115, .038, .030])) * bg[..., None]
depth = np.clip((Zs + 95) / 75, 0, 1)[..., None]; L = L * (.42 + .58 * depth) + back; B = nd.gaussian_filter(np.clip(L - .62, 0, 3), (9 * k, 9 * k, 0)); L = (L + B * .5) * (.35 + .65 * vig)[..., None]
L = L * .74; O = L * (2.51 * L + .03) / (L * (2.43 * L + .59) + .14); O = np.clip(O, 0, 1) ** (1 / 1.95); del L, B, back, depth, vig, sm, glow; g = O.mean(-1, keepdims=True); O = g + (O - g) * .90; O += (np.random.default_rng(2).random((H, W, 1), np.float32) - .5) * .018
Image.fromarray((np.clip(O, 0, 1) * 255).astype(np.uint8)).save(sys.argv[1], quality=86, method=6)
if W > 2080 and sys.argv[1].endswith('.webp'):                                          # the game's own: one picture without steps in its edges, and four quarters twice as fine for close up (<name>_0..3)
    a = Image.fromarray((np.clip(O, 0, 1) * 255).astype(np.uint8)); a.resize((W // 2, H // 2), Image.LANCZOS).save(sys.argv[1], quality=84, method=6); s = nd.gaussian_filter(np.clip(O, 0, 1), (.6, .6, 0)); a = Image.fromarray((s * 255).astype(np.uint8))
    for i in range(4): x, y = i % 2 * W // 2, i // 2 * H // 2; a.crop((x, y, x + W // 2, y + H // 2)).save(sys.argv[1].replace('.webp', f'_{i}.webp'), quality=76, method=6)
