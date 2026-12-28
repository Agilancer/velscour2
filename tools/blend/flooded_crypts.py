"""The Flooded Crypts, a bare draft out of words. Rose salt over ink-blue graves, candles that burn downwards, and a steeple that hangs with its point to the floor."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('cistern_a', 'salt', '#c9aab0 #8a6a78 #2a3350 #5c2c3c', plate=60, ridge=.9, brine=.5, wet=.4, across=3.8, light=.85)
ground('cistern_b', 'flags', '#141a2c #1c2438 #263250 #3a3a52', pattern='courses', big=70, cracked=.35, wet=.7, light=1.05, across=3.6)
ground('cistern_c', 'marble', '#1c2438 #a88890 #d8c0c4 #8a6a3c', pattern='bands', big=110, cracked=.4, across=4.0)
wall('v_cistern_wall_a', 'crypt', '#32405e #263048 #5a4038 #c8b4a4', rest='coffin', has='water:1.4', over='salt .3')
wall('v_cistern_wall_b', 'ashlar', '#3a4866', has='niche:-1 skulls:1', crown='icicles', foot='drift', over='#c9aab0 .45')
post('v_cistern_post', 'drip', '#c49ca4'); stub('v_cistern_stub', 'drip', '#c49ca4'); low('v_cistern_low', 'coral', '#a88088 #c9aab0 #dcc4c8'); stair('v_cistern_stair', 'marble', '#8e7480', litter='candles')
lamp('v_cistern_lamp_a', 'tree', 'CANDLE', '#5c4a3a'); lamp('v_cistern_lamp_b', 'censer', 'CANDLE', '#6a5238', on='wall'); lamp('v_cistern_lamp_c', 'skull', '#ffb48c', on='floor')
small('v_cistern_urn', 'urn', '#40506e'); small('v_cistern_coffin', 'coffin', '#4a342c'); small('v_cistern_bones', 'bones', '#d0b8b4'); small('v_cistern_bell', 'bell', '#6a5a38'); small('v_cistern_geode', 'geode', '#c9aab0'); small('v_cistern_jar', 'jar', '#2c3a58'); small('v_cistern_shroud', 'shroud', '#a89498'); small('v_cistern_stone', 'gravestone', '#56607c', shape='broken')
thing('v_cistern_altar', 'altar', w=2.4, d=1.2, stuff='marble#3c4866', cloth='linen#c9aab0', candles=9, on_='body')
@thing('v_cistern_great', great=True)
def _(g):
    """A steeple that hangs point down out of the water on the ceiling, and its bell stands open upwards."""
    g.add(put(lathe([(.02, .55), (.30, 1.1), (.72, 2.1), (1.25, 3.3), (1.55, 3.5), (1.55, 3.7), (1.2, 3.75), (1.2, 4.7), (1.45, 4.8), (.02, 4.85)], 8), (0, 0, 0), (0, 0, 0), 1.), g.st('slate#3e4e74')); g.add(lump(.22, g.g, (0, .55, 0), .1, 1), g.st('gold#b08a4c'))
    for i in range(8): a = TAU * i / 8; x, z = math.cos(a), math.sin(a); g.add(tube([(x * 1.5, 3.55, z * 1.5), (x * 1.55, 3.1, z * 1.55), (x * 1.5, 2.5 - .3 * (i % 3), z * 1.5)], [.13, .09, .02], 6), g.st('salt#dcbcc2'))
    g.pool(at=(0, 0, 0), r=1.9, h=.4, stuff='marble#7c6874'); g.lamp('tree', (-2.2, 0, 1.2), 'CANDLE'); g.lamp('tree', (2.2, 0, 1.2), 'CANDLE'); g.small('coffin', (1.5, 0, 2.2), 30); g.small('urn', (-1.4, 0, 2.2))

@make
def v_cistern_attendant(): return QB.body('v_cistern_attendant', tall=1.80, wide=1.4, belly=1., lean=-4, head='fat+mitre', wears=[('robe', ('dun', (.66, .42, .46))), ('apron', ('dun', (.10, .14, .26))), 'keys'], R='ladle', L='bucket', grows=[('crystal', 'shoulders', 12, 1.3)], blood=.4)
@make
def v_cistern_confessor(): return QB.body('v_cistern_confessor', tall=2.2, wide=.8, gaunt=1., neck=1.3, lean=6, head='skull+hood', wears=['ribs', ('skirt', ('dun', (.09, .13, .25))), ('stole', ('dun', (.62, .30, .34)))], R='candle', grows=[('spur', 'chest', 12, 2.4), ('root', 'back', 8, 1.8)], blood=.6)
@make
def v_cistern_lung(): return QT.beast('v_cistern_lung', 'blob', like='slime', size=1.05, hide='flayed', tone=(1.15, .72, .74), tall=1.35, wide=1.05, arms=2, grows=[('hand', 'all', 5)], blood=.8)
@make
def v_cistern_gaoler(): return QB.body('v_cistern_gaoler', tall=2.95, wide=1.3, bulk=.9, hump=.5, lean=18, head='cage', wears=['breeches', 'boots', ('greatcoat', ('dun', (.12, .17, .32))), 'chains', 'keys', 'belt'], R='hook', L='chain', back='cage', grows=[('crystal', 'shoulders', 12, 1.7), ('candle', 'back', 6)], boss=True, blood=.6)
