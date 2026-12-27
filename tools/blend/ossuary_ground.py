"""What one stands on in the Hanging Ossuary, painted here: coffin lids laid side by side and lashed, shrouds sewn into one another, an iron grating with nothing under it. Same sheets as tools/borrow/heath.py makes.

    python tools/blend/ossuary_ground.py [oss_lids oss_shroud oss_grate]"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from PIL import Image
from heath import ROOT, S, LUM, g, step, pic, blot, tint, out
Y, X = np.mgrid[0:S, 0:S].astype(float)
wrap = lambda d: (d + S / 2) % S - S / 2
def rope_over(c, h, r, y0, w, pale, wob=2.):
    """A cord as thick as a wrist, straight across the sheet: strands that lean, a lit back, its own shadow under it."""
    y = wrap(Y - y0 - wob * np.sin(X / S * 6.283 * 3 + r.uniform(0, 6))); k = np.clip(1 - (y / w) ** 2, 0, 1) ** .5; st = .5 + .5 * np.sin((X * 1.0 + y * 1.5) / S * 6.283 * 38); on = np.abs(y) < w; sh = np.clip(1 - np.abs(y - w * .7) / (w * 1.9), 0, 1) * .65; c = c * (1 - sh * ~on)[..., None]; q = (.30 + .55 * k + .30 * (st - .5) * k)[..., None] * np.array(pale); return np.where(on[..., None], q, c), np.where(on, .72 + .28 * k * (.7 + .3 * st), h)
def lids():
    """Two rows of eight coffin lids, head to foot and foot to head, so that the shoulders of one fill the waist of the next. No two from the same carpenter, but all of them have been walked on for as long. Eight, because the game lays the sheet over itself again three lids along and one row on (kit.rows .5): then shoulders still meet waists."""
    r = np.random.default_rng(3); planks, tar = pic('p2/p2_oak_planks'), pic('p2/p2_tar_boards'); lp = np.rot90(planks @ LUM); lp = (lp - lp.mean()) / lp.std(); lt = np.rot90(tar @ LUM); lt = (lt - lt.mean()) / lt.std(); fine = blot(5, 3) * .5; grain = g(r.normal(size=(S, S)) * 1., 1.); grain = np.stack([np.roll(grain, k, 0) for k in range(-14, 15)]).mean(0); grain = grain / grain.std()
    c = np.zeros((S, S, 3)) + np.array([.012, .011, .013]); h = np.zeros((S, S)); N = 8; W = S / N; H = S / 2; WOOD = [(0.201, 0.201, 0.149), (0.209, 0.209, 0.157), (0.193, 0.195, 0.147), (0.203, 0.202, 0.149), (0.189, 0.192, 0.147), (0.198, 0.196, 0.142), (0.207, 0.209, 0.160), (0.192, 0.190, 0.139)]          # grey, and near one another: people have to stand out against it, and the moon makes mauve of any brown
    for j in range(2):
        for i in range(N):
            up = (i + j) % 2; cx, cy = (i + .5) * W + r.normal(0, 1.6), (j + .5) * H + r.normal(0, 4); a = r.normal(0, .010); dx, dy = wrap(X - cx), wrap(Y - cy); u = dx * np.cos(a) - dy * np.sin(a); v = dx * np.sin(a) + dy * np.cos(a); v = v if up else -v; v = v / (H * .472)                    # v: -1 the head, +1 the feet
            wide = np.interp(v, [-1, -.42, 1], [.335, .555, .32]) * W; e = np.minimum(wide - np.abs(u), (1 - np.abs(v)) * H * .472); on = e > 0
            if not on.any(): continue
            lip = step(e, 3, 9) - .0; crown = step(e, 11, 20); inner = step(e, 26, 31) * 0; col = np.array(WOOD[r.integers(0, len(WOOD))]) * r.uniform(.965, 1.035); L = lp if r.random() < .6 else lt; oy, ox = r.integers(0, S, 2); tex = np.roll(np.roll(L, oy, 0), ox, 1) * .045 + np.roll(grain, ox, 1) * .045 + fine * .035; seams = np.minimum(np.abs(u - W * .02 - r.normal(0, 2)), np.abs(np.abs(u) - W * .30)); crack = np.clip(1 - seams / 1.7, 0, 1); edge = np.clip(1 - np.abs(e - 15) / 3.2, 0, 1); worn = np.clip(blot(int(r.integers(1, 90)), 34) * .5 + .3, 0, 1) * step(e, 2, 30)
            q = col * (1 + tex)[..., None] * (.62 + .22 * lip + .26 * crown)[..., None]; q = q * (1 - crack * .72)[..., None] * (1 - edge * .45)[..., None]; q = q * (1 + worn * .14)[..., None] + np.array([.012, .011, .009]) * worn[..., None]; z = .30 + .22 * lip + .30 * crown + tex * .10 - crack * .25 - edge * .12
            for vv, uu in [(s * .90, t * .24) for s in (-1, 1) for t in (-1, 1)] + [(-.42, t * .52) for t in (-1, 1)] + [(.28, t * .42) for t in (-1, 1)]:            # nails with the heads rusted off
                d = np.hypot(u - uu * W, (v - vv) * H * .480); m = d < 3.4; q[m] = np.array([.13, .075, .050]) * (1.3 - d[m] / 5)[:, None]; z[m] = .95; b = np.clip(1 - np.hypot(u - uu * W, (v - vv - .035) * H * .480 * .45) / 8, 0, 1) * .5; q = q * (1 - b[..., None]) + np.array([.10, .055, .038]) * b[..., None]
            k = (i * 3 + j * 5) % 8
            if k == 1 and j: d = np.maximum(np.abs(u) / (W * .19), np.abs(v + .46) * H * .48 / (W * .13)); m = d < 1; q[m] = np.array([.26, .225, .185]) * (.75 + .35 * tex[m] + .2 * (d[m] > .82))[:, None]; z[m] = .9; s_ = (np.abs(((v + .46) * H * .48 + W * .06) % (W * .05) - W * .02) < 1.2) & (np.abs(u) < W * .13) & (d < .75); q[s_] *= .6                     # a plate with a name nobody reads
            if k == 4:                                                            # a mark for whoever carries it: two strokes of white
                m = ((np.abs(u) < 4.5) & (v > -.72) & (v < .30)) | ((np.abs((v + .36) * H * .48) < 4.5) & (np.abs(u) < W * .30)); p_ = np.clip(.75 + fine * .5, .1, 1) * m; q = q * (1 - p_[..., None] * .4) + np.array([.30, .285, .25]) * p_[..., None] * .4
            if k == 6 and not j:                                                  # one that is broken: a board of it has gone down, and one sees where
                m = (np.abs(u - W * .15) < W * (.115 + .035 * np.sin(v * 31 + 1) * np.clip(blot(9, 9), -1, 1))) & (np.abs(v + .08 + .10 * np.clip(blot(14, 7), -1, 1)) < .24); q[m] = (.012, .011, .013); z[m] = 0; e_ = np.clip(1 - np.abs(np.maximum(np.abs(u - W * .15) / (W * .115), np.abs(v + .08) / .24) - 1.12) / .14, 0, 1); q = q * (1 + (.22 * e_ * ~m)[..., None])
            if k == 3 and j: q = q * np.array([1.16, 1.09, .98])                  # one of new wood
            if k == 2 and j:                                                      # one with a name burnt into it, three letters and the beginning of a fourth
                m = np.zeros((S, S), bool)
                for (ua, va), (ub, vb) in (((-.17, -.62), (-.17, -.42)), ((-.17, -.62), (-.08, -.42)), ((-.08, -.42), (-.08, -.62)), ((-.02, -.62), (-.02, -.42)), ((-.02, -.62), (.06, -.62)), ((-.02, -.53), (.05, -.53)), ((-.02, -.42), (.06, -.42)), ((.11, -.62), (.11, -.42)), ((.11, -.42), (.18, -.42)), ((.24, -.62), (.24, -.48))):
                    A_, B_ = np.array([ua * W, va * H * .48]), np.array([ub * W, vb * H * .48]); D_ = B_ - A_; t_ = np.clip(((u - A_[0]) * D_[0] + (v * H * .48 - A_[1]) * D_[1]) / (D_ @ D_), 0, 1); m |= np.hypot(u - A_[0] - t_ * D_[0], v * H * .48 - A_[1] - t_ * D_[1]) < 2.6
                q[m] *= .60; z[m] -= .1
            c[on] = q[on]; h[on] = z[on]
    for y0 in (0, S * .5): c, h = rope_over(c, h, r, y0 + 9, 8.5, (.300, .262, .205)); c, h = rope_over(c, h, r, y0 - 10, 7.5, (.265, .232, .180))
    dirt = step(blot(44, 60), .5, 1.7)[..., None] * .55; c = c * (1 - dirt) + c * np.array([.55, .50, .52]) * dirt; bl = step(blot(61, 40), 1.75, 2.3)[..., None] * .7; c = c * (1 - bl) + np.array([.085, .020, .018]) * bl; return np.clip(c * 1.02, 0, 1), h
def shroud():
    """Nine shrouds sewn edge to edge with cord and drawn tight over the boards. Whoever they came off had been lying in them for a while."""
    r = np.random.default_rng(12); a = pic('p2/p2_hessian'); l = a @ LUM; l = (l - l.mean()) / l.std(); n = 9; P = np.array([((i % 3 + .5 + r.uniform(-.28, .28)) / 3 * S, (i // 3 + .5 + r.uniform(-.28, .28)) / 3 * S) for i in range(n)]); wx, wy = blot(7, 60) * 13, blot(8, 60) * 13; D = np.stack([np.maximum(np.abs(wrap(X + wx - x)) * 1.0, np.abs(wrap(Y + wy - y)) * .92) + .35 * np.hypot(wrap(X + wx - x), wrap(Y + wy - y)) for x, y in P]); o = np.argsort(D, 0); near = np.take_along_axis(D, o[:2], 0); seam = near[1] - near[0]; who = o[0]
    COL = np.array([(.335, .305, .250), (.300, .262, .210), (.360, .328, .272), (.275, .252, .222), (.325, .282, .220), (.300, .288, .265), (.345, .305, .240), (.255, .222, .190), (.318, .300, .268)]); c = COL[who]; f = np.zeros((S, S))
    for i in range(n):
        t = r.uniform(0, 3.14); u = np.cos(t) * X + np.sin(t) * Y; q = np.abs(blot(20 + i, 30)); folds = np.clip(1 - q / .16, 0, 1) * .8 + .5 * np.sin(u / S * 6.283 * r.integers(3, 7) + blot(40 + i, 70) * 1.7); f = np.where(who == i, folds, f)
    c = c * (1 + l * .10 + f * .13)[..., None]; h = .45 + f * .16 + l * .05; k = np.clip(1 - seam / 13, 0, 1); c = c * (1 - .55 * np.clip(1 - np.abs(seam - 2) / 7, 0, 1))[..., None]; h = h + .28 * np.clip(1 - np.abs(seam - 13) / 9, 0, 1) - .3 * np.clip(1 - seam / 4, 0, 1)
    # the stitches: across the seam, every hand's breadth
    ys, xs = np.where((seam < 2.0)); pick_ = r.permutation(len(ys)); done = np.zeros((S // 16 + 1, S // 16 + 1), bool); gx, gy = np.roll(seam, -3, 1) - np.roll(seam, 3, 1), np.roll(seam, -3, 0) - np.roll(seam, 3, 0); dgx, dgy = g(np.abs(gx), 6), g(np.abs(gy), 6)
    for q in pick_:
        y, x = ys[q], xs[q]
        if done[y // 16, x // 16]: continue
        done[y // 16, x // 16] = True; vx, vy = dgx[y, x], dgy[y, x]; d = np.hypot(vx, vy) + 1e-6; vx, vy = vx / d, vy / d; s = r.normal(0, .3); vx, vy = vx - s * vy, vy + s * vx
        for t in np.arange(-13, 13, .6):
            for w in np.arange(-2.4, 4.3, .7):
                yy, xx = int(y + vy * t + vx * w) % S, int(x + vx * t - vy * w) % S
                if w <= 2.4: c[yy, xx] = np.array([.50, .41, .28]) * (.55 + .5 * (1 - (w / 2.4) ** 2)) * (.9 + .2 * np.sin(t * 1.4)); h[yy, xx] = .95
                else: c[yy, xx] *= .6
    st = step(blot(71, 70), .6, 1.7)[..., None] * .65; c = c * (1 - st) + c * np.array([.62, .50, .38]) * st; ring = np.clip(1 - np.abs(blot(71, 70) - .75) / .10, 0, 1)[..., None] * .35; c = c * (1 - ring) + np.array([.15, .095, .06]) * ring; bl = step(blot(77, 34), 1.35, 1.8)[..., None] * .85; c = c * (1 - bl) + np.array([.10, .022, .018]) * bl; return np.clip(c, 0, 1), np.clip(h, 0, 1)
def grate():
    """Flat bars one way, twisted rods the other, eaten by rust; and between them what is under all of it, which is nothing, and very far down a light."""
    r = np.random.default_rng(21); rust = pic('p2/p2_heavy_rust'); lr = rust @ LUM; lr = (lr - lr.mean()) / lr.std(); N, M = 12, 8; void = np.array([.012, .011, .030]) * (1 + .5 * blot(5, 60))[..., None]; c = np.clip(void, 0, 1); h = np.zeros((S, S))
    for _ in range(9): x, y, s = r.uniform(0, S), r.uniform(0, S), r.uniform(3, 7); d = np.hypot(wrap(X - x), wrap(Y - y)); c = c + np.exp(-(d / s) ** 2)[..., None] * np.array([.34, .19, .07]) * r.uniform(.3, 1.)
    col = tint(rust, (.060, .048, .044), (.185, .118, .084), .9) * np.array([1., .98, 1.02])
    def bar(q, w, twist, base, c, h):
        k = np.clip(1 - np.abs(q) / w, 0, 1); on = k > 0; e = np.clip(1 - np.abs(np.abs(q) - w * .86) / 2.4, 0, 1); z = (.8 + (.42 * np.sin(twist) if twist is not None else 0) * k ** .5) * (.75 + .45 * k ** .4); v = col * z[..., None] + e[..., None] * np.array([.066, .058, .052]) * .8; sh = np.clip(1 - np.abs(q - w * 1.25) / (w * .9), 0, 1) * .5; c = c * (1 - (sh * ~on)[..., None]); return np.where(on[..., None], v, c), np.where(on, base + .2 * k ** .4 + .04 * lr, h)
    qx = (X / S * M) % 1 - .5; c, h = bar(qx * S / M, 10., (Y / S * 6.283 * 26 + qx * 9), .45, c, h); qy = (Y / S * N) % 1 - .5; c, h = bar(qy * S / N, 14., None, .68, c, h); d = np.hypot(qx * S / M, qy * S / N); m = d < 9; c[m] = (col * 1.35)[m]; h[m] = 1; frame = np.minimum(np.abs(wrap(X)), np.abs(wrap(Y))); c, h = bar(np.where(np.abs(wrap(X)) < np.abs(wrap(Y)), wrap(X), wrap(Y)), 26., None, .74, c, h)
    for k in range(16):
        for x, y in ((0, (k + .5) / 16 * S), ((k + .5) / 16 * S, 0)): d = np.hypot(wrap(X - x), wrap(Y - y)); m = d < 9; c[m] = (col * (1.7 - d / 14)[..., None])[m]; h[m] = 1
    lost = step(blot(33, 26), 1.7, 2.2)[..., None]; c = c * (1 - lost * .45) + np.array([.10, .021, .018]) * lost * .45; return np.clip(c, 0, 1), np.clip(h, 0, 1)
def far_in(m, n):
    """Of the holes only those that are wide: their middle, and round it as far as they went."""
    if not n: return m
    from scipy import ndimage as nd; w = np.pad(m, 40, mode='wrap'); d = nd.distance_transform_edt(w) > n; return (nd.distance_transform_edt(~d) < n - 1)[40:-40, 40:-40] & m
def through(n, h, floor=.34):
    """The heights as they were built and not as the light guesses them: nought where there is nothing, and well over it wherever a foot finds something (kit.thru in world/build.js looks at this). Between lids that lie close there is something, dark as a joint: only where a hand goes through does one see down. A thousand slots with the light of the deep in them were a thousand pale splinters."""
    f = os.path.join(ROOT, f'assets/tex/{n}_c.webp'); a = np.array(Image.open(f).convert('RGBA')); gone = h < .04; slot = gone.copy(); gone = far_in(gone, 9 if n == 'oss_lids' else 0); a[..., 3] = np.round(np.where(gone, 0, np.where(slot, .27, floor + (1 - floor) * np.clip(h, 0, 1))) * 255); Image.fromarray(a, 'RGBA').save(f, quality=84, method=5, exact=True); print(n, 'open', round(float(gone.mean()), 3))
if __name__ == '__main__':
    J = dict(oss_lids=(lids, 1.05, .86), oss_shroud=(shroud, .85, .95), oss_grate=(grate, 1.1, .66))
    for n in sys.argv[1:] or list(J): f, k, q = J[n]; c, h = f(); out(n, c, k, q, None); through(n, h)
