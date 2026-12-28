"""The Hanged Fleet, a bare draft out of words. Silver wood and green copper on water that has not moved for longer than the trial took; a low bitten moon, and the shadows of everybody who hangs."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('halyard_a', 'deck', '#2c2c2a #8e8e88 #7a7a76 #3a3230', wide=16, trodden=.4, scars=.7, pegs=1, across=3.8)
ground('halyard_b', 'planks', '#1c1e1e #5e605e #6e706c #4a8a78', wide=26, old=1, warp=.7, across=3.4)
ground('halyard_c', 'plates', '#1a2a26 #4a8a78 #3c6e62 #8a5a3c', big=60, tread='none', rivets=1, rust=.3, painted=.2, dents=.5, across=3.4)
post('v_halyard_post', 'mast', '#85857f'); stub('v_halyard_stub', 'mast', '#85857f'); low('v_halyard_low', 'rope', '#84806e'); beyond('v_halyard_beyond', 'masts', '#6e706e'); stair('v_halyard_stair', 'planks', '#85857f')
lamp('v_halyard_lamp_a', 'lantern', '#c8dcff', '#3c6e62', foot='hook'); lamp('v_halyard_lamp_c', 'skull', '#c8dcff', on='floor')
small('v_halyard_barrel', 'barrel', '#7c7c76'); small('v_halyard_crate', 'crate', '#6c6e6a'); small('v_halyard_coffin', 'coffin', '#74746e'); small('v_halyard_sack', 'sack', '#8c8a7c'); small('v_halyard_bones', 'bones', '#b4b4a8'); small('v_halyard_urn', 'urn', '#4a8a78'); small('v_halyard_cage', 'cage', '#4c7c6e'); small('v_halyard_books', 'books', '#6a5c58')
thing('v_halyard_gallows', 'gallows', h=3.9, hung='body', stuff='driftwood#8a8a84')
thing('v_halyard_noose', 'gallows', h=3.3, hung='noose', stuff='driftwood#7a7a74')
@thing('v_halyard_great', great=True)
def _(g):
    """Her company, hung by rank. The middle rope is empty; it is the best of them."""
    g.steps(at=(0, 0, .2), w=5.6, n=3, stuff='board#7e7e78')
    for x, h, w in ((-2.1, 3.3, 'body'), (2.1, 3.3, 'body'), (-1.05, 3.9, 'body'), (1.15, 3.9, 'body')): g.gallows(at=(x, .5, -.6), h=h, hung=w, stuff='driftwood#8a8a84')
    g.gallows(at=(0, .5, -.9), h=4.5, hung='noose', stuff='driftwood#a0a098'); g.small('bell', (-1.6, .0, 1.5), 0, 1.3); [g.lamp('skull', (x, .0, 1.5), '#c8dcff', on='floor') for x in (-.4, .7)]; g.small('coffin', (2.0, 0, 1.5), 80)

@make
def v_halyard_mutineer(): return QB.body('v_halyard_mutineer', tall=1.8, wide=.95, gaunt=.75, lean=10, tilt=(0, 0, 34), head='gape+hat', wears=[('breeches', ('dun', (.40, .38, .33))), ('coat', ('dun', (.08, .13, .30))), 'sash', 'cord'], R='sword', skin=(.40, .42, .40), feet='bare', blood=.5)
@make
def v_halyard_wraith(): return QT.beast('v_halyard_wraith', 'ghost', like='shroud', size=1.25, hide='cloth', robe=(.62, .62, .60), tone=(1.2, 1.2, 1.15), head='skull', tatters=9, high=.7, eyes='cold', grows=[('chain', 'neck', 3, 1.8)], blood=.2)
@make
def v_halyard_gun(): return QT.beast('v_halyard_gun', 'crawler', like='crab', size=1.25, hide='iron', tone=(.50, .95, .82), limb='insect', legs=10, long=1.5, thick=1.0, head='maw', tail='rat', eyes='ember', grows=[('tuft', 'flanks', 16, 1.6)], blood=.4)
@make
def v_halyard_admiral(): return QB.body('v_halyard_admiral', tall=3.05, wide=1.3, gaunt=.4, arm=1.35, lean=6, head='bundle+hat', wears=['breeches', 'boots', ('greatcoat', ('dun', (.09, .15, .34))), 'pauldrons', 'sash', 'baldric'], R='whip', L='whip', grows=[('root', 'shoulders', 14, 2.0), ('root', 'chest', 8, 1.6), ('root', 'head', 8, 1.6)], skin=(.46, .38, .24), boss=True, blood=.3)
