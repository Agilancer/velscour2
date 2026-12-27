"""The ground of the Abandoned Barracks, painted here: the drill square with its limed line and the places of the men, frozen mud, scrubbed boards, whitewashed stone. And the paints its things are made with (tools/blend/tex).
Same sheets as tools/borrow/heath.py makes.

    python tools/blend/barr_ground.py [parade ruts scrubbed limewash | paints]"""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'borrow'))
from heath import S, LUM, g, step, pic, blot, tint, out, ROOT
Y, X = np.mgrid[0:S, 0:S].astype(float)
wrap = lambda d: (d + S / 2) % S - S / 2                                 # how far apart on a sheet that goes on over its edge
def small(a, k): b = np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).resize((S // k, S // k), Image.LANCZOS)).astype(float) / 255; return np.tile(b, (k, k, 1))          # the same surface, k times as fine
RIME = np.array([.575, .590, .615])                                   # white, hardly blue: the regiment wears blue, and has to be seen on it
def rime(c, h, n, lo, hi, k=.8):
    """Hoar frost: it takes what stands up first. n: how much of it lies here."""
    r = np.random.default_rng(77); f = g(r.normal(size=(S, S)), .9); f = f / f.std(); w = step(n + f * .22, lo, hi) * k; return c * (1 - w[..., None]) + RIME * (.86 + .14 * np.clip(f, -1, 1))[..., None] * w[..., None], np.clip(h + w * .12, 0, 1)
def sole(x, y, a, L=70, W=13.5):
    """How far inside a boot's print each point is, 0 outside; the heel is a piece of its own. Toe ahead along a."""
    dx, dy = wrap(X - x), wrap(Y - y); u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a); wide = W * (.80 + .26 * np.clip(u / L * 2, -1, 1)); t = np.clip(1.15 - np.hypot(np.maximum(np.abs(u - L * .12) - L * .22, 0) / (L * .14), v / wide), 0, 1); q = np.clip(1.15 - np.hypot((u + L * .36) / (L * .15), v / (W * .74)), 0, 1); return np.clip(np.maximum(t, q) * 3, 0, 1)
def parade():
    """Gravel rolled flat every morning. Four ranks of five to a sheet: where each of them stands is worn into it, heels together, toes at forty-five degrees. And the line they stand on, limed again each night."""
    r = np.random.default_rng(3); a = small(pic('road_gravel'), 4) * .6 + small(pic('road_gravel', 1), 2) * .4; l = a @ LUM; h = .5 + (g(l, .8) - g(l, 9)) * 2.0; c = tint(a, (.150, .150, .155), (.445, .440, .438), 1.0); big = blot(5, 90); c = c * (1 + .10 * np.clip(big, -1.6, 1.6))[..., None]; prints = np.zeros((S, S)); lip = np.zeros((S, S))
    for j in range(4):
        for i in range(5):
            if (i * 7 + j * 3) % 11 == 4: continue                          # some places have been empty for a long time
            x, y = (i + .5) / 5 * S + r.normal(0, 2.5), (j + .5) / 4 * S + r.normal(0, 2.5); deep = r.uniform(.55, 1.)
            for q in (-1, 1): p = sole(x + 6 + 14, y + q * 19 + q * 8, q * .62 + r.normal(0, .06)) * deep; prints = np.maximum(prints, p)
    lip = np.clip(g(prints, 5) * 1.6 - prints * 1.6, 0, 1); h = h * (1 - prints * .55) + lip * .20; c = c * (1 - prints * .62)[..., None]
    d = np.abs(wrap(Y - S * .5 - blot(21, 60) * 1.5)); worn = blot(22, 26) * .5 + (l - l.mean()) * 5; line = step(17 - d, -2.5, 2.5) * step(worn + .75, -.15, .55); c = c * (1 - line[..., None] * .86) + np.array([.60, .615, .62]) * (.80 + .5 * (l - l.mean()) / l.std() * .25)[..., None] * line[..., None] * .86; h = np.clip(h + line * .10, 0, 1)
    c, h = rime(c, h, (l - l.mean()) / l.std() * .5 + big * .5 + lip * 4.2 - prints * 3.5 - line, .30, 1.8, .84); return np.clip(c, 0, 1), np.clip(h, 0, 1)
def ruts():
    """Mud that froze while they were marching through it. The water in the ruts went first, and it went white."""
    r = np.random.default_rng(9); a = pic('dirt_1'); b = pic('fen_1', 1); w = blot(31, 80) * 9 + blot(32, 18) * 3; y = (Y + w) / S * 5; saw = np.abs((y % 1) - .5) * 2; cl = blot(33, 7); h = np.clip(.15 + saw * .55 + cl * .10 + blot(34, 26) * .06, 0, 1); c = tint(a, (.060, .060, .070), (.290, .275, .285), .95) * .65 + tint(b, (.045, .046, .056), (.230, .225, .240)) * .35; c = c * (.62 + .55 * step(h, .1, .75))[..., None]; n = np.zeros((S, S))
    for _ in range(26): p = sole(r.uniform(0, S), r.uniform(0, S), r.normal(0, .25), 66, 13) * r.uniform(.4, .9); n = np.maximum(n, p)
    h = h * (1 - n * .5); c = c * (1 - n * .4)[..., None]; ice = step(.24 - h + blot(35, 34) * .05, -.03, .06); fern = np.abs(blot(36, 12)); crack = step(.10 - fern, 0, .07); c = c * (1 - ice[..., None] * .8) + (np.array([.155, .185, .225]) + (blot(37, 5)[..., None] * .012) + crack[..., None] * np.array([.20, .22, .24]))* ice[..., None] * .8; c, h = rime(c, h * (1 - ice * .6), step(h, .35, .95) * 2 - 1 + blot(38, 50) * .4 + cl * .3 - ice * 2, .25, 1.5, .78); return np.clip(c, 0, 1), np.clip(h, 0, 1), ice
def scrubbed():
    """Boards of deal, scrubbed white with sand on Saturdays, along the grain, by whoever had been last. It has not come out."""
    a = pic('p2/p2_worn_floorboards'); l = a @ LUM; N = 6; k = np.floor(Y / S * N).astype(int); f = (Y / S * N) % 1; r = np.random.default_rng(12); per = r.uniform(.84, 1.12, N)[k]; ends = r.uniform(0, S, N)[k]; joint = np.maximum(step(.022 - np.minimum(f, 1 - f), 0, .014), step(2.6 - np.abs(wrap(X - ends)), 0, 1.6))
    c = tint(a, (.205, .206, .212), (.600, .600, .592), .8) * per[..., None]; grain = g(np.random.default_rng(13).normal(size=(S, S)), (.8, 26)); grain = grain / grain.std(); knots = np.zeros((S, S)); h = .55 + grain * .07 + (g(l, 1) - g(l, 8)) * 1.6
    for _ in range(22): x, y0, R = r.uniform(0, S), r.uniform(0, S), r.uniform(4, 8); q = np.hypot(wrap(X - x) / 1.7, wrap(Y - y0)) / R; knots = np.maximum(knots, step(1.15 - q, 0, .5))
    c = c * (1 + grain * .055)[..., None] * (1 - knots * .45)[..., None]; dirt = step(blot(14, 90), .2, 1.7); c = c * (1 - dirt * .30)[..., None]; q = blot(15, 74) + grain * .22 + blot(16, 9) * .10; st = step(q, 1.45, 1.75); rim = st * step(1.95 - q, -.1, .25); st = st * .42 + rim * .34; c = c * (1 - st[..., None]) + np.array([.165, .105, .092]) * (.6 + .5 * l / l.mean())[..., None] * st[..., None]; c = c * (1 - joint * .86)[..., None]; h = h * (1 - joint)
    for i in range(N):
        for x in (ends[int((i + .5) / N * S), 0] + 11, ends[int((i + .5) / N * S), 0] - 11):
            for y0 in (.22, .78): q = np.hypot(wrap(X - x), wrap(Y - (i + y0) / N * S)); m = step(4.2 - q, 0, 1.4); c = c * (1 - m[..., None] * .8) + np.array([.10, .085, .08]) * m[..., None] * .8
    return np.clip(c, 0, 1), np.clip(h, 0, 1)
def limewash():
    """Dressed stone under forty coats of whitewash. Where a coat has come away one sees how many."""
    a = pic('p2/p2_walk_paving'); b = pic('road_sett'); l = a @ LUM; N = 6; j = np.floor(Y / S * N).astype(int); f = (Y / S * N) % 1; r = np.random.default_rng(17); off = np.where(j % 2, .5, 0.) / 4; u = ((X / S + off) * 4) % 1; gap = np.maximum(step(.050 - np.minimum(f, 1 - f), 0, .035), step(.036 - np.minimum(u, 1 - u), 0, .024)); fl = blot(18, 30) + blot(19, 8) * .35; bare = step(fl, .85, 1.05); edge = step(fl, .62, .85) * (1 - bare); c = tint(b, (.34, .355, .37), (.64, .655, .665), .8); stone = tint(a, (.11, .12, .135), (.31, .325, .345)); c = c * (1 + .07 * blot(20, 44))[..., None]; c = c * (1 - bare[..., None]) + stone * bare[..., None]; c = c * (1 + edge * .10)[..., None]; c = c * (1 - gap * .48)[..., None]; run = g(np.random.default_rng(4).normal(size=(S, S)), (60, 3)); run = run / run.std(); c = c * (1 - .22 * step(run, .8, 2.))[..., None]
    h = np.clip(.72 - bare * .25 - gap * .5 + (l - l.mean()) * .8 + edge * .06, 0, 1); return np.clip(c, 0, 1), h
def paints():
    """What the things are painted with: whitewash on deal, slate, regimental cloth. Flat pictures; the bake gives them light."""
    D = os.path.join(ROOT, 'tools', 'blend', 'tex'); save = lambda n, c: Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).resize((768, 768), Image.LANCZOS).save(os.path.join(D, n + '_c.webp'), quality=86, method=5) or print(n, np.round(c.mean((0, 1)), 3))
    a = pic('p2/p2_adzed_beam'); l = a @ LUM; grain = g(np.random.default_rng(23).normal(size=(S, S)), (1.1, 34)); grain = grain / grain.std(); fl = blot(24, 26) * .7 + grain * .42 + (l - l.mean()) / l.std() * .35; bare = step(fl, 1.0, 1.35)[..., None]; rim = step(fl, .8, 1.0)[..., None] * (1 - bare); white = np.array([.70, .705, .695]) * (1 + .045 * grain + .05 * blot(25, 60))[..., None]; run = g(np.random.default_rng(26).normal(size=(S, S)), (4, 70)); run = run / run.std(); white = white * (1 - .16 * step(run, .7, 2.))[..., None]; wood = tint(a, (.17, .155, .145), (.42, .39, .365)); save('lime', white * (1 - bare) * (1 + rim * .06) + wood * bare)
    a = pic('p2/p2_walk_paving', 1); b = pic('granite_1'); lay = g(np.random.default_rng(27).normal(size=(S, S)), (2, 40)); lay = lay / lay.std(); save('slate', (tint(a, (.150, .165, .195), (.330, .355, .400)) * .7 + tint(b, (.13, .145, .175), (.36, .385, .43)) * .3) * (1 + .09 * lay)[..., None])
    # good blue cloth once: twill, faded to the colour of the flower where the sun got at it, and where the lice were burnt out of the seams
    x = (X + Y * 1.) / S * 150; tw = .5 + .5 * np.sin(x * 6.2832); th = g(np.random.default_rng(28).normal(size=(S, S)), .8); th = th / th.std(); fade = step(blot(29, 34) * .5 + blot(30, 12) * .4 + th * .1, -1.5, 1.9)[..., None]; c = np.array([.165, .205, .300]) * (1 - fade) + np.array([.270, .325, .440]) * fade; c = c * (.90 + .16 * tw + .06 * th)[..., None]; m = step(blot(41, 24), 1.5, 1.8)[..., None]; save('regimental', c * (1 - m * .3) + np.array([.13, .12, .13]) * m * .3)
    c = np.array([.250, .262, .285]) * (1 - fade) + np.array([.400, .410, .425]) * fade; save('greatcoat', c * (.88 + .16 * tw + .10 * th)[..., None])
if __name__ == '__main__':
    J = dict(parade=(parade, .95, .90), ruts=(ruts, 1.15, .84), scrubbed=(scrubbed, .8, .86), limewash=(limewash, 1., .90)); A = sys.argv[1:] or [*J, 'paints']
    for n in A:
        if n == 'paints': paints(); continue
        f, k, q = J[n]; r = f(); out(n, r[0], k, q, r[2] if len(r) > 2 else None)
