"""The Buried Observatory, a bare draft out of words. One brass machine, oiled and still at work under a dome of ink; the stars are the round heads of nails."""
from quickplace import *
from atelier import *
from quickthing import dome
import quickbody as QB, quickbeast as QT
BRASS, INK, DARK, RED = 'brass#c09a48', 'iron#1a2848', 'blackiron#141c30', 'glow#ff2a18'
ground('azimuth_a', 'plates', '#0a1020 #7c6230 #94763a #101c38', big=120, tread='none', rivets=1, rust=.15, painted=.2, dents=.2, across=3.8, wet=.3)
ground('azimuth_b', 'litter', '#121a30 #a8843c #6a5228 #c8a85c', of='nail', many=.9, big=5, bare=.5, across=3.4)
ground('azimuth_c', 'marble', '#101c38 #a8843c #22304e #d0ac58', pattern='rings', big=170, veins=.2, metal=.9, cracked=.1, across=3.4)
wall('v_azimuth_wall_a', 'iron', '#22345c #a8843c #5a4426 #c09a48', of='iron brass rust brass', gilt=1, has='vent:1.2', crown='rail'); wall('v_azimuth_wall_b', 'pipes', '#b08c40 #8a6a30 #c8a454 #22345c', of='brass brass brass iron', has='shelf:0'); wall('v_azimuth_wall_c', 'panel', '#1c2a4c #a8843c #c09a48', of='panel brass brass', has='niche:0', crown='cornice')
post('v_azimuth_post', 'girder', '#a8843c', of='brass'); stub('v_azimuth_stub', 'pipes', '#a8843c #8a6a30', of='brass brass'); low('v_azimuth_low', 'railing', '#a8843c #1c2a4c #c09a48', of='brass iron brass'); beyond('v_azimuth_beyond', 'chimneys', '#22345c #8a6a30', of='iron brass')
stair('v_azimuth_stair', 'brass', '#a8843c'); lamp('v_azimuth_lamp_a', 'eye', '#ffe4a8', '#c09a48', foot='tripod'); lamp('v_azimuth_lamp_b', 'coil', '#ffe4a8', '#c09a48', on='wall'); lamp('v_azimuth_lamp_c', 'lantern', '#ffe4a8', '#c09a48', on='floor')
small('v_azimuth_crate', 'crate', '#22304c #a8843c', of='panel brass'); small('v_azimuth_books', 'books', '#22345c'); small('v_azimuth_lens', 'bottles', '#3a2c1c #6a90b0 #c8b070'); small('v_azimuth_wheel', 'wheel', '#a8843c #6a5228', of='brass brass'); small('v_azimuth_chest', 'chest', '#1c2a4c #c09a48', open=1); small('v_azimuth_urn', 'urn', '#a8843c #22345c', of='brass iron'); small('v_azimuth_cage', 'cage', '#a8843c', of='brass'); small('v_azimuth_charts', 'bundle', '#a89878 #22345c', of='paper cloth'); small('v_azimuth_bones', 'bones')
@thing('v_azimuth_crank')
def _(g):
    """A crank. It moves a red point somewhere above, and they strike where it is."""
    B, D = g.st(BRASS), g.st(DARK); g.add(tube([(0, 0, 0), (0, .18, 0), (0, .25, 0), (0, 1.25, 0)], [.55, .50, .22, .15], 10), D); g.add(tube([(math.sin(a) * .62, 1.35 + math.cos(a) * .62, .25) for a in np.linspace(0, TAU, 25)], .05, 6), B); [g.add(tube([(0, 1.35, .25), (math.sin(a) * .62, 1.35 + math.cos(a) * .62, .25)], .03, 5), B) for a in np.arange(5) * TAU / 5]
    g.add(tube([(.44, 1.79, .25), (.44, 1.79, .62)], .05, 6), g.st('oak#4a3018')); g.add(tube([(0, 1.35, .3), (0, 1.35, -.2)], .13, 8), B); g.add(lump(.10, g.g, (0, 1.35, .33), 0, 1), g.st(RED, shine=1.))
@thing('v_azimuth_scope')
def _(g):
    """An observing chair under its telescope. Somebody is tied into it."""
    B, D = g.st(BRASS), g.st(INK); g.add(tube([(-.3, 1.0, .7), (.1, 2.0, -.1), (.6, 3.3, -1.0)], [.16, .26, .30], 10), B); g.add(tube([(.6, 3.3, -1.0), (.75, 3.7, -1.25)], [.38, .40], 10), B); g.add(lump((.33, .33, .06), g.g, (.76, 3.72, -1.26), 0, 2), g.st('clear#6a90b0'))
    for a in (0, 2.1, 4.2): g.add(tube([(.15 + math.sin(a) * .9, 0, -.2 + math.cos(a) * .9), (.12, 1.95, -.12)], [.07, .05], 6), D)
    g.throne(at=(-.7, 0, 1.0), h=1.1, stuff='panel#1c2a4c', cushion='hide#4a2018', spikes=0, steps=0, skulls=False); g.small('bones', (-.7, .55, 1.05), 0, .8)
@thing('v_azimuth_globe')
def _(g):
    c = np.array([0, 1.7, 0]); g.add(lump(.85, g.g, c, .0, 3), g.st('glaze#1c3460')); g.add(tube([(0, 0, 0), (0, .15, 0), (0, .3, 0), (0, .9, 0)], [.7, .6, .2, .12], 10), g.st(BRASS))
    for t in (.3, 1.7): g.add(tube([c + (math.sin(a) * 1.02 * math.cos(t), math.cos(a) * 1.02, math.sin(a) * 1.02 * math.sin(t)) for a in np.linspace(0, TAU, 25)], .045, 5), g.st(BRASS))
    for i, y in enumerate(np.linspace(-.8, .8, 16)): q = math.sqrt(1 - y * y); g.add(lump(.055, g.g, c + .86 * np.array([math.sin(i * 2.4) * q, y, math.cos(i * 2.4) * q]), 0, 1), g.st(BRASS))
@thing('v_azimuth_great', great=True)
def _(g):
    """The Orrery: every world on its arm, and one red point among them that was not there yesterday."""
    B, D = g.st(BRASS), g.st(INK); c = np.array([0, 2.5, -.2]); g.steps(w=5.4, n=2, round_=True, stuff='iron#22345c'); g.add(tube([(0, .3, -.2), (0, .6, -.2), (0, .8, -.2), (0, 2.5, -.2)], [.9, .7, .28, .18], 12), D); g.add(lump(.62, g.g, c, .0, 3), g.st('glow#ffd070', shine=.8))
    for r, tx, tz in ((1.15, .25, .1), (1.7, -.3, .3), (2.25, .35, -.25), (2.65, -.12, -.35)):
        Q = lambda a: c + (math.cos(a) * r, math.cos(a) * r * tz + math.sin(a) * r * tx, math.sin(a) * r); g.add(tube([Q(a) for a in np.linspace(0, TAU, 45)], .050, 5), B); a = r * 4.1; k = .16 + .09 * (r % .7)
        g.add(lump(k, g.g, Q(a), 0, 2), g.st('glaze#2c5480') if r < 2 else B); g.add(tube([c, Q(a)], .03, 4), B); g.add(lump(k * .6, g.g, Q(a + 2.6), 0, 2), B)
    g.add(lump(.13, g.g, c + (1.45, .35, 1.65), 0, 1), g.st(RED, shine=1.)); [g.add(tube([(math.cos(a) * 2.3, .3, math.sin(a) * 2.0 - .2), (math.cos(a) * 2.45, 1.3, math.sin(a) * 2.1 - .2)], [.12, .06], 6), D) for a in (.5, 2.64, 3.8, 5.6)]

def turtle(T, at, q):
    """Half a dome on his back, with its nails."""
    s = q.k; c = np.array(q(0, 1.30, -.10)); m = dome(.62 * s, .50 * s, 14, 5); T.add(put((np.asarray(m[0]), m[1], None), c, (-68, 0, 0)), q.stuff(('brass', (.62, .44, .15), .4)), bone='chest'); [T.add(lump(.04 * s, T.g, c + np.array([math.sin(a) * .56 * s, math.cos(a) * .56 * s, -.10 * s]), 0, 1), q.stuff(('brass', (.95, .75, .35), .3)), bone='chest') for a in np.arange(9) * .7]
@make
def v_azimuth_keeper(): return QB.body('v_azimuth_keeper', tall=1.75, wide=1.25, bulk=1.2, hump=.5, lean=32, head='noseless+cowl', wears=['breeches', 'boots', ('gown', ('oxblood', (.03, .05, .13))), 'belt', 'keys'], R='mace', blood=.5, extra=turtle)
@make
def v_azimuth_golem(): return QT.beast('v_azimuth_golem', 'roller', like='wheel', size=1.25, hide='iron', tone=(1.5, 1.15, .55), spokes=7, blades=6, thick=1.1, head='lantern', eyes='cold', blood=.3)
@make
def v_azimuth_mantis(): return QT.beast('v_azimuth_mantis', 'crawler', like='spider', size=1.45, hide='iron', tone=(1.35, 1.05, .55), limb='iron', legs=4, knee=1.5, spread=.85, thick=.7, head='skull', eyes='cold', grows=[('nail', 'back', 9, 2.0)], blood=.4)
@make
def v_azimuth_echo(): return QB.body('v_azimuth_echo', tall=2.75, wide=1.0, gaunt=.9, neck=1.7, arm=1.25, lean=-6, tilt=(-38, 0, 0), head='old+hair+halo', skin=('pallor', (.70, .66, .58)), wears=[('gown', ('oxblood', (.035, .055, .15))), ('greatcoat', ('oxblood', (.04, .06, .17))), ('stole', ('brass', (.62, .46, .18), .5)), 'belt', 'keys'], R='staff', L='book', back='wheel', grows=[('nail', 'shoulders', 12, 1.8)], blood=.5, boss=True)
