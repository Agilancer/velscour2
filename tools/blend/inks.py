"""The ground of the Sealed Sanctuary, painted here: flagstones under lime dust, the same under what has come down from the walls, scrubbed boards, a floor papered with leaves out of books,
and the limewash of the walls. The sheets the bodies and the furniture are painted from are made here too (tools/blend/tex): plaster, plaster with ink in it, vellum, a written leaf, ink.

    python tools/blend/inks.py [inkflag inkdust inkboard inkleaf limewash | plaster stain vellum script scrawl tally ink]"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter1d
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, blot, out
import hides
from hides import cloud, st, mix, ridge
BLACK, WAX = np.array([.022, .021, .026]), np.array([.40, .055, .035])
def up(a): return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).resize((S, S), Image.LANCZOS)).astype(float) / 255
def noise(seed, lo, hi, p=1.):
    r = np.random.default_rng(seed); k = np.fft.fftfreq(S) * S; q = np.hypot(k[:, None], k[None]); w = np.where((q >= lo) & (q <= hi), 1 / np.maximum(q, 1) ** p, 0); z = np.fft.ifft2(np.fft.fft2(r.normal(size=(S, S))) * w).real; return z / z.std()

# ------------------------------------------------------------------------------------------------ a hand that writes: minims, bows and hairlines, no letter of any tongue
def letter(d, x, y, h, r, ink, w):
    """One letter of black script h high with its foot on y; returns how wide it was."""
    k = r.integers(0, 7); t = max(1, h * .17)
    def stem(x0, a=0., b=1.): d.line([(x0 + t * .4, y - h * b), (x0, y - h * a)], fill=ink, width=int(round(w)))
    def foot(x0, q): d.line([(x0 - t * .5, y - h * q + t * .4), (x0 + t * .9, y - h * q - t * .5)], fill=ink, width=max(1, int(w * .7)))
    n = [1, 2, 3, 2, 2, 1, 2][k]
    for i in range(n): X = x + i * h * .34; tall = r.random() < .16; stem(X, -(.42 if r.random() < .10 else 0), 1.65 if tall else 1.); foot(X, 0); foot(X, 1.65 if tall else 1.)
    if k in (3, 4): d.line([(x, y - h), (x + h * .34, y - h * .84)], fill=ink, width=max(1, int(w * .7))); d.line([(x, y - h * .08), (x + h * .34, y)], fill=ink, width=max(1, int(w * .7)))
    if k == 6: d.line([(x, y - h * .5), (x + h * .36, y - h * .62)], fill=ink, width=max(1, int(w * .5)))
    return n * h * .34 + h * .12
def leaf(w, h, seed, rows=14, red=.10, margin=.12, two=False, ss=3):
    """A written leaf: (h, w, 4), ink and how much of it. Lines, words, a red letter where a verse begins, now and then a drop, a line struck out."""
    r = np.random.default_rng(seed); W, H = w * ss, h * ss; im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); ink = (8, 8, 11, 235); wax = (118, 20, 12, 240); L = H * (1 - 2 * margin) / rows; x0s = [W * margin] if not two else [W * margin, W * .54]; wide = W * (1 - 2 * margin) if not two else W * .36
    for x0 in x0s:
        big = 0
        for k in range(rows):
            y = H * margin + (k + .78) * L; x = x0; e = L * .46
            if r.random() < red and k < rows - 2 and not big: s = L * 1.7; d.rectangle([x, y - e * 1.3, x + s, y - e * 1.3 + s], outline=wax, width=max(2, int(L * .09))); d.ellipse([x + s * .22, y - e * 1.3 + s * .15, x + s * .8, y - e * 1.3 + s * .85], outline=wax, width=max(2, int(L * .26))); big = 2; bx = s * 1.18
            if big: x += bx; big -= 1
            stop = x0 + wide * (1 if r.random() < .86 else r.uniform(.3, .8)); first = x
            while x < stop - e:
                for _ in range(r.integers(2, 7)):
                    x += letter(d, x, y + r.normal(0, L * .012), e, r, ink, e * .20)
                    if x > stop: break
                x += e * .42
            if r.random() < .05: d.line([(first, y - e * .45), (x, y - e * .5)], fill=ink, width=max(2, int(e * .16)))
    for _ in range(r.integers(0, 4)): a, b, q = r.uniform(0, W), r.uniform(0, H), r.uniform(.004, .02) * W; d.ellipse([a - q, b - q, a + q, b + q], fill=ink)
    return np.asarray(im.resize((w, h), Image.LANCZOS)).astype(float) / 255
def laid(c, h, page, x, y, a, lift=None, base=None):
    """A leaf glued to a sheet at x, y (its middle), turned by a, going over the edge of the picture and in again on the other side."""
    H, W = page.shape[:2]; R = int(np.hypot(W, H) / 2 + 3); Y, X = np.mgrid[-R:R, -R:R]; u, v = X * np.cos(a) + Y * np.sin(a) + W / 2, -X * np.sin(a) + Y * np.cos(a) + H / 2; U, V = np.floor(u).astype(int), np.floor(v).astype(int); m = (U >= 0) & (U < W) & (V >= 0) & (V < H); P = page[V[m], U[m]]; j, i = (Y[m] + int(y)) % S, (X[m] + int(x)) % S; k = P[:, 3:]; c[j, i] = c[j, i] * (1 - k) + P[:, :3] * k
    if lift is not None: h[j, i] = lift
    return c, h
def blocks(n, seed, gap, jit=.0, rows=None):
    """Flags in courses, joints wandering a little: how far from the joint (0..1), a number for every stone."""
    r = np.random.default_rng(seed); rows = rows or n; wx, wy = noise(seed + 1, 2, 9) * .010 * S * jit, noise(seed + 2, 2, 9) * .010 * S * jit; wx, wy = wx + noise(seed + 7, 12, 50, .8) * .7, wy + noise(seed + 8, 12, 50, .8) * .7; Y, X = np.mgrid[0:S, 0:S].astype(float); y = (Y + wy) % S / S * rows; row = np.floor(y).astype(int) % rows; far = np.minimum(y % 1, 1 - y % 1) / rows * S; ids = np.zeros((S, S), int)
    for k in range(rows):
        m = row == k; cut = (np.arange(n) + r.uniform(-.22, .22, n)) / n + r.uniform(0, 1); cut = np.sort(cut % 1); x = ((X[m] + wx[m]) % S) / S; q = np.searchsorted(cut, x) % n; lo, hi = cut[(q - 1) % n], cut[q]; a = (x - lo) % 1 * S; b = (hi - x) % 1 * S; far[m] = np.minimum(far[m], np.minimum(a, b)); ids[m] = k * 97 + q
    return step(far, gap, gap * 3.2), ids
def stones(dark, pale, seed, gap=1.5):
    e, ids = blocks(4, seed, gap, .22); r = np.random.default_rng(seed + 5); own = r.uniform(-1, 1, ids.max() + 1)[ids]; hue = r.normal(0, 1, ids.max() + 1)[ids]; n = noise(seed + 3, 2, 12) * .5 + noise(seed + 4, 20, 90, .5) * .16 + noise(seed + 6, 120, 400, 0) * .07; t = np.clip(.52 + .15 * n + .13 * own, 0, 1)[..., None]; c = np.array(dark) * (1 - t) + np.array(pale) * t; c = c * (1 + hue[..., None] * np.array([.022, .0, -.028])); return c, e, .62 + .12 * n * .5 + .10 * own, own
SEAM = np.array([.118, .102, .084])

def inkflag():
    """Flagstones under a hundred years of lime dust: broad and calm, the joints brown and thin. What is black on this floor is ink, and stands in it."""
    c, e, h, own = stones((.262, .238, .200), (.372, .346, .296), 11); dust = step(noise(41, 1.5, 6) * .95 + noise(42, 6, 26, .8) * .30, .0, 1.9)[..., None] * .50; c = c * (1 - dust) + np.array([.425, .402, .348]) * dust; tread = step(noise(48, 1.5, 5), .4, 1.8)[..., None] * .22; c = c * (1 - tread) + np.array([.262, .246, .214]) * tread
    crack = g(ridge_(43, 4, 14, .026) * step(noise(44, 2, 6), .6, 1.4), .8); c = c * (1 - .42 * crack[..., None]); k = g(1 - e, .8)[..., None]; c = c * (1 - k) + SEAM * k; soot = (g(1 - e, 7) * step(noise(47, 2, 6), .7, 1.6))[..., None]; c = c * (1 - .55 * np.clip(soot * 1.6, 0, 1)); return c, np.clip(h * (.35 + .65 * e), 0, 1)
def ridge_(seed, lo, hi, w): return 1 - step(np.abs(noise(seed, lo, hi, 1.1)), 0, w)
def inkdust():
    """The lime they had left over, and what has come down from the walls since: a crust over the same flags, trodden to flour, with flakes in it as large as a hand."""
    c, e, h, own = stones((.255, .232, .196), (.350, .326, .280), 11); k = g(1 - e, .8)[..., None]; c = c * (1 - k) + SEAM * k; n = noise(51, 1.5, 7) * .8 + noise(52, 8, 34, .7) * .42; d = step(n, -1.25, .15)[..., None] * .90; flour = np.array([.452, .428, .372]) * (1 + .040 * noise(53, 3, 20)[..., None] + .020 * noise(54, 60, 240, .1)[..., None]); c = c * (1 - d) + flour * d
    f, ids = blocks(26, 57, 3.5, 1.4); r = np.random.default_rng(58); on_ = (r.random(ids.max() + 1) < .13)[ids] * step(noise(56, 2, 8), .1, .9); lit = (r.uniform(.94, 1.12, ids.max() + 1))[ids][..., None]; m = (f * on_)[..., None]; sh = np.roll(g(m[..., 0], 1.6), (3, 2), (0, 1))[..., None]; c = c * (1 - .42 * sh * (1 - m)); c = c * (1 - m) + np.array([.515, .490, .430]) * lit * m
    drag = g(ridge_(55, 2, 6, .10), 2.5)[..., None] * .16; return np.clip(c * (1 - drag), 0, 1), np.clip(h * .5 + .3 * d[..., 0] + .25 * m[..., 0], 0, 1)
def inkboard():
    """The floor of the rooms where they worked: oak, scrubbed with sand every Saturday, and what sand does not take out."""
    r = np.random.default_rng(81); N = 7; Y, X = np.mgrid[0:S, 0:S] / S; w = X * N + .012 * noise(82, 2, 6); k = np.floor(w).astype(int) % N; f = w % 1; cut = r.uniform(0, 1, N)[k]; v = (Y + cut) % 1; far = np.minimum(np.minimum(f, 1 - f) / N * S, np.minimum(v, 1 - v) * S); own = r.uniform(-1, 1, N)[k]; e = step(far, 1.0, 3.4)
    q = np.random.default_rng(84).normal(size=(S, S)); from scipy.ndimage import gaussian_filter as gf; a = gf(q, (46, 1.1), mode='wrap'); b = gf(np.roll(q, 311, 0), (90, 3.6), mode='wrap'); a, b = a / a.std(), b / b.std(); t = np.clip(.5 + .15 * a + .13 * b + .16 * own, 0, 1)[..., None]; c = np.array([.182, .140, .104]) * (1 - t) + np.array([.352, .292, .224]) * t
    scrub = (step(noise(85, 1.5, 6), .0, 1.7) * .45)[..., None]; c = c * (1 - scrub) + np.array([.385, .340, .278]) * scrub * (1 + .05 * a[..., None]); st_ = step(noise(86, 2, 9) * .8 + noise(87, 12, 60, .7) * .2, .9, 2.4)[..., None] * .30; c = c * (1 - st_) + (BLACK * 2.6 + .05 * t) * st_; c = c * (e * .86 + .14)[..., None]
    for i in range(N):
        x0 = (i + .5) / N
        for dx in (-.28, .28):
            for y in (cut_y(i, k, cut) + .018, cut_y(i, k, cut) - .018): dd = np.hypot(((X - x0 - dx / N + .5) % 1 - .5), ((Y - y + .5) % 1 - .5)) * S; m = step(dd, 4.2, 2.6)[..., None]; c = c * (1 - m) + np.array([.085, .066, .055]) * m
    return np.clip(c, 0, 1), np.clip((.55 + .1 * a * .4 + .06 * own) * e, 0, 1)
def cut_y(i, k, cut): return (1 - cut[k == i][0]) % 1
def inkleaf():
    """They ran out of parchment and went on with the floor: leaf beside leaf, glued down with size, trodden brown, written on again."""
    r = np.random.default_rng(61); c, e, h, own = stones((.170, .150, .122), (.290, .262, .215), 11); h = h * .35; N = 7; spots = [(x, y) for x in range(N) for y in range(N)]; r.shuffle(spots)
    for i, (x, y) in enumerate(spots * 2):
        w, q = int(r.uniform(.135, .175) * S), int(r.uniform(.17, .225) * S); L = leaf(w, q, 700 + i, rows=int(r.integers(9, 15)), red=.12, two=r.random() < .3, ss=3); n = r.uniform(.86, 1.10); base = np.array([.462, .438, .386]) * n * [1, r.uniform(.962, .985), r.uniform(.90, .96)]; Y, X = np.mgrid[0:q, 0:w]; edge = np.minimum.reduce([X, w - 1 - X, Y, q - 1 - Y]) / 9.; old = .70 + .30 * np.clip(edge, 0, 1) ** .6
        P = np.dstack([base * old[..., None] * (1 - L[..., 3:] * .84) + L[..., :3] * L[..., 3:] * .84, np.ones((q, w))]); a = r.normal(0, .16) + (np.pi / 2 if r.random() < .35 else 0); px, py = (x + r.uniform(.1, .9)) / N * S, (y + r.uniform(.1, .9)) / N * S; dark = np.zeros((q + 14, w + 14, 4)); dark[..., 3] = .34; c, _ = laid(c, h, dark, px + 2, py + 3, a); lift = .45 + .5 * (i / (2 * N * N)) + r.uniform(-.05, .05); c, h = laid(c, h, P, px, py, a, lift)
    wear = step(noise(62, 2, 9) * .8 + noise(63, 20, 160, .3) * .5, .1, 1.7)[..., None] * .60; c = c * (1 - wear) + c.mean() * np.array([.98, .87, .72]) * wear; w = step(noise(64, 2, 12) * .7 + noise(65, 12, 80, .7) * .3, 1.55, 1.80)[..., None]; c = c * (1 - w * .94) + BLACK * w; return np.clip(c, 0, 1), np.clip(h + noise(66, 60, 300, .1) * .03, 0, 1)
def limewash():
    """The wall under your hand: twenty coats of lime, flaking, brick where it has come off, ink on its way up."""
    e, ids = blocks(4, 21, 3.0, .7, rows=8); r = np.random.default_rng(22); own = r.uniform(-1, 1, ids.max() + 1)[ids]; n = noise(71, 2, 14) * .5 + noise(72, 24, 140, .5) * .35; brick = np.array([.285, .185, .135]) * (1 + .16 * own[..., None] + .10 * n[..., None]) * (.35 + .65 * e[..., None]); lime = np.array([.560, .522, .445]) * (1 + .055 * n[..., None] + .04 * noise(73, 100, 400, 0)[..., None]); off = step(noise(74, 2, 11) * .8 + noise(75, 16, 90, .6) * .38, 1.36, 1.46)[..., None]; rim = step(noise(74, 2, 11) * .8 + noise(75, 16, 90, .6) * .38, 1.05, 1.36)[..., None] * (1 - off); c = lime * (1 - rim * .20); c = c * (1 - off) + brick * off; h = .82 - .5 * off[..., 0] * (1 - .35 * e) + .04 * n
    crack = ridge_(76, 3, 14, .022) * step(noise(77, 2, 6), -.2, .9) * (1 - off[..., 0]); c = c * (1 - .72 * crack[..., None]); h = h - .22 * crack; grime = step(noise(78, 2, 7), .1, 1.8)[..., None] * .30; c = c * (1 - grime) + np.array([.25, .21, .165]) * grime; return np.clip(c, 0, 1), np.clip(h, 0, 1)

# ------------------------------------------------------------------------------------------------ sheets for things and bodies, 768 a side
def plaster(): c = np.ones((768, 768, 3)) * (.560, .532, .470); c = c * (1 + .04 * cloud(101, 2, 10)[..., None] + .022 * cloud(102, 40, 200, .2)[..., None]); c = mix(c, (.40, .365, .305), .34 * st(cloud(103, 1.5, 5), .5, 1.9)); c = mix(c, (.63, .61, .555), .45 * st(cloud(104, 3, 14), .6, 1.5)); return mix(c, (.21, .18, .15), .55 * ridge(105, 3, 11, .020) * st(cloud(106, 2, 5), .5, 1.2))
def stain():
    """Plaster the ink has got into: it runs, down and up, in a few places and there altogether."""
    c = plaster(); n = gaussian_filter1d(cloud(111, 5, 20, .6), 70, axis=0, mode='wrap'); n = n / n.std() + .8 * cloud(110, 1.5, 3); c = mix(c, (.20, .19, .19), .40 * st(n, 1.25, 1.75)); return mix(c, (.028, .027, .033), .97 * st(n + .08 * cloud(112, 14, 60, .5), 1.72, 1.84))
def coat_(seed, fallen, runs):
    """One wall, 4.7 m each way, its foot at the top of the sheet: lime over lime, quiet; pieces as large as a door leaf gone from it, brick under them; ink that has come up from the floor and stopped, and a little that came down from under the moulding."""
    M = 768 / 4.7; r = np.random.default_rng(seed); Y, X = np.mgrid[0:768, 0:768] / M; c = np.ones((768, 768, 3)) * (.565, .540, .482); c = c * (1 + .045 * cloud(seed + 1, 1.5, 6)[..., None] + .016 * cloud(seed + 2, 40, 200, .2)[..., None]); c = mix(c, (.44, .405, .345), .30 * st(cloud(seed + 3, 1.2, 4), .3, 1.8)); c = mix(c, (.64, .62, .57), .40 * st(gaussian_filter1d(cloud(seed + 4, 3, 12), 26, axis=1, mode='wrap') * 1.5, .5, 1.6)); c = mix(c, (.23, .20, .165), .60 * ridge(seed + 5, 2, 8, .015) * st(cloud(seed + 6, 1.5, 4), .5, 1.2))
    row = np.floor(Y / .135); bx = (X + (row % 2) * .165) / .33; own = r.uniform(-1, 1, (64, 32))[row.astype(int) % 64, np.floor(bx).astype(int) % 32]; e = np.minimum(np.minimum(bx % 1, 1 - bx % 1) * .33, np.minimum(Y % .135, .135 - Y % .135)); b = np.array([.270, .165, .118]) * (1 + .20 * own + .08 * cloud(seed + 7, 20, 90))[..., None]; b = mix(b, (.36, .33, .275), 1 - st(e, .006, .016)); w = cloud(seed + 8, 3, 9) * .5 + cloud(seed + 9, 12, 50, .7) * .16
    for x, y, rx, ry in fallen: d = np.hypot((X - x) / rx, (Y - y) / ry) + w * .34; on_ = st(-d, -1.0, -.965); lip = st(-d, -1.10, -1.0) * (1 - on_); dark = np.clip(np.roll(1 - on_, (-5, 3), (0, 1)) * on_, 0, 1); c = mix(c, (.68, .66, .61), .55 * lip); c = c * (1 - on_[..., None]) + b * on_[..., None]; c = c * (1 - .62 * dark[..., None])
    h = np.abs(gaussian_filter1d(r.normal(size=768), 9, mode='wrap')); h = h / h.max(); t = np.zeros(768)
    for x, q in runs: t = np.maximum(t, q * np.exp(-((X[0] - x) / .16) ** 2)); t = np.maximum(t, .55 * q * np.exp(-((X[0] - x - .22) / .10) ** 2))
    n = cloud(seed + 10, 10, 50, .7) * .05; foot = .10 + .20 * gaussian_filter1d(cloud(seed + 11, 2, 7)[300], 6, mode='wrap').clip(0) + t * (.75 + .5 * h); c = mix(c, (.250, .232, .215), .62 * st(foot + .28 + n * 2 - Y, 0, .30)); c = mix(c, (.030, .029, .035), .97 * st(foot + n - Y, -.012, .03))
    for x, q in runs[:1]: x += .9; l = .5 + .9 * q; m = st(.022 * (1 - np.clip((3.9 - Y) / l, 0, 1) * .7) - np.abs(X - x - .015 * np.sin(Y * 9 + seed)), -.004, .004) * st(Y, 3.9 - l, 3.92 - l) * st(3.95 - Y, 0, .02); c = mix(c, (.030, .029, .035), .95 * m)
    return c
def coat1(): return coat_(301, ((3.55, 2.75, .62, .85), (.55, 1.35, .30, .22)), ((1.3, 1.1), (3.9, .5)))
def coat2(): return coat_(331, ((.75, 3.2, .48, .55),), ((2.9, .8), (.6, .35)))
def coat3(): return coat_(361, ((4.1, 1.5, .40, .62), (3.3, 3.3, .22, .16)), ((.9, .6), (2.4, 1.3)))
def wool():
    """Undyed linen, woven in the house: threads one can see from near by, thicker ones here and there, pale and rather cold; grey where it was folded for years."""
    y, x = np.mgrid[0:768, 0:768] / 768.; u = 1.1 * cloud(161, 3, 16); a, b = np.sin(x * np.pi * 2 * 128 + u), np.sin(y * np.pi * 2 * 128 + u); t = np.where(np.sin(x * np.pi * 128 + u * .5) * np.sin(y * np.pi * 128 + u * .5) > 0, a, b); slub = gaussian_filter1d(cloud(168, 60, 300, 0), 26, axis=1, mode='wrap') * 3 + gaussian_filter1d(cloud(169, 60, 300, 0), 26, axis=0, mode='wrap') * 2.2
    c = np.ones((768, 768, 3)) * (.530, .515, .470); c = c * (1 + .070 * t + .050 * slub.clip(-2, 2) + .030 * cloud(163, 2, 10))[..., None]; c = mix(c, (.37, .35, .315), .42 * st(cloud(165, 2, 7), .6, 2.0)); return mix(c, (.60, .59, .55), .35 * st(cloud(166, 3, 12), .7, 1.7))
def starch():
    """The same, finer, boiled white and ironed: hardly a thread, sharp creases that cross one another."""
    y, x = np.mgrid[0:768, 0:768] / 768.; c = np.ones((768, 768, 3)) * (.600, .585, .535); c = c * (1 + .035 * np.sin(x * np.pi * 2 * 192) * np.sin(y * np.pi * 2 * 192) + .022 * cloud(171, 2, 8))[..., None]
    for k, (ax, n) in enumerate(((x, 3), (y, 2))): d = np.abs((ax * n + .010 * cloud(172 + k, 1.5, 4)) % 1 - .5) / n; c = c * (1 - .20 * np.exp(-(d / .0022) ** 2) + .07 * np.exp(-((d - .006) / .004) ** 2))[..., None]
    return mix(c, (.42, .37, .27), .40 * st(cloud(174, 2, 6), .7, 2.0))
def wax():
    """Sealing wax a few hundred years old: deep where it is thick, thumbs pressed into it while it was soft, dust in what they left."""
    r = np.random.default_rng(181); Y, X = np.mgrid[0:768, 0:768] / 768.; c = np.ones((768, 768, 3)) * (.225, .022, .016); c = c * (1 + .20 * cloud(182, 2, 9) + .10 * cloud(183, 12, 50, .6))[..., None]; c = mix(c, (.36, .040, .024), .55 * st(cloud(184, 3, 12), .5, 1.6)); c = mix(c, (.080, .010, .010), .60 * st(cloud(185, 3, 14), .6, 1.7))
    for _ in range(26):
        x, y, a = r.uniform(0, 1), r.uniform(0, 1), r.uniform(0, 3.14); dx, dy = (X - x + .5) % 1 - .5, (Y - y + .5) % 1 - .5; u, v = dx * np.cos(a) + dy * np.sin(a), -dx * np.sin(a) + dy * np.cos(a); q = np.hypot(u / .030, v / .042); m = 1 - st(q, .8, 1.); w = np.sin(np.hypot(u, v * .7 - .018) * 1500); c = c * (1 - .30 * m * (w > .1) - .14 * np.exp(-((q - 1) / .12) ** 2))[..., None]
    return mix(mix(c, (.33, .22, .18), .30 * st(cloud(186, 5, 40, .5), 1.0, 2.2)), (.05, .008, .008), .8 * ridge(187, 3, 12, .012) * st(cloud(188, 2, 6), .6, 1.3))
def brass(): c = np.ones((768, 768, 3)) * (.250, .172, .072); c = c * (1 + .16 * cloud(191, 3, 16) + .07 * cloud(192, 40, 200, .2))[..., None]; c = mix(c, (.085, .066, .042), .75 * st(cloud(193, 3, 14, .8), .1, 1.4)); c = mix(c, (.46, .33, .14), .55 * st(cloud(194, 3, 12), 1.0, 1.9)); return mix(c, (.12, .15, .105), .45 * st(cloud(195, 6, 40, .5), 1.4, 2.2))
def edges():
    """A block of leaves seen from the side: the leaves lie along u, no two alike, some gone dark, ink drawn in between them."""
    r = np.random.default_rng(201); y = np.arange(768); l = r.normal(0, 1, 768); g = gaussian_filter1d(l, .8, mode='wrap'); big = gaussian_filter1d(r.normal(0, 1, 768), 6, mode='wrap'); L = 1 + .30 * g / g.std() * .5 + .12 * big / big.std(); L = np.where(r.random(768) < .10, L * .52, L); c = (np.array([.470, .405, .300]) * L[:, None])[:, None, :].repeat(768, 1); w = gaussian_filter1d(cloud(202, 30, 200, 0), 22, axis=1, mode='wrap') * 2; c = c * (1 + .12 * w + .06 * cloud(203, 2, 10))[..., None]; c = mix(c, (.27, .19, .115), .5 * st(cloud(204, 2, 8), .5, 1.8)); return mix(c, (.035, .032, .036), .9 * st(gaussian_filter1d(cloud(205, 6, 40, .3), 14, axis=1, mode='wrap') * 1.8, 1.7, 2.3))
def glass():
    """Old green glass with something murky in it, and a streak of light down one side."""
    Y, X = np.mgrid[0:768, 0:768] / 768.; c = np.ones((768, 768, 3)) * (.070, .088, .066); c = c * (1 + .3 * cloud(211, 2, 9))[..., None]; c = mix(c, (.17, .155, .095), .6 * st(cloud(212, 2, 7) + 1.2 * np.cos(Y * 6.283), .2, 1.6)); d = np.abs((X * 2) % 1 - .3); return mix(c, (.60, .66, .58), .75 * np.exp(-(d / .030) ** 2) * st(cloud(213, 2, 10), -1.2, .2))
def vellum(): c = np.ones((768, 768, 3)) * (.525, .450, .325); c = c * (1 + .06 * cloud(121, 2, 14)[..., None] + .05 * cloud(122, 60, 240, .1)[..., None]); c = mix(c, (.36, .25, .155), .50 * st(cloud(123, 2, 9), .3, 1.9)); c = mix(c, (.34, .19, .145), .38 * ridge(124, 3, 12, .05) * st(cloud(125, 2, 5), -.3, .8)); c = mix(c, (.60, .54, .42), .40 * st(cloud(126, 3, 14), .7, 1.8)); return c * (1 - .20 * st(cloud(127, 110, 300, 0), 1.0, 2.4))[..., None]
def script():
    """Vellum written on from edge to edge, eighteen rows to the sheet, the rows running along u."""
    c = vellum(); L = leaf(768, 768, 5, rows=18, red=.16, margin=0, ss=3); k = L[..., 3:] * (.80 + .15 * st(cloud(131, 3, 20), -1, 1)[..., None]); return c * (1 - k) + L[..., :3] * k
def scrawl():
    """The same hand on a wall: eight rows, each letter as long as a finger, and where the wall has sucked at the ink it has run upwards."""
    c = plaster(); L = leaf(768, 768, 9, rows=9, red=.10, margin=0, ss=3)[..., :]; k = L[..., 3]; r = np.random.default_rng(12); run = np.zeros((768, 768))
    for _ in range(150):
        x, y = r.integers(0, 768), r.integers(0, 768)
        if k[y, x] < .5 or L[y, x, 0] > .2: continue
        n = int(r.uniform(20, 120)); w = r.uniform(.8, 2.2); t = np.arange(n)
        for o in (-1, 0, 1): run[(y - t) % 768, (x + np.round(np.sin(t / 17.) * 1.5).astype(int) + o) % 768] = np.maximum(run[(y - t) % 768, (x + np.round(np.sin(t / 17.) * 1.5).astype(int) + o) % 768], (1 - t / n * .5) * (1. if abs(o) < w * .6 else .4))
    a = np.maximum(k * (.72 + .2 * st(cloud(133, 3, 20), -1, 1)), run * .85)[..., None]; col = np.where(L[..., 3:] > .3, L[..., :3], .03); return c * (1 - a) + col * a
def tally():
    """Four strokes and one across, four hundred years of it, scratched with whatever was at hand."""
    c = plaster(); im = Image.new('L', (768 * 2, 768 * 2), 0); d = ImageDraw.Draw(im); r = np.random.default_rng(15); H, W = 96, 124
    for j in range(16):
        for i in range(-1, 13):
            x, y = i * W + (j % 2) * 20 + r.normal(0, 5), j * H + 14 + r.normal(0, 3); a = r.integers(110, 255)
            for k in range(4): d.line([(x + k * 20 + r.normal(0, 2), y + r.normal(0, 5)), (x + k * 20 + r.normal(0, 4), y + 66 + r.normal(0, 6))], fill=int(a), width=int(r.integers(5, 9)))
            if r.random() < .93: d.line([(x - 12, y + 52 + r.normal(0, 6)), (x + 74, y + 12 + r.normal(0, 6))], fill=int(a), width=int(r.integers(5, 9)))
    k = np.asarray(im.resize((768, 768), Image.LANCZOS)).astype(float)[..., None] / 255; return c * (1 - k * .80) + np.array([.11, .085, .07]) * k * .80
def ink(): c = np.ones((768, 768, 3)) * (.040, .039, .046); c = c * (1 + .22 * cloud(141, 2, 20)[..., None]); c = mix(c, (.085, .090, .115), .45 * st(cloud(142, 3, 16), .7, 1.8)); return mix(c, (.105, .082, .060), .40 * ridge(143, 6, 30, .05) * st(cloud(144, 2, 7), .1, 1.))
def page_(): a = np.asarray(Image.open(os.path.join(hides.OUT, 'script_c.webp')).convert('RGB').resize((768, 768))).astype(float) / 255; l = a.mean(2); return a, st(-l, -.36, -.17)[..., None]
def letters():
    """The same hand, pale on black: what runs over a face that is a pool."""
    a, k = page_(); return ink() * (1 - k) + np.array([.60, .54, .42]) * k
def writskin():
    """Skin that somebody has written on, line under line, until there was none left; the older lines have gone brown."""
    a, k = page_(); s = np.asarray(Image.open(os.path.join(hides.OUT, 'skin_c.webp')).convert('RGB').resize((768, 768))).astype(float) / 255; s = s.mean(2, keepdims=True) * np.array([1.22, 1.08, .88]) * .80 + s * .16; o = np.roll(k[::-1, ::-1], 23, 0); return (s * (1 - .30 * o) + np.array([.22, .13, .08]) * .30 * o) * (1 - .86 * k) + np.array([.040, .035, .040]) * .86 * k
if __name__ == '__main__':
    J = dict(inkflag=(inkflag, .70, .86), inkdust=(inkdust, .55, .94), inkboard=(inkboard, .60, .80), inkleaf=(inkleaf, .50, .92), limewash=(limewash, .8, .94)); A = sys.argv[1:] or [*J, 'plaster', 'stain', 'coat1', 'coat2', 'coat3', 'vellum', 'script', 'scrawl', 'tally', 'ink', 'letters', 'writskin', 'wool', 'starch', 'wax', 'brass', 'edges', 'glass']
    for n in A:
        if n in J: f, k, q = J[n]; c, h, *w = f(); out(n, np.clip(c, 0, 1), k, q, *w)
        else: a = np.clip(globals()[n](), 0, 1); Image.fromarray((a * 255).astype(np.uint8)).save(os.path.join(hides.OUT, n + '_c.webp'), quality=90, method=6); print(n, a.mean((0, 1)).round(3))
