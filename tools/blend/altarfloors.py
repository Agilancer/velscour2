"""The ground of the Altar Beneath the Meat, painted here: chapel flags with gum grown up through the joints, a tongue, and the dark organ under both. Same sheets as tools/borrow/heath.py makes.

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
def tongue():
    """Papillae, thousands, leaning one way in tufts; furrows across; a film on it the colour of candle ends."""
    d0, d1, i = cells(7, 7800, 1.); r = np.random.default_rng(3); size = r.uniform(.62, 1.2, 7800)[i]; big = r.random(7800)[i] > .975; R = 4.7 * size * np.where(big, 1.65, 1.); dome = np.sqrt(np.clip(1 - (d0 / R) ** 2, 0, 1)); fold = blot(31, 88) + .35 * blot(32, 26); fur = 1 - step(np.abs(fold), 0, .17); fur2 = (1 - step(np.abs(blot(33, 44)), 0, .10)) * step(blot(34, 90), .1, .9)
    base = np.array([.248, .186, .182]) * (1 + .10 * blot(35, 60)[..., None]); c = mix(base, (.372, .298, .286), dome * .66); c = mix(c, (.430, .392, .330), .42 * step(blot(36, 30) + .8 * blot(38, 9) + .35 * dome, .3, 2.6)); c = mix(c, (.180, .130, .150), .50 * step(blot(37, 50), .3, 2.)); c = mix(c, (.34, .170, .155), .50 * big * dome); f = np.maximum(fur, fur2 * .8); c = mix(c, (.115, .080, .090), f * .60); return np.clip(c, 0, 1), np.clip(.22 + .52 * dome * (1 - .5 * f) + .10 * np.clip(fold, -1, 1) - .30 * f, 0, 1), .30 * np.ones((S, S)) * (1 - dome * .5) + .4 * f
def liver():
    """Lobes, slick, the violet of something that has been working in the dark; the net that feeds it stands out on top."""
    d0, d1, i = cells(21, 60, 1.25); r = np.random.default_rng(9); e = d1 - d0; lobe = step(e, 0, 44); v = veins(90); tone = r.uniform(.80, 1.22, 60)[i]; c = np.array([.186, .124, .146])[None, None] * tone[..., None] * (1 + .10 * blot(41, 7)[..., None]); c = mix(c, (.262, .188, .196), .5 * step(blot(42, 40), .3, 1.6)); c = mix(c, (.400, .352, .285), .60 * (1 - step(e, 3, 17)) * step(blot(43, 60), -.1, 1.)); c = c * (.50 + .55 * lobe)[..., None]; c = mix(c, (.120, .080, .150), v * .72); c = mix(c, (.30, .195, .19), .35 * step(v, .75, 1.)); return np.clip(c, 0, 1), np.clip(.18 + .55 * np.sqrt(lobe) + .26 * v + .03 * blot(44, 9), 0, 1), .55 * np.ones((S, S))
def sheet(k, c, h, relief, rough, wet):
    """As heath.out, but with a height that is known instead of guessed."""
    import heath; from PIL import Image; hs = g(h, .8); q0 = relief * 6; nx = -(np.roll(hs, -1, 1) - np.roll(hs, 1, 1)) * q0; ny = (np.roll(hs, -1, 0) - np.roll(hs, 1, 0)) * q0; q = 1 / np.sqrt(nx ** 2 + ny ** 2 + 1); ao = np.clip(1 - (g(h, 9) - h) * 1.7, .3, 1); r = np.clip(rough + (.5 - h) * .12 - wet * .40, .24, 1); P = os.path.join(heath.ROOT, 'assets/tex', k)
    Image.fromarray((np.dstack([c, h]) * 255).astype(np.uint8), 'RGBA').save(P + '_c.webp', quality=84, method=5, exact=True); Image.fromarray((np.dstack([nx * q * .5 + .5, ny * q * .5 + .5, r, ao]) * 255).astype(np.uint8), 'RGBA').save(P + '_n.webp', quality=86, method=5, exact=True); print(k, 'made', np.round(c.mean((0, 1)), 3), 'light', round(float((c @ LUM).mean()), 3), flush=True)
if __name__ == '__main__':
    J = dict(altar_flag=(flag, .95, .92), altar_tongue=(tongue, .95, .86), altar_liver=(liver, 1.05, .80))
    for n in sys.argv[1:] or list(J): f, k, q = J[n]; c, h, w = f(); sheet(n, c, h, k, q, w)
