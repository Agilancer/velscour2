"""The Red Erg, a bare draft out of words. A dusk that has lasted a year: rust for sand, trench black for everything that stands on it, and shadows ten times as long as the man."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('erg_a', 'ripples', '#4a3230 #8c5444 #a06a56 #3a2828', waves=15, sharp=.45, pebbles=.6, across=3.6, sat=.62)
ground('erg_b', 'litter', '#2c2020 #6c4034 #403030 #5c3c34', of='nail', many=1.3, big=10, across=3.6, sat=.6)
ground('erg_c', 'planks', '#0c0a0a #40302e #302624 #5c3a30', sat=.6, wide=26, gap=3, warp=.7, old=.9, across=3.0)
IRON, CHAR = 'rust#4a3430', 'char#2c2424'
@thing('v_erg_stakes', tris=1800)
def _(g):
    for i in range(7): a = i * 2.4; r = .15 + .1 * i; l = g.g.uniform(3.2, 6.0); d = np.array([math.sin(a) * .28, 1, math.cos(a) * .28]); b = np.array([math.sin(a) * r, 0, math.cos(a) * r]); g.add(tube([b, b + d * l], [.055, .035], 5), g.st(CHAR)); g.add(tube([b + d * l, b + d * (l + .22), b + d * (l + .6)], [.03, .10, .004], 5), g.st(IRON))
@thing('v_erg_wire', tris=1800)
def _(g):
    for s in (-1, 1): g.add(tube([(s * 1.1, 0, -.4), (s * 1.1, 2.0, .4)], .07, 5), g.st(CHAR)); g.add(tube([(s * 1.1, 0, .4), (s * 1.1, 2.0, -.4)], .07, 5), g.st(CHAR))
    A = np.linspace(0, TAU * 6, 73); P = np.array([(-1.3 + 2.6 * i / 72, 1.0 + math.sin(a) * .42, math.cos(a) * .42) for i, a in enumerate(A)]); g.add(tube(P, .022, 4), g.st(IRON)); [g.add(tube([p + (0, -.10, 0), p, p + (0, .10, .04)], [.002, .02, .002], 4), g.st(IRON)) for p in P[::4]]
post('v_erg_post', 'timber', '#2c1a1c'); stub('v_erg_stub', 'timber', '#34201e'); low('v_erg_low', 'logs', '#34201e #5c4038 #2c1a1c'); weed('v_erg_weed', 'grass', '#3a1c1c')
stair('v_erg_stair', 'planks', '#4a2826', litter='bones'); lamp('v_erg_lamp_a', 'torch', 'EMBER', '#2c1a1c'); lamp('v_erg_lamp_c', 'brazier', 'EMBER', '#2c1a1c', on='floor', bowl='box')
small('v_erg_crate', 'crate', '#4a2826'); small('v_erg_barrel', 'barrel', '#3a2022'); small('v_erg_sack', 'sack', '#8c4030'); small('v_erg_arms', 'weapons', '#5c2c26'); small('v_erg_wreck', 'wheel', '#3a2022'); small('v_erg_grave', 'gravestone', '#4c2c2a', shape='broken'); small('v_erg_bones', 'bones', '#a87860'); small('v_erg_bucket', 'bucket', '#3c2424', with_='blood')
thing('v_erg_cart', 'gallows', h=4.0, hung='cage'); thing('v_erg_dugout', 'tent', w=3.0, h=2.0, long=2.6, kind='lean', stuff='hide#5c2a22', trim='char#2c1a1c')
@thing('v_erg_great', great=True)
def _(g):
    """The Sting: a tail of dressed stone, and his pyramid drowned below it."""
    S = g.st('basalt#3a3030'); R = g.st('sandstone#6c4a40'); P = [(-1.6, .3, -1.0), (-1.9, 1.2, -1.2), (-1.8, 2.2, -1.2), (-1.3, 3.2, -1.1), (-.4, 4.0, -.9), (.7, 4.3, -.6), (1.6, 4.0, -.2)]
    for i, p in enumerate(P): k = .95 - .085 * i; g.add(lump((k, k * .72, k * .9), g.g, p, .05, 2), S); i and g.add(tube([P[i - 1], p], k * .62, 8), R)
    b = np.array([2.2, 3.5, .1]); g.add(lump((.62, .72, .62), g.g, b, .04, 2), R); g.add(tube(spline([b + (.1, -.3, .1), b + (.55, -.9, .3), b + (.35, -1.7, .5), b + (-.15, -2.2, .6)], 3), np.linspace(.36, .01, 10), 8), S)
    for i in range(4): r = 2.9 - .55 * i; g.add(cube((-.5, .22 + .42 * i - .15, -1.0), (r * 2, .42, r * 1.5), g.g, .05, .03), S if i % 2 else R)
    for x, z in ((-2.4, 1.6), (.3, 1.9), (2.2, 1.5)): g.small('weapons', (x, 0, z), 50 * x, 1.1)

@make
def v_erg_rider(): return QT.beast('v_erg_rider', 'crawler', like='spider', size=1.25, hide='iron', tone=(.40, .30, .34), limb='arms', legs=6, head='face', tail='scorpion', eyes='ember', blood=.6)
@make
def v_erg_trenchman(): return QB.body('v_erg_trenchman', tall=1.8, wide=1.1, gaunt=.6, hump=.6, lean=40, head='skull+kettle', wears=['breeches', 'boots', ('greatcoat', ('ashwool', (.045, .025, .030))), 'belt'], R='shovel', back='door', blood=.7)
@make
def v_erg_lookout(): return QB.body('v_erg_lookout', tall=2.6, wide=.8, gaunt=1., neck=3.0, head='eyeless+kettle', wears=['breeches', 'boots', ('coat', ('ashwool', (.05, .028, .032))), 'cord'], R='crossbow', blood=.5)
@make
def v_erg_king(): return QT.beast('v_erg_king', 'crawler', like='spider', size=2.7, hide='chitin', tone=(.26, .10, .11), limb='crab', legs=8, thick=1.4, bulk=1.25, long=1.3, head='face', horns='spikes', tail='scorpion', headsize=1.2, eyes='ember', grows=[('spine', 'back', 12, 1.4)], guardian=True, blood=.6)
