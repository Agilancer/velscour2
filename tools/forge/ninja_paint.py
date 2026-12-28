"""What the first suit of the Ninja is made of: for every dot of the sheet its colour, how rough, how much metal, and the small relief that no triangle carries. By place on the body, never by place on the sheet.
Nearly black in the trunk and lighter in the limbs (all black he was one blot at the size of a phone: nobody saw what arm and leg did), and three stuffs one tells apart: leather (dull, brown-violet in the wear), steel (cold, bright only where something rubs), cloth (drinks the light). Red belongs to the scarf alone; violet is a thread here and there."""
import io, re
import numpy as np
import ninja_shapes as N
from ninja_shapes import sst, left, noise, mix, A, Limb
MORE, ANGLE = {}, {'trousers': 80, 'hood': 80, 'arm_skin': 80, 'cuirass': 75, 'scarf': 75, 'boot': 75, 'bracer': 75, 'tail0': 85, 'tail1': 85}
c_ = lambda *v: np.array(v, np.float32)
STEEL, EDGE, SOOT = c_(.375, .390, .450), c_(.66, .68, .78), c_(.075, .074, .090)
LACK, LACKEDGE = c_(.150, .153, .180), c_(.52, .53, .62)
LEATHER, WORN = c_(.112, .107, .118), c_(.268, .248, .252)
CLOTH, THREAD = c_(.110, .112, .132), c_(.208, .210, .242)
RED, REDDARK, REDWORN = c_(.345, .034, .036), c_(.135, .014, .022), c_(.47, .105, .085)
SKIN, VIOLET, STRAP = c_(.445, .300, .225), c_(.335, .255, .520), c_(.128, .094, .078)
KIND = {'hood': 'cloth', 'blade': 'brow', 'crest': 'brow', 'knot': 'cloth', 'face': 'face', 'eyes': 'eyes', 'scarf': 'red', 'tail': 'red', 'cuirass': 'leather', 'chest_plate': 'lack', 'scales': 'lack', 'back_plate': 'lack', 'strap': 'strap', 'buckle': 'steel', 'girdle': 'strap', 'clasp': 'steel', 'arm_skin': 'skin', 'band_red': 'strap', 'shoulder': 'lack', 'bracer': 'steel', 'hand_plate': 'steel', 'trousers': 'cloth', 'side': 'lack', 'panel': 'panel', 'thigh_strap': 'strap', 'thigh_case': 'strap', 'thigh_knives': 'steel', 'shin_guard': 'steel', 'knee_plate': 'steel', 'boot': 'leather'}
kind = lambda n: KIND[max((k for k in KIND if n.startswith(k)), key=len)]


def weave(p, f=900.): return np.sin(p[:, 0] * f) * np.sin(p[:, 1] * f + p[:, 2] * f * .5) + np.sin(p[:, 2] * f) * np.cos(p[:, 1] * f * .97)
def on_wrap(p): q = left(p); L = Limb(q, N.SHO, N.ELB, N.OUT); return sst(N.WRAP - .001, N.WRAP + .001, L.s - .010 * np.cos(L.a))
def leather_side(p): q = left(p); L = Limb(q, N.ELB, N.WRI, N.DORSAL); return sst(1.86, 1.92, np.abs(L.a))
def inner_leg(p): L = Limb(left(p), N.HIP, N.KNEE, N.FRONT); return sst(-.055, -.048, np.cos(L.a + 1.35) * -L.r) * 0 + sst(.022, .026, np.sin(L.a) * -L.r) * sst(.30, .32, L.t)
def rivets(q, pts, r=.0042): return np.max([1 - sst(r * .75, r, np.linalg.norm(q - A(*c), axis=1)) for c in pts], 0)
def cord(n, p):
    """The violet cord that ties the lames: short upright stitches in pairs, a hand's breadth of them near the upper edge of a plate."""
    q = left(p)
    if n in ('sideL0', 'sideR0'):
        i = int(n[-1]); top = (1.018, .964, .908)[i] - (.024 if i == 0 else .012); a = np.arctan2(q[:, 2] + .012, np.maximum(q[:, 0] - .115, 1e-4)) * .105 + .004; v = q[:, 1] - top + .008; u = a
    else: return np.zeros(len(p), np.float32)
    k = np.abs(((u / .021) % 1) - .5) * .021; return (1 - sst(.0011, .0019, np.abs(k - .0030))) * (1 - sst(.0062, .0075, np.abs(v)))


def grain(n, p):
    """Relief finer than the shape: metres."""
    k = kind(n)
    if k in ('cloth', 'panel', 'red'): h = .00010 * weave(p) + .00025 * noise(p, 190, 5, 2) + (.0006 * noise(p, 60, 6, 2) if k == 'red' else 0)
    elif k in ('leather', 'strap'): h = .00028 * np.abs(noise(p, 330, 7, 2)) + .0003 * noise(p, 90, 8, 2)
    elif k == 'skin': w = on_wrap(p); h = (1 - w) * (.00014 * noise(p, 420, 9, 2) + .0006 * noise(p, 45, 10, 2)) + w * (.00016 * weave(p, 800) + .0004 * noise(p, 130, 11, 2))
    elif k == 'face': h = .00012 * noise(p, 500, 9, 2)
    elif k == 'eyes': h = np.zeros(len(p), np.float32)
    else: h = .00022 * noise(p, 120, 12, 3) - .0005 * sst(.42, .60, noise(p, 55, 13, 3)) - .00025 * scratch(p)
    if n == 'cuirass': q = left(p); h = h + .0007 * stitch(q)
    return (h + .0010 * cord(n, p)).astype(np.float32)
def stitch(q): d = np.abs(q[:, 0] - .082 - .0035); return (1 - sst(.0008, .0016, d)) * (((q[:, 1] / .0085) % 1) < .6) * (q[:, 2] > 0) * sst(1.27, 1.25, q[:, 1])
def scratch(p, seed=0):
    """Thin straight lines, each its own way."""
    s = 0
    for i, (v, f) in enumerate(((A(.6, .7, .3), 41), (A(-.5, .8, .33), 33), (A(.2, .9, -.6), 50))): v = v / np.linalg.norm(v); u = np.cross(v, A(.3, .1, .9)); x = p @ u; line = np.abs(((x * f + 2.2 * noise(p, 5, 40 + i, 1)) % 1) - .5) * 2; s = np.maximum(s, sst(.925, .985, line) * sst(.15, .40, noise(p, 20, 43 + i, 2)))
    return s


def paint(n, p, g, bend, o):
    """-> colour (sRGB, 0 to 1), roughness, metal, relief (not used here), light of its own"""
    k = kind(n); q = left(p); Z = len(p); n1, n2, n3 = noise(p, 9, 1, 3), noise(p, 34, 2, 3), noise(p, 140, 3, 2); deep = np.clip(sst(.72, .28, o), 0, 1); hollow = sst(-.02, -.14, bend); edge = sst(.035, .16, bend + .035 * n2 + .03 * n3); m = np.zeros(Z, np.float32); E = np.zeros((Z, 3), np.float32); L = lambda a, b, t: a + (b - a) * np.clip(t, 0, 1)[:, None]; tile = lambda c: np.tile(c, (Z, 1)); tone = lambda c, a: c * (1 + a)[:, None]
    y = p[:, 1]; dust = sst(.42, .02, y + .16 * n1 + .05 * n2) * .55
    if n[:5] == 'blade': free = 1 - sst(1.25, 1.6, np.arctan2(np.abs(p[:, 0]), p[:, 2] + .022)); hollow, deep = hollow * free, deep * free          # the points of the feathers stand free: soot in there was a black hole
    if k in ('steel', 'brow', 'lack'):
        base, hi = (STEEL * (1.18 if n in ('shin_guard', 'knee_plate') else 1.), EDGE) if k == 'steel' else (STEEL * 1.25, EDGE * 1.10) if k == 'brow' else (LACK, LACKEDGE); B = tone(tile(base), .16 * n1 + .20 * n2 + .08 * n3); r = np.full(Z, .42 if k != 'lack' else .40) + .10 * n2 + .05 * n3; m = np.full(Z, .92 if k != 'lack' else .55); up = sst(-.3, .8, g[:, 1])
        calm = .35 if re.match('shoulder|side|clasp|buckle', n) else 1.; B = L(B, SOOT, .80 * hollow + .50 * deep + .35 * calm * sst(.05, .5, n1 + .4 * n2)); r = r + .28 * hollow + .16 * deep; e = np.clip(edge * (.62 + .5 * n2 + .25 * up), 0, 1); B = L(B, hi, e * .85); m = np.maximum(m, e * .95); r = mix(r, .30, e * .8); s = scratch(p) * (1 - hollow) * .55; B = L(B, hi * .85, s); m = np.maximum(m, s); ru = sst(.40, .62, noise(p, 26, 14, 3) + .30 * hollow) * .5 * calm; B = L(B, c_(.150, .092, .066), ru); r = r + .30 * ru; m = m * (1 - .7 * ru)
        if n[:5] == 'blade': a = np.arctan2(p[:, 0], p[:, 2] + .022); lin = sst(-.15, -.45, g[:, 0] * np.sin(a) + g[:, 2] * np.cos(a)) * (1 - free); B = L(B, STEEL * 1.05, lin); m = m * (1 - .85 * lin); r = mix(r, .62, lin)          # their inner side, seen across the skull, is dull: bare steel had nothing to mirror there but the dark
        if k == 'lack': co = cord(n, p); B = L(B, VIOLET * (.75 + .5 * o[:, None].mean()), co * .95); r = mix(r, .85, co); m = m * (1 - co)
        if n == 'bracer': s = leather_side(p); Lm = Limb(q, N.ELB, N.WRI, N.DORSAL); b = tone(tile(LEATHER), .25 * n2); b = L(b, WORN, edge * .4); lace = (1 - sst(.0020, .0030, np.abs(np.abs((Lm.s / .022) % 1 - .5) * .022 - .3 * np.abs(np.abs(Lm.a) - np.pi) * .03))) * (np.abs(np.abs(Lm.a) - np.pi) < .55); b = L(b, STRAP * 1.6, lace * .8); B = mix(B, b, s[:, None]); r = mix(r, .66, s); m = m * (1 - s)
        if n == 'thigh_knives': L2 = Limb(p * A(-1, 1, 1), N.HIP, N.KNEE, A(1, 0, .25)); gr = sst(.098, .102, L2.s) * sst(.162, .158, L2.s); B = L(B, STRAP, gr); m = m * (1 - gr); r = mix(r, .8, gr)
    elif k in ('leather', 'strap'):
        base = LEATHER if k == 'leather' else STRAP; B = tone(tile(base), .20 * n1 + .22 * n2 + .10 * n3); r = np.full(Z, .56) + .12 * n2 + .06 * n3; B = L(B, SOOT * .9, .65 * hollow + .45 * deep); e = np.clip(edge * (.65 + .6 * n2), 0, 1); B = L(B, WORN if k == 'leather' else WORN * c_(1.0, .86, .74), e * .62); r = r - .10 * e + .14 * hollow; cr = sst(.06, .0, np.abs(noise(p, 75, 15, 2))) * sst(.05, .4, n1 + .3); B = B * (1 - .30 * cr)[:, None]
        if n == 'cuirass': s = stitch(q); B = L(B, c_(.30, .27, .31), s * .8); r = r + .2 * s
        if n == 'boot': so = sst(.0140, .0115, y); B = L(B, c_(.075, .068, .066), so); r = mix(r, .92, so); w = sst(.10, .12, y); b = tone(tile(c_(.285, .278, .300)), .22 * n1 + .28 * n2 + .07 * weave(p, 700)); b = L(b, SOOT * .8, .85 * hollow + .5 * deep); b = L(b, c_(.42, .41, .44), np.clip(sst(.015, .10, bend + .03 * n3) * (.6 + .6 * n2), 0, 1) * .65); B = L(B, b, w); r = mix(r, .90, w); La = Limb(q, N.KNEE, N.ANK, N.FRONT); th = np.maximum(1 - sst(.0068, .0082, N.thong(La)), sst(-.0200, -.0180, y - (.452 + .020 * np.sin(np.arctan2(p[:, 2] - .03, q[:, 0] - .19))))) * w; b = L(L(tone(tile(STRAP * 1.35), .22 * n2 + .1 * n3), SOOT, .5 * hollow), c_(.36, .285, .225), edge * .7); B = L(B, b, th); r = mix(r, .58, th); ft = (1 - w) * (1 - so); B = L(B, L(B * c_(1.55, 1.38, 1.25), c_(.33, .275, .235), e * .55), ft)
        if n in ('strap', 'girdle', 'thigh_strap'): r = r + .02
    elif k in ('cloth', 'panel'):
        B = tone(tile(CLOTH * (1.75 if n == 'hood' else 1) if k == 'cloth' else CLOTH * c_(.92, .88, 1.04)), .14 * n1 + .16 * n2 + .07 * weave(p, 700)); r = np.full(Z, .90) + .05 * n2; B = L(B, SOOT * .85, .55 * deep + .45 * hollow); wear = np.clip(sst(.02, .12, bend + .03 * n3) * (.6 + .6 * n2), 0, 1); B = L(B, THREAD, wear * .55)
        if n == 'trousers':
            Lh, eh = N.hide(p); Lb, mb, eb = N.seat(p); eh = np.maximum(eh, eb); s = sst(.0005, .0025, eh); b = tone(tile(c_(.158, .142, .138)), .20 * n1 + .22 * n2 + .10 * n3); b = L(b, SOOT * .9, .75 * hollow + .45 * deep); ed = np.clip(sst(.02, .13, bend + .035 * n2) * (.7 + .6 * n2), 0, 1); b = L(b, c_(.335, .295, .270), ed * .70); row = (1 - sst(.0008, .0016, np.abs(eh - .0085))) * (((Lh.s + Lh.a * Lh.r) / .0085 % 1) < .6); b = L(b, c_(.34, .31, .33), row * .8); B = L(B * 1.95, THREAD * 1.45, wear * .34); B = mix(B, b, s[:, None]); r = mix(r, .55 + .10 * n2 - .10 * ed, s)
        if n == 'hood': mk = sst(.0015, -.0015, N.mask_edge(q)); B = B * (1 + .22 * mk)[:, None]; rim = (1 - sst(.0020, .0035, np.abs(N.slit(p) - .004))) * (p[:, 2] > .02); B = L(B, THREAD * .9, rim * .35)
        if n.startswith('panel'):
            sx = 1 if n[5] == 'L' else -1; t = np.clip((1.03 - y) / .30, 0, 1); x = p[:, 0] * sx - (.046 + .030 * t); w = mix(.033, .043, t); d = w - np.abs(x); line = (1 - sst(.0011, .0019, np.abs(d - .0065))); fig = np.abs(np.abs(((y / .034) % 1) - .5) * .034 - .8 * np.abs(x)) ; dia = (1 - sst(.0009, .0017, np.abs(fig - .0045))) * (np.abs(x) < .013) * sst(.25, .5, t); B = L(B, VIOLET * .92, (line * .85 + dia * .60) * (1 - .4 * sst(.1, .5, n2)))
    elif k == 'red':
        B = tone(tile(RED), .16 * n1 + .18 * n2 + .07 * weave(p, 700)); r = np.full(Z, .88) + .05 * n2; B = L(B, REDDARK, .70 * deep + .60 * hollow + .25 * sst(.1, .6, n1)); B = L(B, REDWORN, np.clip(sst(.015, .11, bend + .02 * n3) * (.55 + .7 * n2), 0, 1) * .45); low = sst(.98, .72, y + .05 * n2) if n.startswith('tail') else np.zeros(Z); B = L(B, c_(.10, .045, .050), low * .55)
    elif k == 'skin':
        w = on_wrap(p); B = tone(tile(SKIN), .10 * n1 + .10 * n2 + .07 * n3); B = L(B, c_(.40, .20, .155), .35 * sst(.1, .6, noise(p, 20, 16, 2))); B = L(B, c_(.135, .085, .070), .60 * deep + .38 * hollow + .42 * sst(.05, .55, n1 * .8 + n2 * .6)); B = L(B, c_(.60, .43, .33), .30 * sst(.03, .10, bend)); r = np.full(Z, .54) + .10 * n2 + .05 * n3; b = tone(tile(CLOTH * 1.75), .22 * n2 + .08 * weave(p, 700)); b = L(b, SOOT, .6 * hollow + .5 * deep); b = L(b, THREAD * 1.45, sst(.02, .10, bend) * .55); B = mix(B, b, w[:, None]); r = mix(r, .92, w)
        for a, b_, sd in ((A(.262, 1.375, .010), A(.268, 1.335, -.030), 0), (A(-.270, 1.360, -.045), A(-.262, 1.325, .005), 1)): d = b_ - a; t = np.clip(((p - a) @ d) / (d @ d), 0, 1); s = 1 - sst(.0008, .0022, np.linalg.norm(p - a - t[:, None] * d + .0012 * noise(p, 120, 17, 1)[:, None], axis=1) - .012 * 0); B = L(B, c_(.56, .40, .34), s * .8)
    elif k == 'face':
        B = tone(tile(SKIN * .92), .10 * n2 + .06 * n3); B = L(B, c_(.090, .062, .058), .40 * deep + .35 * hollow); e = N.EYE; u, v = (q[:, 0] - e[0]) / .0150, (y - e[1]) / .0100; kohl = np.exp(-np.maximum(np.hypot(u * .85, v * .85) - .62, 0) ** 2 / .075) * .90; B = L(B * 1.12, c_(.036, .028, .034), kohl); bx = q[:, 0]; bl = y - (1.6875 + .16 * (bx - .016) - 7 * np.maximum(bx - .036, 0) ** 2 * 0); br = (1 - sst(.0020, .0040, np.abs(bl + .0010 * noise(p * A(1, .3, 1), 400, 18, 1)))) * sst(.010, .014, bx) * sst(.056, .048, bx); B = L(B, c_(.055, .045, .045), br * .9); r = np.full(Z, .60) + .06 * n2
    elif k == 'eyes':
        d = q - N.EYE - A(0, 0, .0006); look = np.hypot(d[:, 0] + .0008, d[:, 1] + .0004); B = L(tile(c_(.34, .325, .33)), c_(.20, .13, .13), .8 * sst(.0062, .0115, look)); ir = 1 - sst(.0054, .0061, look); B = L(B, L(tile(c_(.50, .46, .72)), c_(.12, .09, .20), sst(.0028, .0054, look)), ir); pu = 1 - sst(.0019, .0024, look); B = L(B, c_(.012, .010, .014), pu); B = B * (1 - .55 * sst(.0000, .0020, d[:, 1]))[:, None]; r = np.full(Z, .14); gl = 1 - sst(.0008, .0013, np.hypot(d[:, 0] - .0020, d[:, 1] - .0004)); B = L(B, c_(.95, .95, 1.), gl); E = (c_(.40, .32, .68) * (ir * (1 - pu) * (.35 + .55 * sst(.0054, .0030, look)))[:, None] + c_(.9, .9, 1.) * gl[:, None]).astype(np.float32)
    if k != 'eyes' and dust.max() > 0: d = np.clip(dust * (.5 + .6 * sst(-.2, .5, n2) + .4 * sst(.2, .9, g[:, 1])), 0, .75); B = L(B, c_(.180, .164, .150), d * .60); r = mix(r, .92, d); m = m * (1 - .6 * d)
    return np.clip(B, .012, 1), np.clip(r, .12, .97), np.clip(m, 0, 1), None, E


def hands(X, old, shut):
    """Thin black gloves. Shape and creases are those of the hands he always had."""
    from PIL import Image
    pic = {k: np.asarray(Image.open(io.BytesIO(old['pic_' + k].tobytes())).convert('RGB'), np.float32) / 255 for k in ('base', 'normal')}; p, g = X[:, :3].astype(np.float32), X[:, 3:6]; g = g / (np.linalg.norm(g, axis=1, keepdims=True) + 1e-9); uv, t, sg = X[:, 10:12], X[:, 12:15], np.sign(X[:, 15:16])
    from scipy import ndimage as nd
    at = lambda a: np.stack([nd.map_coordinates(a[..., c], [uv[:, 1] * a.shape[0] - .5, uv[:, 0] * a.shape[1] - .5], order=1, mode='nearest') for c in range(3)], 1)
    t = t - g * (t * g).sum(1, keepdims=True); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; b = np.cross(g, t) * sg; nm = at(pic['normal']) * 2 - 1; w = t * nm[:, :1] + b * nm[:, 1:2] + g * nm[:, 2:]; w /= np.linalg.norm(w, axis=1, keepdims=True) + 1e-9; l = at(pic['base']) @ c_(.3, .59, .11); s = np.clip((l - np.median(l)) / (l.std() + 1e-6), -2.5, 2.5); o = shut(p, g.astype(np.float32)); n2 = noise(p, 40, 2, 3); B = LEATHER * (1 + .16 * s + .12 * n2)[:, None]; e = sst(.9, 2.4, s); B = B + (WORN - B) * (e * .45)[:, None]; B = B + (SOOT * .8 - B) * (sst(.6, .2, o) * .5)[:, None]; r = np.clip(.60 + .10 * n2 - .08 * e, .3, .95)
    return np.column_stack([np.clip(B, .012, 1), r, np.zeros(len(p)), o, w, np.zeros((len(p), 3))]).astype(np.float32)
