"""Three of the four he is besides the Lord: the man in shirt sleeves who is left over; what the seat has made of him when he goes on four legs (Alpha Being); and what is behind the edge (Omega, Destroyer of Worlds, to the waist). His first two shapes are the owner's own (tools/borrow/velscour.py).   build throne_folk velscour_man ..."""
from quickbody import *
from quickbeast import beast
from quickhouse import cube
PALE = (.50, .40, .34)
@make
def velscour_man():
    """A thousand years in one chair, and under all of it a clerk's shirt with the sleeves turned up. Long grey hair, thin wrists with rings of old iron rubbed into them."""
    def more(T, at, q):
        for s in 'LR': h, f = at['hand' + s], at['fore' + s]; c = h + (f - h) * .16; T.add(tube([c + a * .043 for a in _round(f - h)], .007, 5, cap=False), 'rust', bone='fore' + s); T.spot(c, .05, GORE, .5, .5)
    return body('velscour_man', tall=1.90, wide=.95, gaunt=.62, lean=5, hump=.10, neck=1.05, arm=1.04, head='old+hair', skin=PALE, wears=[('breeches', ('linen', (.060, .052, .050))), ('shirt', ('linen', (.60, .56, .49))), ('boots', ('hide', (.05, .035, .03))), ('belt', ('hide', (.07, .04, .03)))], feet='bare', blood=.03, boss=True, tris=9500, sheet=1024, extra=more, light=1.2)
def _round(d, n=14):
    d = unit(d); u = unit(np.cross(d, (0, 0, 1.))); w = np.cross(d, u); return [u * math.cos(a) + w * math.sin(a) for a in np.linspace(0, TAU, n)]
@make
def velscour_alpha():
    """What was there before anybody had manners. Four legs, four wings that are arms with cloth on them, the skull split from the brow to the teeth with the light of the keyhole in it, and round the neck the first link of twelve chains."""
    def more(T, at, q):
        c, h = at['chest'] if 'chest' in at else at['hips'], at['head']; T.r['glow'] = ((1., .16, .22), .42, 1.3); his = q.stuff((.20, .020, .026, .8))
        for k, (z, y, l, f) in enumerate(((.10, .30, 1.15, .10), (-.32, .26, .92, .45))):
            for s in (1, -1):
                e = V3(c[0] + s * .20, c[1] + y * .75, c[2] + z); w = e + V3(s * (.62 - .2 * f), .62 - .2 * k, -.22) * l; T.add(tube([e, (e + w) / 2 + V3(s * .02, .10, .04), w], [.075, .052, .040], 8), 'hide', bone='chest'); tips = [w + V3(s * x, yy, zz) * l for x, yy, zz in ((.95 - .3 * f, .34, -.20), (.98 - .3 * f, -.16, -.30), (.66 - .2 * f, -.60, -.34), (.22, -.80, -.24))]
                for t in tips: T.add(tube([w, (w + t) / 2 + V3(0, .06, .02), t], [.030, .020, .004], 5), 'hide', bone='chest')
                L = tips + [e - V3(0, .30, 0)]
                for i in range(4): a, b_ = L[i], L[i + 1]; m = (a + b_) / 2 * .74 + w * .26; V = np.array([w, a, m, b_] if i < 3 else [w, a, m, b_, e]); F = np.array([(0, 1, 2), (0, 2, 3)] if i < 3 else [(0, 1, 2), (0, 2, 3), (0, 3, 4)]); T.add(cloth(V, F, V[:, :2] * 1., .004), his, bone='chest')
        T.add(tube([at['neck'] + d * .30 for d in _round(h - at['neck'], 16)], .055, 7, cap=False), 'blackiron', bone='neck')
        for a in (-.8, 0, .8): p = at['neck'] + V3(math.sin(a) * .28, -.18, .16); T.add(tube([p, p + V3(math.sin(a) * .06, -.22, .06), p + V3(math.sin(a) * .10, -.42, .04)], [.045, .040, .034], 6), 'blackiron', bone='neck')
        for s in (-1, 1): T.add(tube([q.head(s * .05, .10, .02), q.head(s * .16, .24, -.06), q.head(s * .20, .42, -.20), q.head(s * .10, .56, -.30)], [.05, .042, .028, .004], 7), 'horn', bone='head')
        T.add(tube([q.head(0, .115, -.06), q.head(.006, .10, .10), q.head(-.004, .045, .26)], [.012, .026, .014], 6), q.stuff((1., .16, .22, .35)), bone='head')
    return beast('velscour_alpha', 'quad', like='lizard', size=1.9, hide='scales', tone=(.34, .26, .30), head='skull', horns=None, tail='whip', ears='none', eyes=(1., .16, .20), long=.92, leg=1.25, bulk=1.25, hump=.16, neck=1.15, up=26, headsize=1.35, grows=[('spine', 'crest', 12, 2.2), ('spur', 'back', 10, 1.8), ('spine', 'tail', 6, 1.4)], blood=.25, guardian=True, extra=more, tris=3000)
@make
def velscour_omega():
    """To the waist, because the rest of him is below the edge and holds a door shut. Four arms, a ring of horns, in the middle of it a crown for somebody of the size of a man, and in the open chest a cage with a light in it and a lock."""
    def more(T, at, q):
        k = q.k; c = q(0, 1.32, .11) if callable(q) else at['chest'] + V3(0, 0, .15); T.r['glow'] = ((1., .22, .28), .42, 1.3)
        T.add(put(lump((.075 * k, .095 * k, .07 * k), T.g, (0, 0, 0), .06, 2), c + V3(0, 0, -.015)), q.stuff((1., .22, .28, .35)), bone='chest')
        for x in np.linspace(-.11, .11, 6): T.add(tube([c + V3(x, .17, -.01) * k, c + V3(x * 1.18, .06, .075 - x * x * 3) * k, c + V3(x * 1.18, -.06, .075 - x * x * 3) * k, c + V3(x, -.17, -.02) * k], .0085 * k, 5), 'blackiron', bone='chest')
        for y in (.13, 0, -.13): T.add(tube([c + V3(x, y, .070 - x * x * 3.4) * k for x in np.linspace(-.14, .14, 7)], .0095 * k, 5), 'blackiron', bone='chest')
        T.add(cube((c + V3(0, 0, .088) * k), V3(.062, .078, .026) * k, T.g, .001, .006), 'brass', bone='chest'); T.add(cube((c + V3(0, -.004, .103) * k), V3(.010, .034, .004) * k, T.g, .0, .001), 'dark', bone='chest')
        for i in range(11): a = (i / 10 - .5) * 4.3; d = V3(math.sin(a), math.cos(a), -.25); e = q.p(0, .05, -.07) + d * .10 * k; T.add(tube([e, e + d * .13 * k + V3(0, 0, .03) * k, e + d * .25 * k + V3(0, .02, .07) * k, e + d * .33 * k + V3(0, .05, .13) * k], np.array([.030, .024, .015, .003]) * k * (1.15 if i % 2 else .85), 6), 'horn', bone='head')
        T.add(tube([q.p(math.sin(a) * .034, .145, .005 + math.cos(a) * .034) for a in np.linspace(0, TAU, 13)], .0050 * k, 5, cap=False), q.stuff((.42, .30, .12, .40, .85)), bone='head'); [T.add(tube([q.p(math.sin(a) * .034, .145, .005 + math.cos(a) * .034), q.p(math.sin(a) * .038, .172, .005 + math.cos(a) * .038)], [.0055 * k, .001], 4), q.stuff((.42, .30, .12, .40, .85)), bone='head') for a in np.arange(6) / 6 * TAU]
        for s in 'LR': h, f = at['hand' + s], at['fore' + s]; e = h + (f - h) * .2; T.add(tube([e + a * .062 * k for a in _round(f - h)], .016 * k, 6, cap=False), 'blackiron', bone='fore' + s)
    return body('velscour_omega', tall=1.90, wide=1.20, gaunt=.78, bulk=1.35, lean=9, neck=.96, arm=1.20, head='split', skin=(.115, .060, .066), wears=[('chains', 'blackiron'), ('loin', ('oxblood', (.12, .02, .024)))], second='wide', claws=.05, legs='LR', feet='none', back=None, grows=[('spur', 'shoulders', 12, 1.4), ('spur', 'arms', 8, .7)], blood=.35, boss=True, tris=17000, sheet=2048, extra=more, light=1.15)
