"""The Salt Flats of Ur, a bare draft out of words. The first hour, and no sun yet: salt rose, sky in the water, light from underfoot, and everybody who died here still standing."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('saline_a', 'salt', '#e2bcb8 #a88490 #8cc6d2 #b87880', plate=75, ridge=1., crumbs=.6, brine=.75, stain=.3, light=.86, across=4.2)
ground('saline_b', 'cracked', '#6c98a4 #b49ca4 #2c5866 #8cc6d2', plate=26, curl=.4, gap=3.5, wet=.8, across=3.6)
ground('saline_c', 'flags', '#4c7c8a #b48e94 #cca8a8 #8c6c78', big=70, pattern='crazy', cracked=.6, worn=.4, over='salt', much=.3, across=3.8)
S1, S2 = 'salt#dcb4b0', 'salt#b890a0'
post('v_saline_post', 'prisms', '#d8b0b0 #8cc6d2'); stub('v_saline_stub', 'prisms', '#c49ca4 #8cc6d2'); low('v_saline_low', 'prisms', '#d4acac #7cb4c2'); weed('v_saline_weed', 'twig', '#b88890'); stair('v_saline_stair', 'ice', '#c8a4a8 #e0b4b4')
lamp('v_saline_lamp_a', 'crystal', '#a4ecf6', '#c49ca4', foot='stone'); lamp('v_saline_lamp_c', 'crystal', '#a4ecf6', '#c49ca4', on='floor')
thing('v_saline_dead_a', 'person', h=1.95, stuff=S1, arms='down'); thing('v_saline_dead_b', 'person', h=1.8, stuff=S2, arms='open'); thing('v_saline_dead_c', 'person', h=1.7, stuff=S1, arms='praying', bow=.5)
small('v_saline_crust', 'geode', '#c49ca4 #8cc6d2', shine=.6); small('v_saline_boatlet', 'trough', '#6c5450', with_='water'); small('v_saline_rakes', 'weapons', '#5c4c4c'); small('v_saline_sack', 'sack', '#a07c80'); small('v_saline_urn', 'urn', '#5c98a6'); small('v_saline_cairn', 'cairn', '#d0a8a8', on='stick'); small('v_saline_bones', 'bones', '#dcc4bc'); small('v_saline_basket', 'basket', '#6c5450', in_='fish')
thing('v_saline_boat', 'boat', long=4.2, w=1.4, h=.8, stuff='driftwood#6c5a58', tilt=14, hole=True)
@thing('v_saline_great', great=True)
def _(g):
    """The oracle's pillar, and what looks out of it."""
    A, B, W = g.st(S1), g.st(S2), g.st('clear#8cc6d2')
    for k in range(11):
        a = k * .571; r = 1.0 + .25 * (k % 3); h = (2.2, 1.4, 1.8, 1.1)[k % 4]; g.add(tube([(r * math.cos(a), -.05, r * math.sin(a)), (r * .82 * math.cos(a), h, r * .82 * math.sin(a)), (r * .74 * math.cos(a), h + .3, r * .74 * math.sin(a))], [.34, .28, .03], 6), (A, B, W)[k % 3])
    g.add(tube([(0, 0, 0), (.05, 1.6, 0), (-.04, 3.0, .02), (.06, 4.2, 0), (0, 4.95, 0)], [1.05, .82, .66, .52, .08], 7), A)
    g.add(lump((.42, .30, .16), g.g, (0, 3.15, .58), .02, 2), g.st('pit')); g.add(lump((.24, .24, .14), g.g, (0, 3.15, .70), .02, 2), g.st('glow#ff2c30'))
    for a in (.9, 2.3, 4.2, 5.4): g.person(at=(2.3 * math.cos(a), 0, 1.6 * math.sin(a) + .2), h=1.6, stuff=S2, arms='praying', bow=.6, yaw=math.degrees(-a) - 90)
    g.lamp('crystal', (-2.1, 0, 1.9), '#a4ecf6'); g.lamp('crystal', (2.2, 0, 1.7), '#a4ecf6')

@make
def v_saline_statue(): return QB.body('v_saline_statue', tall=1.86, wide=1., gaunt=.8, tilt=(14, 20, 0), head='gape+hair', wears=['breeches', ('rags', ('dun', (.10, .075, .085))), ('coat', ('dun', (.085, .10, .13)))], skin=(.22, .13, .12), claws=.05, grows=[('crystal', 'shoulders', 9, 1.2), ('crystal', 'head', 5, .8), ('crystal', 'arms', 7)], blood=.6)
@make
def v_saline_wader(): return QB.body('v_saline_wader', tall=2.75, wide=.72, gaunt=.8, leg=1.55, neck=1.7, lean=26, arms='', head=('heron', 'hide'), skin=(.55, .10, .11), wears=[('loin', ('dun', (.24, .05, .07)))], back='wings', feet='bare', blood=.9)
@make
def v_saline_cube():
    def f(T, at, q):
        S = [q.stuff(c) for c in ((.72, .40, .42), (.86, .58, .56), (.42, .60, .66))]
        for i, (x, y, z, s) in enumerate(((0, 1.72, .02, .40), (-.34, 1.52, .0, .34), (.36, 1.55, -.04, .36), (.12, 1.98, -.06, .24), (-.2, 1.30, .2, .20), (-.28, 1.86, -.12, .22))): T.add(QT.box(q(x, y, z), (s / 2, s / 2, s / 2), turn_(20 * i + 9, 31 * i)), S[i % 3], bone='chest')
    return QB.body('v_saline_cube', tall=2.05, wide=1.45, bulk=1.1, lean=12, head='none', skin=(.20, .12, .12), wears=['breeches', 'boots', ('frock', ('dun', (.05, .10, .13))), 'chains', 'belt'], claws=.05, blood=.4, extra=f)
@make
def v_saline_ysse(): return QB.body('v_saline_ysse', tall=3.2, wide=1.2, gaunt=.6, breast=.6, arm=1.25, lean=6, head='eyeless+veil+spikes', skin=(.62, .36, .36), wears=[('gown', ('ashwool', (.10, .24, .30))), ('cape', ('ashwool', (.52, .24, .26))), ('stole', ('dun', (.05, .10, .13))), 'chains'], R='staff', L='claws', grows=[('crystal', 'shoulders', 16, 2.2), ('crystal', 'back', 14, 2.4), ('crystal', 'arms', 8, 1.4), ('eye', 'chest', 1, 4.)], blood=.6, boss=True)
def turn_(a, b): a, b = math.radians(a), math.radians(b); return np.array([(math.cos(a), 0, math.sin(a)), (0, 1, 0), (-math.sin(a), 0, math.cos(a))]) @ np.array([(1, 0, 0), (0, math.cos(b), -math.sin(b)), (0, math.sin(b), math.cos(b))])
