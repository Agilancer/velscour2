"""The ground of the Altar Beneath the Meat, painted here: chapel flags with gum grown up through the joints, the lining of a throat, and the dark organ under both. Same sheets as tools/borrow/heath.py makes.

    python tools/blend/altarfloors.py [altar_flag altar_tongue altar_liver]"""
import os, sys
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out
Y, X = np.mgrid[0:S, 0:S].astype(float)
mix = lambda a, b, w: a * (1 - w[..., None]) + np.array(b) * w[..., None]
def warp(seed, s, k): return blot(seed, s) * k, blot(seed + 1, s) * k
def cells(seed, n, stretch=1.):
    """The two nearest of n seeds that go over the edge: distances, and whose cell it is."""
    r = np.random.default_rng(seed); P = r.uniform(0, S, (n, 2)); Q = np.concatenate([P + [a * S, b * S] for a in (-1, 0, 1) for b in (-1, 0, 1)]); T = cKDTree(Q * [1, stretch]); dx, dy = warp(seed + 50, 26, 5.); d, i = T.query(np.column_stack([(X + dx).ravel(), ((Y + dy) * stretch).ravel()]), k=2, workers=4); return d[:, 0].reshape(S, S), d[:, 1].reshape(S, S), (i[:, 0] % n).reshape(S, S)
def veins(seed, n=9, w=3.4, deep=4):
    """A net that branches: thick ones, and thinner ones out of them."""
    v = np.zeros((S, S))
    for k in range(deep): a = np.abs(blot(seed + k, 46 / 1.7 ** k)); v = np.maximum(v, (1 - step(a, 0, .055 + .02 * k)) * (1 - .19 * k) * step(blot(seed + 20 + k, 60), -.9 + .35 * k, .5 + .3 * k))
    return v
def flag():
    """Six courses of flags as a mason lays them, worn hollow in the middle; what has grown up in the joints has lips, and in places it has closed over the stone."""
    r = np.random.default_rng(4); a = pic('p2/p2_wet_flagstone') if os.path.exists(os.path.join(os.environ.get('SISTERS', ''), 'bm/assets/game/tex/p2/p2_wet_flagstone_c.webp')) else pic('dirt_1'); N = 6; dx, dy = warp(60, 34, 3.2); x, y = (X + dx) % S, (Y + dy) % S; row = np.floor(y / S * N).astype(int) % N; fy = (y / S * N) % 1; edge, tone, idn = np.zeros((S, S)), np.zeros((S, S)), np.zeros((S, S), int)
    for k in range(N):
        m = row == k; c = np.sort(r.uniform(0, S, 4)); c = (np.arange(4) + r.uniform(-.22, .22, 4)) * S / 4 + r.uniform(0, S / 4); d = np.min([np.minimum(np.abs(x[m] - q), S - np.abs(x[m] - q)) for q in c], 0); i = np.searchsorted(np.sort(c % S), x[m]) % 4; edge[m] = np.minimum(d, np.minimum(fy[m], 1 - fy[m]) * S / N); tone[m] = np.array(r.uniform(.80, 1.16, 4))[i]; idn[m] = i + k * 4
    lip = 7.5 + 5.5 * np.clip(blot(5, 60), -.9, 2.4) + 1.5 * blot(6, 12); gum = 1 - step(edge, lip * .75, lip * 1.25); over = step(blot(8, 74) + .25 * blot(9, 14), 1.75, 2.1); gum = np.maximum(gum, over)
    l = a @ LUM; grain = (l - g(l, 30)); h0 = .46 + .05 * np.clip(blot(12, 40), -1.5, 1.5) + grain * .28 - .10 * step(edge, 24, 70); crack = (1 - step(np.abs(blot(14, 40)), 0, .028)) * step(blot(15, 70), .5, 1.1) * (1 - gum); stone = tint(a, (.130, .150, .140), (.350, .385, .355), .95) * tone[..., None]; stone = mix(stone, (.235, .215, .165), .32 * step(blot(16, 52), .3, 1.5)); stone = stone * (1 - .62 * crack[..., None]); stone = stone * (.62 + .38 * step(edge - lip, 0, 15))[..., None]
    u = np.clip(edge / np.maximum(lip, 1), 0, 1.2); swell = np.sqrt(np.clip(1 - u ** 2, 0, 1)); seam = 1 - step(edge, 0, 2.4); fib = blot(17, 5); vein = veins(80, w=3) * step(gum, .5, 1); meat = np.array([.300, .216, .208]) * (1 + .12 * fib[..., None]) ; meat = mix(meat, (.172, .118, .130), .55 * step(blot(18, 24), -.2, 1.2)); meat = mix(meat, (.420, .366, .298), .40 * step(blot(19, 18), .9, 1.9)); meat = mix(meat, (.128, .085, .110), vein * .7); meat = meat * (1 - .55 * seam * (1 - over))[..., None] * (.80 + .28 * swell)[..., None]
    c = mix(stone, 0, gum) + meat * gum[..., None]; hh = h0 * (1 - gum) + (.50 + .44 * swell - .30 * seam * (1 - over) + .04 * fib + .10 * over + .08 * vein) * gum - .22 * crack; return np.clip(c, 0, 1), np.clip(hh, 0, 1), gum * .62
def run(seed, a, b, turn=0.):
    """Noise that runs one way (a across, b along, in points of the picture), without a seam."""
    r = np.random.default_rng(seed).normal(size=(S, S)); k = np.fft.fftfreq(S); u, v = np.cos(turn) * k[None] - np.sin(turn) * k[:, None], np.sin(turn) * k[None] + np.cos(turn) * k[:, None]; z = np.fft.ifft2(np.fft.fft2(r) * np.exp(-2 * np.pi ** 2 * ((u * a) ** 2 + (v * b) ** 2)) * (1 - np.exp(-(k[None] ** 2 + k[:, None] ** 2) * S * S / 4))).real; return z / z.std()
def trees(seed, n, w0):
    """Vessels as they grow: a trunk that wanders, thinner after every fork. The picture closes on all four sides."""
    from PIL import Image, ImageDraw; r = np.random.default_rng(seed); L = []; todo = [(r.uniform(0, S), r.uniform(0, S), (i + r.uniform(-.3, .3)) / n * 2 * np.pi, w0 * r.uniform(.75, 1.), 0) for i in range(n)]
    while todo:
        x, y, a, w, d = todo.pop(); bend = r.normal(0, .012); P = [(x, y)]; W = w
        for k in range(int(r.uniform(26, 44))): bend += r.normal(0, .010) - bend * .10; a += bend * 6 * .5; x += 11 * np.cos(a); y += 11 * np.sin(a); P.append((x, y)); W *= .992
        L.append((P, w, W)); d < 2 and W > 3. and todo.extend([(x, y, a + q * r.uniform(.30, .65), W * k, d + 1) for q, k in ((1, .80), (-1, r.uniform(.45, .7)))])
    v = np.zeros((S, S), np.float32)
    for k, h in ((1., .45), (.74, .72), (.45, 1.)):
        im = Image.new('L', (S, S)); D = ImageDraw.Draw(im)
        for P, w, W in L:
            for i in range(len(P) - 1):
                q = (w + (W - w) * i / len(P)) * k
                for ox in (-S, 0, S):
                    for oy in (-S, 0, S):
                        (x0, y0), (x1, y1) = ((P[i][0] % S - P[i][0] + P[i + j][0] + ox, P[i][1] % S - P[i][1] + P[i + j][1] + oy) for j in (0, 1))
                        if -40 < x0 < S + 40 and -40 < y0 < S + 40: D.line((x0, y0, x1, y1), 255, max(1, round(q))); D.ellipse((x1 - q / 2, y1 - q / 2, x1 + q / 2, y1 + q / 2), 255)
        v = np.maximum(v, np.asarray(im, np.float32) / 255 * h)
    return g(v, 1.6)
def tongue():
    """The lining of the throat: slack folds as thick as a thigh that lie over each other, wet, with vessels that fork across them. Hardly any grain: it is skin, not earth."""
    t = 2 * np.pi / S; ph = t * (6 * X + Y) + 2.3 * run(31, 70, 90) + .55 * run(32, 30, 46); a = np.abs(np.sin(ph / 2)); sub = np.abs(np.sin(ph * 1.5 + 1.4 * run(40, 40, 70))); furrow = (1 - step(a, 0, .26)) ** 1.6 * step(run(41, 90, 90), -.9, .5); top = a ** .55 * (.86 + .14 * sub ** .6)
    v = trees(46, 7, 15.)
    c = np.array([.176, .114, .126])[None, None] * (1 + .05 * run(36, 120, 120)[..., None]); c = mix(c, (.250, .176, .180), .85 * step(top, .45, 1.)); c = mix(c, (.305, .250, .220), .42 * step(top, .85, 1.) * step(run(37, 90, 90), -.3, 1.2)); c = mix(c, (.060, .038, .046), .86 * furrow); c = mix(c, (.118, .082, .106), .55 * step(v, .05, .5)); c = mix(c, (.200, .150, .168), .35 * step(v, .80, 1.)); pore = np.clip(blot(38, 2.2) - 1.7, 0, 1); c = c * (1 - .30 * pore)[..., None]
    return np.clip(c, 0, 1), np.clip(.12 + .58 * top + .20 * v + .012 * blot(39, 5), 0, 1), .62 + .3 * furrow
def liver():
    """Lobes, slick, the violet of something that has been working in the dark; the net that feeds it stands out on top."""
    d0, d1, i = cells(21, 60, 1.25); r = np.random.default_rng(9); e = d1 - d0; lobe = step(e, 0, 44); v = veins(90); tone = r.uniform(.80, 1.22, 60)[i]; c = np.array([.186, .124, .146])[None, None] * tone[..., None] * (1 + .10 * blot(41, 7)[..., None]); c = mix(c, (.262, .188, .196), .5 * step(blot(42, 40), .3, 1.6)); c = mix(c, (.400, .352, .285), .60 * (1 - step(e, 3, 17)) * step(blot(43, 60), -.1, 1.)); c = c * (.50 + .55 * lobe)[..., None]; c = mix(c, (.120, .080, .150), v * .72); c = mix(c, (.30, .195, .19), .35 * step(v, .75, 1.)); return np.clip(c, 0, 1), np.clip(.18 + .55 * np.sqrt(lobe) + .26 * v + .03 * blot(44, 9), 0, 1), .55 * np.ones((S, S))
def sheet(k, c, h, relief, rough, wet):
    """As heath.out, but with a height that is known instead of guessed."""
    import heath; from PIL import Image; hs = g(h, .8); q0 = relief * 6; nx = -(np.roll(hs, -1, 1) - np.roll(hs, 1, 1)) * q0; ny = (np.roll(hs, -1, 0) - np.roll(hs, 1, 0)) * q0; q = 1 / np.sqrt(nx ** 2 + ny ** 2 + 1); ao = np.clip(1 - (g(h, 9) - h) * 1.7, .3, 1); r = np.clip(rough + (.5 - h) * .12 - wet * .40, .24, 1); P = os.path.join(heath.ROOT, 'assets/tex', k)
    Image.fromarray((np.dstack([c, h]) * 255).astype(np.uint8), 'RGBA').save(P + '_c.webp', quality=84, method=5, exact=True); Image.fromarray((np.dstack([nx * q * .5 + .5, ny * q * .5 + .5, r, ao]) * 255).astype(np.uint8), 'RGBA').save(P + '_n.webp', quality=86, method=5, exact=True); print(k, 'made', np.round(c.mean((0, 1)), 3), 'light', round(float((c @ LUM).mean()), 3), flush=True)
if __name__ == '__main__':
    J = dict(altar_flag=(flag, .95, .92), altar_tongue=(tongue, 1.25, .60), altar_liver=(liver, 1.05, .80))
    for n in sys.argv[1:] or list(J): f, k, q = J[n]; c, h, w = f(); sheet(n, c, h, k, q, w)
