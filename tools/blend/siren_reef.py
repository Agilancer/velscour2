"""The Siren Reef, a bare draft out of words. Living coral in halls half open to the sky, violet sand, and light that comes up out of the pools; in the last hall a sea fan with a ship's side caught in it like a leaf."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('siren_a', 'coral', '#3c1a28 #b4583e #8f3a80 #1c1020', brain=.7, tubes=.4, fans=.5, big=26, dead=.4, wet=.5, across=4.0)
ground('siren_b', 'ripples', '#4a3050 #8a6a86 #a88a9c #d2664a', waves=12, sharp=.35, pebbles=.4, wet=.4, across=3.6)
ground('siren_c', 'shells', '#3a2038 #c88a7c #a8587c #e0c0b0', many=1.2, big=8, broken=.4, snails=.6, weed=.2, across=3.4)
wall('v_siren_wall_a', 'coral', '#5a2a3c #d2664a #8f3a80 #d8b0a0', crown='torn'); wall('v_siren_wall_b', 'coral', '#4a2444 #a0468c #d2664a #c89a90', has='crack niche:1', foot='rubble')
post('v_siren_post', 'coral', '#d2664a'); stub('v_siren_stub', 'coral', '#8f3a80'); low('v_siren_low', 'coral', '#c05a48'); beyond('v_siren_beyond', 'coral', '#7a3468'); stair('v_siren_stair', 'rock', '#8c4a52', litter='stones'); weed('v_siren_weed', 'weed', '#c04a70')
lamp('v_siren_lamp_a', 'coral', '#6ef0e0', '#d2664a'); lamp('v_siren_lamp_c', 'shell', '#6ef0e0', '#d8a090', on='floor')
small('v_siren_shells', 'shells', '#e0a090'); small('v_siren_reef', 'reef', '#d2664a'); small('v_siren_urn', 'urn', '#a87090'); small('v_siren_chest', 'chest', '#6a4450'); small('v_siren_bones', 'bones', '#e0c8b8'); small('v_siren_barrel', 'barrel', '#7a5458'); small('v_siren_eggs', 'eggs', '#e89ac0'); small('v_siren_plant', 'plant', '#b84a90', plant='lily')
@thing('v_siren_rope')
def _(g):
    """What is left of a mast, and the rope that somebody has left at it."""
    W = g.st('driftwood#b09a88'); g.add(tube([(0, 0, 0), (.05, 1.0, 0), (0, 1.9, .05)], [.30, .26, .22], 9), W); [g.add(tube([(.31 * math.sin(a), y + a * .012, .31 * math.cos(a)) for a in np.linspace(0, 6.283, 13)], .045, 5), g.st('rope#d8c088')) for y in (.55, .66, .77, .88, .99)]; g.add(tube([(.3, .6, 0), (.6, .1, .3), (.9, .05, -.1), (.6, .05, -.4)], .045, 5), g.st('rope#d8c088')); [g.add(tube([(.1 * i - .1, 1.85, .05), (.14 * i - .14, 2.3 - .1 * i, .05)], [.09, .01], 4), W) for i in range(3)]; g.small('reef', (-.5, 0, .3), 20, .7)
@thing('v_siren_pool')
def _(g):
    """A pool with a light at the bottom."""
    g.pool(r=1.35, h=.42, stuff='rock#a85048', water='glow#3ab0a8'); [g.small('reef', (1.5 * math.sin(a), 0, 1.5 * math.cos(a)), 60 * a, .75) for a in (2.4, 3.6, 4.7)]
@thing('v_siren_great', great=True)
def _(g):
    """The sea fan, with a ship's whole side caught in it like a leaf."""
    M = g.st('coral#a83a8c'); E = g.st('coral#e0709a'); r = g.g
    def arm(p, a, l, w, n):
        q = p + np.array([math.sin(a) * l, math.cos(a) * l, .05 * r.uniform(-1, 1)]); g.add(tube([p, (p + q) / 2 + (0, 0, .04), q], [w, w * .85, w * .72], 6 if n > 2 else 4), M if n > 1 else E)
        if n: [arm(q, a + d + r.uniform(-.08, .08), l * .80, w * .66, n - 1) for d in ((-.42, .02, .44) if n > 3 else (-.36, .34))]
    [arm(np.array([x, 0., -.7]), a, 1.15, .24, 5) for x, a in ((-.5, -.62), (0, 0.), (.5, .62))]; m = g.mark(); g.boat(long=4.0, w=1.6, h=.8, stuff='board#b8a090', rib='beam#7a6468', hole=True, thwarts=0); g.shift(m, (.5, 2.5, -.35), (18, 70, 74), 1.)
    [g.small('reef', (x, 0, z), 40 * x, 1.2) for x, z in ((-1.9, .5), (1.9, .4), (0, .9))]; g.lamp('shell', (-1.0, 0, 1.3), '#6ef0e0', on='floor'); g.lamp('shell', (1.1, 0, 1.3), '#6ef0e0', on='floor')

@make
def v_siren_suitor(): return QB.body('v_siren_suitor', tall=1.95, wide=.85, gaunt=.8, lean=12, head='noseless+tallhat', wears=[('breeches', ('dun', (.07, .08, .11))), ('shirt', 'linen'), ('coat', ('dun', (.06, .09, .13))), 'boots'], R='crook', skin=(.42, .56, .56), grows=[('coral', 'shoulders', 5, 1.2), ('barnacle', 'back', 8)], blood=.4)
@make
def v_siren_throat(): return QT.beast('v_siren_throat', 'rooted', like='pod', size=1.25, tall=1.25, hide='stone', tone=(1.9, .72, .52), petal=(.62, .16, .30), lashes=5, grows=[('branch', 'neck', 8, 1.5), ('tooth', 'head', 10, 1.4)], blood=.4)
@make
def v_siren_ball(): return QT.beast('v_siren_ball', 'roller', like='ball', size=1.05, hide='chitin', tone=(.36, .16, .46), grows=[('spine', 'all', 44, 1.9)], eyes='cold', blood=.3)
@make
def v_siren_choir(): return QT.beast('v_siren_choir', 'blob', like='heap', size=2.05, hide='stone', tone=(1.7, .62, .46), wide=1.2, tall=1.15, arms=4, eyes='cold', grows=[('branch', 'crest', 14, 2.4), ('tooth', 'all', 20, 2.0), ('skull', 'flanks', 6, 1.6), ('barnacle', 'flanks', 10, 1.8)], guardian=True, blood=.4)
