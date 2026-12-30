# Paints the Lancer's war banner (src/skills/warbanner.js): the Order's gilt V and its ruby on navy wool, as the first game drew it, but as cloth: smooth outlines out of
# the pixels, thread, weave, grime, old blood, moth holes and a frayed hem. Lit flat; the game does the shading. Nothing is generated or bought: only this drawing is read.
#   python tools/forge/warbanner.py <banner_skin_source.webp of the first game: assets/source/classes/lancer/banner/> [out folder, assets/tex] [a big picture to look at]
import sys, os
import numpy as np
from PIL import Image, ImageFilter
W, H = 512, 1024
R = np.random.default_rng(7)
src, out = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '../../assets/tex')

def blur(a, s): return np.asarray(Image.fromarray(np.clip(a * 255, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(s)), dtype='float32') / 255
def step(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(nx, ny, oct=4):
    a, k, w = np.zeros((H, W), 'float32'), 1., 0.
    for _ in range(oct):
        g = R.random((max(2, ny), max(2, nx)), dtype='float32'); a += k * np.asarray(Image.fromarray(g).resize((W, H), Image.BICUBIC)); w += k; k *= .5; nx *= 2; ny *= 2
    a /= w; return np.clip((a - a.min()) / (a.max() - a.min()), 0, 1)
def mix(a, b, k): return a + (b - a) * k[..., None]
def rgb(*c): return np.array(c, 'float32') / 255

im = Image.open(src).convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 128 else 0).getbbox()).resize((W, H), Image.LANCZOS)
A = np.asarray(im, dtype='float32') / 255; r, g, b, a = [A[..., i] for i in range(4)]
Y, X = np.mgrid[0:H, 0:W].astype('float32'); u, v = X / W, Y / H
soft = lambda m, s=4.2, t=.46: step(t - .10, t + .10, blur(m.astype('float32'), s))        # a mask of steps becomes a drawn line
gold = soft((r - b > .06) & (a > .5)); red = soft((r > .45) & (g < .30) & (b < .30) & (a > .5), 7.5, .36) * gold
trim = soft((b > r + .04) & (g > .30) & (a > .5) & ((u < .12) | (u > .88) | (v > .76) | (v < .05)), 3.4) * (1 - gold)
form = blur(np.clip(r * .5 + g * .5, 0, 1) * (gold > .3), 3.2) / np.maximum(.25, blur((gold > .3).astype('float32'), 3.2))        # how the first game lit the metal: that is how the thread is laid

big, mid, fine = noise(3, 6), noise(9, 18), noise(70, 140, 3)
weft, warp = .5 + .5 * np.sin(Y * 2 * np.pi / 4), .5 + .5 * np.sin(X * 2 * np.pi / 4); weave = np.where(((X // 4 + Y // 4) % 2) > 0, weft, warp)
cloth = mix(np.broadcast_to(rgb(20, 25, 52), (H, W, 3)), rgb(38, 48, 92), .25 + .75 * mid) * (.80 + .28 * weave * (.5 + fine))[..., None]
cloth = mix(cloth, rgb(84, 88, 112), step(.62, .95, big) * .35)                                                # where the sun has had it
stitch = .5 + .5 * np.sin((X * np.where(u < .5, 1, -1) + Y * .75) * 2 * np.pi / 5.2)                            # satin stitch, slanting outwards from the middle
thread = mix(mix(np.broadcast_to(rgb(78, 52, 24), (H, W, 3)), rgb(162, 122, 60), step(.22, .62, form)), rgb(212, 182, 118), step(.62, .92, form)) * (.70 + .42 * stitch)[..., None] * (.82 + .3 * mid)[..., None]
ruby = mix(np.broadcast_to(rgb(86, 8, 12), (H, W, 3)), rgb(214, 36, 30), step(.35, .85, blur(r, 2.5))) * (.80 + .30 * stitch)[..., None]
braid = mix(np.broadcast_to(rgb(30, 35, 50), (H, W, 3)), rgb(74, 80, 98), .5 + .5 * np.sin((X + Y) * 2 * np.pi / 9)) * (.75 + .35 * mid)[..., None]
edge = np.clip(blur(np.maximum(gold, trim * .8), 5.5) - np.maximum(gold, trim), 0, 1)                              # the shadow the raised work throws on the wool
C = cloth * (1 - .75 * np.clip(edge * 1.8, 0, 1))[..., None]; C = mix(C, braid, trim); C = mix(C, thread, gold); C = mix(C, ruby, red)

worn = step(.60, .82, noise(26, 52, 3)) * gold * (1 - red); C = mix(C, cloth * .75, worn * .55)                      # gilt that has rubbed through
grime = step(.25, 1.05, v * .75 + (mid - .5) * .55); C = C * (1 - .50 * grime)[..., None] * mix(np.ones((H, W, 3), 'float32'), rgb(232, 214, 190), grime)
line = .70 + .10 * (big - .5) + .05 * (mid - .5); tide = np.exp(-((v - line) / .006) ** 2) * .30 + np.exp(-((v - line - .085) / .008) ** 2) * .22; C = C * (1 - tide)[..., None]      # how high the water stood
bl = np.zeros((H, W), 'float32')
for _ in range(34):
    x, y, s = R.normal(.62, .22), min(.97, .60 + abs(R.normal(0, .20))), abs(R.normal(0, .010)) + .003; run = R.uniform(1, 5) if R.random() < .4 else 1
    d = np.hypot(u - x, np.where(v > y, (v - y) * 2 / run, (v - y) * 2)) + (fine - .5) * .010; bl = np.maximum(bl, step(s + .004, s - .002, d))
C = mix(C, rgb(52, 12, 9) * 1.0, bl * .82)
C = mix(C, rgb(14, 11, 10), step(.58, .80, noise(6, 12)) * .30 * step(.0, .5, v))                                  # soot

drape = noise(11, 3, 2); drape = blur(blur(step(.05, .95, drape + (noise(5, 2, 2) - .5) * .5), 17), 13); drape = np.clip((drape - drape.min()) / (drape.max() - drape.min()), 0, 1); C = C * (.74 + .40 * drape)[..., None]      # it has hung in folds for years, and the dirt lies in them

# the outline: straight sides that have frayed, a hem that hangs in threads, nicks and one burnt tear; where moths have been it is only thin and dark (a hole of two pixels is a dead pixel on a phone)
sil = blur(a, 3.0); fray = (noise(60, 90, 3) - .5) * .30; comb = step(.35, .65, np.asarray(Image.fromarray(R.random((1, 128), dtype='float32')).resize((W, 1), Image.BILINEAR)).repeat(H, 0))
al = step(.42, .58, sil + fray * (.35 + .65 * step(.55, .95, v)) - comb * .34 * step(.80, .99, v) * (1 - step(.80, 1., sil)))
for x, y, s in ((.17, .63, .020), (.80, .72, .026), (.30, .83, .017)):
    d = np.hypot(u - x, (v - y) * 2) + (noise(30, 60, 2) - .5) * .020; C = C * (1 - .62 * step(s + .020, s - .010, d))[..., None]
for x, y, w, h in ((0, .118, .105, .030), (1, .405, .120, .036), (0, .575, .080, .026)):      # torn in from the side: a wedge with a charred lip, one of them high enough to be seen when nothing is out yet
    e = np.abs(u - x); d = np.abs(v - y - e * .16) - h * np.clip(1 - e / w, 0, 1) ** .8 * .5 + (noise(40, 80, 2) - .5) * .008; d = np.where(e > w, np.maximum(d, (e - w) * .5), d); al *= step(-.0015, .0025, d); C = mix(C, rgb(10, 8, 7), step(.017, .001, d) * .9)
for x, y, s in ((.985, .245, .014), (.02, .70, .018)):
    d = np.hypot(u - x, (v - y) * 2) + (noise(40, 80, 2) - .5) * .024; al *= step(s - .003, s + .003, d); C = C * (1 - .6 * step(s + .020, s, d))[..., None]
q = np.clip((v - .835) / .085, 0, 1); d = np.abs(u - (.735 - .03 * q) + (noise(24, 60, 2) - .5) * .030) - .062 * q ** .7; d = np.where(v < .835, np.hypot(u - .735, (v - .835) * 2), d); al *= step(-.003, .003, d); C = mix(C, rgb(9, 7, 6), step(.045, .004, d) * .92 * step(.80, .84, v))      # the tear, and what the fire left of its edges
al[:22] = 1; C[:22] = C[:22] * .8                                                                               # the sleeve round the bar is whole

grey = C @ np.array([.30, .59, .11], 'float32'); C = mix(C, np.repeat(grey[..., None], 3, 2) * rgb(250, 252, 268), (1 - np.maximum(gold, red)) * .20)      # seen against the sky light it went cobalt: wool that has hung in the rain has lost a fifth of its blue
height = np.clip(gold * .55 + trim * .30, 0, 1) * (.75 + .25 * stitch) + weave * .10 * (1 - gold) + blur(gold, 3) * .35 + fine * .05
low, hi = blur(drape, 5), blur(np.clip(height / 1.3, 0, 1), .8); gx, gy = np.gradient(hi, axis=1) * 7 + np.gradient(low, axis=1) * 22, np.gradient(hi, axis=0) * 7 + np.gradient(low, axis=0) * 22; n = np.dstack([-gx, gy, np.ones((H, W), 'float32')]); n /= np.linalg.norm(n, axis=2, keepdims=True)
C = np.clip(C, 0, 1); C[al < .02] = rgb(26, 32, 62)
Image.fromarray((np.dstack([C, al]) * 255).astype('uint8'), 'RGBA').save(os.path.join(out, 'warbanner_c.webp'), quality=84, method=6)
Image.fromarray(((n * .5 + .5) * 255).astype('uint8'), 'RGB').resize((W // 2, H // 2), Image.LANCZOS).save(os.path.join(out, 'warbanner_n.webp'), quality=82, method=6)
E = np.clip(C * np.maximum(gold, red)[..., None] * (1 - .5 * worn)[..., None] * al[..., None], 0, 1); Image.fromarray((E * 255).astype('uint8'), 'RGB').resize((W // 2, H // 2), Image.LANCZOS).save(os.path.join(out, 'warbanner_e.webp'), quality=80, method=6)      # what burns when it is all out: thread and stone, never the wool
if len(sys.argv) > 3:
    s = Image.new('RGB', (W * 2, H), (96, 92, 86)); p = Image.fromarray((np.dstack([C, al]) * 255).astype('uint8'), 'RGBA'); s.paste(p, (0, 0), p); s.paste(Image.fromarray(((n * .5 + .5) * 255).astype('uint8')), (W, 0)); s.save(sys.argv[3])
print({f: os.path.getsize(os.path.join(out, f)) for f in ('warbanner_c.webp', 'warbanner_n.webp', 'warbanner_e.webp')})
