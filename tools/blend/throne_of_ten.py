"""The Throne of Ten Kings, a bare draft out of words. A dial of pale stone with night round it, a ring road through gates that each stand in the light of another hour, and ten sarcophagi round one crown."""
from quickplace import *
from atelier import *
from quickthing import cube
import quickbody as QB, quickbeast as QT
ground('tenfold_a', 'marble', '#a0947a #7c7260 #4c4434 #c8a040', pattern='bands', big=130, veins=.35, metal=.7, cracked=.3, light=.62, across=4.4)
ground('tenfold_b', 'flags', '#3a3444 #6c6476 #544c60 #857a80', big=80, pattern='courses', cracked=.35, worn=.6, across=3.8)
ground('tenfold_c', 'tiles', '#2c2838 #a89a78 #6c6274 #d0a848', big=44, pattern='border', figure='ring', lost=.05, glaze=.35, light=.75, across=3.6)
STONE, NIGHT, GOLD = 'limestone#b0a486', 'slate#3c3648', 'gold#d8a83c'
TEN = ['salt#dcb4b0', 'clay#4c8a5c', 'copper#6c3c26', 'clear#6c5cb0', 'marble#d8d8dc', 'gold#d8a02c', 'bone#b0a88c', 'rust#54201a', 'glass#1c2c2c', 'silver#a8b4cc']
def lid(g, i, at=(0, 0, 0), h=3.0, yaw=0., open_=False):
    """One king's: foot, shoulders, a face that does not look at the next one."""
    k = h / 3; m = g.mark(); s = g.st(TEN[i]); d = g.st(NIGHT); P = [(.0, .42, .34), (.25, .50, .40), (1.7, .72, .46), (2.2, .78, .46), (2.55, .52, .42), (3.0, .34, .32)]; V = np.array([(x * w, y, z * t) for y, w, t in P for x, z in ((-1, -1), (1, -1), (1, .55), (.55, 1), (-.55, 1), (-1, .55))]) * k; n = len(P)
    F = [f for r in range(n - 1) for j in range(6) for f in ((r * 6 + j, r * 6 + (j + 1) % 6 + 6, r * 6 + (j + 1) % 6), (r * 6 + j, r * 6 + j + 6, r * 6 + (j + 1) % 6 + 6))] + [((n - 1) * 6, (n - 1) * 6 + j + 1, (n - 1) * 6 + j) for j in range(1, 5)]; g.add((V, np.array(F), None), s)
    g.add(lump((.27 * k, .34 * k, .16 * k), g.g, (0, 2.45 * k, .42 * k), .02, 2), s); [g.add(lump((.05 * k, .03 * k, .04 * k), g.g, (x * .10 * k, 2.50 * k, .56 * k), 0, 1), g.st('pit')) for x in (-1, 1)]; [g.add(tube([(x * .58 * k, 1.95 * k, .42 * k), (x * .30 * k, 1.60 * k, .52 * k), (-x * .28 * k, 1.75 * k, .53 * k)], [.09 * k, .08 * k, .07 * k], 6), s) for x in (-1, 1)]
    for y, w in ((.9, .60), (1.25, .65)): g.add(tube([(-w * .98 * k, y * k, .27 * k), (-w * .5 * k, y * k, .47 * k), (w * .5 * k, y * k, .47 * k), (w * .98 * k, y * k, .27 * k)], .04 * k, 5), g.st(GOLD))
    g.add(cube((0, -.05, 0), (1.3 * k, .18, 1.0 * k), g.g, .01, .03), d); g.shift(m, at, (0, yaw, 0))
wall('v_tenfold_wall_a', 'marble', '#8c8068 #4c4456 #c8983c', crown='cornice', foot='plinth', has='niche:0'); wall('v_tenfold_wall_b', 'crypt', '#6c6276 #3c3648 #5c4a34 #b0a88c', rest='coffin urn empty', crown='corbel', foot='plinth')
post('v_tenfold_post', 'column', '#a89a7c #c8983c'); stub('v_tenfold_stub', 'column', '#a89a7c #c8983c'); low('v_tenfold_low', 'balusters', '#a0947a'); beyond('v_tenfold_beyond', 'arches', '#3c3648'); stair('v_tenfold_stair', 'marble', '#a89a7c')
lamp('v_tenfold_lamp_a', 'bowl', '#ffd766', '#c8983c', foot='figure'); lamp('v_tenfold_lamp_b', 'torch', '#ffd766', '#c8983c', on='wall'); lamp('v_tenfold_lamp_c', 'bowl', '#ffd766', '#c8983c', on='floor')
small('v_tenfold_urn', 'urn', '#a89a7c'); small('v_tenfold_chest', 'chest', '#4c3c48', open=1); small('v_tenfold_idol', 'idol', '#c8983c', of_='face'); small('v_tenfold_jar', 'jar', '#7c5c94'); small('v_tenfold_bones', 'bones', '#c0b490'); small('v_tenfold_shroud', 'shroud', '#a0947c'); small('v_tenfold_bundle', 'bundle', '#6c3440'); small('v_tenfold_bottles', 'bottles', '#4c8a7c'); small('v_tenfold_coffin', 'coffin', '#5c4a5c')
@thing('v_tenfold_gate')
def _(g):
    """One of ten. The hour stands in it like water."""
    for s in (-1, 1): g.add(cube((s * 1.55, 0, 0), (.75, 3.0, .8), g.g, .012, .04), g.st(STONE)); g.add(cube((s * 1.55, 3.0, 0), (.95, .28, 1.0), g.g, .01, .04), g.st(GOLD)); g.add(cube((s * 1.55, 0, 0), (.95, .35, 1.0), g.g, .01, .04), g.st(NIGHT))
    g.add(tube([(1.55 * math.cos(a), 3.25 + 1.05 * math.sin(a), 0) for a in np.linspace(0, math.pi, 11)], .30, 6), g.st(STONE)); g.add(tube([(1.55 * math.cos(a), 3.25 + 1.05 * math.sin(a), .30) for a in np.linspace(0, math.pi, 11)], .07, 5), g.st(GOLD)); [g.add(cube((1.55 * math.cos(a), 3.35 + 1.40 * math.sin(a), 0), (.12, .28, .3), g.g, 0, .02), g.st(GOLD)) for a in np.linspace(.3, math.pi - .3, 6)]
@thing('v_tenfold_tomb_a', tris=1500)
def _(g): lid(g, 2)
@thing('v_tenfold_tomb_b', tris=1500)
def _(g): lid(g, 4)
@thing('v_tenfold_tomb_c', tris=1500)
def _(g): lid(g, 7)
@thing('v_tenfold_great', great=True)
def _(g):
    """The Throne: a seat for one, and ten who stand round it. The crown lies in the air over it."""
    g.steps(w=5.4, n=3, rise=.2, tread=.4, round_=True, stuff=STONE); g.throne(at=(0, .6, .15), h=2.3, stuff=STONE, cushion='cloth#5c2438', spikes=0, skulls=False)
    for i in range(10): a = math.radians(-112 + i * 24.9); x, z = 3.4 * math.sin(a), .5 - 2.5 * math.cos(a); lid(g, i, (x, 0, z), 2.15 if i % 2 else 2.4, math.degrees(math.atan2(-x, 2.6)))
    c = np.array([0, 3.55, .1]); g.add(tube([c + (.52 * math.sin(a), 0, .52 * math.cos(a)) for a in np.linspace(0, TAU, 13)], .09, 6), g.st(GOLD))
    for i in range(10): a = i / 10 * TAU; p = c + (.52 * math.sin(a), .02, .52 * math.cos(a)); g.add(tube([p, p + (.08 * math.sin(a), .34, .08 * math.cos(a)), p + (.10 * math.sin(a), .56, .10 * math.cos(a))], [.07, .05, .01], 5), g.st(GOLD)); g.add(lump(.05, g.g, p + (.10 * math.sin(a), .56, .10 * math.cos(a)), 0, 1), g.st('glow#ffd766'))
    g.add(tube([(0, 2.6, .05), (0, 3.45, .1)], [.05, .30], 8), g.st('glow#ffd766', shine=.25))

@make
def v_tenfold_queue(): return QT.beast('v_tenfold_queue', 'worm', like='centipede', size=1.35, hide='cloth', tone=(1.0, .62, .52), head='face', headsize=1.5, thick=1.7, rear=1.7, eyes='white', grows=[('hand', 'back', 5, 1.2), ('rag', 'flanks', 8, 1.8), ('skull', 'back', 4, 2.0)], blood=.4)
@make
def v_tenfold_lid():
    def f(T, at, q):
        s, y, g = q.s, float(at['hips'][1]), q.g; G, S = q.stuff((.62, .42, .12, .4)), q.stuff((.34, .30, .22, .7)); T.add(cube((0, y + .15 * s, -.02), (.50 * s, .09 * s, .86 * s), g, .004, .02), S, bone='lid'); T.add(lump((.13 * s, .09 * s, .17 * s), g, (0, y + .25 * s, .20 * s), .02, 2), G, bone='lid')
        for z in (-.30, -.12, .04): T.add(cube((0, y + .235 * s, z * s), (.46 * s, .025 * s, .05 * s), g, .002, .006), G, bone='lid')
    return QT.beast('v_tenfold_lid', 'crawler', like='chest', size=1.5, hide='stone', tone=(.80, .70, .52), limb='arms', legs=6, long=1.7, bulk=.9, blood=.4, extra=f)
@make
def v_tenfold_wind(): return QB.body('v_tenfold_wind', tall=2.35, wide=.8, gaunt=1., neck=1.4, lean=4, tilt=(0, 0, 14), head='skull+crown+hair', skin=(.30, .22, .15), wears=[('robe', ('dun', (.20, .13, .34))), ('cape', ('dun', (.12, .08, .24))), ('stole', ('dun', (.55, .38, .10))), 'chains'], R='scythe', blood=.3)
@make
def v_tenfold_king(): return QB.body('v_tenfold_king', tall=3.3, wide=1.25, bulk=.6, gaunt=.6, second='wide', head='toothy+crown+hair', skin=(.28, .20, .14), wears=[('robe', ('dun', (.34, .05, .06))), ('plate', ('blackiron', (.52, .37, .12))), ('pauldrons', ('blackiron', (.55, .40, .13))), ('cape', ('dun', (.10, .09, .24))), 'skulls', ('stole', ('dun', (.60, .52, .36)))], R='mace', L='scales', back='banner', grows=[('crystal', 'shoulders', 8, 1.6)], blood=.5, boss=True)
