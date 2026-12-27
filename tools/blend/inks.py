"""The ground of the Sealed Sanctuary, painted here: flagstones limewashed and walked bare, the same with ink come up through the joints, a floor papered with leaves out of books,
and the limewash of the walls. The sheets the bodies and the furniture are painted from are made here too (tools/blend/tex): plaster, plaster with ink in it, vellum, a written leaf, ink.

    python tools/blend/inks.py [inkflag inksoak inkleaf limewash | plaster stain vellum script scrawl tally ink]"""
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
    r = np.random.default_rng(seed); rows = rows or n; wx, wy = noise(seed + 1, 2, 9) * .010 * S * jit, noise(seed + 2, 2, 9) * .010 * S * jit; wx, wy = wx + noise(seed + 7, 20, 80, .5) * 1.2, wy + noise(seed + 8, 20, 80, .5) * 1.2; Y, X = np.mgrid[0:S, 0:S].astype(float); y = (Y + wy) % S / S * rows; row = np.floor(y).astype(int) % rows; far = np.minimum(y % 1, 1 - y % 1) / rows * S; ids = np.zeros((S, S), int)
    for k in range(rows):
        m = row == k; cut = (np.arange(n) + r.uniform(-.22, .22, n)) / n + r.uniform(0, 1); cut = np.sort(cut % 1); x = ((X[m] + wx[m]) % S) / S; q = np.searchsorted(cut, x) % n; lo, hi = cut[(q - 1) % n], cut[q]; a = (x - lo) % 1 * S; b = (hi - x) % 1 * S; far[m] = np.minimum(far[m], np.minimum(a, b)); ids[m] = k * 97 + q
    return step(far, gap, gap * 3.2), ids
def stones(dark, pale, seed):
    e, ids = blocks(4, seed, 3.2, .22); r = np.random.default_rng(seed + 5); own = r.uniform(-1, 1, ids.max() + 1)[ids]; hue = r.normal(0, 1, ids.max() + 1)[ids]; n = noise(seed + 3, 2, 12) * .5 + noise(seed + 4, 20, 90, .5) * .32 + noise(seed + 6, 120, 400, 0) * .16; t = np.clip(.52 + .19 * n + .17 * own, 0, 1)[..., None]; c = np.array(dark) * (1 - t) + np.array(pale) * t; c = c * (1 + hue[..., None] * np.array([.028, .0, -.034])); return c, e, .62 + .12 * n * .5 + .10 * own, own

def inkflag():
    """Limewash over flagstones, worn through where they went to and fro, and every joint black."""
    c, e, h, own = stones((.205, .178, .142), (.415, .372, .300), 11); lime = step(noise(41, 2, 10) * .8 + noise(42, 20, 120, .4) * .5, .15, 1.25)[..., None] * .75; c = c * (1 - lime) + np.array([.545, .505, .425]) * lime; h = h + lime[..., 0] * .10
    crack = ridge_(43, 4, 16, .030) * step(noise(44, 2, 6), .2, 1.1); c = c * (1 - .7 * crack[..., None]); h = h - .3 * crack
    seep = step(-(e - 1) * 1. + noise(45, 3, 30) * .16, .55, .95); wick = step(g(1 - e, 9) * 2.2 + noise(46, 4, 40) * .16, .30, .95) * step(noise(47, 2, 7), -.5, .9); k = np.clip(np.maximum(seep, wick * .66), 0, 1)[..., None]; c = c * (1 - k) + BLACK * 1.7 * k; h = h * (.35 + .65 * e)
    return c, np.clip(h, 0, 1)
def ridge_(seed, lo, hi, w): return 1 - step(np.abs(noise(seed, lo, hi, 1.1)), 0, w)
def inksoak():
    """The same floor with ink standing on it: it creeps from stone to stone and dries in rings like a tide."""
    c, e, h, own = stones((.155, .135, .110), (.335, .298, .240), 11); n = noise(51, 2, 9) * .75 + noise(52, 10, 60, .7) * .30; w = step(n, -.42, -.10); ring = np.exp(-((n + .50) / .035) ** 2) * .55 + np.exp(-((n + .66) / .030) ** 2) * .32 + np.exp(-((n + .86) / .030) ** 2) * .18; k = np.clip(w + ring + (1 - e) * .9, 0, 1)[..., None]; c = c * (1 - k) + (BLACK * 1.35 + np.array([.010, .012, .020]) * step(noise(53, 3, 20), 0, 2)[..., None]) * k
    run = ridge_(54, 5, 22, .05) * (1 - w) * step(noise(55, 2, 6), -.2, .8); c = c * (1 - .85 * run[..., None]); return c, np.clip(.30 + .70 * h * (.4 + .6 * e) * (1 - w * .55), 0, 1), w
def inkleaf():
    """They ran out of parchment and went on with the floor: leaf beside leaf, glued down with size, trodden brown, written on again."""
    r = np.random.default_rng(61); c, e, h, own = stones((.15, .125, .095), (.31, .27, .21), 11); h = h * .35; N = 7; spots = [(x, y) for x in range(N) for y in range(N)]; r.shuffle(spots)
    for i, (x, y) in enumerate(spots * 2):
        w, q = int(r.uniform(.135, .175) * S), int(r.uniform(.17, .225) * S); L = leaf(w, q, 700 + i, rows=int(r.integers(9, 15)), red=.12, two=r.random() < .3, ss=3); n = r.uniform(.78, 1.12); base = np.array([.565, .530, .448]) * n * [1, r.uniform(.94, .985), r.uniform(.84, 1.)]; Y, X = np.mgrid[0:q, 0:w]; edge = np.minimum.reduce([X, w - 1 - X, Y, q - 1 - Y]) / 9.; old = .70 + .30 * np.clip(edge, 0, 1) ** .6
        P = np.dstack([base * old[..., None] * (1 - L[..., 3:] * .93) + L[..., :3] * L[..., 3:] * .93, np.ones((q, w))]); a = r.normal(0, .16) + (np.pi / 2 if r.random() < .35 else 0); px, py = (x + r.uniform(.1, .9)) / N * S, (y + r.uniform(.1, .9)) / N * S; dark = np.zeros((q + 14, w + 14, 4)); dark[..., 3] = .42; c, _ = laid(c, h, dark, px + 2, py + 3, a); lift = .45 + .5 * (i / (2 * N * N)) + r.uniform(-.05, .05); c, h = laid(c, h, P, px, py, a, lift)
    wear = step(noise(62, 2, 9) * .8 + noise(63, 20, 160, .3) * .5, .2, 1.6)[..., None] * .62; c = c * (1 - wear) + c.mean() * np.array([.98, .87, .72]) * wear; w = step(noise(64, 2, 12) * .7 + noise(65, 12, 80, .7) * .3, 1.05, 1.35)[..., None]; c = c * (1 - w * .94) + BLACK * w; return np.clip(c, 0, 1), np.clip(h + noise(66, 60, 300, .1) * .03, 0, 1)
def limewash():
    """The wall under your hand: twenty coats of lime, flaking, brick where it has come off, ink on its way up."""
    e, ids = blocks(4, 21, 3.0, .7, rows=8); r = np.random.default_rng(22); own = r.uniform(-1, 1, ids.max() + 1)[ids]; n = noise(71, 2, 14) * .5 + noise(72, 24, 140, .5) * .35; brick = np.array([.285, .185, .135]) * (1 + .16 * own[..., None] + .10 * n[..., None]) * (.35 + .65 * e[..., None]); lime = np.array([.560, .522, .445]) * (1 + .055 * n[..., None] + .04 * noise(73, 100, 400, 0)[..., None]); off = step(noise(74, 2, 11) * .8 + noise(75, 16, 90, .6) * .38, 1.36, 1.46)[..., None]; rim = step(noise(74, 2, 11) * .8 + noise(75, 16, 90, .6) * .38, 1.05, 1.36)[..., None] * (1 - off); c = lime * (1 - rim * .20); c = c * (1 - off) + brick * off; h = .82 - .5 * off[..., 0] * (1 - .35 * e) + .04 * n
    crack = ridge_(76, 3, 14, .022) * step(noise(77, 2, 6), -.2, .9) * (1 - off[..., 0]); c = c * (1 - .72 * crack[..., None]); h = h - .22 * crack; grime = step(noise(78, 2, 7), .1, 1.8)[..., None] * .30; c = c * (1 - grime) + np.array([.25, .21, .165]) * grime; return np.clip(c, 0, 1), np.clip(h, 0, 1)

# ------------------------------------------------------------------------------------------------ sheets for things and bodies, 768 a side
def plaster(): c = np.ones((768, 768, 3)) * (.545, .505, .430); c = c * (1 + .05 * cloud(101, 2, 14)[..., None] + .05 * cloud(102, 40, 200, .2)[..., None]); c = mix(c, (.36, .30, .23), .42 * st(cloud(103, 2, 8), .4, 1.9)); c = mix(c, (.62, .59, .52), .55 * st(cloud(104, 4, 26), .6, 1.4)); c = mix(c, (.16, .13, .11), .70 * ridge(105, 4, 18, .028) * st(cloud(106, 2, 7), -.1, .8)); return mix(c, (.27, .19, .14), .75 * st(cloud(107, 5, 40, .8), 1.75, 1.95))
def stain():
    """Plaster the ink has got into: it runs, down and up."""
    c = plaster(); n = gaussian_filter1d(cloud(111, 6, 26, .6), 62, axis=0, mode='wrap'); n = n / n.std() + .45 * cloud(110, 2, 5); c = mix(c, (.12, .118, .128), .45 * st(n, .85, 1.34)); c = mix(c, (.028, .027, .033), .97 * st(n + .10 * cloud(112, 14, 60, .5), 1.36, 1.50)); return mix(c, (.05, .05, .06), .85 * ridge(113, 5, 24, .05) * st(cloud(114, 2, 7), 0, .8))
def wool():
    """Undyed wool, woven in the house: a twill one can see, felted where it rubs, yellow where it was folded for years."""
    y, x = np.mgrid[0:768, 0:768] / 768.; u = 1.5 * cloud(161, 3, 16); t = np.sin((x + y) * np.pi * 2 * 64 + u * .6) * .5 + np.sin((x * 1 - y * 1) * np.pi * 2 * 128 + u) * .25; c = np.ones((768, 768, 3)) * (.500, .465, .392); c = c * (1 + .075 * t * st(cloud(162, 3, 12), -1.4, .6) + .055 * cloud(163, 2, 12) + .045 * cloud(164, 60, 260, .1))[..., None]; c = mix(c, (.40, .335, .235), .50 * st(cloud(165, 2, 8), .5, 1.9)); c = mix(c, (.57, .54, .47), .45 * st(cloud(166, 4, 20), .6, 1.6)); c = mix(c, (.235, .195, .150), .45 * st(cloud(167, 5, 30, .5), 2.0, 2.5)); return c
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
def shallow(n):
    """Its low places are not as low as they were painted, or every dark stone would stand under water."""
    f = os.path.join(hides.OUT, '..', '..', '..', 'assets', 'tex', n + '_c.webp'); a = np.asarray(Image.open(f).convert('RGBA')).copy(); a[..., 3] = np.minimum(255, 105 + a[..., 3] * .6); Image.fromarray(a).save(f, quality=88, method=6, exact=True)
if __name__ == '__main__':
    J = dict(inkflag=(inkflag, .85, .84), inksoak=(inksoak, .8, .62), inkleaf=(inkleaf, .55, .90), limewash=(limewash, .8, .94)); A = sys.argv[1:] or [*J, 'plaster', 'stain', 'vellum', 'script', 'scrawl', 'tally', 'ink', 'letters', 'writskin', 'wool']
    for n in A:
        if n in J: f, k, q = J[n]; c, h, *w = f(); out(n, np.clip(c, 0, 1), k, q, *w); n == 'inksoak' and shallow(n)
        else: a = np.clip(globals()[n](), 0, 1); Image.fromarray((a * 255).astype(np.uint8)).save(os.path.join(hides.OUT, n + '_c.webp'), quality=90, method=6); print(n, a.mean((0, 1)).round(3))
