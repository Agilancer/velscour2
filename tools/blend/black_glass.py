"""The Black Glass Desert, a bare draft out of words. Black sand, shards, then a floor like still water; splashes of glass that stopped in the air, bottle green where they are thin; and the nail that did it."""
from quickplace import *
from atelier import *
from quickthing import prism
import quickbody as QB, quickbeast as QT
BLACK, GREEN, THIN, IRON = 'obsidian#10191a', 'clear#2c4c38', 'glow#4c7c58', 'iron#22282a'
ground('crater_a', 'ice', '#0a1212 #1a2c28 #b8d8bc #38584a', cracks=.7, bubbles=.25, snow=0, clear=.9, ridges=.1, across=4.4, light=.62, wet=.9)
ground('crater_b', 'litter', '#0c1212 #1c2c28 #2c4438 #6f9a72', of='glass', many=1.1, big=9, bare=.3, across=3.8, light=.75, wet=.4)
ground('crater_c', 'hexes', '#080c0c #202c2c #2a3836 #4c6c54', big=46, step=.5, lost=.06, mossy=0, rings=.5, across=4.0, light=.75)
@thing('v_crater_splash', tris=1500)
def _(g):
    """A splash, three metres high, and then it was cold."""
    for i in range(9):
        a = i * .7 + g.g.uniform(-.2, .2); d = np.array([math.sin(a), 0, math.cos(a)]); h = g.g.uniform(1.5, 3.6); P = [d * .25, d * .45 + (0, h * .45, 0), d * .85 + (0, h * .85, 0), d * 1.35 + (0, h, 0)]
        g.add(tube(P, [.34, .24, .15, .05], 6), g.st(BLACK if i % 3 else GREEN)); g.add(lump((.13, .19, .13), g.g, P[-1], .04, 1), g.st(THIN, shine=.4))
    g.add(lump((.85, .3, .85), g.g, (0, .05, 0), .08, 2), g.st(BLACK))
@thing('v_crater_curl', tris=1500)
def _(g):
    for i in range(6): z = -1.1 + i * .44; h = 2.6 + .5 * math.sin(i * 1.9); g.add(tube([(-.7, -.1, z), (-.75, h * .5, z), (-.3, h * .9, z + .05), (.45, h, z + .1), (.85, h * .8, z + .1)], [.34, .30, .23, .14, .03], 6), g.st(BLACK if i % 2 else GREEN))
    g.add(tube([(.38, 2.75, -1.0), (.42, 2.8, 0), (.38, 2.6, 1.1)], [.03, .09, .03], 5), g.st(THIN, shine=.45))
post('v_crater_post', 'shards', '#16302a', of='obsidian'); stub('v_crater_stub', 'prisms', '#1c2826'); low('v_crater_low', 'shards', '#1c3a30', of='obsidian'); weed('v_crater_weed', 'grass', '#48705a')
stair('v_crater_stair', 'ice', '#24423a #10191a', of='obsidian basalt'); lamp('v_crater_lamp_a', 'crystal', '#c4f4d0', '#10191a #6f9a72', foot='stone'); lamp('v_crater_lamp_c', 'crystal', '#c4f4d0', '#10191a #6f9a72', on='floor')
small('v_crater_lump', 'ice', '#2c4c38 #10191a', of='clear obsidian', what='skull'); small('v_crater_geode', 'geode', '#1c2424 #6f9a72'); small('v_crater_bones', 'bones', '#8c9484'); small('v_crater_wheel', 'wheel', '#2c2c2a #384040'); small('v_crater_arms', 'weapons', '#3a4240 #6c7876'); small('v_crater_crate', 'crate', '#2a2e2c', of='char'); small('v_crater_barrel', 'barrel', '#2a2e2c', of='char'); small('v_crater_flasks', 'bottles', '#2a2e2c #4c7c58 #1c3a30'); small('v_crater_cairn', 'cairn', '#38423e')
@thing('v_crater_cart')
def _(g): g.small('cart', (0, 0, 0), 20, 1.6, load='corpse', colours='#2a2a28'); g.small('bones', (1.6, 0, .8), 40, colours='#8c9484'); [g.add(lump(.10, g.g, (x, .95, z), .1, 1), g.st('glow#ff7a28', shine=.8)) for x, z in ((-.2, .1), (.3, -.2), (.1, .35))]
@thing('v_crater_twice')
def _(g): g.person(h=3.0, stuff='obsidian#1c3a30', arms='open', plinth=0); [g.add(prism((x, -.1, z), (x * .2, 1, z * .2), .22, h, g.g, 5, .3), g.st(GREEN)) for x, z, h in ((-.9, .3, 1.4), (.85, -.2, 1.8), (.5, .8, .9), (-.4, -.9, 1.6))]
@thing('v_crater_great', great=True)
def _(g):
    """What hit it: a nail, driven in aslant out of the sky. The sand stood up round it and stayed so."""
    I, R = g.st(IRON), g.st('rust#3c302a'); a, b = np.array([.55, -.2, .6]), np.array([-1.0, 4.35, -1.0]); g.add(tube([a, a * .5 + b * .5, b], [.34, .50, .62], 4), I); d = (b - a) / np.linalg.norm(b - a); g.add(tube([b - d * .05, b + d * .12, b + d * .38, b + d * .50], [1.0, 1.32, 1.30, 1.0], 12), I)
    for i in range(5): p = a + (b - a) * (.25 + .15 * i); g.add(tube([p - d * .04, p + d * .04], .46 + .05 * i, 4), R)
    for i in range(15):
        t = i * TAU / 15; e = np.array([math.sin(t), 0, math.cos(t)]); h = 1.0 + .8 * math.sin(i * 2.3) ** 2; c = np.array([.4, 0, .4]); g.add(tube([c + e * 1.0 + (0, -.1, 0), c + e * 1.35 + (0, h * .6, 0), c + e * 1.95 + (0, h, 0)], [.42, .28, .03], 6), g.st(BLACK if i % 3 else GREEN))
        if i % 3 == 0: g.add(lump((.07, .11, .07), g.g, c + e * 1.94 + (0, h, 0), 0, 1), g.st(THIN, shine=.5))
    g.add(tube([(.4 + math.sin(t) * .98, .10, .4 + math.cos(t) * .98) for t in np.linspace(0, TAU, 33)], .05, 5), g.st('glow#e8fff0', shine=1.))

@make
def v_crater_scorpion(): return QT.beast('v_crater_scorpion', 'crawler', like='crab', size=1.3, hide='ice', tone=(.95, 1.25, .75), limb='insect', legs=8, tail='scorpion', eyes='ember', grows=[('crystal', 'back', 8, 1.4)], blood=.3)
@make
def v_crater_drover(): return QB.body('v_crater_drover', tall=1.95, wide=1.0, gaunt=.8, lean=12, arm=1.1, head='skull+hood', skin=('pallor', (.48, .46, .42)), wears=['breeches', ('coat', ('ashwool', (.26, .25, .23))), ('rags', ('ashwool', (.36, .34, .31))), 'cord'], R='whip', grows=[('coral', 'back', 6, 1.4)], blood=.3)
@make
def v_crater_tear(): return QT.beast('v_crater_tear', 'worm', like='leech', size=1.0, hide='ice', tone=(1.15, 1.5, 1.05), thick=1.7, rear=.35, long=.8, eyes='blind', head='maw', blood=.3)
@make
def v_crater_guard(): return QB.body('v_crater_guard', tall=2.8, wide=1.4, bulk=1.4, head='helm+horns', skin=('oxblood', (.05, .07, .06)), wears=['breeches', 'greaves', ('plate', ('blackiron', (.07, .11, .10), .25)), 'pauldrons', ('tabard', ('linen', (.42, .52, .44))), 'belt'], R='greatsword', grows=[('crystal', 'shoulders', 14, 2.2), ('crystal', 'back', 12, 2.6), ('shard', 'head', 6, 1.8)], blood=.4, boss=True)
