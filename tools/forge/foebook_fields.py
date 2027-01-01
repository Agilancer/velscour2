"""Loud places on bodies of Crowfield and Drownmill (critics' rounds 54 and 55). These were painted with care when they were built: only what the critics named is touched, by its colour, the rest stays as it is. The brushes: foepaint.py."""
import numpy as np
from touch import step
from foebook import foe
from foepaint import rgb, LUM
def hue(s, h, wide): return 1 - step(np.abs((s.hue0 - h + 180) % 360 - 180), wide, wide + 10)
def tone(s, a, sat, k=1.):
    """Where a is: no more colourful than sat, and k times as light."""
    l = (s.B @ LUM)[..., None]; hi, lo = s.B.max(-1), s.B.min(-1); now = (hi - lo) / np.maximum(hi, 1e-3); f = np.where(now > sat, sat / np.maximum(now, 1e-3), 1)[..., None]; k = np.asarray(k, np.float32); new = (l + (s.B - l) * f) * (k[..., None] if k.ndim else k); s.B = np.clip(s.B * (1 - a[..., None]) + new * a[..., None], 0, 1); return s


@foe('walking_rick')                                                         # a rick that has stood two winters, not one that was made this morning
def walking_rick(s):
    straw = s.soft(hue(s, 38, 16) * step(s.sat0, .34, .46) * step(s.l0, .07, .14), 1); top = float(np.percentile(s.y[s.m], 99)); h = np.clip(s.y / top, 0, 1); tone(s, straw, .47, .46 + .34 * h); v = s.noise(5, 3, 2, (1, .12, 1)); s.B = np.clip(s.B * (1 + .45 * v * straw)[..., None], 0, 1); damp = straw * (1 - step(h, .12, .55)); s.over(damp * .42, rgb('#4a4030'), .95, 0); s.deepen(straw, .55); s.O[..., 1] += (.92 - s.O[..., 1]) * straw * .6


@foe('gleaner')                                                              # dark iron on both faces, rust at the tang, light on the edge only
def gleaner(s):
    blue = s.soft(hue(s, 222, 36) * step(s.sat0, .22, .36) * step(s.l0, .05, .12), 1.2); metal = s.soft(step(s.O0[..., 2], .35, .6), .8); iron = np.maximum(blue, metal); s.ground(iron, '#3d3b39', .8, .05, .62, .7, .05); s.rust(iron, '#4a2716', .6); s.worn(iron, 1.7)


@foe('mill_eel')                                                             # no wire along his sides: a broken row of pores, wet and dull
def mill_eel(s):
    blue = hue(s, 208, 36) * step(s.sat0, .30, .42) * step(s.B0[..., 2] - s.B0[..., 0], .05, .10); blue = s.soft(np.clip(s.edge(blue, 4) + blue, 0, 1), 1.5); blue = np.clip(blue * 1.6, 0, 1); s.E = s.E * (1 - np.clip(blue * 2, 0, 1))[..., None]; s.ground(blue, '#39443a', .6, .05, .8, 0, .06); pore = blue * step(s.noise(22, 4), .08, .16); s.over(pore * .8, rgb('#4f5547'), .8, 0); s.O[..., 1] = np.maximum(s.O[..., 1], .74 * s.m); tone(s, s.m * 1., .46)


@foe('straw_bride')                                                          # the train is the same linen as the dress, and has lain on the same field
def straw_bride(s):
    cold = np.clip(s.soft(np.maximum(hue(s, 225, 50) * step(s.l0, .30, .42) * (s.y < 110), step(np.hypot(s.x, s.z), 34, 42) * (s.y < 34)), 1.5) * 1.3, 0, 1); s.ground(cold, '#6f6553', .8, .12, .93, 0, .09); hem = s.soft(step(-s.z, 18, 40) * (s.y < 40), 2); s.over(hem * step(s.noise(8, 5), -.05, .25) * .6, rgb('#4a3d2e'), .95, 0)
