"""The Forge, part 3: the GRIM NOCTURNE material library.

Colours come only from the Velscour style lock's ramps (dark -> light, sRGB). A painter reads the exact surface
(occlusion, curvature, slope, noise) and answers with albedo, roughness, metalness and light. Shared by every model, so
steel is the same steel on the Paladin, on a knight and on a coffin nail. See docs/STYLE_DIRECTIVE.md, "Surfaces".
"""
import numpy as np

RAMP = {
    'ink': '#07060a #100c14 #1a1220',
    'steel': '#0e1016 #1c2230 #2e3747 #46526a #6a7891 #98a6bc #d0d9e6',
    'black_steel': '#08080c #13131c #20202e #323246 #4c4c66 #76769a',
    'gold': '#1a1006 #3a240c #63401a #8e6427 #b98e3c #dcbf6a #f4e3a6',
    'verdigris': '#0e1412 #1c2a26 #2e4640 #46665c #6a8c7e #9ab8a6',
    'blood': '#12060a #2a0c14 #4a1420 #6e1e2a #962c34 #c04848',
    'indigo': '#0a0a18 #161a34 #242c52 #34406e #4c5c92 #7084b8',
    'leather': '#120c08 #261a10 #3e2a1a #5a3e26 #7a5636 #9e7650',
    'wool': '#16130f #2c2720 #4a4236 #6c6252 #948870 #bcb096',
    'bone': '#1c1812 #3a3226 #5e5442 #8a7e66 #b4a88c #ddd2b6 #f2ecda',
    'fur': '#121212 #262422 #3e3a36 #5c5650 #827a70 #aaa094',
    'skin_deep': '#120a08 #2a1610 #44261a #603826 #7e4e36 #9c6a4c',
    'undead': '#101410 #20281e #3a4436 #58624e #7a846a #a6ac8c',
    'hellfire': '#2a0800 #5c1200 #9a2a00 #d45208 #f68a1c #ffc458 #fff2b8',
    'holy': '#2a2008 #5a4814 #9a8428 #d4bc48 #f2e08a #fffae0',
    'arcane': '#0c0a24 #20185a #3a2c96 #5c4cd0 #8a7cf0 #c4bcff',
    'poison': '#0e1206 #1e2a0a #36480e #56701a #80a02a #b8d050',
    # added for 3D: the dead of the temple
    'flesh': '#14040a #330a10 #5c141a #8a2626 #b44a3e #d88670',          # flayed muscle
    'pallor': '#120f0d #2b2520 #4f463b #7a6d5d #a59681 #cbbfa8',          # bloodless skin, the khaki grey of the Dungeon Horrors
    'skin_mid': '#1c0e0a #42231a #6a3c28 #93583c #b87a56 #d2996f',      # the Dragoon
    'skin_light': '#24120d #55301f #8c5038 #b8785a #dca484 #eec2a4',    # the Lancer
    'hair_black': '#050407 #0c0a0f #17131a #262029 #3c3440',
    'hair_brown': '#0f0805 #22130b #3d2414 #5e3a21 #865a36',
    'wine': '#12060a #2a0c14 #4a1420 #6e1e2a #962c34 #c04848',
    'slate': '#0c1018 #18202e #26344a #384c6a #56709a #88a2c4',
    'ochre': '#1c1206 #3e280c #6a4614 #97681c #c08e2e #e0b85a',
    'copper': '#1a0c08 #3e1c10 #6e3418 #9c5026 #c87840 #ecb080',
    'linen': '#1c1812 #40372a #6e614c #9c8c70 #c6b698 #ebe0c8',
    'enamel': '#22222a #4c4c54 #86847e #bcb6a6 #e2dccb #faf6ea',
    'lacquer': '#120406 #30080c #5a1014 #8a1c1e #b83830 #e08060',
    'wax': '#2a1c0c #59401c #967238 #c8a45c #e8d090 #fbf0cc',
    'stone': '#0f1013 #1d1f25 #33353c #4f5058 #73726f #9c978b #c4bda9',  # temple limestone, cold in shadow and warm in light
    'verd_stone': '#0c100e #18211c #2a372e #415041 #62705a #8a9478',
}
_R = {k: np.array([[int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)] for h in v.split()]) for k, v in RAMP.items()}


def ramp(name, t):
    """Smooth walk along a ramp, t in 0..1."""
    r = _R[name]; t = np.clip(np.asarray(t, float), 0, 1) * (len(r) - 1); i = np.minimum(t.astype(int), len(r) - 2); f = (t - i)[..., None]
    return r[i] * (1 - f) + r[i + 1] * f


def sst(a, b, x):
    t = np.clip((x - a) / (b - a + 1e-12), 0, 1); return t * t * (3 - 2 * t)


def mix(a, b, t):
    t = np.asarray(t); return a * (1 - t[..., None]) + b * t[..., None] if np.ndim(a) > np.ndim(t) else a * (1 - t) + b * t


class Mat:
    def __init__(self, paint, micro=None): self.paint = paint; self.micro = micro


def light(c, k=.16):
    """The painter's light: tops a little lighter, undersides and feet darker. Keeps a figure readable from above."""
    return k * (.55 * c.up + .6 * (c.h - .45)) + .5 * (c.ao - .75)


def metal(rname, base=.52, wear=1.0, grime=1.0, rough=.36, rust=0.0, seed=0.0, micro=(3, .0009, 60)):
    def f(c):
        n = c.n(9, seed=seed); fine = c.n(70, seed=seed + 3)
        edge = sst(.10, .45, c.cv + fine * .25) * wear; cav = sst(.05, .5, -c.cv - c.cvb * .4 + n * .15); dirt = np.clip(cav * .9 + (1 - sst(.25, .8, c.ao)) * .8, 0, 1) * grime
        scr = sst(.80, .9, c.ns(26, (1, .12, 1), 1, seed + 9, 2) + fine * .1) * .35
        t = base + n * .22 + light(c) + edge * .30 + scr * .15 - dirt * .34
        col = ramp(rname, t); r = rough + n * .16 + dirt * .4 - edge * .12 + fine * .08; m = 1 - dirt * .55
        if rust:
            q = sst(.58 - rust * .4, .85 - rust * .3, c.n(14, 1, seed + 5) * .7 + dirt * .5); col = mix(col, ramp('leather', .45 + fine * .5 + n * .3) * np.array([1.12, .8, .62]), q); r = r * (1 - q) + .85 * q; m = m * (1 - q * .85)
        return dict(col=col, rough=np.clip(r, .16, .95), metal=np.clip(m, 0, 1))
    return Mat(f, micro)


def cloth(rname, base=.45, trim=None, micro=(4, .0006, 260), seed=0.0, dirt=.6, sat=1.0):
    def f(c):
        n = c.n(7, seed=seed); st = c.n(2.6, seed=seed + 2)
        t = base + n * .18 + light(c, .22) + c.cvb * .12 + c.cv * .10
        col = ramp(rname, t); g = np.clip(sst(.0, .5, st + (.4 - c.h) * .9) * dirt, 0, 1); col = mix(col, ramp('leather', .12 + n * .1), g * .75)
        return dict(col=col, rough=.86 + n * .08, metal=0)
    return Mat(f, micro)


def skin(rname='pallor', base=.62, veins=.5, blotch=.5, wet=.0, seed=0.0, micro=(1, .0026, 48), under='blood', sore=.4, grime=.6):
    """Dead or living skin: thin places blush, hollows bruise, veins branch."""
    def f(c):
        n = c.n(8, seed=seed); b = c.n(3.4, seed=seed + 4); fine = c.n(60, seed=seed + 7); wr = c.ns(46, (1, .4, 1), 1, seed + 21, 3) - .45
        t = base + n * .17 + fine * .10 + light(c, .26) + sst(0, .6, c.cvb) * .20 - sst(0, .5, -c.cvb) * .34 + wr * .12 + c.cv * .10
        col = ramp(rname, t)
        col = mix(col, ramp(under, .46 + n * .28 + fine * .1), sst(.02, .42, b + sst(.05, .5, c.cv) * .35) * blotch * .62)                 # bruise and chafe
        col = mix(col, ramp('undead', .30 + n * .3), sst(.08, .5, c.n(5, 0, seed + 31)) * .45)                                             # rot
        col = mix(col, ramp('indigo', .34) * .8 + .02, sst(.72, .86, c.n(9, 1, seed + 8, 3)) * veins * .6)
        s = sst(.24, .4, c.n(12, 0, seed + 12)) * sore; col = mix(col, ramp('flesh', .40 + fine), s)
        d = np.clip((1 - sst(.25, .9, c.ao)) * .8 + sst(.0, .5, -c.cv + n * .25) * .5 + sst(.1, .55, c.n(6, 0, seed + 17) + (.35 - c.h) * .7) * .8, 0, 1) * grime; col = mix(col, ramp('ink', .95) * .8 + ramp('leather', .22) * .5, d * .75)
        return dict(col=col, rough=np.clip(.62 - wet * .34 - s * .25 + fine * .2, .14, .95), metal=0)
    return Mat(f, micro)


def flesh(base=.52, wet=.7, seed=0.0, fat=.35, micro=(7, .0030, 34)):
    """Flayed muscle: wet fibre, white fascia, clots in the hollows."""
    def f(c):
        n = c.n(11, seed=seed); fib = c.ns(52, (1, .14, 1), 0, seed + 3, 3); fine = c.n(90, seed=seed + 5)
        t = base + n * .24 + fib * .34 + light(c, .22) + c.cvb * .22 - sst(0, .5, -c.cv) * .25
        col = ramp('flesh', t)
        w = sst(.18, .4, c.ns(16, (1, .3, 1), 0, seed + 9, 4) + c.cv * .4) * fat; col = mix(col, ramp('pallor', .72 + fib * .3), w * .8)
        return dict(col=col, rough=np.clip(.52 - wet * .34 + fine * .28 + w * .1, .1, .9), metal=0)
    return Mat(f, micro)


def bone(base=.62, stain=.6, seed=0.0, micro=(8, .0013, 40)):
    def f(c):
        n = c.n(10, seed=seed); g = c.ns(40, (1, .2, 1), 0, seed + 2, 3)
        t = base + n * .14 + g * .14 + light(c, .2) + c.cv * .18 - sst(0, .5, -c.cv) * .3
        col = ramp('bone', t); s = np.clip((1 - sst(.3, .85, c.ao)) + sst(0, .5, -c.cv - c.cvb) * .7 + n * .3, 0, 1) * stain
        col = mix(col, ramp('flesh', .3 + n * .2), s * .72)
        return dict(col=col, rough=np.clip(.56 + n * .15 - s * .22, .2, .95), metal=0)
    return Mat(f, micro)


def stone(rname='stone', base=.5, moss=.0, seed=0.0, micro=(6, .0030, 30), blood=.0):
    def f(c):
        n = c.n(3.5, seed=seed); m = c.n(15, seed=seed + 2); fine = c.n(80, seed=seed + 4)
        edge = sst(.06, .5, c.cv + m * .2); cav = np.clip(1 - sst(.2, .85, c.ao) + sst(.04, .4, -c.cv) * .8, 0, 1)
        t = base + n * .20 + m * .14 + fine * .1 + light(c, .16) + edge * .2 - cav * .32
        col = ramp(rname, t); r = .84 + m * .1 - edge * .08
        drip = sst(.1, .45, c.ns(4, (1, .12, 1), 0, seed + 6, 4)) * (1 - np.abs(c.up)); col = mix(col, ramp(rname, t - .2) * .9, drip * .7)
        if moss:
            q = sst(.5 - moss * .5, .8 - moss * .4, c.n(5, 0, seed + 8) + .35 * c.up + cav * .3 + .15); col = mix(col, ramp('verd_stone', .42 + m * .5) * np.array([.9, 1.05, .8]), q * .85); r = r + q * .08
        if blood:
            q = sst(.32 - blood * .3, .5 - blood * .25, c.ns(5, (1, .25, 1), 0, seed + 11, 4) + cav * .1); col = mix(col, ramp('blood', .3 + fine * .3), q * .9); r = r * (1 - q) + .32 * q
        return dict(col=col, rough=np.clip(r, .1, 1), metal=0)
    return Mat(f, micro)


def wax(seed=0.0, glow=0.0, micro=(9, .004, 26)):
    def f(c):
        n = c.n(9, seed=seed); t = .66 + n * .16 + light(c, .2) + c.cvb * .12 - (1 - c.ao) * .28; col = ramp('wax', t)
        col = mix(col, ramp('leather', .3), sst(.2, .5, c.n(6, 0, seed + 3) - c.h * .3 + .1) * .45)
        return dict(col=col, rough=.38 + n * .15, metal=0, emis=ramp('hellfire', .55) * (glow * sst(.0, .5, c.cvb + .3))[:, None] if glow else 0)
    return Mat(f, micro)


def hair(rname='ink', base=.5, seed=0.0, micro=(7, .004, 60)):
    def f(c):
        s = c.ns(90, (1, .06, 1), 0, seed, 3); return dict(col=ramp(rname, base + s * .5 + light(c, .25) + c.cv * .2), rough=np.clip(.5 + s * .3, .3, .9), metal=0)
    return Mat(f, micro)


def leather(base=.45, rname='leather', seed=0.0, micro=(1, .0012, 70)):
    def f(c):
        n = c.n(9, seed=seed); e = sst(.08, .4, c.cv); t = base + n * .18 + light(c) + e * .24 - (1 - c.ao) * .25
        return dict(col=ramp(rname, t), rough=np.clip(.66 + n * .2 - e * .12, .3, .95), metal=0)
    return Mat(f, micro)


def wood(base=.42, seed=0.0, micro=(7, .0035, 26)):
    def f(c):
        g = c.ns(34, (1, .1, 1), 0, seed, 4); n = c.n(6, seed=seed + 1); t = base + g * .4 + n * .15 + light(c) + c.cv * .2 - (1 - c.ao) * .3
        return dict(col=ramp('leather', t) * np.array([.92, .95, 1.0]), rough=.8 + g * .15, metal=0)
    return Mat(f, micro)


def glow(rname, base=.75, power=1.0, seed=0.0, rough=.3, pulse_noise=5):
    """Something that gives light."""
    def f(c):
        n = c.n(pulse_noise, seed=seed); e = ramp(rname, base + n * .3 + c.cvb * .1); return dict(col=e * .5, rough=rough, metal=0, emis=np.clip(e * power, 0, 1))
    return Mat(f)


def dark():
    """The inside of a mouth, a slit, an empty hood."""
    return Mat(lambda c: dict(col=np.tile([.012, .006, .010], (len(c.P), 1)), rough=np.full(len(c.P), .9), metal=0))


def gore_finish(amount=.4, seed=0.0, low=.0, high=.0, skip=(), hands=None):
    """Old and fresh blood over everything: running down, pooled in creases. low/high bias it to the feet or the top;
    hands = [(point, radius)] soaks what the thing has been digging in."""
    def f(c):
        n = c.ns(6, (1, .22, 1), 0, seed, 5); s = c.n(24, 0, seed + 3); q = n + .25 * s + low * (.5 - c.h) + high * (c.h - .5) + .12 * (1 - c.ao)
        if hands is not None:
            for p, r in hands: q = q + 1.1 * np.clip(1 - np.linalg.norm(c.P - np.array(p), axis=1) / r, 0, 1)
        k = sst(.46 - amount * .5, .56 - amount * .46, q) * np.where(np.isin(c.mat, skip), 0, 1) * (c.emis.max(1) < .15)
        old = sst(-.1, .3, c.n(9, 0, seed + 7))[:, None]
        b = ramp('blood', .30 + s * .3) * (1 - old) + ramp('blood', .16 + s * .2) * old
        c.col[:] = c.col * (1 - .88 * k[:, None]) + b * .88 * k[:, None]; c.rough[:] = c.rough * (1 - k) + (.16 + .4 * old[:, 0]) * k; c.metal[:] = c.metal * (1 - .85 * k)
    return f
