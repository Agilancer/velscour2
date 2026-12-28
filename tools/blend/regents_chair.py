"""The Regent's Chair, a bare draft out of words. A palace on the bottom: old gilt, turquoise silk, warped parquet, the sun of one afternoon through thirty feet of water."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('chair_a', 'planks', '#2a1c10 #8a6236 #a87c46 #5c4020', wide=18, long=90, warp=.8, old=.4, wet=.35, across=3.8)
ground('chair_b', 'carpet', '#2c5c60 #b8903a #6cb0b4 #d8c48a', figure='vine', big=52, worn=.15, moth=0, light=.8, across=4.0)
ground('chair_c', 'marble', '#5c5446 #b09868 #d0bc90 #b8903a', pattern='check', big=80, metal=.8, across=4.0)
wall('v_chair_wall_a', 'glass', '#8a7248 #7cc0c0 #b8903a', lights=3, lit=.9, crown='cornice', foot='skirting')
wall('v_chair_wall_b', 'curtain', '#6cb0b4 #b8903a #6a5030', crown='cornice', foot='skirting')
post('v_chair_post', 'column', '#b8903a'); stub('v_chair_stub', 'column', '#b8903a'); low('v_chair_low', 'balusters', '#b8a070'); stair('v_chair_stair', 'marble', '#b8a884')
lamp('v_chair_lamp_a', 'tree', 'GOLD', '#b8903a'); lamp('v_chair_lamp_b', 'shell', 'GOLD', '#b8903a', on='wall'); lamp('v_chair_lamp_c', 'shell', '#9ce4e0', '#c8b888', on='floor')
small('v_chair_lily', 'plant', '#8a6a3a', plant='lily'); small('v_chair_urn', 'urn', '#4c8a8c'); small('v_chair_chest', 'chest', '#6a4a28'); small('v_chair_books', 'books', '#4c7a7c'); small('v_chair_bottles', 'bottles', '#6cb0b4'); small('v_chair_bust', 'idol', '#c0b090', of_='face'); small('v_chair_fruit', 'basket', '#9a7a3a', in_='apples'); small('v_chair_shells', 'shells', '#c8b8a0')
thing('v_chair_table', 'table', w=3.0, d=1.2, stuff='oak#6a4826', on_='meal', benches=0)
@thing('v_chair_great', great=True)
def _(g):
    """The chair, on two mill wheels."""
    g.steps(w=4.6, n=2, round_=True, stuff='marble#b8a884'); g.throne(at=(0, .55, -.3), h=4.2, stuff='gold#b8903a', cushion='silk#6cb0b4', spikes=7)
    g.wheel(at=(-1.55, 1.75, -.3), r=1.35, stuff='oak#7a5a34', spokes=8, paddles=10, yaw=90); g.wheel(at=(1.55, 1.75, -.3), r=1.35, stuff='oak#7a5a34', spokes=8, paddles=10, yaw=90)
    g.lamp('tree', (-2.3, 0, 1.4), 'GOLD'); g.lamp('tree', (2.3, 0, 1.4), 'GOLD')

@make
def v_chair_bower(): return QB.body('v_chair_bower', tall=1.9, wide=.85, gaunt=.4, lean=52, head='long+hair', wears=['breeches', 'boots', ('frock', ('dun', (.22, .58, .60))), ('sash', ('dun', (.70, .48, .14)))], R='knife', blood=.4)
@make
def v_chair_stool(): return QT.beast('v_chair_stool', 'crawler', like='table', size=.75, hide='cloth', tone=(1.1, .70, .26), legs=4, limb='arms', head='face', back='shell', grows=[('tuft', 'crest', 14)], blood=.5)
@make
def v_chair_taster(): return QB.body('v_chair_taster', tall=1.75, wide=1.65, belly=1., breast=.8, lean=-8, head='fat+bonnet', wears=['breeches', ('shirt', ('ashwool', (1.3, 1.2, 1.0))), ('apron', ('dun', (.62, .16, .12))), 'belt'], R='ladle', L='bucket', blood=.7)
@make
def v_chair_regent(): return QB.body('v_chair_regent', tall=2.75, wide=1.2, gaunt=.7, lean=6, neck=1.2, head='jawless+crown', wears=['breeches', 'boots', ('robe', ('dun', (.72, .50, .16))), ('cape', ('dun', (.18, .54, .56))), ('stole', ('ashwool', (1.4, 1.35, 1.2))), 'chains'], R='sword', L='claws', back='wheel', grows=[('barnacle', 'shoulders', 10, 1.2), ('coral', 'back', 5, 1.3)], boss=True, blood=.6)
