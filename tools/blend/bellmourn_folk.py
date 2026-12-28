"""Four of the people of Bellmourn, and their goat (src/lands/bellmourn/people.js says who is who). Built with quickbody.py out of a few words each.

What they have in common: wool, madder red against tar, wax and ash; something that belongs to the ropes. The felt over their ears (v_bellm_ears) is put on in the game, so that everybody in the town has it, also those whose bodies come from elsewhere. Who they are stands in the book of the Peaks (`look`).
Look: tools/blend/look.py · Into the game: run.py, bake.py, tools/forge/relief.py --add, tools/tests/skins.py"""
import quickbody as QB
from quickbody import *
from quickbody import make, BOOK
from flesh import lump
C = lambda h, base='dun': (base, tuple(((int(h.lstrip('#')[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)))
RAW = C('#8e5f4c', 'flesh')      # skin that has been out in the cold for eleven years
RED, OAT, SMOKE = '#8e3b34', '#9a8a70', '#4a4644'
LIVE = dict(blood=.0, claws=.004)
def scarf(T, at, q, col=RED, n=3, tail=.34):
    """Wound round the neck, and an end that hangs."""
    k = q.k; st = q.stuff(C(col)); c = at['neck']
    for i in range(n): T.add(tube([c + V3(math.sin(a) * (.092 + .006 * i), .012 + i * .030 + .010 * math.sin(a * 2 + i), .010 + math.cos(a) * (.088 + .006 * i)) * k for a in np.linspace(0, 2 * math.pi, 13)], .026 * k, 5, cap=False), st, bone='neck')
    if tail: p = c + V3(.055, .01, .105) * k; T.add(tube([p, p + V3(.02, -.12, .045) * k, p + V3(.03, -tail, .040) * k], [.024 * k, .034 * k, .038 * k], 5), st, bone='chest')
def beard(T, at, q, col='#6a625a', n=9, long=.10, half=False):
    k = q.k; g = T.g; st = q.stuff(C(col))
    for i in range(n):
        x = -.055 + .11 * i / (n - 1)
        if half and x > .01: continue
        a = q.p(x, -.060 - .02 * (1 - abs(x) / .055), .088 - abs(x) * .5); T.add(tube([a, a + V3(x * .3, -long * .55, .020) * k, a + V3(x * .5, -long * g.uniform(.85, 1.15), .004) * k], [.018 * k, .015 * k, .003 * k], 5), st, bone='head')
@make
def folk_bellm_matthis():
    """Number Seven. Hoar in his moustache, sleeves rolled up; he has been dead since Candlemas and has not missed a stroke."""
    def own(T, at, q): beard(T, at, q, '#b8c4cc', 9, .055)
    return QB.body('folk_bellm_matthis', tall=1.76, wide=1.04, gaunt=.72, bulk=1.15, lean=6, head='old', skin=C('#74808a', 'corpse'), wears=[('breeches', C(SMOKE)), 'boots', ('shirt', C('#a8a294')), ('apron', C('#3a302a')), 'belt'], grows=[('icicle', 'head', 6, .45), ('icicle', 'arms', 7, .4)], extra=own, tilt=(6, 0, -8), blood=.0, claws=.004)
@make
def folk_bellm_anders():
    """Clears the roofs. Red ears: the felt is round his neck."""
    def own(T, at, q): scarf(T, at, q, RED, 2, .36); beard(T, at, q, '#7a4a30', 11, .13)
    return QB.body('folk_bellm_anders', tall=1.86, wide=1.20, gaunt=.15, bulk=1.3, belly=.25, lean=7, head='bare+hat', skin=RAW, wears=[('breeches', C('#4a4238')), 'boots', ('coat', C('#5e564c')), 'furs', 'belt'], R='shovel', extra=own, **LIVE)
@make
def folk_bellm_signe():
    """Dogs. She does not look round."""
    def own(T, at, q): scarf(T, at, q, RED, 2, .3)
    return QB.body('folk_bellm_signe', tall=1.75, wide=1.02, gaunt=.4, bulk=1.1, breast=.35, lean=3, head=['bare', ('hood', C('#6a5a48'))], skin=RAW, wears=[('breeches', C('#4a4036')), 'boots', ('coat', C('#6c5c48')), 'furs', 'belt'], R='hook', extra=own, tilt=(-2, 14, 0), **LIVE)
@make
def folk_bellm_gudrun():
    """A goatskin, and above it a new blue hat."""
    def own(T, at, q): pass
    return QB.body('folk_bellm_gudrun', tall=1.67, wide=1.06, gaunt=.3, breast=.5, lean=6, head=['bare', ('hat', C('#3a5a86'))], skin=RAW, wears=[('skirt', C('#5c5246')), 'boots', ('shirt', C(OAT)), 'furs', 'cord'], R='crook', extra=own, tilt=(0, -8, 5), **LIVE)

# ------------------------------------------------------------------------------------------------ and what gives milk
from quickbeast import beast
from quickhouse import cube
@make
def v_bellm_goat():
    """A goat with a wooden bell: the real ones are all in use."""
    def bell(T, at, q):
        n = q.head(0, -.10, -.06) if hasattr(q, 'head') else V3(0, .6, .5); a = V3(0, float(n[1]) - .22, float(n[2]) - .20); st = q.stuff((.20, .13, .075)); T.add(cube(a, (.085, .11, .065), T.g, .006, .012), st, bone='neck'); T.add(tube([a + V3(-.05, .05, 0), a + V3(-.075, .16, -.05), a + V3(0, .235, -.10), a + V3(.075, .16, -.05), a + V3(.05, .05, 0)], .010, 4), q.stuff((.22, .045, .035)), bone='neck')
    return beast('v_bellm_goat', 'quad', like='ram', size=.86, hide='fur', tone=(1.75, 1.66, 1.50), horns='ram', ears='hang', eyes='bile', tail='tuft', leg=.95, bulk=.92, long=.94, blood=0., grows=[('tuft', 'flanks', 9)], extra=bell)
