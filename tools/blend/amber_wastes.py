"""The Amber Wastes, a bare draft out of words. Dunes of honey-coloured glass with the light inside them; burnt resin between; and what was caught in the glass hangs half out of it, mid-lunge."""
from quickplace import *
from atelier import *
from quickthing import prism
import quickbody as QB, quickbeast as QT
ground('resin_a', 'crystal', '#4a2006 #b0640f #e08414 #ffc468', big=62, facets=.5, glow=.35, dust=.3, needles=.1, across=4.2, sat=1.3)
ground('resin_b', 'ripples', '#1e0c04 #52240a #6e3410 #3a1808', waves=9, sharp=.7, pebbles=.2, wander=1.6, across=3.8)
ground('resin_c', 'flags', '#1a0a04 #5c2c0e #6e3812 #8a4c14', big=75, pattern='crazy', cracked=.4, worn=.7, wet=.4, across=3.6)
CLEAR, DEEP, LIT, OLD = 'clear#c8700e', 'clear#7a3a08', 'glow#a85408', 'bone#b89058'
def claw(g, p, d, k=1.):
    """An arm that was reaching for somebody, out of the glass."""
    p, d = np.array(p, float), np.array(d, float); e = p + d * .8 * k; h = e + d * .55 * k + (0, -.12 * k, 0); g.add(tube([p, e, h], [.15 * k, .10 * k, .08 * k], 6), g.st('hide#2a140a')); [g.add(tube([h, h + d * .22 * k + (a * .5, .06, a * .3), h + d * .42 * k + (a * .8, -.10, a * .4)], [.045 * k, .035 * k, .004], 4), g.st(OLD)) for a in (-.3, 0, .3)]
def mass(g, at, r, h, n=5, stuff=CLEAR): g.add(prism(at, (g.g.uniform(-.1, .1), 1, g.g.uniform(-.1, .1)), r, h, g.g, n, .55), g.st(stuff))
@thing('v_resin_dune', tris=1500)
def _(g):
    for i in range(5): t = i / 4; g.add(lump((1.35 - .75 * t, .75, .85 - .4 * t), g.g, (-.5 + 1.1 * t * t, .35 + 2.7 * t, -.2 + .25 * t), .06, 2), g.st(CLEAR if i % 2 else DEEP))
    g.add(tube([(.4, 2.9, .0), (1.2, 3.3, .1), (1.7, 2.9, .2), (1.75, 2.4, .25)], [.42, .34, .20, .03], 8), g.st(LIT, shine=.45))
@thing('v_resin_spire', tris=1500)
def _(g):
    for a, h in ((0, 3.8), (2.2, 2.6), (4.1, 1.8)): mass(g, (math.sin(a) * .5, -.1, math.cos(a) * .4), .44, h, 6, DEEP if a else CLEAR)
    g.add(tube([(.1, .4, .42), (.05, 1.5, .5), (.2, 2.2, .42)], [.10, .16, .05], 6), g.st(LIT, shine=.5))
post('v_resin_post', 'shards', '#c8700e', of='clear'); stub('v_resin_stub', 'trunk', '#2c1408'); low('v_resin_low', 'boulders', '#7a3a08', of='clear'); weed('v_resin_weed', 'grass', '#3a1c0a')
stair('v_resin_stair', 'ice', '#a8600e #52240a', of='clear bark'); lamp('v_resin_lamp_a', 'crystal', '#ffa028', '#52240a #e08414', foot='branch'); lamp('v_resin_lamp_c', 'crystal', '#ffa028', '#52240a #e08414', on='floor')
small('v_resin_geode', 'geode', '#52240a #e08414'); small('v_resin_lump', 'ice', '#c8700e #7a3a08', of='clear clear', what='skull'); small('v_resin_crate', 'crate', '#4a2810'); small('v_resin_chest', 'chest', '#4a2810'); small('v_resin_pot', 'pot', '#2a1a12 #e08414'); small('v_resin_bones', 'bones', '#a87c44'); small('v_resin_bole', 'stump', '#2c1408'); small('v_resin_flasks', 'bottles', '#4a2810 #c8700e #8a4408'); small('v_resin_arms', 'weapons', '#4a2810')
@thing('v_resin_block', tris=2400)
def _(g):
    """A block, and what jumped out of it and did not get far."""
    mass(g, (0, -.1, -.3), 1.05, 2.5, 6); mass(g, (-.9, -.1, .1), .5, 1.3, 5, DEEP); mass(g, (.95, -.1, -.1), .4, 1.0, 5, DEEP); c = np.array([.1, 1.75, .75]); g.add(lump((.32, .30, .44), g.g, c, .06, 2), g.st(OLD))
    for s in (-1, 1): g.add(lump(.085, g.g, c + (s * .15, .08, .33), 0, 1), g.st('pit')); claw(g, (s * .55, 1.35, .35), (s * .35, -.1, .75))
    for i in range(6): g.add(tube([c + (-.15 + i * .06, -.18, .34), c + (-.15 + i * .06, -.40, .40)], [.03, .004], 4), g.st('tooth'))
@thing('v_resin_camp')
def _(g): g.tent(w=2.6, h=1.9, long=2.4, kind='lean', stuff='hide#6a3812', trim='char#2c1408'); g.small('crate', (1.5, 0, .8), 20, colours='#4a2810'); g.small('geode', (-1.3, 0, 1.0), 0, colours='#52240a #e08414')
@thing('v_resin_great', great=True)
def _(g):
    """The Wave: it was about to break when it set, and something in it has its eye open."""
    P = [(-1.6, .3), (-1.7, 1.4), (-1.4, 2.6), (-.7, 3.6), (.2, 4.2), (1.1, 4.1), (1.7, 3.5), (1.8, 2.9)]; R = [1.15, 1.0, .85, .72, .58, .42, .26, .06]
    for z, k, s in ((-1.6, .82, DEEP), (-.7, .96, CLEAR), (.3, 1.0, CLEAR), (1.2, .84, DEEP)): g.add(tube(spline([(x * k, y * k, z + .12 * y) for x, y in P], 2), np.interp(np.linspace(0, 1, 15), np.linspace(0, 1, 8), R) * .95, 8), g.st(s))
    for z in (-1.0, -.1, .8): g.add(tube([(.6, 3.95, z + .3), (1.45, 3.9, z + .35), (1.95, 3.2, z + .4), (1.9, 2.7, z + .4)], [.20, .24, .14, .01], 6), g.st(LIT, shine=.5))
    e = np.array([-.55, 1.75, 1.75]); g.add(lump((.80, .66, .42), g.g, e, .03, 2), g.st('hide#2a140a')); g.add(lump((.60, .46, .36), g.g, e + (.08, 0, .20), .0, 2), g.st('glow#ffb838', shine=.9)); g.add(lump((.10, .40, .14), g.g, e + (.12, 0, .50), .0, 1), g.st('pit'))
    claw(g, (.3, .9, 1.5), (.6, .1, .7), 1.6); claw(g, (-1.6, .7, 1.7), (-.2, .15, .8), 1.4)
    for x, z in ((2.2, 1.7), (1.4, 2.4), (-2.4, 1.9)): g.small('geode', (x, 0, z), 30 * x, 1.2, colours='#52240a #e08414')

@make
def v_resin_halfman(): return QB.body('v_resin_halfman', tall=1.95, wide=1.2, bulk=1.15, lean=22, head='gape+wraps', skin=('oxblood', (.16, .07, .035)), wears=['breeches', ('rags', ('dun', (.10, .05, .02))), 'cord'], R='club', grows=[('crystal', 'back', 12, 3.0), ('crystal', 'shoulders', 5, 2.0)], blood=.7)
@make
def v_resin_gnat(): return QT.beast('v_resin_gnat', 'crawler', like='spider', size=1.35, hide='chitin', tone=(.32, .20, .16), limb='insect', legs=6, knee=1.35, spread=.8, thick=.65, belly=1.9, eyes='red', grows=[('feather', 'back', 6, 2.4)], blood=.7)
@make
def v_resin_stump(): return QT.beast('v_resin_stump', 'rooted', like='totem', size=1.15, hide='bark', tone=(.55, .36, .26), lashes=4, thick=1.3, eyes='ember', grows=[('crystal', 'all', 9, 1.5), ('branch', 'head', 5, 1.4)], blood=.3)
@make
def v_resin_frill(): return QT.beast('v_resin_frill', 'quad', like='lizard', size=2.3, hide='scales', tone=(.62, .26, .12), head='two', neck=1.5, bulk=1.2, gape=1.5, eyes='ember', tail='club', grows=[('shelf', 'neck', 12, 2.6), ('crystal', 'crest', 14, 2.2)], guardian=True, blood=.6)
