"""The Gallowmarsh Night Mail, a bare draft out of words. Cars painted in the blue of a gas flame, tied up in pink tape, over a black marsh where the gas burns by itself; and at the head of it the tank it drinks from, which is a gallows."""
from quickplace import *
from atelier import *
import quickbody as QB, quickbeast as QT
ground('letter_a', 'planks', '#06090d #1c3240 #2b4654 #7a6a48', wide=17, long=210, warp=.3, old=.6, sat=.6, across=3.4)
ground('letter_b', 'pages', '#8f8a78 #6c6a60 #12181e #6a2a42', big=26, bare=.35, torn=.4, light=.7, across=3.2)
ground('letter_c', 'carpet', '#4a1c30 #b4486e #1c3240 #cdb890', figure='stripe', worn=.6, across=3.0)
post('v_letter_post', 'timber', '#1c3240'); stub('v_letter_stub', 'timber', '#1c3240'); weed('v_letter_reeds', 'reed', '#1a2226', size=2.2)
stair('v_letter_stair', 'planks', '#2b4654'); post('v_letter_pile', 'timber', '#0c1114', high=4.2)
lamp('v_letter_lamp_a', 'lantern', '#2f8fc0', '#1a2024', foot='pole'); lamp('v_letter_lamp_c', 'torch', '#2f8fc0', on='floor'); lamp('v_letter_jet', 'bowl', '#2f8fc0', '#0c1114', foot='pole', size=1.3)
small('v_letter_crate', 'crate', '#3a4a50'); small('v_letter_sack', 'sack', '#9a8f74', many=3); small('v_letter_basket', 'basket', '#6a5636', in_='rags'); small('v_letter_chest', 'chest', '#1c3240')
small('v_letter_bundle', 'bundle', '#b4486e'); small('v_letter_books', 'books', '#8a3854 #cdb890'); small('v_letter_glue', 'bucket', '#4a4238', with_='slime'); small('v_letter_coffin', 'coffin', '#2c3a40'); small('v_letter_cage', 'cage', '#2a3034')
@thing('v_letter_sorter')
def _(g):
    """The sorting frame, twelve feet of holes, and every one of them full."""
    g.wall('shelves', (0, 0, 0), size=.62, colours='#1c3240 #2b4654', goods='book box'); g.small('sack', (1.2, 0, .8), 30); g.small('bundle', (-1.1, 0, .9), 70, colours='#b4486e'); g.small('books', (.1, 0, 1.0), 10)
@thing('v_letter_counter')
def _(g):
    """The counter. It is open."""
    g.table(w=2.8, d=1.0, h=1.05, stuff='board#1c3240', on_='books'); g.add(tube([(-.9, 1.05, 0), (-.9, 1.5, 0)], .03, 6), g.st('brass')); g.add(lump(.16, g.g, (-.9, 1.55, 0), .02, 2), g.st('brass')); g.small('sack', (1.7, 0, .5), 20)
@thing('v_letter_great', great=True)
def _(g):
    """The Gallowmarsh tank: a gallows with a cistern where the man should be."""
    W, I = g.st('beam#22323a'), g.st('blackiron')
    for x in (-1.7, 1.7):
        for z in (-1.1, 1.1): g.add(tube([(x * 1.15, 0, z * 1.2), (x, 4.9, z)], .17, 6), W)
        g.add(tube([(x, 4.8, -1.3), (x, 4.8, 1.3)], .15, 6), W); g.add(tube([(x * 1.12, .7, -1.2), (x * 1.03, 3.4, 1.15)], .08, 5), W)
    g.add(tube([(-2.4, 4.95, 0), (2.4, 4.95, 0)], .19, 6), W); g.add(tube([(-1.1, .2, -1.2), (1.1, 1.9, -1.15)], .08, 5), W)
    for x in (-.7, .7): g.add(tube([(x, 4.9, 0), (x, 4.1, 0)], .05, 5), g.st('rope#b4486e'))
    g.add(tube([(0, 2.3, 0), (0, 2.45, 0), (0, 3.3, 0), (0, 4.05, 0), (0, 4.2, 0)], [1.15, 1.22, 1.34, 1.22, 1.1], 16), g.st('board#2b4654'))
    for y, r in ((2.6, 1.27), (3.3, 1.37), (3.95, 1.26)): g.add(tube([(0, y - .05, 0), (0, y + .05, 0)], r, 16), I)
    g.add(tube([(0, 2.6, 1.2), (0, 2.5, 1.7), (0, 1.5, 1.9), (0, .9, 1.9)], [.16, .16, .13, .11], 8), g.st('hide#20262a')); g.add(lump(.12, g.g, (0, .8, 1.9), .02, 2), g.st('glow#2f8fc0'))
    for x, z in ((-2.3, 1.5), (2.2, 1.6), (.9, 1.9)): g.small('sack', (x, 0, z), 40 * x)
@make
def v_letter_wraith(): return QT.beast('v_letter_wraith', 'ghost', like='rags', size=1.1, hide='cloth', robe='paper', tone=(1.25, 1.18, 1.0), eyes='cold', head='skull', tatters=1.5, blood=.2)
@make
def v_letter_ghoul(): return QB.body('v_letter_ghoul', tall=2.10, wide=.80, gaunt=1., lean=14, arm=1.25, neck=1.2, second='wide', claws=.04, head='eyeless+hat', skin=('pallor', (.62, .72, .74)), wears=['breeches', ('shirt', ('linen', (.52, .50, .44))), ('apron', ('dun', (.46, .13, .24))), 'belt', 'boots'], back='pack', blood=.5)
@make
def v_letter_parcel(): return QT.beast('v_letter_parcel', 'crawler', like='chest', size=.95, hide='cloth', tone=(1.15, .82, .48), legs=6, limb='arms', eyes='ember', grows=[('hand', 'all', 4, .9)], blood=.6)
@make
def v_letter_postmaster(): return QB.body('v_letter_postmaster', tall=2.95, wide=.98, gaunt=.8, lean=16, hump=.35, arm=1.32, neck=1.3, claws=.05, head='noseless+tallhat', skin=('pallor', (.74, .70, .62)), wears=['breeches', 'boots', ('greatcoat', ('dun', (.07, .19, .28))), ('stole', ('dun', (.52, .14, .26))), 'belt', 'keys'], R='maul', L='lantern', back='pack', grows=[('nail', 'chest', 7, 1.3)], blood=.5, boss=True, light=1.25)
