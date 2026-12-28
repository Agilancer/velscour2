"""The White Gypsum Sea, a bare draft out of words. The fifth hour comes from everywhere at once and throws no shadow; black cloth on poles, and the people are the dark."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('chalk_a', 'ripples', '#767c88 #aab0b8 #c4c8ce #30343e', waves=8, sharp=.35, cross=.1, pebbles=.05, wander=.6, light=1.05, across=4.2)
ground('chalk_b', 'cracked', '#a0a6ae #bcc0c6 #2c303a #8c929c', plate=44, curl=.7, gap=3, across=3.6)
ground('chalk_c', 'flags', '#1c1f27 #4a4f5c #5c626e #343844', big=72, pattern='great', cracked=.5, worn=.5, over='snow', much=.25, overc='#c4c8ce', across=4.0)
@thing('v_chalk_veil')
def _(g):
    """A cloth on two poles. Somebody wanted to be able to see."""
    P = g.st('pole#3a3c44'); K = g.st('cloth#20232c'); [g.add(tube([(x, 0, 0), (x * 1.03, 3.5, .05)], .055, 6), P) for x in (-1.0, 1.0)]; g.add(tube([(-1.15, 3.35, .04), (1.15, 3.42, .04)], .04, 5), P); n, m = 8, 5
    V = np.array([(-1. + 2. * i / n, 3.36 - (2.3 + .5 * math.sin(i * 2.1)) * j / m, .04 + .16 * math.sin(i * 1.9 + j * .5) * j / m + .35 * (j / m) ** 2) for j in range(m + 1) for i in range(n + 1)]); w = n + 1; F = [f for j in range(m) for i in range(n) for f in ((j * w + i, j * w + i + 1, j * w + i + w), (j * w + i + 1, j * w + i + w + 1, j * w + i + w))]; g.add((V, np.array(F + [q[::-1] for q in F]), None), K); g.add(lump((.5, .16, .4), g.g, (-1., 0, 0), .15, 1), g.st('limestone#b4b8be')); g.add(lump((.5, .16, .4), g.g, (1., 0, 0), .15, 1), g.st('limestone#b4b8be'))
post('v_chalk_post', 'column', '#343844'); stub('v_chalk_stub', 'column', '#aab0b8'); low('v_chalk_low', 'sand', '#b0b5bd'); weed('v_chalk_weed', 'twig', '#2c303a'); stair('v_chalk_stair', 'limestone', '#8c929c')
lamp('v_chalk_lamp_a', 'cage', '#f4f6ff', '#20232c', foot='hook'); lamp('v_chalk_lamp_c', 'bowl', '#f4f6ff', '#343844', on='floor')
small('v_chalk_mould', 'idol', '#c4c8ce', of_='face'); small('v_chalk_urn', 'urn', '#20232c'); small('v_chalk_shroud', 'shroud', '#2c303a'); small('v_chalk_coffin', 'coffin', '#a0a6ae #20232c'); small('v_chalk_jar', 'jar', '#343844'); small('v_chalk_cage', 'cage', '#30343c'); small('v_chalk_bones', 'bones', '#8c8c90'); small('v_chalk_rose', 'geode', '#aab0b8 #d8dce4', shine=.3); small('v_chalk_sack', 'sack', '#4a4f5c')
thing('v_chalk_arch', 'arch', w=2.4, h=3.6, thick=.6, stuff='limestone#343844', pointed=True, broken=.4)
@thing('v_chalk_great', great=True)
def _(g):
    """The colossus on the rim of the hole. He does not want to see it."""
    W, B = g.st('limestone#c0c4ca'), g.st('limestone#a0a6ae'); g.throne(at=(0, 0, -.7), h=4.4, stuff='obsidian#2c303a', cushion='cloth#20232c', spikes=5, skulls=False)
    g.add(tube([(0, 1.0, -.45), (0, 1.9, -.45), (0, 2.75, -.38), (0, 3.05, -.3)], [.62, .60, .78, .26], 10), W); g.add(lump((.42, .52, .44), g.g, (0, 3.45, -.12), .04, 2), W)
    for s in (-1, 1):
        g.add(tube([(s * .34, 1.15, -.3), (s * .52, 1.35, .95), (s * .50, .15, 1.15)], [.34, .30, .20], 8), W); g.add(lump((.26, .16, .42), g.g, (s * .50, .12, 1.35), .05, 1), B)
        g.add(tube([(s * .74, 2.68, -.35), (s * .98, 2.05, .35), (s * .42, 2.95, .42), (s * .20, 3.40, .36)], [.24, .20, .16, .15], 7), B); [g.add(tube([(s * (.10 + k * .09), 3.32, .37), (s * (.05 + k * .08), 3.66 - .03 * k, .30)], .045, 5), W) for k in range(4)]
    g.pool(at=(0, 0, 2.2), r=1.0, h=.22, stuff='limestone#a0a6ae', water='pit'); g.lamp('cage', (-2.2, 0, 1.0), '#f4f6ff'); g.small('shroud', (2.2, 0, 1.0), 30, 1.3)

@make
def v_chalk_crawler(): return QT.beast('v_chalk_crawler', 'quad', like='lizard', size=1.15, hide='bald', tone=(.20, .16, .20), sprawl=1., long=1.2, gaunt=.8, head='face', ears='none', eyes='blind', tail='stump', grows=[('nail', 'back', 10)], blood=.6)
@make
def v_chalk_monk(): return QB.body('v_chalk_monk', tall=2.45, wide=.95, gaunt=.6, head='eyeless+veil+mitre', wears=[('robe', ('ashwool', (.70, .71, .74))), ('cloak', ('dun', (.022, .024, .032))), ('shawl', ('dun', (.018, .020, .028)))], R='staff', skin=(.60, .58, .56), blood=.5)
@make
def v_chalk_grinder(): return QB.body('v_chalk_grinder', tall=1.7, wide=1.4, bulk=1., hump=.9, lean=30, arm=1.25, neck=.6, head='noseless+blindfold', wears=['breeches', 'clogs', ('apron', ('dun', (.05, .05, .065))), ('shirt', ('dun', (.09, .10, .13))), 'belt'], R='maul', L='bucket', back='barrel', skin=(.16, .14, .16), blood=.6)
@make
def v_chalk_king():
    def f(T, at, q): T.add(lump((.10, .13, .07), T.g, q(.04, 1.30, .16), .06, 2), q.stuff((.40, .02, .03)), bone='chest'); [T.add(tube([q(.04, 1.30, .17), q(.04 + .2 * math.cos(a), 1.30 + .22 * math.sin(a), .15)], [.020, .006], 4), q.stuff((.10, .02, .04)), bone='chest') for a in (.5, 1.4, 2.4, 3.6, 4.7, 5.6)]
    return QB.body('v_chalk_king', tall=3.1, wide=1.1, gaunt=.75, neck=1.2, arm=1.2, lean=2, head='long+crown', skin=(.62, .60, .60), wears=[('skirt', ('dun', (.020, .022, .032))), ('cape', ('dun', (.022, .025, .036))), ('pauldrons', ('blackiron', (.05, .055, .07))), ('chains'), 'bracers'], R='greatsword', claws=.08, blood=.5, boss=True, extra=f)
