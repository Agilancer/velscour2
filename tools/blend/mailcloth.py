"""Two cloths every garrison of this world needs, painted by numbers and nothing else: rings of iron, and a coat stitched in channels. python tools/blend/mailcloth.py  ->  tools/blend/tex/mail_c.webp, quilt_c.webp (both tile)"""
import os, numpy as np
from PIL import Image
OWN = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); N = 512; y, x = np.mgrid[0:N, 0:N] / N; g = np.random.default_rng(17); TAU = 2 * np.pi
def noise(f, seed, octaves=4):
    """Noise that closes on itself at every edge: waves whose number is whole."""
    r = np.random.default_rng(seed); h = np.zeros((N, N)); a = 1.
    for o in range(octaves):
        for _ in range(7): kx, ky = r.integers(-f, f + 1, 2) * 2 ** o; h += a * np.cos(TAU * (kx * x + ky * y) + r.uniform(0, TAU))
        a *= .55
    return (h - h.min()) / (h.max() - h.min())
def put(name, C): Image.fromarray((np.clip(C, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)).save(os.path.join(OWN, name + '_c.webp'), quality=90); print(name, 'middle', np.round(np.median(np.clip(C, 0, 1) ** (1 / 2.2), axis=(0, 1)), 3))
mix = lambda a, b, t: a * (1 - t[..., None]) + b * t[..., None]; C = lambda *q: np.array(q, float)
# rings: ten across, every other row moved by half a ring, each row lying over the one below it
m = 10; L = np.zeros((N, N)); D = np.full((N, N), -9.)
for row in range(m * 2):
    cy = (row + .5) / (m * 2); u = ((x * m + .5 * (row % 2)) % 1 - .5) / m; v = (y - cy + .5) % 1 - .5; r = np.hypot(u * m, v * m * 1.08); ring = np.exp(-((r - .40) / .105) ** 2); lit = .55 + .45 * np.cos(np.arctan2(v, u) + 2.2 + .35 * (row % 2)); up = (ring > .35) & (v > D) & (np.abs(v) < .08); L = np.where(up, ring * lit, L); D = np.where(up, v, D)
rust = np.clip(noise(3, 5) * 1.9 - .95, 0, 1); dark = noise(2, 8)
M = C(.034, .034, .038) + L[..., None] * C(.235, .24, .255) * (.62 + .5 * dark[..., None]); M = mix(M, (.25 + L[..., None] * 1.1) * C(.155, .070, .032), rust * .75); put('mail', M)
# channels: eight across, a seam between them that the padding swells away from, stitches, what the winter and the wearer have left
c = (x * 8 + .035 * np.sin(TAU * (y * 2 + noise(1, 3) * .3))) % 1; s = np.minimum(c, 1 - c); swell = np.clip(s / .5, 0, 1) ** .55; seam = np.exp(-(s / .045) ** 2); st = ((y * 42) % 1 < .55) * np.exp(-(s / .030) ** 2); weave = .93 + .07 * np.sin(TAU * x * 128) * np.sin(TAU * y * 128); dirt = np.clip(noise(2, 21) * 1.7 - .6, 0, 1); pull = .94 + .06 * np.sin(TAU * y * 21 + 5 * noise(2, 31)) * np.exp(-(s / .18) ** 2)
Q = C(.168, .155, .138) * (.60 + .44 * swell * pull * weave)[..., None]; Q = Q * (1 - .30 * seam[..., None]); Q = mix(Q, C(.27, .25, .215), st * .16); Q = mix(Q, C(.050, .038, .028), dirt * .55); put('quilt', Q)
